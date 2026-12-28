var MB3D=(()=>{var kl=Object.defineProperty;var Dd=Object.getOwnPropertyDescriptor;var Id=Object.getOwnPropertyNames;var Bd=Object.prototype.hasOwnProperty;var Ld=(i,e)=>{for(var t in e)kl(i,t,{get:e[t],enumerable:!0})},Nd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Id(e))!Bd.call(i,s)&&s!==t&&kl(i,s,{get:()=>e[s],enumerable:!(n=Dd(e,s))||n.enumerable});return i};var Fd=i=>Nd(kl({},"__esModule",{value:!0}),i);var jv={};Ld(jv,{init:()=>yd,start:()=>Kv});var TA="188";var Lu=0,Sc=1,Nu=2;var Js=1,Fu=2,Xr=3,Es=0,zn=1,kn=2,Zs=0,Wr=1,Qr=2,bc=3,Ec=4,Uu=5;var Ks=100,Ou=101,zu=102,ku=103,Hu=104,Gu=200,Vu=201,Xu=202,Wu=203,Cc=204,Tc=205,Qu=206,qu=207,Yu=208,Ju=209,Zu=210,Ku=211,ju=212,$u=213,ef=214,Ka=0,ja=1,$a=2,Er=3,eA=4,tA=5,nA=6,iA=7,PA=0,tf=1,nf=2,qi=0,Pc=1,Rc=2,Dc=3,Ic=4,Bc=5,Lc=6,Jo=7,dc="attached",sf="detached",Nc=300,cs=301,Cs=302,Zo=303,Ko=304,Cr=1e3,Gi=1001,sA=1002,vn=1003,RA=1004;var Fc=1005;var Kn=1006,rf=1007;var js=1008;var si=1009,Uc=1010,Oc=1011,qr=1012,DA=1013,Ni=1014,Yn=1015,di=1016,IA=1017,BA=1018,$s=1020,zc=35902,kc=35899,Hc=1021,Gc=1022,Si=1023,Xi=1026,Yi=1027,LA=1028,NA=1029,Ts=1030,FA=1031;var UA=1033,jo=33776,$o=33777,ea=33778,ta=33779,OA=35840,zA=35841,kA=35842,HA=35843,GA=36196,VA=37492,XA=37496,WA=37488,QA=37489,na=37490,qA=37491,YA=37808,JA=37809,ZA=37810,KA=37811,jA=37812,$A=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,Al=36492,ll=36494,cl=36495,hl=36283,ul=36284,ia=36285,fl=36286;var Co=2300,rA=2301,Ya=2302,pc=2303,mc=2400,gc=2401,xc=2402;var of=3200;var sa=0,af=1,hs="",pn="srgb",To="srgb-linear",Po="linear",tn="srgb";var Ja=7680;var Af=519,lf=512,cf=513,hf=514,Vc=515,uf=516,ff=517,Xc=518,Wc=519,df=35044;var Qc="300 es",_i=2e3,Tr=2001;function Ud(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Od={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Od.Float16Array=Float16Array);function zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pf(){let i=Pr("canvas");return i.style.display="block",i}var Yh={},Rr=null;function qc(...i){let e="THREE."+i.shift();Rr?Rr("log",e,...i):console.log(e,...i)}function mf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xt(...i){i=mf(i);let e="THREE."+i.shift();if(Rr)Rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function wt(...i){i=mf(i);let e="THREE."+i.shift();if(Rr)Rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vi(...i){let e=i.join(" ");e in Yh||(Yh[e]=!0,xt(...i))}function gf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xf={[Ka]:Ka,[$a]:nA,[eA]:eA,[Er]:tA,[ja]:ja,[nA]:$a,[iA]:iA,[tA]:Er},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,Ro=180/Math.PI;function Yr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function kt(i,e,t){return Math.max(e,Math.min(t,i))}function kd(i,e){return(i%e+e)%e}function Gl(i,e,t){return(1-t)*i+t*e}function dl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hd(i,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gd(i,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var $c=class $c{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;var St=$c,_n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let A=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||A!==h||l!==f||c!==p){let m=A*h+l*f+c*p+u*y;m<0&&(h=-h,f=-f,p=-p,y=-y,m=-m);let d=1-a;if(m<.9995){let v=Math.acos(m),P=Math.sin(v);d=Math.sin(d*v)/P,a=Math.sin(a*v)/P,A=A*d+h*a,l=l*d+f*a,c=c*d+p*a,u=u*d+y*a}else{A=A*d+h*a,l=l*d+f*a,c=c*d+p*a,u=u*d+y*a;let v=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=v,l*=v,c*=v,u*=v}}e[t]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],A=n[s+1],l=n[s+2],c=n[s+3],u=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+c*u+A*f-l*h,e[t+1]=A*p+c*h+l*u-a*f,e[t+2]=l*p+c*f+a*h-A*u,e[t+3]=c*p-a*u-A*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,A=Math.sin,l=a(n/2),c=a(s/2),u=a(r/2),h=A(n/2),f=A(s/2),p=A(r/2);switch(o){case"XYZ":this._x=h*c*u+l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u-h*f*p;break;case"YXZ":this._x=h*c*u+l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u+h*f*p;break;case"ZXY":this._x=h*c*u-l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u-h*f*p;break;case"ZYX":this._x=h*c*u-l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u+h*f*p;break;case"YZX":this._x=h*c*u+l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u-h*f*p;break;case"XZY":this._x=h*c*u-l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u+h*f*p;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],A=t[9],l=t[2],c=t[6],u=t[10],h=n+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-A)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-A)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(A+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(A+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,A=t._y,l=t._z,c=t._w;return this._x=n*c+o*a+s*l-r*A,this._y=s*c+o*A+r*a-n*l,this._z=r*c+o*l+n*A-s*a,this._w=o*c-n*a-s*A-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let A=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);A=Math.sin(A*l)/c,t=Math.sin(t*l)/c,this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+o*t,this._onChangeCallback()}else this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},eh=class eh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,A=e.w,l=2*(o*s-a*n),c=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+A*l+o*u-a*c,this.y=n+A*c+a*l-r*u,this.z=s+A*u+r*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,A=t.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vl.copy(this).projectOnVector(e),this.sub(Vl)}reflect(e){return this.sub(Vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eh.prototype.isVector3=!0;var R=eh,Vl=new R,Jh=new _n,th=class th{constructor(e,t,n,s,r,o,a,A,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,l)}set(e,t,n,s,r,o,a,A,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=A,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],f=n[5],p=n[8],y=s[0],m=s[3],d=s[6],v=s[1],P=s[4],M=s[7],b=s[2],w=s[5],g=s[8];return r[0]=o*y+a*v+A*b,r[3]=o*m+a*P+A*w,r[6]=o*d+a*M+A*g,r[1]=l*y+c*v+u*b,r[4]=l*m+c*P+u*w,r[7]=l*d+c*M+u*g,r[2]=h*y+f*v+p*b,r[5]=h*m+f*P+p*w,r[8]=h*d+f*M+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-n*r*c+n*a*A+s*r*l-s*o*A}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8],u=c*o-a*l,h=a*A-c*r,f=l*r-o*A,p=t*u+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*l-c*n)*y,e[2]=(a*n-s*o)*y,e[3]=h*y,e[4]=(c*t-s*A)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*A-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*o+l*a)+o+e,-s*l,s*A,-s*(-l*o+A*a)+a+t,0,0,1),this}scale(e,t){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(e,t)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-e)),this}translate(e,t){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};th.prototype.isMatrix3=!0;var Rt=th,Xl=new Rt,Zh=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){let i={enabled:!0,workingColorSpace:To,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[To]:{primaries:e,whitePoint:n,transfer:Po,toXYZ:Zh,fromXYZ:Kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:tn,toXYZ:Zh,fromXYZ:Kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var Gt=Vd();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,oA=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=Pr("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(as(t[n]/255)*255):t[n]=as(t[n]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xd=0,Dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wl(s[o].image)):r.push(Wl(s[o]))}else r=Wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?oA.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}var Wd=0,Ql=new R,qn=class i extends Wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Kn,o=js,a=Si,A=si,l=i.DEFAULT_ANISOTROPY,c=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Yr(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=A,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cr:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case sA:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cr:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case sA:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=Nc;qn.DEFAULT_ANISOTROPY=1;var nh=class nh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=kt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,A=e.elements,l=A[0],c=A[4],u=A[8],h=A[1],f=A[5],p=A[9],y=A[2],m=A[6],d=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,M=(f+1)/2,b=(d+1)/2,w=(c+h)/4,g=(u+y)/4,C=(p+m)/4;return P>M&&P>b?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=w/n,r=g/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=C/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=C/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(h-c)*(h-c));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-y)/v,this.z=(h-c)/v,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this.w=kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this.w=kt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nh.prototype.isVector4=!0;var Vt=nh,aA=class extends Wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],A=a.images?a.images[0]:a.image;A.width=e,A.height=t,A.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends aA{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Do=class extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var AA=class extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var CA=class CA{constructor(e,t,n,s,r,o,a,A,l,c,u,h,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,l,c,u,h,f,p,y,m)}set(e,t,n,s,r,o,a,A,l,c,u,h,f,p,y,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=A,d[2]=l,d[6]=c,d[10]=u,d[14]=h,d[3]=f,d[7]=p,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new CA().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),o=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=o*c,f=o*u,p=a*c,y=a*u;t[0]=A*c,t[4]=-A*u,t[8]=l,t[1]=f+p*l,t[5]=h-y*l,t[9]=-a*A,t[2]=y-h*l,t[6]=p+f*l,t[10]=o*A}else if(e.order==="YXZ"){let h=A*c,f=A*u,p=l*c,y=l*u;t[0]=h+y*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*c,t[9]=-a,t[2]=f*a-p,t[6]=y+h*a,t[10]=o*A}else if(e.order==="ZXY"){let h=A*c,f=A*u,p=l*c,y=l*u;t[0]=h-y*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*c,t[9]=y-h*a,t[2]=-o*l,t[6]=a,t[10]=o*A}else if(e.order==="ZYX"){let h=o*c,f=o*u,p=a*c,y=a*u;t[0]=A*c,t[4]=p*l-f,t[8]=h*l+y,t[1]=A*u,t[5]=y*l+h,t[9]=f*l-p,t[2]=-l,t[6]=a*A,t[10]=o*A}else if(e.order==="YZX"){let h=o*A,f=o*l,p=a*A,y=a*l;t[0]=A*c,t[4]=y-h*u,t[8]=p*u+f,t[1]=u,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=f*u+p,t[10]=h-y*u}else if(e.order==="XZY"){let h=o*A,f=o*l,p=a*A,y=a*l;t[0]=A*c,t[4]=-u,t[8]=l*c,t[1]=h*u+y,t[5]=o*c,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*c,t[10]=y*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,qd)}lookAt(e,t,n){let s=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),ms.crossVectors(n,Ai),ms.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),ms.crossVectors(n,Ai)),ms.normalize(),ga.crossVectors(Ai,ms),s[0]=ms.x,s[4]=ga.x,s[8]=Ai.x,s[1]=ms.y,s[5]=ga.y,s[9]=Ai.y,s[2]=ms.z,s[6]=ga.z,s[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],f=n[13],p=n[2],y=n[6],m=n[10],d=n[14],v=n[3],P=n[7],M=n[11],b=n[15],w=s[0],g=s[4],C=s[8],I=s[12],T=s[1],O=s[5],N=s[9],F=s[13],H=s[2],q=s[6],Q=s[10],V=s[14],me=s[3],le=s[7],he=s[11],ge=s[15];return r[0]=o*w+a*T+A*H+l*me,r[4]=o*g+a*O+A*q+l*le,r[8]=o*C+a*N+A*Q+l*he,r[12]=o*I+a*F+A*V+l*ge,r[1]=c*w+u*T+h*H+f*me,r[5]=c*g+u*O+h*q+f*le,r[9]=c*C+u*N+h*Q+f*he,r[13]=c*I+u*F+h*V+f*ge,r[2]=p*w+y*T+m*H+d*me,r[6]=p*g+y*O+m*q+d*le,r[10]=p*C+y*N+m*Q+d*he,r[14]=p*I+y*F+m*V+d*ge,r[3]=v*w+P*T+M*H+b*me,r[7]=v*g+P*O+M*q+b*le,r[11]=v*C+P*N+M*Q+b*he,r[15]=v*I+P*F+M*V+b*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],A=e[9],l=e[13],c=e[2],u=e[6],h=e[10],f=e[14],p=e[3],y=e[7],m=e[11],d=e[15],v=A*f-l*h,P=a*f-l*u,M=a*h-A*u,b=o*f-l*c,w=o*h-A*c,g=o*u-a*c;return t*(y*v-m*P+d*M)-n*(p*v-m*b+d*w)+s*(p*P-y*b+d*g)-r*(p*M-y*w+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],A=e[2],l=e[6],c=e[10];return t*(o*c-a*l)-n*(r*c-a*A)+s*(r*l-o*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8],u=e[9],h=e[10],f=e[11],p=e[12],y=e[13],m=e[14],d=e[15],v=t*a-n*o,P=t*A-s*o,M=t*l-r*o,b=n*A-s*a,w=n*l-r*a,g=s*l-r*A,C=c*y-u*p,I=c*m-h*p,T=c*d-f*p,O=u*m-h*y,N=u*d-f*y,F=h*d-f*m,H=v*F-P*N+M*O+b*T-w*I+g*C;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return e[0]=(a*F-A*N+l*O)*q,e[1]=(s*N-n*F-r*O)*q,e[2]=(y*g-m*w+d*b)*q,e[3]=(h*w-u*g-f*b)*q,e[4]=(A*T-o*F-l*I)*q,e[5]=(t*F-s*T+r*I)*q,e[6]=(m*M-p*g-d*P)*q,e[7]=(c*g-h*M+f*P)*q,e[8]=(o*N-a*T+l*C)*q,e[9]=(n*T-t*N-r*C)*q,e[10]=(p*w-y*M+d*v)*q,e[11]=(u*M-c*w-f*v)*q,e[12]=(a*I-o*O-A*C)*q,e[13]=(t*O-n*I+s*C)*q,e[14]=(y*P-p*b-m*v)*q,e[15]=(c*b-u*P+h*v)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,A=e.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-s*A,l*A+s*a,0,l*a+s*A,c*a+n,c*A-s*o,0,l*A-s*a,c*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,A=t._w,l=r+r,c=o+o,u=a+a,h=r*l,f=r*c,p=r*u,y=o*c,m=o*u,d=a*u,v=A*l,P=A*c,M=A*u,b=n.x,w=n.y,g=n.z;return s[0]=(1-(y+d))*b,s[1]=(f+M)*b,s[2]=(p-P)*b,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(h+d))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+P)*g,s[9]=(m-v)*g,s[10]=(1-(h+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=hr.set(s[0],s[1],s[2]).length(),a=hr.set(s[4],s[5],s[6]).length(),A=hr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let l=1/o,c=1/a,u=1/A;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=c,Pi.elements[5]*=c,Pi.elements[6]*=c,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,t.setFromRotationMatrix(Pi),n.x=o,n.y=a,n.z=A,this}makePerspective(e,t,n,s,r,o,a=_i,A=!1){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(A)p=r/(o-r),y=o*r/(o-r);else if(a===_i)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Tr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=_i,A=!1){let l=this.elements,c=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(A)p=1/(o-r),y=o/(o-r);else if(a===_i)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Tr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};CA.prototype.isMatrix4=!0;var Tt=CA,hr=new R,Pi=new Tt,Qd=new R(0,0,0),qd=new R(1,1,1),ms=new R,ga=new R,Ai=new R,jh=new Tt,$h=new _n,yi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],A=s[1],l=s[5],c=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(kt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yd=0,eu=new R,ur=new _n,ns=new Tt,xa=new R,xo=new R,Jd=new R,Zd=new _n,tu=new R(1,0,0),nu=new R(0,1,0),iu=new R(0,0,1),su={type:"added"},Kd={type:"removed"},fr={type:"childadded",child:null},ql={type:"childremoved",child:null},Yl=!0,Jl=!0,Sn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new yi,n=new _n,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Rt}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Yl,this.matrixWorldAutoUpdate=Jl,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(nu,e)}rotateZ(e){return this.rotateOnAxis(iu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(nu,e)}translateZ(e){return this.translateOnAxis(iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(xo,xa,this.up):ns.lookAt(xa,xo,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(ns),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),fr.child=e,this.dispatchEvent(fr),fr.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kd),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];r(e.shapes,u)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,l=this.material.length;A<l;A++)a.push(r(e.materials,this.material[A]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(e.animations,A))}}if(t){let a=o(e.geometries),A=o(e.materials),l=o(e.textures),c=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let A=[];for(let l in a){let c=a[l];delete c.metadata,A.push(c)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl=e}};Sn.DEFAULT_UP=new R(0,1,0);var Pn=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&h>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Gt.workingColorSpace){if(e=kd(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zl(o,r,e+1/3),this.g=Zl(o,r,e),this.b=Zl(o,r,e-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return Gt.workingToColorSpace(Wn.copy(this),e),Math.round(kt(Wn.r*255,0,255))*65536+Math.round(kt(Wn.g*255,0,255))*256+Math.round(kt(Wn.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,s=Wn.g,r=Wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,l,c=(a+o)/2;if(a===o)A=0,l=0;else{let u=o-a;switch(l=c<=.5?u/(o+a):u/(2-o-a),o){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return e.h=A,e.s=l,e.l=c,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=pn){Gt.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,s=Wn.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(ks),Ri.s===0&&(Ri.h=ks.h),ks.s===0&&(ks.h=Ri.h);let n=Gl(Ri.h,ks.h,t),s=Gl(Ri.s,ks.s,t),r=Gl(Ri.l,ks.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new ht;ht.NAMES=vf;var Bo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ht(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Br=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new R,is=new R,Kl=new R,ss=new R,dr=new R,pr=new R,ru=new R,jl=new R,$l=new R,ec=new R,tc=new Vt,nc=new Vt,ic=new Vt,Lo=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Di.subVectors(e,t),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Di.subVectors(s,t),is.subVectors(n,t),Kl.subVectors(e,t);let o=Di.dot(Di),a=Di.dot(is),A=Di.dot(Kl),l=is.dot(is),c=is.dot(Kl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*A-a*c)*h,p=(o*c-a*A)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,n,s,r,o,a,A){return this.getBarycoord(e,t,n,s,ss)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,ss.x),A.addScaledVector(o,ss.y),A.addScaledVector(a,ss.z),A)}static getInterpolatedAttribute(e,t,n,s,r,o){return tc.setScalar(0),nc.setScalar(0),ic.setScalar(0),tc.fromBufferAttribute(e,t),nc.fromBufferAttribute(e,n),ic.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(tc,r.x),o.addScaledVector(nc,r.y),o.addScaledVector(ic,r.z),o}static isFrontFacing(e,t,n,s){return Di.subVectors(n,t),is.subVectors(e,t),Di.cross(is).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Di.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,n),pr.subVectors(r,n),jl.subVectors(e,n);let A=dr.dot(jl),l=pr.dot(jl);if(A<=0&&l<=0)return t.copy(n);$l.subVectors(e,s);let c=dr.dot($l),u=pr.dot($l);if(c>=0&&u<=c)return t.copy(s);let h=A*u-c*l;if(h<=0&&A>=0&&c<=0&&A-c>0)return o=A/(A-c),t.copy(n).addScaledVector(dr,o);ec.subVectors(e,r);let f=dr.dot(ec),p=pr.dot(ec);if(p>=0&&f<=p)return t.copy(r);let y=f*l-A*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(pr,a);let m=c*p-f*u;if(m<=0&&u-c>=0&&f-p>=0)return ru.subVectors(r,s),a=(u-c)/(u-c+(f-p)),t.copy(s).addScaledVector(ru,a);let d=1/(m+y+h);return o=y*d,a=h*d,t.copy(n).addScaledVector(dr,o).addScaledVector(pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vo),_a.subVectors(this.max,vo),mr.subVectors(e.a,vo),gr.subVectors(e.b,vo),xr.subVectors(e.c,vo),!sc($d,mr,gr,xr,_a)))return!1;gs.subVectors(gr,mr),xs.subVectors(xr,gr),Hs.subVectors(mr,xr);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Hs.z,Hs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Hs.z,0,-Hs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Hs.y,Hs.x,0];return sc(t,mr,gr,xr,_a)?(ya.crossVectors(gs,xs),t=[ya.x,ya.y,ya.z],sc(t,mr,gr,xr,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new R,new R,new R,new R,new R,new R,new R,new R],Ii=new R,va=new Bi,mr=new R,gr=new R,xr=new R,gs=new R,xs=new R,Hs=new R,vo=new R,_a=new R,ya=new R,Gs=new R,$d=[1,0,0,0,1,0,0,0,1];function sc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),A=e.dot(Gs),l=t.dot(Gs),c=n.dot(Gs);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>a)return!1}return!0}var Tn=new R,Ma=new St,ep=0,hi=class extends Wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=df,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?Yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.array)}};var _s=class extends hi{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lr=class extends hi{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends hi{constructor(e,t,n){super(new Float32Array(e),t,n)}},tp=new Bi,_o=new R,rc=new R,Mi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_o,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(rc)),this.expandByPoint(_o.copy(e.center).sub(rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},np=0,vi=new Tt,oc=new Sn,vr=new R,li=new Bi,yo=new Bi,ki=new R,wa=new R,Sa=new R,an=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ud(e)?Lr:_s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,n){return vi.makeTranslation(e,t,n),this.applyMatrix4(vi),this}scale(e,t,n){return vi.makeScale(e,t,n),this.applyMatrix4(vi),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(wa.addVectors(this.boundingBox.min,li.min),Sa.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(wa),this.boundingBox.expandByPoint(Sa)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(wa.addVectors(li.min,yo.min),Sa.addVectors(li.max,yo.max),li.expandByPoint(wa),li.expandByPoint(Sa)):(li.expandByPoint(yo.min),li.expandByPoint(yo.max))}li.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ki.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ki));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],A=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)ki.fromBufferAttribute(a,l),A&&(vr.fromBufferAttribute(e,l),ki.add(vr)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new hi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],A=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new R,A[I]=new R;let c=new R,u=new R,h=new R,f=new St,p=new St,y=new St,m=new R,d=new R;function v(I,T,O){l[I]=l[T]=l[O]=1,c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,O),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,T),y.fromBufferAttribute(r,O),u.sub(c),h.sub(c),p.sub(f),y.sub(f);let N=1/(p.x*y.y-y.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(N),d.copy(h).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(N),a[I].add(m),a[T].add(m),a[O].add(m),A[I].add(d),A[T].add(d),A[O].add(d))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let I=0,T=P.length;I<T;++I){let O=P[I],N=O.start,F=O.count;for(let H=N,q=Math.min(e.count,N+F);H<q;H+=3)v(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new R,b=new R,w=new R,g=new R;function C(I){w.fromBufferAttribute(s,I),g.copy(w);let T=a[I];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),b.crossVectors(g,T);let N=b.dot(A[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,N)}for(let I=0,T=n.count;I<T;++I)l[I]&&C(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new R,r=new R,o=new R,a=new R,A=new R,l=new R,c=new R,u=new R;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,p),A.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(c),A.add(c),l.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,A.x,A.y,A.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ki.fromBufferAttribute(e,t),ki.normalize(),e.setXYZ(t,ki.x,ki.y,ki.z)}toNonIndexed(){function e(a,A){let l=a.array,c=a.itemSize,u=a.normalized,h=new l.constructor(A.length*c),f=0,p=0;for(let y=0,m=A.length;y<m;y++){a.isInterleavedBufferAttribute?f=A[y]*a.data.stride+a.offset:f=A[y]*c;for(let d=0;d<c;d++)h[p++]=l[f++]}return new hi(h,c,u)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],l=e(A,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let A=[],l=r[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],f=e(h,n);A.push(f)}t.morphAttributes[a]=A}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let l=n[A];e.data.attributes[A]=l.toJSON(e.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];c.push(f.toJSON(e.data))}c.length>0&&(s[A]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],u=r[l];for(let h=0,f=u.length;h<f;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new R,ip=new R,sp=new Rt,ci=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ac.subVectors(n,t).cross(ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sp.getNormalMatrix(e),s=this.coplanarPoint(ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rp=0,Li=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=Wr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Tc,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var os=new R,Ac=new R,ba=new R,Ea=new R,Ws=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ac.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(Ac);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ba),a=Ea.dot(this.direction),A=-Ea.dot(ba),l=Ea.lengthSq(),c=Math.abs(1-o*o),u,h,f,p;if(c>0)if(u=o*A-a,h=o*a-A,p=r*c,u>=0)if(h>=-p)if(h<=p){let y=1/c;u*=y,h*=y,f=u*(u+o*h+2*a)+h*(o*u+h+2*A)+l}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;else h<=-p?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-A),r),f=-u*u+h*(h+2*A)+l):h<=p?(u=0,h=Math.min(Math.max(-r,-A),r),f=h*(h+2*A)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-A),r),f=-u*u+h*(h+2*A)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ac).addScaledVector(ba,h),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),c>=0?(r=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(r=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-h.z)*u,A=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,A=(e.min.z-h.z)*u),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,A=a.x,l=a.y,c=a.z,u=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,d=n.x-o.x,v=n.y-o.y,P=n.z-o.z,M=Math.abs(A),b=Math.abs(l),w=Math.abs(c),g,C,I,T,O,N,F,H,q,Q,V,me;if(M>=b&&M>=w?(I=A,N=u,q=p,me=d,A>=0?(g=l,C=c,T=h,O=f,F=y,H=m,Q=v,V=P):(g=c,C=l,T=f,O=h,F=m,H=y,Q=P,V=v)):b>=w?(I=l,N=h,q=y,me=v,l>=0?(g=c,C=A,T=f,O=u,F=m,H=p,Q=P,V=d):(g=A,C=c,T=u,O=f,F=p,H=m,Q=d,V=P)):(I=c,N=f,q=m,me=P,c>=0?(g=A,C=l,T=u,O=h,F=p,H=y,Q=d,V=v):(g=l,C=A,T=h,O=u,F=y,H=p,Q=v,V=d)),I===0)return null;let le=g/I,he=C/I,ge=1/I,Pe=T-le*N,ye=O-he*N,oe=F-le*q,B=H-he*q,W=Q-le*me,de=V-he*me,te=W*B-de*oe,_e=Pe*de-ye*W,Ue=oe*ye-B*Pe;if(s){if(te<0||_e<0||Ue<0)return null}else if((te<0||_e<0||Ue<0)&&(te>0||_e>0||Ue>0))return null;let Ie=te+_e+Ue;if(Ie===0)return null;let Fe=ge*(te*N+_e*q+Ue*me);return(Ie>0?Fe<0:Fe>0)?null:this.at(Fe/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yn=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=PA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ou=new Tt,Vs=new Ws,Ca=new Mi,au=new R,Ta=new R,Pa=new R,Ra=new R,Au=new R,lu=new R,cu=new R,Da=new St,Ia=new St,Ba=new St,lc=new Vt,La=new Vt,hu=new R,Na=new R,At=class extends Sn{constructor(e=new an,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let A=this.morphTargetInfluences;if(o&&A){La.setScalar(0);for(let l=0,c=o.length;l<c;l++){let u=A[l];u!==0&&(lc.fromBufferAttribute(o[l],t),a?La.addScaledVector(lc,u):La.addScaledVector(lc.sub(n),u))}n.add(La)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(Ca.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Ca,au)===null||Vs.origin.distanceToSquared(au)>(e.far-e.near)**2))&&(ou.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(ou),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],d=o[m.materialIndex],v=Math.max(m.start,f.start),P=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,b=P;M<b;M+=3){let w=a.getX(M),g=a.getX(M+1),C=a.getX(M+2);s=Fa(this,d,e,n,l,c,u,w,g,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=p,d=y;m<d;m+=3){let v=a.getX(m),P=a.getX(m+1),M=a.getX(m+2);s=Fa(this,o,e,n,l,c,u,v,P,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],d=o[m.materialIndex],v=Math.max(m.start,f.start),P=Math.min(A.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,b=P;M<b;M+=3){let w=M,g=M+1,C=M+2;s=Fa(this,d,e,n,l,c,u,w,g,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(A.count,f.start+f.count);for(let m=p,d=y;m<d;m+=3){let v=m,P=m+1,M=m+2;s=Fa(this,o,e,n,l,c,u,v,P,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function op(i,e,t,n,s,r,o,a){let A;if(e.side===zn?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,e.side===Es,a),A===null)return null;Na.copy(a),Na.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Na);return l<t.near||l>t.far?null:{distance:l,point:Na.clone(),object:i}}function Fa(i,e,t,n,s,r,o,a,A,l){i.getVertexAttribute("position",a,Ta),i.getVertexAttribute("position",A,Pa),i.getVertexAttribute("position",l,Ra);let c=op(i,e,t,n,Ta,Pa,Ra,hu);if(c){let u=new R;Lo.getBarycoord(hu,Ta,Pa,Ra,u),s&&(i.getVertexAttribute("uv",a,Da),i.getVertexAttribute("uv",A,Ia),i.getVertexAttribute("uv",l,Ba),c.uv=new St().addScaledVector(Da,u.x).addScaledVector(Ia,u.y).addScaledVector(Ba,u.z)),r&&(i.getVertexAttribute("uv1",a,Da),i.getVertexAttribute("uv1",A,Ia),i.getVertexAttribute("uv1",l,Ba),c.uv1=new St().addScaledVector(Da,u.x).addScaledVector(Ia,u.y).addScaledVector(Ba,u.z)),o&&(i.getVertexAttribute("normal",a,Au),i.getVertexAttribute("normal",A,lu),i.getVertexAttribute("normal",l,cu),c.normal=new R().addScaledVector(Au,u.x).addScaledVector(lu,u.y).addScaledVector(cu,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:A,c:l,normal:new R,materialIndex:0};Lo.getNormal(Ta,Pa,Ra,h.normal),c.face=h,c.barycoord=u}return c}var Mo=new Vt,uu=new Vt,fu=new Vt,du=new Vt,wo=new Vt,Ua=new R,cc=new Mi,pu=new Tt,hc=new Ws,No=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dc,this.bindMatrix=new Tt,this.bindMatrixInverse=new Tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingSphere.expandByPoint(Ua)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(s),e.ray.intersectsSphere(cc)!==!1&&(pu.copy(s).invert(),hc.copy(e.ray).applyMatrix4(pu),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(wo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,wo),n.x=wo.x,n.y=wo.y,n.z=wo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sf?this.bindMatrixInverse.copy(this.bindMatrix).invert():xt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;uu.fromBufferAttribute(s.attributes.skinIndex,e),fu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Mo.copy(t),t.set(0,0,0,0)):(Mo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=fu.getComponent(r);if(o!==0){let a=uu.getComponent(r);du.copy(Mo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(du,o)}}return t.isVector4&&(t.w=Mo.w),t.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends Sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fr=class extends qn{constructor(e=null,t=1,n=1,s,r,o,a,A,l=vn,c=vn,u,h){super(null,o,a,A,l,c,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mu=new Tt,ap=new Tt,Fo=class i{constructor(e=[],t=[]){this.uuid=Yr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){xt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ap;mu.multiplyMatrices(a,t[r]),mu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fr(t,e,e,Si,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(xt("Skeleton: No bone found with UUID:",r),o=new Nr),this.bones.push(o),this.boneInverses.push(new Tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ys=class extends hi{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new Tt,gu=new Tt,Oa=[],xu=new Bi,Ap=new Tt,So=new At,bo=new Mi,As=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),xu.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),bo.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),e.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),gu.multiplyMatrices(n,_r),So.matrixWorld=gu,So.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let A=Oa[o];A.instanceId=r,A.object=this,t.push(A)}Oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,LA,Yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*e;return r[A]=a,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xs=new Mi,lp=new St(.5,.5),za=new R,Ms=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],A=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],p=r[8],y=r[9],m=r[10],d=r[11],v=r[12],P=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-o,f-c,d-p,b-v).normalize(),s[1].setComponents(l+o,f+c,d+p,b+v).normalize(),s[2].setComponents(l+a,f+u,d+y,b+P).normalize(),s[3].setComponents(l-a,f-u,d-y,b-P).normalize(),n)s[4].setComponents(A,h,m,M).normalize(),s[5].setComponents(l-A,f-h,d-m,b-M).normalize();else if(s[4].setComponents(l-A,f-h,d-m,b-M).normalize(),t===_i)s[5].setComponents(l+A,f+h,d+m,b+M).normalize();else if(t===Tr)s[5].setComponents(A,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=lp.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new Tt,lA=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qs=class extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cA=new R,hA=new R,_u=new Tt,Eo=new Ws,ka=new Mi,uc=new R,yu=new R,uA=class extends Sn{constructor(e=new an,t=new Qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)cA.fromBufferAttribute(t,s-1),hA.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=cA.distanceTo(hA);e.setAttribute("lineDistance",new yt(n,1))}else xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;_u.copy(s).invert(),Eo.copy(e.ray).applyMatrix4(_u);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let y=f,m=p-1;y<m;y+=l){let d=c.getX(y),v=c.getX(y+1),P=Ha(this,e,Eo,A,d,v,y);P&&t.push(P)}if(this.isLineLoop){let y=c.getX(p-1),m=c.getX(f),d=Ha(this,e,Eo,A,y,m,p-1);d&&t.push(d)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=f,m=p-1;y<m;y+=l){let d=Ha(this,e,Eo,A,y,y+1,y);d&&t.push(d)}if(this.isLineLoop){let y=Ha(this,e,Eo,A,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ha(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(cA.fromBufferAttribute(a,s),hA.fromBufferAttribute(a,r),t.distanceSqToSegment(cA,hA,uc,yu)>n)return;uc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(uc);if(!(l<e.near||l>e.far))return{distance:l,point:yu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Mu=new R,wu=new R,Ur=class extends uA{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mu.fromBufferAttribute(t,s),wu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mu.distanceTo(wu);e.setAttribute("lineDistance",new yt(n,1))}else xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Or=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Su=new Tt,vc=new Ws,Ga=new Mi,Va=new R,Uo=class extends Sn{constructor(e=new an,t=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;Su.copy(s).invert(),vc.copy(e.ray).applyMatrix4(Su);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=h,y=f;p<y;p++){let m=l.getX(p);Va.fromBufferAttribute(u,m),bu(Va,m,A,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=h,y=f;p<y;p++)Va.fromBufferAttribute(u,p),bu(Va,p,A,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bu(i,e,t,n,s,r,o){let a=vc.distanceSqToPoint(i);if(a<t){let A=new R;vc.closestPointToPoint(i,A),A.applyMatrix4(n);let l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Oo=class extends qn{constructor(e=[],t=cs,n,s,r,o,a,A,l,c){super(e,t,n,s,r,o,a,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ni=class extends qn{constructor(e,t,n,s,r,o,a,A,l){super(e,t,n,s,r,o,a,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends qn{constructor(e,t,n=Ni,s,r,o,a=vn,A=vn,l,c=Xi,u=1){if(c!==Xi&&c!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,o,a,A,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zo=class extends ls{constructor(e,t=Ni,n=cs,s,r,o=vn,a=vn,A,l=Xi){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,s,r,o,a,A,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ko=class extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},An=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],l=[],c=[],u=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(u,2));function p(y,m,d,v,P,M,b,w,g,C,I){let T=M/g,O=b/C,N=M/2,F=b/2,H=w/2,q=g+1,Q=C+1,V=0,me=0,le=new R;for(let he=0;he<Q;he++){let ge=he*O-F;for(let Pe=0;Pe<q;Pe++){let ye=Pe*T-N;le[y]=ye*v,le[m]=ge*P,le[d]=H,l.push(le.x,le.y,le.z),le[y]=0,le[m]=0,le[d]=w>0?1:-1,c.push(le.x,le.y,le.z),u.push(Pe/g),u.push(1-he/C),V+=1}}for(let he=0;he<C;he++)for(let ge=0;ge<g;ge++){let Pe=h+ge+q*he,ye=h+ge+q*(he+1),oe=h+(ge+1)+q*(he+1),B=h+(ge+1)+q*he;A.push(Pe,ye,B),A.push(ye,oe,B),me+=6}a.addGroup(f,me,I),f+=me,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Qi=class i extends an{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],A=[],l=[],c=t/2,u=Math.PI/2*e,h=t,f=2*u+h,p=n*2+r,y=s+1,m=new R,d=new R;for(let v=0;v<=p;v++){let P=0,M=0,b=0,w=0;if(v<=n){let I=v/n,T=I*Math.PI/2;M=-c-e*Math.cos(T),b=e*Math.sin(T),w=-e*Math.cos(T),P=I*u}else if(v<=n+r){let I=(v-n)/r;M=-c+I*t,b=e,w=0,P=u+I*h}else{let I=(v-n-r)/n,T=I*Math.PI/2;M=c+e*Math.sin(T),b=e*Math.cos(T),w=e*Math.sin(T),P=u+h+I*u}let g=Math.max(0,Math.min(1,P/f)),C=0;v===0?C=-.5/s:v===p&&(C=.5/s);for(let I=0;I<=s;I++){let T=I/s,O=T*Math.PI*2,N=Math.sin(O),F=Math.cos(O);d.x=-b*F,d.y=M,d.z=b*N,a.push(d.x,d.y,d.z),m.set(-b*F,w,b*N),m.normalize(),A.push(m.x,m.y,m.z),l.push(T+C,g)}if(v>0){let I=(v-1)*y;for(let T=0;T<s;T++){let O=I+T,N=I+T+1,F=v*y+T,H=v*y+T+1;o.push(O,N,F),o.push(N,H,F)}}}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(A,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},qs=class i extends an{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],A=[],l=new R,c=new St;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,A.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ui=class i extends an{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],h=[],f=[],p=0,y=[],m=n/2,d=0;v(),o===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(c),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2));function v(){let M=new R,b=new R,w=0,g=(t-e)/n;for(let C=0;C<=r;C++){let I=[],T=C/r,O=T*(t-e)+e;for(let N=0;N<=s;N++){let F=N/s,H=F*A+a,q=Math.sin(H),Q=Math.cos(H);b.x=O*q,b.y=-T*n+m,b.z=O*Q,u.push(b.x,b.y,b.z),M.set(q,g,Q).normalize(),h.push(M.x,M.y,M.z),f.push(F,1-T),I.push(p++)}y.push(I)}for(let C=0;C<s;C++)for(let I=0;I<r;I++){let T=y[I][C],O=y[I+1][C],N=y[I+1][C+1],F=y[I][C+1];(e>0||I!==0)&&(c.push(T,O,F),w+=3),(t>0||I!==r-1)&&(c.push(O,N,F),w+=3)}l.addGroup(d,w,0),d+=w}function P(M){let b=p,w=new St,g=new R,C=0,I=M===!0?e:t,T=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*T,0),h.push(0,T,0),f.push(.5,.5),p++;let O=p;for(let N=0;N<=s;N++){let H=N/s*A+a,q=Math.cos(H),Q=Math.sin(H);g.x=I*Q,g.y=m*T,g.z=I*q,u.push(g.x,g.y,g.z),h.push(0,T,0),w.x=q*.5+.5,w.y=Q*.5*T+.5,f.push(w.x,w.y),p++}for(let N=0;N<s;N++){let F=b+N,H=O+N;M===!0?c.push(H,H+1,F):c.push(H+1,H,F),C+=3}l.addGroup(d,C,M===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ho=class i extends an{constructor(e=[new St(0,-.5),new St(.5,0),new St(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=kt(s,0,Math.PI*2);let r=[],o=[],a=[],A=[],l=[],c=1/t,u=new R,h=new St,f=new R,p=new R,y=new R,m=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,f.x=d*1,f.y=-m,f.z=d*0,y.copy(f),f.normalize(),A.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),A.push(y.x,y.y,y.z);break;default:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,f.x=d*1,f.y=-m,f.z=d*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),A.push(f.x,f.y,f.z),y.copy(p)}for(let v=0;v<=t;v++){let P=n+v*c*s,M=Math.sin(P),b=Math.cos(P);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*b,o.push(u.x,u.y,u.z),h.x=v/t,h.y=w/(e.length-1),a.push(h.x,h.y);let g=A[3*w+0]*M,C=A[3*w+1],I=A[3*w+0]*b;l.push(g,C,I)}}for(let v=0;v<t;v++)for(let P=0;P<e.length-1;P++){let M=P+v*e.length,b=M,w=M+e.length,g=M+e.length+1,C=M+1;r.push(b,w,C),r.push(g,C,w)}this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("uv",new yt(a,2)),this.setAttribute("normal",new yt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Rn=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),A=Math.floor(s),l=a+1,c=A+1,u=e/a,h=t/A,f=[],p=[],y=[],m=[];for(let d=0;d<c;d++){let v=d*h-o;for(let P=0;P<l;P++){let M=P*u-r;p.push(M,-v,0),y.push(0,0,1),m.push(P/a),m.push(1-d/A)}}for(let d=0;d<A;d++)for(let v=0;v<a;v++){let P=v+l*d,M=v+l*(d+1),b=v+1+l*(d+1),w=v+1+l*d;f.push(P,M,w),f.push(M,b,w)}this.setIndex(f),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ii=class i extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),l=0,c=[],u=new R,h=new R,f=[],p=[],y=[],m=[];for(let d=0;d<=n;d++){let v=[],P=d/n,M=o+P*a,b=e*Math.cos(M),w=Math.sqrt(e*e-b*b),g=0;d===0&&o===0?g=.5/t:d===n&&A===Math.PI&&(g=-.5/t);for(let C=0;C<=t;C++){let I=C/t,T=s+I*r;u.x=-w*Math.cos(T),u.y=b,u.z=w*Math.sin(T),p.push(u.x,u.y,u.z),h.copy(u).normalize(),y.push(h.x,h.y,h.z),m.push(I+g,1-P),v.push(l++)}c.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let P=c[d][v+1],M=c[d][v],b=c[d+1][v],w=c[d+1][v+1];(d!==0||o>0)&&f.push(P,M,w),(d!==n-1||A<Math.PI)&&f.push(M,b,w)}this.setIndex(f),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zr=class i extends an{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let A=[],l=[],c=[],u=[],h=new R,f=new R,p=new R;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let d=0;d<=s;d++){let v=d/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),u.push(d/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let d=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,P=(s+1)*(y-1)+m,M=(s+1)*y+m;A.push(d,v,M),A.push(v,P,M)}this.setIndex(A),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Eu(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jn(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}var pl={clone:er,merge:Jn},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fA=class extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ys=class extends Li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=PA,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dA=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pA=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mA=class extends ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gc:r=e,a=2*t-n;break;case xc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case gc:o=e,A=2*n-t;break;case xc:o=1,A=n+s[1]-s[0];break;default:o=e-1,A=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(A-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,d=-h*m+2*h*y-h*p,v=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*p+1,P=(-1-f)*m+(1.5+f)*y+.5*p,M=f*m-f*y;for(let b=0;b!==a;++b)r[b]=d*o[c+b]+v*o[l+b]+P*o[A+b]+M*o[u+b];return r}},gA=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=(n-t)/(s-t),u=1-c;for(let h=0;h!==a;++h)r[h]=o[l+h]*u+o[A+h]*c;return r}},xA=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vA=class extends ws{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*y+o[A+m]*p;return r}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let y=o[l+p],m=o[A+p],d=f*h+p*2,v=u[d],P=u[d+1],M=e*h+p*2,b=c[M],w=c[M+1],g=dp(n,t,v,b,s);r[p]=_f(g,y,P,w,m)}return r}};function _f(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function fp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=_f(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let A=fp(r,e,t,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-a/A))}return r}var fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xa(e.settings)&&(n.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vA(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Co:t=this.InterpolantFactoryMethodDiscrete;break;case rA:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break;case pc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return rA;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xa(this.settings)&&(Cu(this.settings.inTangents,e),Cu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xa(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(wt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(wt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){wt("KeyframeTrack: Time is not a valid number.",this,a,A),e=!1;break}if(o!==null&&o>A){wt("KeyframeTrack: Out of order keys.",this,a,A,o),e=!1;break}o=A}if(s!==void 0&&zd(s))for(let a=0,A=s.length;a!==A;++a){let l=s[a];if(isNaN(l)){wt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=e.length-1,o=1;for(let a=1;a<r;++a){let A=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(s)A=!0;else{let u=a*n,h=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[h+p]||y!==t[f+p]){A=!0;break}}}if(A){if(a!==o){e[o]=e[a];let u=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,A=o*n,l=0;l!==n;++l)t[A+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=rA;var Ss=class extends fi{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Co;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var _A=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};_A.prototype.ValueTypeName="color";var yA=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};yA.prototype.ValueTypeName="number";var MA=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-t)/(s-t),l=e*a;for(let c=l+a;l!==c;l+=4)_n.slerpFlat(r,0,o,l-a,o,l,A);return r}},Go=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new MA(this.times,this.values,this.getValueSize(),e)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends fi{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Co;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var wA=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};wA.prototype.ValueTypeName="vector";var Za={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Pu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Pu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var SA=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,A,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yf=new SA,kr=class{constructor(e){this.manager=e!==void 0?e:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=new WeakMap,bA=class extends kr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Za.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Mr.get(o);u===void 0&&(u=[],Mr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Pr("img");function A(){c(),t&&t(this);let u=Mr.get(this)||[];for(let h=0;h<u.length;h++){let f=u[h];f.onLoad&&f.onLoad(this)}Mr.delete(this),r.manager.itemEnd(e)}function l(u){c(),s&&s(u),Za.remove(`image:${e}`);let h=Mr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(u)}Mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){a.removeEventListener("load",A,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Za.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Vo=class extends kr{constructor(e){super(e)}load(e,t,n,s){let r=new qn,o=new bA(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Hr=class extends Sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xo=class extends Hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fc=new Tt,Ru=new R,Du=new R,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ru),Du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Du),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wa=new R,Qa=new _n,Hi=new R,Qo=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wa,Qa,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Qa,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Wa,Qa,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Qa,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vs=new R,Iu=new St,Bu=new St,Qn=class extends Qo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,Iu,Bu),t.subVectors(Bu,Iu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/A,t-=o.offsetY*n/l,s*=o.width/A,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_c=class extends Wo{constructor(){super(new Qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ro*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},qo=class extends Hr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new _c}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Yo=class extends Qo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,A=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,A=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yc=class extends Wo{constructor(){super(new Yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wr=-90,Sr=1,Vr=class extends Sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(wr,Sr,e,t);s.layers=this.layers,this.add(s);let r=new Qn(wr,Sr,e,t);r.layers=this.layers,this.add(r);let o=new Qn(wr,Sr,e,t);o.layers=this.layers,this.add(o);let a=new Qn(wr,Sr,e,t);a.layers=this.layers,this.add(a);let A=new Qn(wr,Sr,e,t);A.layers=this.layers,this.add(A);let l=new Qn(wr,Sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,A]=t;for(let l of t)this.remove(l);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},EA=class extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",pp=new RegExp("["+Zc+"]","g"),Kc="[^"+Zc+"]",mp="[^"+Zc.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",Kc),xp=/(WCOD+)?/.source.replace("WCOD",mp),vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),_p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),yp=new RegExp("^"+gp+xp+vp+_p+"$"),Mp=["material","materials","bones","map"],qa=["__proto__","constructor","prototype"],Mc=class{constructor(e,t,n){let s=n||fn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(e){let t=yp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let A=n(a.children);if(A)return A}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(qa.includes(n)||qa.includes(t.objectIndex)||qa.includes(s)||qa.includes(r)){wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;wt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=Mc;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t_=new Float32Array(1);var ih=class ih{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ih.prototype.isMatrix2=!0;var wc=ih;function jc(i,e,t,n){let s=wp(n);switch(t){case Hc:return i*e;case LA:return i*e/s.components*s.byteLength;case NA:return i*e/s.components*s.byteLength;case Ts:return i*e*2/s.components*s.byteLength;case FA:return i*e*2/s.components*s.byteLength;case Gc:return i*e*3/s.components*s.byteLength;case Si:return i*e*4/s.components*s.byteLength;case UA:return i*e*4/s.components*s.byteLength;case jo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zA:case HA:return Math.max(i,16)*Math.max(e,8)/4;case OA:case kA:return Math.max(i,8)*Math.max(e,8)/2;case GA:case VA:case WA:case QA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case XA:case na:case qA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case YA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case JA:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ZA:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case KA:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jA:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $A:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Al:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wp(i){switch(i){case si:case Uc:return{byteLength:1,components:1};case qr:case Oc:case di:return{byteLength:2,components:1};case IA:case BA:return{byteLength:2,components:4};case Ni:case DA:case Yn:return{byteLength:4,components:1};case zc:case kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:TA}}));typeof window!="undefined"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=TA);function Vf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rp(i){let e=new WeakMap;function t(A,l){let c=A.array,u=A.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),A.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:A.version,size:h}}function n(A,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,A),h.length===0)i.bufferSubData(c,0,u);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let y=h[f],m=h[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,y=h.length;p<y;p++){let m=h[p];i.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),e.get(A)}function o(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=e.get(A);l&&(i.deleteBuffer(l.buffer),e.delete(A))}function a(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let u=e.get(A);(!u||u.version<A.version)&&e.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let c=e.get(A);if(c===void 0)e.set(A,t(A,l));else if(c.version<A.version){if(c.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,A,l),c.version=A.version}}return{get:r,remove:o,update:a}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gm=`#ifdef USE_GRADIENTMAP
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
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mm=`#ifdef USE_ANISOTROPY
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Tm=`uniform sampler2D dfgLUT;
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
}`,Pm=`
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform float backgroundBlurriness;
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
}`,U0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,K0=`#define NORMAL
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
}`,j0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Dp,alphahash_pars_fragment:Ip,alphamap_fragment:Bp,alphamap_pars_fragment:Lp,alphatest_fragment:Np,alphatest_pars_fragment:Fp,aomap_fragment:Up,aomap_pars_fragment:Op,batching_pars_vertex:zp,batching_vertex:kp,begin_vertex:Hp,beginnormal_vertex:Gp,bsdfs:Vp,iridescence_fragment:Xp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:Jp,color_fragment:Zp,color_pars_fragment:Kp,color_pars_vertex:jp,color_vertex:$p,common:em,defaultnormal_vertex:tm,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:om,colorspace_pars_fragment:am,envmap_fragment:Am,envmap_common_pars_fragment:lm,envmap_pars_fragment:cm,envmap_pars_vertex:hm,envmap_physical_pars_fragment:Mm,envmap_vertex:um,fog_vertex:fm,fog_pars_vertex:dm,fog_fragment:pm,fog_pars_fragment:mm,gradientmap_pars_fragment:gm,lightmap_pars_fragment:xm,lights_lambert_fragment:vm,lights_lambert_pars_fragment:_m,lights_pars_begin:ym,lights_toon_fragment:wm,lights_toon_pars_fragment:Sm,lights_phong_fragment:bm,lights_phong_pars_fragment:Em,lights_physical_fragment:Cm,lights_physical_pars_fragment:Tm,lights_fragment_begin:Pm,lights_fragment_maps:Rm,lights_fragment_end:Dm,lightprobes_pars_fragment:Im,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:Lm,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Fm,map_fragment:Um,map_pars_fragment:Om,map_particle_fragment:zm,map_particle_pars_fragment:km,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Vm,morphcolor_vertex:Xm,morphnormal_vertex:Wm,morphtarget_pars_vertex:Qm,morphtarget_vertex:qm,normal_fragment_begin:Ym,normal_fragment_maps:Jm,normal_pars_fragment:Zm,normal_pars_vertex:Km,normal_vertex:jm,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:i0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:o0,project_vertex:a0,dithering_fragment:A0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:f0,shadowmap_vertex:d0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:v0,specularmap_fragment:_0,specularmap_pars_fragment:y0,tonemapping_fragment:M0,tonemapping_pars_fragment:w0,transmission_fragment:S0,transmission_pars_fragment:b0,uv_pars_fragment:E0,uv_pars_vertex:C0,uv_vertex:T0,worldpos_vertex:P0,background_vert:R0,background_frag:D0,backgroundCube_vert:I0,backgroundCube_frag:B0,cube_vert:L0,cube_frag:N0,depth_vert:F0,depth_frag:U0,distance_vert:O0,distance_frag:z0,equirect_vert:k0,equirect_frag:H0,linedashed_vert:G0,linedashed_frag:V0,meshbasic_vert:X0,meshbasic_frag:W0,meshlambert_vert:Q0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:J0,meshnormal_vert:Z0,meshnormal_frag:K0,meshphong_vert:j0,meshphong_frag:$0,meshphysical_vert:eg,meshphysical_frag:tg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:og,shadow_frag:ag,sprite_vert:Ag,sprite_frag:lg},aa=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Zs});r.uniforms.tEquirect.value=t;let o=new At(s,r),a=t.minFilter;return t.minFilter===js&&(t.minFilter=Kn),new Vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},xl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new At(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===cs||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vl(i,e,t){return new aa(i,{minFilter:js,generateMipmaps:e,type:di,colorSpace:To,depthBuffer:t})}function Kr(i,e,t){return new wi({name:i,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:zn,blending:Zs,depthTest:!1,depthWrite:!1})}function Mf(i){return Kr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wf(i){return Kr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cg=256,Sf=256,hg=512,oh=class{constructor(e){this._cubeMapGenerator=new xl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(dl(6/r),16),cg),a=Math.min(2*o,Sf),A=2/a,l=2/o,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=vl(o,!1,!1),n.texture.minFilter=Kn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ug());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*c/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===cs||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dl(s),Sf),hg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ug(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xe={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Zi={basic:{uniforms:Jn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Jn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Jn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Jn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Jn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Jn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Jn([Xe.points,Xe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Jn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Jn([Xe.common,Xe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Jn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Jn([Xe.sprite,Xe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Jn([Xe.common,Xe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Jn([Xe.lights,Xe.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Zi.physical={uniforms:Jn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var ml={r:0,b:0,g:0},fg=new Tt,Xf=new Rt;Xf.set(-1,0,0,0,1,0,0,0,1);function dg(i,e,t,n,s,r){let o=new ht(0),a=s===!0?0:1,A,l,c=null,u=0,h=null,f=new WeakMap,p=null;function y(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let g=w.mapping;(g===cs||g===Cs||g===Zo||g===Ko)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(b):w=e.get(w)}return w}function m(b){let w=b.background,g=f.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(b,g));let C=b.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==C){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new oh(i)),g.renderTarget=p.fromTexture(w,C,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=C}return g.renderTarget.texture}function d(b){let w=!1,g=y(b);g===null?P(o,a):g&&g.isColor&&(P(g,1),w=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,w){let g=y(w);g&&g.isCubeTexture?(l===void 0&&(l=new At(new An(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:er(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Xf),l.material.toneMapped=Gt.getTransfer(g.colorSpace)!==tn,(c!==g||u!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,c=g,u=g.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(A===void 0&&(A=new At(new Rn(2,2),new wi({name:"BackgroundMaterial",uniforms:er(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=g,A.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,A.material.toneMapped=Gt.getTransfer(g.colorSpace)!==tn,g.matrixAutoUpdate===!0&&g.updateMatrix(),A.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||u!==g.version||h!==i.toneMapping)&&(A.material.needsUpdate=!0,c=g,u=g.version,h=i.toneMapping),A.layers.enableAll(),b.unshift(A,A.geometry,A.material,0,0,null))}function P(b,w){b.getRGB(ml,Jc(i)),t.buffers.color.setClear(ml.r,ml.g,ml.b,w,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),a=w,P(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,P(o,a)},render:d,addToRenderList:v,dispose:M}}function pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(O,N,F,H,q){let Q=!1,V=u(O,H,F,N);r!==V&&(r=V,l(r.object)),Q=f(O,H,F,q),Q&&p(O,H,F,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,M(O,N,F,H),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function A(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function c(O){return i.deleteVertexArray(O)}function u(O,N,F,H){let q=H.wireframe===!0,Q=n[N.id];Q===void 0&&(Q={},n[N.id]=Q);let V=O.isInstancedMesh===!0?O.id:0,me=Q[V];me===void 0&&(me={},Q[V]=me);let le=me[F.id];le===void 0&&(le={},me[F.id]=le);let he=le[q];return he===void 0&&(he=h(A()),le[q]=he),he}function h(O){let N=[],F=[],H=[];for(let q=0;q<t;q++)N[q]=0,F[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:H,object:O,attributes:{},index:null}}function f(O,N,F,H){let q=r.attributes,Q=N.attributes,V=0,me=F.getAttributes();for(let le in me)if(me[le].location>=0){let ge=q[le],Pe=Q[le];if(Pe===void 0&&(le==="instanceMatrix"&&O.instanceMatrix&&(Pe=O.instanceMatrix),le==="instanceColor"&&O.instanceColor&&(Pe=O.instanceColor)),ge===void 0||ge.attribute!==Pe||Pe&&ge.data!==Pe.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function p(O,N,F,H){let q={},Q=N.attributes,V=0,me=F.getAttributes();for(let le in me)if(me[le].location>=0){let ge=Q[le];ge===void 0&&(le==="instanceMatrix"&&O.instanceMatrix&&(ge=O.instanceMatrix),le==="instanceColor"&&O.instanceColor&&(ge=O.instanceColor));let Pe={};Pe.attribute=ge,ge&&ge.data&&(Pe.data=ge.data),q[le]=Pe,V++}r.attributes=q,r.attributesNum=V,r.index=H}function y(){let O=r.newAttributes;for(let N=0,F=O.length;N<F;N++)O[N]=0}function m(O){d(O,0)}function d(O,N){let F=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;F[O]=1,H[O]===0&&(i.enableVertexAttribArray(O),H[O]=1),q[O]!==N&&(i.vertexAttribDivisor(O,N),q[O]=N)}function v(){let O=r.newAttributes,N=r.enabledAttributes;for(let F=0,H=N.length;F<H;F++)N[F]!==O[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function P(O,N,F,H,q,Q,V){V===!0?i.vertexAttribIPointer(O,N,F,q,Q):i.vertexAttribPointer(O,N,F,H,q,Q)}function M(O,N,F,H){y();let q=H.attributes,Q=F.getAttributes(),V=N.defaultAttributeValues;for(let me in Q){let le=Q[me];if(le.location>=0){let he=q[me];if(he===void 0&&(me==="instanceMatrix"&&O.instanceMatrix&&(he=O.instanceMatrix),me==="instanceColor"&&O.instanceColor&&(he=O.instanceColor)),he!==void 0){let ge=he.normalized,Pe=he.itemSize,ye=e.get(he);if(ye===void 0)continue;let oe=ye.buffer,B=ye.type,W=ye.bytesPerElement,de=B===i.INT||B===i.UNSIGNED_INT||he.gpuType===DA;if(he.isInterleavedBufferAttribute){let te=he.data,_e=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Ue=he.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let Ie=0;Ie<le.locationSize;Ie++)d(le.location+Ie,te.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ie=0;Ie<le.locationSize;Ie++)m(le.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Ie=0;Ie<le.locationSize;Ie++)P(le.location+Ie,Pe/le.locationSize,B,ge,_e*W,(Ue+Pe/le.locationSize*Ie)*W,de)}else{if(he.isInstancedBufferAttribute){for(let te=0;te<le.locationSize;te++)d(le.location+te,he.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let te=0;te<le.locationSize;te++)m(le.location+te);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let te=0;te<le.locationSize;te++)P(le.location+te,Pe/le.locationSize,B,ge,Pe*W,Pe/le.locationSize*te*W,de)}}else if(V!==void 0){let ge=V[me];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(le.location,ge);break;case 3:i.vertexAttrib3fv(le.location,ge);break;case 4:i.vertexAttrib4fv(le.location,ge);break;default:i.vertexAttrib1fv(le.location,ge)}}}}v()}function b(){I();for(let O in n){let N=n[O];for(let F in N){let H=N[F];for(let q in H){let Q=H[q];for(let V in Q)c(Q[V].object),delete Q[V];delete H[q]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let N=n[O.id];for(let F in N){let H=N[F];for(let q in H){let Q=H[q];for(let V in Q)c(Q[V].object),delete Q[V];delete H[q]}}delete n[O.id]}function g(O){for(let N in n){let F=n[N];for(let H in F){let q=F[H];if(q[O.id]===void 0)continue;let Q=q[O.id];for(let V in Q)c(Q[V].object),delete Q[V];delete q[O.id]}}}function C(O){for(let N in n){let F=n[N],H=O.isInstancedMesh===!0?O.id:0,q=F[H];if(q!==void 0){for(let Q in q){let V=q[Q];for(let me in V)c(V[me].object),delete V[me];delete q[Q]}delete F[H],Object.keys(F).length===0&&delete n[N]}}}function I(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:C,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function mg(i,e,t){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),t.update(l,n,1)}function o(A,l,c){c!==0&&(i.drawArraysInstanced(n,A,l,c),t.update(l,n,c))}function a(A,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,c);let h=0;for(let f=0;f<c;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function gg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Si&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let C=g===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==si&&g!==Yn&&!C&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=A(l);c!==l&&(xt("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:P,maxFragmentUniforms:M,maxSamples:b,samples:w}}function xg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ci,a=new Rt,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?c(null):l();else{let v=r?0:n,P=v*4,M=d.clippingState||null;A.value=M,M=c(p,h,P,f);for(let b=0;b!==P;++b)M[b]=t[b];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,h,f,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=A.value,p!==!0||m===null){let d=f+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let P=0,M=f;P!==y;++P,M+=4)o.copy(u[P]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}A.value=m,A.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var bf=256,vg=3,_g=20,Wf=256,Qf=16,yg=3,Mg=new R,wg=new ht,Zr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Mg}=r,A=this._renderer;this._setSize(o);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,h=A.autoClearColor,f=A.autoClearDepth,p=A.autoClearStencil,y=e.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,y===null&&(e.background=A.getClearColor(wg));let m=new Vr(n,s,c);return m.position.copy(a),m.update(A,e),A.autoClear=u,A.autoClearColor=h,A.autoClearDepth=f,A.autoClearStencil=p,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bf,dl(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===Cs?this._setSize(e.image.length===0?bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vl(e,!1,!1),n=Math.log2(e)-vg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sg(),this._integrationMaterial=bg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-yg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let A=a>0?Math.log2(t)+.5*Math.log2(6/(Wf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=A,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Sg(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wf}u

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
	`)}function bg(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function Eg(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_g}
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
	`)}function Cg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Zo||f===Ko)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new aa(p.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",l),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Zo||f===Ko,y=f===cs||f===Cs;if(p||y){let m=t.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Zr(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||y&&v&&A(v)?(n===null&&(n=new Zr(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",c),m.texture):null}}}return h}function a(h,f){return f===Zo?h.mapping=cs:f===Ko&&(h.mapping=Cs),h}function A(h){let f=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&f++;return f===p}function l(h){let f=h.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Tg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vi("WebGLRenderer: "+n+" extension not supported."),s}}}function Pg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){A(p.target)}function A(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function c(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,d=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,P=m.count>=65535?Lr:_s,M=new P(Math.ceil(v/3)*6,1),b=M.array;if(y!==null){let g=y.array;d=y.version;for(let C=0,I=0;C<v;C+=3){let T=g[C+0],O=g[C+1],N=g[C+2];b[I++]=T,b[I++]=O,b[I++]=O,b[I++]=N,b[I++]=N,b[I++]=T}}else{d=m.version;for(let g=0,C=0;g<v;g+=3){let I=g+0,T=g+1,O=g+2;b[C++]=I,b[C++]=T,b[C++]=T,b[C++]=O,b[C++]=O,b[C++]=I}}M.version=d;let w=r.get(p);w&&e.remove(w),r.set(p,M)}function h(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&A(y)}}return{get:l,update:c,getWireframeAttribute:h,dispose:f}}function Rg(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function A(u,h){i.drawElements(n,h,r,u*o),t.update(h,n,1)}function l(u,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,u*o,f),t.update(h,n,f))}function c(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=l,this.renderMultiDraw=c}function Dg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ig(i,e,t){let n=new WeakMap,s=new Vt;function r(o,a,A){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(a);if(h===void 0||h.count!==u){let I=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],P=0;f===!0&&(P=1),p===!0&&(P=2),y===!0&&(P=3);let M=a.attributes.position.count*P,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*b*4*u),g=new Do(w,M,b,u);g.type=Yn,g.needsUpdate=!0;let C=P*4;for(let T=0;T<u;T++){let O=m[T],N=d[T],F=v[T],H=M*b*4*T;for(let q=0;q<O.count;q++){let Q=q*C;f===!0&&(s.fromBufferAttribute(O,q),w[H+Q+0]=s.x,w[H+Q+1]=s.y,w[H+Q+2]=s.z,w[H+Q+3]=0),p===!0&&(s.fromBufferAttribute(N,q),w[H+Q+4]=s.x,w[H+Q+5]=s.y,w[H+Q+6]=s.z,w[H+Q+7]=0),y===!0&&(s.fromBufferAttribute(F,q),w[H+Q+8]=s.x,w[H+Q+9]=s.y,w[H+Q+10]=s.z,w[H+Q+11]=F.itemSize===4?s.w:1)}}h={count:u,texture:g,size:new St(M,b)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let p=a.morphTargetsRelative?1:1-f;A.getUniforms().setValue(i,"morphTargetBaseInfluence",p),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Bg(i,e,t,n,s){let r=new WeakMap;function o(l){let c=s.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function A(l){let c=l.target;c.removeEventListener("dispose",A),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}var Lg={[Pc]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Dc]:"CINEON_TONE_MAPPING",[Ic]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Jo]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function Ng(i,e,t,n,s,r){let o=new jn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,A=null,l=null,c=new an;c.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new yt([0,2,0,0,2,0],2));let u=new fA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new At(c,u),f=new Yo(-1,1,1,-1,0,1),p=null,y=null,m=!1,d,v=null,P=[],M=!1,b=performance.now();this.setSize=function(w,g){o.setSize(w,g),a!==null&&a.setSize(w,g),A!==null&&A.setSize(w,g);for(let C=0;C<P.length;C++){let I=P[C];I.setSize&&I.setSize(w,g)}},this.setEffects=function(w){P=w,M=P.length>0&&P[0].isRenderPass===!0;let g=o.width,C=o.height;P.length>0&&a===null&&(a=new jn(g,C,{type:di,depthBuffer:!1,stencilBuffer:!1}),A=new jn(g,C,{type:di,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&P.some(T=>T.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new ls(g,C),r===!0&&(l.format=Yi,l.type=$s)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let T=0;T<P.length;T++){let O=P[T];O.setSize&&O.setSize(g,C),I&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(w,g){if(m||w.toneMapping===qi&&P.length===0)return!1;if(v=g,g!==null){let C=g.width,I=g.height;(o.width!==C||o.height!==I)&&this.setSize(C,I)}return M===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=qi,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=d,m=!0;let g=performance.now(),C=(g-b)/1e3;b=g;let I=o,T=a;for(let O=0;O<P.length;O++){let N=P[O];N.enabled!==!1&&(N.render(w,T,I,C),N.needsSwap!==!1&&(I=T,T=T===a?A:a))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,u.defines={},Gt.getTransfer(p)===tn&&(u.defines.SRGB_TRANSFER="");let O=Lg[y];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(v),w.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var qf=new qn,Yf=new ls(1,1),Jf=new zo(1),Zf=new Do,Kf=new AA,jf=new Oo,Ef=[],Cf=[],Tf=new Float32Array(16),Pf=new Float32Array(9),Rf=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yl(i,e){let t=Cf[e];t===void 0&&(t=new Int32Array(e),Cf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2fv(this.addr,e),Nn(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;i.uniform3fv(this.addr,e),Nn(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4fv(this.addr,e),Nn(t,e)}}function kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nn(t,e)}else{if(Ln(t,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),Nn(t,n)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nn(t,e)}else{if(Ln(t,n))return;Pf.set(n),i.uniformMatrix3fv(this.addr,!1,Pf),Nn(t,n)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nn(t,e)}else{if(Ln(t,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),Nn(t,n)}}function Vg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2iv(this.addr,e),Nn(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;i.uniform3iv(this.addr,e),Nn(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4iv(this.addr,e),Nn(t,e)}}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2uiv(this.addr,e),Nn(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;i.uniform3uiv(this.addr,e),Nn(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4uiv(this.addr,e),Nn(t,e)}}function Ml(i){return i.version===0&&(i.compareFunction=Wc,i.needsUpdate=!0),i}function Kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ml(Yf):r=qf,t.setTexture2D(e||r,s)}function jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kf,s)}function $g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ml(Jf):r=jf,t.setTextureCube(e||r,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zf,s)}function tx(i){switch(i){case 5126:return Fg;case 35664:return Ug;case 35665:return Og;case 35666:return zg;case 35674:return kg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Vg;case 35667:case 35671:return Xg;case 35668:case 35672:return Wg;case 35669:case 35673:return Qg;case 5125:return qg;case 36294:return Yg;case 36295:return Jg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return ex}}function nx(i,e){i.uniform1fv(this.addr,e)}function ix(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function sx(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function rx(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function ox(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ax(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ax(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lx(i,e){i.uniform1iv(this.addr,e)}function cx(i,e){i.uniform2iv(this.addr,e)}function hx(i,e){i.uniform3iv(this.addr,e)}function ux(i,e){i.uniform4iv(this.addr,e)}function fx(i,e){i.uniform1uiv(this.addr,e)}function dx(i,e){i.uniform2uiv(this.addr,e)}function px(i,e){i.uniform3uiv(this.addr,e)}function mx(i,e){i.uniform4uiv(this.addr,e)}function gx(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ml(Yf):o=qf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function xx(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Kf,r[o])}function vx(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ml(Jf):o=jf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function _x(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zf,r[o])}function yx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return Ax;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return _x}}var ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tx(t.type)}},Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yx(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function Df(i,e){i.seq.push(e),i.map[e.id]=e}function Mx(i,e,t){let n=i.name,s=n.length;for(sh.lastIndex=0;;){let r=sh.exec(n),o=sh.lastIndex,a=r[1],A=r[2]==="]",l=r[3];if(A&&(a=a|0),l===void 0||l==="["&&o+2===s){Df(t,l===void 0?new ah(a,i,e):new Ah(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new lh(a),Df(t,u)),t=u}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),A=e.getUniformLocation(t,a.name);Mx(a,A,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(e,A.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function If(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wx=37297,Sx=0;function bx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bf=new Rt;function Ex(i){Gt._getMatrix(Bf,Gt.workingColorSpace,i);let e=`mat3( ${Bf.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(i)){case Po:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bx(i.getShaderSource(e),a)}else return r}function Cx(i,e){let t=Ex(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tx={[Pc]:"Linear",[Rc]:"Reinhard",[Dc]:"Cineon",[Ic]:"ACESFilmic",[Lc]:"AgX",[Jo]:"Neutral",[Bc]:"Custom"};function Px(i,e){let t=Tx[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gl=new R;function Rx(){Gt.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),e=gl.y.toFixed(4),t=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function Ix(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oa(i){return i!==""}function Nf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ff(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(Lx,Nx)}function Nx(i,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ch(t)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(Fx,Ux)}function Ux(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ox={[Js]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function zx(i){return Ox[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kx={[Cs]:"ENVMAP_MODE_REFRACTION"};function Hx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gx={[PA]:"ENVMAP_BLENDING_MULTIPLY",[tf]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function Vx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gx[i.combine]||"ENVMAP_BLENDING_NONE"}function Xx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,A=zx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Hx(t),u=Vx(t),h=Dx(t),f=Ix(r),p=s.createProgram(),y,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(y=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Lt.tonemapping_pars_fragment:"",t.toneMapping!==qi?Px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,Cx("linearToOutputTexel",t.outputColorSpace),Rx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=ch(o),o=Nf(o,t),o=Ff(o,t),a=ch(a),a=Nf(a,t),a=Ff(a,t),o=Uf(o),a=Uf(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=d+y+o,P=d+m+a,M=If(s,s.VERTEX_SHADER,v),b=If(s,s.FRAGMENT_SHADER,P);s.attachShader(p,M),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(b)||"",H=O.trim(),q=N.trim(),Q=F.trim(),V=!0,me=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{let le=Lf(s,M,"vertex"),he=Lf(s,b,"fragment");wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+le+`
`+he)}else H!==""?xt("WebGLProgram: Program Info Log:",H):(q===""||Q==="")&&(me=!1);me&&(T.diagnostics={runnable:V,programLog:H,vertexShader:{log:q,prefix:y},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(M),s.deleteShader(b),g=new Jr(s,p),C=Bx(s,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let C;this.getAttributes=function(){return C===void 0&&w(this),C};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,wx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}var Wx=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}};function Qx(i){return i===Ts||i===na||i===ia}function qx(i,e,t,n,s,r){let o=new Io,a=new hh,A=new Set,l=[],c=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return A.add(g),g===0?"uv":`uv${g}`}function p(g,C,I,T,O,N){let F=T.fog,H=O.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=e.get(g.envMap||q,Q),me=h[g.type],le=n.precision;g.precision!==null&&(le=n.getMaxPrecision(g.precision),le!==g.precision&&xt("WebGLProgram.getParameters:",g.precision,"not supported, using",le,"instead."));let he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ge=he!==void 0?he.length:0,Pe=0;H.morphAttributes.position!==void 0&&(Pe=1),H.morphAttributes.normal!==void 0&&(Pe=2),H.morphAttributes.color!==void 0&&(Pe=3);let ye,oe,B,W;if(me){let ke=Zi[me];ye=ke.vertexShader,oe=ke.fragmentShader}else{ye=g.vertexShader,oe=g.fragmentShader;let ke=a.getVertexShaderStage(g),Et=a.getFragmentShaderStage(g);a.update(g,ke,Et),B=ke.id,W=Et.id}let de=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),_e=O.isInstancedMesh===!0,Ue=O.isBatchedMesh===!0,Ie=!!g.map,Fe=!!g.matcap,Je=!!V,Ye=Je&&V.isPMREMTexture===!0,Bt=!!g.aoMap,lt=!!g.lightMap,Ut=!!g.bumpMap&&g.wireframe===!1,be=!!g.normalMap,_t=!!g.displacementMap,Ke=!!g.emissiveMap,bt=!!g.metalnessMap,ze=!!g.roughnessMap,ct=g.anisotropy>0,z=g.clearcoat>0,k=g.diffuseRoughness>0,ue=g.dispersion>0,Y=g.retroreflectivity>0,$=g.iridescence>0,Te=g.sheen>0,pe=g.transmission>0,X=ct&&!!g.anisotropyMap,S=z&&!!g.clearcoatMap,_=z&&!!g.clearcoatNormalMap,U=z&&!!g.clearcoatRoughnessMap,se=k&&!!g.diffuseRoughnessMap,Z=$&&!!g.iridescenceMap,fe=$&&!!g.iridescenceThicknessMap,ve=Te&&!!g.sheenColorMap,ne=Te&&!!g.sheenRoughnessMap,K=!!g.specularMap,Ee=!!g.specularColorMap,He=!!g.specularIntensityMap,L=pe&&!!g.transmissionMap,ae=pe&&!!g.thicknessMap,ie=!!g.gradientMap,Ce=!!g.alphaMap,Re=g.alphaTest>0,De=!!g.alphaHash,$e=!!g.extensions,ce=qi;g.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(ce=i.toneMapping);let ft=Ye?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Qe={shaderID:me,shaderType:g.type,shaderName:g.name,vertexShader:ye,fragmentShader:oe,defines:g.defines,customVertexShaderID:B,customFragmentShaderID:W,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:le,batching:Ue,batchingColor:Ue&&O._colorsTexture!==null,instancing:_e,instancingColor:_e&&O.instanceColor!==null,instancingMorph:_e&&O.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ie,matcap:Fe,envMap:Je,envMapMode:Je&&V.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?ft.length-1:null,envMapSize:Ye?ft[0].width:null,aoMap:Bt,lightMap:lt,bumpMap:Ut,normalMap:be,displacementMap:_t,emissiveMap:Ke,normalMapObjectSpace:be&&g.normalMapType===af,normalMapTangentSpace:be&&g.normalMapType===sa,packedNormalMap:be&&g.normalMapType===sa&&Qx(g.normalMap.format),metalnessMap:bt,roughnessMap:ze,anisotropy:ct,anisotropyMap:X,clearcoat:z,clearcoatMap:S,clearcoatNormalMap:_,clearcoatRoughnessMap:U,diffuseRoughness:k,diffuseRoughnessMap:se,dispersion:ue,retroreflection:Y,iridescence:$,iridescenceMap:Z,iridescenceThicknessMap:fe,sheen:Te,sheenColorMap:ve,sheenRoughnessMap:ne,specularMap:K,specularColorMap:Ee,specularIntensityMap:He,transmission:pe,transmissionMap:L,thicknessMap:ae,gradientMap:ie,opaque:g.transparent===!1&&g.blending===Wr&&g.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Re,alphaHash:De,combine:g.combine,mapUv:Ie&&f(g.map.channel),aoMapUv:Bt&&f(g.aoMap.channel),lightMapUv:lt&&f(g.lightMap.channel),bumpMapUv:Ut&&f(g.bumpMap.channel),normalMapUv:be&&f(g.normalMap.channel),displacementMapUv:_t&&f(g.displacementMap.channel),emissiveMapUv:Ke&&f(g.emissiveMap.channel),metalnessMapUv:bt&&f(g.metalnessMap.channel),roughnessMapUv:ze&&f(g.roughnessMap.channel),anisotropyMapUv:X&&f(g.anisotropyMap.channel),clearcoatMapUv:S&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(g.sheenRoughnessMap.channel),specularMapUv:K&&f(g.specularMap.channel),specularColorMapUv:Ee&&f(g.specularColorMap.channel),specularIntensityMapUv:He&&f(g.specularIntensityMap.channel),transmissionMapUv:L&&f(g.transmissionMap.channel),thicknessMapUv:ae&&f(g.thicknessMap.channel),alphaMapUv:Ce&&f(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(be||ct),vertexNormals:!!H.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(Ie||Ce),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||H.attributes.normal===void 0&&be===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Pe,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ie&&g.map.isVideoTexture===!0&&Gt.getTransfer(g.map.colorSpace)===tn,decodeVideoTextureEmissive:Ke&&g.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(g.emissiveMap.colorSpace)===tn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===kn,flipSided:g.side===zn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$e&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&g.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Qe.vertexUv1s=A.has(1),Qe.vertexUv2s=A.has(2),Qe.vertexUv3s=A.has(3),A.clear(),Qe}function y(g){let C=[];if(g.shaderID?C.push(g.shaderID):(C.push(g.customVertexShaderID),C.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)C.push(I),C.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(C,g),d(C,g)),C.push(g.customProgramCacheKey),C.join()}function m(g,C){g.push(C.precision),g.push(C.outputColorSpace),g.push(C.envMapMode),g.push(C.envMapPMREM),g.push(C.envMapMaxLod),g.push(C.envMapSize),g.push(C.mapUv),g.push(C.alphaMapUv),g.push(C.lightMapUv),g.push(C.aoMapUv),g.push(C.bumpMapUv),g.push(C.normalMapUv),g.push(C.displacementMapUv),g.push(C.emissiveMapUv),g.push(C.metalnessMapUv),g.push(C.roughnessMapUv),g.push(C.anisotropyMapUv),g.push(C.clearcoatMapUv),g.push(C.clearcoatNormalMapUv),g.push(C.clearcoatRoughnessMapUv),g.push(C.diffuseRoughnessMapUv),g.push(C.iridescenceMapUv),g.push(C.iridescenceThicknessMapUv),g.push(C.sheenColorMapUv),g.push(C.sheenRoughnessMapUv),g.push(C.specularMapUv),g.push(C.specularColorMapUv),g.push(C.specularIntensityMapUv),g.push(C.transmissionMapUv),g.push(C.thicknessMapUv),g.push(C.combine),g.push(C.fogExp2),g.push(C.sizeAttenuation),g.push(C.morphTargetsCount),g.push(C.numSunLights),g.push(C.numDirLights),g.push(C.numPointLights),g.push(C.numSpotLights),g.push(C.numSpotLightMaps),g.push(C.numHemiLights),g.push(C.numRectAreaLights),g.push(C.numSunLightShadows),g.push(C.numDirLightShadows),g.push(C.numPointLightShadows),g.push(C.numSpotLightShadows),g.push(C.numSpotLightShadowsWithMaps),g.push(C.numLightProbeGrids),g.push(C.shadowMapType),g.push(C.toneMapping),g.push(C.numClippingPlanes),g.push(C.numClipIntersection),g.push(C.depthPacking)}function d(g,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let C=h[g.type],I;if(C){let T=Zi[C];I=pl.clone(T.uniforms)}else I=g.uniforms;return I}function P(g,C){let I=c.get(C);return I!==void 0?++I.usedTimes:(I=new Xx(i,C,g,s),l.push(I),c.set(C,I)),I}function M(g){if(--g.usedTimes===0){let C=l.indexOf(g);l[C]=l[l.length-1],l.pop(),c.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:P,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:w}}function Yx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,y,m,d){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:d},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=m,v.group=d),e++,v}function A(h,f,p,y,m,d,v){v.reversedDepth===!0&&(m=-m);let P=a(h,f,p,y,m,d);p.transmission>0?n.push(P):p.transparent===!0?s.push(P):t.push(P)}function l(h,f,p,y,m,d){let v=a(h,f,p,y,m,d);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function c(h,f){t.length>1&&t.sort(h||Jx),n.length>1&&n.sort(f||zf),s.length>1&&s.sort(f||zf)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:u,sort:c}}function Zx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new kf,i.set(n,[o])):s>=r.length?(o=new kf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new ht};break;case"SpotLight":t={position:new R,direction:new R,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $x=0;function ev(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tv(i){let e=new Kx,t=jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new Tt,o=new Tt;function a(l){let c=0,u=0,h=0,f=0,p=0,y=0,m=0,d=0,v=0,P=0,M=0,b=0,w=0,g=0,C=0,I=0;l.sort(ev);for(let O=0,N=l.length;O<N;O++){let F=l[O],H=F.color,q=F.intensity,Q=F.distance,V=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ts?V=F.shadow.map.texture:V=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)c+=H.r*q,u+=H.g*q,h+=H.b*q;else if(F.isSunLight){let me=e.get(F);if(me.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let le=F.shadow,he=t.get(F);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[p]=he,n.sunShadowMap[p]=V;let ge=le.getViewportCount();for(let Pe=0;Pe<ge;Pe++)n.sunShadowMatrix[y+Pe]=le.getMatrix(Pe),n.sunShadowCascade[y+Pe]=le._cascadeData[Pe];y+=ge,p++}n.sun[f]=me,f++}else if(F.isDirectionalLight){let me=e.get(F);if(me.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let le=F.shadow,he=t.get(F);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,n.directionalShadow[m]=he,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=F.shadow.matrix,b++}n.directional[m]=me,m++}else if(F.isSpotLight){let me=e.get(F);me.position.setFromMatrixPosition(F.matrixWorld),me.color.copy(H).multiplyScalar(q),me.distance=Q,me.coneCos=Math.cos(F.angle),me.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),me.decay=F.decay,n.spot[v]=me;let le=F.shadow;if(F.map&&(n.spotLightMap[C]=F.map,C++,le.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[v]=le.matrix,F.castShadow){let he=t.get(F);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,n.spotShadow[v]=he,n.spotShadowMap[v]=V,g++}v++}else if(F.isRectAreaLight){let me=e.get(F);me.color.copy(H).multiplyScalar(q),me.halfWidth.set(F.width*.5,0,0),me.halfHeight.set(0,F.height*.5,0),n.rectArea[P]=me,P++}else if(F.isPointLight){let me=e.get(F);if(me.color.copy(F.color).multiplyScalar(F.intensity),me.distance=F.distance,me.decay=F.decay,F.castShadow){let le=F.shadow,he=t.get(F);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,he.shadowCameraNear=le.camera.near,he.shadowCameraFar=le.camera.far,n.pointShadow[d]=he,n.pointShadowMap[d]=V,n.pointShadowMatrix[d]=F.shadow.matrix,w++}n.point[d]=me,d++}else if(F.isHemisphereLight){let me=e.get(F);me.skyColor.copy(F.color).multiplyScalar(q),me.groundColor.copy(F.groundColor).multiplyScalar(q),n.hemi[M]=me,M++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=h;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==d||T.spotLength!==v||T.rectAreaLength!==P||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==g||T.numSpotMaps!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=P,n.point.length=d,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+C-I,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=I,T.sunLength=f,T.directionalLength=m,T.pointLength=d,T.spotLength=v,T.rectAreaLength=P,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=g,T.numSpotMaps=C,n.version=$x++)}function A(l,c){let u=0,h=0,f=0,p=0,y=0,m=0,d=c.matrixWorldInverse;for(let v=0,P=l.length;v<P;v++){let M=l[v];if(M.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(d),u++}else if(M.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),h++}else if(M.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),p++}else if(M.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(d),f++}else if(M.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(d),m++}}}return{setup:a,setupView:A,state:n}}function Hf(i){let e=new tv(i),t=[],n=[],s=[];function r(u){c.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function A(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:A,setupLightsView:l,pushLight:o,pushShadow:a}}function nv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Hf(i),e.set(s,[a])):r>=o.length?(a=new Hf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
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
}`,rv=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],ov=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Gf=new Tt,ra=new R,rh=new R;function av(i,e,t){let n=new Ms,s=new St,r=new St,o=new Vt,a=new dA,A=new pA,l={},c=t.maxTextureSize,u={[Es]:zn,[zn]:Es,[kn]:kn},h=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new an;p.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let d=this.type;this.render=function(w,g,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Fu&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let I=i.getRenderTarget(),T=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Zs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=d!==this.type;F&&g.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=w.length;H<q;H++){let Q=w[H],V=Q.shadow;if(V===void 0){xt("WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let me=V.getFrameExtents();s.multiply(me),r.copy(V.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/me.x),s.x=r.x*me.x,V.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/me.y),s.y=r.y*me.y,V.mapSize.y=r.y));let le=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=le,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Xr){if(Q.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new jn(s.x,s.y,{format:Ts,type:di,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),V.map.texture.name=Q.name+".shadowMap",V.map.depthTexture=new ls(s.x,s.y,Yn),V.map.depthTexture.name=Q.name+".shadowMapDepth",V.map.depthTexture.format=Xi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn}else Q.isPointLight?(V.map=new aa(s.x),V.map.depthTexture=new zo(s.x,Ni)):(V.map=new jn(s.x,s.y),V.map.depthTexture=new ls(s.x,s.y,Ni)),V.map.depthTexture.name=Q.name+".shadowMap",V.map.depthTexture.format=Xi,this.type===Js?(V.map.depthTexture.compareFunction=le?Xc:Vc,V.map.depthTexture.minFilter=Kn,V.map.depthTexture.magFilter=Kn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let he=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Q.isPointLight!==!0&&V.updateMatrices(Q,C);let ge=V.camera.layers.mask&4294967294?V.camera.layers:C.layers;for(let Pe=0;Pe<he;Pe++){let ye=V.getCamera(Pe);if(Q.isPointLight){let oe=V.camera,B=V.matrix,W=Q.distance||oe.far;W!==oe.far&&(oe.far=W,oe.updateProjectionMatrix()),ra.setFromMatrixPosition(Q.matrixWorld),oe.position.copy(ra),rh.copy(oe.position),rh.add(rv[Pe]),oe.up.copy(ov[Pe]),oe.lookAt(rh),oe.updateMatrixWorld(),B.makeTranslation(-ra.x,-ra.y,-ra.z),Gf.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Gf,oe.coordinateSystem,oe.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Pe),i.clear();else{Pe===0&&(i.setRenderTarget(V.map),i.clear());let oe=V.getViewport(Pe);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),N.viewport(o)}n=V.getFrustum(Pe),M(g,C,ye,Q,ge,this.type)}V.isPointLightShadow!==!0&&this.type===Xr&&v(V,C),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(I,T,O)};function v(w,g){let C=e.update(y);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new jn(s.x,s.y,{format:Ts,type:di}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,C,h,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,C,f,y,null)}function P(w,g,C,I){let T=null,O=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)T=O;else if(T=C.isPointLight===!0?A:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=T.uuid,F=g.uuid,H=l[N];H===void 0&&(H={},l[N]=H);let q=H[F];q===void 0&&(q=T.clone(),H[F]=q,g.addEventListener("dispose",b)),T=q}if(T.visible=g.visible,T.wireframe=g.wireframe,I===Xr?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:u[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=C}return T}function M(w,g,C,I,T,O){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===Xr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let H=e.update(w),q=w.material;if(Array.isArray(q)){let Q=H.groups;for(let V=0,me=Q.length;V<me;V++){let le=Q[V],he=q[le.materialIndex];if(he&&he.visible){let ge=P(w,he,I,O);w.onBeforeShadow(i,w,g,C,H,ge,le),i.renderBufferDirect(C,null,H,ge,w,le),w.onAfterShadow(i,w,g,C,H,ge,le)}}}else if(q.visible){let Q=P(w,q,I,O);w.onBeforeShadow(i,w,g,C,H,Q,null),i.renderBufferDirect(C,null,H,Q,w,null),w.onAfterShadow(i,w,g,C,H,Q,null)}}let F=w.children;for(let H=0,q=F.length;H<q;H++)M(F[H],g,C,I,T,O)}function b(w){w.target.removeEventListener("dispose",b);for(let C in l){let I=l[C],T=w.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function Av(i,e){function t(){let L=!1,ae=new Vt,ie=null,Ce=new Vt(0,0,0,0);return{setMask:function(Re){ie!==Re&&!L&&(i.colorMask(Re,Re,Re,Re),ie=Re)},setLocked:function(Re){L=Re},setClear:function(Re,De,$e,ce,ft){ft===!0&&(Re*=ce,De*=ce,$e*=ce),ae.set(Re,De,$e,ce),Ce.equals(ae)===!1&&(i.clearColor(Re,De,$e,ce),Ce.copy(ae))},reset:function(){L=!1,ie=null,Ce.set(-1,0,0,0)}}}function n(){let L=!1,ae=!1,ie=null,Ce=null,Re=null;return{setReversed:function(De){if(ae!==De){let $e=e.get("EXT_clip_control");De?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ae=De;let ce=Re;Re=null,this.setClear(ce)}},getReversed:function(){return ae},setTest:function(De){De?te(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(De){ie!==De&&!L&&(i.depthMask(De),ie=De)},setFunc:function(De){if(ae&&(De=xf[De]),Ce!==De){switch(De){case Ka:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case eA:i.depthFunc(i.EQUAL);break;case tA:i.depthFunc(i.GEQUAL);break;case nA:i.depthFunc(i.GREATER);break;case iA:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=De}},setLocked:function(De){L=De},setClear:function(De){Re!==De&&(Re=De,ae&&(De=1-De),i.clearDepth(De))},reset:function(){L=!1,ie=null,Ce=null,Re=null,ae=!1}}}function s(){let L=!1,ae=null,ie=null,Ce=null,Re=null,De=null,$e=null,ce=null,ft=null;return{setTest:function(Qe){L||(Qe?te(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Qe){ae!==Qe&&!L&&(i.stencilMask(Qe),ae=Qe)},setFunc:function(Qe,ke,Et){(ie!==Qe||Ce!==ke||Re!==Et)&&(i.stencilFunc(Qe,ke,Et),ie=Qe,Ce=ke,Re=Et)},setOp:function(Qe,ke,Et){(De!==Qe||$e!==ke||ce!==Et)&&(i.stencilOp(Qe,ke,Et),De=Qe,$e=ke,ce=Et)},setLocked:function(Qe){L=Qe},setClear:function(Qe){ft!==Qe&&(i.clearStencil(Qe),ft=Qe)},reset:function(){L=!1,ae=null,ie=null,Ce=null,Re=null,De=null,$e=null,ce=null,ft=null}}}let r=new t,o=new n,a=new s,A={},l=new WeakMap,c={},u={},h={},f=new WeakMap,p=[],y=null,m=!1,d=null,v=null,P=null,M=null,b=null,w=null,g=null,C=new ht(0,0,0),I=0,T=!1,O=null,N=null,F=null,H=null,q=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,me=0,le=i.getParameter(i.VERSION);le.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(le)[1]),V=me>=1):le.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),V=me>=2);let he=null,ge={},Pe=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),oe=new Vt().fromArray(Pe),B=new Vt().fromArray(ye);function W(L,ae,ie,Ce){let Re=new Uint8Array(4),De=i.createTexture();i.bindTexture(L,De),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<ie;$e++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(ae+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return De}let de={};de[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(Er),be(!1),_t(Sc),te(i.CULL_FACE),lt(Zs);function te(L){c[L]!==!0&&(i.enable(L),c[L]=!0)}function _e(L){c[L]!==!1&&(i.disable(L),c[L]=!1)}function Ue(L,ae){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ae&&h[i.READ_FRAMEBUFFER]===ae?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ae),h[i.DRAW_FRAMEBUFFER]=ae,h[i.READ_FRAMEBUFFER]=ae,!0):h[L]===ae?!1:(i.bindFramebuffer(L,ae),h[L]=ae,!0)}function Ie(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function Fe(L,ae){let ie=p,Ce=!1;if(L){ie=f.get(ae),ie===void 0&&(ie=[],f.set(ae,ie));let Re=L.textures;if(ie.length!==Re.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let De=0,$e=Re.length;De<$e;De++)ie[De]=i.COLOR_ATTACHMENT0+De;ie.length=Re.length,Ce=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(ie)}function Je(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let Ye={[Ks]:i.FUNC_ADD,[Ou]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};Ye[ku]=i.MIN,Ye[Hu]=i.MAX;let Bt={[Gu]:i.ZERO,[Vu]:i.ONE,[Xu]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Wu]:i.ONE_MINUS_SRC_COLOR,[Tc]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[qu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(L,ae,ie,Ce,Re,De,$e,ce,ft,Qe){if(L===Zs){m===!0&&(_e(i.BLEND),m=!1);return}if(m===!1&&(te(i.BLEND),m=!0),L!==Uu){if(L!==d||Qe!==T){if((v!==Ks||b!==Ks)&&(i.blendEquation(i.FUNC_ADD),v=Ks,b=Ks),Qe)switch(L){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFunc(i.ONE,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:wt("WebGLState: Invalid blending: ",L);break}else switch(L){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bc:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",L);break}P=null,M=null,w=null,g=null,C.set(0,0,0),I=0,d=L,T=Qe}return}Re=Re||ae,De=De||ie,$e=$e||Ce,(ae!==v||Re!==b)&&(i.blendEquationSeparate(Ye[ae],Ye[Re]),v=ae,b=Re),(ie!==P||Ce!==M||De!==w||$e!==g)&&(i.blendFuncSeparate(Bt[ie],Bt[Ce],Bt[De],Bt[$e]),P=ie,M=Ce,w=De,g=$e),(ce.equals(C)===!1||ft!==I)&&(i.blendColor(ce.r,ce.g,ce.b,ft),C.copy(ce),I=ft),d=L,T=!1}function Ut(L,ae){L.side===kn?_e(i.CULL_FACE):te(i.CULL_FACE);let ie=L.side===zn;ae&&(ie=!ie),be(ie),L.blending===Wr&&L.transparent===!1?lt(Zs):lt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Ce=L.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(L){O!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),O=L)}function _t(L){L!==Lu?(te(i.CULL_FACE),L!==N&&(L===Sc?i.cullFace(i.BACK):L===Nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),N=L}function Ke(L){L!==F&&(V&&i.lineWidth(L),F=L)}function bt(L,ae,ie){L?(te(i.POLYGON_OFFSET_FILL),(H!==ae||q!==ie)&&(H=ae,q=ie,o.getReversed()&&(ae=-ae,ie=-ie),i.polygonOffset(ae,ie))):_e(i.POLYGON_OFFSET_FILL)}function ze(L){L?te(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function ct(L){L===void 0&&(L=i.TEXTURE0+Q-1),he!==L&&(i.activeTexture(L),he=L)}function z(L,ae,ie){ie===void 0&&(he===null?ie=i.TEXTURE0+Q-1:ie=he);let Ce=ge[ie];Ce===void 0&&(Ce={type:void 0,texture:void 0},ge[ie]=Ce),(Ce.type!==L||Ce.texture!==ae)&&(he!==ie&&(i.activeTexture(ie),he=ie),i.bindTexture(L,ae||de[L]),Ce.type=L,Ce.texture=ae)}function k(){let L=ge[he];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(L){wt("WebGLState:",L)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(L){wt("WebGLState:",L)}}function $(){try{i.texSubImage2D(...arguments)}catch(L){wt("WebGLState:",L)}}function Te(){try{i.texSubImage3D(...arguments)}catch(L){wt("WebGLState:",L)}}function pe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){wt("WebGLState:",L)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(L){wt("WebGLState:",L)}}function S(){try{i.texStorage2D(...arguments)}catch(L){wt("WebGLState:",L)}}function _(){try{i.texStorage3D(...arguments)}catch(L){wt("WebGLState:",L)}}function U(){try{i.texImage2D(...arguments)}catch(L){wt("WebGLState:",L)}}function se(){try{i.texImage3D(...arguments)}catch(L){wt("WebGLState:",L)}}function Z(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function fe(L,ae){u[L]!==ae&&(i.pixelStorei(L,ae),u[L]=ae)}function ve(L){oe.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),oe.copy(L))}function ne(L){B.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),B.copy(L))}function K(L,ae){let ie=l.get(ae);ie===void 0&&(ie=new WeakMap,l.set(ae,ie));let Ce=ie.get(L);Ce===void 0&&(Ce=i.getUniformBlockIndex(ae,L.name),i.uniformBlockBinding(ae,Ce,Ce),ie.set(L,Ce))}function Ee(L,ae,ie){let Re=l.get(ae).get(L);A[Re]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Re,ie),A[Re]=ie)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},he=null,ge={},h={},A={},f=new WeakMap,p=[],y=null,m=!1,d=null,v=null,P=null,M=null,b=null,w=null,g=null,C=new ht(0,0,0),I=0,T=!1,O=null,N=null,F=null,H=null,q=null,oe.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:_e,bindFramebuffer:Ue,getBoundFramebuffer:Ie,drawBuffers:Fe,useProgram:Je,setBlending:lt,setMaterial:Ut,setFlipSided:be,setCullFace:_t,setLineWidth:Ke,setPolygonOffset:bt,setScissorTest:ze,activeTexture:ct,bindTexture:z,unbindTexture:k,compressedTexImage2D:ue,compressedTexImage3D:Y,texImage2D:U,texImage3D:se,pixelStorei:fe,getParameter:Z,updateUBOMapping:K,uniformBlockBinding:Ee,texStorage2D:S,texStorage3D:_,texSubImage2D:$,texSubImage3D:Te,compressedTexSubImage2D:pe,compressedTexSubImage3D:X,scissor:ve,viewport:ne,reset:He}}function lv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new St,c=new WeakMap,u=new Set,h,f=new WeakMap,p=new Set,y=new FinalizationRegistry(S=>p.delete(S)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(S,_){return m?new OffscreenCanvas(S,_):Pr("canvas")}function v(S,_,U){let se=1,Z=X(S);if((Z.width>U||Z.height>U)&&(se=U/Math.max(Z.width,Z.height)),se<1)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let fe=Math.floor(se*Z.width),ve=Math.floor(se*Z.height);h===void 0&&(h=d(fe,ve));let ne=_?d(fe,ve):h;return ne.width=fe,ne.height=ve,ne.getContext("2d").drawImage(S,0,0,fe,ve),xt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+fe+"x"+ve+")."),ne}else return"data"in S&&xt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),S;return S}function P(S){return S.type===Yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function M(S){i.generateMipmap(S)}function b(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(S,_,U,se,Z,fe=!1){if(S!==null){if(i[S]!==void 0)return i[S];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ve;se&&(ve=e.get("EXT_texture_norm16"),ve||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=_;if(_===i.RED&&(U===i.FLOAT&&(ne=i.R32F),U===i.HALF_FLOAT&&(ne=i.R16F),U===i.UNSIGNED_BYTE&&(ne=i.R8),U===i.UNSIGNED_SHORT&&ve&&(ne=ve.R16_EXT),U===i.SHORT&&ve&&(ne=ve.R16_SNORM_EXT)),_===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(ne=i.R8UI),U===i.UNSIGNED_SHORT&&(ne=i.R16UI),U===i.UNSIGNED_INT&&(ne=i.R32UI),U===i.BYTE&&(ne=i.R8I),U===i.SHORT&&(ne=i.R16I),U===i.INT&&(ne=i.R32I)),_===i.RG&&(U===i.FLOAT&&(ne=i.RG32F),U===i.HALF_FLOAT&&(ne=i.RG16F),U===i.UNSIGNED_BYTE&&(ne=i.RG8),U===i.UNSIGNED_SHORT&&ve&&(ne=ve.RG16_EXT),U===i.SHORT&&ve&&(ne=ve.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(ne=i.RG8UI),U===i.UNSIGNED_SHORT&&(ne=i.RG16UI),U===i.UNSIGNED_INT&&(ne=i.RG32UI),U===i.BYTE&&(ne=i.RG8I),U===i.SHORT&&(ne=i.RG16I),U===i.INT&&(ne=i.RG32I)),_===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),U===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),U===i.UNSIGNED_INT&&(ne=i.RGB32UI),U===i.BYTE&&(ne=i.RGB8I),U===i.SHORT&&(ne=i.RGB16I),U===i.INT&&(ne=i.RGB32I)),_===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),U===i.UNSIGNED_INT&&(ne=i.RGBA32UI),U===i.BYTE&&(ne=i.RGBA8I),U===i.SHORT&&(ne=i.RGBA16I),U===i.INT&&(ne=i.RGBA32I)),_===i.RGB&&(U===i.UNSIGNED_SHORT&&ve&&(ne=ve.RGB16_EXT),U===i.SHORT&&ve&&(ne=ve.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),_===i.RGBA){let K=fe?Po:Gt.getTransfer(Z);U===i.FLOAT&&(ne=i.RGBA32F),U===i.HALF_FLOAT&&(ne=i.RGBA16F),U===i.UNSIGNED_BYTE&&(ne=K===tn?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ve&&(ne=ve.RGBA16_EXT),U===i.SHORT&&ve&&(ne=ve.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function g(S,_){let U;return S?_===null||_===Ni||_===$s?U=i.DEPTH24_STENCIL8:_===Yn?U=i.DEPTH32F_STENCIL8:_===qr&&(U=i.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ni||_===$s?U=i.DEPTH_COMPONENT24:_===Yn?U=i.DEPTH_COMPONENT32F:_===qr&&(U=i.DEPTH_COMPONENT16),U}function C(S,_){return P(S)===!0||S.isFramebufferTexture&&S.minFilter!==vn&&S.minFilter!==Kn?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function I(S){let _=new WeakRef(S);n.get(S).__ref=_,p.add(_),y.register(S,_,_)}function T(S){let _=n.get(S).__ref;_!==void 0&&(p.delete(_),y.unregister(_))}function O(S){F(S.target)}function N(S){H(S.target)}function F(S){S.removeEventListener("dispose",O),T(S),Q(S),S.isVideoTexture&&c.delete(S),S.isHTMLTexture&&u.delete(S)}function H(S){S.removeEventListener("dispose",N),T(S),me(S)}function q(){for(let S of p){let _=S.deref();_!==void 0&&(_.isRenderTarget===!0?H(_):F(_))}p.clear(),u.clear()}function Q(S){let _=n.get(S);if(_.__webglInit===void 0)return;let U=S.source,se=f.get(U);if(se){let Z=se[_.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&V(S),Object.keys(se).length===0&&f.delete(U)}n.remove(S)}function V(S){let _=n.get(S);i.deleteTexture(_.__webglTexture);let U=S.source,se=f.get(U);delete se[_.__cacheKey],o.memory.textures--}function me(S){let _=n.get(S);_.__depthDisposeCallback&&_.__depthDisposeCallback();let U=S.depthTexture;if(U&&U.renderTarget===S&&F(U),S.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let fe=0;fe<_.__webglFramebuffer[Z].length;fe++)i.deleteFramebuffer(_.__webglFramebuffer[Z][fe]);else i.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[Z]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let se=S.textures;for(let Z=0,fe=se.length;Z<fe;Z++){let ve=n.get(se[Z]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(se[Z])}n.remove(S)}let le=0;function he(){le=0}function ge(){return le}function Pe(S){le=S}function ye(){let S=le;return S>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),le+=1,S}function oe(S){let _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.mipmapsAutoUpdate),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function B(S,_){let U=n.get(S);if(S.isVideoTexture&&Te(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&U.__version!==S.version){let se=S.image;if(se===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(U,S,_);return}}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+_)}function W(S,_){let U=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){lt(U,S,_);return}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+_)}function de(S,_){let U=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){lt(U,S,_);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+_)}function te(S,_){let U=n.get(S);if(S.version>0&&U.__version!==S.version){Ut(U,S,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+_)}let _e={[Cr]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[sA]:i.MIRRORED_REPEAT},Ue={[vn]:i.NEAREST,[RA]:i.NEAREST_MIPMAP_NEAREST,[Fc]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[rf]:i.LINEAR_MIPMAP_NEAREST,[js]:i.LINEAR_MIPMAP_LINEAR},Ie={[lf]:i.NEVER,[Wc]:i.ALWAYS,[cf]:i.LESS,[Vc]:i.LEQUAL,[hf]:i.EQUAL,[Xc]:i.GEQUAL,[uf]:i.GREATER,[ff]:i.NOTEQUAL};function Fe(S,_){let U=_.magFilter,se=_.minFilter;if(_.type===Yn&&_.format!==Xi&&_.format!==Yi&&e.has("OES_texture_float_linear")===!1&&((U!==vn||se!==vn&&se!==RA)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=vn,se=se!==vn&&se!==Kn&&_.mipmaps.length>0?RA:vn),i.texParameteri(S,i.TEXTURE_WRAP_S,_e[_.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,_e[_.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,_e[_.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Ue[U]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Ue[se]),_.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Ie[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===vn||_.minFilter!==Fc&&_.minFilter!==js||_.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Je(S,_){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",O),I(_));let se=_.source,Z=f.get(se);Z===void 0&&(Z={},f.set(se,Z));let fe=oe(_);if(fe!==S.__cacheKey){Z[fe]===void 0&&(Z[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),Z[fe].usedTimes++;let ve=Z[S.__cacheKey];ve!==void 0&&(Z[S.__cacheKey].usedTimes--,ve.usedTimes===0&&V(_)),S.__cacheKey=fe,S.__webglTexture=Z[fe].texture}return U}function Ye(S,_,U){return Math.floor(Math.floor(S/U)/_)}function Bt(S,_,U,se){let fe=S.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,U,se,_.data);else{fe.sort((He,L)=>He.start-L.start);let ve=0;for(let He=1;He<fe.length;He++){let L=fe[ve],ae=fe[He],ie=L.start+L.count,Ce=Ye(ae.start,_.width,4),Re=Ye(L.start,_.width,4);ae.start<=ie+1&&Ce===Re&&Ye(ae.start+ae.count-1,_.width,4)===Ce?L.count=Math.max(L.count,ae.start+ae.count-L.start):(++ve,fe[ve]=ae)}fe.length=ve+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let He=0,L=fe.length;He<L;He++){let ae=fe[He],ie=Math.floor(ae.start/4),Ce=Math.ceil(ae.count/4),Re=ie%_.width,De=Math.floor(ie/_.width),$e=Ce,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,Re,De,$e,ce,U,se,_.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function lt(S,_,U){let se=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(se=i.TEXTURE_3D);let Z=Je(S,_),fe=_.source;t.bindTexture(se,S.__webglTexture,i.TEXTURE0+U);let ve=n.get(fe);if(fe.version!==ve.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap!="undefined"&&_.image instanceof ImageBitmap)===!1){let ce=Gt.getPrimaries(Gt.workingColorSpace),ft=_.colorSpace===hs?null:Gt.getPrimaries(_.colorSpace),Qe=_.colorSpace===hs||ce===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let K=v(_.image,!1,s.maxTextureSize);K=pe(_,K);let Ee=r.convert(_.format,_.colorSpace),He=r.convert(_.type),L=w(_.internalFormat,Ee,He,_.normalized,_.colorSpace,_.isVideoTexture);Fe(se,_);let ae,ie=_.mipmaps,Ce=_.isVideoTexture!==!0,Re=ve.__version===void 0||Z===!0,De=fe.dataReady,$e=C(_,K);if(_.isDepthTexture)L=g(_.format===Yi,_.type),Re&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,L,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,Ee,He,null));else if(_.isDataTexture)if(ie.length>0){Ce&&Re&&t.texStorage2D(i.TEXTURE_2D,$e,L,ie[0].width,ie[0].height);for(let ce=0,ft=ie.length;ce<ft;ce++)ae=ie[ce],Ce?De&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ae.width,ae.height,Ee,He,ae.data):t.texImage2D(i.TEXTURE_2D,ce,L,ae.width,ae.height,0,Ee,He,ae.data);_.generateMipmaps=!1}else Ce?(Re&&t.texStorage2D(i.TEXTURE_2D,$e,L,K.width,K.height),De&&Bt(_,K,Ee,He)):t.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,Ee,He,K.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ce&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,L,ie[0].width,ie[0].height,K.depth);for(let ce=0,ft=ie.length;ce<ft;ce++)if(ae=ie[ce],_.format!==Si)if(Ee!==null)if(Ce){if(De)if(_.layerUpdates.size>0){let Qe=jc(ae.width,ae.height,_.format,_.type);for(let ke of _.layerUpdates){let Et=ae.data.subarray(ke*Qe/ae.data.BYTES_PER_ELEMENT,(ke+1)*Qe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,ke,ae.width,ae.height,1,Ee,Et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ae.width,ae.height,K.depth,Ee,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,L,ae.width,ae.height,K.depth,0,ae.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ae.width,ae.height,K.depth,Ee,He,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,L,ae.width,ae.height,K.depth,0,Ee,He,ae.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Ce&&Re&&t.texStorage2D(i.TEXTURE_2D,$e,L,ie[0].width,ie[0].height);for(let ce=0,ft=ie.length;ce<ft;ce++)ae=ie[ce],_.format!==Si?Ee!==null?Ce?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,ae.width,ae.height,Ee,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,L,ae.width,ae.height,0,ae.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?De&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ae.width,ae.height,Ee,He,ae.data):t.texImage2D(i.TEXTURE_2D,ce,L,ae.width,ae.height,0,Ee,He,ae.data)}else if(_.isDataArrayTexture)if(Ce){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,L,K.width,K.height,K.depth),De)if(_.layerUpdates.size>0){let ce=jc(K.width,K.height,_.format,_.type);for(let ft of _.layerUpdates){let Qe=K.data.subarray(ft*ce/K.data.BYTES_PER_ELEMENT,(ft+1)*ce/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,K.width,K.height,1,Ee,He,Qe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Ee,He,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,Ee,He,K.data);else if(_.isData3DTexture)Ce?(Re&&t.texStorage3D(i.TEXTURE_3D,$e,L,K.width,K.height,K.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Ee,He,K.data)):t.texImage3D(i.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,Ee,He,K.data);else if(_.isFramebufferTexture){if(Re)if(Ce)t.texStorage2D(i.TEXTURE_2D,$e,L,K.width,K.height);else{let ce=K.width,ft=K.height;for(let Qe=0;Qe<$e;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,L,ce,ft,0,Ee,He,null),ce>>=1,ft>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ce){ce.appendChild(K),u.add(_),ce.onpaint=Et=>{let jt=Et.changedElements;for(let In of u)jt.includes(In.image)&&(In.needsUpdate=!0)},ce.requestPaint();return}let ft;try{ft=ce.getElementImageDefaultSize(K)}catch(Et){if(Et.name!=="InvalidStateError")throw Et;ce.requestPaint();return}let Qe=Math.ceil(ft.width),ke=Math.ceil(ft.height);if(Qe===0||ke===0)return;(Re||S.__width!==Qe||S.__height!==ke)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,ke,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=Qe,S.__height=ke),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Qe,height:ke}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(Ce&&Re){let ce=X(ie[0]);t.texStorage2D(i.TEXTURE_2D,$e,L,ce.width,ce.height)}for(let ce=0,ft=ie.length;ce<ft;ce++)ae=ie[ce],Ce?De&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Ee,He,ae):t.texImage2D(i.TEXTURE_2D,ce,L,Ee,He,ae);_.generateMipmaps=!1}else if(Ce){if(Re){let ce=X(K);t.texStorage2D(i.TEXTURE_2D,$e,L,ce.width,ce.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,He,K)}else t.texImage2D(i.TEXTURE_2D,0,L,Ee,He,K);P(_)&&_.mipmapsAutoUpdate===!0&&M(se),ve.__version=fe.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function Ut(S,_,U){if(_.image.length!==6)return;let se=Je(S,_),Z=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+U);let fe=n.get(Z);if(Z.version!==fe.__version||se===!0){t.activeTexture(i.TEXTURE0+U);let ve=Gt.getPrimaries(Gt.workingColorSpace),ne=_.colorSpace===hs?null:Gt.getPrimaries(_.colorSpace),K=_.colorSpace===hs||ve===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let Ee=_.isCompressedTexture||_.image[0].isCompressedTexture,He=_.image[0]&&_.image[0].isDataTexture,L=[];for(let ke=0;ke<6;ke++)!Ee&&!He?L[ke]=v(_.image[ke],!0,s.maxCubemapSize):L[ke]=He?_.image[ke].image:_.image[ke],L[ke]=pe(_,L[ke]);let ae=L[0],ie=r.convert(_.format,_.colorSpace),Ce=r.convert(_.type),Re=w(_.internalFormat,ie,Ce,_.normalized,_.colorSpace),De=_.isVideoTexture!==!0,$e=fe.__version===void 0||se===!0,ce=Z.dataReady,ft=C(_,ae);Fe(i.TEXTURE_CUBE_MAP,_);let Qe;if(_.isDepthTexture){if(Re=g(_.format===Yi,_.type),$e)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,ae.width,ae.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Re,ae.width,ae.height,0,ie,Ce,null)}else if(Ee){De&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Re,ae.width,ae.height);for(let ke=0;ke<6;ke++){Qe=L[ke].mipmaps;for(let Et=0;Et<Qe.length;Et++){let jt=Qe[Et];_.format!==Si?ie!==null?De?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et,0,0,jt.width,jt.height,ie,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et,Re,jt.width,jt.height,0,jt.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et,0,0,jt.width,jt.height,ie,Ce,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et,Re,jt.width,jt.height,0,ie,Ce,jt.data)}}}else{if(Qe=_.mipmaps,De&&$e){Qe.length>0&&ft++;let ke=X(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Re,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(He){De?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,L[ke].width,L[ke].height,ie,Ce,L[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Re,L[ke].width,L[ke].height,0,ie,Ce,L[ke].data);for(let Et=0;Et<Qe.length;Et++){let In=Qe[Et].image[ke].image;De?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et+1,0,0,In.width,In.height,ie,Ce,In.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et+1,Re,In.width,In.height,0,ie,Ce,In.data)}}else{De?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ie,Ce,L[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Re,ie,Ce,L[ke]);for(let Et=0;Et<Qe.length;Et++){let jt=Qe[Et];De?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et+1,0,0,ie,Ce,jt.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Et+1,Re,ie,Ce,jt.image[ke])}}}P(_)&&_.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),fe.__version=Z.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function be(S,_,U,se,Z,fe){let ve=r.convert(U.format,U.colorSpace),ne=r.convert(U.type),K=w(U.internalFormat,ve,ne,U.normalized,U.colorSpace),Ee=n.get(_),He=n.get(U);if(He.__renderTarget=_,!Ee.__hasExternalTextures){let L=Math.max(1,_.width>>fe),ae=Math.max(1,_.height>>fe);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,fe,K,L,ae,_.depth,0,ve,ne,null):t.texImage2D(Z,fe,K,L,ae,0,ve,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),$(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Z,He.__webglTexture,0,Y(_)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,Z,He.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(S,_,U){if(i.bindRenderbuffer(i.RENDERBUFFER,S),_.depthBuffer){let se=_.depthTexture,Z=se&&se.isDepthTexture?se.type:null,fe=g(_.stencilBuffer,Z),ve=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(_),fe,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(_),fe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,fe,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,S)}else{let se=_.textures;for(let Z=0;Z<se.length;Z++){let fe=se[Z],ve=r.convert(fe.format,fe.colorSpace),ne=r.convert(fe.type),K=w(fe.internalFormat,ve,ne,fe.normalized,fe.colorSpace);$(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(_),K,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(_),K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(S,_,U){let se=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(_.depthTexture);Z.__renderTarget=_;let fe=se?_.depthTexture.image[0]:_.depthTexture.image;(!Z.__webglTexture||fe.width!==_.width||fe.height!==_.height)&&(fe.width=_.width,fe.height=_.height,_.depthTexture.needsUpdate=!0),se?te(_.depthTexture,0):B(_.depthTexture,0);let ve=Z.__webglTexture,ne=Y(_),K=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,Ee=_.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Xi)$(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,K,ve,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,K,ve,0);else if(_.depthTexture.format===Yi)$(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,K,ve,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,K,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(S){let _=n.get(S),U=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){let se=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),se){let Z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,se.removeEventListener("dispose",Z)};se.addEventListener("dispose",Z),_.__depthDisposeCallback=Z}_.__boundDepthTexture=se}if(S.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let se=0;se<6;se++)Ke(_.__webglFramebuffer[se],S,se);else S.texture.mipmaps.length>0?Ke(_.__webglFramebuffer[0],S,0):Ke(_.__webglFramebuffer,S,0);else if(U){_.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[se]),_.__webglDepthbuffer[se]===void 0)_.__webglDepthbuffer[se]=i.createRenderbuffer(),_t(_.__webglDepthbuffer[se],S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=_.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,fe)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),_t(_.__webglDepthbuffer,S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(S,_,U){let se=n.get(S);_!==void 0&&be(se.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&bt(S)}function ct(S){let _=S.texture,U=n.get(S),se=n.get(_);S.addEventListener("dispose",N),I(S);let Z=S.textures,fe=S.isWebGLCubeRenderTarget===!0,ve=Z.length>1;if(ve||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=_.version,o.memory.textures++),fe){U.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(_.mipmaps.length>0){U.__webglFramebuffer[ne]=[];for(let K=0;K<_.mipmaps.length;K++)U.__webglFramebuffer[ne][K]=i.createFramebuffer()}else U.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(_.mipmaps.length>0){U.__webglFramebuffer=[];for(let ne=0;ne<_.mipmaps.length;ne++)U.__webglFramebuffer[ne]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ne=0,K=Z.length;ne<K;ne++){let Ee=n.get(Z[ne]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&$(S)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ne=0;ne<Z.length;ne++){let K=Z[ne];U.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[ne]);let Ee=r.convert(K.format,K.colorSpace),He=r.convert(K.type),L=w(K.internalFormat,Ee,He,K.normalized,K.colorSpace,S.isXRRenderTarget===!0),ae=Y(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,L,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,U.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(U.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,_);for(let ne=0;ne<6;ne++)if(_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)be(U.__webglFramebuffer[ne][K],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,K);else be(U.__webglFramebuffer[ne],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);P(_)?M(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ne=0,K=Z.length;ne<K;ne++){let Ee=Z[ne],He=n.get(Ee),L=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(L=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,He.__webglTexture),Fe(L,Ee),be(U.__webglFramebuffer,S,Ee,i.COLOR_ATTACHMENT0+ne,L,0),P(Ee)&&M(L)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ne=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,se.__webglTexture),Fe(ne,_),_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)be(U.__webglFramebuffer[K],S,_,i.COLOR_ATTACHMENT0,ne,K);else be(U.__webglFramebuffer,S,_,i.COLOR_ATTACHMENT0,ne,0);P(_)?M(ne):_.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&bt(S)}function z(S){let _=S.textures;for(let U=0,se=_.length;U<se;U++){let Z=_[U];if(P(Z)&&Z.mipmapsAutoUpdate===!0){let fe=b(S),ve=n.get(Z).__webglTexture;t.bindTexture(fe,ve),M(fe),t.unbindTexture()}}}let k=[];function ue(S){if(S.samples>0){if($(S)===!1){let _=S.textures,U=S.width,se=S.height,Z=i.COLOR_BUFFER_BIT,fe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(S),ne=_.length>1;if(ne)for(let Ee=0;Ee<_.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ee=0;Ee<_.length;Ee++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ee]);let He=n.get(_[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,U,se,0,0,U,se,Z,i.NEAREST),A===!0&&(k.length=0,k.push(i.COLOR_ATTACHMENT0+Ee),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&k.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,k))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Ee=0;Ee<_.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ee]);let He=n.get(_[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&A){let _=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Y(S){return Math.min(s.maxSamples,S.samples)}function $(S){let _=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Te(S){let _=o.render.frame;c.get(S)!==_&&(c.set(S,_),S.update())}function pe(S,_){let U=S.colorSpace,se=S.format,Z=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||U!==To&&U!==hs&&(Gt.getTransfer(U)===tn?(se!==Si||Z!==si)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",U)),_}function X(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=ye,this.resetTextureUnits=he,this.getTextureUnits=ge,this.setTextureUnits=Pe,this.setTexture2D=B,this.setTexture2DArray=W,this.setTexture3D=de,this.setTextureCube=te,this.rebindTextures=ze,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=$,this.dispose=q}function cv(i,e){function t(n,s=hs){let r,o=Gt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===IA)return i.UNSIGNED_SHORT_4_4_4_4;if(n===BA)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Oc)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===DA)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===Si)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===LA)return i.RED;if(n===NA)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===FA)return i.RG_INTEGER;if(n===UA)return i.RGBA_INTEGER;if(n===jo||n===$o||n===ea||n===ta)if(o===tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===OA||n===zA||n===kA||n===HA)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===OA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===HA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===GA||n===VA||n===XA||n===WA||n===QA||n===na||n===qA)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===GA||n===VA)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===XA)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===WA)return r.COMPRESSED_R11_EAC;if(n===QA)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===qA)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===YA||n===JA||n===ZA||n===KA||n===jA||n===$A||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===YA)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===JA)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ZA)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===KA)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jA)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$A)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===ll||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===ia||n===fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wi({vertexShader:hv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends Wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,l=null,c=null,u=null,h=null,f=null,p=null,y=typeof XRWebGLBinding!="undefined",m=new fh,d={},v=t.getContextAttributes(),P=null,M=null,b=[],w=[],g=new St,C=null,I=null,T=new Qn;T.viewport=new Vt;let O=new Qn;O.viewport=new Vt;let N=[T,O],F=new EA,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let B=b[oe];return B===void 0&&(B=new Ir,b[oe]=B),B.getTargetRaySpace()},this.getControllerGrip=function(oe){let B=b[oe];return B===void 0&&(B=new Ir,b[oe]=B),B.getGripSpace()},this.getHand=function(oe){let B=b[oe];return B===void 0&&(B=new Ir,b[oe]=B),B.getHandSpace()};function Q(oe){let B=w.indexOf(oe.inputSource);if(B===-1)return;let W=b[B];W!==void 0&&(W.update(oe.inputSource,oe.frame,l||o),W.dispatchEvent({type:oe.type,data:oe.inputSource}))}function V(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",me);for(let oe=0;oe<b.length;oe++){let B=w[oe];B!==null&&(w[oe]=null,b[oe].disconnect(B))}H=null,q=null,m.reset();for(let oe in d)delete d[oe];if(e.setRenderTarget(P),f=null,h=null,u=null,s=null,M=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(g.width,g.height,!1),I!==null){let oe=I.camera;oe.fov=I.fov,oe.zoom=I.zoom,oe.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,n.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",me),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,de=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=v.stencil?Yi:Xi,de=v.stencil?$s:Ni);let _e={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(_e),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new jn(h.textureWidth,h.textureHeight,{format:Si,type:si,depthTexture:new ls(h.textureWidth,h.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let W={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new jn(f.framebufferWidth,f.framebufferHeight,{format:Si,type:si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(A),l=null,o=await s.requestReferenceSpace(a),ye.setContext(s),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function me(oe){for(let B=0;B<oe.removed.length;B++){let W=oe.removed[B],de=w.indexOf(W);de>=0&&(w[de]=null,b[de].disconnect(W))}for(let B=0;B<oe.added.length;B++){let W=oe.added[B],de=w.indexOf(W);if(de===-1){for(let _e=0;_e<b.length;_e++)if(_e>=w.length){w.push(W),de=_e;break}else if(w[_e]===null){w[_e]=W,de=_e;break}if(de===-1)break}let te=b[de];te&&te.connect(W)}}function le(oe,B){B===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(B.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let B=oe.near,W=oe.far;m.texture!==null&&(m.depthNear>0&&(B=m.depthNear),m.depthFar>0&&(W=m.depthFar)),F.near=O.near=T.near=B,F.far=O.far=T.far=W,(H!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,q=F.far),F.layers.mask=oe.layers.mask|6,T.layers.mask=F.layers.mask&-5,O.layers.mask=F.layers.mask&-3;let de=oe.parent,te=F.cameras;le(F,de);for(let _e=0;_e<te.length;_e++)le(te[_e],de);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&oe.isPerspectiveCamera&&(I={camera:oe,fov:oe.fov,zoom:oe.zoom}),he(oe,F,de)};function he(oe,B,W){W===null?oe.matrix.copy(B.matrixWorld):(oe.matrix.copy(W.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(B.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(B.projectionMatrix),oe.projectionMatrixInverse.copy(B.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Ro*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&f===null))return A},this.setFoveation=function(oe){A=oe,h!==null&&(h.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(oe){return d[oe]};let ge=null;function Pe(oe,B){if(c=B.getViewerPose(l||o),p=B,c!==null){let W=c.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let de=!1;W.length!==F.cameras.length&&(F.cameras.length=0,de=!0);for(let Ie=0;Ie<W.length;Ie++){let Fe=W[Ie],Je=null;if(f!==null)Je=f.getViewport(Fe);else{let Bt=u.getViewSubImage(h,Fe);Je=Bt.viewport,Ie===0&&(e.setRenderTargetTextures(M,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(M))}let Ye=N[Ie];Ye===void 0&&(Ye=new Qn,Ye.layers.enable(Ie),Ye.viewport=new Vt,N[Ie]=Ye),Ye.matrix.fromArray(Fe.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Fe.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(Je.x,Je.y,Je.width,Je.height),Ie===0&&(F.matrix.copy(Ye.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),de===!0&&F.cameras.push(Ye)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Ie=u.getDepthInformation(W[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,s.renderState)}if(te&&te.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Ie=0;Ie<W.length;Ie++){let Fe=W[Ie].camera;if(Fe){let Je=d[Fe];Je||(Je=new ko,d[Fe]=Je);let Ye=u.getCameraImage(Fe);Je.sourceTexture=Ye}}}}for(let W=0;W<b.length;W++){let de=w[W],te=b[W];de!==null&&te!==void 0&&te.update(de,B,l||o)}ge&&ge(oe,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),p=null}let ye=new Vf;ye.setAnimationLoop(Pe),this.setAnimationLoop=function(oe){ge=oe},this.dispose=function(){}}},fv=new Tt,$f=new Rt;$f.set(-1,0,0,0,1,0,0,0,1);function dv(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Jc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,P,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),c(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&f(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),p(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?A(m,d,v,P):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===zn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===zn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),P=v.envMap,M=v.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($f),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function A(m,d,v,P){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=P*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,v){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===zn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pv(i,e,t,n){let s={},r={};function o(v,P){let M=P.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,P){let M=s[v.id];M===void 0&&(p(v),M=A(v),s[v.id]=M,v.addEventListener("dispose",m));let b=P.program;n.updateUBOMapping(v,b);let w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function A(v){let P=i.createBuffer(),M=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function l(v){let P=s[v.id],M=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let w=0,g=M.length;w<g;w++){let C=M[w];if(Array.isArray(C))for(let I=0,T=C.length;I<T;I++)c(C[I],w,I,b);else c(C,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(v,P,M,b){if(h(v,P,M,b)===!0){let w=v.__offset,g=v.value;if(Array.isArray(g)){let C=0;for(let I=0;I<g.length;I++){let T=g[I],O=y(T,!0);u(T,v.__data,C),C+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,P,M){typeof v=="number"||typeof v=="boolean"?P[M]=v:v.isMatrix3?(P[M]=v.elements[0],P[M+1]=v.elements[1],P[M+2]=v.elements[2],P[M+3]=0,P[M+4]=v.elements[3],P[M+5]=v.elements[4],P[M+6]=v.elements[5],P[M+7]=0,P[M+8]=v.elements[6],P[M+9]=v.elements[7],P[M+10]=v.elements[8],P[M+11]=0):ArrayBuffer.isView(v)?P.set(v.subarray(0,P.length-M),M):v.toArray(P,M)}function h(v,P,M,b){let w=v.value,g=P+"_"+M;if(Array.isArray(w)){b[g]===void 0&&(b[g]=[]);let C=b[g],I=!1;for(let T=0;T<w.length;T++)f(w[T],C,T)===!0&&(I=!0);return I}return f(w,b,g)}function f(v,P,M){if(P[M]===void 0)return typeof v=="number"||typeof v=="boolean"?P[M]=v:ArrayBuffer.isView(v)?P[M]=v.slice():P[M]=v.clone(),!0;{let b=P[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return P[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let P=v.uniforms,M=0,b=16;for(let g=0,C=P.length;g<C;g++){let I=Array.isArray(P[g])?P[g]:[P[g]];for(let T=0,O=I.length;T<O;T++){let N=I[T],F=Array.isArray(N.value)?N.value:[N.value],H=Array.isArray(P[g])||Array.isArray(N.value),q=M;for(let V=0,me=F.length;V<me;V++){let le=F[V],he=y(le,H),ge=M%b,Pe=ge%he.boundary,ye=ge+Pe;M+=Pe,ye!==0&&b-ye<he.storage&&(M+=b-ye),V===0&&(q=M),M+=he.storage}let Q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Q((M-q)/Float32Array.BYTES_PER_ELEMENT),N.__offset=q}}let w=M%b;return w>0&&(M+=b-w),v.__size=M,v.__cache={},this}function y(v,P){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",v),P===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let P=v.target;P.removeEventListener("dispose",m),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:d}}var mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function gv(){return Ji===null&&(Ji=new Fr(mv,16,16,Ts,di),Ji.name="DFG_LUT",Ji.minFilter=Kn,Ji.magFilter=Kn,Ji.wrapS=Gi,Ji.wrapT=Gi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var _l=class{constructor(e={}){let{canvas:t=pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=si}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=f,m=new Set([UA,FA,NA]),d=new Set([si,Ni,qr,$s,IA,BA]),v=new Uint32Array(4),P=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,g=[],C=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,O=!1,N=null,F=null,H=null,q=null;this._outputColorSpace=pn;let Q=0,V=0,me=null,le=-1,he=null,ge=new Vt,Pe=new Vt,ye=null,oe=new ht(0),B=0,W=t.width,de=t.height,te=1,_e=null,Ue=null,Ie=new Vt(0,0,W,de),Fe=new Vt(0,0,W,de),Je=!1,Ye=new Ms,Bt=new lA,lt=!1,Ut=!1,be=new Tt,_t=new R,Ke=new Vt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function ct(){return me===null?te:1}let z=n;function k(E,G){return t.getContext(E,G)}let ue,Y,$,Te,pe,X,S,_,U,se,Z,fe,ve,ne,K,Ee,He,L,ae,ie,Ce,Re,De;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${TA}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",ke,!1),z===null){let G="webgl2";if(z=k(G,E),z===null)throw k(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(E){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),wt("WebGLRenderer: "+E.message),E}function $e(){ue=new Tg(z),ue.init(),Ce=new cv(z,ue),Y=new gg(z,ue,e,Ce),$=new Av(z,ue),Y.reversedDepthBuffer&&h&&$.buffers.depth.setReversed(!0),F=z.createFramebuffer(),H=z.createFramebuffer(),q=z.createFramebuffer(),Te=new Dg(z),pe=new Yx,X=new lv(z,ue,$,pe,Y,Ce,Te),S=new Cg(T),_=new Rp(z),Re=new pg(z,_),U=new Pg(z,_,Te,Re),se=new Bg(z,U,_,Re,Te),L=new Ig(z,Y,X),K=new xg(pe),Z=new qx(T,S,ue,Y,Re,K),fe=new dv(T,pe),ve=new Zx,ne=new nv(ue),He=new dg(T,S,$,se,p,A),Ee=new av(T,se,Y),De=new pv(z,Te,Y,$),ae=new mg(z,ue,Te),ie=new Rg(z,ue,Te),Te.programs=Z.programs,T.capabilities=Y,T.extensions=ue,T.properties=pe,T.renderLists=ve,T.shadowMap=Ee,T.state=$,T.info=Te}y!==si&&(I=new Ng(y,t.width,t.height,a,s,r));let ce=new dh(T,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(E){E===void 0||E===te||(te=E,this.setSize(W,de,!1))},this.getSize=function(E){return E.set(W,de)},this.setSize=function(E,G,Ae=!0){if(ce.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,de=G,t.width=Math.floor(E*te),t.height=Math.floor(G*te),Ae===!0&&(t.style.width=E+"px",t.style.height=G+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(W*te,de*te).floor()},this.setDrawingBufferSize=function(E,G,Ae){W=E,de=G,te=Ae,t.width=Math.floor(E*Ae),t.height=Math.floor(G*Ae),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(y===si){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ge)},this.getViewport=function(E){return E.copy(Ie)},this.setViewport=function(E,G,Ae,ee){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,G,Ae,ee),$.viewport(ge.copy(Ie).multiplyScalar(ct()).round())},this.getScissor=function(E){return E.copy(Fe)},this.setScissor=function(E,G,Ae,ee){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,G,Ae,ee),$.scissor(Pe.copy(Fe).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(E){$.setScissorTest(Je=E)},this.setOpaqueSort=function(E){_e=E},this.setTransparentSort=function(E){Ue=E},this.getClearColor=function(E){return E.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,Ae=!0){let ee=0;if(E){let J=!1;if(me!==null){let Ne=me.texture.format;J=m.has(Ne)}if(J){let Ne=me.texture.type,Ge=d.has(Ne),Le=He.getClearColor(),Ve=He.getClearAlpha(),dt=Le.r,Mt=Le.g,Ft=Le.b;Ge?(v[0]=dt,v[1]=Mt,v[2]=Ft,v[3]=Ve,z.clearBufferuiv(z.COLOR,0,v)):(P[0]=dt,P[1]=Mt,P[2]=Ft,P[3]=Ve,z.clearBufferiv(z.COLOR,0,P))}else ee|=z.COLOR_BUFFER_BIT}G&&(ee|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ae&&(ee|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),I!==null&&I.dispose(),He.dispose(),ve.dispose(),ne.dispose(),X.dispose(),pe.dispose(),S.dispose(),se.dispose(),U.dispose(),Re.dispose(),De.dispose(),Z.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ar),ce.removeEventListener("sessionend",Ns),Oi.stop()};function ft(E){E.preventDefault(),qc("WebGLRenderer: Context Lost."),O=!0}function Qe(){qc("WebGLRenderer: Context Restored."),O=!1;let E=Te.autoReset,G=Ee.enabled,Ae=Ee.autoUpdate,ee=Ee.needsUpdate,J=Ee.type;$e(),Te.autoReset=E,Ee.enabled=G,Ee.autoUpdate=Ae,Ee.needsUpdate=ee,Ee.type=J}function ke(E){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Et(E){let G=E.target;G.removeEventListener("dispose",Et),jt(G)}function jt(E){In(E),pe.remove(E)}function In(E){let G=pe.get(E).programs;G!==void 0&&(G.forEach(function(Ae){Z.releaseProgram(Ae)}),(E.isShaderMaterial||E.isNodeMaterial)&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,Ae,ee,J,Ne){G===null&&(G=bt);let Ge=J.isMesh&&J.matrixWorld.determinantAffine()<0,Le=gn(E,G,Ae,ee,J);$.setMaterial(ee,Ge);let Ve=Ae.index,dt=1;if(ee.wireframe===!0){if(Ve=U.getWireframeAttribute(Ae),Ve===void 0)return;dt=2}let Mt=Ae.drawRange,Ft=Ae.attributes.position,et=Mt.start*dt,It=(Mt.start+Mt.count)*dt;Ne!==null&&(et=Math.max(et,Ne.start*dt),It=Math.min(It,(Ne.start+Ne.count)*dt)),Ve!==null?(et=Math.max(et,0),It=Math.min(It,Ve.count)):Ft!=null&&(et=Math.max(et,0),It=Math.min(It,Ft.count));let rn=It-et;if(rn<0||rn===1/0)return;Re.setup(J,ee,Le,Ae,Ve);let Zt,on=ae;if(Ve!==null&&(Zt=_.get(Ve),on=ie,on.setIndex(Zt)),J.isMesh)ee.wireframe===!0?($.setLineWidth(ee.wireframeLinewidth*ct()),on.setMode(z.LINES)):on.setMode(z.TRIANGLES);else if(J.isLine){let Mn=ee.linewidth;Mn===void 0&&(Mn=1),$.setLineWidth(Mn*ct()),J.isLineSegments?on.setMode(z.LINES):J.isLineLoop?on.setMode(z.LINE_LOOP):on.setMode(z.LINE_STRIP)}else J.isPoints?on.setMode(z.POINTS):J.isSprite&&on.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))on.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Mn=J._multiDrawStarts,je=J._multiDrawCounts,En=J._multiDrawCount,Yt=Ve?_.get(Ve).bytesPerElement:1,$i=pe.get(ee).currentProgram.getUniforms();for(let hn=0;hn<En;hn++)$i.setValue(z,"_gl_DrawID",hn),on.render(Mn[hn]/Yt,je[hn])}else if(J.isInstancedMesh)on.renderInstances(et,rn,J.count);else if(Ae.isInstancedBufferGeometry){let Mn=Ae._maxInstanceCount!==void 0?Ae._maxInstanceCount:1/0,je=Math.min(Ae.instanceCount,Mn);on.renderInstances(et,rn,je)}else on.render(et,rn)};function Ci(E,G,Ae,ee){N!==null&&E.isNodeMaterial&&N.setObject(ee,E),lt===!0&&K.setState(E,Ae,!1),E.transparent===!0&&E.side===kn&&E.forceSinglePass===!1?(E.side=zn,E.needsUpdate=!0,fs(E,G,ee),E.side=Es,E.needsUpdate=!0,fs(E,G,ee),E.side=kn):fs(E,G,ee)}this.compile=function(E,G,Ae=null){Ae===null&&(Ae=E),N!==null&&N.renderStart(E,G,Ae),w=ne.get(Ae),w.init(G),C.push(w),Ae.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),E!==Ae&&E.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Ut=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Ut),lt===!0&&K.setGlobalState(this.clippingPlanes,G),N!==null&&Ee.render(w.state.shadowsArray,Ae,G);let ee=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ne=J.material;if(Ne)if(Array.isArray(Ne))for(let Ge=0;Ge<Ne.length;Ge++){let Le=Ne[Ge];Ci(Le,Ae,G,J),ee.add(Le)}else Ci(Ne,Ae,G,J),ee.add(Ne)}),w=C.pop(),N!==null&&N.renderEnd(),ee},this.compileAsync=function(E,G,Ae=null){let ee=this.compile(E,G,Ae);return new Promise(J=>{function Ne(){if(ee.forEach(function(Ge){let Ve=pe.get(Ge).currentProgram;(Ve===void 0||Ve.isReady())&&ee.delete(Ge)}),ee.size===0){J(E);return}setTimeout(Ne,10)}ue.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Un=null;function mi(E){Un&&Un(E)}function ar(){Oi.stop()}function Ns(){Oi.start()}let Oi=new Vf;Oi.setAnimationLoop(mi),typeof self!="undefined"&&Oi.setContext(self),this.setAnimationLoop=function(E){Un=E,ce.setAnimationLoop(E),E===null?Oi.stop():Oi.start()},ce.addEventListener("sessionstart",ar),ce.addEventListener("sessionend",Ns),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;N!==null&&N.renderStart(E,G);let Ae=ce.enabled===!0&&ce.isPresenting===!0,ee=I!==null&&(me===null||Ae)&&I.begin(T,me);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(G),G=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,G,me),w=ne.get(E,C.length),w.init(G),w.state.textureUnits=X.getTextureUnits(),C.push(w),be.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Bt.setFromArrayCamera(G):Ye.setFromProjectionMatrix(be,_i,G.reversedDepth),Ut=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Ut),b=ve.get(E,g.length),b.init(),g.push(b),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ge=T.xr.getDepthSensingMesh();Ge!==null&&Fs(Ge,G,-1/0,T.sortObjects)}Fs(E,G,0,T.sortObjects),b.finish(),N!==null&&N.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(_e,Ue),ze=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ze&&He.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),lt===!0&&K.beginShadows();let J=w.state.shadowsArray;if(Ee.render(J,E,G),lt===!0&&K.endShadows(),(ee&&I.hasRenderPass())===!1){let Ge=b.opaque,Le=b.transmissive;if(w.setupLights(),G.isArrayCamera){let Ve=G.cameras;if(Le.length>0)for(let dt=0,Mt=Ve.length;dt<Mt;dt++){let Ft=Ve[dt];Ao(Ge,Le,E,Ft)}ze&&He.render(E);for(let dt=0,Mt=Ve.length;dt<Mt;dt++){let Ft=Ve[dt];ao(b,E,Ft,Ft.viewport)}}else Le.length>0&&Ao(Ge,Le,E,G),ze&&He.render(E),ao(b,E,G)}me!==null&&V===0&&(X.updateMultisampleRenderTarget(me),X.updateRenderTargetMipmap(me)),ee&&I.end(T),E.isScene===!0&&E.onAfterRender(T,E,G),Re.resetDefaultState(),le=-1,he=null,C.pop(),C.length>0?(w=C[C.length-1],X.setTextureUnits(w.state.textureUnits),lt===!0&&K.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,N!==null&&N.renderEnd()};function Fs(E,G,Ae,ee){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)Ae=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Ge=G.isArrayCamera?Bt:Ye;if(!E.frustumCulled||E.intersectsFrustum(Ge)){ee&&Ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(be);let Le=se.update(E),Ve=E.material;Ve.visible&&b.push(E,Le,Ve,Ae,Ke.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let Ge=G.isArrayCamera?Bt:Ye;if(!E.frustumCulled||E.intersectsFrustum(Ge)){let Le=se.update(E),Ve=E.material;if(ee&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ke.copy(E.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ke.copy(Le.boundingSphere.center)),Ke.applyMatrix4(E.matrixWorld).applyMatrix4(be)),Array.isArray(Ve)){let dt=Le.groups;for(let Mt=0,Ft=dt.length;Mt<Ft;Mt++){let et=dt[Mt],It=Ve[et.materialIndex];It&&It.visible&&b.push(E,Le,It,Ae,Ke.z,et,G)}}else Ve.visible&&b.push(E,Le,Ve,Ae,Ke.z,null,G)}}}let Ne=E.children;for(let Ge=0,Le=Ne.length;Ge<Le;Ge++)Fs(Ne[Ge],G,Ae,ee)}function ao(E,G,Ae,ee){let{opaque:J,transmissive:Ne,transparent:Ge}=E;w.setupLightsView(Ae),lt===!0&&K.setGlobalState(T.clippingPlanes,Ae),ee&&$.viewport(ge.copy(ee)),J.length>0&&Ar(J,G,Ae),Ne.length>0&&Ar(Ne,G,Ae),Ge.length>0&&Ar(Ge,G,Ae),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Ao(E,G,Ae,ee){if((Ae.isScene===!0?Ae.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ee.id]===void 0){let et=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ee.id]=new jn(1,1,{generateMipmaps:!0,type:et?di:si,minFilter:js,samples:Math.max(4,Y.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let Ne=w.state.transmissionRenderTarget[ee.id],Ge=ee.viewport||ge;Ne.setSize(Ge.z*T.transmissionResolutionScale,Ge.w*T.transmissionResolutionScale);let Le=T.getRenderTarget(),Ve=T.getActiveCubeFace(),dt=T.getActiveMipmapLevel();T.setRenderTarget(Ne),T.getClearColor(oe),B=T.getClearAlpha(),B<1&&T.setClearColor(16777215,.5),T.clear(),ze&&He.render(Ae);let Mt=T.toneMapping;T.toneMapping=qi;let Ft=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),w.setupLightsView(ee),lt===!0&&K.setGlobalState(T.clippingPlanes,ee),Ar(E,Ae,ee),X.updateMultisampleRenderTarget(Ne),X.updateRenderTargetMipmap(Ne),ue.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let It=0,rn=G.length;It<rn;It++){let Zt=G[It],{object:on,geometry:Mn,material:je,group:En}=Zt;if(je.side===kn&&on.layers.test(ee.layers)){let Yt=je.side;je.side=zn,je.needsUpdate=!0,Nt(on,Ae,ee,Mn,je,En),je.side=Yt,je.needsUpdate=!0,et=!0}}et===!0&&(X.updateMultisampleRenderTarget(Ne),X.updateRenderTargetMipmap(Ne))}T.setRenderTarget(Le,Ve,dt),T.setClearColor(oe,B),Ft!==void 0&&(ee.viewport=Ft),T.toneMapping=Mt}function Ar(E,G,Ae){let ee=G.isScene===!0?G.overrideMaterial:null;for(let J=0,Ne=E.length;J<Ne;J++){let Ge=E[J],{object:Le,geometry:Ve,group:dt}=Ge,Mt=Ge.material;Mt.allowOverride===!0&&ee!==null&&(Mt=ee),Le.layers.test(Ae.layers)&&Nt(Le,G,Ae,Ve,Mt,dt)}}function Nt(E,G,Ae,ee,J,Ne){N!==null&&J.isNodeMaterial&&N.setObject(E,J),E.onBeforeRender(T,G,Ae,ee,J,Ne),E.modelViewMatrix.multiplyMatrices(Ae.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(T,G,Ae,ee,E,Ne),J.transparent===!0&&J.side===kn&&J.forceSinglePass===!1?(J.side=zn,J.needsUpdate=!0,T.renderBufferDirect(Ae,G,ee,J,E,Ne),J.side=Es,J.needsUpdate=!0,T.renderBufferDirect(Ae,G,ee,J,E,Ne),J.side=kn):T.renderBufferDirect(Ae,G,ee,J,E,Ne),E.onAfterRender(T,G,Ae,ee,J,Ne)}function Us(E){let G=0;for(let Ae of E)Ae.texture!==null&&G++;return G}function fs(E,G,Ae){G.isScene!==!0&&(G=bt);let ee=pe.get(E),J=w.state.lights,Ne=w.state.shadowsArray,Ge=J.state.version,Le=Z.getParameters(E,J.state,Ne,G,Ae,w.state.lightProbeGridArray),Ve=Z.getProgramCacheKey(Le),dt=ee.programs;ee.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,ee.fog=G.fog;let Mt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ee.envMap=S.get(E.envMap||ee.environment,Mt),ee.envMapRotation=ee.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,dt===void 0&&(E.addEventListener("dispose",Et),dt=new Map,ee.programs=dt,ee.programVariants=new Map);let Ft=dt.get(Ve);if(Ft!==void 0){if(ee.currentProgram===Ft&&ee.lightsStateVersion===Ge)return mn(E,Le),Ft}else Le.uniforms=Z.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Ae,Le),E.onBeforeCompile(Le,T),Ft=Z.acquireProgram(Le,Ve),dt.set(Ve,Ft),ee.uniforms=Le.uniforms;let et=ee.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(et.clippingPlanes=K.uniform),mn(E,Le),ee.needsLights=zi(E),ee.lightsStateVersion=Ge,ee.needsLights&&(et.ambientLightColor.value=J.state.ambient,et.sunLights.value=J.state.sun,et.sunLightShadows.value=J.state.sunShadow,et.directionalLights.value=J.state.directional,et.directionalLightShadows.value=J.state.directionalShadow,et.spotLights.value=J.state.spot,et.spotLightShadows.value=J.state.spotShadow,et.rectAreaLights.value=J.state.rectArea,et.ltc_1.value=J.state.rectAreaLTC1,et.ltc_2.value=J.state.rectAreaLTC2,et.pointLights.value=J.state.point,et.pointLightShadows.value=J.state.pointShadow,et.hemisphereLights.value=J.state.hemi,et.sunShadowMatrix.value=J.state.sunShadowMatrix,et.sunShadowCascade.value=J.state.sunShadowCascade,et.directionalShadowMatrix.value=J.state.directionalShadowMatrix,et.spotLightMatrix.value=J.state.spotLightMatrix,et.spotLightMap.value=J.state.spotLightMap,et.pointShadowMatrix.value=J.state.pointShadowMatrix),ee.numLightProbeGrids=Us(w.state.lightProbeGridArray),ee.currentProgram=Ft,ee.uniformsList=null,Ft}function Os(E,G,Ae,ee,J){let Ne=pe.get(E),Ge=Ne.currentProgram.id+","+ee+","+J,Le=Ne.programVariants.get(Ge);return Le===void 0?(Le=fs(E,G,Ae),Ne.programVariants.set(Ge,Le)):(Ne.currentProgram=Le,Ne.uniformsList=null,Ne.outputColorSpace=ee,Ne.toneMapping=J),Le}function ds(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=Jr.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function mn(E,G){let Ae=pe.get(E);Ae.outputColorSpace=G.outputColorSpace,Ae.batching=G.batching,Ae.batchingColor=G.batchingColor,Ae.instancing=G.instancing,Ae.instancingColor=G.instancingColor,Ae.instancingMorph=G.instancingMorph,Ae.skinning=G.skinning,Ae.morphTargets=G.morphTargets,Ae.morphNormals=G.morphNormals,Ae.morphColors=G.morphColors,Ae.morphTargetsCount=G.morphTargetsCount,Ae.numClippingPlanes=G.numClippingPlanes,Ae.numIntersection=G.numClipIntersection,Ae.vertexAlphas=G.vertexAlphas,Ae.vertexTangents=G.vertexTangents,Ae.toneMapping=G.toneMapping}function gn(E,G,Ae,ee,J){G.isScene!==!0&&(G=bt),X.resetTextureUnits();let Ne=G.fog,Ge=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?G.environment:null,Le=me===null?T.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Gt.workingColorSpace,Ve=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,dt=S.get(ee.envMap||Ge,Ve),Mt=ee.vertexColors===!0&&!!Ae.attributes.color&&Ae.attributes.color.itemSize===4,Ft=!!Ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),et=!!Ae.morphAttributes.position,It=!!Ae.morphAttributes.normal,rn=!!Ae.morphAttributes.color,Zt=qi;ee.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Zt=T.toneMapping);let on=Ae.morphAttributes.position||Ae.morphAttributes.normal||Ae.morphAttributes.color,Mn=on!==void 0?on.length:0,je=pe.get(ee),En=w.state.lights;if(lt===!0&&(Ut===!0||E!==he)){let ln=E===he&&ee.id===le;K.setState(ee,E,ln)}let Yt=!1,$i=!1;ee.version===je.__version?je.needsLights&&je.lightsStateVersion!==En.state.version||J.isBatchedMesh&&je.batching===!1||!J.isBatchedMesh&&je.batching===!0||J.isBatchedMesh&&je.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&je.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&je.instancing===!1||!J.isInstancedMesh&&je.instancing===!0||J.isSkinnedMesh&&je.skinning===!1||!J.isSkinnedMesh&&je.skinning===!0||J.isInstancedMesh&&je.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&je.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&je.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&je.instancingMorph===!1&&J.morphTexture!==null||je.envMap!==dt||ee.fog===!0&&je.fog!==Ne||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==K.numPlanes||je.numIntersection!==K.numIntersection)||je.vertexAlphas!==Mt||je.vertexTangents!==Ft||je.morphTargets!==et||je.morphNormals!==It||je.morphColors!==rn||je.morphTargetsCount!==Mn||je.numLightProbeGrids!==Us(w.state.lightProbeGridArray)?Yt=!0:(je.outputColorSpace!==Le||je.toneMapping!==Zt)&&($i=!0):(Yt=!0,je.__version=ee.version);let hn=je.currentProgram;(Yt===!0||$i===!0)&&(hn=$i===!0?Os(ee,G,J,Le,Zt):fs(ee,G,J),N&&ee.isNodeMaterial&&N.onUpdateProgram(ee,hn,je));let zs=!1,gi=!1,es=!1,Xt=hn.getUniforms(),Bn=je.uniforms;if($.useProgram(hn.program)&&(zs=!0,gi=!0,es=!0),ee.id!==le&&(le=ee.id,gi=!0),zs||he!==E){$.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Xt.setValue(z,"projectionMatrix",E.projectionMatrix),Xt.setValue(z,"viewMatrix",E.matrixWorldInverse);let wn=Xt.map.cameraPosition;wn!==void 0&&wn.setValue(z,_t.setFromMatrixPosition(E.matrixWorld)),Y.logarithmicDepthBuffer&&Xt.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Xt.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),he!==E&&(he=E,gi=!0,es=!0)}if(je.needsLights&&(En.state.sunShadowMap.length>0&&Xt.setValue(z,"sunShadowMap",En.state.sunShadowMap,X),En.state.directionalShadowMap.length>0&&Xt.setValue(z,"directionalShadowMap",En.state.directionalShadowMap,X),En.state.spotShadowMap.length>0&&Xt.setValue(z,"spotShadowMap",En.state.spotShadowMap,X),En.state.pointShadowMap.length>0&&Xt.setValue(z,"pointShadowMap",En.state.pointShadowMap,X)),J.isSkinnedMesh){Xt.setOptional(z,J,"bindMatrix"),Xt.setOptional(z,J,"bindMatrixInverse");let ln=J.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Xt.setValue(z,"boneTexture",ln.boneTexture,X))}J.isBatchedMesh&&(Xt.setOptional(z,J,"batchingTexture"),Xt.setValue(z,"batchingTexture",J._matricesTexture,X),Xt.setOptional(z,J,"batchingIdTexture"),Xt.setValue(z,"batchingIdTexture",J._indirectTexture,X),Xt.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Xt.setValue(z,"batchingColorTexture",J._colorsTexture,X));let ei=Ae.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&L.update(J,Ae,hn),(gi||je.receiveShadow!==J.receiveShadow)&&(je.receiveShadow=J.receiveShadow,Xt.setValue(z,"receiveShadow",J.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&G.environment!==null&&(Bn.envMapIntensity.value=G.environmentIntensity),Bn.dfgLUT!==void 0&&(Bn.dfgLUT.value=gv()),gi){if(Xt.setValue(z,"toneMappingExposure",T.toneMappingExposure),je.needsLights&&$t(Bn,es),Ne&&ee.fog===!0&&fe.refreshFogUniforms(Bn,Ne),fe.refreshMaterialUniforms(Bn,ee,te,de,w.state.transmissionRenderTarget[E.id]),je.needsLights&&je.numLightProbeGrids>0){let ln=M,wn=0;for(let xi of w.state.lightProbeGridArray)xi.texture!==null&&(ln.textures[wn]=xi.texture,ln.min[wn]=xi.boundingBox.min,ln.max[wn]=xi.boundingBox.max,ln.resolution[wn]=xi.resolution,ln.intensity[wn]=xi.intensity,wn++);for(let xi in ln)ln[xi].length=wn;Bn.probesSH.value=ln.textures,Bn.probesMin.value=ln.min,Bn.probesMax.value=ln.max,Bn.probesResolution.value=ln.resolution,Bn.probesIntensity.value=ln.intensity}Jr.upload(z,ds(je),Bn,X)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Jr.upload(z,ds(je),Bn,X),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Xt.setValue(z,"center",J.center),Xt.setValue(z,"modelViewMatrix",J.modelViewMatrix),Xt.setValue(z,"normalMatrix",J.normalMatrix),Xt.setValue(z,"modelMatrix",J.matrixWorld),ee.uniformsGroups!==void 0){let ln=ee.uniformsGroups;for(let wn=0,xi=ln.length;wn<xi;wn++){let da=ln[wn];De.update(da,hn),De.bind(da,hn)}}return hn}function $t(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function zi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(E,G,Ae){let ee=pe.get(E);ee.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),pe.get(E.texture).__webglTexture=G,pe.get(E.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Ae,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let Ae=pe.get(E);Ae.__webglFramebuffer=G,Ae.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,Ae=0){me=E,Q=G,V=Ae;let ee=null,J=!1,Ne=!1;if(E){let Le=pe.get(E);if(Le.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(z.FRAMEBUFFER,Le.__webglFramebuffer),ge.copy(E.viewport),Pe.copy(E.scissor),ye=E.scissorTest,$.viewport(ge),$.scissor(Pe),$.setScissorTest(ye),le=-1;return}else if(Le.__webglFramebuffer===void 0)X.setupRenderTarget(E);else if(Le.__hasExternalTextures)X.rebindTextures(E,pe.get(E.texture).__webglTexture,pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Mt=E.depthTexture;if(Le.__boundDepthTexture!==Mt){if(Mt!==null&&pe.has(Mt)&&(E.width!==Mt.image.width||E.height!==Mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(E)}}let Ve=E.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ne=!0);let dt=pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(dt[G])?ee=dt[G][Ae]:ee=dt[G],J=!0):E.samples>0&&X.useMultisampledRTT(E)===!1?ee=pe.get(E).__webglMultisampledFramebuffer:Array.isArray(dt)?ee=dt[Ae]:ee=dt,ge.copy(E.viewport),Pe.copy(E.scissor),ye=E.scissorTest}else ge.copy(Ie).multiplyScalar(te).round(),Pe.copy(Fe).multiplyScalar(te).round(),ye=Je;if(Ae!==0&&(ee=F),$.bindFramebuffer(z.FRAMEBUFFER,ee)&&$.drawBuffers(E,ee),$.viewport(ge),$.scissor(Pe),$.setScissorTest(ye),J){let Le=pe.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,Ae)}else if(Ne){let Le=G;for(let Ve=0;Ve<E.textures.length;Ve++){let dt=pe.get(E.textures[Ve]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ve,dt.__webglTexture,Ae,Le)}}else if(E!==null&&Ae!==0){let Le=pe.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Le.__webglTexture,Ae)}le=-1};function ji(E){let G=pe.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=Y.textureFormatReadable(E.format),G.__typeReadable=Y.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,Ae,ee,J,Ne,Ge,Le=0){if(!(E&&E.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ve=Ve[Ge]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let dt=$.getBoundFramebuffer(z.READ_FRAMEBUFFER);$.bindFramebuffer(z.READ_FRAMEBUFFER,Ve);try{let Mt=E.textures[Le],Ft=Mt.format,et=Mt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Le);let It=ji(Mt);if(It.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-ee&&Ae>=0&&Ae<=E.height-J&&z.readPixels(G,Ae,ee,J,Ce.convert(Ft),Ce.convert(et),Ne)}finally{$.bindFramebuffer(z.READ_FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(E,G,Ae,ee,J,Ne,Ge,Le=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ve=Ve[Ge]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(G>=0&&G<=E.width-ee&&Ae>=0&&Ae<=E.height-J){let dt=$.getBoundFramebuffer(z.READ_FRAMEBUFFER);$.bindFramebuffer(z.READ_FRAMEBUFFER,Ve);let Mt=E.textures[Le],Ft=Mt.format,et=Mt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Le);let It=ji(Mt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,rn),z.bufferData(z.PIXEL_PACK_BUFFER,Ne.byteLength,z.STREAM_READ),z.readPixels(G,Ae,ee,J,Ce.convert(Ft),Ce.convert(et),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(z.READ_FRAMEBUFFER,dt);let Zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await gf(z,Zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,rn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ne),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(rn),z.deleteSync(Zt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,Ae=0){let ee=Math.pow(2,-Ae),J=Math.floor(E.image.width*ee),Ne=Math.floor(E.image.height*ee),Ge=G!==null?G.x:0,Le=G!==null?G.y:0;X.setTexture2D(E,0),$.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Ae,0,0,Ge,Le,J,Ne),$.unbindTexture()},this.copyTextureToTexture=function(E,G,Ae=null,ee=null,J=0,Ne=0){let Ge,Le,Ve,dt,Mt,Ft,et,It,rn,Zt=E.isCompressedTexture?E.mipmaps[Ne]:E.image;if(Ae!==null)Ge=Ae.max.x-Ae.min.x,Le=Ae.max.y-Ae.min.y,Ve=Ae.isBox3?Ae.max.z-Ae.min.z:1,dt=Ae.min.x,Mt=Ae.min.y,Ft=Ae.isBox3?Ae.min.z:0;else{let Xt=Math.pow(2,-J);Ge=Math.floor(E.width*Xt),Le=Math.floor(E.height*Xt),E.isDataArrayTexture?Ve=Zt.depth:E.isData3DTexture?Ve=Math.floor(Zt.depth*Xt):Ve=1,dt=0,Mt=0,Ft=0}ee!==null?(et=ee.x,It=ee.y,rn=ee.z):(et=0,It=0,rn=0);let on=Ce.convert(G.format),Mn=Ce.convert(G.type),je;G.isData3DTexture?(X.setTexture3D(G,0),je=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(X.setTexture2DArray(G,0),je=z.TEXTURE_2D_ARRAY):(X.setTexture2D(G,0),je=z.TEXTURE_2D),$.activeTexture(z.TEXTURE0),$.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),$.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),$.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let En=$.getParameter(z.UNPACK_ROW_LENGTH),Yt=$.getParameter(z.UNPACK_IMAGE_HEIGHT),$i=$.getParameter(z.UNPACK_SKIP_PIXELS),hn=$.getParameter(z.UNPACK_SKIP_ROWS),zs=$.getParameter(z.UNPACK_SKIP_IMAGES);$.pixelStorei(z.UNPACK_ROW_LENGTH,Zt.width),$.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Zt.height),$.pixelStorei(z.UNPACK_SKIP_PIXELS,dt),$.pixelStorei(z.UNPACK_SKIP_ROWS,Mt),$.pixelStorei(z.UNPACK_SKIP_IMAGES,Ft);let gi=E.isDataArrayTexture||E.isData3DTexture,es=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Xt=pe.get(E),Bn=pe.get(G),ei=pe.get(Xt.__renderTarget),ln=pe.get(Bn.__renderTarget);$.bindFramebuffer(z.READ_FRAMEBUFFER,ei.__webglFramebuffer),$.bindFramebuffer(z.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let wn=0;wn<Ve;wn++)gi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.get(E).__webglTexture,J,Ft+wn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.get(G).__webglTexture,Ne,rn+wn)),z.blitFramebuffer(dt,Mt,dt+Ge,Mt+Le,et,It,et+Ge,It+Le,z.DEPTH_BUFFER_BIT,z.NEAREST);$.bindFramebuffer(z.READ_FRAMEBUFFER,null),$.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||pe.has(E)){let Xt=pe.get(E),Bn=pe.get(G);$.bindFramebuffer(z.READ_FRAMEBUFFER,H),$.bindFramebuffer(z.DRAW_FRAMEBUFFER,q);for(let ei=0;ei<Ve;ei++)gi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.__webglTexture,J,Ft+ei):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xt.__webglTexture,J),es?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bn.__webglTexture,Ne,rn+ei):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Bn.__webglTexture,Ne),J!==0?z.blitFramebuffer(dt,Mt,dt+Ge,Mt+Le,et,It,et+Ge,It+Le,z.COLOR_BUFFER_BIT,z.NEAREST):es?z.copyTexSubImage3D(je,Ne,et,It,rn+ei,dt,Mt,Ge,Le):z.copyTexSubImage2D(je,Ne,et,It,dt,Mt,Ge,Le);$.bindFramebuffer(z.READ_FRAMEBUFFER,null),$.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else es?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(je,Ne,et,It,rn,Ge,Le,Ve,on,Mn,Zt.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(je,Ne,et,It,rn,Zt.width,Zt.height,Ve,on,Zt.data):z.texSubImage3D(je,Ne,et,It,rn,Ge,Le,Ve,on,Mn,Zt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ne,et,It,Ge,Le,on,Mn,Zt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ne,et,It,Zt.width,Zt.height,on,Zt.data):z.texSubImage2D(z.TEXTURE_2D,Ne,et,It,Ge,Le,on,Mn,Zt);$.pixelStorei(z.UNPACK_ROW_LENGTH,En),$.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Yt),$.pixelStorei(z.UNPACK_SKIP_PIXELS,$i),$.pixelStorei(z.UNPACK_SKIP_ROWS,hn),$.pixelStorei(z.UNPACK_SKIP_IMAGES,zs),Ne===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&z.generateMipmap(je),$.unbindTexture()},this.initRenderTarget=function(E){pe.get(E).__webglFramebuffer===void 0&&X.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?X.setTextureCube(E,0):E.isData3DTexture?X.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?X.setTexture2DArray(E,0):X.setTexture2D(E,0),$.unbindTexture()},this.resetState=function(){Q=0,V=0,me=null,$.reset(),Re.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}};var Aa=class i extends At{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new ht(t.color):new ht(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,A=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,c=new ci,u=new R,h=new R,f=new R,p=new Tt,y=new R(0,0,-1),m=new Vt,d=new R,v=new R,P=new Vt,M=new Tt,b=new jn(r,o,{samples:l,type:di}),w=new wi({name:A.name!==void 0?A.name:"unspecified",uniforms:pl.clone(A.uniforms),fragmentShader:A.fragmentShader,vertexShader:A.vertexShader});w.uniforms.tDiffuse.value=b.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=M,this.material=w,this.onBeforeRender=function(g,C,I){let T=this.getReflectionCamera(I);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(I.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),d.subVectors(h,f),d.dot(u)>0===!0&&this.forceUpdate===!1)return;d.reflect(u).negate(),d.add(h),p.extractRotation(I.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(f),v.subVectors(h,y),v.reflect(u).negate(),v.add(h),T.position.copy(d),T.up.set(0,1,0),T.up.applyMatrix4(p),T.up.reflect(u),T.lookAt(v),T.far=I.far,T.updateMatrixWorld(),T.projectionMatrix.copy(I.projectionMatrix),T.projectionMatrix.elements[8]*=-1,T.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(T.projectionMatrix),M.multiply(T.matrixWorldInverse),M.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(u,h),c.applyMatrix4(T.matrixWorldInverse),m.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let N=T.projectionMatrix;T.isOrthographicCamera?(P.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],P.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],P.z=-I.far,P.w=1):(P.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],P.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],P.z=-1,P.w=(1+N.elements[10])/N.elements[14]),m.multiplyScalar(2/m.dot(P)),N.elements[2]=m.x,N.elements[6]=m.y,T.isOrthographicCamera?(N.elements[10]=m.z-a,N.elements[14]=m.w-1):(N.elements[10]=m.z+1-a,N.elements[14]=m.w),n.visible=!1;let F=g.getRenderTarget(),H=g.xr.enabled,q=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(b),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(C,T),g.xr.enabled=H,g.shadowMap.autoUpdate=q,g.setRenderTarget(F);let Q=I.viewport;Q!==void 0&&g.state.viewport(Q),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=()=>{super.dispose(),b.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let C=this._reflectionCameras.get(g);return C===void 0&&(C=g.clone(),this._reflectionCameras.set(g,C)),C}}};Aa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function $r(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,A=new an;A.morphTargetsRelative=a;let l=0;for(let c=0;c<i.length;++c){let u=i[c],h=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;A.addGroup(l,p,c),l+=p}}if(t){let c=0,u=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=i[h].attributes.position.count}A.setIndex(u)}for(let c in r){let u=ed(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;A.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){A.morphAttributes=A.morphAttributes||{},A.morphAttributes[c]=[];for(let h=0;h<u;++h){let f=[];for(let y=0;y<o[c].length;++y)f.push(o[c][y][h]);let p=ed(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;A.morphAttributes[c].push(p)}}}return A}function ed(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let c=i[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?Yn:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let o=new e(r),a=new hi(o,t,n),A=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=A/t;for(let h=0,f=c.count;h<f;h++)for(let p=0;p<t;p++){let y=c.getComponent(h,p);a.setComponent(h+u,p,y)}}else o.set(c.array,A);A+=c.count*t}return s!==void 0&&(a.gpuType=s),a}var xv=new Float64Array(1),f1=new Int32Array(xv.buffer);var Jt=88.75,at=25,tr=[Jt,10.2,at];var vv={x:.35,z:.8};function Oe(i,e){return{x:i,z:e}}function we(i,e){return Oe(i.x+e.x,i.z+e.z)}function Se(i,e){return Oe(i.x-e.x,i.z-e.z)}function Me(i,e){return Oe(i.x*e,i.z*e)}function ot(i){return Math.hypot(i.x,i.z)}function ut(i){var e=ot(i);return e>1e-6?Oe(i.x/e,i.z/e):Oe(-1,0)}function $n(i){return Oe(-i.z,i.x)}function la(i,e){var t=Math.cos(e),n=Math.sin(e);return Oe(i.x*t-i.z*n,i.x*n+i.z*t)}function Kt(i,e,t){return i+(e-i)*t}function eo(i){return i<0?0:i>1?1:i}function it(i){return i=eo(i),i*i*(3-2*i)}function pt(i){return Oe(Math.max(49,Math.min(92.6,i.x)),Math.max(1.6,Math.min(48.4,i.z)))}function td(i){return Oe(Math.max(46,Math.min(93.2,i.x)),Math.max(1,Math.min(49,i.z)))}function to(i,e){return Oe(Jt-e,i)}function _v(i,e){return i==="l"?e:i==="i"?e*e:i==="o"?1-(1-e)*(1-e):it(e)}function Fn(i){this.k=[{t:0,p:i}]}Fn.prototype.to=function(i,e,t){return this.k.push({t:i,p:e,e:t||"io"}),this};Fn.prototype.at=function(i){var e=this.k;if(i<=e[0].t)return e[0].p;for(var t=1;t<e.length;t++)if(i<=e[t].t){var n=e[t-1],s=e[t],r=_v(s.e,(i-n.t)/(s.t-n.t||1));return Oe(Kt(n.p.x,s.p.x,r),Kt(n.p.z,s.p.z,r))}return e[e.length-1].p};function Fi(i,e){var t=0;return i.forEach(function(n){if(e>n.a&&e<n.b){var s=(e-n.a)/(n.b-n.a);t+=n.h*4*s*(1-s)}}),t}function yv(i,e,t,n){var s=i[1],r=e[1],o=Math.max(0,t-(s+r)/2);return[Kt(i[0],e[0],n),Kt(s,r,n)+4*o*n*(1-n),Kt(i[2],e[2],n)]}function ph(i){var e=i>>>0;return function(){e=e+1831565813>>>0;var t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ca(i){for(var e=2166136261,t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function nd(i,e,t){var n=Oe(Jt,at),s=to(i.x,i.y),r=to(i.ox,i.oy),o=ot(Se(s,n)),a=i.q>=3,A=a?-1:1,l=(e*7+(i.q||0))%2?1:-1,c=Math.abs(s.z-at)>.6?s.z>at?1:-1:l,u=o>4?ut(Se(s,n)):ut(Oe(-1,c*.75)),h=$n(u),f=i.m,p=i.f,y=p==="j"&&f!=="turn"&&f!=="fade"&&f!=="post",m=p==="d"||p==="l",d,v,P=null,M=s,b=f==="oop",w=[],g=.25;if(m&&o<2.6&&(M=we(n,Me(u,2.4))),p==="d"&&(f==="run"||f==="drive"||f==="cut"||f==="roll")&&(M=we(n,Me(u,5.2))),f==="spot")d=s,v=pt(we(s,Me(ut(we(Me(h,l),Me(u,-.55))),8.5))),P=pt(we(v,Me(ut(Se(n,v)),3.8)));else if(f==="pull")d=pt(we(s,we(Me(u,6),Me(h,3*l)))),v=pt(we(d,Me(h,6*l))),P=pt(we(v,Me(ut(Se(n,v)),3))),w=[["d",s,.42],["h",s,.1]];else if(f==="step"){d=pt(we(s,Me(u,1)));var C=pt(Se(s,Me(u,1.6)));v=pt(we(d,Me(h,6*l))),P=pt(we(v,Me(ut(Se(n,v)),3))),w=[["d",C,.3],["h",s,.24]]}else f==="drive"||f==="float"?(d=o<14?pt(we(n,Me(u,21))):pt(we(s,Me(u,9))),v=pt(we(d,we(Me(h,6*l),Me(u,2)))),w=[["d",M,Math.max(.42,ot(Se(d,M))/20)]]):f==="cut"?(v=pt(we(n,Me(la(u,l*1.25),17))),P=pt(we(v,Me(la(ut(Se(n,v)),-l*1.3),2.6))),d=pt(we(n,Me(ut(Se(v,n)),7.5))),w=[["h",M,.24]]):f==="roll"?(v=pt(we(n,we(Me(u,18),Me(h,3*l)))),d=pt(we(n,Me(ut(Se(v,n)),8))),w=[["h",M,.27]]):f==="oop"?(v=pt(we(n,Me(la(u,l*1),18))),P=pt(we(v,Me(la(ut(Se(n,v)),l*1.4),2.5))),M=we(n,Me(ut(Se(v,n)),2.3)),d=M):f==="run"?(v=pt(we(s,Me(u,21))),d=p==="j"?s:pt(we(M,Me(u,6.5))),d!==s&&(w=[["h",M,p==="d"?Math.max(.3,ot(Se(d,M))/15):.24]])):(d=s,v=pt(we(s,we(Me(h,3.5*l),Me(u,-1)))),P=pt(we(s,Me(h,-1.2*l))),w=f==="turn"?[["h",s,.32],["h",s,.22]]:[["h",pt(we(s,Me(h,.8*l))),.18],["h",s,.18]]);var I=ot(Se(r,n)),T=ut(Se(r,n)),O=y?I<15?r:pt(we(n,Me(T,8.5))):m?I<15?r:pt(we(n,Me(T,13))):I<15?pt(we(n,Me(T,17))):r;if(ot(Se(O,d))<7){var N=Se(O,d);O=pt(we(d,Me(ot(N)>.3?ut(N):ut($n(u)),7.5)))}var F=ut(Se(O,n)),H=pt(we(n,Me(F,Math.max(24,ot(Se(O,n))+4))));if(ot(Se(H,v))<7){var q=ut(Se(v,H));v=pt(we(v,Me(ot(q)?q:h,7))),ot(Se(H,v))<7&&(v=pt(Se(H,Me(h,8*l))))}P&&ot(Se(P,O))<4&&(P=null);var Q=ph(ca("mb"+e+":"+(i.q||0)+":"+(i.c||"")+":"+i.x+":"+i.y)),V=11+6*Q(),me=f==="run"||f==="oop"?16.5+1.5*Q():11.5+5*Q(),le=Q()<.45,he=Q(),ge=Q()<.5?1:-1,Pe=Q()<.5,ye=ot(Se(O,d)),oe=b?Math.min(.85,.55+ye/100):Math.max(.3,Math.min(.62,.2+ye/75)),B=Math.max(.6,ot(Se(H,O))/V),W=ot(Se(v,P||d))+(P?ot(Se(P,d)):0),de=Math.max(.75,W/me),te=le&&B>.75?.16:0,_e=Math.max(g+B+te+oe,.08+de),Ue=_e-oe,Ie=Ue-B-te,Fe=_e-de,Je=ut(Se(n,H)),Ye=$n(Je),Bt=Ie+.25,lt;if(Bt>.35&&he<.5?(lt=new Fn(pt(we(H,Me(Ye,ge*Math.min(2.6,1.4+Bt))))),lt.k[0].t=-.25,lt.to(Ie,H,"io")):Bt>.35?(lt=new Fn(pt(we(H,Me(Ye,ge*.9)))),lt.k[0].t=-.25,lt.to(-.25+Bt*.45,pt(we(H,Me(Je,Math.min(1.8,.8+Bt*.8)))),"io").to(Ie,H,"io")):(lt=new Fn(H),lt.k[0].t=-.25,lt.to(Ie,H)),te){var Ut=Oe(Kt(H.x,O.x,.45),Kt(H.z,O.z,.45));lt.to(Ie+B*.45,Ut,"io").to(Ie+B*.45+te,Ut,"l").to(Ue,O,"io")}else lt.to(Ue,O,"io");lt.to(Ue+.6,pt(we(O,Me(ut(Se(O,H)),1.6))),"o");var be=P||d,_t=Fe+.25,Ke;if(_t>.3&&f==="run")Ke=new Fn(pt(we(v,Me(ut(Se(v,d)),Math.min(14,.8*me*_t))))),Ke.k[0].t=-.25,Ke.to(Fe,v,"l");else if(_t>.3){var bt=$n(ut(Se(n,v))),ze=ut(Se(be,v)),ct=bt.x*ze.x+bt.z*ze.z,z=Math.abs(ct)>.2?ct>0?1:-1:ge;Ke=new Fn(pt(we(v,Me(bt,z*Math.min(3.6,2.4*_t))))),Ke.k[0].t=-.25,Ke.to(Fe,v,"io")}else Ke=new Fn(v),Ke.k[0].t=-.25,Ke.to(Fe,v);var k=Pe?"i":"io";if(P){var ue=Fe+de*ot(Se(v,P))/Math.max(.1,W);Ke.to(ue,P,"io").to(_e,d,f==="cut"||f==="oop"?f==="oop"?"i":k:"io")}else Ke.to(_e,d,f==="run"||f==="oop"?"i":f==="cut"||f==="roll"?k:"io");var Y=[],$=[],Te=[],pe={},X=_e;Te.push({a:-.3,b:Ue,k:"drib",w:"P"});var S=b?[d.x,10.7,d.z]:{w:"S",t:_e};b&&Y.push(p==="d"?{a:_e-.38,b:_e+.42,h:1}:{a:_e-.3,b:_e+.32,h:3.1}),Te.push({a:Ue,b:_e,k:"air",p:{w:"P",t:Ue},q:S,h:b?15:4.8+ye*.04,pass:1}),w.forEach(function(ce){var ft=X,Qe=ce[0]==="d"&&p!=="d"&&(f==="drive"||f==="float")?20/(13+5*Q()):1;X+=ce[2]*Qe,Ke.to(X,ce[1],p==="d"&&!b?"l":ce[0]==="d"?"io":"o"),Te.push({a:ft,b:X,k:ce[0]==="d"?"drib":"hold",w:"S"})});var _,U,se,Z=12;if(m){if(b)Te.push({a:_e,b:_e+.04,k:"hold",w:"S"});else{var fe=we(n,Me(ut(Se(M,n)),p==="d"?1.3:2.1));i.fl.indexOf("r")>=0&&(fe=we(n,Me(la(ut(Se(M,n)),-l*1.9),2.2))),p==="d"?(Ke.to(X+.4,fe,"l"),Y.push({a:X+.02,b:X+.82,h:1}),Te.push({a:X,b:X+.4,k:"hold",w:"S"}),X+=.4):(Ke.to(X+.26,fe,"o"),Y.push({a:X-.02,b:X+.54,h:2.4}),Te.push({a:X,b:X+.24,k:"hold",w:"S"}),X+=.24)}var ve=Ke.at(X);se=X,p==="d"?(U=[Jt+(ve.x-Jt)*.35,10.9,at+(ve.z-at)*.35],Te.push({a:X,b:X+.06,k:"line",p:b?S:{w:"S",t:X,y:4.9+Fi(Y,X)+1.5},q:U}),Te.push({a:X+.06,b:X+.16,k:"line",p:U,q:[Jt,9.6,at]}),_=X+.16,pe.dunk=_):(Te.push({a:X,b:X+.3,k:"air",p:{w:"S",t:X,y:4.9+Fi(Y,X)+3.9},q:tr,h:12}),_=X+.3),$.push({a:_-.32,b:_+.18,h:1.5})}else{var ne=f==="spot"?.16:f==="run"?.06:.04;Te.push({a:X,b:X+ne+.14,k:"hold",w:"S"}),X+=ne;var K=p==="h"?1.1:p==="f"?1:1.7;Y.push({a:X,b:X+.46,h:K}),X+=.14,se=X,i.fl.indexOf("f")>=0&&Ke.to(X+.36,pt(we(Ke.at(X),Me(ut(Se(Ke.at(X),n)),1.6))),"o");var Ee=Ke.at(X),He=ot(Se(Ee,n)),ze=p==="h"?.5:p==="f"?.62:.42+He*.016;if(Z=p==="f"?13.5+He*.1:p==="h"?12.6+He*.12:11.6+He*.22,U=[Ee.x,9.2+K*.9,Ee.z],i.fl.indexOf("b")>=0){var L=[89.85,11.3,at+Math.max(-1.3,Math.min(1.3,(Ee.z-at)*.08))];Te.push({a:X,b:X+ze*.86,k:"air",p:U,q:L,h:Z}),Te.push({a:X+ze*.86,b:X+ze,k:"line",p:L,q:tr}),pe.bank=X+ze*.86}else Te.push({a:X,b:X+ze,k:"air",p:U,q:tr,h:Z,shot:1});_=X+ze,$.push({a:se+.05,b:se+.5,h:1.3})}Te.push({a:_,b:_+2.2,k:"fall",p:[Jt,9.6,at],dx:-(1.6+e%3*.6),dz:l*.7}),pe.make=_;var ae=t==="a"?i.a:i.h,ie=t==="a"?i.h:i.a,Ce=i.q>=4&&i.s<=120&&Math.abs(ae-ie)<=6||i.q>=5,Re=i.q>=4&&ae-i.p<=ie&&ae>=ie,De=p==="d"||b||Ce||Re?1:i.p===3?.45:.12,$e={p:i,i:e,left:a,cz:A,PA:lt,SC:Ke,J:Y,JD:$,B:Te,ev:pe,tP:Ue,tC:_e,tR:se,tD:Ie,tS:Fe,O,C:d,S:s,F:M,sP:H,sS:v,pre:P,kick:y,I:De,ap:Z,dur:_+.9};return $e.bp=Mv($e),$e}function Mv(i){var e=[i.sP,i.O,i.sS,i.C,i.S,i.F];i.pre&&e.push(i.pre);for(var t=Math.min.apply(null,e.map(function(v){return v.x})),n=e.map(function(v){return v.z}).concat([at-5,at+5]),s=Math.min.apply(null,n),r=Math.max.apply(null,n),o=(s+r)/2,a=10.5,A,l,c=13.5,u=0;u<6&&(A=Math.max(12,t-c),l=0,e.concat([Oe(Jt,at)]).forEach(function(v){l=Math.max(l,Math.abs(Math.atan2(v.z-o,v.x-A)))}),!(l<.72));u++)c+=3.5;l=l*1.12+.09;var h=[[90.5,13.6],[(i.S.x+Jt)/2,i.ap+.8]],f=Math.atan2(-a,t-A),p=-9;h.forEach(function(v){p=Math.max(p,Math.atan2(v[1]-a,v[0]-A))});var y=(f+p)/2,m=(p-f)/2*1.1+.03,d=Math.max(.42,Math.min(1.5,Math.min(.32/Math.tan(m),.5/Math.tan(l))));return{px:A,py:a,pz:o,tx:A+30,ty:a+30*Math.tan(y),tz:o,k:d,cy:.5}}function id(i,e){return e==="P"?i.PA:e==="S"?i.SC:e==="O"?i.OB:e==="X"?i.XA:i.SC}function wl(i,e,t){if(Array.isArray(e))return e;var n=id(i,e.w),s=n.at(e.t),r=e.y!=null?e.y:4.9+(e.w==="S"?Fi(i.J,e.t):0);return[s.x+t.x,r,s.z+t.z]}function Ps(i,e,t){t=t||vv;for(var n=i.B,s=n[0],r=0;r<n.length&&e>=n[r].a;r++)s=n[r];var o=eo((e-s.a)/(s.b-s.a||1));if(s.k==="drib"||s.k==="hold"){var a=id(i,s.w),A=a.at(e),l=s.w==="S"?Fi(i.J,e):0;if(s.k==="hold")return[A.x+t.x,4.9+l,A.z+t.z];var c=Math.abs(Math.sin(Math.PI*(e-s.a)/.34));return[A.x+t.x*1.4,.45+3.4*c,A.z+t.z*1.4]}if(s.k==="air")return yv(wl(i,s.p,t),wl(i,s.q,t),s.h,o);if(s.k==="line"){var u=wl(i,s.p,t),h=wl(i,s.q,t);return[Kt(u[0],h[0],o),Kt(u[1],h[1],o),Kt(u[2],h[2],o)]}var f=e-s.a,p=32,y=s.p[1],m=Math.sqrt(2*y/p),d,v=Math.sqrt(2*2.2/p)*2,P=Math.sqrt(2*.6/p)*2;if(f<m)d=y-.5*p*f*f;else if(f<m+v){var M=f-m;d=Math.max(0,Math.sqrt(2*p*2.2)*M-.5*p*M*M)}else if(f<m+v+P){var b=f-m-v;d=Math.max(0,Math.sqrt(2*p*.6)*b-.5*p*b*b)}else d=0;var w=eo(f/1.6);return[s.p[0]+s.dx*it(w),d+.38,s.p[2]+s.dz*it(w)]}function mh(i,e){var t=Oe(Jt,at),n=i.p.f==="d"||i.p.f==="l",s=i.SC.at(Math.max(-.25,e-(n?.34:.2))),r=i.SC.at(e),o=4.2,a=(i.i%2?1:-1)*(i.left?-1:1);!n&&e>i.tC&&(o=Kt(4.2,2.7,it((e-i.tC)/Math.max(.2,i.tR-i.tC))));var A=ut(Se(t,s)),l=we(we(s,Me(A,o)),Me($n(A),1.1*a));if(i.kick){var c=i.PA.at(e),u=Oe(Kt(r.x,c.x,.55)+1.5,Kt(r.z,c.z,.55)),h=e<i.tP?it((e-(i.tP-.85))/.6):1-it((e-i.tP)/Math.max(.25,(i.tR-i.tP)*.8));l=Oe(Kt(l.x,u.x,.85*h),Kt(l.z,u.z,.85*h))}var f=Se(l,r);return ot(f)<2.6&&(l=we(r,Me(ot(f)>.01?ut(f):$n(ut(Se(t,r))),2.6))),td(l)}function sd(i,e){var t=Oe(Jt,at),n=i.PA.at(Math.max(-.25,e-.14)),s=ut(Se(t,n)),r=we(we(n,Me(s,3.4)),Me($n(s),-1*(i.i%2?1:-1)*(i.left?-1:1)));if(e>i.tP){var o=i.SC.at(e),a=.4*it((e-i.tP)/.7);r=Oe(Kt(r.x,(n.x+o.x)/2,a),Kt(r.z,(n.z+o.z)/2,a))}var A=i.PA.at(e),l=Se(r,A);ot(l)<2.4&&(r=we(A,Me(ot(l)>.01?ut(l):Oe(1,0),2.4)));var c=i.SC.at(e),u=Se(r,c);ot(u)<2.6&&(r=we(c,Me(ot(u)>.01?ut(u):Oe(0,1),2.6)));var h=mh(i,e),f=Se(r,h);return ot(f)<3&&(r=we(h,Me(ot(f)>.01?ut(f):Oe(0,1),3))),td(r)}var nr=94-Jt,dn=i=>Oe(Math.max(1.8,Math.min(92.2,i.x)),Math.max(1.8,Math.min(48.2,i.z)));function gh(i,e,t){this.t0=i,this.dt=e,this.p=t}gh.prototype.at=function(i){let e=(i-this.t0)/this.dt,t=this.p.length;if(e<=0)return this.p[0];if(e>=t-1)return this.p[t-1];let n=Math.floor(e),s=e-n,r=this.p[n],o=this.p[n+1];return Oe(Kt(r.x,o.x,s),Kt(r.z,o.z,s))};function Sl(i,e,t,n,s,r,o){let a=.03333333333333333,A=Math.max(2,Math.ceil((e-i)/a)+1),l=[],c=t,u=Oe(0,0);for(let h=0;h<A;h++){let f=i+h*a;l.push(c);let p=n(f),y=Se(p,c),m=ot(y),d=typeof s=="function"?s(f):s,v=m>.001?Me(y,Math.min(d,m*2.4)/m):Oe(0,0),P=Se(v,u),M=ot(P),b=r*a;if(M>b&&(P=Me(P,b/M)),u=we(u,P),c=we(c,Me(u,a)),o)for(let w of o(f+a)){let g=Se(c,w),C=ot(g);C<2.6&&(c=we(w,Me(C>.001?Me(g,1/C):Oe(0,1),2.6)))}c=dn(c)}return new gh(i,a,l)}function rd(i,e,t,n,s,r,o,a){let A=.03333333333333333,l=Math.max(2,Math.ceil((e-i)/A)+1),c=t.length,u=t.map(()=>[]),h=t.slice(),f=t.map(()=>Oe(0,0));for(let p=0;p<l;p++){let y=i+p*A;for(let v=0;v<c;v++)u[v].push(h[v]);let m=n(y);for(let v=0;v<c;v++){let P=Se(m[v]||h[v],h[v]),M=ot(P),b=s[v]||16,w=M>.001?Me(P,Math.min(b,M*2.4)/M):Oe(0,0),g=Se(w,f[v]),C=ot(g),I=r*A;C>I&&(g=Me(g,I/C)),f[v]=we(f[v],g),h[v]=we(h[v],Me(f[v],A))}let d=o?o(y+A):[];for(let v=0;v<2;v++)for(let P=0;P<c;P++){for(let M=0;M<c;M++)if(M!==P){let b=Se(h[P],h[M]),w=ot(b);if(w<a){let g=Me(w>.001?Me(b,1/w):Oe(P<M?-1:1,0),(a-w)/2);h[P]=we(h[P],g),h[M]=Se(h[M],g)}}for(let M of d){let b=Se(h[P],M),w=ot(b);w<2.8&&(h[P]=we(M,Me(w>.001?Me(b,1/w):Oe(0,1),2.8)))}h[P]=dn(h[P])}}return u.map(p=>new gh(i,A,p))}function bl(i,e,t){let n=i.map(s=>Oe(s.x,s.z));for(let s=0;s<12;s++)for(let r=0;r<n.length;r++){for(let[o,a]of e){let A=Se(n[r],o),l=ot(A);l<a&&(n[r]=we(o,Me(l>.001?Me(A,1/l):Oe(1,0),a)))}for(let o=0;o<n.length;o++)if(o!==r){let a=Se(n[r],n[o]),A=ot(a);if(A<t){let l=Me(A>.001?Me(a,1/A):Oe(0,1),(t-A)/2);n[r]=we(n[r],l),n[o]=Se(n[o],l)}}n[r]=dn(n[r])}return n}function od(i,e,t){let n=Oe(Jt,at),s=Oe(nr,at),r=to(i.x,i.y),o=ot(Se(r,n)),a=i.q>=3,A=a?-1:1,l=ph(ca("mb2:"+e+":"+(i.q||0)+":"+i.s+":"+i.x+":"+i.y+":"+(i.id||""))),c=l()<.5?1:-1,u=Math.abs(r.z-at)>.6?r.z>at?1:-1:c,h=o>4?ut(Se(r,n)):ut(Oe(-1,u*.75)),f=$n(h),p=i.m,y=i.f,m=i.fl||"",d=y==="d"||y==="l",v=i.tr,P=!!i.pa,M=P&&(!!i.oop||p==="oop"),b=r.x>Jt-12&&Math.abs(r.z-at)>17,w=b?Oe(-1,0):h,g=16+2.5*l(),C=19+2.5*l(),I=r,T,O=[];d?M?(I=we(n,Me(h,2.3)),T=I):(I=y==="d"?we(n,Me(h,5.2)):o<2.6?we(n,Me(h,2.4)):r,T=pt(we(I,Me(h,6.5))),O=[["h",I,y==="d"?Math.max(.3,ot(Se(T,I))/15):.24]]):p==="step"?(T=pt(we(r,Me(w,1))),O=[["d",pt(Se(r,Me(w,1.6))),.3],["h",r,.24]]):p==="turn"?(T=r,O=[["h",r,.32],["h",r,.22]]):p==="fade"||p==="post"?(T=r,O=[["h",pt(we(r,Me(f,.8*c))),.18],["h",r,.18]]):y==="f"||y==="h"||p==="float"?(T=pt(we(r,Me(h,7.5))),O=[["d",r,.4]]):p==="spot"&&P?T=r:(T=pt(we(r,Me(w,P?5.5:4.5))),O=[["d",r,P?.42:.32],["h",r,.1]]);let N=[],F=[],H=[],q={},Q,V,me=null,le=null,he,ge,Pe,ye=null,oe=null,B,W=null,de=P?"P":"S",te=null,_e=null,Ue=null,Ie=null,Fe=null,Je=0,Ye=-.25,Bt=null,lt=!1,Ut=!v&&r.x<46;if(Ut){let X=r.z>at?1:-1;if(T=dn(Oe(r.x-5,r.z-X*1.5)),O=[["d",r,.36],["h",r,.1]],P)te=dn(Oe(Math.max(6,r.x-21),at-X*(6+5*l()))),Je=ot(Se(T,te)),he=.2,ge=he+Math.max(.35,Math.min(.62,Je/45)),Pe=-.25,lt=!0,Q=new Fn(dn(we(te,Oe(-1.5,X*.8)))),Q.k[0].t=-.25,Q.to(he,te,"io").to(he+.6,dn(we(te,Oe(2,0))),"o"),V=new Fn(dn(we(T,Oe(-7,X*3)))),V.k[0].t=-.25,V.to(ge,T,"i"),N.push({a:-.3,b:he,k:"hold",w:"P"}),N.push({a:he,b:ge,k:"air",p:{w:"P",t:he},q:{w:"S",t:ge},h:5.2,pass:1});else{let S=dn(Oe(r.x-17,r.z-X*2));V=new Fn(S),V.k[0].t=-.25,ge=-.25+ot(Se(T,S))/15,V.to(ge,T,"l"),he=ge,Pe=-.25,Q=V,N.push({a:-.3,b:ge,k:"drib",w:"S"})}}else if(v){let X=v.k==="st",S=l()<.5?1:-1;W=v.r||de,W==="P"&&!P&&(W="S");let _=Math.abs(T.z-at)>3?T.z>at?1:-1:-S,U,se=null,Z=X&&v.tk==="pass";X?(U=v.g?dn(Oe(Math.min(46,nr+Math.max(2,v.g[1])),50-v.g[0])):Oe(27+8*l(),at+S*(4+9*l())),Z?(B=-1.2,ye=-.3,se=ye-.34,oe=-.1):(B=-1.25,ye=-.3,oe=-.02)):(U=Oe(nr+3.5+3*l(),at+S*(2+4*l())),B=-.6,ye=B,oe=-.18),Ue=X?dn(we(U,Z?Oe(2.8,S*.6):we(Me(ut(Se(s,U)),2.2),Oe(.6,S*1.8)))):U;let fe=dn(X?Oe(U.x+7+5*l(),at-S*(8+6*l())):Oe(nr+15+4*l(),at-S*(9+5*l()))),ve=dn(X?Oe(U.x+4+6*l(),at+_*(9+7*l())):Oe(nr+10+6*l(),at+_*(10+6*l()))),[ne,K]=bl([fe,ve],[[U,10],[s,6]],10),Ee=ye+.22,He=g+2,L=null;X&&(L=dn(Z?Oe(Math.min(46,U.x+9),Kt(U.z,at,.6)+(l()-.5)*6):we(U,Oe(7.5,-S*2)))),Z&&ot(Se(L,U))<8&&(L=dn(we(U,Me(ut(Se(L,U)),8))));let ae=Z?ut(Se(U,L)):null,ie=Z?$n(ae):null,Ce=ce=>{let ft=L?Oe(Kt(L.x,U.x,it((ce-B)/(ye-B))),Kt(L.z,U.z,it((ce-B)/(ye-B)))):U;return we(ft,Me(ut(Se(s,ft)),Kt(3.4,1.6,it((ce-(ye-.3))/.3))))},Re=()=>{if(Z){let ft=dn(we(U,we(Me(ie,4.2*(l()<.5?1:-1)),Me(ae,1.2)))),Qe=new Fn(ft);return Qe.k[0].t=B-.1,Qe.to(ye-.42,dn(we(ft,Me(ae,-.6))),"io").to(ye,U,"i").to(oe,Ue,"o"),Qe}let ce=new Fn(Ce(B));return ce.k[0].t=B-.1,X?ce.to(ye-.3,Ce(ye-.3),"l").to(ye,Ce(ye),"io").to(oe,Ue,"o"):ce.to(oe,U,"l"),ce},De=null,$e=null;if(W!==de){De=oe+.24;let ce=de==="P"?ne:K;_e=dn(Oe(Math.max(ce.x,Ue.x+13),Kt(ce.z,at,.35)));let ft=(De+.45-Ee)*C;ot(Se(_e,ce))>ft&&(_e=we(ce,Me(ut(Se(_e,ce)),ft))),$e=De+Math.max(.34,Math.min(.6,ot(Se(_e,Ue))/42)),Pe=$e}else _e=Ue,Pe=oe;if(de==="P"){te=M?pt(Oe(Jt-24-4*l(),at-_*(5+5*l()))):d?pt(Oe(Jt-21-4*l(),at-_*(2+4*l()))):pt(Oe(Math.min(Jt-20,T.x-7),at-_*(4+6*l()))),ot(Se(te,T))<8&&(te=pt(we(T,Me(ut(Se(te,T)),8)))),Je=ot(Se(te,T));let ce=M?Math.min(.85,.55+Je/100):Math.max(.3,Math.min(.62,.2+Je/75)),ft=W==="S"?Ue:K,Qe=W==="S"?De+.12:Ee,ke=dn(Oe(Math.max(ft.x+6,T.x-(M?20:16)),at+_*(M?13:15))),Et=ot(Se(ke,ft)),jt=ot(Se(T,ke)),In=(Et+jt)/C,Ci=ot(Se(te,_e))/He;Qe+In>Pe+Ci+ce&&(Ci=Math.min(ot(Se(te,_e))/9,Qe+In-ce-Pe)),he=Pe+Ci,ge=he+ce;let Un=Math.max(Qe,ge-In),mi=W==="S"?null:K;V=W==="S"?Re():new Fn(mi),W!=="S"?(V.k[0].t=B-.1,V.to(Un,K,"io")):V.to(Math.max(oe+.1,Un),Ue,"l");let ar=Un+(ge-Un)*Et/(Et+jt);V.to(ar,ke,"i").to(ge,T,M?"i":"l"),W==="P"?Q=Re():(Q=new Fn(ne),Q.k[0].t=B-.1,Q.to(Ee,ne,"io").to(Pe,_e,"io")),Q.to(he,te,"l").to(he+.6,pt(we(te,Me(ut(Se(te,_e)),1.6))),"o"),Ye=Un}else{V=W==="S"?Re():new Fn(K),W!=="S"&&(V.k[0].t=B-.1,V.to(Ee,K,"io").to(Pe,_e,"io"));let ce=dn(Oe(Kt(_e.x,T.x,.5),Kt(_e.z,T.z,.8)));ge=Pe+(ot(Se(ce,_e))+ot(Se(T,ce)))/He,V.to(Kt(Pe,ge,ot(Se(ce,_e))/Math.max(.1,ot(Se(ce,_e))+ot(Se(T,ce)))),ce,"l").to(ge,T,"l"),he=ge,Q=V,Ye=Pe}W==="X"&&(le={pre:Re(),tEnd:De+.2}),Z?(N.push({a:B-.1,b:se,k:"drib",w:"O"}),N.push({a:se,b:ye,k:"air",p:{w:"O",t:se},q:{w:W,t:ye},h:5.6,pass:1}),N.push({a:ye,b:oe,k:"hold",w:W})):X?(N.push({a:B-.1,b:ye,k:"drib",w:"O"}),N.push({a:ye,b:oe,k:"air",p:{w:"O",t:ye,y:2.4},q:{w:W,t:oe,y:3.4},h:3.6,poke:1})):N.push({a:B-.1,b:oe,k:"hold",w:W}),W!==de&&(N.push({a:oe,b:De,k:"hold",w:W}),N.push({a:De,b:$e,k:"air",p:{w:W,t:De},q:{w:de,t:$e},h:7,pass:1})),N.push({a:Pe,b:de==="P"?he:ge,k:"drib",w:de}),Bt={steal:X,ic:Z,tPass:se,G:U,Gc:Ue,Go:L,Ppre:ne,Spre:K,react:Ee,sG:S,sL:_,tThrow:De,tO:$e}}else{let X=p==="turn"||p==="fade"||p==="post",S=ut(we(h,Oe(-.6,0))),_=X?pt(we(r,Me(h,5.5))):d||y==="f"||y==="h"?pt(we(n,Me(S,23))):pt(we(r,we(Me(w,8),Me(f,2.4*c)))),U=Me($n(ut(Se(n,_))),X?.5:1.25);V=new Fn(we(_,Me(U,.4))),V.k[0].t=-.25;let se=-.25,Z=2+Math.floor(l()*2);for(let fe=0;fe<Z;fe++)se+=.36+.14*l(),V.to(se,we(_,Me(U,(fe%2?1:-1)*(.6+.5*l()))),"io");if(Ie=se,X)ge=se+1.2,V.to(ge,T,"io"),Fe=[-.3,ge+(p==="turn"?.3:.1)];else{let fe=we(V.at(se),Me($n(ut(Se(n,_))),c*1.6));V.to(se+.22,fe,"io"),ge=se+.22+Math.max(.3,ot(Se(T,fe))/(d?g*.95:15)),V.to(ge,T,d?"i":"io")}he=ge,Pe=-.25,Q=V,N.push({a:-.3,b:ge,k:"drib",w:"S"})}if(de==="P"&&v){let X=M?[T.x,10.7,T.z]:{w:"S",t:ge};M&&F.push(y==="d"?{a:ge-.38,b:ge+.42,h:1}:{a:ge-.3,b:ge+.32,h:3.1}),N.push({a:he,b:ge,k:"air",p:{w:"P",t:he},q:X,h:M?15:4.8+Je*.04,pass:1})}let be=ge;O.forEach(X=>{let S=be;be+=X[2],V.to(be,X[1],y==="d"&&!M?"l":X[0]==="d"?"io":"o"),N.push({a:S,b:be,k:X[0]==="d"?"drib":"hold",w:"S"})});let _t,Ke,bt,ze=12;if(d){if(M)N.push({a:ge,b:ge+.04,k:"hold",w:"S"});else{let S=we(n,Me(ut(Se(I,n)),y==="d"?1.3:2.1));m.indexOf("r")>=0&&(S=we(n,Me(ut(Oe(Se(I,n).x*Math.cos(-c*1.9)-Se(I,n).z*Math.sin(-c*1.9),Se(I,n).x*Math.sin(-c*1.9)+Se(I,n).z*Math.cos(-c*1.9))),2.2))),y==="d"?(V.to(be+.4,S,"l"),F.push({a:be+.02,b:be+.82,h:1}),N.push({a:be,b:be+.4,k:"hold",w:"S"}),be+=.4):(V.to(be+.26,S,"o"),F.push({a:be-.02,b:be+.54,h:2.4}),N.push({a:be,b:be+.24,k:"hold",w:"S"}),be+=.24)}let X=V.at(be);if(bt=be,y==="d"){Ke=[Jt+(X.x-Jt)*.35,10.9,at+(X.z-at)*.35];let S=M?[T.x,10.7,T.z]:null;N.push({a:be,b:be+.06,k:"line",p:M?S:{w:"S",t:be,y:4.9+Fi(F,be)+1.5},q:Ke}),N.push({a:be+.06,b:be+.16,k:"line",p:Ke,q:[Jt,9.6,at]}),_t=be+.16,q.dunk=_t}else N.push({a:be,b:be+.3,k:"air",p:{w:"S",t:be,y:4.9+Fi(F,be)+3.9},q:tr,h:12}),_t=be+.3;H.push({a:_t-.32,b:_t+.18,h:1.5})}else{let X=p==="spot"?.16:.05;N.push({a:be,b:be+X+.14,k:"hold",w:"S"}),be+=X;let S=y==="h"?1.1:y==="f"?1:1.7;F.push({a:be,b:be+.46,h:S}),be+=.14,bt=be,m.indexOf("f")>=0&&V.to(be+.36,pt(we(V.at(be),Me(ut(Se(V.at(be),n)),1.6))),"o");let _=V.at(be),U=ot(Se(_,n)),se=y==="h"?.5:y==="f"?.62:.42+U*.016;if(ze=y==="f"?13.5+U*.1:y==="h"?12.6+U*.12:11.6+U*.22,Ke=[_.x,9.2+S*.9,_.z],m.indexOf("b")>=0){let Z=[89.85,11.3,at+Math.max(-1.3,Math.min(1.3,(_.z-at)*.08))];N.push({a:be,b:be+se*.86,k:"air",p:Ke,q:Z,h:ze}),N.push({a:be+se*.86,b:be+se,k:"line",p:Z,q:tr}),q.bank=be+se*.86}else N.push({a:be,b:be+se,k:"air",p:Ke,q:tr,h:ze,shot:1});_t=be+se,H.push({a:bt+.05,b:bt+.5,h:1.3})}N.push({a:_t,b:_t+2.2,k:"fall",p:[Jt,9.6,at],dx:-(1.6+e%3*.6),dz:c*.7}),q.make=_t;let ct=t==="a"?i.a:i.h,z=t==="a"?i.h:i.a,k=i.q>=4&&i.s<=120&&Math.abs(ct-z)<=6||i.q>=5,ue=i.q>=4&&ct-i.p<=z&&ct>=z,Y=y==="d"||M||k||ue||i.bz?1:i.p===3?.6:.35,$=_t+.9,Te=v?B-.05:-.25,pe={p:i,i:e,left:a,cz:A,PA:Q,SC:V,J:F,JD:H,B:N,ev:q,tP:he,tC:ge,tR:bt,tD:v?Pe:Ut?-.3:Ie,tS:Ye,O:te||T,C:T,S:r,F:I,sP:_e||T,sS:V.at(Te),pre:null,kick:!1,pHold:lt,heave:Ut,I:Y,ap:ze,dur:$,t0:Te,tH:Pe,tSt:ye,tG:oe,H0:W,CH:de,solo:!P,tr:!!v,tAt:Ie,bk:Fe,v2:1,lob:M};if(v){let X=Bt,S=$+.3,_=fe=>{for(let ve of N)if(fe>=ve.a&&fe<ve.b&&(ve.k==="drib"||ve.k==="hold"))return no(pe,ve.w).at(fe);return V.at(fe)};if(le){let fe=le.pre,ve=le.tEnd,ne=Sl(ve,S,fe.at(ve),K=>{let Ee=_(K);return dn(Oe(Ee.x-13,Kt(Ee.z,at,.5)+X.sG*6))},15.5,22,K=>[V.at(K),Q.at(K)]);pe.XA={at:K=>K<=ve?fe.at(K):ne.at(K)}}if(X.steal){let fe=new Fn(X.ic?dn(we(X.Go,Oe(3.5,0))):X.Go);fe.k[0].t=B-.1,X.ic?fe.to(X.tPass,X.Go,"io"):fe.to(ye,X.G,"l");let ve=fe.at(ye),ne=Sl(ye,S,ve,K=>K<ye+.4?ve:we(_(K-.25),Me(ut(Se(n,_(K-.25))),2.8)),17.5,24,K=>[V.at(K),Q.at(K),...pe.XA?[pe.XA.at(K)]:[]]);pe.OB={at:K=>K<=ye?fe.at(K):ne.at(K)}}let U=dn(we(W==="S"?we(X.G,Oe(5,X.sL*9)):X.Spre,Me(ut(Se(W==="S"?we(X.G,Oe(5,X.sL*9)):X.Spre,s)),3.4)));X.ds0=U;let se=fe=>{if(fe<X.react+.12)return U;let ve=V.at(fe),ne=ot(Se(n,ve));return we(ve,Me(ut(Se(n,ve)),Math.min(4.6,Math.max(2.4,ne*.22))))},Z=fe=>{let ve=[Q.at(fe)];return pe.OB&&ve.push(pe.OB.at(fe)),pe.XA&&ve.push(pe.XA.at(fe)),ve};if(pe.DS=Sl(B-.1,S,U,se,fe=>fe<bt-.2?18.5:12,26,fe=>[V.at(fe),...Z(fe)]),P){let fe=dn(we(X.Ppre,Me(ut(Se(X.Ppre,s)),3.4))),ve=ne=>{if(ne<X.react+.18)return fe;let K=Q.at(ne),Ee=we(K,Me(ut(Se(n,K)),3.4));return ne>he&&(Ee=Oe(Kt(Ee.x,(K.x+V.at(ne).x)/2,.4),Kt(Ee.z,(K.z+V.at(ne).z)/2,.4))),Ee};pe.DPt=Sl(B-.1,S,fe,ve,17.5,24,ne=>[Q.at(ne),V.at(ne),pe.DS.at(ne),...pe.OB?[pe.OB.at(ne)]:[],...pe.XA?[pe.XA.at(ne)]:[]]),X.dp0=fe}ot(Se(pe.DS.at(bt),V.at(bt)))>6.5&&(pe.JD=[]),pe.X=X}return pe}function no(i,e){return e==="P"?i.PA:e==="S"?i.SC:e==="O"?i.OB:e==="X"?i.XA:i.SC}var El=null;function bv(){return El||(El={uarm:new Qi(.165,.84,4,12),farm:new Qi(.14,.8,4,12),hand:new ii(.155,12,10),thigh:new Qi(.25,1.05,4,14),shin:new Qi(.19,1.1,4,12),torso:new Qi(.5,.78,6,18),shorts:new ui(.6,.66,.78,18),sleeve:new ui(.33,.37,.8,14),head:new ii(.355,22,18),neck:new Qi(.15,.22,3,10),shoe:new An(.44,.27,.98),sock:new ui(.2,.19,.42,12),num:new Rn(.66,.66)},El)}function Ev(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d");s.font="900 "+(String(i).length>1?86:100)+"px Figtree, Arial Black, Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",s.lineWidth=10,s.strokeStyle=t,s.strokeText(String(i),64,70),s.fillStyle=e,s.fillText(String(i),64,70);let r=new ni(n);return r.colorSpace=pn,r.anisotropy=4,r}function Ki(i,e,t,n){let s=new Sn;return s.position.set(e,t,n),i.add(s),s}function ri(i,e,t,n,s,r,o,a,A){let l=new At(e,t);return l.position.set(n||0,s||0,r||0),o&&l.scale.set(o,a,A),l.castShadow=!0,i.add(l),l}function ad(i){let e=bv(),t=new nn({color:i.skin||"#8d5a3b",roughness:.62,metalness:0}),n=new nn({color:i.jersey,roughness:.78,metalness:0}),s=i.suit?n:t,r=new nn({color:i.suit?"#14161b":"#f2f2f2",roughness:.9}),o=new nn({color:i.shoe||"#151515",roughness:.55}),a=new Pn,A=Ki(a,0,3.3,0);ri(A,e.shorts,n,0,-.1,0,1,1,.74);let l=Ki(A,0,.2,0);if(ri(l,e.torso,n,0,.92,0,1.28,1,.76),i.num!==void 0&&i.num!==""){let p=new nn({map:Ev(i.num,i.numFill||"#ffffff",i.numEdge||"#111"),transparent:!0,alphaTest:.45,roughness:.8}),y=ri(l,e.num,p,0,1.1,.4);y.castShadow=!1;let m=ri(l,e.num,p,0,1.15,-.4);m.rotation.y=Math.PI,m.castShadow=!1}let c=Ki(l,0,1.84,0);ri(c,e.neck,t,0,.12,0);let u=Ki(c,0,.5,.02);ri(u,e.head,t,0,0,0,.92,1.06,1);let h={};for(let p of[1,-1]){let y=Ki(l,.74*p,1.68,0);ri(y,e.uarm,s,0,-.56,0);let m=Ki(y,0,-1.12,0);ri(m,e.farm,s,0,-.52,0);let d=Ki(m,0,-1.08,0);ri(d,e.hand,t,0,-.05,.02,.9,1.15,.75),h[p>0?"L":"R"]={sh:y,el:m,hd:d}}let f={};for(let p of[1,-1]){let y=Ki(A,.33*p,-.06,0);ri(y,e.sleeve,n,0,-.36,0),ri(y,e.thigh,s,0,-.78,0);let m=Ki(y,0,-1.55,0);ri(m,e.shin,s,0,-.72,0),ri(m,e.sock,r,0,-1.15,0);let d=Ki(m,0,-1.43,0);ri(d,e.shoe,o,0,-.09,.2),f[p>0?"L":"R"]={hp:y,kn:m,an:d}}return{root:a,pelvis:A,spine:l,neck:c,head:u,arms:h,legs:f,yaw:0,mats:{skin:t,cloth:n}}}var xh=["spX","spZ","nkX","lsX","lsZ","leX","rsX","rsZ","reX","lhX","lhZ","lkX","rhX","rhZ","rkX","laX","raX","dy"];function bi(i){let e=new Float32Array(xh.length);return xh.forEach((t,n)=>{e[n]=i[t]||0}),e}var Qt={stand:bi({spX:.04,lsX:.06,lsZ:.14,leX:-.28,rsX:.06,rsZ:-.14,reX:-.28,lhX:-.06,lkX:.12,rhX:-.06,rkX:.12,laX:-.06,raX:-.06}),defend:bi({spX:.42,nkX:-.3,lsX:-.5,lsZ:1,leX:-.5,rsX:-.5,rsZ:-1,reX:-.5,lhX:-.75,lhZ:.18,lkX:1.15,rhX:-.75,rhZ:-.18,rkX:1.15,laX:-.42,raX:-.42,dy:-.62}),hold:bi({spX:.12,lsX:-.95,lsZ:.22,leX:-1.45,rsX:-.95,rsZ:-.22,reX:-1.45,lhX:-.25,lkX:.45,rhX:-.25,rkX:.45,laX:-.2,raX:-.2,dy:-.22}),setShot:bi({spX:-.02,nkX:-.18,lsX:-2.25,lsZ:.28,leX:-1.55,rsX:-2.45,rsZ:-.1,reX:-1.95,lhX:-.45,lkX:.75,rhX:-.45,rkX:.75,laX:-.3,raX:-.3,dy:-.38}),release:bi({spX:-.06,nkX:-.25,lsX:-2.55,lsZ:.25,leX:-.75,rsX:-2.85,rsZ:-.05,reX:-.12,lhX:-.05,lkX:.1,rhX:-.05,rkX:.1,laX:.55,raX:.55}),layup:bi({spX:-.08,nkX:-.3,lsX:-.9,lsZ:.35,leX:-1,rsX:-2.95,rsZ:-.12,reX:-.2,lhX:-1.35,lkX:1.65,rhX:.12,rkX:.22,laX:-.3,raX:.6}),dunk:bi({spX:.1,nkX:-.25,lsX:-2.7,lsZ:.2,leX:-.45,rsX:-2.9,rsZ:-.18,reX:-.35,lhX:-.65,lkX:1.35,rhX:-.45,rkX:1.1,laX:.4,raX:.4}),slam:bi({spX:.35,nkX:.1,lsX:-1.6,lsZ:.3,leX:-.25,rsX:-1.7,rsZ:-.25,reX:-.2,lhX:-.85,lkX:1.5,rhX:-.7,rkX:1.35,laX:.4,raX:.4}),pass:bi({spX:.18,lsX:-1.45,lsZ:.12,leX:-.18,rsX:-1.45,rsZ:-.12,reX:-.18,lhX:-.55,lkX:.35,rhX:.25,rkX:.4,laX:-.25,raX:.25,dy:-.12}),contest:bi({spX:-.05,nkX:-.3,lsX:-.6,lsZ:.7,leX:-.4,rsX:-3,rsZ:-.1,reX:-.08,lhX:-.15,lkX:.3,rhX:-.15,rkX:.3,laX:.5,raX:.5}),reach:bi({spX:.55,nkX:-.4,lsX:-.45,lsZ:.85,leX:-.6,rsX:-1.4,rsZ:-.2,reX:-.08,lhX:-.95,lhZ:.12,lkX:1.1,rhX:.15,rhZ:-.1,rkX:.55,laX:-.3,raX:.2,dy:-.55}),celebrate:bi({spX:-.1,nkX:-.35,lsX:-.35,lsZ:.55,leX:-2.1,rsX:-2.9,rsZ:-.35,reX:-.6,lhX:-.08,lkX:.12,rhX:-.08,rkX:.12})};function Rs(i){let e=new Float32Array(xh.length),t=0;for(let[n,s]of i)if(!(s<=0)){t+=s;for(let r=0;r<e.length;r++)e[r]+=n[r]*s}if(t>0)for(let n=0;n<e.length;n++)e[n]/=t;return e}function Hn(i,e,t,n){let s=t||{a:0,ph:0},r=s.a,o=Math.sin(s.ph),a=Math.cos(s.ph),A=.78*r,l=c=>r*(.28+1.05*Math.max(0,c));if(i.spine.rotation.set(e[0]+.2*r,0,e[1]),i.neck.rotation.set(e[2]-.12*r,0,0),i.arms.L.sh.rotation.set(e[3]+.62*r*o,0,e[4]+.08*r),i.arms.L.el.rotation.set(e[5]-.95*r,0,0),i.arms.R.sh.rotation.set(e[6]-.62*r*o,0,e[7]-.08*r),i.arms.R.el.rotation.set(e[8]-.95*r,0,0),i.legs.L.hp.rotation.set(e[9]-A*o,0,e[10]),i.legs.L.kn.rotation.set(e[11]+l(-a),0,0),i.legs.R.hp.rotation.set(e[12]+A*o,0,e[13]),i.legs.R.kn.rotation.set(e[14]+l(a),0,0),i.legs.L.an.rotation.set(e[15]-.25*r*Math.max(0,o),0,0),i.legs.R.an.rotation.set(e[16]-.25*r*Math.max(0,-o),0,0),i.pelvis.position.y=3.3+e[17]+.13*r*Math.abs(a)-.06*r,n){let c=n.bp;i.arms.R.sh.rotation.set(-.5+.18*c,0,-.28),i.arms.R.el.rotation.set(-.95+.55*c,0,0),i.arms.L.sh.rotation.set(-.55,0,.42),i.arms.L.el.rotation.set(-.95,0,0)}}var Ad=.3,ld=["pelvis","spine","neck","head","shL","elL","hdL","shR","elR","hdR","hpL","knL","anL","hpR","knR","anR"],Cl=Object.fromEntries(ld.map((i,e)=>[i,e])),us=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function vh(i,e,t,n,s,r,o,a){let A=document.createElement("canvas");A.width=n,A.height=s;let l=A.getContext("2d");l.font=(o||900)+" "+r+"px Figtree, Arial Black, Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.lineJoin="round";let c=r;if(a){let h=l.measureText(i).width+(t?c*.16:0),f=Math.min(1,n*.95/h);l.translate(n/2,0),l.scale(f,1),l.translate(-n/2,0)}else for(;l.measureText(i).width>n*.94&&c>8;)c-=2,l.font=(o||900)+" "+c+"px Figtree, Arial Black, Arial, sans-serif";t&&(l.lineWidth=Math.max(4,c*(a?.16:.1)),l.strokeStyle=t,l.strokeText(i,n/2,s/2+c*.05)),l.fillStyle=e,l.fillText(i,n/2,s/2+c*.05);let u=new ni(A);return u.colorSpace=pn,u.anisotropy=8,u}function Cv(){return{pos:[],col:[],rg:[],si:[],sw:[],idx:[],n:0}}function Tv(i){let e=Math.abs(i.z)>.9?new R(1,0,0):new R(0,0,1),t=new R().crossVectors(i,e).normalize(),n=new R().crossVectors(t,i).normalize();return(t.x<0||Math.abs(t.x)<1e-6&&t.z<0)&&(t.negate(),n.negate()),{u:t,v:n}}function Dn(i,e,t,n,s,r){let o=i.n;for(let f=0;f<e.length;f++){let p=e[f],y=e[Math.min(f+1,e.length-1)],m=e[Math.max(f-1,0)],d=new R().subVectors(y.c,m.c).normalize(),v=s?{u:s,v:r}:Tv(d),P=p.w.slice().sort((b,w)=>w[1]-b[1]).slice(0,4),M=0;for(let b of P)M+=b[1];for(let b=0;b<t;b++){let w=b/t*Math.PI*2,g=Math.cos(w)*p.a,C=Math.sin(w)*p.b;i.pos.push(p.c.x+v.u.x*g+v.v.x*C,p.c.y+v.u.y*g+v.v.y*C,p.c.z+v.u.z*g+v.v.z*C),i.col.push(n.r,n.g,n.b),i.rg.push(n.rough==null?.62:n.rough);for(let I=0;I<4;I++)i.si.push(P[I]?Cl[P[I][0]]:0),i.sw.push(P[I]?P[I][1]/M:0)}}for(let f=0;f<e.length-1;f++)for(let p=0;p<t;p++){let y=o+f*t+p,m=o+f*t+(p+1)%t,d=y+t,v=m+t;i.idx.push(y,d,m,m,d,v)}let a=(f,p)=>{let y=e[f],m=o+e.length*t+(p?1:0);return{R:y,ci:m}},A=a(0,!1),l=a(e.length-1,!0);for(let[f,p]of[[A,0],[l,e.length-1]]){i.pos.push(f.R.c.x,f.R.c.y,f.R.c.z),i.col.push(n.r,n.g,n.b),i.rg.push(n.rough==null?.62:n.rough);let y=f.R.w.slice().sort((d,v)=>v[1]-d[1]).slice(0,4),m=0;for(let d of y)m+=d[1];for(let d=0;d<4;d++)i.si.push(y[d]?Cl[y[d][0]]:0),i.sw.push(y[d]?y[d][1]/m:0)}let c=o+e.length*t,u=c+1,h=o+(e.length-1)*t;for(let f=0;f<t;f++)i.idx.push(c,o+f,o+(f+1)%t),i.idx.push(u,h+(f+1)%t,h+f);i.n=o+e.length*t+2}function Ei(i,e,t,n,s,r,o,a,A,l,c,u){let h=[],f=Math.cos(u||0),p=Math.sin(u||0),y=new R(0,f,p),m=new R(1,0,0),d=new R(0,-p,f);for(let v=0;v<=A;v++){let P=l+(c-l)*(v/A),M=Math.sin(P)*n,b=Math.max(.02,Math.cos(P));h.push({c:e.clone().addScaledVector(y,M),a:t*b,b:s*b,w:r})}Dn(i,h,a,o,m,d)}function _h(i){let e=new Pn,t={},n=(B,W,de,te,_e)=>{let Ue=new Nr;return Ue.name=B,Ue.position.set(de,te,_e),(W||e).add(Ue),t[B]=Ue,Ue},s=n("pelvis",null,0,3.3,0),r=n("spine",s,0,.2,0),o=n("neck",r,0,1.84,0),a=n("head",o,0,.5,.02),A={},l={};for(let[B,W]of[[1,"L"],[-1,"R"]]){let de=n("sh"+W,r,.74*B,1.68,0),te=n("el"+W,de,0,-1.12,0),_e=n("hd"+W,te,0,-1.08,0);de.rotation.z=Ad*B,A[W]={sh:de,el:te,hd:_e};let Ue=n("hp"+W,s,.33*B,-.06,0),Ie=n("kn"+W,Ue,0,-1.55,0),Fe=n("an"+W,Ie,0,-1.43,0);l[W]={hp:Ue,kn:Ie,an:Fe}}e.updateMatrixWorld(!0);let c=B=>t[B].getWorldPosition(new R),u=B=>new ht(B),h=u(i.skin||"#8d5a3b"),f=u(i.jersey),p=u(i.trim||i.numFill||"#ffffff"),y=u(i.shorts||i.jersey),m=u(i.sock||"#f1f1f1"),d=u(i.shoe||"#141414"),v=i.pants?u(i.pants):null,P=u(i.sole||"#e9e9e9"),M=i.hair===""?h.clone().multiplyScalar(.9):u(i.hair||"#17120e");h.rough=.5,f.rough=.82,p.rough=.72,y.rough=.42,m.rough=.9,d.rough=.36,P.rough=.6,M.rough=.92,v&&(v.rough=.7);let b=Cv(),w=[[3,.62,.45],[3.3,.612,.43],[3.65,.588,.402],[4.05,.602,.406],[4.5,.665,.42],[4.85,.71,.41],[5.08,.67,.37],[5.22,.56,.315],[5.3,.37,.255]],g=B=>{for(let W=1;W<w.length;W++)if(B<=w[W][0]){let de=(B-w[W-1][0])/(w[W][0]-w[W-1][0]);return w[W-1][1]+(w[W][1]-w[W-1][1])*de}return w[w.length-1][1]},C=B=>{let W=us(3.35,3.85,B);return[["pelvis",1-W],["spine",W]]};Dn(b,w.map(([B,W,de])=>({c:new R(0,B,0),a:W,b:de,w:C(B)})),28,f,new R(1,0,0),new R(0,0,1));for(let B of[1,-1])Dn(b,[3.45,3.8,4.15,4.5,4.78].map(W=>({c:new R(B*(g(W)+.005),W,0),a:.01,b:.05,w:C(W)})),6,p,new R(1,0,0),new R(0,0,1));Dn(b,[[5.24,.33,.245],[5.33,.255,.215]].map(([B,W,de])=>({c:new R(0,B,.01),a:W,b:de,w:[["spine",1]]})),20,p,new R(1,0,0),new R(0,0,1)),Dn(b,[[5.25,.21,.19,0],[5.45,.19,.175,.3],[5.66,.175,.17,.75],[5.8,.16,.16,1]].map(([B,W,de,te])=>({c:new R(0,B,.02),a:W,b:de,w:[["spine",(1-te)*.6],["neck",.4+(1-te)*0+te*.3],["head",te*.3]]})),16,h,new R(1,0,0),new R(0,0,1));let I=c("head").add(new R(0,.13,0));Ei(b,I,.29,.37,.335,[["head",1]],h,22,14,-Math.PI/2,Math.PI/2,0);let T=i.hs||"s",O=[["head",1]],N=i.hp,F=i.bd,H=.58,q=0;for(let B of String(i.name||"")+String(i.num||""))q=q*31+B.charCodeAt(0)>>>0;let Q=()=>(q=q*1664525+1013904223>>>0,q/4294967296),V=(B,W)=>{for(let de=B;de<b.n;de++){let te=1+(Q()-.5)*W;b.col[de*3]*=te,b.col[de*3+1]*=te,b.col[de*3+2]*=te}};if(N&&T!=="b"){let B=Math.min(.5,N[0]*H),W=Math.min(.3,N[1]*H/2),de=(N[2]||0)*H,te=T==="c"||T==="a"||B>.14||W>.1,_e=.29,Ue=.37,Ie=.335,Fe=Math.PI/180,Je=Math.min(1,W/.2),Ye=[[0,31],[45,25],[75,14-22*Je],[95,12-26*Je],[120,-7-16*Je],[150,-22-8*Je],[180,-29-4*Je]],Bt=k=>{let ue=Math.min(180,Math.abs(k)/Fe);for(let Y=1;Y<Ye.length;Y++)if(ue<=Ye[Y][0]){let $=(ue-Ye[Y-1][0])/(Ye[Y][0]-Ye[Y-1][0]);return(Ye[Y-1][1]+(Ye[Y][1]-Ye[Y-1][1])*$*$*(3-2*$))*Fe}return Ye[Ye.length-1][1]*Fe},lt=(k,ue,Y)=>{let $=Math.max(0,Math.min(1,(Y-k)/(ue-k)));return $*$*(3-2*$)},Ut=te?.03:.02,be=Q()*6.28,_t=Q()*6.28,Ke=Q()*6.28,bt=te?Math.min(.03,.01+.07*(B+W)):.004,ze=(k,ue)=>{let Y=Bt(ue),$=lt(Y-.05,Y+.05,k),Te=lt(Y-.02,Y+.3,k),pe=1-lt(.95,1.45,k),X=B*lt(-.15,1.3,k),S=W*Math.pow(Math.abs(Math.sin(ue)),.8)*Math.max(0,Math.cos(k-.3))*pe,_=W*.85*Math.max(0,-Math.cos(ue))*Math.max(0,Math.cos(k-.2))*pe,U=bt*Math.cos(k)*(Math.sin(9*k+be)*Math.sin(7*ue+_t)+.5*Math.sin(17*k+13*ue+Ke));return-.012*(1-$)+$*Ut+Te*(X+Math.max(S,_)+U)},ct=(k,ue)=>new R(_e*Math.cos(k)*Math.sin(ue),Ue*Math.sin(k),Ie*Math.cos(k)*Math.cos(ue)),z=(k,ue)=>new R(Math.cos(k)*Math.sin(ue)/_e,Math.sin(k)/Ue,Math.cos(k)*Math.cos(ue)/Ie).normalize();{let k=b.n,ue=24,Y=48,$=-.75,Te=te?.3:.14;for(let pe=0;pe<=ue;pe++)for(let X=0;X<=Y;X++){let S=$+(Math.PI/2-$)*pe/ue,_=-Math.PI+2*Math.PI*X/Y,U=ct(S,_).addScaledVector(z(S,_),ze(S,_));b.pos.push(I.x+U.x,I.y+U.y,I.z+U.z);let se=1+(Q()-.5)*Te;b.col.push(M.r*se,M.g*se,M.b*se),b.rg.push(M.rough),b.si.push(Cl.head,0,0,0),b.sw.push(1,0,0,0)}for(let pe=0;pe<ue;pe++)for(let X=0;X<Y;X++){let S=k+pe*(Y+1)+X,_=S+1,U=S+Y+1,se=U+1;b.idx.push(S,_,U,_,se,U)}b.n=k+(ue+1)*(Y+1)}if(de>.3){let k=[[5.3,.37,.255],[5.22,.56,.315],[5.08,.67,.37],[4.85,.71,.41]].map(([pe,X,S])=>[pe-I.y,X,S]),ue=(pe,X,S)=>1/Math.sqrt((S.x/pe)**2+(S.z/X)**2),Y=(pe,X)=>{let S=.2;if(pe>-Ue&&pe<Ue){let _=Math.asin(pe/Ue),U=Math.atan2(X.x,X.z);S=Math.max(S,ue(_e,Ie,X)*Math.cos(_)+Math.max(0,ze(_,U))*Math.cos(_))}if(pe<k[0][0]){for(let _=1;_<k.length;_++)if(pe>=k[_][0]||_===k.length-1){let U=Math.min(1,(k[_-1][0]-pe)/(k[_-1][0]-k[_][0]));S=Math.max(S,ue(k[_-1][1]+(k[_][1]-k[_-1][1])*U,k[_-1][2]+(k[_][2]-k[_-1][2])*U,X));break}}return S},$=.045-de,Te=40;for(let pe=0;pe<Te;pe++){let X=pe%2?1:-1,S=X*(55+125*(((pe>>1)+.15+Q()*.7)/(Te/2)))*Fe,_=Bt(S),U=_+.1+(1.2-_)*Math.pow(Q(),1.4)*.85,se=ct(U,S).addScaledVector(z(U,S),Math.max(0,ze(U,S))*.5),Z=new R(se.x,0,se.z).normalize(),fe=.024+Q()*.014,ve=pe%3*.022,ne=Math.max(.15,se.y-($+(Q()-.5)*.14)),K=9,Ee=[],He=Math.hypot(se.x,se.z),L=(Q()-.5)*.05;for(let Ce=0;Ce<=K;Ce++){let Re=Ce/K,De=se.y-Re*ne;Ce&&(He=Math.max(He,Y(De,Z)+fe+.012+ve));let $e=He+.03*Re*Re,ce=L*Re;Ee.push({c:I.clone().add(new R(Z.x*$e+Z.z*ce,De,Z.z*$e-Z.x*ce)),a:fe*(1-.3*Re),b:fe*(1-.3*Re),w:O})}let ae=.86+Q()*.28,ie=M.clone().multiplyScalar(ae);ie.rough=M.rough,Dn(b,Ee,5,ie)}}}else N&&T==="b"||(Ei(b,I.clone().add(new R(0,.07,-.025)),.305,.36,.35,O,M,22,7,.15,Math.PI/2,-.38),T==="a"&&Ei(b,I.clone().add(new R(0,.15,-.05)),.37,.4,.405,O,M,22,9,-.05,Math.PI/2,-.25),T==="l"&&(Ei(b,I.clone().add(new R(0,.1,-.04)),.33,.37,.37,O,M,22,8,-.2,Math.PI/2,-.3),Ei(b,I.clone().add(new R(0,-.2,-.16)),.32,.46,.22,[["head",.75],["neck",.25]],M,18,8,-Math.PI/2,Math.PI/2,.2)),T==="t"&&Ei(b,I.clone().add(new R(0,.27,-.27)),.13,.12,.13,O,M,12,6,-Math.PI/2,Math.PI/2,0));if(F){let B=i.hair?u(i.hair):u("#1d1611"),W=h.clone().lerp(B,.5);B.rough=.95,W.rough=.8;let de=Math.PI/180,te=(Fe,Je,Ye,Bt,lt,Ut,be)=>{let _t=b.n,Ke=6,bt=8;for(let ze=0;ze<=Ke;ze++)for(let ct=0;ct<=bt;ct++){let z=Ye+(Bt-Ye)*ct/bt,k=be?be(Math.abs(z)):Je,ue=(Fe+(k-Fe)*ze/Ke)*de,Y=z*de,$=Math.min(ze,Ke-ze,ct,bt-ct),Te=$===0?.35:1;b.pos.push(I.x+(.29+lt*Te)*Math.cos(ue)*Math.sin(Y),I.y+(.37+lt*Te)*Math.sin(ue),I.z+(.335+lt*Te)*Math.cos(ue)*Math.cos(Y));let pe=1+(Q()-.5)*.25,X=$===0?Ut.clone().lerp(h,lt<.01?1:.55):Ut;b.col.push(X.r*pe,X.g*pe,X.b*pe),b.rg.push(Ut.rough),b.si.push(Cl.head,0,0,0),b.sw.push(1,0,0,0)}for(let ze=0;ze<Ke;ze++)for(let ct=0;ct<bt;ct++){let z=_t+ze*(bt+1)+ct,k=z+1,ue=z+bt+1,Y=ue+1;b.idx.push(z,k,ue,k,Y,ue)}b.n=_t+(Ke+1)*(bt+1)},_e=Fe=>Fe>=.3?2:Fe>=.14?1:0,Ue=(Fe,Je)=>{let Ye=_e(Fe);Ye&&Je(Ye===2?.032:.007,Ye===2?B:W)};Ue(F[0],(Fe,Je)=>te(-24,-17,-21,21,Fe*.7,Je)),Ue(F[1],(Fe,Je)=>te(-74,-31,-24,24,Fe,Je)),Ue(F[2],(Fe,Je)=>{te(-70,-24,16,82,Fe,Je),te(-70,-24,-82,-16,Fe,Je)});let Ie=Fe=>-22+16*Math.max(0,Math.min(1,(Fe-50)/34));Ue(F[3],(Fe,Je)=>{te(-44,0,50,84,Fe*.8,Je,Ie),te(-44,0,-84,-50,Fe*.8,Je,Ie)})}if(i.hb){let B=u(i.hb);B.rough=.8,Ei(b,I.clone().add(new R(0,.11,-.01)),.318,.37,.362,O,B,22,2,.02,.3,-.32)}for(let B of[1,-1])Ei(b,I.clone().add(new R(.285*B,-.02,-.02)),.05,.1,.075,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,0);Ei(b,I.clone().add(new R(0,-.04,.325)),.055,.085,.06,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,.35);let me=u("#17110d"),le=i.hair?u(i.hair).multiplyScalar(.8):u("#241a13"),he=h.clone().multiplyScalar(.74);me.rough=.3,le.rough=.9,he.rough=.55;for(let B of[1,-1])Ei(b,I.clone().add(new R(.105*B,.045,.298)),.048,.022,.02,[["head",1]],me,8,4,-Math.PI/2,Math.PI/2,0),Ei(b,I.clone().add(new R(.11*B,.105,.302)),.062,.013,.02,[["head",1]],le,8,3,-Math.PI/2,Math.PI/2,0);Ei(b,I.clone().add(new R(0,-.165,.29)),.065,.012,.02,[["head",1]],he,8,3,-Math.PI/2,Math.PI/2,0);for(let B of["L","R"]){let W=B==="L"?1:-1,de=c("sh"+B),te=c("el"+B),_e=c("hd"+B),Ue=new R().subVectors(te,de).normalize(),Ie=new R().subVectors(_e,te).normalize(),Fe=[[-.16,.12],[-.08,.2],[.02,.235],[.25,.222],[.55,.198],[.88,.17],[1.06,.15],[1.12,.145],[1.2,.15],[1.38,.162],[1.62,.148],[1.86,.128],[2.06,.108],[2.16,.1]],Je=Fe.map(([be,_t])=>{let Ke=be<=1.12?de.clone().addScaledVector(Ue,be):te.clone().addScaledVector(Ie,be-1.12),bt=.45*(1-us(-.16,.22,be)),ze=us(.95,1.3,be),ct=.45*us(1.98,2.18,be),[z,k]=be<.3?[1.1,1]:be<.95?[.94,1.1]:be<1.25?[.95,.95]:be<1.7?[1.05,.9]:[1,.78];return{c:Ke,a:_t*z,b:_t*k,w:[["spine",bt],["sh"+B,(1-bt)*(1-ze)],["el"+B,ze*(1-ct)],["hd"+B,ct]]}});if(i.sleeve){let be=Je.findIndex((_t,Ke)=>Fe[Ke][0]>=.5);Dn(b,Je.slice(0,be+1).map(_t=>Object.assign({},_t,{a:_t.a*1.13,b:_t.b*1.13})),16,f),Dn(b,Je.slice(be),16,h)}else Dn(b,Je,16,h);let Ye=[[0,.095,.065],[.12,.12,.062],[.3,.128,.058],[.44,.112,.05],[.53,.07,.04]],Bt=new R(0,0,1);Dn(b,Ye.map(([be,_t,Ke])=>({c:_e.clone().addScaledVector(Ie,be).addScaledVector(Bt,.015),a:Ke,b:_t,w:[["hd"+B,1]]})),12,h,new R(1,0,0).applyAxisAngle(new R(0,0,1),Ad*W),new R(0,0,-1));let lt=_e.clone().addScaledVector(Ie,.1).add(new R(-.05*W,0,.09)),Ut=new R(-.25*W,-1,.55).normalize();Dn(b,[[0,.042],[.12,.045],[.24,.035]].map(([be,_t])=>({c:lt.clone().addScaledVector(Ut,be),a:_t,b:_t,w:[["hd"+B,1]]})),8,h)}for(let B of["L","R"]){let W=B==="L"?1:-1,de=c("hp"+B),te=c("kn"+B),_e=c("an"+B),Ue=new R().subVectors(te,de).normalize(),Ie=new R().subVectors(_e,te).normalize(),Fe=ze=>ze<=1.55?de.clone().addScaledVector(Ue,ze):te.clone().addScaledVector(Ie,ze-1.55),Je=ze=>{let ct=.5*(1-us(-.2,.3,ze)),z=us(1.4,1.72,ze),k=.5*us(2.8,3,ze);return[["pelvis",ct],["hp"+B,(1-ct)*(1-z)],["kn"+B,z*(1-k)],["an"+B,k]]};Dn(b,[[-.2,.2],[-.08,.29],[.1,.305],[.45,.29],[.9,.255],[1.3,.2],[1.5,.178],[1.58,.175],[1.72,.18],[1.95,.195],[2.15,.19],[2.3,.17]].map(([ze,ct])=>({c:Fe(ze).add(new R(0,0,ze>1.7&&ze<2.4?-.035:0)),a:ct*(v?1.12:ze<1.4?.97:1),b:ct*(ze<1.4?1.08:ze>1.7&&ze<2.4?1.12:1)*(v?1.12:1),w:Je(ze)})),16,v||h),Dn(b,[[2.28,.172],[2.5,.15],[2.72,.125],[2.9,.118],[3.02,.11]].map(([ze,ct])=>({c:Fe(ze),a:ct,b:ct,w:Je(ze)})),14,m);let lt=new R(0,0,1),Ut=new R(_e.x,0,_e.z),be=[[-.2,.15,.2,.36],[-.12,.19,.21,.46],[.05,.2,.2,.44],[.25,.2,.15,.3],[.45,.19,.11,.22],[.6,.15,.085,.16],[.68,.08,.06,.11]],_t=[["an"+B,1]];Dn(b,be.map(([ze,ct,z,k])=>({c:Ut.clone().addScaledVector(lt,ze).add(new R(0,k*.5+.045,0)),a:ct,b:k*.5,w:_t})),14,d,new R(1,0,0),new R(0,-1,0)),Dn(b,be.map(([ze,ct])=>({c:Ut.clone().addScaledVector(lt,ze).add(new R(0,.03,0)),a:ct*1.03,b:.03,w:_t})),14,P,new R(1,0,0),new R(0,-1,0));let Ke=[[-.18,.37],[.1,.375],[.5,.36],[.95,.345],[1.18,.34]],bt=ze=>[["pelvis",.5*(1-us(-.18,.45,ze))],["hp"+B,1-.5*(1-us(-.18,.45,ze))]];v||(Dn(b,Ke.map(([ze,ct])=>({c:Fe(ze).add(new R(.02*W,0,0)),a:ct,b:ct*1.05,w:bt(ze)})),18,y),Dn(b,[[1.17,.343],[1.26,.338]].map(([ze,ct])=>({c:Fe(ze).add(new R(.02*W,0,0)),a:ct,b:ct*1.05,w:bt(ze)})),18,p),Dn(b,Ke.slice(1).map(([ze,ct])=>({c:Fe(ze).add(new R(.02*W+W*(ct+.006),0,0)),a:.012,b:.055,w:bt(ze)})),6,p,new R(1,0,0),new R(0,0,-1)))}Dn(b,[[2.98,.66,.47],[3.2,.665,.475],[3.45,.635,.44],[3.55,.6,.41]].map(([B,W,de])=>({c:new R(0,B,0),a:W,b:de,w:[["pelvis",1]]})),28,y,new R(1,0,0),new R(0,0,1)),Dn(b,[[3.54,.606,.416],[3.62,.585,.4]].map(([B,W,de])=>({c:new R(0,B,0),a:W,b:de,w:[["pelvis",.7],["spine",.3]]})),28,p,new R(1,0,0),new R(0,0,1));let ge=new an;ge.setAttribute("position",new yt(b.pos,3)),ge.setAttribute("color",new yt(b.col,3)),ge.setAttribute("rough",new yt(b.rg,1)),ge.setAttribute("skinIndex",new _s(b.si,4)),ge.setAttribute("skinWeight",new yt(b.sw,4)),ge.setIndex(b.idx),ge.computeVertexNormals();let Pe=new nn({vertexColors:!0,roughness:.62,metalness:0});Pe.onBeforeCompile=B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
attribute float rough;
varying float vRough;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRough = rough;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying float vRough;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vRough;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
  totalEmissiveRadiance += diffuseColor.rgb * 0.55 * pow(fr, 3.0) + vec3(0.05, 0.048, 0.045) * pow(fr, 4.0); }`)};let ye=new No(ge,Pe);ye.castShadow=!0,ye.frustumCulled=!1,e.add(ye);let oe=ld.map(B=>t[B]);if(ye.bind(new Fo(oe),new Tt),i.num!==void 0&&i.num!==""){let B=new nn({map:vh(String(i.num),i.numFill||"#fff",i.numEdge||"#111",128,128,String(i.num).length>1?86:100),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),W=new Rn(.56,.56),de=new At(W,B);de.position.set(0,1.02,.438),de.rotation.x=-.06,r.add(de);let te=new At(new Rn(.66,.66),B);if(te.position.set(0,1,-.43),te.rotation.y=Math.PI,te.rotation.x=.05,r.add(te),i.team){let _e=new nn({map:vh(String(i.team).toUpperCase(),i.numFill||"#fff",i.numEdge||"#111",256,64,46,900),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),Ue=new At(new Rn(.62,.155),_e);Ue.position.set(0,1.37,.425),Ue.rotation.x=-.12,r.add(Ue)}if(i.name){let _e=new nn({map:vh(String(i.name).toUpperCase(),i.numFill||"#fff",i.numEdge||"#111",512,128,110,900,!0),transparent:!0,alphaTest:.35,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),Ue=new At(new Rn(1,.27),_e);Ue.position.set(0,1.45,-.412),Ue.rotation.y=Math.PI,Ue.rotation.x=.1,r.add(Ue)}}return i.scale&&e.scale.setScalar(i.scale),{root:e,pelvis:s,spine:r,neck:o,head:a,arms:A,legs:l,yaw:0,mats:{body:Pe},body:ye,nm:i.name||""}}var ha={fps:30,bones:["pelvis","spine","neck","head","shL","elL","shR","elR","hpL","knL","anL","hpR","knR","anR"],src:"CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), BVH: cgspeed",clips:{dribble:{n:64,loop:!0,speed:4.27,ev:{drib:[[.1,1,.467],[.967,1,1.333],[1.867,1,2.1]]},desc:"kozio\u0142 w marszu do przodu",file:"006/06_02",p:"TwAEDe3+SAD0DB7/QADgDE//OQDGDIz/KgDADM//HADHDA4ACgDMDDsA7v/bDFsA3f/sDGYA0P/5DGgAwv8HDWAAuf8GDU4Arf/8DD0Apf/1DCsAnv/0DB0Amv/zDBEAnv/2DBQAo//tDA4Arf/dDA8Avf/SDB4A1f/RDDMA7f/TDEMAAwDaDE8AEgDoDE8AIgD6DFAALwAJDUkAOwANDUMAQwAHDTcARgACDSkARgACDSEAQAABDR0ANQAADR0AIgD4DCMADgDmDC0A9v/SDEUA2f/WDGIAw//eDHYAsv/tDIYAo//9DIMAoP8XDYIApf8uDX8Ar/8zDXQAu/8vDWEAyP8sDVYA1/8lDUQA6/8YDS4AAwAQDSUAGAAEDRsANQD1DBoAUQDjDB8AbwDfDDoAhQDcDE4AmwDgDF4ArgDvDGwArQACDXEAowATDW8AjAAZDXYAaQAaDX4ANgAQDZAA/P8QDa0A2/8ODXAA0v8GDUAA3f/xDBUA/f/QDPH/",q:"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"},cross:{n:81,loop:!0,speed:3.75,ev:{drib:[[.533,1,.8],[1.133,0,1.433],[1.8,1,2.1],[2.433,1,2.667]]},desc:"nisko, szybko, zmiany r\u0119ki (crossover)",file:"006/06_13",p:"0f+zC43+8v+vC/f+//+1C0z/FAC9C5T/JQDGC8P/NwDNC+D/TwDeC/L/XQDkC/n/YADuC///VAAKDAkAQgBFDBcAKQB3DC8ADgCLDFQA8v+ZDHoA3/+BDJ8Azf80DLgAxv/wC7IAyv/AC54A0f+bC4AA5P98C2cA8v9sC1IAAgBxC1IAFQB5C1sANAB8C30AYwBnC6IAigBWC8EAogBhC9gApgBwC9UAowCKC8sAlgC1C70AggDcC60AXwD8C6AAMgAWDKYABgAeDLQA0v8GDM0AoP/MC/EAZP9tCxgBNf8RCyQBG//VChgBD/+1CvcACv+mCrwADP+yCogAD//JClQAE//iCjAALP/9CigAUP8OCy0Aff8UC0kAsP8SC3IA1v8GC4wA+v8DC6MAIAAPC5oAPAAyC3oAWABmC1QAaQCYCzAAVQC/CwIAMADxC9f/BQAoDLP/3f9ZDJ7/sv92DIb/kP99DIb/c/9oDIT/Yv89DIn/Xf8QDJT/X//yC6f/XP/eC7j/X//UC8P/f//PC8j/uf/ZC8//CADkC9b/WQADDN3/jwAgDOX/mAA8DOL/kABnDOT/hACBDOD/fgB7DNv/hABfDN7/kgAUDN7/eACwC5n/WwBuC2v/PABlC2P/JwCJC33/",q:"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"},walk:{n:66,loop:!0,speed:3.26,ev:{},desc:"marsz",file:"006/06_01",p:"8f8xDSL//v85DWD/BAA8DZH/DQA4Db3/FAAwDd7/GQAkDfX/HQAbDQcAHgAaDRIAHQAhDRUAGwAmDRYAFgAyDRUADwAxDRcACwAoDRMAAwAaDSMA9/8rDTgA9P87DVYA7v9IDWIA6v9XDW4A5f9eDWsA4f9lDWYA3v9kDWAA3v9eDVMA3/9RDUUA4v9CDTgA4/81DSkA5/8xDR4A6/8tDRQA8P8oDQwA9v8pDQ0AAQAqDRIACQAgDRQAEwANDR4AHwAUDTsAJgAcDVMAKwAdDWAANQAoDW0APAAvDW4APwAxDWsANwAvDWEALgArDVoAIwAkDVMAEwAbDUAAAgAYDTYA9/8VDSsA7v8aDR4A6/8iDR0A4P8hDRoA0/8WDRUAyf8IDREAw//4DBQAuf8HDSkAuv8XDUIAvP8lDVEAvv80DV0Au/9ADWQAvP9GDWQAxf9IDV4A0f9HDVQA4P9FDVEA8/9ADVUABwAzDVwAIAAmDW0AIgAmDUMAIgAqDSYAHgAyDRIAGwA0DQAA",q:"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"},run:{n:22,loop:!0,speed:13.14,ev:{},desc:"bieg bez pi\u0142ki",file:"102/102_10",p:"cAARDdT7QgAwDe38IgAODdb9BwDODIH+6f+UDPT+3f+HDGj/0v+dDOn/x//cDHkAyP8jDecAyf9dDSsBwv9zDUsBv/9MDU8Bv/8IDUYBu//MDBYByf/dDAwB0v8HDTEB4P9GDZ4B5v9yDTMCAABuDXgBEABtDf8AEAA+DYwAAgDjDOr/",q:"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"},jumpShot:{n:70,loop:!1,speed:3.05,ev:{release:1.367,peak:1.333,dip:.933},desc:"rzut z wyskoku",file:"124/124_05",p:"7//UDAgA1//SDAwAxf/QDAwAu//MDAcAtP/GDP3/r/+/DOz/q/+3DNP/qP+tDLf/qP+dDJv/rP+JDIL/sf9wDHH/qf9XDGf/nP89DGH/k/8jDF7/kf8LDF7/mv/8C2P/rf/3C2//x//+C4H/6v8SDJH/HwAvDKD/WgBEDKz/iQBCDLH/swAqDLP/4QADDL3/EAHUC9T/MgGdC/n/QAFVCygALQEIC10ACAHbCpAA4gD6CsIAwABtC/AApAAvDBcBiwArDTUBewArDkgBbwADDz0BZgC4DxsBWwBMEAkBSAC8EAIBNAALEfoAHwA8Ee8ABwBPEeQA8P9EEdcA3/8XEcoA0//FEL0Ay/9PEK4AxP+2D6AAvv/7DpEAuf8fDn8AtP8tDV4Aov9ZDDIAlf/RCw0Anv+WC/P/sP+XC+n/wP/LC/P/zf8BDAEA1/8rDAkA3v9GDAYA4P9VDP3/3f9hDPP/2v9sDOj/1v98DOP/0v+QDOL/0f+nDOX/0/+/DOv/1f/VDPH/1//lDPb/2P/xDPv/2f/4DPz/2//8DPr/3/8ADfT/",q:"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"},layup:{n:76,loop:!1,speed:8.76,ev:{release:1.533,peak:1.533,dip:1.033},desc:"lay-up",file:"124/124_06",p:"7/9EDDv/IAAqDEn/UgAQDFL/gADwC1j/mgDLC17/kQCmC2H/YwCAC2P/FABZC2b/s/8xC3D/Uv8LC4b/D//qCqb/9P7fCsj//v7gCuj/HP/lCgYAR//qChYAev/qChcArf/kCgUA3P/UCuL/CgC8Crb/QgCgCor/kACZCnX/+AC4CpD/dQHkCt7/+AEOC1MAZgI2C9sAqgJIC1sBwQJIC8gBrwIeCyICZgLbCmQC6wGXCokCYQFsCqYCzwBfCsQCKwBoCuYCrP/WCuwCTv+pC9sC//7GDLYCuP77DX8Ch/4hDwcCbf4qEGUBZ/4aEe8AbP4DEq0AbP7REo8Aaf57E5oAZ/4FFLgAZf5rFMsAYf6qFMgAXP7AFKkAWf6rFGMAYf5sFPf/e/4FFHX/pP54E+7+z/7LEpb+5v7/EZv+5v4TEeH+0/4JEDr/tv7dDn//mP6JDZj/ff47DHL/ef5PCyP/pv6zCsP+A/9+Cnz+Zv+KCkj+uP/ECjD+8v8aCzL+GgBzC0b+NgC8C2b+RQD5C43+RQAqDLH+MABNDOH+KwBkDAn/XQBrDBH/qABiDAP//ABKDOX+XgEmDLz+ygEFDI/+LgL1C2j+",q:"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"},slide:{n:35,loop:!0,speed:7.61,ev:{},desc:"krok obronny w bok",file:"102/102_27",p:"EAFsCxYAAgEaC9n/9ADUCrb/6gCgCrb/3wB0Csr/1gBbCuP/zwBlCvb/xgCEChQArgDBCi8AgAAaCzwAPQBkCygA6P+nC///n//fC9L/a//xC6r/Sv/oC5b/P//RC4n/WP+dC4f/kf82C5r/yv/wCrT/6P+vCtL/CgBlCuL/FwBNCuz/FgA+Cvr/+/9nCg4AvP+mCicAeP/xCisAQP85Cx8AA/99CxcA0P6jCxwAkf6nCycAU/6RCzkAp/57C0oAD/8/CzUAef8DCxIAEADECu3/",q:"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"},spin:{n:44,loop:!1,speed:8.9,ev:{},desc:"piruet z pi\u0142k\u0105",file:"102/102_11",p:"vfvkDKf+PvzKDJz++/zrDL/+l/0YDRH/Jf5ODYz/wf6pDSkAXv/xDcsAAgAXDnoBrAAgDh0ChAEEDqQCdQLeDfYC6wObDZMD6gSDDXYDfgU3DdcCrQULDdsBhgX9DKYADAXzDGj/WwQIDVX+igNMDYz9mwKTDRL9sAHkDdz85QBDDub8PQCkDh/9uv/cDnX9VP/iDtT9Cf+6Dir+3v54Dn3+xP5HDsn+v/5SDhj/wP52Dmj/yf6lDr7/5P7DDgQA+v6xDi0AG/94Dk4AXf8mDlwAmv8RDnEA0/8DDnMADAAyDo4AQwBhDrsAegCYDhQBtADTDqcBAQH2DlwCVQH9Dh8DtgHbDtYD",q:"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"},pass:{n:35,loop:!1,speed:.18,ev:{release:.567},desc:"podanie obur\u0105cz sprzed klatki",file:"015/15_12",p:"/v/wDPr////xDPv/AQDwDP7/AQDsDAIABgDkDAcACADYDA4ACADLDBMACgDCDBwABgDCDCYAAwDODCoA///jDCoA/v/zDB0AAAD8DAIAAwD/DOD///8CDcb//v8CDbf///8DDbf///8HDcP///8JDdP/+/8HDd7/+v8EDef/+f//DO//+P/7DPf/9//4DAAA9v/3DAcA9//1DBAA9f/xDBUA9//sDCAA9f/mDCAA/f/iDCgAAADfDCEA///hDBoABADkDBsACQDoDBIADADtDA8A",q:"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"}}};var io=ha.bones.length;function cd(i,e){let t=atob(i),n=new Uint8Array(t.length);for(let o=0;o<t.length;o++)n[o]=t.charCodeAt(o);let s=new Int16Array(n.buffer),r=new Float32Array(s.length);for(let o=0;o<s.length;o++)r[o]=s[o]/e;return r}var sn={};for(let[i,e]of Object.entries(ha.clips))sn[i]={name:i,n:e.n,loop:e.loop,speed:e.speed,ev:e.ev,dur:e.n/ha.fps,p:cd(e.p,1e3),q:cd(e.q,32767)};var hd=new _n,ud=new _n;function yh(){return{q:Array.from({length:io},()=>new _n),p:new R(0,3.3,0)}}function pi(i,e,t){let n=e*ha.fps,s,r,o;i.loop?(n=(n%i.n+i.n)%i.n,s=Math.floor(n),r=(s+1)%i.n,o=n-s):(n=Math.max(0,Math.min(i.n-1,n)),s=Math.floor(n),r=Math.min(i.n-1,s+1),o=n-s);for(let A=0;A<io;A++)hd.fromArray(i.q,(s*io+A)*4),ud.fromArray(i.q,(r*io+A)*4),t.q[A].slerpQuaternions(hd,ud,o);let a=i.p;return t.p.set(a[s*3]+(a[r*3]-a[s*3])*o,a[s*3+1]+(a[r*3+1]-a[s*3+1])*o,a[s*3+2]+(a[r*3+2]-a[s*3+2])*o),t}function Mh(i,e,t){if(t<=0)return i;for(let n=0;n<io;n++)i.q[n].slerp(e.q[n],Math.min(1,t));return i.p.lerp(e.p,Math.min(1,t)),i}var Rv=i=>[i.pelvis,i.spine,i.neck,i.head,i.arms.L.sh,i.arms.L.el,i.arms.R.sh,i.arms.R.el,i.legs.L.hp,i.legs.L.kn,i.legs.L.an,i.legs.R.hp,i.legs.R.kn,i.legs.R.an];function bn(i,e,t,n,s){if(t<=0&&!(n>0)&&!(s>0))return;let r=i._mb||(i._mb=Rv(i)),o=s!=null?s:t;for(let a=0;a<io;a++){let A=a>=4&&a<=7&&n!=null?n:a===0||a>=8?o:t;A>0&&r[a].quaternion.slerp(e.q[a],Math.min(1,A))}o>0&&i.pelvis.position.lerp(e.p,Math.min(1,o))}var sr={time:{value:0},cheer:{value:0},home:{value:1}},Pl=new Tt,Ds=new _n,Is=new R,Bs=new R,Sh=new R(0,1,0),Tl=new ht;function ua(i,e,t,n,s,r,o,a){return Ds.setFromAxisAngle(new R(1,0,0),s||0),Is.set(r||1,o||1,a||1),Bs.set(e,t,n),i.applyMatrix4(Pl.compose(Bs,Ds,Is))}var Rl=(i,e,t,n,s,r,o)=>ua(new An(i,e,t),n,s,r,o),fd=i=>(i.deleteAttribute("uv"),i),Dv=i=>$r(i.map(fd)),oi=(i,e,t)=>new R(i,e,t);function Zn(i,e,t){fd(i);let n=i.attributes.position.count,s=new Float32Array(n*2);for(let r=0;r<n;r++)s[r*2]=e,s[r*2+1]=t;return i.setAttribute("aPart",new yt(s,2)),i}function ir(i,e,t,n,s,r){let o=new R().subVectors(e,i),a=o.length(),A=new ui(n,t,a,s,1,!r);return Ds.setFromUnitVectors(Sh,o.normalize()),Bs.addVectors(i,e).multiplyScalar(.5),Is.set(1,1,1),A.applyMatrix4(Pl.compose(Bs,Ds,Is))}var Iv=(i,e)=>new Ho(i.map(([t,n])=>new St(t,n)),e);function wh(i,e,t,n,s,r){let o=Rl(i,e,t,n,s,r),a=Array.from(o.index.array);return o.clearGroups(),o.setIndex([...a.slice(0,18),...a.slice(24,30)]),o}function Bv(i){let e=[];if(i===2)return e.push(Zn(wh(.85,1.4,.55,0,2.3,-.05),0,0),Zn(new ii(.31,5,3).translate(0,3.3,0),1,0),Zn(wh(.8,.35,1,0,1.62,.4),3,2),Zn(wh(.7,1.3,.3,0,.9,.95),3,3)),$r(e);let t=i===0,n=t?7:6,s=t?6:5;e.push(Zn(ua(Iv(t?[[.05,0],[.35,.04],[.385,.5],[.45,1.12],[.37,1.32],[.13,1.39]]:[[.05,0],[.36,.05],[.41,.62],[.45,1.12],[.3,1.36]],n),0,1.64,-.06,-.07,1,1,.62),0,0)),e.push(Zn(ua(new ii(.29,n,5),0,3.38,-.02,0,1,1.12,1),1,0)),e.push(Zn(ua(new ii(.305,n,2,0,Math.PI*2,0,Math.PI*.42),0,3.41,-.05,0,1,1.12,1),2,0)),t&&e.push(Zn(ir(oi(0,2.94,-.08),oi(0,3.2,-.05),.12,.11,6,!1),1,0));for(let r of[1,-1])t?(e.push(Zn(ir(oi(r*.5,2.9,-.04),oi(r*.54,2.5,-.02),.115,.105,s,!1),0,1)),e.push(Zn(ir(oi(r*.54,2.52,-.02),oi(r*.56,1.98,0),.1,.09,s,!1),5,1)),e.push(Zn(ua(new ii(.1,5,2),r*.47,1.95,.88,0,.75,.55,1.2),1,1))):e.push(Zn(ir(oi(r*.52,2.9,-.03),oi(r*.56,1.98,0),.11,.09,s,!1),5,1)),e.push(Zn(ir(oi(r*.56,1.98,-.06),oi(r*.48,1.96,.8),.085,.07,s,!1),5,1)),e.push(Zn(ir(oi(r*.21,1.68,-.05),oi(r*.22,1.68,1),.16,.14,s,!1),3,2)),e.push(Zn(ir(oi(r*.22,1.84,1),oi(r*.22,t?.16:.08,1.04),.125,.1,s,t),3,3)),t&&e.push(Zn(Rl(.22,.16,.46,r*.22,.08,1.12),4,3));return $r(e)}var Lv=()=>Dv([Rl(1.5,.22,1.2,0,1.42,-.12),Rl(1.5,1.25,.16,0,2.12,-.8)]);function Nv(i){let e=new Ys({color:"#ffffff"});return e.onBeforeCompile=t=>{t.uniforms.uTime=sr.time,t.uniforms.uCheer=sr.cheer,t.uniforms.uHome=sr.home,t.uniforms.uSelf={value:i},t.vertexShader=`attribute vec2 aPart;
attribute vec4 c0;
attribute vec4 c1;
attribute vec4 c2;
attribute vec4 c3;
uniform float uTime;
uniform float uCheer;
uniform float uHome;
varying vec3 vCol;
vec3 rotX(vec3 v, float t) { float c = cos(t), s = sin(t); return vec3(v.x, v.y * c - v.z * s, v.y * s + v.z * c); }
`+t.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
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
      transformed.y += jump;`),t.fragmentShader=`uniform float uSelf;
varying vec3 vCol;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= vCol;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * uSelf;`)},e}function rr(i,e){let t=new Pn,n=e.self||[.72,.62,.48],s=r=>r-Math.floor(r);for(let r of[0,1,2]){let o=i.filter(u=>u.d===r);if(!o.length)continue;let a=Bv(r),A=o.length,l=[0,1,2,3].map(()=>new Float32Array(A*4)),c=new As(a,Nv(n[r]),A);o.forEach((u,h)=>{let f=u.sc||1,p=.93+.16*s(u.ph*5.31),y=.95+.1*s(u.ph*3.17);Ds.setFromAxisAngle(Sh,u.yaw),Bs.set(u.x,u.y,u.z),Is.set(f*p,f*y,f*p),c.setMatrixAt(h,Pl.compose(Bs,Ds,Is));let m=(d,v,P)=>{Tl.set(v).multiplyScalar(u.k),d[h*4]=Tl.r,d[h*4+1]=Tl.g,d[h*4+2]=Tl.b,d[h*4+3]=P};m(l[0],u.shirt,u.ph),m(l[1],u.skin,u.fan),m(l[2],u.hair,(u.sleeve?1:0)+(u.bald?2:0)),m(l[3],u.pants,u.k)}),l.forEach((u,h)=>a.setAttribute("c"+h,new ys(u,4))),c.frustumCulled=!1,c.castShadow=!!e.shadow&&r===0,c.receiveShadow=!1,t.add(c)}if(e.chairs){let r=e.chairs,o=Lv(),a=new Ys({color:e.chairCol||"#1a2030"}),A=new As(o,a,r.length);r.forEach((l,c)=>{Ds.setFromAxisAngle(Sh,l.yaw),Bs.set(l.x,l.y,l.z),Is.set(1,1,1),A.setMatrixAt(c,Pl.compose(Bs,Ds,Is))}),A.frustumCulled=!1,t.add(A)}return t}function bh(i,e,t){let n=[],a=[[i-t,e-t,0],[-(i-t),e-t,Math.PI/2],[-(i-t),-(e-t),Math.PI],[i-t,-(e-t),Math.PI*1.5]];for(let[A,l,c]of a)for(let u=0;u<=24;u++){let h=c+Math.PI/2*u/24;n.push([47+A+t*Math.cos(h),25+l+t*Math.sin(h),h])}return n.push(n[0]),n}function Fv(i,e,t){let n=[],s=t;for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[A,l]=i[r],c=Math.hypot(A-o,l-a);if(!(c<1e-6)){for(;s<=c;){let u=s/c,h=o+(A-o)*u,f=a+(l-a)*u,p=-(l-a)/c,y=(A-o)/c;p*(47-h)+y*(25-f)<0&&(p=-p,y=-y),n.push({x:h,z:f,nx:p,nz:y}),s+=e}s-=c}}return n}function Uv(i){let e=Math.abs(i.x-47),t=Math.abs(i.z-25);return e<54&&t>30?e%22<1.7:t<32&&e>52?t%22<1.7:(Math.atan2(i.z-25,i.x-47)*60%24+24)%24<1.7}function Eh(i,e,t){let n=[],s=[],r=[],{hw:o,hd:a,rad:A,depth:l,y0:c,y1:u,rows:h,sp:f,occ:p,detail:y,k0:m,k1:d}=i,v=l/h,P=(u-c)/h;for(let M=0;M<h;M++){let b=c+M*P,w=M*v,g=bh(o+w+1.15,a+w+1.15,A+w+1.15),C=M/Math.max(1,h-1),I=m+(d-m)*C,T=p[0]+(p[1]-p[0])*C;for(let O of Fv(g,f,M%2*f*.5)){if(Uv(O))continue;let N=Math.atan2(O.nx,O.nz);i.chairs&&M<i.chairs&&s.push({x:O.x,y:b,z:O.z,yaw:N}),!(e()>T)&&n.push(or(O.x,b,O.z,N+(e()-.5)*.3,M<y[0]?0:M<y[1]?1:2,I,e,t))}r.push([o+w,a+w,A+w,b,b+P,v])}return{seats:n,chairs:s,steps:r}}function or(i,e,t,n,s,r,o,a){let A=o()<a.awayShare,l=A?a.away[Math.floor(o()*a.away.length)]:o()<.42?a.home[Math.floor(o()*a.home.length)]:a.mix[Math.floor(o()*a.mix.length)];return{x:i,y:e,z:t,yaw:n,d:s,k:r,ph:o(),fan:A?0:1,shirt:l,skin:a.skin[Math.floor(o()*a.skin.length)],hair:a.hair[Math.floor(o()*a.hair.length)],pants:a.pants[Math.floor(o()*a.pants.length)],sleeve:o()<.45,bald:o()<.12}}function Ch(i,e){let t=[],n=[];for(let[o,a,A,l,c,u]of i){let h=bh(o,a,A),f=bh(o+u,a+u,A+u),p=Math.min(h.length,f.length),y=t.length/3;for(let m=0;m<p;m++)t.push(h[m][0],l,h[m][1],f[m][0],l,f[m][1],f[m][0],c,f[m][1]);for(let m=0;m<p-1;m++){let d=y+m*3,v=d+3;n.push(d,d+1,v,d+1,v+1,v,d+1,d+2,v+1,d+2,v+2,v+1)}}let s=new an;s.setAttribute("position",new yt(t,3)),s.setIndex(n),s.computeVertexNormals();let r=new Ys({color:e,side:kn});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.35;`)},new At(s,r)}function ro(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Ov(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function oo(i,e){let t=new ni(i);return t.colorSpace=pn,e&&(t.wrapS=Cr),t.anisotropy=8,t}function dd(i,e){let[s,r]=ro(2048,96),o=r.createLinearGradient(0,0,2048,0);o.addColorStop(0,i[0]),o.addColorStop(.5,i[1]),o.addColorStop(1,i[0]),r.fillStyle=o,r.fillRect(0,0,2048,96),r.fillStyle="rgba(0,0,0,0.28)",r.fillRect(0,0,2048,7),r.fillRect(0,89,2048,7),r.font="900 54px Figtree, Arial Black, Arial, sans-serif",r.textBaseline="middle",r.fillStyle="#ffffff";let a=30,A=0;for(;a<2048;){let l=e[A%e.length];r.fillText(l,a,96/2+2),a+=r.measureText(l).width+70,r.fillText("\u2022",a-46,96/2),A++}return oo(s,!0)}function zv(){let[i,e]=ro(8,64),t=e.createLinearGradient(0,0,0,64);return t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.5,"rgba(255,255,255,1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,8,64),oo(i,!1)}function Rh(i,e,t,n){let s=[],a=[[i-t,e-t,0],[-(i-t),e-t,Math.PI/2],[-(i-t),-(e-t),Math.PI],[i-t,-(e-t),Math.PI*1.5]];for(let[A,l,c]of a)for(let u=0;u<=n;u++){let h=c+Math.PI/2*u/n;s.push([47+A+t*Math.cos(h),25+l+t*Math.sin(h)])}return s.push(s[0]),s}function kv(i,e,t,n,s,r,o){let a=Rh(i,e,t,o),A=Rh(i+n,e+n,t+n,o),l=[],c=[],u=[],h=0;for(let p=0;p<a.length;p++)if(p&&(h+=Math.hypot(a[p][0]-a[p-1][0],a[p][1]-a[p-1][1])),l.push(a[p][0],s,a[p][1],A[p][0],r,A[p][1]),c.push(h/90,0,h/90,1),p){let y=2*(p-1);u.push(y,y+1,y+2,y+1,y+3,y+2)}let f=new an;return f.setAttribute("position",new yt(l,3)),f.setAttribute("uv",new yt(c,2)),f.setIndex(u),f}function Hv(i,e){let[s,r]=ro(1024,256);r.fillStyle="#0b0f18",r.fillRect(0,0,1024,256);let o=[...i.home,...i.home,...i.mix,...i.mix];for(let a=0;a<18;a++)for(let A=0;A<120;A++){if(e()<.2)continue;let l=(A+a%2*.5)/120*1024,c=256-(a+.5)/18*256;r.fillStyle=o[Math.floor(e()*o.length)],r.fillRect(l-2.5,c-4,5,7),r.fillStyle=i.skin[Math.floor(e()*i.skin.length)],r.fillRect(l-1.6,c-8,3.2,3.5)}return oo(s,!0)}function Th(i,e,t,n,s,r){let o=Rh(i,e,t,r),a=[],A=[],l=[],c=0;for(let h=0;h<o.length;h++)if(h&&(c+=Math.hypot(o[h][0]-o[h-1][0],o[h][1]-o[h-1][1])),a.push(o[h][0],n,o[h][1],o[h][0],s,o[h][1]),A.push(c/60,0,c/60,1),h){let f=2*(h-1);l.push(f,f+2,f+1,f+1,f+2,f+3)}let u=new an;return u.setAttribute("position",new yt(a,3)),u.setAttribute("uv",new yt(A,2)),u.setIndex(l),u}var Ui={tex:{value:null},mat:{value:new Tt},k:{value:0},texel:{value:new St(1/512,1/512)}};function Gv(i){let e=new nn({map:i,roughness:.3,metalness:0,envMapIntensity:.25});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{tRefl:Ui.tex,uReflMat:Ui.mat,uReflK:Ui.k,uReflTexel:Ui.texel}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uReflMat;
varying vec4 vRefl;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRefl = uReflMat * vec4(transformed, 1.0);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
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
  #include <opaque_fragment>`)},e}var Ph=7,Ls=12;function Vv(i){let e=[];for(let a=0;a<Ph;a++){let A=a/(Ph-1),l=9.96-1.3*A,c=.72-.3*Math.pow(A,.75);for(let u=0;u<Ls;u++){let h=(u+a%2*.5)/Ls*Math.PI*2;e.push([i+c*Math.cos(h),l,25+c*Math.sin(h),A,h,c])}}let t=[];for(let a=0;a<Ph-1;a++)for(let A=0;A<Ls;A++){let l=a*Ls+A,c=(a+1)*Ls+A,u=(a+1)*Ls+(A+(a%2?1:Ls-1))%Ls;t.push(l,c,l,u)}let n=new Float32Array(e.length*3),s=new an;s.setAttribute("position",new yt(n,3)),s.setIndex(t);let r=new Ur(s,new Qs({color:"#eeeeee",transparent:!0,opacity:.72}));r.frustumCulled=!1;let o={obj:r,base:e,rcx:i};return Dh(o,0,0,0,0),o}function Dh(i,e,t,n,s){let r=i.obj.geometry.attributes.position,o=i.base;for(let a=0;a<o.length;a++){let[A,l,c,u,h,f]=o[a],p=Math.pow(u,1.7),y=f*(1+n*Math.sin(Math.PI*Math.min(1,u*1.3)));r.setXYZ(a,i.rcx+y*Math.cos(h)+e*p,l-s*p,25+y*Math.sin(h)+t*p)}r.needsUpdate=!0}var so=(()=>{let i=document.createElement("canvas");i.width=256,i.height=128;let e=new ni(i);return e.colorSpace=pn,e.userData.shared=!0,{c:i,t:e,key:""}})();function Ih(i){if(!i)return;let e=i.s>=60||i.s===Math.floor(i.s)&&!i.bz?Math.floor(i.s/60)+":"+String(Math.floor(i.s%60)).padStart(2,"0"):i.s.toFixed(1);if(e===so.key)return;so.key=e;let t=so.c.getContext("2d");t.fillStyle="#070707",t.fillRect(0,0,256,128),t.font="900 86px 'Courier New', monospace",t.textAlign="center",t.textBaseline="middle",t.fillStyle="rgba(255,40,30,0.16)",t.fillText("8:88",128,66),t.fillStyle="#ff3324",t.shadowColor="#ff2a1a",t.shadowBlur=14,t.fillText(e,128,66),so.t.needsUpdate=!0}function pd(i,e){let t=new Pn,n=i?-1:1,s=47+n*43,r=new nn({color:"#dfe9f5",transparent:!0,opacity:.16,roughness:.05,metalness:.1,envMapIntensity:1.4,depthWrite:!1}),o=new nn({color:"#f5f7fa",roughness:.4}),a=new At(new An(.12,3.5,6),r);a.position.set(s+n*.06,11.25,25),t.add(a);let A=(w,g,C,I)=>{let T=new At(new An(.14,C,I),o);T.position.set(s+n*.02,w,g),t.add(T)};A(13-.08,25,.16,6),A(9.5+.08,25,.16,6),A(11.25,22.08,3.5,.16),A(11.25,27.92,3.5,.16),A(11.5,25,.12,2.1),A(10.75,23.98,1.5,.12),A(10.75,26.02,1.5,.12),A(10.02,25,.12,2.1);let l=new nn({color:"#ff5a12",roughness:.35,metalness:.45}),c=new At(new zr(.76,.05,12,48),l);c.rotation.x=Math.PI/2,c.position.set(47+n*41.75,10,25),c.castShadow=!0,t.add(c);let u=new At(new zr(.73,.022,8,48),l);u.rotation.x=Math.PI/2,u.position.set(47+n*41.75,9.95,25),t.add(u);let h=new At(new An(.55,.12,.35),l);h.position.set(s-n*.3,10,25),t.add(h);let f=Vv(47+n*41.75);t.add(f.obj);let p=new yn({color:"#ff2216",toneMapped:!1}),y=new Pn;for(let[w,g,C,I]of[[13,25,.1,6.06],[9.5,25,.1,6.06],[11.25,21.98,3.6,.1],[11.25,28.02,3.6,.1]]){let T=new At(new An(.16,C,I),p);T.position.set(s+n*.03,w,g),y.add(T)}y.visible=!1,t.add(y);let m=new At(new An(.7,1.15,2.3),[new yn({map:so.t,toneMapped:!1}),new yn({map:so.t,toneMapped:!1}),o,o,o,o]);m.position.set(s+n*.3,13.62,25),m.scale.x=1,t.add(m);let d=new nn({color:e,roughness:.7}),v=new At(new An(4.2,3.2,5.2),d);v.position.set(47+n*53.2,1.6,25),v.castShadow=!0,v.receiveShadow=!0,t.add(v);let P=new nn({color:"#2a2f38",roughness:.5,metalness:.6}),M=new At(new An(1,9.5,1.2),d);M.position.set(47+n*52.6,7.8,25),M.castShadow=!0,t.add(M);let b=new At(new An(9.6,.5,.7),P);return b.position.set(47+n*48,12,25),b.rotation.z=n*.12,b.castShadow=!0,t.add(b),{g:t,net:f,rim:c,led:y}}function md(i,e,t,n,s,r,o){let a="Figtree, Arial Black, Arial, sans-serif",A=s.q<=4?s.q+". KWARTA":s.q===5?"DOGRYWKA":s.q-4+". DOGR.",l=s.s>=60||s.s===Math.floor(s.s)&&!s.bz?Math.floor(s.s/60)+":"+String(Math.floor(s.s%60)).padStart(2,"0"):"0:"+(s.s<10?"0":"")+s.s.toFixed(1).replace(".",",");i.fillStyle="#05070d",i.fillRect(0,0,e,t);let c=(u,h,f)=>{let p=i.createLinearGradient(h,0,f,0);p.addColorStop(0,u),p.addColorStop(1,"rgba(5,7,13,0)"),i.fillStyle=p,i.fillRect(Math.min(h,f),0,Math.abs(f-h),t)};if(i.textAlign="center",i.textBaseline="middle",o){i.globalAlpha=.7,c(n.vc,0,e*.5),c(n.hc,e,e*.5),i.globalAlpha=1;let u=t*.42;r.a&&i.drawImage(r.a,e*.05,t*.1,u,u),r.h&&i.drawImage(r.h,e*.95-u,t*.1,u,u),i.fillStyle="#ffffff",i.font="900 "+Math.round(t*.4)+"px "+a,i.fillText(String(s.sa),e*.37,t*.36),i.fillText(String(s.sh),e*.63,t*.36),i.font="800 "+Math.round(t*.1)+"px "+a,i.fillText(n.away,e*.05+u/2,t*.62),i.fillText(n.home,e*.95-u/2,t*.62),i.fillStyle="#fbbf24",i.font="900 "+Math.round(t*.085)+"px "+a,i.fillText(A,e*.5,t*.6),i.fillStyle="#ffffff",i.font="800 "+Math.round(t*.11)+"px "+a,i.fillText(l,e*.5,t*.71),i.fillStyle="#0b0d12",i.fillRect(0,t*.82,e,t*.18),i.fillStyle=n.hc,i.fillRect(0,t*.82,e,t*.014),i.fillStyle="#e6e9ef",i.font="800 "+Math.round(t*.075)+"px "+a,i.fillText("MORNINGBALL  \xB7  "+(n.name||"").toUpperCase()+"  \xB7  "+n.n+" "+(n.aw||"AST").toUpperCase(),e*.5,t*.915)}else{i.globalAlpha=.65,c(n.vc,0,e),i.globalAlpha=1;let u=i.createLinearGradient(0,t*.42,0,t*.84);u.addColorStop(0,"rgba(5,7,13,0)"),u.addColorStop(1,n.hc),i.globalAlpha=.75,i.fillStyle=u,i.fillRect(0,t*.42,e,t*.42),i.globalAlpha=1;let h=t*.3;for(let[f,p,y,m]of[[r.a,n.away,s.sa,.22],[r.h,n.home,s.sh,.6]])f&&i.drawImage(f,e*.06,t*m-h/2,h,h),i.fillStyle="#ffffff",i.font="800 "+Math.round(t*.1)+"px "+a,i.textAlign="left",i.fillText(p,e*.08+h,t*m),i.textAlign="right",i.font="900 "+Math.round(t*.27)+"px "+a,i.fillText(String(y),e*.95,t*m+t*.01);i.textAlign="center",i.fillStyle="#0b0d12",i.fillRect(0,t*.84,e,t*.16),i.fillStyle="#fbbf24",i.font="900 "+Math.round(t*.085)+"px "+a,i.fillText(A+"  "+l,e*.5,t*.92)}}function Xv(i,e){let t=new Pn,n=44,s=16,r=30,o=19,a={},[A,l]=ro(1024,512),[c,u]=ro(640,512),h=oo(A),f=oo(c),p=new yn({map:h,toneMapped:!1}),y=new yn({map:f,toneMapped:!1}),m=new nn({color:"#0b0d13",roughness:.55,metalness:.4}),d=new At(new An(r,s,o),[y,y,m,m,p,p]);d.position.set(47,n+s/2,25),t.add(d);for(let[H,q,Q]of[[n+s+1,2,1],[n-1,2,1],[n-3.6,2.4,.62]]){let V=new At(new An(r*Q+.4,q,o*Q+.4),[e,e,m,m,e,e]);V.position.set(47,H,25),t.add(V)}let v=new At(new An(r*.75,6,o*.75),m);v.position.set(47,n+s+5,25),t.add(v);let[P,M]=ro(256,256);M.shadowColor="#ffffff",M.shadowBlur=34,M.fillStyle="#ffffff",M.fillRect(40,40,176,176),M.globalCompositeOperation="destination-out",M.shadowBlur=0,M.fillRect(40,40,176,176);let b=new yn({map:oo(P),color:new ht(i.hc||"#ffffff").lerp(new ht("#ffffff"),.55).multiplyScalar(.9),transparent:!0,blending:Qr,depthWrite:!1,toneMapped:!1,side:kn}),w=256/176;for(let[H,q,Q]of[[r,0,1],[r,0,-1],[o,1,0],[o,-1,0]]){let V=new At(new Rn(H*w,s*w),b);V.position.set(47+q*(o/2*0+(q?r/2:0)+.15),n+s/2,25+Q*((Q?o/2:0)+.15)),V.rotation.y=q?Math.PI/2:0,t.add(V)}let g=[];for(let[H,q]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.push(47+H*r*.33,n+s+8,25+q*o*.33,47+H*r*.45,118,25+q*o*.45);let C=new an;C.setAttribute("position",new yt(g,3)),t.add(new Ur(C,new Qs({color:"#2a303b"})));let I=null,T=!1,O="";function N(){if(!I)return;let H=I,q=H.a-(!T&&i.side==="a"&&H.p||0),Q=H.h-(!T&&i.side==="h"&&H.p||0),V=[q,Q,H.q,H.s,!!a.a,!!a.h].join(":");if(V===O)return;O=V;let me=Object.assign({},H,{sa:q,sh:Q});md(l,1024,512,i,me,a,!0),md(u,640,512,i,me,a,!1),h.needsUpdate=!0,f.needsUpdate=!0}function F(H,q){H&&(I=H),T=!!q,N()}for(let H of["a","h"]){let q=i["l"+H];if(!q)continue;let Q=new Image;Q.onload=()=>{a[H]=Q,N()},Q.src=q}return{g:t,update:F}}function gd(i,e,t){let n=new Pn,s=[i.hc,i.hc2],r=(i.arena||"MB").split("").reduce((B,W)=>B*31+W.charCodeAt(0)>>>0,7);e.colorSpace=pn,e.anisotropy=Math.min(8,t||8);let o=new At(new Rn(106,60.8),Gv(e));o.rotation.x=-Math.PI/2,o.position.set(47,0,24),o.receiveShadow=!0,o.layers.set(1),n.add(o);let a=new At(new Rn(320,260),new nn({color:"#0b0e14",roughness:.9}));a.rotation.x=-Math.PI/2,a.position.set(47,-.02,25),a.receiveShadow=!0,a.layers.set(1),n.add(a);let A=Ov(r^625341585),l={home:[s[0],s[1],s[0]],away:[i.vc,i.vc2],awayShare:.08,mix:["#f2f2f2","#f2f2f2","#16181d","#16181d","#2b2f38","#8f949e","#b8322f","#2f6fd6","#3f7d4e","#d9a441"],skin:["#f1c7a5","#e0b08a","#c68f66","#a8714c","#7f5036","#5a3825","#3f271a"],hair:["#14110f","#14110f","#2a1d14","#4a3222","#8a6a3a","#c9b48a","#6b6b6b"],pants:["#1d2129","#2a3446","#3b4e72","#5a5f69","#c2b59b","#1d2129"]},c=Eh({hw:70,hd:48,rad:16,depth:52,y0:.6,y1:27,rows:18,sp:2.5,occ:[.9,.72],detail:[7,13],k0:1,k1:.72,chairs:18},A,l),u=Eh({hw:126,hd:104,rad:72,depth:50,y0:35,y1:74,rows:16,sp:3.2,occ:[.6,.45],detail:[0,0],k0:.55,k1:.14},A,l),h=[Ch(c.steps,"#121722"),rr(c.seats,{chairs:c.chairs,chairCol:"#161c2a"}),Ch(u.steps,"#0b0e15"),rr(u.seats,{})];for(let B of h)B.traverse(W=>W.layers.set(1)),n.add(B);let f=new At(kv(70,48,16,52,.6,27,10),new yn({map:Hv(l,A),color:new ht(.55,.55,.6),side:kn}));f.layers.set(2),n.add(f);let p=[],y=[];for(let[B,W]of[[57.4,0],[60.4,1.4]])for(let de=1.2;de<=93;de+=2.3)A()>.1&&p.push(or(de,W,B,Math.PI,0,1,A,l)),y.push({x:de,y:W,z:B,yaw:Math.PI});for(let B of[-1,1])for(let W=3;W<=47;W+=2.3){if(Math.abs(W-25)<4.5)continue;let de=47+B*58,te=B>0?-Math.PI/2:Math.PI/2;A()>.18&&p.push(or(de,0,W,te,0,1,A,l)),y.push({x:de,y:0,z:W,yaw:te})}n.add(rr(p,{chairs:y,chairCol:"#10141d",shadow:!0}));let m=[],d=[];for(let B of[-1,1])for(let W of[9.6,12.4,15.2,34.8,37.6,40.4]){if(A()<.2)continue;let de=47+B*(49.4+A()*.8),te=(B>0?-Math.PI/2:Math.PI/2)+(A()-.5)*.6,_e=or(de,-1.05,W,te,0,.9,A,l);m.push(Object.assign(_e,{shirt:A()<.7?"#15171c":"#3a3f4a",pants:"#15171c",sleeve:!0,fan:2})),d.push(new Tt().compose(new R(de,-1.05,W),new _n().setFromAxisAngle(new R(0,1,0),te),new R(1,1,1)))}n.add(rr(m,{}));let v=new An(.42,.34,.3).translate(.05,3.32,.42),P=new ui(.11,.13,.62,10).rotateX(Math.PI/2).translate(.05,3.3,.86),M=new As(v,new nn({color:"#0c0d10",roughness:.45,metalness:.3}),d.length),b=new As(P,new nn({color:"#16181d",roughness:.3,metalness:.5}),d.length);d.forEach((B,W)=>{M.setMatrixAt(W,B),b.setMatrixAt(W,B)}),n.add(M,b);let w=new At(new An(96,1.4,3.2),new nn({color:"#0e121a",roughness:.8}));w.position.set(47,.7,61.2),n.add(w);let g=new At(Th(121.5,99.5,67.5,26.5,35.2,10),new yn({color:"#05070b",side:kn}));n.add(g);let C=["MORNINGBALL",(i.arena||"").toUpperCase(),(i.city||"").toUpperCase()].filter(Boolean),I=dd(s,C),T=new yn({map:I,toneMapped:!1,side:kn}),O=zv(),N=new yn({map:O,color:new ht(s[0]).lerp(new ht("#ffffff"),.3),transparent:!0,opacity:.8,blending:Qr,depthWrite:!1,toneMapped:!1,side:kn}),F=[];for(let[B,W,de]of[[28.2,31.6,0],[76.5,79,0]]){let te=B<40?122:176,_e=B<40?100:154,Ue=B<40?68:122,Ie=new At(Th(te-de,_e-de,Ue-de,B,W,10),T.clone());Ie.material.map=I.clone(),n.add(Ie),F.push(Ie);let Fe=new At(Th(te-.6,_e-.6,Ue-.6,B-3.2,W+3.2,10),N);n.add(Fe)}let H=dd(s,i.ledw||["MORNINGBALL",(i.short||"").toUpperCase(),"ASYSTY",(i.arena||"").toUpperCase()].filter(Boolean)),q=new yn({map:H,toneMapped:!1}),Q=new At(new An(30,2.6,2.4),new nn({color:"#10141c",roughness:.6}));Q.position.set(47,1.3,-11.6),n.add(Q);let V=new At(new Rn(30,2.2),q);V.position.set(47,1.35,-10.38),n.add(V),F.push(V);for(let[B,W]of[[-2,30.5],[63.5,96]]){let de=W-B,te=new At(new Rn(de,2),new yn({map:H.clone(),toneMapped:!1}));te.material.map.repeat.set(de/30,1),te.position.set((B+W)/2,1.05,-10),n.add(te),F.push(te);let _e=new At(new An(de,2.1,.4),new nn({color:"#0c0f15",roughness:.7}));_e.position.set((B+W)/2,1.05,-10.25),n.add(_e)}let me=[];for(let[B,W,de]of[[96,74,104],[132,108,112],[60,42,98]])for(let te=0;te<140;te++){let _e=te/140*Math.PI*2;me.push(47+B*Math.cos(_e),de+2*Math.sin(_e*3),25+W*Math.sin(_e))}let le=new an;le.setAttribute("position",new yt(me,3)),n.add(new Uo(le,new Or({color:"#fff6e0",size:3.2,sizeAttenuation:!1,toneMapped:!1})));let he=[pd(!1,i.hc),pd(!0,i.hc)];he.forEach(B=>n.add(B.g));let ge=new yn({map:I.clone(),toneMapped:!1});F.push({material:ge});let Pe=Xv(i,ge);n.add(Pe.g);let ye=(B,W,de,te)=>{let _e=[],Ue=[];for(let Ie=0;Ie<12;Ie++){let Fe=B+Ie*1.72,Je=-5.4;if(Ue.push({x:Fe,y:0,z:Je,yaw:0}),A()<.14)continue;let Ye=or(Fe,0,Je,(A()-.5)*.4,0,1,A,l);_e.push(Object.assign(Ye,{shirt:A()<.7?W:de,pants:A()<.6?W:"#16181d",sleeve:!0,fan:te,sc:1.16,bald:A()<.25}))}return rr(_e,{chairs:Ue,chairCol:W,shadow:!0})};n.add(ye(12.2,i.hc,i.hc2,1),ye(62.8,i.vc,i.vc2,0));let oe=[];for(let B=0;B<6;B++){let W=or(35+B*4.8,0,-13.7,0,0,1,A,l);oe.push(Object.assign(W,{shirt:B%3===1?"#7a7f89":"#1b1e25",pants:"#1b1e25",sleeve:!0,fan:2}))}return n.add(rr(oe,{})),{grp:n,leds:F,baskets:he,floor:o,jumbo:Pe}}function xd(i,e){for(let t of i.leds)t.material.map&&(t.material.map.offset.x=e*.02%1)}var Wv=9.1,vd=1,Qv=.9,_d=4,Bh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function qv(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#e07a2e"),t.addColorStop(1,"#c45f1c"),e.fillStyle=t,e.fillRect(0,0,256,128);for(let s=0;s<2600;s++)e.fillStyle=Math.random()<.5?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.05)",e.fillRect(Math.random()*256,Math.random()*128,1.5,1.5);e.strokeStyle="#1c120c",e.lineWidth=3.2,e.beginPath(),e.moveTo(0,64),e.lineTo(256,64),e.stroke(),e.beginPath(),e.moveTo(64,0),e.lineTo(64,128),e.moveTo(192,0),e.lineTo(192,128),e.stroke(),e.beginPath(),e.ellipse(0,64,40,64,0,-Math.PI/2,Math.PI/2),e.stroke(),e.beginPath(),e.ellipse(256,64,40,64,0,Math.PI/2,Math.PI*1.5),e.stroke(),e.beginPath(),e.ellipse(128,64,40,64,0,0,Math.PI*2),e.stroke();let n=new ni(i);return n.colorSpace=pn,n}function Yv(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new ni(i)}var fa=null;function Jv(i,e){let t=new Br,n=(a,A,l)=>new yn({color:new ht(a).multiplyScalar(A),side:l||0});t.add(new At(new ii(400,32,16),n("#04060b",1,zn)));let s=new At(new qs(70,32),n("#6b4524",.55));s.rotation.x=-Math.PI/2,s.position.y=-7,t.add(s);let r=(a,A,l,c,u)=>{let h=new At(new ui(a,a,l-A,48,1,!0),n(c,u,zn));h.position.y=(A+l)/2,t.add(h)};r(95,-7,16,"#1a2233",.3),r(115,21,25,e.hc||"#1d428a",2.2),r(165,69,72,e.hc||"#1d428a",1.4);for(let a=0;a<18;a++){let A=a/18*Math.PI*2,l=new At(new An(7,1,7),n("#fff3df",14));l.position.set(72*Math.cos(A),92,56*Math.sin(A)),t.add(l)}(!fa||fa._r!==i)&&(fa=new Zr(i),fa._r=i);let o=fa.fromScene(t,.02,.1,1e3).texture;return t.traverse(a=>{a.geometry&&a.geometry.dispose(),a.material&&a.material.dispose()}),o}function Zv(i){i.root.updateMatrixWorld(!0);let e=i.root.matrixWorld.clone().invert(),t=new Map;i.root.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(let o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&r.deleteAttribute(o);r.attributes.uv||r.setAttribute("uv",new yt(new Float32Array(r.attributes.position.count*2),2)),r.applyMatrix4(e.clone().multiply(s.matrixWorld)),t.has(s.material)||t.set(s.material,[]),t.get(s.material).push(r)});let n=new Pn;n.position.copy(i.root.position),n.rotation.copy(i.root.rotation);for(let[s,r]of t){let o=$r(r);if(o){let a=new At(o,s);a.castShadow=!0,n.add(a)}}return n}function Dl(i){let e=parseInt(i.slice(1),16);return(.299*(e>>16)+.587*(e>>8&255)+.114*(e&255))/255}function yd(i,e,t){t=t||{},t=t||{};let n=i.querySelector(".s3w"),s=n.querySelector("canvas"),r=new _l({canvas:s,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.capture});s.addEventListener("webglcontextlost",k=>{k.preventDefault(),u=!1,l&&cancelAnimationFrame(l),l=0,t.onLost&&t.onLost()}),r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),r.toneMapping=Jo,r.toneMappingExposure=.95,r.outputColorSpace=pn,r.shadowMap.enabled=!0,r.shadowMap.type=Js;let o=new Qn(48,.8,.5,900);o.layers.enable(1);let a=-.35,A=!1,l=0,c=0,u=typeof IntersectionObserver!="function",h=0,f=t.onCaption||(()=>{}),p=t.onSeg||(()=>{}),y=t.onTick||(()=>{}),m={i:-1,made:null},d={pos:new R,look:new R,init:!1},v={a:yh(),b:yh()},P=1/30,M=t.quality!=null?t.quality:2,b=.5,w=0,g=0,C=0,I=!!e.reel,T=I?e.games:[e],O=Array.isArray(t.floorTex)?t.floorTex:[t.floorTex],N=[];function F(k){return N[k]||(N[k]=Q(T[k],O[k]||O[0]),N[k].refl.visible=M>=1,V(N[k])),N[k]}function H(k){let ue=N[k];if(!ue)return;N[k]=null;let Y=new Set,$=Te=>{for(let pe in Te){let X=Te[pe];X&&X.isTexture&&!X.userData.shared&&!Y.has(X)&&(Y.add(X),X.dispose())}};ue.scene.traverse(Te=>{Te.geometry&&!Y.has(Te.geometry)&&(Y.add(Te.geometry),Te.geometry.dispose());for(let pe of[].concat(Te.material||[]))if(!Y.has(pe)){if(Y.add(pe),$(pe),pe.uniforms)for(let X of Object.values(pe.uniforms))X&&X.value&&X.value.isTexture&&!X.value.userData.shared&&X.value.dispose();pe.dispose()}Te.isLight&&Te.shadow&&Te.shadow.map&&(Te.shadow.map.dispose(),Te.shadow.map=null)}),ue.refl.getRenderTarget().dispose(),ue.scene.environment&&ue.scene.environment.dispose()}function q(){let k=window.devicePixelRatio||1;r.setPixelRatio(M>=2?Math.min(2,k):M===1?Math.min(1.5,k):1),b=M>=2?.5:.36;for(let ue of N)ue&&(ue.refl.visible=M>=1);Ui.k.value=M>=1?.92:0}q();function Q(k,ue){let Y=new Br;Y.background=new ht("#010204"),Y.fog=new Bo("#010204",120,300),Y.environment=Jv(r,k),Y.add(new Xo("#9aabc9","#3a2614",.34));let $=new qo("#fff1dc",3.5,0,.64,.32,0);$.position.set(47,95,30),$.target.position.set(47,0,25),$.castShadow=!0,$.shadow.mapSize.set(2048,2048),$.shadow.camera.near=40,$.shadow.camera.far=140,$.shadow.bias=-4e-4,$.shadow.normalBias=.02,Y.add($,$.target);let Te=new Gr("#c9dcff",.35);Te.position.set(-40,50,-60),Y.add(Te);let pe=new Gr("#fff4e6",.55);pe.position.set(47,40,110),pe.target.position.set(47,0,25),Y.add(pe,pe.target),t.logos&&(k=Object.assign({},k),k.la||(k.la=t.logos.a),k.lh||(k.lh=t.logos.h));let X=gd(k,ue,r.capabilities.getMaxAnisotropy());Y.add(X.grp);let S=new Aa(new Rn(106,60.8),{textureWidth:256,textureHeight:256,clipBias:.002,multisample:0});S.rotation.x=-Math.PI/2,S.position.set(47,0,24),S.renderOrder=-10,S.material.colorWrite=!1,S.material.depthWrite=!1,S.getReflectionCamera(o).layers.set(0),S.getReflectionCamera(o).layers.enable(2),Y.add(S),Ui.tex.value=S.getRenderTarget().texture,Ui.mat.value=S.material.uniforms.textureMatrix.value;let _=k.c,U=k.jt||(Dl(_)>.6?"#0b0d12":"#ffffff"),se=k.co,Z=Dl(se)>.6?"#0b0d12":"#ffffff",fe=k.ppl||{},ve=(x,D)=>{let j=fe[x]||{};return{sk:j.sk||D,hr:j.hr,hs:j.hs,hb:j.hb,hp:j.hp,bd:j.bd,id:x,sc:j.ht?Math.min(1.14,Math.max(.92,j.ht/76.5)):1}},ne=[["#f4f4f4","#f4f4f4"],["#151515","#151515"],["#151515","#f2f2f2"],["#f4f4f4","#151515"],[null,"#f2f2f2"],["#c8102e","#f2f2f2"],["#8f959c","#f2f2f2"],["#f4f4f4","#a8754a"],["#1d428a","#f2f2f2"],["#e8e1cf","#f2f2f2"],[null,"#151515"],["#f4f4f4","#f4f4f4"]],K=(x,D)=>{if(!k.reel||!x.id)return[Dl(D)<.3?"#ececec":"#141414","#e9e9e9"];let j=ne[ca("but"+x.id)%ne.length];return[j[0]||D,j[1]]},Ee={ATL:"Hawks",BOS:"Celtics",BKN:"Nets",CHA:"Hornets",CHI:"Bulls",CLE:"Cavaliers",DAL:"Mavericks",DEN:"Nuggets",DET:"Pistons",GSW:"Warriors",HOU:"Rockets",IND:"Pacers",LAC:"Clippers",LAL:"Lakers",MEM:"Grizzlies",MIA:"Heat",MIL:"Bucks",MIN:"Timberwolves",NOP:"Pelicans",NYK:"Knicks",OKC:"Thunder",ORL:"Magic",PHI:"76ers",PHX:"Suns",POR:"Trail Blazers",SAC:"Kings",SAS:"Spurs",TOR:"Raptors",UTA:"Jazz",WAS:"Wizards"},He=Ee[k.t]||"",L=Ee[k.t===k.home?k.away:k.home]||"",ae=(x,D,j,re,xe,We)=>{let[tt,Ze]=K(xe,x);return _h({jersey:x,num:D,numFill:j,numEdge:Dl(j)>.5?"#0b0d12":"#ffffff",trim:j,name:re,team:We,skin:xe.sk||"#8a5a3c",hair:k.reel&&xe.hs==="b"?"":xe.hr,hs:k.reel?xe.hs:null,hb:k.reel?xe.hb:null,hp:k.reel?xe.hp:null,bd:k.reel?xe.bd:null,scale:xe.sc,shoe:tt,sole:Ze})},ie={pa:ae(_,k.j||"",U,k.short,ve(k.id),He),sc:null,ds:ae(se,"",Z,"",ve(null,"#7a4e33"),L),dp:ae(se,"",Z,"",ve(null,"#b07a55"),L)};for(let x of["pa","ds","dp"])Y.add(ie[x].root);let Ce={},Re={},De={},$e=ie.pa,ce=(x,D,j,re)=>{let xe=D[2]||D[1];return x[xe]||(x[xe]=j?ae(_,D[0]||"",U,D[1],ve(D[2]),He):ae(se,D[0]||"",Z,D[1],ve(D[2],re),L),x[xe].root.visible=!1,Y.add(x[xe].root)),x[xe]};k.plays.forEach(x=>{x.pa&&ce(Ce,x.pa,!0),x.tr&&x.tr.o&&ce(Re,x.tr.o,!1,"#7a4e33"),x.tr&&x.tr.x&&ce(De,x.tr.x,!0)});function ft(x,D){let j=x.pa?ce(Ce,x.pa,!0):$e,re=D.OB&&x.tr.o?ce(Re,x.tr.o,!1,"#7a4e33"):null,xe=D.XA&&x.tr.x?ce(De,x.tr.x,!0):null;for(let We of[Ce,Re,De])for(let tt in We){let Ze=We[tt];Ze.root.visible=Ze===j||Ze===re||Ze===xe}$e.root.visible=j===$e,D.solo&&(j.root.visible=!1),ie.pa=j,ie.ob=re,ie.xa=xe}let Qe=[["#c98f66","#2a1c13"],["#6e452d","#121010"],["#e8bc96",""]].map(([x,D])=>{let j=_h({jersey:"#8f949b",trim:"#202126",pants:"#141519",sock:"#101012",shoe:"#0d0d0f",sole:"#1d1d20",sleeve:!0,skin:x,hair:D,num:""});return Y.add(j.root),j}),ke=(()=>{let x=document.createElement("canvas");x.width=x.height=64;let D=x.getContext("2d"),j=D.createRadialGradient(32,32,1,32,32,31);return j.addColorStop(0,"rgba(0,0,0,0.8)"),j.addColorStop(.5,"rgba(0,0,0,0.38)"),j.addColorStop(1,"rgba(0,0,0,0)"),D.fillStyle=j,D.fillRect(0,0,64,64),new ni(x)})(),Et=Array.from({length:16},()=>{let x=new At(new qs(1.2,24),new yn({map:ke,color:"#000000",transparent:!0,depthWrite:!1}));return x.rotation.x=-Math.PI/2,x.renderOrder=1,x.layers.set(1),Y.add(x),x});for(let[x,D,j]of[[31.6,"#1b1f28","#e0b08a"],[62.4,"#23262e","#7f5036"]]){let re=ad({jersey:D,num:"",numFill:"#ffffff",numEdge:"#000000",skin:j,shoe:"#0c0c0e",suit:!0});re.root.position.set(x,0,-2.4),Hn(re,Qt.stand,{a:0,ph:0}),Y.add(Zv(re))}let jt={},In={},Ci=(x,D)=>{let j=(D?"t":"o")+(x[2]||x[1]);if(!In[j]){let re=D?ae(_,x[0]||"",U,x[1],ve(x[2]),He):ae(se,x[0]||"",Z,x[1],ve(x[2],"#7a4e33"),L);re.root.visible=!1,Y.add(re.root),In[j]=re}return In[j]};k.plays.forEach(x=>{(x.tm||[]).forEach(D=>Ci(D,!0)),(x.op||[]).forEach(D=>Ci(D,!1))});let Un=[],mi=[];function ar(x){let D=(x.tm||[]).map(re=>Ci(re,!0)),j=(x.op||[]).map(re=>Ci(re,!1));for(let re of[...Un,...mi])!D.includes(re)&&!j.includes(re)&&(re.root.visible=!1);Un=D,mi=j;for(let re of[...Un,...mi])re.root.visible=!0}let Ns=(()=>{let x=(D,j)=>Oe(Jt-D*Math.cos(j*Math.PI/180),at+D*Math.sin(j*Math.PI/180));return{c1:x(22,88),c2:x(22,-88),w1:x(23.8,52),w2:x(23.8,-52),t1:x(24.5,18),t2:x(24.5,-18),d1:x(6,72),d2:x(6,-72),e1:x(15.5,38),e2:x(15.5,-38)}})(),Oi={C:["d1","d2","e1","e2","w1","w2"],F:["c1","c2","w1","w2","e1","e2"],G:["w1","w2","t1","t2","c1","c2"]};function Fs(x){if(x._xs)return x._xs;let D=x.p.tm||[],j=x.p.op||[],re=[],xe=[],We=[];for(let st=-.25;st<=x.tR+.01;st+=.2)re.push(x.PA.at(st),x.SC.at(st));let tt=D.map((st,nt)=>nt).sort((st,nt)=>"CFG".indexOf(D[st][3]||"F")-"CFG".indexOf(D[nt][3]||"F"));for(let st of tt){let nt=Oi[D[st][3]]||Oi.F,qe=null,rt=-1e9;for(let Ct of nt){if(xe.includes(Ct))continue;let vt=Ns[Ct],Ht=99;for(let gt of re)Ht=Math.min(Ht,Math.hypot(vt.x-gt.x,vt.z-gt.z));for(let gt of xe)Ht=Math.min(Ht,Math.hypot(vt.x-Ns[gt].x,vt.z-Ns[gt].z));let qt=Math.min(Ht,14)-nt.indexOf(Ct)*1.2;qt>rt&&(rt=qt,qe=Ct)}xe.push(qe),We[st]=Ns[qe]}let Ze=D.map((st,nt)=>nt),mt=j.map(st=>{let nt=Ze.find(qe=>(D[qe][3]||"F")===(st[3]||"F"));return nt==null&&(nt=Ze[0]),nt!=null&&Ze.splice(Ze.indexOf(nt),1),nt==null?0:nt});return x._xs={T:We,A:mt}}function ao(x,D){if(!x.tr)return Ao(x,D);if(!x._xt){let j=Fs(x),re=x.p.tm||[],xe=x.p.op||[],We=Oe(nr,at),tt=gt=>Oe(94-gt.x,50-gt.z),Ze=x.X,mt=x.t0-.1,st=x.dur+.4,nt=[[x.PA.at(mt),5.5],[x.SC.at(mt),5.5],[Os(x,mt),5],[ds(x,mt),5],[Ze.G,8]];x.OB&&nt.push([x.OB.at(mt),7]),x.XA&&nt.push([x.XA.at(mt),5.5]);let qe=bl(xe.map((gt,Ot)=>tt(j.T[j.A[Ot]]||j.T[0]||Oe(70,25))),nt,7),rt=bl(re.map((gt,Ot)=>{let Dt=j.A.indexOf(Ot),Gn=Dt>=0?qe[Dt]:tt(j.T[Ot]||Oe(70,25));return we(Gn,Me(ut(Se(We,Gn)),3))}),[...nt,...qe.map(gt=>[gt,2.8])],5),Ct=gt=>{let Ot=[x.PA.at(gt),x.SC.at(gt),Os(x,gt),ds(x,gt)];return x.OB&&Ot.push(x.OB.at(gt)),x.XA&&Ot.push(x.XA.at(gt)),Ot},vt=rt.length,Ht=[...rt.map((gt,Ot)=>Ze.react+.2+.25*Ot),...qe.map((gt,Ot)=>Ze.react+.12+.2*Ot)],qt=rd(mt,st,[...rt,...qe],gt=>{let Ot=Ao(x,gt);return[...rt,...qe].map((Gn,ti)=>gt<Ht[ti]?Gn:(ti<vt?Ot.T[ti]:Ot.O[ti-vt])||Gn)},[...rt.map((gt,Ot)=>16+Ot%2),...qe.map((gt,Ot)=>16.5+Ot%2*.8)],22,Ct,3);x._xt={T:qt.slice(0,vt),O:qt.slice(vt)}}return{T:x._xt.T.map(j=>j.at(D)),O:x._xt.O.map(j=>j.at(D))}}function Ao(x,D){let j=Fs(x),re=Oe(Jt,at),xe=x.PA.at(D),We=x.SC.at(D),tt=x.p.tm||[],Ze=[xe,We,Os(x,D),ds(x,D)],mt=D<x.tC?xe:We,st=j.T.map((rt,Ct)=>{if(!rt)return null;let vt=ut(Se(rt,re)),Ht=$n(vt),qt=(tt[Ct][3]||"F")==="C",gt=Ht.x*(rt.x-x.O.x)+Ht.z*(rt.z-x.O.z)>=0?1:-1,Ot=.5*Math.sin(D*1.2+Ct*2.1)+gt*2.2*it((D-x.tD)/.8),Dt=.3*Math.cos(D*1.5+Ct)-(qt?4.2*it((D-x.tR-.15)/.7):0);return we(rt,we(Me(Ht,Ot),Me(vt,Dt)))}),nt=(x.p.op||[]).map((rt,Ct)=>{let vt=st[j.A[Ct]]||st[0];if(!vt)return null;let Ht=Math.max(.15,Math.min(.85,ot(Se(vt,mt))/26));return we(vt,we(Me(ut(Se(re,vt)),3),Me(ut(Se(mt,vt)),2.6*Ht)))}),qe=[...st,...nt];for(let rt=0;rt<2;rt++)for(let Ct=0;Ct<qe.length;Ct++)if(qe[Ct])for(let vt of[...Ze,...qe.filter((Ht,qt)=>qt!==Ct&&Ht)]){let Ht=Se(qe[Ct],vt),qt=ot(Ht);qt<3.2&&(qe[Ct]=we(vt,Me(qt>.001?Me(Ht,1/qt):Oe(0,1),3.2)))}return{T:qe.slice(0,st.length),O:qe.slice(st.length)}}let Ar=new nn({map:qv(),roughness:.62,metalness:0}),Nt=new At(new ii(.4,28,20),Ar);Nt.castShadow=!0,Y.add(Nt);let Us=new At(new qs(.55,24),new yn({map:Yv(),transparent:!0,depthWrite:!1}));Us.rotation.x=-Math.PI/2,Y.add(Us);let fs=k.plays.map((x,D)=>x.tr||x.k==="solo"||k.reel&&to(x.x,x.y).x<46?od(x,D,k.side):nd(x,D,k.side)),Os=(x,D)=>x.DS?x.DS.at(D):mh(x,D),ds=(x,D)=>x.DPt?x.DPt.at(D):sd(x,D),mn=(x,D)=>x.left?94-D:D,gn=(x,D)=>x.left?50-D:D;function $t(x,D,j,re){if(Math.hypot(D,j)<1e-4)return;let We=Math.atan2(D,j)-x.yaw;for(;We>Math.PI;)We-=2*Math.PI;for(;We<-Math.PI;)We+=2*Math.PI;x.yaw+=We*(re==null?1:re),x.root.rotation.y=x.yaw}function zi(x,D,j,re){x.root.position.set(mn(D,j.x),re||0,gn(D,j.z))}function ji(x,D){let j=x.at(D-.05),re=x.at(D+.05),xe=Math.hypot(re.x-j.x,re.z-j.z)/.1;return{a:Math.min(1,xe/14),v:xe,dx:re.x-j.x,dz:re.z-j.z}}function E(x,D,j){let re=j||x;jt[re]||(jt[re]=ae(_,x,U,D,ve(j),He),Y.add(jt[re].root));for(let xe in jt)jt[xe].root.visible=xe===re;ie.sc=jt[re]}let G={},Ae={ds:ie.ds,dp:ie.dp};function ee(x){let D={};for(let[j,re]of[["ds",x&&x[0]],["dp",x&&x[1]]]){if(!re){ie[j]=Ae[j],D["g"+j]=1;continue}let xe=re[2]||re[1];G[xe]||(G[xe]=ae(se,re[0]||"",Z,re[1],ve(re[2],j==="ds"?"#7a4e33":"#b07a55"),L),Y.add(G[xe].root)),ie[j]=G[xe],D[xe]=1}for(let j in G)G[j].root.visible=!!D[j];Ae.ds.root.visible=!!D.gds,Ae.dp.root.visible=!!D.gdp}function J(x,D,j,re){let xe=x.mo||(x.mo={});if(j){let tt=re?0:it((D-7)/3);if(xe.rd=tt,tt>0&&(xe.rn=(xe.rn||0)+P*Math.min(1.6,D/sn.run.speed),xe.rcyc=(xe.rn%sn.run.dur+sn.run.dur)%sn.run.dur/sn.run.dur),tt>=1)return xe.drc=null,pi(sn.run,xe.rn,v.b);let Ze=D>1.6&&!re?sn.dribble:sn.cross,mt="dr_"+Ze.name;return xe[mt]=(xe[mt]||0)+P*(Ze===sn.dribble?Math.min(2.2,D/Ze.speed):1),xe.drc=tt>=.5?null:Ze,xe.drt=xe[mt],pi(Ze,xe[mt],v.a),tt>0&&(pi(sn.run,xe.rn,v.b),Mh(v.a,v.b,tt)),v.a}if(D<1.2)return null;xe.wk=(xe.wk||0)+P*D/sn.walk.speed,xe.rn=(xe.rn||0)+P*Math.min(1.6,D/sn.run.speed);let We=it((D-5.5)/1.5);if(We<1&&pi(sn.walk,xe.wk,v.a),We>0)if(pi(sn.run,xe.rn,v.b),We<1)Mh(v.a,v.b,We);else return v.b;return v.a}let Ne=new R,Ge=new R,Le=new R,Ve=new R(0,-.32,.07),dt=new _n,Mt=new R(1,0,0),Ft=new R,et=new R,It=new R,rn=(x,D,j)=>j.copy(Ve).applyMatrix4(x.arms[D].hd.matrixWorld);function Zt(x,D){return x.root.updateMatrixWorld(!0),rn(x,"L",Ne),rn(x,"R",Ge),D.addVectors(Ne,Ge).multiplyScalar(.5),D.x+=Math.sin(x.yaw)*.12,D.z+=Math.cos(x.yaw)*.12,D}function on(x,D,j,re){x.root.updateMatrixWorld(!0);let xe=D.ev.drib,We=D.dur,tt=(j%We+We)%We,Ze=xe.length,mt=x.root.scale.x,st=.42*mt,nt=Math.sin(x.yaw)*.12,qe=Math.cos(x.yaw)*.12,rt=-1;for(let un=0;un<Ze;un++)tt>=xe[un][0]&&(rt=un);let Ct,vt,Ht,qt;if(rt<0)Ct=xe[Ze-1][2]-We,vt=xe[Ze-1][1],Ht=xe[0][0],qt=xe[0][1];else{Ct=xe[rt][2],vt=xe[rt][1];let un=rt+1<Ze?rt+1:0;Ht=xe[un][0]+(rt+1<Ze?0:We),qt=xe[un][1]}let gt=rn(x,vt?"R":"L",Ne);if(tt<Ct)return re.set(gt.x+nt,gt.y-st,gt.z+qe);let Ot=rn(x,qt?"R":"L",Ge),Dt=Math.min(1,(tt-Ct)/Math.max(.05,Ht-Ct)),Gn=Math.max(0,gt.y-st-.4),ti=Math.max(0,Ot.y-st-.4),Cn=Gn/Math.max(.01,Gn+ti),On=Dt<Cn?.4+Gn*(1-Dt/Math.max(.01,Cn)):.4+ti*((Dt-Cn)/Math.max(.01,1-Cn));return re.set(gt.x+(Ot.x-gt.x)*Dt+nt,On,gt.z+(Ot.z-gt.z)*Dt+qe)}let Mn=new _n,je=new yi;function En(x,D){let j=x.mo;if(!j||!(j.rd>0)||!(D>0))return;let re=Math.pow(Math.sin(Math.PI*j.rcyc),2),xe=j.rd*D;j.rbp=re,je.set(-.68+.36*re,0,-.3),Mn.setFromEuler(je),x.arms.R.sh.quaternion.slerp(Mn,xe),je.set(-1+.62*re,0,0),Mn.setFromEuler(je),x.arms.R.el.quaternion.slerp(Mn,xe)}function Yt(x,D){x.root.updateMatrixWorld(!0),rn(x,"R",Ge);let j=x.mo.rbp||0,re=.2+1.15*j;return D.set(Ge.x+Math.sin(x.yaw)*re,.4+Math.max(0,Ge.y-.42*x.root.scale.x-.4)*(1-j),Ge.z+Math.cos(x.yaw)*re)}function $i(x,D,j){return x.root.updateMatrixWorld(!0),rn(x,"R",Ge),j.set(Ge.x+Math.sin(x.yaw)*.12,.4+Math.max(0,Ge.y-.42*x.root.scale.x-.4)*(1-D),Ge.z+Math.cos(x.yaw)*.12),j}function hn(x,D,j){let re=Math.atan2(D.x-x.root.position.x,D.z-x.root.position.z)-x.yaw;for(;re>Math.PI;)re-=2*Math.PI;for(;re<-Math.PI;)re+=2*Math.PI;re=Math.max(-1.2,Math.min(1.2,re))*j,x.neck.rotation.y=re*.4,x.head.rotation.y=re*.6}function zs(x,D,j){let re=x.mo||(x.mo={}),xe=it((D.v-6.5)/2.5);if(re.sl=(re.sl||0)+P*Math.min(1.8,D.v/sn.slide.speed),xe<1){let We=it((D.v-1.5)/2)*.85*(1-xe)*(1-j);We>0&&bn(x,pi(sn.slide,re.sl,v.a),We)}if(xe>0){let We=J(x,D.v,!1);We&&bn(x,We,xe,xe*(1-j))}}function gi(x,D,j,re){let xe=no(D,j),We=xe.at(re),tt=ji(xe,re),Ze=D.X,mt=D.left?-1:1,st=D.H0===j,nt=Nt.position;if(zi(x,D,We),st&&re<D.tG+.02)if(Ze.ic&&re>D.tSt){$t(x,mt,0,.2),Hn(x,Qt.hold,{a:tt.a,ph:re*2*Math.PI*1.6});let qe=J(x,tt.v,!1);qe&&bn(x,qe,it((tt.v-1.2)/1.5)*.8)}else if(Ze.steal){let qe=D.OB.at(re);$t(x,mt*(qe.x-We.x),mt*(qe.z-We.z),.35);let rt=it((re-(D.tSt-.24))/.14)*(1-it((re-(D.tSt+.1))/.2));Hn(x,rt>0?Rs([[Qt.defend,1-rt],[Qt.reach,rt]]):Qt.defend,{a:tt.a*.6,ph:re*2*Math.PI*1.9}),zs(x,tt,rt)}else $t(x,mt,0,.12),Hn(x,Qt.hold,{a:0,ph:0});else if(st&&Ze.tThrow!=null&&re<Ze.tThrow+.35){let qe=Ze.tThrow,rt=no(D,D.CH).at(Ze.tO),Ct=Se(rt,We);$t(x,mt*Ct.x,mt*Ct.z,.3);let vt=it((re-(qe-.5))/.16)*(1-it((re-(qe+.3))/.25));Hn(x,Rs([[Qt.hold,1-vt],[Qt.pass,vt*1.6]]),{a:tt.a,ph:re*2*Math.PI*1.5}),vt>0&&bn(x,pi(sn.pass,re-qe+sn.pass.ev.release,v.b),vt,vt,vt*(1-it((tt.v-2)/3)))}else if(!st&&re<Ze.react)$t(x,nt.x-x.root.position.x,nt.z-x.root.position.z,.25),Hn(x,Qt.defend,{a:tt.a*.7,ph:re*2*Math.PI*1.9}),zs(x,tt,0);else{tt.v>1.5?$t(x,mt*tt.dx,mt*tt.dz,.25):$t(x,nt.x-x.root.position.x,nt.z-x.root.position.z,.2),Hn(x,Qt.stand,{a:tt.a,ph:re*2*Math.PI*1.55});let qe=J(x,tt.v,!1);qe&&bn(x,qe,it((tt.v-1.2)/1.5))}hn(x,nt,.9)}function es(x,D){let j=ie.ob,re=x.OB.at(D),xe=ji(x.OB,D),We=x.left?-1:1;zi(j,x,re);let tt=x.X,Ze=tt.ic?tt.tPass:null;if(Ze!=null&&D>Ze-.5&&D<Ze+.55){let mt=x.SC&&no(x,x.H0).at(x.tSt),st=Se(mt,re);$t(j,We*st.x,We*st.z,.35);let nt=it((D-(Ze-.5))/.16)*(1-it((D-(Ze+.3))/.25));Hn(j,Rs([[Qt.stand,1-nt],[Qt.pass,nt*1.6]]),{a:xe.a,ph:D*2*Math.PI*1.55},D<Ze-.05?{bp:.5}:null),D<Ze-.05&&(bn(j,J(j,xe.v,!0),1-nt),En(j,1-nt)),nt>0&&bn(j,pi(sn.pass,D-Ze+sn.pass.ev.release,v.b),nt,nt,nt*(1-it((xe.v-2)/3)))}else if(D<(Ze!=null?Ze:x.tSt))xe.v>1.2&&$t(j,We*xe.dx,We*xe.dz,.3),Hn(j,Qt.stand,{a:xe.a,ph:D*2*Math.PI*1.55},{bp:.5}),bn(j,J(j,xe.v,!0),1),En(j,1);else{xe.v>2?$t(j,We*xe.dx,We*xe.dz,.25):$t(j,Nt.position.x-j.root.position.x,Nt.position.z-j.root.position.z,.3),Hn(j,Qt.stand,{a:xe.a,ph:D*2*Math.PI*1.6});let mt=J(j,xe.v,!1);mt&&bn(j,mt,it((xe.v-1.2)/1.5))}hn(j,Nt.position,.9)}function Xt(x,D){let j=Oe(Jt,at),re=x.p,xe=re.f==="d"||re.f==="l",We=x.tr,tt=x.X;E(re.j||"",re.n,re.id),ee(re.dd),ar(re),ft(re,x),x.solo&&(ie.dp.root.visible=!1);let Ze=We&&!x.solo&&D<(x.H0==="P"?x.tG+.02:x.tH),mt=We&&(x.H0==="S"?D<x.tG+.02||x.CH!=="S"&&D<tt.tThrow+.3:D<tt.react),st=x.PA.at(D),nt=ji(x.PA,D),qe=ie.pa,rt=Se(x.SC.at(x.tC),st),Ct=Math.max(0,1-Math.abs(D-x.tP)/.22),vt=D<x.tP-.05&&(!We||D>=x.tH)&&!x.pHold,Ht=Math.abs(Math.sin(Math.PI*D/.34)),qt=vt?1-it((D-(x.tP-.32))/.26):0;if(Ze)gi(qe,x,"P",D);else if(!x.solo){if(zi(qe,x,st),D<x.tD-.05&&!We){let zt=Se(j,st);$t(qe,(x.left?-1:1)*zt.x,(x.left?-1:1)*zt.z,.2)}else D<x.tP-.18&&nt.v>1.5?$t(qe,(x.left?-1:1)*nt.dx,(x.left?-1:1)*nt.dz,.25):$t(qe,(x.left?-1:1)*rt.x,(x.left?-1:1)*rt.z,.3);if(Hn(qe,Rs([[Qt.stand,1-Ct],[Qt.pass,Ct*1.6]]),{a:nt.a,ph:D*2*Math.PI*1.55},vt?{bp:Ht}:null),qt>0)bn(qe,J(qe,nt.v,!0,D<x.tD&&!We),qt),En(qe,qt);else if(D>x.tP+.3){let zt=J(qe,nt.v,!1);zt&&bn(qe,zt,it((nt.v-1.2)/1.5))}let Be=it((D-(x.tP-.5))/.16)*(1-it((D-(x.tP+.3))/.25));Be>0&&bn(qe,pi(sn.pass,D-x.tP+sn.pass.ev.release,v.b),Be,Be,Be*(1-it((nt.v-2)/3)))}let gt=x.SC.at(D),Ot=ji(x.SC,D),Dt=ie.sc,Gn=Fi(x.J,D),ti=re.f==="j"?sn.jumpShot:xe||re.f==="f"?sn.layup:null,Cn=0,On=0,un=re.f==="d";if(ti){let Be=x.tR-ti.ev.release+(re.f==="j"?re.m==="step"||re.m==="pull"?.85:.55:.5);Cn=it((D-Be)/.25)*(1-it((D-(x.ev.make+.45))/.4)),un&&(On=it((D-(x.tR-.22))/.16)*(1-it((D-(x.tR+.2))/.25)))}let ps=un?Gn*Math.max(.3,Math.min(3,10.55-Dt.root.scale.x*Wv)):Gn*(1-Cn);if(re.m==="step"){let Be=(D-(x.tC+.31))/.22;Be>0&&Be<1&&(ps+=.5*4*Be*(1-Be))}zi(Dt,x,gt,ps);let ai=Se(j,gt);if(!mt)if(x.bk&&D>x.bk[0]&&D<x.bk[1])$t(Dt,-(x.left?-1:1)*ai.x,-(x.left?-1:1)*ai.z,.3);else if(x.solo&&D<x.tC&&(x.tAt==null||D<x.tAt))$t(Dt,(x.left?-1:1)*ai.x,(x.left?-1:1)*ai.z,.3);else if(D<x.tC-.25&&Ot.v>1.2)$t(Dt,(x.left?-1:1)*Ot.dx,(x.left?-1:1)*Ot.dz,.3);else if(D<x.tC&&!x.solo)$t(Dt,(x.left?-1:1)*(st.x-gt.x),(x.left?-1:1)*(st.z-gt.z),.25);else if(re.m==="turn"&&D<x.tC+.56){let Be=x.left?-1:1,zt=Math.atan2(Be*(st.x-gt.x),Be*(st.z-gt.z)),Pt=Math.atan2(Be*ai.x,Be*ai.z)-zt;for(;Pt>Math.PI;)Pt-=2*Math.PI;for(;Pt<-Math.PI;)Pt+=2*Math.PI;Dt.yaw=zt+Pt*it((D-(x.tC+.28))/.26),Dt.root.rotation.y=Dt.yaw}else $t(Dt,(x.left?-1:1)*ai.x,(x.left?-1:1)*ai.z,.3);let ts;if(D<x.tC-.15)ts=[[Qt.stand,1]];else if(D<x.tR)ts=un&&D>x.tR-.24?[[Qt.dunk,1]]:[[Qt.hold,1]];else if(xe){let Be=it((D-x.tR-.02)/.14);ts=un?[[Qt.dunk,1-Be],[Qt.slam,Be]]:[[Qt.layup,1]]}else{let Be=eo((D-x.tR+.14)/.22);ts=[[Qt.setShot,1-Be],[Qt.release,Be]]}if(D>x.ev.make+.35){let Be=eo((D-x.ev.make-.35)/.3);ts=[[x.I>=1||re.p===3?Qt.celebrate:Qt.stand,Be],...ts.map(([Wt,Pt])=>[Wt,Pt*(1-Be)])]}let Il=ps>.15,Bl=x.B.some(Be=>Be.k==="drib"&&Be.w==="S"&&D>=Be.a&&D<Be.b);if(Hn(Dt,Rs(ts),{a:Il?0:Ot.a,ph:D*2*Math.PI*1.6},Bl?{bp:Ht}:null),Cn<1&&!mt){if(Bl)bn(Dt,J(Dt,Ot.v,!0,x.solo&&x.tAt!=null&&D<x.tAt),1-Cn),En(Dt,1-Cn);else if(D<x.tC-.1){let Be=J(Dt,Ot.v,!1);Be&&bn(Dt,Be,(1-Cn)*it((Ot.v-1.2)/1.5))}}if(Cn>0&&bn(Dt,pi(ti,D-x.tR+ti.ev.release,v.b),Cn,un?Cn*(1-On):Cn),re.f==="j"&&(re.fl||"").indexOf("f")>=0){let Be=it((D-(x.tR-.3))/.24)*(1-it((D-(x.tR+.22))/.26));Be>0&&Dt.pelvis.quaternion.premultiply(dt.setFromAxisAngle(Mt,-.32*Be))}mt&&gi(Dt,x,"S",D),x.OB&&ie.ob&&es(x,D),x.XA&&ie.xa&&gi(ie.xa,x,"X",D);let Ll=Os(x,D),Nl=ds(x,D),lo=Fi(x.JD,D);zi(ie.ds,x,Ll,lo),zi(ie.dp,x,Nl);let co=ji({at:Be=>Os(x,Be)},D),ho=ji({at:Be=>ds(x,Be)},D),Fl=We&&D<tt.react+.1;if(Fl)for(let Be of[ie.ds,ie.dp])$t(Be,Nt.position.x-Be.root.position.x,Nt.position.z-Be.root.position.z,.3);else co.v>8&&lo<.1?$t(ie.ds,(x.left?-1:1)*co.dx,(x.left?-1:1)*co.dz,.3):$t(ie.ds,(x.left?-1:1)*(gt.x-Ll.x),(x.left?-1:1)*(gt.z-Ll.z),.35);Fl||(We&&ho.v>8?$t(ie.dp,(x.left?-1:1)*ho.dx,(x.left?-1:1)*ho.dz,.3):$t(ie.dp,(x.left?-1:1)*(st.x-Nl.x),(x.left?-1:1)*(st.z-Nl.z),.35));let pa=Math.max(lo>.1?1:0,re.f==="j"?it((D-(x.tR-.55))/.3)*(1-it((D-(x.ev.make+.2))/.4)):0),Ul=Fl?Qt.stand:Qt.defend;Hn(ie.ds,pa>0?Rs([[Ul,1-pa],[Qt.contest,pa]]):Ul,{a:lo>.1?0:co.a*.7,ph:D*2*Math.PI*1.9}),Hn(ie.dp,Ul,{a:ho.a*.7,ph:D*2*Math.PI*1.9});for(let[Be,zt,Wt,Pt]of[[ie.ds,co,lo,pa],[ie.dp,ho,0,0]]){if(Wt>.1)continue;let en=Be.mo||(Be.mo={}),cn=it((zt.v-6.5)/2.5);if(en.sl=(en.sl||0)+P*Math.min(1.8,zt.v/sn.slide.speed),cn<1){let Vn=it((zt.v-1.5)/2)*.85*(1-cn)*(1-Pt);Vn>0&&bn(Be,pi(sn.slide,en.sl,v.a),Vn)}if(cn>0){let Vn=J(Be,zt.v,!1);Vn&&bn(Be,Vn,cn,cn*(1-Pt))}}let lr={P:qe,S:Dt,O:ie.ob||Dt,X:ie.xa||Dt},Nh=x.B.find(Be=>D>=Be.a&&D<Be.b)||x.B[x.B.length-1],Fh=(lr[Nh.w]||Dt).yaw,Uh=Math.sin(Fh),Oh=Math.cos(Fh),wd=-Oh,Sd=Uh,ma={x:(Uh*.75+wd*.38)*(x.left?-1:1),z:(Oh*.75+Sd*.38)*(x.left?-1:1)},uo=Ps(x,D,ma);Nt.position.set(mn(x,uo[0]),uo[1],gn(x,uo[2]));let xn=Nh;if(xn.k==="drib"){let Be=xn.w==="P",zt=xn.w==="O",Wt=lr[xn.w]||Dt,Pt=Be?qt:zt?1:Bl?1-Cn:0,en=zt?0:Be?it((D-(x.tP-.3))/.18):Math.max(Cn,it((D-(xn.b-.25))/.2));Pt>.5&&Wt.mo&&Wt.mo.rd>=.5?Yt(Wt,Nt.position):Pt>.5&&Wt.mo&&Wt.mo.drc?on(Wt,Wt.mo.drc,Wt.mo.drt,Nt.position):$i(Wt,Math.abs(Math.sin(Math.PI*(D-xn.a)/.34)),Nt.position),en>0&&Nt.position.lerp(Zt(Wt,Le),en)}else if(xn.k==="hold"&&lr[xn.w])Zt(lr[xn.w],Nt.position);else if(xn.pass||xn.poke){let Be=it((D-xn.a)/(xn.poke?.06:.14)),zt=it((xn.b-D)/.16);Be<1&&Nt.position.lerpVectors(Zt(lr[xn.p.w]||qe,Le),Nt.position,Be),zt<1&&Nt.position.lerpVectors(Zt(lr[xn.q&&xn.q.w||"S"]||Dt,Le),Nt.position,zt)}else(xn.k==="air"||xn.k==="line")&&xn.a>=x.tR-.01&&D-x.tR<.3&&Nt.position.lerpVectors(Zt(Dt,Le),Nt.position,un?it((D-(x.tR+.03))/.09):it((D-x.tR)/.28));et.subVectors(Nt.position,Ft),Ft.copy(Nt.position);let zh=Math.min(30,Math.hypot(et.x,et.z)/P);zh>.5&&xn.k!=="hold"&&(It.set(-et.z,0,et.x).normalize(),xn.k==="drib"?Nt.rotateOnWorldAxis(It.negate(),zh/.4*P*.5):Nt.rotateOnWorldAxis(It,15.7*P*(xn.k==="fall"?.35:1))),Us.position.set(Nt.position.x,.02,Nt.position.z),Us.material.opacity=Math.max(.15,1-uo[1]/14);let fo={x:Nt.position.x,z:Nt.position.z},kh=Be=>{let zt=Ps(x,Math.max(x.t0!=null?x.t0:0,Be),ma),Wt=mn(x,zt[0]),Pt=gn(x,zt[2]),en=x.left?-1:1;return[[(x.left?0:94)+en*2.6,Math.min(44,Math.max(6,25+(Pt-25)*.45-5))],[Math.min(90,Math.max(4,Wt-en*13)),52.6],[Math.min(90,Math.max(4,Wt-en*3)),-2.6]]},bd=kh(D-.7),Hh=kh(D-.8);if(Qe.forEach((Be,zt)=>{let[Wt,Pt]=bd[zt],en=Math.hypot(Wt-Hh[zt][0],Pt-Hh[zt][1])/.1;Be.root.position.set(Wt,0,Pt),$t(Be,Nt.position.x-Wt,Nt.position.z-Pt,.2),Hn(Be,Qt.stand,{a:Math.min(1,en/11),ph:D*2*Math.PI*1.35});let cn=J(Be,en,!1);cn&&bn(Be,cn,it((en-1)/1.5)),hn(Be,fo,.9)}),Un.length||mi.length){let Be=ao(x,D),zt=ao(x,D-.06),Wt=x.I>=1&&D>x.ev.make+.4;Un.forEach((Pt,en)=>{let cn=Be.T[en],Vn=zt.T[en];if(!cn){Pt.root.visible=!1;return}zi(Pt,x,cn);let Ti=Math.hypot(cn.x-Vn.x,cn.z-Vn.z)/.06;Ti>2.6?$t(Pt,(x.left?-1:1)*(cn.x-Vn.x),(x.left?-1:1)*(cn.z-Vn.z),.2):$t(Pt,fo.x-Pt.root.position.x,fo.z-Pt.root.position.z,.12),Hn(Pt,Wt?Rs([[Qt.stand,.4],[Qt.celebrate,.6]]):Qt.stand,{a:Math.min(1,Ti/14),ph:D*2*Math.PI*1.4+en});let go=J(Pt,Ti,!1);go&&bn(Pt,go,it((Ti-1)/1.5)),hn(Pt,fo,.9)}),mi.forEach((Pt,en)=>{let cn=Be.O[en],Vn=zt.O[en];if(!cn){Pt.root.visible=!1;return}zi(Pt,x,cn);let Ti=Math.hypot(cn.x-Vn.x,cn.z-Vn.z)/.06,go=Be.T[Fs(x).A[en]]||cn,Pd=(go.x+(D<x.tC?st.x:gt.x))/2-cn.x,Rd=(go.z+(D<x.tC?st.z:gt.z))/2-cn.z;$t(Pt,(x.left?-1:1)*Pd,(x.left?-1:1)*Rd,.15),Hn(Pt,Qt.defend,{a:Math.min(1,Ti/14)*.7,ph:D*2*Math.PI*1.9+en});let zl=Pt.mo||(Pt.mo={});zl.sl=(zl.sl||0)+P*Math.min(1.8,Ti/sn.slide.speed);let qh=it((Ti-1.5)/2)*.85;qh>0&&bn(Pt,pi(sn.slide,zl.sl,v.a),qh),hn(Pt,fo,.9)})}let Gh=[qe,Dt,ie.ds,ie.dp,...Qe,...Un,...mi,ie.ob,ie.xa].filter(Boolean);Gh.forEach((Be,zt)=>{let Wt=Et[zt];if(!Wt)return;let Pt=Be.root.position.y,en=Be.root.scale.x*(1+Pt*.12);Wt.position.set(Be.root.position.x,.012,Be.root.position.z),Wt.scale.set(en,en,en),Wt.material.opacity=Be.root.visible?.62*Math.max(0,1-Pt/5):0});for(let Be=Gh.length;Be<Et.length;Be++)Et[Be].material.opacity=0;let Ed={x:mn(x,Jt),z:gn(x,at)},Ol={x:Nt.position.x,z:Nt.position.z};mt||hn(Dt,D<x.tC&&!x.solo?qe.root.position:Ed,1),!Ze&&!x.solo&&hn(qe,D<x.tP?Dt.root.position:Ol,.8),hn(ie.ds,Ol,.9),hn(ie.dp,Ol,.9);let po=(Be,zt,Wt)=>it((Wt-Be)/(zt-Be));Dt.arms.R.hd.rotation.x=xe?.5*po(x.tR,x.tR+.15,D)-.5*po(x.ev.make+.2,x.ev.make+.5,D):-.75*po(x.tC,x.tC+.25,D)+1.75*po(x.tR-.1,x.tR+.06,D)-1*po(x.ev.make+.25,x.ev.make+.7,D);let Cd=X.baskets[x.left?1:0].net,Td=x.left?94-88.75:88.75,mo=D-x.ev.make+.12,Vh=0,Xh=0,Wh=0,Qh=0;if(mo>0&&mo<2.2){let Be=Ps(x,x.ev.make-.08,ma),zt=Ps(x,x.ev.make,ma),Wt=mn(x,zt[0])-mn(x,Be[0]),Pt=gn(x,zt[2])-gn(x,Be[2]),en=Math.hypot(Wt,Pt)||1;Wt/=en,Pt/=en;let cn=.38*Math.exp(-mo*2.6)*Math.sin(mo*11.5);Vh=Wt*cn,Xh=Pt*cn;let Vn=Nt.position.y,Ti=Math.hypot(Nt.position.x-Td,Nt.position.z-25)<.8&&Vn<10.1&&Vn>8.2;Wh=Ti?.28:0,Qh=Ti?.25:.12*Math.exp(-mo*4)}return Dh(Cd,Vh,Xh,Wh,Qh),uo}function Bn(x,D,j){let re=x.PA.at(D),xe=x.SC.at(D),We=[re,xe,Oe(j[0],j[2]),Oe(Jt,at)],tt=Math.atan(Math.tan(o.fov*Math.PI/360)*o.aspect)*.86,Ze=.3*j[2]+.25*xe.z+.2*re.z+.25*at,mt=Math.min(...We.map(vt=>vt.x)),st=22,nt=0;for(let vt=0;vt<14;vt++){nt=mt-st;let Ht=0;for(let qt of We)Ht=Math.max(Ht,Math.abs(Math.atan2(qt.z-Ze,qt.x-nt)));if(Ht<tt)break;st+=3}let qe=Math.max(...We.map(vt=>vt.x))*.6+(nt+st)*.4,rt=new R(nt,9+st*.12,Ze),Ct=new R(qe+4,7.4,.7*Ze+.3*at);return x.left&&(rt.set(94-rt.x,rt.y,50-rt.z),Ct.set(94-Ct.x,Ct.y,50-Ct.z)),{pos:rt,look:Ct}}function ei(x,D,j){let re=x.left?-1:1,xe=x.PA.at(D),We=x.SC.at(D),tt=[new R(mn(x,j[0]),j[1],gn(x,j[2])),new R(mn(x,xe.x),3,gn(x,xe.z)),new R(mn(x,We.x),3,gn(x,We.z)),new R(mn(x,Jt),10,gn(x,at))],Ze=1-it((D-(x.tP-.7))/.5),mt=it((D-(x.tC-.1))/.45),st=Math.max(0,1-Ze-mt),nt=[.55*Ze+.45*st+.5*mt,.35*Ze+.2*st+.04*mt,.05*Ze+.3*st+.38*mt,.05*Ze+.05*st+.08*mt],qe=new R;nt.forEach((On,un)=>qe.addScaledVector(tt[un],On)),qe.y=3.4;let rt=[tt[0],tt[1],tt[2]].filter((On,un)=>un===0||(un===1?Ze+st>.3:mt+st>.3));if(x.solo&&(rt=[tt[0],tt[2]]),x.heave&&D>x.tR+.2){let On=it((D-x.tR-.2)/.6);qe.lerp(new R().addScaledVector(tt[0],.45).addScaledVector(tt[3],.55),On),qe.y=3.4+3.2*On,rt=On>.5?[tt[0],tt[3]]:rt}if(x.tr){let On=1-it((D-x.tH)/.6),un=D<x.tSt&&x.OB?x.OB.at(D):no(x,x.H0).at(D),ps=new R(mn(x,un.x),3,gn(x,un.z)),ai=Ps(x,D-.1),ts=Ps(x,D+.1),Il=Math.max(-5,Math.min(5,(ts[0]-ai[0])/.2*.28))*re;On>0&&(qe.lerp(new R().addScaledVector(tt[0],.7).addScaledVector(ps,.3),On),qe.y=3.4,rt=On>.5?[tt[0],ps]:rt),D<x.tC&&(qe.x+=Il)}let Ct=new R(-.3*re,.47,.83).normalize(),vt=o.fov*Math.PI/360,Ht=Math.atan(Math.tan(vt)*o.aspect),qt=new R,gt=new R,Ot=new R,Dt=new R,Gn=new R,ti=new R(0,1,0),Cn=23;for(let On=0;On<10;On++){qt.copy(qe).addScaledVector(Ct,Cn),gt.subVectors(qe,qt).normalize(),Ot.crossVectors(gt,ti).normalize(),Dt.crossVectors(Ot,gt);let un=!0;for(let ps of rt){Gn.subVectors(ps,qt);let ai=Gn.dot(gt);if(Math.abs(Gn.dot(Ot)/ai)>Math.tan(Ht)*.78||Math.abs(Gn.dot(Dt)/ai)>Math.tan(vt)*.74){un=!1;break}}if(un)break;Cn+=3}return{pos:qt.clone(),look:qe.clone()}}function ln(x,D,j,re){re=re||"top";let xe=re==="top"?.14:.06,We=x.left?-1:1,tt=x.t0!=null?x.t0+.1:0;D=Math.max(0,(D-xe)/(1-xe));let Ze=D*D*D*(D*(D*6-15)+10),mt=ei(x,tt,j),st=Ps(x,tt),nt=mn(x,st[0]),qe=gn(x,st[2]),rt,Ct,vt=1.5;re==="base"?(rt=new R(47+We*60,27,25+5*We),Ct=new R(nt,3,qe),vt=1):re==="side"?(rt=new R(nt-We*6,4.6,57),Ct=new R(nt+We*4,4.2,Math.min(30,qe)),vt=.7):re==="corner"?(rt=new R(47+We*55,9,54),Ct=new R(nt,3.5,qe),vt=1.2):(rt=new R(-38,55,25),Ct=new R(50,32,25),x.left&&(rt.set(132,55,25),Ct.set(44,32,25)));let Ht=new R().lerpVectors(rt,mt.pos,Ze);return Ht.y=rt.y+(mt.pos.y-rt.y)*Math.pow(Ze,vt),{pos:Ht,look:new R().lerpVectors(Ct,mt.look,Ze)}}function wn(x,D,j){let re=Oe(Jt,at),xe=x.SC.at(Math.min(D,x.tR)),We="dlfh".indexOf(x.p.f)>=0,tt=new R(mn(x,j[0]),j[1],gn(x,j[2]));if(We){let qe=xe.z>at?-1:1,rt=x.SC.at(D),Ct=it((D-(x.tR-.4))/.4),vt=new R(mn(x,rt.x),5.2+Fi(x.J,D)*.8,gn(x,rt.z)),Ht=new R(mn(x,Jt),9.6,gn(x,at)),qt=tt.clone();return qt.y=Math.min(qt.y,10.5),{pos:new R(mn(x,Jt+4.2),6,gn(x,at+qe*13.5)),look:vt.lerp(Ht,.3+.45*Ct).lerp(qt,.2)}}let Ze=ut(Se(xe,re)),mt=$n(Ze),st=we(xe,we(Me(Ze,9.5),Me(mt,3.2))),nt=we(xe,Me(Se(re,xe),.42));return{pos:new R(mn(x,st.x),6.2,gn(x,st.z)),look:new R(mn(x,nt.x),7.5,gn(x,nt.z)).lerp(tt,.5)}}function xi(x,D,j){let re=new R(mn(x,j[0]),0,gn(x,j[2]));return{pos:new R(mn(x,Jt+22),24,gn(x,at)*.65+re.z*.35),look:new R(re.x,4,re.z*.8+gn(x,at)*.2)}}function da(x){let D=fs[x].p;X.jumbo.update(D,!1),Ih(D)}let Lh=()=>[...["pa","sc","ds","dp","ob","xa"].map(x=>ie[x]),...Un,...mi].filter(Boolean);function Md(){let x={};for(let j of["pa","sc","ds","dp","ob","xa"])ie[j]&&ie[j].root.visible&&(x[j]=ie[j].root.position.toArray().map(re=>+re.toFixed(2)));if(x.ball=Nt.position.toArray().map(j=>+j.toFixed(2)),ie.sc&&(x.scS=+ie.sc.root.scale.x.toFixed(3)),x.x=[...Un,...mi].filter(j=>j.root.visible).map(j=>j.root.position.toArray().map(re=>+re.toFixed(2))),ie.sc){let j=new _n;ie.sc.pelvis.getWorldQuaternion(j);let re=new R(0,1,0).applyQuaternion(j),xe=new R(0,0,1).applyQuaternion(ie.sc.root.quaternion);x.lean=+re.dot(xe).toFixed(3),x.fw=xe.toArray().map(We=>+We.toFixed(2))}let D=new R;return x.hd=Lh().filter(j=>j.root.visible).map(j=>{j.head.getWorldPosition(D);let re=new _n;j.head.getWorldQuaternion(re);let xe=new R(0,0,1).applyQuaternion(re);return[...D.toArray().map(We=>+We.toFixed(2)),+xe.x.toFixed(2),+xe.z.toFixed(2),j.nm,+j.root.scale.x.toFixed(3)]}),x}return{D:k,scene:Y,arena:X,refl:S,PL:fs,pose:Xt,camTV:ei,introCam:ln,replayCam:wn,baseCam:xi,caption:da,figs:Md,figList:Lh}}function V(k){let ue=n.getBoundingClientRect(),Y=r.getPixelRatio(),$=Math.max(64,Math.round(Math.max(10,ue.width)*Y*b)),Te=Math.max(64,Math.round(Math.max(10,ue.height)*Y*b));k.refl.getRenderTarget().setSize($,Te),Ui.texel.value.set(1/$,1/Te)}function me(){let k=n.getBoundingClientRect(),ue=Math.round(k.width),Y=Math.round(k.height);if(!(ue<10||Y<10)){r.setSize(ue,Y,!1),o.aspect=ue/Y,o.fov=ue/Y<.7?50:42,o.updateProjectionMatrix();for(let $ of N)$&&V($)}}let le=3,he=.42,ge=["base","cut","side","corner"],Pe=I?e.order:T[0].plays.map((k,ue)=>[0,ue]),ye=[];Pe.forEach(([k,ue],Y)=>{let $=Y?Pe[Y-1][0]:-1,Te=I?Y===0?"top":ge[(Y-1)%ge.length]:"top";(I?(k!==$||Y===0)&&!Bh:Y===0&&t.intro!==!1&&!Bh)&&Te!=="cut"&&ye.push({k:"intro",g:k,i:ue,r:Y,ik:Te,dur:I?Te==="top"?le:2.4:_d}),ye.push({k:"live",g:k,i:ue,r:Y}),I&&ye.push({k:"replay",g:k,i:ue,r:Y})});let oe=t.camera==="tv"||t.camera==="base"?t.camera:"auto",B=0,W=0,de=null,te=null,_e=-1,Ue=null,Ie=k=>F(k.g).PL[k.i],Fe=k=>{let ue=Ie(k).t0;return ue!=null?ue:-.25},Je=k=>k.k==="replay"?Ie(k).tR-1.15:k.k==="live"?Fe(k)-(B>0&&ye[B-1].k==="intro"&&ye[B-1].i===k.i?.1:0):Fe(k)-.1,Ye=k=>k.k==="intro"?k.dur:k.k==="replay"?(Ie(k).ev.make+.75-Je(k))/he:(Ie(k).dur+Qv-Je(k))/vd,Bt=k=>k.k==="intro"?Fe(k)-.1:Je(k)+W*(k.k==="replay"?he:vd),lt=k=>k.k==="replay"&&oe!=="auto";function Ut(k){let ue=ye[B];B=(k+ye.length)%ye.length,W=0;let Y=ye[B],$=0;for(;lt(Y)&&$++<ye.length;)B=(B+1)%ye.length,Y=ye[B];let Te=F(Y.g);if(Y.k==="live"&&ue&&ue.k==="intro"&&ue.i===Y.i&&ue.g===Y.g||(d.init=!1),I&&(!ue||ue.r!==Y.r)){let pe=Pe[Y.r][0],X=Pe[(Y.r+1)%Pe.length][0];for(let S=0;S<N.length;S++)N[S]&&S!==pe&&S!==X&&H(S);N[X]||(_e=X)}Te.caption(Y.i),f({i:Y.r,n:Pe.length,p:Te.PL[Y.i].p,D:Te.D,k:Y.k}),p({k:Y.k,r:Y.r,n:Pe.length,p:Te.PL[Y.i].p,D:Te.D,after:!!(ue&&ue.k==="intro"&&ue.r===Y.r)})}function be(k,ue,Y){P=Y==null?1/30:Math.max(.001,Math.min(.1,Y));let $=F(k.g),Te=$.PL[k.i],pe=Te.t0!=null?Te.t0-.05:-.3,X=$.pose(Te,Math.max(pe,ue)),S;de?S={pos:new R(...de[0]),look:new R(...de[1])}:k.k==="intro"?S=$.introCam(Te,Math.min(1,W/k.dur),X,k.ik):k.k==="replay"?S=$.replayCam(Te,ue,X):oe==="base"?S=$.baseCam(Te,Math.max(pe,ue),X):S=$.camTV(Te,Math.max(pe,ue),X),(de||k.k==="intro")&&(Y=null);let _=ue>Te.ev.make;if(Te.p.bz&&k.k!=="intro"){let Z=Math.max(0,Te.p.s+(Te.tR-ue)),fe=Object.assign({},Te.p,{s:Math.round(Z*10)/10});$.arena.jumbo.update(fe,_),Ih(fe),Ue=fe.s;for(let ve of $.arena.baskets)ve.led.visible=Z<=0}else{$.arena.jumbo.update(null,_),Ue=null;for(let Z of $.arena.baskets)Z.led.visible=!1}if((_!==m.made||k.r!==m.i)&&(m.made=_,m.i=k.r,t.onScore&&t.onScore({i:k.r,p:Te.p,made:_,side:$.D.side,D:$.D})),!d.init||Y==null)d.pos.copy(S.pos),d.look.copy(S.look),d.init=!0;else{let Z=1-Math.exp(-Y*(k.k==="replay"?5:2.6));d.pos.lerp(S.pos,Z),d.look.lerp(S.look,Z)}o.position.copy(d.pos),o.lookAt(d.look),Ui.tex.value=$.refl.getRenderTarget().texture,Ui.mat.value=$.refl.material.uniforms.textureMatrix.value,xd($.arena,h);let U=ue-Te.ev.make;sr.time.value=h,sr.home.value=$.D.side==="h"?1:0,sr.cheer.value=U>0?Math.min(1,.35+Te.I)*it(U/.25)*(1-it((U-1.3)/.9)):0;let se=[];if(te!=null)for(let Z of $.figList())Z.root.visible&&Z.nm!==te&&(Z.root.visible=!1,se.push(Z));r.render($.scene,o);for(let Z of se)Z.root.visible=!0}function _t(k){l=0;let ue=Math.max(0,Math.min(.05,(k-c)/1e3));c=k,h+=ue,t.quality==null&&M>0&&(C+=ue,C>2&&(w++,g+=ue,w>=90&&(g/w>.036&&(M--,q(),me()),w=0,g=0))),A||(W+=ue,W>Ye(ye[B])&&Ut(B+1));let Y=ye[B];if(a=Bt(Y),be(Y,a,d.init?ue:null),y({k:Y.k,st:W,r:Y.r,clk:Ue}),_e>=0&&Ke&&W>.04){let $=_e;_e=-1,N[$]||F($)}u&&!Bh&&!A&&(l=requestAnimationFrame(_t))}let Ke=!1;function bt(){!l&&u&&Ke&&(c=performance.now(),l=requestAnimationFrame(_t))}new ResizeObserver(()=>{me(),!l&&Ke&&be(ye[B],a,null)}).observe(n),me(),typeof IntersectionObserver=="function"&&new IntersectionObserver(k=>{u=k[0].isIntersecting,u&&bt()},{threshold:.05}).observe(n),document.addEventListener("visibilitychange",()=>{u=!document.hidden,u&&bt()}),B=0,Ut(0);let ze=F(ye[0].g),ct=(r.compileAsync&&!t.capture?r.compileAsync(ze.scene,o):Promise.resolve()).catch(()=>null).then(()=>{Ke=!0,I&&Ut(B),t.capture?be(ye[B],0,null):bt()}),z=k=>ye.findIndex(ue=>ue.k==="live"&&ue.r===k);return{pause(k){return A=k==null?!A:k,A||bt(),A},next(){let k=(ye[B].r+(ye[B].k==="intro"?0:1))%Pe.length,ue=ye.findIndex(Y=>Y.r===k&&(Y.k==="intro"||Y.k==="live"));Ut(ye[B].k==="intro"?z(ye[B].r):ue),A&&be(ye[B],Bt(ye[B]),null)},tick(k){h+=k,W+=k,W>Ye(ye[B])&&Ut(B+1);let ue=ye[B];if(a=Bt(ue),be(ue,a,d.init?k:null),y({k:ue.k,st:W,r:ue.r,clk:Ue}),_e>=0&&W>.04){let Y=_e;_e=-1,N[Y]||F(Y)}},get segs(){return ye.map(k=>({k:k.k,r:k.r,dur:Ye(k)}))},go(k){let ue=ye.findIndex(Y=>Y.r===k&&!lt(Y));ue>=0&&(Ut(ue),A&&be(ye[B],Bt(ye[B]),null))},camera(k){return k&&(oe=k,lt(ye[B])&&Ut(B+1),d.init=!1,A&&be(ye[B],Bt(ye[B]),null)),oe},debugCam(k,ue,Y){de=k?[k,ue]:null,te=k&&Y!=null?Y:null},renderAt(k,ue,Y){B=z(k);let $=ye[B];W=0,h=k*10+ue,F($.g).caption($.i),a=ue,be($,ue,Y)},renderReplay(k,ue,Y){let $=ye.findIndex(pe=>pe.k==="replay"&&pe.r===k);if($<0)return;B=$;let Te=ye[B];F(Te.g).caption(Te.i),a=ue,be(Te,ue,Y)},figs(){return F(ye[B].g).figs()},stop(){u=!1,l&&cancelAnimationFrame(l),l=0},renderIntro(k,ue){let Y=ye.findIndex(Te=>Te.k==="intro"&&Te.r===k);B=Y>=0?Y:0;let $=ye[B];W=ue*($.dur||_d),h=W,F($.g).caption($.i),be($,Bt($),null)},get plays(){return Pe.map(([k,ue])=>{let Y=F(k).PL[ue];return{dur:Y.dur,make:Y.ev.make,m:Y.p.m,f:Y.p.f,tR:Y.tR,tC:Y.tC,tP:Y.tP,g:k,t0:Y.t0!=null?Y.t0:-.25,tr:!!Y.tr,solo:!!Y.solo}})},quality(k){return k!=null&&(M=k,q(),me()),M},resize(){me(),!l&&Ke&&be(ye[B],a,null)},renderer:r,ready:ct}}function Kv(i,e,t,n){try{if(!document.createElement("canvas").getContext("webgl2"))return Promise.resolve(null)}catch{return Promise.resolve(null)}let s=Array.isArray(t)?t:[t],r=new Vo;return Promise.all(s.map(o=>new Promise((a,A)=>r.load(o,a,void 0,A)))).then(o=>{let a=null;try{a=yd(i,e,Object.assign({},n,{floorTex:Array.isArray(t)?o:o[0]}))}catch(A){return typeof console!="undefined"&&console.error(A),null}return a.ready.then(()=>a,()=>a)},()=>null)}return Fd(jv);})();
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
