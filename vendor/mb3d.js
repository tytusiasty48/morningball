var MB3D=(()=>{var gc=Object.defineProperty;var lp=Object.getOwnPropertyDescriptor;var cp=Object.getOwnPropertyNames;var hp=Object.prototype.hasOwnProperty;var up=(i,t)=>{for(var e in t)gc(i,e,{get:t[e],enumerable:!0})},fp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of cp(t))!hp.call(i,s)&&s!==e&&gc(i,s,{get:()=>t[s],enumerable:!(n=lp(t,s))||n.enumerable});return i};var dp=i=>fp(gc({},"__esModule",{value:!0}),i);var I_={};up(I_,{init:()=>qd,start:()=>D_});var Al="188";var Af=0,eh=1,lf=2;var Er=1,cf=2,So=3,rr=0,Kn=1,jn=2,Cr=0,bo=1,Eo=2,nh=3,ih=4,hf=5;var Tr=100,uf=101,ff=102,df=103,pf=104,mf=200,gf=201,xf=202,vf=203,sh=204,rh=205,_f=206,yf=207,Mf=208,wf=209,Sf=210,bf=211,Ef=212,Cf=213,Tf=214,DA=0,IA=1,BA=2,ro=3,LA=4,NA=5,FA=6,UA=7,ll=0,Pf=1,Rf=2,ys=0,oh=1,ah=2,Ah=3,lh=4,ch=5,hh=6,wa=7,Wc="attached",Df="detached",uh=300,Gs=301,or=302,Sa=303,ba=304,oo=1e3,ms=1001,OA=1002,bn=1003,cl=1004;var fh=1005;var yi=1006,If=1007;var Pr=1008;var Ti=1009,dh=1010,ph=1011,Co=1012,hl=1013,os=1014,fi=1015,Hi=1016,ul=1017,fl=1018,Rr=1020,mh=35902,gh=35899,xh=1021,vh=1022,Zi=1023,xs=1026,Ms=1027,dl=1028,pl=1029,ar=1030,ml=1031;var gl=1033,Ea=33776,Ca=33777,Ta=33778,Pa=33779,xl=35840,vl=35841,_l=35842,yl=35843,Ml=36196,wl=37492,Sl=37496,bl=37488,El=37489,Ra=37490,Cl=37491,Tl=37808,Pl=37809,Rl=37810,Dl=37811,Il=37812,Bl=37813,Ll=37814,Nl=37815,Fl=37816,Ul=37817,Ol=37818,zl=37819,kl=37820,Hl=37821,Gl=36492,Vl=36494,Xl=36495,Wl=36283,Ql=36284,Da=36285,ql=36286;var ea=2300,zA=2301,TA=2302,Qc=2303,qc=2400,Yc=2401,Jc=2402;var Bf=3200;var Ia=0,Lf=1,Vs="",Mn="srgb",na="srgb-linear",ia="linear",sn="srgb";var PA=7680;var Nf=519,Ff=512,Uf=513,Of=514,_h=515,zf=516,kf=517,yh=518,Mh=519,Hf=35044;var wh="300 es",qi=2e3,ao=2001;function pp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(mp.Float16Array=Float16Array);function gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gf(){let i=Ao("canvas");return i.style.display="block",i}var yu={},lo=null;function Sh(...i){let t="THREE."+i.shift();lo?lo("log",t,...i):console.log(t,...i)}function Vf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=Vf(i);let t="THREE."+i.shift();if(lo)lo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ie(...i){i=Vf(i);let t="THREE."+i.shift();if(lo)lo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gs(...i){let t=i.join(" ");t in yu||(yu[t]=!0,Ce(...i))}function Xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wf={[DA]:DA,[BA]:FA,[LA]:LA,[ro]:NA,[IA]:IA,[FA]:BA,[UA]:UA,[NA]:ro},vs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xc=Math.PI/180,sa=180/Math.PI;function To(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function xp(i,t){return(i%t+t)%t}function vc(i,t,e){return(1-e)*i+e*t}function Yl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vp(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _p(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Rh=class Rh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rh.prototype.isVector2=!0;var Be=Rh,dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let A=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||A!==h||l!==d||c!==m){let g=A*h+l*d+c*m+u*y;g<0&&(h=-h,d=-d,m=-m,y=-y,g=-g);let p=1-a;if(g<.9995){let v=Math.acos(g),R=Math.sin(v);p=Math.sin(p*v)/R,a=Math.sin(a*v)/R,A=A*p+h*a,l=l*p+d*a,c=c*p+m*a,u=u*p+y*a}else{A=A*p+h*a,l=l*p+d*a,c=c*p+m*a,u=u*p+y*a;let v=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=v,l*=v,c*=v,u*=v}}t[e]=A,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],A=n[s+1],l=n[s+2],c=n[s+3],u=r[o],h=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+c*u+A*d-l*h,t[e+1]=A*m+c*h+l*u-a*d,t[e+2]=l*m+c*d+a*h-A*u,t[e+3]=c*m-a*u-A*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,A=Math.sin,l=a(n/2),c=a(s/2),u=a(r/2),h=A(n/2),d=A(s/2),m=A(r/2);switch(o){case"XYZ":this._x=h*c*u+l*d*m,this._y=l*d*u-h*c*m,this._z=l*c*m+h*d*u,this._w=l*c*u-h*d*m;break;case"YXZ":this._x=h*c*u+l*d*m,this._y=l*d*u-h*c*m,this._z=l*c*m-h*d*u,this._w=l*c*u+h*d*m;break;case"ZXY":this._x=h*c*u-l*d*m,this._y=l*d*u+h*c*m,this._z=l*c*m+h*d*u,this._w=l*c*u-h*d*m;break;case"ZYX":this._x=h*c*u-l*d*m,this._y=l*d*u+h*c*m,this._z=l*c*m-h*d*u,this._w=l*c*u+h*d*m;break;case"YZX":this._x=h*c*u+l*d*m,this._y=l*d*u+h*c*m,this._z=l*c*m-h*d*u,this._w=l*c*u-h*d*m;break;case"XZY":this._x=h*c*u-l*d*m,this._y=l*d*u-h*c*m,this._z=l*c*m+h*d*u,this._w=l*c*u+h*d*m;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],A=e[9],l=e[2],c=e[6],u=e[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-A)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(c-A)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(A+c)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(A+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,A=e._y,l=e._z,c=e._w;return this._x=n*c+o*a+s*l-r*A,this._y=s*c+o*A+r*a-n*l,this._z=r*c+o*l+n*A-s*a,this._w=o*c-n*a-s*A-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let A=1-e;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);A=Math.sin(A*l)/c,e=Math.sin(e*l)/c,this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this._onChangeCallback()}else this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dh=class Dh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,A=t.w,l=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+A*l+o*u-a*c,this.y=n+A*c+a*l-r*u,this.z=s+A*u+r*c-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,A=e.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dh.prototype.isVector3=!0;var D=Dh,_c=new D,Mu=new dn,Ih=class Ih{constructor(t,e,n,s,r,o,a,A,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,l)}set(t,e,n,s,r,o,a,A,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=A,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],d=n[5],m=n[8],y=s[0],g=s[3],p=s[6],v=s[1],R=s[4],w=s[7],b=s[2],S=s[5],x=s[8];return r[0]=o*y+a*v+A*b,r[3]=o*g+a*R+A*S,r[6]=o*p+a*w+A*x,r[1]=l*y+c*v+u*b,r[4]=l*g+c*R+u*S,r[7]=l*p+c*w+u*x,r[2]=h*y+d*v+m*b,r[5]=h*g+d*R+m*S,r[8]=h*p+d*w+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8];return e*o*c-e*a*l-n*r*c+n*a*A+s*r*l-s*o*A}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8],u=c*o-a*l,h=a*A-c*r,d=l*r-o*A,m=e*u+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*l-c*n)*y,t[2]=(a*n-s*o)*y,t[3]=h*y,t[4]=(c*e-s*A)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*A-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*o+l*a)+o+t,-s*l,s*A,-s*(-l*o+A*a)+a+e,0,0,1),this}scale(t,e){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(t,e)),this}rotate(t){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ih.prototype.isMatrix3=!0;var Fe=Ih,yc=new Fe,wu=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){let i={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===sn&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===sn&&(s.r=so(s.r),s.g=so(s.g),s.b=so(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vs?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[na]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:wu,fromXYZ:Su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:sn,toXYZ:wu,fromXYZ:Su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var Ze=yp();function zs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vr,kA=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vr===void 0&&(Vr=Ao("canvas")),Vr.width=t.width,Vr.height=t.height;let s=Vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zs(e[n]/255)*255):e[n]=zs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mp=0,co=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=To(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mc(s[o].image)):r.push(Mc(s[o]))}else r=Mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?kA.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var wp=0,wc=new D,ui=class i extends vs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ms,s=ms,r=yi,o=Pr,a=Zi,A=Ti,l=i.DEFAULT_ANISOTROPY,c=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=To(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=A,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case OA:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case OA:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=uh;ui.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,A=t.elements,l=A[0],c=A[4],u=A[8],h=A[1],d=A[5],m=A[9],y=A[2],g=A[6],p=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,w=(d+1)/2,b=(p+1)/2,S=(c+h)/4,x=(u+y)/4,T=(m+g)/4;return R>w&&R>b?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=S/n,r=x/n):w>b?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(h-c)*(h-c));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-y)/v,this.z=(h-c)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this.w=qe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this.w=qe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var Ke=Bh,HA=class extends vs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ui({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],A=a.images?a.images[0]:a.image;A.width=t,A.height=e,A.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new co(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends HA{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ra=class extends ui{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var GA=class extends ui{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var al=class al{constructor(t,e,n,s,r,o,a,A,l,c,u,h,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,l,c,u,h,d,m,y,g)}set(t,e,n,s,r,o,a,A,l,c,u,h,d,m,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=A,p[2]=l,p[6]=c,p[10]=u,p[14]=h,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new al().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xr.setFromMatrixColumn(t,0).length(),r=1/Xr.setFromMatrixColumn(t,1).length(),o=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=o*c,d=o*u,m=a*c,y=a*u;e[0]=A*c,e[4]=-A*u,e[8]=l,e[1]=d+m*l,e[5]=h-y*l,e[9]=-a*A,e[2]=y-h*l,e[6]=m+d*l,e[10]=o*A}else if(t.order==="YXZ"){let h=A*c,d=A*u,m=l*c,y=l*u;e[0]=h+y*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=d*a-m,e[6]=y+h*a,e[10]=o*A}else if(t.order==="ZXY"){let h=A*c,d=A*u,m=l*c,y=l*u;e[0]=h-y*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*c,e[9]=y-h*a,e[2]=-o*l,e[6]=a,e[10]=o*A}else if(t.order==="ZYX"){let h=o*c,d=o*u,m=a*c,y=a*u;e[0]=A*c,e[4]=m*l-d,e[8]=h*l+y,e[1]=A*u,e[5]=y*l+h,e[9]=d*l-m,e[2]=-l,e[6]=a*A,e[10]=o*A}else if(t.order==="YZX"){let h=o*A,d=o*l,m=a*A,y=a*l;e[0]=A*c,e[4]=y-h*u,e[8]=m*u+d,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-l*c,e[6]=d*u+m,e[10]=h-y*u}else if(t.order==="XZY"){let h=o*A,d=o*l,m=a*A,y=a*l;e[0]=A*c,e[4]=-u,e[8]=l*c,e[1]=h*u+y,e[5]=o*c,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*c,e[10]=y*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,bp)}lookAt(t,e,n){let s=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Js.crossVectors(n,Li),Js.lengthSq()===0&&(Math.abs(n.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Js.crossVectors(n,Li)),Js.normalize(),Ka.crossVectors(Li,Js),s[0]=Js.x,s[4]=Ka.x,s[8]=Li.x,s[1]=Js.y,s[5]=Ka.y,s[9]=Li.y,s[2]=Js.z,s[6]=Ka.z,s[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],d=n[13],m=n[2],y=n[6],g=n[10],p=n[14],v=n[3],R=n[7],w=n[11],b=n[15],S=s[0],x=s[4],T=s[8],I=s[12],P=s[1],G=s[5],z=s[9],N=s[13],V=s[2],Z=s[6],K=s[10],J=s[14],j=s[3],ft=s[7],_t=s[11],St=s[15];return r[0]=o*S+a*P+A*V+l*j,r[4]=o*x+a*G+A*Z+l*ft,r[8]=o*T+a*z+A*K+l*_t,r[12]=o*I+a*N+A*J+l*St,r[1]=c*S+u*P+h*V+d*j,r[5]=c*x+u*G+h*Z+d*ft,r[9]=c*T+u*z+h*K+d*_t,r[13]=c*I+u*N+h*J+d*St,r[2]=m*S+y*P+g*V+p*j,r[6]=m*x+y*G+g*Z+p*ft,r[10]=m*T+y*z+g*K+p*_t,r[14]=m*I+y*N+g*J+p*St,r[3]=v*S+R*P+w*V+b*j,r[7]=v*x+R*G+w*Z+b*ft,r[11]=v*T+R*z+w*K+b*_t,r[15]=v*I+R*N+w*J+b*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],A=t[9],l=t[13],c=t[2],u=t[6],h=t[10],d=t[14],m=t[3],y=t[7],g=t[11],p=t[15],v=A*d-l*h,R=a*d-l*u,w=a*h-A*u,b=o*d-l*c,S=o*h-A*c,x=o*u-a*c;return e*(y*v-g*R+p*w)-n*(m*v-g*b+p*S)+s*(m*R-y*b+p*x)-r*(m*w-y*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],A=t[2],l=t[6],c=t[10];return e*(o*c-a*l)-n*(r*c-a*A)+s*(r*l-o*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8],u=t[9],h=t[10],d=t[11],m=t[12],y=t[13],g=t[14],p=t[15],v=e*a-n*o,R=e*A-s*o,w=e*l-r*o,b=n*A-s*a,S=n*l-r*a,x=s*l-r*A,T=c*y-u*m,I=c*g-h*m,P=c*p-d*m,G=u*g-h*y,z=u*p-d*y,N=h*p-d*g,V=v*N-R*z+w*G+b*P-S*I+x*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/V;return t[0]=(a*N-A*z+l*G)*Z,t[1]=(s*z-n*N-r*G)*Z,t[2]=(y*x-g*S+p*b)*Z,t[3]=(h*S-u*x-d*b)*Z,t[4]=(A*P-o*N-l*I)*Z,t[5]=(e*N-s*P+r*I)*Z,t[6]=(g*w-m*x-p*R)*Z,t[7]=(c*x-h*w+d*R)*Z,t[8]=(o*z-a*P+l*T)*Z,t[9]=(n*P-e*z-r*T)*Z,t[10]=(m*S-y*w+p*v)*Z,t[11]=(u*w-c*S-d*v)*Z,t[12]=(a*I-o*G-A*T)*Z,t[13]=(e*G-n*I+s*T)*Z,t[14]=(y*R-m*b-g*v)*Z,t[15]=(c*b-u*R+h*v)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,A=t.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-s*A,l*A+s*a,0,l*a+s*A,c*a+n,c*A-s*o,0,l*A-s*a,c*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,A=e._w,l=r+r,c=o+o,u=a+a,h=r*l,d=r*c,m=r*u,y=o*c,g=o*u,p=a*u,v=A*l,R=A*c,w=A*u,b=n.x,S=n.y,x=n.z;return s[0]=(1-(y+p))*b,s[1]=(d+w)*b,s[2]=(m-R)*b,s[3]=0,s[4]=(d-w)*S,s[5]=(1-(h+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+R)*x,s[9]=(g-v)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Xr.set(s[0],s[1],s[2]).length(),a=Xr.set(s[4],s[5],s[6]).length(),A=Xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ts.copy(this);let l=1/o,c=1/a,u=1/A;return ts.elements[0]*=l,ts.elements[1]*=l,ts.elements[2]*=l,ts.elements[4]*=c,ts.elements[5]*=c,ts.elements[6]*=c,ts.elements[8]*=u,ts.elements[9]*=u,ts.elements[10]*=u,e.setFromRotationMatrix(ts),n.x=o,n.y=a,n.z=A,this}makePerspective(t,e,n,s,r,o,a=qi,A=!1){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(A)m=r/(o-r),y=o*r/(o-r);else if(a===qi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ao)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=qi,A=!1){let l=this.elements,c=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),m,y;if(A)m=1/(o-r),y=o/(o-r);else if(a===qi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===ao)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};al.prototype.isMatrix4=!0;var Ne=al,Xr=new D,ts=new Ne,Sp=new D(0,0,0),bp=new D(1,1,1),Js=new D,Ka=new D,Li=new D,bu=new Ne,Eu=new dn,Oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],A=s[1],l=s[5],c=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ep=0,Cu=new D,Wr=new dn,Ls=new Ne,ja=new D,Qo=new D,Cp=new D,Tp=new dn,Tu=new D(1,0,0),Pu=new D(0,1,0),Ru=new D(0,0,1),Du={type:"added"},Pp={type:"removed"},Qr={type:"childadded",child:null},Sc={type:"childremoved",child:null},bc=!0,Ec=!0,Ln=class i extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=To(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Oi,n=new dn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Fe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Ec,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Pu,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Pu,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ls.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ja.copy(t):ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ls.lookAt(Qo,ja,this.up):Ls.lookAt(ja,Qo,this.up),this.quaternion.setFromRotationMatrix(Ls),s&&(Ls.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Ls),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Du),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Du),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];r(t.shapes,u)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,l=this.material.length;A<l;A++)a.push(r(t.materials,this.material[A]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(t.animations,A))}}if(e){let a=o(t.geometries),A=o(t.materials),l=o(t.textures),c=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let A=[];for(let l in a){let c=a[l];delete c.metadata,A.push(c)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec=t}};Ln.DEFAULT_UP=new D(0,1,0);var kn=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&h>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ze.workingColorSpace){if(t=xp(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Cc(o,r,t+1/3),this.g=Cc(o,r,t),this.b=Cc(o,r,t-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Qf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Ze.workingToColorSpace(ci.copy(this),t),Math.round(qe(ci.r*255,0,255))*65536+Math.round(qe(ci.g*255,0,255))*256+Math.round(qe(ci.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ze.workingColorSpace){Ze.workingToColorSpace(ci.copy(this),e);let n=ci.r,s=ci.g,r=ci.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,l,c=(a+o)/2;if(a===o)A=0,l=0;else{let u=o-a;switch(l=c<=.5?u/(o+a):u/(2-o-a),o){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return t.h=A,t.s=l,t.l=c,t}getRGB(t,e=Ze.workingColorSpace){return Ze.workingToColorSpace(ci.copy(this),e),t.r=ci.r,t.g=ci.g,t.b=ci.b,t}getStyle(t=Mn){Ze.workingToColorSpace(ci.copy(this),t);let e=ci.r,n=ci.g,s=ci.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(gr),es.s===0&&(es.h=gr.h),gr.s===0&&(gr.h=es.h);let n=vc(es.h,gr.h,e),s=vc(es.s,gr.s,e),r=vc(es.l,gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new ge;ge.NAMES=Qf;var aa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},uo=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ns=new D,Ns=new D,Tc=new D,Fs=new D,qr=new D,Yr=new D,Iu=new D,Pc=new D,Rc=new D,Dc=new D,Ic=new Ke,Bc=new Ke,Lc=new Ke,Aa=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ns.subVectors(t,e),s.cross(ns);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ns.subVectors(s,e),Ns.subVectors(n,e),Tc.subVectors(t,e);let o=ns.dot(ns),a=ns.dot(Ns),A=ns.dot(Tc),l=Ns.dot(Ns),c=Ns.dot(Tc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(l*A-a*c)*h,m=(o*c-a*A)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(t,e,n,s,r,o,a,A){return this.getBarycoord(t,e,n,s,Fs)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,Fs.x),A.addScaledVector(o,Fs.y),A.addScaledVector(a,Fs.z),A)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ic.setScalar(0),Bc.setScalar(0),Lc.setScalar(0),Ic.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,n),Lc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ic,r.x),o.addScaledVector(Bc,r.y),o.addScaledVector(Lc,r.z),o}static isFrontFacing(t,e,n,s){return ns.subVectors(n,e),Ns.subVectors(t,e),ns.cross(Ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ns.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),ns.cross(Ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,n),Yr.subVectors(r,n),Pc.subVectors(t,n);let A=qr.dot(Pc),l=Yr.dot(Pc);if(A<=0&&l<=0)return e.copy(n);Rc.subVectors(t,s);let c=qr.dot(Rc),u=Yr.dot(Rc);if(c>=0&&u<=c)return e.copy(s);let h=A*u-c*l;if(h<=0&&A>=0&&c<=0&&A-c>0)return o=A/(A-c),e.copy(n).addScaledVector(qr,o);Dc.subVectors(t,r);let d=qr.dot(Dc),m=Yr.dot(Dc);if(m>=0&&d<=m)return e.copy(r);let y=d*l-A*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Yr,a);let g=c*m-d*u;if(g<=0&&u-c>=0&&d-m>=0)return Iu.subVectors(r,s),a=(u-c)/(u-c+(d-m)),e.copy(s).addScaledVector(Iu,a);let p=1/(g+y+h);return o=y*p,a=h*p,e.copy(n).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ss=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(is.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(is.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=is.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,is):is.fromBufferAttribute(r,o),is.applyMatrix4(t.matrixWorld),this.expandByPoint(is);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,is),is.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qo),tA.subVectors(this.max,qo),Jr.subVectors(t.a,qo),Zr.subVectors(t.b,qo),Kr.subVectors(t.c,qo),!Nc(Dp,Jr,Zr,Kr,tA)))return!1;Zs.subVectors(Zr,Jr),Ks.subVectors(Kr,Zr),xr.subVectors(Jr,Kr);let e=[0,-Zs.z,Zs.y,0,-Ks.z,Ks.y,0,-xr.z,xr.y,Zs.z,0,-Zs.x,Ks.z,0,-Ks.x,xr.z,0,-xr.x,-Zs.y,Zs.x,0,-Ks.y,Ks.x,0,-xr.y,xr.x,0];return Nc(e,Jr,Zr,Kr,tA)?(eA.crossVectors(Zs,Ks),e=[eA.x,eA.y,eA.z],Nc(e,Jr,Zr,Kr,tA)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,is).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(is).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Us=[new D,new D,new D,new D,new D,new D,new D,new D],is=new D,$a=new ss,Jr=new D,Zr=new D,Kr=new D,Zs=new D,Ks=new D,xr=new D,qo=new D,tA=new D,eA=new D,vr=new D,Dp=[1,0,0,0,1,0,0,0,1];function Nc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vr.fromArray(i,r);let a=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),A=t.dot(vr),l=e.dot(vr),c=n.dot(vr);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>a)return!1}return!0}var zn=new D,nA=new Be,Ip=0,Ui=class extends vs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hf,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=t!==void 0?bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nA.fromBufferAttribute(this,e),nA.applyMatrix3(t),this.setXY(e,nA.x,nA.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix3(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_p(t,this.array)}};var $s=class extends Ui{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fo=class extends Ui{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends Ui{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bp=new ss,Yo=new D,Fc=new D,Yi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yo.subVectors(t,this.center);let e=Yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yo.copy(t.center).add(Fc)),this.expandByPoint(Yo.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lp=0,Qi=new Ne,Uc=new Ln,jr=new D,Ni=new ss,Jo=new ss,ds=new D,iA=new D,sA=new D,ln=class i extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=To(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pp(t)?fo:$s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qi.makeRotationFromQuaternion(t),this.applyMatrix4(Qi),this}rotateX(t){return Qi.makeRotationX(t),this.applyMatrix4(Qi),this}rotateY(t){return Qi.makeRotationY(t),this.applyMatrix4(Qi),this}rotateZ(t){return Qi.makeRotationZ(t),this.applyMatrix4(Qi),this}translate(t,e,n){return Qi.makeTranslation(t,e,n),this.applyMatrix4(Qi),this}scale(t,e,n){return Qi.makeScale(t,e,n),this.applyMatrix4(Qi),this}lookAt(t){return Uc.lookAt(t),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ni.setFromBufferAttribute(r),this.morphTargetsRelative?(iA.addVectors(this.boundingBox.min,Ni.min),sA.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(iA),this.boundingBox.expandByPoint(sA)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(iA.addVectors(Ni.min,Jo.min),sA.addVectors(Ni.max,Jo.max),Ni.expandByPoint(iA),Ni.expandByPoint(sA)):(Ni.expandByPoint(Jo.min),Ni.expandByPoint(Jo.max))}Ni.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ds.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ds));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],A=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)ds.fromBufferAttribute(a,l),A&&(jr.fromBufferAttribute(t,l),ds.add(jr)),s=Math.max(s,n.distanceToSquared(ds))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ui(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],A=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new D,A[I]=new D;let c=new D,u=new D,h=new D,d=new Be,m=new Be,y=new Be,g=new D,p=new D;function v(I,P,G){l[I]=l[P]=l[G]=1,c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,G),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,P),y.fromBufferAttribute(r,G),u.sub(c),h.sub(c),m.sub(d),y.sub(d);let z=1/(m.x*y.y-y.x*m.y);isFinite(z)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(z),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(z),a[I].add(g),a[P].add(g),a[G].add(g),A[I].add(p),A[P].add(p),A[G].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let I=0,P=R.length;I<P;++I){let G=R[I],z=G.start,N=G.count;for(let V=z,Z=Math.min(t.count,z+N);V<Z;V+=3)v(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let w=new D,b=new D,S=new D,x=new D;function T(I){S.fromBufferAttribute(s,I),x.copy(S);let P=a[I];w.copy(P),w.sub(S.multiplyScalar(S.dot(P))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),b.crossVectors(x,P);let z=b.dot(A[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,z)}for(let I=0,P=n.count;I<P;++I)l[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ui(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new D,r=new D,o=new D,a=new D,A=new D,l=new D,c=new D,u=new D;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),y=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,m),A.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(c),A.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,A.x,A.y,A.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ds.fromBufferAttribute(t,e),ds.normalize(),t.setXYZ(e,ds.x,ds.y,ds.z)}toNonIndexed(){function t(a,A){let l=a.array,c=a.itemSize,u=a.normalized,h=new l.constructor(A.length*c),d=0,m=0;for(let y=0,g=A.length;y<g;y++){a.isInterleavedBufferAttribute?d=A[y]*a.data.stride+a.offset:d=A[y]*c;for(let p=0;p<c;p++)h[m++]=l[d++]}return new Ui(h,c,u)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],l=t(A,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let A=[],l=r[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],d=t(h,n);A.push(d)}e.morphAttributes[a]=A}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(t[l]=A[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let A in n){let l=n[A];t.data.attributes[A]=l.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];c.push(d.toJSON(t.data))}c.length>0&&(s[A]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],u=r[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new D,Np=new D,Fp=new Fe,Fi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oc.subVectors(n,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fp.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Up=0,rs=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=To(),this.name="",this.type="Material",this.blending=bo,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=PA,this.stencilZFail=PA,this.stencilZPass=PA,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Os=new D,zc=new D,rA=new D,oA=new D,Mr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Os.copy(this.origin).addScaledVector(this.direction,e),Os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zc.copy(t).add(e).multiplyScalar(.5),rA.copy(e).sub(t).normalize(),oA.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rA),a=oA.dot(this.direction),A=-oA.dot(rA),l=oA.lengthSq(),c=Math.abs(1-o*o),u,h,d,m;if(c>0)if(u=o*A-a,h=o*a-A,m=r*c,u>=0)if(h>=-m)if(h<=m){let y=1/c;u*=y,h*=y,d=u*(u+o*h+2*a)+h*(o*u+h+2*A)+l}else h=r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*A)+l;else h=-r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*A)+l;else h<=-m?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+l):h<=m?(u=0,h=Math.min(Math.max(-r,-A),r),d=h*(h+2*A)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zc).addScaledVector(rA,h),d}intersectSphere(t,e){if(t.radius<0)return null;Os.subVectors(t.center,this.origin);let n=Os.dot(this.direction),s=Os.dot(Os)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),c>=0?(r=(t.min.y-h.y)*c,o=(t.max.y-h.y)*c):(r=(t.max.y-h.y)*c,o=(t.min.y-h.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,A=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,A=(t.min.z-h.z)*u),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Os)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,A=a.x,l=a.y,c=a.z,u=t.x-o.x,h=t.y-o.y,d=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,p=n.x-o.x,v=n.y-o.y,R=n.z-o.z,w=Math.abs(A),b=Math.abs(l),S=Math.abs(c),x,T,I,P,G,z,N,V,Z,K,J,j;if(w>=b&&w>=S?(I=A,z=u,Z=m,j=p,A>=0?(x=l,T=c,P=h,G=d,N=y,V=g,K=v,J=R):(x=c,T=l,P=d,G=h,N=g,V=y,K=R,J=v)):b>=S?(I=l,z=h,Z=y,j=v,l>=0?(x=c,T=A,P=d,G=u,N=g,V=m,K=R,J=p):(x=A,T=c,P=u,G=d,N=m,V=g,K=p,J=R)):(I=c,z=d,Z=g,j=R,c>=0?(x=A,T=l,P=u,G=h,N=m,V=y,K=p,J=v):(x=l,T=A,P=h,G=u,N=y,V=m,K=v,J=p)),I===0)return null;let ft=x/I,_t=T/I,St=1/I,wt=P-ft*z,Zt=G-_t*z,q=N-ft*Z,X=V-_t*Z,H=K-ft*j,ot=J-_t*j,at=H*X-ot*q,Ct=wt*ot-Zt*H,Pt=q*Zt-X*wt;if(s){if(at<0||Ct<0||Pt<0)return null}else if((at<0||Ct<0||Pt<0)&&(at>0||Ct>0||Pt>0))return null;let Bt=at+Ct+Pt;if(Bt===0)return null;let Ht=St*(at*z+Ct*Z+Pt*j);return(Bt>0?Ht<0:Ht>0)?null:this.at(Ht/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bu=new Ne,_r=new Mr,aA=new Yi,Lu=new D,AA=new D,lA=new D,cA=new D,Nu=new D,Fu=new D,Uu=new D,hA=new Be,uA=new Be,fA=new Be,kc=new Ke,dA=new Ke,Ou=new D,pA=new D,me=class extends Ln{constructor(t=new ln,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let A=this.morphTargetInfluences;if(o&&A){dA.setScalar(0);for(let l=0,c=o.length;l<c;l++){let u=A[l];u!==0&&(kc.fromBufferAttribute(o[l],e),a?dA.addScaledVector(kc,u):dA.addScaledVector(kc.sub(n),u))}n.add(dA)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aA.copy(n.boundingSphere),aA.applyMatrix4(r),_r.copy(t.ray).recast(t.near),!(aA.containsPoint(_r.origin)===!1&&(_r.intersectSphere(aA,Lu)===null||_r.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Bu.copy(r).invert(),_r.copy(t.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_r)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){let g=h[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),R=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let w=v,b=R;w<b;w+=3){let S=a.getX(w),x=a.getX(w+1),T=a.getX(w+2);s=mA(this,p,t,n,l,c,u,S,x,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let v=a.getX(g),R=a.getX(g+1),w=a.getX(g+2);s=mA(this,o,t,n,l,c,u,v,R,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){let g=h[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),R=Math.min(A.count,Math.min(g.start+g.count,d.start+d.count));for(let w=v,b=R;w<b;w+=3){let S=w,x=w+1,T=w+2;s=mA(this,p,t,n,l,c,u,S,x,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(A.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let v=g,R=g+1,w=g+2;s=mA(this,o,t,n,l,c,u,v,R,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Op(i,t,e,n,s,r,o,a){let A;if(t.side===Kn?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,t.side===rr,a),A===null)return null;pA.copy(a),pA.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(pA);return l<e.near||l>e.far?null:{distance:l,point:pA.clone(),object:i}}function mA(i,t,e,n,s,r,o,a,A,l){i.getVertexAttribute("position",a,AA),i.getVertexAttribute("position",A,lA),i.getVertexAttribute("position",l,cA);let c=Op(i,t,e,n,AA,lA,cA,Ou);if(c){let u=new D;Aa.getBarycoord(Ou,AA,lA,cA,u),s&&(i.getVertexAttribute("uv",a,hA),i.getVertexAttribute("uv",A,uA),i.getVertexAttribute("uv",l,fA),c.uv=new Be().addScaledVector(hA,u.x).addScaledVector(uA,u.y).addScaledVector(fA,u.z)),r&&(i.getVertexAttribute("uv1",a,hA),i.getVertexAttribute("uv1",A,uA),i.getVertexAttribute("uv1",l,fA),c.uv1=new Be().addScaledVector(hA,u.x).addScaledVector(uA,u.y).addScaledVector(fA,u.z)),o&&(i.getVertexAttribute("normal",a,Nu),i.getVertexAttribute("normal",A,Fu),i.getVertexAttribute("normal",l,Uu),c.normal=new D().addScaledVector(Nu,u.x).addScaledVector(Fu,u.y).addScaledVector(Uu,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:A,c:l,normal:new D,materialIndex:0};Aa.getNormal(AA,lA,cA,h.normal),c.face=h,c.barycoord=u}return c}var Zo=new Ke,zu=new Ke,ku=new Ke,Hu=new Ke,Ko=new Ke,gA=new D,Hc=new Yi,Gu=new Ne,Gc=new Mr,la=class extends me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wc,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ss),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gA),this.boundingBox.expandByPoint(gA)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gA),this.boundingSphere.expandByPoint(gA)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hc.copy(this.boundingSphere),Hc.applyMatrix4(s),t.ray.intersectsSphere(Hc)!==!1&&(Gu.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(Gu),!(this.boundingBox!==null&&Gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Gc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Ko.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Ko),n.x=Ko.x,n.y=Ko.y,n.z=Ko.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ke,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Df?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;zu.fromBufferAttribute(s.attributes.skinIndex,t),ku.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Zo.copy(e),e.set(0,0,0,0)):(Zo.set(e.x,e.y,e.z,1),e.set(0,0,0)),Zo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ku.getComponent(r);if(o!==0){let a=zu.getComponent(r);Hu.copy(Zo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Hu,o)}}return e.isVector4&&(e.w=Zo.w),e.applyMatrix4(this.bindMatrixInverse)}},po=class extends Ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},mo=class extends ui{constructor(t=null,e=1,n=1,s,r,o,a,A,l=bn,c=bn,u,h){super(null,o,a,A,l,c,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vu=new Ne,zp=new Ne,ca=class i{constructor(t=[],e=[]){this.uuid=To(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ne;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:zp;Vu.multiplyMatrices(a,e[r]),Vu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new mo(e,t,t,Zi,fi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Ce("Skeleton: No bone found with UUID:",r),o=new po),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},tr=class extends Ui{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$r=new Ne,Xu=new Ne,xA=[],Wu=new ss,kp=new Ne,jo=new me,$o=new Yi,ks=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),Wu.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(Wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),$o.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union($o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$o.copy(this.boundingSphere),$o.applyMatrix4(n),t.ray.intersectsSphere($o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),Xu.multiplyMatrices(n,$r),jo.matrixWorld=Xu,jo.raycast(t,xA);for(let o=0,a=xA.length;o<a;o++){let A=xA[o];A.instanceId=r,A.object=this,e.push(A)}xA.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mo(new Float32Array(s*this.count),s,this.count,dl,fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*t;return r[A]=a,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yr=new Yi,Hp=new Be(.5,.5),vA=new D,er=class{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],A=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],m=r[8],y=r[9],g=r[10],p=r[11],v=r[12],R=r[13],w=r[14],b=r[15];if(s[0].setComponents(l-o,d-c,p-m,b-v).normalize(),s[1].setComponents(l+o,d+c,p+m,b+v).normalize(),s[2].setComponents(l+a,d+u,p+y,b+R).normalize(),s[3].setComponents(l-a,d-u,p-y,b-R).normalize(),n)s[4].setComponents(A,h,g,w).normalize(),s[5].setComponents(l-A,d-h,p-g,b-w).normalize();else if(s[4].setComponents(l-A,d-h,p-g,b-w).normalize(),e===qi)s[5].setComponents(l+A,d+h,p+g,b+w).normalize();else if(e===ao)s[5].setComponents(A,h,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(t){yr.center.set(0,0,0);let e=Hp.distanceTo(t.center);return yr.radius=.7071067811865476+e,yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vA.x=s.normal.x>0?t.max.x:t.min.x,vA.y=s.normal.y>0?t.max.y:t.min.y,vA.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vA)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qu=new Ne,VA=class i{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new er),n[s].setFromProjectionMatrix(Qu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new er),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wr=class extends rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},XA=new D,WA=new D,qu=new Ne,ta=new Mr,_A=new Yi,Vc=new D,Yu=new D,QA=class extends Ln{constructor(t=new ln,e=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)XA.fromBufferAttribute(e,s-1),WA.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=XA.distanceTo(WA);t.setAttribute("lineDistance",new Re(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_A.copy(n.boundingSphere),_A.applyMatrix4(s),_A.radius+=r,t.ray.intersectsSphere(_A)===!1)return;qu.copy(s).invert(),ta.copy(t.ray).applyMatrix4(qu);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=l){let p=c.getX(y),v=c.getX(y+1),R=yA(this,t,ta,A,p,v,y);R&&e.push(R)}if(this.isLineLoop){let y=c.getX(m-1),g=c.getX(d),p=yA(this,t,ta,A,y,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=l){let p=yA(this,t,ta,A,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=yA(this,t,ta,A,m-1,d,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yA(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(XA.fromBufferAttribute(a,s),WA.fromBufferAttribute(a,r),e.distanceSqToSegment(XA,WA,Vc,Yu)>n)return;Vc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Vc);if(!(l<t.near||l>t.far))return{distance:l,point:Yu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ju=new D,Zu=new D,go=class extends QA{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ju.fromBufferAttribute(e,s),Zu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ju.distanceTo(Zu);t.setAttribute("lineDistance",new Re(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xo=class extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ku=new Ne,Zc=new Mr,MA=new Yi,wA=new D,ha=class extends Ln{constructor(t=new ln,e=new xo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),MA.copy(n.boundingSphere),MA.applyMatrix4(s),MA.radius+=r,t.ray.intersectsSphere(MA)===!1)return;Ku.copy(s).invert(),Zc.copy(t.ray).applyMatrix4(Ku);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=h,y=d;m<y;m++){let g=l.getX(m);wA.fromBufferAttribute(u,g),ju(wA,g,A,s,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=h,y=d;m<y;m++)wA.fromBufferAttribute(u,m),ju(wA,m,A,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ju(i,t,e,n,s,r,o){let a=Zc.distanceSqToPoint(i);if(a<e){let A=new D;Zc.closestPointToPoint(i,A),A.applyMatrix4(n);let l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:A,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ua=class extends ui{constructor(t=[],e=Gs,n,s,r,o,a,A,l,c){super(t,e,n,s,r,o,a,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ei=class extends ui{constructor(t,e,n,s,r,o,a,A,l){super(t,e,n,s,r,o,a,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hs=class extends ui{constructor(t,e,n=os,s,r,o,a=bn,A=bn,l,c=xs,u=1){if(c!==xs&&c!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,o,a,A,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends Hs{constructor(t,e=os,n=Gs,s,r,o=bn,a=bn,A,l=xs){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,A,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},da=class extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cn=class i extends ln{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],l=[],c=[],u=[],h=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(u,2));function m(y,g,p,v,R,w,b,S,x,T,I){let P=w/x,G=b/T,z=w/2,N=b/2,V=S/2,Z=x+1,K=T+1,J=0,j=0,ft=new D;for(let _t=0;_t<K;_t++){let St=_t*G-N;for(let wt=0;wt<Z;wt++){let Zt=wt*P-z;ft[y]=Zt*v,ft[g]=St*R,ft[p]=V,l.push(ft.x,ft.y,ft.z),ft[y]=0,ft[g]=0,ft[p]=S>0?1:-1,c.push(ft.x,ft.y,ft.z),u.push(wt/x),u.push(1-_t/T),J+=1}}for(let _t=0;_t<T;_t++)for(let St=0;St<x;St++){let wt=h+St+Z*_t,Zt=h+St+Z*(_t+1),q=h+(St+1)+Z*(_t+1),X=h+(St+1)+Z*_t;A.push(wt,Zt,X),A.push(Zt,q,X),j+=6}a.addGroup(d,j,I),d+=j,h+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_s=class i extends ln{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],A=[],l=[],c=e/2,u=Math.PI/2*t,h=e,d=2*u+h,m=n*2+r,y=s+1,g=new D,p=new D;for(let v=0;v<=m;v++){let R=0,w=0,b=0,S=0;if(v<=n){let I=v/n,P=I*Math.PI/2;w=-c-t*Math.cos(P),b=t*Math.sin(P),S=-t*Math.cos(P),R=I*u}else if(v<=n+r){let I=(v-n)/r;w=-c+I*e,b=t,S=0,R=u+I*h}else{let I=(v-n-r)/n,P=I*Math.PI/2;w=c+t*Math.sin(P),b=t*Math.cos(P),S=t*Math.sin(P),R=u+h+I*u}let x=Math.max(0,Math.min(1,R/d)),T=0;v===0?T=-.5/s:v===m&&(T=.5/s);for(let I=0;I<=s;I++){let P=I/s,G=P*Math.PI*2,z=Math.sin(G),N=Math.cos(G);p.x=-b*N,p.y=w,p.z=b*z,a.push(p.x,p.y,p.z),g.set(-b*N,S,b*z),g.normalize(),A.push(g.x,g.y,g.z),l.push(P+T,x)}if(v>0){let I=(v-1)*y;for(let P=0;P<s;P++){let G=I+P,z=I+P+1,N=v*y+P,V=v*y+P+1;o.push(G,z,N),o.push(z,V,N)}}}this.setIndex(o),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(A,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Sr=class i extends ln{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],A=[],l=new D,c=new Be;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[h]/t+1)/2,c.y=(o[h+1]/t+1)/2,A.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(a,3)),this.setAttribute("uv",new Re(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zi=class i extends ln{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],h=[],d=[],m=0,y=[],g=n/2,p=0;v(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(c),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2));function v(){let w=new D,b=new D,S=0,x=(e-t)/n;for(let T=0;T<=r;T++){let I=[],P=T/r,G=P*(e-t)+t;for(let z=0;z<=s;z++){let N=z/s,V=N*A+a,Z=Math.sin(V),K=Math.cos(V);b.x=G*Z,b.y=-P*n+g,b.z=G*K,u.push(b.x,b.y,b.z),w.set(Z,x,K).normalize(),h.push(w.x,w.y,w.z),d.push(N,1-P),I.push(m++)}y.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let P=y[I][T],G=y[I+1][T],z=y[I+1][T+1],N=y[I][T+1];(t>0||I!==0)&&(c.push(P,G,N),S+=3),(e>0||I!==r-1)&&(c.push(G,z,N),S+=3)}l.addGroup(p,S,0),p+=S}function R(w){let b=m,S=new Be,x=new D,T=0,I=w===!0?t:e,P=w===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*P,0),h.push(0,P,0),d.push(.5,.5),m++;let G=m;for(let z=0;z<=s;z++){let V=z/s*A+a,Z=Math.cos(V),K=Math.sin(V);x.x=I*K,x.y=g*P,x.z=I*Z,u.push(x.x,x.y,x.z),h.push(0,P,0),S.x=Z*.5+.5,S.y=K*.5*P+.5,d.push(S.x,S.y),m++}for(let z=0;z<s;z++){let N=b+z,V=G+z;w===!0?c.push(V,V+1,N):c.push(V+1,V,N),T+=3}l.addGroup(p,T,w===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pa=class i extends ln{constructor(t=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qe(s,0,Math.PI*2);let r=[],o=[],a=[],A=[],l=[],c=1/e,u=new D,h=new Be,d=new D,m=new D,y=new D,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,y.copy(d),d.normalize(),A.push(d.x,d.y,d.z);break;case t.length-1:y.normalize(),A.push(y.x,y.y,y.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),A.push(d.x,d.y,d.z),y.copy(m)}for(let v=0;v<=e;v++){let R=n+v*c*s,w=Math.sin(R),b=Math.cos(R);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*w,u.y=t[S].y,u.z=t[S].x*b,o.push(u.x,u.y,u.z),h.x=v/e,h.y=S/(t.length-1),a.push(h.x,h.y);let x=A[3*S+0]*w,T=A[3*S+1],I=A[3*S+0]*b;l.push(x,T,I)}}for(let v=0;v<e;v++)for(let R=0;R<t.length-1;R++){let w=R+v*t.length,b=w,S=w+t.length,x=w+t.length+1,T=w+1;r.push(b,S,T),r.push(x,T,S)}this.setIndex(r),this.setAttribute("position",new Re(o,3)),this.setAttribute("uv",new Re(a,2)),this.setAttribute("normal",new Re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Hn=class i extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),A=Math.floor(s),l=a+1,c=A+1,u=t/a,h=e/A,d=[],m=[],y=[],g=[];for(let p=0;p<c;p++){let v=p*h-o;for(let R=0;R<l;R++){let w=R*u-r;m.push(w,-v,0),y.push(0,0,1),g.push(R/a),g.push(1-p/A)}}for(let p=0;p<A;p++)for(let v=0;v<a;v++){let R=v+l*p,w=v+l*(p+1),b=v+1+l*(p+1),S=v+1+l*p;d.push(R,w,S),d.push(w,b,S)}this.setIndex(d),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ci=class i extends ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),l=0,c=[],u=new D,h=new D,d=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let v=[],R=p/n,w=o+R*a,b=t*Math.cos(w),S=Math.sqrt(t*t-b*b),x=0;p===0&&o===0?x=.5/e:p===n&&A===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let I=T/e,P=s+I*r;u.x=-S*Math.cos(P),u.y=b,u.z=S*Math.sin(P),m.push(u.x,u.y,u.z),h.copy(u).normalize(),y.push(h.x,h.y,h.z),g.push(I+x,1-R),v.push(l++)}c.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let R=c[p][v+1],w=c[p][v],b=c[p+1][v],S=c[p+1][v+1];(p!==0||o>0)&&d.push(R,w,S),(p!==n-1||A<Math.PI)&&d.push(w,b,S)}this.setIndex(d),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vo=class i extends ln{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let A=[],l=[],c=[],u=[],h=new D,d=new D,m=new D;for(let y=0;y<=n;y++){let g=o+y/n*a;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),m.subVectors(d,h).normalize(),c.push(m.x,m.y,m.z),u.push(p/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let p=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,R=(s+1)*(y-1)+g,w=(s+1)*y+g;A.push(p,v,w),A.push(v,R,w)}this.setIndex(A),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($u(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($u(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function di(i){let t={};for(let e=0;e<i.length;e++){let n=Dr(i[e]);for(let s in n)t[s]=n[s]}return t}function $u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}var Jl={clone:Dr,merge:di},Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ji=class extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qA=class extends Ji{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var br=class extends rs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=ll,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},YA=class extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},JA=class extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function to(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function SA(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var nr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ZA=class extends nr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yc:r=t,a=2*e-n;break;case Jc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case Yc:o=t,A=2*n-e;break;case Jc:o=1,A=n+s[1]-s[0];break;default:o=t-1,A=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(A-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,p=-h*g+2*h*y-h*m,v=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*m+1,R=(-1-d)*g+(1.5+d)*y+.5*m,w=d*g-d*y;for(let b=0;b!==a;++b)r[b]=p*o[c+b]+v*o[l+b]+R*o[A+b]+w*o[u+b];return r}},KA=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=(n-e)/(s-e),u=1-c;for(let h=0;h!==a;++h)r[h]=o[l+h]*u+o[A+h]*c;return r}},jA=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$A=class extends nr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*y+o[A+g]*m;return r}let h=a*2,d=t-1;for(let m=0;m!==a;++m){let y=o[l+m],g=o[A+m],p=d*h+m*2,v=u[p],R=u[p+1],w=t*h+m*2,b=c[w],S=c[w+1],x=Qp(n,e,v,b,s);r[m]=qf(x,y,R,S,g)}return r}};function qf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Wp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Qp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=qf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let A=Wp(r,t,e,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-a/A))}return r}var ki=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),SA(t.settings)&&(n.settings={inTangents:to(t.settings.inTangents,Array),outTangents:to(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new KA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ZA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $A(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case zA:e=this.InterpolantFactoryMethodLinear;break;case TA:e=this.InterpolantFactoryMethodSmooth;break;case Qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return zA;case this.InterpolantFactoryMethodSmooth:return TA;case this.InterpolantFactoryMethodBezier:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;SA(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;SA(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){Ie("KeyframeTrack: Time is not a valid number.",this,a,A),t=!1;break}if(o!==null&&o>A){Ie("KeyframeTrack: Out of order keys.",this,a,A,o),t=!1;break}o=A}if(s!==void 0&&gp(s))for(let a=0,A=s.length;a!==A;++a){let l=s[a];if(isNaN(l)){Ie("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===TA,r=t.length-1,o=1;for(let a=1;a<r;++a){let A=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(s)A=!0;else{let u=a*n,h=u-n,d=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[h+m]||y!==e[d+m]){A=!0;break}}}if(A){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,A=o*n,l=0;l!==n;++l)e[A+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,SA(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=zA;var ir=class extends ki{constructor(t,e,n){super(t,e,n)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=ea;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="color";var el=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="number";var nl=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-e)/(s-e),l=t*a;for(let c=l+a;l!==c;l+=4)dn.slerpFlat(r,0,o,l-a,o,l,A);return r}},ma=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends ki{constructor(t,e,n){super(t,e,n)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=ea;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="vector";var RA={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(nf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!nf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var sl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,A,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yf=new sl,_o=class{constructor(t){this.manager=t!==void 0?t:Yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_o.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=new WeakMap,rl=class extends _o{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=RA.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=eo.get(o);u===void 0&&(u=[],eo.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Ao("img");function A(){c(),e&&e(this);let u=eo.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}eo.delete(this),r.manager.itemEnd(t)}function l(u){c(),s&&s(u),RA.remove(`image:${t}`);let h=eo.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onError&&m.onError(u)}eo.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",A,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),RA.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ga=class extends _o{constructor(t){super(t)}load(t,e,n,s){let r=new ui,o=new rl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},yo=class extends Ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xa=class extends yo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xc=new Ne,sf=new D,rf=new D,va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ao||t.reversedDepth?e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bA=new D,EA=new dn,ps=new D,_a=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bA,EA,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bA,EA,ps.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(bA,EA,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bA,EA,ps.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},js=new D,of=new Be,af=new Be,hi=class extends _a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(js.x,js.y).multiplyScalar(-t/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(js.x,js.y).multiplyScalar(-t/js.z)}getViewSize(t,e){return this.getViewBounds(t,of,af),e.subVectors(af,of)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/A,e-=o.offsetY*n/l,s*=o.width/A,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Kc=class extends va{constructor(){super(new hi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=sa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ya=class extends yo{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Ma=class extends _a{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,A=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jc=class extends va{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var no=-90,io=1,wo=class extends Ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hi(no,io,t,e);s.layers=this.layers,this.add(s);let r=new hi(no,io,t,e);r.layers=this.layers,this.add(r);let o=new hi(no,io,t,e);o.layers=this.layers,this.add(o);let a=new hi(no,io,t,e);a.layers=this.layers,this.add(a);let A=new hi(no,io,t,e);A.layers=this.layers,this.add(A);let l=new hi(no,io,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,A]=e;for(let l of e)this.remove(l);if(t===qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,l,c]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,h,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ol=class extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",qp=new RegExp("["+Ch+"]","g"),Th="[^"+Ch+"]",Yp="[^"+Ch.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",Th),Zp=/(WCOD+)?/.source.replace("WCOD",Yp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),$p=new RegExp("^"+Jp+Zp+Kp+jp+"$"),tm=["material","materials","bones","map"],CA=["__proto__","constructor","prototype"],$c=class{constructor(t,e,n){let s=n||vn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},vn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qp,"")}static parseTrackName(t){let e=$p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let A=n(a.children);if(A)return A}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(CA.includes(n)||CA.includes(e.objectIndex)||CA.includes(s)||CA.includes(r)){Ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ie("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=$c;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);var Lh=class Lh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Lh.prototype.isMatrix2=!0;var th=Lh;function Ph(i,t,e,n){let s=em(n);switch(e){case xh:return i*t;case dl:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case ar:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case Zi:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Ea:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:case yl:return Math.max(i,16)*Math.max(t,8)/4;case xl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case wl:case bl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:case Ra:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Vl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Da:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function em(i){switch(i){case Ti:case dh:return{byteLength:1,components:1};case Co:case ph:case Hi:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case os:case hl:case fi:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Al}}));typeof window!="undefined"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Al);function md(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Am(i){let t=new WeakMap;function e(A,l){let c=A.array,u=A.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),A.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:A.version,size:h}}function n(A,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,A),h.length===0)i.bufferSubData(c,0,u);else{h.sort(s);let d=0;for(let m=1;m<h.length;m++){let y=h[d],g=h[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,h[d]=g)}h.length=d+1;for(let m=0,y=h.length;m<y;m++){let g=h[m];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),t.get(A)}function o(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=t.get(A);l&&(i.deleteBuffer(l.buffer),t.delete(A))}function a(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let u=t.get(A);(!u||u.version<A.version)&&t.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let c=t.get(A);if(c===void 0)t.set(A,e(A,l));else if(c.version<A.version){if(c.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,A,l),c.version=A.version}}return{get:r,remove:o,update:a}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Im=`#define PI 3.141592653589793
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$m=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,t0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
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
#endif`,o0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,a0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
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
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lg=`uniform sampler2D t2D;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,pg=`#if DEPTH_PACKING == 3200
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
}`,mg=`#define DISTANCE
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
}`,gg=`#define DISTANCE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Tg=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Ng=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:xm,begin_vertex:vm,beginnormal_vertex:_m,bsdfs:ym,iridescence_fragment:Mm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Cm,color_fragment:Tm,color_pars_fragment:Pm,color_pars_vertex:Rm,color_vertex:Dm,common:Im,defaultnormal_vertex:Bm,displacementmap_pars_vertex:Lm,displacementmap_vertex:Nm,emissivemap_fragment:Fm,emissivemap_pars_fragment:Um,colorspace_fragment:Om,colorspace_pars_fragment:zm,envmap_fragment:km,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Gm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:t0,envmap_vertex:Xm,fog_vertex:Wm,fog_pars_vertex:Qm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Zm,lights_lambert_fragment:Km,lights_lambert_pars_fragment:jm,lights_pars_begin:$m,lights_toon_fragment:e0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:o0,lights_fragment_begin:a0,lights_fragment_maps:A0,lights_fragment_end:l0,lightprobes_pars_fragment:c0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:x0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:_0,morphinstance_vertex:y0,morphcolor_vertex:M0,morphnormal_vertex:w0,morphtarget_pars_vertex:S0,morphtarget_vertex:b0,normal_fragment_begin:E0,normal_fragment_maps:C0,normal_pars_fragment:T0,normal_pars_vertex:P0,normal_vertex:R0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:N0,opaque_fragment:F0,packing:U0,premultiplied_alpha_fragment:O0,project_vertex:z0,dithering_fragment:k0,dithering_pars_fragment:H0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:W0,shadowmap_vertex:Q0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:J0,skinning_vertex:Z0,skinnormal_vertex:K0,specularmap_fragment:j0,specularmap_pars_fragment:$0,tonemapping_fragment:tg,tonemapping_pars_fragment:eg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:og,worldpos_vertex:ag,background_vert:Ag,background_frag:lg,backgroundCube_vert:cg,backgroundCube_frag:hg,cube_vert:ug,cube_frag:fg,depth_vert:dg,depth_frag:pg,distance_vert:mg,distance_frag:gg,equirect_vert:xg,equirect_frag:vg,linedashed_vert:_g,linedashed_frag:yg,meshbasic_vert:Mg,meshbasic_frag:wg,meshlambert_vert:Sg,meshlambert_frag:bg,meshmatcap_vert:Eg,meshmatcap_frag:Cg,meshnormal_vert:Tg,meshnormal_frag:Pg,meshphong_vert:Rg,meshphong_frag:Dg,meshphysical_vert:Ig,meshphysical_frag:Bg,meshtoon_vert:Lg,meshtoon_frag:Ng,points_vert:Fg,points_frag:Ug,shadow_vert:Og,shadow_frag:zg,sprite_vert:kg,sprite_frag:Hg},Na=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kn,blending:Cr});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===Pr&&(e.minFilter=yi),new wo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wo(1,10,null),this._boxMesh=new me(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gs||t.mapping===or?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $l(i,t,e){return new Na(i,{minFilter:Pr,generateMipmaps:t,type:Hi,colorSpace:na,depthBuffer:e})}function Do(i,t,e){return new Ji({name:i,uniforms:t,vertexShader:We.cube_vert,fragmentShader:e,side:Kn,blending:Cr,depthTest:!1,depthWrite:!1})}function Jf(i){return Do(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(i){return Do(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Gg=256,Kf=256,Vg=512,Uh=class{constructor(t){this._cubeMapGenerator=new jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Yl(6/r),16),Gg),a=Math.min(2*o,Kf),A=2/a,l=2/o,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=$l(o,!1,!1),n.texture.minFilter=yi);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xg());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*c/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gs||t.mapping===or?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yl(s),Kf),Vg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Xg(){return Do("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var se={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Ss={basic:{uniforms:di([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:di([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:di([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:di([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:di([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new ge(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:di([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:di([se.points,se.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:di([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:di([se.common,se.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:di([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:di([se.sprite,se.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:di([se.common,se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:di([se.lights,se.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Ss.physical={uniforms:di([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Zl={r:0,b:0,g:0},Wg=new Ne,gd=new Fe;gd.set(-1,0,0,0,1,0,0,0,1);function Qg(i,t,e,n,s,r){let o=new ge(0),a=s===!0?0:1,A,l,c=null,u=0,h=null,d=new WeakMap,m=null;function y(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Gs||x===or||x===Sa||x===ba)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(b):S=t.get(S)}return S}function g(b){let S=b.background,x=d.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(b,x));let T=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==T){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Uh(i)),x.renderTarget=m.fromTexture(S,T,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function p(b){let S=!1,x=y(b);x===null?R(o,a):x&&x.isColor&&(R(x,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,S){let x=y(S);x&&x.isCubeTexture?(l===void 0&&(l=new me(new cn(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:Dr(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gd),l.material.toneMapped=Ze.getTransfer(x.colorSpace)!==sn,(c!==x||u!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,c=x,u=x.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(A===void 0&&(A=new me(new Hn(2,2),new Ji({name:"BackgroundMaterial",uniforms:Dr(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=x,A.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,A.material.toneMapped=Ze.getTransfer(x.colorSpace)!==sn,x.matrixAutoUpdate===!0&&x.updateMatrix(),A.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||u!==x.version||h!==i.toneMapping)&&(A.material.needsUpdate=!0,c=x,u=x.version,h=i.toneMapping),A.layers.enableAll(),b.unshift(A,A.geometry,A.material,0,0,null))}function R(b,S){b.getRGB(Zl,Eh(i)),e.buffers.color.setClear(Zl.r,Zl.g,Zl.b,S,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,R(o,a)},render:p,addToRenderList:v,dispose:w}}function qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(G,z,N,V,Z){let K=!1,J=u(G,V,N,z);r!==J&&(r=J,l(r.object)),K=d(G,V,N,Z),K&&m(G,V,N,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,w(G,z,N,V),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function A(){return i.createVertexArray()}function l(G){return i.bindVertexArray(G)}function c(G){return i.deleteVertexArray(G)}function u(G,z,N,V){let Z=V.wireframe===!0,K=n[z.id];K===void 0&&(K={},n[z.id]=K);let J=G.isInstancedMesh===!0?G.id:0,j=K[J];j===void 0&&(j={},K[J]=j);let ft=j[N.id];ft===void 0&&(ft={},j[N.id]=ft);let _t=ft[Z];return _t===void 0&&(_t=h(A()),ft[Z]=_t),_t}function h(G){let z=[],N=[],V=[];for(let Z=0;Z<e;Z++)z[Z]=0,N[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:V,object:G,attributes:{},index:null}}function d(G,z,N,V){let Z=r.attributes,K=z.attributes,J=0,j=N.getAttributes();for(let ft in j)if(j[ft].location>=0){let St=Z[ft],wt=K[ft];if(wt===void 0&&(ft==="instanceMatrix"&&G.instanceMatrix&&(wt=G.instanceMatrix),ft==="instanceColor"&&G.instanceColor&&(wt=G.instanceColor)),St===void 0||St.attribute!==wt||wt&&St.data!==wt.data)return!0;J++}return r.attributesNum!==J||r.index!==V}function m(G,z,N,V){let Z={},K=z.attributes,J=0,j=N.getAttributes();for(let ft in j)if(j[ft].location>=0){let St=K[ft];St===void 0&&(ft==="instanceMatrix"&&G.instanceMatrix&&(St=G.instanceMatrix),ft==="instanceColor"&&G.instanceColor&&(St=G.instanceColor));let wt={};wt.attribute=St,St&&St.data&&(wt.data=St.data),Z[ft]=wt,J++}r.attributes=Z,r.attributesNum=J,r.index=V}function y(){let G=r.newAttributes;for(let z=0,N=G.length;z<N;z++)G[z]=0}function g(G){p(G,0)}function p(G,z){let N=r.newAttributes,V=r.enabledAttributes,Z=r.attributeDivisors;N[G]=1,V[G]===0&&(i.enableVertexAttribArray(G),V[G]=1),Z[G]!==z&&(i.vertexAttribDivisor(G,z),Z[G]=z)}function v(){let G=r.newAttributes,z=r.enabledAttributes;for(let N=0,V=z.length;N<V;N++)z[N]!==G[N]&&(i.disableVertexAttribArray(N),z[N]=0)}function R(G,z,N,V,Z,K,J){J===!0?i.vertexAttribIPointer(G,z,N,Z,K):i.vertexAttribPointer(G,z,N,V,Z,K)}function w(G,z,N,V){y();let Z=V.attributes,K=N.getAttributes(),J=z.defaultAttributeValues;for(let j in K){let ft=K[j];if(ft.location>=0){let _t=Z[j];if(_t===void 0&&(j==="instanceMatrix"&&G.instanceMatrix&&(_t=G.instanceMatrix),j==="instanceColor"&&G.instanceColor&&(_t=G.instanceColor)),_t!==void 0){let St=_t.normalized,wt=_t.itemSize,Zt=t.get(_t);if(Zt===void 0)continue;let q=Zt.buffer,X=Zt.type,H=Zt.bytesPerElement,ot=X===i.INT||X===i.UNSIGNED_INT||_t.gpuType===hl;if(_t.isInterleavedBufferAttribute){let at=_t.data,Ct=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Pt=_t.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Bt=0;Bt<ft.locationSize;Bt++)p(ft.location+Bt,at.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Bt=0;Bt<ft.locationSize;Bt++)g(ft.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Bt=0;Bt<ft.locationSize;Bt++)R(ft.location+Bt,wt/ft.locationSize,X,St,Ct*H,(Pt+wt/ft.locationSize*Bt)*H,ot)}else{if(_t.isInstancedBufferAttribute){for(let at=0;at<ft.locationSize;at++)p(ft.location+at,_t.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let at=0;at<ft.locationSize;at++)g(ft.location+at);i.bindBuffer(i.ARRAY_BUFFER,q);for(let at=0;at<ft.locationSize;at++)R(ft.location+at,wt/ft.locationSize,X,St,wt*H,wt/ft.locationSize*at*H,ot)}}else if(J!==void 0){let St=J[j];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(ft.location,St);break;case 3:i.vertexAttrib3fv(ft.location,St);break;case 4:i.vertexAttrib4fv(ft.location,St);break;default:i.vertexAttrib1fv(ft.location,St)}}}}v()}function b(){I();for(let G in n){let z=n[G];for(let N in z){let V=z[N];for(let Z in V){let K=V[Z];for(let J in K)c(K[J].object),delete K[J];delete V[Z]}}delete n[G]}}function S(G){if(n[G.id]===void 0)return;let z=n[G.id];for(let N in z){let V=z[N];for(let Z in V){let K=V[Z];for(let J in K)c(K[J].object),delete K[J];delete V[Z]}}delete n[G.id]}function x(G){for(let z in n){let N=n[z];for(let V in N){let Z=N[V];if(Z[G.id]===void 0)continue;let K=Z[G.id];for(let J in K)c(K[J].object),delete K[J];delete Z[G.id]}}}function T(G){for(let z in n){let N=n[z],V=G.isInstancedMesh===!0?G.id:0,Z=N[V];if(Z!==void 0){for(let K in Z){let J=Z[K];for(let j in J)c(J[j].object),delete J[j];delete Z[K]}delete N[V],Object.keys(N).length===0&&delete n[z]}}}function I(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function Yg(i,t,e){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),e.update(l,n,1)}function o(A,l,c){c!==0&&(i.drawArraysInstanced(n,A,l,c),e.update(l,n,c))}function a(A,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Zi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ti&&x!==fi&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=A(l);c!==l&&(Ce("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:R,maxFragmentUniforms:w,maxSamples:b,samples:S}}function Zg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fi,a=new Fe,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=c(u,h,0)},this.setState=function(u,h,d){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?c(null):l();else{let v=r?0:n,R=v*4,w=p.clippingState||null;A.value=w,w=c(m,h,R,d);for(let b=0;b!==R;++b)w[b]=e[b];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){A.value!==e&&(A.value=e,A.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,h,d,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=A.value,m!==!0||g===null){let p=d+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,w=d;R!==y;++R,w+=4)o.copy(u[R]).applyMatrix4(v,a),o.normal.toArray(g,w),g[w+3]=o.constant}A.value=g,A.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var jf=256,Kg=3,jg=20,xd=256,vd=16,$g=3,tx=new D,ex=new ge,Ro=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=tx}=r,A=this._renderer;this._setSize(o);let l=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,h=A.autoClearColor,d=A.autoClearDepth,m=A.autoClearStencil,y=t.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,y===null&&(t.background=A.getClearColor(ex));let g=new wo(n,s,c);return g.position.copy(a),g.update(A,t),A.autoClear=u,A.autoClearColor=h,A.autoClearDepth=d,A.autoClearStencil=m,t.background=y,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jf,Yl(t))}_fromTexture(t,e){t.mapping===Gs||t.mapping===or?this._setSize(t.image.length===0?jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$l(t,!1,!1),n=Math.log2(t)-Kg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nx(),this._integrationMaterial=ix());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/vd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-$g)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let A=a>0?Math.log2(e)+.5*Math.log2(6/(xd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=A,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=sx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function nx(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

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
	`)}function ix(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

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
	`)}function sx(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jg}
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
	`)}function rx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Sa||d===ba)if(t.has(h)){let m=t.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new Na(m.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",l),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Sa||d===ba,y=d===Gs||d===or;if(m||y){let g=e.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Ro(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return m&&v&&v.height>0||y&&v&&A(v)?(n===null&&(n=new Ro(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",c),g.texture):null}}}return h}function a(h,d){return d===Sa?h.mapping=Gs:d===ba&&(h.mapping=or),h}function A(h){let d=0,m=6;for(let y=0;y<m;y++)h[y]!==void 0&&d++;return d===m}function l(h){let d=h.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ox(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gs("WebGLRenderer: "+n+" extension not supported."),s}}}function ax(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){A(m.target)}function A(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function c(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function u(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,R=g.count>=65535?fo:$s,w=new R(Math.ceil(v/3)*6,1),b=w.array;if(y!==null){let x=y.array;p=y.version;for(let T=0,I=0;T<v;T+=3){let P=x[T+0],G=x[T+1],z=x[T+2];b[I++]=P,b[I++]=G,b[I++]=G,b[I++]=z,b[I++]=z,b[I++]=P}}else{p=g.version;for(let x=0,T=0;x<v;x+=3){let I=x+0,P=x+1,G=x+2;b[T++]=I,b[T++]=P,b[T++]=P,b[T++]=G,b[T++]=G,b[T++]=I}}w.version=p;let S=r.get(m);S&&t.remove(S),r.set(m,w)}function h(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&A(y)}}return{get:l,update:c,getWireframeAttribute:h,dispose:d}}function Ax(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function A(u,h){i.drawElements(n,h,r,u*o),e.update(h,n,1)}function l(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,u*o,d),e.update(h,n,d))}function c(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,d);let y=0;for(let g=0;g<d;g++)y+=h[g];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=l,this.renderMultiDraw=c}function lx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,t,e){let n=new WeakMap,s=new Ke;function r(o,a,A){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(a);if(h===void 0||h.count!==u){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],R=0;d===!0&&(R=1),m===!0&&(R=2),y===!0&&(R=3);let w=a.attributes.position.count*R,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*b*4*u),x=new ra(S,w,b,u);x.type=fi,x.needsUpdate=!0;let T=R*4;for(let P=0;P<u;P++){let G=g[P],z=p[P],N=v[P],V=w*b*4*P;for(let Z=0;Z<G.count;Z++){let K=Z*T;d===!0&&(s.fromBufferAttribute(G,Z),S[V+K+0]=s.x,S[V+K+1]=s.y,S[V+K+2]=s.z,S[V+K+3]=0),m===!0&&(s.fromBufferAttribute(z,Z),S[V+K+4]=s.x,S[V+K+5]=s.y,S[V+K+6]=s.z,S[V+K+7]=0),y===!0&&(s.fromBufferAttribute(N,Z),S[V+K+8]=s.x,S[V+K+9]=s.y,S[V+K+10]=s.z,S[V+K+11]=N.itemSize===4?s.w:1)}}h={count:u,texture:x,size:new Be(w,b)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let m=a.morphTargetsRelative?1:1-d;A.getUniforms().setValue(i,"morphTargetBaseInfluence",m),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),A.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function hx(i,t,e,n,s){let r=new WeakMap;function o(l){let c=s.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function a(){r=new WeakMap}function A(l){let c=l.target;c.removeEventListener("dispose",A),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var ux={[oh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[wa]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function fx(i,t,e,n,s,r){let o=new Mi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,A=null,l=null,c=new ln;c.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Re([0,2,0,0,2,0],2));let u=new qA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new me(c,u),d=new Ma(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,v=null,R=[],w=!1,b=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),A!==null&&A.setSize(S,x);for(let T=0;T<R.length;T++){let I=R[T];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){R=S,w=R.length>0&&R[0].isRenderPass===!0;let x=o.width,T=o.height;R.length>0&&a===null&&(a=new Mi(x,T,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),A=new Mi(x,T,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&R.some(P=>P.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new Hs(x,T),r===!0&&(l.format=Ms,l.type=Rr)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let P=0;P<R.length;P++){let G=R[P];G.setSize&&G.setSize(x,T),I&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(l)}},this.begin=function(S,x){if(g||S.toneMapping===ys&&R.length===0)return!1;if(v=x,x!==null){let T=x.width,I=x.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return w===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=ys,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=p,g=!0;let x=performance.now(),T=(x-b)/1e3;b=x;let I=o,P=a;for(let G=0;G<R.length;G++){let z=R[G];z.enabled!==!1&&(z.render(S,P,I,T),z.needsSwap!==!1&&(I=P,P=P===a?A:a))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,u.defines={},Ze.getTransfer(m)===sn&&(u.defines.SRGB_TRANSFER="");let G=ux[y];G&&(u.defines[G]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(h,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var _d=new ui,yd=new Hs(1,1),Md=new fa(1),wd=new ra,Sd=new GA,bd=new ua,$f=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Io(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ec(i,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2fv(this.addr,t),Qn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Wn(e,t))return;i.uniform3fv(this.addr,t),Qn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4fv(this.addr,t),Qn(e,t)}}function xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qn(e,t)}else{if(Wn(e,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),Qn(e,n)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qn(e,t)}else{if(Wn(e,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),Qn(e,n)}}function _x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qn(e,t)}else{if(Wn(e,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),Qn(e,n)}}function yx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2iv(this.addr,t),Qn(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3iv(this.addr,t),Qn(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4iv(this.addr,t),Qn(e,t)}}function bx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2uiv(this.addr,t),Qn(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3uiv(this.addr,t),Qn(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4uiv(this.addr,t),Qn(e,t)}}function nc(i){return i.version===0&&(i.compareFunction=Mh,i.needsUpdate=!0),i}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nc(yd):r=_d,e.setTexture2D(t||r,s)}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sd,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nc(Md):r=bd,e.setTextureCube(t||r,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wd,s)}function Bx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return vx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return wx;case 35669:case 35673:return Sx;case 5125:return bx;case 36294:return Ex;case 36295:return Cx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Ix}}function Lx(i,t){i.uniform1fv(this.addr,t)}function Nx(i,t){let e=Io(t,this.size,2);i.uniform2fv(this.addr,e)}function Fx(i,t){let e=Io(t,this.size,3);i.uniform3fv(this.addr,e)}function Ux(i,t){let e=Io(t,this.size,4);i.uniform4fv(this.addr,e)}function Ox(i,t){let e=Io(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zx(i,t){let e=Io(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kx(i,t){let e=Io(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hx(i,t){i.uniform1iv(this.addr,t)}function Gx(i,t){i.uniform2iv(this.addr,t)}function Vx(i,t){i.uniform3iv(this.addr,t)}function Xx(i,t){i.uniform4iv(this.addr,t)}function Wx(i,t){i.uniform1uiv(this.addr,t)}function Qx(i,t){i.uniform2uiv(this.addr,t)}function qx(i,t){i.uniform3uiv(this.addr,t)}function Yx(i,t){i.uniform4uiv(this.addr,t)}function Jx(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nc(yd):o=_d;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Zx(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sd,r[o])}function Kx(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nc(Md):o=bd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function jx(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wd,r[o])}function $x(i){switch(i){case 5126:return Lx;case 35664:return Nx;case 35665:return Fx;case 35666:return Ux;case 35674:return Ox;case 35675:return zx;case 35676:return kx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Xx;case 5125:return Wx;case 36294:return Qx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return jx}}var Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}},zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function sd(i,t){i.seq.push(t),i.map[t.id]=t}function tv(i,t,e){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),o=Nh.lastIndex,a=r[1],A=r[2]==="]",l=r[3];if(A&&(a=a|0),l===void 0||l==="["&&o+2===s){sd(e,l===void 0?new Oh(a,i,t):new zh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new kh(a),sd(e,u)),e=u}}}var Po=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),A=t.getUniformLocation(e,a.name);tv(a,A,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(t,A.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ev=37297,nv=0;function iv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var od=new Fe;function sv(i){Ze._getMatrix(od,Ze.workingColorSpace,i);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(Ze.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case sn:return[t,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+iv(i.getShaderSource(t),a)}else return r}function rv(i,t){let e=sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ov={[oh]:"Linear",[ah]:"Reinhard",[Ah]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[wa]:"Neutral",[ch]:"Custom"};function av(i,t){let e=ov[t];return e===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new D;function Av(){Ze.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function cv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function La(i){return i!==""}function Ad(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(uv,fv)}function fv(i,t){let e=We[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(dv,pv)}function pv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var mv={[Er]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function gv(i){return mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xv={[or]:"ENVMAP_MODE_REFRACTION"};function vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _v={[ll]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function yv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_v[i.combine]||"ENVMAP_BLENDING_NONE"}function Mv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,A=gv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=vv(e),u=yv(e),h=lv(e),d=cv(r),m=s.createProgram(),y,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(La).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(La).join(`
`),g.length>0&&(g+=`
`)):(y=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),g=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?We.tonemapping_pars_fragment:"",e.toneMapping!==ys?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),Av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),o=Hh(o),o=Ad(o,e),o=ld(o,e),a=Hh(a),a=Ad(a,e),a=ld(a,e),o=cd(o),a=cd(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+y+o,R=p+g+a,w=rd(s,s.VERTEX_SHADER,v),b=rd(s,s.FRAGMENT_SHADER,R);s.attachShader(m,w),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(P){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(b)||"",V=G.trim(),Z=z.trim(),K=N.trim(),J=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,b);else{let ft=ad(s,w,"vertex"),_t=ad(s,b,"fragment");Ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+ft+`
`+_t)}else V!==""?Ce("WebGLProgram: Program Info Log:",V):(Z===""||K==="")&&(j=!1);j&&(P.diagnostics={runnable:J,programLog:V,vertexShader:{log:Z,prefix:y},fragmentShader:{log:K,prefix:g}})}s.deleteShader(w),s.deleteShader(b),x=new Po(s,m),T=hv(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,ev)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=b,this}var wv=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}},Vh=class{constructor(t){this.id=wv++,this.code=t,this.usedTimes=0}};function Sv(i){return i===ar||i===Ra||i===Da}function bv(i,t,e,n,s,r){let o=new oa,a=new Gh,A=new Set,l=[],c=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return A.add(x),x===0?"uv":`uv${x}`}function m(x,T,I,P,G,z){let N=P.fog,V=G.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=t.get(x.envMap||Z,K),j=h[x.type],ft=n.precision;x.precision!==null&&(ft=n.getMaxPrecision(x.precision),ft!==x.precision&&Ce("WebGLProgram.getParameters:",x.precision,"not supported, using",ft,"instead."));let _t=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,St=_t!==void 0?_t.length:0,wt=0;V.morphAttributes.position!==void 0&&(wt=1),V.morphAttributes.normal!==void 0&&(wt=2),V.morphAttributes.color!==void 0&&(wt=3);let Zt,q,X,H;if(j){let Ot=Ss[j];Zt=Ot.vertexShader,q=Ot.fragmentShader}else{Zt=x.vertexShader,q=x.fragmentShader;let Ot=a.getVertexShaderStage(x),be=a.getFragmentShaderStage(x);a.update(x,Ot,be),X=Ot.id,H=be.id}let ot=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Ct=G.isInstancedMesh===!0,Pt=G.isBatchedMesh===!0,Bt=!!x.map,Ht=!!x.matcap,ce=!!J,te=ce&&J.isPMREMTexture===!0,Oe=!!x.aoMap,Te=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,Le=!!x.normalMap,Xt=!!x.displacementMap,de=!!x.emissiveMap,Ve=!!x.metalnessMap,Qt=!!x.roughnessMap,zt=x.anisotropy>0,U=x.clearcoat>0,ee=x.diffuseRoughness>0,re=x.dispersion>0,k=x.retroreflectivity>0,Y=x.iridescence>0,lt=x.sheen>0,ut=x.transmission>0,dt=zt&&!!x.anisotropyMap,M=U&&!!x.clearcoatMap,_=U&&!!x.clearcoatNormalMap,F=U&&!!x.clearcoatRoughnessMap,et=ee&&!!x.diffuseRoughnessMap,rt=Y&&!!x.iridescenceMap,mt=Y&&!!x.iridescenceThicknessMap,ht=lt&&!!x.sheenColorMap,Q=lt&&!!x.sheenRoughnessMap,$=!!x.specularMap,xt=!!x.specularColorMap,Lt=!!x.specularIntensityMap,L=ut&&!!x.transmissionMap,At=ut&&!!x.thicknessMap,yt=!!x.gradientMap,Tt=!!x.alphaMap,ct=x.alphaTest>0,Ut=!!x.alphaHash,le=!!x.extensions,Mt=ys;x.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Kt=te?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Wt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Zt,fragmentShader:q,defines:x.defines,customVertexShaderID:X,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ft,batching:Pt,batchingColor:Pt&&G._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&G.instanceColor!==null,instancingMorph:Ct&&G.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:Ht,envMap:ce,envMapMode:ce&&J.mapping,envMapPMREM:te,envMapMaxLod:te?Kt.length-1:null,envMapSize:te?Kt[0].width:null,aoMap:Oe,lightMap:Te,bumpMap:Pe,normalMap:Le,displacementMap:Xt,emissiveMap:de,normalMapObjectSpace:Le&&x.normalMapType===Lf,normalMapTangentSpace:Le&&x.normalMapType===Ia,packedNormalMap:Le&&x.normalMapType===Ia&&Sv(x.normalMap.format),metalnessMap:Ve,roughnessMap:Qt,anisotropy:zt,anisotropyMap:dt,clearcoat:U,clearcoatMap:M,clearcoatNormalMap:_,clearcoatRoughnessMap:F,diffuseRoughness:ee,diffuseRoughnessMap:et,dispersion:re,retroreflection:k,iridescence:Y,iridescenceMap:rt,iridescenceThicknessMap:mt,sheen:lt,sheenColorMap:ht,sheenRoughnessMap:Q,specularMap:$,specularColorMap:xt,specularIntensityMap:Lt,transmission:ut,transmissionMap:L,thicknessMap:At,gradientMap:yt,opaque:x.transparent===!1&&x.blending===bo&&x.alphaToCoverage===!1,alphaMap:Tt,alphaTest:ct,alphaHash:Ut,combine:x.combine,mapUv:Bt&&d(x.map.channel),aoMapUv:Oe&&d(x.aoMap.channel),lightMapUv:Te&&d(x.lightMap.channel),bumpMapUv:Pe&&d(x.bumpMap.channel),normalMapUv:Le&&d(x.normalMap.channel),displacementMapUv:Xt&&d(x.displacementMap.channel),emissiveMapUv:de&&d(x.emissiveMap.channel),metalnessMapUv:Ve&&d(x.metalnessMap.channel),roughnessMapUv:Qt&&d(x.roughnessMap.channel),anisotropyMapUv:dt&&d(x.anisotropyMap.channel),clearcoatMapUv:M&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(x.sheenRoughnessMap.channel),specularMapUv:$&&d(x.specularMap.channel),specularColorMapUv:xt&&d(x.specularColorMap.channel),specularIntensityMapUv:Lt&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:At&&d(x.thicknessMap.channel),alphaMapUv:Tt&&d(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Le||zt),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(Bt||Tt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&Le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:wt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===sn,decodeVideoTextureEmissive:de&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===sn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jn,flipSided:x.side===Kn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:le&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&x.extensions.multiDraw===!0||Pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Wt.vertexUv1s=A.has(1),Wt.vertexUv2s=A.has(2),Wt.vertexUv3s=A.has(3),A.clear(),Wt}function y(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(T,x),p(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let T=h[x.type],I;if(T){let P=Ss[T];I=Jl.clone(P.uniforms)}else I=x.uniforms;return I}function R(x,T){let I=c.get(T);return I!==void 0?++I.usedTimes:(I=new Mv(i,T,x,s),l.push(I),c.set(T,I)),I}function w(x){if(--x.usedTimes===0){let T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),c.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:b,programs:l,dispose:S}}function Ev(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Cv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,m,y,g,p){let v=i[t];return v===void 0?(v={id:h.id,object:h,geometry:d,material:m,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:p},i[t]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=m,v.materialVariant=o(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=g,v.group=p),t++,v}function A(h,d,m,y,g,p,v){v.reversedDepth===!0&&(g=-g);let R=a(h,d,m,y,g,p);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):e.push(R)}function l(h,d,m,y,g,p){let v=a(h,d,m,y,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function c(h,d){e.length>1&&e.sort(h||Cv),n.length>1&&n.sort(d||ud),s.length>1&&s.sort(d||ud)}function u(){for(let h=t,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:u,sort:c}}function Tv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new fd,i.set(n,[o])):s>=r.length?(o=new fd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new ge};break;case"SpotLight":e={position:new D,direction:new D,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Dv=0;function Iv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bv(i){let t=new Pv,e=Rv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ne,o=new Ne;function a(l){let c=0,u=0,h=0,d=0,m=0,y=0,g=0,p=0,v=0,R=0,w=0,b=0,S=0,x=0,T=0,I=0;l.sort(Iv);for(let G=0,z=l.length;G<z;G++){let N=l[G],V=N.color,Z=N.intensity,K=N.distance,J=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ar?J=N.shadow.map.texture:J=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=V.r*Z,u+=V.g*Z,h+=V.b*Z;else if(N.isSunLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ft=N.shadow,_t=e.get(N);_t.shadowIntensity=ft.intensity,_t.shadowBias=ft.bias,_t.shadowNormalBias=ft.normalBias,_t.shadowRadius=ft.radius,_t.shadowMapSize.copy(ft.mapSize).multiply(ft.getFrameExtents()),n.sunShadow[m]=_t,n.sunShadowMap[m]=J;let St=ft.getViewportCount();for(let wt=0;wt<St;wt++)n.sunShadowMatrix[y+wt]=ft.getMatrix(wt),n.sunShadowCascade[y+wt]=ft._cascadeData[wt];y+=St,m++}n.sun[d]=j,d++}else if(N.isDirectionalLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ft=N.shadow,_t=e.get(N);_t.shadowIntensity=ft.intensity,_t.shadowBias=ft.bias,_t.shadowNormalBias=ft.normalBias,_t.shadowRadius=ft.radius,_t.shadowMapSize=ft.mapSize,n.directionalShadow[g]=_t,n.directionalShadowMap[g]=J,n.directionalShadowMatrix[g]=N.shadow.matrix,b++}n.directional[g]=j,g++}else if(N.isSpotLight){let j=t.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(V).multiplyScalar(Z),j.distance=K,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,n.spot[v]=j;let ft=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,ft.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[v]=ft.matrix,N.castShadow){let _t=e.get(N);_t.shadowIntensity=ft.intensity,_t.shadowBias=ft.bias,_t.shadowNormalBias=ft.normalBias,_t.shadowRadius=ft.radius,_t.shadowMapSize=ft.mapSize,n.spotShadow[v]=_t,n.spotShadowMap[v]=J,x++}v++}else if(N.isRectAreaLight){let j=t.get(N);j.color.copy(V).multiplyScalar(Z),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),n.rectArea[R]=j,R++}else if(N.isPointLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let ft=N.shadow,_t=e.get(N);_t.shadowIntensity=ft.intensity,_t.shadowBias=ft.bias,_t.shadowNormalBias=ft.normalBias,_t.shadowRadius=ft.radius,_t.shadowMapSize=ft.mapSize,_t.shadowCameraNear=ft.camera.near,_t.shadowCameraFar=ft.camera.far,n.pointShadow[p]=_t,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=N.shadow.matrix,S++}n.point[p]=j,p++}else if(N.isHemisphereLight){let j=t.get(N);j.skyColor.copy(N.color).multiplyScalar(Z),j.groundColor.copy(N.groundColor).multiplyScalar(Z),n.hemi[w]=j,w++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=h;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==R||P.hemiLength!==w||P.numSunShadows!==m||P.numDirectionalShadows!==b||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=R,n.point.length=p,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=v,P.rectAreaLength=R,P.hemiLength=w,P.numSunShadows=m,P.numDirectionalShadows=b,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=T,n.version=Dv++)}function A(l,c){let u=0,h=0,d=0,m=0,y=0,g=0,p=c.matrixWorldInverse;for(let v=0,R=l.length;v<R;v++){let w=l[v];if(w.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(p),u++}else if(w.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(w.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(w.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),d++}else if(w.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:a,setupView:A,state:n}}function dd(i){let t=new Bv(i),e=[],n=[],s=[];function r(u){c.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function A(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:A,setupLightsView:l,pushLight:o,pushShadow:a}}function Lv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dd(i),t.set(s,[a])):r>=o.length?(a=new dd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nv=`void main() {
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Uv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Ov=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],pd=new Ne,Ba=new D,Fh=new D;function zv(i,t,e){let n=new er,s=new Be,r=new Be,o=new Ke,a=new YA,A=new JA,l={},c=e.maxTextureSize,u={[rr]:Kn,[Kn]:rr,[jn]:jn},h=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Nv,fragmentShader:Fv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new ln;m.setAttribute("position",new Ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new me(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let p=this.type;this.render=function(S,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===cf&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Cr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=p!==this.type;N&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Z=>Z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Z=S.length;V<Z;V++){let K=S[V],J=K.shadow;if(J===void 0){Ce("WebGLShadowMap:",K,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let j=J.getFrameExtents();s.multiply(j),r.copy(J.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/j.x),s.x=r.x*j.x,J.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/j.y),s.y=r.y*j.y,J.mapSize.y=r.y));let ft=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=ft,J.map===null||N===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===So){if(K.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Mi(s.x,s.y,{format:ar,type:Hi,minFilter:yi,magFilter:yi,generateMipmaps:!1}),J.map.texture.name=K.name+".shadowMap",J.map.depthTexture=new Hs(s.x,s.y,fi),J.map.depthTexture.name=K.name+".shadowMapDepth",J.map.depthTexture.format=xs,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=bn,J.map.depthTexture.magFilter=bn}else K.isPointLight?(J.map=new Na(s.x),J.map.depthTexture=new fa(s.x,os)):(J.map=new Mi(s.x,s.y),J.map.depthTexture=new Hs(s.x,s.y,os)),J.map.depthTexture.name=K.name+".shadowMap",J.map.depthTexture.format=xs,this.type===Er?(J.map.depthTexture.compareFunction=ft?yh:_h,J.map.depthTexture.minFilter=yi,J.map.depthTexture.magFilter=yi):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=bn,J.map.depthTexture.magFilter=bn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let _t=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();K.isPointLight!==!0&&J.updateMatrices(K,T);let St=J.camera.layers.mask&4294967294?J.camera.layers:T.layers;for(let wt=0;wt<_t;wt++){let Zt=J.getCamera(wt);if(K.isPointLight){let q=J.camera,X=J.matrix,H=K.distance||q.far;H!==q.far&&(q.far=H,q.updateProjectionMatrix()),Ba.setFromMatrixPosition(K.matrixWorld),q.position.copy(Ba),Fh.copy(q.position),Fh.add(Uv[wt]),q.up.copy(Ov[wt]),q.lookAt(Fh),q.updateMatrixWorld(),X.makeTranslation(-Ba.x,-Ba.y,-Ba.z),pd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),J._frustum.setFromProjectionMatrix(pd,q.coordinateSystem,q.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(J.map),i.clear());let q=J.getViewport(wt);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),z.viewport(o)}n=J.getFrustum(wt),w(x,T,Zt,K,St,this.type)}J.isPointLightShadow!==!0&&this.type===So&&v(J,T),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,P,G)};function v(S,x){let T=t.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Mi(s.x,s.y,{format:ar,type:Hi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,T,h,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,T,d,y,null)}function R(S,x,T,I){let P=null,G=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(G!==void 0)P=G;else if(P=T.isPointLight===!0?A:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=P.uuid,N=x.uuid,V=l[z];V===void 0&&(V={},l[z]=V);let Z=V[N];Z===void 0&&(Z=P.clone(),V[N]=Z,x.addEventListener("dispose",b)),P=Z}if(P.visible=x.visible,P.wireframe=x.wireframe,I===So?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=i.properties.get(P);z.light=T}return P}function w(S,x,T,I,P,G){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&G===So)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let V=t.update(S),Z=S.material;if(Array.isArray(Z)){let K=V.groups;for(let J=0,j=K.length;J<j;J++){let ft=K[J],_t=Z[ft.materialIndex];if(_t&&_t.visible){let St=R(S,_t,I,G);S.onBeforeShadow(i,S,x,T,V,St,ft),i.renderBufferDirect(T,null,V,St,S,ft),S.onAfterShadow(i,S,x,T,V,St,ft)}}}else if(Z.visible){let K=R(S,Z,I,G);S.onBeforeShadow(i,S,x,T,V,K,null),i.renderBufferDirect(T,null,V,K,S,null),S.onAfterShadow(i,S,x,T,V,K,null)}}let N=S.children;for(let V=0,Z=N.length;V<Z;V++)w(N[V],x,T,I,P,G)}function b(S){S.target.removeEventListener("dispose",b);for(let T in l){let I=l[T],P=S.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function kv(i,t){function e(){let L=!1,At=new Ke,yt=null,Tt=new Ke(0,0,0,0);return{setMask:function(ct){yt!==ct&&!L&&(i.colorMask(ct,ct,ct,ct),yt=ct)},setLocked:function(ct){L=ct},setClear:function(ct,Ut,le,Mt,Kt){Kt===!0&&(ct*=Mt,Ut*=Mt,le*=Mt),At.set(ct,Ut,le,Mt),Tt.equals(At)===!1&&(i.clearColor(ct,Ut,le,Mt),Tt.copy(At))},reset:function(){L=!1,yt=null,Tt.set(-1,0,0,0)}}}function n(){let L=!1,At=!1,yt=null,Tt=null,ct=null;return{setReversed:function(Ut){if(At!==Ut){let le=t.get("EXT_clip_control");Ut?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),At=Ut;let Mt=ct;ct=null,this.setClear(Mt)}},getReversed:function(){return At},setTest:function(Ut){Ut?at(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(Ut){yt!==Ut&&!L&&(i.depthMask(Ut),yt=Ut)},setFunc:function(Ut){if(At&&(Ut=Wf[Ut]),Tt!==Ut){switch(Ut){case DA:i.depthFunc(i.NEVER);break;case IA:i.depthFunc(i.ALWAYS);break;case BA:i.depthFunc(i.LESS);break;case ro:i.depthFunc(i.LEQUAL);break;case LA:i.depthFunc(i.EQUAL);break;case NA:i.depthFunc(i.GEQUAL);break;case FA:i.depthFunc(i.GREATER);break;case UA:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=Ut}},setLocked:function(Ut){L=Ut},setClear:function(Ut){ct!==Ut&&(ct=Ut,At&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){L=!1,yt=null,Tt=null,ct=null,At=!1}}}function s(){let L=!1,At=null,yt=null,Tt=null,ct=null,Ut=null,le=null,Mt=null,Kt=null;return{setTest:function(Wt){L||(Wt?at(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(Wt){At!==Wt&&!L&&(i.stencilMask(Wt),At=Wt)},setFunc:function(Wt,Ot,be){(yt!==Wt||Tt!==Ot||ct!==be)&&(i.stencilFunc(Wt,Ot,be),yt=Wt,Tt=Ot,ct=be)},setOp:function(Wt,Ot,be){(Ut!==Wt||le!==Ot||Mt!==be)&&(i.stencilOp(Wt,Ot,be),Ut=Wt,le=Ot,Mt=be)},setLocked:function(Wt){L=Wt},setClear:function(Wt){Kt!==Wt&&(i.clearStencil(Wt),Kt=Wt)},reset:function(){L=!1,At=null,yt=null,Tt=null,ct=null,Ut=null,le=null,Mt=null,Kt=null}}}let r=new e,o=new n,a=new s,A={},l=new WeakMap,c={},u={},h={},d=new WeakMap,m=[],y=null,g=!1,p=null,v=null,R=null,w=null,b=null,S=null,x=null,T=new ge(0,0,0),I=0,P=!1,G=null,z=null,N=null,V=null,Z=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,j=0,ft=i.getParameter(i.VERSION);ft.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(ft)[1]),J=j>=1):ft.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ft)[1]),J=j>=2);let _t=null,St={},wt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),q=new Ke().fromArray(wt),X=new Ke().fromArray(Zt);function H(L,At,yt,Tt){let ct=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(L,Ut),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<yt;le++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(At+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return Ut}let ot={};ot[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(ro),Le(!1),Xt(eh),at(i.CULL_FACE),Te(Cr);function at(L){c[L]!==!0&&(i.enable(L),c[L]=!0)}function Ct(L){c[L]!==!1&&(i.disable(L),c[L]=!1)}function Pt(L,At){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===At&&h[i.READ_FRAMEBUFFER]===At?!1:(i.bindFramebuffer(i.FRAMEBUFFER,At),h[i.DRAW_FRAMEBUFFER]=At,h[i.READ_FRAMEBUFFER]=At,!0):h[L]===At?!1:(i.bindFramebuffer(L,At),h[L]=At,!0)}function Bt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function Ht(L,At){let yt=m,Tt=!1;if(L){yt=d.get(At),yt===void 0&&(yt=[],d.set(At,yt));let ct=L.textures;if(yt.length!==ct.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,le=ct.length;Ut<le;Ut++)yt[Ut]=i.COLOR_ATTACHMENT0+Ut;yt.length=ct.length,Tt=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(yt)}function ce(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let te={[Tr]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[ff]:i.FUNC_REVERSE_SUBTRACT};te[df]=i.MIN,te[pf]=i.MAX;let Oe={[mf]:i.ZERO,[gf]:i.ONE,[xf]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[Mf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[rh]:i.ONE_MINUS_SRC_ALPHA,[wf]:i.ONE_MINUS_DST_COLOR,[yf]:i.ONE_MINUS_DST_ALPHA,[bf]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[Cf]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(L,At,yt,Tt,ct,Ut,le,Mt,Kt,Wt){if(L===Cr){g===!0&&(Ct(i.BLEND),g=!1);return}if(g===!1&&(at(i.BLEND),g=!0),L!==hf){if(L!==p||Wt!==P){if((v!==Tr||b!==Tr)&&(i.blendEquation(i.FUNC_ADD),v=Tr,b=Tr),Wt)switch(L){case bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eo:i.blendFunc(i.ONE,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",L);break}else switch(L){case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nh:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",L);break}R=null,w=null,S=null,x=null,T.set(0,0,0),I=0,p=L,P=Wt}return}ct=ct||At,Ut=Ut||yt,le=le||Tt,(At!==v||ct!==b)&&(i.blendEquationSeparate(te[At],te[ct]),v=At,b=ct),(yt!==R||Tt!==w||Ut!==S||le!==x)&&(i.blendFuncSeparate(Oe[yt],Oe[Tt],Oe[Ut],Oe[le]),R=yt,w=Tt,S=Ut,x=le),(Mt.equals(T)===!1||Kt!==I)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Kt),T.copy(Mt),I=Kt),p=L,P=!1}function Pe(L,At){L.side===jn?Ct(i.CULL_FACE):at(i.CULL_FACE);let yt=L.side===Kn;At&&(yt=!yt),Le(yt),L.blending===bo&&L.transparent===!1?Te(Cr):Te(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Tt=L.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ve(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(L){G!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),G=L)}function Xt(L){L!==Af?(at(i.CULL_FACE),L!==z&&(L===eh?i.cullFace(i.BACK):L===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),z=L}function de(L){L!==N&&(J&&i.lineWidth(L),N=L)}function Ve(L,At,yt){L?(at(i.POLYGON_OFFSET_FILL),(V!==At||Z!==yt)&&(V=At,Z=yt,o.getReversed()&&(At=-At,yt=-yt),i.polygonOffset(At,yt))):Ct(i.POLYGON_OFFSET_FILL)}function Qt(L){L?at(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function zt(L){L===void 0&&(L=i.TEXTURE0+K-1),_t!==L&&(i.activeTexture(L),_t=L)}function U(L,At,yt){yt===void 0&&(_t===null?yt=i.TEXTURE0+K-1:yt=_t);let Tt=St[yt];Tt===void 0&&(Tt={type:void 0,texture:void 0},St[yt]=Tt),(Tt.type!==L||Tt.texture!==At)&&(_t!==yt&&(i.activeTexture(yt),_t=yt),i.bindTexture(L,At||ot[L]),Tt.type=L,Tt.texture=At)}function ee(){let L=St[_t];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function Y(){try{i.texSubImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function lt(){try{i.texSubImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function dt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function M(){try{i.texStorage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function _(){try{i.texStorage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function F(){try{i.texImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function et(){try{i.texImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function rt(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function mt(L,At){u[L]!==At&&(i.pixelStorei(L,At),u[L]=At)}function ht(L){q.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),q.copy(L))}function Q(L){X.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function $(L,At){let yt=l.get(At);yt===void 0&&(yt=new WeakMap,l.set(At,yt));let Tt=yt.get(L);Tt===void 0&&(Tt=i.getUniformBlockIndex(At,L.name),i.uniformBlockBinding(At,Tt,Tt),yt.set(L,Tt))}function xt(L,At,yt){let ct=l.get(At).get(L);A[ct]!==yt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,yt),A[ct]=yt)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},_t=null,St={},h={},A={},d=new WeakMap,m=[],y=null,g=!1,p=null,v=null,R=null,w=null,b=null,S=null,x=null,T=new ge(0,0,0),I=0,P=!1,G=null,z=null,N=null,V=null,Z=null,q.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Ct,bindFramebuffer:Pt,getBoundFramebuffer:Bt,drawBuffers:Ht,useProgram:ce,setBlending:Te,setMaterial:Pe,setFlipSided:Le,setCullFace:Xt,setLineWidth:de,setPolygonOffset:Ve,setScissorTest:Qt,activeTexture:zt,bindTexture:U,unbindTexture:ee,compressedTexImage2D:re,compressedTexImage3D:k,texImage2D:F,texImage3D:et,pixelStorei:mt,getParameter:rt,updateUBOMapping:$,uniformBlockBinding:xt,texStorage2D:M,texStorage3D:_,texSubImage2D:Y,texSubImage3D:lt,compressedTexSubImage2D:ut,compressedTexSubImage3D:dt,scissor:ht,viewport:Q,reset:Lt}}function Hv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,c=new WeakMap,u=new Set,h,d=new WeakMap,m=new Set,y=new FinalizationRegistry(M=>m.delete(M)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(M,_){return g?new OffscreenCanvas(M,_):Ao("canvas")}function v(M,_,F){let et=1,rt=dt(M);if((rt.width>F||rt.height>F)&&(et=F/Math.max(rt.width,rt.height)),et<1)if(typeof HTMLImageElement!="undefined"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&M instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&M instanceof ImageBitmap||typeof VideoFrame!="undefined"&&M instanceof VideoFrame){let mt=Math.floor(et*rt.width),ht=Math.floor(et*rt.height);h===void 0&&(h=p(mt,ht));let Q=_?p(mt,ht):h;return Q.width=mt,Q.height=ht,Q.getContext("2d").drawImage(M,0,0,mt,ht),Ce("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+mt+"x"+ht+")."),Q}else return"data"in M&&Ce("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),M;return M}function R(M){return M.type===fi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function w(M){i.generateMipmap(M)}function b(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(M,_,F,et,rt,mt=!1){if(M!==null){if(i[M]!==void 0)return i[M];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=_;if(_===i.RED&&(F===i.FLOAT&&(Q=i.R32F),F===i.HALF_FLOAT&&(Q=i.R16F),F===i.UNSIGNED_BYTE&&(Q=i.R8),F===i.UNSIGNED_SHORT&&ht&&(Q=ht.R16_EXT),F===i.SHORT&&ht&&(Q=ht.R16_SNORM_EXT)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.R8UI),F===i.UNSIGNED_SHORT&&(Q=i.R16UI),F===i.UNSIGNED_INT&&(Q=i.R32UI),F===i.BYTE&&(Q=i.R8I),F===i.SHORT&&(Q=i.R16I),F===i.INT&&(Q=i.R32I)),_===i.RG&&(F===i.FLOAT&&(Q=i.RG32F),F===i.HALF_FLOAT&&(Q=i.RG16F),F===i.UNSIGNED_BYTE&&(Q=i.RG8),F===i.UNSIGNED_SHORT&&ht&&(Q=ht.RG16_EXT),F===i.SHORT&&ht&&(Q=ht.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RG8UI),F===i.UNSIGNED_SHORT&&(Q=i.RG16UI),F===i.UNSIGNED_INT&&(Q=i.RG32UI),F===i.BYTE&&(Q=i.RG8I),F===i.SHORT&&(Q=i.RG16I),F===i.INT&&(Q=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),F===i.UNSIGNED_INT&&(Q=i.RGB32UI),F===i.BYTE&&(Q=i.RGB8I),F===i.SHORT&&(Q=i.RGB16I),F===i.INT&&(Q=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),F===i.UNSIGNED_INT&&(Q=i.RGBA32UI),F===i.BYTE&&(Q=i.RGBA8I),F===i.SHORT&&(Q=i.RGBA16I),F===i.INT&&(Q=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_SHORT&&ht&&(Q=ht.RGB16_EXT),F===i.SHORT&&ht&&(Q=ht.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),_===i.RGBA){let $=mt?ia:Ze.getTransfer(rt);F===i.FLOAT&&(Q=i.RGBA32F),F===i.HALF_FLOAT&&(Q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Q=$===sn?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ht&&(Q=ht.RGBA16_EXT),F===i.SHORT&&ht&&(Q=ht.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(M,_){let F;return M?_===null||_===os||_===Rr?F=i.DEPTH24_STENCIL8:_===fi?F=i.DEPTH32F_STENCIL8:_===Co&&(F=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===os||_===Rr?F=i.DEPTH_COMPONENT24:_===fi?F=i.DEPTH_COMPONENT32F:_===Co&&(F=i.DEPTH_COMPONENT16),F}function T(M,_){return R(M)===!0||M.isFramebufferTexture&&M.minFilter!==bn&&M.minFilter!==yi?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function I(M){let _=new WeakRef(M);n.get(M).__ref=_,m.add(_),y.register(M,_,_)}function P(M){let _=n.get(M).__ref;_!==void 0&&(m.delete(_),y.unregister(_))}function G(M){N(M.target)}function z(M){V(M.target)}function N(M){M.removeEventListener("dispose",G),P(M),K(M),M.isVideoTexture&&c.delete(M),M.isHTMLTexture&&u.delete(M)}function V(M){M.removeEventListener("dispose",z),P(M),j(M)}function Z(){for(let M of m){let _=M.deref();_!==void 0&&(_.isRenderTarget===!0?V(_):N(_))}m.clear(),u.clear()}function K(M){let _=n.get(M);if(_.__webglInit===void 0)return;let F=M.source,et=d.get(F);if(et){let rt=et[_.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&J(M),Object.keys(et).length===0&&d.delete(F)}n.remove(M)}function J(M){let _=n.get(M);i.deleteTexture(_.__webglTexture);let F=M.source,et=d.get(F);delete et[_.__cacheKey],o.memory.textures--}function j(M){let _=n.get(M);_.__depthDisposeCallback&&_.__depthDisposeCallback();let F=M.depthTexture;if(F&&F.renderTarget===M&&N(F),M.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(_.__webglFramebuffer[rt]))for(let mt=0;mt<_.__webglFramebuffer[rt].length;mt++)i.deleteFramebuffer(_.__webglFramebuffer[rt][mt]);else i.deleteFramebuffer(_.__webglFramebuffer[rt]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[rt])}else{if(Array.isArray(_.__webglFramebuffer))for(let rt=0;rt<_.__webglFramebuffer.length;rt++)i.deleteFramebuffer(_.__webglFramebuffer[rt]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let rt=0;rt<_.__webglColorRenderbuffer.length;rt++)_.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[rt]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let et=M.textures;for(let rt=0,mt=et.length;rt<mt;rt++){let ht=n.get(et[rt]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(et[rt])}n.remove(M)}let ft=0;function _t(){ft=0}function St(){return ft}function wt(M){ft=M}function Zt(){let M=ft;return M>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),ft+=1,M}function q(M){let _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.mipmapsAutoUpdate),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function X(M,_){let F=n.get(M);if(M.isVideoTexture&&lt(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&F.__version!==M.version){let et=M.image;if(et===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(F,M,_);return}}else M.isExternalTexture&&(F.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function H(M,_){let F=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){Te(F,M,_);return}else M.isExternalTexture&&(F.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function ot(M,_){let F=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){Te(F,M,_);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function at(M,_){let F=n.get(M);if(M.version>0&&F.__version!==M.version){Pe(F,M,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let Ct={[oo]:i.REPEAT,[ms]:i.CLAMP_TO_EDGE,[OA]:i.MIRRORED_REPEAT},Pt={[bn]:i.NEAREST,[cl]:i.NEAREST_MIPMAP_NEAREST,[fh]:i.NEAREST_MIPMAP_LINEAR,[yi]:i.LINEAR,[If]:i.LINEAR_MIPMAP_NEAREST,[Pr]:i.LINEAR_MIPMAP_LINEAR},Bt={[Ff]:i.NEVER,[Mh]:i.ALWAYS,[Uf]:i.LESS,[_h]:i.LEQUAL,[Of]:i.EQUAL,[yh]:i.GEQUAL,[zf]:i.GREATER,[kf]:i.NOTEQUAL};function Ht(M,_){let F=_.magFilter,et=_.minFilter;if(_.type===fi&&_.format!==xs&&_.format!==Ms&&t.has("OES_texture_float_linear")===!1&&((F!==bn||et!==bn&&et!==cl)&&gs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=bn,et=et!==bn&&et!==yi&&_.mipmaps.length>0?cl:bn),i.texParameteri(M,i.TEXTURE_WRAP_S,Ct[_.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Ct[_.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Ct[_.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,Pt[F]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,Pt[et]),_.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Bt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===bn||_.minFilter!==fh&&_.minFilter!==Pr||_.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ce(M,_){let F=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",G),I(_));let et=_.source,rt=d.get(et);rt===void 0&&(rt={},d.set(et,rt));let mt=q(_);if(mt!==M.__cacheKey){rt[mt]===void 0&&(rt[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),rt[mt].usedTimes++;let ht=rt[M.__cacheKey];ht!==void 0&&(rt[M.__cacheKey].usedTimes--,ht.usedTimes===0&&J(_)),M.__cacheKey=mt,M.__webglTexture=rt[mt].texture}return F}function te(M,_,F){return Math.floor(Math.floor(M/F)/_)}function Oe(M,_,F,et){let mt=M.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,et,_.data);else{mt.sort((Lt,L)=>Lt.start-L.start);let ht=0;for(let Lt=1;Lt<mt.length;Lt++){let L=mt[ht],At=mt[Lt],yt=L.start+L.count,Tt=te(At.start,_.width,4),ct=te(L.start,_.width,4);At.start<=yt+1&&Tt===ct&&te(At.start+At.count-1,_.width,4)===Tt?L.count=Math.max(L.count,At.start+At.count-L.start):(++ht,mt[ht]=At)}mt.length=ht+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Lt=0,L=mt.length;Lt<L;Lt++){let At=mt[Lt],yt=Math.floor(At.start/4),Tt=Math.ceil(At.count/4),ct=yt%_.width,Ut=Math.floor(yt/_.width),le=Tt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,ct,Ut,le,Mt,F,et,_.data)}M.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Te(M,_,F){let et=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(et=i.TEXTURE_3D);let rt=ce(M,_),mt=_.source;e.bindTexture(et,M.__webglTexture,i.TEXTURE0+F);let ht=n.get(mt);if(mt.version!==ht.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&_.image instanceof ImageBitmap)===!1){let Mt=Ze.getPrimaries(Ze.workingColorSpace),Kt=_.colorSpace===Vs?null:Ze.getPrimaries(_.colorSpace),Wt=_.colorSpace===Vs||Mt===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let $=v(_.image,!1,s.maxTextureSize);$=ut(_,$);let xt=r.convert(_.format,_.colorSpace),Lt=r.convert(_.type),L=S(_.internalFormat,xt,Lt,_.normalized,_.colorSpace,_.isVideoTexture);Ht(et,_);let At,yt=_.mipmaps,Tt=_.isVideoTexture!==!0,ct=ht.__version===void 0||rt===!0,Ut=mt.dataReady,le=T(_,$);if(_.isDepthTexture)L=x(_.format===Ms,_.type),ct&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,L,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,xt,Lt,null));else if(_.isDataTexture)if(yt.length>0){Tt&&ct&&e.texStorage2D(i.TEXTURE_2D,le,L,yt[0].width,yt[0].height);for(let Mt=0,Kt=yt.length;Mt<Kt;Mt++)At=yt[Mt],Tt?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,At.width,At.height,xt,Lt,At.data):e.texImage2D(i.TEXTURE_2D,Mt,L,At.width,At.height,0,xt,Lt,At.data);_.generateMipmaps=!1}else Tt?(ct&&e.texStorage2D(i.TEXTURE_2D,le,L,$.width,$.height),Ut&&Oe(_,$,xt,Lt)):e.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,xt,Lt,$.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Tt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,L,yt[0].width,yt[0].height,$.depth);for(let Mt=0,Kt=yt.length;Mt<Kt;Mt++)if(At=yt[Mt],_.format!==Zi)if(xt!==null)if(Tt){if(Ut)if(_.layerUpdates.size>0){let Wt=Ph(At.width,At.height,_.format,_.type);for(let Ot of _.layerUpdates){let be=At.data.subarray(Ot*Wt/At.data.BYTES_PER_ELEMENT,(Ot+1)*Wt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Ot,At.width,At.height,1,xt,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,At.width,At.height,$.depth,xt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,L,At.width,At.height,$.depth,0,At.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,At.width,At.height,$.depth,xt,Lt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,L,At.width,At.height,$.depth,0,xt,Lt,At.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Tt&&ct&&e.texStorage2D(i.TEXTURE_2D,le,L,yt[0].width,yt[0].height);for(let Mt=0,Kt=yt.length;Mt<Kt;Mt++)At=yt[Mt],_.format!==Zi?xt!==null?Tt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,At.width,At.height,xt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,L,At.width,At.height,0,At.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,At.width,At.height,xt,Lt,At.data):e.texImage2D(i.TEXTURE_2D,Mt,L,At.width,At.height,0,xt,Lt,At.data)}else if(_.isDataArrayTexture)if(Tt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,L,$.width,$.height,$.depth),Ut)if(_.layerUpdates.size>0){let Mt=Ph($.width,$.height,_.format,_.type);for(let Kt of _.layerUpdates){let Wt=$.data.subarray(Kt*Mt/$.data.BYTES_PER_ELEMENT,(Kt+1)*Mt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,$.width,$.height,1,xt,Lt,Wt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,xt,Lt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,$.width,$.height,$.depth,0,xt,Lt,$.data);else if(_.isData3DTexture)Tt?(ct&&e.texStorage3D(i.TEXTURE_3D,le,L,$.width,$.height,$.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,xt,Lt,$.data)):e.texImage3D(i.TEXTURE_3D,0,L,$.width,$.height,$.depth,0,xt,Lt,$.data);else if(_.isFramebufferTexture){if(ct)if(Tt)e.texStorage2D(i.TEXTURE_2D,le,L,$.width,$.height);else{let Mt=$.width,Kt=$.height;for(let Wt=0;Wt<le;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,L,Mt,Kt,0,xt,Lt,null),Mt>>=1,Kt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==Mt){Mt.appendChild($),u.add(_),Mt.onpaint=be=>{let $e=be.changedElements;for(let En of u)$e.includes(En.image)&&(En.needsUpdate=!0)},Mt.requestPaint();return}let Kt;try{Kt=Mt.getElementImageDefaultSize($)}catch(be){if(be.name!=="InvalidStateError")throw be;Mt.requestPaint();return}let Wt=Math.ceil(Kt.width),Ot=Math.ceil(Kt.height);if(Wt===0||Ot===0)return;(ct||M.__width!==Wt||M.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Wt,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=Wt,M.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Wt,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(Tt&&ct){let Mt=dt(yt[0]);e.texStorage2D(i.TEXTURE_2D,le,L,Mt.width,Mt.height)}for(let Mt=0,Kt=yt.length;Mt<Kt;Mt++)At=yt[Mt],Tt?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,xt,Lt,At):e.texImage2D(i.TEXTURE_2D,Mt,L,xt,Lt,At);_.generateMipmaps=!1}else if(Tt){if(ct){let Mt=dt($);e.texStorage2D(i.TEXTURE_2D,le,L,Mt.width,Mt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Lt,$)}else e.texImage2D(i.TEXTURE_2D,0,L,xt,Lt,$);R(_)&&_.mipmapsAutoUpdate===!0&&w(et),ht.__version=mt.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function Pe(M,_,F){if(_.image.length!==6)return;let et=ce(M,_),rt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+F);let mt=n.get(rt);if(rt.version!==mt.__version||et===!0){e.activeTexture(i.TEXTURE0+F);let ht=Ze.getPrimaries(Ze.workingColorSpace),Q=_.colorSpace===Vs?null:Ze.getPrimaries(_.colorSpace),$=_.colorSpace===Vs||ht===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let xt=_.isCompressedTexture||_.image[0].isCompressedTexture,Lt=_.image[0]&&_.image[0].isDataTexture,L=[];for(let Ot=0;Ot<6;Ot++)!xt&&!Lt?L[Ot]=v(_.image[Ot],!0,s.maxCubemapSize):L[Ot]=Lt?_.image[Ot].image:_.image[Ot],L[Ot]=ut(_,L[Ot]);let At=L[0],yt=r.convert(_.format,_.colorSpace),Tt=r.convert(_.type),ct=S(_.internalFormat,yt,Tt,_.normalized,_.colorSpace),Ut=_.isVideoTexture!==!0,le=mt.__version===void 0||et===!0,Mt=rt.dataReady,Kt=T(_,At);Ht(i.TEXTURE_CUBE_MAP,_);let Wt;if(_.isDepthTexture){if(ct=x(_.format===Ms,_.type),le)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,At.width,At.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,ct,At.width,At.height,0,yt,Tt,null)}else if(xt){Ut&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,ct,At.width,At.height);for(let Ot=0;Ot<6;Ot++){Wt=L[Ot].mipmaps;for(let be=0;be<Wt.length;be++){let $e=Wt[be];_.format!==Zi?yt!==null?Ut?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,0,0,$e.width,$e.height,yt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,ct,$e.width,$e.height,0,$e.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,0,0,$e.width,$e.height,yt,Tt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,ct,$e.width,$e.height,0,yt,Tt,$e.data)}}}else{if(Wt=_.mipmaps,Ut&&le){Wt.length>0&&Kt++;let Ot=dt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,ct,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Lt){Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,L[Ot].width,L[Ot].height,yt,Tt,L[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,ct,L[Ot].width,L[Ot].height,0,yt,Tt,L[Ot].data);for(let be=0;be<Wt.length;be++){let En=Wt[be].image[Ot].image;Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,0,0,En.width,En.height,yt,Tt,En.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,ct,En.width,En.height,0,yt,Tt,En.data)}}else{Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,yt,Tt,L[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,ct,yt,Tt,L[Ot]);for(let be=0;be<Wt.length;be++){let $e=Wt[be];Ut?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,0,0,yt,Tt,$e.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,ct,yt,Tt,$e.image[Ot])}}}R(_)&&_.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),mt.__version=rt.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function Le(M,_,F,et,rt,mt){let ht=r.convert(F.format,F.colorSpace),Q=r.convert(F.type),$=S(F.internalFormat,ht,Q,F.normalized,F.colorSpace),xt=n.get(_),Lt=n.get(F);if(Lt.__renderTarget=_,!xt.__hasExternalTextures){let L=Math.max(1,_.width>>mt),At=Math.max(1,_.height>>mt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,mt,$,L,At,_.depth,0,ht,Q,null):e.texImage2D(rt,mt,$,L,At,0,ht,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),Y(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,rt,Lt.__webglTexture,0,k(_)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,rt,Lt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(M,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,M),_.depthBuffer){let et=_.depthTexture,rt=et&&et.isDepthTexture?et.type:null,mt=x(_.stencilBuffer,rt),ht=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k(_),mt,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,k(_),mt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,mt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,M)}else{let et=_.textures;for(let rt=0;rt<et.length;rt++){let mt=et[rt],ht=r.convert(mt.format,mt.colorSpace),Q=r.convert(mt.type),$=S(mt.internalFormat,ht,Q,mt.normalized,mt.colorSpace);Y(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k(_),$,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,k(_),$,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,$,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(M,_,F){let et=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(_.depthTexture);rt.__renderTarget=_;let mt=et?_.depthTexture.image[0]:_.depthTexture.image;(!rt.__webglTexture||mt.width!==_.width||mt.height!==_.height)&&(mt.width=_.width,mt.height=_.height,_.depthTexture.needsUpdate=!0),et?at(_.depthTexture,0):X(_.depthTexture,0);let ht=rt.__webglTexture,Q=k(_),$=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,xt=_.depthTexture.format===Ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===xs)Y(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,$,ht,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,$,ht,0);else if(_.depthTexture.format===Ms)Y(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,$,ht,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,$,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(M){let _=n.get(M),F=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){let et=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),et){let rt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,et.removeEventListener("dispose",rt)};et.addEventListener("dispose",rt),_.__depthDisposeCallback=rt}_.__boundDepthTexture=et}if(M.depthTexture&&!_.__autoAllocateDepthBuffer)if(F)for(let et=0;et<6;et++)de(_.__webglFramebuffer[et],M,et);else M.texture.mipmaps.length>0?de(_.__webglFramebuffer[0],M,0):de(_.__webglFramebuffer,M,0);else if(F){_.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[et]),_.__webglDepthbuffer[et]===void 0)_.__webglDepthbuffer[et]=i.createRenderbuffer(),Xt(_.__webglDepthbuffer[et],M,!1);else{let rt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=_.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,mt)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Xt(_.__webglDepthbuffer,M,!1);else{let rt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(M,_,F){let et=n.get(M);_!==void 0&&Le(et.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ve(M)}function zt(M){let _=M.texture,F=n.get(M),et=n.get(_);M.addEventListener("dispose",z),I(M);let rt=M.textures,mt=M.isWebGLCubeRenderTarget===!0,ht=rt.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=_.version,o.memory.textures++),mt){F.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0){F.__webglFramebuffer[Q]=[];for(let $=0;$<_.mipmaps.length;$++)F.__webglFramebuffer[Q][$]=i.createFramebuffer()}else F.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(_.mipmaps.length>0){F.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)F.__webglFramebuffer[Q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ht)for(let Q=0,$=rt.length;Q<$;Q++){let xt=n.get(rt[Q]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&Y(M)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Q=0;Q<rt.length;Q++){let $=rt[Q];F.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Q]);let xt=r.convert($.format,$.colorSpace),Lt=r.convert($.type),L=S($.internalFormat,xt,Lt,$.normalized,$.colorSpace,M.isXRRenderTarget===!0),At=k(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,L,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,F.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(F.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)Le(F.__webglFramebuffer[Q][$],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$);else Le(F.__webglFramebuffer[Q],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);R(_)?w(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Q=0,$=rt.length;Q<$;Q++){let xt=rt[Q],Lt=n.get(xt),L=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(L=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Lt.__webglTexture),Ht(L,xt),Le(F.__webglFramebuffer,M,xt,i.COLOR_ATTACHMENT0+Q,L,0),R(xt)&&w(L)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Q=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,et.__webglTexture),Ht(Q,_),_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)Le(F.__webglFramebuffer[$],M,_,i.COLOR_ATTACHMENT0,Q,$);else Le(F.__webglFramebuffer,M,_,i.COLOR_ATTACHMENT0,Q,0);R(_)?w(Q):_.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&Ve(M)}function U(M){let _=M.textures;for(let F=0,et=_.length;F<et;F++){let rt=_[F];if(R(rt)&&rt.mipmapsAutoUpdate===!0){let mt=b(M),ht=n.get(rt).__webglTexture;e.bindTexture(mt,ht),w(mt),e.unbindTexture()}}}let ee=[];function re(M){if(M.samples>0){if(Y(M)===!1){let _=M.textures,F=M.width,et=M.height,rt=i.COLOR_BUFFER_BIT,mt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(M),Q=_.length>1;if(Q)for(let xt=0;xt<_.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let xt=0;xt<_.length;xt++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[xt]);let Lt=n.get(_[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,F,et,0,0,F,et,rt,i.NEAREST),A===!0&&(ee.length=0,ee.push(i.COLOR_ATTACHMENT0+xt),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&ee.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xt=0;xt<_.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[xt]);let Lt=n.get(_[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&A){let _=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function k(M){return Math.min(s.maxSamples,M.samples)}function Y(M){let _=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function lt(M){let _=o.render.frame;c.get(M)!==_&&(c.set(M,_),M.update())}function ut(M,_){let F=M.colorSpace,et=M.format,rt=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||F!==na&&F!==Vs&&(Ze.getTransfer(F)===sn?(et!==Zi||rt!==Ti)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",F)),_}function dt(M){return typeof HTMLImageElement!="undefined"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame!="undefined"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=Zt,this.resetTextureUnits=_t,this.getTextureUnits=St,this.setTextureUnits=wt,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=ot,this.setTextureCube=at,this.rebindTextures=Qt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Y,this.dispose=Z}function Gv(i,t){function e(n,s=Vs){let r,o=Ze.getTransfer(s);if(n===Ti)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===Co)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===vh)return i.RGB;if(n===Zi)return i.RGBA;if(n===xs)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===ar)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Ea||n===Ca||n===Ta||n===Pa)if(o===sn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===vl||n===_l||n===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===wl||n===Sl||n===bl||n===El||n===Ra||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===wl)return o===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===Pl||n===Rl||n===Dl||n===Il||n===Bl||n===Ll||n===Nl||n===Fl||n===Ul||n===Ol||n===zl||n===kl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return o===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Ql||n===Da||n===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ji({vertexShader:Vv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends vs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,l=null,c=null,u=null,h=null,d=null,m=null,y=typeof XRWebGLBinding!="undefined",g=new Xh,p={},v=e.getContextAttributes(),R=null,w=null,b=[],S=[],x=new Be,T=null,I=null,P=new hi;P.viewport=new Ke;let G=new hi;G.viewport=new Ke;let z=[P,G],N=new ol,V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let X=b[q];return X===void 0&&(X=new ho,b[q]=X),X.getTargetRaySpace()},this.getControllerGrip=function(q){let X=b[q];return X===void 0&&(X=new ho,b[q]=X),X.getGripSpace()},this.getHand=function(q){let X=b[q];return X===void 0&&(X=new ho,b[q]=X),X.getHandSpace()};function K(q){let X=S.indexOf(q.inputSource);if(X===-1)return;let H=b[X];H!==void 0&&(H.update(q.inputSource,q.frame,l||o),H.dispatchEvent({type:q.type,data:q.inputSource}))}function J(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",j);for(let q=0;q<b.length;q++){let X=S[q];X!==null&&(S[q]=null,b[q].disconnect(X))}V=null,Z=null,g.reset();for(let q in p)delete p[q];if(t.setRenderTarget(R),d=null,h=null,u=null,s=null,w=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),I!==null){let q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",J),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,ot=null,at=null;v.depth&&(at=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=v.stencil?Ms:xs,ot=v.stencil?Rr:os);let Ct={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ct),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new Mi(h.textureWidth,h.textureHeight,{format:Zi,type:Ti,depthTexture:new Hs(h.textureWidth,h.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let H={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Mi(d.framebufferWidth,d.framebufferHeight,{format:Zi,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(A),l=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(q){for(let X=0;X<q.removed.length;X++){let H=q.removed[X],ot=S.indexOf(H);ot>=0&&(S[ot]=null,b[ot].disconnect(H))}for(let X=0;X<q.added.length;X++){let H=q.added[X],ot=S.indexOf(H);if(ot===-1){for(let Ct=0;Ct<b.length;Ct++)if(Ct>=S.length){S.push(H),ot=Ct;break}else if(S[Ct]===null){S[Ct]=H,ot=Ct;break}if(ot===-1)break}let at=b[ot];at&&at.connect(H)}}function ft(q,X){X===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(X.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let X=q.near,H=q.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(H=g.depthFar)),N.near=G.near=P.near=X,N.far=G.far=P.far=H,(V!==N.near||Z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,Z=N.far),N.layers.mask=q.layers.mask|6,P.layers.mask=N.layers.mask&-5,G.layers.mask=N.layers.mask&-3;let ot=q.parent,at=N.cameras;ft(N,ot);for(let Ct=0;Ct<at.length;Ct++)ft(at[Ct],ot);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),_t(q,N,ot)};function _t(q,X,H){H===null?q.matrix.copy(X.matrixWorld):(q.matrix.copy(H.matrixWorld),q.matrix.invert(),q.matrix.multiply(X.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(X.projectionMatrix),q.projectionMatrixInverse.copy(X.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=sa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return A},this.setFoveation=function(q){A=q,h!==null&&(h.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(q){return p[q]};let St=null;function wt(q,X){if(c=X.getViewerPose(l||o),m=X,c!==null){let H=c.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let ot=!1;H.length!==N.cameras.length&&(N.cameras.length=0,ot=!0);for(let Bt=0;Bt<H.length;Bt++){let Ht=H[Bt],ce=null;if(d!==null)ce=d.getViewport(Ht);else{let Oe=u.getViewSubImage(h,Ht);ce=Oe.viewport,Bt===0&&(t.setRenderTargetTextures(w,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(w))}let te=z[Bt];te===void 0&&(te=new hi,te.layers.enable(Bt),te.viewport=new Ke,z[Bt]=te),te.matrix.fromArray(Ht.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ht.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ce.x,ce.y,ce.width,ce.height),Bt===0&&(N.matrix.copy(te.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ot===!0&&N.cameras.push(te)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Bt=u.getDepthInformation(H[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(at&&at.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Bt=0;Bt<H.length;Bt++){let Ht=H[Bt].camera;if(Ht){let ce=p[Ht];ce||(ce=new da,p[Ht]=ce);let te=u.getCameraImage(Ht);ce.sourceTexture=te}}}}for(let H=0;H<b.length;H++){let ot=S[H],at=b[H];ot!==null&&at!==void 0&&at.update(ot,X,l||o)}St&&St(q,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),m=null}let Zt=new md;Zt.setAnimationLoop(wt),this.setAnimationLoop=function(q){St=q},this.dispose=function(){}}},Wv=new Ne,Ed=new Fe;Ed.set(-1,0,0,0,1,0,0,0,1);function Qv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Eh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,R,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?A(g,p,v,R):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Kn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Kn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),R=v.envMap,w=v.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ed),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function A(g,p,v,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=R*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qv(i,t,e,n){let s={},r={};function o(v,R){let w=R.program;n.uniformBlockBinding(v,w,s[v.id])}function a(v,R){let w=s[v.id];w===void 0&&(m(v),w=A(v),s[v.id]=w,v.addEventListener("dispose",g));let b=R.program;n.updateUBOMapping(v,b);let S=t.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function A(v){let R=i.createBuffer(),w=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(v){let R=s[v.id],w=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let S=0,x=w.length;S<x;S++){let T=w[S];if(Array.isArray(T))for(let I=0,P=T.length;I<P;I++)c(T[I],S,I,b);else c(T,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(v,R,w,b){if(h(v,R,w,b)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let P=x[I],G=y(P,!0);u(P,v.__data,T),T+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,R,w){typeof v=="number"||typeof v=="boolean"?R[w]=v:v.isMatrix3?(R[w]=v.elements[0],R[w+1]=v.elements[1],R[w+2]=v.elements[2],R[w+3]=0,R[w+4]=v.elements[3],R[w+5]=v.elements[4],R[w+6]=v.elements[5],R[w+7]=0,R[w+8]=v.elements[6],R[w+9]=v.elements[7],R[w+10]=v.elements[8],R[w+11]=0):ArrayBuffer.isView(v)?R.set(v.subarray(0,R.length-w),w):v.toArray(R,w)}function h(v,R,w,b){let S=v.value,x=R+"_"+w;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let T=b[x],I=!1;for(let P=0;P<S.length;P++)d(S[P],T,P)===!0&&(I=!0);return I}return d(S,b,x)}function d(v,R,w){if(R[w]===void 0)return typeof v=="number"||typeof v=="boolean"?R[w]=v:ArrayBuffer.isView(v)?R[w]=v.slice():R[w]=v.clone(),!0;{let b=R[w];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return R[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function m(v){let R=v.uniforms,w=0,b=16;for(let x=0,T=R.length;x<T;x++){let I=Array.isArray(R[x])?R[x]:[R[x]];for(let P=0,G=I.length;P<G;P++){let z=I[P],N=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(R[x])||Array.isArray(z.value),Z=w;for(let J=0,j=N.length;J<j;J++){let ft=N[J],_t=y(ft,V),St=w%b,wt=St%_t.boundary,Zt=St+wt;w+=wt,Zt!==0&&b-Zt<_t.storage&&(w+=b-Zt),J===0&&(Z=w),w+=_t.storage}let K=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new K((w-Z)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Z}}let S=w%b;return S>0&&(w+=b-S),v.__size=w,v.__cache={},this}function y(v,R){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",v),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(v){let R=v.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var Yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function Jv(){return ws===null&&(ws=new mo(Yv,16,16,ar,Hi),ws.name="DFG_LUT",ws.minFilter=yi,ws.magFilter=yi,ws.wrapS=ms,ws.wrapT=ms,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var tc=class{constructor(t={}){let{canvas:e=Gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ti}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=d,g=new Set([gl,ml,pl]),p=new Set([Ti,os,Co,Rr,ul,fl]),v=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,x=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,G=!1,z=null,N=null,V=null,Z=null;this._outputColorSpace=Mn;let K=0,J=0,j=null,ft=-1,_t=null,St=new Ke,wt=new Ke,Zt=null,q=new ge(0),X=0,H=e.width,ot=e.height,at=1,Ct=null,Pt=null,Bt=new Ke(0,0,H,ot),Ht=new Ke(0,0,H,ot),ce=!1,te=new er,Oe=new VA,Te=!1,Pe=!1,Le=new Ne,Xt=new D,de=new Ke,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function zt(){return j===null?at:1}let U=n;function ee(E,O){return e.getContext(E,O)}let re,k,Y,lt,ut,dt,M,_,F,et,rt,mt,ht,Q,$,xt,Lt,L,At,yt,Tt,ct,Ut;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Al}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),U===null){let O="webgl2";if(U=ee(O,E),U===null)throw ee(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(E){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),Ie("WebGLRenderer: "+E.message),E}function le(){re=new ox(U),re.init(),Tt=new Gv(U,re),k=new Jg(U,re,t,Tt),Y=new kv(U,re),k.reversedDepthBuffer&&h&&Y.buffers.depth.setReversed(!0),N=U.createFramebuffer(),V=U.createFramebuffer(),Z=U.createFramebuffer(),lt=new lx(U),ut=new Ev,dt=new Hv(U,re,Y,ut,k,Tt,lt),M=new rx(P),_=new Am(U),ct=new qg(U,_),F=new ax(U,_,lt,ct),et=new hx(U,F,_,ct,lt),L=new cx(U,k,dt),$=new Zg(ut),rt=new bv(P,M,re,k,ct,$),mt=new Qv(P,ut),ht=new Tv,Q=new Lv(re),Lt=new Qg(P,M,Y,et,m,A),xt=new zv(P,et,k),Ut=new qv(U,lt,k,Y),At=new Yg(U,re,lt),yt=new Ax(U,re,lt),lt.programs=rt.programs,P.capabilities=k,P.extensions=re,P.properties=ut,P.renderLists=ht,P.shadowMap=xt,P.state=Y,P.info=lt}y!==Ti&&(I=new fx(y,e.width,e.height,a,s,r));let Mt=new Wh(P,U);this.xr=Mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(E){E===void 0||E===at||(at=E,this.setSize(H,ot,!1))},this.getSize=function(E){return E.set(H,ot)},this.setSize=function(E,O,tt=!0){if(Mt.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,ot=O,e.width=Math.floor(E*at),e.height=Math.floor(O*at),tt===!0&&(e.style.width=E+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(H*at,ot*at).floor()},this.setDrawingBufferSize=function(E,O,tt){H=E,ot=O,at=tt,e.width=Math.floor(E*tt),e.height=Math.floor(O*tt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(y===Ti){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(St)},this.getViewport=function(E){return E.copy(Bt)},this.setViewport=function(E,O,tt,nt){E.isVector4?Bt.set(E.x,E.y,E.z,E.w):Bt.set(E,O,tt,nt),Y.viewport(St.copy(Bt).multiplyScalar(zt()).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,O,tt,nt){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,O,tt,nt),Y.scissor(wt.copy(Ht).multiplyScalar(zt()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(E){Y.setScissorTest(ce=E)},this.setOpaqueSort=function(E){Ct=E},this.setTransparentSort=function(E){Pt=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,tt=!0){let nt=0;if(E){let it=!1;if(j!==null){let Gt=j.texture.format;it=g.has(Gt)}if(it){let Gt=j.texture.type,Nt=p.has(Gt),kt=Lt.getClearColor(),Jt=Lt.getClearAlpha(),xe=kt.r,_e=kt.g,Xe=kt.b;Nt?(v[0]=xe,v[1]=_e,v[2]=Xe,v[3]=Jt,U.clearBufferuiv(U.COLOR,0,v)):(R[0]=xe,R[1]=_e,R[2]=Xe,R[3]=Jt,U.clearBufferiv(U.COLOR,0,R))}else nt|=U.COLOR_BUFFER_BIT}O&&(nt|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(nt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&U.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),I!==null&&I.dispose(),Lt.dispose(),ht.dispose(),Q.dispose(),dt.dispose(),ut.dispose(),M.dispose(),et.dispose(),F.dispose(),ct.dispose(),Ut.dispose(),rt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",wn),Mt.removeEventListener("sessionend",ri),Fn.stop()};function Kt(E){E.preventDefault(),Sh("WebGLRenderer: Context Lost."),G=!0}function Wt(){Sh("WebGLRenderer: Context Restored."),G=!1;let E=lt.autoReset,O=xt.enabled,tt=xt.autoUpdate,nt=xt.needsUpdate,it=xt.type;le(),lt.autoReset=E,xt.enabled=O,xt.autoUpdate=tt,xt.needsUpdate=nt,xt.type=it}function Ot(E){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function be(E){let O=E.target;O.removeEventListener("dispose",be),$e(O)}function $e(E){En(E),ut.remove(E)}function En(E){let O=ut.get(E).programs;O!==void 0&&(O.forEach(function(tt){rt.releaseProgram(tt)}),(E.isShaderMaterial||E.isNodeMaterial)&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,tt,nt,it,Gt){O===null&&(O=Ve);let Nt=it.isMesh&&it.matrixWorld.determinantAffine()<0,kt=qs(E,O,tt,nt,it);Y.setMaterial(nt,Nt);let Jt=tt.index,xe=1;if(nt.wireframe===!0){if(Jt=F.getWireframeAttribute(tt),Jt===void 0)return;xe=2}let _e=tt.drawRange,Xe=tt.attributes.position,fe=_e.start*xe,He=(_e.start+_e.count)*xe;Gt!==null&&(fe=Math.max(fe,Gt.start*xe),He=Math.min(He,(Gt.start+Gt.count)*xe)),Jt!==null?(fe=Math.max(fe,0),He=Math.min(He,Jt.count)):Xe!=null&&(fe=Math.max(fe,0),He=Math.min(He,Xe.count));let mn=He-fe;if(mn<0||mn===1/0)return;ct.setup(it,nt,kt,tt,Jt);let an,Ge=At;if(Jt!==null&&(an=_.get(Jt),Ge=yt,Ge.setIndex(an)),it.isMesh)nt.wireframe===!0?(Y.setLineWidth(nt.wireframeLinewidth*zt()),Ge.setMode(U.LINES)):Ge.setMode(U.TRIANGLES);else if(it.isLine){let Rn=nt.linewidth;Rn===void 0&&(Rn=1),Y.setLineWidth(Rn*zt()),it.isLineSegments?Ge.setMode(U.LINES):it.isLineLoop?Ge.setMode(U.LINE_LOOP):Ge.setMode(U.LINE_STRIP)}else it.isPoints?Ge.setMode(U.POINTS):it.isSprite&&Ge.setMode(U.TRIANGLES);if(it.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Ge.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Rn=it._multiDrawStarts,ie=it._multiDrawCounts,Un=it._multiDrawCount,tn=Jt?_.get(Jt).bytesPerElement:1,Vi=ut.get(nt).currentProgram.getUniforms();for(let Yn=0;Yn<Un;Yn++)Vi.setValue(U,"_gl_DrawID",Yn),Ge.render(Rn[Yn]/tn,ie[Yn])}else if(it.isInstancedMesh)Ge.renderInstances(fe,mn,it.count);else if(tt.isInstancedBufferGeometry){let Rn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,ie=Math.min(tt.instanceCount,Rn);Ge.renderInstances(fe,mn,ie)}else Ge.render(fe,mn)};function si(E,O,tt,nt){z!==null&&E.isNodeMaterial&&z.setObject(nt,E),Te===!0&&$.setState(E,tt,!1),E.transparent===!0&&E.side===jn&&E.forceSinglePass===!1?(E.side=Kn,E.needsUpdate=!0,De(E,O,nt),E.side=rr,E.needsUpdate=!0,De(E,O,nt),E.side=jn):De(E,O,nt)}this.compile=function(E,O,tt=null){tt===null&&(tt=E),z!==null&&z.renderStart(E,O,tt),S=Q.get(tt),S.init(O),T.push(S),tt.traverseVisible(function(it){it.isLight&&it.layers.test(O.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),E!==tt&&E.traverseVisible(function(it){it.isLight&&it.layers.test(O.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),Pe=this.localClippingEnabled,Te=$.init(this.clippingPlanes,Pe),Te===!0&&$.setGlobalState(this.clippingPlanes,O),z!==null&&xt.render(S.state.shadowsArray,tt,O);let nt=new Set;return E.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Gt=it.material;if(Gt)if(Array.isArray(Gt))for(let Nt=0;Nt<Gt.length;Nt++){let kt=Gt[Nt];si(kt,tt,O,it),nt.add(kt)}else si(Gt,tt,O,it),nt.add(Gt)}),S=T.pop(),z!==null&&z.renderEnd(),nt},this.compileAsync=function(E,O,tt=null){let nt=this.compile(E,O,tt);return new Promise(it=>{function Gt(){if(nt.forEach(function(Nt){let Jt=ut.get(Nt).currentProgram;(Jt===void 0||Jt.isReady())&&nt.delete(Nt)}),nt.size===0){it(E);return}setTimeout(Gt,10)}re.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let Ii=null;function wi(E){Ii&&Ii(E)}function wn(){Fn.stop()}function ri(){Fn.start()}let Fn=new md;Fn.setAnimationLoop(wi),typeof self!="undefined"&&Fn.setContext(self),this.setAnimationLoop=function(E){Ii=E,Mt.setAnimationLoop(E),E===null?Fn.stop():Fn.start()},Mt.addEventListener("sessionstart",wn),Mt.addEventListener("sessionend",ri),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;z!==null&&z.renderStart(E,O);let tt=Mt.enabled===!0&&Mt.isPresenting===!0,nt=I!==null&&(j===null||tt)&&I.begin(P,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(O),O=Mt.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,O,j),S=Q.get(E,T.length),S.init(O),S.state.textureUnits=dt.getTextureUnits(),T.push(S),Le.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Oe.setFromArrayCamera(O):te.setFromProjectionMatrix(Le,qi,O.reversedDepth),Pe=this.localClippingEnabled,Te=$.init(this.clippingPlanes,Pe),b=ht.get(E,x.length),b.init(),x.push(b),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Nt=P.xr.getDepthSensingMesh();Nt!==null&&Si(Nt,O,-1/0,P.sortObjects)}Si(E,O,0,P.sortObjects),b.finish(),z!==null&&z.updateLights(S.state.lightsArray),P.sortObjects===!0&&b.sort(Ct,Pt),Qt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Qt&&Lt.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),Te===!0&&$.beginShadows();let it=S.state.shadowsArray;if(xt.render(it,E,O),Te===!0&&$.endShadows(),(nt&&I.hasRenderPass())===!1){let Nt=b.opaque,kt=b.transmissive;if(S.setupLights(),O.isArrayCamera){let Jt=O.cameras;if(kt.length>0)for(let xe=0,_e=Jt.length;xe<_e;xe++){let Xe=Jt[xe];Qs(Nt,kt,E,Xe)}Qt&&Lt.render(E);for(let xe=0,_e=Jt.length;xe<_e;xe++){let Xe=Jt[xe];pr(b,E,Xe,Xe.viewport)}}else kt.length>0&&Qs(Nt,kt,E,O),Qt&&Lt.render(E),pr(b,E,O)}j!==null&&J===0&&(dt.updateMultisampleRenderTarget(j),dt.updateRenderTargetMipmap(j)),nt&&I.end(P),E.isScene===!0&&E.onAfterRender(P,E,O),ct.resetDefaultState(),ft=-1,_t=null,T.pop(),T.length>0?(S=T[T.length-1],dt.setTextureUnits(S.state.textureUnits),Te===!0&&$.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,z!==null&&z.renderEnd()};function Si(E,O,tt,nt){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Nt=O.isArrayCamera?Oe:te;if(!E.frustumCulled||E.intersectsFrustum(Nt)){nt&&de.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Le);let kt=et.update(E),Jt=E.material;Jt.visible&&b.push(E,kt,Jt,tt,de.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=O.isArrayCamera?Oe:te;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let kt=et.update(E),Jt=E.material;if(nt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),de.copy(E.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),de.copy(kt.boundingSphere.center)),de.applyMatrix4(E.matrixWorld).applyMatrix4(Le)),Array.isArray(Jt)){let xe=kt.groups;for(let _e=0,Xe=xe.length;_e<Xe;_e++){let fe=xe[_e],He=Jt[fe.materialIndex];He&&He.visible&&b.push(E,kt,He,tt,de.z,fe,O)}}else Jt.visible&&b.push(E,kt,Jt,tt,de.z,null,O)}}}let Gt=E.children;for(let Nt=0,kt=Gt.length;Nt<kt;Nt++)Si(Gt[Nt],O,tt,nt)}function pr(E,O,tt,nt){let{opaque:it,transmissive:Gt,transparent:Nt}=E;S.setupLightsView(tt),Te===!0&&$.setGlobalState(P.clippingPlanes,tt),nt&&Y.viewport(St.copy(nt)),it.length>0&&Gi(it,O,tt),Gt.length>0&&Gi(Gt,O,tt),Nt.length>0&&Gi(Nt,O,tt),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Qs(E,O,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[nt.id]===void 0){let fe=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[nt.id]=new Mi(1,1,{generateMipmaps:!0,type:fe?Hi:Ti,minFilter:Pr,samples:Math.max(4,k.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let Gt=S.state.transmissionRenderTarget[nt.id],Nt=nt.viewport||St;Gt.setSize(Nt.z*P.transmissionResolutionScale,Nt.w*P.transmissionResolutionScale);let kt=P.getRenderTarget(),Jt=P.getActiveCubeFace(),xe=P.getActiveMipmapLevel();P.setRenderTarget(Gt),P.getClearColor(q),X=P.getClearAlpha(),X<1&&P.setClearColor(16777215,.5),P.clear(),Qt&&Lt.render(tt);let _e=P.toneMapping;P.toneMapping=ys;let Xe=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),S.setupLightsView(nt),Te===!0&&$.setGlobalState(P.clippingPlanes,nt),Gi(E,tt,nt),dt.updateMultisampleRenderTarget(Gt),dt.updateRenderTargetMipmap(Gt),re.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let He=0,mn=O.length;He<mn;He++){let an=O[He],{object:Ge,geometry:Rn,material:ie,group:Un}=an;if(ie.side===jn&&Ge.layers.test(nt.layers)){let tn=ie.side;ie.side=Kn,ie.needsUpdate=!0,cs(Ge,tt,nt,Rn,ie,Un),ie.side=tn,ie.needsUpdate=!0,fe=!0}}fe===!0&&(dt.updateMultisampleRenderTarget(Gt),dt.updateRenderTargetMipmap(Gt))}P.setRenderTarget(kt,Jt,xe),P.setClearColor(q,X),Xe!==void 0&&(nt.viewport=Xe),P.toneMapping=_e}function Gi(E,O,tt){let nt=O.isScene===!0?O.overrideMaterial:null;for(let it=0,Gt=E.length;it<Gt;it++){let Nt=E[it],{object:kt,geometry:Jt,group:xe}=Nt,_e=Nt.material;_e.allowOverride===!0&&nt!==null&&(_e=nt),kt.layers.test(tt.layers)&&cs(kt,O,tt,Jt,_e,xe)}}function cs(E,O,tt,nt,it,Gt){z!==null&&it.isNodeMaterial&&z.setObject(E,it),E.onBeforeRender(P,O,tt,nt,it,Gt),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),it.onBeforeRender(P,O,tt,nt,E,Gt),it.transparent===!0&&it.side===jn&&it.forceSinglePass===!1?(it.side=Kn,it.needsUpdate=!0,P.renderBufferDirect(tt,O,nt,it,E,Gt),it.side=rr,it.needsUpdate=!0,P.renderBufferDirect(tt,O,nt,it,E,Gt),it.side=jn):P.renderBufferDirect(tt,O,nt,it,E,Gt),E.onAfterRender(P,O,tt,nt,it,Gt)}function mr(E){let O=0;for(let tt of E)tt.texture!==null&&O++;return O}function De(E,O,tt){O.isScene!==!0&&(O=Ve);let nt=ut.get(E),it=S.state.lights,Gt=S.state.shadowsArray,Nt=it.state.version,kt=rt.getParameters(E,it.state,Gt,O,tt,S.state.lightProbeGridArray),Jt=rt.getProgramCacheKey(kt),xe=nt.programs;nt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,nt.fog=O.fog;let _e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;nt.envMap=M.get(E.envMap||nt.environment,_e),nt.envMapRotation=nt.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,xe===void 0&&(E.addEventListener("dispose",be),xe=new Map,nt.programs=xe,nt.programVariants=new Map);let Xe=xe.get(Jt);if(Xe!==void 0){if(nt.currentProgram===Xe&&nt.lightsStateVersion===Nt)return ko(E,kt),Xe}else kt.uniforms=rt.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,tt,kt),E.onBeforeCompile(kt,P),Xe=rt.acquireProgram(kt,Jt),xe.set(Jt,Xe),nt.uniforms=kt.uniforms;let fe=nt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(fe.clippingPlanes=$.uniform),ko(E,kt),nt.needsLights=uc(E),nt.lightsStateVersion=Nt,nt.needsLights&&(fe.ambientLightColor.value=it.state.ambient,fe.sunLights.value=it.state.sun,fe.sunLightShadows.value=it.state.sunShadow,fe.directionalLights.value=it.state.directional,fe.directionalLightShadows.value=it.state.directionalShadow,fe.spotLights.value=it.state.spot,fe.spotLightShadows.value=it.state.spotShadow,fe.rectAreaLights.value=it.state.rectArea,fe.ltc_1.value=it.state.rectAreaLTC1,fe.ltc_2.value=it.state.rectAreaLTC2,fe.pointLights.value=it.state.point,fe.pointLightShadows.value=it.state.pointShadow,fe.hemisphereLights.value=it.state.hemi,fe.sunShadowMatrix.value=it.state.sunShadowMatrix,fe.sunShadowCascade.value=it.state.sunShadowCascade,fe.directionalShadowMatrix.value=it.state.directionalShadowMatrix,fe.spotLightMatrix.value=it.state.spotLightMatrix,fe.spotLightMap.value=it.state.spotLightMap,fe.pointShadowMatrix.value=it.state.pointShadowMatrix),nt.numLightProbeGrids=mr(S.state.lightProbeGridArray),nt.currentProgram=Xe,nt.uniformsList=null,Xe}function Es(E,O,tt,nt,it){let Gt=ut.get(E),Nt=Gt.currentProgram.id+","+nt+","+it,kt=Gt.programVariants.get(Nt);return kt===void 0?(kt=De(E,O,tt),Gt.programVariants.set(Nt,kt)):(Gt.currentProgram=kt,Gt.uniformsList=null,Gt.outputColorSpace=nt,Gt.toneMapping=it),kt}function Hr(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Po.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function ko(E,O){let tt=ut.get(E);tt.outputColorSpace=O.outputColorSpace,tt.batching=O.batching,tt.batchingColor=O.batchingColor,tt.instancing=O.instancing,tt.instancingColor=O.instancingColor,tt.instancingMorph=O.instancingMorph,tt.skinning=O.skinning,tt.morphTargets=O.morphTargets,tt.morphNormals=O.morphNormals,tt.morphColors=O.morphColors,tt.morphTargetsCount=O.morphTargetsCount,tt.numClippingPlanes=O.numClippingPlanes,tt.numIntersection=O.numClipIntersection,tt.vertexAlphas=O.vertexAlphas,tt.vertexTangents=O.vertexTangents,tt.toneMapping=O.toneMapping}function qs(E,O,tt,nt,it){O.isScene!==!0&&(O=Ve),dt.resetTextureUnits();let Gt=O.fog,Nt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?O.environment:null,kt=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ze.workingColorSpace,Jt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,xe=M.get(nt.envMap||Nt,Jt),_e=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Xe=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),fe=!!tt.morphAttributes.position,He=!!tt.morphAttributes.normal,mn=!!tt.morphAttributes.color,an=ys;nt.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(an=P.toneMapping);let Ge=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Rn=Ge!==void 0?Ge.length:0,ie=ut.get(nt),Un=S.state.lights;if(Te===!0&&(Pe===!0||E!==_t)){let on=E===_t&&nt.id===ft;$.setState(nt,E,on)}let tn=!1,Vi=!1;nt.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==Un.state.version||it.isBatchedMesh&&ie.batching===!1||!it.isBatchedMesh&&ie.batching===!0||it.isBatchedMesh&&ie.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&ie.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&ie.instancing===!1||!it.isInstancedMesh&&ie.instancing===!0||it.isSkinnedMesh&&ie.skinning===!1||!it.isSkinnedMesh&&ie.skinning===!0||it.isInstancedMesh&&ie.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&ie.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&ie.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&ie.instancingMorph===!1&&it.morphTexture!==null||ie.envMap!==xe||nt.fog===!0&&ie.fog!==Gt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==$.numPlanes||ie.numIntersection!==$.numIntersection)||ie.vertexAlphas!==_e||ie.vertexTangents!==Xe||ie.morphTargets!==fe||ie.morphNormals!==He||ie.morphColors!==mn||ie.morphTargetsCount!==Rn||ie.numLightProbeGrids!==mr(S.state.lightProbeGridArray)?tn=!0:(ie.outputColorSpace!==kt||ie.toneMapping!==an)&&(Vi=!0):(tn=!0,ie.__version=nt.version);let Yn=ie.currentProgram;(tn===!0||Vi===!0)&&(Yn=Vi===!0?Es(nt,O,it,kt,an):De(nt,O,it),z&&nt.isNodeMaterial&&z.onUpdateProgram(nt,Yn,ie));let mi=!1,hs=!1,Cs=!1,je=Yn.getUniforms(),Dn=ie.uniforms;if(Y.useProgram(Yn.program)&&(mi=!0,hs=!0,Cs=!0),nt.id!==ft&&(ft=nt.id,hs=!0),mi||_t!==E){Y.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),je.setValue(U,"projectionMatrix",E.projectionMatrix),je.setValue(U,"viewMatrix",E.matrixWorldInverse);let An=je.map.cameraPosition;An!==void 0&&An.setValue(U,Xt.setFromMatrixPosition(E.matrixWorld)),k.logarithmicDepthBuffer&&je.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&je.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),_t!==E&&(_t=E,hs=!0,Cs=!0)}if(ie.needsLights&&(Un.state.sunShadowMap.length>0&&je.setValue(U,"sunShadowMap",Un.state.sunShadowMap,dt),Un.state.directionalShadowMap.length>0&&je.setValue(U,"directionalShadowMap",Un.state.directionalShadowMap,dt),Un.state.spotShadowMap.length>0&&je.setValue(U,"spotShadowMap",Un.state.spotShadowMap,dt),Un.state.pointShadowMap.length>0&&je.setValue(U,"pointShadowMap",Un.state.pointShadowMap,dt)),it.isSkinnedMesh){je.setOptional(U,it,"bindMatrix"),je.setOptional(U,it,"bindMatrixInverse");let on=it.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),je.setValue(U,"boneTexture",on.boneTexture,dt))}it.isBatchedMesh&&(je.setOptional(U,it,"batchingTexture"),je.setValue(U,"batchingTexture",it._matricesTexture,dt),je.setOptional(U,it,"batchingIdTexture"),je.setValue(U,"batchingIdTexture",it._indirectTexture,dt),je.setOptional(U,it,"batchingColorTexture"),it._colorsTexture!==null&&je.setValue(U,"batchingColorTexture",it._colorsTexture,dt));let ei=tt.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&L.update(it,tt,Yn),(hs||ie.receiveShadow!==it.receiveShadow)&&(ie.receiveShadow=it.receiveShadow,je.setValue(U,"receiveShadow",it.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&O.environment!==null&&(Dn.envMapIntensity.value=O.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=Jv()),hs){if(je.setValue(U,"toneMappingExposure",P.toneMappingExposure),ie.needsLights&&Ys(Dn,Cs),Gt&&nt.fog===!0&&mt.refreshFogUniforms(Dn,Gt),mt.refreshMaterialUniforms(Dn,nt,at,ot,S.state.transmissionRenderTarget[E.id]),ie.needsLights&&ie.numLightProbeGrids>0){let on=w,An=0;for(let Gn of S.state.lightProbeGridArray)Gn.texture!==null&&(on.textures[An]=Gn.texture,on.min[An]=Gn.boundingBox.min,on.max[An]=Gn.boundingBox.max,on.resolution[An]=Gn.resolution,on.intensity[An]=Gn.intensity,An++);for(let Gn in on)on[Gn].length=An;Dn.probesSH.value=on.textures,Dn.probesMin.value=on.min,Dn.probesMax.value=on.max,Dn.probesResolution.value=on.resolution,Dn.probesIntensity.value=on.intensity}Po.upload(U,Hr(ie),Dn,dt)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Po.upload(U,Hr(ie),Dn,dt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&je.setValue(U,"center",it.center),je.setValue(U,"modelViewMatrix",it.modelViewMatrix),je.setValue(U,"normalMatrix",it.normalMatrix),je.setValue(U,"modelMatrix",it.matrixWorld),nt.uniformsGroups!==void 0){let on=nt.uniformsGroups;for(let An=0,Gn=on.length;An<Gn;An++){let Va=on[An];Ut.update(Va,Yn),Ut.bind(Va,Yn)}}return Yn}function Ys(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function uc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,O,tt){let nt=ut.get(E);nt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),ut.get(E.texture).__webglTexture=O,ut.get(E.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:tt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let tt=ut.get(E);tt.__webglFramebuffer=O,tt.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,tt=0){j=E,K=O,J=tt;let nt=null,it=!1,Gt=!1;if(E){let kt=ut.get(E);if(kt.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(U.FRAMEBUFFER,kt.__webglFramebuffer),St.copy(E.viewport),wt.copy(E.scissor),Zt=E.scissorTest,Y.viewport(St),Y.scissor(wt),Y.setScissorTest(Zt),ft=-1;return}else if(kt.__webglFramebuffer===void 0)dt.setupRenderTarget(E);else if(kt.__hasExternalTextures)dt.rebindTextures(E,ut.get(E.texture).__webglTexture,ut.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let _e=E.depthTexture;if(kt.__boundDepthTexture!==_e){if(_e!==null&&ut.has(_e)&&(E.width!==_e.image.width||E.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(E)}}let Jt=E.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Gt=!0);let xe=ut.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(xe[O])?nt=xe[O][tt]:nt=xe[O],it=!0):E.samples>0&&dt.useMultisampledRTT(E)===!1?nt=ut.get(E).__webglMultisampledFramebuffer:Array.isArray(xe)?nt=xe[tt]:nt=xe,St.copy(E.viewport),wt.copy(E.scissor),Zt=E.scissorTest}else St.copy(Bt).multiplyScalar(at).round(),wt.copy(Ht).multiplyScalar(at).round(),Zt=ce;if(tt!==0&&(nt=N),Y.bindFramebuffer(U.FRAMEBUFFER,nt)&&Y.drawBuffers(E,nt),Y.viewport(St),Y.scissor(wt),Y.setScissorTest(Zt),it){let kt=ut.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,kt.__webglTexture,tt)}else if(Gt){let kt=O;for(let Jt=0;Jt<E.textures.length;Jt++){let xe=ut.get(E.textures[Jt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Jt,xe.__webglTexture,tt,kt)}}else if(E!==null&&tt!==0){let kt=ut.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,kt.__webglTexture,tt)}ft=-1};function Bi(E){let O=ut.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=k.textureFormatReadable(E.format),O.__typeReadable=k.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,tt,nt,it,Gt,Nt,kt=0){if(!(E&&E.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Jt=Jt[Nt]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt){let xe=Y.getBoundFramebuffer(U.READ_FRAMEBUFFER);Y.bindFramebuffer(U.READ_FRAMEBUFFER,Jt);try{let _e=E.textures[kt],Xe=_e.format,fe=_e.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+kt);let He=Bi(_e);if(He.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-nt&&tt>=0&&tt<=E.height-it&&U.readPixels(O,tt,nt,it,Tt.convert(Xe),Tt.convert(fe),Gt)}finally{Y.bindFramebuffer(U.READ_FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(E,O,tt,nt,it,Gt,Nt,kt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Jt=Jt[Nt]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt)if(O>=0&&O<=E.width-nt&&tt>=0&&tt<=E.height-it){let xe=Y.getBoundFramebuffer(U.READ_FRAMEBUFFER);Y.bindFramebuffer(U.READ_FRAMEBUFFER,Jt);let _e=E.textures[kt],Xe=_e.format,fe=_e.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+kt);let He=Bi(_e);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,mn),U.bufferData(U.PIXEL_PACK_BUFFER,Gt.byteLength,U.STREAM_READ),U.readPixels(O,tt,nt,it,Tt.convert(Xe),Tt.convert(fe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),Y.bindFramebuffer(U.READ_FRAMEBUFFER,xe);let an=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Xf(U,an,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,mn),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Gt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(mn),U.deleteSync(an),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,tt=0){let nt=Math.pow(2,-tt),it=Math.floor(E.image.width*nt),Gt=Math.floor(E.image.height*nt),Nt=O!==null?O.x:0,kt=O!==null?O.y:0;dt.setTexture2D(E,0),Y.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,tt,0,0,Nt,kt,it,Gt),Y.unbindTexture()},this.copyTextureToTexture=function(E,O,tt=null,nt=null,it=0,Gt=0){let Nt,kt,Jt,xe,_e,Xe,fe,He,mn,an=E.isCompressedTexture?E.mipmaps[Gt]:E.image;if(tt!==null)Nt=tt.max.x-tt.min.x,kt=tt.max.y-tt.min.y,Jt=tt.isBox3?tt.max.z-tt.min.z:1,xe=tt.min.x,_e=tt.min.y,Xe=tt.isBox3?tt.min.z:0;else{let je=Math.pow(2,-it);Nt=Math.floor(E.width*je),kt=Math.floor(E.height*je),E.isDataArrayTexture?Jt=an.depth:E.isData3DTexture?Jt=Math.floor(an.depth*je):Jt=1,xe=0,_e=0,Xe=0}nt!==null?(fe=nt.x,He=nt.y,mn=nt.z):(fe=0,He=0,mn=0);let Ge=Tt.convert(O.format),Rn=Tt.convert(O.type),ie;O.isData3DTexture?(dt.setTexture3D(O,0),ie=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(dt.setTexture2DArray(O,0),ie=U.TEXTURE_2D_ARRAY):(dt.setTexture2D(O,0),ie=U.TEXTURE_2D),Y.activeTexture(U.TEXTURE0),Y.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),Y.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Y.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let Un=Y.getParameter(U.UNPACK_ROW_LENGTH),tn=Y.getParameter(U.UNPACK_IMAGE_HEIGHT),Vi=Y.getParameter(U.UNPACK_SKIP_PIXELS),Yn=Y.getParameter(U.UNPACK_SKIP_ROWS),mi=Y.getParameter(U.UNPACK_SKIP_IMAGES);Y.pixelStorei(U.UNPACK_ROW_LENGTH,an.width),Y.pixelStorei(U.UNPACK_IMAGE_HEIGHT,an.height),Y.pixelStorei(U.UNPACK_SKIP_PIXELS,xe),Y.pixelStorei(U.UNPACK_SKIP_ROWS,_e),Y.pixelStorei(U.UNPACK_SKIP_IMAGES,Xe);let hs=E.isDataArrayTexture||E.isData3DTexture,Cs=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let je=ut.get(E),Dn=ut.get(O),ei=ut.get(je.__renderTarget),on=ut.get(Dn.__renderTarget);Y.bindFramebuffer(U.READ_FRAMEBUFFER,ei.__webglFramebuffer),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let An=0;An<Jt;An++)hs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.get(E).__webglTexture,it,Xe+An),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.get(O).__webglTexture,Gt,mn+An)),U.blitFramebuffer(xe,_e,xe+Nt,_e+kt,fe,He,fe+Nt,He+kt,U.DEPTH_BUFFER_BIT,U.NEAREST);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(it!==0||E.isRenderTargetTexture||ut.has(E)){let je=ut.get(E),Dn=ut.get(O);Y.bindFramebuffer(U.READ_FRAMEBUFFER,V),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,Z);for(let ei=0;ei<Jt;ei++)hs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,it,Xe+ei):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,je.__webglTexture,it),Cs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dn.__webglTexture,Gt,mn+ei):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dn.__webglTexture,Gt),it!==0?U.blitFramebuffer(xe,_e,xe+Nt,_e+kt,fe,He,fe+Nt,He+kt,U.COLOR_BUFFER_BIT,U.NEAREST):Cs?U.copyTexSubImage3D(ie,Gt,fe,He,mn+ei,xe,_e,Nt,kt):U.copyTexSubImage2D(ie,Gt,fe,He,xe,_e,Nt,kt);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Cs?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(ie,Gt,fe,He,mn,Nt,kt,Jt,Ge,Rn,an.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(ie,Gt,fe,He,mn,an.width,an.height,Jt,Ge,an.data):U.texSubImage3D(ie,Gt,fe,He,mn,Nt,kt,Jt,Ge,Rn,an):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Gt,fe,He,Nt,kt,Ge,Rn,an.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Gt,fe,He,an.width,an.height,Ge,an.data):U.texSubImage2D(U.TEXTURE_2D,Gt,fe,He,Nt,kt,Ge,Rn,an);Y.pixelStorei(U.UNPACK_ROW_LENGTH,Un),Y.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tn),Y.pixelStorei(U.UNPACK_SKIP_PIXELS,Vi),Y.pixelStorei(U.UNPACK_SKIP_ROWS,Yn),Y.pixelStorei(U.UNPACK_SKIP_IMAGES,mi),Gt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&U.generateMipmap(ie),Y.unbindTexture()},this.initRenderTarget=function(E){ut.get(E).__webglFramebuffer===void 0&&dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?dt.setTextureCube(E,0):E.isData3DTexture?dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?dt.setTexture2DArray(E,0):dt.setTexture2D(E,0),Y.unbindTexture()},this.resetState=function(){K=0,J=0,j=null,Y.reset(),ct.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ze._getUnpackColorSpace()}};var Fa=class i extends me{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new ge(e.color):new ge(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,A=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,c=new Fi,u=new D,h=new D,d=new D,m=new Ne,y=new D(0,0,-1),g=new Ke,p=new D,v=new D,R=new Ke,w=new Ne,b=new Mi(r,o,{samples:l,type:Hi}),S=new Ji({name:A.name!==void 0?A.name:"unspecified",uniforms:Jl.clone(A.uniforms),fragmentShader:A.fragmentShader,vertexShader:A.vertexShader});S.uniforms.tDiffuse.value=b.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=w,this.material=S,this.onBeforeRender=function(x,T,I){let P=this.getReflectionCamera(I);if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(I.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(h,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(h),m.extractRotation(I.matrixWorld),y.set(0,0,-1),y.applyMatrix4(m),y.add(d),v.subVectors(h,y),v.reflect(u).negate(),v.add(h),P.position.copy(p),P.up.set(0,1,0),P.up.applyMatrix4(m),P.up.reflect(u),P.lookAt(v),P.far=I.far,P.updateMatrixWorld(),P.projectionMatrix.copy(I.projectionMatrix),P.projectionMatrix.elements[8]*=-1,P.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(P.projectionMatrix),w.multiply(P.matrixWorldInverse),w.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(u,h),c.applyMatrix4(P.matrixWorldInverse),g.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let z=P.projectionMatrix;P.isOrthographicCamera?(R.x=(Math.sign(g.x)+z.elements[8])/z.elements[0],R.y=(Math.sign(g.y)+z.elements[9])/z.elements[5],R.z=-I.far,R.w=1):(R.x=(Math.sign(g.x)+z.elements[8])/z.elements[0],R.y=(Math.sign(g.y)+z.elements[9])/z.elements[5],R.z=-1,R.w=(1+z.elements[10])/z.elements[14]),g.multiplyScalar(2/g.dot(R)),z.elements[2]=g.x,z.elements[6]=g.y,P.isOrthographicCamera?(z.elements[10]=g.z-a,z.elements[14]=g.w-1):(z.elements[10]=g.z+1-a,z.elements[14]=g.w),n.visible=!1;let N=x.getRenderTarget(),V=x.xr.enabled,Z=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(b),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(T,P),x.xr.enabled=V,x.shadowMap.autoUpdate=Z,x.setRenderTarget(N);let K=I.viewport;K!==void 0&&x.state.viewport(K),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=()=>{super.dispose(),b.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let T=this._reflectionCameras.get(x);return T===void 0&&(T=x.clone(),this._reflectionCameras.set(x,T)),T}}};Fa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Bo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,A=new ln;A.morphTargetsRelative=a;let l=0;for(let c=0;c<i.length;++c){let u=i[c],h=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;A.addGroup(l,m,c),l+=m}}if(e){let c=0,u=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+c);c+=i[h].attributes.position.count}A.setIndex(u)}for(let c in r){let u=Cd(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;A.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){A.morphAttributes=A.morphAttributes||{},A.morphAttributes[c]=[];for(let h=0;h<u;++h){let d=[];for(let y=0;y<o[c].length;++y)d.push(o[c][y][h]);let m=Cd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;A.morphAttributes[c].push(m)}}}return A}function Cd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let c=i[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?fi:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Ui(o,e,n),A=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=A/e;for(let h=0,d=c.count;h<d;h++)for(let m=0;m<e;m++){let y=c.getComponent(h,m);a.setComponent(h+u,m,y)}}else o.set(c.array,A);A+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var Zv=new Float64Array(1),q1=new Int32Array(Zv.buffer);var Ye=88.75,he=25,Ir=[Ye,10.2,he];var Kv={x:.35,z:.8};function Oa(i){return[Ye+i.x*.85,11.2,he+i.z*.85]}function Vt(i,t){return{x:i,z:t}}function vt(i,t){return Vt(i.x+t.x,i.z+t.z)}function pt(i,t){return Vt(i.x-t.x,i.z-t.z)}function gt(i,t){return Vt(i.x*t,i.z*t)}function Ae(i){return Math.hypot(i.x,i.z)}function oe(i){var t=Ae(i);return t>1e-6?Vt(i.x/t,i.z/t):Vt(-1,0)}function ii(i){return Vt(-i.z,i.x)}function Ua(i,t){var e=Math.cos(t),n=Math.sin(t);return Vt(i.x*e-i.z*n,i.x*n+i.z*e)}function en(i,t,e){return i+(t-i)*e}function Lo(i){return i<0?0:i>1?1:i}function ne(i){return i=Lo(i),i*i*(3-2*i)}function ve(i){return Vt(Math.max(49,Math.min(92.6,i.x)),Math.max(1.6,Math.min(48.4,i.z)))}function Td(i){return Vt(Math.max(46,Math.min(93.2,i.x)),Math.max(1,Math.min(49,i.z)))}function No(i,t){return Vt(Ye-t,i)}function jv(i,t){return i==="l"?t:i==="i"?t*t:i==="o"?1-(1-t)*(1-t):i==="r"?(t<.3?t*t/.6:t-.15)/.85:ne(t)}function qn(i){this.k=[{t:0,p:i}]}qn.prototype.to=function(i,t,e){return this.k.push({t:i,p:t,e:e||"io"}),this};qn.prototype.at=function(i){var t=this.k;if(i<=t[0].t)return t[0].p;for(var e=1;e<t.length;e++)if(i<=t[e].t){var n=t[e-1],s=t[e],r=jv(s.e,(i-n.t)/(s.t-n.t||1));return Vt(en(n.p.x,s.p.x,r),en(n.p.z,s.p.z,r))}return t[t.length-1].p};function Xs(i,t){var e=0;return i.forEach(function(n){if(t>n.a&&t<n.b){var s=(t-n.a)/(n.b-n.a);e+=n.h*4*s*(1-s)}}),e}function $v(i,t,e,n){var s=i[1],r=t[1],o=Math.max(0,e-(s+r)/2);return[en(i[0],t[0],n),en(s,r,n)+4*o*n*(1-n),en(i[2],t[2],n)]}function Qh(i){var t=i>>>0;return function(){t=t+1831565813>>>0;var e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function za(i){for(var t=2166136261,e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Pd(i,t,e){var n=Vt(Ye,he),s=No(i.x,i.y),r=No(i.ox,i.oy),o=Ae(pt(s,n)),a=i.q>=3,A=a?-1:1,l=(t*7+(i.q||0))%2?1:-1,c=Math.abs(s.z-he)>.6?s.z>he?1:-1:l,u=o>4?oe(pt(s,n)):oe(Vt(-1,c*.75)),h=ii(u),d=i.m,m=i.f,y=m==="j"&&d!=="turn"&&d!=="fade"&&d!=="post",g=m==="d"||m==="l",p,v,R=null,w=s,b=d==="oop",S=[],x=.25;if(g&&o<2.6&&(w=vt(n,gt(u,2.4))),m==="d"&&(d==="run"||d==="drive"||d==="cut"||d==="roll")&&(w=vt(n,gt(u,6.8))),d==="spot")p=s,v=ve(vt(s,gt(oe(vt(gt(h,l),gt(u,-.55))),8.5))),R=ve(vt(v,gt(oe(pt(n,v)),3.8)));else if(d==="pull")p=ve(vt(s,vt(gt(u,6),gt(h,3*l)))),v=ve(vt(p,gt(h,6*l))),R=ve(vt(v,gt(oe(pt(n,v)),3))),S=[["d",s,.42],["h",s,.1]];else if(d==="step"){p=ve(vt(s,gt(u,1)));var T=ve(pt(s,gt(u,1.6)));v=ve(vt(p,gt(h,6*l))),R=ve(vt(v,gt(oe(pt(n,v)),3))),S=[["d",T,.3],["h",s,.24]]}else d==="drive"||d==="float"?(p=o<14?ve(vt(n,gt(u,21))):ve(vt(s,gt(u,9))),v=ve(vt(p,vt(gt(h,6*l),gt(u,2)))),S=[["d",w,Math.max(.42,Ae(pt(p,w))/20)]]):d==="cut"?(v=ve(vt(n,gt(Ua(u,l*1.25),17))),R=ve(vt(v,gt(Ua(oe(pt(n,v)),-l*1.3),2.6))),p=ve(vt(n,gt(oe(pt(v,n)),7.5))),S=[["h",w,Math.max(.24,Ae(pt(p,w))/17)]]):d==="roll"?(v=ve(vt(n,vt(gt(u,18),gt(h,3*l)))),p=ve(vt(n,gt(oe(pt(v,n)),8))),S=[["h",w,Math.max(.27,Ae(pt(p,w))/17)]]):d==="oop"?(v=ve(vt(n,gt(Ua(u,l*1),18))),R=ve(vt(v,gt(Ua(oe(pt(n,v)),l*1.4),2.5))),w=vt(n,gt(oe(pt(v,n)),2.3)),p=w):d==="run"?(v=ve(vt(s,gt(u,21))),p=m==="j"?s:ve(vt(w,gt(u,6.5))),p!==s&&(S=[["h",w,m==="d"?Math.max(.3,Ae(pt(p,w))/15):.24]])):(p=s,v=ve(vt(s,vt(gt(h,3.5*l),gt(u,-1)))),R=ve(vt(s,gt(h,-1.2*l))),S=d==="turn"?[["h",s,.32],["h",s,.22]]:[["h",ve(vt(s,gt(h,.8*l))),.18],["h",s,.18]]);var I=Ae(pt(r,n)),P=oe(pt(r,n)),G=y?I<15?r:ve(vt(n,gt(P,8.5))):g?I<15?r:ve(vt(n,gt(P,13))):I<15?ve(vt(n,gt(P,17))):r;if(Ae(pt(G,p))<7){var z=pt(G,p);G=ve(vt(p,gt(Ae(z)>.3?oe(z):oe(ii(u)),7.5)))}var N=oe(pt(G,n)),V=ve(vt(n,gt(N,Math.max(24,Ae(pt(G,n))+4))));if(Ae(pt(V,v))<7){var Z=oe(pt(v,V));v=ve(vt(v,gt(Ae(Z)?Z:h,7))),Ae(pt(V,v))<7&&(v=ve(pt(V,gt(h,8*l))))}R&&Ae(pt(R,G))<4&&(R=null);var K=Qh(za("mb"+t+":"+(i.q||0)+":"+(i.c||"")+":"+i.x+":"+i.y)),J=11+6*K(),j=d==="run"||d==="oop"?16.5+1.5*K():11.5+5*K(),ft=K()<.45,_t=K(),St=K()<.5?1:-1,wt=K()<.5,Zt=Ae(pt(G,p)),q=b?Math.min(.85,.55+Zt/100):Math.max(.3,Math.min(.62,.2+Zt/75)),X=b&&m==="d"?4.6:0,H=Math.max(.6,1.35*Ae(pt(V,G))/J),ot=Ae(pt(v,R||p))+(R?Ae(pt(R,p)):0),at=Math.max(.75,(ot-X)/j+(X?.38:0)),Ct=ft&&H>.75?.16:0,Pt=Math.max(x+H+Ct+q,.08+at),Bt=Pt-q,Ht=Bt-H-Ct,ce=Pt-at,te=oe(pt(n,V)),Oe=ii(te),Te=Ht+.25,Pe;if(Te>.35&&_t<.5?(Pe=new qn(ve(vt(V,gt(Oe,St*Math.min(2.6,1.4+Te))))),Pe.k[0].t=-.25,Pe.to(Ht,V,"io")):Te>.35?(Pe=new qn(ve(vt(V,gt(Oe,St*.9)))),Pe.k[0].t=-.25,Pe.to(-.25+Te*.45,ve(vt(V,gt(te,Math.min(1.8,.8+Te*.8)))),"io").to(Ht,V,"io")):(Pe=new qn(V),Pe.k[0].t=-.25,Pe.to(Ht,V)),Ct){var Le=Vt(en(V.x,G.x,.45),en(V.z,G.z,.45));Pe.to(Ht+H*.45,Le,"io").to(Ht+H*.45+Ct,Le,"l").to(Bt,G,"io")}else Pe.to(Bt,G,"io");var Xt=ve(vt(G,gt(oe(pt(G,V)),1.6))),de=pt(n,p),Ve=Math.max(.1,Ae(de)),Qt=Math.max(0,Math.min(1,((Xt.x-p.x)*de.x+(Xt.z-p.z)*de.z)/(Ve*Ve))),zt=vt(p,gt(de,Qt)),U=Ae(pt(Xt,zt));U<4.5&&(Xt=ve(vt(zt,gt(U>.05?oe(pt(Xt,zt)):ii(oe(de)),4.5)))),Pe.to(Bt+.6,Xt,"o");var ee=R||p,re=ce+.25,k;if(re>.3&&d==="run")k=new qn(ve(vt(v,gt(oe(pt(v,p)),Math.min(14,.8*j*re))))),k.k[0].t=-.25,k.to(ce,v,"l");else if(re>.3){var Y=ii(oe(pt(n,v))),lt=oe(pt(ee,v)),ut=Y.x*lt.x+Y.z*lt.z,dt=Math.abs(ut)>.2?ut>0?1:-1:St;k=new qn(ve(vt(v,gt(Y,dt*Math.min(3.6,2.4*re))))),k.k[0].t=-.25,k.to(ce,v,"io")}else k=new qn(v),k.k[0].t=-.25,k.to(ce,v);var M=wt?"r":"io";if(X){var _=vt(p,gt(oe(pt(R||v,p)),X));R&&k.to(ce+(at-.38)*Ae(pt(v,R))/Math.max(.1,ot-X),R,"io"),k.to(Pt-.38,_,"l").to(Pt,p,"o")}else if(R){var F=ce+at*Ae(pt(v,R))/Math.max(.1,ot);k.to(F,R,"io").to(Pt,p,d==="cut"||d==="oop"?d==="oop"?"r":M:"io")}else k.to(Pt,p,d==="run"?"l":d==="oop"?"r":d==="cut"||d==="roll"?M:"io");var et=[],rt=[],mt=[],ht={},Q=Pt;mt.push({a:-.3,b:Bt,k:"drib",w:"P"});var $=m==="d"&&b?Oa(oe(pt(p,n))):null,xt=b?$||[p.x,10.7,p.z]:{w:"S",t:Pt};b&&et.push(m==="d"?{a:Pt-.38,b:Pt+.42,h:1}:{a:Pt-.3,b:Pt+.32,h:3.1}),mt.push({a:Bt,b:Pt,k:"air",p:{w:"P",t:Bt},q:xt,h:b?15:4.8+Zt*.04,pass:1}),S.forEach(function(wn){var ri=Q,Fn=wn[0]==="d"&&m!=="d"&&(d==="drive"||d==="float")?20/(13+5*K()):1;Q+=wn[2]*Fn,k.to(Q,wn[1],m==="d"&&!b?"l":wn[0]==="d"?"io":"o"),mt.push({a:ri,b:Q,k:wn[0]==="d"?"drib":"hold",w:"S"})});var Lt,L,At,yt=12;if(g){if(b)mt.push({a:Pt,b:Pt+.04,k:"hold",w:"S"}),m==="d"&&k.to(Pt+.42,vt(p,gt(oe(pt(n,p)),.7)),"o");else{var Tt=vt(n,gt(oe(pt(w,n)),m==="d"?1.3:2.1));i.fl.indexOf("r")>=0&&(Tt=vt(n,gt(Ua(oe(pt(w,n)),-l*1.9),2.2))),m==="d"?(k.to(Q+.4,Tt,"l"),et.push({a:Q+.02,b:Q+.82,h:1}),mt.push({a:Q,b:Q+.4,k:"hold",w:"S"}),Q+=.4):(k.to(Q+.26,Tt,"o"),et.push({a:Q-.02,b:Q+.54,h:2.4}),mt.push({a:Q,b:Q+.24,k:"hold",w:"S"}),Q+=.24)}var ct=k.at(Q);if(At=Q,m==="d"){$||($=Oa(oe(pt(ct,n)))),L=$;var Ut=[Ye+($[0]-Ye)*.33,10.55,he+($[2]-he)*.33];mt.push({a:Q,b:Q+.06,k:"line",p:$,q:Ut}),mt.push({a:Q+.06,b:Q+.15,k:"line",p:Ut,q:[Ye,9.6,he]}),Lt=Q+.15,ht.dunk=Lt}else mt.push({a:Q,b:Q+.3,k:"air",p:{w:"S",t:Q,y:4.9+Xs(et,Q)+3.9},q:Ir,h:12}),Lt=Q+.3;rt.push({a:Lt-.32,b:Lt+.18,h:1.5})}else{var le=d==="spot"?.16:d==="run"?.06:.04;mt.push({a:Q,b:Q+le+.14,k:"hold",w:"S"}),Q+=le;var Mt=m==="h"?1.1:m==="f"?1:1.7;et.push({a:Q,b:Q+.46,h:Mt}),Q+=.14,At=Q,i.fl.indexOf("f")>=0&&k.to(Q+.36,ve(vt(k.at(Q),gt(oe(pt(k.at(Q),n)),1.6))),"o");var Kt=k.at(Q),Wt=Ae(pt(Kt,n)),lt=m==="h"?.5:m==="f"?.62:.42+Wt*.016;if(yt=m==="f"?13.5+Wt*.1:m==="h"?12.6+Wt*.12:11.6+Wt*.22,L=[Kt.x,9.2+Mt*.9,Kt.z],i.fl.indexOf("b")>=0){var Ot=[89.85,11.3,he+Math.max(-1.3,Math.min(1.3,(Kt.z-he)*.08))];mt.push({a:Q,b:Q+lt*.86,k:"air",p:L,q:Ot,h:yt}),mt.push({a:Q+lt*.86,b:Q+lt,k:"line",p:Ot,q:Ir}),ht.bank=Q+lt*.86}else mt.push({a:Q,b:Q+lt,k:"air",p:L,q:Ir,h:yt,shot:1});Lt=Q+lt,rt.push({a:At+.05,b:At+.5,h:1.3})}mt.push({a:Lt,b:Lt+2.2,k:"fall",p:[Ye,9.6,he],dx:-(1.6+t%3*.6),dz:l*.7}),ht.make=Lt;var be=e==="a"?i.a:i.h,$e=e==="a"?i.h:i.a,En=i.q>=4&&i.s<=120&&Math.abs(be-$e)<=6||i.q>=5,si=i.q>=4&&be-i.p<=$e&&be>=$e,Ii=m==="d"||b||En||si?1:i.p===3?.45:.12,wi={p:i,i:t,left:a,cz:A,PA:Pe,SC:k,J:et,JD:rt,B:mt,ev:ht,tP:Bt,tC:Pt,tR:At,tD:Ht,tS:ce,O:G,C:p,S:s,F:w,sP:V,sS:v,pre:R,kick:y,I:Ii,ap:yt,dur:Lt+.9,dkT:$,lob:b};return wi.bp=t_(wi),wi}function t_(i){var t=[i.sP,i.O,i.sS,i.C,i.S,i.F];i.pre&&t.push(i.pre);for(var e=Math.min.apply(null,t.map(function(v){return v.x})),n=t.map(function(v){return v.z}).concat([he-5,he+5]),s=Math.min.apply(null,n),r=Math.max.apply(null,n),o=(s+r)/2,a=10.5,A,l,c=13.5,u=0;u<6&&(A=Math.max(12,e-c),l=0,t.concat([Vt(Ye,he)]).forEach(function(v){l=Math.max(l,Math.abs(Math.atan2(v.z-o,v.x-A)))}),!(l<.72));u++)c+=3.5;l=l*1.12+.09;var h=[[90.5,13.6],[(i.S.x+Ye)/2,i.ap+.8]],d=Math.atan2(-a,e-A),m=-9;h.forEach(function(v){m=Math.max(m,Math.atan2(v[1]-a,v[0]-A))});var y=(d+m)/2,g=(m-d)/2*1.1+.03,p=Math.max(.42,Math.min(1.5,Math.min(.32/Math.tan(g),.5/Math.tan(l))));return{px:A,py:a,pz:o,tx:A+30,ty:a+30*Math.tan(y),tz:o,k:p,cy:.5}}function Rd(i,t){return t==="P"?i.PA:t==="S"?i.SC:t==="O"?i.OB:t==="X"?i.XA:i.SC}function ic(i,t,e){if(Array.isArray(t))return t;var n=Rd(i,t.w),s=n.at(t.t),r=t.y!=null?t.y:4.9+(t.w==="S"?Xs(i.J,t.t):0);return[s.x+e.x,r,s.z+e.z]}function Ar(i,t,e){e=e||Kv;for(var n=i.B,s=n[0],r=0;r<n.length&&t>=n[r].a;r++)s=n[r];var o=Lo((t-s.a)/(s.b-s.a||1));if(s.k==="drib"||s.k==="hold"){var a=Rd(i,s.w),A=a.at(t),l=s.w==="S"?Xs(i.J,t):0;if(s.k==="hold")return[A.x+e.x,4.9+l,A.z+e.z];var c=Math.abs(Math.sin(Math.PI*(t-s.a)/.34));return[A.x+e.x*1.4,.45+3.4*c,A.z+e.z*1.4]}if(s.k==="air")return $v(ic(i,s.p,e),ic(i,s.q,e),s.h,o);if(s.k==="line"){var u=ic(i,s.p,e),h=ic(i,s.q,e);return[en(u[0],h[0],o),en(u[1],h[1],o),en(u[2],h[2],o)]}var d=t-s.a,m=32,y=s.p[1],g=Math.sqrt(2*y/m),p,v=Math.sqrt(2*2.2/m)*2,R=Math.sqrt(2*.6/m)*2;if(d<g)p=y-.5*m*d*d;else if(d<g+v){var w=d-g;p=Math.max(0,Math.sqrt(2*m*2.2)*w-.5*m*w*w)}else if(d<g+v+R){var b=d-g-v;p=Math.max(0,Math.sqrt(2*m*.6)*b-.5*m*b*b)}else p=0;var S=Lo(d/1.6);return[s.p[0]+s.dx*ne(S),p+.38,s.p[2]+s.dz*ne(S)]}function qh(i,t){var e=Vt(Ye,he),n=i.p.f==="d"||i.p.f==="l",s=i.SC.at(Math.max(-.25,t-(n?.34:.2))),r=i.SC.at(t),o=4.2,a=(i.i%2?1:-1)*(i.left?-1:1);!n&&t>i.tC&&(o=en(4.2,2.7,ne((t-i.tC)/Math.max(.2,i.tR-i.tC))));var A=oe(pt(e,s)),l=vt(vt(s,gt(A,o)),gt(ii(A),1.1*a));if(i.kick){var c=i.PA.at(t),u=Vt(en(r.x,c.x,.55)+1.5,en(r.z,c.z,.55)),h=t<i.tP?ne((t-(i.tP-.85))/.6):1-ne((t-i.tP)/Math.max(.25,(i.tR-i.tP)*.8));l=Vt(en(l.x,u.x,.85*h),en(l.z,u.z,.85*h))}var d=pt(l,r);return Ae(d)<2.6&&(l=vt(r,gt(Ae(d)>.01?oe(d):ii(oe(pt(e,r))),2.6))),Td(l)}function Dd(i,t){var e=Vt(Ye,he),n=i.PA.at(Math.max(-.25,t-.14)),s=oe(pt(e,n)),r=vt(vt(n,gt(s,3.4)),gt(ii(s),-1*(i.i%2?1:-1)*(i.left?-1:1)));if(t>i.tP){var o=i.SC.at(t),a=.4*ne((t-i.tP)/.7);r=Vt(en(r.x,(n.x+o.x)/2,a),en(r.z,(n.z+o.z)/2,a))}var A=i.PA.at(t),l=pt(r,A);Ae(l)<2.4&&(r=vt(A,gt(Ae(l)>.01?oe(l):Vt(1,0),2.4)));var c=i.SC.at(t),u=pt(r,c);Ae(u)<2.6&&(r=vt(c,gt(Ae(u)>.01?oe(u):Vt(0,1),2.6)));var h=qh(i,t),d=pt(r,h);return Ae(d)<3&&(r=vt(h,gt(Ae(d)>.01?oe(d):Vt(0,1),3))),Td(r)}var Br=94-Ye,pn=i=>Vt(Math.max(1.8,Math.min(92.2,i.x)),Math.max(1.8,Math.min(48.2,i.z)));function Yh(i,t,e){this.t0=i,this.dt=t,this.p=e}Yh.prototype.at=function(i){let t=(i-this.t0)/this.dt,e=this.p.length;if(t<=0)return this.p[0];if(t>=e-1)return this.p[e-1];let n=Math.floor(t),s=t-n,r=this.p[n],o=this.p[n+1];return Vt(en(r.x,o.x,s),en(r.z,o.z,s))};function sc(i,t,e,n,s,r,o){let a=.03333333333333333,A=Math.max(2,Math.ceil((t-i)/a)+1),l=[],c=e,u=Vt(0,0);for(let h=0;h<A;h++){let d=i+h*a;l.push(c);let m=n(d),y=pt(m,c),g=Ae(y),p=typeof s=="function"?s(d):s,v=g>.001?gt(y,Math.min(p,g*2.4)/g):Vt(0,0),R=pt(v,u),w=Ae(R),b=r*a;if(w>b&&(R=gt(R,b/w)),u=vt(u,R),c=vt(c,gt(u,a)),o)for(let S of o(d+a)){let x=pt(c,S),T=Ae(x);T<2.6&&(c=vt(S,gt(T>.001?gt(x,1/T):Vt(0,1),2.6)))}c=pn(c)}return new Yh(i,a,l)}function Id(i,t,e,n,s,r,o,a){let A=.03333333333333333,l=Math.max(2,Math.ceil((t-i)/A)+1),c=e.length,u=e.map(()=>[]),h=e.slice(),d=e.map(()=>Vt(0,0));for(let m=0;m<l;m++){let y=i+m*A;for(let v=0;v<c;v++)u[v].push(h[v]);let g=n(y);for(let v=0;v<c;v++){let R=pt(g[v]||h[v],h[v]),w=Ae(R),b=s[v]||16,S=w>.001?gt(R,Math.min(b,w*2.4)/w):Vt(0,0),x=pt(S,d[v]),T=Ae(x),I=r*A;T>I&&(x=gt(x,I/T)),d[v]=vt(d[v],x),h[v]=vt(h[v],gt(d[v],A))}let p=o?o(y+A):[];for(let v=0;v<2;v++)for(let R=0;R<c;R++){for(let w=0;w<c;w++)if(w!==R){let b=pt(h[R],h[w]),S=Ae(b);if(S<a){let x=gt(S>.001?gt(b,1/S):Vt(R<w?-1:1,0),(a-S)/2);h[R]=vt(h[R],x),h[w]=pt(h[w],x)}}for(let w of p){let b=pt(h[R],w),S=Ae(b);S<2.8&&(h[R]=vt(w,gt(S>.001?gt(b,1/S):Vt(0,1),2.8)))}h[R]=pn(h[R])}}return u.map(m=>new Yh(i,A,m))}function rc(i,t,e){let n=i.map(s=>Vt(s.x,s.z));for(let s=0;s<12;s++)for(let r=0;r<n.length;r++){for(let[o,a]of t){let A=pt(n[r],o),l=Ae(A);l<a&&(n[r]=vt(o,gt(l>.001?gt(A,1/l):Vt(1,0),a)))}for(let o=0;o<n.length;o++)if(o!==r){let a=pt(n[r],n[o]),A=Ae(a);if(A<e){let l=gt(A>.001?gt(a,1/A):Vt(0,1),(e-A)/2);n[r]=vt(n[r],l),n[o]=pt(n[o],l)}}n[r]=pn(n[r])}return n}function n_(i,t,e,n,s){for(let r=0;r<4;r++){let o=null,a=1e9;for(let v=e;v<=n;v+=.04){let R=Ae(pt(i.at(v),t.at(v)));R<a&&(a=R,o=v)}if(o==null||a>=s||o<=i.k[0].t+.05)return;let A=i.at(o-.05),l=i.at(o+.05),c=pt(l,A),u=t.at(o),h=i.at(o),d=Ae(c)>.001?ii(oe(c)):oe(pt(h,u));(h.x-u.x)*d.x+(h.z-u.z)*d.z<0&&(d=gt(d,-1));let m=pn(vt(h,gt(d,s-a+.4))),y=i.k.findIndex(v=>v.t>o);if(y<1||Math.abs(i.k[y-1].t-o)<.08||Math.abs(i.k[y].t-o)<.08)return;let g=i.k[y].e||"io",p=g==="r"?["r","l"]:g==="io"?["i","o"]:g==="i"?["i","l"]:g==="o"?["l","o"]:["l","l"];i.k.splice(y,0,{t:o,p:m,e:p[0]}),i.k[y+1].e=p[1]}}function Bd(i,t,e){let n=Vt(Ye,he),s=Vt(Br,he),r=No(i.x,i.y),o=Ae(pt(r,n)),a=i.q>=3,A=a?-1:1,l=Qh(za("mb2:"+t+":"+(i.q||0)+":"+i.s+":"+i.x+":"+i.y+":"+(i.id||""))),c=l()<.5?1:-1,u=Math.abs(r.z-he)>.6?r.z>he?1:-1:c,h=o>4?oe(pt(r,n)):oe(Vt(-1,u*.75)),d=ii(h),m=i.m,y=i.f,g=i.fl||"",p=y==="d"||y==="l",v=i.tr,R=!!i.pa,w=R&&(!!i.oop||m==="oop"),b=r.x>Ye-12&&Math.abs(r.z-he)>17,S=b?Vt(-1,0):h,x=16+2.5*l(),T=19+2.5*l(),I=r,P,G=[];p?w?(I=vt(n,gt(h,2.3)),P=I):(I=y==="d"?vt(n,gt(h,6.8)):o<2.6?vt(n,gt(h,2.4)):r,P=ve(vt(I,gt(h,y==="d"?6.5:5.5))),G=[["h",I,y==="d"?Math.max(.3,Ae(pt(P,I))/15):Math.max(.3,Ae(pt(P,I))/10)]]):m==="step"?(P=ve(vt(r,gt(S,1))),G=[["d",ve(pt(r,gt(S,1.6))),.3],["h",r,.24]]):m==="turn"?(P=r,G=[["h",r,.32],["h",r,.22]]):m==="fade"||m==="post"?(P=r,G=[["h",ve(vt(r,gt(d,.8*c))),.18],["h",r,.18]]):y==="f"||y==="h"||m==="float"?(P=ve(vt(r,gt(h,7.5))),G=[["d",r,.4]]):m==="spot"&&R?P=r:(P=ve(vt(r,gt(S,R?5.5:4.5))),G=[["d",r,R?.42:.32],["h",r,.1]]);let z=[],N=[],V=[],Z={},K=y==="d"&&w?Oa(oe(pt(P,n))):null,J,j,ft=null,_t=null,St,wt,Zt,q=null,X=null,H,ot=null,at=R?"P":"S",Ct=null,Pt=null,Bt=null,Ht=null,ce=null,te=0,Oe=-.25,Te=null,Pe=!1,Le=!v&&r.x<46;if(Le){let M=r.z>he?1:-1;if(P=pn(Vt(r.x-5,r.z-M*1.5)),G=[["d",r,.36],["h",r,.1]],R)Ct=pn(Vt(Math.max(6,r.x-21),he-M*(6+5*l()))),te=Ae(pt(P,Ct)),St=.2,wt=St+Math.max(.35,Math.min(.62,te/45)),Zt=-.25,Pe=!0,J=new qn(pn(vt(Ct,Vt(-1.5,M*.8)))),J.k[0].t=-.25,J.to(St,Ct,"io").to(St+.6,pn(vt(Ct,Vt(2,0))),"o"),j=new qn(pn(vt(P,Vt(-7,M*3)))),j.k[0].t=-.25,j.to(wt,P,"r"),z.push({a:-.3,b:St,k:"hold",w:"P"}),z.push({a:St,b:wt,k:"air",p:{w:"P",t:St},q:{w:"S",t:wt},h:5.2,pass:1});else{let _=pn(Vt(r.x-17,r.z-M*2));j=new qn(_),j.k[0].t=-.25,wt=-.25+Ae(pt(P,_))/15,j.to(wt,P,"l"),St=wt,Zt=-.25,J=j,z.push({a:-.3,b:wt,k:"drib",w:"S"})}}else if(v){let M=v.k==="st",_=l()<.5?1:-1;ot=v.r||at,ot==="P"&&!R&&(ot="S");let F=Math.abs(P.z-he)>3?P.z>he?1:-1:-_,et,rt=null,mt=M&&v.tk==="pass";M?(et=v.g?pn(Vt(Math.min(46,Br+Math.max(2,v.g[1])),50-v.g[0])):Vt(27+8*l(),he+_*(4+9*l())),mt?(H=-1.2,q=-.3,rt=q-.34,X=-.1):(H=-1.25,q=-.3,X=-.02)):(et=Vt(Br+3.5+3*l(),he+_*(2+4*l())),H=-.6,q=H,X=-.18),Bt=M?pn(vt(et,mt?Vt(2.8,_*.6):vt(gt(oe(pt(s,et)),2.2),Vt(.6,_*1.8)))):et;let ht=pn(M?Vt(et.x+7+5*l(),he-_*(8+6*l())):Vt(Br+15+4*l(),he-_*(9+5*l()))),Q=pn(M?Vt(et.x+4+6*l(),he+F*(9+7*l())):Vt(Br+10+6*l(),he+F*(10+6*l()))),[$,xt]=rc([ht,Q],[[et,10],[s,6]],10),Lt=q+.22,L=x+2,At=null;M&&(At=pn(mt?Vt(Math.min(46,et.x+9),en(et.z,he,.6)+(l()-.5)*6):vt(et,Vt(7.5,-_*2)))),mt&&Ae(pt(At,et))<8&&(At=pn(vt(et,gt(oe(pt(At,et)),8))));let yt=mt?oe(pt(et,At)):null,Tt=mt?ii(yt):null,ct=Kt=>{let Wt=At?Vt(en(At.x,et.x,ne((Kt-H)/(q-H))),en(At.z,et.z,ne((Kt-H)/(q-H)))):et;return vt(Wt,gt(oe(pt(s,Wt)),en(3.4,1.6,ne((Kt-(q-.3))/.3))))},Ut=()=>{if(mt){let Wt=pn(vt(et,vt(gt(Tt,4.2*(l()<.5?1:-1)),gt(yt,1.2)))),Ot=new qn(Wt);return Ot.k[0].t=H-.1,Ot.to(q-.42,pn(vt(Wt,gt(yt,-.6))),"io").to(q,et,"r").to(X,Bt,"o"),Ot}let Kt=new qn(ct(H));return Kt.k[0].t=H-.1,M?Kt.to(q-.3,ct(q-.3),"l").to(q,ct(q),"io").to(X,Bt,"o"):Kt.to(X,et,"l"),Kt},le=null,Mt=null;if(ot!==at){le=X+.24;let Kt=at==="P"?$:xt;Pt=pn(Vt(Math.max(Kt.x,Bt.x+13),en(Kt.z,he,.35)));let Wt=(le+.45-Lt)*T;Ae(pt(Pt,Kt))>Wt&&(Pt=vt(Kt,gt(oe(pt(Pt,Kt)),Wt))),Mt=le+Math.max(.34,Math.min(.6,Ae(pt(Pt,Bt))/42)),Zt=Mt}else Pt=Bt,Zt=X;if(at==="P"){Ct=w?ve(Vt(Ye-24-4*l(),he-F*(5+5*l()))):p?ve(Vt(Ye-21-4*l(),he-F*(2+4*l()))):ve(Vt(Math.min(Ye-20,P.x-7),he-F*(4+6*l()))),Ae(pt(Ct,P))<8&&(Ct=ve(vt(P,gt(oe(pt(Ct,P)),8)))),te=Ae(pt(Ct,P));let Kt=w?Math.min(.85,.55+te/100):Math.max(.3,Math.min(.62,.2+te/75)),Wt=ot==="S"?Bt:xt,Ot=ot==="S"?le+.12:Lt,be=pn(Vt(Math.max(Wt.x+6,P.x-(w?20:16)),he+F*(w?13:15))),$e=w&&y==="d"?4.6:0,En=$e?.38:0,si=Ae(pt(be,Wt)),Ii=Ae(pt(P,be)),wi=(si/.85+Ii-$e)/T+En,wn=Ae(pt(Ct,Pt))/(.85*L);Ot+wi>Zt+wn+Kt&&(wn=Math.min(Ae(pt(Ct,Pt))/9,Ot+wi-Kt-Zt));let ri=Math.max(0,Ot+En+(si/.85+Ii-$e)/21-Kt-Zt-wn),Fn=null;if(ri>.05){let cs=Ae(pt(Ct,Pt)),mr=cs/(.85*Math.max(.2,wn)),De=Math.min(4,cs*.5),Es=Zt+(cs-De)/(.85*mr);Fn=[Es,vt(Pt,gt(oe(pt(Ct,Pt)),cs-De)),Es+2*De/mr]}St=Math.max(Zt+wn+ri,Fn?Fn[2]+.1:-1e9),wt=St+Kt;let Si=Math.max(Ot,wt-wi),pr=ot==="S"?null:xt;j=ot==="S"?Ut():new qn(pr),ot!=="S"?(j.k[0].t=H-.1,j.to(Si,xt,"io")):j.to(Math.max(X+.1,Si),Bt,"l");let Qs=(si/.85+Ii-$e)/Math.max(.2,wt-En-Si),Gi=Si+si/(.85*Qs);$e?j.to(Gi,be,"r").to(wt-En,vt(P,gt(oe(pt(be,P)),$e)),"l").to(wt,P,"o"):j.to(Gi,be,"r").to(wt,P,"l"),ot==="P"?J=Ut():(J=new qn($),J.k[0].t=H-.1,J.to(Lt,$,"io").to(Zt,Pt,"io")),Fn?J.to(Fn[0],Fn[1],"r").to(Fn[2],Ct,"o").to(St,ve(vt(Ct,gt(oe(pt(Ct,Pt)),Math.min(2,(St-Fn[2])*1.2)))),"io"):J.to(St,Ct,"r"),J.to(St+.6,ve(vt(J.k[J.k.length-1].p,gt(oe(pt(Ct,Pt)),1.6))),"o"),n_(j,J,j.k[0].t+.1,wt-.3,3.4),Oe=Si}else{j=ot==="S"?Ut():new qn(xt),ot!=="S"&&(j.k[0].t=H-.1,j.to(Lt,xt,"io").to(Zt,Pt,"io"));let Kt=pn(Vt(en(Pt.x,P.x,.5),en(Pt.z,P.z,.8)));wt=Zt+(Ae(pt(Kt,Pt))+Ae(pt(P,Kt)))/L,j.to(en(Zt,wt,Ae(pt(Kt,Pt))/Math.max(.1,Ae(pt(Kt,Pt))+Ae(pt(P,Kt)))),Kt,"l").to(wt,P,"l"),St=wt,J=j,Oe=Zt}ot==="X"&&(_t={pre:Ut(),tEnd:le+.2}),mt?(z.push({a:H-.1,b:rt,k:"drib",w:"O"}),z.push({a:rt,b:q,k:"air",p:{w:"O",t:rt},q:{w:ot,t:q},h:5.6,pass:1}),z.push({a:q,b:X,k:"hold",w:ot})):M?(z.push({a:H-.1,b:q,k:"drib",w:"O"}),z.push({a:q,b:X,k:"air",p:{w:"O",t:q,y:2.4},q:{w:ot,t:X,y:3.4},h:3.6,poke:1})):z.push({a:H-.1,b:X,k:"hold",w:ot}),ot!==at&&(z.push({a:X,b:le,k:"hold",w:ot}),z.push({a:le,b:Mt,k:"air",p:{w:ot,t:le},q:{w:at,t:Mt},h:7,pass:1})),z.push({a:Zt,b:at==="P"?St:wt,k:"drib",w:at}),Te={steal:M,ic:mt,tPass:rt,G:et,Gc:Bt,Go:At,Ppre:$,Spre:xt,react:Lt,sG:_,sL:F,tThrow:le,tO:Mt}}else{let M=m==="turn"||m==="fade"||m==="post",_=oe(vt(h,Vt(-.6,0))),F=M?ve(vt(r,gt(h,5.5))):p||y==="f"||y==="h"?ve(vt(n,gt(_,23))):ve(vt(r,vt(gt(S,8),gt(d,2.4*c)))),et=gt(ii(oe(pt(n,F))),M?.5:1.25);j=new qn(vt(F,gt(et,.4))),j.k[0].t=-.25;let rt=-.25,mt=2+Math.floor(l()*2);for(let ht=0;ht<mt;ht++)rt+=.36+.14*l(),j.to(rt,vt(F,gt(et,(ht%2?1:-1)*(.6+.5*l()))),"io");if(Ht=rt,M)wt=rt+1.2,j.to(wt,P,"io"),ce=[-.3,wt+(m==="turn"?.3:.1)];else{let ht=vt(j.at(rt),gt(ii(oe(pt(n,F))),c*1.6));j.to(rt+.22,ht,"io"),wt=rt+.22+Math.max(.3,Ae(pt(P,ht))/(p?x*.95:15)),j.to(wt,P,p?"r":"io")}St=wt,Zt=-.25,J=j,z.push({a:-.3,b:wt,k:"drib",w:"S"})}if(at==="P"&&v){let M=w?K||[P.x,10.7,P.z]:{w:"S",t:wt};w&&N.push(y==="d"?{a:wt-.38,b:wt+.42,h:1}:{a:wt-.3,b:wt+.32,h:3.1}),z.push({a:St,b:wt,k:"air",p:{w:"P",t:St},q:M,h:w?15:4.8+te*.04,pass:1})}let Xt=wt;G.forEach(M=>{let _=Xt;Xt+=M[2],j.to(Xt,M[1],y==="d"&&!w?"l":M[0]==="d"?"io":"o"),z.push({a:_,b:Xt,k:M[0]==="d"?"drib":"hold",w:"S"})});let de,Ve,Qt,zt=12;if(p){if(w)z.push({a:wt,b:wt+.04,k:"hold",w:"S"}),y==="d"&&j.to(wt+.42,vt(P,gt(oe(pt(n,P)),.7)),"o");else{let _=vt(n,gt(oe(pt(I,n)),y==="d"?1.3:2.1));g.indexOf("r")>=0&&(_=vt(n,gt(oe(Vt(pt(I,n).x*Math.cos(-c*1.9)-pt(I,n).z*Math.sin(-c*1.9),pt(I,n).x*Math.sin(-c*1.9)+pt(I,n).z*Math.cos(-c*1.9))),2.2))),y==="d"?(j.to(Xt+.4,_,"l"),N.push({a:Xt+.02,b:Xt+.82,h:1}),z.push({a:Xt,b:Xt+.4,k:"hold",w:"S"}),Xt+=.4):(j.to(Xt+.26,_,"o"),N.push({a:Xt-.02,b:Xt+.54,h:2.4}),z.push({a:Xt,b:Xt+.24,k:"hold",w:"S"}),Xt+=.24)}let M=j.at(Xt);if(Qt=Xt,y==="d"){K||(K=Oa(oe(pt(M,n)))),Ve=K;let _=[Ye+(K[0]-Ye)*.33,10.55,he+(K[2]-he)*.33];z.push({a:Xt,b:Xt+.06,k:"line",p:K,q:_}),z.push({a:Xt+.06,b:Xt+.15,k:"line",p:_,q:[Ye,9.6,he]}),de=Xt+.15,Z.dunk=de}else z.push({a:Xt,b:Xt+.3,k:"air",p:{w:"S",t:Xt,y:4.9+Xs(N,Xt)+3.9},q:Ir,h:12}),de=Xt+.3;V.push({a:de-.32,b:de+.18,h:1.5})}else{let M=m==="spot"?.16:.05;z.push({a:Xt,b:Xt+M+.14,k:"hold",w:"S"}),Xt+=M;let _=y==="h"?1.1:y==="f"?1:1.7;N.push({a:Xt,b:Xt+.46,h:_}),Xt+=.14,Qt=Xt,g.indexOf("f")>=0&&j.to(Xt+.36,ve(vt(j.at(Xt),gt(oe(pt(j.at(Xt),n)),1.6))),"o");let F=j.at(Xt),et=Ae(pt(F,n)),rt=y==="h"?.5:y==="f"?.62:.42+et*.016;if(zt=y==="f"?13.5+et*.1:y==="h"?12.6+et*.12:11.6+et*.22,Ve=[F.x,9.2+_*.9,F.z],g.indexOf("b")>=0){let mt=[89.85,11.3,he+Math.max(-1.3,Math.min(1.3,(F.z-he)*.08))];z.push({a:Xt,b:Xt+rt*.86,k:"air",p:Ve,q:mt,h:zt}),z.push({a:Xt+rt*.86,b:Xt+rt,k:"line",p:mt,q:Ir}),Z.bank=Xt+rt*.86}else z.push({a:Xt,b:Xt+rt,k:"air",p:Ve,q:Ir,h:zt,shot:1});de=Xt+rt,V.push({a:Qt+.05,b:Qt+.5,h:1.3})}z.push({a:de,b:de+2.2,k:"fall",p:[Ye,9.6,he],dx:-(1.6+t%3*.6),dz:c*.7}),Z.make=de;let U=e==="a"?i.a:i.h,ee=e==="a"?i.h:i.a,re=i.q>=4&&i.s<=120&&Math.abs(U-ee)<=6||i.q>=5,k=i.q>=4&&U-i.p<=ee&&U>=ee,Y=y==="d"||w||re||k||i.bz?1:i.p===3?.6:.35,lt=de+.9,ut=v?H-.05:-.25,dt={p:i,i:t,left:a,cz:A,PA:J,SC:j,J:N,JD:V,B:z,ev:Z,tP:St,tC:wt,tR:Qt,tD:v?Zt:Le?-.3:Ht,tS:Oe,O:Ct||P,C:P,S:r,F:I,sP:Pt||P,sS:j.at(ut),pre:null,kick:!1,pHold:Pe,heave:Le,I:Y,ap:zt,dur:lt,t0:ut,tH:Zt,tSt:q,tG:X,H0:ot,CH:at,solo:!R,tr:!!v,tAt:Ht,bk:ce,v2:1,lob:w,dkT:K};if(v){let M=Te,_=lt+.3,F=ht=>{for(let Q of z)if(ht>=Q.a&&ht<Q.b&&(Q.k==="drib"||Q.k==="hold"))return Lr(dt,Q.w).at(ht);return j.at(ht)};if(_t){let ht=_t.pre,Q=_t.tEnd,$=sc(Q,_,ht.at(Q),xt=>{let Lt=F(xt);return pn(Vt(Lt.x-13,en(Lt.z,he,.5)+M.sG*6))},15.5,22,xt=>[j.at(xt),J.at(xt)]);dt.XA={at:xt=>xt<=Q?ht.at(xt):$.at(xt)}}if(M.steal){let ht=new qn(M.ic?pn(vt(M.Go,Vt(3.5,0))):M.Go);ht.k[0].t=H-.1,M.ic?ht.to(M.tPass,M.Go,"io"):ht.to(q,M.G,"l");let Q=ht.at(q),$=sc(q,_,Q,xt=>xt<q+.4?Q:vt(F(xt-.25),gt(oe(pt(n,F(xt-.25))),2.8)),17.5,24,xt=>[j.at(xt),J.at(xt),...dt.XA?[dt.XA.at(xt)]:[]]);dt.OB={at:xt=>xt<=q?ht.at(xt):$.at(xt)}}let et=pn(vt(ot==="S"?vt(M.G,Vt(5,M.sL*9)):M.Spre,gt(oe(pt(ot==="S"?vt(M.G,Vt(5,M.sL*9)):M.Spre,s)),3.4)));M.ds0=et;let rt=ht=>{if(ht<M.react+.12)return et;let Q=j.at(ht),$=Ae(pt(n,Q));return vt(Q,gt(oe(pt(n,Q)),Math.min(4.6,Math.max(2.4,$*.22))))},mt=ht=>{let Q=[J.at(ht)];return dt.OB&&Q.push(dt.OB.at(ht)),dt.XA&&Q.push(dt.XA.at(ht)),Q};if(dt.DS=sc(H-.1,_,et,rt,ht=>ht<Qt-.2?18.5:12,26,ht=>[j.at(ht),...mt(ht)]),R){let ht=pn(vt(M.Ppre,gt(oe(pt(M.Ppre,s)),3.4))),Q=$=>{if($<M.react+.18)return ht;let xt=J.at($),Lt=vt(xt,gt(oe(pt(n,xt)),3.4));return $>St&&(Lt=Vt(en(Lt.x,(xt.x+j.at($).x)/2,.4),en(Lt.z,(xt.z+j.at($).z)/2,.4))),Lt};dt.DPt=sc(H-.1,_,ht,Q,17.5,24,$=>[J.at($),j.at($),dt.DS.at($),...dt.OB?[dt.OB.at($)]:[],...dt.XA?[dt.XA.at($)]:[]]),M.dp0=ht}Ae(pt(dt.DS.at(Qt),j.at(Qt)))>6.5&&(dt.JD=[]),dt.X=M}return dt}function Lr(i,t){return t==="P"?i.PA:t==="S"?i.SC:t==="O"?i.OB:t==="X"?i.XA:i.SC}var oc=null;function s_(){return oc||(oc={uarm:new _s(.165,.84,4,12),farm:new _s(.14,.8,4,12),hand:new Ci(.155,12,10),thigh:new _s(.25,1.05,4,14),shin:new _s(.19,1.1,4,12),torso:new _s(.5,.78,6,18),shorts:new zi(.6,.66,.78,18),sleeve:new zi(.33,.37,.8,14),head:new Ci(.355,22,18),neck:new _s(.15,.22,3,10),shoe:new cn(.44,.27,.98),sock:new zi(.2,.19,.42,12),num:new Hn(.66,.66)},oc)}function r_(i,t,e){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d");s.font="900 "+(String(i).length>1?86:100)+"px Figtree, Arial Black, Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",s.lineWidth=10,s.strokeStyle=e,s.strokeText(String(i),64,70),s.fillStyle=t,s.fillText(String(i),64,70);let r=new Ei(n);return r.colorSpace=Mn,r.anisotropy=4,r}function bs(i,t,e,n){let s=new Ln;return s.position.set(t,e,n),i.add(s),s}function Pi(i,t,e,n,s,r,o,a,A){let l=new me(t,e);return l.position.set(n||0,s||0,r||0),o&&l.scale.set(o,a,A),l.castShadow=!0,i.add(l),l}function Ld(i){let t=s_(),e=new rn({color:i.skin||"#8d5a3b",roughness:.62,metalness:0}),n=new rn({color:i.jersey,roughness:.78,metalness:0}),s=i.suit?n:e,r=new rn({color:i.suit?"#14161b":"#f2f2f2",roughness:.9}),o=new rn({color:i.shoe||"#151515",roughness:.55}),a=new kn,A=bs(a,0,3.3,0);Pi(A,t.shorts,n,0,-.1,0,1,1,.74);let l=bs(A,0,.2,0);if(Pi(l,t.torso,n,0,.92,0,1.28,1,.76),i.num!==void 0&&i.num!==""){let m=new rn({map:r_(i.num,i.numFill||"#ffffff",i.numEdge||"#111"),transparent:!0,alphaTest:.45,roughness:.8}),y=Pi(l,t.num,m,0,1.1,.4);y.castShadow=!1;let g=Pi(l,t.num,m,0,1.15,-.4);g.rotation.y=Math.PI,g.castShadow=!1}let c=bs(l,0,1.84,0);Pi(c,t.neck,e,0,.12,0);let u=bs(c,0,.5,.02);Pi(u,t.head,e,0,0,0,.92,1.06,1);let h={};for(let m of[1,-1]){let y=bs(l,.74*m,1.68,0);Pi(y,t.uarm,s,0,-.56,0);let g=bs(y,0,-1.12,0);Pi(g,t.farm,s,0,-.52,0);let p=bs(g,0,-1.08,0);Pi(p,t.hand,e,0,-.05,.02,.9,1.15,.75),h[m>0?"L":"R"]={sh:y,el:g,hd:p}}let d={};for(let m of[1,-1]){let y=bs(A,.33*m,-.06,0);Pi(y,t.sleeve,n,0,-.36,0),Pi(y,t.thigh,s,0,-.78,0);let g=bs(y,0,-1.55,0);Pi(g,t.shin,s,0,-.72,0),Pi(g,t.sock,r,0,-1.15,0);let p=bs(g,0,-1.43,0);Pi(p,t.shoe,o,0,-.09,.2),d[m>0?"L":"R"]={hp:y,kn:g,an:p}}return{root:a,pelvis:A,spine:l,neck:c,head:u,arms:h,legs:d,yaw:0,mats:{skin:e,cloth:n}}}var Jh=["spX","spZ","nkX","lsX","lsZ","leX","rsX","rsZ","reX","lhX","lhZ","lkX","rhX","rhZ","rkX","laX","raX","dy"];function Ki(i){let t=new Float32Array(Jh.length);return Jh.forEach((e,n)=>{t[n]=i[e]||0}),t}var Je={stand:Ki({spX:.04,lsX:.06,lsZ:.14,leX:-.28,rsX:.06,rsZ:-.14,reX:-.28,lhX:-.06,lkX:.12,rhX:-.06,rkX:.12,laX:-.06,raX:-.06}),defend:Ki({spX:.42,nkX:-.3,lsX:-.5,lsZ:1,leX:-.5,rsX:-.5,rsZ:-1,reX:-.5,lhX:-.75,lhZ:.18,lkX:1.15,rhX:-.75,rhZ:-.18,rkX:1.15,laX:-.42,raX:-.42,dy:-.62}),hold:Ki({spX:.12,lsX:-.95,lsZ:.22,leX:-1.45,rsX:-.95,rsZ:-.22,reX:-1.45,lhX:-.25,lkX:.45,rhX:-.25,rkX:.45,laX:-.2,raX:-.2,dy:-.22}),setShot:Ki({spX:-.02,nkX:-.18,lsX:-2.25,lsZ:.28,leX:-1.55,rsX:-2.45,rsZ:-.1,reX:-1.95,lhX:-.45,lkX:.75,rhX:-.45,rkX:.75,laX:-.3,raX:-.3,dy:-.38}),release:Ki({spX:-.06,nkX:-.25,lsX:-2.55,lsZ:.25,leX:-.75,rsX:-2.85,rsZ:-.05,reX:-.12,lhX:-.05,lkX:.1,rhX:-.05,rkX:.1,laX:.55,raX:.55}),layup:Ki({spX:-.08,nkX:-.3,lsX:-.9,lsZ:.35,leX:-1,rsX:-2.95,rsZ:-.12,reX:-.2,lhX:-1.35,lkX:1.65,rhX:.12,rkX:.22,laX:-.3,raX:.6}),dunk:Ki({spX:.1,nkX:-.25,lsX:-2.7,lsZ:.2,leX:-.45,rsX:-2.9,rsZ:-.18,reX:-.35,lhX:-.65,lkX:1.35,rhX:-.45,rkX:1.1,laX:.4,raX:.4}),slam:Ki({spX:.35,nkX:.1,lsX:-1.6,lsZ:.3,leX:-.25,rsX:-1.7,rsZ:-.25,reX:-.2,lhX:-.85,lkX:1.5,rhX:-.7,rkX:1.35,laX:.4,raX:.4}),pass:Ki({spX:.18,lsX:-1.45,lsZ:.12,leX:-.18,rsX:-1.45,rsZ:-.12,reX:-.18,lhX:-.55,lkX:.35,rhX:.25,rkX:.4,laX:-.25,raX:.25,dy:-.12}),contest:Ki({spX:-.05,nkX:-.3,lsX:-.6,lsZ:.7,leX:-.4,rsX:-3,rsZ:-.1,reX:-.08,lhX:-.15,lkX:.3,rhX:-.15,rkX:.3,laX:.5,raX:.5}),reach:Ki({spX:.55,nkX:-.4,lsX:-.45,lsZ:.85,leX:-.6,rsX:-1.4,rsZ:-.2,reX:-.08,lhX:-.95,lhZ:.12,lkX:1.1,rhX:.15,rhZ:-.1,rkX:.55,laX:-.3,raX:.2,dy:-.55}),celebrate:Ki({spX:-.1,nkX:-.35,lsX:-.35,lsZ:.55,leX:-2.1,rsX:-2.9,rsZ:-.35,reX:-.6,lhX:-.08,lkX:.12,rhX:-.08,rkX:.12})};function lr(i){let t=new Float32Array(Jh.length),e=0;for(let[n,s]of i)if(!(s<=0)){e+=s;for(let r=0;r<t.length;r++)t[r]+=n[r]*s}if(e>0)for(let n=0;n<t.length;n++)t[n]/=e;return t}function $n(i,t,e,n){let s=e||{a:0,ph:0},r=s.a,o=Math.sin(s.ph),a=Math.cos(s.ph),A=.78*r,l=c=>r*(.28+1.05*Math.max(0,c));if(i.spine.rotation.set(t[0]+.2*r,0,t[1]),i.neck.rotation.set(t[2]-.12*r,0,0),i.arms.L.sh.rotation.set(t[3]+.62*r*o,0,t[4]+.08*r),i.arms.L.el.rotation.set(t[5]-.95*r,0,0),i.arms.R.sh.rotation.set(t[6]-.62*r*o,0,t[7]-.08*r),i.arms.R.el.rotation.set(t[8]-.95*r,0,0),i.legs.L.hp.rotation.set(t[9]-A*o,0,t[10]),i.legs.L.kn.rotation.set(t[11]+l(-a),0,0),i.legs.R.hp.rotation.set(t[12]+A*o,0,t[13]),i.legs.R.kn.rotation.set(t[14]+l(a),0,0),i.legs.L.an.rotation.set(t[15]-.25*r*Math.max(0,o),0,0),i.legs.R.an.rotation.set(t[16]-.25*r*Math.max(0,-o),0,0),i.pelvis.position.y=3.3+t[17]+.13*r*Math.abs(a)-.06*r,n){let c=n.bp;i.arms.R.sh.rotation.set(-.5+.18*c,0,-.28),i.arms.R.el.rotation.set(-.95+.55*c,0,0),i.arms.L.sh.rotation.set(-.55,0,.42),i.arms.L.el.rotation.set(-.95,0,0)}}var Nd=.3,Fd=["pelvis","spine","neck","head","shL","elL","hdL","shR","elR","hdR","hpL","knL","anL","hpR","knR","anR"],ac=Object.fromEntries(Fd.map((i,t)=>[i,t])),Ws=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Zh(i,t,e,n,s,r,o,a){let A=document.createElement("canvas");A.width=n,A.height=s;let l=A.getContext("2d");l.font=(o||900)+" "+r+"px Figtree, Arial Black, Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.lineJoin="round";let c=r;if(a){let h=l.measureText(i).width+(e?c*.16:0),d=Math.min(1,n*.95/h);l.translate(n/2,0),l.scale(d,1),l.translate(-n/2,0)}else for(;l.measureText(i).width>n*.94&&c>8;)c-=2,l.font=(o||900)+" "+c+"px Figtree, Arial Black, Arial, sans-serif";e&&(l.lineWidth=Math.max(4,c*(a?.16:.1)),l.strokeStyle=e,l.strokeText(i,n/2,s/2+c*.05)),l.fillStyle=t,l.fillText(i,n/2,s/2+c*.05);let u=new Ei(A);return u.colorSpace=Mn,u.anisotropy=8,u}function o_(){return{pos:[],col:[],rg:[],si:[],sw:[],idx:[],n:0}}function a_(i){let t=Math.abs(i.z)>.9?new D(1,0,0):new D(0,0,1),e=new D().crossVectors(i,t).normalize(),n=new D().crossVectors(e,i).normalize();return(e.x<0||Math.abs(e.x)<1e-6&&e.z<0)&&(e.negate(),n.negate()),{u:e,v:n}}function Nn(i,t,e,n,s,r){let o=i.n;for(let d=0;d<t.length;d++){let m=t[d],y=t[Math.min(d+1,t.length-1)],g=t[Math.max(d-1,0)],p=new D().subVectors(y.c,g.c).normalize(),v=s?{u:s,v:r}:a_(p),R=m.w.slice().sort((b,S)=>S[1]-b[1]).slice(0,4),w=0;for(let b of R)w+=b[1];for(let b=0;b<e;b++){let S=b/e*Math.PI*2,x=Math.cos(S)*m.a,T=Math.sin(S)*m.b;i.pos.push(m.c.x+v.u.x*x+v.v.x*T,m.c.y+v.u.y*x+v.v.y*T,m.c.z+v.u.z*x+v.v.z*T),i.col.push(n.r,n.g,n.b),i.rg.push(n.rough==null?.62:n.rough);for(let I=0;I<4;I++)i.si.push(R[I]?ac[R[I][0]]:0),i.sw.push(R[I]?R[I][1]/w:0)}}for(let d=0;d<t.length-1;d++)for(let m=0;m<e;m++){let y=o+d*e+m,g=o+d*e+(m+1)%e,p=y+e,v=g+e;i.idx.push(y,p,g,g,p,v)}let a=(d,m)=>{let y=t[d],g=o+t.length*e+(m?1:0);return{R:y,ci:g}},A=a(0,!1),l=a(t.length-1,!0);for(let[d,m]of[[A,0],[l,t.length-1]]){i.pos.push(d.R.c.x,d.R.c.y,d.R.c.z),i.col.push(n.r,n.g,n.b),i.rg.push(n.rough==null?.62:n.rough);let y=d.R.w.slice().sort((p,v)=>v[1]-p[1]).slice(0,4),g=0;for(let p of y)g+=p[1];for(let p=0;p<4;p++)i.si.push(y[p]?ac[y[p][0]]:0),i.sw.push(y[p]?y[p][1]/g:0)}let c=o+t.length*e,u=c+1,h=o+(t.length-1)*e;for(let d=0;d<e;d++)i.idx.push(c,o+d,o+(d+1)%e),i.idx.push(u,h+(d+1)%e,h+d);i.n=o+t.length*e+2}function ji(i,t,e,n,s,r,o,a,A,l,c,u){let h=[],d=Math.cos(u||0),m=Math.sin(u||0),y=new D(0,d,m),g=new D(1,0,0),p=new D(0,-m,d);for(let v=0;v<=A;v++){let R=l+(c-l)*(v/A),w=Math.sin(R)*n,b=Math.max(.02,Math.cos(R));h.push({c:t.clone().addScaledVector(y,w),a:e*b,b:s*b,w:r})}Nn(i,h,a,o,g,p)}function Kh(i){let t=new kn,e={},n=(X,H,ot,at,Ct)=>{let Pt=new po;return Pt.name=X,Pt.position.set(ot,at,Ct),(H||t).add(Pt),e[X]=Pt,Pt},s=n("pelvis",null,0,3.3,0),r=n("spine",s,0,.2,0),o=n("neck",r,0,1.84,0),a=n("head",o,0,.5,.02),A={},l={};for(let[X,H]of[[1,"L"],[-1,"R"]]){let ot=n("sh"+H,r,.74*X,1.68,0),at=n("el"+H,ot,0,-1.12,0),Ct=n("hd"+H,at,0,-1.08,0);ot.rotation.z=Nd*X,A[H]={sh:ot,el:at,hd:Ct};let Pt=n("hp"+H,s,.33*X,-.06,0),Bt=n("kn"+H,Pt,0,-1.55,0),Ht=n("an"+H,Bt,0,-1.43,0);l[H]={hp:Pt,kn:Bt,an:Ht}}t.updateMatrixWorld(!0);let c=X=>e[X].getWorldPosition(new D),u=X=>new ge(X),h=u(i.skin||"#8d5a3b"),d=u(i.jersey),m=u(i.trim||i.numFill||"#ffffff"),y=u(i.shorts||i.jersey),g=u(i.sock||"#f1f1f1"),p=u(i.shoe||"#141414"),v=i.pants?u(i.pants):null,R=u(i.sole||"#e9e9e9"),w=i.hair===""?h.clone().multiplyScalar(.9):u(i.hair||"#17120e");h.rough=.5,d.rough=.82,m.rough=.72,y.rough=.42,g.rough=.9,p.rough=.36,R.rough=.6,w.rough=.92,v&&(v.rough=.7);let b=o_(),S=[[3,.62,.45],[3.3,.612,.43],[3.65,.588,.402],[4.05,.602,.406],[4.5,.665,.42],[4.85,.71,.41],[5.08,.675,.37],[5.2,.625,.325],[5.29,.5,.275],[5.34,.34,.235]],x=X=>{for(let H=1;H<S.length;H++)if(X<=S[H][0]){let ot=(X-S[H-1][0])/(S[H][0]-S[H-1][0]);return S[H-1][1]+(S[H][1]-S[H-1][1])*ot}return S[S.length-1][1]},T=X=>{let H=Ws(3.35,3.85,X);return[["pelvis",1-H],["spine",H]]};Nn(b,S.map(([X,H,ot])=>({c:new D(0,X,0),a:H,b:ot,w:T(X)})),28,d,new D(1,0,0),new D(0,0,1));for(let X of[1,-1])Nn(b,[3.45,3.8,4.15,4.5,4.78].map(H=>({c:new D(X*(x(H)+.005),H,0),a:.01,b:.05,w:T(H)})),6,m,new D(1,0,0),new D(0,0,1));Nn(b,[[5.24,.33,.245],[5.33,.255,.215]].map(([X,H,ot])=>({c:new D(0,X,.01),a:H,b:ot,w:[["spine",1]]})),20,m,new D(1,0,0),new D(0,0,1)),Nn(b,[[5.25,.21,.19,0],[5.45,.19,.175,.3],[5.66,.175,.17,.75],[5.8,.16,.16,1]].map(([X,H,ot,at])=>({c:new D(0,X,.02),a:H,b:ot,w:[["spine",(1-at)*.6],["neck",.4+(1-at)*0+at*.3],["head",at*.3]]})),16,h,new D(1,0,0),new D(0,0,1));let I=c("head").add(new D(0,.13,0));ji(b,I,.29,.37,.335,[["head",1]],h,22,14,-Math.PI/2,Math.PI/2,0);let P=i.hs||"s",G=[["head",1]],z=i.hp,N=i.bd,V=.58,Z=0;for(let X of String(i.name||"")+String(i.num||""))Z=Z*31+X.charCodeAt(0)>>>0;let K=()=>(Z=Z*1664525+1013904223>>>0,Z/4294967296),J=(X,H)=>{for(let ot=X;ot<b.n;ot++){let at=1+(K()-.5)*H;b.col[ot*3]*=at,b.col[ot*3+1]*=at,b.col[ot*3+2]*=at}};if(z&&P!=="b"){let X=Math.min(.5,z[0]*V),H=Math.min(.3,z[1]*V/2),ot=(z[2]||0)*V,at=P==="c"||P==="a"||X>.14||H>.1,Ct=.29,Pt=.37,Bt=.335,Ht=Math.PI/180,ce=Math.min(1,H/.2),te=[[0,31],[45,25],[75,14-22*ce],[95,12-26*ce],[120,-7-16*ce],[150,-22-8*ce],[180,-29-4*ce]],Oe=ee=>{let re=Math.min(180,Math.abs(ee)/Ht);for(let k=1;k<te.length;k++)if(re<=te[k][0]){let Y=(re-te[k-1][0])/(te[k][0]-te[k-1][0]);return(te[k-1][1]+(te[k][1]-te[k-1][1])*Y*Y*(3-2*Y))*Ht}return te[te.length-1][1]*Ht},Te=(ee,re,k)=>{let Y=Math.max(0,Math.min(1,(k-ee)/(re-ee)));return Y*Y*(3-2*Y)},Pe=at?.03:.02,Le=K()*6.28,Xt=K()*6.28,de=K()*6.28,Ve=at?Math.min(.03,.01+.07*(X+H)):.004,Qt=(ee,re)=>{let k=Oe(re),Y=Te(k-.05,k+.05,ee),lt=Te(k-.02,k+.3,ee),ut=1-Te(.95,1.45,ee),dt=X*Te(-.15,1.3,ee),M=H*Math.pow(Math.abs(Math.sin(re)),.8)*Math.max(0,Math.cos(ee-.3))*ut,_=H*.85*Math.max(0,-Math.cos(re))*Math.max(0,Math.cos(ee-.2))*ut,F=Ve*Math.cos(ee)*(Math.sin(9*ee+Le)*Math.sin(7*re+Xt)+.5*Math.sin(17*ee+13*re+de));return-.012*(1-Y)+Y*Pe+lt*(dt+Math.max(M,_)+F)},zt=(ee,re)=>new D(Ct*Math.cos(ee)*Math.sin(re),Pt*Math.sin(ee),Bt*Math.cos(ee)*Math.cos(re)),U=(ee,re)=>new D(Math.cos(ee)*Math.sin(re)/Ct,Math.sin(ee)/Pt,Math.cos(ee)*Math.cos(re)/Bt).normalize();{let ee=b.n,re=24,k=48,Y=-.75,lt=at?.3:.14;for(let ut=0;ut<=re;ut++)for(let dt=0;dt<=k;dt++){let M=Y+(Math.PI/2-Y)*ut/re,_=-Math.PI+2*Math.PI*dt/k,F=zt(M,_).addScaledVector(U(M,_),Qt(M,_));b.pos.push(I.x+F.x,I.y+F.y,I.z+F.z);let et=1+(K()-.5)*lt;b.col.push(w.r*et,w.g*et,w.b*et),b.rg.push(w.rough),b.si.push(ac.head,0,0,0),b.sw.push(1,0,0,0)}for(let ut=0;ut<re;ut++)for(let dt=0;dt<k;dt++){let M=ee+ut*(k+1)+dt,_=M+1,F=M+k+1,et=F+1;b.idx.push(M,_,F,_,et,F)}b.n=ee+(re+1)*(k+1)}if(ot>.3){let ee=[[5.3,.37,.255],[5.22,.56,.315],[5.08,.67,.37],[4.85,.71,.41]].map(([ut,dt,M])=>[ut-I.y,dt,M]),re=(ut,dt,M)=>1/Math.sqrt((M.x/ut)**2+(M.z/dt)**2),k=(ut,dt)=>{let M=.2;if(ut>-Pt&&ut<Pt){let _=Math.asin(ut/Pt),F=Math.atan2(dt.x,dt.z);M=Math.max(M,re(Ct,Bt,dt)*Math.cos(_)+Math.max(0,Qt(_,F))*Math.cos(_))}if(ut<ee[0][0]){for(let _=1;_<ee.length;_++)if(ut>=ee[_][0]||_===ee.length-1){let F=Math.min(1,(ee[_-1][0]-ut)/(ee[_-1][0]-ee[_][0]));M=Math.max(M,re(ee[_-1][1]+(ee[_][1]-ee[_-1][1])*F,ee[_-1][2]+(ee[_][2]-ee[_-1][2])*F,dt));break}}return M},Y=.045-ot,lt=40;for(let ut=0;ut<lt;ut++){let dt=ut%2?1:-1,M=dt*(55+125*(((ut>>1)+.15+K()*.7)/(lt/2)))*Ht,_=Oe(M),F=_+.1+(1.2-_)*Math.pow(K(),1.4)*.85,et=zt(F,M).addScaledVector(U(F,M),Math.max(0,Qt(F,M))*.5),rt=new D(et.x,0,et.z).normalize(),mt=.024+K()*.014,ht=ut%3*.022,Q=Math.max(.15,et.y-(Y+(K()-.5)*.14)),$=9,xt=[],Lt=Math.hypot(et.x,et.z),L=(K()-.5)*.05;for(let Tt=0;Tt<=$;Tt++){let ct=Tt/$,Ut=et.y-ct*Q;Tt&&(Lt=Math.max(Lt,k(Ut,rt)+mt+.012+ht));let le=Lt+.03*ct*ct,Mt=L*ct;xt.push({c:I.clone().add(new D(rt.x*le+rt.z*Mt,Ut,rt.z*le-rt.x*Mt)),a:mt*(1-.3*ct),b:mt*(1-.3*ct),w:G})}let At=.86+K()*.28,yt=w.clone().multiplyScalar(At);yt.rough=w.rough,Nn(b,xt,5,yt)}}}else z&&P==="b"||(ji(b,I.clone().add(new D(0,.07,-.025)),.305,.36,.35,G,w,22,7,.15,Math.PI/2,-.38),P==="a"&&ji(b,I.clone().add(new D(0,.15,-.05)),.37,.4,.405,G,w,22,9,-.05,Math.PI/2,-.25),P==="l"&&(ji(b,I.clone().add(new D(0,.1,-.04)),.33,.37,.37,G,w,22,8,-.2,Math.PI/2,-.3),ji(b,I.clone().add(new D(0,-.2,-.16)),.32,.46,.22,[["head",.75],["neck",.25]],w,18,8,-Math.PI/2,Math.PI/2,.2)),P==="t"&&ji(b,I.clone().add(new D(0,.27,-.27)),.13,.12,.13,G,w,12,6,-Math.PI/2,Math.PI/2,0));if(N){let X=i.hair?u(i.hair):u("#1d1611"),H=h.clone().lerp(X,.5);X.rough=.95,H.rough=.8;let ot=Math.PI/180,at=(Ht,ce,te,Oe,Te,Pe,Le)=>{let Xt=b.n,de=6,Ve=8;for(let Qt=0;Qt<=de;Qt++)for(let zt=0;zt<=Ve;zt++){let U=te+(Oe-te)*zt/Ve,ee=Le?Le(Math.abs(U)):ce,re=(Ht+(ee-Ht)*Qt/de)*ot,k=U*ot,Y=Math.min(Qt,de-Qt,zt,Ve-zt),lt=Y===0?.35:1;b.pos.push(I.x+(.29+Te*lt)*Math.cos(re)*Math.sin(k),I.y+(.37+Te*lt)*Math.sin(re),I.z+(.335+Te*lt)*Math.cos(re)*Math.cos(k));let ut=1+(K()-.5)*.25,dt=Y===0?Pe.clone().lerp(h,Te<.01?1:.55):Pe;b.col.push(dt.r*ut,dt.g*ut,dt.b*ut),b.rg.push(Pe.rough),b.si.push(ac.head,0,0,0),b.sw.push(1,0,0,0)}for(let Qt=0;Qt<de;Qt++)for(let zt=0;zt<Ve;zt++){let U=Xt+Qt*(Ve+1)+zt,ee=U+1,re=U+Ve+1,k=re+1;b.idx.push(U,ee,re,ee,k,re)}b.n=Xt+(de+1)*(Ve+1)},Ct=Ht=>Ht>=.3?2:Ht>=.14?1:0,Pt=(Ht,ce)=>{let te=Ct(Ht);te&&ce(te===2?.032:.007,te===2?X:H)};Pt(N[0],(Ht,ce)=>at(-24,-17,-21,21,Ht*.7,ce)),Pt(N[1],(Ht,ce)=>at(-74,-31,-24,24,Ht,ce)),Pt(N[2],(Ht,ce)=>{at(-70,-24,16,82,Ht,ce),at(-70,-24,-82,-16,Ht,ce)});let Bt=Ht=>-22+16*Math.max(0,Math.min(1,(Ht-50)/34));Pt(N[3],(Ht,ce)=>{at(-44,0,50,84,Ht*.8,ce,Bt),at(-44,0,-84,-50,Ht*.8,ce,Bt)})}if(i.hb){let X=u(i.hb);X.rough=.8,ji(b,I.clone().add(new D(0,.11,-.01)),.318,.37,.362,G,X,22,2,.02,.3,-.32)}for(let X of[1,-1])ji(b,I.clone().add(new D(.285*X,-.02,-.02)),.05,.1,.075,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,0);ji(b,I.clone().add(new D(0,-.04,.325)),.055,.085,.06,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,.35);let j=u("#17110d"),ft=i.hair?u(i.hair).multiplyScalar(.8):u("#241a13"),_t=h.clone().multiplyScalar(.74);j.rough=.3,ft.rough=.9,_t.rough=.55;for(let X of[1,-1])ji(b,I.clone().add(new D(.105*X,.045,.298)),.048,.022,.02,[["head",1]],j,8,4,-Math.PI/2,Math.PI/2,0),ji(b,I.clone().add(new D(.11*X,.105,.302)),.062,.013,.02,[["head",1]],ft,8,3,-Math.PI/2,Math.PI/2,0);ji(b,I.clone().add(new D(0,-.165,.29)),.065,.012,.02,[["head",1]],_t,8,3,-Math.PI/2,Math.PI/2,0);for(let X of["L","R"]){let H=X==="L"?1:-1,ot=c("sh"+X),at=c("el"+X),Ct=c("hd"+X),Pt=new D().subVectors(at,ot).normalize(),Bt=new D().subVectors(Ct,at).normalize(),Ht=[[-.16,.12],[-.08,.2],[.02,.235],[.25,.222],[.55,.198],[.88,.17],[1.06,.15],[1.12,.145],[1.2,.15],[1.38,.162],[1.62,.148],[1.86,.128],[2.06,.108],[2.16,.1]],ce=Ht.map(([zt,U])=>{let ee=zt<=1.12?ot.clone().addScaledVector(Pt,zt):at.clone().addScaledVector(Bt,zt-1.12),re=.45*(1-Ws(-.16,.22,zt)),k=Ws(.95,1.3,zt),Y=.45*Ws(1.98,2.18,zt),[lt,ut]=zt<.3?[1.1,1]:zt<.95?[.94,1.1]:zt<1.25?[.95,.95]:zt<1.7?[1.05,.9]:[1,.78];return{c:ee,a:U*lt,b:U*ut,w:[["spine",re],["sh"+X,(1-re)*(1-k)],["el"+X,k*(1-Y)],["hd"+X,Y]]}}),te=(zt,U)=>new D(zt*H,U,0),Oe=(zt,U,ee,re)=>({c:zt,a:U,b:ee,w:[["spine",re],["sh"+X,1-re]]}),Te=zt=>ot.clone().addScaledVector(Pt,zt),Pe=[Oe(te(.1,5.38),.13,.17,1),Oe(te(.24,5.355),.145,.2,1),Oe(te(.38,5.31),.165,.222,.97),Oe(te(.54,5.25),.195,.238,.86),Oe(te(.665,5.185),.225,.246,.6),Oe(Te(.07),.246,.243,.34),Oe(Te(.2),.243,.235,.12),Oe(Te(.36),.222,.226,0)],Le=Pe.concat(ce.filter((zt,U)=>Ht[U][0]>=.5));if(i.sleeve){let zt=Pe.length;Nn(b,Le.slice(0,zt+1).map(U=>Object.assign({},U,{a:U.a*1.13,b:U.b*1.13})),18,d),Nn(b,Le.slice(zt),18,h)}else Nn(b,Le,18,h),Nn(b,[[1,.05],[2,0],[3,-.035]].map(([zt,U])=>Object.assign({},Pe[zt],{c:Pe[zt].c.clone().add(new D(U*H,0,0)),a:Pe[zt].a*1.04,b:Pe[zt].b*1.04})),18,d);let Xt=[[0,.095,.065],[.12,.12,.062],[.3,.128,.058],[.44,.112,.05],[.53,.07,.04]],de=new D(0,0,1);Nn(b,Xt.map(([zt,U,ee])=>({c:Ct.clone().addScaledVector(Bt,zt).addScaledVector(de,.015),a:ee,b:U,w:[["hd"+X,1]]})),12,h,new D(1,0,0).applyAxisAngle(new D(0,0,1),Nd*H),new D(0,0,-1));let Ve=Ct.clone().addScaledVector(Bt,.1).add(new D(-.05*H,0,.09)),Qt=new D(-.25*H,-1,.55).normalize();Nn(b,[[0,.042],[.12,.045],[.24,.035]].map(([zt,U])=>({c:Ve.clone().addScaledVector(Qt,zt),a:U,b:U,w:[["hd"+X,1]]})),8,h)}for(let X of["L","R"]){let H=X==="L"?1:-1,ot=c("hp"+X),at=c("kn"+X),Ct=c("an"+X),Pt=new D().subVectors(at,ot).normalize(),Bt=new D().subVectors(Ct,at).normalize(),Ht=Qt=>Qt<=1.55?ot.clone().addScaledVector(Pt,Qt):at.clone().addScaledVector(Bt,Qt-1.55),ce=Qt=>{let zt=.5*(1-Ws(-.2,.3,Qt)),U=Ws(1.4,1.72,Qt),ee=.5*Ws(2.8,3,Qt);return[["pelvis",zt],["hp"+X,(1-zt)*(1-U)],["kn"+X,U*(1-ee)],["an"+X,ee]]};Nn(b,[[-.2,.2],[-.08,.29],[.1,.305],[.45,.29],[.9,.255],[1.3,.2],[1.5,.178],[1.58,.175],[1.72,.18],[1.95,.195],[2.15,.19],[2.3,.17]].map(([Qt,zt])=>({c:Ht(Qt).add(new D(0,0,Qt>1.7&&Qt<2.4?-.035:0)),a:zt*(v?1.12:Qt<1.4?.97:1),b:zt*(Qt<1.4?1.08:Qt>1.7&&Qt<2.4?1.12:1)*(v?1.12:1),w:ce(Qt)})),16,v||h),Nn(b,[[2.28,.172],[2.5,.15],[2.72,.125],[2.9,.118],[3.02,.11]].map(([Qt,zt])=>({c:Ht(Qt),a:zt,b:zt,w:ce(Qt)})),14,g);let Te=new D(0,0,1),Pe=new D(Ct.x,0,Ct.z),Le=[[-.2,.15,.2,.36],[-.12,.19,.21,.46],[.05,.2,.2,.44],[.25,.2,.15,.3],[.45,.19,.11,.22],[.6,.15,.085,.16],[.68,.08,.06,.11]],Xt=[["an"+X,1]];Nn(b,Le.map(([Qt,zt,U,ee])=>({c:Pe.clone().addScaledVector(Te,Qt).add(new D(0,ee*.5+.045,0)),a:zt,b:ee*.5,w:Xt})),14,p,new D(1,0,0),new D(0,-1,0)),Nn(b,Le.map(([Qt,zt])=>({c:Pe.clone().addScaledVector(Te,Qt).add(new D(0,.03,0)),a:zt*1.03,b:.03,w:Xt})),14,R,new D(1,0,0),new D(0,-1,0));let de=[[-.18,.37],[.1,.375],[.5,.36],[.95,.345],[1.18,.34]],Ve=Qt=>[["pelvis",.5*(1-Ws(-.18,.45,Qt))],["hp"+X,1-.5*(1-Ws(-.18,.45,Qt))]];v||(Nn(b,de.map(([Qt,zt])=>({c:Ht(Qt).add(new D(.02*H,0,0)),a:zt,b:zt*1.05,w:Ve(Qt)})),18,y),Nn(b,[[1.17,.343],[1.26,.338]].map(([Qt,zt])=>({c:Ht(Qt).add(new D(.02*H,0,0)),a:zt,b:zt*1.05,w:Ve(Qt)})),18,m),Nn(b,de.slice(1).map(([Qt,zt])=>({c:Ht(Qt).add(new D(.02*H+H*(zt+.006),0,0)),a:.012,b:.055,w:Ve(Qt)})),6,m,new D(1,0,0),new D(0,0,-1)))}Nn(b,[[2.98,.66,.47],[3.2,.665,.475],[3.45,.635,.44],[3.55,.6,.41]].map(([X,H,ot])=>({c:new D(0,X,0),a:H,b:ot,w:[["pelvis",1]]})),28,y,new D(1,0,0),new D(0,0,1)),Nn(b,[[3.54,.606,.416],[3.62,.585,.4]].map(([X,H,ot])=>({c:new D(0,X,0),a:H,b:ot,w:[["pelvis",.7],["spine",.3]]})),28,m,new D(1,0,0),new D(0,0,1));let St=new ln;St.setAttribute("position",new Re(b.pos,3)),St.setAttribute("color",new Re(b.col,3)),St.setAttribute("rough",new Re(b.rg,1)),St.setAttribute("skinIndex",new $s(b.si,4)),St.setAttribute("skinWeight",new Re(b.sw,4)),St.setIndex(b.idx),St.computeVertexNormals();let wt=new rn({vertexColors:!0,roughness:.62,metalness:0});wt.onBeforeCompile=X=>{X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
attribute float rough;
varying float vRough;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRough = rough;`),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying float vRough;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vRough;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
  totalEmissiveRadiance += diffuseColor.rgb * 0.55 * pow(fr, 3.0) + vec3(0.05, 0.048, 0.045) * pow(fr, 4.0); }`)};let Zt=new la(St,wt);Zt.castShadow=!0,Zt.frustumCulled=!1,t.add(Zt);let q=Fd.map(X=>e[X]);if(Zt.bind(new ca(q),new Ne),i.num!==void 0&&i.num!==""){let X=new rn({map:Zh(String(i.num),i.numFill||"#fff",i.numEdge||"#111",128,128,String(i.num).length>1?86:100),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),H=new Hn(.56,.56),ot=new me(H,X);ot.position.set(0,1.02,.438),ot.rotation.x=-.06,r.add(ot);let at=new me(new Hn(.66,.66),X);if(at.position.set(0,1,-.43),at.rotation.y=Math.PI,at.rotation.x=.05,r.add(at),i.team){let Ct=new rn({map:Zh(String(i.team).toUpperCase(),i.numFill||"#fff",i.numEdge||"#111",256,64,46,900),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),Pt=new me(new Hn(.62,.155),Ct);Pt.position.set(0,1.37,.425),Pt.rotation.x=-.12,r.add(Pt)}if(i.name){let Ct=new rn({map:Zh(String(i.name).toUpperCase(),i.numFill||"#fff",i.numEdge||"#111",512,128,110,900,!0),transparent:!0,alphaTest:.35,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),Pt=new me(new Hn(1,.27),Ct);Pt.position.set(0,1.45,-.412),Pt.rotation.y=Math.PI,Pt.rotation.x=.1,r.add(Pt)}}return i.scale&&t.scale.setScalar(i.scale),{root:t,pelvis:s,spine:r,neck:o,head:a,arms:A,legs:l,yaw:0,mats:{body:wt},body:Zt,nm:i.name||""}}var ka={fps:30,bones:["pelvis","spine","neck","head","shL","elL","shR","elR","hpL","knL","anL","hpR","knR","anR"],src:"CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), BVH: cgspeed",clips:{dribble:{n:64,loop:!0,speed:4.27,ev:{drib:[[.1,1,.467],[.967,1,1.333],[1.867,1,2.1]]},desc:"kozio\u0142 w marszu do przodu",file:"006/06_02",p:"TwAEDe3+SAD0DB7/QADgDE//OQDGDIz/KgDADM//HADHDA4ACgDMDDsA7v/bDFsA3f/sDGYA0P/5DGgAwv8HDWAAuf8GDU4Arf/8DD0Apf/1DCsAnv/0DB0Amv/zDBEAnv/2DBQAo//tDA4Arf/dDA8Avf/SDB4A1f/RDDMA7f/TDEMAAwDaDE8AEgDoDE8AIgD6DFAALwAJDUkAOwANDUMAQwAHDTcARgACDSkARgACDSEAQAABDR0ANQAADR0AIgD4DCMADgDmDC0A9v/SDEUA2f/WDGIAw//eDHYAsv/tDIYAo//9DIMAoP8XDYIApf8uDX8Ar/8zDXQAu/8vDWEAyP8sDVYA1/8lDUQA6/8YDS4AAwAQDSUAGAAEDRsANQD1DBoAUQDjDB8AbwDfDDoAhQDcDE4AmwDgDF4ArgDvDGwArQACDXEAowATDW8AjAAZDXYAaQAaDX4ANgAQDZAA/P8QDa0A2/8ODXAA0v8GDUAA3f/xDBUA/f/QDPH/",q:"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"},cross:{n:81,loop:!0,speed:3.75,ev:{drib:[[.533,1,.8],[1.133,0,1.433],[1.8,1,2.1],[2.433,1,2.667]]},desc:"nisko, szybko, zmiany r\u0119ki (crossover)",file:"006/06_13",p:"0f+zC43+8v+vC/f+//+1C0z/FAC9C5T/JQDGC8P/NwDNC+D/TwDeC/L/XQDkC/n/YADuC///VAAKDAkAQgBFDBcAKQB3DC8ADgCLDFQA8v+ZDHoA3/+BDJ8Azf80DLgAxv/wC7IAyv/AC54A0f+bC4AA5P98C2cA8v9sC1IAAgBxC1IAFQB5C1sANAB8C30AYwBnC6IAigBWC8EAogBhC9gApgBwC9UAowCKC8sAlgC1C70AggDcC60AXwD8C6AAMgAWDKYABgAeDLQA0v8GDM0AoP/MC/EAZP9tCxgBNf8RCyQBG//VChgBD/+1CvcACv+mCrwADP+yCogAD//JClQAE//iCjAALP/9CigAUP8OCy0Aff8UC0kAsP8SC3IA1v8GC4wA+v8DC6MAIAAPC5oAPAAyC3oAWABmC1QAaQCYCzAAVQC/CwIAMADxC9f/BQAoDLP/3f9ZDJ7/sv92DIb/kP99DIb/c/9oDIT/Yv89DIn/Xf8QDJT/X//yC6f/XP/eC7j/X//UC8P/f//PC8j/uf/ZC8//CADkC9b/WQADDN3/jwAgDOX/mAA8DOL/kABnDOT/hACBDOD/fgB7DNv/hABfDN7/kgAUDN7/eACwC5n/WwBuC2v/PABlC2P/JwCJC33/",q:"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"},walk:{n:66,loop:!0,speed:3.26,ev:{},desc:"marsz",file:"006/06_01",p:"8f8xDSL//v85DWD/BAA8DZH/DQA4Db3/FAAwDd7/GQAkDfX/HQAbDQcAHgAaDRIAHQAhDRUAGwAmDRYAFgAyDRUADwAxDRcACwAoDRMAAwAaDSMA9/8rDTgA9P87DVYA7v9IDWIA6v9XDW4A5f9eDWsA4f9lDWYA3v9kDWAA3v9eDVMA3/9RDUUA4v9CDTgA4/81DSkA5/8xDR4A6/8tDRQA8P8oDQwA9v8pDQ0AAQAqDRIACQAgDRQAEwANDR4AHwAUDTsAJgAcDVMAKwAdDWAANQAoDW0APAAvDW4APwAxDWsANwAvDWEALgArDVoAIwAkDVMAEwAbDUAAAgAYDTYA9/8VDSsA7v8aDR4A6/8iDR0A4P8hDRoA0/8WDRUAyf8IDREAw//4DBQAuf8HDSkAuv8XDUIAvP8lDVEAvv80DV0Au/9ADWQAvP9GDWQAxf9IDV4A0f9HDVQA4P9FDVEA8/9ADVUABwAzDVwAIAAmDW0AIgAmDUMAIgAqDSYAHgAyDRIAGwA0DQAA",q:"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"},run:{n:22,loop:!0,speed:13.14,ev:{},desc:"bieg bez pi\u0142ki",file:"102/102_10",p:"cAARDdT7QgAwDe38IgAODdb9BwDODIH+6f+UDPT+3f+HDGj/0v+dDOn/x//cDHkAyP8jDecAyf9dDSsBwv9zDUsBv/9MDU8Bv/8IDUYBu//MDBYByf/dDAwB0v8HDTEB4P9GDZ4B5v9yDTMCAABuDXgBEABtDf8AEAA+DYwAAgDjDOr/",q:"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"},jumpShot:{n:70,loop:!1,speed:3.05,ev:{release:1.367,peak:1.333,dip:.933},desc:"rzut z wyskoku",file:"124/124_05",p:"7//UDAgA1//SDAwAxf/QDAwAu//MDAcAtP/GDP3/r/+/DOz/q/+3DNP/qP+tDLf/qP+dDJv/rP+JDIL/sf9wDHH/qf9XDGf/nP89DGH/k/8jDF7/kf8LDF7/mv/8C2P/rf/3C2//x//+C4H/6v8SDJH/HwAvDKD/WgBEDKz/iQBCDLH/swAqDLP/4QADDL3/EAHUC9T/MgGdC/n/QAFVCygALQEIC10ACAHbCpAA4gD6CsIAwABtC/AApAAvDBcBiwArDTUBewArDkgBbwADDz0BZgC4DxsBWwBMEAkBSAC8EAIBNAALEfoAHwA8Ee8ABwBPEeQA8P9EEdcA3/8XEcoA0//FEL0Ay/9PEK4AxP+2D6AAvv/7DpEAuf8fDn8AtP8tDV4Aov9ZDDIAlf/RCw0Anv+WC/P/sP+XC+n/wP/LC/P/zf8BDAEA1/8rDAkA3v9GDAYA4P9VDP3/3f9hDPP/2v9sDOj/1v98DOP/0v+QDOL/0f+nDOX/0/+/DOv/1f/VDPH/1//lDPb/2P/xDPv/2f/4DPz/2//8DPr/3/8ADfT/",q:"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"},layup:{n:76,loop:!1,speed:8.76,ev:{release:1.533,peak:1.533,dip:1.033},desc:"lay-up",file:"124/124_06",p:"7/9EDDv/IAAqDEn/UgAQDFL/gADwC1j/mgDLC17/kQCmC2H/YwCAC2P/FABZC2b/s/8xC3D/Uv8LC4b/D//qCqb/9P7fCsj//v7gCuj/HP/lCgYAR//qChYAev/qChcArf/kCgUA3P/UCuL/CgC8Crb/QgCgCor/kACZCnX/+AC4CpD/dQHkCt7/+AEOC1MAZgI2C9sAqgJIC1sBwQJIC8gBrwIeCyICZgLbCmQC6wGXCokCYQFsCqYCzwBfCsQCKwBoCuYCrP/WCuwCTv+pC9sC//7GDLYCuP77DX8Ch/4hDwcCbf4qEGUBZ/4aEe8AbP4DEq0AbP7REo8Aaf57E5oAZ/4FFLgAZf5rFMsAYf6qFMgAXP7AFKkAWf6rFGMAYf5sFPf/e/4FFHX/pP54E+7+z/7LEpb+5v7/EZv+5v4TEeH+0/4JEDr/tv7dDn//mP6JDZj/ff47DHL/ef5PCyP/pv6zCsP+A/9+Cnz+Zv+KCkj+uP/ECjD+8v8aCzL+GgBzC0b+NgC8C2b+RQD5C43+RQAqDLH+MABNDOH+KwBkDAn/XQBrDBH/qABiDAP//ABKDOX+XgEmDLz+ygEFDI/+LgL1C2j+",q:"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"},slide:{n:35,loop:!0,speed:7.61,ev:{},desc:"krok obronny w bok",file:"102/102_27",p:"EAFsCxYAAgEaC9n/9ADUCrb/6gCgCrb/3wB0Csr/1gBbCuP/zwBlCvb/xgCEChQArgDBCi8AgAAaCzwAPQBkCygA6P+nC///n//fC9L/a//xC6r/Sv/oC5b/P//RC4n/WP+dC4f/kf82C5r/yv/wCrT/6P+vCtL/CgBlCuL/FwBNCuz/FgA+Cvr/+/9nCg4AvP+mCicAeP/xCisAQP85Cx8AA/99CxcA0P6jCxwAkf6nCycAU/6RCzkAp/57C0oAD/8/CzUAef8DCxIAEADECu3/",q:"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"},spin:{n:44,loop:!1,speed:8.9,ev:{},desc:"piruet z pi\u0142k\u0105",file:"102/102_11",p:"vfvkDKf+PvzKDJz++/zrDL/+l/0YDRH/Jf5ODYz/wf6pDSkAXv/xDcsAAgAXDnoBrAAgDh0ChAEEDqQCdQLeDfYC6wObDZMD6gSDDXYDfgU3DdcCrQULDdsBhgX9DKYADAXzDGj/WwQIDVX+igNMDYz9mwKTDRL9sAHkDdz85QBDDub8PQCkDh/9uv/cDnX9VP/iDtT9Cf+6Dir+3v54Dn3+xP5HDsn+v/5SDhj/wP52Dmj/yf6lDr7/5P7DDgQA+v6xDi0AG/94Dk4AXf8mDlwAmv8RDnEA0/8DDnMADAAyDo4AQwBhDrsAegCYDhQBtADTDqcBAQH2DlwCVQH9Dh8DtgHbDtYD",q:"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"},pass:{n:35,loop:!1,speed:.18,ev:{release:.567},desc:"podanie obur\u0105cz sprzed klatki",file:"015/15_12",p:"/v/wDPr////xDPv/AQDwDP7/AQDsDAIABgDkDAcACADYDA4ACADLDBMACgDCDBwABgDCDCYAAwDODCoA///jDCoA/v/zDB0AAAD8DAIAAwD/DOD///8CDcb//v8CDbf///8DDbf///8HDcP///8JDdP/+/8HDd7/+v8EDef/+f//DO//+P/7DPf/9//4DAAA9v/3DAcA9//1DBAA9f/xDBUA9//sDCAA9f/mDCAA/f/iDCgAAADfDCEA///hDBoABADkDBsACQDoDBIADADtDA8A",q:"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"}}};var Ri=ka.bones.length;function Ud(i,t){let e=atob(i),n=new Uint8Array(e.length);for(let o=0;o<e.length;o++)n[o]=e.charCodeAt(o);let s=new Int16Array(n.buffer),r=new Float32Array(s.length);for(let o=0;o<s.length;o++)r[o]=s[o]/t;return r}var un={};for(let[i,t]of Object.entries(ka.clips))un[i]={name:i,n:t.n,loop:t.loop,speed:t.speed,ev:t.ev,dur:t.n/ka.fps,p:Ud(t.p,1e3),q:Ud(t.q,32767)};var as=new dn,Od=new dn;function Nr(){return{q:Array.from({length:Ri},()=>new dn),p:new D(0,3.3,0)}}function As(i,t,e){let n=t*ka.fps,s,r,o;i.loop?(n=(n%i.n+i.n)%i.n,s=Math.floor(n),r=(s+1)%i.n,o=n-s):(n=Math.max(0,Math.min(i.n-1,n)),s=Math.floor(n),r=Math.min(i.n-1,s+1),o=n-s);for(let A=0;A<Ri;A++)as.fromArray(i.q,(s*Ri+A)*4),Od.fromArray(i.q,(r*Ri+A)*4),e.q[A].slerpQuaternions(as,Od,o);let a=i.p;return e.p.set(a[s*3]+(a[r*3]-a[s*3])*o,a[s*3+1]+(a[r*3+1]-a[s*3+1])*o,a[s*3+2]+(a[r*3+2]-a[s*3+2])*o),e}var l_=[0,1,2,3,6,7,4,5,11,12,13,8,9,10],Fo={q:Array.from({length:Ri},()=>new dn),p:new D};function jh(i){for(let t=0;t<Ri;t++)Fo.q[t].copy(i.q[t]);Fo.p.copy(i.p);for(let t=0;t<Ri;t++){let e=Fo.q[l_[t]];i.q[t].set(e.x,-e.y,-e.z,e.w)}return i.p.set(-Fo.p.x,Fo.p.y,Fo.p.z),i}function Fr(i,t){for(let e=0;e<Ri;e++)i.q[e].copy(t.q[e]);return i.p.copy(t.p),i}for(let i of Object.values(un)){let t={q:Array.from({length:Ri},()=>new dn(0,0,0,0)),p:new D};for(let e=0;e<i.n;e++)for(let n=0;n<Ri;n++){as.fromArray(i.q,(e*Ri+n)*4);let s=t.q[n],r=e&&s.x*as.x+s.y*as.y+s.z*as.z+s.w*as.w<0?-1:1;s.set(s.x+as.x*r,s.y+as.y*r,s.z+as.z*r,s.w+as.w*r)}for(let e=0;e<Ri;e++)t.q[e].normalize();for(let e=0;e<i.n;e++)t.p.x+=i.p[e*3]/i.n,t.p.y+=i.p[e*3+1]/i.n,t.p.z+=i.p[e*3+2]/i.n;i.mean=t}function cr(i,t,e){if(e<=0)return i;for(let n=0;n<Ri;n++)i.q[n].slerp(t.q[n],Math.min(1,e));return i.p.lerp(t.p,Math.min(1,e)),i}var c_=i=>[i.pelvis,i.spine,i.neck,i.head,i.arms.L.sh,i.arms.L.el,i.arms.R.sh,i.arms.R.el,i.legs.L.hp,i.legs.L.kn,i.legs.L.an,i.legs.R.hp,i.legs.R.kn,i.legs.R.an];function ti(i,t,e,n,s){if(e<=0&&!(n>0)&&!(s>0))return;let r=i._mb||(i._mb=c_(i)),o=s!=null?s:e;for(let a=0;a<Ri;a++){let A=a>=4&&a<=7&&n!=null?n:a===0||a>=8?o:e;A>0&&r[a].quaternion.slerp(t.q[a],Math.min(1,A))}o>0&&i.pelvis.position.lerp(t.p,Math.min(1,o))}var Or={time:{value:0},cheer:{value:0},home:{value:1}},lc=new Ne,hr=new dn,ur=new D,fr=new D,tu=new D(0,1,0),Ac=new ge;function Ha(i,t,e,n,s,r,o,a){return hr.setFromAxisAngle(new D(1,0,0),s||0),ur.set(r||1,o||1,a||1),fr.set(t,e,n),i.applyMatrix4(lc.compose(fr,hr,ur))}var cc=(i,t,e,n,s,r,o)=>Ha(new cn(i,t,e),n,s,r,o),zd=i=>(i.deleteAttribute("uv"),i),h_=i=>Bo(i.map(zd)),Di=(i,t,e)=>new D(i,t,e);function pi(i,t,e){zd(i);let n=i.attributes.position.count,s=new Float32Array(n*2);for(let r=0;r<n;r++)s[r*2]=t,s[r*2+1]=e;return i.setAttribute("aPart",new Re(s,2)),i}function Ur(i,t,e,n,s,r){let o=new D().subVectors(t,i),a=o.length(),A=new zi(n,e,a,s,1,!r);return hr.setFromUnitVectors(tu,o.normalize()),fr.addVectors(i,t).multiplyScalar(.5),ur.set(1,1,1),A.applyMatrix4(lc.compose(fr,hr,ur))}var u_=(i,t)=>new pa(i.map(([e,n])=>new Be(e,n)),t);function $h(i,t,e,n,s,r){let o=cc(i,t,e,n,s,r),a=Array.from(o.index.array);return o.clearGroups(),o.setIndex([...a.slice(0,18),...a.slice(24,30)]),o}function f_(i){let t=[];if(i===2)return t.push(pi($h(.85,1.4,.55,0,2.3,-.05),0,0),pi(new Ci(.31,5,3).translate(0,3.3,0),1,0),pi($h(.8,.35,1,0,1.62,.4),3,2),pi($h(.7,1.3,.3,0,.9,.95),3,3)),Bo(t);let e=i===0,n=e?7:6,s=e?6:5;t.push(pi(Ha(u_(e?[[.05,0],[.35,.04],[.385,.5],[.45,1.12],[.37,1.32],[.13,1.39]]:[[.05,0],[.36,.05],[.41,.62],[.45,1.12],[.3,1.36]],n),0,1.64,-.06,-.07,1,1,.62),0,0)),t.push(pi(Ha(new Ci(.29,n,5),0,3.38,-.02,0,1,1.12,1),1,0)),t.push(pi(Ha(new Ci(.305,n,2,0,Math.PI*2,0,Math.PI*.42),0,3.41,-.05,0,1,1.12,1),2,0)),e&&t.push(pi(Ur(Di(0,2.94,-.08),Di(0,3.2,-.05),.12,.11,6,!1),1,0));for(let r of[1,-1])e?(t.push(pi(Ur(Di(r*.5,2.9,-.04),Di(r*.54,2.5,-.02),.115,.105,s,!1),0,1)),t.push(pi(Ur(Di(r*.54,2.52,-.02),Di(r*.56,1.98,0),.1,.09,s,!1),5,1)),t.push(pi(Ha(new Ci(.1,5,2),r*.47,1.95,.88,0,.75,.55,1.2),1,1))):t.push(pi(Ur(Di(r*.52,2.9,-.03),Di(r*.56,1.98,0),.11,.09,s,!1),5,1)),t.push(pi(Ur(Di(r*.56,1.98,-.06),Di(r*.48,1.96,.8),.085,.07,s,!1),5,1)),t.push(pi(Ur(Di(r*.21,1.68,-.05),Di(r*.22,1.68,1),.16,.14,s,!1),3,2)),t.push(pi(Ur(Di(r*.22,1.84,1),Di(r*.22,e?.16:.08,1.04),.125,.1,s,e),3,3)),e&&t.push(pi(cc(.22,.16,.46,r*.22,.08,1.12),4,3));return Bo(t)}var d_=()=>h_([cc(1.5,.22,1.2,0,1.42,-.12),cc(1.5,1.25,.16,0,2.12,-.8)]);function p_(i){let t=new br({color:"#ffffff"});return t.onBeforeCompile=e=>{e.uniforms.uTime=Or.time,e.uniforms.uCheer=Or.cheer,e.uniforms.uHome=Or.home,e.uniforms.uSelf={value:i},e.vertexShader=`attribute vec2 aPart;
attribute vec4 c0;
attribute vec4 c1;
attribute vec4 c2;
attribute vec4 c3;
uniform float uTime;
uniform float uCheer;
uniform float uHome;
varying vec3 vCol;
vec3 rotX(vec3 v, float t) { float c = cos(t), s = sin(t); return vec3(v.x, v.y * c - v.z * s, v.y * s + v.z * c); }
`+e.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      vec2 aPh = vec2(c0.w, c1.w);
      int cid = int(aPart.x + 0.5), mg = int(aPart.y + 0.5), fl = int(c2.w + 0.5);
      float lsl = float(fl & 1), bald = float((fl >> 1) & 1), wsh = step(fract(aPh.x * 13.7), 0.35);
      vCol = cid == 0 ? c0.rgb : cid == 1 ? c1.rgb : cid == 2 ? c2.rgb : cid == 3 ? c3.rgb : cid == 4 ? mix(vec3(0.05), vec3(0.75), wsh) * c3.w : mix(c1.rgb, c0.rgb, lsl);
      float wgt = aPh.y > 1.5 ? 0.0 : mix(1.0 - aPh.y, aPh.y, uHome) * step(0.18, fract(aPh.x * 7.31)); // 2 = neutralni (stolik, fotoreporterzy)
      float ch = uCheer * wgt;
      float bob = sin(uTime * 1.6 + aPh.x * 6.2831) * 0.03;
      float clap = step(fract(aPh.x * 3.7), 0.33);
      float ang = mix(-ch * (2.35 + 0.45 * sin(aPh.x * 17.0)) - ch * 0.3 * sin(uTime * 11.0 + aPh.x * 9.0),
                      -ch * (1.3 + 0.22 * sin(uTime * 17.0 + aPh.x * 23.0)), clap);
      float sq = 1.0 - clap * ch * (0.5 + 0.3 * sin(uTime * 17.0 + aPh.x * 23.0));
      float th = ch * 1.45;
      float jump = ch * 0.28 * max(0.0, sin(uTime * 9.0 + aPh.x * 6.2831)) * step(0.5, fract(aPh.x * 3.3));
      if (mg == 1) objectNormal = rotX(objectNormal, ang);
      if (mg == 2) objectNormal = rotX(objectNormal, th);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      if (cid == 2 && bald > 0.5) transformed = vec3(0.0, 3.3, 0.0);
      if (mg == 1) { vec3 q = transformed - vec3(0.0, 2.92, 0.0); q.x *= mix(1.0, sq, clamp(length(q.yz) / 1.1, 0.0, 1.0)); transformed = vec3(0.0, 2.92, 0.0) + rotX(q, ang); }
      if (mg == 2) transformed = vec3(0.0, 1.66, 0.95) + rotX(transformed - vec3(0.0, 1.66, 0.95), th);
      if (mg <= 1) transformed += vec3(0.0, sin(th) + bob, 1.0 - cos(th));
      transformed.y += jump;`),e.fragmentShader=`uniform float uSelf;
varying vec3 vCol;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= vCol;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * uSelf;`)},t}function zr(i,t){let e=new kn,n=t.self||[.72,.62,.48],s=r=>r-Math.floor(r);for(let r of[0,1,2]){let o=i.filter(u=>u.d===r);if(!o.length)continue;let a=f_(r),A=o.length,l=[0,1,2,3].map(()=>new Float32Array(A*4)),c=new ks(a,p_(n[r]),A);o.forEach((u,h)=>{let d=u.sc||1,m=.93+.16*s(u.ph*5.31),y=.95+.1*s(u.ph*3.17);hr.setFromAxisAngle(tu,u.yaw),fr.set(u.x,u.y,u.z),ur.set(d*m,d*y,d*m),c.setMatrixAt(h,lc.compose(fr,hr,ur));let g=(p,v,R)=>{Ac.set(v).multiplyScalar(u.k),p[h*4]=Ac.r,p[h*4+1]=Ac.g,p[h*4+2]=Ac.b,p[h*4+3]=R};g(l[0],u.shirt,u.ph),g(l[1],u.skin,u.fan),g(l[2],u.hair,(u.sleeve?1:0)+(u.bald?2:0)),g(l[3],u.pants,u.k)}),l.forEach((u,h)=>a.setAttribute("c"+h,new tr(u,4))),c.frustumCulled=!1,c.castShadow=!!t.shadow&&r===0,c.receiveShadow=!1,e.add(c)}if(t.chairs){let r=t.chairs,o=d_(),a=new br({color:t.chairCol||"#1a2030"}),A=new ks(o,a,r.length);r.forEach((l,c)=>{hr.setFromAxisAngle(tu,l.yaw),fr.set(l.x,l.y,l.z),ur.set(1,1,1),A.setMatrixAt(c,lc.compose(fr,hr,ur))}),A.frustumCulled=!1,e.add(A)}return e}function eu(i,t,e){let n=[],a=[[i-e,t-e,0],[-(i-e),t-e,Math.PI/2],[-(i-e),-(t-e),Math.PI],[i-e,-(t-e),Math.PI*1.5]];for(let[A,l,c]of a)for(let u=0;u<=24;u++){let h=c+Math.PI/2*u/24;n.push([47+A+e*Math.cos(h),25+l+e*Math.sin(h),h])}return n.push(n[0]),n}function m_(i,t,e){let n=[],s=e;for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[A,l]=i[r],c=Math.hypot(A-o,l-a);if(!(c<1e-6)){for(;s<=c;){let u=s/c,h=o+(A-o)*u,d=a+(l-a)*u,m=-(l-a)/c,y=(A-o)/c;m*(47-h)+y*(25-d)<0&&(m=-m,y=-y),n.push({x:h,z:d,nx:m,nz:y}),s+=t}s-=c}}return n}function g_(i){let t=Math.abs(i.x-47),e=Math.abs(i.z-25);return t<54&&e>30?t%22<1.7:e<32&&t>52?e%22<1.7:(Math.atan2(i.z-25,i.x-47)*60%24+24)%24<1.7}function nu(i,t,e){let n=[],s=[],r=[],{hw:o,hd:a,rad:A,depth:l,y0:c,y1:u,rows:h,sp:d,occ:m,detail:y,k0:g,k1:p}=i,v=l/h,R=(u-c)/h;for(let w=0;w<h;w++){let b=c+w*R,S=w*v,x=eu(o+S+1.15,a+S+1.15,A+S+1.15),T=w/Math.max(1,h-1),I=g+(p-g)*T,P=m[0]+(m[1]-m[0])*T;for(let G of m_(x,d,w%2*d*.5)){if(g_(G))continue;let z=Math.atan2(G.nx,G.nz);i.chairs&&w<i.chairs&&s.push({x:G.x,y:b,z:G.z,yaw:z}),!(t()>P)&&n.push(kr(G.x,b,G.z,z+(t()-.5)*.3,w<y[0]?0:w<y[1]?1:2,I,t,e))}r.push([o+S,a+S,A+S,b,b+R,v])}return{seats:n,chairs:s,steps:r}}function kr(i,t,e,n,s,r,o,a){let A=o()<a.awayShare,l=A?a.away[Math.floor(o()*a.away.length)]:o()<.42?a.home[Math.floor(o()*a.home.length)]:a.mix[Math.floor(o()*a.mix.length)];return{x:i,y:t,z:e,yaw:n,d:s,k:r,ph:o(),fan:A?0:1,shirt:l,skin:a.skin[Math.floor(o()*a.skin.length)],hair:a.hair[Math.floor(o()*a.hair.length)],pants:a.pants[Math.floor(o()*a.pants.length)],sleeve:o()<.45,bald:o()<.12}}function iu(i,t){let e=[],n=[];for(let[o,a,A,l,c,u]of i){let h=eu(o,a,A),d=eu(o+u,a+u,A+u),m=Math.min(h.length,d.length),y=e.length/3;for(let g=0;g<m;g++)e.push(h[g][0],l,h[g][1],d[g][0],l,d[g][1],d[g][0],c,d[g][1]);for(let g=0;g<m-1;g++){let p=y+g*3,v=p+3;n.push(p,p+1,v,p+1,v+1,v,p+1,p+2,v+1,p+2,v+2,v+1)}}let s=new ln;s.setAttribute("position",new Re(e,3)),s.setIndex(n),s.computeVertexNormals();let r=new br({color:t,side:jn});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.35;`)},new me(s,r)}function Oo(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function x_(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function zo(i,t){let e=new Ei(i);return e.colorSpace=Mn,t&&(e.wrapS=oo),e.anisotropy=8,e}function kd(i,t){let[s,r]=Oo(2048,96),o=r.createLinearGradient(0,0,2048,0);o.addColorStop(0,i[0]),o.addColorStop(.5,i[1]),o.addColorStop(1,i[0]),r.fillStyle=o,r.fillRect(0,0,2048,96),r.fillStyle="rgba(0,0,0,0.28)",r.fillRect(0,0,2048,7),r.fillRect(0,89,2048,7),r.font="900 54px Figtree, Arial Black, Arial, sans-serif",r.textBaseline="middle",r.fillStyle="#ffffff";let a=30,A=0;for(;a<2048;){let l=t[A%t.length];r.fillText(l,a,96/2+2),a+=r.measureText(l).width+70,r.fillText("\u2022",a-46,96/2),A++}return zo(s,!0)}function v_(){let[i,t]=Oo(8,64),e=t.createLinearGradient(0,0,0,64);return e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.5,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,8,64),zo(i,!1)}function ou(i,t,e,n){let s=[],a=[[i-e,t-e,0],[-(i-e),t-e,Math.PI/2],[-(i-e),-(t-e),Math.PI],[i-e,-(t-e),Math.PI*1.5]];for(let[A,l,c]of a)for(let u=0;u<=n;u++){let h=c+Math.PI/2*u/n;s.push([47+A+e*Math.cos(h),25+l+e*Math.sin(h)])}return s.push(s[0]),s}function __(i,t,e,n,s,r,o){let a=ou(i,t,e,o),A=ou(i+n,t+n,e+n,o),l=[],c=[],u=[],h=0;for(let m=0;m<a.length;m++)if(m&&(h+=Math.hypot(a[m][0]-a[m-1][0],a[m][1]-a[m-1][1])),l.push(a[m][0],s,a[m][1],A[m][0],r,A[m][1]),c.push(h/90,0,h/90,1),m){let y=2*(m-1);u.push(y,y+1,y+2,y+1,y+3,y+2)}let d=new ln;return d.setAttribute("position",new Re(l,3)),d.setAttribute("uv",new Re(c,2)),d.setIndex(u),d}function y_(i,t){let[s,r]=Oo(1024,256);r.fillStyle="#0b0f18",r.fillRect(0,0,1024,256);let o=[...i.home,...i.home,...i.mix,...i.mix];for(let a=0;a<18;a++)for(let A=0;A<120;A++){if(t()<.2)continue;let l=(A+a%2*.5)/120*1024,c=256-(a+.5)/18*256;r.fillStyle=o[Math.floor(t()*o.length)],r.fillRect(l-2.5,c-4,5,7),r.fillStyle=i.skin[Math.floor(t()*i.skin.length)],r.fillRect(l-1.6,c-8,3.2,3.5)}return zo(s,!0)}function su(i,t,e,n,s,r){let o=ou(i,t,e,r),a=[],A=[],l=[],c=0;for(let h=0;h<o.length;h++)if(h&&(c+=Math.hypot(o[h][0]-o[h-1][0],o[h][1]-o[h-1][1])),a.push(o[h][0],n,o[h][1],o[h][0],s,o[h][1]),A.push(c/60,0,c/60,1),h){let d=2*(h-1);l.push(d,d+2,d+1,d+1,d+2,d+3)}let u=new ln;return u.setAttribute("position",new Re(a,3)),u.setAttribute("uv",new Re(A,2)),u.setIndex(l),u}var ls={tex:{value:null},mat:{value:new Ne},k:{value:0},texel:{value:new Be(1/512,1/512)}};function M_(i){let t=new rn({map:i,roughness:.3,metalness:0,envMapIntensity:.25});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{tRefl:ls.tex,uReflMat:ls.mat,uReflK:ls.k,uReflTexel:ls.texel}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uReflMat;
varying vec4 vRefl;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRefl = uReflMat * vec4(transformed, 1.0);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tRefl;
uniform float uReflK;
uniform vec2 uReflTexel;
varying vec4 vRefl;`).replace("#include <map_fragment>",`#include <map_fragment>
  { float l = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = max(mix(vec3(l), diffuseColor.rgb, 1.25), 0.0) * 0.9; }`).replace("#include <opaque_fragment>",`if (uReflK > 0.0) {
    vec2 ruv = vRefl.xy / vRefl.w, o = uReflTexel * 1.4;
    vec3 rc = texture2D(tRefl, ruv).rgb * 0.24
      + (texture2D(tRefl, ruv + vec2(o.x, 0.6 * o.y)).rgb + texture2D(tRefl, ruv - vec2(o.x, 0.6 * o.y)).rgb
       + texture2D(tRefl, ruv + vec2(-0.6 * o.x, o.y)).rgb + texture2D(tRefl, ruv - vec2(-0.6 * o.x, o.y)).rgb) * 0.13
      + (texture2D(tRefl, ruv + vec2(1.9 * o.x, -0.3 * o.y)).rgb + texture2D(tRefl, ruv - vec2(1.9 * o.x, -0.3 * o.y)).rgb
       + texture2D(tRefl, ruv + vec2(0.3 * o.x, 1.9 * o.y)).rgb + texture2D(tRefl, ruv - vec2(0.3 * o.x, 1.9 * o.y)).rgb) * 0.06;
    float ndv = clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
    float F = uReflK * (0.26 + 0.74 * pow(1.0 - ndv, 2.0));
    outgoingLight = outgoingLight * (1.0 - 0.6 * F) + rc * F;
  }
  #include <opaque_fragment>`)},t}var ru=7,dr=12;function w_(i){let t=[];for(let a=0;a<ru;a++){let A=a/(ru-1),l=9.96-1.3*A,c=.72-.3*Math.pow(A,.75);for(let u=0;u<dr;u++){let h=(u+a%2*.5)/dr*Math.PI*2;t.push([i+c*Math.cos(h),l,25+c*Math.sin(h),A,h,c])}}let e=[];for(let a=0;a<ru-1;a++)for(let A=0;A<dr;A++){let l=a*dr+A,c=(a+1)*dr+A,u=(a+1)*dr+(A+(a%2?1:dr-1))%dr;e.push(l,c,l,u)}let n=new Float32Array(t.length*3),s=new ln;s.setAttribute("position",new Re(n,3)),s.setIndex(e);let r=new go(s,new wr({color:"#eeeeee",transparent:!0,opacity:.72}));r.frustumCulled=!1;let o={obj:r,base:t,rcx:i};return au(o,0,0,0,0),o}function au(i,t,e,n,s){let r=i.obj.geometry.attributes.position,o=i.base;for(let a=0;a<o.length;a++){let[A,l,c,u,h,d]=o[a],m=Math.pow(u,1.7),y=d*(1+n*Math.sin(Math.PI*Math.min(1,u*1.3)));r.setXYZ(a,i.rcx+y*Math.cos(h)+t*m,l-s*m,25+y*Math.sin(h)+e*m)}r.needsUpdate=!0}var Uo=(()=>{let i=document.createElement("canvas");i.width=256,i.height=128;let t=new Ei(i);return t.colorSpace=Mn,t.userData.shared=!0,{c:i,t,key:""}})();function Au(i){if(!i)return;let t=i.s>=60||i.s===Math.floor(i.s)&&!i.bz?Math.floor(i.s/60)+":"+String(Math.floor(i.s%60)).padStart(2,"0"):i.s.toFixed(1);if(t===Uo.key)return;Uo.key=t;let e=Uo.c.getContext("2d");e.fillStyle="#070707",e.fillRect(0,0,256,128),e.font="900 86px 'Courier New', monospace",e.textAlign="center",e.textBaseline="middle",e.fillStyle="rgba(255,40,30,0.16)",e.fillText("8:88",128,66),e.fillStyle="#ff3324",e.shadowColor="#ff2a1a",e.shadowBlur=14,e.fillText(t,128,66),Uo.t.needsUpdate=!0}function Hd(i,t){let e=new kn,n=i?-1:1,s=47+n*43,r=new rn({color:"#dfe9f5",transparent:!0,opacity:.16,roughness:.05,metalness:.1,envMapIntensity:1.4,depthWrite:!1}),o=new rn({color:"#f5f7fa",roughness:.4}),a=new me(new cn(.12,3.5,6),r);a.position.set(s+n*.06,11.25,25),e.add(a);let A=(S,x,T,I)=>{let P=new me(new cn(.14,T,I),o);P.position.set(s+n*.02,S,x),e.add(P)};A(13-.08,25,.16,6),A(9.5+.08,25,.16,6),A(11.25,22.08,3.5,.16),A(11.25,27.92,3.5,.16),A(11.5,25,.12,2.1),A(10.75,23.98,1.5,.12),A(10.75,26.02,1.5,.12),A(10.02,25,.12,2.1);let l=new rn({color:"#ff5a12",roughness:.35,metalness:.45}),c=new me(new vo(.76,.05,12,48),l);c.rotation.x=Math.PI/2,c.position.set(47+n*41.75,10,25),c.castShadow=!0,e.add(c);let u=new me(new vo(.73,.022,8,48),l);u.rotation.x=Math.PI/2,u.position.set(47+n*41.75,9.95,25),e.add(u);let h=new me(new cn(.55,.12,.35),l);h.position.set(s-n*.3,10,25),e.add(h);let d=w_(47+n*41.75);e.add(d.obj);let m=new Pn({color:"#ff2216",toneMapped:!1}),y=new kn;for(let[S,x,T,I]of[[13,25,.1,6.06],[9.5,25,.1,6.06],[11.25,21.98,3.6,.1],[11.25,28.02,3.6,.1]]){let P=new me(new cn(.16,T,I),m);P.position.set(s+n*.03,S,x),y.add(P)}y.visible=!1,e.add(y);let g=new me(new cn(.7,1.15,2.3),[new Pn({map:Uo.t,toneMapped:!1}),new Pn({map:Uo.t,toneMapped:!1}),o,o,o,o]);g.position.set(s+n*.3,13.62,25),g.scale.x=1,e.add(g);let p=new rn({color:t,roughness:.7}),v=new me(new cn(4.2,3.2,5.2),p);v.position.set(47+n*53.2,1.6,25),v.castShadow=!0,v.receiveShadow=!0,e.add(v);let R=new rn({color:"#2a2f38",roughness:.5,metalness:.6}),w=new me(new cn(1,9.5,1.2),p);w.position.set(47+n*52.6,7.8,25),w.castShadow=!0,e.add(w);let b=new me(new cn(9.6,.5,.7),R);return b.position.set(47+n*48,12,25),b.rotation.z=n*.12,b.castShadow=!0,e.add(b),{g:e,net:d,rim:c,led:y}}function Gd(i,t,e,n,s,r,o){let a="Figtree, Arial Black, Arial, sans-serif",A=s.q<=4?s.q+". KWARTA":s.q===5?"DOGRYWKA":s.q-4+". DOGR.",l=s.s>=60||s.s===Math.floor(s.s)&&!s.bz?Math.floor(s.s/60)+":"+String(Math.floor(s.s%60)).padStart(2,"0"):"0:"+(s.s<10?"0":"")+s.s.toFixed(1).replace(".",",");i.fillStyle="#05070d",i.fillRect(0,0,t,e);let c=(u,h,d)=>{let m=i.createLinearGradient(h,0,d,0);m.addColorStop(0,u),m.addColorStop(1,"rgba(5,7,13,0)"),i.fillStyle=m,i.fillRect(Math.min(h,d),0,Math.abs(d-h),e)};if(i.textAlign="center",i.textBaseline="middle",o){i.globalAlpha=.7,c(n.vc,0,t*.5),c(n.hc,t,t*.5),i.globalAlpha=1;let u=e*.42;r.a&&i.drawImage(r.a,t*.05,e*.1,u,u),r.h&&i.drawImage(r.h,t*.95-u,e*.1,u,u),i.fillStyle="#ffffff",i.font="900 "+Math.round(e*.4)+"px "+a,i.fillText(String(s.sa),t*.37,e*.36),i.fillText(String(s.sh),t*.63,e*.36),i.font="800 "+Math.round(e*.1)+"px "+a,i.fillText(n.away,t*.05+u/2,e*.62),i.fillText(n.home,t*.95-u/2,e*.62),i.fillStyle="#fbbf24",i.font="900 "+Math.round(e*.085)+"px "+a,i.fillText(A,t*.5,e*.6),i.fillStyle="#ffffff",i.font="800 "+Math.round(e*.11)+"px "+a,i.fillText(l,t*.5,e*.71),i.fillStyle="#0b0d12",i.fillRect(0,e*.82,t,e*.18),i.fillStyle=n.hc,i.fillRect(0,e*.82,t,e*.014),i.fillStyle="#e6e9ef",i.font="800 "+Math.round(e*.075)+"px "+a,i.fillText("MORNINGBALL  \xB7  "+(n.name||"").toUpperCase()+"  \xB7  "+n.n+" "+(n.aw||"AST").toUpperCase(),t*.5,e*.915)}else{i.globalAlpha=.65,c(n.vc,0,t),i.globalAlpha=1;let u=i.createLinearGradient(0,e*.42,0,e*.84);u.addColorStop(0,"rgba(5,7,13,0)"),u.addColorStop(1,n.hc),i.globalAlpha=.75,i.fillStyle=u,i.fillRect(0,e*.42,t,e*.42),i.globalAlpha=1;let h=e*.3;for(let[d,m,y,g]of[[r.a,n.away,s.sa,.22],[r.h,n.home,s.sh,.6]])d&&i.drawImage(d,t*.06,e*g-h/2,h,h),i.fillStyle="#ffffff",i.font="800 "+Math.round(e*.1)+"px "+a,i.textAlign="left",i.fillText(m,t*.08+h,e*g),i.textAlign="right",i.font="900 "+Math.round(e*.27)+"px "+a,i.fillText(String(y),t*.95,e*g+e*.01);i.textAlign="center",i.fillStyle="#0b0d12",i.fillRect(0,e*.84,t,e*.16),i.fillStyle="#fbbf24",i.font="900 "+Math.round(e*.085)+"px "+a,i.fillText(A+"  "+l,t*.5,e*.92)}}function S_(i,t){let e=new kn,n=44,s=16,r=30,o=19,a={},[A,l]=Oo(1024,512),[c,u]=Oo(640,512),h=zo(A),d=zo(c),m=new Pn({map:h,toneMapped:!1}),y=new Pn({map:d,toneMapped:!1}),g=new rn({color:"#0b0d13",roughness:.55,metalness:.4}),p=new me(new cn(r,s,o),[y,y,g,g,m,m]);p.position.set(47,n+s/2,25),e.add(p);for(let[V,Z,K]of[[n+s+1,2,1],[n-1,2,1],[n-3.6,2.4,.62]]){let J=new me(new cn(r*K+.4,Z,o*K+.4),[t,t,g,g,t,t]);J.position.set(47,V,25),e.add(J)}let v=new me(new cn(r*.75,6,o*.75),g);v.position.set(47,n+s+5,25),e.add(v);let[R,w]=Oo(256,256);w.shadowColor="#ffffff",w.shadowBlur=34,w.fillStyle="#ffffff",w.fillRect(40,40,176,176),w.globalCompositeOperation="destination-out",w.shadowBlur=0,w.fillRect(40,40,176,176);let b=new Pn({map:zo(R),color:new ge(i.hc||"#ffffff").lerp(new ge("#ffffff"),.55).multiplyScalar(.9),transparent:!0,blending:Eo,depthWrite:!1,toneMapped:!1,side:jn}),S=256/176;for(let[V,Z,K]of[[r,0,1],[r,0,-1],[o,1,0],[o,-1,0]]){let J=new me(new Hn(V*S,s*S),b);J.position.set(47+Z*(o/2*0+(Z?r/2:0)+.15),n+s/2,25+K*((K?o/2:0)+.15)),J.rotation.y=Z?Math.PI/2:0,e.add(J)}let x=[];for(let[V,Z]of[[-1,-1],[1,-1],[1,1],[-1,1]])x.push(47+V*r*.33,n+s+8,25+Z*o*.33,47+V*r*.45,118,25+Z*o*.45);let T=new ln;T.setAttribute("position",new Re(x,3)),e.add(new go(T,new wr({color:"#2a303b"})));let I=null,P=!1,G="";function z(){if(!I)return;let V=I,Z=V.a-(!P&&i.side==="a"&&V.p||0),K=V.h-(!P&&i.side==="h"&&V.p||0),J=[Z,K,V.q,V.s,!!a.a,!!a.h].join(":");if(J===G)return;G=J;let j=Object.assign({},V,{sa:Z,sh:K});Gd(l,1024,512,i,j,a,!0),Gd(u,640,512,i,j,a,!1),h.needsUpdate=!0,d.needsUpdate=!0}function N(V,Z){V&&(I=V),P=!!Z,z()}for(let V of["a","h"]){let Z=i["l"+V];if(!Z)continue;let K=new Image;K.onload=()=>{a[V]=K,z()},K.src=Z}return{g:e,update:N}}function Vd(i,t,e){let n=new kn,s=[i.hc,i.hc2],r=(i.arena||"MB").split("").reduce((X,H)=>X*31+H.charCodeAt(0)>>>0,7);t.colorSpace=Mn,t.anisotropy=Math.min(8,e||8);let o=new me(new Hn(106,60.8),M_(t));o.rotation.x=-Math.PI/2,o.position.set(47,0,24),o.receiveShadow=!0,o.layers.set(1),n.add(o);let a=new me(new Hn(320,260),new rn({color:"#0b0e14",roughness:.9}));a.rotation.x=-Math.PI/2,a.position.set(47,-.02,25),a.receiveShadow=!0,a.layers.set(1),n.add(a);let A=x_(r^625341585),l={home:[s[0],s[1],s[0]],away:[i.vc,i.vc2],awayShare:.08,mix:["#f2f2f2","#f2f2f2","#16181d","#16181d","#2b2f38","#8f949e","#b8322f","#2f6fd6","#3f7d4e","#d9a441"],skin:["#f1c7a5","#e0b08a","#c68f66","#a8714c","#7f5036","#5a3825","#3f271a"],hair:["#14110f","#14110f","#2a1d14","#4a3222","#8a6a3a","#c9b48a","#6b6b6b"],pants:["#1d2129","#2a3446","#3b4e72","#5a5f69","#c2b59b","#1d2129"]},c=nu({hw:70,hd:48,rad:16,depth:52,y0:.6,y1:27,rows:18,sp:2.5,occ:[.9,.72],detail:[7,13],k0:1,k1:.72,chairs:18},A,l),u=nu({hw:126,hd:104,rad:72,depth:50,y0:35,y1:74,rows:16,sp:3.2,occ:[.6,.45],detail:[0,0],k0:.55,k1:.14},A,l),h=[iu(c.steps,"#121722"),zr(c.seats,{chairs:c.chairs,chairCol:"#161c2a"}),iu(u.steps,"#0b0e15"),zr(u.seats,{})];for(let X of h)X.traverse(H=>H.layers.set(1)),n.add(X);let d=new me(__(70,48,16,52,.6,27,10),new Pn({map:y_(l,A),color:new ge(.55,.55,.6),side:jn}));d.layers.set(2),n.add(d);let m=[],y=[];for(let[X,H]of[[57.4,0],[60.4,1.4]])for(let ot=1.2;ot<=93;ot+=2.3)A()>.1&&m.push(kr(ot,H,X,Math.PI,0,1,A,l)),y.push({x:ot,y:H,z:X,yaw:Math.PI});for(let X of[-1,1])for(let H=3;H<=47;H+=2.3){if(Math.abs(H-25)<4.5)continue;let ot=47+X*58,at=X>0?-Math.PI/2:Math.PI/2;A()>.18&&m.push(kr(ot,0,H,at,0,1,A,l)),y.push({x:ot,y:0,z:H,yaw:at})}n.add(zr(m,{chairs:y,chairCol:"#10141d",shadow:!0}));let g=[],p=[];for(let X of[-1,1])for(let H of[9.6,12.4,15.2,34.8,37.6,40.4]){if(A()<.2)continue;let ot=47+X*(49.4+A()*.8),at=(X>0?-Math.PI/2:Math.PI/2)+(A()-.5)*.6,Ct=kr(ot,-1.05,H,at,0,.9,A,l);g.push(Object.assign(Ct,{shirt:A()<.7?"#15171c":"#3a3f4a",pants:"#15171c",sleeve:!0,fan:2})),p.push(new Ne().compose(new D(ot,-1.05,H),new dn().setFromAxisAngle(new D(0,1,0),at),new D(1,1,1)))}n.add(zr(g,{}));let v=new cn(.42,.34,.3).translate(.05,3.32,.42),R=new zi(.11,.13,.62,10).rotateX(Math.PI/2).translate(.05,3.3,.86),w=new ks(v,new rn({color:"#0c0d10",roughness:.45,metalness:.3}),p.length),b=new ks(R,new rn({color:"#16181d",roughness:.3,metalness:.5}),p.length);p.forEach((X,H)=>{w.setMatrixAt(H,X),b.setMatrixAt(H,X)}),n.add(w,b);let S=new me(new cn(96,1.4,3.2),new rn({color:"#0e121a",roughness:.8}));S.position.set(47,.7,61.2),n.add(S);let x=new me(su(121.5,99.5,67.5,26.5,35.2,10),new Pn({color:"#05070b",side:jn}));n.add(x);let T=["MORNINGBALL",(i.arena||"").toUpperCase(),(i.city||"").toUpperCase()].filter(Boolean),I=kd(s,T),P=new Pn({map:I,toneMapped:!1,side:jn}),G=v_(),z=new Pn({map:G,color:new ge(s[0]).lerp(new ge("#ffffff"),.3),transparent:!0,opacity:.8,blending:Eo,depthWrite:!1,toneMapped:!1,side:jn}),N=[];for(let[X,H,ot]of[[28.2,31.6,0],[76.5,79,0]]){let at=X<40?122:176,Ct=X<40?100:154,Pt=X<40?68:122,Bt=new me(su(at-ot,Ct-ot,Pt-ot,X,H,10),P.clone());Bt.material.map=I.clone(),n.add(Bt),N.push(Bt);let Ht=new me(su(at-.6,Ct-.6,Pt-.6,X-3.2,H+3.2,10),z);n.add(Ht)}let V=kd(s,i.ledw||["MORNINGBALL",(i.short||"").toUpperCase(),"ASYSTY",(i.arena||"").toUpperCase()].filter(Boolean)),Z=new Pn({map:V,toneMapped:!1}),K=new me(new cn(30,2.6,2.4),new rn({color:"#10141c",roughness:.6}));K.position.set(47,1.3,-11.6),n.add(K);let J=new me(new Hn(30,2.2),Z);J.position.set(47,1.35,-10.38),n.add(J),N.push(J);for(let[X,H]of[[-2,30.5],[63.5,96]]){let ot=H-X,at=new me(new Hn(ot,2),new Pn({map:V.clone(),toneMapped:!1}));at.material.map.repeat.set(ot/30,1),at.position.set((X+H)/2,1.05,-10),n.add(at),N.push(at);let Ct=new me(new cn(ot,2.1,.4),new rn({color:"#0c0f15",roughness:.7}));Ct.position.set((X+H)/2,1.05,-10.25),n.add(Ct)}let j=[];for(let[X,H,ot]of[[96,74,104],[132,108,112],[60,42,98]])for(let at=0;at<140;at++){let Ct=at/140*Math.PI*2;j.push(47+X*Math.cos(Ct),ot+2*Math.sin(Ct*3),25+H*Math.sin(Ct))}let ft=new ln;ft.setAttribute("position",new Re(j,3)),n.add(new ha(ft,new xo({color:"#fff6e0",size:3.2,sizeAttenuation:!1,toneMapped:!1})));let _t=[Hd(!1,i.hc),Hd(!0,i.hc)];_t.forEach(X=>n.add(X.g));let St=new Pn({map:I.clone(),toneMapped:!1});N.push({material:St});let wt=S_(i,St);n.add(wt.g);let Zt=(X,H,ot,at)=>{let Ct=[],Pt=[];for(let Bt=0;Bt<12;Bt++){let Ht=X+Bt*1.72,ce=-5.4;if(Pt.push({x:Ht,y:0,z:ce,yaw:0}),A()<.14)continue;let te=kr(Ht,0,ce,(A()-.5)*.4,0,1,A,l);Ct.push(Object.assign(te,{shirt:A()<.7?H:ot,pants:A()<.6?H:"#16181d",sleeve:!0,fan:at,sc:1.16,bald:A()<.25}))}return zr(Ct,{chairs:Pt,chairCol:H,shadow:!0})};n.add(Zt(12.2,i.hc,i.hc2,1),Zt(62.8,i.vc,i.vc2,0));let q=[];for(let X=0;X<6;X++){let H=kr(35+X*4.8,0,-13.7,0,0,1,A,l);q.push(Object.assign(H,{shirt:X%3===1?"#7a7f89":"#1b1e25",pants:"#1b1e25",sleeve:!0,fan:2}))}return n.add(zr(q,{})),{grp:n,leds:N,baskets:_t,floor:o,jumbo:wt}}function Xd(i,t){for(let e of i.leds)e.material.map&&(e.material.map.offset.x=t*.02%1)}var b_=9.1,Wd=1,E_=.9,Qd=4,lu=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function C_(){let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,128);e.addColorStop(0,"#e07a2e"),e.addColorStop(1,"#c45f1c"),t.fillStyle=e,t.fillRect(0,0,256,128);for(let s=0;s<2600;s++)t.fillStyle=Math.random()<.5?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.05)",t.fillRect(Math.random()*256,Math.random()*128,1.5,1.5);t.strokeStyle="#1c120c",t.lineWidth=3.2,t.beginPath(),t.moveTo(0,64),t.lineTo(256,64),t.stroke(),t.beginPath(),t.moveTo(64,0),t.lineTo(64,128),t.moveTo(192,0),t.lineTo(192,128),t.stroke(),t.beginPath(),t.ellipse(0,64,40,64,0,-Math.PI/2,Math.PI/2),t.stroke(),t.beginPath(),t.ellipse(256,64,40,64,0,Math.PI/2,Math.PI*1.5),t.stroke(),t.beginPath(),t.ellipse(128,64,40,64,0,0,Math.PI*2),t.stroke();let n=new Ei(i);return n.colorSpace=Mn,n}function T_(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,32);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Ei(i)}var Ga=null;function P_(i,t){let e=new uo,n=(a,A,l)=>new Pn({color:new ge(a).multiplyScalar(A),side:l||0});e.add(new me(new Ci(400,32,16),n("#04060b",1,Kn)));let s=new me(new Sr(70,32),n("#6b4524",.55));s.rotation.x=-Math.PI/2,s.position.y=-7,e.add(s);let r=(a,A,l,c,u)=>{let h=new me(new zi(a,a,l-A,48,1,!0),n(c,u,Kn));h.position.y=(A+l)/2,e.add(h)};r(95,-7,16,"#1a2233",.3),r(115,21,25,t.hc||"#1d428a",2.2),r(165,69,72,t.hc||"#1d428a",1.4);for(let a=0;a<18;a++){let A=a/18*Math.PI*2,l=new me(new cn(7,1,7),n("#fff3df",14));l.position.set(72*Math.cos(A),92,56*Math.sin(A)),e.add(l)}(!Ga||Ga._r!==i)&&(Ga=new Ro(i),Ga._r=i);let o=Ga.fromScene(e,.02,.1,1e3).texture;return e.traverse(a=>{a.geometry&&a.geometry.dispose(),a.material&&a.material.dispose()}),o}function R_(i){i.root.updateMatrixWorld(!0);let t=i.root.matrixWorld.clone().invert(),e=new Map;i.root.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(let o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&r.deleteAttribute(o);r.attributes.uv||r.setAttribute("uv",new Re(new Float32Array(r.attributes.position.count*2),2)),r.applyMatrix4(t.clone().multiply(s.matrixWorld)),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(r)});let n=new kn;n.position.copy(i.root.position),n.rotation.copy(i.root.rotation);for(let[s,r]of e){let o=Bo(r);if(o){let a=new me(o,s);a.castShadow=!0,n.add(a)}}return n}function hc(i){let t=parseInt(i.slice(1),16);return(.299*(t>>16)+.587*(t>>8&255)+.114*(t&255))/255}function qd(i,t,e){e=e||{},e=e||{};let n=i.querySelector(".s3w"),s=n.querySelector("canvas"),r=new tc({canvas:s,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.capture});s.addEventListener("webglcontextlost",k=>{k.preventDefault(),u=!1,l&&cancelAnimationFrame(l),l=0,e.onLost&&e.onLost()}),r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),r.toneMapping=wa,r.toneMappingExposure=.95,r.outputColorSpace=Mn,r.shadowMap.enabled=!0,r.shadowMap.type=Er;let o=new hi(48,.8,.5,900);o.layers.enable(1);let a=-.35,A=!1,l=0,c=0,u=typeof IntersectionObserver!="function",h=0,d=e.onCaption||(()=>{}),m=e.onSeg||(()=>{}),y=e.onTick||(()=>{}),g={i:-1,made:null},p={pos:new D,look:new D,init:!1},v={a:Nr(),b:Nr(),c:Nr(),d:Nr(),e:Nr()},R=1/30,w=0,b=e.quality!=null?e.quality:2,S=.5,x=0,T=0,I=0,P=!!t.reel,G=P?t.games:[t],z=Array.isArray(e.floorTex)?e.floorTex:[e.floorTex],N=[];function V(k){return N[k]||(N[k]=J(G[k],z[k]||z[0]),N[k].refl.visible=b>=1,j(N[k])),N[k]}function Z(k){let Y=N[k];if(!Y)return;N[k]=null;let lt=new Set,ut=dt=>{for(let M in dt){let _=dt[M];_&&_.isTexture&&!_.userData.shared&&!lt.has(_)&&(lt.add(_),_.dispose())}};Y.scene.traverse(dt=>{dt.geometry&&!lt.has(dt.geometry)&&(lt.add(dt.geometry),dt.geometry.dispose());for(let M of[].concat(dt.material||[]))if(!lt.has(M)){if(lt.add(M),ut(M),M.uniforms)for(let _ of Object.values(M.uniforms))_&&_.value&&_.value.isTexture&&!_.value.userData.shared&&_.value.dispose();M.dispose()}dt.isLight&&dt.shadow&&dt.shadow.map&&(dt.shadow.map.dispose(),dt.shadow.map=null)}),Y.refl.getRenderTarget().dispose(),Y.scene.environment&&Y.scene.environment.dispose()}function K(){let k=window.devicePixelRatio||1;r.setPixelRatio(b>=2?Math.min(2,k):b===1?Math.min(1.5,k):1),S=b>=2?.5:.36;for(let Y of N)Y&&(Y.refl.visible=b>=1);ls.k.value=b>=1?.92:0}K();function J(k,Y){let lt=new uo;lt.background=new ge("#010204"),lt.fog=new aa("#010204",120,300),lt.environment=P_(r,k),lt.add(new xa("#9aabc9","#3a2614",.34));let ut=new ya("#fff1dc",3.5,0,.64,.32,0);ut.position.set(47,95,30),ut.target.position.set(47,0,25),ut.castShadow=!0,ut.shadow.mapSize.set(2048,2048),ut.shadow.camera.near=40,ut.shadow.camera.far=140,ut.shadow.bias=-4e-4,ut.shadow.normalBias=.02,lt.add(ut,ut.target);let dt=new Mo("#c9dcff",.35);dt.position.set(-40,50,-60),lt.add(dt);let M=new Mo("#fff4e6",.55);M.position.set(47,40,110),M.target.position.set(47,0,25),lt.add(M,M.target),e.logos&&(k=Object.assign({},k),k.la||(k.la=e.logos.a),k.lh||(k.lh=e.logos.h));let _=Vd(k,Y,r.capabilities.getMaxAnisotropy());lt.add(_.grp);let F=new Fa(new Hn(106,60.8),{textureWidth:256,textureHeight:256,clipBias:.002,multisample:0});F.rotation.x=-Math.PI/2,F.position.set(47,0,24),F.renderOrder=-10,F.material.colorWrite=!1,F.material.depthWrite=!1,F.getReflectionCamera(o).layers.set(0),F.getReflectionCamera(o).layers.enable(2),lt.add(F),ls.tex.value=F.getRenderTarget().texture,ls.mat.value=F.material.uniforms.textureMatrix.value;let et=k.c,rt=k.jt||(hc(et)>.6?"#0b0d12":"#ffffff"),mt=k.co,ht=hc(mt)>.6?"#0b0d12":"#ffffff",Q=k.ppl||{},$=(f,C)=>{let B=Q[f]||{};return{sk:B.sk||C,hr:B.hr,hs:B.hs,hb:B.hb,hp:B.hp,bd:B.bd,id:f,sc:B.ht?Math.min(1.14,Math.max(.92,B.ht/76.5)):1}},xt=[["#f4f4f4","#f4f4f4"],["#151515","#151515"],["#151515","#f2f2f2"],["#f4f4f4","#151515"],[null,"#f2f2f2"],["#c8102e","#f2f2f2"],["#8f959c","#f2f2f2"],["#f4f4f4","#a8754a"],["#1d428a","#f2f2f2"],["#e8e1cf","#f2f2f2"],[null,"#151515"],["#f4f4f4","#f4f4f4"]],Lt=(f,C)=>{if(!k.reel||!f.id)return[hc(C)<.3?"#ececec":"#141414","#e9e9e9"];let B=xt[za("but"+f.id)%xt.length];return[B[0]||C,B[1]]},L={ATL:"Hawks",BOS:"Celtics",BKN:"Nets",CHA:"Hornets",CHI:"Bulls",CLE:"Cavaliers",DAL:"Mavericks",DEN:"Nuggets",DET:"Pistons",GSW:"Warriors",HOU:"Rockets",IND:"Pacers",LAC:"Clippers",LAL:"Lakers",MEM:"Grizzlies",MIA:"Heat",MIL:"Bucks",MIN:"Timberwolves",NOP:"Pelicans",NYK:"Knicks",OKC:"Thunder",ORL:"Magic",PHI:"76ers",PHX:"Suns",POR:"Trail Blazers",SAC:"Kings",SAS:"Spurs",TOR:"Raptors",UTA:"Jazz",WAS:"Wizards"},At=L[k.t]||"",yt=L[k.t===k.home?k.away:k.home]||"",Tt=(f,C,B,W,st,It)=>{let[Rt,bt]=Lt(st,f);return Kh({jersey:f,num:C,numFill:B,numEdge:hc(B)>.5?"#0b0d12":"#ffffff",trim:B,name:W,team:It,skin:st.sk||"#8a5a3c",hair:k.reel&&st.hs==="b"?"":st.hr,hs:k.reel?st.hs:null,hb:k.reel?st.hb:null,hp:k.reel?st.hp:null,bd:k.reel?st.bd:null,scale:st.sc,shoe:Rt,sole:bt})},ct={pa:Tt(et,k.j||"",rt,k.short,$(k.id),At),sc:null,ds:Tt(mt,"",ht,"",$(null,"#7a4e33"),yt),dp:Tt(mt,"",ht,"",$(null,"#b07a55"),yt)};for(let f of["pa","ds","dp"])lt.add(ct[f].root);let Ut={},le={},Mt={},Kt=ct.pa,Wt=(f,C,B,W)=>{let st=C[2]||C[1];return f[st]||(f[st]=B?Tt(et,C[0]||"",rt,C[1],$(C[2]),At):Tt(mt,C[0]||"",ht,C[1],$(C[2],W),yt),f[st].root.visible=!1,lt.add(f[st].root)),f[st]};k.plays.forEach(f=>{f.pa&&Wt(Ut,f.pa,!0),f.tr&&f.tr.o&&Wt(le,f.tr.o,!1,"#7a4e33"),f.tr&&f.tr.x&&Wt(Mt,f.tr.x,!0)});function Ot(f,C){let B=f.pa?Wt(Ut,f.pa,!0):Kt,W=C.OB&&f.tr.o?Wt(le,f.tr.o,!1,"#7a4e33"):null,st=C.XA&&f.tr.x?Wt(Mt,f.tr.x,!0):null;for(let It of[Ut,le,Mt])for(let Rt in It){let bt=It[Rt];bt.root.visible=bt===B||bt===W||bt===st}Kt.root.visible=B===Kt,C.solo&&(B.root.visible=!1),ct.pa=B,ct.ob=W,ct.xa=st}let be=[["#c98f66","#2a1c13"],["#6e452d","#121010"],["#e8bc96",""]].map(([f,C])=>{let B=Kh({jersey:"#8f949b",trim:"#202126",pants:"#141519",sock:"#101012",shoe:"#0d0d0f",sole:"#1d1d20",sleeve:!0,skin:f,hair:C,num:""});return lt.add(B.root),B}),$e=(()=>{let f=document.createElement("canvas");f.width=f.height=64;let C=f.getContext("2d"),B=C.createRadialGradient(32,32,1,32,32,31);return B.addColorStop(0,"rgba(0,0,0,0.8)"),B.addColorStop(.5,"rgba(0,0,0,0.38)"),B.addColorStop(1,"rgba(0,0,0,0)"),C.fillStyle=B,C.fillRect(0,0,64,64),new Ei(f)})(),En=Array.from({length:16},()=>{let f=new me(new Sr(1.2,24),new Pn({map:$e,color:"#000000",transparent:!0,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.renderOrder=1,f.layers.set(1),lt.add(f),f});for(let[f,C,B]of[[31.6,"#1b1f28","#e0b08a"],[62.4,"#23262e","#7f5036"]]){let W=Ld({jersey:C,num:"",numFill:"#ffffff",numEdge:"#000000",skin:B,shoe:"#0c0c0e",suit:!0});W.root.position.set(f,0,-2.4),$n(W,Je.stand,{a:0,ph:0}),lt.add(R_(W))}let si={},Ii={},wi=(f,C)=>{let B=(C?"t":"o")+(f[2]||f[1]);if(!Ii[B]){let W=C?Tt(et,f[0]||"",rt,f[1],$(f[2]),At):Tt(mt,f[0]||"",ht,f[1],$(f[2],"#7a4e33"),yt);W.root.visible=!1,lt.add(W.root),Ii[B]=W}return Ii[B]};k.plays.forEach(f=>{(f.tm||[]).forEach(C=>wi(C,!0)),(f.op||[]).forEach(C=>wi(C,!1))});let wn=[],ri=[];function Fn(f){let C=(f.tm||[]).map(W=>wi(W,!0)),B=(f.op||[]).map(W=>wi(W,!1));for(let W of[...wn,...ri])!C.includes(W)&&!B.includes(W)&&(W.root.visible=!1);wn=C,ri=B;for(let W of[...wn,...ri])W.root.visible=!0}let Si=(()=>{let f=(C,B)=>Vt(Ye-C*Math.cos(B*Math.PI/180),he+C*Math.sin(B*Math.PI/180));return{c1:f(22,88),c2:f(22,-88),w1:f(23.8,52),w2:f(23.8,-52),t1:f(24.5,18),t2:f(24.5,-18),d1:f(6,72),d2:f(6,-72),e1:f(15.5,38),e2:f(15.5,-38)}})(),pr={C:["d1","d2","e1","e2","w1","w2"],F:["c1","c2","w1","w2","e1","e2"],G:["w1","w2","t1","t2","c1","c2"]};function Qs(f){if(f._xs)return f._xs;let C=f.p.tm||[],B=f.p.op||[],W=[],st=[],It=[];for(let ae=-.25;ae<=f.tR+.01;ae+=.2)W.push(f.PA.at(ae),f.SC.at(ae));let Rt=C.map((ae,qt)=>qt).sort((ae,qt)=>"CFG".indexOf(C[ae][3]||"F")-"CFG".indexOf(C[qt][3]||"F"));for(let ae of Rt){let qt=pr[C[ae][3]]||pr.F,jt=null,Ft=-1e9;for(let $t of qt){if(st.includes($t))continue;let Yt=Si[$t],we=99;for(let Se of W)we=Math.min(we,Math.hypot(Yt.x-Se.x,Yt.z-Se.z));for(let Se of st)we=Math.min(we,Math.hypot(Yt.x-Si[Se].x,Yt.z-Si[Se].z));let ye=Math.min(we,14)-qt.indexOf($t)*1.2;ye>Ft&&(Ft=ye,jt=$t)}st.push(jt),It[ae]=Si[jt]}let bt=C.map((ae,qt)=>qt),Et=B.map(ae=>{let qt=bt.find(jt=>(C[jt][3]||"F")===(ae[3]||"F"));return qt==null&&(qt=bt[0]),qt!=null&&bt.splice(bt.indexOf(qt),1),qt==null?0:qt});return f._xs={T:It,A:Et}}function Gi(f,C){if(!f.tr)return cs(f,C);if(!f._xt){let B=Qs(f),W=f.p.tm||[],st=f.p.op||[],It=Vt(Br,he),Rt=Se=>Vt(94-Se.x,50-Se.z),bt=f.X,Et=f.t0-.1,ae=f.dur+.4,qt=[[f.PA.at(Et),5.5],[f.SC.at(Et),5.5],[qs(f,Et),5],[Ys(f,Et),5],[bt.G,8]];f.OB&&qt.push([f.OB.at(Et),7]),f.XA&&qt.push([f.XA.at(Et),5.5]);let jt=rc(st.map((Se,ze)=>Rt(B.T[B.A[ze]]||B.T[0]||Vt(70,25))),qt,7),Ft=rc(W.map((Se,ze)=>{let Jn=B.A.indexOf(ze),On=Jn>=0?jt[Jn]:Rt(B.T[ze]||Vt(70,25));return vt(On,gt(oe(pt(It,On)),3))}),[...qt,...jt.map(Se=>[Se,2.8])],5),$t=Se=>{let ze=[f.PA.at(Se),f.SC.at(Se),qs(f,Se),Ys(f,Se)];return f.OB&&ze.push(f.OB.at(Se)),f.XA&&ze.push(f.XA.at(Se)),ze},Yt=Ft.length,we=[...Ft.map((Se,ze)=>bt.react+.2+.25*ze),...jt.map((Se,ze)=>bt.react+.12+.2*ze)],ye=Id(Et,ae,[...Ft,...jt],Se=>{let ze=cs(f,Se);return[...Ft,...jt].map((On,_n)=>Se<we[_n]?On:(_n<Yt?ze.T[_n]:ze.O[_n-Yt])||On)},[...Ft.map((Se,ze)=>16+ze%2),...jt.map((Se,ze)=>16.5+ze%2*.8)],22,$t,3);f._xt={T:ye.slice(0,Yt),O:ye.slice(Yt)}}return{T:f._xt.T.map(B=>B.at(C)),O:f._xt.O.map(B=>B.at(C))}}function cs(f,C){let B=Qs(f),W=Vt(Ye,he),st=f.PA.at(C),It=f.SC.at(C),Rt=f.p.tm||[],bt=[st,It,qs(f,C),Ys(f,C)],Et=C<f.tC?st:It,ae=B.T.map((Ft,$t)=>{if(!Ft)return null;let Yt=oe(pt(Ft,W)),we=ii(Yt),ye=(Rt[$t][3]||"F")==="C",Se=we.x*(Ft.x-f.O.x)+we.z*(Ft.z-f.O.z)>=0?1:-1,ze=.5*Math.sin(C*1.2+$t*2.1)+Se*2.2*ne((C-f.tD)/.8),Jn=.3*Math.cos(C*1.5+$t)-(ye?4.2*ne((C-f.tR-.15)/.7):0);return vt(Ft,vt(gt(we,ze),gt(Yt,Jn)))}),qt=(f.p.op||[]).map((Ft,$t)=>{let Yt=ae[B.A[$t]]||ae[0];if(!Yt)return null;let we=Math.max(.15,Math.min(.85,Ae(pt(Yt,Et))/26));return vt(Yt,vt(gt(oe(pt(W,Yt)),3),gt(oe(pt(Et,Yt)),2.6*we)))}),jt=[...ae,...qt];for(let Ft=0;Ft<2;Ft++)for(let $t=0;$t<jt.length;$t++)if(jt[$t])for(let Yt of[...bt,...jt.filter((we,ye)=>ye!==$t&&we)]){let we=pt(jt[$t],Yt),ye=Ae(we);ye<3.2&&(jt[$t]=vt(Yt,gt(ye>.001?gt(we,1/ye):Vt(0,1),3.2)))}return{T:jt.slice(0,ae.length),O:jt.slice(ae.length)}}let mr=new rn({map:C_(),roughness:.62,metalness:0}),De=new me(new Ci(.4,28,20),mr);De.castShadow=!0,lt.add(De);let Es=new me(new Sr(.55,24),new Pn({map:T_(),transparent:!0,depthWrite:!1}));Es.rotation.x=-Math.PI/2,lt.add(Es);let Hr=k.plays.map((f,C)=>f.tr||f.k==="solo"||k.reel&&No(f.x,f.y).x<46?Bd(f,C,k.side):Pd(f,C,k.side)),ko=[1,2,3,2,1];for(let f of Hr)for(let C of["SC","PA","OB","XA"]){let B=f[C];if(!B||!B.at||B._sm)continue;let W=B.at.bind(B);B._raw=W,B._sm=1,B.at=st=>{let It=0,Rt=0;for(let bt=0;bt<5;bt++){let Et=W(st+(bt-2)*.05);It+=Et.x*ko[bt],Rt+=Et.z*ko[bt]}return Vt(It/9,Rt/9)}}let qs=(f,C)=>f.DS?f.DS.at(C):qh(f,C),Ys=(f,C)=>f.DPt?f.DPt.at(C):Dd(f,C);function uc(f){if(f._sim)return f._sim;let C=1/60,B=(f.t0!=null?f.t0:-.25)-.4,W=f.dur+1.4,st=Math.ceil((W-B)/C)+2,It=Gi(f,B),Rt=It.T.length,bt=It.O.length,Et=2+Rt+bt,ae=(hn,nn,Xi)=>nn===0?qs(f,Xi):nn===1?f.solo?null:Ys(f,Xi):nn<2+Rt?hn.T[nn-2]:hn.O[nn-2-Rt],qt=new Float32Array(st*Et*2),jt=new Uint8Array(st*Et),Ft=new Float32Array(st*(Et+1)*3),$t=[],Yt=[],we=new Array(Et).fill(0),ye=new Array(Et).fill(0),Se=[];for(let hn=0;hn<Et;hn++){let nn=ae(It,hn,B);$t.push(nn?nn.x:0),Yt.push(nn?nn.z:0),Se.push(!!nn)}let ze=20,Jn=32,On=1.9,_n=2,Zn=hn=>[f.SC.at(hn),...f.solo?[]:[f.PA.at(hn)],...f.OB?[f.OB.at(hn)]:[],...f.XA?[f.XA.at(hn)]:[]],Vn=[0,...f.solo?[]:[0],...f.OB?[1]:[],...f.XA?[0]:[]],pe=hn=>hn>=2&&hn<2+Rt?0:1,fn=It,gi=It,gn=Zn(B);for(let hn=0;hn<st;hn++){let nn=B+hn*C;gi=Gi(f,nn+C);let Xi=Zn(nn+C);for(let ue=0;ue<Et;ue++){let xn=ae(fn,ue,nn),oi=ae(gi,ue,nn+C);if(!xn){Se[ue]=!1;continue}Se[ue]||($t[ue]=xn.x,Yt[ue]=xn.z,we[ue]=ye[ue]=0,Se[ue]=!0);let xi=((oi||xn).x-xn.x)/C+(xn.x-$t[ue])/.16,Xn=((oi||xn).z-xn.z)/C+(xn.z-Yt[ue])/.16,Bn=(yn,_i,$i,Gr)=>{let us=$t[ue]-yn,fs=Yt[ue]-_i,Rs=Math.hypot(us,fs);Rs<$i&&Rs>.001&&(xi+=us/Rs*($i-Rs)*Gr,Xn+=fs/Rs*($i-Rs)*Gr)};gn.forEach((yn,_i)=>Bn(yn.x,yn.z,ue===0&&_i===0?2.3:2.9,9));for(let yn=0;yn<Et;yn++)yn!==ue&&Se[yn]&&Bn($t[yn],Yt[yn],2.7,6);let bi=Math.hypot(xi,Xn);bi>ze&&(xi*=ze/bi,Xn*=ze/bi);let Cn=xi-we[ue],ni=Xn-ye[ue],vi=Math.hypot(Cn,ni),ai=Jn*C;vi>ai&&(Cn*=ai/vi,ni*=ai/vi),we[ue]+=Cn,ye[ue]+=ni,$t[ue]+=we[ue]*C,Yt[ue]+=ye[ue]*C}let In=hn*(Et+1)*3;for(let ue=0;ue<Et;ue++)if(Se[ue]){gn.forEach((xn,oi)=>{let xi=$t[ue]-xn.x,Xn=Yt[ue]-xn.z,Bn=Math.hypot(xi,Xn),bi=Vn[oi]!==pe(ue);if(bi&&Bn<2.5&&Bn>.001){let Cn=(Xi[oi].x-xn.x)/C,ni=(Xi[oi].z-xn.z)/C,vi=Math.hypot(Cn,ni);if(vi>5){let ai=Math.min(1,(2.5-Bn)/.45)*Math.min(1,vi/10),yn=In+ue*3,_i=xi/Bn,$i=Xn/Bn;ai>Ft[yn]&&(Ft[yn]=ai,Ft[yn+1]=-_i,Ft[yn+2]=-$i),oi===0&&ai>Ft[In+Et*3]&&(Ft[In+Et*3]=ai,Ft[In+Et*3+1]=_i,Ft[In+Et*3+2]=$i)}}if(Bn<_n){let Cn=Bn>.001?xi/Bn:0,ni=Bn>.001?Xn/Bn:1,vi=_n-Bn,ai=Math.min(vi,.12+Math.max(0,vi-.35)*.6);$t[ue]+=Cn*ai,Yt[ue]+=ni*ai;let yn=we[ue]*Cn+ye[ue]*ni;yn<0&&(we[ue]-=yn*Cn,ye[ue]-=yn*ni);let _i=(Xi[oi].x-xn.x)/C,$i=(Xi[oi].z-xn.z)/C,Gr=-(_i*Cn+$i*ni);if(bi&&Gr>2){let us=Math.min(1,vi/.3)*Math.min(1,Gr/8),fs=In+ue*3;us>Ft[fs]&&(Ft[fs]=us,Ft[fs+1]=-Cn,Ft[fs+2]=-ni),oi===0&&us>Ft[In+Et*3]&&(Ft[In+Et*3]=us,Ft[In+Et*3+1]=Cn,Ft[In+Et*3+2]=ni)}}});for(let xn=ue+1;xn<Et;xn++){if(!Se[xn])continue;let oi=$t[ue]-$t[xn],xi=Yt[ue]-Yt[xn],Xn=Math.hypot(oi,xi);if(Xn<On){let Bn=Xn>.001?oi/Xn:1,bi=Xn>.001?xi/Xn:0,Cn=Math.min(.05,(On-Xn)/2);$t[ue]+=Bn*Cn,Yt[ue]+=bi*Cn,$t[xn]-=Bn*Cn,Yt[xn]-=bi*Cn}}}for(let ue=0;ue<Et;ue++)qt[(hn*Et+ue)*2]=$t[ue],qt[(hn*Et+ue)*2+1]=Yt[ue],jt[hn*Et+ue]=Se[ue]?1:0;fn=gi,gn=Xi}return f._sim={t0:B,dt:C,N:st,nA:Et,nT:Rt,nO:bt,pos:qt,vis:jt,con:Ft}}function Bi(f,C,B){let W=Math.max(0,Math.min(f.N-1.001,(B-f.t0)/f.dt)),st=Math.floor(W),It=W-st,Rt=st*f.nA+C,bt=(st+1)*f.nA+C;return!f.vis[Rt]&&!f.vis[bt]?null:Vt(f.pos[Rt*2]+(f.pos[bt*2]-f.pos[Rt*2])*It,f.pos[Rt*2+1]+(f.pos[bt*2+1]-f.pos[Rt*2+1])*It)}function E(f,C,B){let W=0,st=0,It=0,Rt=0;for(let Et=-.12;Et<=.1201;Et+=.04){let ae=Math.max(0,Math.min(f.N-1,Math.round((B+Et-f.t0)/f.dt))),qt=(ae*(f.nA+1)+C)*3;W+=f.con[qt]*(1-Math.abs(Et)/.16),st+=f.con[qt+1]*f.con[qt],It+=f.con[qt+2]*f.con[qt],Rt++}let bt=Math.hypot(st,It)||1;return{s:W/Rt*1.6,x:st/bt,z:It/bt}}let O=(f,C)=>f.left?94-C:C,tt=(f,C)=>f.left?50-C:C,nt=1e9,it=null,Gt=0;function Nt(f,C,B,W){if(Math.hypot(C,B)<1e-4)return;let It=Math.atan2(C,B)-f.yaw;for(;It>Math.PI;)It-=2*Math.PI;for(;It<-Math.PI;)It+=2*Math.PI;f.yaw+=Math.max(-nt,Math.min(nt,It*(W==null?1:W))),f.root.rotation.y=f.yaw}function kt(f,C,B,W){f.root.position.set(O(C,B.x),W||0,tt(C,B.z))}function Jt(f,C){let B=f.at(C-.05),W=f.at(C+.05),st=Math.hypot(W.x-B.x,W.z-B.z)/.1;return{a:Math.min(1,st/14),v:st,dx:W.x-B.x,dz:W.z-B.z}}function xe(f,C,B){let W=B||f;si[W]||(si[W]=Tt(et,f,rt,C,$(B),At),lt.add(si[W].root));for(let st in si)si[st].root.visible=st===W;ct.sc=si[W]}let _e={},Xe={ds:ct.ds,dp:ct.dp};function fe(f){let C={};for(let[B,W]of[["ds",f&&f[0]],["dp",f&&f[1]]]){if(!W){ct[B]=Xe[B],C["g"+B]=1;continue}let st=W[2]||W[1];_e[st]||(_e[st]=Tt(mt,W[0]||"",ht,W[1],$(W[2],B==="ds"?"#7a4e33":"#b07a55"),yt),lt.add(_e[st].root)),ct[B]=_e[st],C[st]=1}for(let B in _e)_e[B].root.visible=!!C[B];Xe.ds.root.visible=!!C.gds,Xe.dp.root.visible=!!C.gdp}let He=[0,8,9,10,11,12,13];function mn(f,C){let B=f.mo||(f.mo={}),W=B.vw,st=R;if(B.lf===w)return B.lpc?(Fr(v.c,B.lpc),v.c):null;B.lf=w;let It=an(f,C,B,W,st);return It?Fr(B.lpc||(B.lpc=Nr()),It):B.lpc=null,It}function an(f,C,B,W,st){let It=W?W[0]:Math.sin(f.yaw)*C,Rt=W?W[1]:Math.cos(f.yaw)*C,bt=Math.hypot(It,Rt);if(B.rd0=0,bt<.9)return null;let Et=Math.sin(f.yaw),ae=Math.cos(f.yaw),qt=It*Et+Rt*ae,jt=It*ae-Rt*Et,Ft=qt*qt/(bt*bt),$t=1-Ft,Yt=v.c;if(qt<0&&bt<9)B.wb=(B.wb||0)-st*bt/3.3,As(un.walk,B.wb,Yt);else{B.wk=(B.wk||0)+st*bt/3.3;let we=Math.max(.8,bt/13.5),ye=Math.min(1,bt/(13.5*we)),Se=ne((bt-4.6)/2.4);B.rn=(B.rn||0)+st*we,B.rcyc=(B.rn%un.run.dur+un.run.dur)%un.run.dur/un.run.dur,B.rd0=Se,Se<1&&As(un.walk,B.wk,Yt),Se>0&&(Fr(v.d,un.run.mean),cr(v.d,As(un.run,B.rn,v.e),ye),Se<1?cr(Yt,v.d,Se):Fr(Yt,v.d))}return $t>.04&&bt<12&&(B.sl=(B.sl||0)+st*bt*Math.sqrt($t)/6,As(un.slide,B.sl,v.d),jt>0&&jh(v.d),cr(Yt,v.d,ne(($t-.15)/.55))),Yt}function Ge(f,C,B,W){let st=f.mo||(f.mo={});if(B){let It=W?0:ne((C-7)/3);st.rd=It;let Rt=W?1:0;st.cw=st.cw==null?Rt:st.cw+Math.max(-R/.25,Math.min(R/.25,Rt-st.cw));let bt=ne(st.cw),Et=bt>=.5?un.cross:un.dribble;st.dr_cross=(st.dr_cross||0)+R,st.dr_dribble=(st.dr_dribble||0)+R*Math.max(1,Math.min(2,C/un.dribble.speed)),st.drc=It>=.5?null:Et,st.drt=st["dr_"+Et.name];let ae=(Ft,$t)=>(As(un.dribble,st.dr_dribble,Ft),bt>0&&cr(Ft,As(un.cross,st.dr_cross,v.e),bt),$t==="L"&&jh(Ft),Ft),qt=ae(v.a,st.hand);st.hu!=null&&st.hu<1&&(ae(v.b,st.hx||(st.hand==="L"?"R":"L")),cr(v.b,qt,ne(st.hu)),Fr(qt,v.b)),Fr(v.d,un.dribble.mean),bt>0&&cr(v.d,un.cross.mean,bt);for(let Ft of He)qt.q[Ft].copy(v.d.q[Ft]);qt.p.copy(v.d.p);let jt=mn(f,C);if(jt){let Ft=ne((Math.hypot(...st.vw||[C,0])-.9)/1.2);It>0&&cr(qt,jt,It);for(let $t of He)qt.q[$t].slerp(jt.q[$t],Ft);qt.p.lerp(jt.p,Ft)}return qt}return C<1.2?null:mn(f,C)}let Rn=new D,ie=new D,Un=new D,tn=new D,Vi=new D,Yn=new D,mi=new D,hs=new D(0,-.32,.07),Cs=new dn,je=new D(1,0,0),Dn=new D,ei=new D,on=new D,An=(f,C,B)=>B.copy(hs).applyMatrix4(f.arms[C].hd.matrixWorld);function Gn(f,C){return f.root.updateMatrixWorld(!0),An(f,"L",Rn),An(f,"R",ie),C.addVectors(Rn,ie).multiplyScalar(.5),C.x+=Math.sin(f.yaw)*.12,C.z+=Math.cos(f.yaw)*.12,C}function Va(f,C,B,W){f.root.updateMatrixWorld(!0);let st=C.ev.drib,It=C.dur,Rt=(B%It+It)%It,bt=st.length,Et=f.root.scale.x,ae=.42*Et,qt=Math.sin(f.yaw)*.12,jt=Math.cos(f.yaw)*.12,Ft=-1;for(let fn=0;fn<bt;fn++)Rt>=st[fn][0]&&(Ft=fn);let $t,Yt,we,ye;if(Ft<0)$t=st[bt-1][2]-It,Yt=st[bt-1][1],we=st[0][0],ye=st[0][1];else{$t=st[Ft][2],Yt=st[Ft][1];let fn=Ft+1<bt?Ft+1:0;we=st[fn][0]+(Ft+1<bt?0:It),ye=st[fn][1]}let Se=f.mo&&f.mo.hand==="L"?1:0,ze=An(f,Yt^Se?"R":"L",Rn);if(Rt<$t)return W.set(ze.x+qt,ze.y-ae,ze.z+jt);let Jn=An(f,ye^Se?"R":"L",ie),On=Math.min(1,(Rt-$t)/Math.max(.05,we-$t)),_n=Math.max(0,ze.y-ae-.4),Zn=Math.max(0,Jn.y-ae-.4),Vn=_n/Math.max(.01,_n+Zn),pe=On<Vn?.4+_n*(1-On/Math.max(.01,Vn)):.4+Zn*((On-Vn)/Math.max(.01,1-Vn));return W.set(ze.x+(Jn.x-ze.x)*On+qt,pe,ze.z+(Jn.z-ze.z)*On+jt)}let Xa=new dn,Wa=new Oi;function Qa(f,C){let B=f.mo;if(!B||!(B.rd>0)||!(C>0))return;let W=Math.pow(Math.sin(Math.PI*(B.rcyc||0)),2);B.rbp=W;let st=(bt,Et)=>{if(Et<=0)return;let ae=bt==="L"?-1:1;Wa.set(-.68+.36*W,0,-.3*ae),Xa.setFromEuler(Wa),f.arms[bt].sh.quaternion.slerp(Xa,Et),Wa.set(-1+.62*W,0,0),Xa.setFromEuler(Wa),f.arms[bt].el.quaternion.slerp(Xa,Et)},It=B.hu!=null?ne(B.hu):1,Rt=B.hand||"R";st(Rt,B.rd*C*It),It<1&&st(Rt==="L"?"R":"L",B.rd*C*(1-It))}function Yd(f,C){f.root.updateMatrixWorld(!0),An(f,f.mo.hand||"R",ie);let B=f.mo.rbp||0,W=.2+1.15*B;return C.set(ie.x+Math.sin(f.yaw)*W,.4+Math.max(0,ie.y-.42*f.root.scale.x-.4)*(1-B),ie.z+Math.cos(f.yaw)*W)}function Jd(f,C,B){return f.root.updateMatrixWorld(!0),An(f,f.mo&&f.mo.hand||"R",ie),B.set(ie.x+Math.sin(f.yaw)*.12,.4+Math.max(0,ie.y-.42*f.root.scale.x-.4)*(1-C),ie.z+Math.cos(f.yaw)*.12),B}function Ts(f,C,B){let W=Math.atan2(C.x-f.root.position.x,C.z-f.root.position.z)-f.yaw;for(;W>Math.PI;)W-=2*Math.PI;for(;W<-Math.PI;)W+=2*Math.PI;W=Math.max(-1.2,Math.min(1.2,W))*B,f.neck.rotation.y=W*.4,f.head.rotation.y=W*.6}let Ps=(f,C,B)=>{let W=C.left?-1:1;(f.mo||(f.mo={})).vw=[W*B.dx*10,W*B.dz*10]};function fc(f,C,B,W){Ps(f,W,C);let st=Ge(f,C.v,!1);if(!st)return;let It=ne((C.v-.9)/1.2),Rt=ne((C.v-7)/3);ti(f,st,Rt*(1-B),Rt*(1-B),It)}function cu(f,C,B,W){fc(f,C,B,W)}function qa(f,C){let B=f.mo||(f.mo={});if(!B.hand){let Rt=0;for(let bt of f.nm||"")Rt=Rt*31+bt.charCodeAt(0)>>>0;B.hand=Rt%7===3?"L":"R"}let W=null;if(C){let Rt=C.x-f.root.position.x,bt=C.z-f.root.position.z,Et=Rt*Math.cos(f.yaw)-bt*Math.sin(f.yaw);Math.hypot(Rt,bt)<9&&Math.abs(Et)>.6&&(W=Et>0?"R":"L")}let st=B.vw;if((st?Math.hypot(st[0],st[1]):0)>6){let Rt=Math.atan2(st[0],st[1]),bt=B.hd0==null?0:Rt-B.hd0;bt=Math.atan2(Math.sin(bt),Math.cos(bt)),Math.abs(bt)<.5&&R>0&&(B.tr=(B.tr||0)*.85+.15*Math.max(-4,Math.min(4,bt/R))),B.hd0=Rt,W==null&&Math.abs(B.tr||0)>.9&&(W=B.tr>0?"L":"R")}else B.hd0=null,B.tr=0;W==null&&(W=B.hand),W!==B.hand&&!(B.hu<1)?(B.wt=(B.wt||0)+R,B.wt>.22&&(B.hx=B.hand,B.hand=W,B.hu=0,B.wt=0)):B.wt=0,B.hu!=null&&B.hu<1&&(B.hu=Math.min(1,B.hu+R/.32))}let hu=new dn,uu=new Oi;function Ya(f,C){if(!C||C.s<.03)return;let B=Math.min(1,C.s),W=C.x*Math.cos(f.yaw)-C.z*Math.sin(f.yaw),st=C.x*Math.sin(f.yaw)+C.z*Math.cos(f.yaw);uu.set(.16*st*B,0,-.3*W*B),hu.setFromEuler(uu),f.spine.quaternion.multiply(hu)}function dc(f,C,B,W){let st=Lr(C,B),It=st.at(W),Rt=Jt(st,W),bt=C.X,Et=C.left?-1:1,ae=C.H0===B,qt=De.position;if(kt(f,C,It),ae&&W<C.tG+.02)if(bt.ic&&W>C.tSt){Nt(f,Et,0,.2),$n(f,Je.hold,{a:0,ph:0}),Ps(f,C,Rt);let jt=Ge(f,Rt.v,!1);jt&&ti(f,jt,ne((Rt.v-1.2)/1.5)*.8)}else if(bt.steal){let jt=C.OB.at(W);Nt(f,Et*(jt.x-It.x),Et*(jt.z-It.z),.35);let Ft=ne((W-(C.tSt-.24))/.14)*(1-ne((W-(C.tSt+.1))/.2));$n(f,Ft>0?lr([[Je.defend,1-Ft],[Je.reach,Ft]]):Je.defend,{a:0,ph:0}),cu(f,Rt,Ft,C)}else Nt(f,Et,0,.12),$n(f,Je.hold,{a:0,ph:0});else if(ae&&bt.tThrow!=null&&W<bt.tThrow+.35){let jt=bt.tThrow,Ft=Lr(C,C.CH).at(bt.tO),$t=pt(Ft,It);Nt(f,Et*$t.x,Et*$t.z,.3);let Yt=ne((W-(jt-.5))/.16)*(1-ne((W-(jt+.3))/.25));$n(f,lr([[Je.hold,1-Yt],[Je.pass,Yt*1.6]]),{a:Rt.a,ph:W*2*Math.PI*1.5}),Yt>0&&ti(f,As(un.pass,W-jt+un.pass.ev.release,v.b),Yt,Yt,Yt*(1-ne((Rt.v-2)/3)))}else if(!ae&&W<bt.react)Nt(f,qt.x-f.root.position.x,qt.z-f.root.position.z,.25),$n(f,Je.defend,{a:0,ph:0}),cu(f,Rt,0,C);else{Rt.v>1.5?Nt(f,Et*Rt.dx,Et*Rt.dz,.25):Nt(f,qt.x-f.root.position.x,qt.z-f.root.position.z,.2),$n(f,Je.stand,{a:0,ph:0}),Ps(f,C,Rt);let jt=Ge(f,Rt.v,!1);jt&&ti(f,jt,ne((Rt.v-1.2)/1.5))}Ts(f,qt,.9)}function Zd(f,C){let B=ct.ob,W=f.OB.at(C),st=Jt(f.OB,C),It=f.left?-1:1;kt(B,f,W);let Rt=f.X,bt=Rt.ic?Rt.tPass:null;if(bt!=null&&C>bt-.5&&C<bt+.55){let Et=f.SC&&Lr(f,f.H0).at(f.tSt),ae=pt(Et,W);Nt(B,It*ae.x,It*ae.z,.35);let qt=ne((C-(bt-.5))/.16)*(1-ne((C-(bt+.3))/.25));$n(B,lr([[Je.stand,1-qt],[Je.pass,qt*1.6]]),{a:0,ph:0},C<bt-.05?{bp:.5}:null),Ps(B,f,st);{let jt=Ge(B,st.v,!1);jt&&ti(B,jt,0,0,ne((st.v-1.2)/1.5))}C<bt-.05&&(qa(B,null),ti(B,Ge(B,st.v,!0),1-qt),Qa(B,1-qt)),qt>0&&ti(B,As(un.pass,C-bt+un.pass.ev.release,v.b),qt,qt,qt*(1-ne((st.v-2)/3)))}else if(C<(bt!=null?bt:f.tSt)){st.v>1.2&&Nt(B,It*st.dx,It*st.dz,.3),$n(B,Je.stand,{a:0,ph:0},{bp:.5}),Ps(B,f,st);let Et=Lr(f,f.H0);qa(B,Et?(()=>{let ae=Et.at(C);return{x:O(f,ae.x),z:tt(f,ae.z)}})():null),ti(B,Ge(B,st.v,!0),1),Qa(B,1)}else{st.v>2?Nt(B,It*st.dx,It*st.dz,.25):Nt(B,De.position.x-B.root.position.x,De.position.z-B.root.position.z,.3),$n(B,Je.stand,{a:0,ph:0}),Ps(B,f,st);let Et=Ge(B,st.v,!1);Et&&ti(B,Et,ne((st.v-1.2)/1.5))}Ts(B,De.position,.9)}function Kd(f,C){let B=Vt(Ye,he),W=f.p,st=W.f==="d"||W.f==="l",It=f.tr,Rt=f.X,bt=f._lt!=null&&C>f._lt&&C-f._lt<.25;f._lt=C,nt=bt?R*9:1e9,it=f,Gt=C,xe(W.j||"",W.n,W.id),fe(W.dd),Fn(W),Ot(W,f),f.solo&&(ct.dp.root.visible=!1);let Et=uc(f),ae=f.left?-1:1,qt=Dt=>Dt&&{x:O(f,Dt.x),z:tt(f,Dt.z)},jt=Dt=>Dt&&{s:Dt.s,x:ae*Dt.x,z:ae*Dt.z},Ft=It&&!f.solo&&C<(f.H0==="P"?f.tG+.02:f.tH),$t=It&&(f.H0==="S"?C<f.tG+.02||f.CH!=="S"&&C<Rt.tThrow+.3:C<Rt.react),Yt=f.PA.at(C),we=Jt(f.PA,C),ye=ct.pa,Se=pt(f.SC.at(f.tC),Yt),ze=Math.max(0,1-Math.abs(C-f.tP)/.22),Jn=C<f.tP-.05&&(!It||C>=f.tH)&&!f.pHold,On=Math.abs(Math.sin(Math.PI*C/.34)),_n=Jn?1-ne((C-(f.tP-.32))/.26):0;if(Ft)dc(ye,f,"P",C);else if(!f.solo){if(kt(ye,f,Yt),C<f.tD-.05&&!It){let Ue=pt(B,Yt);Nt(ye,(f.left?-1:1)*Ue.x,(f.left?-1:1)*Ue.z,.2)}else C<f.tP-.18&&we.v>1.5?Nt(ye,(f.left?-1:1)*we.dx,(f.left?-1:1)*we.dz,.25):Nt(ye,(f.left?-1:1)*Se.x,(f.left?-1:1)*Se.z,.3);$n(ye,lr([[Je.stand,1-ze],[Je.pass,ze*1.6]]),{a:0,ph:0},Jn?{bp:On}:null),Ps(ye,f,we);{let Ue=Ge(ye,we.v,!1),Ee=ne((we.v-1.2)/1.5),Me=_n>0?0:C>f.tP+.3?Ee:0;Ue&&ti(ye,Ue,Me,Me,Ee)}if(_n>0){qa(ye,f.solo?null:qt(Bi(Et,1,C)));let Ue=Ge(ye,we.v,!0,C<f.tD&&!It),Ee=ne((we.v-1.2)/1.5);ti(ye,Ue,_n,_n,_n*(1-Ee)),Qa(ye,_n)}let Dt=ne((C-(f.tP-.5))/.16)*(1-ne((C-(f.tP+.3))/.25));Dt>0&&ti(ye,As(un.pass,C-f.tP+un.pass.ev.release,v.b),Dt,Dt,Dt*(1-ne((we.v-2)/3)))}let Zn=f.SC.at(C),Vn=Jt(f.SC,C),pe=ct.sc,fn=Xs(f.J,C),gi=W.f==="j"?un.jumpShot:st||W.f==="f"?un.layup:null,gn=0,hn=0,nn=W.f==="d";if(gi){let Dt=f.tR-gi.ev.release+(W.f==="j"?W.m==="step"||W.m==="pull"?.85:.55:.5);gn=ne((C-Dt)/.25)*(1-ne((C-(f.ev.make+.45))/.4)),nn&&(hn=ne((C-(f.tR-(f.lob&&f.dkT?.38:.22)))/.16)*(1-ne((C-(f.tR+.2))/.25)))}let Xi=nn?fn*Math.max(.3,Math.min(3,(f.dkT?11:10.55)-pe.root.scale.x*b_)):fn*(1-gn);if(W.m==="step"){let Dt=(C-(f.tC+.31))/.22;Dt>0&&Dt<1&&(Xi+=.5*4*Dt*(1-Dt))}kt(pe,f,Zn,Xi);let In=pt(B,Zn);if(!$t)if(f.bk&&C>f.bk[0]&&C<f.bk[1])Nt(pe,-(f.left?-1:1)*In.x,-(f.left?-1:1)*In.z,.3);else if(f.solo&&C<f.tC&&(f.tAt==null||C<f.tAt))Nt(pe,(f.left?-1:1)*In.x,(f.left?-1:1)*In.z,.3);else if(C<f.tC-.25&&Vn.v>1.2)Nt(pe,(f.left?-1:1)*Vn.dx,(f.left?-1:1)*Vn.dz,.3);else if(f.lob&&nn&&C>f.tC-.45)Nt(pe,(f.left?-1:1)*In.x,(f.left?-1:1)*In.z,.3);else if(C<f.tC&&!f.solo)Nt(pe,(f.left?-1:1)*(Yt.x-Zn.x),(f.left?-1:1)*(Yt.z-Zn.z),.25);else if(W.m==="turn"&&C<f.tC+.56){let Dt=f.left?-1:1,Ue=Math.atan2(Dt*(Yt.x-Zn.x),Dt*(Yt.z-Zn.z)),Me=Math.atan2(Dt*In.x,Dt*In.z)-Ue;for(;Me>Math.PI;)Me-=2*Math.PI;for(;Me<-Math.PI;)Me+=2*Math.PI;pe.yaw=Ue+Me*ne((C-(f.tC+.28))/.26),pe.root.rotation.y=pe.yaw}else Nt(pe,(f.left?-1:1)*In.x,(f.left?-1:1)*In.z,.3);let ue;if(nn&&f.lob&&f.dkT&&C>f.tR-.42&&C<f.tR){let Dt=ne((C-(f.tR-.42))/.2);ue=[[Je.hold,1-Dt],[Je.dunk,Dt]]}else if(C<f.tC-.15)ue=[[Je.stand,1]];else if(C<f.tR)ue=nn&&C>f.tR-.24?[[Je.dunk,1]]:[[Je.hold,1]];else if(st){let Dt=ne((C-f.tR-.02)/.14);ue=nn?[[Je.dunk,1-Dt],[Je.slam,Dt]]:[[Je.layup,1]]}else{let Dt=Lo((C-f.tR+.14)/.22);ue=[[Je.setShot,1-Dt],[Je.release,Dt]]}if(C>f.ev.make+.35){let Dt=Lo((C-f.ev.make-.35)/.3);ue=[[f.I>=1||W.p===3?Je.celebrate:Je.stand,Dt],...ue.map(([Ee,Me])=>[Ee,Me*(1-Dt)])]}let oi=Xi>.15,xi=f.B.some(Dt=>Dt.k==="drib"&&Dt.w==="S"&&C>=Dt.a&&C<Dt.b);if($n(pe,lr(ue),{a:0,ph:0},xi?{bp:On}:null),gn<1&&!$t){if(Ps(pe,f,Vn),xi)qa(pe,qt(Bi(Et,0,C))),ti(pe,Ge(pe,Vn.v,!0,f.solo&&f.tAt!=null&&C<f.tAt),1-gn),Qa(pe,1-gn);else if(!oi){let Dt=Ge(pe,Vn.v,!1);Dt&&ti(pe,Dt,(1-gn)*ne((Vn.v-1.2)/1.5),(1-gn)*ne((Vn.v-1.2)/1.5)*(C<f.tC-.1?1:0),(1-gn)*ne((Vn.v-1.2)/1.5))}}if(gn>0&&ti(pe,As(gi,C-f.tR+gi.ev.release,v.b),gn,nn?gn*(1-hn):gn),W.f==="j"&&(W.fl||"").indexOf("f")>=0){let Dt=ne((C-(f.tR-.3))/.24)*(1-ne((C-(f.tR+.22))/.26));Dt>0&&pe.pelvis.quaternion.premultiply(Cs.setFromAxisAngle(je,-.32*Dt))}$t&&dc(pe,f,"S",C),f.OB&&ct.ob&&Zd(f,C),f.XA&&ct.xa&&dc(ct.xa,f,"X",C);let Xn=Bi(Et,0,C)||qs(f,C),Bn=(f.solo?null:Bi(Et,1,C))||Ys(f,C),bi=Xs(f.JD,C);kt(ct.ds,f,Xn,bi),kt(ct.dp,f,Bn);let Cn=Jt({at:Dt=>Bi(Et,0,Dt)||qs(f,Dt)},C),ni=Jt({at:Dt=>(f.solo?null:Bi(Et,1,Dt))||Ys(f,Dt)},C),vi=It&&C<Rt.react+.1;if(vi)for(let Dt of[ct.ds,ct.dp])Nt(Dt,De.position.x-Dt.root.position.x,De.position.z-Dt.root.position.z,.3);else Cn.v>8&&bi<.1?Nt(ct.ds,(f.left?-1:1)*Cn.dx,(f.left?-1:1)*Cn.dz,.3):Nt(ct.ds,(f.left?-1:1)*(Zn.x-Xn.x),(f.left?-1:1)*(Zn.z-Xn.z),.35);vi||(ni.v>8?Nt(ct.dp,(f.left?-1:1)*ni.dx,(f.left?-1:1)*ni.dz,.3):Nt(ct.dp,(f.left?-1:1)*(Yt.x-Bn.x),(f.left?-1:1)*(Yt.z-Bn.z),.35));let ai=Math.max(bi>.1?1:0,W.f==="j"?ne((C-(f.tR-.55))/.3)*(1-ne((C-(f.ev.make+.2))/.4)):0),yn=vi?Je.stand:Je.defend;$n(ct.ds,ai>0?lr([[yn,1-ai],[Je.contest,ai]]):yn,{a:0,ph:0}),$n(ct.dp,yn,{a:0,ph:0});for(let[Dt,Ue,Ee,Me]of[[ct.ds,Cn,bi,ai],[ct.dp,ni,0,0]])Ee>.1||fc(Dt,Ue,Me,f);vi||(Ya(ct.ds,jt(E(Et,0,C))),f.solo||Ya(ct.dp,jt(E(Et,1,C)))),oi||Ya(pe,jt(E(Et,Et.nA,C)));let _i={P:ye,S:pe,O:ct.ob||pe,X:ct.xa||pe},$i=f.B.find(Dt=>C>=Dt.a&&C<Dt.b)||f.B[f.B.length-1],us=(_i[$i.w]||pe).yaw,fs=Math.sin(us),Rs=Math.cos(us),ip=-Rs,sp=fs,Ja={x:(fs*.75+ip*.38)*(f.left?-1:1),z:(Rs*.75+sp*.38)*(f.left?-1:1)},Ho=Ar(f,C,Ja);De.position.set(O(f,Ho[0]),Ho[1],tt(f,Ho[2]));let Sn=$i;if(Sn.k==="drib"){let Dt=Sn.w==="P",Ue=Sn.w==="O",Ee=_i[Sn.w]||pe,Me=Dt?_n:Ue?1:xi?1-gn:0,ke=Ue?0:Dt?ne((C-(f.tP-.3))/.18):Math.max(gn,ne((C-(Sn.b-.25))/.2));Me>.5&&Ee.mo&&Ee.mo.rd>=.5?Yd(Ee,De.position):Me>.5&&Ee.mo&&Ee.mo.drc?Va(Ee,Ee.mo.drc,Ee.mo.drt,De.position):Jd(Ee,Math.abs(Math.sin(Math.PI*(C-Sn.a)/.34)),De.position);let Qe=Ee.mo;if(Qe&&Qe.hu!=null&&Qe.hu<1&&Me>.5){Ee.root.updateMatrixWorld(!0);let Tn=Qe.hu,Ai=Ee.root.scale.x,Wi=.75*Ai+(Qe.rd>.5?1:0),Ds=Ee.root.position.x+Math.sin(Ee.yaw)*Wi,Wo=Ee.root.position.z+Math.cos(Ee.yaw)*Wi;if(Tn<.5){let Is=An(Ee,Qe.hx||"R",Rn),Bs=ne(Tn/.5);De.position.set(Is.x+(Ds-Is.x)*Bs,(Is.y-.42*Ai)*(1-Bs)+.4*Bs,Is.z+(Wo-Is.z)*Bs)}else{let Is=An(Ee,Qe.hand,ie),Bs=ne((Tn-.5)/.5);De.position.set(Ds+(Is.x-Ds)*Bs,.4*(1-Bs)+(Is.y-.42*Ai)*Bs,Wo+(Is.z-Wo)*Bs)}}ke>0&&De.position.lerp(Gn(Ee,Un),ke)}else if(Sn.k==="hold"&&_i[Sn.w])Gn(_i[Sn.w],De.position);else if(Sn.pass||Sn.poke){let Dt=ne((C-Sn.a)/(Sn.poke?.06:.14)),Ue=ne((Sn.b-C)/.16);Dt<1&&De.position.lerpVectors(Gn(_i[Sn.p.w]||ye,Un),De.position,Dt),Ue<1&&!(nn&&f.lob&&f.dkT)&&De.position.lerpVectors(Gn(_i[Sn.q&&Sn.q.w||"S"]||pe,Un),De.position,Ue)}else(Sn.k==="air"||Sn.k==="line")&&Sn.a>=f.tR-.01&&C-f.tR<.3&&!(nn&&f.dkT)&&De.position.lerpVectors(Gn(pe,Un),De.position,nn?ne((C-(f.tR+.03))/.09):ne((C-f.tR)/.28));if(nn&&f.dkT){let Dt=f.tR-.4,Ue=f.tR+.05,Ee=Ue+.25;if(C>Dt&&C<Ee){let Me=Gn(pe,tn);if(Ht=Me.toArray(),C<=Ue){let ke=f.dkT,Qe=Ye+(ke[0]-Ye)*.33,Tn=he+(ke[2]-he)*.33,Ai=C-f.tR;if(Ai<=0)Vi.copy(Me).lerp(Yn.set(O(f,ke[0]),ke[1],tt(f,ke[2])),ne((C-Dt)/(f.tR-.08-Dt)));else{let Ds=Math.min(1,Ai/.06);Vi.set(O(f,ke[0]+(Qe-ke[0])*Ds),ke[1]+(10.55-ke[1])*Ds,tt(f,ke[2]+(Tn-ke[2])*Ds))}mi.subVectors(Vi,Me);let Wi=Math.hypot(mi.x,mi.z);Wi>2.6&&(mi.x*=2.6/Wi,mi.z*=2.6/Wi),mi.y=Math.max(-.8,Math.min(1.8,mi.y)),(f._dk||(f._dk=new D)).copy(mi)}else mi.copy(f._dk||Vi.set(0,0,0)).multiplyScalar(1-ne((C-Ue)/(Ee-Ue)));pe.root.position.add(mi),C<=Ue&&(!f.lob||C>=f.tR)&&Gn(pe,De.position)}}ei.subVectors(De.position,Dn),Dn.copy(De.position);let du=Math.min(30,Math.hypot(ei.x,ei.z)/R);du>.5&&Sn.k!=="hold"&&(on.set(-ei.z,0,ei.x).normalize(),Sn.k==="drib"?De.rotateOnWorldAxis(on.negate(),du/.4*R*.5):De.rotateOnWorldAxis(on,15.7*R*(Sn.k==="fall"?.35:1))),Es.position.set(De.position.x,.02,De.position.z),Es.material.opacity=Math.max(.15,1-Ho[1]/14);let Go={x:De.position.x,z:De.position.z},pu=Dt=>{let Ue=Ar(f,Math.max(f.t0!=null?f.t0:0,Dt),Ja),Ee=O(f,Ue[0]),Me=tt(f,Ue[2]),ke=f.left?-1:1;return[[(f.left?0:94)+ke*2.6,Math.min(44,Math.max(6,25+(Me-25)*.45-5))],[Math.min(90,Math.max(4,Ee-ke*13)),52.6],[Math.min(90,Math.max(4,Ee-ke*3)),-2.6]]},rp=pu(C-.7),Za=pu(C-.8);if(be.forEach((Dt,Ue)=>{let[Ee,Me]=rp[Ue],ke=Math.hypot(Ee-Za[Ue][0],Me-Za[Ue][1])/.1;Dt.root.position.set(Ee,0,Me),Nt(Dt,De.position.x-Ee,De.position.z-Me,.2),$n(Dt,Je.stand,{a:0,ph:0}),(Dt.mo||(Dt.mo={})).vw=[(Ee-Za[Ue][0])/.1,(Me-Za[Ue][1])/.1];let Qe=Ge(Dt,ke,!1);Qe&&ti(Dt,Qe,ne((ke-1)/1.5)),Ts(Dt,Go,.9)}),wn.length||ri.length){let Dt=Gi(f,C),Ue=Gi(f,C-.06),Ee=f.I>=1&&C>f.ev.make+.4;wn.forEach((Me,ke)=>{if(!Dt.T[ke]){Me.root.visible=!1;return}let Qe=Bi(Et,2+ke,C)||Dt.T[ke],Tn=Bi(Et,2+ke,C-.06)||Ue.T[ke]||Qe;kt(Me,f,Qe);let Ai=Math.hypot(Qe.x-Tn.x,Qe.z-Tn.z)/.06;Ai>2.6?Nt(Me,(f.left?-1:1)*(Qe.x-Tn.x),(f.left?-1:1)*(Qe.z-Tn.z),.2):Nt(Me,Go.x-Me.root.position.x,Go.z-Me.root.position.z,.12),$n(Me,Ee?lr([[Je.stand,.4],[Je.celebrate,.6]]):Je.stand,{a:0,ph:0}),Ps(Me,f,{dx:(Qe.x-Tn.x)/.6,dz:(Qe.z-Tn.z)/.6});let Wi=Ge(Me,Ai,!1);Wi&&ti(Me,Wi,ne((Ai-1)/1.5)),Ts(Me,Go,.9)}),ri.forEach((Me,ke)=>{if(!Dt.O[ke]){Me.root.visible=!1;return}let Qe=Bi(Et,2+Et.nT+ke,C)||Dt.O[ke],Tn=Bi(Et,2+Et.nT+ke,C-.06)||Ue.O[ke]||Qe;kt(Me,f,Qe);let Ai=Math.hypot(Qe.x-Tn.x,Qe.z-Tn.z)/.06,Wi=Dt.T[Qs(f).A[ke]]||Qe,Ds=(Wi.x+(C<f.tC?Yt.x:Zn.x))/2-Qe.x,Wo=(Wi.z+(C<f.tC?Yt.z:Zn.z))/2-Qe.z;Ai>8?Nt(Me,(f.left?-1:1)*(Qe.x-Tn.x),(f.left?-1:1)*(Qe.z-Tn.z),.2):Nt(Me,(f.left?-1:1)*Ds,(f.left?-1:1)*Wo,.15),$n(Me,Je.defend,{a:0,ph:0}),fc(Me,{v:Ai,dx:(Qe.x-Tn.x)/.6,dz:(Qe.z-Tn.z)/.6},0,f),Ya(Me,jt(E(Et,2+Et.nT+ke,C))),Ts(Me,Go,.9)})}let mu=[ye,pe,ct.ds,ct.dp,...be,...wn,...ri,ct.ob,ct.xa].filter(Boolean);mu.forEach((Dt,Ue)=>{let Ee=En[Ue];if(!Ee)return;let Me=Dt.root.position.y,ke=Dt.root.scale.x*(1+Me*.12);Ee.position.set(Dt.root.position.x,.012,Dt.root.position.z),Ee.scale.set(ke,ke,ke),Ee.material.opacity=Dt.root.visible?.62*Math.max(0,1-Me/5):0});for(let Dt=mu.length;Dt<En.length;Dt++)En[Dt].material.opacity=0;let op={x:O(f,Ye),z:tt(f,he)},mc={x:De.position.x,z:De.position.z};$t||Ts(pe,C<f.tC&&!f.solo?ye.root.position:op,1),!Ft&&!f.solo&&Ts(ye,C<f.tP?pe.root.position:mc,.8),Ts(ct.ds,mc,.9),Ts(ct.dp,mc,.9);let Vo=(Dt,Ue,Ee)=>ne((Ee-Dt)/(Ue-Dt));pe.arms.R.hd.rotation.x=st?.5*Vo(f.tR,f.tR+.15,C)-.5*Vo(f.ev.make+.2,f.ev.make+.5,C):-.75*Vo(f.tC,f.tC+.25,C)+1.75*Vo(f.tR-.1,f.tR+.06,C)-1*Vo(f.ev.make+.25,f.ev.make+.7,C);let ap=_.baskets[f.left?1:0].net,Ap=f.left?94-88.75:88.75,Xo=C-f.ev.make+.12,gu=0,xu=0,vu=0,_u=0;if(Xo>0&&Xo<2.2){let Dt=Ar(f,f.ev.make-.08,Ja),Ue=Ar(f,f.ev.make,Ja),Ee=O(f,Ue[0])-O(f,Dt[0]),Me=tt(f,Ue[2])-tt(f,Dt[2]),ke=Math.hypot(Ee,Me)||1;Ee/=ke,Me/=ke;let Qe=.38*Math.exp(-Xo*2.6)*Math.sin(Xo*11.5);gu=Ee*Qe,xu=Me*Qe;let Tn=De.position.y,Ai=Math.hypot(De.position.x-Ap,De.position.z-25)<.8&&Tn<10.1&&Tn>8.2;vu=Ai?.28:0,_u=Ai?.25:.12*Math.exp(-Xo*4)}return au(ap,gu,xu,vu,_u),Ho}function B_(f,C,B){let W=f.PA.at(C),st=f.SC.at(C),It=[W,st,Vt(B[0],B[2]),Vt(Ye,he)],Rt=Math.atan(Math.tan(o.fov*Math.PI/360)*o.aspect)*.86,bt=.3*B[2]+.25*st.z+.2*W.z+.25*he,Et=Math.min(...It.map(Yt=>Yt.x)),ae=22,qt=0;for(let Yt=0;Yt<14;Yt++){qt=Et-ae;let we=0;for(let ye of It)we=Math.max(we,Math.abs(Math.atan2(ye.z-bt,ye.x-qt)));if(we<Rt)break;ae+=3}let jt=Math.max(...It.map(Yt=>Yt.x))*.6+(qt+ae)*.4,Ft=new D(qt,9+ae*.12,bt),$t=new D(jt+4,7.4,.7*bt+.3*he);return f.left&&(Ft.set(94-Ft.x,Ft.y,50-Ft.z),$t.set(94-$t.x,$t.y,50-$t.z)),{pos:Ft,look:$t}}function fu(f,C,B){let W=f.left?-1:1,st=f.PA.at(C),It=f.SC.at(C),Rt=[new D(O(f,B[0]),B[1],tt(f,B[2])),new D(O(f,st.x),3,tt(f,st.z)),new D(O(f,It.x),3,tt(f,It.z)),new D(O(f,Ye),10,tt(f,he))],bt=1-ne((C-(f.tP-.7))/.5),Et=ne((C-(f.tC-.1))/.45),ae=Math.max(0,1-bt-Et),qt=[.55*bt+.45*ae+.5*Et,.35*bt+.2*ae+.04*Et,.05*bt+.3*ae+.38*Et,.05*bt+.05*ae+.08*Et],jt=new D;qt.forEach((pe,fn)=>jt.addScaledVector(Rt[fn],pe)),jt.y=3.4;let Ft=[Rt[0],Rt[1],Rt[2]].filter((pe,fn)=>fn===0||(fn===1?bt+ae>.3:Et+ae>.3));if(f.solo&&(Ft=[Rt[0],Rt[2]]),f.heave&&C>f.tR+.2){let pe=ne((C-f.tR-.2)/.6);jt.lerp(new D().addScaledVector(Rt[0],.45).addScaledVector(Rt[3],.55),pe),jt.y=3.4+3.2*pe,Ft=pe>.5?[Rt[0],Rt[3]]:Ft}if(f.tr){let pe=1-ne((C-f.tH)/.6),fn=C<f.tSt&&f.OB?f.OB.at(C):Lr(f,f.H0).at(C),gi=new D(O(f,fn.x),3,tt(f,fn.z)),gn=Ar(f,C-.1),hn=Ar(f,C+.1),nn=Math.max(-5,Math.min(5,(hn[0]-gn[0])/.2*.28))*W;pe>0&&(jt.lerp(new D().addScaledVector(Rt[0],.7).addScaledVector(gi,.3),pe),jt.y=3.4,Ft=pe>.5?[Rt[0],gi]:Ft),C<f.tC&&(jt.x+=nn)}let $t=(f.p.f==="d"||f.p.f==="l")&&!f.heave?ne((C-(f.tR-.8))/.4)*(1-ne((C-(f.ev.make+.6))/.5)):0;if($t>0){let pe=new D(O(f,Ye),f.p.f==="d"?12:10.8,tt(f,he)),fn=(Rt[0].x+Rt[2].x+pe.x)/3,gi=(Rt[0].z+Rt[2].z+pe.z)/3;jt.y+=(f.p.f==="d"?2.4:1.4)*$t,jt.x+=(fn-jt.x)*.45*$t,jt.z+=(gi-jt.z)*.45*$t,$t>.2&&(Ft=[...Ft.filter(gn=>gn!==Rt[1]||$t<.5),pe])}let Yt=new D(-.3*W,.47,.83).normalize(),we=o.fov*Math.PI/360,ye=Math.atan(Math.tan(we)*o.aspect),Se=new D,ze=new D,Jn=new D,On=new D,_n=new D,Zn=new D(0,1,0),Vn=23;for(let pe=0;pe<10;pe++){Se.copy(jt).addScaledVector(Yt,Vn),ze.subVectors(jt,Se).normalize(),Jn.crossVectors(ze,Zn).normalize(),On.crossVectors(Jn,ze);let fn=!0;for(let gi of Ft){_n.subVectors(gi,Se);let gn=_n.dot(ze);if(Math.abs(_n.dot(Jn)/gn)>Math.tan(ye)*.78||Math.abs(_n.dot(On)/gn)>Math.tan(we)*.74){fn=!1;break}}if(fn)break;Vn+=3}return{pos:Se.clone(),look:jt.clone()}}function jd(f,C,B,W){W=W||"top";let st=W==="top"?.14:.06,It=f.left?-1:1,Rt=f.t0!=null?f.t0+.1:0;C=Math.max(0,(C-st)/(1-st));let bt=C*C*C*(C*(C*6-15)+10),Et=fu(f,Rt,B),ae=Ar(f,Rt),qt=O(f,ae[0]),jt=tt(f,ae[2]),Ft,$t,Yt=1.5;W==="base"?(Ft=new D(47+It*60,27,25+5*It),$t=new D(qt,3,jt),Yt=1):W==="side"?(Ft=new D(qt-It*6,4.6,57),$t=new D(qt+It*4,4.2,Math.min(30,jt)),Yt=.7):W==="corner"?(Ft=new D(47+It*55,9,54),$t=new D(qt,3.5,jt),Yt=1.2):(Ft=new D(-38,55,25),$t=new D(50,32,25),f.left&&(Ft.set(132,55,25),$t.set(44,32,25)));let we=new D().lerpVectors(Ft,Et.pos,bt);return we.y=Ft.y+(Et.pos.y-Ft.y)*Math.pow(bt,Yt),{pos:we,look:new D().lerpVectors($t,Et.look,bt)}}function $d(f,C,B){let W=Vt(Ye,he),st=f.SC.at(Math.min(C,f.tR)),It="dlfh".indexOf(f.p.f)>=0,Rt=new D(O(f,B[0]),B[1],tt(f,B[2]));if(It){let jt=st.z>he?-1:1,Ft=f.SC.at(C),$t=ne((C-(f.tR-.4))/.4),Yt=new D(O(f,Ft.x),5.2+Xs(f.J,C)*.8,tt(f,Ft.z)),we=new D(O(f,Ye),9.6,tt(f,he)),ye=Rt.clone();return ye.y=Math.min(ye.y,10.5),{pos:new D(O(f,Ye+4.2),6,tt(f,he+jt*13.5)),look:Yt.lerp(we,.3+.45*$t).lerp(ye,.2)}}let bt=oe(pt(st,W)),Et=ii(bt),ae=vt(st,vt(gt(bt,9.5),gt(Et,3.2))),qt=vt(st,gt(pt(W,st),.42));return{pos:new D(O(f,ae.x),6.2,tt(f,ae.z)),look:new D(O(f,qt.x),7.5,tt(f,qt.z)).lerp(Rt,.5)}}function tp(f,C,B){let W=new D(O(f,B[0]),0,tt(f,B[2]));return{pos:new D(O(f,Ye+22),24,tt(f,he)*.65+W.z*.35),look:new D(W.x,4,W.z*.8+tt(f,he)*.2)}}function ep(f){let C=Hr[f].p;_.jumbo.update(C,!1),Au(C)}let pc=()=>[...["pa","sc","ds","dp","ob","xa"].map(f=>ct[f]),...wn,...ri].filter(Boolean);function np(){let f={};for(let W of["pa","sc","ds","dp","ob","xa"])ct[W]&&ct[W].root.visible&&(f[W]=ct[W].root.position.toArray().map(st=>+st.toFixed(2)));f.ball=De.position.toArray().map(W=>+W.toFixed(2));{let W=it&&it.B.find(st=>st.k==="drib"&&Gt>=st.a&&Gt<st.b);f.drib=W?W.w:null}if(f.hands={S:ct.sc&&ct.sc.mo&&ct.sc.mo.hand,P:ct.pa&&ct.pa.mo&&ct.pa.mo.hand,O:ct.ob&&ct.ob.mo&&ct.ob.mo.hand},it&&it._sim&&(f.con=[+E(it._sim,0,Gt).s.toFixed(2),+E(it._sim,it._sim.nA,Gt).s.toFixed(2)]),ct.sc&&(f.scS=+ct.sc.root.scale.x.toFixed(3),f.hb=Gn(ct.sc,new D).toArray().map(W=>+W.toFixed(2)),f.hn=Ht&&Ht.map(W=>+W.toFixed(2)),Ht=null),f.x=[...wn,...ri].filter(W=>W.root.visible).map(W=>W.root.position.toArray().map(st=>+st.toFixed(2))),ct.sc){let W=new dn;ct.sc.pelvis.getWorldQuaternion(W);let st=new D(0,1,0).applyQuaternion(W),It=new D(0,0,1).applyQuaternion(ct.sc.root.quaternion);f.lean=+st.dot(It).toFixed(3),f.fw=It.toArray().map(Rt=>+Rt.toFixed(2))}let C=new D;f.hd=pc().filter(W=>W.root.visible).map(W=>{W.head.getWorldPosition(C);let st=new dn;W.head.getWorldQuaternion(st);let It=new D(0,0,1).applyQuaternion(st);return[...C.toArray().map(Rt=>+Rt.toFixed(2)),+It.x.toFixed(2),+It.z.toFixed(2),W.nm,+W.root.scale.x.toFixed(3)]});let B=W=>(W.getWorldPosition(C),C.toArray().map(st=>+st.toFixed(2)));return f.lim=pc().filter(W=>W.root.visible).map(W=>[W.nm,B(W.legs.L.an),B(W.legs.R.an),B(W.spine),B(W.pelvis),B(W.root)]),f}return{D:k,scene:lt,arena:_,refl:F,PL:Hr,pose:Kd,camTV:fu,introCam:jd,replayCam:$d,baseCam:tp,caption:ep,figs:np,figList:pc}}function j(k){let Y=n.getBoundingClientRect(),lt=r.getPixelRatio(),ut=Math.max(64,Math.round(Math.max(10,Y.width)*lt*S)),dt=Math.max(64,Math.round(Math.max(10,Y.height)*lt*S));k.refl.getRenderTarget().setSize(ut,dt),ls.texel.value.set(1/ut,1/dt)}function ft(){let k=n.getBoundingClientRect(),Y=Math.round(k.width),lt=Math.round(k.height);if(!(Y<10||lt<10)){r.setSize(Y,lt,!1),o.aspect=Y/lt,o.fov=Y/lt<.7?50:42,o.updateProjectionMatrix();for(let ut of N)ut&&j(ut)}}let _t=3,St=.42,wt=["base","cut","side","corner"],Zt=P?t.order:G[0].plays.map((k,Y)=>[0,Y]),q=[];Zt.forEach(([k,Y],lt)=>{let ut=lt?Zt[lt-1][0]:-1,dt=P?lt===0?"top":wt[(lt-1)%wt.length]:"top";(P?(k!==ut||lt===0)&&!lu:lt===0&&e.intro!==!1&&!lu)&&dt!=="cut"&&q.push({k:"intro",g:k,i:Y,r:lt,ik:dt,dur:P?dt==="top"?_t:2.4:Qd}),q.push({k:"live",g:k,i:Y,r:lt}),P&&q.push({k:"replay",g:k,i:Y,r:lt})});let X=e.camera==="tv"||e.camera==="base"?e.camera:"auto",H=0,ot=0,at=null,Ct=null,Pt=-1,Bt=null,Ht=null,ce=k=>V(k.g).PL[k.i],te=k=>{let Y=ce(k).t0;return Y!=null?Y:-.25},Oe=k=>k.k==="replay"?ce(k).tR-1.15:k.k==="live"?te(k)-(H>0&&q[H-1].k==="intro"&&q[H-1].i===k.i?.1:0):te(k)-.1,Te=k=>k.k==="intro"?k.dur:k.k==="replay"?(ce(k).ev.make+.75-Oe(k))/St:(ce(k).dur+E_-Oe(k))/Wd,Pe=k=>k.k==="intro"?te(k)-.1:Oe(k)+ot*(k.k==="replay"?St:Wd),Le=k=>k.k==="replay"&&X!=="auto";function Xt(k){let Y=q[H];H=(k+q.length)%q.length,ot=0;let lt=q[H],ut=0;for(;Le(lt)&&ut++<q.length;)H=(H+1)%q.length,lt=q[H];let dt=V(lt.g);if(lt.k==="live"&&Y&&Y.k==="intro"&&Y.i===lt.i&&Y.g===lt.g||(p.init=!1),P&&(!Y||Y.r!==lt.r)){let M=Zt[lt.r][0],_=Zt[(lt.r+1)%Zt.length][0];for(let F=0;F<N.length;F++)N[F]&&F!==M&&F!==_&&Z(F);N[_]||(Pt=_)}dt.caption(lt.i),d({i:lt.r,n:Zt.length,p:dt.PL[lt.i].p,D:dt.D,k:lt.k}),m({k:lt.k,r:lt.r,n:Zt.length,p:dt.PL[lt.i].p,D:dt.D,after:!!(Y&&Y.k==="intro"&&Y.r===lt.r)})}function de(k,Y,lt){R=lt==null?1/30:Math.max(.001,Math.min(.1,lt)),w++;let ut=V(k.g),dt=ut.PL[k.i],M=dt.t0!=null?dt.t0-.05:-.3,_=ut.pose(dt,Math.max(M,Y)),F;at?F={pos:new D(...at[0]),look:new D(...at[1])}:k.k==="intro"?F=ut.introCam(dt,Math.min(1,ot/k.dur),_,k.ik):k.k==="replay"?F=ut.replayCam(dt,Y,_):X==="base"?F=ut.baseCam(dt,Math.max(M,Y),_):F=ut.camTV(dt,Math.max(M,Y),_),(at||k.k==="intro")&&(lt=null);let et=Y>dt.ev.make;if(dt.p.bz&&k.k!=="intro"){let ht=Math.max(0,dt.p.s+(dt.tR-Y)),Q=Object.assign({},dt.p,{s:Math.round(ht*10)/10});ut.arena.jumbo.update(Q,et),Au(Q),Bt=Q.s;for(let $ of ut.arena.baskets)$.led.visible=ht<=0}else{ut.arena.jumbo.update(null,et),Bt=null;for(let ht of ut.arena.baskets)ht.led.visible=!1}if((et!==g.made||k.r!==g.i)&&(g.made=et,g.i=k.r,e.onScore&&e.onScore({i:k.r,p:dt.p,made:et,side:ut.D.side,D:ut.D})),!p.init||lt==null)p.pos.copy(F.pos),p.look.copy(F.look),p.init=!0;else{let ht=1-Math.exp(-lt*(k.k==="replay"?5:2.6));p.pos.lerp(F.pos,ht),p.look.lerp(F.look,ht)}o.position.copy(p.pos),o.lookAt(p.look),ls.tex.value=ut.refl.getRenderTarget().texture,ls.mat.value=ut.refl.material.uniforms.textureMatrix.value,Xd(ut.arena,h);let rt=Y-dt.ev.make;Or.time.value=h,Or.home.value=ut.D.side==="h"?1:0,Or.cheer.value=rt>0?Math.min(1,.35+dt.I)*ne(rt/.25)*(1-ne((rt-1.3)/.9)):0;let mt=[];if(Ct!=null)for(let ht of ut.figList())ht.root.visible&&ht.nm!==Ct&&(ht.root.visible=!1,mt.push(ht));r.render(ut.scene,o);for(let ht of mt)ht.root.visible=!0}function Ve(k){l=0;let Y=Math.max(0,Math.min(.05,(k-c)/1e3));c=k,h+=Y,e.quality==null&&b>0&&(I+=Y,I>2&&(x++,T+=Y,x>=90&&(T/x>.036&&(b--,K(),ft()),x=0,T=0))),A||(ot+=Y,ot>Te(q[H])&&Xt(H+1));let lt=q[H];if(a=Pe(lt),de(lt,a,p.init?Y:null),y({k:lt.k,st:ot,r:lt.r,clk:Bt}),Pt>=0&&Qt&&ot>.04){let ut=Pt;Pt=-1,N[ut]||V(ut)}u&&!lu&&!A&&(l=requestAnimationFrame(Ve))}let Qt=!1;function zt(){!l&&u&&Qt&&(c=performance.now(),l=requestAnimationFrame(Ve))}new ResizeObserver(()=>{ft(),!l&&Qt&&de(q[H],a,null)}).observe(n),ft(),typeof IntersectionObserver=="function"&&new IntersectionObserver(k=>{u=k[0].isIntersecting,u&&zt()},{threshold:.05}).observe(n),document.addEventListener("visibilitychange",()=>{u=!document.hidden,u&&zt()}),H=0,Xt(0);let U=V(q[0].g),ee=(r.compileAsync&&!e.capture?r.compileAsync(U.scene,o):Promise.resolve()).catch(()=>null).then(()=>{Qt=!0,P&&Xt(H),e.capture?de(q[H],0,null):zt()}),re=k=>q.findIndex(Y=>Y.k==="live"&&Y.r===k);return{pause(k){return A=k==null?!A:k,A||zt(),A},next(){let k=(q[H].r+(q[H].k==="intro"?0:1))%Zt.length,Y=q.findIndex(lt=>lt.r===k&&(lt.k==="intro"||lt.k==="live"));Xt(q[H].k==="intro"?re(q[H].r):Y),A&&de(q[H],Pe(q[H]),null)},tick(k){h+=k,ot+=k,ot>Te(q[H])&&Xt(H+1);let Y=q[H];if(a=Pe(Y),de(Y,a,p.init?k:null),y({k:Y.k,st:ot,r:Y.r,clk:Bt}),Pt>=0&&ot>.04){let lt=Pt;Pt=-1,N[lt]||V(lt)}},get segs(){return q.map(k=>({k:k.k,r:k.r,dur:Te(k)}))},go(k){let Y=q.findIndex(lt=>lt.r===k&&!Le(lt));Y>=0&&(Xt(Y),A&&de(q[H],Pe(q[H]),null))},camera(k){return k&&(X=k,Le(q[H])&&Xt(H+1),p.init=!1,A&&de(q[H],Pe(q[H]),null)),X},debugCam(k,Y,lt){at=k?[k,Y]:null,Ct=k&&lt!=null?lt:null},renderAt(k,Y,lt){H=re(k);let ut=q[H];ot=0,h=k*10+Y,V(ut.g).caption(ut.i),a=Y,de(ut,Y,lt)},renderReplay(k,Y,lt){let ut=q.findIndex(M=>M.k==="replay"&&M.r===k);if(ut<0)return;H=ut;let dt=q[H];V(dt.g).caption(dt.i),a=Y,de(dt,Y,lt)},figs(){return V(q[H].g).figs()},stop(){u=!1,l&&cancelAnimationFrame(l),l=0},renderIntro(k,Y){let lt=q.findIndex(dt=>dt.k==="intro"&&dt.r===k);H=lt>=0?lt:0;let ut=q[H];ot=Y*(ut.dur||Qd),h=ot,V(ut.g).caption(ut.i),de(ut,Pe(ut),null)},get plays(){return Zt.map(([k,Y])=>{let lt=V(k).PL[Y];return{dur:lt.dur,make:lt.ev.make,m:lt.p.m,f:lt.p.f,tR:lt.tR,tC:lt.tC,tP:lt.tP,g:k,t0:lt.t0!=null?lt.t0:-.25,tr:!!lt.tr,solo:!!lt.solo}})},quality(k){return k!=null&&(b=k,K(),ft()),b},resize(){ft(),!l&&Qt&&de(q[H],a,null)},renderer:r,ready:ee}}function D_(i,t,e,n){try{if(!document.createElement("canvas").getContext("webgl2"))return Promise.resolve(null)}catch{return Promise.resolve(null)}let s=Array.isArray(e)?e:[e],r=new ga;return Promise.all(s.map(o=>new Promise((a,A)=>r.load(o,a,void 0,A)))).then(o=>{let a=null;try{a=qd(i,t,Object.assign({},n,{floorTex:Array.isArray(e)?o:o[0]}))}catch(A){return typeof console!="undefined"&&console.error(A),null}return a.ready.then(()=>a,()=>a)},()=>null)}return dp(I_);})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
