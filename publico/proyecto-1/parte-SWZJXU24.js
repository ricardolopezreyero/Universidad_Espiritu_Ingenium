import{a as Xr,b as On,c as td}from"./parte-ERNL5423.js";var qs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nd=0,yu=1,Ud=2;var Ta=1,Fd=2,yo=3,cs=0,Gn=1,$e=2,Mr=0,bo=1,bu=2,Mu=3,Su=4,ml=5;var Sr=100,Od=101,Bd=102,zd=103,kd=104,Gd=200,Vd=201,Hd=202,Wd=203,wa=204,Aa=205,Xd=206,qd=207,jd=208,Yd=209,Zd=210,Jd=211,Kd=212,$d=213,Qd=214,Fc=0,Oc=1,Bc=2,ao=3,zc=4,kc=5,Gc=6,Vc=7,gl=0,t0=1,e0=2,yi=0,Tu=1,wu=2,Au=3,Eu=4,Cu=5,Ru=6,Pu=7;var Iu=300,Tr=301,Mo=302,xl=303,vl=304,xn=1e3,ns=1001,Hc=1002,fn=1003,n0=1004;var Ea=1005;var Je=1006,_l=1007;var Ln=1008;var Dn=1009,Lu=1010,Du=1011,So=1012,yl=1013,Xi=1014,Kn=1015,si=1016,bl=1017,Ml=1018,wr=1020,Nu=35902,Ca=35899,Uu=1021,Ra=1022,Vn=1023,Ss=1026,ws=1027,Ys=1028,Sl=1029,Li=1030,Tl=1031;var wl=1033,Pa=33776,Ia=33777,La=33778,Da=33779,Al=35840,El=35841,Cl=35842,Rl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37488,Nl=37489,Na=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,zl=37811,kl=37812,Gl=37813,Vl=37814,Hl=37815,Wl=37816,Xl=37817,ql=37818,jl=37819,Yl=37820,Zl=37821,Jl=36492,Kl=36494,$l=36495,Ql=36283,th=36284,Ua=36285,eh=36286;var Ko=2300,Wc=2301,Nc=2302,cu=2303,lu=2400,hu=2401,uu=2402;var i0=3200,Fu=3201;var Fa=3203,Oa=0,s0=1,qi="",qe="srgb",$o="srgb-linear",Qo="linear",Ze="srgb";var Uc=7680;var r0=519,o0=512,a0=513,c0=514,Ar=515,l0=516,h0=517,Ou=518,Bu=519,u0=35044,zu=35048;var Ba="300 es",Ei=2e3,co=2001;function Gm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function f0(){let i=ta("canvas");return i.style.display="block",i}var ed={},lo=null;function ku(...i){let t="THREE."+i.shift();lo?lo("log",t,...i):console.log(t,...i)}function d0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function _e(...i){i=d0(i);let t="THREE."+i.shift();if(lo)lo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Se(...i){i=d0(i);let t="THREE."+i.shift();if(lo)lo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qo(...i){let t=i.join(" ");t in ed||(ed[t]=!0,_e(...i))}function p0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var m0={[Fc]:Fc,[Bc]:Gc,[zc]:zc,[ao]:kc,[Oc]:Oc,[Gc]:Bc,[Vc]:Vc,[kc]:ao},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nd=1234567,jo=Math.PI/180,ho=180/Math.PI;function Er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function Gu(i,t){return(i%t+t)%t}function Hm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Wm(i,t,e){return i!==t?(e-i)/(t-i):0}function Yo(i,t,e){return(1-e)*i+e*t}function Xm(i,t,e,n){return Yo(i,t,1-Math.exp(-e*n))}function qm(i,t=1){return t-Math.abs(Gu(i,t*2)-t)}function jm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ym(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Zm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jm(i,t){return i+Math.random()*(t-i)}function Km(i){return i*(.5-Math.random())}function $m(i){i!==void 0&&(nd=i);let t=nd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qm(i){return i*jo}function t1(i){return i*ho}function e1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function n1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function i1(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),m=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),f=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*m,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*m,a*l);break;case"ZXZ":i.set(c*m,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*f,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*f,a*l);break;case"ZYZ":i.set(c*f,c*u,a*h,a*l);break;default:_e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function g0(i,t){if(t.constructor===Float32Array)return i;let e=Hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function x0(i,t){if(t.constructor===Float32Array)return i;let e=Hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var li={DEG2RAD:jo,RAD2DEG:ho,generateUUID:Er,clamp:Le,euclideanModulo:Gu,mapLinear:Hm,inverseLerp:Wm,lerp:Yo,damp:Xm,pingpong:qm,smoothstep:jm,smootherstep:Ym,randInt:Zm,randFloat:Jm,randFloatSpread:Km,seededRandom:$m,degToRad:Qm,radToDeg:t1,isPowerOfTwo:e1,ceilPowerOfTwo:n1,floorPowerOfTwo:Vu,setQuaternionFromProperEuler:i1,normalize:x0,denormalize:g0},Zu=class Zu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zu.prototype.isVector2=!0;var Ft=Zu,bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],m=n[s+3],d=r[o+0],u=r[o+1],f=r[o+2],x=r[o+3];if(m!==x||c!==d||l!==u||h!==f){let p=c*d+l*u+h*f+m*x;p<0&&(d=-d,u=-u,f=-f,x=-x,p=-p);let v=1-a;if(p<.9995){let b=Math.acos(p),g=Math.sin(b);v=Math.sin(v*b)/g,a=Math.sin(a*b)/g,c=c*v+d*a,l=l*v+u*a,h=h*v+f*a,m=m*v+x*a}else{c=c*v+d*a,l=l*v+u*a,h=h*v+f*a,m=m*v+x*a;let b=1/Math.sqrt(c*c+l*l+h*h+m*m);c*=b,l*=b,h*=b,m*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],m=r[o],d=r[o+1],u=r[o+2],f=r[o+3];return t[e]=a*f+h*m+c*u-l*d,t[e+1]=c*f+h*d+l*m-a*u,t[e+2]=l*f+h*u+a*d-c*m,t[e+3]=h*f-a*m-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),m=a(r/2),d=c(n/2),u=c(s/2),f=c(r/2);switch(o){case"XYZ":this._x=d*h*m+l*u*f,this._y=l*u*m-d*h*f,this._z=l*h*f+d*u*m,this._w=l*h*m-d*u*f;break;case"YXZ":this._x=d*h*m+l*u*f,this._y=l*u*m-d*h*f,this._z=l*h*f-d*u*m,this._w=l*h*m+d*u*f;break;case"ZXY":this._x=d*h*m-l*u*f,this._y=l*u*m+d*h*f,this._z=l*h*f+d*u*m,this._w=l*h*m-d*u*f;break;case"ZYX":this._x=d*h*m-l*u*f,this._y=l*u*m+d*h*f,this._z=l*h*f-d*u*m,this._w=l*h*m+d*u*f;break;case"YZX":this._x=d*h*m+l*u*f,this._y=l*u*m+d*h*f,this._z=l*h*f-d*u*m,this._w=l*h*m-d*u*f;break;case"XZY":this._x=d*h*m-l*u*f,this._y=l*u*m-d*h*f,this._z=l*h*f+d*u*m,this._w=l*h*m+d*u*f;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],m=e[10],d=n+a+m;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>m){let u=2*Math.sqrt(1+n-a-m);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>m){let u=2*Math.sqrt(1+a-n-m);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+m-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ju=class Ju{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(id.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(id.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+c*l+o*m-a*h,this.y=n+c*h+a*l-r*m,this.z=s+c*m+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zh.copy(this).projectOnVector(t),this.sub(zh)}reflect(t){return this.sub(zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ju.prototype.isVector3=!0;var nt=Ju,zh=new nt,id=new bn,Ku=class Ku{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],m=n[7],d=n[2],u=n[5],f=n[8],x=s[0],p=s[3],v=s[6],b=s[1],g=s[4],_=s[7],M=s[2],T=s[5],y=s[8];return r[0]=o*x+a*b+c*M,r[3]=o*p+a*g+c*T,r[6]=o*v+a*_+c*y,r[1]=l*x+h*b+m*M,r[4]=l*p+h*g+m*T,r[7]=l*v+h*_+m*y,r[2]=d*x+u*b+f*M,r[5]=d*p+u*g+f*T,r[8]=d*v+u*_+f*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],m=h*o-a*l,d=a*c-h*r,u=l*r-o*c,f=e*m+n*d+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=m*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return qo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(t,e)),this}rotate(t){return qo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-t)),this}translate(t,e){return qo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ku.prototype.isMatrix3=!0;var we=Ku,kh=new we,sd=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s1(){let i={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ze&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ze&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$o]:{primaries:t,whitePoint:n,transfer:Qo,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Ze,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var Ge=s1();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qr,Xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qr===void 0&&(qr=ta("canvas")),qr.width=t.width,qr.height=t.height;let s=qr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=qr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},r1=0,uo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var o1=0,Vh=new nt,ni=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ns,s=ns,r=Je,o=Ln,a=Vn,c=Dn,l=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Er(),this.name="",this.source=new uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xn:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xn:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Iu;ni.DEFAULT_ANISOTROPY=1;var $u=class $u{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],m=c[8],d=c[1],u=c[5],f=c[9],x=c[2],p=c[6],v=c[10];if(Math.abs(h-d)<.01&&Math.abs(m-x)<.01&&Math.abs(f-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+x)<.1&&Math.abs(f+p)<.1&&Math.abs(l+u+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(l+1)/2,_=(u+1)/2,M=(v+1)/2,T=(h+d)/4,y=(m+x)/4,S=(f+p)/4;return g>_&&g>M?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=T/n,r=y/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=S/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=y/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((p-f)*(p-f)+(m-x)*(m-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-f)/b,this.y=(m-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+u+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this.w=Le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this.w=Le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$u.prototype.isVector4=!0;var sn=$u,qc=class extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ni({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new uo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends qc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pr=class extends ni{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jc=class extends ni{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pl=class pl{constructor(t,e,n,s,r,o,a,c,l,h,m,d,u,f,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,m,d,u,f,x,p)}set(t,e,n,s,r,o,a,c,l,h,m,d,u,f,x,p){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=c,v[2]=l,v[6]=h,v[10]=m,v[14]=d,v[3]=u,v[7]=f,v[11]=x,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/jr.setFromMatrixColumn(t,0).length(),r=1/jr.setFromMatrixColumn(t,1).length(),o=1/jr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*m,f=a*h,x=a*m;e[0]=c*h,e[4]=-c*m,e[8]=l,e[1]=u+f*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=f+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*m,f=l*h,x=l*m;e[0]=d+x*a,e[4]=f*a-u,e[8]=o*l,e[1]=o*m,e[5]=o*h,e[9]=-a,e[2]=u*a-f,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*m,f=l*h,x=l*m;e[0]=d-x*a,e[4]=-o*m,e[8]=f+u*a,e[1]=u+f*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*m,f=a*h,x=a*m;e[0]=c*h,e[4]=f*l-u,e[8]=d*l+x,e[1]=c*m,e[5]=x*l+d,e[9]=u*l-f,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,f=a*c,x=a*l;e[0]=c*h,e[4]=x-d*m,e[8]=f*m+u,e[1]=m,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*m+f,e[10]=d-x*m}else if(t.order==="XZY"){let d=o*c,u=o*l,f=a*c,x=a*l;e[0]=c*h,e[4]=-m,e[8]=l*h,e[1]=d*m+x,e[5]=o*h,e[9]=u*m-f,e[2]=f*m-u,e[6]=a*h,e[10]=x*m+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a1,t,c1)}lookAt(t,e,n){let s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Fs.crossVectors(n,pi),Fs.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Fs.crossVectors(n,pi)),Fs.normalize(),hc.crossVectors(pi,Fs),s[0]=Fs.x,s[4]=hc.x,s[8]=pi.x,s[1]=Fs.y,s[5]=hc.y,s[9]=pi.y,s[2]=Fs.z,s[6]=hc.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],m=n[5],d=n[9],u=n[13],f=n[2],x=n[6],p=n[10],v=n[14],b=n[3],g=n[7],_=n[11],M=n[15],T=s[0],y=s[4],S=s[8],R=s[12],A=s[1],E=s[5],P=s[9],O=s[13],C=s[2],D=s[6],I=s[10],N=s[14],q=s[3],tt=s[7],B=s[11],Y=s[15];return r[0]=o*T+a*A+c*C+l*q,r[4]=o*y+a*E+c*D+l*tt,r[8]=o*S+a*P+c*I+l*B,r[12]=o*R+a*O+c*N+l*Y,r[1]=h*T+m*A+d*C+u*q,r[5]=h*y+m*E+d*D+u*tt,r[9]=h*S+m*P+d*I+u*B,r[13]=h*R+m*O+d*N+u*Y,r[2]=f*T+x*A+p*C+v*q,r[6]=f*y+x*E+p*D+v*tt,r[10]=f*S+x*P+p*I+v*B,r[14]=f*R+x*O+p*N+v*Y,r[3]=b*T+g*A+_*C+M*q,r[7]=b*y+g*E+_*D+M*tt,r[11]=b*S+g*P+_*I+M*B,r[15]=b*R+g*O+_*N+M*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],m=t[6],d=t[10],u=t[14],f=t[3],x=t[7],p=t[11],v=t[15],b=c*u-l*d,g=a*u-l*m,_=a*d-c*m,M=o*u-l*h,T=o*d-c*h,y=o*m-a*h;return e*(x*b-p*g+v*_)-n*(f*b-p*M+v*T)+s*(f*g-x*M+v*y)-r*(f*_-x*T+p*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],m=t[9],d=t[10],u=t[11],f=t[12],x=t[13],p=t[14],v=t[15],b=e*a-n*o,g=e*c-s*o,_=e*l-r*o,M=n*c-s*a,T=n*l-r*a,y=s*l-r*c,S=h*x-m*f,R=h*p-d*f,A=h*v-u*f,E=m*p-d*x,P=m*v-u*x,O=d*v-u*p,C=b*O-g*P+_*E+M*A-T*R+y*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return t[0]=(a*O-c*P+l*E)*D,t[1]=(s*P-n*O-r*E)*D,t[2]=(x*y-p*T+v*M)*D,t[3]=(d*T-m*y-u*M)*D,t[4]=(c*A-o*O-l*R)*D,t[5]=(e*O-s*A+r*R)*D,t[6]=(p*_-f*y-v*g)*D,t[7]=(h*y-d*_+u*g)*D,t[8]=(o*P-a*A+l*S)*D,t[9]=(n*A-e*P-r*S)*D,t[10]=(f*T-x*_+v*b)*D,t[11]=(m*_-h*T-u*b)*D,t[12]=(a*R-o*E-c*S)*D,t[13]=(e*E-n*R+s*S)*D,t[14]=(x*g-f*M-p*b)*D,t[15]=(h*M-m*g+d*b)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,m=a+a,d=r*l,u=r*h,f=r*m,x=o*h,p=o*m,v=a*m,b=c*l,g=c*h,_=c*m,M=n.x,T=n.y,y=n.z;return s[0]=(1-(x+v))*M,s[1]=(u+_)*M,s[2]=(f-g)*M,s[3]=0,s[4]=(u-_)*T,s[5]=(1-(d+v))*T,s[6]=(p+b)*T,s[7]=0,s[8]=(f+g)*y,s[9]=(p-b)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=jr.set(s[0],s[1],s[2]).length(),a=jr.set(s[4],s[5],s[6]).length(),c=jr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gi.copy(this);let l=1/o,h=1/a,m=1/c;return Gi.elements[0]*=l,Gi.elements[1]*=l,Gi.elements[2]*=l,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=m,Gi.elements[9]*=m,Gi.elements[10]*=m,e.setFromRotationMatrix(Gi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Ei,c=!1){let l=this.elements,h=2*r/(e-t),m=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,x;if(c)f=r/(o-r),x=o*r/(o-r);else if(a===Ei)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===co)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=m,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ei,c=!1){let l=this.elements,h=2/(e-t),m=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),f,x;if(c)f=1/(o-r),x=o/(o-r);else if(a===Ei)f=-2/(o-r),x=-(o+r)/(o-r);else if(a===co)f=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=m,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};pl.prototype.isMatrix4=!0;var de=pl,jr=new nt,Gi=new de,a1=new nt(0,0,0),c1=new nt(1,1,1),Fs=new nt,hc=new nt,pi=new nt,od=new de,ad=new bn,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],m=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Le(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ad.setFromEuler(this),this.setFromQuaternion(ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l1=0,cd=new nt,Yr=new bn,xs=new de,uc=new nt,zo=new nt,h1=new nt,u1=new bn,ld=new nt(1,0,0),hd=new nt(0,1,0),ud=new nt(0,0,1),fd={type:"added"},f1={type:"removed"},Zr={type:"childadded",child:null},Hh={type:"childremoved",child:null},Pn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new Rn,n=new bn,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new we}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(ld,t)}rotateY(t){return this.rotateOnAxis(hd,t)}rotateZ(t){return this.rotateOnAxis(ud,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ld,t)}translateY(t){return this.translateOnAxis(hd,t)}translateZ(t){return this.translateOnAxis(ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uc.copy(t):uc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(zo,uc,this.up):xs.lookAt(uc,zo,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(xs),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fd),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(f1),Hh.child=t,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fd),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,t,h1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,u1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let m=c[l];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),m=o(t.shapes),d=o(t.skeletons),u=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pn.DEFAULT_UP=new nt(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},d1={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),v=this._getHandJoint(l,x);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}let h=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],d=h.position.distanceTo(m.position),u=.02,f=.005;l.inputState.pinching&&d>u+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},v0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},fc={h:0,s:0,l:0};function Wh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ge.workingColorSpace){if(t=Gu(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wh(o,r,t+1/3),this.g=Wh(o,r,t),this.b=Wh(o,r,t-1/3)}return Ge.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=v0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=oo(t.r),this.g=oo(t.g),this.b=oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Ge.workingToColorSpace(Zn.copy(this),t),Math.round(Le(Zn.r*255,0,255))*65536+Math.round(Le(Zn.g*255,0,255))*256+Math.round(Le(Zn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.workingToColorSpace(Zn.copy(this),e);let n=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let m=o-a;switch(l=h<=.5?m/(o+a):m/(2-o-a),o){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ge.workingColorSpace){return Ge.workingToColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=qe){Ge.workingToColorSpace(Zn.copy(this),t);let e=Zn.r,n=Zn.g,s=Zn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Os),this.setHSL(Os.h+t,Os.s+e,Os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Os),t.getHSL(fc);let n=Yo(Os.h,fc.h,e),s=Yo(Os.s,fc.s,e),r=Yo(Os.l,fc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new $t;$t.NAMES=v0;var na=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var mr=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new nt,vs=new nt,Xh=new nt,_s=new nt,Jr=new nt,Kr=new nt,dd=new nt,qh=new nt,jh=new nt,Yh=new nt,Zh=new sn,Jh=new sn,Kh=new sn,Gs=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vi.subVectors(s,e),vs.subVectors(n,e),Xh.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(vs),c=Vi.dot(Xh),l=vs.dot(vs),h=vs.dot(Xh),m=o*l-a*a;if(m===0)return r.set(0,0,0),null;let d=1/m,u=(l*c-a*h)*d,f=(o*h-a*c)*d;return r.set(1-u-f,f,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,_s)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_s.x),c.addScaledVector(o,_s.y),c.addScaledVector(a,_s.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zh.setScalar(0),Jh.setScalar(0),Kh.setScalar(0),Zh.fromBufferAttribute(t,e),Jh.fromBufferAttribute(t,n),Kh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zh,r.x),o.addScaledVector(Jh,r.y),o.addScaledVector(Kh,r.z),o}static isFrontFacing(t,e,n,s){return Vi.subVectors(n,e),vs.subVectors(t,e),Vi.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Vi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Jr.subVectors(s,n),Kr.subVectors(r,n),qh.subVectors(t,n);let c=Jr.dot(qh),l=Kr.dot(qh);if(c<=0&&l<=0)return e.copy(n);jh.subVectors(t,s);let h=Jr.dot(jh),m=Kr.dot(jh);if(h>=0&&m<=h)return e.copy(s);let d=c*m-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Jr,o);Yh.subVectors(t,r);let u=Jr.dot(Yh),f=Kr.dot(Yh);if(f>=0&&u<=f)return e.copy(r);let x=u*l-c*f;if(x<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(Kr,a);let p=h*f-u*m;if(p<=0&&m-h>=0&&u-f>=0)return dd.subVectors(r,s),a=(m-h)/(m-h+(u-f)),e.copy(s).addScaledVector(dd,a);let v=1/(p+x+d);return o=x*v,a=d*v,e.copy(n).addScaledVector(Jr,o).addScaledVector(Kr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dc.copy(n.boundingBox)),dc.applyMatrix4(t.matrixWorld),this.union(dc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ko),pc.subVectors(this.max,ko),$r.subVectors(t.a,ko),Qr.subVectors(t.b,ko),to.subVectors(t.c,ko),Bs.subVectors(Qr,$r),zs.subVectors(to,Qr),hr.subVectors($r,to);let e=[0,-Bs.z,Bs.y,0,-zs.z,zs.y,0,-hr.z,hr.y,Bs.z,0,-Bs.x,zs.z,0,-zs.x,hr.z,0,-hr.x,-Bs.y,Bs.x,0,-zs.y,zs.x,0,-hr.y,hr.x,0];return!$h(e,$r,Qr,to,pc)||(e=[1,0,0,0,1,0,0,0,1],!$h(e,$r,Qr,to,pc))?!1:(mc.crossVectors(Bs,zs),e=[mc.x,mc.y,mc.z],$h(e,$r,Qr,to,pc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ys=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Hi=new nt,dc=new Bn,$r=new nt,Qr=new nt,to=new nt,Bs=new nt,zs=new nt,hr=new nt,ko=new nt,pc=new nt,mc=new nt,ur=new nt;function $h(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ur.fromArray(i,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),c=t.dot(ur),l=e.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var gn=new nt,gc=new Ft,p1=0,tn=class extends Wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=u0,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?Hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gc.fromBufferAttribute(this,e),gc.applyMatrix3(t),this.setXY(e,gc.x,gc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):g0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):x0(t,this.array)}};var ia=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},m1=new Bn,Go=new nt,Qh=new nt,Ci=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):m1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);let e=Go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(Qh)),this.expandByPoint(Go.copy(t.center).sub(Qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},g1=0,Ai=new de,tu=new Pn,eo=new nt,mi=new Bn,Vo=new Bn,Cn=new nt,Xe=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gm(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,n){return Ai.makeTranslation(t,e,n),this.applyMatrix4(Ai),this}scale(t,e,n){return Ai.makeScale(t,e,n),this.applyMatrix4(Ai),this}lookAt(t){return tu.lookAt(t),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(mi.min,Vo.min),mi.expandByPoint(Cn),Cn.addVectors(mi.max,Vo.max),mi.expandByPoint(Cn)):(mi.expandByPoint(Vo.min),mi.expandByPoint(Vo.max))}mi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Cn.fromBufferAttribute(a,l),c&&(eo.fromBufferAttribute(t,l),Cn.add(eo)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new nt,c[R]=new nt;let h=new nt,m=new nt,d=new nt,u=new Ft,f=new Ft,x=new Ft,p=new nt,v=new nt;function b(R,A,E){l[R]=l[A]=l[E]=1,h.fromBufferAttribute(n,R),m.fromBufferAttribute(n,A),d.fromBufferAttribute(n,E),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,E),m.sub(h),d.sub(h),f.sub(u),x.sub(u);let P=1/(f.x*x.y-x.x*f.y);isFinite(P)&&(p.copy(m).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(P),v.copy(d).multiplyScalar(f.x).addScaledVector(m,-x.x).multiplyScalar(P),a[R].add(p),a[A].add(p),a[E].add(p),c[R].add(v),c[A].add(v),c[E].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let R=0,A=g.length;R<A;++R){let E=g[R],P=E.start,O=E.count;for(let C=P,D=P+O;C<D;C+=3)b(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new nt,M=new nt,T=new nt,y=new nt;function S(R){T.fromBufferAttribute(s,R),y.copy(T);let A=a[R];_.copy(A),_.sub(T.multiplyScalar(T.dot(A))).normalize(),M.crossVectors(y,A);let P=M.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,A=n.count;R<A;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new nt,r=new nt,o=new nt,a=new nt,c=new nt,l=new nt,h=new nt,m=new nt;if(t)for(let d=0,u=t.count;d<u;d+=3){let f=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),a.fromBufferAttribute(n,f),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,m=a.normalized,d=new l.constructor(c.length*h),u=0,f=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let v=0;v<h;v++)d[f++]=l[u++]}return new tn(d,h,m)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,m=l.length;h<m;h++){let d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let m=0,d=l.length;m<d;m++){let u=l[m];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],m=r[l];for(let d=0,u=m.length;d<u;d++)h.push(m[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let m=o[l];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eu=new nt,x1=new nt,v1=new we,gi=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eu.subVectors(n,e).cross(x1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||v1.getNormalMatrix(t),s=this.coplanarPoint(eu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_1=0,Ts=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=bo,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Aa,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uc,this.stencilZFail=Uc,this.stencilZPass=Uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xc=new nt,pd=new nt,Ri=class extends Pn{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){xc.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(xc);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){xc.setFromMatrixPosition(t.matrixWorld),pd.setFromMatrixPosition(this.matrixWorld);let n=xc.distanceTo(pd)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},bs=new nt,nu=new nt,vc=new nt,_c=new nt,po=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nu.copy(t).add(e).multiplyScalar(.5),vc.copy(e).sub(t).normalize(),_c.copy(this.origin).sub(nu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vc),a=_c.dot(this.direction),c=-_c.dot(vc),l=_c.lengthSq(),h=Math.abs(1-o*o),m,d,u,f;if(h>0)if(m=o*c-a,d=o*a-c,f=r*h,m>=0)if(d>=-f)if(d<=f){let x=1/h;m*=x,d*=x,u=m*(m+o*d+2*a)+d*(o*m+d+2*c)+l}else d=r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;else d=-r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;else d<=-f?(m=Math.max(0,-(-o*r+a)),d=m>0?-r:Math.min(Math.max(-r,-c),r),u=-m*m+d*(d+2*c)+l):d<=f?(m=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(m=Math.max(0,-(o*r+a)),d=m>0?r:Math.min(Math.max(-r,-c),r),u=-m*m+d*(d+2*c)+l);else d=o>0?-r:r,m=Math.max(0,-(o*d+a)),u=-m*m+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(nu).addScaledVector(vc,d),u}intersectSphere(t,e){if(t.radius<0)return null;bs.subVectors(t.center,this.origin);let n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-d.z)*m,c=(t.max.z-d.z)*m):(a=(t.max.z-d.z)*m,c=(t.min.z-d.z)*m),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,m=t.x-o.x,d=t.y-o.y,u=t.z-o.z,f=e.x-o.x,x=e.y-o.y,p=e.z-o.z,v=n.x-o.x,b=n.y-o.y,g=n.z-o.z,_=Math.abs(c),M=Math.abs(l),T=Math.abs(h),y,S,R,A,E,P,O,C,D,I,N,q;if(_>=M&&_>=T?(R=c,P=m,D=f,q=v,c>=0?(y=l,S=h,A=d,E=u,O=x,C=p,I=b,N=g):(y=h,S=l,A=u,E=d,O=p,C=x,I=g,N=b)):M>=T?(R=l,P=d,D=x,q=b,l>=0?(y=h,S=c,A=u,E=m,O=p,C=f,I=g,N=v):(y=c,S=h,A=m,E=u,O=f,C=p,I=v,N=g)):(R=h,P=u,D=p,q=g,h>=0?(y=c,S=l,A=m,E=d,O=f,C=x,I=v,N=b):(y=l,S=c,A=d,E=m,O=x,C=f,I=b,N=v)),R===0)return null;let tt=y/R,B=S/R,Y=1/R,$=A-tt*P,it=E-B*P,K=O-tt*D,z=C-B*D,st=I-tt*q,ot=N-B*q,Q=st*z-ot*K,ht=$*ot-it*st,lt=K*it-z*$;if(s){if(Q<0||ht<0||lt<0)return null}else if((Q<0||ht<0||lt<0)&&(Q>0||ht>0||lt>0))return null;let xt=Q+ht+lt;if(xt===0)return null;let bt=Y*(Q*P+ht*D+lt*q);return(xt>0?bt<0:bt>0)?null:this.at(bt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pi=class extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},md=new de,fr=new po,yc=new Ci,gd=new nt,bc=new nt,Mc=new nt,Sc=new nt,iu=new nt,Tc=new nt,xd=new nt,wc=new nt,Ve=class extends Pn{constructor(t=new Xe,e=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Tc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],m=r[c];h!==0&&(iu.fromBufferAttribute(m,t),o?Tc.addScaledVector(iu,h):Tc.addScaledVector(iu.sub(e),h))}e.add(Tc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(yc.containsPoint(fr.origin)===!1&&(fr.intersectSphere(yc,gd)===null||fr.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(md.copy(r).invert(),fr.copy(t.ray).applyMatrix4(md),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let p=d[f],v=o[p.materialIndex],b=Math.max(p.start,u.start),g=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let _=b,M=g;_<M;_+=3){let T=a.getX(_),y=a.getX(_+1),S=a.getX(_+2);s=Ac(this,v,t,n,l,h,m,T,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=f,v=x;p<v;p+=3){let b=a.getX(p),g=a.getX(p+1),_=a.getX(p+2);s=Ac(this,o,t,n,l,h,m,b,g,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let p=d[f],v=o[p.materialIndex],b=Math.max(p.start,u.start),g=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let _=b,M=g;_<M;_+=3){let T=_,y=_+1,S=_+2;s=Ac(this,v,t,n,l,h,m,T,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let p=f,v=x;p<v;p+=3){let b=p,g=p+1,_=p+2;s=Ac(this,o,t,n,l,h,m,b,g,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function y1(i,t,e,n,s,r,o,a){let c;if(t.side===Gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===cs,a),c===null)return null;wc.copy(a),wc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(wc);return l<e.near||l>e.far?null:{distance:l,point:wc.clone(),object:i}}function Ac(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,bc),i.getVertexPosition(c,Mc),i.getVertexPosition(l,Sc);let h=y1(i,t,e,n,bc,Mc,Sc,xd);if(h){let m=new nt;Gs.getBarycoord(xd,bc,Mc,Sc,m),s&&(h.uv=Gs.getInterpolatedAttribute(s,a,c,l,m,new Ft)),r&&(h.uv1=Gs.getInterpolatedAttribute(r,a,c,l,m,new Ft)),o&&(h.normal=Gs.getInterpolatedAttribute(o,a,c,l,m,new nt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new nt,materialIndex:0};Gs.getNormal(bc,Mc,Sc,d.normal),h.face=d,h.barycoord=m}return h}var In=class extends ni{constructor(t=null,e=1,n=1,s,r,o,a,c,l=fn,h=fn,m,d){super(null,o,a,c,l,h,s,r,m,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},no=new de,vd=new de,Ec=[],_d=new Bn,b1=new de,Ho=new Ve,Wo=new Ci,zn=class extends Ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,b1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),_d.copy(t.boundingBox).applyMatrix4(no),this.boundingBox.union(_d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),Wo.copy(t.boundingSphere).applyMatrix4(no),this.boundingSphere.union(Wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),t.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,no),vd.multiplyMatrices(n,no),Ho.matrixWorld=vd,Ho.raycast(t,Ec);for(let o=0,a=Ec.length;o<a;o++){let c=Ec[o];c.instanceId=r,c.object=this,e.push(c)}Ec.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new In(new Float32Array(s*this.count),s,this.count,Ys,Kn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dr=new Ci,M1=new Ft(.5,.5),Cc=new nt,Ii=class{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],m=r[5],d=r[6],u=r[7],f=r[8],x=r[9],p=r[10],v=r[11],b=r[12],g=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-o,u-h,v-f,M-b).normalize(),s[1].setComponents(l+o,u+h,v+f,M+b).normalize(),s[2].setComponents(l+a,u+m,v+x,M+g).normalize(),s[3].setComponents(l-a,u-m,v-x,M-g).normalize(),n)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,u-d,v-p,M-_).normalize();else if(s[4].setComponents(l-c,u-d,v-p,M-_).normalize(),e===Ei)s[5].setComponents(l+c,u+d,v+p,M+_).normalize();else if(e===co)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let e=M1.distanceTo(t.center);return dr.radius=.7071067811865476+e,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Cc.x=s.normal.x>0?t.max.x:t.min.x,Cc.y=s.normal.y>0?t.max.y:t.min.y,Cc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new de,Yc=class i{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ii),n[s].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ii),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ra=class extends ni{constructor(t=[],e=Tr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},an=class extends ni{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends ni{constructor(t,e,n=Xi,s,r,o,a=fn,c=fn,l,h=Ss,m=1){if(h!==Ss&&h!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:m};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oa=class extends ii{constructor(t,e=Xi,n=Tr,s,r,o=fn,a=fn,c,l=Ss){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},aa=class extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],m=[],d=0,u=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(m,2));function f(x,p,v,b,g,_,M,T,y,S,R){let A=_/y,E=M/S,P=_/2,O=M/2,C=T/2,D=y+1,I=S+1,N=0,q=0,tt=new nt;for(let B=0;B<I;B++){let Y=B*E-O;for(let $=0;$<D;$++){let it=$*A-P;tt[x]=it*b,tt[p]=Y*g,tt[v]=C,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[p]=0,tt[v]=T>0?1:-1,h.push(tt.x,tt.y,tt.z),m.push($/y),m.push(1-B/S),N+=1}}for(let B=0;B<S;B++)for(let Y=0;Y<y;Y++){let $=d+Y+D*B,it=d+Y+D*(B+1),K=d+(Y+1)+D*(B+1),z=d+(Y+1)+D*B;c.push($,it,z),c.push(it,K,z),q+=6}a.addGroup(u,q,R),u+=q,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xi=class i extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],d=[],u=[],f=0,x=[],p=n/2,v=0;b(),o===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(u,2));function b(){let _=new nt,M=new nt,T=0,y=(e-t)/n;for(let S=0;S<=r;S++){let R=[],A=S/r,E=A*(e-t)+t;for(let P=0;P<=s;P++){let O=P/s,C=O*c+a,D=Math.sin(C),I=Math.cos(C);M.x=E*D,M.y=-A*n+p,M.z=E*I,m.push(M.x,M.y,M.z),_.set(D,y,I).normalize(),d.push(_.x,_.y,_.z),u.push(O,1-A),R.push(f++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=x[R][S],E=x[R+1][S],P=x[R+1][S+1],O=x[R][S+1];(t>0||R!==0)&&(h.push(A,E,O),T+=3),(e>0||R!==r-1)&&(h.push(E,P,O),T+=3)}l.addGroup(v,T,0),v+=T}function g(_){let M=f,T=new Ft,y=new nt,S=0,R=_===!0?t:e,A=_===!0?1:-1;for(let P=1;P<=s;P++)m.push(0,p*A,0),d.push(0,A,0),u.push(.5,.5),f++;let E=f;for(let P=0;P<=s;P++){let C=P/s*c+a,D=Math.cos(C),I=Math.sin(C);y.x=R*I,y.y=p*A,y.z=R*D,m.push(y.x,y.y,y.z),d.push(0,A,0),T.x=D*.5+.5,T.y=I*.5*A+.5,u.push(T.x,T.y),f++}for(let P=0;P<s;P++){let O=M+P,C=E+P;_===!0?h.push(C,C+1,O):h.push(C+1,C,O),S+=3}l.addGroup(v,S,_===!0?1:2),v+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zc=class i extends Xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let g=new nt,_=new nt,M=new nt;for(let T=0;T<e.length;T+=3)u(e[T+0],g),u(e[T+1],_),u(e[T+2],M),c(g,_,M,b)}function c(b,g,_,M){let T=M+1,y=[];for(let S=0;S<=T;S++){y[S]=[];let R=b.clone().lerp(_,S/T),A=g.clone().lerp(_,S/T),E=T-S;for(let P=0;P<=E;P++)P===0&&S===T?y[S][P]=R:y[S][P]=R.clone().lerp(A,P/E)}for(let S=0;S<T;S++)for(let R=0;R<2*(T-S)-1;R++){let A=Math.floor(R/2);R%2===0?(d(y[S][A+1]),d(y[S+1][A]),d(y[S][A])):(d(y[S][A+1]),d(y[S+1][A+1]),d(y[S+1][A]))}}function l(b){let g=new nt;for(let _=0;_<r.length;_+=3)g.x=r[_+0],g.y=r[_+1],g.z=r[_+2],g.normalize().multiplyScalar(b),r[_+0]=g.x,r[_+1]=g.y,r[_+2]=g.z}function h(){let b=new nt;for(let g=0;g<r.length;g+=3){b.x=r[g+0],b.y=r[g+1],b.z=r[g+2];let _=p(b)/2/Math.PI+.5,M=v(b)/Math.PI+.5;o.push(_,1-M)}f(),m()}function m(){for(let b=0;b<o.length;b+=6){let g=o[b+0],_=o[b+2],M=o[b+4],T=Math.max(g,_,M),y=Math.min(g,_,M);T>.9&&y<.1&&(g<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),M<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function u(b,g){let _=b*3;g.x=t[_+0],g.y=t[_+1],g.z=t[_+2]}function f(){let b=new nt,g=new nt,_=new nt,M=new nt,T=new Ft,y=new Ft,S=new Ft;for(let R=0,A=0;R<r.length;R+=9,A+=6){b.set(r[R+0],r[R+1],r[R+2]),g.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),T.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),M.copy(b).add(g).add(_).divideScalar(3);let E=p(M);x(T,A+0,b,E),x(y,A+2,g,E),x(S,A+4,_,E)}}function x(b,g,_,M){M<0&&b.x===1&&(o[g]=b.x-1),_.x===0&&_.z===0&&(o[g]=M/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function v(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ft:new nt);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,s=[],r=[],o=[],a=new nt,c=new de;for(let u=0;u<=t;u++){let f=u/t;s[u]=this.getTangentAt(f,new nt)}r[0]=new nt,o[0]=new nt;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),m<=l&&(l=m,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Le(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,f))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Le(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let f=1;f<=t;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],u*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mo=class extends vi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*m+this.aX,l=d*m+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jc=class extends mo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,m){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+m)+(c-a)/m;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bd=new nt,Md=new nt,su=new Wu,ru=new Wu,ou=new Wu,go=class extends vi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new nt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Md.subVectors(s[0],s[1]).add(s[0]),l=Md);let m=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(m),u),x=Math.pow(m.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),f<1e-4&&(f=x),p<1e-4&&(p=x),su.initNonuniformCatmullRom(l.x,m.x,d.x,h.x,f,x,p),ru.initNonuniformCatmullRom(l.y,m.y,d.y,h.y,f,x,p),ou.initNonuniformCatmullRom(l.z,m.z,d.z,h.z,f,x,p)}else this.curveType==="catmullrom"&&(su.initCatmullRom(l.x,m.x,d.x,h.x,this.tension),ru.initCatmullRom(l.y,m.y,d.y,h.y,this.tension),ou.initCatmullRom(l.z,m.z,d.z,h.z,this.tension));return n.set(su.calc(c),ru.calc(c),ou.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function S1(i,t){let e=1-i;return e*e*t}function T1(i,t){return 2*(1-i)*i*t}function w1(i,t){return i*i*t}function Zo(i,t,e,n){return S1(i,t)+T1(i,e)+w1(i,n)}function A1(i,t){let e=1-i;return e*e*e*t}function E1(i,t){let e=1-i;return 3*e*e*i*t}function C1(i,t){return 3*(1-i)*i*i*t}function R1(i,t){return i*i*i*t}function Jo(i,t,e,n,s){return A1(i,t)+E1(i,e)+C1(i,n)+R1(i,s)}var ca=class extends vi{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(t,s.x,r.x,o.x,a.x),Jo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kc=class extends vi{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(t,s.x,r.x,o.x,a.x),Jo(t,s.y,r.y,o.y,a.y),Jo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends vi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$c=class extends vi{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends vi{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zo(t,s.x,r.x,o.x),Zo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qc=class extends vi{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zo(t,s.x,r.x,o.x),Zo(t,s.y,r.y,o.y),Zo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(Sd(a,c.x,l.x,h.x,m.x),Sd(a,c.y,l.y,h.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},fu=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:go,CubicBezierCurve:ca,CubicBezierCurve3:Kc,EllipseCurve:mo,LineCurve:la,LineCurve3:$c,QuadraticBezierCurve:ha,QuadraticBezierCurve3:Qc,SplineCurve:ua}),tl=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new fu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fa=class extends tl{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new la(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ha(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ca(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ua(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new mo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let m=l.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ss=class extends fa{constructor(t){super(t),this.uuid=Er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new fa().fromJSON(s))}return this}};function P1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=U1(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,m=c;for(let d=e;d<s;d+=e){let u=i[d],f=i[d+1];u<a&&(a=u),f<c&&(c=f),u>h&&(h=u),f>m&&(m=f)}l=Math.max(h-a,m-c),l=l!==0?32767/l:0}return da(r,o,e,a,c,l,0),o}function _0(i,t,e,n,s){let r;if(s===q1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Td(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Td(o/n|0,i[o],i[o+1],r);return r&&xo(r,r.next)&&(ma(r),r=r.next),r}function xr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xo(e,e.next)||ln(e.prev,e,e.next)===0)){if(ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function da(i,t,e,n,s,r,o){if(!i)return;!o&&r&&k1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?L1(i,n,s,r):I1(i)){t.push(c.i,i.i,l.i),ma(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=D1(xr(i),t),da(i,t,e,n,s,r,2)):o===2&&N1(i,t,e,n,s,r):da(xr(i),t,e,n,s,r,1);break}}}function I1(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),m=Math.min(a,c,l),d=Math.max(s,r,o),u=Math.max(a,c,l),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=m&&f.y<=u&&Xo(s,a,r,c,o,l,f.x,f.y)&&ln(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function L1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ln(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,m=r.y,d=o.y,u=Math.min(a,c,l),f=Math.min(h,m,d),x=Math.max(a,c,l),p=Math.max(h,m,d),v=du(u,f,t,e,n),b=du(x,p,t,e,n),g=i.prevZ,_=i.nextZ;for(;g&&g.z>=v&&_&&_.z<=b;){if(g.x>=u&&g.x<=x&&g.y>=f&&g.y<=p&&g!==s&&g!==o&&Xo(a,h,c,m,l,d,g.x,g.y)&&ln(g.prev,g,g.next)>=0||(g=g.prevZ,_.x>=u&&_.x<=x&&_.y>=f&&_.y<=p&&_!==s&&_!==o&&Xo(a,h,c,m,l,d,_.x,_.y)&&ln(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;g&&g.z>=v;){if(g.x>=u&&g.x<=x&&g.y>=f&&g.y<=p&&g!==s&&g!==o&&Xo(a,h,c,m,l,d,g.x,g.y)&&ln(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;_&&_.z<=b;){if(_.x>=u&&_.x<=x&&_.y>=f&&_.y<=p&&_!==s&&_!==o&&Xo(a,h,c,m,l,d,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function D1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!xo(n,s)&&b0(n,e,e.next,s)&&pa(n,s)&&pa(s,n)&&(t.push(n.i,e.i,s.i),ma(e),ma(e.next),e=i=s),e=e.next}while(e!==i);return xr(e)}function N1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&H1(o,a)){let c=M0(o,a);o=xr(o,o.next),c=xr(c,c.next),da(o,t,e,n,s,r,0),da(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function U1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=_0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(V1(l))}s.sort(F1);for(let r=0;r<s.length;r++)e=O1(s[r],e);return e}function F1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function O1(i,t){let e=B1(i,t);if(!e)return t;let n=M0(e,i);return xr(n,n.next),xr(e,e.next)}function B1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(xo(i,e))return e;do{if(xo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&y0(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);pa(e,i)&&(m<h||m===h&&(e.x>o.x||e.x===o.x&&z1(o,e)))&&(o=e,h=m)}e=e.next}while(e!==a);return o}function z1(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function k1(i,t,e,n){let s=i;do s.z===0&&(s.z=du(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,G1(s)}function G1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function du(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function V1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function y0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Xo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&y0(i,t,e,n,s,r,o,a)}function H1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!W1(i,t)&&(pa(i,t)&&pa(t,i)&&X1(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||xo(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xo(i,t){return i.x===t.x&&i.y===t.y}function b0(i,t,e,n){let s=Pc(ln(i,t,e)),r=Pc(ln(i,t,n)),o=Pc(ln(e,n,i)),a=Pc(ln(e,n,t));return!!(s!==r&&o!==a||s===0&&Rc(i,e,t)||r===0&&Rc(i,n,t)||o===0&&Rc(e,i,n)||a===0&&Rc(e,t,n))}function Rc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Pc(i){return i>0?1:i<0?-1:0}function W1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&b0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pa(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function X1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function M0(i,t){let e=pu(i.i,i.x,i.y),n=pu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Td(i,t,e,n){let s=pu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function q1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mu=class{static triangulate(t,e,n=2){return P1(t,e,n)}},is=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wd(t),Ad(n,t);let o=t.length;e.forEach(wd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ad(n,e[c]);let a=mu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vo=class i extends Xe{constructor(t=new ss([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:j1,g,_=!1,M,T,y,S;if(v){g=v.getSpacedPoints(h),_=!0,d=!1;let mt=v.isCatmullRomCurve3?v.closed:!1;M=v.computeFrenetFrames(h,mt),T=new nt,y=new nt,S=new nt}d||(p=0,u=0,f=0,x=0);let R=a.extractPoints(l),A=R.shape,E=R.holes;if(!is.isClockWise(A)){A=A.reverse();for(let mt=0,Mt=E.length;mt<Mt;mt++){let wt=E[mt];is.isClockWise(wt)&&(E[mt]=wt.reverse())}}function O(mt){let wt=10000000000000001e-36,Lt=mt[0];for(let Dt=1;Dt<=mt.length;Dt++){let Xt=Dt%mt.length,kt=mt[Xt],se=kt.x-Lt.x,Kt=kt.y-Lt.y,xe=se*se+Kt*Kt,ft=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Lt.x),Math.abs(Lt.y)),Te=wt*ft*ft;if(xe<=Te){mt.splice(Xt,1),Dt--;continue}Lt=kt}}O(A),E.forEach(O);let C=E.length,D=A;for(let mt=0;mt<C;mt++){let Mt=E[mt];A=A.concat(Mt)}function I(mt,Mt,wt){return Mt||Se("ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(Mt,wt)}let N=A.length;function q(mt,Mt,wt){let Lt,Dt,Xt,kt=mt.x-Mt.x,se=mt.y-Mt.y,Kt=wt.x-mt.x,xe=wt.y-mt.y,ft=kt*kt+se*se,Te=kt*xe-se*Kt;if(Math.abs(Te)>Number.EPSILON){let be=Math.sqrt(ft),Ae=Math.sqrt(Kt*Kt+xe*xe),qt=Mt.x-se/be,en=Mt.y+kt/be,he=wt.x-xe/Ae,fe=wt.y+Kt/Ae,Z=((he-qt)*xe-(fe-en)*Kt)/(kt*xe-se*Kt);Lt=qt+kt*Z-mt.x,Dt=en+se*Z-mt.y;let F=Lt*Lt+Dt*Dt;if(F<=2)return new Ft(Lt,Dt);Xt=Math.sqrt(F/2)}else{let be=!1;kt>Number.EPSILON?Kt>Number.EPSILON&&(be=!0):kt<-Number.EPSILON?Kt<-Number.EPSILON&&(be=!0):Math.sign(se)===Math.sign(xe)&&(be=!0),be?(Lt=-se,Dt=kt,Xt=Math.sqrt(ft)):(Lt=kt,Dt=se,Xt=Math.sqrt(ft/2))}return new Ft(Lt/Xt,Dt/Xt)}let tt=[];for(let mt=0,Mt=D.length,wt=Mt-1,Lt=mt+1;mt<Mt;mt++,wt++,Lt++)wt===Mt&&(wt=0),Lt===Mt&&(Lt=0),tt[mt]=q(D[mt],D[wt],D[Lt]);let B=[],Y,$=tt.concat();for(let mt=0,Mt=C;mt<Mt;mt++){let wt=E[mt];Y=[];for(let Lt=0,Dt=wt.length,Xt=Dt-1,kt=Lt+1;Lt<Dt;Lt++,Xt++,kt++)Xt===Dt&&(Xt=0),kt===Dt&&(kt=0),Y[Lt]=q(wt[Lt],wt[Xt],wt[kt]);B.push(Y),$=$.concat(Y)}let it;if(p===0)it=is.triangulateShape(D,E);else{let mt=[],Mt=[];for(let wt=0;wt<p;wt++){let Lt=wt/p,Dt=u*Math.cos(Lt*Math.PI/2),Xt=f*Math.sin(Lt*Math.PI/2)+x;for(let kt=0,se=D.length;kt<se;kt++){let Kt=I(D[kt],tt[kt],Xt);ht(Kt.x,Kt.y,-Dt),Lt===0&&mt.push(Kt)}for(let kt=0,se=C;kt<se;kt++){let Kt=E[kt];Y=B[kt];let xe=[];for(let ft=0,Te=Kt.length;ft<Te;ft++){let be=I(Kt[ft],Y[ft],Xt);ht(be.x,be.y,-Dt),Lt===0&&xe.push(be)}Lt===0&&Mt.push(xe)}}it=is.triangulateShape(mt,Mt)}let K=it.length,z=f+x;for(let mt=0;mt<N;mt++){let Mt=d?I(A[mt],$[mt],z):A[mt];_?(y.copy(M.normals[0]).multiplyScalar(Mt.x),T.copy(M.binormals[0]).multiplyScalar(Mt.y),S.copy(g[0]).add(y).add(T),ht(S.x,S.y,S.z)):ht(Mt.x,Mt.y,0)}for(let mt=1;mt<=h;mt++)for(let Mt=0;Mt<N;Mt++){let wt=d?I(A[Mt],$[Mt],z):A[Mt];_?(y.copy(M.normals[mt]).multiplyScalar(wt.x),T.copy(M.binormals[mt]).multiplyScalar(wt.y),S.copy(g[mt]).add(y).add(T),ht(S.x,S.y,S.z)):ht(wt.x,wt.y,m/h*mt)}for(let mt=p-1;mt>=0;mt--){let Mt=mt/p,wt=u*Math.cos(Mt*Math.PI/2),Lt=f*Math.sin(Mt*Math.PI/2)+x;for(let Dt=0,Xt=D.length;Dt<Xt;Dt++){let kt=I(D[Dt],tt[Dt],Lt);ht(kt.x,kt.y,m+wt)}for(let Dt=0,Xt=E.length;Dt<Xt;Dt++){let kt=E[Dt];Y=B[Dt];for(let se=0,Kt=kt.length;se<Kt;se++){let xe=I(kt[se],Y[se],Lt);_?ht(xe.x,xe.y+g[h-1].y,g[h-1].x+wt):ht(xe.x,xe.y,m+wt)}}}st(),ot();function st(){let mt=s.length/3;if(d){let Mt=0,wt=N*Mt;for(let Lt=0;Lt<K;Lt++){let Dt=it[Lt];lt(Dt[2]+wt,Dt[1]+wt,Dt[0]+wt)}Mt=h+p*2,wt=N*Mt;for(let Lt=0;Lt<K;Lt++){let Dt=it[Lt];lt(Dt[0]+wt,Dt[1]+wt,Dt[2]+wt)}}else{for(let Mt=0;Mt<K;Mt++){let wt=it[Mt];lt(wt[2],wt[1],wt[0])}for(let Mt=0;Mt<K;Mt++){let wt=it[Mt];lt(wt[0]+N*h,wt[1]+N*h,wt[2]+N*h)}}n.addGroup(mt,s.length/3-mt,0)}function ot(){let mt=s.length/3,Mt=0;Q(D,Mt),Mt+=D.length;for(let wt=0,Lt=E.length;wt<Lt;wt++){let Dt=E[wt];Q(Dt,Mt),Mt+=Dt.length}n.addGroup(mt,s.length/3-mt,1)}function Q(mt,Mt){let wt=mt.length;for(;--wt>=0;){let Lt=wt,Dt=wt-1;Dt<0&&(Dt=mt.length-1);for(let Xt=0,kt=h+p*2;Xt<kt;Xt++){let se=N*Xt,Kt=N*(Xt+1),xe=Mt+Lt+se,ft=Mt+Dt+se,Te=Mt+Dt+Kt,be=Mt+Lt+Kt;xt(xe,ft,Te,be)}}}function ht(mt,Mt,wt){c.push(mt),c.push(Mt),c.push(wt)}function lt(mt,Mt,wt){bt(mt),bt(Mt),bt(wt);let Lt=s.length/3,Dt=b.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);Ct(Dt[0]),Ct(Dt[1]),Ct(Dt[2])}function xt(mt,Mt,wt,Lt){bt(mt),bt(Mt),bt(Lt),bt(Mt),bt(wt),bt(Lt);let Dt=s.length/3,Xt=b.generateSideWallUV(n,s,Dt-6,Dt-3,Dt-2,Dt-1);Ct(Xt[0]),Ct(Xt[1]),Ct(Xt[3]),Ct(Xt[1]),Ct(Xt[2]),Ct(Xt[3])}function bt(mt){s.push(c[mt*3+0]),s.push(c[mt*3+1]),s.push(c[mt*3+2])}function Ct(mt){r.push(mt.x),r.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Y1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fu[s.type]().fromJSON(s)),new i(n,t.options)}},j1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Ft(r,o),new Ft(a,c),new Ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],m=t[n*3+2],d=t[s*3],u=t[s*3+1],f=t[s*3+2],x=t[r*3],p=t[r*3+1],v=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ft(o,1-c),new Ft(l,1-m),new Ft(d,1-f),new Ft(x,1-v)]:[new Ft(a,1-c),new Ft(h,1-m),new Ft(u,1-f),new Ft(p,1-v)]}};function Y1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ga=class i extends Zc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var dn=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,m=t/a,d=e/c,u=[],f=[],x=[],p=[];for(let v=0;v<h;v++){let b=v*d-o;for(let g=0;g<l;g++){let _=g*m-r;f.push(_,-b,0),x.push(0,0,1),p.push(g/a),p.push(1-v/c)}}for(let v=0;v<c;v++)for(let b=0;b<a;b++){let g=b+l*v,_=b+l*(v+1),M=b+1+l*(v+1),T=b+1+l*v;u.push(g,_,T),u.push(_,M,T)}this.setIndex(u),this.setAttribute("position",new me(f,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vr=class i extends Xe{constructor(t=new ss([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(r,3)),this.setAttribute("uv",new me(o,2));function l(h){let m=s.length/3,d=h.extractPoints(e),u=d.shape,f=d.holes;is.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,v=f.length;p<v;p++){let b=f[p];is.isClockWise(b)===!0&&(f[p]=b.reverse())}let x=is.triangulateShape(u,f);for(let p=0,v=f.length;p<v;p++){let b=f[p];u=u.concat(b)}for(let p=0,v=u.length;p<v;p++){let b=u[p];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let p=0,v=x.length;p<v;p++){let b=x[p],g=b[0]+m,_=b[1]+m,M=b[2]+m;n.push(g,_,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Z1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Z1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var rs=class i extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],m=new nt,d=new nt,u=[],f=[],x=[],p=[];for(let v=0;v<=n;v++){let b=[],g=v/n,_=o+g*a,M=t*Math.cos(_),T=Math.sqrt(t*t-M*M),y=0;v===0&&o===0?y=.5/e:v===n&&c===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let R=S/e,A=s+R*r;m.x=-T*Math.cos(A),m.y=M,m.z=T*Math.sin(A),f.push(m.x,m.y,m.z),d.copy(m).normalize(),x.push(d.x,d.y,d.z),p.push(R+y,1-g),b.push(l++)}h.push(b)}for(let v=0;v<n;v++)for(let b=0;b<e;b++){let g=h[v][b+1],_=h[v][b],M=h[v+1][b],T=h[v+1][b+1];(v!==0||o>0)&&u.push(g,_,T),(v!==n-1||c<Math.PI)&&u.push(_,M,T)}this.setIndex(u),this.setAttribute("position",new me(f,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vs=class i extends Xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],m=[],d=new nt,u=new nt,f=new nt;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let v=0;v<=s;v++){let b=v/s*r;u.x=(t+e*Math.cos(p))*Math.cos(b),u.y=(t+e*Math.cos(p))*Math.sin(b),u.z=e*Math.sin(p),l.push(u.x,u.y,u.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),f.subVectors(u,d).normalize(),h.push(f.x,f.y,f.z),m.push(v/s),m.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let v=(s+1)*x+p-1,b=(s+1)*(x-1)+p-1,g=(s+1)*(x-1)+p,_=(s+1)*x+p;c.push(v,b,_),c.push(b,g,_)}this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ed(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ed(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function $n(i){let t={};for(let e=0;e<i.length;e++){let n=Cr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ed(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function J1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var S0={clone:Cr,merge:$n},K1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K1,this.fragmentShader=$1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cr(t.uniforms),this.uniformsGroups=J1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new we().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},el=class extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ke=class extends Ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _r=class extends Ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},os=class extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function io(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ic(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hu:r=t,a=2*e-n;break;case uu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case hu:o=t,c=2*n-e;break;case uu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(n-e)/(s-e),x=f*f,p=x*f,v=-d*p+2*d*x-d*f,b=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*f+1,g=(-1-u)*p+(1.5+u)*x+.5*f,_=u*p-u*x;for(let M=0;M!==a;++M)r[M]=v*o[h+M]+b*o[l+M]+g*o[c+M]+_*o[m+M];return r}},sl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),m=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*m+o[c+d]*h;return r}},rl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ol=class extends Hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let f=(n-e)/(s-e),x=1-f;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*f;return r}let d=a*2,u=t-1;for(let f=0;f!==a;++f){let x=o[l+f],p=o[c+f],v=u*d+f*2,b=m[v],g=m[v+1],_=t*d+f*2,M=h[_],T=h[_+1],y=tg(n,e,b,M,s);r[f]=T0(y,x,g,T,p)}return r}};function T0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Q1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=T0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Q1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var _i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ic(t.settings)&&(n.settings={inTangents:io(t.settings.inTangents,Array),outTangents:io(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Wc:e=this.InterpolantFactoryMethodLinear;break;case Nc:e=this.InterpolantFactoryMethodSmooth;break;case cu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return _e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return Nc;case this.InterpolantFactoryMethodBezier:return cu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ic(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ic(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Se("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Se("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Vm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Se("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let m=a*n,d=m-n,u=m+n;for(let f=0;f!==n;++f){let x=e[m+f];if(x!==e[d+f]||x!==e[u+f]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let m=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[m+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ic(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Wc;var Ws=class extends _i{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ko;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="color";var cl=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="number";var ll=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},xa=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends _i{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Ko;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="vector";var ul=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,m){return l.push(h,m),this},this.removeHandler=function(h){let m=l.indexOf(h);return m!==-1&&l.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=l.length;m<d;m+=2){let u=l[m],f=l[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},w0=new ul,fl=class{constructor(t){this.manager=t!==void 0?t:w0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var va=class extends Pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var au=new de,Pd=new nt,Id=new nt,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pd),Id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(au,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===co||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(au)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lc=new nt,Dc=new bn,es=new nt,yr=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lc,Dc,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Dc,es.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Lc,Dc,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Dc,es.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ks=new nt,Ld=new Ft,Dd=new Ft,Jn=class extends yr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,Ld,Dd),e.subVectors(Dd,Ld)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gu=class extends _a{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}},ya=class extends va{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},br=class extends yr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xu=class extends _a{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new xu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ma=class extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var so=-90,ro=1,as=class extends Pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(so,ro,t,e);s.layers=this.layers,this.add(s);let r=new Jn(so,ro,t,e);r.layers=this.layers,this.add(r);let o=new Jn(so,ro,t,e);o.layers=this.layers,this.add(o);let a=new Jn(so,ro,t,e);a.layers=this.layers,this.add(a);let c=new Jn(so,ro,t,e);c.layers=this.layers,this.add(c);let l=new Jn(so,ro,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,d,u),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},dl=class extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qu="\\[\\]\\.:\\/",eg=new RegExp("["+qu+"]","g"),ju="[^"+qu+"]",ng="[^"+qu.replace("\\.","")+"]",ig=/((?:WC+[\/:])*)/.source.replace("WC",ju),sg=/(WCOD+)?/.source.replace("WCOD",ng),rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),ag=new RegExp("^"+ig+sg+rg+og+"$"),cg=["material","materials","bones","map"],vu=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(eg,"")}static parseTrackName(t){let e=ag.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Se("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=vu;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vy=new Float32Array(1);var _o=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qu=class Qu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Qu.prototype.isMatrix2=!0;var _u=Qu;var Sa=class extends Wi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Yu(i,t,e,n){let s=lg(n);switch(e){case Uu:return i*t;case Ys:return i*t/s.components*s.byteLength;case Sl:return i*t/s.components*s.byteLength;case Li:return i*t*2/s.components*s.byteLength;case Tl:return i*t*2/s.components*s.byteLength;case Ra:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case wl:return i*t*4/s.components*s.byteLength;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:case Rl:return Math.max(i,16)*Math.max(t,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Il:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Na:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Kl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ql:case th:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lg(i){switch(i){case Dn:case Lu:return{byteLength:1,components:1};case So:case Du:case si:return{byteLength:2,components:1};case bl:case Ml:return{byteLength:2,components:4};case Xi:case yl:case Kn:return{byteLength:4,components:1};case Nu:case Ca:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function j0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ug(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,m=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,c,l){let h=c.array,m=c.updateRanges;if(i.bindBuffer(l,a),m.length===0)i.bufferSubData(l,0,h);else{m.sort((u,f)=>u.start-f.start);let d=0;for(let u=1;u<m.length;u++){let f=m[d],x=m[u];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,m[d]=x)}m.length=d+1;for(let u=0,f=m.length;u<f;u++){let x=m[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dg=`#ifdef USE_ALPHAHASH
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
#endif`,pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,_g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yg=`#ifdef USE_BATCHING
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
#endif`,bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ag=`#ifdef USE_BUMPMAP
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ug=`#define PI 3.141592653589793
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
} // validated`,Fg=`vec3 transformedNormal = objectNormal;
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
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i2=`#ifdef USE_ENVMAP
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
#endif`,s2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c2=`PhysicalMaterial material;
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
#endif`,l2=`uniform sampler2D dfgLUT;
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
}`,h2=`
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
#endif`,u2=`#if defined( RE_IndirectDiffuse )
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
#endif`,f2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b2=`#if defined( USE_POINTS_UV )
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
#endif`,M2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w2=`#if defined( USE_MORPHCOLORS )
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
#endif`,A2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E2=`#ifdef USE_MORPHTARGETS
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
#endif`,C2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N2=`#ifdef USE_NORMALMAP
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
#endif`,U2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J2=`float getShadowMask() {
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
}`,K2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$2=`#ifdef USE_SKINNING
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
#endif`,Q2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fx=`uniform sampler2D t2D;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform float backgroundBlurriness;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,yx=`#define DISTANCE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ex=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Rx=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Ix=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,Ux=`#define STANDARD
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
}`,Fx=`#define STANDARD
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
}`,Ox=`#define TOON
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
}`,Bx=`#define TOON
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
}`,zx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Vx=`uniform vec3 color;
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
}`,Hx=`uniform float rotation;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:fg,alphahash_pars_fragment:dg,alphamap_fragment:pg,alphamap_pars_fragment:mg,alphatest_fragment:gg,alphatest_pars_fragment:xg,aomap_fragment:vg,aomap_pars_fragment:_g,batching_pars_vertex:yg,batching_vertex:bg,begin_vertex:Mg,beginnormal_vertex:Sg,bsdfs:Tg,iridescence_fragment:wg,bumpmap_pars_fragment:Ag,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Cg,clipping_planes_pars_vertex:Rg,clipping_planes_vertex:Pg,color_fragment:Ig,color_pars_fragment:Lg,color_pars_vertex:Dg,color_vertex:Ng,common:Ug,defaultnormal_vertex:Fg,displacementmap_pars_vertex:Og,displacementmap_vertex:Bg,emissivemap_fragment:zg,emissivemap_pars_fragment:kg,colorspace_fragment:Gg,colorspace_pars_fragment:Vg,envmap_fragment:Hg,envmap_common_pars_fragment:Wg,envmap_pars_fragment:Xg,envmap_pars_vertex:qg,envmap_physical_pars_fragment:i2,envmap_vertex:jg,fog_vertex:Yg,fog_pars_vertex:Zg,fog_fragment:Jg,fog_pars_fragment:Kg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Qg,lights_lambert_fragment:t2,lights_lambert_pars_fragment:e2,lights_pars_begin:n2,lights_toon_fragment:s2,lights_toon_pars_fragment:r2,lights_phong_fragment:o2,lights_phong_pars_fragment:a2,lights_physical_fragment:c2,lights_physical_pars_fragment:l2,lights_fragment_begin:h2,lights_fragment_maps:u2,lights_fragment_end:f2,lightprobes_pars_fragment:d2,logdepthbuf_fragment:p2,logdepthbuf_pars_fragment:m2,logdepthbuf_pars_vertex:g2,logdepthbuf_vertex:x2,map_fragment:v2,map_pars_fragment:_2,map_particle_fragment:y2,map_particle_pars_fragment:b2,metalnessmap_fragment:M2,metalnessmap_pars_fragment:S2,morphinstance_vertex:T2,morphcolor_vertex:w2,morphnormal_vertex:A2,morphtarget_pars_vertex:E2,morphtarget_vertex:C2,normal_fragment_begin:R2,normal_fragment_maps:P2,normal_pars_fragment:I2,normal_pars_vertex:L2,normal_vertex:D2,normalmap_pars_fragment:N2,clearcoat_normal_fragment_begin:U2,clearcoat_normal_fragment_maps:F2,clearcoat_pars_fragment:O2,iridescence_pars_fragment:B2,opaque_fragment:z2,packing:k2,premultiplied_alpha_fragment:G2,project_vertex:V2,dithering_fragment:H2,dithering_pars_fragment:W2,roughnessmap_fragment:X2,roughnessmap_pars_fragment:q2,shadowmap_pars_fragment:j2,shadowmap_pars_vertex:Y2,shadowmap_vertex:Z2,shadowmask_pars_fragment:J2,skinbase_vertex:K2,skinning_pars_vertex:$2,skinning_vertex:Q2,skinnormal_vertex:tx,specularmap_fragment:ex,specularmap_pars_fragment:nx,tonemapping_fragment:ix,tonemapping_pars_fragment:sx,transmission_fragment:rx,transmission_pars_fragment:ox,uv_pars_fragment:ax,uv_pars_vertex:cx,uv_vertex:lx,worldpos_vertex:hx,background_vert:ux,background_frag:fx,backgroundCube_vert:dx,backgroundCube_frag:px,cube_vert:mx,cube_frag:gx,depth_vert:xx,depth_frag:vx,distance_vert:_x,distance_frag:yx,equirect_vert:bx,equirect_frag:Mx,linedashed_vert:Sx,linedashed_frag:Tx,meshbasic_vert:wx,meshbasic_frag:Ax,meshlambert_vert:Ex,meshlambert_frag:Cx,meshmatcap_vert:Rx,meshmatcap_frag:Px,meshnormal_vert:Ix,meshnormal_frag:Lx,meshphong_vert:Dx,meshphong_frag:Nx,meshphysical_vert:Ux,meshphysical_frag:Fx,meshtoon_vert:Ox,meshtoon_frag:Bx,points_vert:zx,points_frag:kx,shadow_vert:Gx,shadow_frag:Vx,sprite_vert:Hx,sprite_frag:Wx},Jt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},hs={basic:{uniforms:$n([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:$n([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:$n([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:$n([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:$n([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new $t(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:$n([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:$n([Jt.points,Jt.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:$n([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:$n([Jt.common,Jt.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:$n([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:$n([Jt.sprite,Jt.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:$n([Jt.common,Jt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:$n([Jt.lights,Jt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};hs.physical={uniforms:$n([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var nh={r:0,b:0,g:0},Xx=new de,Y0=new we;Y0.set(-1,0,0,0,1,0,0,0,1);function qx(i,t,e,n,s,r){let o=new $t(0),a=s===!0?0:1,c,l,h=null,m=0,d=null;function u(b){let g=b.isScene===!0?b.background:null;if(g&&g.isTexture){let _=b.backgroundBlurriness>0;g=t.get(g,_)}return g}function f(b){let g=!1,_=u(b);_===null?p(o,a):_&&_.isColor&&(p(_,1),g=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||g)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,g){let _=u(g);_&&_.isCubeTexture?(l===void 0&&(l=new Ve(new Mn(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Cr(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(g.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Y0),l.material.toneMapped=Ge.getTransfer(_.colorSpace)!==Ze,(h!==_||m!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,m=_.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ve(new dn(2,2),new kn({name:"BackgroundMaterial",uniforms:Cr(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(_.colorSpace)!==Ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||m!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,m=_.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,g){b.getRGB(nh,Xu(i)),e.buffers.color.setClear(nh.r,nh.g,nh.b,g,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,g=1){o.set(b),a=g,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(o,a)},render:f,addToRenderList:x,dispose:v}}function jx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(E,P,O,C,D){let I=!1,N=m(E,C,O,P);r!==N&&(r=N,l(r.object)),I=u(E,C,O,D),I&&f(E,C,O,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,_(E,P,O,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function m(E,P,O,C){let D=C.wireframe===!0,I=n[P.id];I===void 0&&(I={},n[P.id]=I);let N=E.isInstancedMesh===!0?E.id:0,q=I[N];q===void 0&&(q={},I[N]=q);let tt=q[O.id];tt===void 0&&(tt={},q[O.id]=tt);let B=tt[D];return B===void 0&&(B=d(c()),tt[D]=B),B}function d(E){let P=[],O=[],C=[];for(let D=0;D<e;D++)P[D]=0,O[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:C,object:E,attributes:{},index:null}}function u(E,P,O,C){let D=r.attributes,I=P.attributes,N=0,q=O.getAttributes();for(let tt in q)if(q[tt].location>=0){let Y=D[tt],$=I[tt];if($===void 0&&(tt==="instanceMatrix"&&E.instanceMatrix&&($=E.instanceMatrix),tt==="instanceColor"&&E.instanceColor&&($=E.instanceColor)),Y===void 0||Y.attribute!==$||$&&Y.data!==$.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function f(E,P,O,C){let D={},I=P.attributes,N=0,q=O.getAttributes();for(let tt in q)if(q[tt].location>=0){let Y=I[tt];Y===void 0&&(tt==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),tt==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor));let $={};$.attribute=Y,Y&&Y.data&&($.data=Y.data),D[tt]=$,N++}r.attributes=D,r.attributesNum=N,r.index=C}function x(){let E=r.newAttributes;for(let P=0,O=E.length;P<O;P++)E[P]=0}function p(E){v(E,0)}function v(E,P){let O=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;O[E]=1,C[E]===0&&(i.enableVertexAttribArray(E),C[E]=1),D[E]!==P&&(i.vertexAttribDivisor(E,P),D[E]=P)}function b(){let E=r.newAttributes,P=r.enabledAttributes;for(let O=0,C=P.length;O<C;O++)P[O]!==E[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function g(E,P,O,C,D,I,N){N===!0?i.vertexAttribIPointer(E,P,O,D,I):i.vertexAttribPointer(E,P,O,C,D,I)}function _(E,P,O,C){x();let D=C.attributes,I=O.getAttributes(),N=P.defaultAttributeValues;for(let q in I){let tt=I[q];if(tt.location>=0){let B=D[q];if(B===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(B=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(B=E.instanceColor)),B!==void 0){let Y=B.normalized,$=B.itemSize,it=t.get(B);if(it===void 0)continue;let K=it.buffer,z=it.type,st=it.bytesPerElement,ot=z===i.INT||z===i.UNSIGNED_INT||B.gpuType===yl;if(B.isInterleavedBufferAttribute){let Q=B.data,ht=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,lt=B.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let xt=0;xt<tt.locationSize;xt++)v(tt.location+xt,Q.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<tt.locationSize;xt++)p(tt.location+xt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let xt=0;xt<tt.locationSize;xt++)g(tt.location+xt,$/tt.locationSize,z,Y,ht*st,(lt+$/tt.locationSize*xt)*st,ot)}else{if(B.isInstancedBufferAttribute){for(let Q=0;Q<tt.locationSize;Q++)v(tt.location+Q,B.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Q=0;Q<tt.locationSize;Q++)p(tt.location+Q);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Q=0;Q<tt.locationSize;Q++)g(tt.location+Q,$/tt.locationSize,z,Y,$*st,$/tt.locationSize*Q*st,ot)}}else if(N!==void 0){let Y=N[q];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(tt.location,Y);break;case 3:i.vertexAttrib3fv(tt.location,Y);break;case 4:i.vertexAttrib4fv(tt.location,Y);break;default:i.vertexAttrib1fv(tt.location,Y)}}}}b()}function M(){R();for(let E in n){let P=n[E];for(let O in P){let C=P[O];for(let D in C){let I=C[D];for(let N in I)h(I[N].object),delete I[N];delete C[D]}}delete n[E]}}function T(E){if(n[E.id]===void 0)return;let P=n[E.id];for(let O in P){let C=P[O];for(let D in C){let I=C[D];for(let N in I)h(I[N].object),delete I[N];delete C[D]}}delete n[E.id]}function y(E){for(let P in n){let O=n[P];for(let C in O){let D=O[C];if(D[E.id]===void 0)continue;let I=D[E.id];for(let N in I)h(I[N].object),delete I[N];delete D[E.id]}}}function S(E){for(let P in n){let O=n[P],C=E.isInstancedMesh===!0?E.id:0,D=O[C];if(D!==void 0){for(let I in D){let N=D[I];for(let q in N)h(N[q].object),delete N[q];delete D[I]}delete O[C],Object.keys(O).length===0&&delete n[P]}}}function R(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function Yx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Vn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Dn&&y!==Kn&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(_e("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:b,maxVaryings:g,maxFragmentUniforms:_,maxSamples:M,samples:T}}function Jx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new gi,a=new we,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let u=m.length!==0||d||n!==0||s;return s=d,n=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){e=h(m,d,0)},this.setState=function(m,d,u){let f=m.clippingPlanes,x=m.clipIntersection,p=m.clipShadows,v=i.get(m);if(!s||f===null||f.length===0||r&&!p)r?h(null):l();else{let b=r?0:n,g=b*4,_=v.clippingState||null;c.value=_,_=h(f,d,g,u);for(let M=0;M!==g;++M)_[M]=e[M];v.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,d,u,f){let x=m!==null?m.length:0,p=null;if(x!==0){if(p=c.value,f!==!0||p===null){let v=u+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<v)&&(p=new Float32Array(v));for(let g=0,_=u;g!==x;++g,_+=4)o.copy(m[g]).applyMatrix4(b,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var As=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Mr});r.uniforms.tEquirect.value=e;let o=new Ve(s,r),a=e.minFilter;return e.minFilter===Ln&&(e.minFilter=Je),new as(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},A0=256,Kx=3,$x=20,Z0=256,J0=16,Qx=3,t3=new nt,e3=new $t,wo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new as(1,10,null),this._boxMesh=new Ve(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=t3}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,f=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(e3));let p=new as(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=m,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=R0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(A0,Vu(t))}_fromTexture(t,e){t.mapping===Tr||t.mapping===Mo?this._setSize(t.image.length===0?A0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=E0(t,!1,!1),n=Math.log2(t)-Kx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=E0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Tr||t.mapping===Mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=R0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=C0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=n3(),this._integrationMaterial=i3());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/J0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Qx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Z0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=s3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function E0(i,t,e){return new As(i,{minFilter:Ln,generateMipmaps:t,type:si,colorSpace:$o,depthBuffer:e})}function Ga(i,t,e){return new kn({name:i,uniforms:t,vertexShader:De.cube_vert,fragmentShader:e,side:Gn,blending:Mr,depthTest:!1,depthWrite:!1})}function n3(){return Ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Z0}u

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
	`)}function i3(){return Ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:J0}},`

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
	`)}function s3(){return Ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$x}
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
	`)}function C0(){return Ga("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function R0(){return Ga("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function r3(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===xl||u===vl)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new As(f.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,f=u===xl||u===vl,x=u===Tr||u===Mo;if(f||x){let p=e.get(d),v=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new wo(i)),p=f?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let b=d.image;return f&&b&&b.height>0||x&&b&&c(b)?(n===null&&(n=new wo(i)),p=f?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,u){return u===xl?d.mapping=Tr:u===vl&&(d.mapping=Mo),d}function c(d){let u=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&u++;return u===f}function l(d){let u=d.target;u.removeEventListener("dispose",l);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function o3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qo("WebGLRenderer: "+n+" extension not supported."),s}}}function a3(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){c(f.target)}function c(f){f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function m(f){let x=f.index,p=f.attributes.position,v=0;if(p===void 0)return;let b=x!==null?x.array.length:p.array.length/3-1,g=p.count>=65535?sa:ia,_=new g(Math.ceil(b/3)*6,1),M=_.array;if(x!==null){let y=x.array;v=x.version;for(let S=0,R=0;S<b;S+=3){let A=y[S+0],E=y[S+1],P=y[S+2];M[R++]=A,M[R++]=E,M[R++]=E,M[R++]=P,M[R++]=P,M[R++]=A}}else{v=p.version;for(let y=0,S=0;y<b;y+=3){let R=y+0,A=y+1,E=y+2;M[S++]=R,M[S++]=A,M[S++]=A,M[S++]=E,M[S++]=E,M[S++]=R}}_.version=v;let T=r.get(f);T&&t.remove(T),r.set(f,_)}function d(f){let x=r.get(f);if(x){let p=f.index;p!==null&&x.version<p.version&&m(f)}else m(f);return r.get(f)}function u(){for(let f in s){let x=s[f].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function c3(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,d){i.drawElements(n,d,r,m*o),e.update(d,n,1)}function l(m,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,m*o,u),e.update(d,n,u))}function h(m,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,u);let x=0;for(let p=0;p<u;p++)x+=d[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function l3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h3(i,t,e){let n=new WeakMap,s=new sn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==m){let R=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],g=0;u===!0&&(g=1),f===!0&&(g=2),x===!0&&(g=3);let _=a.attributes.position.count*g,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*M*4*m),y=new pr(T,_,M,m);y.type=Kn,y.needsUpdate=!0;let S=g*4;for(let A=0;A<m;A++){let E=p[A],P=v[A],O=b[A],C=_*M*4*A;for(let D=0;D<E.count;D++){let I=D*S;u===!0&&(s.fromBufferAttribute(E,D),T[C+I+0]=s.x,T[C+I+1]=s.y,T[C+I+2]=s.z,T[C+I+3]=0),f===!0&&(s.fromBufferAttribute(P,D),T[C+I+4]=s.x,T[C+I+5]=s.y,T[C+I+6]=s.z,T[C+I+7]=0),x===!0&&(s.fromBufferAttribute(O,D),T[C+I+8]=s.x,T[C+I+9]=s.y,T[C+I+10]=s.z,T[C+I+11]=O.itemSize===4?s.w:1)}}d={count:m,texture:y,size:new Ft(_,M)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let f=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",f),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function u3(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,m=l.geometry,d=t.get(l,m);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var f3={[Tu]:"LINEAR_TONE_MAPPING",[wu]:"REINHARD_TONE_MAPPING",[Au]:"CINEON_TONE_MAPPING",[Eu]:"ACES_FILMIC_TONE_MAPPING",[Ru]:"AGX_TONE_MAPPING",[Pu]:"NEUTRAL_TONE_MAPPING",[Cu]:"CUSTOM_TONE_MAPPING"};function d3(i,t,e,n,s,r){let o=new vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Xe;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));let m=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ve(h,m),u=new br(-1,1,1,-1,0,1),f=null,x=null,p=!1,v,b=null,g=[],_=!1;this.setSize=function(M,T){o.setSize(M,T),a!==null&&a.setSize(M,T),c!==null&&c.setSize(M,T);for(let y=0;y<g.length;y++){let S=g[y];S.setSize&&S.setSize(M,T)}},this.setEffects=function(M){g=M,_=g.length>0&&g[0].isRenderPass===!0;let T=o.width,y=o.height;g.length>0&&a===null&&(a=new vn(T,y,{type:si,depthBuffer:!1,stencilBuffer:!1}),c=new vn(T,y,{type:si,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&g.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new ii(T,y),r===!0&&(l.format=ws,l.type=wr)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<g.length;R++){let A=g[R];A.setSize&&A.setSize(T,y),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(M,T){if(p||M.toneMapping===yi&&g.length===0)return!1;if(b=T,T!==null){let y=T.width,S=T.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return _===!1&&M.setRenderTarget(o),v=M.toneMapping,M.toneMapping=yi,!0},this.hasRenderPass=function(){return _},this.end=function(M,T){M.toneMapping=v,p=!0;let y=o,S=a;for(let R=0;R<g.length;R++){let A=g[R];A.enabled!==!1&&(A.render(M,S,y,T),A.needsSwap!==!1&&(y=S,S=S===a?c:a))}if(f!==M.outputColorSpace||x!==M.toneMapping){f=M.outputColorSpace,x=M.toneMapping,m.defines={},Ge.getTransfer(f)===Ze&&(m.defines.SRGB_TRANSFER="");let R=f3[x];R&&(m.defines[R]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(b),M.render(d,u),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var K0=new ni,$0=new ii(1,1),Q0=new oa(1),tp=new pr,ep=new jc,np=new ra,P0=[],I0=[],L0=new Float32Array(16),D0=new Float32Array(9),N0=new Float32Array(4);function Ao(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=P0[s];if(r===void 0&&(r=new Float32Array(s),P0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rh(i,t){let e=I0[t];e===void 0&&(e=new Int32Array(t),I0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),Tn(e,t)}}function g3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),Tn(e,t)}}function x3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),Tn(e,t)}}function v3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(Sn(e,n))return;N0.set(n),i.uniformMatrix2fv(this.addr,!1,N0),Tn(e,n)}}function _3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(Sn(e,n))return;D0.set(n),i.uniformMatrix3fv(this.addr,!1,D0),Tn(e,n)}}function y3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(Sn(e,n))return;L0.set(n),i.uniformMatrix4fv(this.addr,!1,L0),Tn(e,n)}}function b3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),Tn(e,t)}}function S3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),Tn(e,t)}}function T3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),Tn(e,t)}}function w3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),Tn(e,t)}}function E3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),Tn(e,t)}}function C3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),Tn(e,t)}}function oh(i){return i.version===0&&(i.compareFunction=Bu,i.needsUpdate=!0),i}function R3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oh($0):r=K0,e.setTexture2D(t||r,s)}function P3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ep,s)}function I3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oh(Q0):r=np,e.setTextureCube(t||r,s)}function L3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tp,s)}function D3(i){switch(i){case 5126:return p3;case 35664:return m3;case 35665:return g3;case 35666:return x3;case 35674:return v3;case 35675:return _3;case 35676:return y3;case 5124:case 35670:return b3;case 35667:case 35671:return M3;case 35668:case 35672:return S3;case 35669:case 35673:return T3;case 5125:return w3;case 36294:return A3;case 36295:return E3;case 36296:return C3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return P3;case 35680:case 36300:case 36308:case 36293:return I3;case 36289:case 36303:case 36311:case 36292:return L3}}function N3(i,t){i.uniform1fv(this.addr,t)}function U3(i,t){let e=Ao(t,this.size,2);i.uniform2fv(this.addr,e)}function F3(i,t){let e=Ao(t,this.size,3);i.uniform3fv(this.addr,e)}function O3(i,t){let e=Ao(t,this.size,4);i.uniform4fv(this.addr,e)}function B3(i,t){let e=Ao(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function z3(i,t){let e=Ao(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function k3(i,t){let e=Ao(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G3(i,t){i.uniform1iv(this.addr,t)}function V3(i,t){i.uniform2iv(this.addr,t)}function H3(i,t){i.uniform3iv(this.addr,t)}function W3(i,t){i.uniform4iv(this.addr,t)}function X3(i,t){i.uniform1uiv(this.addr,t)}function q3(i,t){i.uniform2uiv(this.addr,t)}function j3(i,t){i.uniform3uiv(this.addr,t)}function Y3(i,t){i.uniform4uiv(this.addr,t)}function Z3(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=oh($0):o=K0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function J3(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ep,r[o])}function K3(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=oh(Q0):o=np;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $3(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tp,r[o])}function Q3(i){switch(i){case 5126:return N3;case 35664:return U3;case 35665:return F3;case 35666:return O3;case 35674:return B3;case 35675:return z3;case 35676:return k3;case 5124:case 35670:return G3;case 35667:case 35671:return V3;case 35668:case 35672:return H3;case 35669:case 35673:return W3;case 5125:return X3;case 36294:return q3;case 36295:return j3;case 36296:return Y3;case 35678:case 36198:case 36298:case 36306:case 35682:return Z3;case 35679:case 36299:case 36307:return J3;case 35680:case 36300:case 36308:case 36293:return K3;case 36289:case 36303:case 36311:case 36292:return $3}}var nf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=D3(e.type)}},sf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q3(e.type)}},rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},tf=/(\w+)(\])?(\[|\.)?/g;function U0(i,t){i.seq.push(t),i.map[t.id]=t}function tv(i,t,e){let n=i.name,s=n.length;for(tf.lastIndex=0;;){let r=tf.exec(n),o=tf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){U0(e,l===void 0?new nf(a,i,t):new sf(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new rf(a),U0(e,m)),e=m}}}var To=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);tv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function F0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ev=37297,nv=0;function iv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var O0=new we;function sv(i){Ge._getMatrix(O0,Ge.workingColorSpace,i);let t=`mat3( ${O0.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(i)){case Qo:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function B0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+iv(i.getShaderSource(t),a)}else return r}function rv(i,t){let e=sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ov={[Tu]:"Linear",[wu]:"Reinhard",[Au]:"Cineon",[Eu]:"ACESFilmic",[Ru]:"AgX",[Pu]:"Neutral",[Cu]:"Custom"};function av(i,t){let e=ov[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ih=new nt;function cv(){Ge.getLuminanceCoefficients(ih);let i=ih.x.toFixed(4),t=ih.y.toFixed(4),e=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function hv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ka(i){return i!==""}function z0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function k0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(i){return i.replace(fv,dv)}function dv(i,t){let e=De[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return of(e)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function G0(i){return i.replace(pv,mv)}function mv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function V0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var gv={[Ta]:"SHADOWMAP_TYPE_PCF",[yo]:"SHADOWMAP_TYPE_VSM"};function xv(i){return gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vv={[Mo]:"ENVMAP_MODE_REFRACTION"};function _v(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yv={[gl]:"ENVMAP_BLENDING_MULTIPLY",[t0]:"ENVMAP_BLENDING_MIX",[e0]:"ENVMAP_BLENDING_ADD"};function bv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yv[i.combine]||"ENVMAP_BLENDING_NONE"}function Mv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=xv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_v(e),m=bv(e),d=lv(e),u=hv(r),f=s.createProgram(),x,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ka).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ka).join(`
`),p.length>0&&(p+=`
`)):(x=[V0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),p=[V0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?De.tonemapping_pars_fragment:"",e.toneMapping!==yi?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),o=of(o),o=z0(o,e),o=k0(o,e),a=of(a),a=z0(a,e),a=k0(a,e),o=G0(o),a=G0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Ba?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ba?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+x+o,g=v+p+a,_=F0(s,s.VERTEX_SHADER,b),M=F0(s,s.FRAGMENT_SHADER,g);s.attachShader(f,_),s.attachShader(f,M),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function T(A){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(f)||"",P=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(M)||"",C=E.trim(),D=P.trim(),I=O.trim(),N=!0,q=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,_,M);else{let tt=B0(s,_,"vertex"),B=B0(s,M,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+tt+`
`+B)}else C!==""?_e("WebGLProgram: Program Info Log:",C):(D===""||I==="")&&(q=!1);q&&(A.diagnostics={runnable:N,programLog:C,vertexShader:{log:D,prefix:x},fragmentShader:{log:I,prefix:p}})}s.deleteShader(_),s.deleteShader(M),y=new To(s,f),S=uv(s,f)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(f,ev)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=M,this}var Sv=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cf(t),e.set(t,n)),n}},cf=class{constructor(t){this.id=Sv++,this.code=t,this.usedTimes=0}};function Tv(i){return i===Li||i===Na||i===Ua}function wv(i,t,e,n,s,r){let o=new ea,a=new af,c=new Set,l=[],h=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return c.add(y),y===0?"uv":`uv${y}`}function f(y,S,R,A,E,P){let O=A.fog,C=E.geometry,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,I=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,N=t.get(y.envMap||D,I),q=d[y.type],tt=n.precision;y.precision!==null&&(tt=n.getMaxPrecision(y.precision),tt!==y.precision&&_e("WebGLProgram.getParameters:",y.precision,"not supported, using",tt,"instead."));let B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Y=B!==void 0?B.length:0,$=0;C.morphAttributes.position!==void 0&&($=1),C.morphAttributes.normal!==void 0&&($=2),C.morphAttributes.color!==void 0&&($=3);let it,K,z,st;if(q){let Yt=hs[q];it=Yt.vertexShader,K=Yt.fragmentShader}else{it=y.vertexShader,K=y.fragmentShader;let Yt=a.getVertexShaderStage(y),Ue=a.getFragmentShaderStage(y);a.update(y,Yt,Ue),z=Yt.id,st=Ue.id}let ot=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ht=E.isInstancedMesh===!0,lt=E.isBatchedMesh===!0,xt=!!y.map,bt=!!y.matcap,Ct=!!N,mt=Ct&&N.isPMREMTexture===!0,Mt=!!y.aoMap,wt=!!y.lightMap,Lt=!!y.bumpMap&&y.wireframe===!1,Dt=!!y.normalMap,Xt=!!y.displacementMap,kt=!!y.emissiveMap,se=!!y.metalnessMap,Kt=!!y.roughnessMap,xe=y.anisotropy>0,ft=y.clearcoat>0,Te=y.diffuseRoughness>0,be=y.dispersion>0,Ae=y.retroreflectivity>0,qt=y.iridescence>0,en=y.sheen>0,he=y.transmission>0,fe=xe&&!!y.anisotropyMap,Z=ft&&!!y.clearcoatMap,F=ft&&!!y.clearcoatNormalMap,_t=ft&&!!y.clearcoatRoughnessMap,Ot=Te&&!!y.diffuseRoughnessMap,Rt=qt&&!!y.iridescenceMap,Gt=qt&&!!y.iridescenceThicknessMap,Nt=en&&!!y.sheenColorMap,Tt=en&&!!y.sheenRoughnessMap,At=!!y.specularMap,Vt=!!y.specularColorMap,at=!!y.specularIntensityMap,Et=he&&!!y.transmissionMap,St=he&&!!y.thicknessMap,Wt=!!y.gradientMap,zt=!!y.alphaMap,Ht=y.alphaTest>0,oe=!!y.alphaHash,Me=!!y.extensions,Bt=yi;y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let Qt=mt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ve={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:it,fragmentShader:K,defines:y.defines,customVertexShaderID:z,customFragmentShaderID:st,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:tt,batching:lt,batchingColor:lt&&E._colorsTexture!==null,instancing:ht,instancingColor:ht&&E.instanceColor!==null,instancingMorph:ht&&E.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:xt,matcap:bt,envMap:Ct,envMapMode:Ct&&N.mapping,envMapPMREM:mt,envMapMaxLod:mt?Qt.length-1:null,envMapSize:mt?Qt[0].width:null,aoMap:Mt,lightMap:wt,bumpMap:Lt,normalMap:Dt,displacementMap:Xt,emissiveMap:kt,normalMapObjectSpace:Dt&&y.normalMapType===s0,normalMapTangentSpace:Dt&&y.normalMapType===Oa,packedNormalMap:Dt&&y.normalMapType===Oa&&Tv(y.normalMap.format),metalnessMap:se,roughnessMap:Kt,anisotropy:xe,anisotropyMap:fe,clearcoat:ft,clearcoatMap:Z,clearcoatNormalMap:F,clearcoatRoughnessMap:_t,diffuseRoughness:Te,diffuseRoughnessMap:Ot,dispersion:be,retroreflection:Ae,iridescence:qt,iridescenceMap:Rt,iridescenceThicknessMap:Gt,sheen:en,sheenColorMap:Nt,sheenRoughnessMap:Tt,specularMap:At,specularColorMap:Vt,specularIntensityMap:at,transmission:he,transmissionMap:Et,thicknessMap:St,gradientMap:Wt,opaque:y.transparent===!1&&y.blending===bo&&y.alphaToCoverage===!1,alphaMap:zt,alphaTest:Ht,alphaHash:oe,combine:y.combine,mapUv:xt&&u(y.map.channel),aoMapUv:Mt&&u(y.aoMap.channel),lightMapUv:wt&&u(y.lightMap.channel),bumpMapUv:Lt&&u(y.bumpMap.channel),normalMapUv:Dt&&u(y.normalMap.channel),displacementMapUv:Xt&&u(y.displacementMap.channel),emissiveMapUv:kt&&u(y.emissiveMap.channel),metalnessMapUv:se&&u(y.metalnessMap.channel),roughnessMapUv:Kt&&u(y.roughnessMap.channel),anisotropyMapUv:fe&&u(y.anisotropyMap.channel),clearcoatMapUv:Z&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:F&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ot&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:Rt&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&u(y.sheenRoughnessMap.channel),specularMapUv:At&&u(y.specularMap.channel),specularColorMapUv:Vt&&u(y.specularColorMap.channel),specularIntensityMapUv:at&&u(y.specularIntensityMap.channel),transmissionMapUv:Et&&u(y.transmissionMap.channel),thicknessMapUv:St&&u(y.thicknessMap.channel),alphaMapUv:zt&&u(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Dt||xe),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!C.attributes.uv&&(xt||zt),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&Dt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Q,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:$,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(Yt=>Yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:xt&&y.map.isVideoTexture===!0&&Ge.getTransfer(y.map.colorSpace)===Ze,decodeVideoTextureEmissive:kt&&y.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(y.emissiveMap.colorSpace)===Ze,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===$e,flipSided:y.side===Gn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Me&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&y.extensions.multiDraw===!0||lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(p(S,y),v(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function p(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function v(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function b(y){let S=d[y.type],R;if(S){let A=hs[S];R=S0.clone(A.uniforms)}else R=y.uniforms;return R}function g(y,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new Mv(i,S,y,s),l.push(R),h.set(S,R)),R}function _(y){if(--y.usedTimes===0){let S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){a.remove(y)}function T(){a.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:b,acquireProgram:g,releaseProgram:_,releaseShaderCache:M,programs:l,dispose:T}}function Av(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ev(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function H0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function W0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,f,x,p,v){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:u,material:f,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:v},i[t]=b):(b.id=d.id,b.object=d,b.geometry=u,b.material=f,b.materialVariant=o(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=p,b.group=v),t++,b}function c(d,u,f,x,p,v,b){b.reversedDepth===!0&&(p=-p);let g=a(d,u,f,x,p,v);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):e.push(g)}function l(d,u,f,x,p,v){let b=a(d,u,f,x,p,v);f.transmission>0?n.unshift(b):f.transparent===!0?s.unshift(b):e.unshift(b)}function h(d,u){e.length>1&&e.sort(d||Ev),n.length>1&&n.sort(u||H0),s.length>1&&s.sort(u||H0)}function m(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:h}}function Cv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new W0,i.set(n,[o])):s>=r.length?(o=new W0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new $t};break;case"SpotLight":e={position:new nt,direction:new nt,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function Pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Iv=0;function Lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dv(i){let t=new Rv,e=Pv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new nt);let s=new nt,r=new de,o=new de;function a(l){let h=0,m=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,f=0,x=0,p=0,v=0,b=0,g=0,_=0,M=0,T=0,y=0,S=0,R=0,A=0;l.sort(Lv);for(let P=0,O=l.length;P<O;P++){let C=l[P],D=C.color,I=C.intensity,N=C.distance,q=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Li?q=C.shadow.map.texture:q=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*I,m+=D.g*I,d+=D.b*I;else if(C.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(C.sh.coefficients[tt],I);A++}else if(C.isSunLight){let tt=t.get(C);if(tt.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,Y=e.get(C);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[f]=Y,n.sunShadowMap[f]=q;let $=B.getViewportCount();for(let it=0;it<$;it++)n.sunShadowMatrix[x+it]=B.getMatrix(it),n.sunShadowCascade[x+it]=B._cascadeData[it];x+=$,f++}n.sun[u]=tt,u++}else if(C.isDirectionalLight){let tt=t.get(C);if(tt.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,Y=e.get(C);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=C.shadow.matrix,M++}n.directional[p]=tt,p++}else if(C.isSpotLight){let tt=t.get(C);tt.position.setFromMatrixPosition(C.matrixWorld),tt.color.copy(D).multiplyScalar(I),tt.distance=N,tt.coneCos=Math.cos(C.angle),tt.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),tt.decay=C.decay,n.spot[b]=tt;let B=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,B.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[b]=B.matrix,C.castShadow){let Y=e.get(C);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,n.spotShadow[b]=Y,n.spotShadowMap[b]=q,y++}b++}else if(C.isRectAreaLight){let tt=t.get(C);tt.color.copy(D).multiplyScalar(I),tt.halfWidth.set(C.width*.5,0,0),tt.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=tt,g++}else if(C.isPointLight){let tt=t.get(C);if(tt.color.copy(C.color).multiplyScalar(C.intensity),tt.distance=C.distance,tt.decay=C.decay,C.castShadow){let B=C.shadow,Y=e.get(C);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,Y.shadowCameraNear=B.camera.near,Y.shadowCameraFar=B.camera.far,n.pointShadow[v]=Y,n.pointShadowMap[v]=q,n.pointShadowMatrix[v]=C.shadow.matrix,T++}n.point[v]=tt,v++}else if(C.isHemisphereLight){let tt=t.get(C);tt.skyColor.copy(C.color).multiplyScalar(I),tt.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[_]=tt,_++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let E=n.hash;(E.sunLength!==u||E.directionalLength!==p||E.pointLength!==v||E.spotLength!==b||E.rectAreaLength!==g||E.hemiLength!==_||E.numSunShadows!==f||E.numDirectionalShadows!==M||E.numPointShadows!==T||E.numSpotShadows!==y||E.numSpotMaps!==S||E.numLightProbes!==A)&&(n.sun.length=u,n.directional.length=p,n.spot.length=b,n.rectArea.length=g,n.point.length=v,n.hemi.length=_,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,E.sunLength=u,E.directionalLength=p,E.pointLength=v,E.spotLength=b,E.rectAreaLength=g,E.hemiLength=_,E.numSunShadows=f,E.numDirectionalShadows=M,E.numPointShadows=T,E.numSpotShadows=y,E.numSpotMaps=S,E.numLightProbes=A,n.version=Iv++)}function c(l,h){let m=0,d=0,u=0,f=0,x=0,p=0,v=h.matrixWorldInverse;for(let b=0,g=l.length;b<g;b++){let _=l[b];if(_.isSunLight){let M=n.sun[m];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(v),m++}else if(_.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),d++}else if(_.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(v),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),f++}else if(_.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(v),o.identity(),r.copy(_.matrixWorld),r.premultiply(v),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(v),u++}else if(_.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(v),p++}}}return{setup:a,setupView:c,state:n}}function X0(i){let t=new Dv(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function c(){t.setup(e),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function l(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Nv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new X0(i),t.set(s,[a])):r>=o.length?(a=new X0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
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
}`,Ov=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],Bv=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],q0=new de,za=new nt,ef=new nt;function zv(i,t,e){let n=new Ii,s=new Ft,r=new Ft,o=new sn,a=new os,c=new nl,l={},h=e.maxTextureSize,m={[cs]:Gn,[Gn]:cs,[$e]:$e},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Uv,fragmentShader:Fv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let f=new Xe;f.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ve(f,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let v=this.type;this.render=function(T,y,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Fd&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ta);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Mr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=v!==this.type;O&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=T.length;C<D;C++){let I=T[C],N=I.shadow;if(N===void 0){_e("WebGLShadowMap:",I,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let q=N.getFrameExtents();s.multiply(q),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,N.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=tt,N.map===null||O===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===yo){if(I.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new vn(s.x,s.y,{format:Li,type:si,minFilter:Je,magFilter:Je,generateMipmaps:!1}),N.map.texture.name=I.name+".shadowMap",N.map.depthTexture=new ii(s.x,s.y,Kn),N.map.depthTexture.name=I.name+".shadowMapDepth",N.map.depthTexture.format=Ss,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=fn,N.map.depthTexture.magFilter=fn}else I.isPointLight?(N.map=new As(s.x),N.map.depthTexture=new oa(s.x,Xi)):(N.map=new vn(s.x,s.y),N.map.depthTexture=new ii(s.x,s.y,Xi)),N.map.depthTexture.name=I.name+".shadowMap",N.map.depthTexture.format=Ss,this.type===Ta?(N.map.depthTexture.compareFunction=tt?Ou:Ar,N.map.depthTexture.minFilter=Je,N.map.depthTexture.magFilter=Je):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=fn,N.map.depthTexture.magFilter=fn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let B=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();I.isPointLight!==!0&&N.updateMatrices(I,S);let Y=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let $=0;$<B;$++){let it=N.getCamera($);if(I.isPointLight){let K=N.camera,z=N.matrix,st=I.distance||K.far;st!==K.far&&(K.far=st,K.updateProjectionMatrix()),za.setFromMatrixPosition(I.matrixWorld),K.position.copy(za),ef.copy(K.position),ef.add(Ov[$]),K.up.copy(Bv[$]),K.lookAt(ef),K.updateMatrixWorld(),z.makeTranslation(-za.x,-za.y,-za.z),q0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),N._frustum.setFromProjectionMatrix(q0,K.coordinateSystem,K.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,$),i.clear();else{$===0&&(i.setRenderTarget(N.map),i.clear());let K=N.getViewport($);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),P.viewport(o)}n=N.getFrustum($),_(y,S,it,I,Y,this.type)}N.isPointLightShadow!==!0&&this.type===yo&&b(N,S),N.needsUpdate=!1}v=this.type,p.needsUpdate=!1,i.setRenderTarget(R,A,E)};function b(T,y){let S=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new vn(s.x,s.y,{format:Li,type:si}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,S,d,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,S,u,x,null)}function g(T,y,S,R){let A=null,E=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)A=E;else if(A=S.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=A.uuid,O=y.uuid,C=l[P];C===void 0&&(C={},l[P]=C);let D=C[O];D===void 0&&(D=A.clone(),C[O]=D,y.addEventListener("dispose",M)),A=D}if(A.visible=y.visible,A.wireframe=y.wireframe,R===yo?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:m[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=S}return A}function _(T,y,S,R,A,E){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===yo)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let C=t.update(T),D=T.material;if(Array.isArray(D)){let I=C.groups;for(let N=0,q=I.length;N<q;N++){let tt=I[N],B=D[tt.materialIndex];if(B&&B.visible){let Y=g(T,B,R,E);T.onBeforeShadow(i,T,y,S,C,Y,tt),i.renderBufferDirect(S,null,C,Y,T,tt),T.onAfterShadow(i,T,y,S,C,Y,tt)}}}else if(D.visible){let I=g(T,D,R,E);T.onBeforeShadow(i,T,y,S,C,I,null),i.renderBufferDirect(S,null,C,I,T,null),T.onAfterShadow(i,T,y,S,C,I,null)}}let O=T.children;for(let C=0,D=O.length;C<D;C++)_(O[C],y,S,R,A,E)}function M(T){T.target.removeEventListener("dispose",M);for(let S in l){let R=l[S],A=T.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function kv(i,t){function e(){let at=!1,Et=new sn,St=null,Wt=new sn(0,0,0,0);return{setMask:function(zt){St!==zt&&!at&&(i.colorMask(zt,zt,zt,zt),St=zt)},setLocked:function(zt){at=zt},setClear:function(zt,Ht,oe,Me,Bt){Bt===!0&&(zt*=Me,Ht*=Me,oe*=Me),Et.set(zt,Ht,oe,Me),Wt.equals(Et)===!1&&(i.clearColor(zt,Ht,oe,Me),Wt.copy(Et))},reset:function(){at=!1,St=null,Wt.set(-1,0,0,0)}}}function n(){let at=!1,Et=!1,St=null,Wt=null,zt=null;return{setReversed:function(Ht){if(Et!==Ht){let oe=t.get("EXT_clip_control");Ht?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),Et=Ht;let Me=zt;zt=null,this.setClear(Me)}},getReversed:function(){return Et},setTest:function(Ht){Ht?Q(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Ht){St!==Ht&&!at&&(i.depthMask(Ht),St=Ht)},setFunc:function(Ht){if(Et&&(Ht=m0[Ht]),Wt!==Ht){switch(Ht){case Fc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case Bc:i.depthFunc(i.LESS);break;case ao:i.depthFunc(i.LEQUAL);break;case zc:i.depthFunc(i.EQUAL);break;case kc:i.depthFunc(i.GEQUAL);break;case Gc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=Ht}},setLocked:function(Ht){at=Ht},setClear:function(Ht){zt!==Ht&&(zt=Ht,Et&&(Ht=1-Ht),i.clearDepth(Ht))},reset:function(){at=!1,St=null,Wt=null,zt=null,Et=!1}}}function s(){let at=!1,Et=null,St=null,Wt=null,zt=null,Ht=null,oe=null,Me=null,Bt=null;return{setTest:function(Qt){at||(Qt?Q(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Qt){Et!==Qt&&!at&&(i.stencilMask(Qt),Et=Qt)},setFunc:function(Qt,ve,Yt){(St!==Qt||Wt!==ve||zt!==Yt)&&(i.stencilFunc(Qt,ve,Yt),St=Qt,Wt=ve,zt=Yt)},setOp:function(Qt,ve,Yt){(Ht!==Qt||oe!==ve||Me!==Yt)&&(i.stencilOp(Qt,ve,Yt),Ht=Qt,oe=ve,Me=Yt)},setLocked:function(Qt){at=Qt},setClear:function(Qt){Bt!==Qt&&(i.clearStencil(Qt),Bt=Qt)},reset:function(){at=!1,Et=null,St=null,Wt=null,zt=null,Ht=null,oe=null,Me=null,Bt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},m={},d={},u=new WeakMap,f=[],x=null,p=!1,v=null,b=null,g=null,_=null,M=null,T=null,y=null,S=new $t(0,0,0),R=0,A=!1,E=null,P=null,O=null,C=null,D=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(tt)[1]),N=q>=1):tt.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),N=q>=2);let B=null,Y={},$=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),K=new sn().fromArray($),z=new sn().fromArray(it);function st(at,Et,St,Wt){let zt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(at,Ht),i.texParameteri(at,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(at,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<St;oe++)at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Et+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Ht}let ot={};ot[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(ao),Lt(!1),Dt(yu),Q(i.CULL_FACE),Mt(Mr);function Q(at){h[at]!==!0&&(i.enable(at),h[at]=!0)}function ht(at){h[at]!==!1&&(i.disable(at),h[at]=!1)}function lt(at,Et){return d[at]!==Et?(i.bindFramebuffer(at,Et),d[at]=Et,at===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Et),at===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function xt(at,Et){let St=f,Wt=!1;if(at){St=u.get(Et),St===void 0&&(St=[],u.set(Et,St));let zt=at.textures;if(St.length!==zt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,oe=zt.length;Ht<oe;Ht++)St[Ht]=i.COLOR_ATTACHMENT0+Ht;St.length=zt.length,Wt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(St)}function bt(at){return x!==at?(i.useProgram(at),x=at,!0):!1}let Ct={[Sr]:i.FUNC_ADD,[Od]:i.FUNC_SUBTRACT,[Bd]:i.FUNC_REVERSE_SUBTRACT};Ct[zd]=i.MIN,Ct[kd]=i.MAX;let mt={[Gd]:i.ZERO,[Vd]:i.ONE,[Hd]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[jd]:i.DST_COLOR,[Xd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[Aa]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[qd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[Qd]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(at,Et,St,Wt,zt,Ht,oe,Me,Bt,Qt){if(at===Mr){p===!0&&(ht(i.BLEND),p=!1);return}if(p===!1&&(Q(i.BLEND),p=!0),at!==ml){if(at!==v||Qt!==A){if((b!==Sr||M!==Sr)&&(i.blendEquation(i.FUNC_ADD),b=Sr,M=Sr),Qt)switch(at){case bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bu:i.blendFunc(i.ONE,i.ONE);break;case Mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Se("WebGLState: Invalid blending: ",at);break}else switch(at){case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mu:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",at);break}g=null,_=null,T=null,y=null,S.set(0,0,0),R=0,v=at,A=Qt}return}zt=zt||Et,Ht=Ht||St,oe=oe||Wt,(Et!==b||zt!==M)&&(i.blendEquationSeparate(Ct[Et],Ct[zt]),b=Et,M=zt),(St!==g||Wt!==_||Ht!==T||oe!==y)&&(i.blendFuncSeparate(mt[St],mt[Wt],mt[Ht],mt[oe]),g=St,_=Wt,T=Ht,y=oe),(Me.equals(S)===!1||Bt!==R)&&(i.blendColor(Me.r,Me.g,Me.b,Bt),S.copy(Me),R=Bt),v=at,A=!1}function wt(at,Et){at.side===$e?ht(i.CULL_FACE):Q(i.CULL_FACE);let St=at.side===Gn;Et&&(St=!St),Lt(St),at.blending===bo&&at.transparent===!1?Mt(Mr):Mt(at.blending,at.blendEquation,at.blendSrc,at.blendDst,at.blendEquationAlpha,at.blendSrcAlpha,at.blendDstAlpha,at.blendColor,at.blendAlpha,at.premultipliedAlpha),o.setFunc(at.depthFunc),o.setTest(at.depthTest),o.setMask(at.depthWrite),r.setMask(at.colorWrite);let Wt=at.stencilWrite;a.setTest(Wt),Wt&&(a.setMask(at.stencilWriteMask),a.setFunc(at.stencilFunc,at.stencilRef,at.stencilFuncMask),a.setOp(at.stencilFail,at.stencilZFail,at.stencilZPass)),kt(at.polygonOffset,at.polygonOffsetFactor,at.polygonOffsetUnits),at.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(at){E!==at&&(at?i.frontFace(i.CW):i.frontFace(i.CCW),E=at)}function Dt(at){at!==Nd?(Q(i.CULL_FACE),at!==P&&(at===yu?i.cullFace(i.BACK):at===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),P=at}function Xt(at){at!==O&&(N&&i.lineWidth(at),O=at)}function kt(at,Et,St){at?(Q(i.POLYGON_OFFSET_FILL),(C!==Et||D!==St)&&(C=Et,D=St,o.getReversed()&&(Et=-Et,St=-St),i.polygonOffset(Et,St))):ht(i.POLYGON_OFFSET_FILL)}function se(at){at?Q(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Kt(at){at===void 0&&(at=i.TEXTURE0+I-1),B!==at&&(i.activeTexture(at),B=at)}function xe(at,Et,St){St===void 0&&(B===null?St=i.TEXTURE0+I-1:St=B);let Wt=Y[St];Wt===void 0&&(Wt={type:void 0,texture:void 0},Y[St]=Wt),(Wt.type!==at||Wt.texture!==Et)&&(B!==St&&(i.activeTexture(St),B=St),i.bindTexture(at,Et||ot[at]),Wt.type=at,Wt.texture=Et)}function ft(){let at=Y[B];at!==void 0&&at.type!==void 0&&(i.bindTexture(at.type,null),at.type=void 0,at.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(at){Se("WebGLState:",at)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(at){Se("WebGLState:",at)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(at){Se("WebGLState:",at)}}function qt(){try{i.texSubImage3D(...arguments)}catch(at){Se("WebGLState:",at)}}function en(){try{i.compressedTexSubImage2D(...arguments)}catch(at){Se("WebGLState:",at)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(at){Se("WebGLState:",at)}}function fe(){try{i.texStorage2D(...arguments)}catch(at){Se("WebGLState:",at)}}function Z(){try{i.texStorage3D(...arguments)}catch(at){Se("WebGLState:",at)}}function F(){try{i.texImage2D(...arguments)}catch(at){Se("WebGLState:",at)}}function _t(){try{i.texImage3D(...arguments)}catch(at){Se("WebGLState:",at)}}function Ot(at){return m[at]!==void 0?m[at]:i.getParameter(at)}function Rt(at,Et){m[at]!==Et&&(i.pixelStorei(at,Et),m[at]=Et)}function Gt(at){K.equals(at)===!1&&(i.scissor(at.x,at.y,at.z,at.w),K.copy(at))}function Nt(at){z.equals(at)===!1&&(i.viewport(at.x,at.y,at.z,at.w),z.copy(at))}function Tt(at,Et){let St=l.get(Et);St===void 0&&(St=new WeakMap,l.set(Et,St));let Wt=St.get(at);Wt===void 0&&(Wt=i.getUniformBlockIndex(Et,at.name),i.uniformBlockBinding(Et,Wt,Wt),St.set(at,Wt))}function At(at,Et,St){let zt=l.get(Et).get(at);c[zt]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,zt,St),c[zt]=St)}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},B=null,Y={},d={},c={},u=new WeakMap,f=[],x=null,p=!1,v=null,b=null,g=null,_=null,M=null,T=null,y=null,S=new $t(0,0,0),R=0,A=!1,E=null,P=null,O=null,C=null,D=null,K.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:ht,bindFramebuffer:lt,drawBuffers:xt,useProgram:bt,setBlending:Mt,setMaterial:wt,setFlipSided:Lt,setCullFace:Dt,setLineWidth:Xt,setPolygonOffset:kt,setScissorTest:se,activeTexture:Kt,bindTexture:xe,unbindTexture:ft,compressedTexImage2D:Te,compressedTexImage3D:be,texImage2D:F,texImage3D:_t,pixelStorei:Rt,getParameter:Ot,updateUBOMapping:Tt,uniformBlockBinding:At,texStorage2D:fe,texStorage3D:Z,texSubImage2D:Ae,texSubImage3D:qt,compressedTexSubImage2D:en,compressedTexSubImage3D:he,scissor:Gt,viewport:Nt,reset:Vt}}function Gv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,h=new WeakMap,m=new Set,d,u=new WeakMap,f=new Set,x=new FinalizationRegistry(Z=>f.delete(Z)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(Z,F){return p?new OffscreenCanvas(Z,F):ta("canvas")}function b(Z,F,_t){let Ot=1,Rt=fe(Z);if((Rt.width>_t||Rt.height>_t)&&(Ot=_t/Math.max(Rt.width,Rt.height)),Ot<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let Gt=Math.floor(Ot*Rt.width),Nt=Math.floor(Ot*Rt.height);d===void 0&&(d=v(Gt,Nt));let Tt=F?v(Gt,Nt):d;return Tt.width=Gt,Tt.height=Nt,Tt.getContext("2d").drawImage(Z,0,0,Gt,Nt),_e("WebGLRenderer: Texture has been resized from ("+Rt.width+"x"+Rt.height+") to ("+Gt+"x"+Nt+")."),Tt}else return"data"in Z&&_e("WebGLRenderer: Image in DataTexture is too big ("+Rt.width+"x"+Rt.height+")."),Z;return Z}function g(Z){return Z.generateMipmaps}function _(Z){i.generateMipmap(Z)}function M(Z){return Z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?i.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(Z,F,_t,Ot,Rt,Gt=!1){if(Z!==null){if(i[Z]!==void 0)return i[Z];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let Nt;Ot&&(Nt=t.get("EXT_texture_norm16"),Nt||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Tt=F;if(F===i.RED&&(_t===i.FLOAT&&(Tt=i.R32F),_t===i.HALF_FLOAT&&(Tt=i.R16F),_t===i.UNSIGNED_BYTE&&(Tt=i.R8),_t===i.UNSIGNED_SHORT&&Nt&&(Tt=Nt.R16_EXT),_t===i.SHORT&&Nt&&(Tt=Nt.R16_SNORM_EXT)),F===i.RED_INTEGER&&(_t===i.UNSIGNED_BYTE&&(Tt=i.R8UI),_t===i.UNSIGNED_SHORT&&(Tt=i.R16UI),_t===i.UNSIGNED_INT&&(Tt=i.R32UI),_t===i.BYTE&&(Tt=i.R8I),_t===i.SHORT&&(Tt=i.R16I),_t===i.INT&&(Tt=i.R32I)),F===i.RG&&(_t===i.FLOAT&&(Tt=i.RG32F),_t===i.HALF_FLOAT&&(Tt=i.RG16F),_t===i.UNSIGNED_BYTE&&(Tt=i.RG8),_t===i.UNSIGNED_SHORT&&Nt&&(Tt=Nt.RG16_EXT),_t===i.SHORT&&Nt&&(Tt=Nt.RG16_SNORM_EXT)),F===i.RG_INTEGER&&(_t===i.UNSIGNED_BYTE&&(Tt=i.RG8UI),_t===i.UNSIGNED_SHORT&&(Tt=i.RG16UI),_t===i.UNSIGNED_INT&&(Tt=i.RG32UI),_t===i.BYTE&&(Tt=i.RG8I),_t===i.SHORT&&(Tt=i.RG16I),_t===i.INT&&(Tt=i.RG32I)),F===i.RGB_INTEGER&&(_t===i.UNSIGNED_BYTE&&(Tt=i.RGB8UI),_t===i.UNSIGNED_SHORT&&(Tt=i.RGB16UI),_t===i.UNSIGNED_INT&&(Tt=i.RGB32UI),_t===i.BYTE&&(Tt=i.RGB8I),_t===i.SHORT&&(Tt=i.RGB16I),_t===i.INT&&(Tt=i.RGB32I)),F===i.RGBA_INTEGER&&(_t===i.UNSIGNED_BYTE&&(Tt=i.RGBA8UI),_t===i.UNSIGNED_SHORT&&(Tt=i.RGBA16UI),_t===i.UNSIGNED_INT&&(Tt=i.RGBA32UI),_t===i.BYTE&&(Tt=i.RGBA8I),_t===i.SHORT&&(Tt=i.RGBA16I),_t===i.INT&&(Tt=i.RGBA32I)),F===i.RGB&&(_t===i.UNSIGNED_SHORT&&Nt&&(Tt=Nt.RGB16_EXT),_t===i.SHORT&&Nt&&(Tt=Nt.RGB16_SNORM_EXT),_t===i.UNSIGNED_INT_5_9_9_9_REV&&(Tt=i.RGB9_E5),_t===i.UNSIGNED_INT_10F_11F_11F_REV&&(Tt=i.R11F_G11F_B10F)),F===i.RGBA){let At=Gt?Qo:Ge.getTransfer(Rt);_t===i.FLOAT&&(Tt=i.RGBA32F),_t===i.HALF_FLOAT&&(Tt=i.RGBA16F),_t===i.UNSIGNED_BYTE&&(Tt=At===Ze?i.SRGB8_ALPHA8:i.RGBA8),_t===i.UNSIGNED_SHORT&&Nt&&(Tt=Nt.RGBA16_EXT),_t===i.SHORT&&Nt&&(Tt=Nt.RGBA16_SNORM_EXT),_t===i.UNSIGNED_SHORT_4_4_4_4&&(Tt=i.RGBA4),_t===i.UNSIGNED_SHORT_5_5_5_1&&(Tt=i.RGB5_A1)}return(Tt===i.R16F||Tt===i.R32F||Tt===i.RG16F||Tt===i.RG32F||Tt===i.RGBA16F||Tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Tt}function y(Z,F){let _t;return Z?F===null||F===Xi||F===wr?_t=i.DEPTH24_STENCIL8:F===Kn?_t=i.DEPTH32F_STENCIL8:F===So&&(_t=i.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===Xi||F===wr?_t=i.DEPTH_COMPONENT24:F===Kn?_t=i.DEPTH_COMPONENT32F:F===So&&(_t=i.DEPTH_COMPONENT16),_t}function S(Z,F){return g(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==fn&&Z.minFilter!==Je?Math.log2(Math.max(F.width,F.height))+1:Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?F.mipmaps.length:1}function R(Z){let F=new WeakRef(Z);n.get(Z).__ref=F,f.add(F),x.register(Z,F,F)}function A(Z){let F=n.get(Z).__ref;F!==void 0&&(f.delete(F),x.unregister(F))}function E(Z){O(Z.target)}function P(Z){C(Z.target)}function O(Z){Z.removeEventListener("dispose",E),A(Z),I(Z),Z.isVideoTexture&&h.delete(Z),Z.isHTMLTexture&&m.delete(Z)}function C(Z){Z.removeEventListener("dispose",P),A(Z),q(Z)}function D(){for(let Z of f){let F=Z.deref();F!==void 0&&(F.isRenderTarget===!0?C(F):O(F))}f.clear(),m.clear()}function I(Z){let F=n.get(Z);if(F.__webglInit===void 0)return;let _t=Z.source,Ot=u.get(_t);if(Ot){let Rt=Ot[F.__cacheKey];Rt.usedTimes--,Rt.usedTimes===0&&N(Z),Object.keys(Ot).length===0&&u.delete(_t)}n.remove(Z)}function N(Z){let F=n.get(Z);i.deleteTexture(F.__webglTexture);let _t=Z.source,Ot=u.get(_t);delete Ot[F.__cacheKey],o.memory.textures--}function q(Z){let F=n.get(Z);F.__depthDisposeCallback&&F.__depthDisposeCallback();let _t=Z.depthTexture;if(_t&&_t.renderTarget===Z&&O(_t),Z.isWebGLCubeRenderTarget)for(let Rt=0;Rt<6;Rt++){if(Array.isArray(F.__webglFramebuffer[Rt]))for(let Gt=0;Gt<F.__webglFramebuffer[Rt].length;Gt++)i.deleteFramebuffer(F.__webglFramebuffer[Rt][Gt]);else i.deleteFramebuffer(F.__webglFramebuffer[Rt]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[Rt])}else{if(Array.isArray(F.__webglFramebuffer))for(let Rt=0;Rt<F.__webglFramebuffer.length;Rt++)i.deleteFramebuffer(F.__webglFramebuffer[Rt]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let Rt=0;Rt<F.__webglColorRenderbuffer.length;Rt++)F.__webglColorRenderbuffer[Rt]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[Rt]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let Ot=Z.textures;for(let Rt=0,Gt=Ot.length;Rt<Gt;Rt++){let Nt=n.get(Ot[Rt]);Nt.__webglTexture&&(i.deleteTexture(Nt.__webglTexture),o.memory.textures--),n.remove(Ot[Rt])}n.remove(Z)}let tt=0;function B(){tt=0}function Y(){return tt}function $(Z){tt=Z}function it(){let Z=tt;return Z>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(Z+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,Z}function K(Z){let F=[];return F.push(Z.wrapS),F.push(Z.wrapT),F.push(Z.wrapR||0),F.push(Z.magFilter),F.push(Z.minFilter),F.push(Z.anisotropy),F.push(Z.internalFormat),F.push(Z.format),F.push(Z.type),F.push(Z.generateMipmaps),F.push(Z.mipmapsAutoUpdate),F.push(Z.premultiplyAlpha),F.push(Z.flipY),F.push(Z.unpackAlignment),F.push(Z.colorSpace),F.join()}function z(Z,F){let _t=n.get(Z);if(Z.isVideoTexture&&en(Z),Z.isRenderTargetTexture===!1&&Z.isExternalTexture!==!0&&Z.version>0&&_t.__version!==Z.version){let Ot=Z.image;if(Ot===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(Ot.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(_t,Z,F);return}}else Z.isExternalTexture&&(_t.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture,i.TEXTURE0+F)}function st(Z,F){let _t=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&_t.__version!==Z.version){wt(_t,Z,F);return}else Z.isExternalTexture&&(_t.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,_t.__webglTexture,i.TEXTURE0+F)}function ot(Z,F){let _t=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&_t.__version!==Z.version){wt(_t,Z,F);return}e.bindTexture(i.TEXTURE_3D,_t.__webglTexture,i.TEXTURE0+F)}function Q(Z,F){let _t=n.get(Z);if(Z.version>0&&_t.__version!==Z.version){Lt(_t,Z,F);return}e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture,i.TEXTURE0+F)}let ht={[xn]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},lt={[fn]:i.NEAREST,[n0]:i.NEAREST_MIPMAP_NEAREST,[Ea]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},xt={[o0]:i.NEVER,[Bu]:i.ALWAYS,[a0]:i.LESS,[Ar]:i.LEQUAL,[c0]:i.EQUAL,[Ou]:i.GEQUAL,[l0]:i.GREATER,[h0]:i.NOTEQUAL};function bt(Z,F){if(F.type===Kn&&t.has("OES_texture_float_linear")===!1&&(F.magFilter===Je||F.magFilter===_l||F.magFilter===Ea||F.magFilter===Ln||F.minFilter===Je||F.minFilter===_l||F.minFilter===Ea||F.minFilter===Ln)&&_e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Z,i.TEXTURE_WRAP_S,ht[F.wrapS]),i.texParameteri(Z,i.TEXTURE_WRAP_T,ht[F.wrapT]),(Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Z,i.TEXTURE_WRAP_R,ht[F.wrapR]),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,lt[F.magFilter]),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,lt[F.minFilter]),F.compareFunction&&(i.texParameteri(Z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Z,i.TEXTURE_COMPARE_FUNC,xt[F.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===fn||F.minFilter!==Ea&&F.minFilter!==Ln||F.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let _t=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Z,_t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,s.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function Ct(Z,F){let _t=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,F.addEventListener("dispose",E),R(F));let Ot=F.source,Rt=u.get(Ot);Rt===void 0&&(Rt={},u.set(Ot,Rt));let Gt=K(F);if(Gt!==Z.__cacheKey){Rt[Gt]===void 0&&(Rt[Gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,_t=!0),Rt[Gt].usedTimes++;let Nt=Rt[Z.__cacheKey];Nt!==void 0&&(Rt[Z.__cacheKey].usedTimes--,Nt.usedTimes===0&&N(F)),Z.__cacheKey=Gt,Z.__webglTexture=Rt[Gt].texture}return _t}function mt(Z,F,_t){return Math.floor(Math.floor(Z/_t)/F)}function Mt(Z,F,_t,Ot){let Gt=Z.updateRanges;if(Gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,_t,Ot,F.data);else{Gt.sort((at,Et)=>at.start-Et.start);let Nt=0;for(let at=1;at<Gt.length;at++){let Et=Gt[Nt],St=Gt[at],Wt=Et.start+Et.count,zt=mt(St.start,F.width,4),Ht=mt(Et.start,F.width,4);St.start<=Wt+1&&zt===Ht&&mt(St.start+St.count-1,F.width,4)===zt?Et.count=Math.max(Et.count,St.start+St.count-Et.start):(++Nt,Gt[Nt]=St)}Gt.length=Nt+1;let Tt=e.getParameter(i.UNPACK_ROW_LENGTH),At=e.getParameter(i.UNPACK_SKIP_PIXELS),Vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let at=0,Et=Gt.length;at<Et;at++){let St=Gt[at],Wt=Math.floor(St.start/4),zt=Math.ceil(St.count/4),Ht=Wt%F.width,oe=Math.floor(Wt/F.width),Me=zt,Bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,oe),e.texSubImage2D(i.TEXTURE_2D,0,Ht,oe,Me,Bt,_t,Ot,F.data)}Z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt)}}function wt(Z,F,_t){let Ot=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(Ot=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(Ot=i.TEXTURE_3D);let Rt=Ct(Z,F),Gt=F.source;e.bindTexture(Ot,Z.__webglTexture,i.TEXTURE0+_t);let Nt=n.get(Gt);if(Gt.version!==Nt.__version||Rt===!0){if(e.activeTexture(i.TEXTURE0+_t),(typeof ImageBitmap<"u"&&F.image instanceof ImageBitmap)===!1){let Bt=Ge.getPrimaries(Ge.workingColorSpace),Qt=F.colorSpace===qi?null:Ge.getPrimaries(F.colorSpace),ve=F.colorSpace===qi||Bt===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment);let At=b(F.image,!1,s.maxTextureSize);At=he(F,At);let Vt=r.convert(F.format,F.colorSpace),at=r.convert(F.type),Et=T(F.internalFormat,Vt,at,F.normalized,F.colorSpace,F.isVideoTexture);bt(Ot,F);let St,Wt=F.mipmaps,zt=F.isVideoTexture!==!0,Ht=Nt.__version===void 0||Rt===!0,oe=Gt.dataReady,Me=S(F,At);if(F.isDepthTexture)Et=y(F.format===ws,F.type),Ht&&(zt?e.texStorage2D(i.TEXTURE_2D,1,Et,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,Et,At.width,At.height,0,Vt,at,null));else if(F.isDataTexture)if(Wt.length>0){zt&&Ht&&e.texStorage2D(i.TEXTURE_2D,Me,Et,Wt[0].width,Wt[0].height);for(let Bt=0,Qt=Wt.length;Bt<Qt;Bt++)St=Wt[Bt],zt?oe&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,St.width,St.height,Vt,at,St.data):e.texImage2D(i.TEXTURE_2D,Bt,Et,St.width,St.height,0,Vt,at,St.data);F.generateMipmaps=!1}else zt?(Ht&&e.texStorage2D(i.TEXTURE_2D,Me,Et,At.width,At.height),oe&&Mt(F,At,Vt,at)):e.texImage2D(i.TEXTURE_2D,0,Et,At.width,At.height,0,Vt,at,At.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){zt&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Et,Wt[0].width,Wt[0].height,At.depth);for(let Bt=0,Qt=Wt.length;Bt<Qt;Bt++)if(St=Wt[Bt],F.format!==Vn)if(Vt!==null)if(zt){if(oe)if(F.layerUpdates.size>0){let ve=Yu(St.width,St.height,F.format,F.type);for(let Yt of F.layerUpdates){let Ue=St.data.subarray(Yt*ve/St.data.BYTES_PER_ELEMENT,(Yt+1)*ve/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,Yt,St.width,St.height,1,Vt,Ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,St.width,St.height,At.depth,Vt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Bt,Et,St.width,St.height,At.depth,0,St.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?oe&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,St.width,St.height,At.depth,Vt,at,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Bt,Et,St.width,St.height,At.depth,0,Vt,at,St.data);F.layerUpdates.size>0&&F.clearLayerUpdates()}else{zt&&Ht&&e.texStorage2D(i.TEXTURE_2D,Me,Et,Wt[0].width,Wt[0].height);for(let Bt=0,Qt=Wt.length;Bt<Qt;Bt++)St=Wt[Bt],F.format!==Vn?Vt!==null?zt?oe&&e.compressedTexSubImage2D(i.TEXTURE_2D,Bt,0,0,St.width,St.height,Vt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,Bt,Et,St.width,St.height,0,St.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?oe&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,St.width,St.height,Vt,at,St.data):e.texImage2D(i.TEXTURE_2D,Bt,Et,St.width,St.height,0,Vt,at,St.data)}else if(F.isDataArrayTexture)if(zt){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Et,At.width,At.height,At.depth),oe)if(F.layerUpdates.size>0){let Bt=Yu(At.width,At.height,F.format,F.type);for(let Qt of F.layerUpdates){let ve=At.data.subarray(Qt*Bt/At.data.BYTES_PER_ELEMENT,(Qt+1)*Bt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,At.width,At.height,1,Vt,at,ve)}F.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Vt,at,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,At.width,At.height,At.depth,0,Vt,at,At.data);else if(F.isData3DTexture)zt?(Ht&&e.texStorage3D(i.TEXTURE_3D,Me,Et,At.width,At.height,At.depth),oe&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Vt,at,At.data)):e.texImage3D(i.TEXTURE_3D,0,Et,At.width,At.height,At.depth,0,Vt,at,At.data);else if(F.isFramebufferTexture){if(Ht)if(zt)e.texStorage2D(i.TEXTURE_2D,Me,Et,At.width,At.height);else{let Bt=At.width,Qt=At.height;for(let ve=0;ve<Me;ve++)e.texImage2D(i.TEXTURE_2D,ve,Et,Bt,Qt,0,Vt,at,null),Bt>>=1,Qt>>=1}}else if(F.isHTMLTexture){if("texElementImage2D"in i){let Bt=i.canvas;if(Bt.hasAttribute("layoutsubtree")||Bt.setAttribute("layoutsubtree","true"),At.parentNode!==Bt){Bt.appendChild(At),m.add(F),Bt.onpaint=Qt=>{let ve=Qt.changedElements;for(let Yt of m)ve.includes(Yt.image)&&(Yt.needsUpdate=!0)},Bt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,At);else{let ve=i.RGBA,Yt=i.RGBA,Ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ve,Yt,Ue,At)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Wt.length>0){if(zt&&Ht){let Bt=fe(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Me,Et,Bt.width,Bt.height)}for(let Bt=0,Qt=Wt.length;Bt<Qt;Bt++)St=Wt[Bt],zt?oe&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,Vt,at,St):e.texImage2D(i.TEXTURE_2D,Bt,Et,Vt,at,St);F.generateMipmaps=!1}else if(zt){if(Ht){let Bt=fe(At);e.texStorage2D(i.TEXTURE_2D,Me,Et,Bt.width,Bt.height)}oe&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,at,At)}else e.texImage2D(i.TEXTURE_2D,0,Et,Vt,at,At);g(F)&&F.mipmapsAutoUpdate===!0&&_(Ot),Nt.__version=Gt.version,F.onUpdate&&F.onUpdate(F)}Z.__version=F.version}function Lt(Z,F,_t){if(F.image.length!==6)return;let Ot=Ct(Z,F),Rt=F.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+_t);let Gt=n.get(Rt);if(Rt.version!==Gt.__version||Ot===!0){e.activeTexture(i.TEXTURE0+_t);let Nt=Ge.getPrimaries(Ge.workingColorSpace),Tt=F.colorSpace===qi?null:Ge.getPrimaries(F.colorSpace),At=F.colorSpace===qi||Nt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Vt=F.isCompressedTexture||F.image[0].isCompressedTexture,at=F.image[0]&&F.image[0].isDataTexture,Et=[];for(let Yt=0;Yt<6;Yt++)!Vt&&!at?Et[Yt]=b(F.image[Yt],!0,s.maxCubemapSize):Et[Yt]=at?F.image[Yt].image:F.image[Yt],Et[Yt]=he(F,Et[Yt]);let St=Et[0],Wt=r.convert(F.format,F.colorSpace),zt=r.convert(F.type),Ht=T(F.internalFormat,Wt,zt,F.normalized,F.colorSpace),oe=F.isVideoTexture!==!0,Me=Gt.__version===void 0||Ot===!0,Bt=Rt.dataReady,Qt=S(F,St);bt(i.TEXTURE_CUBE_MAP,F);let ve;if(F.isDepthTexture){if(Ht=y(F.format===ws,F.type),Me)if(oe)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ht,St.width,St.height);else for(let Yt=0;Yt<6;Yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Ht,St.width,St.height,0,Wt,zt,null)}else if(Vt){oe&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Ht,St.width,St.height);for(let Yt=0;Yt<6;Yt++){ve=Et[Yt].mipmaps;for(let Ue=0;Ue<ve.length;Ue++){let cn=ve[Ue];F.format!==Vn?Wt!==null?oe?Bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ue,0,0,cn.width,cn.height,Wt,cn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ue,Ht,cn.width,cn.height,0,cn.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ue,0,0,cn.width,cn.height,Wt,zt,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ue,Ht,cn.width,cn.height,0,Wt,zt,cn.data)}}}else{if(ve=F.mipmaps,oe&&Me){ve.length>0&&Qt++;let Yt=fe(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Ht,Yt.width,Yt.height)}for(let Yt=0;Yt<6;Yt++)if(at){oe?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,Et[Yt].width,Et[Yt].height,Wt,zt,Et[Yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Ht,Et[Yt].width,Et[Yt].height,0,Wt,zt,Et[Yt].data);for(let Ue=0;Ue<ve.length;Ue++){let ei=ve[Ue].image[Yt].image;oe?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ue+1,0,0,ei.width,ei.height,Wt,zt,ei.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ue+1,Ht,ei.width,ei.height,0,Wt,zt,ei.data)}}else{oe?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,Wt,zt,Et[Yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Ht,Wt,zt,Et[Yt]);for(let Ue=0;Ue<ve.length;Ue++){let cn=ve[Ue];oe?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ue+1,0,0,Wt,zt,cn.image[Yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ue+1,Ht,Wt,zt,cn.image[Yt])}}}g(F)&&F.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Gt.__version=Rt.version,F.onUpdate&&F.onUpdate(F)}Z.__version=F.version}function Dt(Z,F,_t,Ot,Rt,Gt){let Nt=r.convert(_t.format,_t.colorSpace),Tt=r.convert(_t.type),At=T(_t.internalFormat,Nt,Tt,_t.normalized,_t.colorSpace),Vt=n.get(F),at=n.get(_t);if(at.__renderTarget=F,!Vt.__hasExternalTextures){let Et=Math.max(1,F.width>>Gt),St=Math.max(1,F.height>>Gt);Rt===i.TEXTURE_3D||Rt===i.TEXTURE_2D_ARRAY?e.texImage3D(Rt,Gt,At,Et,St,F.depth,0,Nt,Tt,null):e.texImage2D(Rt,Gt,At,Et,St,0,Nt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Z),qt(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,Rt,at.__webglTexture,0,Ae(F)):(Rt===i.TEXTURE_2D||Rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ot,Rt,at.__webglTexture,Gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(Z,F,_t){if(i.bindRenderbuffer(i.RENDERBUFFER,Z),F.depthBuffer){let Ot=F.depthTexture,Rt=Ot&&Ot.isDepthTexture?Ot.type:null,Gt=y(F.stencilBuffer,Rt),Nt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;qt(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(F),Gt,F.width,F.height):_t?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(F),Gt,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,Gt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,Z)}else{let Ot=F.textures;for(let Rt=0;Rt<Ot.length;Rt++){let Gt=Ot[Rt],Nt=r.convert(Gt.format,Gt.colorSpace),Tt=r.convert(Gt.type),At=T(Gt.internalFormat,Nt,Tt,Gt.normalized,Gt.colorSpace);qt(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(F),At,F.width,F.height):_t?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(F),At,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,At,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(Z,F,_t){let Ot=F.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Z),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Rt=n.get(F.depthTexture);Rt.__renderTarget=F;let Gt=Ot?F.depthTexture.image[0]:F.depthTexture.image;(!Rt.__webglTexture||Gt.width!==F.width||Gt.height!==F.height)&&(Gt.width=F.width,Gt.height=F.height,F.depthTexture.needsUpdate=!0),Ot?Q(F.depthTexture,0):z(F.depthTexture,0);let Nt=Rt.__webglTexture,Tt=Ae(F),At=Ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+_t:i.TEXTURE_2D,Vt=F.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(F.depthTexture.format===Ss)qt(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,At,Nt,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,At,Nt,0);else if(F.depthTexture.format===ws)qt(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,At,Nt,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,At,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(Z){let F=n.get(Z),_t=Z.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==Z.depthTexture){let Ot=Z.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),Ot){let Rt=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,Ot.removeEventListener("dispose",Rt)};Ot.addEventListener("dispose",Rt),F.__depthDisposeCallback=Rt}F.__boundDepthTexture=Ot}if(Z.depthTexture&&!F.__autoAllocateDepthBuffer)if(_t)for(let Ot=0;Ot<6;Ot++)kt(F.__webglFramebuffer[Ot],Z,Ot);else Z.texture.mipmaps.length>0?kt(F.__webglFramebuffer[0],Z,0):kt(F.__webglFramebuffer,Z,0);else if(_t){F.__webglDepthbuffer=[];for(let Ot=0;Ot<6;Ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[Ot]),F.__webglDepthbuffer[Ot]===void 0)F.__webglDepthbuffer[Ot]=i.createRenderbuffer(),Xt(F.__webglDepthbuffer[Ot],Z,!1);else{let Rt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=F.__webglDepthbuffer[Ot];i.bindRenderbuffer(i.RENDERBUFFER,Gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,Gt)}}else if(Z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),Xt(F.__webglDepthbuffer,Z,!1);else{let Rt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,Gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(Z,F,_t){let Ot=n.get(Z);F!==void 0&&Dt(Ot.__webglFramebuffer,Z,Z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),_t!==void 0&&se(Z)}function xe(Z){let F=Z.texture,_t=n.get(Z),Ot=n.get(F);Z.addEventListener("dispose",P),R(Z);let Rt=Z.textures,Gt=Z.isWebGLCubeRenderTarget===!0,Nt=Rt.length>1;if(Nt||(Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture()),Ot.__version=F.version,o.memory.textures++),Gt){_t.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(F.mipmaps.length>0){_t.__webglFramebuffer[Tt]=[];for(let At=0;At<F.mipmaps.length;At++)_t.__webglFramebuffer[Tt][At]=i.createFramebuffer()}else _t.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(F.mipmaps.length>0){_t.__webglFramebuffer=[];for(let Tt=0;Tt<F.mipmaps.length;Tt++)_t.__webglFramebuffer[Tt]=i.createFramebuffer()}else _t.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let Tt=0,At=Rt.length;Tt<At;Tt++){let Vt=n.get(Rt[Tt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(Z.samples>0&&qt(Z)===!1){_t.__webglMultisampledFramebuffer=i.createFramebuffer(),_t.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer);for(let Tt=0;Tt<Rt.length;Tt++){let At=Rt[Tt];_t.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,_t.__webglColorRenderbuffer[Tt]);let Vt=r.convert(At.format,At.colorSpace),at=r.convert(At.type),Et=T(At.internalFormat,Vt,at,At.normalized,At.colorSpace,Z.isXRRenderTarget===!0),St=Ae(Z);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,Et,Z.width,Z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Z.depthBuffer&&(_t.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(_t.__webglDepthRenderbuffer,Z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Gt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ot.__webglTexture),bt(i.TEXTURE_CUBE_MAP,F);for(let Tt=0;Tt<6;Tt++)if(F.mipmaps.length>0)for(let At=0;At<F.mipmaps.length;At++)Dt(_t.__webglFramebuffer[Tt][At],Z,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,At);else Dt(_t.__webglFramebuffer[Tt],Z,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);g(F)?_(i.TEXTURE_CUBE_MAP):F.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let Tt=0,At=Rt.length;Tt<At;Tt++){let Vt=Rt[Tt],at=n.get(Vt),Et=i.TEXTURE_2D;(Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(Et=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,at.__webglTexture),bt(Et,Vt),Dt(_t.__webglFramebuffer,Z,Vt,i.COLOR_ATTACHMENT0+Tt,Et,0),g(Vt)&&_(Et)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(Tt=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Ot.__webglTexture),bt(Tt,F),F.mipmaps.length>0)for(let At=0;At<F.mipmaps.length;At++)Dt(_t.__webglFramebuffer[At],Z,F,i.COLOR_ATTACHMENT0,Tt,At);else Dt(_t.__webglFramebuffer,Z,F,i.COLOR_ATTACHMENT0,Tt,0);g(F)?_(Tt):F.mipmaps.length>0&&i.texParameteri(Tt,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}Z.depthBuffer&&se(Z)}function ft(Z){let F=Z.textures;for(let _t=0,Ot=F.length;_t<Ot;_t++){let Rt=F[_t];if(g(Rt)&&Rt.mipmapsAutoUpdate===!0){let Gt=M(Z),Nt=n.get(Rt).__webglTexture;e.bindTexture(Gt,Nt),_(Gt),e.unbindTexture()}}}let Te=[];function be(Z){if(Z.samples>0){if(qt(Z)===!1){let F=Z.textures,_t=Z.width,Ot=Z.height,Rt=i.COLOR_BUFFER_BIT,Gt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(Z),Tt=F.length>1;if(Tt)for(let Vt=0;Vt<F.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),Z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Vt=0;Vt<F.length;Vt++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(Rt|=i.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(Rt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Vt]);let at=n.get(F[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,_t,Ot,0,0,_t,Ot,Rt,i.NEAREST),c===!0&&(Te.length=0,Te.push(i.COLOR_ATTACHMENT0+Vt),Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&Te.push(Gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Vt=0;Vt<F.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Vt]);let at=n.get(F[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&c){let F=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function Ae(Z){return Math.min(s.maxSamples,Z.samples)}function qt(Z){let F=n.get(Z);return Z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function en(Z){let F=o.render.frame;h.get(Z)!==F&&(h.set(Z,F),Z.update())}function he(Z,F){let _t=Z.colorSpace,Ot=Z.format,Rt=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||_t!==$o&&_t!==qi&&(Ge.getTransfer(_t)===Ze?(Ot!==Vn||Rt!==Dn)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",_t)),F}function fe(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(l.width=Z.naturalWidth||Z.width,l.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(l.width=Z.displayWidth,l.height=Z.displayHeight):(l.width=Z.width,l.height=Z.height),l}this.allocateTextureUnit=it,this.resetTextureUnits=B,this.getTextureUnits=Y,this.setTextureUnits=$,this.setTexture2D=z,this.setTexture2DArray=st,this.setTexture3D=ot,this.setTextureCube=Q,this.rebindTextures=Kt,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=qt,this.dispose=D}function Vv(i,t){function e(n,s=qi){let r,o=Ge.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ca)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lu)return i.BYTE;if(n===Du)return i.SHORT;if(n===So)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===Uu)return i.ALPHA;if(n===Ra)return i.RGB;if(n===Vn)return i.RGBA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Ys)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Pa||n===Ia||n===La||n===Da)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Cl||n===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Na||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===jl||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Kl||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===th||n===Ua||n===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wv=`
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

}`,lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:Hv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,m=null,d=null,u=null,f=null,x=typeof XRWebGLBinding<"u",p=new lf,v={},b=e.getContextAttributes(),g=null,_=null,M=[],T=[],y=new Ft,S=null,R=null,A=new Jn;A.viewport=new sn;let E=new Jn;E.viewport=new sn;let P=[A,E],O=new dl,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let z=M[K];return z===void 0&&(z=new fo,M[K]=z),z.getTargetRaySpace()},this.getControllerGrip=function(K){let z=M[K];return z===void 0&&(z=new fo,M[K]=z),z.getGripSpace()},this.getHand=function(K){let z=M[K];return z===void 0&&(z=new fo,M[K]=z),z.getHandSpace()};function I(K){let z=T.indexOf(K.inputSource);if(z===-1)return;let st=M[z];st!==void 0&&(st.update(K.inputSource,K.frame,l||o),st.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let K=0;K<M.length;K++){let z=T[K];z!==null&&(T[K]=null,M[K].disconnect(z))}C=null,D=null,p.reset();for(let K in v)delete v[K];if(t.setRenderTarget(g),u=null,d=null,m=null,s=null,_=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ot=null,Q=null;b.depth&&(Q=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=b.stencil?ws:Ss,ot=b.stencil?wr:Xi);let ht={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new vn(d.textureWidth,d.textureHeight,{format:Vn,type:Dn,depthTexture:new ii(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let st={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new vn(u.framebufferWidth,u.framebufferHeight,{format:Vn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(K){for(let z=0;z<K.removed.length;z++){let st=K.removed[z],ot=T.indexOf(st);ot>=0&&(T[ot]=null,M[ot].disconnect(st))}for(let z=0;z<K.added.length;z++){let st=K.added[z],ot=T.indexOf(st);if(ot===-1){for(let ht=0;ht<M.length;ht++)if(ht>=T.length){T.push(st),ot=ht;break}else if(T[ht]===null){T[ht]=st,ot=ht;break}if(ot===-1)break}let Q=M[ot];Q&&Q.connect(st)}}function tt(K,z){z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let z=K.near,st=K.far;p.texture!==null&&(p.depthNear>0&&(z=p.depthNear),p.depthFar>0&&(st=p.depthFar)),O.near=E.near=A.near=z,O.far=E.far=A.far=st,(C!==O.near||D!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),C=O.near,D=O.far),O.layers.mask=K.layers.mask|6,A.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let ot=K.parent,Q=O.cameras;tt(O,ot);for(let ht=0;ht<Q.length;ht++)tt(Q[ht],ot);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),B(K,O,ot)};function B(K,z,st){st===null?K.matrix.copy(z.matrixWorld):(K.matrix.copy(st.matrixWorld),K.matrix.invert(),K.matrix.multiply(z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ho*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(K){return v[K]};let Y=null;function $(K,z){if(h=z.getViewerPose(l||o),f=z,h!==null){let st=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let ot=!1;st.length!==O.cameras.length&&(O.cameras.length=0,ot=!0);for(let xt=0;xt<st.length;xt++){let bt=st[xt],Ct=null;if(u!==null)Ct=u.getViewport(bt);else{let Mt=m.getViewSubImage(d,bt);Ct=Mt.viewport,xt===0&&(t.setRenderTargetTextures(_,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(_))}let mt=P[xt];mt===void 0&&(mt=new Jn,mt.layers.enable(xt),mt.viewport=new sn,P[xt]=mt),mt.matrix.fromArray(bt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(bt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),xt===0&&(O.matrix.copy(mt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ot===!0&&O.cameras.push(mt)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=n.getBinding();let xt=m.getDepthInformation(st[0]);xt&&xt.isValid&&xt.texture&&p.init(xt,s.renderState)}if(Q&&Q.includes("camera-access")&&x){t.state.unbindTexture(),m=n.getBinding();for(let xt=0;xt<st.length;xt++){let bt=st[xt].camera;if(bt){let Ct=v[bt];Ct||(Ct=new aa,v[bt]=Ct);let mt=m.getCameraImage(bt);Ct.sourceTexture=mt}}}}for(let st=0;st<M.length;st++){let ot=T[st],Q=M[st];ot!==null&&Q!==void 0&&Q.update(ot,z,l||o)}Y&&Y(K,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),f=null}let it=new j0;it.setAnimationLoop($),this.setAnimationLoop=function(K){Y=K},this.dispose=function(){}}},Xv=new de,ip=new we;ip.set(-1,0,0,0,1,0,0,0,1);function qv(i,t){function e(p,v){p.matrixAutoUpdate===!0&&p.updateMatrix(),v.value.copy(p.matrix)}function n(p,v){v.color.getRGB(p.fogColor.value,Xu(i)),v.isFog?(p.fogNear.value=v.near,p.fogFar.value=v.far):v.isFogExp2&&(p.fogDensity.value=v.density)}function s(p,v,b,g,_){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(p,v):v.isMeshLambertMaterial?(r(p,v),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(p,v),m(p,v)):v.isMeshPhongMaterial?(r(p,v),h(p,v),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(p,v),d(p,v),v.isMeshPhysicalMaterial&&u(p,v,_)):v.isMeshMatcapMaterial?(r(p,v),f(p,v)):v.isMeshDepthMaterial?r(p,v):v.isMeshDistanceMaterial?(r(p,v),x(p,v)):v.isMeshNormalMaterial?r(p,v):v.isLineBasicMaterial?(o(p,v),v.isLineDashedMaterial&&a(p,v)):v.isPointsMaterial?c(p,v,b,g):v.isSpriteMaterial?l(p,v):v.isShadowMaterial?(p.color.value.copy(v.color),p.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(p,v){p.opacity.value=v.opacity,v.color&&p.diffuse.value.copy(v.color),v.emissive&&p.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(p.map.value=v.map,e(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,e(v.alphaMap,p.alphaMapTransform)),v.bumpMap&&(p.bumpMap.value=v.bumpMap,e(v.bumpMap,p.bumpMapTransform),p.bumpScale.value=v.bumpScale,v.side===Gn&&(p.bumpScale.value*=-1)),v.normalMap&&(p.normalMap.value=v.normalMap,e(v.normalMap,p.normalMapTransform),p.normalScale.value.copy(v.normalScale),v.side===Gn&&p.normalScale.value.negate()),v.displacementMap&&(p.displacementMap.value=v.displacementMap,e(v.displacementMap,p.displacementMapTransform),p.displacementScale.value=v.displacementScale,p.displacementBias.value=v.displacementBias),v.emissiveMap&&(p.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,p.emissiveMapTransform)),v.specularMap&&(p.specularMap.value=v.specularMap,e(v.specularMap,p.specularMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest);let b=t.get(v),g=b.envMap,_=b.envMapRotation;g&&(p.envMap.value=g,p.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(_)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ip),p.reflectivity.value=v.reflectivity,p.ior.value=v.ior,p.refractionRatio.value=v.refractionRatio),v.lightMap&&(p.lightMap.value=v.lightMap,p.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,p.lightMapTransform)),v.aoMap&&(p.aoMap.value=v.aoMap,p.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,p.aoMapTransform))}function o(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,v.map&&(p.map.value=v.map,e(v.map,p.mapTransform))}function a(p,v){p.dashSize.value=v.dashSize,p.totalSize.value=v.dashSize+v.gapSize,p.scale.value=v.scale}function c(p,v,b,g){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.size.value=v.size*b,p.scale.value=g*.5,v.map&&(p.map.value=v.map,e(v.map,p.uvTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,e(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function l(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.rotation.value=v.rotation,v.map&&(p.map.value=v.map,e(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,e(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function h(p,v){p.specular.value.copy(v.specular),p.shininess.value=Math.max(v.shininess,1e-4)}function m(p,v){v.gradientMap&&(p.gradientMap.value=v.gradientMap)}function d(p,v){p.metalness.value=v.metalness,v.metalnessMap&&(p.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,p.metalnessMapTransform)),p.roughness.value=v.roughness,v.roughnessMap&&(p.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,p.roughnessMapTransform)),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)}function u(p,v,b){p.ior.value=v.ior,v.diffuseRoughness>0&&(p.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),v.sheen>0&&(p.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),p.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(p.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,p.sheenColorMapTransform)),v.sheenRoughnessMap&&(p.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,p.sheenRoughnessMapTransform))),v.clearcoat>0&&(p.clearcoat.value=v.clearcoat,p.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(p.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,p.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(p.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Gn&&p.clearcoatNormalScale.value.negate())),v.dispersion>0&&(p.dispersion.value=v.dispersion),v.retroreflectivity>0&&(p.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(p.iridescence.value=v.iridescence,p.iridescenceIOR.value=v.iridescenceIOR,p.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(p.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,p.iridescenceMapTransform)),v.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),v.transmission>0&&(p.transmission.value=v.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(p.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,p.transmissionMapTransform)),p.thickness.value=v.thickness,v.thicknessMap&&(p.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=v.attenuationDistance,p.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(p.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(p.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=v.specularIntensity,p.specularColor.value.copy(v.specularColor),v.specularColorMap&&(p.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,p.specularColorMapTransform)),v.specularIntensityMap&&(p.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,v){v.matcap&&(p.matcap.value=v.matcap)}function x(p,v){let b=t.get(v).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jv(i,t,e,n){let s={},r={};function o(b,g){let _=g.program;n.uniformBlockBinding(b,_,s[b.id])}function a(b,g){let _=s[b.id];_===void 0&&(f(b),_=c(b),s[b.id]=_,b.addEventListener("dispose",p));let M=g.program;n.updateUBOMapping(b,M);let T=t.render.frame;r[b.id]!==T&&(l(b),r[b.id]=T)}function c(b){let g=i.createBuffer(),_=b.__size,M=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),g}function l(b){let g=s[b.id],_=b.uniforms,M=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let T=0,y=_.length;T<y;T++){let S=_[T];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],T,R,M);else h(S,T,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,g,_,M){if(d(b,g,_,M)===!0){let T=b.__offset,y=b.value;if(Array.isArray(y)){let S=0;for(let R=0;R<y.length;R++){let A=y[R],E=x(A,!0);m(A,b.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else m(y,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function m(b,g,_){typeof b=="number"||typeof b=="boolean"?g[_]=b:b.isMatrix3?(g[_]=b.elements[0],g[_+1]=b.elements[1],g[_+2]=b.elements[2],g[_+3]=0,g[_+4]=b.elements[3],g[_+5]=b.elements[4],g[_+6]=b.elements[5],g[_+7]=0,g[_+8]=b.elements[6],g[_+9]=b.elements[7],g[_+10]=b.elements[8],g[_+11]=0):ArrayBuffer.isView(b)?g.set(b.subarray(0,g.length-_),_):b.toArray(g,_)}function d(b,g,_,M){let T=b.value,y=g+"_"+_;if(Array.isArray(T)){M[y]===void 0&&(M[y]=[]);let S=M[y],R=!1;for(let A=0;A<T.length;A++)u(T[A],S,A)===!0&&(R=!0);return R}return u(T,M,y)}function u(b,g,_){if(g[_]===void 0)return typeof b=="number"||typeof b=="boolean"?g[_]=b:ArrayBuffer.isView(b)?g[_]=b.slice():g[_]=b.clone(),!0;{let M=g[_];if(typeof b=="number"||typeof b=="boolean"){if(M!==b)return g[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(M.equals(b)===!1)return M.copy(b),!0}}return!1}function f(b){let g=b.uniforms,_=0,M=16;for(let y=0,S=g.length;y<S;y++){let R=Array.isArray(g[y])?g[y]:[g[y]];for(let A=0,E=R.length;A<E;A++){let P=R[A],O=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(g[y])||Array.isArray(P.value),D=_;for(let N=0,q=O.length;N<q;N++){let tt=O[N],B=x(tt,C),Y=_%M,$=Y%B.boundary,it=Y+$;_+=$,it!==0&&M-it<B.storage&&(_+=M-it),N===0&&(D=_),_+=B.storage}let I=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new I((_-D)/Float32Array.BYTES_PER_ELEMENT),P.__offset=D}}let T=_%M;return T>0&&(_+=M-T),b.__size=_,b.__cache={},this}function x(b,g){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",b),g===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(b){let g=b.target;g.removeEventListener("dispose",p),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function v(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:v}}var Yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function Zv(){return ls===null&&(ls=new In(Yv,16,16,Li,si),ls.name="DFG_LUT",ls.minFilter=Je,ls.magFilter=Je,ls.wrapS=ns,ls.wrapT=ns,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var sh=class{constructor(t={}){let{canvas:e=f0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Dn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=u,p=new Set([wl,Tl,Sl]),v=new Set([Dn,Xi,So,wr,bl,Ml]),b=new Uint32Array(4),g=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,T=null,y=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,P=null,O=null,C=null,D=null;this._outputColorSpace=qe;let I=0,N=0,q=null,tt=-1,B=null,Y=new sn,$=new sn,it=null,K=new $t(0),z=0,st=e.width,ot=e.height,Q=1,ht=null,lt=null,xt=new sn(0,0,st,ot),bt=new sn(0,0,st,ot),Ct=!1,mt=new Ii,Mt=new Yc,wt=!1,Lt=!1,Dt=new de,Xt=new nt,kt=new sn,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function xe(){return q===null?Q:1}let ft=n;function Te(w,U){return e.getContext(w,U)}let be,Ae,qt,en,he,fe,Z,F,_t,Ot,Rt,Gt,Nt,Tt,At,Vt,at,Et,St,Wt,zt,Ht,oe;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),ft===null){let U="webgl2";if(ft=Te(U,w),ft===null)throw Te(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(w){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),Se("WebGLRenderer: "+w.message),w}function Me(){be=new o3(ft),be.init(),zt=new Vv(ft,be),Ae=new Zx(ft,be,t,zt),qt=new kv(ft,be),Ae.reversedDepthBuffer&&d&&qt.buffers.depth.setReversed(!0),O=ft.createFramebuffer(),C=ft.createFramebuffer(),D=ft.createFramebuffer(),en=new l3(ft),he=new Av,fe=new Gv(ft,be,qt,he,Ae,zt,en),Z=new r3(A),F=new ug(ft),Ht=new jx(ft,F),_t=new a3(ft,F,en,Ht),Ot=new u3(ft,_t,F,Ht,en),Et=new h3(ft,Ae,fe),At=new Jx(he),Rt=new wv(A,Z,be,Ae,Ht,At),Gt=new qv(A,he),Nt=new Cv,Tt=new Nv(be),at=new qx(A,Z,qt,Ot,f,c),Vt=new zv(A,Ot,Ae),oe=new jv(ft,en,Ae,qt),St=new Yx(ft,be,en),Wt=new c3(ft,be,en),en.programs=Rt.programs,A.capabilities=Ae,A.extensions=be,A.properties=he,A.renderLists=Nt,A.shadowMap=Vt,A.state=qt,A.info=en}x!==Dn&&(R=new d3(x,e.width,e.height,a,s,r));let Bt=new hf(A,ft);this.xr=Bt,this.getContext=function(){return ft},this.getContextAttributes=function(){return ft.getContextAttributes()},this.forceContextLoss=function(){let w=be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(st,ot,!1))},this.getSize=function(w){return w.set(st,ot)},this.setSize=function(w,U,W=!0){if(Bt.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}st=w,ot=U,e.width=Math.floor(w*Q),e.height=Math.floor(U*Q),W===!0&&(e.style.width=w+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(st*Q,ot*Q).floor()},this.setDrawingBufferSize=function(w,U,W){st=w,ot=U,Q=W,e.width=Math.floor(w*W),e.height=Math.floor(U*W),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(x===Dn){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,U,W,V){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,U,W,V),qt.viewport(Y.copy(xt).multiplyScalar(xe()).round())},this.getScissor=function(w){return w.copy(bt)},this.setScissor=function(w,U,W,V){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,U,W,V),qt.scissor($.copy(bt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(w){qt.setScissorTest(Ct=w)},this.setOpaqueSort=function(w){ht=w},this.setTransparentSort=function(w){lt=w},this.getClearColor=function(w){return w.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,W=!0){let V=0;if(w){let G=!1;if(q!==null){let ut=q.texture.format;G=p.has(ut)}if(G){let ut=q.texture.type,ct=v.has(ut),rt=at.getClearColor(),pt=at.getClearAlpha(),gt=rt.r,L=rt.g,H=rt.b;ct?(b[0]=gt,b[1]=L,b[2]=H,b[3]=pt,ft.clearBufferuiv(ft.COLOR,0,b)):(g[0]=gt,g[1]=L,g[2]=H,g[3]=pt,ft.clearBufferiv(ft.COLOR,0,g))}else V|=ft.COLOR_BUFFER_BIT}U&&(V|=ft.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=ft.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&ft.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),at.dispose(),Nt.dispose(),Tt.dispose(),fe.dispose(),he.dispose(),Z.dispose(),Ot.dispose(),_t.dispose(),Ht.dispose(),oe.dispose(),Rt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",Un),Bt.removeEventListener("sessionend",Qi),Ti.stop()};function Qt(w){w.preventDefault(),ku("WebGLRenderer: Context Lost."),E=!0}function ve(){ku("WebGLRenderer: Context Restored."),E=!1;let w=en.autoReset,U=Vt.enabled,W=Vt.autoUpdate,V=Vt.needsUpdate,G=Vt.type;Me(),en.autoReset=w,Vt.enabled=U,Vt.autoUpdate=W,Vt.needsUpdate=V,Vt.type=G}function Yt(w){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ue(w){let U=w.target;U.removeEventListener("dispose",Ue),cn(U)}function cn(w){ei(w),he.remove(w)}function ei(w){let U=he.get(w).programs;U!==void 0&&(U.forEach(function(W){Rt.releaseProgram(W)}),w.isShaderMaterial&&Rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,V,G,ut){U===null&&(U=se);let ct=G.isMesh&&G.matrixWorld.determinantAffine()<0,rt=k(w,U,W,V,G);qt.setMaterial(V,ct);let pt=W.index,gt=1;if(V.wireframe===!0){if(pt=_t.getWireframeAttribute(W),pt===void 0)return;gt=2}let L=W.drawRange,H=W.attributes.position,J=L.start*gt,et=(L.start+L.count)*gt;ut!==null&&(J=Math.max(J,ut.start*gt),et=Math.min(et,(ut.start+ut.count)*gt)),pt!==null?(J=Math.max(J,0),et=Math.min(et,pt.count)):H!=null&&(J=Math.max(J,0),et=Math.min(et,H.count));let vt=et-J;if(vt<0||vt===1/0)return;Ht.setup(G,V,rt,W,pt);let yt,It=St;if(pt!==null&&(yt=F.get(pt),It=Wt,It.setIndex(yt)),G.isMesh)V.wireframe===!0?(qt.setLineWidth(V.wireframeLinewidth*xe()),It.setMode(ft.LINES)):It.setMode(ft.TRIANGLES);else if(G.isLine){let Zt=V.linewidth;Zt===void 0&&(Zt=1),qt.setLineWidth(Zt*xe()),G.isLineSegments?It.setMode(ft.LINES):G.isLineLoop?It.setMode(ft.LINE_LOOP):It.setMode(ft.LINE_STRIP)}else G.isPoints?It.setMode(ft.POINTS):G.isSprite&&It.setMode(ft.TRIANGLES);if(G.isBatchedMesh)if(be.get("WEBGL_multi_draw"))It.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Zt=G._multiDrawStarts,Ut=G._multiDrawCounts,ee=G._multiDrawCount,Pt=pt?F.get(pt).bytesPerElement:1,ne=he.get(V).currentProgram.getUniforms();for(let le=0;le<ee;le++)ne.setValue(ft,"_gl_DrawID",le),It.render(Zt[le]/Pt,Ut[le])}else if(G.isInstancedMesh)It.renderInstances(J,vt,G.count);else if(W.isInstancedBufferGeometry){let Zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ut=Math.min(W.instanceCount,Zt);It.renderInstances(J,vt,Ut)}else It.render(J,vt)};function $i(w,U,W,V){P!==null&&w.isNodeMaterial&&P.setObject(V,w),wt===!0&&At.setState(w,W,!1),w.transparent===!0&&w.side===$e&&w.forceSinglePass===!1?(w.side=Gn,w.needsUpdate=!0,ts(w,U,V),w.side=cs,w.needsUpdate=!0,ts(w,U,V),w.side=$e):ts(w,U,V)}this.compile=function(w,U,W=null){W===null&&(W=w),P!==null&&P.renderStart(w,U,W),T=Tt.get(W),T.init(U),S.push(T),W.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),Lt=this.localClippingEnabled,wt=At.init(this.clippingPlanes,Lt),wt===!0&&At.setGlobalState(this.clippingPlanes,U),P!==null&&Vt.render(T.state.shadowsArray,W,U);let V=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ut=G.material;if(ut)if(Array.isArray(ut))for(let ct=0;ct<ut.length;ct++){let rt=ut[ct];$i(rt,W,U,G),V.add(rt)}else $i(ut,W,U,G),V.add(ut)}),T=S.pop(),P!==null&&P.renderEnd(),V},this.compileAsync=function(w,U,W=null){let V=this.compile(w,U,W);return new Promise(G=>{function ut(){if(V.forEach(function(ct){let pt=he.get(ct).currentProgram;(pt===void 0||pt.isReady())&&V.delete(ct)}),V.size===0){G(w);return}setTimeout(ut,10)}be.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Xn=null;function ci(w){Xn&&Xn(w)}function Un(){Ti.stop()}function Qi(){Ti.start()}let Ti=new j0;Ti.setAnimationLoop(ci),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(w){Xn=w,Bt.setAnimationLoop(w),w===null?Ti.stop():Ti.start()},Bt.addEventListener("sessionstart",Un),Bt.addEventListener("sessionend",Qi),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P!==null&&P.renderStart(w,U);let W=Bt.enabled===!0&&Bt.isPresenting===!0,V=R!==null&&(q===null||W)&&R.begin(A,q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(U),U=Bt.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,U,q),T=Tt.get(w,S.length),T.init(U),T.state.textureUnits=fe.getTextureUnits(),S.push(T),Dt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Mt.setFromArrayCamera(U):mt.setFromProjectionMatrix(Dt,Ei,U.reversedDepth),Lt=this.localClippingEnabled,wt=At.init(this.clippingPlanes,Lt),M=Nt.get(w,y.length),M.init(),y.push(M),this.info.render.frame++,Bt.enabled===!0&&Bt.isPresenting===!0){let ct=A.xr.getDepthSensingMesh();ct!==null&&Bi(ct,U,-1/0,A.sortObjects)}Bi(w,U,0,A.sortObjects),M.finish(),P!==null&&P.updateLights(T.state.lightsArray),A.sortObjects===!0&&M.sort(ht,lt),Kt=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,Kt&&at.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),wt===!0&&At.beginShadows();let G=T.state.shadowsArray;if(Vt.render(G,w,U),wt===!0&&At.endShadows(),(V&&R.hasRenderPass())===!1){let ct=M.opaque,rt=M.transmissive;if(T.setupLights(),U.isArrayCamera){let pt=U.cameras;if(rt.length>0)for(let gt=0,L=pt.length;gt<L;gt++){let H=pt[gt];wi(ct,rt,w,H)}Kt&&at.render(w);for(let gt=0,L=pt.length;gt<L;gt++){let H=pt[gt];cr(M,w,H,H.viewport)}}else rt.length>0&&wi(ct,rt,w,U),Kt&&at.render(w),cr(M,w,U)}q!==null&&N===0&&(fe.updateMultisampleRenderTarget(q),fe.updateRenderTargetMipmap(q)),V&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,U),Ht.resetDefaultState(),tt=-1,B=null,S.pop(),S.length>0?(T=S[S.length-1],fe.setTextureUnits(T.state.textureUnits),wt===!0&&At.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,P!==null&&P.renderEnd()};function Bi(w,U,W,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let ct=U.isArrayCamera?Mt:mt;if(!w.frustumCulled||w.intersectsFrustum(ct)){V&&kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);let rt=Ot.update(w),pt=w.material;pt.visible&&M.push(w,rt,pt,W,kt.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let ct=U.isArrayCamera?Mt:mt;if(!w.frustumCulled||w.intersectsFrustum(ct)){let rt=Ot.update(w),pt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),kt.copy(w.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),kt.copy(rt.boundingSphere.center)),kt.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(pt)){let gt=rt.groups;for(let L=0,H=gt.length;L<H;L++){let J=gt[L],et=pt[J.materialIndex];et&&et.visible&&M.push(w,rt,et,W,kt.z,J,U)}}else pt.visible&&M.push(w,rt,pt,W,kt.z,null,U)}}}let ut=w.children;for(let ct=0,rt=ut.length;ct<rt;ct++)Bi(ut[ct],U,W,V)}function cr(w,U,W,V){let{opaque:G,transmissive:ut,transparent:ct}=w;T.setupLightsView(W),wt===!0&&At.setGlobalState(A.clippingPlanes,W),V&&qt.viewport(Y.copy(V)),G.length>0&&Fn(G,U,W),ut.length>0&&Fn(ut,U,W),ct.length>0&&Fn(ct,U,W),qt.buffers.depth.setTest(!0),qt.buffers.depth.setMask(!0),qt.buffers.color.setMask(!0),qt.setPolygonOffset(!1)}function wi(w,U,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let J=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new vn(1,1,{generateMipmaps:!0,type:J?si:Dn,minFilter:Ln,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let ut=T.state.transmissionRenderTarget[V.id],ct=V.viewport||Y;ut.setSize(ct.z*A.transmissionResolutionScale,ct.w*A.transmissionResolutionScale);let rt=A.getRenderTarget(),pt=A.getActiveCubeFace(),gt=A.getActiveMipmapLevel();A.setRenderTarget(ut),A.getClearColor(K),z=A.getClearAlpha(),z<1&&A.setClearColor(16777215,.5),A.clear(),Kt&&at.render(W);let L=A.toneMapping;A.toneMapping=yi;let H=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),wt===!0&&At.setGlobalState(A.clippingPlanes,V),Fn(w,W,V),fe.updateMultisampleRenderTarget(ut),fe.updateRenderTargetMipmap(ut),be.has("WEBGL_multisampled_render_to_texture")===!1){let J=!1;for(let et=0,vt=U.length;et<vt;et++){let yt=U[et],{object:It,geometry:Zt,material:Ut,group:ee}=yt;if(Ut.side===$e&&It.layers.test(V.layers)){let Pt=Ut.side;Ut.side=Gn,Ut.needsUpdate=!0,zi(It,W,V,Zt,Ut,ee),Ut.side=Pt,Ut.needsUpdate=!0,J=!0}}J===!0&&(fe.updateMultisampleRenderTarget(ut),fe.updateRenderTargetMipmap(ut))}A.setRenderTarget(rt,pt,gt),A.setClearColor(K,z),H!==void 0&&(V.viewport=H),A.toneMapping=L}function Fn(w,U,W){let V=U.isScene===!0?U.overrideMaterial:null;for(let G=0,ut=w.length;G<ut;G++){let ct=w[G],{object:rt,geometry:pt,group:gt}=ct,L=ct.material;L.allowOverride===!0&&V!==null&&(L=V),rt.layers.test(W.layers)&&zi(rt,U,W,pt,L,gt)}}function zi(w,U,W,V,G,ut){P!==null&&G.isNodeMaterial&&P.setObject(w,G),w.onBeforeRender(A,U,W,V,G,ut),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(A,U,W,V,w,ut),G.transparent===!0&&G.side===$e&&G.forceSinglePass===!1?(G.side=Gn,G.needsUpdate=!0,A.renderBufferDirect(W,U,V,G,w,ut),G.side=cs,G.needsUpdate=!0,A.renderBufferDirect(W,U,V,G,w,ut),G.side=$e):A.renderBufferDirect(W,U,V,G,w,ut),w.onAfterRender(A,U,W,V,G,ut)}function di(w){let U=0;for(let W of w)W.texture!==null&&U++;return U}function ts(w,U,W){U.isScene!==!0&&(U=se);let V=he.get(w),G=T.state.lights,ut=T.state.shadowsArray,ct=G.state.version,rt=Rt.getParameters(w,G.state,ut,U,W,T.state.lightProbeGridArray),pt=Rt.getProgramCacheKey(rt),gt=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let L=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=Z.get(w.envMap||V.environment,L),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,gt===void 0&&(w.addEventListener("dispose",Ue),gt=new Map,V.programs=gt,V.programVariants=new Map);let H=gt.get(pt);if(H!==void 0){if(V.currentProgram===H&&V.lightsStateVersion===ct)return ki(w,rt),H}else rt.uniforms=Rt.getUniforms(w),P!==null&&w.isNodeMaterial&&P.build(w,W,rt),w.onBeforeCompile(rt,A),H=Rt.acquireProgram(rt,pt),gt.set(pt,H),V.uniforms=rt.uniforms;let J=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(J.clippingPlanes=At.uniform),ki(w,rt),V.needsLights=X(w),V.lightsStateVersion=ct,V.needsLights&&(J.ambientLightColor.value=G.state.ambient,J.lightProbe.value=G.state.probe,J.sunLights.value=G.state.sun,J.sunLightShadows.value=G.state.sunShadow,J.directionalLights.value=G.state.directional,J.directionalLightShadows.value=G.state.directionalShadow,J.spotLights.value=G.state.spot,J.spotLightShadows.value=G.state.spotShadow,J.rectAreaLights.value=G.state.rectArea,J.ltc_1.value=G.state.rectAreaLTC1,J.ltc_2.value=G.state.rectAreaLTC2,J.pointLights.value=G.state.point,J.pointLightShadows.value=G.state.pointShadow,J.hemisphereLights.value=G.state.hemi,J.sunShadowMatrix.value=G.state.sunShadowMatrix,J.sunShadowCascade.value=G.state.sunShadowCascade,J.directionalShadowMatrix.value=G.state.directionalShadowMatrix,J.spotLightMatrix.value=G.state.spotLightMatrix,J.spotLightMap.value=G.state.spotLightMap,J.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=di(T.state.lightProbeGridArray),V.currentProgram=H,V.uniformsList=null,H}function qn(w,U,W,V,G){let ut=he.get(w),ct=ut.currentProgram.id+","+V+","+G,rt=ut.programVariants.get(ct);return rt===void 0?(rt=ts(w,U,W),ut.programVariants.set(ct,rt)):(ut.currentProgram=rt,ut.uniformsList=null,ut.outputColorSpace=V,ut.toneMapping=G),rt}function Hr(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=To.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function ki(w,U){let W=he.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function k(w,U,W,V,G){U.isScene!==!0&&(U=se),fe.resetTextureUnits();let ut=U.fog,ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,rt=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ge.workingColorSpace,pt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,gt=Z.get(V.envMap||ct,pt),L=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,H=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),J=!!W.morphAttributes.position,et=!!W.morphAttributes.normal,vt=!!W.morphAttributes.color,yt=yi;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(yt=A.toneMapping);let It=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Zt=It!==void 0?It.length:0,Ut=he.get(V),ee=T.state.lights;if(wt===!0&&(Lt===!0||w!==B)){let te=w===B&&V.id===tt;At.setState(V,w,te)}let Pt=!1,ne=!1;V.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==ee.state.version||G.isBatchedMesh&&Ut.batching===!1||!G.isBatchedMesh&&Ut.batching===!0||G.isBatchedMesh&&Ut.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ut.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ut.instancing===!1||!G.isInstancedMesh&&Ut.instancing===!0||G.isSkinnedMesh&&Ut.skinning===!1||!G.isSkinnedMesh&&Ut.skinning===!0||G.isInstancedMesh&&Ut.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ut.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ut.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ut.instancingMorph===!1&&G.morphTexture!==null||Ut.envMap!==gt||V.fog===!0&&Ut.fog!==ut||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==At.numPlanes||Ut.numIntersection!==At.numIntersection)||Ut.vertexAlphas!==L||Ut.vertexTangents!==H||Ut.morphTargets!==J||Ut.morphNormals!==et||Ut.morphColors!==vt||Ut.morphTargetsCount!==Zt||Ut.numLightProbeGrids!==di(T.state.lightProbeGridArray)?Pt=!0:(Ut.outputColorSpace!==rt||Ut.toneMapping!==yt)&&(ne=!0):(Pt=!0,Ut.__version=V.version);let le=Ut.currentProgram;(Pt===!0||ne===!0)&&(le=ne===!0?qn(V,U,G,rt,yt):ts(V,U,G),P&&V.isNodeMaterial&&P.onUpdateProgram(V,le,Ut));let ze=!1,ye=!1,He=!1,ae=le.getUniforms(),Ie=Ut.uniforms;if(qt.useProgram(le.program)&&(ze=!0,ye=!0,He=!0),V.id!==tt&&(tt=V.id,ye=!0),ze||B!==w){qt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ae.setValue(ft,"projectionMatrix",w.projectionMatrix),ae.setValue(ft,"viewMatrix",w.matrixWorldInverse);let Ce=ae.map.cameraPosition;Ce!==void 0&&Ce.setValue(ft,Xt.setFromMatrixPosition(w.matrixWorld)),Ae.logarithmicDepthBuffer&&ae.setValue(ft,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ae.setValue(ft,"isOrthographic",w.isOrthographicCamera===!0),B!==w&&(B=w,ye=!0,He=!0)}if(Ut.needsLights&&(ee.state.sunShadowMap.length>0&&ae.setValue(ft,"sunShadowMap",ee.state.sunShadowMap,fe),ee.state.directionalShadowMap.length>0&&ae.setValue(ft,"directionalShadowMap",ee.state.directionalShadowMap,fe),ee.state.spotShadowMap.length>0&&ae.setValue(ft,"spotShadowMap",ee.state.spotShadowMap,fe),ee.state.pointShadowMap.length>0&&ae.setValue(ft,"pointShadowMap",ee.state.pointShadowMap,fe)),G.isSkinnedMesh){ae.setOptional(ft,G,"bindMatrix"),ae.setOptional(ft,G,"bindMatrixInverse");let te=G.skeleton;te&&(te.boneTexture===null&&te.computeBoneTexture(),ae.setValue(ft,"boneTexture",te.boneTexture,fe))}G.isBatchedMesh&&(ae.setOptional(ft,G,"batchingTexture"),ae.setValue(ft,"batchingTexture",G._matricesTexture,fe),ae.setOptional(ft,G,"batchingIdTexture"),ae.setValue(ft,"batchingIdTexture",G._indirectTexture,fe),ae.setOptional(ft,G,"batchingColorTexture"),G._colorsTexture!==null&&ae.setValue(ft,"batchingColorTexture",G._colorsTexture,fe));let We=W.morphAttributes;if((We.position!==void 0||We.normal!==void 0||We.color!==void 0)&&Et.update(G,W,le),(ye||Ut.receiveShadow!==G.receiveShadow)&&(Ut.receiveShadow=G.receiveShadow,ae.setValue(ft,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Ie.envMapIntensity.value=U.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=Zv()),ye){if(ae.setValue(ft,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&j(Ie,He),ut&&V.fog===!0&&Gt.refreshFogUniforms(Ie,ut),Gt.refreshMaterialUniforms(Ie,V,Q,ot,T.state.transmissionRenderTarget[w.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let te=_,Ce=0;for(let ke of T.state.lightProbeGridArray)ke.texture!==null&&(te.textures[Ce]=ke.texture,te.min[Ce]=ke.boundingBox.min,te.max[Ce]=ke.boundingBox.max,te.resolution[Ce]=ke.resolution,Ce++);for(let ke in te)te[ke].length=Ce;Ie.probesSH.value=te.textures,Ie.probesMin.value=te.min,Ie.probesMax.value=te.max,Ie.probesResolution.value=te.resolution}To.upload(ft,Hr(Ut),Ie,fe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(To.upload(ft,Hr(Ut),Ie,fe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ae.setValue(ft,"center",G.center),ae.setValue(ft,"modelViewMatrix",G.modelViewMatrix),ae.setValue(ft,"normalMatrix",G.normalMatrix),ae.setValue(ft,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let te=V.uniformsGroups;for(let Ce=0,ke=te.length;Ce<ke;Ce++){let jn=te[Ce];oe.update(jn,le),oe.bind(jn,le)}}return le}function j(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function X(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,U,W){let V=he.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),he.get(w.texture).__webglTexture=U,he.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let W=he.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){q=w,I=U,N=W;let V=null,G=!1,ut=!1;if(w){let rt=he.get(w);if(rt.__useDefaultFramebuffer!==void 0){qt.bindFramebuffer(ft.FRAMEBUFFER,rt.__webglFramebuffer),Y.copy(w.viewport),$.copy(w.scissor),it=w.scissorTest,qt.viewport(Y),qt.scissor($),qt.setScissorTest(it),tt=-1;return}else if(rt.__webglFramebuffer===void 0)fe.setupRenderTarget(w);else if(rt.__hasExternalTextures)fe.rebindTextures(w,he.get(w.texture).__webglTexture,he.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let L=w.depthTexture;if(rt.__boundDepthTexture!==L){if(L!==null&&he.has(L)&&(w.width!==L.image.width||w.height!==L.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(w)}}let pt=w.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(ut=!0);let gt=he.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(gt[U])?V=gt[U][W]:V=gt[U],G=!0):w.samples>0&&fe.useMultisampledRTT(w)===!1?V=he.get(w).__webglMultisampledFramebuffer:Array.isArray(gt)?V=gt[W]:V=gt,Y.copy(w.viewport),$.copy(w.scissor),it=w.scissorTest}else Y.copy(xt).multiplyScalar(Q).floor(),$.copy(bt).multiplyScalar(Q).floor(),it=Ct;if(W!==0&&(V=O),qt.bindFramebuffer(ft.FRAMEBUFFER,V)&&qt.drawBuffers(w,V),qt.viewport(Y),qt.scissor($),qt.setScissorTest(it),G){let rt=he.get(w.texture);ft.framebufferTexture2D(ft.FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ft.TEXTURE_CUBE_MAP_POSITIVE_X+U,rt.__webglTexture,W)}else if(ut){let rt=U;for(let pt=0;pt<w.textures.length;pt++){let gt=he.get(w.textures[pt]);ft.framebufferTextureLayer(ft.FRAMEBUFFER,ft.COLOR_ATTACHMENT0+pt,gt.__webglTexture,W,rt)}}else if(w!==null&&W!==0){let rt=he.get(w.texture);ft.framebufferTexture2D(ft.FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ft.TEXTURE_2D,rt.__webglTexture,W)}tt=-1};function dt(w){let U=he.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=Ae.textureFormatReadable(w.format),U.__typeReadable=Ae.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,W,V,G,ut,ct,rt=0){if(!(w&&w.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=he.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ct!==void 0&&(pt=pt[ct],Array.isArray(pt)&&(pt=pt[0])),pt){qt.bindFramebuffer(ft.FRAMEBUFFER,pt);try{let gt=w.textures[rt],L=gt.format,H=gt.type;w.textures.length>1&&ft.readBuffer(ft.COLOR_ATTACHMENT0+rt);let J=dt(gt);if(J.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(J.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&W>=0&&W<=w.height-G&&ft.readPixels(U,W,V,G,zt.convert(L),zt.convert(H),ut)}finally{let gt=q!==null?he.get(q).__webglFramebuffer:null;qt.bindFramebuffer(ft.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,V,G,ut,ct,rt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=he.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ct!==void 0&&(pt=pt[ct],Array.isArray(pt)&&(pt=pt[0])),pt)if(U>=0&&U<=w.width-V&&W>=0&&W<=w.height-G){qt.bindFramebuffer(ft.FRAMEBUFFER,pt);let gt=w.textures[rt],L=gt.format,H=gt.type;w.textures.length>1&&ft.readBuffer(ft.COLOR_ATTACHMENT0+rt);let J=dt(gt);if(J.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(J.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=ft.createBuffer();ft.bindBuffer(ft.PIXEL_PACK_BUFFER,et),ft.bufferData(ft.PIXEL_PACK_BUFFER,ut.byteLength,ft.STREAM_READ),ft.readPixels(U,W,V,G,zt.convert(L),zt.convert(H),0),ft.bindBuffer(ft.PIXEL_PACK_BUFFER,null);let vt=q!==null?he.get(q).__webglFramebuffer:null;qt.bindFramebuffer(ft.FRAMEBUFFER,vt);let yt=ft.fenceSync(ft.SYNC_GPU_COMMANDS_COMPLETE,0);return ft.flush(),await p0(ft,yt,4),ft.bindBuffer(ft.PIXEL_PACK_BUFFER,et),ft.getBufferSubData(ft.PIXEL_PACK_BUFFER,0,ut),ft.bindBuffer(ft.PIXEL_PACK_BUFFER,null),ft.deleteBuffer(et),ft.deleteSync(yt),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,W=0){let V=Math.pow(2,-W),G=Math.floor(w.image.width*V),ut=Math.floor(w.image.height*V),ct=U!==null?U.x:0,rt=U!==null?U.y:0;fe.setTexture2D(w,0),ft.copyTexSubImage2D(ft.TEXTURE_2D,W,0,0,ct,rt,G,ut),qt.unbindTexture()},this.copyTextureToTexture=function(w,U,W=null,V=null,G=0,ut=0){let ct,rt,pt,gt,L,H,J,et,vt,yt=w.isCompressedTexture?w.mipmaps[ut]:w.image;if(W!==null)ct=W.max.x-W.min.x,rt=W.max.y-W.min.y,pt=W.isBox3?W.max.z-W.min.z:1,gt=W.min.x,L=W.min.y,H=W.isBox3?W.min.z:0;else{let ae=Math.pow(2,-G);ct=Math.floor(yt.width*ae),rt=Math.floor(yt.height*ae),w.isDataArrayTexture?pt=yt.depth:w.isData3DTexture?pt=Math.floor(yt.depth*ae):pt=1,gt=0,L=0,H=0}V!==null?(J=V.x,et=V.y,vt=V.z):(J=0,et=0,vt=0);let It=zt.convert(U.format),Zt=zt.convert(U.type),Ut;U.isData3DTexture?(fe.setTexture3D(U,0),Ut=ft.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(fe.setTexture2DArray(U,0),Ut=ft.TEXTURE_2D_ARRAY):(fe.setTexture2D(U,0),Ut=ft.TEXTURE_2D),qt.activeTexture(ft.TEXTURE0),qt.pixelStorei(ft.UNPACK_FLIP_Y_WEBGL,U.flipY),qt.pixelStorei(ft.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),qt.pixelStorei(ft.UNPACK_ALIGNMENT,U.unpackAlignment);let ee=qt.getParameter(ft.UNPACK_ROW_LENGTH),Pt=qt.getParameter(ft.UNPACK_IMAGE_HEIGHT),ne=qt.getParameter(ft.UNPACK_SKIP_PIXELS),le=qt.getParameter(ft.UNPACK_SKIP_ROWS),ze=qt.getParameter(ft.UNPACK_SKIP_IMAGES);qt.pixelStorei(ft.UNPACK_ROW_LENGTH,yt.width),qt.pixelStorei(ft.UNPACK_IMAGE_HEIGHT,yt.height),qt.pixelStorei(ft.UNPACK_SKIP_PIXELS,gt),qt.pixelStorei(ft.UNPACK_SKIP_ROWS,L),qt.pixelStorei(ft.UNPACK_SKIP_IMAGES,H);let ye=w.isDataArrayTexture||w.isData3DTexture,He=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let ae=he.get(w),Ie=he.get(U),We=he.get(ae.__renderTarget),te=he.get(Ie.__renderTarget);qt.bindFramebuffer(ft.READ_FRAMEBUFFER,We.__webglFramebuffer),qt.bindFramebuffer(ft.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let Ce=0;Ce<pt;Ce++)ye&&(ft.framebufferTextureLayer(ft.READ_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,he.get(w).__webglTexture,G,H+Ce),ft.framebufferTextureLayer(ft.DRAW_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,he.get(U).__webglTexture,ut,vt+Ce)),ft.blitFramebuffer(gt,L,gt+ct,L+rt,J,et,J+ct,et+rt,ft.DEPTH_BUFFER_BIT,ft.NEAREST);qt.bindFramebuffer(ft.READ_FRAMEBUFFER,null),qt.bindFramebuffer(ft.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||he.has(w)){let ae=he.get(w),Ie=he.get(U);qt.bindFramebuffer(ft.READ_FRAMEBUFFER,C),qt.bindFramebuffer(ft.DRAW_FRAMEBUFFER,D);for(let We=0;We<pt;We++)ye?ft.framebufferTextureLayer(ft.READ_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ae.__webglTexture,G,H+We):ft.framebufferTexture2D(ft.READ_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ft.TEXTURE_2D,ae.__webglTexture,G),He?ft.framebufferTextureLayer(ft.DRAW_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,Ie.__webglTexture,ut,vt+We):ft.framebufferTexture2D(ft.DRAW_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ft.TEXTURE_2D,Ie.__webglTexture,ut),G!==0?ft.blitFramebuffer(gt,L,gt+ct,L+rt,J,et,J+ct,et+rt,ft.COLOR_BUFFER_BIT,ft.NEAREST):He?ft.copyTexSubImage3D(Ut,ut,J,et,vt+We,gt,L,ct,rt):ft.copyTexSubImage2D(Ut,ut,J,et,gt,L,ct,rt);qt.bindFramebuffer(ft.READ_FRAMEBUFFER,null),qt.bindFramebuffer(ft.DRAW_FRAMEBUFFER,null)}else He?w.isDataTexture||w.isData3DTexture?ft.texSubImage3D(Ut,ut,J,et,vt,ct,rt,pt,It,Zt,yt.data):U.isCompressedArrayTexture?ft.compressedTexSubImage3D(Ut,ut,J,et,vt,ct,rt,pt,It,yt.data):ft.texSubImage3D(Ut,ut,J,et,vt,ct,rt,pt,It,Zt,yt):w.isDataTexture?ft.texSubImage2D(ft.TEXTURE_2D,ut,J,et,ct,rt,It,Zt,yt.data):w.isCompressedTexture?ft.compressedTexSubImage2D(ft.TEXTURE_2D,ut,J,et,yt.width,yt.height,It,yt.data):ft.texSubImage2D(ft.TEXTURE_2D,ut,J,et,ct,rt,It,Zt,yt);qt.pixelStorei(ft.UNPACK_ROW_LENGTH,ee),qt.pixelStorei(ft.UNPACK_IMAGE_HEIGHT,Pt),qt.pixelStorei(ft.UNPACK_SKIP_PIXELS,ne),qt.pixelStorei(ft.UNPACK_SKIP_ROWS,le),qt.pixelStorei(ft.UNPACK_SKIP_IMAGES,ze),ut===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&ft.generateMipmap(Ut),qt.unbindTexture()},this.initRenderTarget=function(w){he.get(w).__webglFramebuffer===void 0&&fe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?fe.setTextureCube(w,0):w.isData3DTexture?fe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?fe.setTexture2DArray(w,0):fe.setTexture2D(w,0),qt.unbindTexture()},this.resetState=function(){I=0,N=0,q=null,qt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}};var sp={type:"change"},ff={type:"start"},op={type:"end"},ah=new po,rp=new gi,Jv=Math.cos(70*li.DEG2RAD),wn=new nt,hi=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uf=1e-6,ch=class extends Sa{constructor(t,e=null){super(t,e),this.state=Ye.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qs.ROTATE,MIDDLE:qs.DOLLY,RIGHT:qs.PAN},this.touches={ONE:js.ROTATE,TWO:js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new bn,this._lastTargetPosition=new nt,this._quat=new bn().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _o,this._sphericalDelta=new _o,this._scale=1,this._panOffset=new nt,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new nt,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$v.bind(this),this._onPointerDown=Kv.bind(this),this._onPointerUp=Qv.bind(this),this._onContextMenu=o_.bind(this),this._onMouseWheel=n_.bind(this),this._onKeyDown=i_.bind(this),this._onTouchStart=s_.bind(this),this._onTouchMove=r_.bind(this),this._onMouseDown=t_.bind(this),this._onMouseMove=e_.bind(this),this._interceptControlDown=a_.bind(this),this._interceptControlUp=c_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(sp),this.update(),this.state=Ye.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;wn.copy(e).sub(this.target),wn.applyQuaternion(this._quat),this._spherical.setFromVector3(wn),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=hi:n>Math.PI&&(n-=hi),s<-Math.PI?s+=hi:s>Math.PI&&(s-=hi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(wn.setFromSpherical(this._spherical),wn.applyQuaternion(this._quatInverse),e.copy(this.target).add(wn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=wn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new nt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new nt(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=wn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ah.origin.copy(this.object.position),ah.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ah.direction))<Jv?this.object.lookAt(this.target):(rp.setFromNormalAndCoplanarPoint(this.object.up,this.target),ah.intersectPlane(rp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>uf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uf||this._lastTargetPosition.distanceToSquared(this.target)>uf?(this.dispatchEvent(sp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?hi/60*this.autoRotateSpeed*t:hi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){wn.setFromMatrixColumn(e,0),wn.multiplyScalar(-t),this._panOffset.add(wn)}_panUp(t,e){this.screenSpacePanning===!0?wn.setFromMatrixColumn(e,1):(wn.setFromMatrixColumn(e,0),wn.crossVectors(this.object.up,wn)),wn.multiplyScalar(t),this._panOffset.add(wn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;wn.copy(s).sub(this.target);let r=wn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(hi*this._rotateDelta.x/e.clientHeight),this._rotateUp(hi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(hi*this._rotateDelta.x/e.clientHeight),this._rotateUp(hi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Kv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $v(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(op),this.state=Ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function t_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ye.DOLLY;break;case qs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ye.ROTATE}break;case qs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(ff)}function e_(i){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function n_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(i.preventDefault(),this.dispatchEvent(ff),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(op))}function i_(i){this.enabled!==!1&&this._handleKeyDown(i)}function s_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case js.ROTATE:if(this.enableRotate===!1){this.state=Ye.NONE;break}this._handleTouchStartRotate(i),this.state=Ye.TOUCH_ROTATE;break;case js.PAN:if(this.enablePan===!1){this.state=Ye.NONE;break}this._handleTouchStartPan(i),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ye.TOUCH_DOLLY_PAN;break;case js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(ff)}function r_(i){switch(this._trackPointer(i),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ye.NONE}}function o_(i){this.enabled!==!1&&i.preventDefault()}function a_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function c_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Rr=[22.45,2.64,7.32,28];function ap(i,t=40){let e=i.map(g=>g[0]),n=i.map(g=>g[1]),s=[Math.min(...e),Math.min(...n),Math.max(...e),Math.max(...n)],r=()=>{let g=document.createElement("canvas");g.width=Math.round((s[2]-s[0])*t),g.height=Math.round((s[3]-s[1])*t);let _=g.getContext("2d");return _.scale(t,t),_.translate(-s[0],-s[1]),_.lineCap="butt",[g,_]},o=[[33.9,5,13.2,27.6,4.6],[48.5,6.4,13.2,27.6,4.6],[...Rr,3.2]],a=.083,c=(g,[_,M,T,y,S],R)=>{g.save(),g.translate(_,M),g.rotate(a),R.piso&&(g.fillStyle=R.orilla,g.fillRect(-T/2-.5,-y/2-.5,T+1,y+1),g.fillStyle=R.piso,g.fillRect(-T/2,-y/2,T,y),g.fillStyle=R.zona,g.fillRect(-S/2,-y/2,S,5.8),g.fillRect(-S/2,y/2-5.8,S,5.8),g.beginPath(),g.arc(0,0,1.8,0,7),g.fill()),g.strokeStyle=R.linea,g.lineWidth=R.ancho,g.globalAlpha=R.alfa,g.strokeRect(-T/2,-y/2,T,y),g.beginPath(),g.moveTo(-T/2,0),g.lineTo(T/2,0),g.stroke(),g.beginPath(),g.arc(0,0,1.8,0,7),g.stroke();for(let A of[-1,1]){g.save(),g.scale(1,A),g.strokeRect(-S/2,-y/2,S,5.8),g.beginPath(),g.arc(0,-y/2+5.8,Math.min(1.8,S/2),0,Math.PI),g.stroke();let E=-y/2;g.save(),g.lineWidth=R.ancho*.78,g.beginPath(),g.arc(0,E+1.55,1.24,0,Math.PI),g.stroke();for(let O of[-1,1])for(let C of[1.71,2.54,3.47,4.39])g.beginPath(),g.moveTo(O*S/2,E+C),g.lineTo(O*(S/2+.148),E+C),g.stroke();g.setLineDash([.35,.35]),g.beginPath(),g.arc(0,E+5.8,Math.min(1.8,S/2),Math.PI,Math.PI*2),g.stroke(),g.restore();let P=Math.min(6.5,T/2-.25);g.beginPath(),g.moveTo(-P,-y/2),g.lineTo(-P,-y/2+1.6),g.arc(0,-y/2+1.6,P,Math.PI,0,!0),g.lineTo(P,-y/2),g.stroke(),g.restore()}g.restore()},l=(g,_)=>{g.fillStyle=_,g.fillRect(s[0],s[1],s[2]-s[0],s[3]-s[1])},h=(g,_)=>{g.save(),g.strokeStyle="#6f6d66",g.globalAlpha=_,g.lineWidth=.05;for(let M=s[0];M<s[2];M+=6)g.beginPath(),g.moveTo(M,s[1]),g.lineTo(M-2,s[3]),g.stroke();for(let M=s[1];M<s[3];M+=6)g.beginPath(),g.moveTo(s[0],M),g.lineTo(s[2],M+3.6),g.stroke();g.restore()},m=(g,_,M)=>{g.save(),g.translate(41.2,5.7),g.rotate(a),g.strokeStyle=_,g.globalAlpha=M,g.lineWidth=.066,g.strokeRect(-14.2,-13.2,28.4,26.4),g.beginPath(),g.moveTo(-14.2,0),g.lineTo(14.2,0),g.stroke(),g.beginPath(),g.arc(0,0,3,0,7),g.stroke(),g.restore()},[d,u]=r();l(u,"#c9c4b7"),h(u,.22),o.forEach((g,_)=>c(u,g,{orilla:"#1c5063",piso:_===2?"#bd903e":"#316e80",zona:_===2?"#1e4d5e":"#a6503b",linea:"#f6f3e8",ancho:.066,alfa:1})),m(u,"#f7d27a",.75);let[f,x]=r();l(x,"#bcbab2");let p=11,v=()=>(p=p*16807%2147483647)/2147483647;for(let g=0;g<70;g++)x.globalAlpha=.05+v()*.07,x.fillStyle=v()>.5?"#8d8b84":"#d8d3c2",x.beginPath(),x.ellipse(s[0]+v()*50,s[1]+v()*42,1+v()*4,.6+v()*2.4,v()*3,0,7),x.fill();x.globalAlpha=1,x.strokeStyle="#5d5a53";for(let g=0;g<46;g++){x.globalAlpha=.25+v()*.35,x.lineWidth=.012+v()*.03;let _=s[0]+v()*48,M=s[1]+v()*40,T=v()*6.28;x.beginPath(),x.moveTo(_,M);for(let y=0;y<9;y++)T+=(v()-.5)*1.2,_+=Math.cos(T)*.7,M+=Math.sin(T)*.7,x.lineTo(_,M);x.stroke()}x.globalAlpha=1,h(x,.6),m(x,"#d9a63c",.8),o.forEach(g=>c(x,g,{linea:"#a35a52",ancho:.09,alfa:.55}));function b(g,_){let M=_?211:391,T=()=>(M=M*16807%2147483647)/2147483647,y=(E,P,O,C)=>{g.beginPath(),g.moveTo(E,P),g.quadraticCurveTo(E+.47*C*Math.cos(O),P+.47*C*Math.sin(O),E+C*Math.cos(O+.12),P+C*Math.sin(O+.12)),g.stroke()};g.save();for(let[E,P,O,C]of o){g.save(),g.translate(E,P),g.rotate(a),g.beginPath(),g.rect(-O/2-.36,-C/2-.36,O+.72,C+.72),g.clip();for(let D of[-1,1])for(let I of[1.7,5.7,8.1,12.86]){let N=D*(C/2-I),q=g.createRadialGradient(0,N,.32,0,N,3.57);q.addColorStop(0,_?"#fff2d436":"#e2d4bd20"),q.addColorStop(1,"#e4decb00"),g.fillStyle=q,g.fillRect(-3.6,N-3.6,7.2,7.2);for(let tt=0;tt<71;tt++){let B=T()*6.28,Y=T()*3.7,$=Y*Math.cos(B),it=N+Y*Math.sin(B);g.strokeStyle=T()>.36?"#2725242b":"#ede6ce42",g.lineWidth=.01+.036*T(),y($,it,B+.57,.032+T()*.19),T()<.28&&y($+.043,it+.05,B+.57,.04+T()*.08)}}g.restore()}g.translate(41.2,5.7),g.rotate(a);for(let E=0;E<2;E++){g.rotate(Math.PI/2);for(let P=-24.54;P<27;P+=4.6){g.fillStyle=_?"#36333675":"#17232652",g.fillRect(P,-32,.027,64),g.fillStyle="#faf4de4c",g.fillRect(P+.022,-32,.014,64),g.strokeStyle="#242c303f",g.lineWidth=.019;for(let O=0;O<7;O++)y(P,T()*37-18,1.21+T()*.53,.35+T()*.67)}}g.restore();let S=document.createElement("canvas");S.width=S.height=256;let R=S.getContext("2d"),A=R.createImageData(256,256);for(let E=0;E<A.data.length;E+=4){let P=T();A.data[E]=A.data[E+1]=A.data[E+2]=P>.62?205:39,A.data[E+3]=T()>.978?93:17*T()}R.putImageData(A,0,0),g.save(),g.resetTransform(),g.fillStyle=g.createPattern(S,"repeat"),g.fillRect(0,0,g.canvas.width,g.canvas.height),g.restore()}return b(u,!1),b(x,!0),{bonita:d,hoy:f,bbox:s}}var{sin:Va,cos:Ha,PI:cp,abs:hh,max:lp,min:hp,sqrt:jS,atan2:YS}=Math,Di=[-1,1],An=cp*2,Fe=(i,t,e)=>i+(t-i)*e,lh=new $t,Zs=(i,t,e)=>new nt(i,t,e),Eo=class{constructor(){Xr(this,"p",[]);Xr(this,"i",[]);Xr(this,"c",[]);Xr(this,"d",[])}red(t,e,n,s,r=!1){let o=this.p.length/3,a=Array.isArray(t)?t[0]:0;lh.setHex(Array.isArray(t)?t[1]:t);for(let c=0;c<=n;c++)for(let l=0;l<=e;l++){let[h,m,d,u=1]=s(l/e,c/n,l,c);if(this.p.push(h,m,d),this.c.push(lh.r*u,lh.g*u,lh.b*u),this.pesos?this.pesos(this.d,a,h,m,d):this.d.push(a,l/e,c/n,m),!l||!c)continue;let f=o+c*(e+1)+l,x=f-e-1;r?this.i.push(x-1,f-1,x,x,f-1,f):this.i.push(x-1,x,f-1,x,f,f-1)}}caja(t,e,n,s,r,o,a,c=0,l=0){let h=Zs(),m=new Rn(c,l,0,"YXZ");for(let d of Di)for(let u=0;u<3;u++)this.red(t,1,1,(f,x)=>{let p=f*2-1,v=x*2-1;return h.set(u===0?d:u===1?v:p,u===1?d:u===2?v:p,u===2?d:u===0?v:p),h.set(h.x*r/2,h.y*o/2,h.z*a/2).applyEuler(m),[e+h.x,n+h.y,s+h.z]},d<0)}ovo(t,e,n,s,r,o,a,c=10,l=6,h=0){this.red(t,c,l,(m,d)=>{let u=m*An,f=(d-.5)*cp,x=Ha(f),p=o*Va(f),v=a*x*Ha(u);return[e+r*x*Va(u),n+p*Ha(h)-v*Va(h),s+v*Ha(h)+p*Va(h)]})}tubo(t,e,n,s=5){let r=Zs(),o=Zs(),a=Zs();this.red(t,s,e.length-1,(c,l,h,m)=>{let d=e[m];if(!h){let p=e[lp(m-1,0)],v=e[hp(m+1,e.length-1)];r.set(v[0]-p[0],v[1]-p[1],v[2]-p[2]).normalize(),m||o.set(hh(r.x)<.85?1:0,hh(r.x)<.85?0:1,0),a.crossVectors(r,o).normalize(),o.crossVectors(a,r)}let u=Array.isArray(n)?n[m]:n,f=u*Ha(An*c),x=u*Va(An*c);return[d[0]+o.x*f+a.x*x,d[1]+o.y*f+a.y*x,d[2]+o.z*f+a.z*x]})}geo(){let t=new Xe;for(let[e,n,s]of[["position",this.p,3],["color",this.c,3],["dato",this.d,4]])t.setAttribute(e,new me(n,s));return t.setIndex(this.i),t.computeVertexNormals(),t}},ri=[1,16777215],Es=[2,13948632],pn=[2,7699329],ja=[3,2634557],Cs=[4,15529983],Ir=[5,16386080],up=[6,15001315],df=[7,2763050],Ee=[9,1053465],Js=[10,1515817],Ks=[11,16777215],fp=[12,1318953],pf=[13,1382171],dp=[14,7864850],pp=[15,9933969],mp=[16,8488848],Wn=1315864,Qn=592397,Ya=2434859,$s=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i,n)),qa=i=>hp(1,lp(0,i)),_n=i=>qa(i)**2*(3-2*qa(i)),Co=(i,t,e=1)=>{let n=1;for(;n<i.length-1&&i[n][0]<t;)n++;let s=i[n-1],r=i[n];return Fe(s[e],r[e],qa((t-s[0])/(r[0]-s[0])))},ji=Zs(),Wa=Zs(),l_=Zs(),Xa=Zs(),Pr=class extends Eo{constructor(){super(...arguments);Xr(this,"n",[])}pa\u00F1o(e,n,s,r,o=!1,a=!1){let c=this.p.length;this.red(e,n,s,r,o);let l=(n+1)*3,h=this.p,m=this.n;function d(u,f,x,p){u.fromArray(h,f+x).sub(Xa.fromArray(h,f)).normalize().negate(),u.add(l_.fromArray(h,f+p).sub(Xa).normalize())}for(let u=0,f=c;u<=s;u++)for(let x=0;x<=n;x++,f+=3)d(ji,f,x?-3:a?(n-1)*3:0,x<n?3:a?(1-n)*3:0),d(Wa,f,u?-l:0,u<s?l:0),o&&Wa.negate(),ji.cross(Wa),ji.lengthSq()>1e-9&&(ji.normalize(),hh(h[f])<1e-5&&hh(ji.x)<.72&&ji.setX(0).normalize(),m.push(f,ji.x,ji.y,ji.z))}refleja(){let e=this.p.length,n=e/3;for(let s=0;s<e;s+=3)this.p.push(-this.p[s],this.p[s+1],this.p[s+2]),this.c.push(this.c[s],this.c[s+1],this.c[s+2]);for(let s=0;s<n*4;s+=4)this.d.push(this.d[s],this.d[s+1],this.d[s+2],this.d[s+3]);for(let s=0,r=this.i.length;s<r;s+=3)this.i.push(this.i[s]+n,this.i[s+2]+n,this.i[s+1]+n);for(let s=0,r=this.n.length;s<r;s+=4)this.n.push(this.n[s]+e,-this.n[s+1],this.n[s+2],this.n[s+3])}geo(){let{i:e,p:n}=this,s=0;for(let a=0;a<e.length;a+=3){let c=e[a],l=e[a+1],h=e[a+2];Xa.fromArray(n,c*3),ji.fromArray(n,l*3).sub(Xa),Wa.fromArray(n,h*3).sub(Xa),!(ji.cross(Wa).lengthSq()<1e-19)&&(e[s++]=c,e[s++]=l,e[s++]=h)}e.length=s;let r=super.geo(),o=r.attributes.normal.array;for(let a=0;a<this.n.length;a+=4){let c=this.n[a];o[c]=this.n[a+1],o[c+1]=this.n[a+2],o[c+2]=this.n[a+3]}return r}};var{abs:h_,cos:gp,sin:Ro,PI:mf,min:gf,max:u_,sign:f_}=Math,xp=(i,t)=>f_(i)*h_(i)**t;function vp(i){let{f:t,g:e,A:n,at:s,D:r,dt:o,w:a,H:c,central:l,tras:h,alto:m,sedan:d,cupe:u,hatch:f,grande:x,suv:p,pickup:v,van:b,bus:g,vertical:_,fino:M,medio:T,n:y,costado:S,cintura:R,comba:A}=i,E=d||u,P=($,it)=>Fe($>0?r:n,$>0?o:s,it-($>0?.071:E?.09:.041)*Ro(mf*it)),O=($,it)=>Fe(.041*(1-$*$),.037*(1-$*$)+.023*(1-$**8),it);function C($,it,K=0){let z=Fe(P(-1,it),P(1,it),$),st=(2*$-1)**2,ot=$>.5?g?.014:_?.047:.083:E?.1:g?.016:_?.024:.046,Q=a-(g?.071:_?.176:E?.241:.222)-(_?.025:.04)*st;return[Fe(S(z,1)[0],Q,it)+(g?.009:.114)*it*(1-it)+K,Fe(R(z),c-.06-ot*st,it),z]}function D($,it,K,z=0){let[st,ot,Q]=C($>0?1:0,K),ht=Fe(A($,it),(g?.04:$>0?.088:_?.042:.078)*(1-it*it),K)+(g?.012:.035)*Ro(K*mf)*(1-it*it);return[it*st,ot+O(it,K)+z*K,Q+$*(ht+z*(1-.38*K))]}let I=($,it,K=0)=>{let[z,st,ot]=C(it,1);return[$*z,st+O($,1)+K,ot+Fe(D(-1,$,1)[2]-s,D(1,$,1)[2]-o,it)]};for(let $ of Di){let it=$>0,K=(xt,bt,Ct,mt,Mt,wt,Lt,Dt,Xt)=>xt.pa\u00F1o(bt,Dt,Xt,(kt,se)=>D($,Fe(mt,Mt,kt),Fe(wt,Lt,se),Ct),!it);if(!T){K(t,it?ja:Js,0,0,1,0,1,4,2);continue}let z=it?g?.951:.922:E?.893:v?.854:.876,st=it?.046:g?.093:.057,ot=v?.885:.941,Q=y(10,5),ht=y(6,3);K(e,it?ja:Js,0,0,z,st,ot,Q,ht),K(t,Wn,0,0,z,0,st,Q,1),K(t,Ee,0,0,z,ot,1,Q,1);let lt=z+(it?.025:.044);if(M&&(K(t,Qn,0,z,lt,0,1,1,ht+2),t.red(Wn,ht,1,(xt,bt)=>D($,z,Fe(st,ot,xt),-.013*bt),!it),it&&!g)){let xt=$s(7,bt=>D(1,.051+.733*bt,.047+.023*bt,.008));t.tubo(Wn,xt,.006,4),t.tubo(Wn,[D(1,.264,.012,.006),xt[4]],.009,5)}K(t,v&&!it?ri:Ee,0,M?lt:z,1,0,1,y(3,1),ht+2)}let N=_?.012:E?.304:f?.482:.173,q=$=>.037+N*_n(1-$/(f?.216:.267)),tt=$=>.889-(_?.04:.103)*_n(1-$/.17)-.067*_n(($-.827)/.173);if(!T)t.pa\u00F1o(Js,6,2,($,it)=>C($,it),!0);else{let $=(ot,Q=0)=>ht=>qa((ot-ht*Q-P(-1,ht))/(P(1,ht)-P(-1,ht))),it=ot=>()=>ot,K=[[it(0),it(v?.119:.056),v?ri:Ee]],z=K[0][1],st=(ot,Q)=>{K.push([z,ot,Q]),z=ot};if(g)for(let ot=1;ot<=5;ot++)st(it(ot*.156),Js),st(it(ot*.156+.014),Ee);else{if(!v&&!f){let ot=h+.074;st($(ot-.052,E?-.271:_?-.045:-.161),Js),st($(ot+.009,E?-.271:_?-.045:-.161),Ee)}st($(l-.054,.122),Js),st($(l+.064,.122),Ee)}st(ot=>.925+.02*ot,ja),st(it(1),Ee);for(let[ot,Q,ht]of K){let lt=ht===ja||ht===Js,xt=(mt,Mt,wt=0)=>{let Lt=Fe(ot(Mt),Q(Mt),mt),Dt=Mt;if(Mt>0&&Mt<1){let Xt=q(Lt),kt=tt(Lt);Mt<.1?Dt=Mt*10*Xt:Mt>.9?Dt=Fe(kt,1,(Mt-.9)*10):Dt=Fe(Xt,kt,(Mt-.1)/.8),Lt=Fe(ot(Dt),Q(Dt),mt)}return C(Lt,Dt,wt)},bt=lt?y(6,3):1,Ct=(mt,Mt,wt,Lt,Dt)=>mt.pa\u00F1o(Mt,bt,Dt,(Xt,kt)=>xt(Xt,Fe(wt,Lt,kt)),!0);if(Ct(t,ri,0,.1,y(2,1)),M&&(Ct(t,Qn,.1,.132,1),Ct(t,Ee,.87,.9,1),lt))for(let mt of[0,1])t.red(Qn,5,1,(Mt,wt)=>xt(mt,.132+.738*Mt,-.015*wt),!mt);Ct(lt?e:t,ht,M?.132:.1,M?.87:.9,y(5,2)),Ct(t,f?Ee:Ks,.9,1,y(2,1))}if(M){let ot=(Q,ht)=>C(Q,q(Q)+.009+.023*ht,.0034);t.pa\u00F1o(x||b||d?pn:Ee,32,1,ot,!0)}}let B=!g&&!v,Y=($,it,K,z,st,ot,Q)=>t.pa\u00F1o($,ot,Q,(ht,lt)=>I(Fe(it,K,ht),Fe(z,st,lt)),!0);if(B&&T){let $=_?.764:.813;Y(fp,0,$,.113,.929,y(6,3),y(9,4)),Y(Ee,0,$,.929,1,y(6,3),1),Y(f?Ee:Ks,0,$,0,.113,y(6,3),1),Y(f?Ee:Ks,$,1,0,1,y(4,2),y(11,5)),M&&t.tubo(Wn,$s(10,it=>I($,it,.002)),.0045,4)}else Y(B?Ks:ri,0,1,0,1,y(9,6,3),y(10,5,3));if(T&&(x||p||b)){let $=(it,K,z)=>t.tubo(z,$s(y(12,5),st=>I(.901,.052+.861*st,it*(.28+.72*_n(gf(st,1-st)*8)))),K,y(6,3));$(.014,.014,Wn),$(.028,.012,x?pn:Ee)}if(T&&!g){let $=I(0,.173);t.pa\u00F1o(Ks,5,3,(it,K)=>[.031*(1-K**2)*(.54+.46*Ro(it*mf)),$[1]-.009+(.026+.053*(1-it))*K,$[2]-.093+.21*it-.042*K],!0)}if(!v&&!g){let $=d?.064:u?.112:_?.154:f?.248:.207,it=(z,st,ot)=>{let[Q,ht,lt]=I(.995*z,.019);return[Q*(1+.011*st),ht-.013+.017*st-.019*st*st-.041*ot,lt-st*$*(1-.165*z**4)]},K=y(12,6,4);t.pa\u00F1o(Ks,K,y(3,1,1),(z,st)=>it(z,st,0)),T&&(t.pa\u00F1o(Ee,K,1,(z,st)=>it(z,1,st)),t.pa\u00F1o(Wn,K,1,(z,st)=>it(z,st,1),!0),t.red(Ks,2,1,(z,st)=>it(1,z,st),!0),t.pa\u00F1o(Ir,y(6,3),1,(z,st)=>it(z*.47,1.017,.328+.272*st)))}i.luna=D,i.cubierta=I}function xf({B:i,bus:t,sedan:e,hatch:n,cupe:s}){return i-(t?.53:e?.97:n?.926:s?.939:.911)}function _p(i){let{f:t,W:e,w:n,A:s,D:r,B:o,H:a,sedan:c,cupe:l,bus:h,pickup:m,grande:d,van:u,fino:f,n:x}=i,p=3355189,v=1644828,b=4736585,g=xf(i),_=r-.819,M=g+.476,T=e*.217;if(t.caja(v,0,o-.263,(s+r)/2,1.786*n,.092,r-s),t.caja(Wn,0,o-.115,r-.218,n*1.721,.183,.548,.121),t.caja(p,0,o-.107,s+.152,1.594*n,.19,.386),!h)for(let P of Di)t.caja(v,P*(n-.103),o-.16,(s+r)/2,.081,.26,r-s);let y=(P,O,C,D)=>{if(!f){t.ovo(p,P,C-.171,O,.202,.22,.125,7,4,-.168);return}let I=[[0,.228,.076],[.295,.236,.112],[.438,.225,.106],[.517,.173,.088],[.574,.12,.094],[.716,.111,.096],[.759,.089,.073],[.773,.008,.012]];if(t.pa\u00F1o(p,12,I.length-1,(N,q,tt,B)=>{let[Y,$,it]=I[B];return[P+$*xp(Ro(An*N),.624),C-.773+Y,O-Y*.187+it*xp(gp(An*N),.613),.42+.49*q]},!1,!0),D){t.ovo(b,P,C-.414,O+.043,.153,.235,.037,8,5,-.15),t.ovo(p,P,M-.033,O+.159,.245,.08,.262,8,4);for(let N of Di)t.tubo(b,I.slice(2,7).map(([q,tt,B])=>[P+N*tt*.707,C-.773+q,O-q*.187+B*.882]),.0035,4)}};for(let P of Di)h||y(T*P,_-.051,gf(M+.768,a-.169),!0),(!m||s<-1)&&y(T*P,h?s+.663:_-1.069,gf(M+.714,a-(c||l?.269:.178))),(d||u)&&y(T*P,s+.49,a-.314);if(!f)return;let S=r-.54,R=o+(h?.106:-.074);t.caja(Ee,.052,R+.033,S+.032,.517,.166,.034,-.187),t.caja([2,2437435],.052,R+.034,S+.016,.493,.14,.006,-.187),t.caja(pn,0,o-.078,S+.043,1.417,.013,.032),t.caja(v,0,M+.117,_+.131,.272,.158,.663),t.caja(Ee,T,R+.087,S+.14,.253,.11,.038,-.171);let A=_+.381;t.tubo(Wn,$s(20,P=>[T+.18*gp(An*P),R+u_(-.131,.172*Ro(An*P)),A+.061*Ro(An*P)]),.016,6),t.ovo(p,T,R-.009,A,.091,.064,.039,10,5);for(let P of[0,1,2])t.tubo(p,[[T,R,A],[T+(P-1)*.173,R-(P===1?.126:.006),A-(P===1?.045:0)]],.025,5);let E=i.luna(1,0,.941);t.tubo(Wn,[E,[0,E[1]-.074,E[2]-.061]],.01,5),t.caja(Wn,0,E[1]-.071,E[2]-.065,.236,.064,.032)}var{abs:d_,sin:Lr,cos:bp,min:n4,max:yp,PI:Dr,sign:p_}=Math,Po=[17,3751234],Za=[9,2437182],vf=[14,11601681];function Mp(i){let{f:t,n:e,medio:n,fino:s,alto:r,bus:o,pickup:a,grande:c,sedan:l,suv:h,hatch:m,cupe:d,van:u,w:f,piso:x,cara:p}=i;for(let v of Di){let b=v>0,g=(y,S,R=.008,A=e(12,6,4),E=!1)=>{if(s&&S.at(-1)[0]-S[0][0]>.091){let C=[S[0]];for(let D=1;D<S.length;D++){let I=S[D-1],N=S[D];for(let q of[.082,.123,.14,.21,.327,.416,.45,.55,.638,.708,.787,.83,.913])q>I[0]+.006&&q<N[0]-.006&&C.push([q,Co([I,N],q),Co([I,N],q,2)]);C.push(N)}S=C}let P=(C,D,I=0)=>{let[N,q,tt]=S[D];return p(v,Fe(q,tt,C),N,R+I)},O=S.length-1;if(t.pa\u00F1o(y,A,O,(C,D,I,N)=>P(C,N),!b),E&&s)for(let C of[0,1])t.red(Po,A,1,(D,I)=>P(D,C*O,-I*(R+.004)),!!C===b),(C||S[0][1]!==0)&&t.red(Ee,O,1,(D,I,N)=>P(C,N,-I*(R+.004)),!!C!==b)},_=(y,S,R,A,E,P,O,C=.016,D=e(9,4,3),I=N=>0)=>{t.pa\u00F1o(y,D,1,(N,q)=>p(v,Fe(S,R,N),Fe(A,E,N)+Fe(P,O,N)*q+I(N),C),!b)},M=(y,S,R,A,E,P,O)=>_(y,S,R,A,A,E,E,P,O),T={...i,s:v,cinta:_,tira:M,perfil:g};if(b&&m)m_(T);else if(b){let y=h||u||o,S=r||l,R=r?.827:l?.736:d?.563:.413;if(n){let O=r?.647:l?.701:.572,C=r||l?[[.167,0,O-.121],[.196,0,O-.077],[.357,0,O],[R-.054,0,O-.034],[R,0,O-.102]]:[[.079,0,.662],[.143,0,.637],[.29,0,.55],[R-.026,0,.501],[R,0,.438]];if(g(Ee,C,.011,e(12,6),!0),g(pf,C.map(([I,N,q],tt)=>[I+(tt===0?.024:tt===4?-.022:0),N,q-.024]),.014,e(12,6)),s){let I=S?.161:.09;if(_(pn,0,S?.59:.596,I,I-.012,.012,.014,.021),!S)for(let q of[.154,.232,.302])M(Po,0,.534-q*.22,q,.008,.023);if(r)for(let q of[.367,.622,.719])M(Po,0,.594,q,.014,.021);let N=r?.621:l?.619:.268;g(Qn,[[N-.041,0,.059],[N+.046,0,.059]],.026,3,!0),M(Za,0,.048,N-.034,.063,.03,2),M(Ee,0,.578,.973,.007,.004,12)}if(g(Ee,[[.119,.657,.897],[.251,.607,.926],[.424,.656,.936],[.653,.691,.939],[.771,.696,.916],[.798,.744,.898]],.012,e(7,3),!0),g(Wn,[[.204,.707,.798],[.377,.693,.874],[.621,.711,.891],[.751,.729,.871]],.015,e(6,3)),s){g(Po,[[.184,.702,.727],[.463,.703,.714],[.748,.716,.735]],.021,2),g(Za,[[.522,.731,.862],[.551,.716,.891],[.743,.729,.883],[.764,.74,.869]],.022,7,!0);for(let I of[.553,.662]){g(Qn,[[I-.015,.735,.874],[I+.062,.736,.867]],.025,5),_(pn,.746,.863,I-.01,I-.006,.011,.009,.028,6);for(let N of[.768,.832]){let q=(tt,B,Y)=>p(v,N+.022*B*bp(tt),I+.026+.031*B*Lr(tt),.029+Y);t.pa\u00F1o(pn,10,2,(tt,B,Y,$)=>q(tt*An,[1.07,.85,.66][$],[-.003,.006,.001][$]),!1,!0),t.pa\u00F1o([2,9939642],10,2,(tt,B)=>q(tt*An,.74*(1-B),.002+.005*Lr(B*1.57)),!1,!0),M(Cs,N-.014,N+.012,I+.026,.009,.037,2)}}g(Ee,[[.046,0,.856],[.089,0,.91],[.127,0,.905]],.022,19,!0),g(ri,[[.086,.619,.776],[.121,.639,.753],[.184,.674,.71],[.42,.701,.715]],.025,6,!0),g(Ee,[[.126,.738,.846],[.184,.795,.865],[.331,.823,.869],[.47,.827,.892]],.029,5),_(pn,0,.871,.061,.069,.014,.011,.031,17,I=>.021*I**6)}}else g(Ee,[[.055,0,.781],[R,0,.503]],.058,4),g(Ee,[[.184,.654,.874],[.755,.698,.912]],.044,2);let A=y?0:r?.492:l?.381:.331,E=o?.832:m?.839:r?.854:.869,P=e(.014,.027,.055);if(n&&(_(Ee,A,.977,E-.017,E-.061,.062,.121,P,e(22,10),O=>.009*Lr(O*Dr)),_(Za,yp(.413,A),.957,E-.038,E-.052,.094,.102,P+.004,e(13,5))),y&&_(Cs,0,.432,E+.016,E+.023,.013,.015,P+.009),_(Cs,yp(.427,A),.946,E+.023,E+.013,.019,.018,P+.012,e(15,7,4),O=>.009*Lr(Dr*O)),s){let O=r?.541:.446;for(let C=0;C<(r?5:6);C++){let D=O+C*.051;g(Cs,[[E-.012-.004*C,D,D+.034],[E+.001,D+.015,D+.049]],P+.012,2)}_(pn,.742,.945,E-.025,E-.021,.007,.004,P+.011,8),g([2,16749089],[[E-.028,.868,.94],[E-.014,.876,.935]],P+.014,4),y||_(pn,.08,A,E+.006,E+.006,.008,.008,P+.013)}}else{let y=e(.014,.027,.055),S=a?.748:c?.816:l?.849:m?.808:.858;if(n&&(_(Ee,0,.984,S-.027,S-.068,.076,.131,y,e(24,11)),_(dp,0,.967,S-.018,S-.049,.053,.099,y+.006,e(22,10))),_(Ir,0,.96,S+.012,S+.016,.014,.021,y+.014,e(23,10,6)),m){if(g(Ee,[[.58,.766,.798],[.648,.721,.896],[S-.032,.571,.934],[S+.053,.646,.962]],y+.008,e(9,5,2)),_(Ir,.62,.953,S+.003,S+.021,.023,.018,y+.022,e(10,5,3)),g(Ir,[[.639,.791,.828],[.718,.857,.89],[S+.018,.921,.961]],y+.025,e(3,2,1)),s)for(let R=0;R<5;R++){let A=.652+.046*R;g(vf,[[.722,A-.013,A+.018],[.788,A,A+.031]],y+.019,2)}}else _(Ir,.474,.926,S+.003,S-.032,.006,.016,y+.016,e(12,6,4));if(s){if(!m)for(let R=0;R<12;R++){let A=.554+.029*R;g(vf,[[S-.005-.031*(R/12),A,A+.012],[S+.012,A+.015,A+.028]],y+.015,2)}m||_([2,7829112],.617,.745,S-.025,S-.04,.011,.01,y+.016,3),_(Ee,0,.697,S-.059,S-.071,.011,.006,y-.007,13);for(let R of[!0,!1])R?g(Qn,[[.436,.572,.577],[.457,.652,.658],[.537,.715,.721],[S-.031,.767,.773]],.008,1):_(Qn,0,.574,.436,.435,.006,.006,.009);M(Ee,0,.061,.711,.024,.014,2)}if(n&&(g(Ya,[[.076,0,.968],[.208,0,.945],[.299,0,.757],[.31,0,.617]],.01,e(15,7),!0),g(Ee,[[.071,0,.744],[.154,0,.623],[.251,0,.521]],.013,e(10,5)),_(vf,.623,.902,.302,.24,.024,.022,e(.021,.044),e(7,4)),s)){_(pn,0,.615,.146,.132,.018,.022,.024);for(let R of[.096,.269,.456])g([17,2237482],[[.035,R,R+.025],[.148,R+.021,R+.044]],.032,2,!0)}}if(n){let y=b?m?.312:r?.35:l?.343:.447:a?.277:.583,[,S,R]=p(v,0,y),A=R+v*(b?.037:.024);t.caja(Wn,.082,S,A,.164,.167,.036),t.red(up,1,1,(E,P)=>[.153*E,S+.15*(P-.5),A+v*.019],!b)}}}function Sp({f:i,n:t,fino:e,bus:n,van:s,w:r,D:o,delan:a,central:c,tras:l,cintura:h,costado:m}){if(e&&!n)for(let _ of[c+.219,l+.307]){let M=s?.733:.718,T=(y,S,R,A,E)=>{i.pa\u00F1o(y,7,2,(P,O)=>{let C=(P-.5)*2,D=M+(O-.5)*A*(1-.36*C**6)+S;return m(_+R*C,D,E+.0015*Lr(O*Dr))},!0)};T(Qn,0,.106,.037,.004),T(ri,.002,.098,.026,.006),T(pn,-.009,.093,.006,.008)}let d=n?o-.207:o-.296,u=h(d)+(n?.56:.086),f=r+(n?.178:.111);i.tubo(Ee,[m(d+.063,.964,-.022),[r-.009,u-.067,d+.032],[f-.039,u-.017,d-.013]],[.039,.023,.031],t(7,4));let x=n?.111:.122,p=n?.202:.058,v=_=>p_(_)*d_(_)**.696,b=(_,M,T)=>{let y=M*v(bp(_));return[f+x*y,u+p*M*v(Lr(_))+.009*y,d+T-.043*y]},g=(_,M,T)=>i.pa\u00F1o(_,t(10,5),4,(y,S,R,A)=>b(M+T*y,[1,1.038,.974,.733,.001][A],[-.029,.026,.071,.101,.12][A]));g(ri,0,Dr),g(Ee,Dr,Dr),i.pa\u00F1o(Ee,t(20,10),2,(_,M,T,y)=>b(An*_,[1,.986,0][y],[-.029,-.044,-.044][y]),!0,!0),i.pa\u00F1o(mp,t(20,10),1,(_,M)=>b(An*_,.872*M,-.047)),e&&i.pa\u00F1o(Es,7,1,(_,M)=>b(.026+_*1.587,1.036,.026+.017*M))}function m_({f:i,n:t,medio:e,fino:n,tira:s,cinta:r,perfil:o,cara:a}){let c=t(.012,.025,.056);if(o(Ee,[[.043,0,.706],[.126,0,.744],[.281,0,.646],[.378,0,.447]],c,t(13,6,4),!0),e&&(o(pf,[[.118,0,.628],[.234,0,.571],[.292,0,.47]],c+.006,t(9,6)),r(pn,0,.837,.055,.079,.02,.011,c+.011,t(15,7),l=>.029*l**6),n)){for(let l of[.146,.212])s(Po,0,.544,l,.012,.023,7);s(Za,0,.076,.353,.061,.019,2),s(Ee,0,.61,.956,.007,.009,14)}if(o(Ee,[[.165,.706,.769],[.405,.811,.904],[.638,.809,.944],[.712,.779,.94]],c,t(6,3,2)),o(Ee,[[.639,.567,.882],[.688,.487,.942],[.829,.359,.973],[.91,.531,.937]],c,t(15,8,4),!0),r(Ee,0,.571,.835,.828,.046,.06,c+.005),r(Cs,0,.477,.856,.856,.012,.019,c+.012),r(Cs,.473,.948,.856,.843,.023,.027,c+.016,t(15,7,4),l=>.018*Lr(l*Dr)),o(Cs,[[.523,.852,.876],[.709,.893,.931],[.868,.914,.948]],c+.019,3),e){for(let l=0;l<3;l++){let h=.563+.103*l;o(Za,[[.68,h+.015,h+.095],[.794,h,h+.094]],c+.009,4),r(pn,h+.013,h+.084,.712,.71,.032,.038,c+.014,4),r(Cs,h+.023,h+.076,.738,.738,.014,.018,c+.019,4)}if(n){o(Po,[[.224,.748,.777],[.439,.841,.862],[.588,.855,.874]],c+.013,3);for(let l=0;l<3;l++)r(pn,.775,.875,.334+l*.071,.355+l*.071,.009,.009,c+.009,4)}}}var{abs:oi,max:Rs,min:Ja,sign:g_,cos:x_,sin:uh,PI:fh}=Math,Qs={suv:[4.66,1.957,1.644,.396,1.48,-1.405,1.139,-1.912,-1.475,.413,1.156,0],hatch:[4.19,1.844,1.499,.356,1.344,-1.301,1.024,-1.738,-1.276,.428,1.226,2],sedan:[4.818,1.933,1.428,.352,1.506,-1.449,1.014,-1.628,-.923,.265,1.144,1],grande:[4.988,2.021,1.81,.428,1.555,-1.516,1.206,-2.109,-1.938,.578,1.25,4],pickup:[5.394,2.04,1.858,.427,1.713,-1.597,1.236,-1.019,-.966,.591,1.26,3],cupe:[4.741,1.987,1.594,.39,1.47,-1.433,1.116,-1.777,-1.093,.315,1.112,0],van:[4.874,1.965,1.888,.375,1.583,-1.575,1.111,-2.129,-2.033,.961,1.697,2],camion:[8.118,2.378,3.071,.463,2.542,-2.293,1.229,-3.793,-3.718,3.438,3.774,5]},v_=Object.keys(Qs),wp=[[0,-.114],[.026,-.053],[.081,-.025],[.106,-.027],[.126,-.048],[.17,-.026],[.21,-.009],[.237,-.011],[.38,-.028],[.55,-.012],[.738,.002],[.798,0],[.811,.004],[.829,.005],[.882,-.003],[.956,-.033],[.99,-.057],[1,-.068]],Ap=[[0,-.111],[.024,-.031],[.06,-.015],[.1,-.021],[.136,-.06],[.246,-.047],[.364,-.014],[.42,-.014],[.553,-.036],[.767,-.013],[.83,-.007],[.919,0],[.971,-.006],[1,-.037]],Ep=[[0,-.19],[.056,-.096],[.132,-.073],[.17,-.055],[.215,-.047],[.272,-.009],[.329,0],[.39,-.008],[.439,-.054],[.62,-.061],[.696,-.064],[.784,-.016],[.855,-.023],[.912,-.006],[.974,0],[1,-.016]],Tp=(i,t)=>g_(i)*oi(i)**t;function Cp(i,t){let[e,n,s,r,o,a,c,l,h,m,d]=Qs[i],u=n/2,f=e/2,x=i==="camion",p=i==="van",v=i==="pickup",b=i==="grande",g=i==="sedan",_=i==="cupe",M=i==="hatch",T=i==="suv",y=g||M,S=b||v,R=S||p||x,A=t===2,E=t>0,P=(bt,Ct,mt)=>A?bt:E?Ct:mt,O=new Pr,C=E?new Pr:O,D=x?.295:g?.128:M?.151:p?.172:v?.251:b?.232:.198,I=r+(x?.075:v?.072:b?.055:y?.032:.042),N=I+(x?.036:g?.019:M?.035:S?.066:.059),q=f-(x?.221:R?.292:y?.308:.332),tt=-f+(x?.21:p?.258:S?.301:.328),B=x?0:S?.035:p?.024:g?.062:.059,Y=bt=>1-_n((Ja(oi(bt-o),oi(bt-a))-.071)/(x?1.2:.898)),$=bt=>c-B*bt/f+(x||v?0:.018*Y(bt))-(x?.016:S?.043:g?.127:p?.172:M?.092:.089)*_n((bt-d+.092)/(q-d+.092))-(x||v?0:.023*_n((l-bt)/Rs(.195,l-tt)));function it(bt,Ct,mt=0){let Mt=Y(bt),wt=_n(Rs(0,(oi(bt)-f+.78)/.5)),Lt=Co(wp,Ct),Dt=x?0:R?.55:1,Xt=.034*(1-Mt)*(1-_n((Ct-.68)/.25)),kt=u+Lt*(x?.23:R?.77:1)-wt*(x?.01:.023)-.012*(1-Mt)-Dt*(Xt+.014*(1-Mt)*Rs(0,1-oi(Ct-.342)*7))-.011*Rs(0,-bt/f)**3,se=x?0:_n((Ja(bt-a,o-bt)-.467)/.593)*_n((Ct-.126)/.096)*(1-_n((Ct-.259)/.328));return[kt+mt,Fe(D,$(bt),Ct)+se*(.019-.055*bt),bt]}let K=bt=>Rs(0,(bt-.616)/.384);function z(bt,Ct,mt,Mt=0){let wt=bt>0?q:tt,[Lt,Dt]=it(wt,mt),Xt=K(Ct),kt=Co(bt>0?Ap:Ep,mt),se=1-.244*Ct*Ct-.756*Xt*Xt*Xt,Kt=Ct+.384*Xt*Xt*(1-Xt),xe=(1-Ct*Ct)*mt*(bt>0?S?.011:-.018:.021);return[Lt*Kt+Mt*Xt,Dt+xe,wt+bt*((f-oi(wt)+kt)*se+Mt*(1-.78*Xt))]}let st=(bt,Ct)=>(bt>0?x?.054:.134:v||x?.036:R?.067:.102)*(1-Ct*Ct);function ot(bt,Ct,mt){let Mt=bt>0?d:l,wt=bt>0?q:tt,Lt=z(bt,Ct,1),Dt=it(Fe(Mt,wt,mt),1),Xt=Dt[0]*Ct+mt*(Lt[0]-Ct*it(wt,1)[0]),kt=Dt[1]+(1-Ct*Ct)*Fe(.041,bt>0?S?.011:-.018:.021,mt),se=Rs(0,1-oi(Ct-(.748-mt*.178))/.165),Kt=bt>0&&!x?uh(fh*mt)*(.032*se+.017*(1-Ct*Ct)):bt<0&&g?.014*uh(mt*fh)*(1-Ct*Ct):0;return[Xt,kt+Kt,Fe(Mt+bt*st(bt,Ct),Lt[2],mt)]}let Q=v?-.914:x?a+.21:g?-1.266:p?-1.469:b?-1.346:a+.165,ht=v?-.141:x?-.29:p?.118:g?-.178:-.107,lt=x?o-.59:Ja(o-N-.086,d-.162),xt={tipo:i,f:O,g:C,L:e,W:n,H:s,R:r,zf:o,zt:a,B:c,A:l,at:h,dt:m,D:d,w:u,l:f,zN:q,zS:tt,bus:x,van:p,pickup:v,grande:b,sedan:g,cupe:_,hatch:M,suv:T,bajo:y,alto:S,vertical:R,fino:A,medio:E,n:P,piso:D,hueco:I,arco:N,cintura:$,costado:it,cara:z,comba:st,tapa:ot,tras:Q,central:ht,delan:lt};return __(xt),y_(xt),vp(xt),Mp(xt),E&&Sp(xt),O.refleja(),E&&C.refleja(),E&&_p(xt),[O.geo(),E?C.geo():null]}function __({f:i,zf:t,zt:e,w:n,l:s,zN:r,zS:o,piso:a,R:c,hueco:l,arco:h,bus:m,sedan:d,pickup:u,vertical:f,fino:x,medio:p,n:v,costado:b,cintura:g,tras:_,central:M,delan:T}){let y=v(22,10,5),S=m?.88:f?.747:d?.929:.826,R=[],A=[_,M,T];u&&A.unshift(-1.068);let E=(D,I=a)=>R.push({z:D,h:I});if(E(o),E(r),p)for(let D of x?$s(13,I=>.031+.938*I):[.226,.46,.786])E(Fe(e+h,t-h,D));for(let D of[e,t]){let I=(tt,B)=>{let Y=tt*fh;return[D-B*Tp(x_(Y),S),c+B*Tp(Rs(0,uh(Y)),S)]},N=tt=>[[D-tt,a],...$s(y,B=>I(B,tt)),[D+tt,a]],q=N(h);for(let[tt,B]of q)E(tt,B);if(p){let tt=(Y,$)=>{let it=$.map(([K])=>N(K));i.pa\u00F1o(Y,y+2,it.length-1,(K,z,st,ot)=>{let[Q,ht]=it[ot][st],[lt,xt,bt=1]=$[ot],Ct=b(Q,(ht-a)/(g(Q)-a));return Ct[0]=xt==null?Ct[0]:Fe(Ct[0],Rs(n-(ht<c?.05:.032),Ct[0]),_n((ht-a-.02)/.16))+xt,[...Ct,ht<a+.075?bt*.05:bt]})};tt(d?ri:[17,2566187],x?[[h,null,.88],[h-.006,.007],[l+.012,.018],[l,.012,.84]]:[[h,null],[l,.014]]),tt(Qn,[[l,.012],[l,-.354,.29]]),i.red(Qn,y+2,1,(Y,$,it)=>[n-.33,Fe(q[it][1],a,$),q[it][0]])}}if(x)for(let D of A)for(let[I,N,q]of[[-.016,0,1],[-.0055,-2e-4,.91],[-.0031,-.007,.014],[.0031,-.007,.014],[.0055,-2e-4,.91],[.016,0,1]]){let tt=D+I,B=Ja(oi(tt-t),oi(tt-e))/h;R.push({z:tt,h:B>=1?a:c+h*(1-B**(2/S))**(S/2),m:N,luz:q,corte:D})}if(x)for(let D=R.length-1;D>=0;D--){let{z:I,corte:N}=R[D];N==null&&A.some(q=>oi(I-q)<.022)&&R.splice(D,1)}R.sort((D,I)=>D.z-I.z||(oi(D.z-e+h)<.01||oi(D.z-t+h)<.01?1:-1)*(D.h-I.h));let P=v(wp.slice(3).map(D=>D[0]),[.106,.21,.38,.745,.824,.939,1],[0,.824,1]);function O(D,I){let{z:N,h:q,m:tt=0,luz:B=1}=R[D],Y=Rs((q-a)/(g(N)-a),I),$=x?N-(u||m?0:.091*_n((Y-.71)/.29)*(1-_n(oi(N-_)/.383)))+.027*(Y-.65)*(1-_n(oi(N-M)/.39))+.019*uh(fh*Y)*(1-_n(oi(N-T)/.088)):N;return[...b($,Y,tt*(1-_n((Y-.988)/.012))),B*(Y<.106?.76:1)]}let C=R.length-1;if(i.pa\u00F1o(ri,C,P.length-1,(D,I,N,q)=>O(N,P[q]),!0),p){let D=v([0,.026,.081,.106],[0,.106]);if(i.pa\u00F1o(Ya,C,D.length-1,(I,N,q,tt)=>O(q,D[tt]),!0),x){let I=(N,q)=>b(Fe(e+h+.05,t-h-.08,N),.075+.019*N+.017*q+.025*(1-N)**6,.0035);i.pa\u00F1o(pn,12,1,I,!0)}i.red(Qn,C,1,(I,N,q)=>{let[tt,,B]=b(R[q].z,0);return[N?0:Ja(tt,n-.347),a,B]})}}function y_({f:i,medio:t,fino:e,n,pickup:s,cara:r,tapa:o}){for(let a of Di){let c=a>0,l=n(16,9,5),h=(u,f)=>{i.pa\u00F1o(f,l,u.length-1,(x,p,v,b)=>r(a,x,u[b]),!c)};if(t){let u=c?Ap:Ep,f=4;h(e?u.slice(0,f+1).map(x=>x[0]):[0,u[f][0]],Ya),h(e?u.slice(f).map(x=>x[0]):[u[f][0],.33,.66,.913,1],ri)}else h([0,.82,1],ri);if(!c&&s)continue;let m=n([0,.125,.25,.375,.432,.5,.554,.584,.625,.663,.701,.727,.75,.806,.847,.864,.875,.9375,1],[0,.31,.527,.691,.857,1],[0,.51,1]),d=n(c?11:6,c?4:2,1);c&&e&&m.splice(15,0,.851,.854,.86,.863),i.pa\u00F1o(ri,m.length-1,d,(u,f,x)=>{let p=o(a,m[x],f);return c&&e&&(m[x]===.854||m[x]===.86)&&(p[1]-=f&&f<1?.006:0,p.push(.01)),p},c)}}var{sin:dh,cos:Rp,PI:Pp}=Math;function Ip(i,t){let e=new Pr,n=i===2,s=i===1,r=(f,x,p,v=1)=>[p,x*Rp(An*f),x*dh(An*f),v],o=(f,x,p=n?44:s?20:12)=>{e.pa\u00F1o(f,p,x.length-1,(v,b,g,_)=>r(v,...x[_]),!1,!0)};if(!i)return o(Wn,[[0,-.28],[1,-.25],[1,.32],[.685,.33]]),o([2,7830400],[[.685,.33],[0,.34]]),e.geo();let a=t===2,c=t===3,l=t===5,h=l?.595:c?.659:t===1?.77:.72,m=[5,9,5,6,7,8][t],d=[2,3487806],u=[2,987671];n?(o(df,[[0,-.33,.22],[.875,-.32,.3],[.968,-.278,.55],[.997,-.23,.7],[1,-.19,.76],[1,.206,.8],[.99,.253,.86],[.953,.3,.94],[.908,.327],[(h+.91)*.5,.343],[h+.037,.337,.92],[h,.318,.71]]),o(u,[[h+.004,.31],[h+.009,.33],[h-.019,.344],[h-.054,.331],[h-.056,-.11,.28],[0,-.136,.07]]),o(Es,[[h-.006,.339],[h-.012,.344],[h-.024,.344]]),o(pp,[[.551,.083,.48],[.556,.134,.58],[.534,.146,.76],[.269,.146,.66],[.22,.16,.41],[0,.16,.27]],30),e.ovo([2,t===4?9185819:4671563],.163,.012,-.45,.068,.222,.091,10,5),e.caja([2,8553094],.225,.01,-.45,.008,.17,.031)):(o(df,[[.03,-.26],[.94,-.3],[1,.199],[.921,.317],[h,.332]]),o(d,[[h,.313],[0,.14]]),o(Es,[[h,.339],[h-.037,.34]]));for(let f=0;f<m;f++){let x=c?.47:a?.65:t===0?.41:l?.405:.25,p=b=>f+(a?.241:c?0:t===1?.083:t===0?.062:-.037)*b*b;if(!n){e.red(Es,1,1,(b,g)=>r((p(b)+(g-.5)*x*(1.46-.65*b))/m,.08+b*(h-.104),.344));continue}let v=(b,g,_=0)=>{let T=Fe(c?.794:t===1?.716:.642,a?.717:c?.6:t===1?.419:t===4?.641:.557,b)-(t===0?.182:.088)*dh(b*Pp);return r((p(b)+T*g)/m,Fe(.123,h-.024,b),.254+.079*b+.07*dh(b*Pp)-.08*b*(1-b)+_)};e.pa\u00F1o(u,3,5,(b,g,_,M)=>v(b,[-.52,-.52,-.44,.44,.52,.52][M],[-.078,-.002,.006,.006,-.002,-.078][M]));for(let b of[-1,1]){if(l&&b>0)continue;let g=(_,M)=>{let T=l?0:t===1?.4:t===0?.047:.235,y=a?b<0?.225:.403:c?.173:t===0?b<0?.253:.341:.269,S=Fe(T,y,_);return b<0?-Fe(.49,S,M):Fe(S,.49,M)};e.pa\u00F1o(Es,3,3,(_,M,T,y)=>{let S=[0,.106,.874,1][y];return v(_,g(_,S),[.007,.023,.03,.008][y]-.009*_)})}(c||a)&&e.pa\u00F1o(pn,3,1,(b,g)=>v(.59+.41*b,(g-.5)*.27,.01))}if(n){o(d,[[.214,.258],[.193,.308],[.157,.335],[.093,.339],[0,.342]],24),o(Es,[[.106,.33],[.097,.352],[.087,.354]],20),o(Ee,[[.089,.351],[0,.352]],20);let f=l?8:c?6:5;for(let x=0;x<f;x++){let[p,v,b]=r((x+.5)/f,.147,.322),g=(_,M,T)=>e.red(_,6,1,(y,S)=>[T-.012*(1-S),v+M*(1-S)*Rp(y*An),b+M*(1-S)*dh(y*An)]);g(Qn,.041,p+.025),g(Es,.023,p+.034)}}else o(pn,[[.191,.34],[0,.349]],10);return e.geo()}var{sin:_f,cos:yf,PI:b_,abs:f4,max:d4,min:p4,sqrt:m4,atan2:g4}=Math;var M_=b_*2;var x4=new $t;function S_(){let i=document.createElement("canvas");i.width=256,i.height=2040;let t=i.getContext("2d");t.textAlign="center";for(let n=0;n<16;n++){t.fillStyle="#eeeeea",t.fillRect(0,0,256,120),t.fillStyle="#b44838",t.fillRect(0,1,256,7),t.fillStyle="#284b6a",t.fillRect(0,108,256,12),t.font="bold 15px Arial",t.fillText("BAJA CALIFORNIA",128,26),t.font="bold 68px Arial",t.fillStyle="#20262e",t.fillText(String.fromCharCode(65+n,67+7*n%22,76+n%9)+"-"+(101+47*n)+"-"+n%9,128,90,239);for(let s of[36,220])t.fillRect(s,18,6,5);t.translate(0,120)}t.fillStyle="#14191a",t.fillRect(0,0,256,120),t.font="bold 37px Arial",t.fillStyle="#ffda7c",t.fillText("UNIVERSIDAD",128,88,236);let e=new an(i);return e.colorSpace=qe,e.anisotropy=4,e}function T_(){let i=document.createElement("canvas");i.width=1024,i.height=192;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,192);e.addColorStop(0,"#7ba0cd"),e.addColorStop(.56,"#e1edfa"),e.addColorStop(.71,"#eff5fd"),e.addColorStop(.77,"#433f3a"),e.addColorStop(1,"#89827b"),t.fillStyle=e,t.fillRect(0,0,1024,192);for(let s=0;s<63;s++){let r=s*17,o=124-7*_f(s*.64)-14*yf(s*1.8);if(t.fillStyle=["#6c6461","#ae937e","#d9caba","#7f7671"][s%4],t.fillRect(r,o,18,144-o),t.fillStyle="#283139",t.fillRect(r+4,o+5,9,4),s%4===1)for(let a=0;a<43;a++)t.fillStyle=a%3?"#273128":"#384533",t.beginPath(),t.arc(r+10*_f(5*a+s),117+11*_f(a*1.66)+9*yf(7*s),3+2.7*yf(a*3),0,M_),t.fill()}let n=new an(i);return n.wrapS=xn,n.colorSpace=qe,n}var Lp=`
  varying vec3 vP;
  varying vec3 vLocal;
  varying vec4 vD;
`,w_=`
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
`,A_=`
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
`,E_=`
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
`,C_=`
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
`,R_=`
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
`;function Dp(i){let t={value:0},e={value:S_()},n={value:i?null:T_()};function s(r){let o=new Ke({vertexColors:!0,transparent:r,depthWrite:!r,side:r?$e:cs});return o.forceSinglePass=!0,o.onBeforeCompile=a=>{Object.assign(a.uniforms,{oscuro:t,placas:e,paisaje:n}),a.vertexShader=Lp+`attribute vec4 dato;
`+a.vertexShader.replace("#include <color_vertex>",w_),a.fragmentShader=Lp+`uniform float oscuro; uniform sampler2D placas,paisaje;
        vec3 refleja(vec3 d,float nivel){${i?E_:C_}}
`+a.fragmentShader.replace("#include <roughnessmap_fragment>",A_).replace("#include <metalnessmap_fragment>","float metalnessFactor=pintura?.39:id==2||id==15?.753:vidrio?.138:id==9?.34:.012;").replace("#include <opaque_fragment>",R_)},o.customProgramCacheKey=()=>"carroceria"+i,o}return{oscuro:t,metal:s(!1),cristal:s(!0)}}var{sin:P_,PI:ph,abs:mh}=Math;function bf(i){let t=new Map;return{pon(e,n,s,r,o,a,c=!1,l=!1){let h=t.get(e);return h||(h=new zn(s(),r,n),h.name=e,h.count=0,h.frustumCulled=!1,h.castShadow=c,h.receiveShadow=!0,h.userData.sinAO=l,h.instanceMatrix.setUsage(zu),i.add(h),t.set(e,h)),a&&h.setColorAt(h.count,a),h.setMatrixAt(h.count++,o),h},inicia(){for(let e of t.values())e.count=0},termina(){for(let e of t.values())if(e.visible=e.count>0)for(let n of[e.instanceMatrix,e.instanceColor,e.geometry.attributes.fila])n&&(n.clearUpdateRanges(),n.addUpdateRange(0,e.count*n.itemSize),n.needsUpdate=!0)}}}function Mf(i){let e=new Uint8Array(16384);for(let s=0;s<4096;s++){let r=(mh(s%64-31.5)**i+mh((s>>6)-31.5)**i)**(1/i)/32;e[s*4+3]=255*(1-li.smoothstep(r,.26,1))}let n=new In(e,64,64);return n.magFilter=n.minFilter=Je,n.needsUpdate=!0,new Pi({map:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}var I_=[16053230,15527405,16184817,15000284,6120555,4541524,1776929,1382171,13027787,11712701,10659492,9409687,2379914,3102022,9642031,13023647],Np=[0,4,8,12,2,15,10,1,14,6,9,3,13,5,0,11,8,2,6,12],Io=i=>li.euclideanModulo(P_(i*87.19+78.233)*43758.545,1)-.5;function Up({azar:i,nivel:t}){return L_(i,t,!1)}function L_(i,t,e){let{oscuro:n,metal:s,cristal:r}=Dp(e),o=Mf(4),a=new Re,c=[],l=new Map,h=bf(a),m=new $t,d=new de,u=new de,f=new de,x=new nt,p=()=>new dn(1,1).rotateX(-ph/2),v=()=>{let R=i();return R<.386?"suv":R<.598?"sedan":R<.729?"grande":R<.828?"cupe":R<.925?"hatch":R<.976?"pickup":"van"};function b(R,A,E=0,P=.06,O,C){let D=c.length;Object.hasOwn(Qs,O)||(O=v());let I=C==null?new $t(I_[Np[(D+(i()>.8?3:0))%Np.length]]).multiplyScalar(.92+.149*i()):new $t(C);O==="pickup"&&(P===.12||P===.06&&R<12)&&(O="suv"),P===.06&&mh(R-.14)<.05&&mh(A-30.84)<.05&&(A-=5.1,E-=ph);let N=Io(D)*.063,q=e?new de:new de().makeRotationY(E+N).setPosition(R+Io(D+313)*.166,P,A+Io(D+124)*.121);c.push({i:D,tipo:O,color:I,m:q,giro:!e&&Io(D+74)>.173?Io(D+9)*.542:0})}function g(R,A){Object.hasOwn(Qs,A)||(A=v());let E=new Re,[,P,,O,,,C,,,,D]=Qs[A];E.userData.ruedas=Array.from({length:4},()=>new Pn),E.userData.radio=O;let I=xf({B:C,[A]:!0,bus:A==="camion"});return E.userData.asiento=new nt(.217*P,I,D-.819),c.push({i:c.length,tipo:A,color:new $t(R),m:E.matrix,a:E,giro:0}),E}let _=new Ii,M=new Ci,T=[];function y(R,A){h.inicia(),e||_.setFromProjectionMatrix(d.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse));let E=c.length,P=t===2;T.length=0;let O=0,C=0;for(let D of c){let{tipo:I,m:N,a:q}=D,[tt,,B]=Qs[I];q&&q.updateMatrix(),M.center.setFromMatrixPosition(N).y+=B*.5,M.radius=tt*.61;let Y=e||_.intersectsSphere(M);!Y&&(!A||q)||(T.push(D),D.d=e?0:Y?R.position.distanceTo(M.center):1/0)}T.sort((D,I)=>D.d-I.d);for(let{i:D,tipo:I,m:N,color:q,giro:tt,a:B,d:Y}of T){let[$,it,K,z,st,ot,,,,,,Q]=Qs[I],ht=P&&Y<17&&O++<8?2:Y<(P?25:16)&&C++<(P?16:9)?1:0,lt=I+ht,xt=(B?"trafico":"")+lt;l.has(lt)||l.set(lt,Cp(I,ht));let[bt,Ct]=l.get(lt);h.pon(xt,E,()=>bt,s,N,q,!B),Ct&&h.pon("v"+lt,E,()=>Ct,r,N,m);let mt=0;for(let Mt of Di)for(let wt of[st,ot]){let Lt=B?B.userData.ruedas[mt++].rotation.x:e?0:Io(D+1)*ph;u.makeRotationY((Mt<0?ph:0)+(wt>0?tt:0)).multiply(f.makeRotationX(Mt*Lt)),u.scale(x.setScalar(z)).setPosition(Mt*(it*.5-z*.34),z,wt);let Dt="rin"+ht+(ht?Q:0);h.pon((B?"movil":"")+Dt,4*E,()=>Ip(ht,Q),s,d.multiplyMatrices(N,u),m,!B),ht===2&&(u.makeScale(z*1.36,1,z*1.78).setPosition(Mt*(it*.5-z*.34),.007,wt),h.pon("apoyo",4*E,p,o,d.multiplyMatrices(N,u)))}u.makeScale(it*(e?1.18:1.37),1,$*(e?.989:1.229)).setPosition(0,.009,0),h.pon("huellas",E,p,o,d.multiplyMatrices(N,u))}h.termina()}function S(R){n.value=R?1:0,o.opacity=R?.54:.835}return S(!1),{pon:b,malla:()=>a,movil:g,paso:y,noche:S}}var{sin:ie,cos:Pe,abs:Fr,PI:ti,max:Yi,min:Or,sqrt:D_,exp:N_,atan2:wf,acos:U_}=Math,Ni=2*ti,ui=[-1,1],Af=()=>new nt,yh=()=>new de,Ls=(i,t,e)=>i+(t-i)*e,Nn=li.smoothstep,gh=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i,n)),bi=[1,16777215],Ps=[2,16777215],tr=[3,16777215],Is=[4,16777215],Sf=[5,16777215],Ka=[6,16777215],F_=[7,16777215],xh=15065818,Tf=1.49,Ur=.897,Lo=.477,Do=.087,kp=1.376,tc=1.086,O_=.824,Nr=[[0,16,103,69],[5,31,112,51],[12,42,115,27],[20,51,114,7],[27,56,113,-9],[34,60,113,-24],[42,63,113.7,-37],[51,65,112,-49],[60,68,110,-58],[69,71,109,-66],[78,73,108,-73],[86,74,107,-76],[95,75,105,-79],[105,75,104,-81],[115,75,108,-82],[125,75,111,-82],[137,76,111,-80],[151,77,108,-78],[170,77,102,-72],[189,69,92,-59],[207,55,76,-41],[221,35,54,-19],[228,15,32,-2],[230,.2,14,14]];function B_(i,t,e){let n=t%2,s=e===2,r=e>0,o=n?.929+.022*ie(t):1+.038*Pe(t),a=[0,1,3,2,4,3,5,1,0,2,0,2,3,5,4,2][t],c=(g,_)=>N_(-g*g-_*_);function l(g){let _=1;for(;_<Nr.length-1&&Nr[_][0]<g;)_++;let M=Nr[_-1],T=Nr[_],y=(g-M[0])/(T[0]-M[0]),S=Nr[Yi(0,_-2)],R=Nr[Or(Nr.length-1,_+1)],A=E=>Ls(M[E],T[E],y*y*(3-2*y))+y*(1-y)*(T[0]-M[0])*((1-y)*(T[E]-S[E])/(T[0]-S[0])-y*(R[E]-M[E])/(R[0]-M[0]));return[A(1)*(o-(.061*n+.043*ie(t*8))*Yi(0,1-g/91)),A(2)+2.6*Pe(t*2)*Yi(0,1-g/96),A(3)]}let h=(g,_,M=l(_))=>{let[T,y,S]=M,R=Fr(g),A=Yi(0,1-(g/T)**2),E=(y+S)/2+(y-S)/2*A**.399;return r?E+Or(1,3*A)*(5*c((R-43)/22,(_-79)/16)-8*c((R-30)/19,(_-106)/12)+4*c((R-27)/19,(_-121)/8)+11*c(g/9,(_-91)/27)+(n?16.1:19.2+2*Pe(t))*c(g/(12+ie(t)),(_-71)/10.8)+9*c((R-12)/6,(_-67)/7)+4*c(g/4,(_-63)/6)+4*c(g/22,(_-39)/7)):E},m=(g,_,M=0)=>[g*.001,Tf+_*.001,(h(g,_)+M)*.001],d=s?[0,3,6,11,15,20,25,29,32,35,38,41,44,47,52,56,59,62,64,66,68,71,75,79,83,88,93,97,100,103,106,109,113,117,122,127,132,138,147,158,168,179,190,202,212,221,228,230]:r?[0,9,22,38,52,61,71,83,94,105,118,134,152,173,199,218,230]:[0,18,62,112,154,202,230];if(i.red(bi,s?72:r?24:10,d.length-1,(g,_,M,T)=>{let y=d[T],S=l(y),R=(g-.5)*Ni;R-=(r?.52:.275)*ie(R);let A=S[0]*ie(R),E=Pe(R)>0?h(A,y,S):(S[1]+S[2]+(S[1]-S[2])*Pe(R))*.5,P=.98-.229*c((Fr(A)-29)/21,(y-106)/12)-.23*c(A/17,(y-61)/4)-.115*c(A/20,(y-28)/4)-.15*c(A/63,(y-164)/11);return!n&&t%6===0&&y<62&&(P*=.84+.16*Nn(y,36,62)),[A*.001,Tf+y*.001,E*.001,P]}),r){for(let _ of ui){let M=_*o*.075;i.ovo([1,16505039],M,1.577,.013,.013,.032,.019,8,6,.18),s&&(i.ovo([1,11827046],M*1.122,1.579,.016,.004,.018,.009,7,5),i.tubo(bi,gh(10,P=>[M*1.164,1.577+.023*Pe(P*5),.012+.013*ie(P*5)]),.0036));let T=30*o,y=(P,O,C=0)=>{let D=T+(P-.5)*27,I=104+1.9*(P-.5)+O*Yi(0,ie(ti*P))**.72;return m(_*D,I,C+1.2+4.51*ie(ti*P)-.084*O*O)},S=(P,O,C)=>y(.5+P/27,Yi(-3.6,Or(5.1,O)),C),R=(P,O,C)=>i.red(P,O,1,(D,I)=>C(D,I),_<0);R(Ps,s?17:5,(P,O)=>{let C=14+36*P,D=117+(5.4+ie(t))*ie(2.87*P)+1.5*n-3*P+1.36*Pe(t);return m(_*C*o,D+O*(n?3.8:5.3)*(1-P**2),1.22)});let A=i.pesos,E=(P,O)=>P.push(O,2,2,-1);i.pesos=E,i.red(12957610,12,4,(P,O)=>y(P,-3.7+8.8*O),_<0);for(let[P,O,C]of[[4335902,5.6,.48],[1446418,3.3,.93]])i.red(P,12,3,(D,I)=>S(I*O*Pe(D*Ni),.56+I*O*ie(D*Ni),C),_>0);if(s){if(t===6||t===7){i.pesos=A;let P=4206890;i.tubo(P,gh(24,O=>{let C=Ni*O,D=Math.sign(Pe(C))*Fr(Pe(C))**.714;return[_*(.033+.0256*D),1.596+.0162*ie(C)+.003*Pe(C)**2,.115-.008*D]}),.00194,5),i.tubo(P,[[_*.059,1.602,.106],[_*.069,1.602,.105],[_*.078,1.6,.018],[_*.076,1.585,-.001]],.0026,5),i.tubo(P,[[_*.008,1.6,.123],[0,1.602,.126]],.00165,5)}i.pesos=E,i.ovo(16710126,...S(-_*1.98,2.36,1.6),.00125,.0011,84e-5,6,4),R([1,11896436],12,(P,O)=>y(P,-5.27+O*2,.52)),R([1,12948608],12,(P,O)=>y(P,5+O*3.84,.87)),R(4795428,16,(P,O)=>y(P,4.02+O*1.44,1.27)),i.pesos=A,i.ovo([1,8803400],...m(_*8,63,1.3),.0035,.0013,.0023,8,4,.16)}i.pesos=A}let g=(_,M)=>{let T=2*_-1,y=24*o*T,S=38+(2.5+1.73*ie(11*t))*T*T-.72*Pe(ti*T*2),R=M>0?4.4+2*ie(Fr(T)*ti*1.8):5.6;return m(y,S+M*R*(1-T*T),.97+(1-.72*Fr(M))*(1-T*T))};for(let _ of ui)i.red([1,_>0?13076348:15180946],20,3,(M,T)=>g(M,_*T),_<0);i.tubo([1,6502450],gh(15,_=>g(_,0)),87e-5,4)}else{for(let g of ui)i.red(Ps,2,1,(_,M)=>m(g*(15+30*_),101+3*_+7*M,1.7),g<0),i.red(Ps,2,1,(_,M)=>m(g*(13+34*_),116+4*ie(_*ti)+4*M,1.7),g<0);i.red(bi,2,2,(g,_)=>m((g-.5)*29,60+55*_,18*ie(ti*g)*(1-_))),i.red([1,9520698],4,1,(g,_)=>m((g-.5)*42,37+6*_-2*ie(g*ti),2))}let u=a===1,f=a===3,x=a===2,p=a===4,v=f?15:u?13:a===5?14:x?8:6,b=(g,_)=>{let M=(g-.5)*Ni,T=Pe(M),y=42+(n?124:115)*Nn(T,-.45,.765)+4*Pe(6*M)+3*ie(8*M+t)+6*ie(2*M+t)+2*Pe(27*M)-(a===5?25:a===0?14:0)*c((M+.35)/.42,0),S=Ls(y,230,1-(1-_)**1.53),[R,A,E]=l(S),P=ie(34*M+6*_+ie(7*M))+.6*Pe(51*M-7*_),O=f?ie(19*M+17*_)*Pe(31*_-6*M):0,C=v+1.6*P+8*O,D=C*(1-_**3),I=(A+E)/2+((A-E)/2+D)*T+(a===5?7:2)*Nn(T,.5,.9)*ie(ti*_);return[(ie(M)*(R+D)+_*_*(u?-8:6))*.001,Tf+(S+_*v+ie(_*ti)*C)*.001,I*.001,.91+.196*P+.25*O]};if(i.red(Ps,s?76:r?36:10,s?17:r?8:4,b),s){for(let g=0;g<29;g++){let _=(g+.38)/29;i.tubo([2,g%2?16245443:11966344],gh(7,M=>b(_+.031*ie(M*ti),.036+M*.74)),[.001,.003,.003,.003,.0026,.002,.0016,9e-4],4)}if(f)for(let g=0;g<51;g++){let[_,M,T]=b(g*.618%1,.22+.195*ie(g*13)+.43*(g%2));i.ovo(Ps,_,M,T,.0155,.015+.004*ie(g*2),.016,6,4)}}if(u||n&&f){i.red(Ps,s?52:r?20:8,r?10:3,(g,_)=>{let M=1.136+g*4.01,T=Ls(u?1.292:1.408,1.648,_),y=.091+.029*(1-_)+.008*ie(24*g+8*_)+.004*ie(g*130-11*_);return[y*ie(M),T+(.015*ie(49*g)+.022*Pe(M*6))*(1-_),.012+y*1.11*Pe(M)-.054*(1-_),.91+.24*ie(g*142+10*_)]});for(let g of ui)i.tubo(Ps,[[g*.064,1.664,.069],[g*.081,1.58,.049],[g*.076,1.486,.067],[g*.104,1.402,.103],[g*.116,1.327,.132]],[.012,.021,.019,.015,.001],r?9:4)}x&&(i.red(Ps,s?34:10,r?10:4,(g,_)=>{let M=g*Ni+.69*_,T=(.011+.026*ie(_*ti)+.007*_+.004*Pe(11*M-4*_))*Or(1,_*4);return[.019*ie(_*ti)+T*ie(M),1.363+.29*_+.013*Pe(5*M)*(1-_),-.17+.108*_**3+.94*T*Pe(M),.841+.23*Pe(M*12+_)]}),r&&i.ovo(3615783,.007,1.644,-.106,.027,.027,.02,12,6)),p&&(i.red(Is,s?26:12,6,(g,_)=>{let M=Pe(_*1.57);return[.092*M*ie(g*Ni),1.628+.12*ie(_*1.57),.017+.116*M*Pe(g*Ni)]}),i.ovo(Is,0,1.623,.124,.091,.008,.078,r?18:8,4,.096))}function z_(i,t,e=!1){let n=new Eo,s=t===2,r=t>0,o=i%2,a=i>=10&&i<=13,c=i>=14,l=[3,6,9].includes(i),h=i===2,m=l||h||i===4||i===7,d=i===1,u=!e&&[0,2,3,4,5,7].includes(i),f=s?20:r?12:5,x=(C,D=C,I)=>{n.pesos=(N,q,tt,B,Y)=>N.push(q,C,D,I?I(B,tt,Y):0)};function p(C,D,I=f,N=0,q=0){let tt=!s&&D.length>5?D.filter((B,Y)=>Y===D.length-1||r&&(Y===1||Y===D.length-2)||Y%(r?2:3)===0):D;n.red(C,I,tt.length-1,(B,Y,$,it)=>{let[K,z,st=z,ot=0,Q=0,ht=1]=tt[it],lt=B*Ni,xt=ie(lt*3+K*11)+.71*Pe(lt*5-K*27)+.38*ie(lt*8+K*49);return[N+Q+(z+xt*q)*ie(lt),K+q*(ie(lt*4+K*10)+1.27*Pe(lt*2-K*14)),ot+(st+xt*q)*Pe(lt),ht+q*xt*12]})}let v=(C,D,I=.0025)=>n.tubo(C,D,I,4);if(i===16){x(1),p(tr,[[.861,.158,.12],[1.07,.153,.105],[1.37,.204,.108],[1.452,.068,.055]],5),x(2),p(bi,[[1.414,.052,.048],[1.495,.054,.077,.031],[1.632,.079,.099,.013]],6),p(Ps,[[1.56,.069,.063,-.027],[1.655,.091,.104,.008],[1.739,.016,.017]],6);for(let C of ui){let D=C<0?3:6;x(D),p(Is,[[Lo,.064,.064],[Ur,.087,.114]],4,.09*C),x(D+1),p(Is,[[.051,.053,.091,.045],[Lo,.062,.063]],4,.09*C),x(D+6),p(tr,[[tc,.061,.06],[kp,.062,.077]],4,.181*C),x(D+7),p(bi,[[.704,.026,.036],[tc,.047,.047]],4,.181*C)}return n.geo()}let b=o?.155:.178,g=h?.015:l?.011:0,_=(o?.155:.18)+g,M=(o?.117:.109)+g,T=[3,12368310],y=[4,12499118];x(2),B_(n,i,t),x(1,2,C=>Nn(C,1.44,1.518)),p(bi,[[1.395,.084,.071,0,0,.74],[1.436,.066,.061,0,0,.81],[1.463,.054,.055,0,0,.74],[1.486,.049,.051,0,0,.64],[1.53,.052,.054,.006,0,.53],[1.57,.054,.062,.004,0,.62]],r?14:6),x(0,1,C=>Nn(C,.932,1.06));let S=o?.178:.164;p(Is,[[.804,.119,.062],[.834,S-.02,.096],[.879,S,.114,-.012],[.928,S-.004,.11,-.003],[1.022,S-.044,.09],[1.042,.114,.078]]),d&&p(Is,[[.611,.212,.164,.008],[.62,.214,.167],[.729,.202,.141],[.824,.19,.126],[.913,S+.008,.119,-.008],[1.041,.143,.098]],f,0,.004);let R=o?.134+g:.156+g,A=a?.934:d?.937:.89;x(0,1,(C,D)=>Nn(C,.91,1.067));let P=o?.062:.071,O=[[A,.158+g,.105,0,0,.65],[A+.012,S+g+.012,.126],[A+.033,S+.009+g,.124],[A+.063,S+g,.12,.003],[1.006,R+.025,.122,.002],[1.028,R+.013,.119,.004],[1.049,R+.018,.126,.001],[1.089,R,.104+g,.003],[1.135,R+.004,.106+g],[1.178,R+.009,.111+g,.006],[1.221,_-.007,M,.012],[1.266,_,M+.006,.013],[1.309,_+.005,M+.003,.009],[1.355,b+.009+g,.107+g,.003],[1.383,b+.008+g,.091+g],[1.406,b-.012,.083+g],[1.423,.118,.076],[1.448,P,.058],[1.435,.052,.045]];if(p(tr,O,s?30:r?16:8,0,h?.0046:.0029),r){if(p(a?Ka:T,[[1.418,P+.027,.068],[1.437,P+.024,.074],[1.445,P+.014,.067],[1.456,P+.003,.064],[1.452,.05,.05]],f),h){n.ovo(tr,0,1.385,-.091,.171,.119,.092,f,6,.27),p(tr,[[1.405,.105,.104,-.011],[1.442,.11,.114,-.021],[1.467,.091,.093,-.025],[1.445,.053,.056]],f);for(let D of ui)v(xh,[[D*.042,1.45,.074],[D*.039,1.381,.13],[D*.032,1.287,.154]],.0035);v(T,[[-.113,.954,.104],[-.066,1.054,.123],[.066,1.054,.123],[.113,.954,.104]],.004)}if(l||i===4||i===7){for(let D of ui)n.red(T,4,4,(I,N)=>{let q=.032+I*(.058-.024*N),tt=1.383+.053*N+.018*(1-I);return[D*q,tt,.103-.028*N-.16*q+.015*(1-I)*(1-N)]},D<0);if(s)for(let D=0;D<6;D++){let I=[4,7,9,10,11,13][D],[N,q,tt,B=0]=O[I];n.ovo(11774627,0,N,tt+B+.002,.0044,.0044,.005,6,3)}}if(a)for(let D of ui)n.red(Ka,4,O.length-4,(I,N,q,tt)=>{let[B,Y,$,it=0]=O[tt],K=(I-.5)*.36;return[D*(Y+.0075)*Pe(K),B,it+$*ie(K)]},D>0)}for(let C of ui){let D=C<0?3:6,I=D+6,N=C*.09,q=C*b,tt=a||d,B=s?16:r?11:5,Y=tt?.052:.059;if(x(0,D,lt=>1-Nn(lt,.822,.97)),p(Is,[[.621,.074,.083,.002],[.687,.081,.093,.003],[.757,.087,.108,.007],[.813,.089,.109,-.004],[.87,.087,.113,-.006],[.949,.061,.079,-.003]],B,N,.0017),a&&(p(Is,[[.553,.092,.106],[.568,.099,.11],[.613,.093,.107],[.694,.094,.113],[.766,.092,.122],[.873,.087,.124,-.006]],B,N,.003),p(Ka,[[.564,.102,.114],[.583,.101,.115]],B,N),r&&n.red(Ka,3,2,(lt,xt)=>[C*.19,.579+xt*.256,(lt-.5)*.04-.013*xt],C>0)),x(D,D+1,lt=>1-Nn(lt,.401,.558)),p(tt?bi:Is,[[.095,Y-.009,.052,-.008],[.129,Y-.012,.054,-.009],[.156,Y-.005,.055,-.013],[.194,Y-.007,.053,-.012],[.266,Y+.001,.066,-.018],[.321,Y+.007,.073,-.019],[.368,Y+.009,.071,-.014],[.403,Y+.004,.064,-.008],[.439,Y,.06,.004],[.459,Y+.002,.062,.008],[.481,Y+.002,.066,.008],[.503,Y+.004,.064,.003],[.519,Y+.006,.061,.003],[.557,.066,.075,.002],[.596,.07,.081,.002],[.632,.075,.084,.003],[.657,.076,.086,.003]],B,N,tt?65e-5:.0026),s&&!tt&&(v(y,[[N+C*.048,.13,0],[N+C*.064,.322,-.009],[N+C*.062,.477,0],[N+C*.071,.58,0],[N+C*.076,.649,0]],.0022),p(y,[[.111,.052,.061,-.008],[.128,.051,.059,-.008]],B,N)),a&&(p(xh,[[.078,.057,.069,-.006],[.177,.054,.067,-.012],[.241,.061,.07,-.016]],B,N),r&&p(tr,[[.211,.062,.071,-.016],[.226,.063,.072,-.016]],B,N)),x(D+2),n.red(12302251,B,1,(lt,xt)=>[N+.049*ie(Ni*lt)*xt,.002,.052+.117*Pe(Ni*lt)*xt]),p(xh,[[.002,.049,.117,.052],[.008,.056,.128,.055],[.028,.059,.133,.056],[.038,.057,.131,.057]],B,N),p(F_,[[.032,.057,.13,.056],[.052,.057,.129,.054],[.063,.055,.12,.053],[.074,.052,.097,.034],[.097,.051,.068,.003],[.127,.047,.061,-.007],[.116,.042,.048,-.006]],B,N),r&&(v(Ka,[[N+C*.051,.071,-.022],[N+C*.058,.051,.066],[N+C*.048,.072,.094]],.007),s))for(let lt=0;lt<4;lt++)v(xh,[[N-.03,.069+lt*.009,.118-lt*.015],[N+.03,.073+lt*.009,.112-lt*.015]],.002);let $=o?.046:.054,it=s?15:r?11:5,K=a?bi:tr,z=m?tr:bi;x(1,I,(lt,xt)=>1-Nn(lt,1.317,1.46)*(1-Nn(Fr(xt),.117,.237)));let st=$+(a?0:m?.021:.013);p(K,[[1.224,st-.008,st-.009],[1.234,st-.003,st-.006],[1.254,st-.004,st-.005],[1.307,st+.001,st+.003],[1.347,st-.001,st+.007,0,-C*.006],[1.372,st-.011,st-.004,0,-C*.009],[1.396,st-.027,st-.017,0,-C*.015],[1.413,.019,.028,0,-C*.04],[1.415,.001,.001,0,-C*.054]],it,q,a?1e-4:.0017),x(I,I+1,lt=>1-Nn(lt,tc-.067,tc+.076));let ot=m?.015:0,Q=$+ot;p(z,[[.81,.026+ot,.031+ot],[.847,.03+ot,.031+ot],[.891,.033+ot,.035+ot],[.949,.04+ot,.044+ot],[1.01,Q-.003,Q-.002],[1.061,Q-.006,Q-.006,-.007],[1.088,Q-.007,Q-.005,-.009],[1.119,Q-.005,Q-.005,-.004],[1.169,Q-.003,Q+.003,.001],[1.211,Q-.002,Q+.004],[1.262,Q-.003,Q+.004]],it,q,m?.0026:0),r&&!a&&(m?p(T,[[.814,.03,.033],[.815,.046,.051],[.84,.049,.052],[.861,.051,.056],[.867,.047,.05]],it,q):p(T,[[1.223,st-.005,st-.004],[1.236,st-.001,st]],it,q)),x(I+2),p(bi,[[.719,.018,.035,.005],[.739,.022,.044],[.765,.023,.045],[.795,.024,.038],[.833,.026,.031]],r?9:5,q);let ht=(i===8||i===9)&&C===1;if(s&&C===-1&&[0,3,4,6,8,11].includes(i)&&(p(2236963,[[.846,.038,.041],[.868,.039,.043]],it,q),n.ovo(4344145,q-.038,.857,0,.008,.019,.019,10,6)),r){for(let lt=0;lt<4;lt++){let xt=.034-lt*.019,bt=.661+[0,-.009,-.003,.014][lt],Ct=ht||c&&C===1?.036:.014+.004*lt;n.tubo(bi,[[q,.744,xt],[q-C*.003,.71,xt],[q-C*Ct,bt+.014,xt],[q-C*(Ct+.007),bt,xt+.002]],[.0113,.01,.008,.0035],s?7:4)}n.tubo(bi,[[q,.789,.022],[q-C*.011,.754,.047],[q-C*.025,.727,.05],[q-C*.039,.712,.049]],[.021,.016,.012,.008],s?7:4)}else n.ovo(bi,q-C*.007,.704,0,.02,.048,.038,5,3);ht&&(n.caja(1251361,q-.039,.734,.016,.079,.152,.014,.12,-.22),n.caja(4417402,q-.036,.734,.024,.071,.134,.002,.12,-.22)),c&&C>0&&(n.caja(10974784,q+.03,.734,.011,.171,.028,.032,0,-.27),n.ovo(3483425,q+.166,.734,.05,.087,.012,.084,r?20:8,r?7:3),n.ovo(11806241,q+.166,.741,.05,.085,.009,.082,r?20:8,r?7:3))}if(u){x(1),p(Sf,[[.938,.114,.046,-.168],[.955,.148,.078,-.176],[.994,.149,.088,-.178],[1.193,.146,.084,-.179],[1.304,.128,.073,-.16],[1.34,.096,.048,-.144],[1.35,.021,.01,-.14]],f),r&&(n.ovo(Sf,0,1.052,-.246,.131,.093,.042,f,6),v(2434343,[[-.134,.984,-.216],[-.14,1.242,-.201],[-.097,1.297,-.209],[0,1.317,-.212],[.097,1.297,-.209],[.14,1.242,-.201],[.134,.984,-.216]],.005),n.caja(12027994,0,1.056,-.284,.054,.034,.009));for(let C of ui){let D=[[.126,.984,-.193],[.168,1.127,-.009],[.143,1.186,.078+g],[.115,1.239,.112+g],[.113,1.304,.12+g],[.124,1.366,.098+g],[.122,1.397,.064+g],[.117,1.426,.018],[.119,1.407,-.052],[.103,1.339,-.148],[.082,1.274,-.18]];n.red(Sf,r?4:1,D.length-1,(I,N,q,tt)=>{let[B,Y,$]=D[tt],it=ie(ti*I);return[C*B+.041*(I-.5),Y+it*.009,$+(tt>7?-1:1)*it*.009,.6+.41*it]})}}return n.geo()}var ec=68;function k_(i,t){let e=new In(i,ec,t,Vn,Kn),n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d");s.font="900 118px Arial",s.textAlign="center",s.fillStyle="white";for(let l=0;l<16;l++)s.fillText(String(2+l),64+l%4*128,490-128*(l>>2),111);let r=new an(n),o=new Ke({vertexColors:!0,roughness:.84}),a={value:!1};o.allowOverride=!1;let c=new os({depthPacking:Fa,side:$e});return c.customProgramCacheKey=()=>"persona-honda",c.onBeforeCompile=l=>{l.uniforms.filas={value:e},l.vertexShader=`
      uniform sampler2D filas; attribute vec4 dato; attribute float fila;
      vec4 lee(int i){ return texelFetch(filas,ivec2(i,int(fila)),0); }
      mat4 hueso(float i){ int o=int(i)*4; return mat4(lee(o),lee(o+1),lee(o+2),lee(o+3)); }
    `+l.vertexShader.replace("#include <begin_vertex>",`
      mat4 pose=hueso(dato.y);
      if(dato.w>0.) pose+=(hueso(dato.z)-pose)*dato.w;
      vec3 transformed=(pose*vec4(position,1.)).xyz;
    `)},o.userData.hondo=c,o.onBeforeRender=(l,h)=>{a.value=!!h.overrideMaterial?.isMeshNormalMaterial},o.onBeforeCompile=l=>{l.uniforms.soloNormal=a,l.uniforms.filas={value:e},l.uniforms.dorsal={value:r};let h=`varying vec3 reposo; varying vec2 tejido; varying vec3 vivo; varying float barba;
`;l.vertexShader=h+`
      uniform sampler2D filas;
      attribute vec4 dato;
      attribute float fila;
      vec4 lee(int i){ return texelFetch(filas,ivec2(i,int(fila)),0); }
      mat4 hueso(float i){
        int o=int(i)*4;
        return mat4(lee(o),lee(o+1),lee(o+2),lee(o+3));
      }
    `+l.vertexShader.replace("#include <color_vertex>",`
        vec4 tinte=lee(60+int(dato.x));
        vColor=vec4(color*tinte.rgb,1.);
        tejido=vec2(dato.x,tinte.w); vivo=lee(66).xyz; barba=lee(61).w;
        reposo=position;
      `).replace("#include <beginnormal_vertex>",`
        mat4 pose=hueso(dato.y);
        if(dato.w>0.) pose+=(hueso(dato.z)-pose)*dato.w;
        vec3 objectNormal=mat3(pose)*normal;
      `).replace("#include <begin_vertex>",`
        vec3 p=position;
        if(dato.w<0.) {
          float cierre=lee(60).w;
          p.y+=cierre*(1.5925-p.y)*.94;
          p.z-=cierre*.004;
        } else if(dato.y==2. && p.z>.08 && p.y<1.548) {
          float voz=lee(65).w*(1.-smoothstep(.009,.041,abs(p.x)));
          p.y-=voz*(.006-.006*smoothstep(1.524,1.53,p.y));
        }
        vec3 transformed=(pose*vec4(p,1.)).xyz;
      `),l.fragmentShader=h+`uniform bool soloNormal; uniform sampler2D dorsal;
`+l.fragmentShader.replace("#include <color_fragment>",`
        if(soloNormal){gl_FragColor=vec4(normalize(vNormal)*.5+.5,1.);return;}
        #include <color_fragment>
        vec2 q=vec2(sign(reposo.z)*reposo.x/.187,(reposo.y-1.258)/.205)+.5;
        vec2 dx=dFdx(q)*.25,dy=dFdy(q)*.25;
        if(tejido.y<0. && reposo.z>.046 && reposo.y<1.432) {
          float fran=-tejido.y*(.8+smoothstep(1.225,1.45,reposo.y)*.53+.06*cos(22.*reposo.y));
          float dist=abs(reposo.x)-fran;
          diffuseColor.rgb=mix(vivo*.91,diffuseColor.rgb,smoothstep(-.002,.002,dist));
          diffuseColor.rgb*=.54+.46*smoothstep(.002,.005,abs(dist));
        }
        if(abs(tejido.x-3.)<.1 && tejido.y>0. && all(lessThan(abs(q-.5),vec2(.465)))) {
          float n=tejido.y-1.;
          vec2 st=(q+vec2(mod(n,4.),floor(n*.25)))*.25;
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.835,.703),textureGrad(dorsal,st,dx,dy).a*(1.-smoothstep(.386,.46,max(abs(q.x-.5),abs(q.y-.5)))));
        }
        bool piel=abs(tejido.x-1.)<.1;
        bool pelo=abs(tejido.x-2.)<.1;
      `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=piel?.61:pelo?.477:.827;
      `).replace("#include <normal_fragment_maps>",`
        vec3 r=reposo;
        vec3 sim=fract(floor(r*923.)*.1031);sim+=dot(sim,sim.yzx+33.33);
        float grano=fract((sim.x+sim.y)*sim.z)-.5;
        if(piel && r.y>1.48 && r.z>.014 && abs(r.x)<.084) {
          float a=abs(r.x),b=r.y-1.49;
          float mejilla=1.-smoothstep(.007,.031,length(vec2(a-.044,b-.078)));
          diffuseColor.rgb*=vec3(1.,1.-.104*mejilla,1.-.08*mejilla);
          float patilla=1.-smoothstep(.034,.054,b-.77*a+sin(87.*a)*.006);
          float bigote=1.-smoothstep(.002,.007,abs(b-.052+.15*a));
          float peloCara=barba*smoothstep(.045,.085,r.z)*smoothstep(-.01,.01,b)*max(patilla,bigote*(1.-smoothstep(.018,.03,a)));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.015,.013),peloCara*(.64+.31*grano));
          diffuseColor.rgb*=1.+grano*.049;
        }
        if(tejido.x>2.5 || pelo) {
          float f=sin(62.*r.y+15.*r.z+sin(43.*r.x+7.*r.y)*2.)*.34+
             cos(118.*r.y-42.*r.x+34.*r.z+sin(53.*r.x)*1.93)*.38+
             sin(77.*r.x+28.*r.z+7.*r.y)*.28;
          if(pelo) f=sin(r.x*1321.+r.z*703.+25.*sin(r.z*14.+r.y*19.));
          float amp=.066+.156*(1.-smoothstep(0.,.11,abs(.985-r.y)));
          diffuseColor.rgb*=1.+amp*f+grano*.074;
          normal=normalize(normal+vec3(f*.042,f*.061+grano*.034,grano*.059));
        }
      `).replace("#include <opaque_fragment>",`
        if(piel){
          float borde=1.-abs(dot(normal,normalize(vViewPosition)));
          outgoingLight+=diffuseColor.rgb*vec3(.16,.084,.057)*(.32+borde);
        }
        #include <opaque_fragment>
      `)},o.customProgramCacheKey=()=>"gente",{mat:o,poses:e}}var er={};function Fp(i,t,e){let n=i.corre,s=i.longitud,r=(i.fase+(t<0?.5:0))%1,o=n?.352:.575,a=Yi(0,(r-o)/(1-o)),c=Nn(a,0,1),l=i.distancia+(.5*o-r)*s,h=i.lado-t*i.sx*(n?.056:.083);i.ruta.en(l,h,er,i.radio??i.lado);let m=er.x,d=er.z,u=er.r;a>0&&i.ruta.en(l+s,h,er,i.radio??i.lado);let f=er.r-u;e.giro=t*.088+u-i.r+c*wf(ie(f),Pe(f));let x=Ls(m,er.x,c)-i.x,p=Ls(d,er.z,c)-i.z,v=ie(i.r),b=Pe(i.r),g=ie(a*ti);e.x=(b*x-v*p)/i.sx,e.z=(v*x+b*p)/i.e,e.a=a>0?Ls(.47,-.192,c)+(n?.7:.374)*g:-.192*(1-Nn(r,0,.09))+.47*Nn(r,.726*o,o);let _=((e.a>0?.184:-.069)*(1-Pe(e.a))+Do*ie(e.a))*(1-g);e.x+=_*ie(e.giro),e.z+=_*Pe(e.giro),e.y=Do*Pe(e.a)+Yi(.184*ie(e.a),-.069*ie(e.a))+g*(n?.187:.041)}var Zi=Array.from({length:15},yh),vh={},_h={},us=Af(),$a=Af(),Op=new bn,G_=new Rn,No=yh(),V_=Af().setScalar(1);function Qa(i,t,e,n,s,r=0,o=0,a=-1){Op.setFromEuler(G_.set(s,r,o,"YZX"));let c=Zi[i];c.compose(us.set(t,e,n),Op,V_).multiply(No.makeTranslation(-t,-e,-n)),a>=0&&c.premultiply(Zi[a])}function Bp(i,t,e,n,s,r){let o=Zi[i];o.makeRotationZ(r).multiply(No.makeRotationX(s)),o.setPosition(us).multiply(No.makeTranslation(-t,-e,-n))}function zp(i,t,e){let{id:n,tipo:s,gesto:r}=i,o=i.ruta,a=i.corre,c=s==="sienta",l=s==="habla",h=n===8||n===9,m=s==="ping",d=s==="tira"||s==="recibe",u=i.f+t*(1.49+i.estilo*.45),f=i.fase*Ni,x=o?Pe(f+(a?.46:-.196)):0,p=i.tiro||0,v=i.golpe||0,b=i.bote||0,g=i.salto||0,_=Ur,M=.021*ie(i.f),T=.026,y=0;if(o)Fp(i,1,_h),Fp(i,-1,vh),M=(a?.016:.032)*Pe(f-1.76),_=a?.929-.067*Pe(f*2-2.21):.901,T=a?.197:.048,y=x*(a?.193:.104);else{_=i.auto?.467:c?.48/i.e+.084:d||m?.815+.028*ie(u)+g-.109*(i.flex||0):.882+.006*Pe(u),!c&&!d&&!m&&(M+=.033*i.gesto),M+=m?.087*v:d?.047*ie(u):.017*ie(u*.72),T=c?.17:m?.217:d?.143-.15*p:h?.076:.025,y=m?-.57*v:.074*ie(u*.624);for(let A of ui){let E=A>0?_h:vh;E.x=A*(m||d?.237:c?.107:.122),E.z=c?.459+.058*A*ie(i.f):A*(m?.132:d?.113:.121*ie(i.f)),E.y=Do+g,E.a=0}}i.auto&&(M*=.18,T=.03,y*=.28);let S=-y*.41;for(let A of ui){let E=A>0?_h:vh,P=E.x-M-A*.09,O=E.z+A*.09*ie(S);_=Or(_,E.y+D_(Yi(.24,.809**2-P*P-O*O)))}let R=(A,E,P,O)=>{Qa(A,0,Ur,0,E,P,O);let C=Zi[A].elements;C[12]+=M,C[13]+=_-Ur};R(0,0,S,-M*.64),R(1,T+.014*ie(u),y,M*.77),Qa(2,0,1.453,0,(h?.398:d?-.164*p:c?.151:-T*.653)+.038*ie(u*2),-.74*y+.149*ie(u*.643)+.046*Pe(u*1.49),.041*Pe(u),1);for(let A of ui){let E=A<0?3:6,P=A<0?vh:_h,O=A*.09;us.set(O,Ur,0).applyMatrix4(Zi[0]);let C=P.x-us.x,D=P.z-us.z,I=us.y-P.y,N=Math.hypot(C,I),q=Or(.80999,Math.hypot(N,D)),tt=wf(-D,N),B=wf(C,I),Y=Ur-Lo,$=Lo-Do,it=(bt,Ct)=>U_(li.clamp((bt*bt+q*q-Ct*Ct)/(2*q*bt),-1,1));Bp(E,O,Ur,0,tt-it(Y,$),B),us.set(O,Lo,0).applyMatrix4(Zi[E]),Bp(E+1,O,Lo,0,tt+it($,Y),B),us.set(O,Do,0).applyMatrix4(Zi[E+1]),Zi[E+2].makeRotationY(o?P.giro:A*.088).multiply(No.makeRotationX(P.a)).setPosition(us).multiply(No.makeTranslation(-O,-Do,0));let K=E+6,z=A*(n%2?.155:.178),st=ie(u*(1.1+A*.27)),ot=.09+.061*st+.073*A*ie(i.f),Q=-.216-.229*i.estilo,ht=.048*st,lt=-A*(.089+.217*i.estilo),xt=.154;if(o)ot=(a?.541:.313)*A*x+.119,Q=a?-1.369+.141*A*x:-.326-.173*Yi(0,-A*x);else if(i.auto)ot=-.524,Q=-1.67,lt=-A*(n%2?.004:.046),xt=.082;else if(i.aula)ot=-.426,Q=-1.416-.089*st,lt=-A*.212,xt=.072;else if(c&&(!h||A<0))ot=-.456-.044*st,Q=-1.027-.176*st,lt=-A*.361,xt=.084;else if(h&&A===1)ot=-.391,Q=-1.961,ht=-.516,lt=-.46,xt=.117;else if(m)A>0?(ot=-.837-.374*v,Q=-.754,ht=-.178+.301*v,lt=-.042,xt=.173):(ot=-.23,Q=-.69,xt=.55);else if(d){let bt=A>0||s==="recibe"?1:Nn(p,0,.42);ot=Ls(.16,-.57-.121*b,bt)-1.823*p,Q=Ls(-.491,-.64-.59*b,bt)+.32*p,ht=Ls(.051,.83,bt)-1.042*p,xt=.248-.124*p,lt=A*(.041-.413*p)}else if(l&&A===r){let bt=.5+.5*ie(1.24*u);ot=-.091-.397*bt,Q=-.78-.821*bt,lt=-A*(.446+.366*st),xt=.271}Qa(K,z,kp,0,ot,lt,A*xt,1),Qa(K+1,z,tc,0,Q,0,0,K),Qa(K+2,z,O_,0,ht,0,0,K+1),A>0&&(m||d)&&i.mano.set(z+(m?.166:0),m?.734:.684,m?.05:.019).applyMatrix4(Zi[K+2]).applyMatrix4(e)}}function Gp(i,t,e,n){let s=n+40,r=new Float32Array(s*ec*4),{mat:o,poses:a}=k_(r,s),c=bf(i),l=Mf(2);l.onBeforeCompile=_=>{let M=`varying float fuerza;
`;_.vertexShader=M+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
fuerza=instanceMatrix[1].y;`),_.fragmentShader=M+_.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a*=fuerza;`)};let h=new Ii,m=new Ci,d=[],u=yh(),f=yh(),x=new $t,p=()=>new dn(1,1).rotateX(-ti/2);function v(_,M){[16777215,_.piel,_.pelo,_.ropa,_.pant,_.bolsa,_.vivo,_.tenis].forEach((T,y)=>{let S=(M*ec+60+y)*4;x.set(T).toArray(r,S),y===1&&(r[S+3]=_.id===6?.815:_.id===0||_.id===12?.449:0),y===3&&(r[S+3]=_.numero||([3,6,9].includes(_.id)?-.061:_.id===4||_.id===7?-.006:0))})}t.forEach((_,M)=>{_.indice=M,M<n&&v(_,M)});let b=new Uint8Array(12),g=!1;return{noche(_){g=_},paso(_,M){c.inicia(),d.length=0,h.setFromProjectionMatrix(No.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let T=594e3;for(let A of t)A.oculto||(m.center.set(A.x,A.y+.892,A.z),m.radius=1.38,A.dist=h.intersectsSphere(m)?M.position.distanceTo(m.center):1/0,A.dist!==1/0&&(T-=A.aula?142:1260),(A.dist!==1/0||A.mano)&&d.push(A));d.sort((A,E)=>A.dist-E.dist),l.opacity=g?.658:.714;let y=0,S=0,R=0;b.fill(0);for(let A of d){let{x:E,y:P,z:O,id:C,indice:D,dist:I,e:N,sx:q}=A;if(u.makeRotationY(A.r).scale($a.set(q,N,N)).setPosition(E,P,O),I===1/0){zp(A,_,u);continue}let tt=e===2&&I<10.5&&y++<7&&T>=22500?2:I<(e===2?26:17)&&S++<(e===2?19:10)&&T>=6200?1:0;T-=tt===2?22500:tt?6200:0;let B=A.aula&&!tt,Y=B?16:C,$=!B&&A.tipo==="sienta"&&[0,2,3,4,5,7].includes(C),it=(D-n)%12,K=A.aula?B?n+28+it:n+R++:D;if(!B||!b[it]){let ot=B?t[n+it]:A;B&&(b[it]=1),A.aula&&v(ot,K);let Q=(K*ec+60)*4+3,ht=_*(1.17+.61*A.estilo)+A.f;r[Q]=tt===2?1-Nn(Fr(ht%5.9-3),.006,.167):0,r[Q+20]=tt===2&&A.tipo==="habla"?(.49+.44*Pe(13.5*ht))*Nn(ie(ht),-.6,.34):0,zp(ot,_,u);for(let lt=0;lt<15;lt++)Zi[lt].toArray(r,(K*ec+lt*4)*4)}let z=c.pon(($?"sentado":"persona")+Y+"-"+tt,B?t.length:s,()=>{let ot=z_(Y,tt,$);return ot.setAttribute("fila",new gr(new Float32Array(B?t.length:s),1)),ot},o,u);if(z.geometry.attributes.fila.setX(z.count-1,K),!A.auto&&!B&&I<48){I<22&&(f.makeScale(.88,.207,.79).setPosition(E,P+.005,O),c.pon("pisada",s*3,p,l,f));for(let ot of ui){$a.set(ot*.09,.002,.049).applyMatrix4(Zi[ot<0?5:8]).applyMatrix4(u);let Q=Yi(0,$a.y-P),ht=Or(.36,.188+Q*.64);f.makeRotationY(A.r).scale(us.set(ht,1-.88*Nn(Q,.002,.187),ht*1.95)).setPosition($a.x,P+.007,$a.z),c.pon("pisada",s*3,p,l,f)}}}a.needsUpdate=!0,c.termina()}}}var{PI:Ui,sin:nc,cos:Cf,abs:Vp,min:bh,max:Ef,atan2:Mh}=Math,ic=2*Ui,Ji=li.smoothstep,Uo=()=>new nt,H_=[2573908,9977653,11961654,3885139,15130316,5399115,7951204,9741740,3428990,2368553,15329247,8164225];function Ds(i,{y:t=.06,piso:e=0,vuelta:n=!1,calle:s=!1}={}){let r=new go(i.map(([h,m])=>new nt(h,0,m)),n),o=r.getLength(),a=Math.ceil(o*4),c=r.getSpacedPoints(a),l=c.map((h,m)=>{let d=c[m-1]||c[n?a-1:0],u=c[m+1]||c[n?1:a];return Mh(u.x-d.x,u.z-d.z)});return{total:o,y:t,piso:e,vuelta:n,en(h,m,d,u=m){let f=n?o:2*o,x=li.euclideanModulo(h,f),p=x>o;p&&(x=f-x);let v=p?Ui:0;if(!n&&!s){let S=bh(x,o-x),R=bh(o*.32,Ui*u/2);S<R&&(v+=(p?-1:1)*(x<o/2?-1:1)*(1-S/R)*Ui/2,x=x<o/2?R:o-R)}let b=bh(a-1e-4,a*x/o),g=b|0,_=c[g],M=c[g+1],T=b-g,y=l[g+1]-l[g];d.r=l[g]+T*(y>Ui?y-ic:y<-Ui?y+ic:y)+v,d.x=_.x+(M.x-_.x)*T-Cf(d.r)*m,d.z=_.z+(M.z-_.z)*T+nc(d.r)*m}}}function Hp({cuerpo:i,movil:t,quietos:e,canchas:n,mesas:s,pasillos:r,calle:o,banqueta:a,tapado:c,nivel:l=2}){let h=23,m=()=>((h=h*16807%2147483647)-1)/2147483646,d=z=>z[Math.floor(m()*z.length)],u=new Re,f=[],x=[],p=[];function v(z,st,ot){let Q=(z%2?.894:.949)+m()*.124,ht={id:z,tipo:st,e:Q,sx:Q*(.888+.239*m()),f:m()*ic,fase:0,estilo:m(),gesto:m()>.5?1:-1,ropa:d(H_),piel:d([13537387,10314050,14921094,12944738,12154961,14131069,11366478,15778978]),pelo:d([2365716,3745053,5518630,1643796,2498589]),pant:d([2898503,4085617,2106151,9666148,2834002]),bolsa:d([2178121,2434604,8929586,4477763]),vivo:d([14012616,2568767,12749907]),tenis:d([14868438,2303275,3160140,10790050]),r:0,piso:0,y:.06,...ot};return ht.longitud=ht.e*(ht.corre?1.916:1.238+.146*ht.estilo),f.push(ht),ht}let b=(z,st,ot=.43)=>{for(let Q=0;Q<st;Q++){let ht=(Q+.2+.45*m())*z.total*(z.vuelta?1:2)/st,lt=1.154+.08*(st%3),xt=Ef(.269,ot*(.77+.34*m())),bt=(mt,Mt)=>v(Math.floor(8*m()),"camina",{ruta:z,d:mt,lado:Mt,v:lt,piso:z.piso,y:z.y,grupo:Q}),Ct=bt(ht,xt);if(m()<.33&&ot>.298){let mt=bt(ht+.138,xt+.649);Ct.radio=mt.radio=xt+.325}}};b(Ds([[-32,22.7],[-29.4,20.34],[-26.2,18.04],[-23.9,18.41],[-21.4,19.02],[-19.1,19.24],[-13.7,19.55],[-6,19.97],[.8,20.27],[8,20.92],[14.6,20.8],[18.4,22.5],[22,22.85],[27.75,20.53],[35,21.04],[42.7,21.2],[49,22.5],[55.1,18.6],[57.77,10.4],[59.55,4.8],[59.67,1],[60.483,-2.1],[60.35,-4.8]]),17,.292),b(Ds([[20.4,-14.7],[19.9,-10.6],[18.75,-6],[18.48,5],[18.14,8.29]]),4,.305),b(Ds([[7,-34.5],[19,-32],[25.9,-30.27],[27.4,-26.9],[27.55,-19.66],[25.7,-18],[20.43,-17.4],[20.3,-26.6],[9,-31.6]],{vuelta:!0}),8,.267),b(Ds(a,{y:-.5}),9,.264),b(Ds([[14.2,18.5],[-27,15.65]]),5,.376),b(Ds([[10.24,-4.43],[10.26,4.72],[10.67,6.6],[10.6,10.36]],{y:.42,piso:4}),3,.255);for(let z of[1,2,3])for(let st of r)b(Ds(st,{y:.3,piso:z}),5,.356);for(let z=0;z<e.length;z++){let[st,ot]=e[z];if(z===0||z===7||z===12||z>=19)continue;z===1&&(st=27.32,ot=21.71),z>=8&&z<=11&&(ot=21.37+.18*nc(z)),(z===13||z===14)&&(ot=20.38),(z===2||z===3)&&(ot=22.39),z===18&&(ot=22.66),z===15&&(st=1.36,ot=21.34),z===16&&(st=2.32,ot=21.4),z===17&&(st=28.33,ot=21.61);let Q=z===3||z===6||z===10||z===18,ht=v(Q?8+z%2:z===17?6:[1,3,0,6,4,5,2,7][z%8],Q?"quieto":"habla",{x:st,z:ot,r:Q?2.6+.8*m():m()*ic});z===17&&(ht.ropa=3622459,ht.vivo=14275527),z===1&&(ht.ropa=9850683,ht.vivo=14868439)}let g=f.filter(z=>z.tipo==="habla");for(let z of g){if(z.par)continue;let st=Q=>Math.hypot(Q.x-z.x,Q.z-z.z),ot=g.filter(Q=>Q!==z&&!Q.par).sort((Q,ht)=>st(Q)-st(ht))[0];if(!ot||st(ot)>3.32){z.r=Ui+.4,z.tipo="quieto";continue}(st(ot)>1.56||st(ot)<.9)&&(ot.x=z.x+Math.sign(ot.x-z.x)*1.097),z.r=Mh(ot.x-z.x,ot.z-z.z),ot.r=z.r+Ui,z.par=ot.par=!0}for(let[z,st,ot=-.08]of[[-20.4,17.9],[-8,18.8],[3.6,19.8],[22,24.6],[59.3,-2,-1.87],[56.8,10.4,-1.87]])v(d([5,6,8,9]),"sienta",{x:z,z:st,r:ot,y:z>50?.1:.06});for(let z of[-3.6,.6,4.8,9])for(let st of[-1,1])v(d([6,0,8,9]),"sienta",{x:12-z*.08,z:z+1.6+.887*st,r:st>0?Ui:0,piso:4,y:.42});for(let[z,st]of[[28.9,-23.1],[30.8,-21.2],[24.2,23.8],[42.9,24.7]])for(let ot of[-1,1])v(d([6,8,9]),"sienta",{x:z-.04*ot,z:st+.668*ot,r:ot>0?Ui-.067:-.067,y:st>0?.025:.06});n.forEach(([z,st,ot,Q,ht],lt)=>{let[xt,bt,Ct]=[[34.9,-7.42,-1],[47.4,18.72,1],[23.4,-10.22,-1]][lt],mt=Lt=>({y:.101,cancha:!0,numero:Lt+2,ropa:Lt%2?[1914972,7808561,1328189][lt]:[11683625,12026920,3237767][lt],pant:Lt%2?1517115:2305080,vivo:Lt%2?15721151:16245975}),Mt=v(10+lt%2,"tira",{...mt(0),x:xt-.36,z:bt-Ct*4.95,r:Mh(.36,Ct*4.95),mano:Uo()}),wt=v(11-lt%2,"recibe",{...mt(1),x:xt+.94,z:bt-Ct*1.22,r:Mh(-1.3,-Ct*3.73),mano:Uo()});x.push({a:Mt,b:wt,tx:xt,tz:bt});for(let Lt=2;Lt<ht;Lt++){let Dt=Lt-2,Xt=Dt%2?1:-1,kt=ot*.119,se=z+Xt*ot*(lt===2?.158:.203)+(lt===2?.401:0),Kt=st+Ct*(2.35-4.634*Math.floor(Dt/2)),xe=Ds([[se-kt,Kt+.12],[se,Kt+1.89],[se+kt,Kt],[se,Kt-1.73]],{vuelta:!0});v(10+(Lt+lt)%4,"corre",{...mt(Lt),ruta:xe,d:m()*xe.total,lado:0,corre:!0,v:2.229+.719*m()})}});for(let[z,st]of s)p.push([-1,1].map(ot=>v(ot>0?15:14,"ping",{x:z+ot*2.151,z:st,r:-ot*Ui/2,mano:Uo()})));v(8,"quieto",{x:25.074,z:22.347,r:.32,ropa:11957559,pant:2963523});let _=f.length,M=[],T=Ds(o,{calle:!0});for(let[z,st,ot,Q,ht]of[[8398635,6.2,0,1,"sedan"],[15329506,6.2,38,1,"suv"],[3362927,6.6,12,-1,"hatch"],[2369580,6.6,66,-1,"pickup"],[15657696,6.2,82,1,"camion"]]){let lt=t(z,ht);u.add(lt);let xt=v(ot===38||ot===66?1:6,"sienta",{auto:!0,e:.95,sx:.924});M.push({a:lt,v:st,d:ot,s:Q,conductor:xt})}let y=f.length;for(let z of i.alumnos)v(d([0,3,4,5,6,7]),"sienta",z);let S=Gp(u,f,l,y),R=document.createElement("canvas");R.width=210,R.height=120;{let z=R.getContext("2d");["#006847","#ffffff","#ce1126"].forEach((st,ot)=>{z.fillStyle=st,z.fillRect(ot*70,0,70,120)}),z.fillStyle="#7a5a2e",z.beginPath(),z.arc(105,60,15,0,7),z.fill()}let A=new an(R);A.colorSpace=qe;let E=new dn(3.2,1.8,12,1).translate(1.6,0,0),P=new Ve(E,new Ke({map:A,side:$e,roughness:.9}));P.position.set(-23.3,10.3,21.6),u.add(P);let O=new Ke({color:13919528,roughness:.775});O.onBeforeCompile=z=>{z.vertexShader=`varying vec3 disco;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 disco=position;`),z.fragmentShader=`varying vec3 disco;
`+z.fragmentShader.replace("#include <color_fragment>",`
      vec3 p=normalize(disco);
      float k=min(min(abs(p.x),abs(p.y)),abs(abs(p.z)-.59-.21*p.x*p.x));
      diffuseColor.rgb*=.076+.924*smoothstep(.013,.023,k);
    `)};let C=new zn(new rs(.121,24,16),O,x.length),D=new zn(new rs(.022,12,8),new Ke({color:16772816}),p.length);for(let z of[C,D])z.frustumCulled=!1,z.receiveShadow=!0,u.add(z);let I=new de,N={},q=Uo(),tt=Uo(),B=Uo();function Y(z,st,ot,Q){q.lerpVectors(z,st,ot),q.y+=4.905*Q*Q*ot*(1-ot)}function $({a:z,b:st,tx:ot,tz:Q,k:ht},lt){let xt=z.tiro;if(tt.copy(z.mano),tt.y+=-.092+.18*xt,B.copy(st.mano),B.y-=.038,ht<2.04){let bt=Vp(ht%.68/.34-1);q.copy(tt),q.y=.222+(tt.y-.222)*(2*bt-bt*bt)}else if(ht<2.48)q.copy(tt);else if(ht<3.51){let bt=(ht-2.48)/1.03;tt.lerp(q.set(z.x+.519*nc(z.r),z.y+2.164*z.e+.241,z.z+.519*Cf(z.r)),Ji(bt,0,.12)),Y(tt,q.set(ot,3.15,Q),bt,1.03)}else if(ht<3.986){let bt=ht-3.51;q.set(ot+.129*bt,Ef(.222,3.15-3.824*bt-4.905*bt*bt),Q+(st.z-Q)*bt*.528)}else ht<4.526?Y(tt.set(ot+.061,.222,Q+(st.z-Q)*.252),B,(ht-3.986)/.54,.54):ht<4.718?q.copy(B):Y(B,tt,(ht-4.718)/.722,.722);C.setMatrixAt(lt,I.makeRotationX(ht*7.7).setPosition(q))}function it([z,st],ot){let Q=z.k,ht=Q%1;tt.copy(Q<1?z.mano:st.mano),B.copy(Q<1?st.mano:z.mano);let lt=tt.y;q.lerpVectors(tt,B,ht);let xt=ht<.692?ht/.692:(ht-.692)/.308,bt=ht<.692?.502:.224;q.y=(ht<.692?lt+(.847-lt)*xt:.847+(B.y-.847)*xt)+4.905*bt*bt*xt*(1-xt),D.setMatrixAt(ot,I.makeTranslation(q.x,q.y,q.z))}let K=!1;return{g:u,cuantos:_,sinCanchas(z){K=z,C.visible=!z},noche(z){S.noche(z)},paso(z,st,ot,Q){for(let lt of f)lt.oculto=lt.piso&&lt.piso<4&&ot<.03||K&&lt.cancha,!lt.oculto&&(lt.ruta&&(lt.distancia=lt.d+lt.v*z+(lt.corre?0:.222*nc(lt.grupo+.533*z)),lt.ruta.en(lt.distancia,lt.lado,lt,lt.radio),lt.fase=(lt.distancia/lt.longitud+lt.f)%1),K&&!lt.piso&&c(lt.x,lt.z)&&(lt.oculto=!0),lt.piso&&(lt.local??(lt.local=lt.y),lt.y=st[lt.piso]+lt.local));for(let lt=0;lt<x.length;lt++){let xt=x[lt],{a:bt,b:Ct}=xt,mt=xt.k=(z+1.782*lt)%5.44;bt.bote=mt<2.04?.5+.5*Cf(ic*mt/.68):1-Ji(mt,2.04,2.33)+Ji(mt,5.06,5.44),bt.flex=Ji(mt,2.053,2.227)*(1-Ji(mt,2.227,2.336)),bt.tiro=Ji(mt,2.123,2.48)*(1-Ji(mt,2.61,3.067)),bt.salto=Ef(0,.241-4.905*(mt-2.493)**2),Ct.bote=.173+.728*Ji(mt,3.953,4.476)*(1-Ji(mt,4.71,4.93))}p.forEach(([lt,xt],bt)=>{let Ct=lt.k=(z/.726+bt*.74)%2;lt.golpe=1-Ji(bh(Ct,2-Ct),0,.51),xt.golpe=1-Ji(Vp(Ct-1),0,.51)});for(let{a:lt,d:xt,v:bt,s:Ct,conductor:mt}of M){let Mt=(xt+bt*z)%T.total;T.en(Ct>0?Mt:T.total-Mt,Ct>0?1.25:-1.5,N),lt.position.set(N.x,-.52,N.z),lt.rotation.y=N.r+(Ct>0?0:Ui);for(let wt of lt.userData.ruedas)wt.rotation.x=bt*z/lt.userData.radio;q.copy(lt.userData.asiento).applyQuaternion(lt.quaternion).add(lt.position),mt.x=q.x,mt.y=q.y,mt.z=q.z,mt.r=lt.rotation.y,mt.oculto=Q.position.distanceToSquared(q)>(l===2?30:14)**2}S.paso(z,Q),K||x.forEach($),p.forEach(it),D.instanceMatrix.needsUpdate=C.instanceMatrix.needsUpdate=!0;let ht=E.attributes.position;for(let lt=0;lt<ht.count;lt++){let xt=ht.getX(lt);ht.setZ(lt,nc(xt*2.1-z*4.2)*.078*xt)}ht.needsUpdate=!0,E.computeVertexNormals()}}}var jt={LISO:0,CONCRETO:1,ESTUCO:2,ASFALTO:3,PASTO:4,MADERA:5,LAMINA:6,METAL:7,BLOCK:8,TIERRA:9,PANEL:10,LOSETA:11},W_=new Rn,X_=new bn,q_=new nt,j_=new nt(1,1,1),Y_=new de,Sh=new $t,Z_=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(i=>{let t=i[1]?[1,0,0]:[0,1,0],e=[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];return[i,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,s])=>[i[0]+t[0]*n+e[0]*s,i[1]+t[1]*n+e[1]*s,i[2]+t[2]*n+e[2]*s])]}),nn=class{constructor(t=2){this.nivel=t,this.t=this.n=this.ni=0,this.crece(4096)}crece(t){let e=(n,s)=>(n&&s.set(n),s);this.c=t,this.p=e(this.p,new Float32Array(t*3)),this.nn=e(this.nn,new Int8Array(t*4)),this.k=e(this.k,new Uint16Array(t*3)),this.tt=e(this.tt,new Uint8Array(t)),this.cara=e(this.cara,new Int16Array(t*4)),this.indices=e(this.indices,new Uint32Array(t*2))}cabe(t,e){this.suelto=e===void 0,e??(e=t);let n=Math.max(this.n+t,Math.ceil((this.ni+e)/2));n>this.c&&this.crece(Math.max(this.c*2,n))}de(t){return this.t=t,this}vert(t,e,n,s,r,o,a,c,l){let h=this.n++,m=h*3,d=h*4;this.suelto&&(this.indices[this.ni++]=h),this.p[m]=t,this.p[m+1]=e,this.p[m+2]=n,this.nn[d]=Math.round(s*127),this.nn[d+1]=Math.round(r*127),this.nn[d+2]=Math.round(o*127),this.k[m]=a,this.k[m+1]=c,this.k[m+2]=l,this.tt[h]=this.t}plano(t,e,n,s,r,o){let a=this.n*4,c=Math.round((s?-n*s:r?t:t*o)*1e3),l=Math.round((r?-n*r:e)*1e3);Math.max(Math.abs(c),Math.abs(l))>32767||(this.cara[a]=c,this.cara[a+1]=l,this.cara[a+2]=Math.abs(c),this.cara[a+3]=Math.abs(l))}tinta(t){return Sh.set(t),[Sh.r,Sh.g,Sh.b].map(e=>Math.min(1,Math.max(0,e))*65535)}mete(t,e,n=0,s=0,r=0,o=0,a=0,c=0){t.attributes.normal||t.computeVertexNormals();let l=Y_.compose(q_.set(n,s,r),X_.setFromEuler(W_.set(a,o,c,"YXZ")),j_).elements,h=t.attributes.position,m=t.attributes.normal,d=t.index,u=d?d.count:h.count,[f,x,p]=this.tinta(e),v=this.n;this.cabe(h.count,u);for(let b=0;b<u;b++)this.indices[this.ni++]=v+(d?d.getX(b):b);for(let b=0;b<h.count;b++){let g=h.getX(b),_=h.getY(b),M=h.getZ(b),T=m.getX(b),y=m.getY(b),S=m.getZ(b);t.type==="BoxGeometry"&&this.plano(g,_,M,T,y,S),this.vert(l[0]*g+l[4]*_+l[8]*M+l[12],l[1]*g+l[5]*_+l[9]*M+l[13],l[2]*g+l[6]*_+l[10]*M+l[14],l[0]*T+l[4]*y+l[8]*S,l[1]*T+l[5]*y+l[9]*S,l[2]*T+l[6]*y+l[10]*S,f,x,p)}return this}caja(t,e,n,s,r,o,a,c=0){let l=Math.cos(c),h=Math.sin(c),[m,d,u]=this.tinta(s);this.cabe(24,36);for(let[f,x]of Z_){let p=this.n,v=this.indices;v[this.ni++]=p,v[this.ni++]=p+1,v[this.ni++]=p+2,v[this.ni++]=p,v[this.ni++]=p+2,v[this.ni++]=p+3;for(let b of x){let g=b[0]*t/2,_=b[1]*e/2,M=b[2]*n/2;this.plano(g,_,M,...f),this.vert(r+l*g+h*M,o+_,a-h*g+l*M,l*f[0]+h*f[2],f[1],-h*f[0]+l*f[2],m,d,u)}}return this}cil(t,e,n,s,r,o,a,c=10){return this.mete(new xi(t,e,n,c),s,r,o,a)}bola(t,e,n,s,r,o=1){return this.mete(new ga(t,o),e,n,s,r)}malla(t){if(!this.n)return new Re;let e=new Xe,n=this.n;e.setIndex(new tn(this.indices.slice(0,this.ni),1)),e.setAttribute("aCara",new tn(this.cara.slice(0,4*n),4)),e.setAttribute("position",new tn(this.p.slice(0,n*3),3)),e.setAttribute("normal",new tn(this.nn.slice(0,n*4),4,!0)),e.setAttribute("color",new tn(this.k.slice(0,n*3),3,!0)),e.setAttribute("aTipo",new tn(this.tt.slice(0,n),1));let s=new Ve(e,t);return s.castShadow=s.receiveShadow=!0,this.p=this.nn=this.k=this.tt=this.indices=this.cara=null,s}};function Wp(i){let t=i.attributes.position,e=new Map,n=[],s=[],r=[];if(t.count<40||!i.index||i.attributes.uv||i.attributes.color)return i;let o=new Bn().setFromBufferAttribute(t),a=o.getSize(new nt),c=new nt,l=new nt;for(let u=0;u<t.count;u++){c.fromBufferAttribute(t,u),l.copy(c).sub(o.min).divide(a).multiplyScalar(3.48).round();let f=l.x+l.y*8+l.z*64;e.has(f)||(e.set(f,s.length),s.push({p:new nt,n:0}));let x=e.get(f);s[x].p.add(c),s[x].n++,n.push(x)}let h=i.index.array;for(let u=0;u<h.length;u+=3){let f=n[h[u]],x=n[h[u+1]],p=n[h[u+2]];f!==x&&x!==p&&p!==f&&r.push(f,x,p)}if(!r.length||r.length>h.length*.69)return i;let m=s.flatMap(({p:u,n:f})=>u.multiplyScalar(1/f).toArray()),d=new Xe().setAttribute("position",new me(m,3));return d.setIndex(r),d.computeVertexNormals(),d}function Xp(i){let t=new Map;return i.traverse(e=>{!e.isInstancedMesh||!e.material.isMeshStandardMaterial||e.count<20||t.has(e.geometry)||t.set(e.geometry,Wp(e.geometry))}),t}function qp(i){let t=[],e=new Map,n=new Bn;for(let s of i)s.userData.dentro?.traverse(r=>{if(!r.isMesh)return;let o=r.geometry,a=o.attributes.aCara;if(a)for(let c=3;c<a.array.length;c+=4)a.array[c]=-Math.abs(a.array[c]);if(r.isInstancedMesh){if(!e.has(o))if(a){let c=new Xe,l=[],h=o.index.array;for(let[m,d]of Object.entries(o.attributes))c.setAttribute(m,d);for(let m=0;m<h.length;m+=3)o.attributes.aTipo.getX(h[m])!==jt.METAL&&l.push(h[m],h[m+1],h[m+2]);c.setIndex(l),e.set(o,c)}else e.set(o,Wp(o));r.computeBoundingBox(),t.push([r,s,o,e.get(o)])}});return(s,r)=>{let o=r*s.projectionMatrix.elements[5]*.5;for(let[a,c,l,h]of t){if(!c.userData.dentro.visible)continue;let m=n.copy(a.boundingBox).translate(c.position).distanceToPoint(s.position);a.geometry=m>o*(l.attributes.aTipo?.052:.031)?h:l}}}function jp(i){let t=document.createElement("canvas"),e=i?2048:1024,n=24;t.width=t.height=e;let s=t.getContext("2d",{alpha:!1});s.scale(e/n,e/n),s.lineJoin=s.lineCap="round",s.globalCompositeOperation="lighter";let r=86531,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=(d,u)=>d+o()*(u-d);function c(d,u,f,x){let p=r;for(let v=-1;v<=1;v++)for(let b=-1;b<=1;b++){let g=d+n*b,_=u+n*v;g<-f||_<-f||g>n+f||_>n+f||(r=p,s.save(),s.translate(g,_),x(),s.restore())}}function l(d,u){s.strokeStyle="rgba(255,0,0,"+u+")",s.lineWidth=d,s.stroke()}function h(d,u,f,x){let p=0,v=0,b=u,g=[];s.beginPath(),s.moveTo(0,0);for(let _=0;_<d;){let M=a(.035,.21);_+=M,b+=a(-.56,.56)+.19*(u-b);let T=Math.cos(b)*M,y=Math.sin(b)*M;s.lineTo(p+T*.38+a(-.018,.018),v+y*.38+a(-.018,.018)),p+=T,v+=y,s.lineTo(p,v),!x&&o()<.068&&g.push([p,v,b+(o()<.5?-1:1)*a(.48,1.6)])}l(f*2.9,.14),l(f,a(.68,1));for(let[_,M,T]of g)s.save(),s.translate(_,M),h(a(.21,1.55),T,f*.46,!0),s.restore()}for(let d=0;d<38;d++){let u=a(.7,7.2);c(o()*n,o()*n,u+2,()=>h(u,a(0,6.28),a(.006,.022),!1))}for(let d=0;d<11;d++)c(o()*n,o()*n,5,()=>{let u=a(.36,1.26),f=a(.34,2.6);s.rotate(a(-.26,.26)),s.beginPath();for(let x=0;x<4;x++)for(let p=0;p<16;p++){let v=p/8-1,b=1+a(-.052,.047),g=[v,b,-v,-b][x]*u,_=[-b,v,b,-v][x]*f;s.lineTo(g,_)}s.closePath(),s.fillStyle="rgba(0,255,0,"+a(.38,.97)+")",s.fill(),l(.032,.23),l(.011,.34);for(let x=0;x<3;x++)s.save(),s.translate(u*(o()<.5?1:-1),a(-f,f)),h(a(.15,.6),o()*6.28,.007,!0),s.restore()});for(let d=0;d<68;d++)c(o()*n,o()*n,1.6,()=>{s.rotate(6.28*o()),s.scale(a(.35,1.3),a(.26,1.04));let u=a(.13,.42);for(let f=0;f<28;f++){let x=f<5?a(.065,.25):a(.008,.061),p=f<5?o()*.2:o()*.58,v=p*Math.cos(f*2.4),b=p*Math.sin(f*2.4),g=s.createRadialGradient(v,b,x*.55,v,b,x);g.addColorStop(0,"rgba(0,0,255,"+u+")"),g.addColorStop(1,"rgba(0,0,255,0)"),s.fillStyle=g,s.fillRect(v-x,b-x,2*x,2*x)}});let m=new an(t);return m.wrapS=m.wrapT=xn,m.anisotropy=i?4:1,m.flipY=!1,m}var Rf=[[3.2,.025,0],[3.6,.32,0],[2.4,.26,0],[2.56,.48,0],[2.4,1.1,0],[2.24,.38,0],[2.4,1,.42],[2.4,.15,.29],[2.4,.69,0],[3.2,.95,0],[4.8,.46,.28],[2.4,.46,0],[.84,.85,0]],Yp=Math.PI*2,Mi=i=>i<0?0:i>1?1:i,J_=i=>i-Math.floor(i),Th=i=>Math.abs(J_(i+.5)-.5),Zp=i=>i*i*(3-2*i);function K_(i,t,e,n){let s=new Float32Array((t+1)*(e+1)),r=t+1;for(let h=0;h<e;h++){let m=h*r;for(let d=0;d<t;d++)s[m+d]=n()*2-1;s[m+t]=s[m]}s.copyWithin(e*r,0,r);let o=new Float32Array(i*i),a=new Uint16Array(i),c=new Float32Array(i);for(let h=0;h<i;h++){let m=h*t/i;a[h]=m|0,c[h]=Zp(m-a[h])}let l=new Float32Array(r);for(let h=0;h<i;h++){let m=h*e/i,d=(m|0)*r,u=Zp(m-(m|0));for(let f=0;f<r;f++)l[f]=s[d+f]+u*(s[d+r+f]-s[d+f]);for(let f=0,x=h*i;f<i;f++,x++){let p=a[f];o[x]=l[p]+c[f]*(l[p+1]-l[p])}}return o}function $_(i,t){let e=i*i,n=i-1,s=new Uint8Array(e*14*4),r=new Float32Array(e),o=(g,_=g)=>K_(i,g,_,t),a=o(5),c=o(17),l=o(63),h=o(i>>1),m=o(8,94),d=o(72,5),u=o(9),f=o(12),x=o(156,42),p=new Float32Array(144);for(let g=0;g<p.length;g++)p[g]=t()*2-1;let v=new Float32Array(i),b=new Float32Array(2048);for(let g=0;g<i;g++)v[g]=Math.sin(Yp*16*g/i);for(let g=0;g<2048;g++)b[g]=Math.sin(Yp*g/2048);for(let g=0;g<e;g++){let _=(13*e+g)*4;s[_]=128+Math.floor(67*a[g]+38*c[g]+19*l[g]+3*h[g]),s[_+1]=128+Math.floor(76*d[g]+24*u[g]+18*l[g]+9*h[g]),s[_+2]=128+Math.floor(61*u[g]+43*f[g]+21*h[g]),s[_+3]=128+Math.floor(36*c[g]+54*l[g]+37*h[g])}for(let g=0;g<13;g++){let _=g*e*4,M=Rf[g][0],y=.5*(M/i);for(let R=0,A=0;R<i;R++){let E=R/i;for(let P=0;P<i;P++,A++){let O=P/i,C=a[A],D=c[A],I=l[A],N=h[A],q=f[A],tt=u[A],B=0,Y=0,$=.8,it,K,z,st;switch(g){case 0:Y=.008*D+.006*N,B=.03*N,$=.68+.02*C;break;case 1:{let Q=Mi((-N-.71+.13*I)*4.5);Y=.046*D+.032*I+.045*N+.013*m[A]-.31*Q,B=.135*I+.14*N-.72*Q,$=.81+.056*D+.055*N+.08*Q;break}case 2:z=Mi((-d[A]-.22)*1.8)*Mi(.55+C),Y=.014*D+.016*I+.026*N-.072*z,B=.21*N+.07*I+.04*D,$=.84+.05*N+.032*D;break;case 3:{z=Mi((N+I*.19-.52)*3.6);let Q=Mi((-N-.51+.14*I)*3.7);Y=.034*D+.044*I+.062*N+.21*z-.26*Q,B=.15*N+.09*I+.19*z-.34*Q,$=.89+.045*N-.06*z+.051*Q;break}case 4:z=x[A],st=Mi((C+.42*q-.15)*2),Y=.12*C+.105*D+.095*I+.13*z+.085*N+.13*st,B=.38*z+.26*N+.22*I+.15*D,$=.91+.045*N;break;case 5:{let Q=Mi(1-7*Math.abs(tt)-2*Math.abs(C+.12));K=(E*87+.95*C+.19*D+.064*I+.54*Q)*2048|0,z=b[K&2047],Y=.034*C+.17*m[A]+.076*z+.037*N-.31*Q,B=.16*m[A]+.085*z+.083*N-.22*Q,$=.56+.11*m[A]+.063*z;break}case 6:z=v[P],Y=.025*C+.016*I+.016*N-.025*z,B=.014*N,$=.49+.067*D+.043*N;break;case 7:Y=.018*C+.012*D+.014*N,B=.12*N+.04*I,$=.455+.056*C+.035*N;break;case 8:{let Q=E*12|0,ht=O*6+(Q&1)*.5;st=Math.min(Th(ht)*.4,Th(E*12)*.2),it=Mi((.006+.0018*N+y-st)/(.003+y)),K=p[Q*6+(ht|0)%6],Y=.098*K+.041*D+.043*I+.085*N-(.215+.07*N)*it,B=.18*N+.08*I-.71*it,$=.87+.045*N+.045*it;break}case 9:z=Mi((I+.55*N-.61)*3.6),Y=.13*C+.095*D+.075*I+.08*N+.18*z,B=.22*D+.25*I+.24*N+.56*z,$=.91+.045*N-.15*z;break;case 10:case 11:{let Q=g===10;st=Math.min(Th(O*4),Th(E*4))*M*.25,it=Q?0:Mi((.0034+y-st)/(.002+y)),K=p[(E*4|0)*4+(O*4|0)],Y=(Q?0:.052*K)+.018*C+.023*N+.012*I-.34*it,B=.045*N+.025*I-.88*it,$=(Q?.41:.49+.043*K)+.021*D+.029*N+.32*it;break}case 12:{let Q=Math.imul(A^81763,73244475);Q=Math.imul(Q^Q>>>16,73244475);let ht=(Q>>>0)/2147483648-1;it=Mi((-N-.16*I-.18*ht-.63)*4.7),z=Mi((N+.34*ht-.62)*4),B=.15*ht+.12*N+.21*z-.42*it,Y=.095*ht+.046*N+.22*z-.45*it,$=.58+.21*ht+.18*it;break}}r[A]=B;let ot=_+A*4;s[ot+2]=128+Math.round(127*Math.max(-1,Math.min(1,Y))),s[ot+3]=Math.round(Mi($)*255)}}let S=Rf[g][1]*.5;for(let R=0,A=0;R<i;R++){let E=(R+1&n)*i,P=(R-1&n)*i,O=R*i;for(let C=0;C<i;C++,A++){let D=(r[O+(C-1&n)]-r[O+(C+1&n)])*S,I=(r[P+C]-r[E+C])*S;g===6&&(D-=.46*v[C+(i>>6)&n]);let N=127/Math.sqrt(1+D*D+I*I),q=_+A*4;s[q]=128+Math.round(D*N),s[q+1]=128+Math.round(I*N)}}}return s}var Q_=`
attribute float aTipo;
attribute vec4 aCara;
varying vec4 rlrCara;
varying vec3 rlrPos, rlrNor;
flat varying float rlrTipo;
`,ty=Rf.map(([i,,t])=>`vec2(${i.toFixed(3)},${t.toFixed(3)})`).join(`,
`),ey=`
uniform highp sampler2DArray rlrAtlas;
uniform sampler2D rlrHuellas;
varying vec4 rlrCara;
varying vec3 rlrPos, rlrNor;
flat varying float rlrTipo;
const vec2 rlrParams[13] = vec2[13](${ty});

float rlrHash(vec2 p) {
  vec3 h = fract(p.xyx*vec3(.1031,.1127,.1271));
  h += dot(h,h.yzx+31.32);
  return fract((h.x+h.y)*h.z);
}
float rlrTrazo(float d, float radio, float pixel) {
  return (1.-smoothstep(max(0.,radio-.6*pixel),radio+.6*pixel,d))*min(1.,1.65*radio/pixel);
}
vec2 rlrPend(vec2 rg) {
  vec2 p = (rg * 255. - 128.)/127.;
  return p*inversesqrt(max(.15,1.-dot(p,p)));
}
`,ny=`
int id = clamp(int(rlrTipo+.5),0,11);
vec3 nv = normalize(rlrNor);
bool planta = abs(nv.y)>.71;
bool interior = rlrCara.w<0.;
bool caja = rlrCara.z>0. && rlrCara.w!=0.;
vec2 ejes = planta ? vec2(rlrPos.x,-rlrPos.z*sign(nv.y)) :
    vec2(abs(nv.z)>abs(nv.x)?rlrPos.x*sign(nv.z):-rlrPos.z*sign(nv.x),rlrPos.y);
vec2 medida = abs(rlrCara.zw);
vec2 canto = caja ? max(vec2(0),medida-abs(rlrCara.xy)) : vec2(20.);
if (id==8 && planta) id=1;
vec2 par = rlrParams[id];
// Los tableros y las nervaduras siguen los ejes propios de la pieza.
vec2 metros = caja ? rlrCara.xy + medida : ejes;
if ((id==1 || id==11) && planta)
  metros = mat2(.99656,.082905,-.082905,.99656)*ejes;
if (id==5 && medida.y>medida.x) metros = metros.yx;
vec2 du = dFdx(metros), dv = dFdy(metros);
vec2 ancho = max(abs(du)+abs(dv),vec2(.00018));
float pixel = max(ancho.x,ancho.y);
vec2 fuera = mat2(.775,.633,-.633,.775)*ejes;
vec4 clima = texture(rlrAtlas,vec3(fuera*.042,13.));
vec4 marca = texture(rlrAtlas,vec3(ejes*vec2(.217,.153),13.));
vec2 coord = metros/par.x;
if (id==5) coord += vec2((clima.x-.5)*.06,(marca.x-.5)*.009);
vec4 base = texture(rlrAtlas,vec3(coord,float(id)));
vec4 detalle = texture(rlrAtlas,vec3(fuera*1.19,12.));
float micro = id==3 ? 1.22 : (id==1 || id==8 || id==9) ? .78 : id==2 ? .49 : .17;
float variacion = (base.b-.502)*2. + (detalle.b-.502)*(2.*micro);
float rugoso = base.a+(detalle.a-.58)*micro*.44;
float metalico = par.y;
vec2 relieve = rlrPend(base.rg) + rlrPend(detalle.rg)*micro;
vec3 patina = vec3(1.);
float humedad = (clima.r-.5)*.66+(clima.b-.5)*.36+(marca.r-.5)*.44;
float poro = smoothstep(.45,.8,marca.a);
float distancia = min(canto.x,canto.y);
float escurrido = smoothstep(.54,.92,marca.g+.18*(clima.b-.5));
if (id==1 || id==3) {
  #ifdef USE_MAP
    variacion = .6*variacion+.087*humedad;
    rugoso = .81+.5*(rugoso-.8);
    relieve *= .58;
  #else
    bool asf = id==3;
    variacion += humedad*(asf?.38:.235);
    rugoso += .15*humedad;
    if (planta && nv.y>0. && (asf || !caja)) {
      vec2 ondula = (.10*(clima.rb-.5)+.017*(marca.ba-.5));
      vec2 calle = metros*vec2(.998,1.071);
      vec3 m = texture(rlrHuellas,calle/24.+ondula*.17).rgb;
      vec3 m2 = texture(rlrHuellas,mat2(.051,.021,-.021,.051)*metros-ondula*.05).rgb;
      float cota = cameraPosition.y-dot(vViewPosition,viewMatrix[1].xyz);
      float piso = 1.-smoothstep(.15,2.,cota);
      float aceite = piso*min(1.,m.b*smoothstep(.19,.65,clima.b)+m2.b*.45)*(asf?1.:.55);
      float parche = piso*m.g*(.51+.67*clima.r)*(asf?1.:.28);
      float rota = max(m.r, .5*m2.r*poro);
      if (asf) {
        variacion -= .116;
        patina *= vec3(1.008,.999,.968);
      } else {
        // Pa\xF1os colados y cortes de control con despostillado localizado.
        vec2 modulo = vec2(3.,3.6);
        vec2 q = metros+.0018*(marca.ba-.5);
        vec2 delta = (vec2(.5)-abs(fract(q/modulo)-.5))*modulo;
        float radio = .0045+.009*poro*poro;
        float junta = max(rlrTrazo(delta.x,radio,ancho.x),rlrTrazo(delta.y,radio,ancho.y));
        float t = rlrHash(floor(q/modulo))-.5;
        variacion += (.072*t-.58*junta+.042*(1.-smoothstep(.0,.048,min(delta.x,delta.y))))*mix(.42,1.,piso);
        rugoso += .074*t*piso;
      }
      float uso = .13+.87*piso;
      variacion -= uso*(.59*rota+.213*parche+.54*aceite);
      rugoso -= uso*(.105*parche+.36*aceite-.067*rota);
      patina *= mix(vec3(1.),vec3(.95,.91,.85),aceite*uso);
      relieve *= 1.-.45*aceite;
    }
  #endif
}
if (id==2 || id==8 || (id==1 && !planta) || id==7 || id==10) {
  float absorbe = id==7 ? .38 : id==10 ? .64 : 1.;
  float arriba = caja ? medida.y-rlrCara.y : 1.;
  float abajo = caja ? medida.y+rlrCara.y : 1.;
  float agua = (.15+escurrido)*exp(-max(0.,arriba)*(.84+2.*marca.r));
  float tierra = (.45+marca.a)*exp(-max(0.,abajo)*(5.+10.*clima.b));
  float mancha = (agua*.28+tierra*.153+escurrido*.086)*absorbe;
  if (interior) mancha = .045*tierra;
  if (planta || medida.y<.10) mancha *= .42;
  variacion += absorbe*humedad*.175-mancha;
  rugoso += mancha*.36;
  patina *= vec3(1.,1.-mancha*.13,1.-mancha*.32);
  if (id==10) variacion -= .34*rlrTrazo(distancia,.006,pixel);
}
if (id==5) {
  float v = metros.y/.14;
  float fila = floor(v);
  float u = metros.x/2.85+rlrHash(vec2(fila,12.1));
  float borde = (.5-abs(fract(v)-.5))*.14;
  float textura = rlrHash(vec2(floor(u),fila))-.5;
  float unionV = rlrTrazo(borde,.0025, min(ancho.x,ancho.y));
  float unionU = rlrTrazo((.5-abs(fract(u)-.5))*2.85,.002,ancho.x);
  float junta = max(unionV,unionU);
  float tablas = caja && min(medida.x,medida.y)>.15 ? 1. : 0.;
  variacion += (.24*textura-.70*junta)*tablas+.11*humedad;
  rugoso += .25*tablas*junta;
  patina *= vec3(1.+.07*textura,1.,1.-.115*textura);
}
if (id==6) {
  float oxidacion = exp(-distancia*10.)*(.53+.57*clima.b);
  float picado = smoothstep(.74,1.04,oxidacion+marca.b*.38+poro*.26-.18);
  patina *= mix(vec3(1.),vec3(.48,.204,.078),picado*.86);
  rugoso = mix(rugoso,.83,picado);
  metalico *= 1.-picado;
  variacion += .12*humedad-.13*oxidacion;
}
if (id==4 || id==9) {
  patina *= mix(vec3(1.),vec3(1.20,1.01,.8),smoothstep(.03,.38,variacion+humedad));
  variacion += .27*humedad;
}
vec2 bisel = vec2(0.);
if (caja && id!=5) {
  float radio = id==7 || id==10 ? .0024 : .006;
  bisel = (1.-smoothstep(vec2(0.),vec2(radio)+.45*ancho,canto))
    * min(vec2(1.),vec2(radio)/ancho)*sign(rlrCara.xy);
  relieve += .57*bisel;
}
diffuseColor.rgb *= patina*clamp(1.+variacion,.126,1.58);
`,iy=`
// Gradiente en el plano tangente, v\xE1lido tambi\xE9n para los escritorios instanciados.
vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
vec3 pa = cross(dy,normal), pb = cross(normal,dx);
vec3 tu = pa*du.x+pb*dv.x, tv = pa*du.y+pb*dv.y;
float invLong = inversesqrt(max(1.e-20, max(dot(tu,tu),dot(tv,tv))));
normal = normalize(normal+(tu*relieve.x+tv*relieve.y)*invLong);
`;function Jp({r:i,nivel:t,azar:e}){let n=t===1?256:512,s=new pr($_(n,e),n,n,14);s.name="Campus \xB7 relieve, tono y rugosidad",s.format=Vn,s.type=Dn,s.colorSpace=qi,s.wrapS=s.wrapT=xn,s.magFilter=Je,s.minFilter=Ln,s.generateMipmaps=!0,s.anisotropy=Math.min(t===1?2:4,i.capabilities.getMaxAnisotropy()),s.needsUpdate=!0;let r=jp(t===2);function o(c){c.uniforms.rlrHuellas={value:r},c.uniforms.rlrAtlas={value:s},c.vertexShader=Q_+c.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      rlrPos = position;
      rlrNor = normal;
      rlrTipo = aTipo;
      #ifdef USE_MAP
        rlrCara = vec4(0.);
      #else
        rlrCara = aCara*.001;
      #endif
    `),c.fragmentShader=ey+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+ny).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor * rugoso, 0.055, 1.0);
      `).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor = clamp(metalnessFactor * metalico, 0.0, 1.0);
      `).replace("#include <normal_fragment_maps>",iy)}function a(c={}){let l=new Ke({color:16777215,roughness:1,metalness:1,...c,vertexColors:!0});return l.onBeforeCompile=o,l.customProgramCacheKey=()=>"campus-superficies-r187-v2",l}return{lote:a(),clona:a}}function sy(i,{vida:t,pisos:e,torre:n,nuevo:s},r){let o=new Map,a=new nt,c=a.clone(),l=a.clone(),h=new de,m=new nt;i.updateMatrixWorld(),i.traverse(u=>{if(!u.isMesh||!u.material.depthWrite||u.material.transparent||!(u.castShadow||u.material.userData.u)||u.count>1500)return;let f=u,x=!1;for(;f.parent!==i;)f===f.parent.userData.dentro&&(x=!0),f=f.parent;if(f===t)return;let p=e.indexOf(f),v=p>=0?p+(x?10:0):f===n?-2:f===s?-3:-1;o.has(v)||o.set(v,[]);let b=o.get(v),g=u.geometry,_=g.attributes.position,M=g.index,T=M?M.count:_.count,y=[],S=u.material.alphaTest>0;for(let R=0;R<T;R+=3){let A=M?M.getX(R):R,E=M?M.getX(R+1):R+1,P=M?M.getX(R+2):R+2;a.fromBufferAttribute(_,A),c.fromBufferAttribute(_,E).sub(a),l.fromBufferAttribute(_,P).sub(a),(S?R%24<6:c.cross(l).lengthSq()>.023)&&y.push(A,E,P)}if(y.length)for(let R=0;R<(u.isInstancedMesh?u.count:1);R++){u.isInstancedMesh?(u.getMatrixAt(R,h),h.premultiply(u.matrixWorld)):h.copy(u.matrixWorld),p>=0&&(h.elements[13]-=f.position.y);for(let A of y)m.fromBufferAttribute(_,A).applyMatrix4(h),b.push(m.x,m.y,m.z)}});let d=new Re;for(let[u,f]of o){if(!f.length)continue;let x=new Ma().setAttribute("position",new me(f,3)),p=new Ve(x,r);p.frustumCulled=!1,p.userData.id=u,d.add(p)}return d}var ry=`
uniform highp sampler2DShadow mapas;
uniform vec4 ejes[N*N];
uniform vec3 rejilla;
uniform float pasoY;
uniform int cantidad;
layout(location=0) out vec4 cielo;
layout(location=1) out vec4 suelo;

float visible(vec3 p, int i) {
  vec4 a = ejes[i];
  vec2 q = vec2(dot(p.xz,vec2(a.y,-a.x)), p.y*a.w - a.z*dot(p.xz,a.xy));
  vec2 uv = q/254. + .5;
  if (min(uv.x,uv.y)<.002 || max(uv.x,uv.y)>.998) return 1.;
  float z = .5 - (dot(a.xy,p.xz)*a.w + a.z*p.y + .19) / 340.;
  return texture(mapas, vec3((uv+vec2(i%N,i/N))/float(N), z));
}

void main(){
  vec2 l = gl_FragCoord.xy / rejilla.x;
  float j = floor(l.x) + floor(l.y)*6.;
  float y = -.7 + min(12.,j)*.5 + max(0.,j-12.)*pasoY;
  vec3 p = vec3((fract(l.x)-.5)*rejilla.y, y-10., (fract(l.y)-.5)*rejilla.y);
  vec4 h = vec4(0), b = vec4(0);
  for(int i=0; i<cantidad; ++i) {
    vec4 a = ejes[i];
    h += vec4(1., a.xy*a.w, a.z) * visible(p, i);
  }
  // Integraci\xF3n de coseno truncado hasta grado 1. En el suelo se
  // integra un disco de radio proporcional a la altura del receptor.
  for(int i=0; i<RAYOS; ++i) {
    float v = (float(i)+.5)/float(RAYOS);
    float a = 2.39996323*float(i);
    vec2 u = vec2(cos(a),sin(a))*sqrt(1.-v*v);
    vec2 salto = u * min(max(.65,y+.15)/max(.10,v),18.);
    vec3 q = vec3(p.x+salto.x, -9.71, p.z+salto.y);
    float luz = visible(q,N*N-1);
    b += vec4(1.,u,v) * luz;
  }
  h /= float(cantidad);
  b /= float(RAYOS);
  cielo = vec4(h.x, .5+h.yz*1.7, h.w*1.96);
  suelo = vec4(b.x, .5+b.yz*1.7, b.w*1.96);
}`,Pf=`
uniform sampler2D rCielo, rSuelo, rPrevC, rPrevS;
uniform vec3 rRejilla;
uniform vec3 rTransicion;
struct Campo { vec4 celeste; vec4 solar; };
Campo sondas(sampler2D c, sampler2D s, vec3 p, float paso){
  vec2 xz = (p.xz - vec2(14.,0.)) / rRejilla.y;
  float y = clamp((min(p.y,5.3)+.7)*2. + max(0.,p.y-5.3)/paso,0.,34.999);
  float a = floor(y), b = a+1.;
  vec2 xy = clamp(.5+xz, vec2(rRejilla.z), vec2(1.-rRejilla.z));
  vec2 u = (xy+vec2(mod(a,6.),floor(a/6.))) / 6.;
  vec2 v = (xy+vec2(mod(b,6.),floor(b/6.))) / 6.;
  float f = fract(y);
  vec4 h = mix(texture(c,u),texture(c,v),f);
  vec4 l = mix(texture(s,u),texture(s,v),f);
  float borde = smoothstep(.435,.497,max(abs(xz.x),abs(xz.y)));
  vec4 fuera = vec4(1.,.5,.5,.98);
  return Campo(mix(h,fuera,borde),mix(l,fuera,borde));
}
Campo ambienteLocal(vec3 p, vec3 n){
  vec3 q = p+n*vec3(.64,.47,.64);
  Campo h = sondas(rCielo, rSuelo, q, rTransicion.x);
  if (rTransicion.z < 1.) {
    Campo a = sondas(rPrevC, rPrevS, q, rTransicion.y);
    h.celeste = mix(a.celeste,h.celeste,rTransicion.z);
    h.solar = mix(a.solar,h.solar,rTransicion.z);
  }
  h.celeste.yzw = (h.celeste.yzw-vec3(.5,.5,0.))/vec3(1.7,1.7,1.96);
  h.solar.yzw = (h.solar.yzw-vec3(.5,.5,0.))/vec3(1.7,1.7,1.96);
  return h;
}
`;function Kp(i,t,e,n,s,r){let o=e?8:4,a=e?448:256,c=a*o,l=e?192:112,h=new vn(c,c,{format:Ys,depthTexture:new ii(c,c)});h.depthTexture.compareFunction=Ar,h.depthTexture.minFilter=h.depthTexture.magFilter=Je;let m=new yr,d=Array.from({length:o*o},(A,E)=>{let P=(E+.5)/(o*o-1),O=2.39996322973*E;if(E===o*o-1){let C=Math.hypot(s.x,s.z);return new sn(s.x/C,s.z/C,s.y,C)}return new sn(Math.cos(O),Math.sin(O),P,Math.sqrt(1-P*P))}),u={value:0},f=sy(t,n,new kn({uniforms:{desde:u,ejes:{value:d}},defines:{N:o},colorWrite:!1,side:$e,vertexShader:`
      uniform int desde;
      uniform vec4 ejes[N*N];
      varying vec2 vCorte;
      void main(){
        int i = desde+gl_InstanceID;
        vec4 a = ejes[i];
        vec3 p = (modelMatrix*vec4(position,1.)).xyz-vec3(14,10,0);
        float d = dot(p.xz,a.xy);
        vCorte = vec2(dot(p.xz,vec2(a.y,-a.x)),p.y*a.w-a.z*d)/127.;
        vec2 xy = (vCorte+1.+2.*vec2(i%N,i/N))/float(N)-1.;
        gl_Position = vec4(xy,-(d*a.w+a.z*p.y)/170.,1.);
      }`,fragmentShader:`
      varying vec2 vCorte;
      void main() {
        if (max(abs(vCorte.x),abs(vCorte.y))>1.) discard;
        gl_FragColor = vec4(0.);
      }`})),x=new nt(l,184,.5/l),p={value:.8},v=new nt(.8,.8,1),b=new Ve(new dn(2,2),new kn({uniforms:{mapas:{value:h.depthTexture},ejes:{value:d},rejilla:{value:x},pasoY:p,cantidad:{value:o*o-1}},defines:{N:o,RAYOS:e?20:8},glslVersion:Ba,depthWrite:!1,depthTest:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ry}));b.frustumCulled=!1;let g=()=>new vn(l*6,l*6,{count:2,depthBuffer:!1}),_=g(),M=g(),T=-1,y=0,S=0,R=()=>{r.rCielo.value=_.textures[0],r.rSuelo.value=_.textures[1],r.rPrevC.value=M.textures[0],r.rPrevS.value=M.textures[1]};return Object.assign(r,{rDomo:{value:h.depthTexture},rBaldosa:{value:1/o},rRejilla:{value:x},rTransicion:{value:v},rCielo:{},rSuelo:{},rPrevC:{},rPrevS:{}}),function(E){let P=T===-1,O=E*2+Number(n.nuevo.visible);if(O!==T){T=O,y=S=0,v.z=1,p.value=.8+E*1.65;for(let C of f.children){let D=C.userData.id,I=D%10;C.visible=D===-2?!E:D===-3?n.nuevo.visible:D<10||!!E,D>=0&&(C.position.y=n.pisos[I].userData.y+E*I*8.5)}}if(y<o*o){i.setRenderTarget(h),y===0&&i.clear();let C=P?o*o:Math.min(o*o,y+o);u.value=o*o-C;for(let D of f.children)D.geometry.instanceCount=C-y;i.render(f,m),y=C}return y===o*o&&S<6&&(M.scissorTest=!0,M.scissor.set(0,l*S,l*6,P?l*6:l),i.setRenderTarget(M),i.render(b,m),S+=P?6:1,S===6&&([_,M]=[M,_],v.set(p.value,v.x,P?1:0),R())),v.z=Math.min(1,v.z+.085),S<6||v.z<1}}function oy(i,t,{vida:e,cielo:n},s){let r=new As(256,{type:si,generateMipmaps:!0,minFilter:Ln}),o=new as(.18,900,r);o.position.set(-3,2.43,24.6);let a=new nt;s.rPatio={value:null},s.rCentro={value:o.position},s.rLocal={value:0};let c=0,l=!0;return(h,m)=>(h&&(c=0),m&&!l?(s.rLocal.value=Math.max(0,s.rLocal.value-.12),!0):(c<6&&(e.visible=!1,a.copy(n.position),n.position.copy(o.position),s.rPatio.value=null,s.rLocal.value=0,l?(i.autoClear=!0,o.update(i,t),i.autoClear=!1,c=6):(r.texture.mipmapsAutoUpdate=c===5,i.setRenderTarget(r,c),i.clear(),i.render(t,o.children[c++])),n.position.copy(a),e.visible=!0,c===6&&(s.rPatio.value=r.texture)),c===6&&(s.rLocal.value=l?1:Math.min(1,s.rLocal.value+.16)),l=!1,s.rLocal.value<1))}function ay(i,t,e,{vida:n,pisos:s,torre:r,nuevo:o,coches:a},c,l){let h=e?4096:2048,m=164,d=(S,R)=>{let A=new ii(S,S);return A.compareFunction=Ar,A.minFilter=A.magFilter=Je,new vn(S,S,{format:R,depthTexture:A,minFilter:fn,magFilter:fn})},u=d(h,Li),f=d(e?h:h/2,Ys),x=new nt(10,7,0),p=new br(-82,82,82,-82,0,300);p.position.copy(x).addScaledVector(c,150),p.lookAt(x),p.updateMatrixWorld();let v=new de().makeScale(.5,.5,.5).setPosition(.5,.5,.5).multiply(p.projectionMatrix).multiply(p.matrixWorldInverse);Object.assign(l,{rMatSol:{value:v},rSol:{value:c},rPasoSol:{value:m/h},rFijo:{value:u.depthTexture},rDist:{value:u.texture},rMovil:{value:f.depthTexture}});let b=new Map,g=new $t,_=Xp(n);function M(S,R,A,E=!0,P=null){let O=[];S.traverseVisible(C=>{C.isLOD&&C.update(p)}),S.traverseVisible(C=>{if(!C.isMesh)return;let D=C.material;if(O.push([C,D,C.geometry]),P&&!P.test(C.name)||!D.depthWrite||D.transparent||!(C.castShadow||A||D.userData.u)){C.visible=!1;return}let I=D.alphaTest>0?D.map:null;b.has(I)||b.set(I,new os({map:I,alphaTest:I?D.alphaTest:0,depthPacking:Fa,side:$e})),C.material=D.userData.hondo||b.get(I),A&&_.has(C.geometry)&&(C.geometry=_.get(C.geometry))}),i.setRenderTarget(R),E&&i.clear(),i.render(S,p);for(let[C,D,I]of O)C.material=D,C.geometry=I,C.visible=!0}let T=s.slice(1),y=-1;return function(R,A,E){let P=(A?4:E*2)+Number(o.visible),O=P!==y;if(!O&&!R&&!A)return;y=P;let C=i.getClearAlpha();if(i.getClearColor(g),i.setClearColor(16777215),O){n.visible=!1;let D=r.visible;if(A){r.visible=!1;for(let I of T)I.visible=!1}if(M(t,u,!1),r.visible=D,A)for(let I of T)I.visible=!0;n.visible=!0}if(M(n,f,!0),a&&M(a,f,!0,!1,/^(trafico|movil)/),A)for(let D of T){let I=D.userData.dentro,N=I?.visible;I&&(I.visible=!1),M(D,f,!1,!1),I&&(I.visible=N)}i.setClearColor(g,C)}}function cy(i){let t=[],e=new nt,n=e.clone();i.traverse(a=>{if(!a.isMesh)return;let{aCara:c,normal:l,position:h}=a.geometry.attributes;if(c)for(let m=0;m<h.count;m++)l.getY(m)>-.99||c.getX(m)>-3e3||c.getY(m)>-190||c.getW(m)>220||h.getY(m)<2.8||(e.fromBufferAttribute(h,m).lerp(n.fromBufferAttribute(h,m+2),.5),t.push([e.x,e.y-.039,e.z]))});let s=new Ke({color:14803678,emissive:16774881}),r=new zn(new Mn(1.34,.07,.14),s,t.length),o=new de;return t.forEach((a,c)=>r.setMatrixAt(c,o.makeTranslation(...a))),i.add(r),{puntos:t,mat:s}}function ly({brillo:i,brilloC:t},e,n){let o=new Float32Array(73728),a=[];function c(h,m){let d=h.geometry.attributes.position,u=new nt,f=u.clone();for(let x=0;x+23<d.count;x+=24)u.fromBufferAttribute(d,x),f.fromBufferAttribute(d,x+7),u.lerp(f,.5),!(Math.abs(u.x)>157||Math.abs(u.z)>157)&&a.push([u.x,u.y-.13,u.z,m?112:u.y>14?12:u.y>6?33:26])}c(i,!1),e&&c(t,!0);for(let[h,m,d]of n)a.push([h,m-.21,d,-5.2]);for(let h=0;h<2304;h++){let m=(h%48-23.5)*6,d=(Math.floor(h/48)-23.5)*6,u=[];for(let f of a){let x=(f[0]-m)**2+(f[2]-d)**2;x<(f[3]>80?900:f[3]<0?124:400)&&u.push([x/(f[3]<0?38:f[3]),f])}u.sort((f,x)=>f[0]-x[0]);for(let f=0;f<Math.min(u.length,8);f++)o.set(u[f][1],(h*8+f)*4)}let l=new In(o,384,48,Vn,Kn);return l.needsUpdate=!0,l}function hy(i,t){i.traverse(e=>{if(!e.isInstancedMesh||e.geometry.type!=="CircleGeometry"||!e.material.transparent||!e.material.isMeshBasicMaterial)return;let n=e.material,s=n.onBeforeCompile;n.customProgramCacheKey=()=>"campus-contacto-v1",n.onBeforeCompile=function(r,o){s.call(this,r,o),r.uniforms.rLamparas=t.rLamparas,r.uniforms.rNoche=t.rNoche,r.vertexShader=`
        varying vec2 huella, origenPie;
        uniform float rNoche;
        uniform highp sampler2D rLamparas;
      `+r.vertexShader.replace("#include <begin_vertex>",`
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
      `),r.fragmentShader=`varying vec2 huella, origenPie; uniform float rNoche;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
          float pasos = exp(-dot(origenPie,origenPie)*11.);
          float cola = pow(max(.0,1.-dot(huella,huella)),2.3);
          diffuseColor = vec4(.001,.001,.001,.41*pasos+(.055+.23*rNoche)*cola);
          outgoingLight = diffuseColor.rgb;
          #include <opaque_fragment>
        `)}})}var $p=`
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
  // Correcci\xF3n del plano receptor en todo el disco de la penumbra.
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
`,uy=`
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
// Interreflexi\xF3n del aplanado blanco en los salones expuestos.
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
`,fy=`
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
`;function Qp(i,t,e,n,s){let r={rFase:{value:0},rNoche:{value:0},rAbre:{value:0},rLamparas:{value:null}},o=ay(i,t,e,n,s,r),a=Kp(i,t,e,n,s,r),c=[],l=cy(n.pisos[0]),h=e?oy(i,t,n,r):null;hy(n.vida,r),r.rMaxLuces={value:e?8:4};let m=new WeakSet;function d(p){if(m.has(p)||!p.isMeshStandardMaterial&&!p.userData.hoja)return;if(m.add(p),p.userData.hoja){let _=p.onBeforeCompile;p.customProgramCacheKey=()=>"hoja-luz-"+e,p.onBeforeCompile=function(M,T){_.call(this,M,T),Object.assign(M.uniforms,r),M.fragmentShader=(e?`#define RLR_ALTA
`:"")+`#define RLR_HOJA
`+Pf+$p+M.fragmentShader.replace("hojaAlSol();",fy)},p.needsUpdate=!0;return}let v=p.onBeforeCompile,b=e&&(p.isMeshPhysicalMaterial||!!p.userData.u),g=p.customProgramCacheKey()+(b?"-patio":"");p.customProgramCacheKey=()=>g+"-luz-"+e,p.onBeforeCompile=function(_,M){v.call(this,_,M),Object.assign(_.uniforms,r),_.fragmentShader=(e?`#define RLR_ALTA
`:"")+(b?`#define RLR_REFLEJOS
`:"")+Pf+$p+_.fragmentShader.replace("#include <lights_fragment_maps>","{"+uy+"}")}}let u=[n.vida,n.coches].filter(Boolean),f=new Map,x=()=>{for(let p of u)f.get(p)!==p.children.length&&(f.set(p,p.children.length),p.traverse(v=>{v.isMesh&&d(v.material)}))};return t.traverse(p=>{p.isPointLight&&(p.visible=!1),p.isMesh&&(Array.isArray(p.material)?p.material.forEach(d):d(p.material))}),(p,v,b,g,_,M)=>{x(),r.rNoche.value=Number(b),r.rFase.value=g,r.rAbre.value=_;let T=Number(n.nuevo.visible);l.mat.emissiveIntensity=b?1.55:.035,c[T]||(c[T]=ly(n,!T,l.puntos)),r.rLamparas.value=c[T],o(v,Math.abs(_-M)>.002,M);let y=a(M);return h?.(p,y||Math.abs(_-M)>.002)||y}}var dy=`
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
}`,py=`
vec2 origen;
vec3 tangente(vec3 p, vec2 paso){
  vec3 a = ojo(origen+paso)-p, b = p-ojo(origen-paso);
  return abs(a.z)<abs(b.z)?a:b;
}
void main(){
  // Tomar los tres puntos en centros de texel, incluso con resoluci\xF3n impar.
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
}`,my=`
vec3 luces(vec2 d) {
  vec3 c = texture2D(toma,uvC+px*d).rgb;
  float l = dot(c,vec3(.24,.67,.09));
  return min(c,vec3(6.)) * smoothstep(mix(1.55,.72,noche),mix(3.,1.9,noche),l);
}
void main(){
  gl_FragColor = vec4((luces(vec2(-1,-1))+luces(vec2(-1,1))+
    luces(vec2(1,-1))+luces(vec2(1,1)))*.25,1.);
}`,tm=`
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
`,em=`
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
}`;function nm(i,t){let e=0,n=1;for(;i>0;)n/=t,e+=n*(i%t),i=Math.floor(i/t);return e}function im(i,t,e,n,s){let r=i.getContext(),o=i.extensions.has("EXT_color_buffer_float"),a=o||i.extensions.has("EXT_color_buffer_half_float"),c=(I={})=>new vn(1,1,{type:a?si:Dn,depthBuffer:!1,...I}),l=o&&(!n||(r.getInternalformatParameter(r.RENDERBUFFER,r.R11F_G11F_B10F,r.SAMPLES)||[]).includes(4)),h=c({samples:n?4:0,depthBuffer:!0,depthTexture:n?new ii(1,1):null,...l?{format:Ra,type:Ca}:{}}),m=c({format:Li}),d=c(),u=c(),f={fondo:{value:h.depthTexture},toma:{value:h.texture},cerca:{value:m.texture},px:{value:new Ft},apertura:{value:new Ft},rango:{value:new Ft},haciaSol:{value:new nt},fase:{value:0},noche:{value:0},peso:{value:1},halo:{value:d.texture}},x=new Ve(new dn(2,2));x.frustumCulled=!1;let p=(I,N={})=>new kn({vertexShader:"varying vec2 uvC;void main(){uvC=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:dy+I,uniforms:f,depthWrite:!1,depthTest:!1,toneMapped:!1,...N}),v=n?{CONTACTO:1}:{},b=p(py),g=p(my),_=p(tm+em,{defines:v}),M=p(tm+"void main(){gl_FragColor=vec4(expuesta(),peso);}",{defines:v,transparent:!0,blending:ml,blendSrc:wa,blendDst:Aa}),T=p("vec3 expuesta(){return texture2D(toma,uvC).rgb;}"+em),y=new Ft,S=new de,R=new de,A=n?24:8,E=0;function P(){let{x:I,y:N}=i.getDrawingBufferSize(y);I<1||N<1||(h.setSize(I,N),n&&m.setSize(Math.ceil(I/2),Math.ceil(N/2)),d.setSize(Math.ceil(I/4),Math.ceil(N/4)),u.setSize(I,N),f.px.value.set(1/I,1/N),E=0)}function O(I,N){x.material=I,i.setRenderTarget(N),i.render(x,e)}function C(I,N,q){let tt=e.projectionMatrix,B=tt.elements;S.multiplyMatrices(tt,e.matrixWorldInverse);let Y=S.elements.some((K,z)=>Math.abs(K-R.elements[z])>1e-7);(!I||q||Y)&&(E=0),E||R.copy(S),f.noche.value=Number(N),f.peso.value=1/(E+1),f.fase.value=E*.61803399,f.haciaSol.value.copy(s).transformDirection(e.matrixWorldInverse),f.rango.value.set(B[14]*.5,(B[10]-1)*.5),f.apertura.value.set(1/B[0],1/B[5]);let $=B[8],it=B[9];return E>0&&(B[8]+=(nm(E,2)-.5)*2/y.x,B[9]+=(nm(E,3)-.5)*2/y.y,e.projectionMatrixInverse.copy(tt).invert()),i.setRenderTarget(h),i.clear(),i.render(t,e),E>0&&(B[8]=$,B[9]=it,e.projectionMatrixInverse.copy(tt).invert()),f.toma.value=h.texture,n&&O(b,m),I&&(O(M,u),f.toma.value=u.texture,E=Math.min(A,E+1)),N&&O(g,d),O(I?T:_,null),I&&E<A}function D(){let I=i.getRenderTarget();i.setRenderTarget(h),i.compile(t,e),i.setRenderTarget(I)}return{tam:P,render:C,compila:D,fase:()=>E*.61803399}}var gy=`
  varying vec3 vDir;

  void main() {
    vDir = position;
    vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = p.xyww;
  }
`,xy=`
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
`;function sm({r:i,es:t,cam:e,nivel:n,caja:s}){let r=n===2,o=new nt(-70,83,60).normalize();i.outputColorSpace=qe,i.toneMapping=yi;let a=new ba(16774117,4.7);a.position.copy(o).multiplyScalar(125),t.add(a,a.target);let c=new rs(780,r?48:32,r?24:16);function l(N){let q=new kn({defines:{OCTAVAS:r?5:3},uniforms:{uSol:{value:o.clone()},uNoche:{value:0},uEntorno:{value:N?1:0}},vertexShader:gy,fragmentShader:xy,side:Gn,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!N}),tt=new Ve(c,q);return tt.frustumCulled=!1,tt.renderOrder=1e4,tt.name=N?"Cielo PMREM":"Atm\xF3sfera de Tijuana",tt}let h=l(!1);t.add(h);let m=new mr,d=l(!0);m.add(d);let u=new wo(i),f=i.getRenderTarget(),x=i.toneMapping,p=i.toneMappingExposure;i.toneMapping=yi,i.toneMappingExposure=1;function v(N){d.material.uniforms.uNoche.value=N?1:0;let q=u.fromScene(m,.018,.1,1e3,{size:r?256:128});return q.texture.name=N?"Ambiente nocturno":"Ambiente diurno",q}let b=v(!1),g=v(!0);u.dispose(),d.material.dispose(),m.remove(d),i.setRenderTarget(f),i.toneMapping=x,i.toneMappingExposure=p;let _=new na(14278883,.00135);t.fog=_;let M=im(i,t,e,r,o),T=!1,y,S,R,A,E=!1,P=!1;function O(N){S=N,A=qp(S.pisos),y=Qp(i,t,r,{...S,cielo:h},o),M.compila()}function C(N){i.shadowMap.needsUpdate=!0}function D(N){T=!!N,h.material.uniforms.uNoche.value=Number(T),t.environment=T?g.texture:b.texture,t.environmentIntensity=T?.84:.65,a.color.setHex(T?11255787:16774374),a.intensity=T?.105:4.7,_.color.setHex(T?2368819:13555165),_.density=T?.0019:.00123,C(!0)}function I(N=!1,q=0,tt=0){e.getWorldPosition(h.position),A(e,i.domElement.height);let B=i.shadowMap.needsUpdate,Y=S.canchas.material.map,$=B||Y!==R||E!==N;i.shadowMap.needsUpdate=!1,R=Y,E=N;let it=i.autoClear,K=i.info.autoReset;K&&i.info.reset(),i.info.autoReset=i.autoClear=!1;let z=y(B,!N||$,T,N?M.fase():0,q,tt),st=M.render(N,T,$||z||P);return P=z,i.autoClear=it,i.info.autoReset=K,z||st}return D(!1),M.tam(),{sol:a,noche:D,tam:M.tam,render:I,sombra:C,prepara:O}}var sc=new nt;function Fi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;sc.copy(t),sc[n]=0,sc.normalize();let l=.5*o/(o+a),h=1-sc.angleTo(i)/c;return Math.sign(sc[e])===1?h*l:a/(o+a)+l+l*(1-h)}var wh=class i extends Mn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new nt,l=new nt,h=new nt(t,e,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=m.length/6,x=new nt,p=.5/o;for(let v=0,b=0;v<m.length;v+=3,b+=2)switch(c.fromArray(m,v),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),m[v+0]=h.x*Math.sign(c.x)+l.x*r,m[v+1]=h.y*Math.sign(c.y)+l.y*r,m[v+2]=h.z*Math.sign(c.z)+l.z*r,d[v+0]=l.x,d[v+1]=l.y,d[v+2]=l.z,Math.floor(v/f)){case 0:x.set(1,0,0),u[b+0]=Fi(x,l,"z","y",r,n),u[b+1]=1-Fi(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),u[b+0]=1-Fi(x,l,"z","y",r,n),u[b+1]=1-Fi(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),u[b+0]=1-Fi(x,l,"x","z",r,t),u[b+1]=Fi(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),u[b+0]=1-Fi(x,l,"x","z",r,t),u[b+1]=1-Fi(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),u[b+0]=1-Fi(x,l,"x","y",r,t),u[b+1]=1-Fi(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),u[b+0]=Fi(x,l,"x","y",r,t),u[b+1]=1-Fi(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ge=Math.PI,ir=2*ge,vy=ge/180,ce=5264985,Be=2567216,ai=15000538,pe=10857389,_y=9989448,nr=6309435,rm=2643338,Oo=2435114,fs=(i,t,e)=>new nt(i,t,e),yy=fs(0,1,0),re=[-1,1],If=new Map;function Lf(i){i.nivel===2&&(i.zonas={})}function Si(i,t,e,n,...s){var c;if(!i.zonas)return i;let r=Math.floor((e+6)/22)+","+Math.floor((n+5)/22),[o,a]=(c=i.zonas)[r]??(c[r]=[new nn,new nn(1)]);return t(a,e,n,...s),o}function fi(i,t,e){var s;if(i.nivel===1)return null;let n=Math.floor(t/17)+":"+Math.floor(e/17);return i.extras??(i.extras={}),(s=i.extras)[n]??(s[n]=new nn)}function Br(i,t,e){for(let[n,s]of Object.values(i.zonas||{})){let r=n.malla(e),o=s.malla(e),a=new Ri,c=new Re().add(r),l=new Re().add(o);Br(n,c,e),r.geometry.computeBoundingSphere();let{center:h,radius:m}=r.geometry.boundingSphere;for(let d of[c,l])d.position.copy(h).negate();a.position.copy(h),a.addLevel(c,0),a.addLevel(l,31+m,.08),o.userData.sinAO=!0,t.add(a)}for(let n of Object.values(i.extras||{})){if(!n.n)continue;let s=n.malla(e),r=new Ri;s.geometry.computeBoundingSphere();let{center:o,radius:a}=s.geometry.boundingSphere;r.position.copy(o),s.position.copy(o).negate(),s.castShadow=!1,s.userData.sinAO=!0,r.addLevel(new Re().add(s),0),r.addLevel(new Re,a+26),t.add(r)}}function ue(i,t,e,n=0,s=0){let r=Math.cos(n),o=Math.sin(n),a=i.nivel===1,c=(_,M,T)=>[t+r*_+o*T,s+M,e-o*_+r*T];function l(_,M,T=0,y=0,S=0,R=0,A=0,E=0){(R||A||E)&&_.applyMatrix4(new de().makeRotationFromEuler(new Rn(R,E,A,"YXZ"))),i.mete(_,M,...c(T,y,S),n)}function h(_,M,T,y,S,R,A,E=0,P=0,O=0){!E&&!P?i.caja(_,M,T,y,...c(S,R,A),n+O):l(new Mn(_,M,T),y,S,R,A,E,P,O)}function m(_,M,T,y,S,R,A,E=.006,P=0,O=0){if(a)return h(_,M,T,y,S,R,A,P,O);let C=[_,M,T,E].join();If.has(C)||If.set(C,new wh(_,M,T,1,E)),i.mete(If.get(C),y,...c(S,R,A),n,P,O)}function d(_,M,T,y,S,R,A=_,E=8,P=0){l(new xi(_,A,M,a?Math.max(5,Math.ceil(E*.65)):E),T,y,S,R,P)}function u(_,M,T,y,S=6,R=T){let A=fs(..._),E=fs(...M),P=E.clone().sub(A),O=P.length();if(O<1e-6)return;let C=new xi(R,T,O,a?4:S,1,!0);C.applyQuaternion(new bn().setFromUnitVectors(yy,P.normalize())),l(C,y,...A.lerp(E,.5).toArray())}function f(_,M,T,y=6){for(let S=1;S<_.length;S++)u(_[S-1],_[S],M,T,y)}function x(_,M,T,y,S,R,A=0,E=0,P=20){l(new Vs(_,M,a?3:5,a?Math.ceil(P*.65):P),T,y,S,R,A,0,E)}function p(_,M,T){let y=new Xe;y.setAttribute("position",new me(_.flat(),3)),y.setIndex(M),y.computeVertexNormals(),l(y,T)}function v(_,M,T,y,S,R=[1,1,1,1],A=!1){let E=[_,M,T,y].map(C=>c(...C)),P=i.tinta(S),O=fs(...E[1]).sub(fs(...E[0])).cross(fs(...E[2]).sub(fs(...E[0]))).normalize();i.cabe(A?12:6);for(let C of A?[1,-1]:[1])for(let D of C>0?[0,1,2,2,3,0]:[0,2,1,2,0,3]){let I=R[D];i.vert(...E[D],O.x*C,O.y*C,O.z*C,P[0]*I,P[1]*I,P[2]*I)}}function b(_,M,T,y,S){v(_,M,T,y,S,void 0,!0)}let g=_=>i.de(_);return g(jt.METAL),{geo:l,caja:h,bisel:m,cil:d,tubo:u,linea:f,aro:x,caras:p,cara:v,lamina:b,de:g,pos:c,bajo:a}}function Fo(i,t=10){let e=[],n=[];for(let[o,a,c,l=0]of i)for(let h=0;h<t;h++){let m=h*ir/t;e.push(a*Math.cos(m),o,l+c*Math.sin(m))}for(let o=1;o<i.length;o++)for(let a=0;a<t;a++){let c=(o-1)*t+a,l=(o-1)*t+(a+1)%t;n.push(c,c+t,l,l,c+t,l+t)}let s=(i.length-1)*t;for(let o=1;o<t-1;o++)n.push(0,o,o+1,s,s+o+1,s+o);let r=new Xe;return r.setAttribute("position",new me(e,3)),r.setIndex(n),r.computeVertexNormals(),r}function Ah(i,t,e,n,s,r,o,a=.112){let{p:c,uv:l,i:h}=i.red??(i.red={p:[],uv:[],i:[]}),m=c.length/3;for(let d=0;d<=n;d++)for(let u=0;u<=e;u++){let f=u/e,x=d/n;if(c.push(...t(...o(f,x))),l.push(f*Math.round(s/a),x*Math.round(r/a)),u&&d){let p=m+d*(e+1)+u;h.push(p-e-2,p-e-1,p,p,p-1,p-e-2)}}}function am(i,t,e,n,s,r,o){let a=new de().makeRotationY(o);(i.acrilico??(i.acrilico=[])).push(a.scale(fs(t,e,1)).setPosition(n,s,r))}function Df(i,t){let e=new Xe;if(i.red){let{p:n,uv:s,i:r}=i.red;e.setAttribute("position",new me(n,3)),e.setAttribute("uv",new me(s,2)),e.setIndex(r),e.computeVertexNormals();let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,64,64),a.fillStyle="#fff",a.fillRect(0,30.6,64,2.8),a.fillRect(30.6,0,2.8,64),a.beginPath(),a.arc(32,32,3.63,0,ir),a.fill();let c=new an(o);c.wrapS=c.wrapT=xn,c.anisotropy=4;let l=new Ke({color:15657693,alphaMap:c,side:$e,transparent:!0,depthWrite:!1,roughness:.78});l.forceSinglePass=!0;let h=new Ve(e,l);h.receiveShadow=!0,t.add(h)}if(i.acrilico){let n=new Ke({color:10010566,opacity:.32,transparent:!0,depthWrite:!1,side:$e,metalness:.23,roughness:.17,envMapIntensity:1.48});n.forceSinglePass=!0;let s=new zn(new dn,n,i.acrilico.length);i.acrilico.forEach((r,o)=>s.setMatrixAt(o,r)),t.add(s)}}function cm(i,t,e,n,s,r=.1){let o=(n<0?ge:0)-.083,{caja:a,bisel:c,cil:l,tubo:h,linea:m,aro:d,de:u,bajo:f,pos:x}=ue(i,t,e,o,r),p=7633530,v=14044448,b=15921385;if(s){c(1.05,.32,1.65,3423302,0,.24,-1.38,.045),c(.98,.07,1.54,5857896,0,.435,-1.38,.021);for(let M of re)for(let T of[-1.98,-.76])h([M*.43,.105,T],[M*.53,.105,T],.105,Oo,9),h([M*.42,.105,T],[M*.54,.105,T],.046,ce,7);h([0,.35,-1.45],[0,3.45,-.34],.095,p,8),h([0,.42,-1.43],[0,1.98,-.87],.155,3493479,8);for(let M of re)h([M*.4,.38,-1.98],[0,2.36,-.72],.035,p);h([0,3.43,-.54],[0,3.43,-.07],.069,ce)}else{m([[0,0,-1.224],[0,2.82,-1.224],[0,3.13,-1.17],[0,3.34,-1.02],[0,3.44,-.8],[0,3.44,-.08]],.084,p,10),l(.138,.112,ce,0,.056,-1.224),a(.384,.035,.363,p,0,.018,-1.224);let M=(S,R)=>.03+2.058*R,T=S=>Math.sin(S*ge),y=(S,R)=>-1.08+.25*R-.087*T(R)-.053*T(S);for(let S of re){m([[S*1.5,0,-.11],[S*1.5,2.1,-.11],[S*1.5,2.1,-.83],[S*1.5,.04,-1.08],[S*1.5,.04,-.11]],.039,ai,9),Ah(i,x,5,6,1,2.1,(R,A)=>[S*(1.5+.043*T(R)*T(A)),M(R,A),-.11+R*(y(0,A)+.11)]),h([S*1.5,1.6,-.11],[S*1.5,2.1,-.63],.019,p);for(let R of[-.11,-.83])l(.043,.079,ai,S*1.5,2.1,R,.043,10);for(let R of[.245,.878,1.538])l(.043,.132,3427676,S*1.5,R,-.11)}h([-1.5,2.1,-.11],[1.5,2.1,-.11],.042,ai,9),h([-1.5,2.1,-.83],[1.5,2.1,-.83],.025,p),h([-1.5,.04,-1.08],[1.5,.04,-1.08],.028,ai),Ah(i,x,12,9,3,2.1,(S,R)=>[3*S-1.5,M(S,R)-.017*T(S),y(S,R)]),Ah(i,x,12,3,3,.73,(S,R)=>[3*S-1.5,2.09-.069*T(S)*T(R),-.11+R*(y(S,1)+.11)])}am(i,1.77,1.03,...x(0,3.425,-.008),o);for(let M of re)if(h([0,3.43,-.62],[M*.612,3.45,-.086],.032,p),h([0,3.43,-.47],[M*.27,3.04,-.086],.021,p),a(.043,1.07,.071,p,M*.886,3.425,-.033),a(1.81,.04,.071,p,0,3.425+M*.51,-.033),a(.046,1,.016,b,M*.841,3.425,.003),a(1.716,.045,.016,b,0,3.425+M*.465,.003),a(.041,.45,.014,b,M*.295,3.275,.005),a(.631,.041,.014,b,0,3.275+M*.225,.005),a(.075,.788,.078,ce,M*.607,3.375,-.067),!f)for(let T of[3.03,3.714])l(.022,.081,pe,M*.61,T,-.01,.022,8,ge/2);a(1.42,.071,.069,p,0,3.425,-.105),u(jt.LISO),c(1.864,.085,.11,2241608,0,2.92,-.029,.018),u(jt.METAL),a(.188,.161,.15,v,0,3,.081);for(let M of re)h([M*.055,2.95,.08],[M*.13,3.048,.2],.012,v);d(.225,.011,v,0,3.05,.38,ge/2,0,32);let g=f?8:12,_=(M,T)=>{let y=(M+.5*(T%2))*ir/g,S=[.222,.183,.156,.132,.134,.129][T];return[Math.cos(y)*S,3.041-T*.082,Math.sin(y)*S+.38+.009*T]};u(jt.LISO);for(let M=0;M<g;M++){f||l(.011,.022,v,..._(M,0));for(let T=0;T<5;T+=f?2:1)for(let y of[0,T%2?1:-1])h(_(M,T),_(M+y,Math.min(T+(f?2:1),5)),.0042,ai,3)}d(.129,.0045,ai,0,2.631,.425,ge/2,0,g)}function rc(i,t,e,n=0,s=0){i=Si(i,rc,t,e,n,s);let{caja:r,bisel:o,linea:a,tubo:c,de:l,bajo:h}=ue(i,t,e,n,s),m=!h&&ue(fi(i,t,e),t,e,n,s);for(let d of re){let u=d*.76;a([[u,.035,.235],[u,.395,.15],[u,.405,-.18],[u,.035,-.24]],.034,Be),a([[u,.39,.225],[u,.39,-.205],[u,.895,-.31]],.028,Be),a([[u,.41,.175],[u,.63,.145],[u,.655,-.24]],.021,Be);for(let f of[-.23,.23])r(.14,.025,.112,Be,u,.013,f),m&&m.cil(.013,.017,pe,u+d*.056,.034,f,.013,6);if(m){for(let f=0;f<4;f++)m.cil(.0094,.004,8485227,u,.462,-.171+f*.114);for(let f=0;f<3;f++)m.cil(.01,.009,pe,u,.57+f*.128,-.199-f*.026,.01,8,ge/2);for(let f of[.145,-.24])m.cil(.023,.014,Be,u,.649,f)}}c([-.78,.29,0],[.78,.29,0],.024,ce),l(jt.MADERA);for(let d=0;d<4;d++)o(2,.042,.104,[9726022,10516561,9528389,10055243][d],0,.44,-.171+d*.114);for(let d=0;d<3;d++)o(2,.11,.039,d===1?9462595:_y,0,.57+d*.128,-.22-d*.026,.006,-.2)}function Eh(i,t,e,n=0,s=0){i=Si(i,Eh,t,e,n,s);let{bisel:r,caja:o,tubo:a,de:c,bajo:l}=ue(i,t,e,n,s),h=!l&&ue(fi(i,t,e),t,e,n,s);for(let d of re){let u=d*.688;o(.058,.058,1.54,ce,u,.381,0),o(.061,.048,.734,ce,u,.69,0),a([u,.378,0],[d*.247,.681,0],.021,ce);for(let f of re)o(.062,.822,.061,ce,u,.363,f*.404,-f*.601),o(.161,.026,.126,3685696,u,.014,f*.63),h&&(h.cil(.015,.018,pe,u+d*.058,.034,f*.639,.015,6),h.tubo([u,.381,f*.387],[u+d*.047,.381,f*.387],.016,pe))}o(1.418,.051,.049,Be,0,.655,0);let m=(d,u,f)=>{if(c(jt.MADERA),r(1.94,.046,.137,f,0,u-.023,d,.007),h)for(let x of re)h.cil(.011,.004,8681058,x*.688,u+.001,d,.011,8),h.caja(.012,.001,.003,Be,x*.688,u+.003,d)};for(let d=0;d<5;d++)m((d-2)*.15,.76,[9721140,10248256,9064756,10248765,9657147][d]);for(let d of re)m(d*.566,.45,9261108),m(d*.716,.45,10444864)}function Ch(i,t,e,n,s,r=0,o=0){i=Si(i,Ch,t,e,n,s,r,o);let{caja:a,de:c,bajo:l}=ue(i,t,e,r,o),h=.065,m=2.85,d=Math.max(1,Math.ceil((n-.5)/4.5));for(let u=0;u<=d;u++){let f=(n-.52)*(u/d-.5);for(let x of re){let p=x*(s/2-.25),v=m-p*Math.tan(h);if(a(.087,v,.087,nr,f,v/2,p),a(.18,.055,.18,ce,f,.028,p),a(.094,.161,.094,4405810,f,.109,p),a(.058,.736,.058,nr,f,v-.258,p-x*.253,x*.793),!l){let b=ue(fi(i,t,e),t,e,r,o);for(let g of re)b.cil(.013,.015,pe,f+.064*g,.061,p+x*.06,.013,6);b.caja(.009,.247,.12,ce,f+.045,v-.1,p);for(let g of[.049,.168])b.tubo([f-.054,v-g,p],[f+.054,v-g,p],.012,pe)}}a(.068,.135,s-.12,nr,f,m,0,h)}for(let u of[-1,0,1]){let f=u*(s/2-.1);a(n,.1,.065,nr,0,m+.08-f*Math.tan(h),f)}c(jt.LAMINA),a(n,.068,s/Math.cos(h),12102816,0,m+.164,0,h),c(jt.METAL);for(let u of re)a(n,.12,.045,7689544,0,m+.146-u*s*.5*Math.tan(h),u*s*.5),a(.055,.121,s+.042,nr,u*n*.5,m+.146,0,h);if(!l)for(let u=-n/2+.45;u<n/2;u+=.45)a(.018,.021,s,10655628,u,m+.204,0,h)}function Nf(i,t,e,n=0,s=0){i=Si(i,Nf,t,e,n,s);let{caja:r,bisel:o,tubo:a,linea:c,cil:l,lamina:h,de:m,bajo:d}=ue(i,t,e,n,s),u=4739931,f=11766368,x=9128252;for(let b of re)for(let g of re){o(.103,2.798,.103,u,b*.61,1.399,g*.59),l(.087,.124,Be,b*.61,.062,g*.59,.112);for(let _ of[1.32,2.19,2.61])l(.017,.033,pe,b*.61,_,g*.644,.017,6,ge/2);c([[b*.61,1.36,g*.421],[b*.61,1.82,g*.406],[b*.61,1.89,g*.505],[b*.61,1.89,g*.59]],.016,14722114)}m(jt.MADERA),r(1.32,.115,1.28,8807236,0,1.32,0);for(let b=0;b<8;b++)for(let g of re)r(.141,.72,.038,b%3===0?10911317:f,(b-3.5)*.149,1.765,g*.59);for(let b of re)r(1.31,.075,.076,u,0,2.16,b*.59),r(1.617,.094,.072,u,0,2.665,b*.618),b===1&&r(.067,.056,1.59,6765618,0,3.106,0),h([0,3.12,-.78],[b*.82,2.65,-.78],[b*.82,2.65,.78],[0,3.12,.78],x),r(.065,.09,1.59,6898234,b*.81,2.65,0);m(jt.METAL);for(let b of re)a([.61,1.36,b*.37],[1.52,.04,b*.37],.038,u);for(let b=0;b<6;b++)o(.146,.051,.75,10057299,.7+b*.14,1.21-b*.202,0);for(let b of re)c([[.61,1.97,b*.438],[.808,1.91,b*.438],[1.45,.941,b*.438],[1.45,.22,b*.378]],.023,u),a([-2.946,0,b*.211],[-2.946,.214,b*.211],.032,u);let p=d?9:16,v=b=>[-.54-2.8*b,1.39-1.21*(.5-.5*Math.cos(ge*b))+.065*Math.sin(4*ge*b)];m(jt.LISO);for(let b=0;b<p;b++){let[g,_]=v(b/p),[M,T]=v((b+1)/p);h([g,_,-.34],[M,T,-.34],[M,T,.34],[g,_,.34],rm);for(let y of re)h([g,_,y*.34],[M,T,y*.34],[M,T+.155,y*.37],[g,_+.155,y*.37],2312312),a([g,_+.15,y*.37],[M,T+.15,y*.37],.035,rm)}m(jt.METAL),a([.53,2.43,.59],[3.34,2.43,.59],.06,u);for(let b of re)a([3.15,2.44,.59],[3.32,.025,.59+b*1.05],.048,u);a([3.25,1.05,-.015],[3.25,1.05,1.195],.025,u);for(let b of[1.936,2.689]){for(let g of re)a([b+g*.26,2.42,.59],[b+g*.22,.53,.59],.009,pe,4),a([b+g*.263,2.43,.59],[b+g*.258,2.333,.59],.024,Be),a([b+g*.235,1.24,.59],[b+g*.22,.548,.59],.014,14525240);o(.47,.052,.22,13935417,b,.51,.59,.024)}}function lm(i,t,e,n=0,s=0){let{caja:r,bisel:o,tubo:a,aro:c,de:l,pos:h,bajo:m}=ue(i,t,e,n,s);for(let d of re){l(jt.LISO),o(1.525,.046,1.367,2642804,0,.737,d*.6865,.005),r(1.513,.019,1.356,2308682,0,.708,d*.6865),r(.02,.004,2.74,ai,d*.751,.762,0),r(1.525,.004,.02,ai,0,.762,d*1.36),l(jt.METAL),r(.036,.06,2.65,Be,d*.72,.685,0);for(let u of re)r(.046,.62,.046,ce,d*.605,.375,u*.955),c(.042,.015,Oo,d*.605,.056,u*.955,0,ge/2,10),a([d*.541,.056,u*.955],[d*.667,.056,u*.955],.023,ce),r(.062,.087,.043,Be,d*.605,.109,u*.955),a([d*.605,.22,u*.955],[d*.605,.69,u*.35],.016,ce);if(r(1.23,.035,.035,ce,0,.235,d*.955),r(.018,.195,.02,Be,d*.86,.817,0),r(.148,.037,.059,ce,d*.8,.712,0),r(.058,.16,.063,2106672,d*.611,.615,d*.954),!m){let u=ue(fi(i,t,e),t,e,n,s);u.cil(.012,.135,pe,d*.767,.696,0),u.caja(.072,.012,.016,ce,d*.767,.635,0),u.caja(.029,.081,.038,Be,d*.857,.814,0);for(let f of re)u.caja(.016,.069,.108,Be,d*.757,.69,f*1.263),u.tubo([d*.58,.609,f*.955],[d*.659,.609,f*.955],.013,pe)}}r(.006,.004,2.74,ai,0,.762,0),l(jt.LISO),Ah(i,h,8,2,1.724,.151,(d,u)=>[(d-.5)*1.724,.764+.15*u-.005*Math.sin(ge*d),0],.012);for(let d=0;d<8;d++){let u=f=>[(f-4)*.2155,.914-.005*Math.sin(ge*f/8),0];a(u(d),u(d+1),.006,ai,4)}}function Uf(i,t,e,n=0,s=0,r=5467254){i=Si(i,Uf,t,e,n,s,r);let{tubo:o,linea:a,aro:c,geo:l,bajo:h}=ue(i,t,e,n,s);for(let f of re){c(.325,.023,Oo,0,.35,f*.536,0,ge/2,24),c(.3,.009,pe,0,.35,f*.536,0,ge/2,20);let x=h?3:6;for(let p=0;p<x;p++){let v=p*ge/x,b=.3*Math.cos(v),g=.3*Math.sin(v);o([0,.35-b,f*.536-g],[0,.35+b,f*.536+g],.003,pe,3)}o([-.067,.35,f*.536],[.067,.35,f*.536],.018,ce)}let m=[0,.315,-.075],d=[0,.815,-.23],u=[0,.79,.355];a([m,d,u,[0,.655,.405],m],.021,r);for(let f of re)a([m,[f*.046,.35,-.536],d],.012,r),o([f*.042,.35,.536],[0,.68,.4],.014,r);a([u,[0,.975,.305],[0,1.025,.385]],.014,pe),o([-.285,1.025,.385],[.285,1.025,.385],.016,Be),o(d,[0,.942,-.265],.017,pe),l(Fo([[-.025,.066,.095],[.01,.085,.135],[.027,.06,.105]],8),Oo,0,.95,-.265),c(.084,.012,ce,.052,.315,-.075,0,ge/2,12),o([-.1,.315,-.075],[.1,.315,-.075],.014,ce);for(let f of re)o([f*.179,1.025,.385],[f*.295,1.025,.385],.023,Oo,8),o([f*.071,.315,-.075],[f*.089,.315+f*.148,-.075],.013,ce);if(!h){let f=ue(fi(i,t,e),t,e,n,s),x=.315;for(let p of re){f.caja(.092,.025,.067,Be,p*.123,x+p*.148,-.075),f.caja(.071,.011,.008,13994794,p*.123,x+p*.148,-.039),f.tubo([.058,x+p*.082,-.075],[.057,.35+p*.038,-.536],.005,ce,4),f.tubo([p*.17,1.024,.39],[p*.253,1.016,.444],.01,pe,5),f.linea([[p*.169,1.024,.39],[p*.111,.843,.487],[p*.05,.791,.421],[p*.04,.658,.447]],.004,Be,4);for(let v=0;v<6;v++){let b=(v+.5)*ge/6,g=.3*Math.cos(b),_=.3*Math.sin(b);f.tubo([0,.35-g,p*.536-_],[0,.35+g,p*.536+_],.002,pe,3)}}f.aro(.037,.007,ce,.058,.35,-.536,0,ge/2,10),f.caja(.054,.044,.024,13184803,0,.877,-.288),f.tubo([0,.96,.296],[0,.96,.377],.018,ce),f.caja(.067,.04,.05,14799786,0,.959,.378);for(let p of re)f.tubo([p*.294,1.025,.385],[p*.301,1.025,.385],.024,ce),f.caja(.012,.04,.073,12943913,0,.207,p*.697,.713*p)}}function Ff(i,t,e,n,s=0,r=0){i=Si(i,Ff,t,e,n,s,r);let{linea:o,tubo:a,geo:c,bajo:l}=ue(i,t,e,s,r),h=n*.63;for(let m of re)a([-h/2,.045,m*.27],[h/2,.045,m*.27],.029,ce);for(let m=0;m<=n;m++){let d=m*.63-h/2;if(l)o([[d,.04,-.27],[d,.69,-.27],[d,.78,-.18],[d,.78,.18],[d,.69,.27],[d,.04,.27]],.026,pe);else{a([d,.78,-.17],[d,.78,.17],.026,pe,8);for(let u of re)a([d,.04,u*.27],[d,.68,u*.27],.026,pe,8),c(new Vs(.1,.026,6,6,ge/2),pe,d,.68,u*.17,0,0,-u*ge/2)}}}function Of(i,t,e,n=0,s=0,r=4.4){i=Si(i,Of,t,e,n,s,r);let{cil:o,linea:a,caja:c,bisel:l,pos:h,bajo:m}=ue(i,t,e,n,s);if(o(.105,.31,ce,0,.155,0,.14),o(.046,r-.25,4541520,0,(r+.25)/2,0,.08),a([[0,r-.28,0],[0,r-.04,.15],[0,r,.54]],.033,ce),l(.286,.096,.564,4540747,0,r,.66,.024),l(.235,.026,.445,15263189,0,r-.059,.67,.011),o(.168,.045,6119521,0,.032,0,.172,12),o(.108,.042,Be,0,.32,0),c(.083,.21,.025,3423038,0,.683,.068),!m){let d=ue(fi(i,t,e),t,e,n,s);for(let u of re){for(let f of re)d.cil(.017,.026,pe,u*.098,.066,f*.103,.017,6);d.caja(.194,.017,.021,ce,0,r+.047,.64+u*.116)}d.cil(.017,.017,pe,0,.762,.082,.017,6,ge/2)}return h(0,r-.075,.67)}function hm(i,t,e,n=0,s=0,r=7){let{cil:o,caja:a,bisel:c,tubo:l,pos:h,bajo:m}=ue(i,t,e,n,s);o(.14,.34,ce,0,.17,0,.18),o(.065,r-.15,ce,0,(r+.15)/2,0,.113,10),a(1.26,.08,.085,Be,0,r-.14,0);for(let d of re){c(.52,.37,.125,3554881,d*.325,r,.1,.02,.58),a(.46,.31,.017,14475481,d*.325,r-.04,.161,.58);for(let u=-1;u<=1;u++)a(.012,.31,.07,Be,d*.325+u*.13,r+.045,.023,.58)}if(!m){let d=ue(fi(i,t,e),t,e,n,s);for(let u of[-.325,.325]){for(let f of re)d.caja(.024,.21,.042,ce,u+f*.273,r-.059,.08,.23),d.tubo([u+f*.246,r,.096],[u+f*.31,r,.096],.018,pe);for(let f=-2;f<=2;f++)d.caja(.008,.291,.008,9277840,u+f*.086,r-.046,.174,.58);d.linea([[u,r-.087,.016],[u*.65,r-.274,-.08],[0,r-.233,-.078]],.012,Be)}}o(.229,.093,9539203,0,.046,0,.246,10);for(let d of re)for(let u of re)o(.018,.071,pe,d*.135,.102,u*.135);return h(0,r-.046,.169)}function Bf(i,t,e,n=0){i=Si(i,Bf,t,e,n);let{cil:s,caja:r,bisel:o,aro:a,de:c,geo:l,bajo:h}=ue(i,t,e,0,n);o(1.08,.047,.535,ce,0,.029,0,.014);for(let m of re){let d=m*.265,u=m<0?3762006:3168114;s(.198,.067,Be,d,.077,0,.192,12),s(.22,.621,u,d,.411,0,.19,16),s(.232,.067,Be,d,.718,0,.229,16),s(.184,.018,1186075,d,.754,0,.18,16),a(.201,.039,u,d,.767,0,ge/2,0,20),o(.117,.129,.017,14671572,d,.47,.207,.006);for(let f=0;f<3;f++){let x=f*ir/3;r(.055,.014,.009,u,d+.022*Math.sin(x),.47+.022*Math.cos(x),.218,0,-x),r(.019,.017,.01,u,d+.022*Math.sin(x)+.021*Math.cos(x),.47+.022*Math.cos(x)-.021*Math.sin(x),.218,0,-x+.65)}if(!h){let f=ue(fi(i,t,e),t,e,0,n);for(let x=0;x<16;x++){let p=(x+.5)*ir/16;f.tubo([d+.19*Math.sin(p),.12,.19*Math.cos(p)],[d+.218*Math.sin(p),.689,.218*Math.cos(p)],.006,u,5)}f.aro(.199,.009,ce,d,.182,0,ge/2,0,18)}}}function um(i,t,e,n,s){Lf(t);let r=new nn(t.nivel);r.mete(n(e,.3),13289404),i.add(r.malla(s(!0)));let o=Math.sign(e.reduce((a,[c,l],h)=>a+c*e[(h+1)%e.length][1]-l*e[(h+1)%e.length][0],0));e.forEach(([a,c],l)=>{let[h,m]=e[(l+1)%e.length],d=Math.hypot(h-a,m-c),{caja:u,cil:f,de:x}=ue(t,(h+a)/2,(m+c)/2,-Math.atan2(m-c,h-a));x(jt.ESTUCO),u(d+.29,1,.26,14276817,0,.75,0),x(jt.CONCRETO),u(d,.246,.091,11184030,0,.414,.153*o),u(d,.08,.096,12499114,0,.335,.22*o,.61*o),x(jt.METAL),u(d+.4,.041,.396,10791333,0,1.268,0);for(let p of[-1,1])u(d+.38,.072,.016,7896442,0,1.241,p*.186);for(let p=1;p<d;p+=2.37)u(.036,.017,.403,8817029,p-d/2,1.294,0);if(d>9)for(let p of[-1,1]){let v=(d*.5-1.18)*p,b=.383*o;u(.364,.023,.341,9077879,v,.311,b),f(.142,.034,533e4,v,.33,b);for(let g=-2;g<=2;g++)u(.016,.015,.22,10723989,v+.044*g,.353,b)}})}function fm(i){let{caja:t,tubo:e,linea:n,cil:s}=ue(i,0,0),r=12040627,o=8882567,a=14605263;for(let[c,l,h,m]of[[-10,-38,-3,-38],[-3,-38,-3,-31.4],[-11,-31.4,-1,-31.4],[-20,-16.4,-11.65,-16.4],[-22.5,-16.4,-19,-16.4],[-22.5,-16.4,-22.5,10],[-11.65,-31.4,-11.65,-28.4],[-7,-18.23,-2,-18.23]]){let d=Math.hypot(h-c,m-l),u=h===c;for(let f of[-1,1]){let x=u?f*.081:0,p=u?0:f*.081;e([c+x,.463,l+p],[h+x,.463,m+p],f===1?.044:.028,f===1?a:o,7)}for(let f=0;f<d;f+=1.68){let x=c+(h-c)*f/d,p=l+(m-l)*f/d;t(u?.34:.106,.12,u?.106:.34,9736841,x,.36,p),t(u?.286:.036,.108,u?.036:.286,o,x,.467,p)}}for(let[c,l,h,m]of[[-20,-14,-20,-16.4],[-21,9,-22.5,9],[-14,-14.6,-14,-16.4],[-9,-36,-9,-38],[-5,-36.4,-5,-38],[-9.6,-30,-9.6,-31.4]]){let d=c===h?c-.49:c-.99,u=c===h?l-.71:l-.17;n([[d,.727,u],[d,.512,u],[h,.46,m]],.032,a),e([h,.36,m],[h,.578,m],.047,o)}for(let[c,l]of[[-1,-30],[-3.2,-30.2]])n([[c,1.41,l],[c,1.41,l-.71],[c,.46,l-.71],[c,.46,-31.45]],.032,r),n([[c+.32,.376,l+.685],[c+.73,.376,l+.685],[c+.73,.376,l+.16],[c+.73,.3,l+.16]],.03,r),s(.063,.045,10110769,c,1.16,l-.71);for(let[c,l]of[[-6,-19.46],[-4.7,-19.35],[-3.4,-19.24]])n([[c+.51,.39,l-.16],[c+.54,.39,l+.48],[c+.54,.46,-18.23]],.024,12431766);for(let[c,l]of[[-10.4,-17],[-19.8,11.84],[-.76,-24],[-19.8,-8],[4.2,11.9]]){t(1.25,.18,.946,11052183,c,.39,l),t(1.31,.054,1.02,10329494,c,.505,l),t(1.19,.025,.92,12566968,c,.54,l),t(.418,.075,.045,o,c,.59,l+.32);for(let h of[-.37,.37])t(.178,.06,.076,o,c+h,.54,l-.46)}t(.274,.13,7.97,r,-1.83,.39,-23.54,-.083),t(.78,.79,.32,a,-1.57,.736,-19.38,-.083),t(.27,.164,.075,5006953,-1.59,.839,-19.23),n([[-1.84,.43,-19.69],[-1.8,.48,-19.46],[-1.76,.48,-18.28],[-2,.46,-18.28]],.035,o),e([-3.12,.42,-25.7],[-1.55,.42,-25.57],.03,o)}function dm(i,t,e){let{cil:n,cara:s,aro:r,bajo:o,caja:a}=ue(i,t,e,-.083,4.235);a(.91,.074,.873,9081745,0,0,0),n(.286,.21,9542299,0,.116,0,.345,16),n(.297,.04,7371387,0,.232,0,.29,16);let c=(h,m,d)=>[d*Math.cos(h),m,d*Math.sin(h)],l=o?10:19;for(let h=0;h<l;h++){let m=h*ir/l,d=m+ir/l;for(let[u,f,x,p]of[[.226,.455,.28,.39],[.455,.673,.39,.249]])s(c(m+u,u,x),c(m+f,f,p),c(d+f,f,p),c(d+u,u,x),12765123,[.51,.56,1,1])}n(.175,.053,12173760,0,.682,0,.264,16),o||r(.293,.013,6515825,0,.214,0,ge/2)}function pm(i,[t,e],n,s){let{caja:r,linea:o,de:a}=ue(i,t,e,-.083),c=6055784;r(n+.81,.071,.586,10726314,0,4.26,0);for(let l of re){for(let h of re){let m=h*(n*.5-.22);o([[m,3.45,l*(s+.386)],[m,3.198,l*(s+.093)],[m,.45,l*(s+.093)],[m,.397,l*(s+.32)]],.064,pe,8);for(let d of[.58,2.98])r(.174,.05,.133,c,m,d,l*(s+.08));r(.217,.12,s+.34,11318192,h*(n*.5+.326),3.86,l*(s+.3)*.5,l*Math.atan(.7/s))}r(n+.72,.045,.31,7436408,0,3.43,l*(s+.326)),r(.14,2.03,.09,c,l*(n*.5+.025),1.334,0),r(.09,2.04,.892,3756901,n*.5+.014,1.33,l*.47),r(.126,.58,.92,10198937,n*.5+.03,.629,l*.47),r(.14,2.14,.067,c,n*.5+.022,1.37,l*.945),r(.19,.03,.737,pe,n*.5+.06,1.381,l*.46);for(let h=0;h<11;h++)r(.14,.05,1.931,11120298,l*(n*.5+.026),2.845+h*.062,0,0,.24)}r(.14,.133,1.986,c,n*.5+.02,2.386,0),r(.956,.1,2.45,9083034,n*.5+.402,2.561,0,0,-.06),a(jt.CONCRETO),r(.91,.121,2.24,12171436,n*.5+.44,.36,0)}function oc(i,t,e,n=0,s=0,r="paquete"){i=Si(i,oc,t,e,n,s,r);let{caja:o,cil:a,aro:c,tubo:l,bajo:h}=ue(i,t,e,n,s),m=r==="mini",d=m?.85:2,u=m?.3:1.4,f=m?.65:1.2;for(let _ of re)o(.083,.095,u+.07,ce,_*d*.35,.048,0);o(d,f-.12,u,13224383,0,f/2+.04,0),o(d+.024,.034,u+.025,14802901,0,f-.017,0);let x=m?.245:.45,p=m?-.105:-.32,v=m?.36:f+.013,b=m?.158:0;a(x,.019,3423035,p,v,b,x,18,m?ge/2:0);for(let _=0;_<5;_++){let M=_*ir/5,T=x*.49*Math.cos(M),y=x*.49*Math.sin(M);m?o(x*.79,x*.23,.012,7568765,p+T,v+y,b+.014,0,M+.28):o(x*.79,.016,x*.23,7634555,p+T,v+.014,y,0,0,-M-.28)}for(let _ of[.38,.68,1])c(x*_,.008,pe,p,v+(m?0:.035),b+(m?.032:0),m?0:ge/2,0,20);a(x*.17,.05,pe,p,v+(m?0:.025),b+(m?.025:0),x*.17,10,m?ge/2:0);let g=h?6:11;for(let _=0;_<g;_++)o(m?.195:1.22,.022,.029,7831421,m?.295:-.26,.17+_*(f-.31)/g,u/2+.01);if(m)l([.36,.24,-.1],[.51,.07,-.21],.025,11313547);else{o(.54,.7,.38,10528159,.62,.48,-.83),o(.62,.36,.56,11975090,.62,.22,-1.04),o(.017,.86,.008,ce,.48,.58,.706),o(.591,.54,.777,11843248,.62,.401,-1.38),o(.621,.091,.788,8817027,.62,.09,-1.41);for(let _ of[-1.17,-1.67])o(.63,.581,.044,9278095,.62,.401,_);for(let _ of re)o(.058,.949,.037,pe,_*.964,.596,.708),l([_*.983,.23,.211],[_*1.16,.05,.211],.024,8618363);o(.22,.089,.016,4416635,.684,.879,.71),o(.126,.136,.012,15656630,.68,.686,.71)}}function Rh(i,t,e,n=0,s=0){i=Si(i,Rh,t,e,n,s);let{caja:r,tubo:o,de:a,bajo:c}=ue(i,t,e,n,s),l=15*vy,h=Math.cos(l),m=Math.sin(l),d=.43,u=(x,p,v,b,g,_,M)=>r(x,p,v,b,g,d-_*m+M*h,_*h+M*m,l);for(let x of re){r(.075,.065,1.92,ce,x*.415,.04,0);for(let p of re)o([x*.415,.065,p*.86],[x*.415,d-p*.86*m-.026,p*.86*h],.022,pe)}u(1.13,.048,2.2,pe,0,0,0),a(jt.LISO),u(1.092,.009,2.16,2110795,0,0,.027);let f=7899031;for(let x=1;x<6;x++)u(.004,.002,2.16,f,(x-3)*.182,0,.033);for(let x=1;x<12;x++)u(1.092,.002,x===6?.013:.004,f,0,(x-6)*.18,.033);if(!c)for(let x of re)u(.009,.003,2.16,11252406,x*.548,0,.033)}function mm(i,t,e,n){let{caja:s,de:r,bajo:o}=ue(i,t,e,n,.3);r(jt.MADERA),s(6,.068,17.5,5256480,0,.034,0);let a=o?68:112,c=17.5/a,l=!o&&ue(fi(i,t,e),t,e,n,.3);for(let h=0;h<a;h++){let m=(h+.5)*c-8.75,d=[-.54,.9,-1.27,.24][h%4];for(let u of re){let f=[10054989,11302992,9922114,9791301,10842698][(h*3+u+1)%5];if(s(3-u*d-.007,.054,c-.006,f,(3*u+d)/2,.093,m),l)for(let x of[u*2.886,d+u*.055])l.caja(.011,.003,.011,5194809,x,.121,m)}}}function zf(i,t,e,n){i=Si(i,zf,t,e,n);let{bisel:s,caja:r,cil:o,tubo:a,de:c,bajo:l}=ue(i,t,e,n,.3);c(jt.PANEL),r(5.42,2.57,.16,14012355,0,1.29,-1.054),r(5.41,.95,.16,10590604,0,.47,.993),r(5.42,.379,.217,14539210,0,2.33,1),r(5.91,.145,3.49,9715755,0,2.651,.32);for(let h of re)r(.19,2.51,2.16,13683647,h*2.608,1.255,.008),r(.12,1.26,.203,5263954,h*2.452,1.544,1.034);c(jt.MADERA);for(let h=0;h<34;h++)r(.142,.917,.04,8542268,(h-16.5)*.154,.485,1.09);s(5.32,.084,.777,10053447,0,.998,1.103,.016),r(4.61,.045,.325,8873285,0,1.488,-.82),r(4.96,.84,.681,7621686,0,.421,-.616),c(jt.METAL),r(5.88,.036,3.48,7101774,0,2.567,.319),r(5.04,.034,.737,pe,0,.859,-.609);for(let h of re)r(2.176,.039,.186,ai,h*1.16,2.535,.768);s(.874,.563,.47,5527383,-1.63,1.151,-.584,.029),r(.9,.198,.13,pe,-1.63,1.323,-.28),r(.917,.074,.58,pe,-1.63,.891,-.565);for(let h of re){o(.071,.082,Be,-1.63+h*.211,1.19,-.27),a([-1.63+h*.22,1.178,-.27],[-1.63+h*.28,1.178,-.055],.019,Be);let m=2.052+h*.3;o(.118,.304,12308176,m,1.192,1.02,.131,16),o(.136,.015,5392701,m,1.045,1.02),o(.126,.032,5392701,m,1.358,1.02),o(.051,.037,Be,m,1.392,1.02),r(.032,.129,.048,Be,m,1.25,1.15),r(.052,.038,.092,Be,m,1.318,1.17)}s(.35,.239,.22,2699318,-1.356,1.159,1.095,.015),o(.097,.232,10330785,-.884,.992,-.65),r(.306,.135,.012,5398120,-1.355,1.165,1.214),r(.144,.024,.014,9679280,-1.412,1.186,1.216);for(let h=0;h<6;h++)o(.019,.03,h===5?9581353:pe,-1.951+h*.121,1.329,-.207,.019,8,ge/2);for(let h of[-1.67,-1.4])o(.059,.102,ai,h,.947,-.34,.046,12);o(.12,.152,5780777,-.884,1.187,-.65,.079);for(let h=0;h<(l?7:14);h++){let m=h*.234-.935,d=.16+h%4*.036;o(.074,d,[13414551,7488563,12958331][h%3],m,1.51+d/2,-.759),o(.076,.023,Be,m,1.51+d,-.759),r(.101,.06,.012,13814961,m,1.519+d*.48,-.689)}for(let h=0;h<3;h++){let m=.763+h*.139;if(o(.053,.247,15392458,m,1.162,1,.041),!l)for(let d=0;d<=6;d++)o(.057,.008,ai,m,1.277-d*.015,1)}}function kf(i,t,e,n=0,s=11754311){i=Si(i,kf,t,e,n,s);let{cil:r,tubo:o,bisel:a,cara:c,aro:l,de:h,bajo:m}=ue(i,t,e,0,n);if(r(.024,2.55,pe,0,1.275,0,.031,10),r(.276,.051,ce,0,.04,0,.307,16),r(.061,.672,ce,0,.383,0,.104,12),r(.57,.041,14076339,0,.745,0,.567,32),r(.516,.025,ce,0,.712,0,.52,14),r(.059,.085,ce,0,2.021,0),r(.087,.035,pe,0,.774,0),!m){l(.309,.013,Be,0,.018,0,ge/2),l(.564,.008,13023127,0,.765,0,ge/2,0,28);for(let u of[-.29,-.13])r(.05,.117,ai,u,.823,.215,.038,12),r(.05,.01,nr,u,.885,.215,.049,12)}let d=new $t(s).multiplyScalar(.73);for(let u=0;u<8;u++){let f=u*ge/4,x=m?2:4,p=(v,b,g=0)=>{let _=v/x,M=f+_*ge/4,T=Math.sin(_*ge),y=1.35*b*(1-.056*T);return[y*Math.cos(M),2.566-b*(.167+.27*b+.057*T)+g,y*Math.sin(M)]};h(jt.LISO);for(let v=0;v<x;v++){let b=u%3===1?d:s;c(p(v,.04),p(v+1,.04),p(v+1,.59),p(v,.59),b,[.88,.94,1,.94],!0),c(p(v,.59),p(v+1,.59),p(v+1,1),p(v,1),b,[.94,1,1,.88],!0),c(p(v,1),p(v+1,1),p(v+1,1,-.036),p(v,1,-.036),d,void 0,!0)}if(h(jt.METAL),o(p(0,.02,-.021),p(0,.59,-.018),.012,pe,5),o(p(0,.59,-.018),p(0,1,-.018),.011,pe,5),o([0,2.043,0],p(0,.59,-.018),.009,pe,5),!m)for(let[v,b]of[[.04,.59],[.59,1]])o(p(0,v),p(0,b),.007,d,4)}r(.052,.059,ce,0,2.579,0,.077);for(let u=0;u<4;u++){let f=Math.sin(e*13+u*14),x=ge/4+u*ge/2+.085*f,p=.895+.083*f,{bisel:v,linea:b,tubo:g,de:_}=ue(i,t+Math.sin(x)*p,e+Math.cos(x)*p,x+ge+.14*f,n);for(let M of re){b([[M*.197,.012,.21],[M*.19,.427,.16],[M*.19,.427,-.17],[M*.215,.012,-.24]],.016,ce),g([M*.19,.42,-.17],[M*.19,.84,-.238],.016,ce);for(let T of[.21,-.24])g([M*(T<0?.215:.197),0,T],[M*(T<0?.215:.197),.039,T],.022,Be)}_(jt.LISO),v(.445,.042,.41,12697523,0,.458,0,.015);for(let M of[.679,.793])v(.441,.097,.041,13815745,0,M,-.221-(M-.75)*.16,.014,-.16)}}function Ph(i,t,e,n=0,s=11118235,r=1.1){let{caja:o,de:a}=ue(i,t,e,0,n),c=r,l=c*.59,h=Math.min(.65,c*.48),m=Math.min(.065,c*.09);a(jt.CONCRETO),o(c-.065,.075,l-.065,7829359,0,.038,0),o(c,h-.145,l,s,0,(h-.145)/2+.07,0);for(let d of re)o(c,.087,m,s,0,h-.0435,d*(l-m)/2),o(m,.087,l-2*m,s,d*(c-m)/2,h-.0435,0);a(jt.TIERRA),o(c-2*m,.025,l-2*m,5325110,0,h-.061,0)}function Ih(i,t,e,n=0,s=3159350){i=Si(i,Ih,t,e,n,s);let{geo:r,cil:o,aro:a,linea:c,de:l,bajo:h}=ue(i,t,e,0,n);l(jt.CONCRETO),o(.62,.105,9671563,0,.0525,0,.64,16),l(jt.LISO),r(Fo([[.105,.48,.48],[.15,.555,.555],[.25,.575,.575],[1.085,.575,.575],[1.19,.55,.55],[1.32,.38,.38],[1.35,.245,.245]],h?12:20),s);let m=new $t(s).multiplyScalar(.78);for(let d of[.28,.65,1.025])a(.573,.017,m,0,d,0,ge/2,0,20);o(.26,.071,m,0,1.375,0,.268,16),o(.215,.018,s,0,1.418,0,.215,16),c([[0,.23,.55],[0,.23,.685],[0,.076,.685],[.32,.076,.685]],.023,11315611),o(.042,.063,ce,0,.268,.66)}function gm(i,t,e,n=0){let{caja:s,cil:r,de:o}=ue(i,t,e,0,n);o(jt.LISO),s(.37,.043,.37,Oo,0,.022,0),r(.149,.052,4276539,0,.068,0,.171,10);let a=13985324,c=h=>.133-.101*(h-.085)/.675,l=[.085,.31,.408,.525,.612,.76];for(let h=1;h<l.length;h++){let m=l[h-1],d=l[h];r(c(d),d-m,h%2?a:15000015,0,(m+d)/2,0,c(m),10)}r(.021,.004,6504240,0,.762,0)}function xm(i,t){let e=i.nivel===1,n=e?384:1024,s=2.16,r=new Uint8Array(n*n*4),o=81;for(let u=0,f=0;u<n;u++)for(let x=0;x<n;x++,f+=4){let p=24*x/n,v=24*u/n,b=p+v,g=p-v,_=b-Math.floor(b),M=g-Math.floor(g),T=Math.min(_,1-_),y=Math.min(M,1-M),S=Math.floor(g)+Math.floor(b)&1,R=(o=o*16807%2147483647)/2147483647,A=.76+.24*_+.14*M+(S?.08:-.02)+.08*R+.055*Math.sin(Math.floor(b)*ge/3);(T<.094||y<.12)&&(A*=.69),(T<.038||y<.033)&&(A*=.6),(y<.03&&S||T<.023&&!S)&&(A=T<.012||y<.014?1.41:1.1);let P=v>23.23||v<.38+.14*Math.sin(Math.floor(b)*3.2)||T<.032,O=P&&Math.min(T,y)<.032;r[f]=O?145:52*A,r[f+1]=O?151:101*A,r[f+2]=O?144:86*A,r[f+3]=!P||O?255:0}let a=new In(r,n,n);a.colorSpace=qe,a.magFilter=Je,a.minFilter=Ln,a.wrapS=xn,a.anisotropy=e?2:8,a.generateMipmaps=!0,a.needsUpdate=!0;let c=[],l=[],h=[];for(let[[u,f],[x,p],v]of t){let C=function(D,I,N=!1){let q=c.length/3;for(let[B,Y]of[[D,0],[I,0],[I,1],[D,1]])c.push(...M(B,.04+Y*_,0)),l.push(B/s,Y);h.push(q,q+1,q+2,q+2,q+3,q);let tt=Math.ceil((I-D)/2.85);for(let B=0;B<=tt;B++)P.add(D+B*(I-D)/tt);for(let B of[.053,_+.046])y([D,B,0],[I,B,0],N?.025:.021,O,8);if(!e){for(let B=D+.14;B<I;B+=.49)S(.016,.067,.058,6646889,B,_+.048,0);if(!N&&I-D>4)for(let B of[-1,1]){let Y=Math.ceil(D/s)*s+1.125,$=(it,K,z,st,ot,Q)=>R([Y-it,K,z*B],[Y-it+.076,K,z*B],[Y-st+.076,ot,Q*B],[Y-st,ot,Q*B],5145711);$(.3,.34,.007,.205,.19,.09),$(.205,.19,.09,.216,-.004,.163)}}},b=Math.hypot(x-u,p-f),g=-Math.atan2(p-f,x-u),_=2.12,{pos:M,cil:T,tubo:y,caja:S,lamina:R}=ue(i,u,f,g,.115),A=v?b*(6.7-f)/(p-f)-1.59:0,E=v?A+3.18:0,P=new Set,O=10462367;if(v){C(0,A),C(A+.036,(A+E)*.5-.016,!0),C((A+E)*.5+.016,E-.036,!0),C(E,b);for(let D of[A,E])for(let I of[.31,1.87])T(.055,.112,O,D,I,0);S(.21,.082,.107,7633266,(A+E)*.5,1.09,0)}else C(0,b);for(let D of P){let I=v&&D>A&&D<E?.023:.033;if(T(I,2.23,O,D,1.1,0,I,9),T(I+.008,.038,12567226,D,2.219,0,I+.008),!e)for(let N of[.09,1.51,2.14])T(I+.005,.027,6778477,D,N,0)}}let m=new Xe;m.setAttribute("position",new me(c,3)),m.setAttribute("uv",new me(l,2)),m.setIndex(h),m.computeVertexNormals();let d=new Ve(m,new Ke({map:a,bumpMap:e?null:a,bumpScale:.019,alphaTest:.41,roughness:.58,side:$e}));return d.castShadow=d.receiveShadow=!0,d}function vm(i,t,e,n,s,r=0,o=2){let a=n-t,c=s-e,l=Math.hypot(a,c);if(l<.001)return;let{caja:h,bajo:m}=ue(i,(t+n)/2,(e+s)/2,Math.atan2(-c,a),r),d=Math.ceil(l/2.45),u=l/d,f=Math.max(1,Math.round(u/.12)),x=3159093;for(let p of[.22,o-.19])h(l,.045,.038,x,0,p,0);for(let p=0;p<=d;p++){let v=p*u-l/2;if(h(.069,o+.035,.069,Be,v,(o+.035)/2,0),!m){h(.082,.026,.082,ce,v,o+.044,0),h(.168,.036,.153,ce,v,.018,0);for(let b of[.226,o-.194])h(.102,.077,.055,4540488,v,b,.028)}if(p<d)for(let b=1;b<f;b++)h(.021,o-.07,.023,x,v+b*u/f,(o+.07)/2,0)}}function _m(i,t,e,n,s,r=0,o=0){let{caja:a,de:c,bajo:l}=ue(i,t,e,r,o),h=n,m=s;c(jt.METAL),a(h-.09,m-.12,.038,2632749,0,m/2+.02,0);let d=Math.round((m-.14)/(l?.14:.062));for(let u=1;u<d;u++)a(h-.113,.021,.031,3750718,0,.081+(m-.14)*u/d,.027,.32);c(jt.METAL);for(let u of re)a(.092,m,.105,Be,u*(h-.092)/2,m/2,0),a(h,.065,.086,Be,0,u<0?.065:m-.032,0),a(.044,m-.1,.078,Be,u*.024,m/2+.02,0);if(a(.074,.162,.029,ce,.091,m*.48,.061),a(.149,.029,.037,13612674,.128,m*.49,.094),!l){let u=ue(fi(i,t,e),t,e,r,o);for(let f of re)for(let x of re)u.cil(.03,.143,Be,f*(h/2-.043),m*(.5+x*.309),.057);u.cil(.014,.033,Be,.086,m*.47,.074,.014,8,ge/2)}}function ym(i,t,e,n=0,s=0){let{caja:r,bisel:o,cil:a,tubo:c,pos:l,de:h,bajo:m}=ue(i,t,e,n,s),d=4739668;for(let x of[-2.12,0,2.12])r(.082,2.49,.082,d,x,1.245,-.615),r(.18,.055,.18,ce,x,.028,-.615),r(.075,.104,1.65,d,x,2.46,.075,.055),c([x,2.005,-.615],[x,2.445,.19],.029,d);for(let x of re)if(r(4.52,.086,.068,d,0,2.5-x*.041,x*.745+.075),r(4.25,.048,.048,d,0,x<0?.27:2.28,-.615),am(i,2.024,1.96,...l(x*1.062,1.275,-.615),n),h(jt.LISO),r(2.022,.044,.005,12767179,x*1.062,1.325,-.603),r(2.022,.021,.006,10464941,x*1.062,1.258,-.603),h(jt.METAL),r(.052,.113,1.726,d,x*2.275,2.567,.075,.055),!m){let p=ue(fi(i,t,e),t,e,n,s);for(let v of re)for(let b of re)p.cil(.03,.046,pe,x*1.062+v*.973,1.27+b*.942,-.61,.03,10,ge/2),p.cil(.014,.026,pe,x*2.12+v*.064,.063,-.615+b*.064,.014,6)}h(jt.LAMINA),r(4.6,.064,1.72,12238520,0,2.57,.075,.055);let[u,,f]=l(-.38,0,-.23);rc(i,u,f,n,s),h(jt.METAL),a(.034,2.34,pe,2.08,1.17,.66),o(.41,.49,.045,3561588,2.08,2.16,.66,.018),a(.113,.083,7569536,2.08,.042,.66,.133),o(.4,.667,.058,d,1.774,1.531,-.576,.012),r(.365,.633,.018,14276036,1.774,1.531,-.535);for(let x=0;x<7;x++)r(.309,.011,.006,x%2?4684151:11765572,1.774,1.33+x*.073,-.521);r(.315,.235,.012,ai,2.08,2.19,.69),r(.24,.108,.01,4613755,2.08,2.216,.698);for(let x of re)a(.034,.014,Be,2.08+x*.096,2.065,.697,.034,8,ge/2)}function bm(i,t,e,n=0,s=8){let{cil:r,tubo:o,geo:a,de:c,bajo:l}=ue(i,t,e,0,n);c(jt.CONCRETO),r(.25,.18,11184543,0,.09,0,.32,12),c(jt.METAL),r(.028,s-.16,pe,0,(s+.16)/2,0,.072,10),r(.103,.14,ce,0,.244,0,.118,10),a(new rs(.061,l?6:10,5),11770726,0,s+.045,0),o([.048,s-.08,0],[.085,1.12,0],.005,13223609,4),o([.055,1.08,0],[.12,1.24,0],.012,ce)}function Mm(i,t,e){let[n,s]=t[3],[r,o]=t[4],a=Math.atan2(r-n,o-s),{caja:c,tubo:l,linea:h,cil:m,de:d,bajo:u}=ue(i,n+(9.1-s)*(r-n)/(o-s),9.1,a),f=22,x=.257,p=(e+.2)/f,v=e+.3,b=(g,_,M)=>[g,v+M-p*_,.602+x*_];d(jt.CONCRETO),c(1.605,.183,1.25,11973286,.767,v-.091,0);for(let g=1;g<f;g++)d(jt.CONCRETO),c(1.427,.081,x+.019,12368042,...b(.818,g-.5,-.041-.5*p)),d(jt.METAL),c(1.412,.027,.04,10979922,...b(.818,g,.003)),c(1.42,.064,.019,6645859,...b(.818,g,-.042));for(let g of[.154,1.484]){c(.079,.216,Math.hypot((f-1)*x,f*p),ce,g,(v+.1)*.5,.602+(f-1)*x*.5,Math.atan2(f*p,(f-1)*x)),c(.235,.062,.311,ce,...b(g,f-1,-p+.031));let _=g>1?1.011:g;c(.097,v-.12,.108,ce,_,v*.5+.04,.387),c(.263,.092,.283,8948099,_,.145,.387),l([_,1.897,.394],b(g,6,-.13),.042,ce,7),g>1&&l([_,2.969,.394],[g,v-.136,.394],.044,ce),g>1&&c(1.448,.109,.124,ce,.807,v-.208,.387);for(let M=0;M<f;M+=3)if(l(b(g,M,-.099),b(g,M,1.01),.024,ce),!u)for(let T of[1,2])M+T<f&&l(b(g,M+T,.027),b(g,M+T,.796),.008,ce,4);for(let M of[.423,.811,1.025]){let T=M>1?.029:.014;h([b(g,0,M),b(g,f-1,M),[g,.1+p+M,6.227],[g,.1+p+M-.163,6.227]],T,pe,8),g>1&&h([b(g,0,M),[g,v+M,-.557],[.121,v+M,-.557]],T,pe,8)}l([g,v,-.557],[g,v+1.047,-.557],.028,ce)}}function Sm(i,t,e,n){let{caja:s,cil:r,aro:o,linea:a,tubo:c,bajo:l}=ue(i,t,e),h=4*n+1.34;for(let m=1;m<=3;m++){for(let d of[1.208,2.898])r(2.565,.039,9014924,0,n*m+d,0,2.594,48);r(2.531,.03,10000789,0,n*m+.251,0,2.548,48)}r(2.505,.043,12039337,0,h+.02,0,2.539,48),o(2.656,.043,pe,0,h+.031,0,ge/2,0,48),o(2.623,.026,6246730,0,h-.901,0,ge/2,0,48);for(let m=0;m<16;m++){let d=m*ge/8;c([2.469*Math.cos(d),h+.036,2.469*Math.sin(d)],[2.693*Math.cos(d),h+.036,2.693*Math.sin(d)],.014,7699325,5)}s(1.176,.146,1.147,11774617,0,h+.099,-.391),s(1.229,.049,1.195,8883854,0,h+.189,-.391),s(1.162,.037,1.111,11448748,0,h+.228,-.391),a([[-.18,h+.243,.031],[-.18,h+.327,.031],[.18,h+.327,.031],[.18,h+.243,.031]],.016,ce),l||(r(.093,.451,9672855,-1.535,h+.265,.271),r(.152,.042,7238514,-1.535,h+.484,.271))}function Tm({aulas:i,th:t,k:e,C:n,prisma:s,mat:r,nivel:o,azar:a,losa:c,dentro:l,alumnos:h}){let m=new Re,d=new nn(o),u=new nn(o),f=[],x=-t,p=15526108,v=4804690,b=[0,4417637,4809082,9523516][e];u.de(jt.LOSETA).mete(s(n,.3),15723748);for(let M=0;M<n.length;M++){let[T,y]=n[M],[S,R]=n[(M+1)%n.length],A=Math.hypot(S-T,R-y),{caja:E,de:P}=ue(u,(S+T)/2,(R+y)/2,-Math.atan2(R-y,S-T));P(jt.ESTUCO),E(A+.17,.62,.198,15526368,0,.606,0),P(jt.METAL),E(A+.21,.045,.214,v,0,.936,0),E(A+.2,.058,.219,8818059,0,.311,0);let O=Math.max(1,Math.round(A/1.28));for(let C=0;C<=O;C++)E(.056,.669,.221,pe,(C/O-.5)*A,.606,0);P(jt.LISO),E(A,.518,.208,4877951,0,.626,0),M===4&&e===3&&(P(jt.PANEL),E(A+1.59,1.15,1.497,10178615,0,.35,-.7),E(A+1.62,.034,1.55,6699055,0,.93,-.7))}i.forEach(([M,T,y],S)=>{let R=S===8||S===9,A=S===15,E=x+(y<0&&M-n[0][0]>7?ge:0),{caja:P,tubo:O,cil:C,de:D,pos:I}=ue(d,M,T,E,.3),N=11897185,q=9923917;D(jt.LOSETA),P(7.06,.022,5.98,R?12044486:A?13020812:S%2?14276040:14802646,0,0,0);let tt=(B,Y,$)=>{let it=Y?5.89:7.065,K=(Q,ht,lt,xt,bt,Ct,mt=0)=>{let Mt=B*((Y?3.495:2.942)+mt);Y?P(lt,ht,Q,xt,Mt,Ct,bt):P(Q,ht,lt,xt,bt,Ct,Mt)},z=B<0&&Y?1.61:$?1.365:1.241,st=(Q,ht)=>{D(jt.ESTUCO),K(ht,z,.092,p,Q,z*.5),D(jt.LISO),K(ht,.083,.112,10461073,Q,.058),K(ht,.037,.111,13879734,Q,z+.015)};if(!$)return st(0,it);let ot=it*.5-1.035;st(-.777,it-1.554),st(it*.5-.249,.498),D(jt.MADERA),K(.937,z,.05,q,ot,z*.5);for(let Q of re)K(.061,z+.05,.14,nr,ot+.496*Q,z*.5+.013);if(D(jt.METAL),K(.21,.569,.063,5466737,ot-.194,.997),K(.193,.034,.156,pe,ot+.29,.959),K(.458,.163,.018,b,ot-.86,1.047,.055),K(.977,.034,.139,nr,ot,z+.015),K(.923,.122,.064,pe,ot,.094),!Y){K(2.32,.655,.103,b,-.551,.933),K(2.4,.049,.121,N,-.551,.599);for(let Q of[-1.405,-.83,-.285,.283])K(.036,.662,.117,v,Q,.933)}};for(let B of re)tt(B,!0,y<0&&B>0),tt(B,!1,y>=0&&B===(y===.5||y===15.1?1:-1));if(y>=0){let B=y===.5||y===15.1?1:-1;D(jt.LISO),P(7.15,.006,.082,b,0,.005,B*3.288),P(7.15,.006,.029,9861455,0,.005,B*3.371);let Y=($,it)=>{let[K,,z]=I($,0,it);return l(n,K,z)?i.every(([st,ot])=>{let Q=K-st,ht=z-ot;return Math.abs(Q*Math.cos(t)+ht*Math.sin(t))>3.61||Math.abs(ht*Math.cos(t)-Q*Math.sin(t))>3.12}):!1};if(y===23.7&&Y(3,4.6)&&Y(-3,4.6)){P(4.275,.624,.104,6783113,-.26,.861,2.944),P(4.39,.044,.184,12226659,-.26,.542,2.941);for(let $=-2;$<=2;$++)P(.033,.639,.152,v,$*1.053-.26,.866,2.94);P(.262,1.449,.289,14276040,-3.284,.725,3.56),P(.328,.117,.343,b,-3.284,.062,3.56),P(1.866,.169,.553,N,-1.695,.286,3.46),P(1.919,.156,.589,b,-1.695,.443,3.46);for(let $ of re)P(.064,.18,.391,v,-1.695+$*.786,.092,3.46);if(S%2){P(1.45,.846,.434,11698773,2.5,.431,3.29),P(1.496,.044,.486,p,2.5,.872,3.29);for(let $ of[2.14,2.86])P(.058,.042,.043,v,$,.688,3.51)}else om(d,I(2.735,0,3.52),E)}if(Y(6.29,-2)&&Y(6.29,2)&&Y(4,0)){for(let $=0;$<6;$++){let it=($-2.5)*.506;P(.406,1.312,.49,b,3.81,.662,it),P(.031,.126,.11,pe,4.021,.857,it+.076),P(.031,.026,.356,v,4.017,1.161,it)}P(.478,.035,3.17,N,3.82,1.346,0),om(d,I(4.02,0,-2.14),E)}}if(D(jt.METAL),P(.048,.998,3.299,v,-3.412,1.023,0),D(jt.LISO),P(.019,.925,3.219,S%4===0?2641988:15922157,-3.379,1.026,0),P(.138,.031,3.22,pe,-3.34,.551,0),o===2){for(let B=0;B<4;B++)P(.013,.016,.524-B*.076,S%4===0?10401441:7901850,-3.365,1.326-.085*B,-1.021+B*.04);P(.081,.044,.152,3226950,-3.309,.59,1.13)}if(D(jt.MADERA),P(.42,.723,.58,N,-2.982,.373,-1.989),P(.635,.043,1.359,10975826,-2.982,.771,-1.693),D(jt.METAL),P(.266,.255,.037,v,-2.982,.654,-1.121),P(.062,.721,.046,v,-2.968,.379,-1.103),P(.053,.295,.435,3554626,-2.919,.967,-1.875),R)for(let B of[-1.82,0,1.82]){D(jt.LISO),P(4.42,.796,.621,11977149,.46,.404,B),P(4.656,.055,.782,3291451,.46,.824,B);for(let Y of re)P(.501,.017,.408,8556948,.46+Y*1.23,.864,B),P(.451,.019,.362,2503995,.46+Y*1.23,.868,B),O([.46+Y*1.23,.85,B-.275],[.46+Y*1.23,1.14,B-.275],.019,pe),O([.46+Y*1.23,1.134,B-.275],[.46+Y*1.23,1.134,B-.136],.018,pe);for(let Y=0;Y<5;Y++){let $=Y*.872-1.283;P(.021,.732,.64,v,$,.421,B),C(.166,.041,b,$,.522,B+.621),C(.036,.484,v,$,.262,B+.621,.072),C(.185,.04,v,$,.033,B+.621)}}else if(A)for(let B=-2.2;B<=2.3;B+=1.1){D(jt.MADERA),P(4.82,1.426,.33,9528125,.4,.724,B);for(let Y=0;Y<=4;Y++)P(4.83,.027,.454,N,.4,.069+.342*Y,B);D(jt.LISO);for(let Y=0;Y<4;Y++)for(let $=0;$<16;$++){let it=.213+a()*.094,K=[8863280,3033699,12754274,4020804,14078146][Math.floor(a()*5)];P(.272,it,.397,K,-1.85+$*.3,.083+Y*.342+it/2,B)}}else for(let B=0;B<6;B++)for(let Y=0;Y<4;Y++){let[$,,it]=I(-2.018+B*.881,0,-2+Y*1.328);f.push([$,it,E])}});let g=u.malla(c),_=d.malla(r.lote);return g.receiveShadow=_.receiveShadow=!0,m.add(g,_),by(m,f,a,o,e,h),m}function om(i,[t,e,n],s){let{caja:r,lamina:o,de:a}=ue(i,t,n,s,e);a(jt.CONCRETO),r(.633,.451,.607,12630181,0,.232,0),r(.564,.014,.553,5849136,0,.462,0),a(jt.LISO);for(let c=0;c<15;c++){let l=2.4*c,h=.646+c*.041,m=Math.sin(l),d=Math.cos(l);o([0,.47,0],[m*.214-d*.069,h,d*.214+m*.069],[m*.45,h-.05,d*.45],[m*.232+d*.069,h,d*.232-m*.069],c%2?4745543:3362615)}}function by(i,t,e,n,s,r){let o=t.filter(()=>e()>.28);for(let[I,N,q]of o)r.push({x:I+.476*Math.cos(q),z:N-.476*Math.sin(q),piso:s,y:.313,r:q-ge/2,aula:!0});let a=new Ke({vertexColors:!0,roughness:.73}),c=new de,l=new $t,h=new Re,m=new Re,d=t.reduce((I,[N,q])=>I.add(fs(N,0,q)),fs(0,0,0)).multiplyScalar(1/Math.max(1,t.length)),u=h;if(n===2){let I=new Ri;I.position.copy(d);for(let N of[m,h])N.position.copy(d).negate();I.addLevel(m,0),I.addLevel(h,94,.085),i.add(I)}else i.add(h);let f=(I,N,q=0,tt=!1)=>{if(!N.length||q)return;let B=new zn(I.malla(a).geometry,a,N.length);N.forEach(([Y,$,it],K)=>{let z=q?.456+.023*Math.sin(K*17):0;B.setMatrixAt(K,c.makeRotationY(it+q*.124*Math.sin(K*6.95)).setPosition(Y+z*Math.cos(it),.313,$-z*Math.sin(it))),tt&&B.setColorAt(K,l.setHex(tt[(K*7+Math.floor(K/6)+s)%tt.length]))}),B.receiveShadow=!0,B.castShadow=!q&&u===m,B.userData.sinAO=!!q||u===h,u.add(B)},x=[3560811,8934725,4344145,14209991,5665386,4082775,8811905,11831875,4674930],p=new nn(1),v=new nn(1),b=new nn(1);if(p.caja(.466,.054,.692,12819052,0,.719,0).caja(.072,.713,.45,7494470,-.12,.361,0).caja(.404,.068,.389,3889509,.436,.425,0).caja(.071,.307,.397,4282208,.6,.663,0),v.caja(.253,.546,.374,16777215,0,.727,0),b.cil(.1,.085,.262,12025958,-.071,1.117,0,6).cil(.095,.114,.116,3155231,-.066,1.221,0,6),b.caja(.239,.017,.327,14999249,-.454,.758,0),f(p,t),f(v,o,1,x),f(b,o,1),n===1)return;u=m;let g=new nn(n),{caja:_}=ue(g,0,0),M=4803664,T=14856076,y=2904413;_(.47,.043,.698,12884848,0,.72,0),_(.338,.041,.4,y,.452,.426,0),_(.035,.219,.393,y,.616,.691,0,0,-.083),_(.036,.166,.536,10712916,-.179,.621,0);for(let I of re)_(.034,.7,.034,M,-.163,.35,I*.271),_(.526,.028,.038,M,.019,.014,I*.271),_(.034,.458,.034,M,.452,.229,I*.155),_(.032,.302,.024,M,.601,.538,I*.144),_(.327,.029,.035,M,.454,.016,I*.155);f(g,t);let S=new nn(n),R=new nn(n),A=ue(S,0,0,-ge/2),E=ue(R,0,0,-ge/2);E.geo(Fo([[.994,.059,.07],[1.053,.092,.095],[1.182,.091,.103],[1.242,.063,.074]],7),T,0,0,.062),E.geo(Fo([[1.116,.094,.089],[1.218,.104,.109],[1.261,.067,.075]],7),3352866,0,0,.05),A.geo(Fo([[.424,.148,.11],[.721,.151,.119,.02],[.933,.197,.119,.04],[1.002,.093,.076,.057]],7),16777215);for(let I of re){let N=I*.093;E.tubo([N,.466,.038],[N,.438,.298],.071,3159875,5),E.tubo([N,.44,.298],[N,.032,.346],.054,3159875,5),E.caja(.119,.077,.178,3156778,N,.058,.387),A.tubo([I*.167,.902,.04],[I*.193,.791,.245],.054,16777215,5),A.tubo([I*.193,.791,.245],[N,.78,.43],.046,16777215,5),E.caja(.071,.038,.09,T,N,.776,.442)}E.caja(.042,.048,.047,T,0,1.106,.16),f(R,o,1,[16443864,13279110,14462610,12882295,15186598]),f(S,o,1,x);let P=new nn(n);P.mete(Fo([[.939,.089,.066],[1.038,.098,.083],[1.173,.077,.082]],7),3680284,.038,0,0,-ge/2),f(P,o.filter((I,N)=>N%5===1||N%7===3),1);let O=new nn(n),{caja:C}=ue(O,0,0);C(.237,.017,.308,9520175,0,.751,.02),C(.218,.004,.288,16051931,0,.761,.022),C(.141,.009,.012,3364979,.027,.77,.094),f(O,o.filter((I,N)=>N%3));let D=new nn(n);D.caja(.225,.014,.327,5593952,.014,.751,0).caja(.017,.213,.327,4211785,-.099,.856,0),D.caja(.011,.175,.301,6854818,-.088,.856,0),f(D,o.filter((I,N)=>!(N%3)))}function wm(){let i=[];return{alumnos:i,aula(t,e,n,s){for(let r of t){let[o,a]=n(r,.51,0);i.push({x:o,z:a,piso:e,y:.3,r:-s-ge/2,aula:!0})}}}}var zr=Math.PI,Am=zr/180;function Sy(i){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=i===2?2304:768,t.height=t.width/3,e.scale(t.width/1536,t.width/1536);let n=53,s=()=>(n=n*16807%2147483647)/2147483647,r=(h,m,d,u,f)=>{e.fillStyle=f,e.fillRect(h,m,d,u)},o=(h,m,d,u,f)=>{e.beginPath(),e.ellipse(h,m,d,u,0,0,7),e.fillStyle=f,e.fill()},a=(h,m)=>{e.fillStyle=m,e.beginPath();for(let[d,u]of h)e.lineTo(d,u);e.closePath(),e.fill()},c="#34383a";for(let h=0;h<6;h++){if(e.save(),e.translate(h%3*512,h>2?256:0),h<2){r(0,0,512,256,"#cecbbf"),r(0,245,512,11,"#616266"),r(419,79,79,177,c),r(422,82,73,174,"#885737"),r(431,98,25,73,"#43525b"),r(430,171,29,2,"#ae8f6a"),r(479,172,10,3,"#dde3d8"),r(401,135,6,9,"#f2efe9"),r(60,66,297,121,"#3f474c"),r(63,69,291,114,h?"#e2e6e3":"#2b544a"),r(55,183,307,4,"#9c9d97");let m=h?"#34536f":"#b7c6b7";e.fillStyle=e.strokeStyle=m,e.font="italic 11px serif",e.fillText("a\xB2 + b\xB2 = c\xB2",87,102),e.fillText("A = b\xB7h / 2",87,125),e.fillText("\u0394x",256,156),e.beginPath(),e.moveTo(200,144),e.lineTo(200,88),e.lineTo(312,144),e.closePath(),e.stroke(),e.beginPath(),e.arc(312,144,29,zr,zr+.45),e.stroke(),o(388,52,14,15,c),o(388,52,12,13,"#ece9d9"),r(387,42,1,10,c),r(387,52,8,1,c),r(274,201,91,55,"#926648"),r(268,198,104,5,"#614332"),r(286,177,33,21,c),r(326,194,18,4,"#432e22"),r(329,191,16,3,"#dbc8b3"),r(25,60,7,167,"#b8b4a9"),r(24,224,9,4,"#706b68")}else for(let m=0;m<6;m++){let d=49+m*79+(s()-.5)*7,u=d+(s()-.5)*8,f=["#314555","#4c6067","#dde1d5","#6b3c30","#332c32"][s()*5|0];if(s()>.21+h*.045){let x=150+s()*11,p=s()>.5?-1:1,v=["#9c6449","#c68b66","#ad7856","#d2a784"][s()*4|0],b=["#261e1c","#40302a","#16171b","#2c2220"][s()*4|0],g=s()<.33;r(u-3,x+5,7,12,v),o(u,x,8.4,11.5,v),a([[d-16,x+18],[u-4,x+12],[u+4,x+12],[d+16,x+18],[d+21,194],[d+14,198],[d+14,213],[d-13,213],[d-13,197],[d-21,194]],f),o(u,x-3,8.55,s()*3.6+7.5,b),g?(o(u,x+4,9.25,16,b),o(u+p*3,x+14,6,11,b)):s()<.27&&o(u-p*5,x-11,5,5,b);for(let _ of[-1,1])o(d+_*14,x+23,4.25,6,f),r(d+_*11-3,215,6,39,c)}for(let x of[-1,1])r(d+x*22,198,2.4,56,c);r(d-28,195,56,5,"#c38c5a"),r(d-23,200,46,8,"#6e5642"),s()>.43&&r(d-14,193,24,2,"#ece4cd"),r(d-16,181,32,16,"#2e414c"),r(d-17,216,34,4,"#334353");for(let x of[-1,1])r(d-1+x*14,191,2,63,"#60676a")}e.restore()}let l=new an(t);return l.flipY=!1,l.colorSpace=qe,l}function Em({nivel:i=2}){let t={value:null},e={value:Sy(i)};function n(r,o,a){let c=new As(i===2?768:256,{generateMipmaps:!0,minFilter:Ln}),l=new as(.6,900,c);l.position.set(-6,9,0);let h=a.filter(f=>f.visible);for(let f of h)f.visible=!1;let m=new Map,d=[],u=r.shadowMap.enabled;r.shadowMap.enabled=!1;try{o.traverseVisible(f=>{f.isLOD&&f.update(l)}),o.traverseVisible(f=>{let x=f.material;if(!(!f.isMesh||!x?.isMeshStandardMaterial)){if(!m.has(x)){let p=new Pi({color:x.color,vertexColors:x.vertexColors,side:x.side,map:x.map,alphaTest:x.alphaTest});p.onBeforeCompile=v=>{v.vertexShader=`varying float luz;
`+v.vertexShader.replace("#include <begin_vertex>",`
              #include <begin_vertex>
              vec3 nor=normal;
              #ifdef USE_INSTANCING
                nor=mat3(instanceMatrix)*nor;
              #endif
              luz=.32+1.05*max(0.,dot(normalize(mat3(modelMatrix)*nor),vec3(-.564,.67,.484)));
            `),v.fragmentShader=`varying float luz;
`+v.fragmentShader.replace("#include <color_fragment>",`
              #include <color_fragment>
              diffuseColor.rgb*=luz;
            `)},m.set(x,p)}d.push([f,x]),f.material=m.get(x)}}),l.update(r,o)}finally{r.shadowMap.enabled=u;for(let[f,x]of d)f.material=x;for(let f of m.values())f.dispose();for(let f of h)f.visible=!0}t.value=c.texture}let s=()=>{let r={uNoche:{value:0},uFuerza:{value:0},uTinte:{value:new $t(16764564)},uMapa:t,uAula:e},o=new Pi({side:$e});return o.userData.u=r,o.customProgramCacheKey=()=>"rlr-cristal-"+i,o.onBeforeCompile=a=>{Object.assign(a.uniforms,r);let c=`
        varying vec3 pos, n, eje;
        varying vec2 m, borde;
        flat varying vec3 panel;
      `;a.vertexShader=c+`
        attribute vec2 aCuarto;
        attribute vec3 aTang, aPanel;
        attribute vec2 aUV;
      `+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        pos=(modelMatrix*vec4(position,1.)).xyz;
        n=mat3(modelMatrix)*normal;
        eje=mat3(modelMatrix)*aTang;
        m=aCuarto;
        panel=aPanel;
        borde=aUV;
      `),a.fragmentShader=c+`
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
          ${i===2?`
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
      `+a.fragmentShader.replace("#include <opaque_fragment>",`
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
        ${i===2?"ref=mix(ref,textureLod(uMapa,dir,1.+panel.y*.6).rgb,.43);":""}
        ref*=mix(vec3(.088,.277,.428),vec3(.022,.042,.082),uNoche);
        ref*=(.87+.22*panel.y)*(.88+1.16*F);
        ref+=vec3(.021,.043,.054)*pow(max(0.,1.-abs(R.y)*5.),2.)*(1.-uNoche);
        vec3 interior=sala(V,nv);
        vec2 g=abs(borde);
        float canto=1.-smoothstep(.94,.999,max(g.x,g.y));
        outgoingLight=(ref+interior*(1.-.93*F)+vec3(.002,.007,.011))*(.47+.53*canto);
        #include <opaque_fragment>
      `)},o};return{dia:s(),clona:s,entorno:n}}var kr=class{constructor({nivel:t=2,azar:e=null}={}){this.nivel=t,this.azar=e,this.p=[],this.n=[],this.s=[],this.t=[],this.ids=[],this.uv=[],this.i=[],this.signo=1,this.inclinacion=0}pon(t,e,n,s,r,o,a,c){if(s<=0||r<=0)return this;let l=this.p.length/3,h=this.azar?this.azar():.5,m=(h-.5)*.46*Am,d=o+m,u=this.inclinacion,f=Math.cos(d),x=Math.sin(d),p=Math.cos(u),v=Math.sin(u),b=this.signo;for(let[g,_]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let M=g*s*.5,T=_*r*.5;this.p.push(t+f*M+x*v*T,e+p*T,n-x*M+f*v*T),this.n.push(x*p,-v,f*p),this.t.push(f*b,0,-x*b),this.s.push(a+M*b,e+T*p),this.ids.push(c,h,this.ancho||7.15),this.uv.push(g,_)}return this.i.push(l,l+1,l+2,l,l+2,l+3),this}malla(t){if(!this.p.length)return new Re;let e=new Xe;for(let[s,r,o]of[["position",this.p,3],["normal",this.n,3],["aCuarto",this.s,2],["aTang",this.t,3],["aPanel",this.ids,3],["aUV",this.uv,2]])e.setAttribute(s,new me(r,o));e.setIndex(this.i),e.computeBoundingSphere();let n=new Ve(e,t);return n.receiveShadow=!0,n.castShadow=!1,n.name="Vidrio \xB7 salones",n}};function Cm({W:i,F:t,V:e,a:n,b:s,f:r,est:o,e:a,k:c,H:l,azar:h}){let m=s[0]-n[0],d=s[1]-n[1],u=Math.hypot(m,d);if(u<.01)return;let f=m/u,x=d/u,p=x*r,v=-f*r,b=-Math.atan2(d,m),g=b+(r>0?zr:0),_=e.nivel!==1,M=(B,Y,$)=>[n[0]+f*B+p*$,Y,n[1]+x*B+v*$],T=(B,Y,$,it,K,z,st,ot)=>{Y>.001&&$>.001&&B.caja(Y,$,it,K,...M(z,st,ot),b)},y=(...B)=>T(t.de(jt.METAL),...B),S=(...B)=>T(i.de(jt.ESTUCO),...B),R=(B,Y=.08)=>new $t(B).multiplyScalar(1+(h()-.5)*Y),A=(B,Y,$,it,K,z)=>t.de(jt.METAL).cil(it,it,K,z,...M(B,Y,$),_?12:7),E=4279118,P=7897476,O=3159608,C=B=>{let[Y,,$]=M(B,0,0),it=fi(t,Y,$);return it&&ue(it,Y,$,g)},D=2304043,I=(B,Y,$,it,K,z)=>{let st=Math.max(1,Math.round(Y/(_?1.48:2.85))),ot=Y/st;T(t.de(jt.PANEL),Y,it,z-.025,6700596,B,$,K-.013);for(let Q=0;Q<st;Q++)T(t.de(jt.PANEL),ot-.017,it-.018,z,R(10046773,.15),B-Y/2+ot*(Q+.5),$,K)};e.azar=h,e.signo=-r;let N=c*113+a*7+1,q=o==="mixto"?u*.32:u,tt=o==="mixto"?[[0,q,"cortina"],[q,u,"cinta"]]:[[0,u,o]];for(let[B,Y,$]of tt){let it=Y-B,K=(B+Y)/2,z=$==="cortina",st=$==="barro",ot=z?.29:1.3,Q=z?l-.055:l-.75,ht=Q-ot,lt=(Q+ot)/2,xt=z?.065:-.01,bt=Math.max(1,Math.round(it/(z?1.21:1.37))),Ct=it/bt;if(e.ancho=Ct*(z?6:5),!z){S(it+.09,1.02,.28,R(15790317),K,.79,0),S(it+.09,.75,.28,R(15330024),K,l-.375,0);for(let Mt of[B,Y])S(.19,ht+.02,.28,15198437,Mt,lt,0);if(st&&(I(K,it+.12,.79,.98,.196,.12),I(K,it+.12,l-.375,.74,.196,.12)),y(it+.05,.058,.31,9606804,K,ot-.012,.056),y(it,.032,.17,O,K,Q-.008,.064),_&&(y(it,.025,.035,6844012,K,ot-.05,.204),y(it,.012,.012,D,K,ot-.043,.173),!st))for(let Mt=4;Mt<bt;Mt+=4){let wt=B+Mt*Ct;for(let[Lt,Dt]of[[.79,.98],[l-.375,.75]])y(.014,Dt,.012,9538691,wt,Lt,.14),y(.008,Dt,.012,14671833,wt+.011,Lt,.143)}}y(it,.064,.115,E,K,ot+.021,xt+.018),y(it,.056,.115,E,K,Q-.022,xt+.018);let mt=z?1.23:Q-.57;if(z&&(y(it,.055,.125,E,K,mt,xt+.022),_&&y(it,.073,.018,D,K,mt,xt+.012)),_)for(let Mt of[ot+.051,Q-.048])y(it,.018,.026,D,K,Mt,xt+.014);for(let Mt=0;Mt<=bt;Mt++){let wt=B+Mt*Ct;if(y(Mt===0||Mt===bt?.083:.048,ht,.112,E,wt,lt,xt+.025),_){y(.061,ht-.038,.018,D,wt,lt,xt+.01);let kt=C(wt);kt.caja(.012,ht-.014,.01,P,-.015,lt,xt+.086),Mt&&Mt<bt&&(kt.caja(.037,.006,.012,1317920,0,mt-.038,xt+.084),kt.caja(.064,.011,.016,D,.14,ot+.036,xt+.078))}if(Mt===bt)break;let Lt=wt+Ct/2,Dt=h()<(z?.055:.105)&&Ct>.65&&ht>.9,Xt=(kt,se,Kt=xt,xe=0)=>{e.inclinacion=xe,e.pon(...M(Lt,(kt+se)/2,Kt),Ct-.038,(se-kt)/Math.cos(xe),g,Lt,N)};if(!Dt)Xt(ot+.022,Q-.022);else{let kt=Q-.045,se=Math.min(.69,ht*.49),Kt=-25*Am,xe=kt-se,ft=se*Math.sin(-Kt);if(Xt(ot+.022,xe),y(Ct,.044,.1,E,Lt,xe,xt+.02),Xt(kt-se*Math.cos(Kt),kt,xt+ft*.5,Kt),y(Ct-.035,.041,.045,E,Lt,kt-se*Math.cos(Kt),xt+ft),_){let Te=C(Lt);Te.caja(Ct-.07,.063,.077,D,0,xe+.038,xt-.037);for(let be of[-1,1]){let Ae=be*(Ct-.076)*.5;Te.caja(.114,.042,.05,P,Ae*.75,kt,xt+.047),Te.tubo([Ae,kt-.22,xt+.053],[Ae,kt-.55,xt+ft*.78],.013,10001557),Te.tubo([Ae,kt-.58,xt+.032],[Ae,kt-.4,xt+ft*.56],.009,12566972),Te.cil(.018,.033,D,Ae,kt-.55,xt+ft*.78)}}for(let Te of[-1,1])t.de(jt.METAL).mete(new Mn(.037,se,.04),E,...M(Lt+Te*(Ct-.075)/2,kt-se*Math.cos(Kt)/2,xt+ft/2),g,Kt)}}}if(e.inclinacion=0,o==="cortina"&&c===3)I(u/2,u+1.6,.35,1.15,.7,1.5),y(u+1.65,.052,1.55,8474946,u/2,.937,.71),y(u+1.63,.044,.075,5716786,u/2,-.234,1.417),y(u+1.57,.027,1.38,7684918,u/2,-.23,.69);else if(T(t.de(jt.CONCRETO),u+.32,.28,.48,14014163,u/2,.12,.17),y(u+.34,.035,.062,9673111,u/2,.256,.39),_){y(u+.3,.025,.04,6844272,u/2,-.015,.365),y(u+.31,.046,.022,11119527,u/2,.009,.411);for(let B=3.6;B<u;B+=3.6)y(.011,.27,.014,8816777,B,.12,.411)}if((a===3||a===5)&&u>4){let B=Math.min(1.52,u/3.5),Y=li.clamp(u*(a===5?.38:.62),.68,u-2*B-.68);for(let it=0;it<3;it++){let K=Y+it*B,z=l-.76,st=R(14211539,.12);y(1.08,.76,.42,st,K,z,.43),y(.66,.63,.028,7831165,K-.13,z,.65),y(.25,.59,.026,12698815,K+.35,z,.65),y(1.16,.058,.56,7830648,K,z-.43,.39);let ot=(Q,ht,lt,xt)=>t.de(jt.METAL).mete(new xi(Q,Q,ht,_?24:12),lt,...M(K-.13,z,xt),g,zr/2);if(ot(.286,.035,4936532,.676),ot(.076,.046,10330782,.702),_){let Q=C(K),ht=-r;for(let lt of[-.408,.408])y(.049,1.03,.049,9343376,K+lt,2.985,.182),Q.tubo([lt,3.4,.19],[lt,2.51,.65],.021,7502718),Q.caja(.07,.08,.08,4343371,lt,z-.386,.5),Q.caja(.098,.16,.017,10790561,lt,3.46,.15),Q.tubo([lt,3.49,.14],[lt,3.49,.178],.015,O);for(let lt=0;lt<5;lt++){let xt=lt*zr*.4;Q.caja(.199,.051,.012,7567224,(-.13+.153*Math.cos(xt))*ht,z+.153*Math.sin(xt),.701,0,(xt-.23)*ht)}for(let lt=0;lt<8;lt++)y(.056,.023,.238,7632756,K+.515,z+.12-.036*lt,.425);Q.caja(.133,.058,.021,4283245,.35*ht,3.13,.667),Q.caja(.13,.011,.022,st,.35*ht,3.14,.669),Q.linea([[.51*ht,2.84,.41],[.62*ht,2.79,.39],[.66*ht,2.72,.3],[.66*ht,3.31,.26],[.48*ht,3.42,.171]],.027,12103584),Q.linea([[.5*ht,2.65,.37],[.6*ht,2.56,.33],[.69*ht,2.65,.29],[.69*ht,3.24,.25],[.61*ht,3.37,.17]],.012,D);for(let lt=-4;lt<=4;lt++)y(2*Math.sqrt(.28**2-(lt*.058)**2),.012,.018,11778228,K-.13,z+lt*.058,.717);for(let lt of[.14,.225,.281])t.de(jt.METAL).mete(new Vs(lt,.008,4,24),11383470,...M(K-.13,z,.726),g)}A(K+.56,z-.27,.262,.024,.69,12039849),y(.28,.04,.041,12039849,K+.44,z-.61,.258)}if(_){let it=Y+B;C(it).linea([[-2.38,3.38,.15],[-2.24,3.31,.2],[-.65,3.25,.21],[.58,3.33,.23],[2.11,3.26,.21],[2.4,3.34,.17]],.016,O);let[z,,st]=M(it,0,0),ot=ue(i,z,st,g);ot.de(jt.ESTUCO);for(let Q=0;Q<23;Q++){let ht=Math.sin(134*Q+a*46)*1.85,lt=.17+.64*Math.abs(Math.cos(48*Q)),xt=ht+.018+.068*(Q%4)/3;ot.cara([ht,1.235,.143],[ht+.006,1.235-lt,.143],[xt-.01,1.235-lt*.62,.143],[xt,1.235,.143],15790317,[.78,1,1,.91])}}let $=u-.32;A($,l/2,.285,.054,l,9606801);for(let it of[.49,l-.46])A($,it,.285,.066,.055,5988704),y(.076,.058,.164,7500919,$,it,.185);A($,.25,.285,.066,.127,10726310),c===1&&A($,-l*.5,.285,.054,l,9147024)}if(a===3&&c===1){let B=(9.1-n[1])/x;y(1.171,2.302,.117,E,B,1.446,.229),y(1.053,2.138,.024,4350327,B,1.437,.298),y(1.069,.479,.045,6911351,B,.565,.304),y(1.016,.047,.037,12173756,B,1.347,.339),y(1.476,.082,.619,7633272,B,2.649,.42),y(.424,.201,.045,3174489,B,2.303,.328)}if(o!=="cortina"&&u>5){let B=Math.max(1,Math.floor(u/9));for(let Y=0;Y<B;Y++){let $=(Y+.5)*u/B;o==="mixto"&&$<q||(y(.32,.14,.17,5594205,$,.91,.27),y(.265,.058,.13,14014154,$,.835,.29))}}}function Rm(i){let t=i===2?256:128,e=new Uint8Array(t*t*4),n=467,s=()=>(n=n*16807%2147483647)/2147483647,r=Float32Array.from({length:t*t},s),o=(l,h)=>r[(l&t-1)+t*(h&t-1)],a=(l,h,m)=>{let d=l-l%m,u=h-h%m,f=l%m/m,x=h%m/m;return(1-x)*(o(d,u)*(1-f)+o(d+m,u)*f)+x*(o(d,u+m)*(1-f)+o(d+m,u+m)*f)};for(let l=0,h=0;l<t;l++)for(let m=0;m<t;m++,h+=4){let d=o(m,l);e[h]=255*(a(m,l,32)*.51+a(m,l,16)*.22+a(m,l,8)*.12+a(m,l,4)*.09+d*.06),e[h+1]=255*(.51*a(m,l,4)+.22*a(m,l,2)+.27*d),e[h+2]=255*d,e[h+3]=255}let c=new In(e,t,t);return c.wrapS=c.wrapT=xn,c.generateMipmaps=!0,c.magFilter=Je,c.minFilter=Ln,c.anisotropy=i===2?4:1,c.needsUpdate=!0,(l=!1)=>{let h=new Ke({vertexColors:!0,roughness:l?.88:.67,metalness:l?0:.21});return h.customProgramCacheKey=()=>"rlr-acabado-"+l,h.onBeforeCompile=m=>{m.uniforms.trama={value:c},m.vertexShader=`attribute float aTipo; varying vec4 pieza;
`+m.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        pieza=vec4(position,aTipo);
      `),m.fragmentShader=`uniform sampler2D trama; varying vec4 pieza;
`+m.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 p=pieza.xyz;
        ${l?`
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
      `)},h}}function Ty({P:i,C:t,cajones:e,mat:n,prisma:s,pb:r},o){let a=document.createElement("canvas"),c=a.getContext("2d"),l=i.nivel===2?32:16;a.width=64*l,a.height=72*l,c.scale(l,l),c.translate(34,50),c.fillStyle="#666562",c.fillRect(-34,-50,64,72);function h(v,b,g,_,M){c.save(),c.translate(v,b),c.scale(g,_);let T=c.createRadialGradient(0,0,.12,0,0,1);T.addColorStop(0,M),T.addColorStop(1,M.slice(0,7)+"00"),c.fillStyle=T,c.fillRect(-1,-1,2,2),c.restore()}for(let[v,b]of t.slice(3,5))h(v,b,19,14,"#d3cbba99");for(let v=-26;v<26;v+=3.6)for(let b=-42;b<20;b+=3.6)c.fillStyle="#00000045",c.fillRect(v,b,3.6,.024),c.fillRect(v,b,.024,3.6);for(let v of[6.7,-9.3,-20.8,-32.3])for(let b of[-18,-4,10]){c.save(),c.translate(b,v),c.fillStyle="#e5dbb9ad",c.beginPath();for(let[g,_]of[[-1.4,-.11],[.28,-.11],[.28,-.48],[1.4,0],[.28,.48],[.28,.11],[-1.4,.11]])c.lineTo(g*(v<-5?1:-1),_);c.fill(),c.restore()}let m=411,d=()=>(m=m*16807%2147483647)/2147483647;c.textAlign="center",c.font="bold .33px sans-serif",e.forEach(([v,b,g],_)=>{c.save(),c.translate(v,b),c.scale(g,g),c.fillStyle="#d4b259cb";for(let M of[-1,1])c.fillRect(M*1.28-.04,-2.4,.08,4.85);c.fillText(String(_+1).padStart(2,"0"),0,-1.99),h(0,1.94,1.14,.38,"#151718c4");for(let M of[-1,1]){if(h(M*.78,-.22,.29,3.7,"#2627265b"),d()>.52)continue;let T=d()*.8-.4;for(let y=0;y<13;y++)h(T+d()*.5-.25,1.02+d()*.51,.05+.28*d(),.04+.21*d(),"#251c1579")}c.restore()});for(let[v,b]of o)h(v,b,1.28,1.17,"#28221da9"),h(v,b,.54,.54,"#12161ae0"),h(v+3.6,b,3.7,2.35,"#e4d3b236");let u=new an(a);u.colorSpace=qe,u.anisotropy=i.nivel===2?8:2;let f=s(t,.1),x=f.attributes.position;for(let v=0;v<x.count;v++)f.attributes.uv.setXY(v,(x.getX(v)+34)/64,1-(x.getZ(v)+50)/72);f.setAttribute("color",new tn(new Float32Array(x.count*3).fill(1),3)),f.setAttribute("aTipo",new tn(new Uint8Array(x.count).fill(jt.CONCRETO),1));let p=new Ve(f,n.clona({map:u}));p.position.y=.02,p.receiveShadow=!0,r.add(p)}function wy(i,t){let e=t.map(c=>c[0]),n=Math.min(...e),s=Math.max(...e),{cara:r}=ue(i,0,0);i.de(jt.LAMINA);let o=c=>{let l=[];return t.forEach(([h,m],d)=>{let[u,f]=t[(d+1)%t.length];h>c!=u>c&&l.push(m+(f-m)*(c-h)/(u-h))}),l.sort((h,m)=>h-m)},a=i.nivel===2?[[0,3.69],[.094,3.69],[.134,3.6],[.265,3.6],[.305,3.69]]:[[0,3.61],[.305,3.66],[.61,3.61]];for(let c=n;c<s;c+=a.at(-1)[0])for(let l=1;l<a.length;l++){let[h,m]=a[l-1],[d,u]=a[l],f=[c+h,...e.filter(x=>x>c+h&&x<c+d).sort((x,p)=>x-p),c+d];for(let x=1;x<f.length;x++){let p=f[x-1],v=f[x];if(v-p<1e-4)continue;let b=o(p+1e-5),g=o(v-1e-5);for(let _=0;_+1<Math.min(b.length,g.length);_+=2){let M=T=>m+(u-m)*(T-c-h)/(d-h);r([p,M(p),b[_]],[v,M(v),g[_]],[v,M(v),g[_+1]],[p,M(p),b[_+1]],m===u?m>3.65?8092018:12236973:9868941)}}}}function Ay(i,t){let e=document.createElement("canvas"),n=e.getContext("2d");e.width=512,e.height=224,n.fillStyle="#164f40",n.fillRect(0,0,512,112),n.strokeStyle=n.fillStyle="#fff5dc",n.lineWidth=4,n.strokeRect(6,6,500,100),n.font="bold 73px sans-serif",n.fillText("SALIDA",34,83),n.beginPath(),n.moveTo(333,55),n.lineTo(464,55),n.moveTo(422,22),n.lineTo(464,55),n.lineTo(422,88),n.lineWidth=13,n.stroke(),n.fillStyle="#edae2c",n.fillRect(0,112,512,112),n.fillStyle="#1a2023",n.font="bold 58px sans-serif",n.fillText("PRECAUCI\xD3N",53,190);let s=new Xe,r=new an(e),o=[],a=[];for(let l of[1,-1])for(let[h,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(.812*l*h,.18*m,.033*l),a.push(.5+.5*h,.5+.25*(m-l));s.setAttribute("position",new me(o,3)),s.setAttribute("uv",new me(a,2)),s.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),r.anisotropy=4,r.colorSpace=qe;let c=new zn(s,new Pi({map:r,color:12894906}),t.length);t.forEach(([l,h],m)=>c.setMatrixAt(m,new de().makeTranslation(l,2.865,h-.56))),i.add(c)}function Pm(i){let{P:t,pb:e,mat:n,C:s,dentro:r,cajones:o,acabado:a,foco:c,primero:l,H:h}=i,m=t.nivel===2,d=new nn(t.nivel),u=new nn(t.nivel),f=(y,S)=>r(s,y,S),x=[],p=[],v=12038564,b=8090728,g=3684665,_=(y,S,R,A,E=!1)=>{let{caja:P}=ue(d,y,S,R);P(A,.484,.024,E?12958118:10392710,0,3.35,0);for(let C of[3.114,3.577])P(A,.035,.278,v,0,C,0);let O=Math.ceil(A/2.8);for(let C=0;C<O;C++)P(.019,.43,.212,b,A*(C/O-.5),3.35,0)};for(let y=-26;y<20;y+=7.2)for(let S=-42;S<19;S+=7.2){if(!f(y,S))continue;let R=y>16?y-.59:y;x.push([R,S]);let{caja:A,cil:E}=ue(d,R,S),{caja:P,tubo:O}=ue(t,y,S),C=m?ue(fi(t,R,S),R,S):null;A(.023,1.97,.267,b,0,2.127,0);for(let I of[-1,1])A(.292,1.98,.025,v,0,2.119,I*.133);if(A(.46,.042,.429,b,0,3.075,0),A(.318,.449,.171,b,0,3.34,0),C)for(let I of[-1,1]){C.caja(.21,.35,.036,7497049,I*.15,3.35,0);for(let N of[3.22,3.47])for(let q of[.13,.21])C.tubo([I*q,N,-.04],[I*q,N,.04],.021,5260087);C.tubo([I*.125,2.97,0],[I*.34,3.08,0],.057,b,4),C.caja(.095,.119,.012,13749434,0,2.34,I*.15)}d.de(jt.CONCRETO);let D=.33;for(let I=0;I<6;I++)E(I===5?.306:D,.172,I%2?3157549:13870649,0,.206+I*.172,0,D,m?16:9);if(E(.341,.083,7301985,0,.155,0,.379,m?16:9),f(y+7.2,S)){_(y+3.6,S,0,7.2),O([0,2.972,.35],[7.2,2.972,.35],.041,9454133,8),O([0,3.015,.48],[7.2,3.015,.48],.019,7829879),P(1.31,.073,.174,7961978,3.6,2.984,0),c(1.235,.026,.131,y+3.6,2.938,S);for(let I of[-1,1])P(.029,.104,.058,b,3.6+I*.506,3.055,0),C&&(C.caja(.028,.106,.039,b,3.6+I*1.99,3.05,.35),C.tubo([3.6+I*1.99,2.972,.32],[3.6+I*1.99,2.972,.38],.052,g));if(S>7&&S<12&&y<-5&&y>-15||S<-30&&y<-4){P(1.69,.411,.06,g,3.6,2.865,-.56);for(let I of[-.68,.68])P(.044,.153,.037,b,3.6+I,3.124,-.56),P(.044,.043,.606,b,3.6+I,3.172,-.282);p.push([y+3.6,S])}}if(f(y,S+7.2)&&(_(R,S+3.6,zr/2,7.2),O([-.34,2.86,0],[-.34,2.86,7.2],.059,12039080,8),C))for(let I of[1.4,5.8])C.caja(.031,.273,.026,8683642,-.34,2.98,I),C.tubo([-.34,2.86,I-.044],[-.34,2.86,I+.044],.066,g)}for(let y of[3,4]){let[S,R]=s[y],[A,E]=s[y+1],P=Math.hypot(A-S,E-R),O=-Math.atan2(E-R,A-S);_((S+A)/2,(R+E)/2,O,P+.16,!0);let{caja:C,tubo:D}=ue(d,S,R,O);D([0,3.618,-.099],[P,3.618,-.099],.026,g);for(let I=.3;I<P;I+=3.58){C(.22,.48,.116,b,I,3.35,0);for(let N of[3.22,3.49])for(let q of[-.052,.052])D([I+q,N,-.077],[I+q,N,.077],.019,g)}}for(let[y,S,R]of o){let{caja:A}=ue(t,y,S+R*1.99);A(1.68,.083,.19,3487285,0,.162,0),A(1.62,.046,.132,4539967,0,.226,0);for(let E of[-1,1])A(.276,.084,.194,13014566,E*.54,.199,0)}wy(u,s);let M=a(),T=u.malla(M);T.position.y=-h,T.castShadow=!1,T.userData.sinAO=!0,l.add(T),e.add(d.malla(M),t.malla(n.lote)),Ty(i,x),Ay(e,p)}var hn=(i,t,e)=>new nt(i,t,e),Ki=Math.PI,mn=(i,t=0)=>hn(Math.cos(i),t,Math.sin(i)),yn=(i,t,e,n)=>i.clone().addScaledVector(mn(t),e).addScaledVector(Dh,n),Dh=hn(0,1,0),ac=i=>(t=0,e=1)=>t+(e-t)*((i=Math.imul(i,1664525)+1013904223>>>0)/4294967296);function Hf(i,t){return .47+.24*Math.sin(i*1.2+t*.43+Math.sin(t*1.57))+.18*Math.cos(t*2.23-i*.83)+.15*Math.sin(i*3.31+t*4.17)}var Vf=["ficus","pirul","eucalipto","jacaranda","palma","buganvilia","pasto","lejos"],Gf=[];function Ey(i){let t=ac(987),e=i?512:256,n=(f,x)=>{let p=document.createElement("canvas");return p.width=f,p.height=x,p.getContext("2d",{willReadFrequently:!0})},s=n(4*e,2*e),r=(f,x)=>{let p=new an(f.canvas);return p.colorSpace=qe,p.anisotropy=x,p};s.scale(e/512,e/512);let o=(f,x=1)=>"rgb("+[f|0,f|0,f*x|0]+")";function a(f,x,p,v,b,g="#a38b66"){s.lineWidth=b,s.strokeStyle=g,s.beginPath(),s.moveTo(f,x),s.lineTo(p,v),s.stroke()}function c(f,x,p,v,b,g){let _=t(143,255),M=t()<.043;s.save(),s.translate(f,x),s.rotate(p);let T=t()<.5?1:-1,y=t(-.48,.48)*b;for(let S of[1,-1]){s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(S*b*.68,-.24*v,S*b*.55,-.72*v,y,-v),s.lineTo(y*.3,-v*.37),s.closePath();let R=_*(1+S*T*.084);s.fillStyle=g?S===1?g:"#ffbfed":M?"rgb("+[R,.6*R,.38*R]+")":o(R,t(.81,1.06)),s.fill()}if(b>14){a(0,0,y*.81,-v*.87,b*.043,"#f2efae94");for(let S=2;S<7;S+=2)for(let R of[1,-1]){let A=S/9;a(y*A,-v*A,y*A+R*b*.3,-v*(A+.15),.88,"#fffad230")}}s.restore()}for(let f=0;f<8;f++){if(s.save(),s.translate(f%4*512,f<4?0:512),s.beginPath(),s.rect(5,5,502,502),s.clip(),f===4){a(256,506,256,293,9);for(let x=0;x<56;x++){let p=(x/55-.5)*3.22,v=t(182,216)+56*Math.cos(p),b=t(162,233);s.save(),s.translate(256,294),s.rotate(p);for(let g of[-1,1])s.fillStyle=o(b*(1+g*.13)),s.beginPath(),s.moveTo(0,1),s.lineTo(7*g,-v*.57),s.lineTo(g*4,-v*.87),s.lineTo(t(-3,3),-v),s.fill();s.restore()}}else if(f===6)for(let x=0;x<48;x++){let p=t(177,267),v=t(143,369),b=Math.min(497,Math.max(14,v+t(-197,197))),g=t(32,396)+Math.abs(b-256)*.26,_=s.createLinearGradient(v,505,b,g);_.addColorStop(0,o(p*.68)),_.addColorStop(.64,o(p)),_.addColorStop(1,"#fff6e3"),s.fillStyle=_,s.beginPath(),s.moveTo(v,507),s.quadraticCurveTo(v,g-37,b,g),s.quadraticCurveTo(v+4,g-24,v+t(3,10),507),s.fill(),x%7===0&&c(b,g+14,(b-v)*.003,37,6)}else if(f===7){let x=n(e,e);x.drawImage(s.canvas,0,0,e,e,0,0,e,e);for(let p=0;p<26;p++){let v=p*2.4,b=Math.sqrt(t()),g=256+b*163*Math.sin(v),_=260+b*156*Math.cos(v);s.save(),s.translate(g,_),s.rotate(t(-2.3,2.3)),s.drawImage(x.canvas,-90,-91,180,193),s.restore()}}else{let x=f===1,p=f===3,v=f===2;a(256,505,249,325,5);for(let b=0;b<(x?18:v?14:16);b++){let g=b*2.4,_=251+Math.cos(g)*t(61,164),M=t(88,275)+Math.abs(_-256)*.39,T=t(326,492),y=x?24:p?15:10;a(254,T,_,M,t(1.4,3.1),"#b4a789");for(let S=0;S<=y;S++){let R=(S+2)/(y+2),A=254+(_-254)*R,E=T+(M-T)*R,P=(_-254)*.0032+(S===y?0:(S%2?1:-1)*t(.45,1.43)),O=t(37,69)*(v?1.41:x?.74:1);if(p)for(let C=0;C<=8;C++){let D=O*C/8;c(A+D*Math.sin(P),E-D*Math.cos(P),P+(C%2?.94:-.94),18,8)}else c(A,E,P,O,O*t(.34,.57)*(x?.53:v?.38:1))}if(f===5&&b%3!==1)for(let S=0;S<9;S++)c(_,M,S*2.4,t(19,57),t(16,36),S%2?"#fa0082":"#ff2798")}}s.restore()}let l=n(256,512),h=l.createImageData(256,512),m=Float32Array.from({length:4096},()=>t(-1,1));function d(f,x){let p=Math.floor(f),v=f-p,b=Math.floor(x),g=x-b,_=M=>m[(M&63)*64+(p&63)]*(1-v)+m[(M&63)*64+(p+1&63)]*v;return _(b)*(1-g)+_(b+1)*g}for(let f=0,x=0;f<512;f++)for(let p=0;p<256;p++,x+=4){let v=p/4,b=f/8,g=v+d(v,b)*.48+.85*Math.sin(b*.392699),_=d(g,b)+.55*d(v*2,b*4)+t(-.3,.3),M=183+_*36-(_<-.56?26:0)+d(v,f/2)*14;h.data[x]=M,h.data[x+1]=M,h.data[x+2]=M,h.data[x+3]=255}l.putImageData(h,0,0);let u=r(l,2);return u.wrapS=u.wrapT=xn,{corteza:u,ramas:r(s,2)}}function Cy(i,t){let{ramas:e,corteza:n}=Gf[i]||(Gf[i]=Ey(i===2)),s=new Ke({vertexColors:!0,roughness:.96,map:n,bumpMap:n,bumpScale:.0025}),r={map:e,alphaTest:.32,side:$e},o=new os({...r,depthPacking:Fu}),a=new _r({...r,vertexColors:!0});return a.onBeforeCompile=c=>{c.uniforms.brisa=t,c.vertexShader=`uniform float brisa;
attribute float peso;
`+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 mundo = (instanceMatrix * vec4(position,1.)).xyz;
        float fase = dot(mundo,vec3(.49,.31,.26));
        float vaiven = sin(fase + brisa * 1.43) + .29 * sin(fase * 3.1 + brisa * 3.32);
        transformed += vec3(.85,.18,.43) * (peso * vaiven);
      `),c.fragmentShader=c.fragmentShader.replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        normal *= faceDirection;
      `).replace("#include <lights_fragment_end>",`
        #ifdef RLR_HOJA
        hojaAlSol();
        #else
        #if NUM_HEMI_LIGHTS > 0
          reflectedLight.indirectDiffuse = diffuseColor.rgb * RECIPROCAL_PI *
            getHemisphereLightIrradiance(hemisphereLights[0],normal);
        #endif
        #if NUM_DIR_LIGHTS > 0
          vec3 l = directionalLights[0].direction;
          float luz = dot(normal,l), vis = 1.;
          #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF) && NUM_DIR_LIGHT_SHADOWS > 0
            vec3 q=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;
            q.z+=directionalLightShadows[0].shadowBias;
            if(receiveShadow && all(greaterThan(q,vec3(0.))) && all(lessThan(q,vec3(1.))))
              vis=mix(1.,texture(directionalShadowMap[0],q),directionalLightShadows[0].shadowIntensity);
          #endif
          reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color *
             (RECIPROCAL_PI * vis * max(0.,luz));
          #if NUM_POINT_LIGHTS > 0
            if(directionalLights[0].color.r<1.) {
              for(int j=0;j<NUM_POINT_LIGHTS;j++){
                IncidentLight punto;
                getPointLightInfo(pointLights[j],-vViewPosition,punto);
                reflectedLight.directDiffuse+=diffuseColor.rgb*punto.color *
                  (RECIPROCAL_PI*max(.12,dot(normal,punto.direction)));
              }
            }
          #endif
          float contra = max(0.,-dot(l,normalize(vViewPosition)));
          float pasa = max(0.,-luz)*.086 + .075*pow(contra,4.);
          vec3 cielo = vec3(.055,.067,.077);
          reflectedLight.indirectDiffuse += directionalLights[0].color * diffuseColor.rgb *
              (cielo + vec3(1.09,1.,.51)*pasa);
        #endif
        #endif
      `).replace("#include <fog_fragment>",`
        #include <fog_fragment>
        #ifdef USE_FOG
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(139.,515.,vFogDepth)*.78);
        #endif
      `)},a.userData.hoja=!0,a.customProgramCacheKey=()=>"hojas-2",{mat:a,madera:s,depth:o}}function Im(){return{p:[],n:[],c:[],uv:[],peso:[],i:[]}}function Lh(i,t,e,n,s,r,o=0){i.p.push(t.x,t.y,t.z),i.n.push(e.x,e.y,e.z),i.c.push(n.r,n.g,n.b),i.uv.push(s,r),i.peso.push(o)}function Lm(i,t){if(!i.i.length)return;let e=new Xe,n=(s,r,o)=>e.setAttribute(s,new me(r,o));return n("position",i.p,3),n("normal",i.n,3),n("color",i.c,3),n("uv",i.uv,2),t&&n("peso",i.peso,1),e.setIndex(i.i),e.computeBoundingSphere(),e.boundingSphere.radius+=.13,e}function Ry(i,t,e){let n=Im(),s=Im(),r=(h,m=1)=>new $t(h).multiplyScalar(m);function o(h,m,d,u=5,f=!1){let x,p=0,v=e(0,6);for(let b=0;b<h.length;b++){let g=h[b],_=h[Math.min(b+1,h.length-1)].clone().sub(h[Math.max(0,b-1)]).normalize();x||(x=Math.abs(_.x)<.85?hn(1,0,0):hn(0,0,1));let M=hn().crossVectors(_,x).normalize();x=hn().crossVectors(M,_).normalize(),b&&(p+=h[b-1].distanceTo(g)*(f?2.3:.8));let T=n.p.length/3;for(let y=0;y<=u;y++){let S=2*Ki*y/u,R=x.clone().multiplyScalar(Math.cos(S)).addScaledVector(M,Math.sin(S)),A=Math.sin(S*5+v+b*.15)*(b<2&&u>10&&!f?.21:.055),E=g.clone().addScaledVector(R,m[b]*(1+A)),P=(f&&b%2===0?.75:1)*(g.y<.07?.64:1);if(Lh(n,E,R,r(d,(1+A*1.8)*P*e(.88,1.13)),y/u*(f?1:Math.max(.24,Math.round(m[0]*9))),p),b&&y){let O=T+y,C=O-u-1;n.i.push(C-1,C,O-1,C,O,O-1)}}}}function a(h,m,d,u,f,x,p,v=0,b=0){let g=b?2:1,_=v?h===4?4:2:1;for(let M=0;M<=_;M++){let T=M/_;for(let y=0;y<=g;y++){let S=y/g,R=S-.5,A=m.clone().addScaledVector(d,R).addScaledVector(u,T);A.y+=b*Math.abs(2*R)-v*T*T;let E=f.clone().addScaledVector(d,R*1.08).addScaledVector(Dh,T*.26-.11).normalize(),P=s.p.length/3;if(Lh(s,A,E,r(x,.67+.38*T+.13*R),(h%4+S)/4,((h<4?1:0)+T)/2,p*(.05+T*.95)),M&&y){let O=P-g-1;s.i.push(O-1,O,P-1,O,P,P-1)}}}}let c=hn(0,-.04,0),l=Vf.indexOf(i);if(i==="alcorque"){let h=(m,d,u,f,x,p)=>{for(let b=0;b<=17;b++){let g=2*Ki*b/17,_=p?Dh:mn(g),M=n.p.length/3;for(let[T,y]of[[m,d],[u,f]]){let S=yn(c,g,T,y);Lh(n,S,_,r(x),.4+S.x*.18,.3+S.z*.07+y*.12)}b&&n.i.push(M-2,M-1,M,M-1,M+1,M)}};h(.56,-.16,.56,.155,11906979,0),h(.56,.155,.465,.155,13420216,1),h(.465,.155,.44,.112,8484453,0),h(.44,.112,0,.112,8613195,1)}else if(i==="agave"){let h=t?22:11;for(let m=0;m<h;m++){let d=m*2.4,u=mn(d+Ki/2),f=m/h,x=e(.76,1.21),p=x*(1-f*.84),v=r(8888970,e(.63,1.14));for(let b=0;b<=3;b++){let g=b/3,_=.161*(1-g*g)*(.64+.45*Math.sin(Ki*g)),M=yn(c,d,p*g,.064+x*g*(.71+f*.53)-g*g*p*.61);for(let T=-1;T<=1;T++){let y=M.clone().addScaledVector(u,_*T).addScaledVector(Dh,Math.abs(T)*.43*_),S=mn(d+Ki,.32+g).addScaledVector(u,-T*.34).normalize(),R=n.p.length/3,A=r(v,.42+.83*g+Math.abs(T)*.15);for(let E of[1,-1])Lh(n,y,S.clone().multiplyScalar(E),A,.56+T*.016,.62+g*.14);b&&T>-1&&n.i.push(R-8,R-2,R,R,R-6,R-8,R-7,R+1,R-1,R+1,R-7,R-5)}}}}else if(i==="pasto")for(let h=0;h<(t?3:2);h++){let m=h*(t?1.07:1.62);a(6,c,mn(m).multiplyScalar(1.38),hn(e(-.64,.64),e(.66,1.12),e(-.64,.64)),mn(m+1.57,2.1).normalize(),r(16777215),.06)}else if(i==="palma"){let h=[],m=[],d=t?48:18;for(let x=0;x<=d;x++){let p=x/d;h.push(hn(.24*p+.11*Math.sin(p*3),p*7.35-.14,-.18*p*p)),m.push(.156+.156*Math.exp(-18*p)+.052*p+x%2*.012)}let u=h[d];if(o(h,m,11773585,t?13:7,!0),o([h[Math.floor(d*.81)],yn(u,0,0,-.63),u],[.21,.349,.192],8020552,9),t)for(let x=0;x<46;x++){let p=x*2.4,v=-.14-x*.018;o([yn(u,p,.226,v-.162),yn(u,p,.332,v),yn(u,p,.386,v+.13)],[.083,.075,.017],8811612,4)}let f=t?40:24;for(let x=0;x<f;x++){let p=x*2.4,v=x/f,b=mn(p,1.75-2.19*v).normalize(),g=yn(u,p,.12,e(-.04,.17)-.25*v),_=b.multiplyScalar(e(1.93,2.45)),M=mn(p+Ki/2).multiplyScalar(e(1.25,1.97)),T=[9218645,7966024,6715715][Math.floor(3*v)];o([g,g.clone().addScaledVector(_,.45)],[.039,.024],12168546,t?4:3),a(4,g,M,_,mn(p,1-v).normalize(),r(T,e(.85,1.22)),.078,.29+.31*v,t?-.18:0);let y=yn(u,p,.247,e(-.8,-.034));a(4,y,M.multiplyScalar(.45),mn(p,-3).multiplyScalar(e(.28,.53)),mn(p),r(10258277,e(.66,1.08)),.022)}}else if(i==="lejos"){o([c,hn(.12,3.24,.16)],[.16,.066],9140580,3);for(let h=0;h<7;h++){let m=2.4*h,d=yn(c,m,h<5?1.02:.49,h<5?3.11:4.21),u=mn(m,e(.42,2.8)).normalize().multiplyScalar(3.52);a(7,d.addScaledVector(u,-.5),mn(m+Ki/2).multiplyScalar(3.37),u,mn(m,.78).normalize(),r(7901269,e(.79,1.26)),0)}}else if(i==="arbusto"||i==="buganvilia"||i==="monte"){let h=l===5;for(let m=0;m<(t?13:8);m++){let d=2.4*m,u=e(.14,.68),f=yn(c,d,u,1.01-u+e(-.14,.09)),x=yn(c,d,u*.43,f.y*.42);t&&o([c,x,f],[.023,.014,.004],9663308,3);for(let p=0;p<(t?7:4);p++){let v=d+p*2.4,b=x.clone().lerp(f,e(.05,1.09)),g=t?.64:.91,_=i==="monte"?1:h&&p%2?5:0;a(_,b,mn(v+Ki/2).multiplyScalar(g),mn(v,e(-.35,1.33)).normalize().multiplyScalar(g),mn(d,1.2).normalize(),r(_===5?12348063:7440715,e(.79,1.34)),.025)}}}else{let h=l===2,m=l===1,d=l===3,u=ac(7001+l*21),f=h?8.45:m?5.85:d?6.48:5.44,x=h?1.59:m||d?2.42:1.92,p=h?13286302:m?9863780:10325886,v=[6849873,9609052,8755835,8491354][l],b=h?2.97:1.84,g=u(-.22,.22),_=[hn(0,-.14,0),hn(.02,.16,.01),hn(.087,.48,-.018),hn(.092,1.03,-.055),hn(.03,b*.83,g*.61),hn(-.033,b+.23,g),hn(.024,b+.66,g*.9),hn(.26,f*.65,-.13),hn(.05,f*.81,-.28),hn(-.18,f*.88,-.15)];if(o(_,[.285,.212,.177,.151,.142,.153,.124,.077,.036,.012],p,t?16:7),t)for(let y=0;y<7;y++){let S=y*.9;o([yn(_[2],S,.077,e(-.14,.1)),yn(c,S,.17,.124),yn(c,S+.2,e(.25,.39),.006)],[.072,.073,.018],p,6)}let T=h?10:9;for(let y=0;y<T;y++){let S=y/(T-1),R=y*2.4+u(-.5,.5),A=_[Math.min(8,Math.floor(4.77+S*4.03))],E=x*(1-.71*S*S)*u(.71,1.04),P=(h?.49:.56)*f+S*f*(h?.41:.31)+u(-.15,.26),O=yn(A,R,E,P-A.y),C=yn(A,R+u(-.51,.53),E*u(.23,.45),(P-A.y)*u(.5,.81)),D=(1-.56*S)*e(.072,.106);o([A,C,yn(C.clone().lerp(O,.46),R+1.4,.13,.028),O],[D,D*.72,D*.48,.011],p,t?7:4);let I=t?5:4,N=ac(1321+y*332+l);for(let q=0;q<I;q++){let tt=R+N(-.4,.4)+q*2.4,B=q===0?C:O,Y=yn(B,tt,N(.25,.92),N(-.18,.69)),$=t?yn(B.clone().lerp(Y,.45),tt+1.2,.12,.086):B.clone().lerp(Y,.63);t?o([B,$,Y],[.024,.016,.004],p,4):o([B,Y],[.029,.006],p,3);let it=(q===0?.69:1)*(.82+.26*S)*e(.86,1.31),K=e()<.029?9733708:v,z=[];for(let st=0;st<(t?15:6);st++){let ot=st%2?Y:$,Q=tt+st*2.4,ht=m?e(-3.6,.24):h?e(-2.41,.36):e(-.85,1.89),lt=(t?e(.54,.82):e(.79,1.19))*(h||m?1.19:1);if(t&&st<4){let wt=yn(ot,Q,e(.13,.385),e(-.18,.23));o([ot,wt],[.007,.0027],p,3),z.push(wt)}let xt=t?z[st%4]:ot,bt=mn(Q,ht).normalize().multiplyScalar(lt),Ct=mn(Q+Ki/2,e(-.49,.49)).normalize().multiplyScalar(lt*e(.83,1.17)),mt=mn(R,(P/f-.65)*3.4+.44).addScaledVector(mn(Q,ht*.22),.66).normalize(),Mt=r(K,it*e(.75,1.37));d&&q>0&&e()<.2&&Mt.set(11310038),a(l,xt,Ct,bt,mt,Mt,.031,t&&st%4===1?.13:0,t?-.064:0)}}}}return[Lm(n,!1),Lm(s,!0)]}function Nh({azar:i,nivel:t}){let e=t===2,n={value:0},s=ac(1831),r=new Map,o=new Map,a=new Map,c=!1;function l(g,_){if(a.has(g+_))return;let M=0;g==="arbusto"&&(M=(e?760:360)+(c||a.size?0:564)),g==="palma"&&(M=(e?1204:791)+(a.has("palma")?0:232)),g==="pasto"&&(M=376);let T=2153;for(let y=0;y<M;y++)T=Math.imul(T,31)+(i()*65536|0)|0;a.set(g+_,T),a.has(g)||a.set(g,T)}function h(g,_,M,T,y,S,R,A){let E=g==="lejos"?293:g==="pasto"?24:g==="agave"||g==="monte"?44:34,P=g==="alcorque"?"campus":Math.floor((_+7)/E)+"/"+Math.floor((M+4)/E),O=g+P;r.has(O)||r.set(O,{tipo:g,lista:[],centro:hn()});let{lista:C,centro:D}=r.get(O),I=hn(_,T,M),N=new de().makeRotationY(A);N.scale(hn(y,y*S,y*(g==="alcorque"?1:s(.87,1.14)))).setPosition(I),C.push([N,R]),D.add(I)}function m(g,_,M,T,y,S,R,A=16777215){let E=Math.floor(i()*(g==="pasto"?1:e?3:2));l(g,E);let P=i()*2*Ki+.24*_-M*.71,O=new $t(A).multiplyScalar(.84+.36*i());O.r*=.91+.22*i(),O.b*=.89+.21*i(),y&&(T===0||T===-.5)&&Vf.indexOf(g)>=0&&Vf.indexOf(g)<5&&h("alcorque",_,M,T===0?0:-.464,1,1,O,0),y&&h(R||g,_,M,T,y,S,O,P)}function d(g,_,M=0,T=1,y){let S=y||["ficus","jacaranda","ficus","pirul","ficus"][Math.floor(i()*5)];m(M===.9?"ficus":S,g,_,M,T*(.93+.14*i()),.95+.12*i())}function u(g,_,M=0,T=1){m("palma",g,_,M,T*(.94+.12*i()),.92+.17*i())}function f(g,_,M=0,T=.7,y){let S=M<-.6||M>2&&M<3.5,R=!S&&(M>.5&&g<0||g>53&&_<10&&_>-7),A=Math.sin(g*14.12+_*9.9)>.69?"agave":"monte";m("arbusto",g,_,M,T,.83+.33*i(),y||(S?A:R?"buganvilia":"arbusto"),S?s()<.53?16768956:16773838:16777215)}function x(g,_,M,T,y,S=16777215){c=!0,h(g,_,M,T,y,s(.82,1.19),new $t(S).multiplyScalar(s(.8,1.25)),s(0,6.28))}function p(g,_){for(let[M,T,y]of g){let S=Hf(M,y),R=i(),A=i(),E=_?A<.32?14927752:A<.76?13349749:11772777:A<.5?8688710:9021268,P=_?(.18+R*.23)*(.48+.85*S):.077+R*.092,O=!_||S+.26*A>.372;if(m("pasto",M,y,T,O?P*1.27:0,.48,null,E),!!O&&_)for(let C=0;C<(e?1+S*4:S*2);C++){let D=s(0,Ki*2),I=s(.05,.59);x("pasto",M+I*Math.cos(D),y+I*Math.sin(D),T,P*s(.53,.96),E)}}}function v(){let g=new Re;g.name="Vegetaci\xF3n \xB7 campus";let{mat:_,madera:M,depth:T}=Cy(t,n);for(let{tipo:y,lista:S,centro:R}of r.values()){let P=function(O){let C=y+O;o.has(C)||o.set(C,Ry(y,O,ac(a.get(y)||127)));let D=new Re;return o.get(C).forEach((I,N)=>{if(!I)return;let q=new zn(I,N?_:M,S.length);q.name=y+(N?" \xB7 copa":" \xB7 tronco"),S.forEach(([B,Y],$)=>{q.setMatrixAt($,B),N&&q.setColorAt($,Y)}),q.castShadow=!E&&!A,q.receiveShadow=!A,N&&(q.customDepthMaterial=T),q.userData.sinAO=!!N||A||!O||y==="monte"||y==="agave",q.computeBoundingBox();let tt=new Bn;q.intersectsFrustum=B=>B.intersectsBox(tt.copy(q.boundingBox).applyMatrix4(q.matrixWorld)),D.add(q)}),D};R.divideScalar(S.length);let A=y==="lejos",E=y==="pasto";if(A||y==="alcorque"||!e&&!E)g.add(P(!1));else{let O=new Ri;O.position.copy(R);let C=(D,I)=>{D.position.copy(R).negate(),O.addLevel(D,I,.1)};C(P(e),0),C(E?new Re:P(!1),E?47:33),g.add(O)}}return g}function b(g){n.value=g}return{arbol:d,palma:u,arbusto:f,vecino:x,matas:p,malla:v,viento:b}}var{LISO:un,CONCRETO:En,ESTUCO:Oi,ASFALTO:cc,METAL:Oe,LAMINA:Wf,BLOCK:sr,TIERRA:Dm}=jt,rn=Math.PI,or=2*rn,ds=i=>Math.min(1,Math.max(0,i)),Gr=(i,t,e)=>i+(t-i)*e,Xf=(i,t,e)=>i.map((n,s)=>Gr(n,t[s],e)),Bo=(i,t)=>Math.hypot(t[0]-i[0],t[1]-i[1]),qf=(i,t=1)=>new $t(i).multiplyScalar(t),rr=[15196888,13946561,12039597,15063229,12037024,14276302,12894904,14605265,14800580,10722450,14801613,11974321,13417892,13026237,13741172,11955287,9940902,10201781,13276782,13544094],jf=[12103846,13157562,11972777,12827566,13881028,11249568,10773846,10967625],Uh=[3422266,5855055,6115659,5200992,3683896,13420215],Py=[11293761,5467766,11766338,5404258,4150638],Iy=10920343,Fh=7754044,Ly=4603188,ps=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,lc=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d",{willReadFrequently:!0})};function Oh(i,t=4){let e=new an(i.canvas);return e.colorSpace=qe,e.anisotropy=t,e.wrapS=e.wrapT=xn,e}function Dy(i){let t=ps(592),e=i?256:128,n=lc(e*8,e*4);n.scale(e/256,e/256);let s=(c,l,h,m,d)=>{n.fillStyle=d,n.fillRect(c,l,h,m)};function r(c,l,h,m,d,u){n.fillStyle=u,n.textAlign="center",n.textBaseline="middle",n.font="900 "+m+"px Arial, sans-serif",n.fillText(c,l,h,d)}function o(c,l){let h=n.createLinearGradient(0,0,0,256);return h.addColorStop(0,c),h.addColorStop(1,l),h}let a=["ABARROTES","TALLER","PAPELER\xCDA","TACOS","EST\xC9TICA","REFACCIONES"];for(let c=0;c<32;c++){if(n.save(),n.translate(c%8*256,(c>>3)*256),n.beginPath(),n.rect(0,0,256,256),n.clip(),s(0,0,256,256,"#f3f0eb"),c<4){s(0,0,256,256,o("#7894a5","#222a31"));for(let h=0;h<20;h++)s(t()*252,93+t()*82,47,197,t()<.6?"#151f2970":"#67707640");let l=c%2?"#d0d4d3":"#879392";for(let h=0;h<256;h+=3)c<3&&(h<c*54||h>228-c*32)&&(n.globalAlpha=.45+Math.cos(h*.4)*.12+t()*.1,s(h,0,3,256,l));if(n.globalAlpha=1,c===3)for(let h=0;h<206;h+=12)s(0,h,256,10,"#ccc2ad94");s(0,0,256,37,o("#0008","#0000")),s(0,0,128,256,"#9babbd22")}else if(c===4){s(0,0,256,256,"#d5d4d0");for(let l=0;l<256;l+=7)s(0,l,256,2,"#858785"),s(0,l+2,256,1,"#efefed");s(0,0,9,256,"#737473"),s(247,0,9,256,"#686b67"),s(0,249,256,7,"#555750")}else if(c===5){s(0,0,256,256,"#d8d7d3");for(let l=12;l<240;l+=62)for(let h=12;h<220;h+=119)s(l,h,49,108,"#8a8982"),s(l+2,h+3,47,105,"#fffefa"),s(l+6,h+6,39,97,"#c6c3c0");s(125,0,4,256,"#393834")}else if(c===6){for(let l=6;l<256;l+=11)s(l,0,3,256,"#aeadab"),s(l+3,0,2,256,"#fff");s(0,12,256,3,"#85847f"),s(0,227,256,4,"#aaa9a6")}else if(c===7){s(10,6,232,244,"#777770"),n.beginPath(),n.arc(130,128,105,0,or),n.fillStyle="#28292a",n.fill();for(let l=17;l<248;l+=8)s(l,10,3.5,236,"#babcb9");for(let l=12;l<248;l+=7)s(12,l,229,2,"#92928f")}else if(c<14){let l=["#b03421","#134876","#2a6f62","#ba3923","#843345","#273f61"][c-8],h=c%2?"#f8d785":"#f4ece0";s(0,0,256,256,h),s(0,7,256,21,l),s(0,197,256,59,l),r(a[c-8],128,116,119,236,l),r(["FRUTAS   \u2022   VERDURAS","SERVICIO AUTOMOTRIZ","COPIAS   \u2022   RECARGAS","ASADA   \u2022   ADOBADA","CORTES   \u2022   TINTES","VENTA AL P\xDABLICO"][c-8],128,226,35,201,"#fff1dd")}else if(c===14)s(0,0,256,256,"#fbf6eb"),r("E",128,136,199,139,"#23252b"),n.beginPath(),n.arc(128,128,105,0,or),n.moveTo(53,52),n.lineTo(202,205),n.lineWidth=16,n.strokeStyle="#af362d",n.stroke();else if(c===15)s(0,0,256,256,"#204657"),r("DURANGO",128,109,98,228,"#f4f3e8"),s(16,188,223,5,"#d8dadd");else{let l=c<23,h=c>=30,m=c%4===0,d=l?194:122,u=l?57:53;s(0,0,256,256,o("#d3d0ca","#fff")),s(0,0,256,8,"#adaaa7"),s(0,246,256,10,"#bbb9b4");let f=14;if(l){f=c%2?121:68,s(8,u-5,f,d+6,"#46454a"),s(13,u+3,f-10,d-4,m?"#b9bab7":"#555863");for(let p=79;p<245;p+=15)s(12,p,f-10,4,"#3839417a")}let x=h?1:c===28?3:c===19||c===25?1:2;for(let p=0;p<x;p++){let v=(247-f)/x,b=f+v*(p+.16+t()*.14),g=h?86:63+t()*18,_=h?39:Math.min(61,v*(.47+t()*.18)),M=h?54:94+t()*13;s(b-2,g-6,_+5,M+12,"#fcf9eb"),s(b,g,_,M,"#233347"),s(b+1,g+9,_-1,M-10,t()<.36?"#838e92":"#4c5b6c");for(let T=0;T<4;T++)s(b+3+T*4,g+11,3,M*.84,"#bdc3bf6c");if(s(b+_*.46,g,1.52,M,"#ccc8bf"),s(b-4,g+M,_+7,7,"#958c80"),c%3===2)for(let T=3;T<_;T+=5)s(b+T,g,1.27,M,"#36363a");(c===26||c===31)&&s(b-9,g-17,_+16,18,"#81382b")}if(c===24||c===19)for(let p=14;p<241;p+=8)s(p,143,2,97,"#303030cf");(c===25||c===17)&&(s(21,16,216,38,"#85342b"),s(21,54,216,15,"#4844447c"))}for(let l=0;l<60;l++)s(t()*256,t()*.6,t()*4,t()**3*199,"#5d442c0b");n.restore()}return Oh(n)}function Ny(i){let t=i?768:384,e=lc(t,t),n=ps(763);e.scale(t/768,t/768),e.fillStyle="#fff",e.fillRect(0,0,768,768);let s=(r,o,a,c,l,h)=>{let m=e.createLinearGradient(0,c,0,c+h);m.addColorStop(0,r),m.addColorStop(1,o),e.fillStyle=m,e.fillRect(a,c,l,h)};s("#372c2244","#aba59600",0,0,768,78),s("#5343314b","#968f8000",0,768,768,-156);for(let r=0;r<245;r++){let o=n()*768,a=n()**3*428+13;s("#7253321a","#ad9c8500",o,0,1+n()*9,a),s("#48382422","#968f8000",o,768,2+n()*14,-a*.39)}for(let r=0;r<300;r++){let o=n()*768,a=n()*768;e.fillStyle=r%3?"#695d4b0a":"#ffefd908",e.fillRect(o,a,n()*47+5,n()*45+3)}for(let r=0;r<6;r++){let o=n()*720,a=n()*764;e.beginPath(),e.moveTo(o,a);let c=r%2?1:-1;for(let l=0;l<21;l++)o+=n()*11-4,a+=n()*6*c,e.lineTo(o,a);e.lineWidth=.86,e.strokeStyle="#3b363227",e.stroke()}return e.fillStyle="#fff",e.fillRect(0,752,16,16),Oh(e,4)}function Uy(i){let t=i?896:448,e=704/t,n=new Uint8Array(t*t*4),s=ps(951),r=new In(n,t,t);r.magFilter=r.minFilter=Je,r.wrapS=r.wrapT=xn,r.needsUpdate=!0;for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=(a*t+c)*4;n[l+2]=s()*255,n[l+3]=109+s()*146}function o(a,c,l,h){let[m,d,u]=a.p(0,0,0);if(Math.abs(m)>344||Math.abs(u)>344)return;let f=Math.cos(a.a),x=Math.sin(a.a),p=c/2,v=l/2,b=d+h,g=.8434,_=-.7229,M=m+b*g,T=u+b*_,y=1/(g*f-_*x||1e-5),S=1/(_*f+g*x||1e-5),R=Math.abs(f)*p+Math.abs(x)*v,A=Math.abs(x)*p+Math.abs(f)*v,E=B=>Math.max(0,Math.min(t,Math.round(B/e+t/2))),P=E(M-R-(h+3.5)*g),O=E(M+R),C=E(T-A),D=E(T+A-(h+3.5)*_);for(let B=C;B<D;B++)for(let Y=P;Y<O;Y++){let $=(Y+.5-t/2)*e-M,it=(B+.5-t/2)*e-T,K=$*f-it*x,z=$*x+it*f,st=(-p-K)*y,ot=(p-K)*y,Q=(-v-z)*S,ht=(v-z)*S,lt=Math.max(0,Math.min(st,ot),Math.min(Q,ht));if(lt<=Math.min(h+3.5,Math.max(st,ot),Math.max(Q,ht))){let xt=(B*t+Y)*4;n[xt]=Math.min(255,Math.max(n[xt],(b-lt+8)*2))}}let I=E(m-R-3),N=E(m+R+3),q=E(u-A-3),tt=E(u+A+3);for(let B=q;B<tt;B++)for(let Y=I;Y<N;Y++){let $=(Y+.5-t/2)*e-m,it=(B+.5-t/2)*e-u,K=Math.max(Math.abs($*f-it*x)-p,Math.abs($*x+it*f)-v),z=(B*t+Y)*4+1;n[z]=Math.max(n[z],178*ds(1-K*.36))}}return{mapa:r,proyecta:o}}function Fy(){let t=new Uint8Array(262144),e=new In(t,256,256);e.minFilter=e.magFilter=Je,e.needsUpdate=!0;function n(r,o){let a=Math.floor(r)+128,c=Math.floor(o)+128;for(let l=c-14;l<c+15;l++)for(let h=a-14;h<a+15;h++){let m=(r-h+127.5)**2+(o-l+127.5)**2,d=ds(1-m/194)**3/(1+.026*m),u=4*(l*256+h);t[u]=Math.min(255,t[u]+d*231)}}function s(r){let o=r.customProgramCacheKey(),a=r.onBeforeCompile;return r.customProgramCacheKey=()=>o+"-farol",r.onBeforeCompile=(c,l)=>{a.call(r,c,l),c.uniforms.farol={value:e},c.vertexShader=`varying vec3 puntoFarol;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
puntoFarol=position;`),c.fragmentShader=`varying vec3 puntoFarol;
uniform sampler2D farol;
`+c.fragmentShader.replace("#include <emissivemap_fragment>",`
          #include <emissivemap_fragment>
          #if NUM_DIR_LIGHTS > 0
            if(directionalLights[0].color.r < 1.) {
              float luz=texture2D(farol, puntoFarol.xz/256.+.5).r;
              totalEmissiveRadiance+=vec3(.61,.397,.211)*diffuseColor.rgb*luz*(1.-smoothstep(1.,8.,puntoFarol.y));
            }
          #endif
        `)},r}return{recibe:s,poste:n}}function Nm(i,t){let e=new _r({vertexColors:!0,map:t||null});return e.onBeforeCompile=n=>{n.uniforms.colonia={value:i};let s=`varying vec3 sitio;
varying vec3 orientacion;
`;n.vertexShader=s+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      sitio = position; orientacion = abs(normal);
    `),n.fragmentShader=`uniform sampler2D colonia;
`+s+n.fragmentShader.replace("#include <lights_fragment_begin>",`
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
    `).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","").replace("#include <fog_fragment>",`
      #ifdef USE_FOG
        float f = smoothstep(122., 537., length(sitio.xz));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, f * .9);
      #endif
      #include <fog_fragment>
    `)},e.customProgramCacheKey=()=>"barrio-distancia",e}function Um({L:i,V:t,azar:e,nivel:n,via:s,mat:r,loma:o,predio:a}){let c=n===2,l=new Re,h=[],m=[],d=[],u=[];l.name="Colonia";let f=ps(722),x=(k,j)=>Gr(k,j,f()),p=(k,j)=>Math.floor(x(k,j+1)),v=k=>k[Math.floor(f()*k.length)],b=(k,j=x(.84,1.06))=>qf(k,j),g=Uy(c),_=Dy(c),M=Nm(g.mapa),T=Nm(g.mapa,_),y=new Ke({map:_,roughness:.68,vertexColors:!0}),S=Fy(),R=r.lote,A=S.recibe(r.clona({map:Ny(c)})),E=i,P,O,C,D=(k,j,X)=>{let dt=E.n;X(),C.push([dt,E.n-dt,j,k])},I=()=>{E=new nn(n),P=new nn(n),O=[],C=[]};function N(k){let j=k.geometry,X=j.attributes.position.array,dt=[],w=new nt,U=new nt,W=new nt,V=j.index.array;for(let pt=0;pt<V.length;pt+=3){w.fromArray(X,V[pt]*3),U.fromArray(X,V[pt+1]*3).sub(w),W.fromArray(X,V[pt+2]*3).sub(w);let gt=Math.max(U.lengthSq(),W.lengthSq());U.cross(W).lengthSq()<gt*.0025||dt.push(V[pt],V[pt+1],V[pt+2])}let G=new Xe;for(let[pt,gt]of Object.entries(j.attributes))G.setAttribute(pt,gt);G.setIndex(dt);let ut=new Ve(G,k.material);ut.name=k.name,ut.castShadow=ut.receiveShadow=!0,ut.intersectsFrustum=k.intersectsFrustum,ut.userData.sinAO=!0;let ct=new Ri,rt=j.boundingBox.getCenter(new nt);ct.position.copy(rt);for(let pt of[k,ut]){let gt=new Re;gt.position.copy(rt).negate(),gt.add(pt),ct.addLevel(gt,pt===k?0:110,.072)}return ct}function q(k,j=!1,X=0){let dt=new Re;for(let w of[!1,!0]){let U=w?P:E;if(!U.n)continue;let W=!w&&!j&&(C.length>0||k.startsWith("Aceras")||k==="Banquetas"),V=U.malla(w?j?T:y:j?M:W?A:R);if(W){let G=V.geometry,ut=G.attributes.position,ct=G.attributes.aTipo,rt=new Float32Array(ut.count*2).fill(.01);for(let[pt,gt,L,H]of C)for(let J=pt;J<pt+gt;J++){let et=ct.getX(J);(et===Oi||et===sr||et===En)&&(rt[J*2]=(ut.getX(J)*.95+ut.getZ(J)*.78)/4.92,rt[J*2+1]=.009+.982*ds((ut.getY(J)-L)/H))}G.setAttribute("uv",new tn(rt,2))}w&&V.geometry.setAttribute("uv",new me(O,2)),V.name=k,V.castShadow=!j&&!w&&!X,V.receiveShadow=!j,V.userData.sinAO=j||!!X||w||k==="Red el\xE9ctrica"||k.startsWith("Aceras")||k==="Banquetas"||k==="Muro y talud",V.geometry.computeBoundingBox(),V.intersectsFrustum=G=>G.intersectsBox(V.geometry.boundingBox),dt.add(W&&C.length&&c&&V.geometry.attributes.position.count>7500?N(V):V)}if(X&&dt.children.length){let w=new Ri,U=new Bn().setFromObject(dt).getCenter(new nt);w.position.copy(U),dt.position.copy(U).negate(),w.addLevel(dt,0),w.addLevel(new Re,X,.12),l.add(w)}else l.add(dt)}let tt=new nt,B=new nt,Y=new $t;function $(k,j,X,dt,w,U,W=1,V=-1){let G=V<0?E:P;tt.set(dt[0]-X[0],dt[1]-X[1],dt[2]-X[2]),B.set(U[0]-X[0],U[1]-X[1],U[2]-X[2]),tt.cross(B).normalize(),Y.set(j).multiplyScalar(65535),G.de(k),G.cabe(6);for(let ut of U===w?[X,dt,w]:[X,dt,w,X,w,U]){let ct=ut===X||ut===dt?W:1;G.vert(ut[0],ut[1],ut[2],tt.x,tt.y,tt.z,Math.min(65535,Y.r*ct),Math.min(65535,Y.g*ct),Math.min(65535,Y.b*ct))}if(V>=0){let ut=(V%8+.016)/8,ct=1-((V>>3)+.986)/4,rt=ut+.121,pt=ct+.242;O.push(ut,ct,rt,ct,rt,pt,ut,ct,rt,pt,ut,pt)}}function it(k,j,X,dt,w=4){let U=new nt(j[0]-k[0],j[1]-k[1],j[2]-k[2]).normalize(),W=new nt(U.y,-U.x,0);W.lengthSq()<.001&&W.set(1,0,0),W.normalize();let V=new nt().crossVectors(U,W),G,ut;for(let ct=0;ct<=w;ct++){let rt=X*Math.cos(ct*or/w),pt=X*Math.sin(ct*or/w),gt=W.x*rt+V.x*pt,L=W.y*rt+V.y*pt,H=W.z*rt+V.z*pt,J=[k[0]+gt,k[1]+L,k[2]+H],et=[j[0]+gt,j[1]+L,j[2]+H];ct&&$(un,dt,G,J,et,ut),G=J,ut=et}}function K(k,j,X,dt=0){let w=Math.cos(X),U=Math.sin(X),W=(rt,pt,gt)=>[k+w*rt+U*gt,dt+pt,j-U*rt+w*gt];return{p:W,b:(rt,pt,gt,L,H,J,et,vt=En)=>E.de(vt).caja(rt,pt,gt,L,...W(H,J,et),X),f:(rt,pt,gt,L,H,J,et=un,vt=-1,yt=1)=>{let It=L-rt/2,Zt=L+rt/2,Ut=H-pt/2,ee=H+pt/2;$(et,gt,W(It,Ut,J),W(Zt,Ut,J),W(Zt,ee,J),W(It,ee,J),yt,vt)},l:(rt,pt,gt,L,H,J,et,vt,yt)=>it(W(rt,pt,gt),W(L,H,J),et,vt,yt),sub:(rt,pt,gt,L=0)=>{let H=W(rt,pt,gt);return K(H[0],H[2],X+L,H[1])},a:X}}function z(k,j,X,dt,w=0){let[U,W,V]=k.p(j,X,dt);u.push([U,V,k.a+w,W,v(["sedan","pickup","suv","hatch"]),v([12895423,5067096,14276563,8797748,3361895])])}function st(k,j){let X=Math.max(0,k-113),dt=Math.max(0,-j-78),w=Math.max(0,-k-86),U=Math.max(0,j-76),W=Math.hypot(X,dt,w,U);if(W<1)return-.72;let V=ds((W-15)/231),G=k*.021+j*.033,ut=Math.abs(Math.sin(.057*k-.029*j+.8*Math.sin(G)+.26*Math.sin(.068*j))),ct=10*Math.sin(k*.019+j*.009)+9*Math.sin(j*.021-k*.012)+5*Math.cos(G*1.22)+2.6*Math.sin(j*.053+k*.038)+1.1*Math.sin(j*.112-k*.039),rt=.143*dt+.126*X+.074*w+.053*U;return-.72+(.53+.47*ds(W/48))*(rt*(1-ds((W-305)/436)*.46)+V*(ct+6.6*ut-1))}let ot=(k,j,X=0)=>[k,st(k,j)+X,j];function Q(k,j){let X=ds((Math.max(Math.abs(k),Math.abs(j))-114)/168);return[k+X*(14*Math.sin(j*.014)+4.6*Math.sin(k*.031+j*.027)),j+X*(13*Math.cos(.016*k)+5*Math.sin(j*.023-k*.029))]}let ht=[],lt=[];function xt(k){c&&ht.push(k)}function bt(k){if(q(k),ht.length){I();for(let j of ht)j();q(k+" \xB7 detalles",!1,113),ht.length=0}}function Ct(k,j,X,dt,w,U,W){let{p:V,b:G,f:ut}=k,ct=-.145,rt=j/2,pt=dt===0,gt=v([14342347,5656393,14209736,10000015]),L=pt?gt:w;if($(En,U,V(-rt,0,0),V(-rt,0,ct),V(-rt,X,ct),V(-rt,X,0),.56),$(En,U,V(rt,0,ct),V(rt,0,0),V(rt,X,0),V(rt,X,ct),.63),$(En,U,V(-rt,X,ct),V(rt,X,ct),V(rt,X,0),V(-rt,X,0)),$(En,12564649,V(-rt,0,ct),V(-rt,0,0),V(rt,0,0),V(rt,0,ct)),ut(j,X,L,0,X/2,ct),pt){ut(j-.096,X-.094,15791092,0,X/2,ct+.011,un,p(0,3),.76);let et=j>2.3?3:2;for(let vt=1;vt<et;vt++)ut(.045,X,gt,j*vt/et-rt,X/2,ct+.035);if((X>1.35||f()<.39)&&ut(j,.04,gt,0,X-.31,ct+.032),G(j+.19,.08,.26,v([13879996,U]),0,-.036,-.014),f()<.27){for(let vt=0;vt<et;vt++)if(vt===0||f()<.54){let yt=vt*j/et-rt+.055,It=(vt+1)*j/et-rt-.055,Zt=X-.057;d.push([V(yt,.05,ct+.02),V(It,.05,ct+.02),V(It,Zt,ct+.02),V(yt,Zt,ct+.02)])}}if(W){let vt=Math.ceil(j/.16),yt=X+.08;for(let It of[.02,X-.03])G(j+.11,.039,.056,w,0,It,.036,Oe);for(let It=0;It<=vt;It++){let Zt=It*j/vt-rt;ut(.025,yt,w,Zt,X/2,.071),It&&It<vt&&xt(()=>G(.022,yt,.024,w,Zt,X/2,.057,Oe))}if(c){for(let It of[-1,1])G(.037,yt,.04,w,It*rt,X/2,.073,Oe);G(j+.04,.024,.03,w,0,.41,.077,Oe)}}return}let H=dt===3,J=H?v([10591892,12828079,7639704,9015702]):w;if(ut(j-.079,X-.045,J,0,X/2,ct+.011,un,H?4:v([5,6]),.84),G(j+.15,.145,.215,U,0,X+.065,.012),dt===2&&G(.043,X,.079,6907745,0,X/2,ct+.035,Oe),dt===1&&(G(1.19,.11,.5,10854294,0,-.037,.085),G(.14,.25,.034,3617068,rt-.16,1,ct+.04,Oe),G(.15,.034,.072,11774090,rt-.2,1.05,ct+.09,Oe),f()<.49))for(let et=0;et<4;et++)ut(.13,.46,9016983,-.27+et*.18,X-.44,ct+.025,un,1);if(H){G(j,.088,.13,6842206,0,.086,ct+.076,Oe);for(let et of[-1,1])G(.097,.134,.057,4539197,et*j*.38,.16,ct+.12,Oe)}}function mt(k,j,X,dt,w,U,W){let{f:V}=k,G=(ct,rt,pt,gt)=>{rt-ct>.002&&gt>pt&&V(rt-ct,gt-pt,dt,(ct+rt)/2,(pt+gt)/2,0,w,-1,pt===0?.72:.96)},ut=-j/2;for(let[ct,rt,pt,gt,L,H]of W.sort((J,et)=>J[0]-et[0])){let J=ct-rt/2,et=ct+rt/2;J<ut||et>j/2-.045||(G(ut,J,0,X),G(J,et,0,pt),G(J,et,pt+gt,X),Ct(k.sub(ct,pt,0),rt,gt,L,U,dt,H),ut=et)}G(ut,j/2,0,X)}function Mt(k,j,X,dt){let{b:w,f:U}=k;w(j,.072,.069,dt,0,X,0,Oe),w(j,.041,.048,dt,0,.113,0,Oe);let W=Math.ceil(j/.14);for(let V=1;V<W;V++)U(.024,X-.1,dt,j*(V/W-.5),X/2+.05,.019);for(let V of[-1,1])w(.05,X,.06,dt,V*j/2,X/2,0,Oe)}function wt(k,j,X,dt){let{b:w,l:U}=k,W=16,V=X/W,G=Math.min(.265,(j-1.8)/W),ut=-j/2+.21;w(1.31,.17,1.2,12169893,ut+.654,X-.075,.59);for(let ct=0;ct<W;ct++){let rt=ut+1.31+G*(ct+.5),pt=X-V*(ct+1);w(G+.012,V+.031,1.07,11710375,rt,pt-.071,.538),ct%3===0&&w(.04,1.071,.04,dt,rt,pt+.51,1.036,Oe)}for(let ct of[.16,.91])U(ut+1.1,X-.11,ct,ut+1.31+W*G,.01,ct,.112,10130568);U(ut+1.31,X+.96,1.04,ut+1.31+W*G,.96,1.04,.034,dt),Mt(k.sub(ut+.655,X,1.08),1.31,.96,dt),Mt(k.sub(ut,X,.54,rn/2),1.07,.96,dt);for(let ct of[ut+.089,ut+1.14])w(.13,X,.13,11578788,ct,X/2,.97)}function Lt(k,j,X){let{b:dt,f:w,p:U,l:W}=k,V=v(Py),G=X?1.17:.75;X&&(dt(j+.18,.7,.25,13946300,0,.24,.09),w(j,.64,16777215,0,.23,.226,un,p(8,13))),$(un,V,U(-j/2,.06,.08),U(-j/2,-.23,G),U(j/2,-.23,G),U(j/2,.06,.08)),dt(j,.17,.048,V,0,-.312,G),w(j,.027,14078393,0,-.36,G+.028);for(let ut of[-1,1]){let ct=ut*(j/2-.03);W(ct,-.14,0,ct,-.284,G,.021,6773844),W(ct,-.54,0,ct,-.284,G,.017,6707536)}}function Dt(k){let{b:j,f:X,l:dt}=k;j(.92,.58,.36,13749954,0,0,.19),X(.56,.52,15920353,-.115,.006,.38,un,7);for(let w of[-.35,.35])j(.052,.05,.51,7765373,w,-.311,.21,Oe);dt(.42,0,.12,.56,-.07,.13,.034,13747367),dt(.56,-.07,.13,.61,.54,0,.032,12957593)}function Xt(k,j){let{b:X,p:dt,l:w}=k;X(.27,.36,.122,8028542,0,1.51,.066,Oe),w(0,1.51,.09,0,1.51,.217,.103,5266780,9),k.f(.137,.133,13948874,0,1.51,.22),w(0,.04,.044,0,j,.044,.026,6711396),w(0,j,.044,0,j,.21,.026,4278088),X(.33,.119,.038,5135200,0,2.03,.043,Oe),lt.push(dt(0,j,.21))}function kt(k,j,X,dt,w){let{p:U,b:W,f:V,l:G}=k,ut=x(.18,.44),ct=v(Uh),rt=w?sr:Oi,pt=b(v(jf));W(j+.145,.144,X+.16,pt,0,0,-X/2);for(let et of[-1,1])W(.138,ut,X,dt,et*(j/2-.076),.074+ut/2,-X/2,rt),W(j-.275,ut,.139,dt,0,.074+ut/2,-X/2+et*(X/2-.071),rt);let gt=-j*.25,L=-X+1.52;X>4.6&&f()<.39&&(W(2.27,2.1,2.35,b(v(rr)),gt,1.11,L,w?sr:Oi),W(2.52,.127,2.61,b(v(jf)),gt,2.22,L,w?Wf:En),V(.91,1.96,ct,gt-.34,1.06,L+1.184,un,6),V(.69,.57,8620171,gt+.55,1.46,L+1.184,un,2));let H=j*.27,J=-X+1.26;if(f()<.81){let et=v([2829098,3684408,2698542,3223601,12693129]),vt=c?12:7;W(1.42,.26,1.37,9603707,H,.2,J,sr),E.de(un).cil(.532,.59,1.02,et,...U(H,.84,J),vt).cil(.23,.54,.18,et,...U(H,1.43,J),vt).cil(.237,.237,.074,3354927,...U(H,1.547,J),vt),xt(()=>{for(let yt=0;yt<3;yt++){let It=.595-yt*.019;E.de(un).cil(It,It,.055,b(et,.79),...U(H,.49+.32*yt,J),12)}G(H+.66,.12,J,H+.66,1.27,J,.031,11382177),G(H+.66,1.27,J,H,1.27,J,.031,10661281)})}if(f()<.48){let et=j*.24,vt=-1.21,yt=13815746;G(et-.59,.51,vt,et+.59,.51,vt,.314,yt,10);for(let It of[-1,1])W(.08,.23,.33,7630437,et+It*.39,.19,vt),E.de(un).bola(.305,yt,...U(et+.57*It,.51,vt),1);W(.32,.097,.21,10460824,et,.84,vt,Oe),G(et,.82,vt,et+.6,.24,vt,.017,Fh)}if(w||f()<.17)for(let et of[-1,1])for(let vt of[-X+.122,-.122]){let yt=et*(j/2-.113),It=x(.79,1.52);W(.19,.44,.18,9932159,yt,.26,vt);for(let Zt of[-1,1])for(let Ut of[-1,1]){let ee=yt+.062*Zt,Pt=vt+.058*Ut,ne=ee+x(-.05,.05),le=It+x(-.06,.19);(c||Ut===1)&&G(ee,.39,Pt,ne,le,Pt,.012,Fh,3)}for(let Zt of[.61,.77])G(yt-.072,Zt,vt+.056,yt+.064,Zt,vt+.056,.009,Fh,3)}if(f()<.44){let vt=-j*.34;G(vt,0,-.64,vt,2.53,-.64,.028,ct),G(vt-.47,2.37,-.64,vt+.47,2.37,-.64,.021,8685186);for(let yt=0;yt<5;yt++)G(vt+yt*.18-.36,2.37,-.64-.33,vt+yt*.18-.36,2.37,-.64+.33,.016,9343888,3)}if(X>5.3&&f()<.5){let et=-X*.47;for(let vt of[-1,1])G(vt*1.75,0,et,vt*1.75,1.66,et,.033,ct);for(let vt of[-1,1])G(vt*1.75,1.61,et,0,1.47,et,.011,Ly,3);for(let vt=0;vt<6;vt++)if(f()<.83){let yt=-1.36+vt*.55,It=1.476+Math.abs(yt)*.082,Zt=x(.41,.88),Ut=v([10925762,12692889,14868181,9654087,4149608,4409937]),ee=vt%3===2?2:3;for(let Pt=0;Pt<ee;Pt++){let ne=yt-.198+Pt*.396/ee,le=et-.021*Math.cos(Pt*2),ze=vt%3===2?.155:.137,ye=Zt*(Pt===0?.97:1),He=U(ne,It,et),ae=U(ne+ze,It+.01,et),Ie=U(ne+ze+.027,It-ye,le+.036),We=U(ne+.022,It-ye,le);$(un,Ut,We,Ie,ae,He,.71),$(un,Ut,Ie,We,He,ae,.71)}vt%3===1&&W(.541,.172,.029,Ut,yt,It-.126,et);for(let Pt of[-1,1])W(.019,.063,.028,11508076,yt+Pt*.147,It+.01,et)}}for(let et=0;et<3;et++){let vt=x(-j*.36,j*.36),yt=x(-X*.71,-.83);$(En,b(pt,x(.77,.95)),U(vt-.39,.076,yt),U(vt-.39,.076,yt+.49),U(vt+.42,.076,yt+.49),U(vt+.42,.076,yt))}}function se(k,j,X,dt,w=!1){let U=x(2.78,3.13),W=f()<.23?1:f()<.78?2:3,V=v(Uh),G=W>1&&!w&&dt%6===1,ut=f()<.29,ct=b(v(rr)),rt=W>1&&!G&&f()<.53,pt=x(1.13,1.45),gt=w?3:!G&&f()<.58?2:1;k.b(j+.11,.39,X+.22,9537918,0,-.11,-X*.5);let L=j,H=X,J=k,et=ct;for(let yt=0;yt<W;yt++){let It=yt===W-1,Zt=It&&ut,Ut=Zt?sr:Oi,ee=yt===0?0:yt===1&&!G?x(-.97,.61):yt===2?-x(.24,2.1):0;L=yt&&It&&f()<.58&&!G?j*x(.64,.88):j,H=X+ee-(yt&&It?x(.02,1.17):0),J=k.sub((j-L)*(yt%2?-.5:.5),U*yt,ee);let{b:Pt,f:ne,p:le,sub:ze}=J;et=Zt?b(Iy):yt&&f()<.25?b(v(rr)):ct,yt&&Pt(L+.192,.169,H+.36,13814459,0,0,-H/2+.038);let ye=[],He=[];if(yt){let te=yt===1&&(G||rt),Ce=G&&te?-L/2+.84:-L*.238;if(ye.push([Ce,te?1.046:Math.min(L*.33,1.97),te?.082:.94,te?2.108:pt,te?1:0,!te&&Zt]),ye.push([L*.226,Math.min(2.96,L*.397),.86,pt+.108,0,!1]),yt===1&&rt){let ke=L*(f()<.51?.94:.55),jn=-L/2+.19+ke*.5;Pt(ke+.189,.18,1.32,13748409,jn,.012,.541);let lr=v([V,4474689,11972771]);Mt(ze(jn,.094,1.13),ke,.938,lr);for(let Qe of[-1,1])Mt(ze(jn+Qe*ke/2,.094,.56,rn/2),1.127,.938,lr);if(f()<.45)Lt(ze(jn,2.58,.04),ke,!1);else{let Qe=jn+ke/2-.39;E.de(Oi).cil(.212,.148,.35,10839880,...le(Qe,.264,.72),8),t.vecino("buganvilia",...Kt(le(Qe,.43,.72)),.53)}}else f()<.47&&Pt(L*.46,.135,.61,b(et,.85),L*.23,2.49,.23)}else{let te=gt>1,Ce=w?j*.55:te?Math.min(j*.49,3.67):.995,ke=-L/2+Ce/2+.337;ye.push([ke,Ce,.086,2.16,gt]),te&&j>=7.67&&ye.push([ke+Ce/2+.75,.98,.086,2.1,1]);let jn=j-Ce-.72-(te&&j>=7.67?1.35:0),lr=Math.min(G?1.45:2.65,jn-.22);if(ye.push([j/2-.46-lr*.5,lr,G?1.53:.94,G?.73:pt,0,!G]),!te&&!G&&j>7.1&&ye.push([-.21*j,1.13,1.34,.98,0,!0]),w&&Lt(ze(ke,2.61,0),Ce+.4,!0),!G){let Qe=w?.22:.29;Pt(j,.29,Qe,b(ct,.67),0,.145,-Qe*.62)}if(Xt(ze(j/2-.216,0,.008),W>1?4.1:3.53),!w&&!G&&f()<.45){let Qe=j/2-.94;Pt(1.54,.41,.59,10458243,Qe,.2,.38,sr),t.vecino(f()<.42?"buganvilia":"arbusto",...Kt(le(Qe,.39,.408)),.59)}}if(Zt)for(let te of[-1,1])for(let Ce of[-H+.11,-.079])Pt(.195,U,.209,9341311,te*(L/2-.091),U*.5,Ce);let ae=le(0,0,0)[1];D(U,ae,()=>mt(J,L,U,et,Ut,V,ye));let Ie=!yt&&f()<.54;He.push([-L*.255,Ie?.94:L*.28,Ie?.088:1.05,Ie?2.12:1.16,Ie?1:0,!yt]),He.push([L*.228,Math.min(L*.284,2.14),1.06,1.12,0,!yt]);let We=ze(0,0,-H,rn);D(U,ae,()=>mt(We,L,U,et,Ut,V,He));for(let te of[-1,1]){let Ce=ze(L*.5*te,0,-H/2,te*rn/2);if(D(U,ae,()=>Ce.f(H,U,b(et,.92),0,U/2,0,Ut,-1,.7)),yt&&te===1&&(dt+yt)%3===0&&xt(()=>{let ke=H*.279;Dt(Ce.sub(ke,1.979,0)),Ce.l(ke+.59,2.38,.046,ke+.59,U+.19,.046,.027,12827822),Ce.l(ke+.59,U+.19,.046,ke+.59,U+.19,-.36,.027,12827822)}),yt||f()<.44){let ke=x(-H*.28,H*.28);Ce.f(1.18,.68,13946563,ke,1.85,.013),Ce.f(1.073,.591,11515326,ke,1.85,.024,un,2),Ce.b(1.23,.071,.22,11775654,ke,1.493,.062)}}if(f()<.54){let te=f()<.52&&!(G&&!yt)?J:We;Dt(te.sub(-.071*L,2.201,.02))}yt===0&&G&&wt(k,j,U,V)}kt(J.sub(0,U,0),L,H,et,ut);let vt=j/2-.122;k.l(vt,.09,-X-.118,vt,W*U-.18,-X-.118,.056,9670534)}function Kt([k,j,X]){return[k,X,j]}function xe(k,j,X){let{b:dt,f:w}=k,U=Math.min(3.76,j*.54),W=-(j-U)/2+.26,V=x(1.71,2.12),G=j-U-.32;dt(G,V,.18,X,j/2-G/2,V/2,0,sr),dt(G+.14,.081,.25,12235944,j/2-G/2,V,0);for(let ut of[-1,1])dt(.24,2.33,.26,X,W+ut*(U/2+.05),1.135,0);dt(U,1.91,.085,4802891,W,.983,-.011,Oe),w(U-.13,1.815,v(Uh),W,.98,.046,un,f()>.48?6:5),dt(.06,1.9,.055,5525319,W,.98,.053,Oe)}function ft(){let k=lc(c?1024:512,c?2048:1024);k.scale(c?1:.5,c?1:.5),k.fillStyle="#d3d0c8",k.fillRect(0,0,1024,2048);let j=(w,U,W,V,G,ut)=>{k.beginPath(),k.lineWidth=G,k.strokeStyle=ut,k.moveTo(w,U),k.lineTo(W,V),k.stroke()},X=(w,U,W,V,G)=>{for(let ut=0;ut<V;ut++){let ct=x(4,22),rt=W+x(-.65,.65),pt=w+Math.cos(rt)*ct,gt=U+Math.sin(rt)*ct;j(w,U,pt,gt,G*x(.6,2.1),"#5244379c"),j(w,U+2,pt,gt+2,.8,"#fffbee96"),f()<.081&&G>1&&X(w,U,W+x(-1.2,1.2),p(3,9),G*.53),w=pt,U=gt}};for(let w=0;w<5;w++){let U=Math.round(w*409.6);for(let W=0;W<3;W++){let V=W*341;k.fillStyle=v(["#ffffff14","#5447340c","#fff4e81d","#303a420d"]),k.fillRect(V,U,342,410)}j(0,U,1024,U,2.1,"#352f2970"),w&&X(x(200,800),U,x(-1.94,1.41),p(9,35),x(.78,1.64))}for(let w of[340,684])j(w,0,w,2048,2,"#39312980");for(let w=0;w<19;w++)X(x(0,1024),x(0,2048),x(0,or),p(3,19),x(.43,1.5));for(let w of[-1,1])for(let U of[512+w*113,512+w*287,512+w*485]){let W=k.createLinearGradient(U-71,0,U+71,0);W.addColorStop(0,"#53494000"),W.addColorStop(.5,"#50483f2e"),W.addColorStop(1,"#50483f00"),k.fillStyle=W,k.fillRect(U-71,0,142,2048)}for(let w=0;w<(c?5200:1800);w++){let U=x(-25,1024),W=x(0,2048);j(U,W,U+x(2,82),W+x(-2,2),x(.4,1.8),w%2?"#fff8f229":"#503d3419")}let dt=k.createLinearGradient(0,0,1024,0);return dt.addColorStop(0,"#635138a0"),dt.addColorStop(.062,"#76634f05"),dt.addColorStop(.939,"#77645505"),dt.addColorStop(1,"#655243b3"),k.fillStyle=dt,k.fillRect(0,0,1024,2048),Oh(k,8)}let Te=new nn(n),be=[];function Ae(k,j,X,dt,w,U,W){let V=E;E=Te,$(En,W,k,j,X,dt),be.push(0,w,0,U,1,U,0,w,1,U,1,w),E=V}function qt(k,j,X,dt){let{b:w}=k;w(j,.018,.74,4407873,0,X,dt,Oe),w(j-.066,.011,.65,2368547,0,X+.009,dt);for(let U=-4;U<=4;U++)w(j-.052,.012,.031,6447196,0,X+.019,dt+U*.071,Oe);w(.039,.016,.64,6512213,0,X+.016,dt,Oe)}function en(k,j,X){let{p:dt}=k;for(let w=0;w<6;w++){let U=w*.165-.495,W=U+.165,V=X+.004+.106*Math.sin(w*rn/6),G=X+.004+.106*Math.sin((w+1)*rn/6);$(cc,6841440,dt(-j,V,U),dt(-j,G,W),dt(j,G,W),dt(j,V,U));for(let ut=-j+.11;ut<j-.4;ut+=.83)if(f()>.063){let ct=V+.005,rt=G+.005;$(En,b(13413732),dt(ut,ct,U),dt(ut,rt,W),dt(ut+.405,rt,W),dt(ut+.405,ct,U))}}}function he(k,j,X,dt,w){let{p:U}=k,W,V,G=U(j,dt+.007,X),ut=ps(11741+(w*1e4|0));for(let ct=0;ct<=18;ct++){let rt=or*ct/18,pt=w*x(.65,1.185),gt=Math.cos(rt)*pt,L=-Math.sin(rt)*pt*1.56,H=1.02+ut()*.32,J=U(j+gt,dt+.009,X+L),et=U(j+gt*H,dt+.004,X+L*H);ct&&($(cc,b(8946813,.87+ut()*.067),G,W,J,J),$(cc,b(9341313),W,V,et,J)),W=J,V=et}}function fe(k,j,X,dt,w,U,W,V=!1){let{b:G}=k,ut=W?.056:.144;G(X,.26,dt-.013,b(11906980),j*(.071+X/2),U+ut-.13,w);let ct=V?f()<.89?10047040:10778983:f()<.21?11704675:10262413;G(.168,.255,dt-.008,b(ct),j*.074,U+ut-.114,w),G(.214,.039,dt,9735294,-j*.107,U-.017,w)}function Z(k,j){let X=1;for(;X<k.length-1&&k[X][1]<j;)X++;let[dt,w]=[k[X-1],k[X]];return Gr(dt[0],w[0],(j-dt[1])/(w[1]-dt[1]))}function F(k,j){let X=Z(k,j);return K(X,j,Math.atan2(Z(k,j+.1)-Z(k,j-.1),.2))}I();let _t=[...new Set([...s.este,...s.oeste].map(k=>k[1]))].sort((k,j)=>k-j),Ot=(k,j)=>[Z(k,j),-.52,j];for(let k=1;k<_t.length;k++){let j=_t[k-1],X=_t[k];Ae(Ot(s.oeste,j),Ot(s.oeste,X),Ot(s.este,X),Ot(s.este,j),j/19,X/19,13749703)}for(let k of[-1,1]){let j=k<0?s.oeste:s.este;for(let X=1;X<j.length;X++){let dt=j[X-1],w=j[X],U=Bo(dt,w),W=Math.round(U/2.16);for(let V=0;V<W;V++){let G=Gr(dt[1],w[1],(V+.5)/W),ut=F(j,G),ct=k>0?G>8.4&&G<18.4||Math.abs(G-6)<2.61||Math.abs(G+37)<1.5:V%8===3;fe(ut,k,k<0?1.79:1.43,U/W,0,-.52,ct,k>0&&G<17&&G>-44.6),(X*7+V)%13===4&&qt(ut.sub(-.36*k,0,0),.43,-.51,0)}}}for(let k=0;k<22;k++){let j=-58+k*5.18,X=F(s.eje,j);Math.abs(j-22)>1.7&&X.b(.106,.012,2.05,b(12365188),0,-.514,0),k%3===1&&he(X,x(-2.61,2.52),x(0,2),-.52,x(.21,.54))}for(let k of[-54,50])en(F(s.eje,k),(Z(s.este,k)-Z(s.oeste,k))*.43,-.52);for(let k of[-28,-5.5,12.5]){let{p:j,f:X,b:dt}=F(s.este,k);E.de(Oe).cil(.031,.041,2.64,7433577,...j(.34,.83,0),7),dt(.45,.496,.033,11249825,.34,1.95,.046,Oe),X(.432,.478,16775148,.34,1.95,.065,un,14)}let Rt=ps(1816);for(let k=2;k<s.barda.length;k++)if(k!==5){let j=s.barda[k-1],X=s.barda[k];for(let dt=0;dt<6;dt++){let[w,U]=Xf(j,X,Rt()),W=.073+Rt()*.139;for(let V=0;V<5;V++)t.vecino("pasto",w-.165-Rt()*.08,U+Rt()*.34,-.392,W*(.63+Rt()*.73),8688983)}}let Gt=[];function Nt(k,j,X,dt={}){let w=Bo(k,j),U=K(...k,Math.atan2(j[0]-k[0],j[1]-k[1])),W=dt.y??-.52,V=X/2,G=Math.ceil(w/2.41),ut=w/G,{p:ct,sub:rt}=U;Ae(ct(-V,W,0),ct(-V,W,w),ct(V,W,w),ct(V,W,0),.326,.326+w/19,dt.color||11052703);for(let pt of[-1,1])for(let gt=0;gt<G;gt++){let L=(gt+.5)*ut;dt.corte&&dt.corte(L,pt)||(fe(rt(pt*V,0,0),pt,1.3,ut,L,W,gt%5===3),gt%14===8&&c&&qt(rt(pt*(V-.38),0,0),.41,W+.012,L))}for(let pt=8;pt<w-2;pt+=x(8,24))he(U,x(-V+1,V-1),pt,W,x(.27,.74));if(dt.postes){let pt=[];for(let gt=8;gt<w;gt+=24)pt.push(rt(dt.postes*(V+.43),0,gt,dt.postes<0?0:rn));Gt.push(pt)}return{m:U,d:w,w:V,h:W}}function Tt(k,j,X,dt,w,U={}){let{m:W,w:V,h:G}=k,ut=(dt-X)/w,ct=X;for(let rt=0;rt<w;rt++){let pt=rt===w-1?dt:X+(rt+1+x(-.13,.13))*ut,gt=(ct+pt)/2,L=pt-ct,H=U.local&&(rt%5===2||rt===5);ct=pt;let J=U.angosto||H?x(.43,1.33):rt%4===1?x(2.4,3.68):x(.83,2.41),et=W.sub(j*(V+1.44),G+.154,gt,-j*rn/2),vt=(U.fondo||12)-J-x(.18,1.13),yt=L-x(.29,.79);et.b(L-.034,.319,J+1,b(10986136),0,-.164,-J*.5-.403),se(et.sub(0,0,-J),yt,vt,rt,H),!H&&!U.angosto&&rt%4===1&&xe(et,yt,b(v(rr))),U.angosto||(et.b(.163,1.49,vt+J-.53,11972516,L/2-.082,.46,-(vt+J)/2-.29,sr),rt%3===0&&t.vecino(rt%2?"ficus":"jacaranda",...Kt(et.p(yt/2-.51,0,-.72)),x(.57,.83)))}}q("Aceras de Durango"),I();let At=Nt([-16,-61.4],[105,-47.5],7.82,{postes:-1,corte:(k,j)=>k<5||k>115&&j<0});q("Aceras norte"),I();let Vt=Nt([105,-47.5],[69,40.5],7.86,{postes:-1,y:-.512,corte:k=>k<4||k>91});Nt([105,-47.5],[118,-45.98],7.82,{y:-.501,corte:k=>k<3.87}),Nt([69,40.5],[118,42.5],7.54,{postes:1,y:-.503,corte:k=>k<4}),q("Aceras oriente"),I(),Nt([-16.2,-61.5],[-9.5,-84.6],8.4,{y:-.497,corte:k=>k<5}),Nt([-55.18,61.89],[-62,82.4],9.1,{y:-.521});let at=Nt([-70.5,-84.5],[-75.5,81],7.4,{postes:1});Nt([-90.1,-64.7],[-16.4,-61.63],7.5,{y:-.529,corte:k=>Math.abs(k-20)<5.5}),Nt([-74.4,41.44],[-48,42.1],7.31,{y:-.531});for(let k of[16.3,47,77])z(Vt.m,2.88,Vt.h,k,rn);z(Vt.m,-2.71,Vt.h,55.2);for(let k of[43,83])z(At.m,2.85,At.h,k,rn);en(Vt.m.sub(0,0,68),3.44,Vt.h),en(At.m.sub(0,0,66.4),3.37,At.h);let Et=Te.malla(S.recibe(r.clona({map:ft()})));Et.geometry.setAttribute("uv",new me(be,2)),Et.castShadow=!1,Et.name="Rodaduras",l.add(Et),q("Banquetas"),I(),f=ps(818520508),Tt(At,-1,6.11,94,11,{fondo:10.51,angosto:!0}),Tt(At,1,9.82,115,12,{fondo:12.55,local:!0}),bt("Norte"),I(),f=ps(3635110095),Tt(Vt,-1,9.1,91,10,{fondo:10.48,angosto:!0}),Tt(Vt,1,14,84,9,{fondo:13.5,local:!0}),bt("Oriente"),I(),f=ps(2121142110);let St=s.oeste,Wt=St.at(-1)[1]-St[0][1];for(let k=0;k<14;k++){let j=-61.8+Wt*(k+.5)/14;if(k===0||Math.abs(j-42.1)<5.1||j>48)continue;let X=Z(St,j),dt=Math.atan2(Z(St,j+4)-Z(St,j-4),8),w=K(X,j,dt).sub(-2.16,-.356,0,rn/2),U=[1,3,6,9].includes(k),W=Math.abs(j-9)<4?3.64:U?.94:x(1.42,3),V=j<-30?7.72:8.12,G=j>22?x(6.4,8):x(8.4,11.3);w.b(V+.19,.36,W+.97,b(11380893),0,-.189,-W*.5-.26),se(w.sub(0,0,-W),V,G,k,U),(k===2||k===10)&&xe(w,V,b(v(rr))),k%3===2&&t.vecino(k%2?"palma":"ficus",...Kt(w.p(-V*.4,0,-1.03)),.78)}Tt(at,1,26,84,7,{fondo:11}),bt("Durango"),E=i,E.de(cc).caja(80,.11,30,8750465,50,-.635,60),E.de(Oi).caja(48,2.38,22,11644837,62,.59,59),E.de(Wf);for(let k of[-1,1]){E.mete(new Mn(48.55,.12,11.42),k>0?8756137:9677238,62,2.12,59+k*5.65,0,k*.056);for(let j=0;j<=40;j++){let X=38+j*1.2;it([X,2.48,59],[X,1.85,59+k*11.3],.027,7440534)}}E.de(Oe).caja(48.7,.13,.36,7769758,62,2.48,59);for(let k=0;k<4;k++)E.caja(.075,1.92,3.75,6647928,37.96,.39,51+k*5.2),E.caja(.13,.1,4,9671307,37.91,1.4,51+k*5.2);for(let k=0;k<10;k++)E.de(En).caja(5.1,.018,.09,13025971,15,-.568,47+k*2.65);Gt.push([-57,-32,-7,18,43,60].map(k=>F(s.oeste,k).sub(-.63,0,0)));function zt(k,j,X,dt,w=10){let U=k;for(let W=1;W<=w;W++){let V=W/w,G=Xf(k,j,V);G[1]-=dt*(Math.cosh(1)-Math.cosh(2*V-1))/(Math.cosh(1)-1),it(U,G,X,3420980,3),U=G}}I();let Ht=[];for(let k of Gt){let j;k.forEach(({p:X,b:dt,l:w,f:U},W)=>{let V=x(8.72,9.42),G=V-1.82;E.de(En).cil(.107,.179,V+.51,10263185,...X(0,V/2-.255,0),c?9:6),dt(2.16,.115,.136,6641480,0,V-.5,0),dt(.79,.075,.077,4935241,0,V-2.67,.09,Oe);let ut=[];for(let rt of[-.91,0,.91])E.de(Oe).cil(.058,.068,.214,6447964,...X(rt,V-.341,0),6),ut.push(X(rt,V-.256,0));if(ut.push(X(-.316,V-2.62,.12),X(.29,V-2.62,.12),X(.158,V-3.1,0)),Ht.push(ut[3]),j&&ut.forEach((rt,pt)=>{!c&&pt%2===0||zt(j[pt],rt,pt===5?.025:.012,pt<3?.63:pt===5?1.13:.82,c?12:6)}),j=ut,W%3===1){dt(.84,.078,.81,6514533,-.35,G-.55,0,Oe),E.de(Oe).cil(.344,.344,1.025,9542551,...X(-.434,G,0),12);for(let rt of[-.48,.391,.52])E.cil(.363,.363,.054,7634553,...X(-.434,G+rt,0),10);for(let rt of[-1,1])E.cil(.046,.06,.19,6509640,...X(-.43,G+.62,rt*.17),6),w(-.43,G+.73,rt*.17,rt*.88,V-.29,0,.013,3355186);dt(.29,.39,.19,7897211,.17,V-2.53,.18,Oe),U(.18,.28,14141072,-.44,G,.35)}w(0,G+.19,0,1.13,G+.88,0,.043,8751496),w(1.13,G+.88,0,2.44,G+1.02,0,.038,8751496),w(0,G-.24,0,1.18,G+.87,0,.021,7567477),dt(.74,.15,.35,7436407,2.53,G+.98,0,Oe),dt(.55,.056,.29,14802117,2.57,G+.88,0);let ct=X(2.57,G+.845,0);if(h.push(ct),S.poste(ct[0],ct[2]),c){for(let rt of[2.39,2.56,G+.18])E.de(Oe).cil(.169,.169,.045,6449508,...X(0,rt,0),9);dt(.14,.22,.025,12101502,0,2.05,.158,Oe)}})}for(let k of lt){let j=17,X;for(let dt of Ht){let w=Math.hypot(dt[0]-k[0],dt[2]-k[2]);w<j&&(X=dt,j=w)}X&&c&&zt(X,k,.011,.056*j,7)}let oe=F(s.oeste,18).sub(-.63,0,0,.54);oe.b(1.09,.284,.048,3622464,0,3,.166,Oe),oe.f(1.065,.27,15394522,0,3,.194,un,15),q("Red el\xE9ctrica"),I();function Me(k){let j=Z(s.este,k),X=Z([[-29.1,3.5],[-30.3,8.4],[-28.2,15],[-32.5,18.2],[-39.5,42]],k);return[[j+1.38,-.399,k],[X+.22,k>8.4&&k<18.2?.013:-.22,k]]}for(let k=0;k<8;k++){let j=8.4+1.225*k,[X,dt]=Me(j),[w,U]=Me(j+1.225);if(dt[1]=U[1]=.01,$(En,b(11906721),X,w,U,dt),k>0&&it(X,dt,.009,7892578,3),k===0||k===7){let W=k===0?dt:w,V=k===0?X:U;$(En,10064262,W,V,[V[0],-.7,V[2]],[W[0],-.7,W[2]])}}for(let k=0;k<5;k++){let j=18.2+4.6*k,[X,dt]=Me(j),[w,U]=Me(j+4.6);dt[1]=U[1]=-.46,$(Dm,b(10785657),X,w,U,dt)}for(let k of[-40,-16,-6,17.9,35.6]){let j=F(s.oeste,k),X=.96;E.de(Oe).cil(.326,.345,.029,7828589,...j.p(X,-.518,0),16).cil(.29,.29,.018,5262919,...j.p(X,-.496,0),16);for(let dt=-3;dt<=3;dt++){let w=.074*dt;j.b(2*Math.sqrt(.076-w*w),.01,.014,8420210,X,-.485,w,Oe)}}let Bt=K(65,-12.8,-.07,3.05),{b:Qt,p:ve,f:Yt,l:Ue}=Bt;Qt(13.17,2.92,5.65,11577755,.15,1.438,-.172,Oi);let cn=[[-4.69,1.78,.98,1.21,0,!0],[-1.55,1.65,.98,1.21,0,!0],[1.18,1.69,.98,1.21,0,!0],[4.69,1.91,.98,1.21,0,!0]],ei=4607049;D(2.98,3.05,()=>mt(Bt.sub(0,0,3),13.6,2.956,14209219,Oi,ei,cn));let $i=Bt.sub(-6.81,0,0,-rn/2);D(2.98,3.05,()=>mt($i,6,2.954,13617596,Oi,ei,[[-1.65,.96,.04,2.12,1],[.53,1.12,1.36,.72,0,!0]])),Qt(.17,2.93,6,12302512,6.72,1.46,0),Qt(14,.16,6.5,12172473,0,3.04,0,Wf),Qt(13.67,.22,.17,8419953,0,.116,3.016),Qt(13.96,.125,.14,10066840,0,2.932,3.195,Oe);for(let k of[-6.57,6.57])Ue(k,.02,3.12,k,2.98,3.12,.053,8749689,6);Dt($i.sub(2.05,1.96,0)),$i.b(.21,.34,.1,7107955,-.78,1.43,.046,Oe),$i.l(-.78,0,.071,-.78,2.81,.071,.019,7499107),zt(ve(-5.6,2.86,3.08),ve(6.59,2.87,3.12),.018,.16),q("Acceso y caseta");function Xn(k,j,X,dt,w,U,W=!1,V=!1){let G=U<(c?210:151),ut=U<(c?147:112),ct=x(2.68,3.17),rt=V||f()<.49?1:f()<.76?2:3,pt=st(k+Math.sin(w)*dt*.31,j+Math.cos(w)*dt*.31)+.39,gt=K(k,j,w,pt),L=b(v(rr)),H=b(v(jf)),J=dt*.5,et=v(Uh),vt=rt>1&&f()<(G?.62:.32),yt=X,It=dt,Zt=0,Ut=0,ee=L;G&&(gt.b(X+.54,.265,dt+2.22,10261126,0,-.184,.443),f()<.41&&gt.b(X+.42,x(.46,1.05),.19,ee,0,.24,J+1.31));for(let ne=0;ne<rt;ne++){let le=(ne+1)*ct,ze=ne===rt-1,ye=ne*ct;vt&&ze&&(yt=X*x(.55,.95),It=dt*x(.53,.91),Zt=(X-yt)*(f()<.5?.48:-.48),Ut=(dt-It)*x(-.47,.45),ee=b(f()<.44?v(rr):L,.88));let He=It*.5,ae=yt*.5,Ie=gt.sub(Zt,0,Ut);for(let We of[-1,1]){let te=Ie.sub(0,0,He*We,We<0?rn:0),Ce=Ie.sub(We*ae,0,0,We*rn/2),ke=G||ne===0||ze,jn=ne===0?p(16,22):p(23,29);if(ke?te.f(yt,ct,ee,0,ye+ct*.5,0,Oi,jn,.65):te.f(yt,ct,ee,0,ye+ct*.5,0,Oi,-1,.78),!ne){let Qe=b(L,.69);te.f(X,6.06,Qe,0,-3.03,0,En,-1,.42),Ce.f(dt,6.06,Qe,0,-3.03,0,En,-1,.42)}let lr=W||G&&f()<.76;if(Ce.f(It,ct,b(ee,.88),0,ye+ct*.5,0,Oi,lr?W?p(23,29):p(30,31):-1,.7),ut&&ne===0&&We===1){let Qe=yt*x(.37,.62),Wr=(yt-Qe)*-.41;te.b(Qe,2.23,.091,5132370,Wr,1.133,.041),te.f(Qe-.12,2.095,et,Wr,1.128,.096,Oe,f()<.5?4:6),te.b(Qe+.27,.18,.26,ee,Wr,2.322,.048),f()<.21&&Lt(te.sub(Wr,2.63,.13),Qe+.08,!0)}if(G&&f()<.23){let Qe=x(-.24,.25)*It;Ce.b(.93,.62,.41,12170926,Qe,ye+2.32,.189),Ce.f(.52,.53,15000794,Qe-.134,ye+2.31,.403,un,7)}if(G&&ne>0&&f()<.38){let Qe=yt*x(.38,.83);te.b(Qe,.115,.74,12630187,-yt*.058,ye,.36),ut&&f()<.39?Mt(te.sub(-yt*.058,ye,.68),Qe,.93,et):te.b(Qe,.71,.128,f()<.53?ee:et,-yt*.058,ye+.36,.68)}if(ke&&f()<.31){let Qe=ne?14:jn%2?121:68,Wr=jn===28?3:jn===19||jn===25?1:2,$f=(247-Qe)/Wr,Bh=yt*((Qe+$f*.264)/256-.5),Qf=Bh+Math.min(1.75,yt*$f*.00183);d.push([te.p(Bh,ye+1.02,.038),te.p(Qf,ye+1.02,.038),te.p(Qf,ye+2.04,.038),te.p(Bh,ye+2.04,.038)])}}if(ze||vt&&ne===rt-2){let{p:We,b:te}=Ie;if($(En,ze?H:11644066,We(-ae,le,-He),We(-ae,le,He),We(ae,le,He),We(ae,le,-He),x(.66,.85)),G)for(let ke of[-1,1])te(yt+.19,.31,.193,ee,0,le+.057,ke*He),ut&&te(.151,.26,It,ee,ke*ae,le+.023,0)}}let Pt=rt*ct;if(g.proyecta(gt,X,dt,vt?Pt-ct:Pt),vt&&g.proyecta(gt.sub(Zt,Pt-ct,Ut),yt,It,ct),G&&f()<.53){let ne=(f()<.5?-1:1)*.47*dt;for(let le of[-1,1])gt.b(.096,Pt+.71,.105,10459014,X*.497*le,Pt*.5+.28,ne);gt.b(.13,Pt+.16,.113,7564389,-X*.41,Pt*.5,dt/2+.076)}if(G&&f()<.34){let ne=Zt-yt*.256,le=Ut-It*.24;gt.b(2.23,1.97,2.51,b(v(rr)),ne,Pt+.98,le),gt.b(2.41,.155,2.66,b(H,.84),ne,Pt+1.98,le)}if(f()<(G?.65:.21)){let ne=Zt+.248*yt,le=Ut+.24*It,ze=v([3552049,3750715,3487285,10719350]);G?(E.de(un).cil(.48,.54,1.12,ze,...gt.p(ne,Pt+.57,le),6),gt.b(.55,.143,.55,3420978,ne,Pt+1.175,le)):gt.b(.91,1.06,.91,ze,ne,Pt+.53,le)}if(ut&&f()<.26)for(let ne of[-1,1])gt.b(.043,1.43,.043,Fh,Zt+ne*(yt*.5-.32),Pt+.71,Ut+It*.5-.16)}let ci=52,Un=41.5,Qi=-90,Ti=-84;function Bi(k,j,X,dt,w){let U=Math.ceil(dt/(w<219?3.5:7)),W=(G,ut)=>X?Q(k+G,j+ut):Q(k+ut,j-G),V=(G,ut,ct=0)=>ot(...W(G,ut),.245+ct+ds((w-156)/168)*.18);for(let G=0;G<U;G++){let ut=dt*G/U,ct=dt*(G+1)/U,rt=V(-3.53,ut),pt=V(3.53,ut),gt=V(-3.53,ct),L=V(3.53,ct);if($(cc,X?8815229:9013125,rt,gt,L,pt),w<244&&ut>3.22&&ct<=dt-3.22)for(let H of[-1,1]){let J=H<0?-4.93:3.52,et=H<0?-3.52:4.93;$(En,11183256,V(J,ut,.12),V(J,ct,.12),V(et,ct,.12),V(et,ut,.12))}}}function cr(k,j,X){let dt=Qi+k*ci,w=Ti+j*Un,U=X<183,W=X<(c?286:180);if(X<(c?416:286)&&(Bi(dt,w,!0,Un,X),Bi(dt,w,!1,ci,X),k===-1&&j>=0&&j<4&&Bi(dt+ci,w,!0,Un,X),j===-1&&k>=0&&k<4&&Bi(dt,w+Un,!1,ci,X)),X>246&&f()<.24)return;let V=W?p(4,6):p(3,5);for(let G of[-1,1]){let ut=(ci-11)/V,ct=5.56;for(let rt=0;rt<V;rt++){let pt=5.56+(rt+1+(rt<V-1?x(-.21,.2):0))*ut,gt=(Un-14)*.5-x(.68,3.37),L=w+Un*.5+G*(Un*.5-6.33-gt/2),H=Q(dt+ct,L),J=Q(dt+pt,L);ct=pt;let et=(J[0]+H[0])/2,vt=(H[1]+J[1])/2,yt=Bo(H,J)-x(.57,1.19),It=-Math.atan2(J[1]-H[1],J[0]-H[0])+(G<0?rn:0);if(f()<(U?.052:X<268?.13:.33)){f()<.77&&t.vecino("lejos",et,vt,st(et,vt),x(.65,1.52),14864301);continue}Xn(et,vt,yt,gt,It,X,rt===0||rt===V-1)}if(f()<.96){let[rt,pt]=Q(dt+x(5,ci-5),w+Un*.5+G*(Un/2-5.32));if(t.vecino("lejos",rt,pt,st(rt,pt)+.14,x(.66,1.43),v([12105367,11314560,15000004])),U)for(let gt of[3.94,7.3])t.vecino("lejos",rt+gt,pt,st(rt+gt,pt)+.09,x(.48,1.18),14408905),g.proyecta(K(rt+gt,pt,0,st(rt+gt,pt)),2.3,2.7,3.22)}}if(X<308){let[G,ut]=Q(dt+6,w+4.21),ct=st(G,ut);if(m.push([G,ct+6.4,ut]),U){let[rt,pt]=Q(dt+ci+6,w+4.21),gt=st(rt,pt);for(let[L,H,J]of[[G,ut,ct],[rt,pt,gt]]){let et=K(L,H,0,J);et.b(.17,8,.17,7960174,0,4,0),et.b(.12,.113,1.65,6578004,0,7.69,0)}if(c)for(let L of[-.59,.59])zt([G,ct+7.76,ut+L],[rt,gt+7.76,pt+L],.021,1.83,6)}}}f=ps(2662562422);let wi=Array.from({length:8},()=>[]);for(let k=-11;k<15;k++)for(let j=-8;j<12;j++){if(j>=0&&k>=0&&j<4&&k<4)continue;let X=Qi+(j+.5)*ci,dt=Ti+(k+.5)*Un,w=Math.hypot(X,dt);if(w>(c?462:335))continue;let U=Math.floor((Math.atan2(dt,X)+rn)*8/or)%8;wi[U].push([j,k,w])}wi.forEach((k,j)=>{I();for(let X of k)cr(...X);q("Ladera "+j,!0)}),I();for(let k=0;k<6;k++)Xn(-60.7+7.33*k,-73.8,6.75,8.19,.053,104,!0);for(let k=0;k<12;k++)Xn(-82.17,-53+7.17*k,6.81,5.01,rn/2,107,!0);for(let k=0;k<5;k++)Xn(109.21,3.74+7.17*k,6.92,5.92,rn/2,112,!0);for(let k=0;k<4;k++)Xn(108.1,50+7.28*k,6.95,9.13,rn/2,129,!0);for(let k=0;k<3;k++)Xn(96.35,51.21+9.26*k,8.84,8.82,-rn/2,118,!0,!0);for(let k=0;k<7;k++)Xn(53+k*8.48,-75.21,8,6.1,rn,135,!0);for(let k=0;k<4;k++)Xn(-64.27-.41*k,10.42+k*7.56,6.97,6.42,-rn/2,109,!0);for(let k=0;k<3;k++)Xn(-47.92-1.56*k,-53.1+k*7.62,6.95,6.31,-rn/2,93,!0);q("Manzanas interiores",!0);let Fn=(c?66661:27210)-2*d.length,zi=Float32Array.from({length:Fn},()=>e()-.5);function di(k,j){let X=Math.floor(k),dt=Math.floor(j),w=k-X,U=j-dt,W=((X+241*dt)%Fn+Fn)%Fn;return Gr(Gr(zi[W],zi[(W+1)%Fn],w),Gr(zi[(W+241)%Fn],zi[(W+242)%Fn],w),U)}function ts(){let k=(ct,rt)=>{let pt=[ct,rt];for(let gt=ct;gt>-716;)gt-=gt<-454?24:gt<-265?11:c?6:8,pt.unshift(gt);for(let gt=rt;gt<716;)gt+=gt>454?24:gt>265?11:c?6:8,pt.push(gt);return pt},j=k(-85,112),X=k(-77,75);for(let ct=-73;ct<109;ct+=9)j.splice(j.findIndex(rt=>rt>ct),0,ct);for(let ct=-71;ct<73;ct+=9)X.splice(X.findIndex(rt=>rt>ct),0,ct);let dt=j.length,w=X.length,U=new dn(1,1,dt-1,w-1),W=U.attributes.position,V=new Float32Array(dt*w*3),G=0;for(let ct of X)for(let rt of j){let pt=st(rt,ct);W.setXYZ(G,rt,pt-.046,ct);let gt=di(rt*.084+Math.sin(ct*.053)*1.5,ct*.042)+.4*di(rt*.54,ct*.19),L=ds(.39+di(rt*.039,ct*.037)*.99+gt),H=qf(8944477).lerp(qf(12298893),L).multiplyScalar(.9+gt*.3);V[G*3]=H.r,V[G*3+1]=H.g,V[G*3+2]=H.b,G++}U.setAttribute("color",new tn(V,3)),U.computeVertexNormals();let ut=new Ve(U,M);ut.name="Ca\xF1adas",ut.userData.sinAO=!0,l.add(ut)}ts();function qn(){let k=c?448:224,j=c?6:3,X=lc(224*j,192*j),dt=lc(k,k),w=dt.createImageData(k,k),U=w.data;for(let pt=0,gt=0;pt<k;pt++)for(let L=0;L<k;L++,gt+=4){let H=L*224/k-96,J=pt*192/k-96,et=di(H*.109,J*.119),vt=di(H*.48,J*.63),yt=di(H*1.71,J*1.62),It=Hf(H,J),Zt=ds((It-.51)*2.43+.28*yt),Ut=154+et*34+vt*27+yt*37;U[gt]=Ut+Zt*19,U[gt+1]=Ut-13+Zt*11,U[gt+2]=Ut-32-Zt*15+vt*14,U[gt+3]=255}dt.putImageData(w,0,0),X.drawImage(dt.canvas,0,0,X.canvas.width,X.canvas.height),X.scale(j,j),X.translate(96,96);for(let pt of[a,o]){X.beginPath();for(let gt of pt)X.lineTo(...gt);X.closePath(),X.lineJoin="round";for(let gt of[2.3,1.34,.74,.38])X.lineWidth=gt,X.strokeStyle="#432f211b",X.stroke()}for(let[pt,gt,L,H]of[[29.5,42,.18,1.64],[33,39,-.12,1.58],[66,36,2.73,1.72],[-70,-34,.38,1.68],[-32,51,.15,1.86]]){X.save(),X.translate(pt,gt),X.rotate(L);for(let J of[-.5,.5]){X.beginPath(),X.moveTo(-7,H*J),X.bezierCurveTo(5,H*J,9,H*J-5,27,H*J-7);for(let[et,vt]of[[1.42,"#c7b8a626"],[.51,"#ecdac043"],[.24,"#6857423e"]])X.lineWidth=et,X.strokeStyle=vt,X.stroke();X.setLineDash([.069,.139]),X.strokeStyle="#69574555",X.stroke(),X.setLineDash([])}X.restore()}for(let pt=0;pt<(c?6200:1600);pt++){let gt=x(22,76),L=f()<.53?x(27,45):x(-38,-10);X.fillStyle=v(["#69543759","#d2c5a277","#f0deae80","#866b4867"]),X.fillRect(gt,L,x(.064,.257),x(.064,.186))}let W=new nn(n);W.de(Dm).caja(224,.3,192,16777215,16,-.87,0);let V=new ss(o.map(([pt,gt])=>new Ft(pt,-gt)));W.mete(new vr(V).rotateX(-rn/2),16777215,0,3.05,0);let G=W.malla(r.clona({map:Oh(X)})),ut=G.geometry,ct=ut.attributes.position,rt=new Float32Array(2*ct.count);for(let pt=0;pt<ct.count;pt++)rt[pt*2]=(ct.getX(pt)+96)/224,rt[pt*2+1]=.5-ct.getZ(pt)/192;ut.setAttribute("uv",new tn(rt,2)),G.name="Terrenos",G.castShadow=!1,l.add(G)}qn(),I();for(let[k,j]of o.map((X,dt)=>[X,o[(dt+1)%o.length]])){let X=Xf(k,j,.5),dt=K(...X,-Math.atan2(j[1]-k[1],j[0]-k[0]));dt.b(Bo(k,j)+.08,.123,.36,10985876,0,3.048,0);let w=Math.floor(Bo(k,j)/3.75);for(let U=0;U<w;U++){let W=((U+.5)/w-.5)*Bo(k,j);dt.b(.246,3.02,.41,10656913,W,1.504,0)}}function Hr(k,j,X,dt,w){let U=j+dt*x(.27,.73),W=[k-.14*dt,U,X+.06*dt],V;for(let G=0;G<=5;G++){let ut=G*or/5,ct=[k+Math.cos(ut)*dt,j-.019,X-Math.sin(ut)*dt*.87];V&&$(En,w,V,ct,W,W,.54),V=ct}}let ki=(k,j)=>{let X=!1;for(let dt=0,w=o.length-1;dt<o.length;w=dt++){let[U,W]=o[dt],[V,G]=o[w];W>j!=G>j&&k<U+(V-U)*(j-W)/(G-W)&&(X=!X)}return X};for(let k=0;k<(c?365:97);k++){let j=k%2,X=j?x(36,78):x(25.8,56),dt=j?x(-35,-12.5):x(28.4,44.63);if(j&&(!ki(X,dt)||X>56&&dt>-17))continue;let w=j?3.05:-.72,U=x(.052,.163),W=b(v([9470059,9797218,10984326,11642007]));for(let V=0;V<(c?5:2);V++)Hr(X+x(-.48,.48),w,dt+x(-.54,.54),U*x(.33,1.19),W);k%22===1&&E.de(un).caja(.185,.024,.13,v([13880257,9667694,11709069]),X,w+.018,dt,x(0,rn))}return q("Muro y talud"),{grupo:l,focos:h,lejanas:m,prendidas:d,estacionados:u}}var{LISO:Yf,CONCRETO:ms,ESTUCO:ar,ASFALTO:Fm,PASTO:Om,MADERA:Oy,LAMINA:By,METAL:Vr,BLOCK:Bm,TIERRA:zy,PANEL:Zf,LOSETA:ky}=jt,je=3.7,Gy=15905076,Ns=(i,t,e)=>new nt(i,t,e),zm=i=>new ss(i.map(([t,e])=>new Ft(t,-e))),gs=(i,t)=>new vo(zm(i),{depth:t,bevelEnabled:!1}).rotateX(-Math.PI/2),Us=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[c,l]=i[r];a>e!=l>e&&t<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n},Jf=7,Ne=()=>((Jf=Jf*16807%2147483647)-1)/2147483646;function km(i,t,e){Jf=7;let n=t.m,s=matchMedia("(prefers-reduced-motion: reduce)").matches,r=matchMedia("(max-width: 640px)").matches||matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<600?1:2,o=new sh({antialias:r===1,powerPreference:"high-performance"});o.setPixelRatio(Math.min(devicePixelRatio,2)),o.shadowMap.autoUpdate=!1,i.prepend(o.domElement);let a=new mr,c=new Jn(34,1,.4,900),l={autos:[[-2,3.4,40],[-12,1,27],1],pie:[[42.5,2.3,15],[35,2.2,2],1],terraza:[[21,21,20],[10,15.8,1],1],entrada:[[-30,2,40],[-8,7.5,10],1],frente:[[-34,60,104],[16,2,0]],canchas:[[84,40,62],[30,1,1]],arriba:[[20,158,6],[20,0,-4]]},h=new ch(c,o.domElement);c.position.set(...(l.inicio=[[52,62,104],[18,2,-2]])[0]),h.target.set(...l.inicio[1]),h.enableDamping=!s,h.minDistance=5,h.enablePan=!1,h.enableZoom=!1;let m=sm({r:o,es:a,cam:c,nivel:r,caja:i}),d=m.sol,u=Jp({r:o,nivel:r,azar:Ne}),f=Em({nivel:r}),x=()=>new nn(r),p=x(),v=Nh({azar:Ne,nivel:r}),{arbol:b,palma:g,arbusto:_}=v,M=Up({azar:Ne,nivel:r}),T=(L,H,J=0,et=.06)=>M.pon(L,H,J,et),y=[],S=(L,H,J=.1)=>y.push([L,H,J]),R=x(),A=(L,H,J,et,vt,yt)=>R.caja(L,H,J,16773583,et,vt,yt),E=n.calle,P=(L,H)=>L.map(([J,et])=>[J+H,et]),O=L=>{let H=E.eje,J=1;for(;J<H.length-1&&H[J][1]<L;)J++;let[et,vt]=[H[J-1],H[J]],yt=(L-et[1])/(vt[1]-et[1]);return[et[0]+(vt[0]-et[0])*yt,Math.atan2(vt[0]-et[0],vt[1]-et[1])]};for(let[L,H]of E.estacionados)T(L,H,O(H)[1],-.52);for(let L=1;L<E.barda.length;L++){let[H,J]=[E.barda[L-1],E.barda[L]],et=J[0]-H[0],vt=J[1]-H[1],yt=Math.hypot(et,vt),It=-Math.atan2(vt,et),Zt=L===1?1.8:L===5?4.2:0,Ut=(H[0]+J[0])/2,ee=(H[1]+J[1])/2;if(p.de(ar).caja(yt+.1,2.9,.2,12432548,Ut,.8,ee,It).de(ms).caja(yt+.16,.08,.28,11117204,Ut,2.28,ee,It),Zt)for(let Pt of[0,Math.PI])_m(p,Ut+Math.sin(It+Pt)*.13,ee+Math.cos(It+Pt)*.13,Zt,2.7,It+Pt,-.52)}for(let[L,H]of[[-31.2,-9.6],[-31.9,-3.2],[-33.2,4.6]])gm(p,L,H,-.52);p.de(ms).mete(gs(n.predio,.5),12104616,0,-.5,0),p.de(Fm).mete(gs(n.estacionamiento,.06),8750730),p.de(ms).mete(gs(n.patios,.06),11775651);let C=x(),D=x(),{focos:I,lejanas:N,prendidas:q,grupo:tt,estacionados:B}=Um({L:D,V:v,azar:Ne,nivel:r,via:E,mat:u,loma:n.loma,predio:n.predio});a.add(D.malla(u.lote),tt);for(let L of B)M.pon(...L);for(let[L,H,J]of I)A(.5,.05,.25,L,H,J);let Y=(()=>{let L=[],H=[],J=new $t;for(let yt of q){J.setHex([16762487,16767392,16773330,13624063][Ne()*4|0]).multiplyScalar(.35+Ne()*.6);for(let It of[0,1,2,0,2,3])L.push(...yt[It]),H.push(J.r,J.g,J.b)}let et=new Xe;et.setAttribute("position",new me(L,3)),et.setAttribute("color",new me(H,3));let vt=new Ve(et,new Pi({vertexColors:!0,side:$e}));return vt.visible=!1,vt.userData.sinAO=!0,a.add(vt),vt})();for(let[L,H,J]of N)A(.5,.16,.5,L,H,J);{let L=[],H=r===2?2600:700;for(let J=0;J<H;J++){let et=Ne()<.35,vt=et?24+Ne()*44:5+Ne()*90,yt=et?28+Ne()*16:-60+Ne()*6;if(!Us(n.predio,vt,yt)&&vt>O(yt)[0]+9){let It=et?25.9+(vt-24)*.68:5+(vt-5)*.78,Zt=et?yt:-43.78+It*.131+(yt+60)*.155;L.push([It,-.72,Zt]),J%34===0&&_(It,Zt,-.75,.4+Ne()*.7)}}v.matas(L,!0)}C.de(Fm).mete(gs([[-37,43.2],[9.6,46.4],[9.6,74.5],[-46,74.5]],.05),8354676,0,-.735,0);for(let L=0;L<3;L++)for(let H=0;H<13;H++){let J=-30+H*2.9-L*1.2,et=50.6+L*9.4;C.de(Yf).caja(.1,.02,4.7,13223090,J-1.45,-.675,et),Ne()>.38&&T(J,et,L%2?Math.PI:0,-.685)}for(let[L,H,J]of[[-33,45.4,.9],[-20,45.6,.75],[-5,46,.95],[8,47,.7],[27,41.6,.85],[34,42,.7],[43,42.6,.9],[54,42.4,.8],[64,33,.9],[69,22,.8]])b(L,H,-.72,J,"ficus");for(let L=0;L<9;L++)Ne()>.25&&T(15,48.3+L*2.65,Math.PI/2,-.575);p.de(Bm).mete(gs(n.loma,3.03),11051929),[[45,-15.6,1.2],[49,-17.4,1.4],[53.5,-15.2,1.15],[57,-19.5,1.3],[61,-21,1.1],[68,-24,1.35],[72,-28,1.2],[47,-25,.8],[55,-28.5,.9],[63,-29,1]].forEach(([L,H,J],et)=>b(L,H,3.05,J,["pirul","ficus","pirul","eucalipto","ficus"][et%5]));for(let L=0;L<46;L++){let H=37+Ne()*40,J=-35+Ne()*24;Us(n.loma,H,J)&&!(H>57&&J>-17)&&_(H,J,3,.35+Ne()*.6)}{let L=[],H=r===2?1500:500;for(let J=0;J<H;J++){let et=34+Ne()*46,vt=-37+Ne()*28;Us(n.loma,et,vt)&&!(et>57.6&&et<72.4&&vt>-16.5)&&L.push([et,3.04,vt])}v.matas(L,!0)}let $=ap(n.canchas,r===2?64:36),it=new vr(zm(n.canchas)).rotateX(-Math.PI/2);{let L=it.attributes.position,H=new Float32Array(L.count*2),J=$.bbox;for(let et=0;et<L.count;et++)H[et*2]=(L.getX(et)-J[0])/(J[2]-J[0]),H[et*2+1]=1-(L.getZ(et)-J[1])/(J[3]-J[1]);it.setAttribute("uv",new tn(H,2)),it.setAttribute("color",new tn(new Float32Array(L.count*3).fill(1),3)),it.setAttribute("aTipo",new tn(new Float32Array(L.count).fill(ms),1))}let K=L=>{let H=new an(L);return H.colorSpace=qe,H.anisotropy=16,H},z=K($.bonita),st=K($.hoy),ot=u.clona({map:z,roughness:.92}),Q=new Ve(it,ot);Q.position.y=.1,Q.receiveShadow=!0,a.add(Q);let ht=x(),lt=(L,H,J,et)=>cm(ht,L,H,J,et,0);lt(34.9,-7.8,1),lt(49.7,-6.3,1),lt(32.8,17.7,-1),lt(47.4,19.1,-1),lt(Rr[0]+1.11,Rr[1]-13.24,1,1),lt(Rr[0]-1.11,Rr[1]+13.24,-1,1);let xt=ht.malla(u.lote);Df(ht,xt),xt.position.y=.1,a.add(xt),[[61.6,-4.6,1.1],[60.2,2.6,1],[61.6,6.2,1.25],[58,7.4,1],[60.9,11.2,1.35],[56.9,15.4,1.2],[57.7,18.8,1.4],[56.37,25.57,1.08],[24.2,26.4,1],[30.6,25,.95],[36.3,26.1,1.1],[39,26.2,1],[45.5,27.08,.95],[51.5,27.2,1]].forEach(([L,H,J],et)=>b(L,H,0,J,et%4===3?"pirul":"ficus")),g(42.4,26.9,0,1.05),g(48.6,27,0,.95);for(let L=0;L<16;L++)_(62.6-L*.62+Ne(),-8+L*2.05,0,.45+Ne()*.35);p.de(Bm).caja(.35,1.7,33,11183514,63.6,.8,5.4,-.33).de(ms).caja(.44,.09,33,10196619,63.6,1.69,5.4,-.33),Lf(p);for(let[L,H,J]of[[25.7,23.8,6],[41.4,24.7,5.8]]){Ch(p,L,H,J,3.6,-.06,0);for(let et of[-1.5,1.5])Eh(p,L+et,H,-.06,.02)}for(let[L,H]of[[59.3,-2],[58.6,4.8],[56.8,10.4]])rc(p,L,H,-Math.PI/2-.3,.1);let bt=x(),Ct=x();for(let[L,H,J]of[[41.5,-9,0],[41,20,Math.PI],[27.8,-9.6,0],[57,-8,-.5]]){let[et,vt,yt]=hm(bt,L,H,J,0,7);for(let It of[-.325,.325])Ct.mete(new Mn(.428,.278,.008),16773583,et+It*Math.cos(J),vt,yt-It*Math.sin(J),J,.58)}let mt=bt.malla(u.lote);Br(bt,mt,u.lote),a.add(mt);for(let L=0;L<7;L++)S(24.5+L*2.6+Ne(),21.6+Ne()*1.4);p.de(Om).caja(13.4,.08,4.8,5012034,31.7,.12,-14.4,-.07),Nf(p,31.6,-14.7,-.07,.16),Ch(p,30.8,-21.2,6.1,6.2,-.07,.06);for(let L of[-1.9,0,1.9])Eh(p,30.8+L*.07,-21.2+L,-.07,.06);p.de(ar).caja(8.4,3,7.2,13617853,14.2,1.5,-26.8,-.07).de(ms).caja(8.8,.25,7.6,13025975,14.2,3.1,-26.8,-.07),Ih(p,16.4,-28.6,3.2),oc(p,12.4,-27.6,-.07,3.22,"mini"),p.de(ar).caja(8,3,6.4,13354682,6.4,1.5,-20.9,-.08).caja(7.6,3.2,6.4,13354682,14.3,1.6,-20.2,-.08).de(ms).caja(8.3,.2,6.7,13092027,6.4,3.1,-20.9,-.08).caja(7.9,.2,6.7,13618372,14.3,3.3,-20.2,-.08).de(Vr);for(let[L,H]of[[4.2,-24.2],[8.4,-23.9],[12.2,-23.5],[16.2,-23.2]])p.caja(1.4,1,.1,3951184,L,1.8,H,-.08).caja(1.56,.08,.16,11448491,L,1.27,H,-.08);for(let L of[-21.2,-19.8])p.cil(.4,.4,.5,13225680,10.6,3.6,L,6);p.de(ar).caja(.2,1.2,9,13222837,18.9,.6,-20.6,-.05).caja(.2,1.2,8,13222837,22,.6,-21,-.05).caja(3.1,1.2,.2,13222837,20.6,.6,-25,-.05);let Mt=[[21.22,-26.12],[21.09,-28.24]];for(let[L,H]of Mt)lm(p,L,H,Math.PI/2,.06);b(20.2,-33,0,1),b(27.6,-32.2,0,1.1),b(32.9,-33.4,0,.95),g(9,-36,0,.75),a.add(xm(p,[[[24.6,-11.9],[38.6,-11.1]],[[38.6,-11.1],[39,-16.4]],[n.edificio[3],n.edificio[4],!0]])),vm(p,-32.4,18.4,-36.4,32,.04,2.1),p.de(ar).caja(.3,2,12.5,11774875,20.6,1,34.2,.38).caja(41,1.5,.3,11774875,-1,.75,39.8,-.09).de(Yf);for(let L=0;L<20;L++){let H=L<10?0:1,J=L%10,et=-16.3+J*2.74,vt=24.3+H*5.1+J*.24;L!==6&&L!==13&&T(et,vt,-.08+H*Math.PI),p.caja(.1,.02,4.8,14275778,et-1.37,.08,vt-.1,-.08),J===9&&p.caja(.1,.02,4.8,14275778,et+1.37,.08,vt+.1,-.08)}T(13.2,30.8,-.08),T(17,30.9,-.04),p.de(ms).caja(2.6,.9,6.2,11446684,-28.1,.45,28.7,-.12).de(zy).caja(2.1,.1,5.7,6969408,-28.1,.92,28.7,-.12);for(let L of[26.8,28.6,30.4])_(-28.1,L,.9,.7);p.de(ms).mete(new xi(4.1,4.1,.35,24,1,!1,-Math.PI/2,Math.PI).scale(1,1,.55),10722704,7.7,.18,17.9,-.08).de(Om).mete(new xi(3.8,3.8,.4,24,1,!1,-Math.PI/2,Math.PI).scale(1,1,.55),5995072,7.7,.2,17.9,-.08);{let L=[];for(let H=0;H<260;H++){let J=Ne()*Math.PI,et=Math.sqrt(Ne())*3.6;L.push([7.7+Math.cos(J)*et,.39,17.9+Math.sin(J)*et*.55])}for(let H=0;H<320;H++)L.push([25.2+Ne()*13,.15,-16.6+Ne()*4.4]);v.matas(L,!1)}[[-26,19.8],[-19,20.4],[-11,20.8]].forEach(([L,H])=>{Ph(p,L,H,.05,11118235,2.6),_(L-.7,H,.55,.5),_(L+.6,H,.55,.55)}),b(-28.1,28.7,.9,.7),b(16.6,24.4,0,.85);for(let L=0;L<6;L++)S(-9+L*2.2+Ne(),20.2+Ne());for(let[L,H]of[[-27,22.5],[-15,29.2],[0,30],[14.6,31],[8,-33.5],[30,-30.8],[-25,-44],[-37,-10],[-46.7,24],[-55,46]]){let[J,et,vt]=Of(p,L,H,L<-36?Math.PI/2:.4,L<-36?-.5:0,4.6);A(.24,.03,.44,J,et,vt)}for(let L=0;L<9;L++)p.de(Yf).caja(.55,.04,3.2,13222824,-44.2+L*1.02,-.535,20.4+L*.36,-.36);Ff(p,21.6,28.3,8,-.05,.06);for(let L=0;L<7;L++)Uf(p,19.55+L*.63,28.3+L*.03,(Ne()-.5)*.16,.06,[9190187,2973555,3356475,11897395][L%4]);for(let[L,H]of[[17.4,25.4],[30.6,21.8],[57.6,.4],[29.6,-27.4],[-24.6,18.4],[13.2,20.6]])Bf(p,L,H,.08);for(let[L,H]of[[-20.4,17.9],[-8,18.8],[3.6,19.8],[22,24.6]])rc(p,L,H,-.08,.06);bm(p,-23.4,21.6,.04,11.4),ym(p,-43.4,9.2,Math.PI/2-.28,-.5),p.de(Zf).caja(.5,3.6,2.2,2372671,-31.4,1.8,17.6,-.3).de(Vr).caja(.56,.4,2.24,13212229,-31.4,3.1,17.6,-.3);for(let[L,H,J]of[[-28.4,-30,.75],[-36.4,-9,.8],[-44,17,.8],[-50.2,34,.85]])b(L-1.6,H,-.5,J,"ficus");[[-22,19.4],[-21.3,19.1],[1.4,21.2],[2.1,21.6],[28,21.6],[44.5,21.8],[59.8,-2.2],[57.4,11]].forEach(([L,H])=>S(L,H));let wt=n.edificio,Lt=wt.map((L,H)=>[L,wt[(H+1)%wt.length]]),Dt=["barro","cinta","cinta","cinta","cortina","mixto","barro","barro","barro"],Xt=.083,kt=Math.cos(Xt),se=Math.sin(Xt),Kt=([L,H],J,et)=>[L+J*kt-et*se,H+J*se+et*kt],xe=[];{let L=n.origen,H=wt[0];for(let J of[.5,9.1,15.1,23.7])for(let et=0;et<6;et++)xe.push([...Kt(L,.7+7.15*et+3.55,J+3),J,et]);for(let J=0;J<4;J++)for(let et of[.5,10])xe.push([...Kt(H,et+3.4,.7+6*J+3),-1,J])}let ft=xe.filter(([L,H])=>[[-3.3,-2.8],[3.3,-2.8],[-3.3,2.8],[3.3,2.8]].every(([J,et])=>Us(wt,...Kt([L,H],J,et)))),Te=[],be=[],Ae=14869213,qt=(L,H,J)=>new $t(L).lerp(new $t(H),J),en=(L,H)=>{let J=x(),et=x(),vt=x(),yt=new kr({nivel:r,azar:Ne});J.de(ky).mete(gs(wt,.3),14276560),Lt.forEach(([Pt,ne],le)=>{let ze=ne[0]-Pt[0],ye=ne[1]-Pt[1],He=Math.hypot(ze,ye),ae=ye/He,Ie=-ze/He,We=Us(wt,(Pt[0]+ne[0])/2+ae*.6,(Pt[1]+ne[1])/2+Ie*.6)?-1:1;Cm({W:J,F:et,V:yt,a:Pt,b:ne,f:We,est:Dt[le],e:le,k:H,H:je,azar:Ne})});let It=new Re,Zt=J.malla(u.clona({color:Ae})),Ut=f.clona(),ee=Tm({aulas:ft,th:Xt,k:H,C:wt,prisma:gs,mat:u,nivel:r,azar:Ne,dentro:Us,losa:Zt.material,alumnos:he.alumnos});ee.visible=!1,Br(et,It,u.lote),It.add(Zt,yt.malla(Ut),et.malla(u.lote)),L.add(It,ee),be.push(Ut),Object.assign(L.userData,{dentro:ee,casco:It,vid:Ut,mat:Zt.material})},he=wm(),fe=new Re,Z=x();fe.userData={id:"pb",y:0};let F=[],_t=Rm(r),Ot=(L,H)=>[[-1.25,-2.5],[1.25,-2.5],[-1.25,2.5],[1.25,2.5]].every(([J,et])=>Us(wt,L+J,H+et)),Rt=0;for(let L=-26;L<20;L+=7.2)for(let H of[2.3,4.9])for(let J of[-37.8,-26.8,-14.8,-3.8,1.2,12.2])Ot(L+H,J)&&(Rt++,F.push([L+H,J,J<-34||J===-14.8||J===1.2?-1:1]),Ne()>.3&&T(L+H,J,Ne()>.5?0:Math.PI,.12));Lt.forEach(([L,H],J)=>{let et=H[0]-L[0],vt=H[1]-L[1],yt=Math.hypot(et,vt);J===3||J===4||Z.de(ar).caja(yt,je,.28,12236200,(L[0]+H[0])/2,je/2,(L[1]+H[1])/2,-Math.atan2(vt,et))}),fe.userData.mat=new Ke,a.add(fe),Te.push(fe);for(let L=1;L<=3;L++){let H=new Re;H.userData={id:"p"+L,y:L*je},en(H,L),a.add(H),Te.push(H)}Pm({P:Z,pb:fe,mat:u,C:wt,dentro:Us,H:je,cajones:F,acabado:_t,foco:A,prisma:gs,primero:Te[1]}),Br(Z,fe,u.lote);let Gt=new Re,Nt=x(),Tt=x(),At=new kr({nivel:r,azar:Ne});Gt.userData={id:"gym",y:4*je},um(Gt,Nt,wt,gs,_t);{let[L,H,J,et]=n.gimnasio,vt=Math.hypot(H[0]-L[0],H[1]-L[1]),yt=Math.hypot(et[0]-L[0],et[1]-L[1])/2,It=[(L[0]+J[0])/2,(L[1]+J[1])/2],Zt=new ss([[-yt,0],[yt,0],[yt,3.2],[0,3.9],[-yt,3.2]].map(([ee,Pt])=>new Ft(ee,Pt))),Ut=Math.atan(.7/yt);Tt.de(ar).mete(new vo(Zt,{depth:vt,bevelEnabled:!1}).translate(0,0,-vt/2).rotateY(Math.PI/2),16053230,It[0],.3,It[1],-Xt);for(let ee of[-1,1]){let[Pt,ne]=Kt(It,0,ee*(yt+.3)/2);Tt.de(By).mete(new Mn(vt+.7,.07,(yt+.32)/Math.cos(Ut)),14672608,Pt,3.89,ne,-Xt,ee*Ut);let[le,ze]=Kt(It,0,ee*(yt+.38));Nt.de(Vr).caja(vt+.7,.16,.16,10133663,le,3.46,ze,-Xt);for(let ye=-5;ye<=5;ye++){let[He,ae]=Kt(It,ye*2.3,ee*(yt+.05));At.pon(He,2.1,ae,1.9,1.25,-Xt+(ee<0?Math.PI:0),ye*2.3,900+ee),Nt.caja(2.02,.07,.12,4673362,He,1.44,ae,-Xt).caja(2.02,.07,.12,4673362,He,2.76,ae,-Xt);for(let Ie of[-1,0,1]){let[We,te]=Kt([He,ae],Ie*.97,0);Nt.caja(.05,1.3,.12,4673362,We,2.1,te,-Xt)}}}pm(Nt,It,vt,yt);for(let ee=-5;ee<=5;ee+=2)dm(Nt,...Kt(It,ee*2.2,0))}let Vt=Tt.malla(u.clona({color:Ae}));Gt.userData.mat=Vt.material,mm(Nt,12.6,3.6,-Xt);for(let L of[-3.6,.6,4.8,9])Ph(Nt,14.6-L*.08,L,.42,10393997,1.2),kf(Nt,12.38-L*.08,L+1.6,.42,L>2?13212229:14538955);for(let[L,H]of[[-9,-36],[-5,-36.4],[-9.6,-30],[-20,-14],[-14,-14.6],[-21,9]])oc(Nt,L,H,-Xt,.3);for(let[L,H]of[[-1,-30],[-3.2,-30.2]])Ih(Nt,L,H,.3);for(let[L,H]of[[-6,-19.46],[-4.7,-19.35],[-3.4,-19.24]])oc(Nt,L,H,-Xt,.3,"mini");for(let L=0;L<8;L++)for(let H=0;H<3;H++){let[J,et]=Kt([-12,-27],L*1.2,H*2.6);Rh(Nt,J,et,-Xt,.3)}fm(Nt),zf(Nt,12.9,-7.4,-Xt),A(4.6,.05,.08,12.8,4*je+2.8,-5.6),Nt.de(Oy);for(let L=0;L<13;L++)Nt.caja(.07,.16,5.6,9396793,10.2+L*.4,3.26,8.4+L*.035,-Xt);for(let L of[5.9,11.1])Nt.caja(5.4,.18,.1,8345138,12.5-L*.03,3.1,L,-Xt);for(let[L,H]of[[10.4,5.8],[15,6.2],[10,11],[14.6,11.4]])Nt.caja(.14,2.9,.14,8345138,L,1.75,H,-Xt);{let L=Nh({azar:Ne,nivel:r});for(let H of[-3.6,.6,4.8,9])L.arbusto(14.6-H*.08,H,.92,.6);Gt.add(L.malla())}Br(Nt,Gt,u.lote);let at=f.clona();be.push(at),Gt.userData.vid=at,Gt.add(Nt.malla(u.lote),Vt,At.malla(at)),a.add(Gt),Te.push(Gt);let Et=new Ke({transparent:!0,emissive:11709080,emissiveIntensity:.12,roughness:.4});{let L=document.createElement("canvas");L.width=2048,L.height=96;let H=L.getContext("2d");H.fillStyle="#fff8e8",H.font="600 66px Marcellus, Georgia, serif",H.textAlign="center",H.textBaseline="middle",H.fillText("UNIVERSIDAD ESP\xCDRITU INGENIUM",1024,52,1900);let J=new an(L);J.colorSpace=qe,J.anisotropy=8;let[et,vt]=Lt[4],yt=vt[0]-et[0],It=vt[1]-et[1],Zt=Math.hypot(yt,It),Ut=-It/Zt,ee=yt/Zt,Pt=ee>0?1:-1,ne=new Ve(new dn(24,1.12),Et);Et.map=Et.emissiveMap=J,ne.position.set((et[0]+vt[0])/2+Ut*Pt*1.5,.35,(et[1]+vt[1])/2+ee*Pt*1.5),ne.rotation.y=-Math.atan2(It*Math.sign(yt),Math.abs(yt)),Te[3].add(ne)}let St=x(),Wt=new kr({nivel:r,azar:Ne}),zt=-18.1,Ht=-22.5,oe=20;St.de(ar).cil(2.5,2.5,4*je+1.4,14079695,zt,2*je+.5,Ht,48).de(Vr).cil(2.72,2.72,.16,12106679,zt,4*je+1.26,Ht,48).de(Zf).cil(2.62,2.62,.7,10046773,zt,4*je+.8,Ht,48);for(let L=1;L<4;L++){for(let H=0;H<oe;H++){let J=H/oe*Math.PI*2,et=Wt.s.length;Wt.pon(zt+Math.sin(J)*2.53,L*je+2.05,Ht+Math.cos(J)*2.53,.8,1.5,J,H*.8,950+L);for(let yt=et+1;yt<Wt.s.length;yt+=2)Wt.s[yt]-=L*je;let vt=J+Math.PI/oe;St.de(Vr).caja(.06,1.6,.1,4279118,zt+Math.sin(vt)*2.55,L*je+2.05,Ht+Math.cos(vt)*2.55,vt)}for(let H of[1.27,2.83])St.cil(2.6,2.6,.07,5923686,zt,L*je+H,Ht,48)}Sm(St,zt,Ht,je);let Me=f.clona(),Bt=new Re;be.push(Me),Bt.add(St.malla(u.lote),Wt.malla(Me)),a.add(Bt),Mm(p,wt,je);let Qt=new Re,ve=x(),Yt=new kr({nivel:r,azar:Ne}),Ue=n.nuevo,cn=Ue.reduce((L,H)=>L+H[0],0)/4,ei=Ue.reduce((L,H)=>L+H[1],0)/4,$i=Ue.map(([L,H])=>[cn+(L-cn)*.965,ei+(H-ei)*.965]);for(let L=0;L<=t.nuevoPisos;L++)ve.de(ms).mete(gs(Ue,.35),14605525,0,L*je,0);$i.forEach((L,H)=>{let J=$i[(H+1)%4],et=J[0]-L[0],vt=J[1]-L[1],yt=Math.hypot(et,vt),It=vt*((L[0]+J[0])/2-cn)-et*((L[1]+J[1])/2-ei)>0?1:-1,Zt=Math.atan2(vt/yt*It,-et/yt*It),Ut=Math.round(yt/1.5),ee=yt/Ut;for(let Pt=0;Pt<t.nuevoPisos;Pt++)for(let ne=0;ne<Ut;ne++){let le=(ne+.5)/Ut,ze=L[0]+et*le,ye=L[1]+vt*le,He=Yt.s.length;Yt.pon(ze,Pt*je+.35+(je-.35)/2,ye,ee-.05,je-.4,Zt,ne*ee,700+Pt*9+H);for(let ae=He+1;ae<Yt.s.length;ae+=2)Yt.s[ae]-=Pt*je;ve.de(Vr).caja(.05,je-.35,.12,4870998,L[0]+et*(ne/Ut),Pt*je+.35+(je-.35)/2,L[1]+vt*(ne/Ut),Zt)}}),Ue.forEach((L,H)=>{let J=Ue[(H+1)%4],et=J[0]-L[0],vt=J[1]-L[1],yt=Math.hypot(et,vt),It=Math.round(yt/2.4);for(let Zt=0;Zt<=It;Zt++)ve.de(Zt%4?Vr:Zf).caja(.12,t.nuevoPisos*je,.5,Zt%4?13882059:10046773,L[0]+et*Zt/It,t.nuevoPisos*je/2,L[1]+vt*Zt/It,-Math.atan2(vt,et))});for(let L=0;L<5;L++)for(let H=0;H<6;H++)Rh(ve,38+L*1.25,-4+H*2.6,0,t.nuevoPisos*je+.35);{let L=Nh({azar:Ne,nivel:r});for(let H=0;H<9;H++){let J=24+H%3*3.6,et=-4+Math.floor(H/3)*6;Ph(ve,J,et,t.nuevoPisos*je+.35,10393997,2.2),L.arbusto(J,et,t.nuevoPisos*je+1,.9)}Qt.add(L.malla())}let Xn=f.clona();be.push(Xn),Qt.add(ve.malla(u.lote),Yt.malla(Xn)),Qt.visible=!1,a.add(Qt),Br(p,a,u.lote),Df(p,a),a.add(p.malla(u.lote),C.malla(u.lote),v.malla(),M.malla()),f.entorno(o,a,[...Te,Bt]);let ci=new Ke({vertexColors:!0,emissive:16766090,emissiveIntensity:.15}),Un=R.malla(ci),Qi=Ct.malla(ci);Un.castShadow=Qi.castShadow=!1,a.add(Un,Qi);let Ti=[[41.5,10.5,-2,190],[41,10.5,14,190],[25,10,4,95],[-6,10.5,28,260],[20,9,-27,95]].map(([L,H,J,et])=>{let vt=new ya(16769723,0,54,1.75);return vt.position.set(L,H,J),vt.userData.i=et,a.add(vt),vt}),Bi=!1,cr=()=>Ti.forEach((L,H)=>L.intensity=Bi&&!(Qt.visible&&H<3)?L.userData.i:0),wi=Hp({nivel:r,cuerpo:he,movil:M.movil,quietos:y,H:je,tapado:(L,H)=>Us(Ue,L,H),canchas:[[33.9,5,13.2,27.6,7],[48.5,6.4,13.2,27.6,8],[...Rr,5]],mesas:Mt,pasillos:[[Kt(n.origen,1,7.8),Kt(n.origen,41,7.8)],[Kt(n.origen,1,22.4),Kt(n.origen,41,22.4)]],calle:E.eje,banqueta:P(E.oeste,-.9)});a.add(wi.g);let Fn=!s,zi=3,di=0;c.updateMatrixWorld(),M.paso(c,!0),m.prepara({vida:wi.g,coches:M.malla(),pisos:Te,torre:Bt,nuevo:Qt,brillo:Un,brilloC:Qi,canchas:Q});let ts=L=>{let H=document.createElement(e&&!L?"button":"span");return H.className="etq "+L,i.append(H),H},qn=Te.map(L=>{let H=ts("");return H.dataset.piso=L.userData.id,H.onclick=()=>e?.(L.userData.id),H}),Hr=(t.sitios||[]).map(([L,H,J,et])=>{let vt=ts("sitio");return vt.textContent=L,{d:vt,p:Ns(H,J,et)}}),ki=Ns(),k=0,j=0,X=!0,dt=!0,w=null,U=1,W=()=>{o.shadowMap.needsUpdate=!0,X=!0};W();let V=()=>{let L=i.clientWidth,H=i.clientHeight;if(!L)return;o.setSize(L,H,!1),m.tam(L,H),c.aspect=L/H,c.fov=L<560?50:34,c.updateProjectionMatrix();let J=U;U=Math.max(1,.5/(Math.tan(c.fov*Math.PI/360)*c.aspect)),w||c.position.sub(h.target).multiplyScalar(U/J).add(h.target),X=!0};new ResizeObserver(V).observe(i),V(),h.addEventListener("change",()=>X=!0),h.addEventListener("start",()=>w=null),new IntersectionObserver(([L])=>{dt=L.isIntersecting,X=!0}).observe(i);let G=(L,H)=>{s?(c.position.copy(L),h.target.copy(H),X=!0):w={p:L,t:H}},ut=(L,H)=>Ns(...L).sub(Ns(...H)).multiplyScalar(U).add(Ns(...H)),ct=0,rt=0,pt=0,gt=L=>{let H=L-ct;if(ct=L,H>400||!Fn){rt=pt=0;return}if(pt+=H,++rt<45)return;let J=pt/rt,et=o.getPixelRatio();rt=pt=0,J>52&&et>.8&&(o.setPixelRatio(Math.max(.8,et*.78)),V())};return o.setAnimationLoop(L=>{if(!dt){di=L;return}let H=L-di,J=r===2?15:26;if(H<J&&!w&&(h.update(),!X)||(H>=J&&(di=L,Fn&&(zi+=Math.min(H,80)/1e3,X=!0)),Math.abs(j-k)>.002&&(k=s?j:k+(j-k)*.11,W()),h.maxPolarAngle=Math.acos(Math.max(-1,Math.min(1,(1.5-h.target.y)/c.position.distanceTo(h.target)))),w&&(c.position.lerp(w.p,.09),h.target.lerp(w.t,.09),X=!0,c.position.distanceTo(w.p)<.3&&(w=null)),h.update(),!X))return;X=!1,Te.forEach((Pt,ne)=>{Pt.position.y=Pt.userData.y+k*ne*8.5}),Bt.visible=k<.03,Te.forEach(({userData:Pt})=>{Pt.dentro&&(Pt.dentro.visible=k>.24,Pt.casco.visible=!Pt.dentro.visible)}),c.updateMatrixWorld(),wi.paso(zi,Te.map(Pt=>Pt.position.y),k,c),M.paso(c,!0),d.shadow.intensity=.96-.5*Math.min(1,k),v.viento(zi),X=m.render(!Fn,k,j),gt(L);let et=i.clientWidth,vt=i.clientHeight,yt=et<560,It=c.position.distanceTo(h.target)<34*U||c.position.y<12,Zt=!It&&(c.position.y-h.target.y)/c.position.distanceTo(h.target)<.94&&(!yt||j>0),Ut=-99;[...Te.keys()].reverse().forEach(Pt=>{let ne=Te[Pt];if(qn[Pt].hidden=!Zt||!qn[Pt].title,qn[Pt].hidden)return;let le=yt?qn[Pt].title.split(",")[0]:qn[Pt].title;qn[Pt].textContent!==le&&(qn[Pt].textContent=le),ki.set(-27,ne.position.y+(Pt===4?2.2:je/2),14).project(c);let ze=Math.max((1-ki.y)/2*vt,Ut+30);Ut=ze;let ye=qn[Pt].offsetWidth;qn[Pt].style.transform=`translate(${Math.max(8,Math.min(et-ye-8,(ki.x+1)/2*et-ye*.75))}px,${ze-13}px)`});let ee=qn.filter(Pt=>!Pt.hidden).map(Pt=>{let[ne,le]=Pt.style.transform.match(/-?[\d.]+/g).map(Number);return[ne,le,ne+Pt.offsetWidth,le+Pt.offsetHeight]});Hr.forEach(({d:Pt,p:ne})=>{ki.copy(ne).project(c);let le=(ki.x+1)/2*et,ze=(1-ki.y)/2*vt;if(Pt.hidden=It||et<640||k>.05||Qt.visible&&!/Estac/.test(Pt.textContent)||le<0||le>et||ze<10||ze>vt-60,Pt.hidden)return;let ye=Pt.offsetWidth,He=Pt.offsetHeight,ae=Math.max(8,Math.min(et-ye-8,le-ye/2)),Ie=ze-12;for(let We=0;We<8&&ee.some(te=>ae<te[2]+4&&ae+ye>te[0]-4&&Ie<te[3]+3&&Ie+He>te[1]-3);We++)Ie-=He+5;ee.push([ae,Ie,ae+ye,Ie+He]),Pt.style.transform=`translate(${ae}px,${Ie}px)`})}),{etiquetas(L){qn.forEach(H=>{H.title=L[H.dataset.piso]||""}),X=!0},escenario({usa:L,nuevo:H}){Te.forEach(J=>{let et=L.includes(J.userData.id);J.userData.vid&&(J.userData.vid.userData.u.uFuerza.value=et?.85:0),J.userData.mat.color.copy(et?qt(Ae,Gy,.34):qt(Ae,Ae,0))}),qn.forEach(J=>J.classList.toggle("on",L.includes(J.dataset.piso))),Qt.visible=!!H,xt.visible=mt.visible=Qi.visible=!H,wi.sinCanchas?.(!!H),cr(),W()},separar(L){j=L?1:0;let H=Ns(L?2:18,L?24:2,-2);G(ut(L?[30,74,118]:l.inicio[0],H.toArray()),H)},canchas(L){ot.map=L?st:z,X=!0},noche(L){i.classList.toggle("noche",L),Y.visible=L,m.noche(L),Bi=L,cr(),ci.emissiveIntensity=L?3:.15,be.forEach(H=>H.userData.u.uNoche.value=L?1:0),Et.emissiveIntensity=L?1.1:.12,M.noche(L),wi.noche(L),W()},mover(L){Fn=L,X=!0},gente:wi.cuantos,vista(L){let[H,J,et]=l[L];G(et?Ns(...H):ut(H,J),Ns(...J))},girar(L){let H=c.position.clone().sub(h.target).applyAxisAngle(Ns(0,1,0),L);G(h.target.clone().add(H),h.target.clone())},acercar(L){let H=c.position.clone().sub(h.target);H.setLength(Math.max(6,Math.min(230,H.length()*L))),G(h.target.clone().add(H),h.target.clone())},aulas:ft.length,bajo:Rt}}var Kf=i=>Math.round(i).toLocaleString("es-MX");function f5(i,t){On("#tresd").innerHTML=`<div class="lienzo" id="lienzo" role="group" aria-label="Modelo 3D del edificio, las canchas y el predio"><div class="mandos"><button type="button" data-m="izq" aria-label="Girar a la izquierda">\u27F2</button><button type="button" data-m="der" aria-label="Girar a la derecha">\u27F3</button><button type="button" data-m="mas" aria-label="Acercar">+</button><button type="button" data-m="menos" aria-label="Alejar">\u2212</button><button type="button" data-m="sep" aria-pressed="false">Separar pisos</button></div></div>
  <div class="esc"><div class="vistas" role="group" aria-label="Vistas"><button type="button" data-v3="inicio">General</button><button type="button" data-v3="frente">Frente</button><button type="button" data-v3="canchas">Canchas</button><button type="button" data-v3="arriba">Desde arriba</button><button type="button" data-v3="autos">Estacionamiento</button><button type="button" data-v3="pie">A pie de cancha</button><button type="button" data-v3="terraza">Terraza</button><button type="button" data-v3="entrada">Entrada</button></div>
  <div class="ver"><label class="hoy"><input type="checkbox" id="noche"> De noche, con el turno de la tarde</label><label class="hoy"><input type="checkbox" id="hoy"> Canchas como est\xE1n hoy</label><label class="hoy"><input type="checkbox" id="pausa"> Detener el movimiento</label></div>
  <div class="opciones" id="escenarios" role="radiogroup" aria-label="Cu\xE1nto usa la universidad">${t.map((s,r)=>`<button type="button" role="radio" data-i="${r}">${s.t}<b>${Kf(s.n)}</b></button>`).join("")}</div>
  <p class="grande"><b id="capN"></b> <span>estudiantes inscritos</span></p><p id="capT"></p>
  <details><summary>C\xF3mo se calcula el cupo</summary><p>De cada 100 m\xB2 de piso, 55 son aula; el resto son pasillos, ba\xF1os, oficinas y laboratorios. Cada estudiante sentado ocupa 1.8 m\xB2. Cada lugar se usa en dos turnos, con 85 % de ocupaci\xF3n. ${i.notaCupo||""} El n\xFAmero final lo fijan Protecci\xF3n Civil y el reglamento de construcci\xF3n de Tijuana.</p><p>El modelo sale de la foto a\xE9rea, las fotos del lugar y el aval\xFAo. Los salones por dentro, los colores de las canchas y las plantas son ilustrativos.</p></details></div>`;let e;try{e=km(On("#lienzo"),i.geo),e.etiquetas(i.etiquetas),On("#gente3d")&&(On("#gente3d").textContent=Kf(e.gente))}catch(s){console.warn(s),On("#lienzo").classList.add("sin3d")}let n=s=>{let r=t[s];td("#escenarios button").forEach((o,a)=>o.setAttribute("aria-checked",a===s)),On("#capN").textContent=Kf(r.n),On("#capT").textContent=r.x,e?.escenario(r)};On("#escenarios").onclick=s=>{let r=s.target.closest("button");r&&n(+r.dataset.i)},On(".vistas").onclick=s=>{let r=s.target.dataset.v3;r&&e?.vista(r)},On("#hoy").onchange=s=>e?.canchas(s.target.checked),On("#noche").onchange=s=>e?.noche(s.target.checked),On("#pausa").checked=matchMedia("(prefers-reduced-motion: reduce)").matches,On("#pausa").onchange=s=>e?.mover(!s.target.checked),On("#lienzo .mandos").onclick=s=>{let r=s.target.dataset.m;if(!(!r||!e)&&(r==="izq"&&e.girar(.45),r==="der"&&e.girar(-.45),r==="mas"&&e.acercar(.8),r==="menos"&&e.acercar(1.25),r==="sep")){let o=s.target.getAttribute("aria-pressed")!=="true";s.target.setAttribute("aria-pressed",o),s.target.textContent=o?"Juntar pisos":"Separar pisos",e.separar(o)}},n(0)}var d5=i=>{On("#zonas").innerHTML=i.zonas.map(t=>`<polygon points="${i.geo.svg[t.id]}" style="--c:${t.c}"/>`).join("")+`<polygon class="lim" points="${i.geo.svg.predio}"/>`,On("#areas").innerHTML=i.zonas.map(t=>`<tr><th><i style="background:${t.c}"></i>${t.t}</th><td>${t.m}</td></tr>`).join("")+i.areas.map(([t,e,n])=>`<tr class="${n?"":"total"}"><th>${t}</th><td>${e}</td></tr>`).join("")};export{f5 as a,d5 as b};
