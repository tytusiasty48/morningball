var MB3D=(()=>{var DA=Object.defineProperty;var Ju=Object.getOwnPropertyDescriptor;var Zu=Object.getOwnPropertyNames;var Ku=Object.prototype.hasOwnProperty;var ju=(i,e)=>{for(var t in e)DA(i,t,{get:e[t],enumerable:!0})},$u=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Zu(e))!Ku.call(i,s)&&s!==t&&DA(i,s,{get:()=>e[s],enumerable:!(n=Ju(e,s))||n.enumerable});return i};var ef=i=>$u(DA({},"__esModule",{value:!0}),i);var gx={};ju(gx,{init:()=>Yu,start:()=>mx});var bo="188";var lh=0,fl=1,ch=2;var as=1,hh=2,tr=3,Xi=0,An=1,ln=2,os=0,nr=1,ir=2,dl=3,pl=4,uh=5;var As=100,fh=101,dh=102,ph=103,mh=104,gh=200,xh=201,vh=202,_h=203,ml=204,gl=205,yh=206,Mh=207,wh=208,Sh=209,bh=210,Eh=211,Ch=212,Th=213,Dh=214,qa=0,Ya=1,Ja=2,Fs=3,Za=4,Ka=5,ja=6,$a=7,Eo=0,Rh=1,Ph=2,fi=0,xl=1,vl=2,_l=3,yl=4,Ml=5,wl=6,Yr=7,il="attached",Ih="detached",Sl=300,Di=301,Wi=302,Jr=303,Zr=304,Os=1e3,oi=1001,eo=1002,zt=1003,Co=1004;var bl=1005;var bn=1006,Bh=1007;var ls=1008;var Pn=1009,El=1010,Cl=1011,sr=1012,To=1013,ti=1014,vn=1015,Gn=1016,Do=1017,Ro=1018,cs=1020,Tl=35902,Dl=35899,Rl=1021,Pl=1022,qn=1023,li=1026,di=1027,Po=1028,Io=1029,Qi=1030,Bo=1031;var Lo=1033,Kr=33776,jr=33777,$r=33778,ea=33779,No=35840,Uo=35841,Fo=35842,Oo=35843,zo=36196,Ho=37492,ko=37496,Go=37488,Vo=37489,ta=37490,Xo=37491,Wo=37808,Qo=37809,qo=37810,Yo=37811,Jo=37812,Zo=37813,Ko=37814,jo=37815,$o=37816,eA=37817,tA=37818,nA=37819,iA=37820,sA=37821,rA=36492,aA=36494,oA=36495,AA=36283,lA=36284,na=36285,cA=36286;var Er=2300,to=2301,Xa=2302,sl=2303,rl=2400,al=2401,ol=2402;var Lh=3200;var ia=0,Nh=1,Ri="",Ut="srgb",Cr="srgb-linear",Tr="linear",gt="srgb";var Wa=7680;var Uh=519,Fh=512,Oh=513,zh=514,Il=515,Hh=516,kh=517,Bl=518,Ll=519,Gh=35044;var Nl="300 es",Xn=2e3,zs=2001;function tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var nf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(nf.Float16Array=Float16Array);function sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vh(){let i=Hs("canvas");return i.style.display="block",i}var wc={},ks=null;function Ul(...i){let e="THREE."+i.shift();ks?ks("log",e,...i):console.log(e,...i)}function Xh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Xh(i);let e="THREE."+i.shift();if(ks)ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Xh(i);let e="THREE."+i.shift();if(ks)ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ai(...i){let e=i.join(" ");e in wc||(wc[e]=!0,Ge(...i))}function Wh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qh={[qa]:qa,[Ja]:ja,[Za]:Za,[Fs]:Ka,[Ya]:Ya,[ja]:Ja,[$a]:$a,[Ka]:Fs},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var RA=Math.PI/180,Dr=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function rf(i,e){return(i%e+e)%e}function PA(i,e,t){return(1-t)*i+t*e}function hA(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(i,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return i;let t=Fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function of(i,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return i;let t=Fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Gl=class Gl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gl.prototype.isVector2=!0;var qe=Gl,Yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let A=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||A!==h||l!==f||c!==p){let m=A*h+l*f+c*p+u*x;m<0&&(h=-h,f=-f,p=-p,x=-x,m=-m);let d=1-o;if(m<.9995){let v=Math.acos(m),D=Math.sin(v);d=Math.sin(d*v)/D,o=Math.sin(o*v)/D,A=A*d+h*o,l=l*d+f*o,c=c*d+p*o,u=u*d+x*o}else{A=A*d+h*o,l=l*d+f*o,c=c*d+p*o,u=u*d+x*o;let v=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=v,l*=v,c*=v,u*=v}}e[t]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],A=n[s+1],l=n[s+2],c=n[s+3],u=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+c*u+A*f-l*h,e[t+1]=A*p+c*h+l*u-o*f,e[t+2]=l*p+c*f+o*h-A*u,e[t+3]=c*p-o*u-A*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,A=Math.sin,l=o(n/2),c=o(s/2),u=o(r/2),h=A(n/2),f=A(s/2),p=A(r/2);switch(a){case"XYZ":this._x=h*c*u+l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u-h*f*p;break;case"YXZ":this._x=h*c*u+l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u+h*f*p;break;case"ZXY":this._x=h*c*u-l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u-h*f*p;break;case"ZYX":this._x=h*c*u-l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u+h*f*p;break;case"YZX":this._x=h*c*u+l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u-h*f*p;break;case"XZY":this._x=h*c*u-l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u+h*f*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],A=t[9],l=t[2],c=t[6],u=t[10],h=n+o+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-A)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(c-A)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(A+c)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(A+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,A=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+s*l-r*A,this._y=s*c+a*A+r*o-n*l,this._z=r*c+a*l+n*A-s*o,this._w=a*c-n*o-s*A-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let A=1-t;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);A=Math.sin(A*l)/c,t=Math.sin(t*l)/c,this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this._onChangeCallback()}else this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vl=class Vl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,A=e.w,l=2*(a*s-o*n),c=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+A*l+a*u-o*c,this.y=n+A*c+o*l-r*u,this.z=s+A*u+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,A=t.z;return this.x=s*A-r*o,this.y=r*a-n*A,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return IA.copy(this).projectOnVector(e),this.sub(IA)}reflect(e){return this.sub(IA.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vl.prototype.isVector3=!0;var R=Vl,IA=new R,Sc=new Yt,Xl=class Xl{constructor(e,t,n,s,r,a,o,A,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,l)}set(e,t,n,s,r,a,o,A,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=A,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],f=n[5],p=n[8],x=s[0],m=s[3],d=s[6],v=s[1],D=s[4],b=s[7],E=s[2],M=s[5],g=s[8];return r[0]=a*x+o*v+A*E,r[3]=a*m+o*D+A*M,r[6]=a*d+o*b+A*g,r[1]=l*x+c*v+u*E,r[4]=l*m+c*D+u*M,r[7]=l*d+c*b+u*g,r[2]=h*x+f*v+p*E,r[5]=h*m+f*D+p*M,r[8]=h*d+f*b+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*r*c+n*o*A+s*r*l-s*a*A}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8],u=c*a-o*l,h=o*A-c*r,f=l*r-a*A,p=t*u+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*l-c*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(c*t-s*A)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*A-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*a+l*o)+a+e,-s*l,s*A,-s*(-l*a+A*o)+o+t,0,0,1),this}scale(e,t){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(BA.makeScale(e,t)),this}rotate(e){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(BA.makeRotation(-e)),this}translate(e,t){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(BA.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xl.prototype.isMatrix3=!0;var Ze=Xl,BA=new Ze,bc=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){let i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:e,whitePoint:n,transfer:Tr,toXYZ:bc,fromXYZ:Ec,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:bc,fromXYZ:Ec,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var lt=Af();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,no=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=Hs("canvas")),ys.width=e.width,ys.height=e.height;let s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Hs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lf=0,Gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(LA(s[a].image)):r.push(LA(s[a]))}else r=LA(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function LA(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?no.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var cf=0,NA=new R,xn=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=bn,a=ls,o=qn,A=Pn,l=i.DEFAULT_ANISOTROPY,c=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=rr(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=A,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(NA).x}get height(){return this.source.getSize(NA).y}get depth(){return this.source.getSize(NA).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Sl;xn.DEFAULT_ANISOTROPY=1;var Wl=class Wl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,A=e.elements,l=A[0],c=A[4],u=A[8],h=A[1],f=A[5],p=A[9],x=A[2],m=A[6],d=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(l+1)/2,b=(f+1)/2,E=(d+1)/2,M=(c+h)/4,g=(u+x)/4,w=(p+m)/4;return D>b&&D>E?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=M/n,r=g/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(h-c)*(h-c));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(h-c)/v,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wl.prototype.isVector4=!0;var ct=Wl,io=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],A=o.images?o.images[0]:o.image;A.width=e,A.height=t,A.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rr=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var So=class So{constructor(e,t,n,s,r,a,o,A,l,c,u,h,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,l,c,u,h,f,p,x,m)}set(e,t,n,s,r,a,o,A,l,c,u,h,f,p,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=A,d[2]=l,d[6]=c,d[10]=u,d[14]=h,d[3]=f,d[7]=p,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new So().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),a=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),A=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*c,f=a*u,p=o*c,x=o*u;t[0]=A*c,t[4]=-A*u,t[8]=l,t[1]=f+p*l,t[5]=h-x*l,t[9]=-o*A,t[2]=x-h*l,t[6]=p+f*l,t[10]=a*A}else if(e.order==="YXZ"){let h=A*c,f=A*u,p=l*c,x=l*u;t[0]=h+x*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=f*o-p,t[6]=x+h*o,t[10]=a*A}else if(e.order==="ZXY"){let h=A*c,f=A*u,p=l*c,x=l*u;t[0]=h-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*c,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*A}else if(e.order==="ZYX"){let h=a*c,f=a*u,p=o*c,x=o*u;t[0]=A*c,t[4]=p*l-f,t[8]=h*l+x,t[1]=A*u,t[5]=x*l+h,t[9]=f*l-p,t[2]=-l,t[6]=o*A,t[10]=a*A}else if(e.order==="YZX"){let h=a*A,f=a*l,p=o*A,x=o*l;t[0]=A*c,t[4]=x-h*u,t[8]=p*u+f,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=f*u+p,t[10]=h-x*u}else if(e.order==="XZY"){let h=a*A,f=a*l,p=o*A,x=o*l;t[0]=A*c,t[4]=-u,t[8]=l*c,t[1]=h*u+x,t[5]=a*c,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*c,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hf,e,uf)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Li.crossVectors(n,Un),Li.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Li.crossVectors(n,Un)),Li.normalize(),fa.crossVectors(Un,Li),s[0]=Li.x,s[4]=fa.x,s[8]=Un.x,s[1]=Li.y,s[5]=fa.y,s[9]=Un.y,s[2]=Li.z,s[6]=fa.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],f=n[13],p=n[2],x=n[6],m=n[10],d=n[14],v=n[3],D=n[7],b=n[11],E=n[15],M=s[0],g=s[4],w=s[8],I=s[12],C=s[1],O=s[5],k=s[9],U=s[13],P=s[2],N=s[6],H=s[10],G=s[14],J=s[3],X=s[7],K=s[11],le=s[15];return r[0]=a*M+o*C+A*P+l*J,r[4]=a*g+o*O+A*N+l*X,r[8]=a*w+o*k+A*H+l*K,r[12]=a*I+o*U+A*G+l*le,r[1]=c*M+u*C+h*P+f*J,r[5]=c*g+u*O+h*N+f*X,r[9]=c*w+u*k+h*H+f*K,r[13]=c*I+u*U+h*G+f*le,r[2]=p*M+x*C+m*P+d*J,r[6]=p*g+x*O+m*N+d*X,r[10]=p*w+x*k+m*H+d*K,r[14]=p*I+x*U+m*G+d*le,r[3]=v*M+D*C+b*P+E*J,r[7]=v*g+D*O+b*N+E*X,r[11]=v*w+D*k+b*H+E*K,r[15]=v*I+D*U+b*G+E*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],A=e[9],l=e[13],c=e[2],u=e[6],h=e[10],f=e[14],p=e[3],x=e[7],m=e[11],d=e[15],v=A*f-l*h,D=o*f-l*u,b=o*h-A*u,E=a*f-l*c,M=a*h-A*c,g=a*u-o*c;return t*(x*v-m*D+d*b)-n*(p*v-m*E+d*M)+s*(p*D-x*E+d*g)-r*(p*b-x*M+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],A=e[2],l=e[6],c=e[10];return t*(a*c-o*l)-n*(r*c-o*A)+s*(r*l-a*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8],u=e[9],h=e[10],f=e[11],p=e[12],x=e[13],m=e[14],d=e[15],v=t*o-n*a,D=t*A-s*a,b=t*l-r*a,E=n*A-s*o,M=n*l-r*o,g=s*l-r*A,w=c*x-u*p,I=c*m-h*p,C=c*d-f*p,O=u*m-h*x,k=u*d-f*x,U=h*d-f*m,P=v*U-D*k+b*O+E*C-M*I+g*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return e[0]=(o*U-A*k+l*O)*N,e[1]=(s*k-n*U-r*O)*N,e[2]=(x*g-m*M+d*E)*N,e[3]=(h*M-u*g-f*E)*N,e[4]=(A*C-a*U-l*I)*N,e[5]=(t*U-s*C+r*I)*N,e[6]=(m*b-p*g-d*D)*N,e[7]=(c*g-h*b+f*D)*N,e[8]=(a*k-o*C+l*w)*N,e[9]=(n*C-t*k-r*w)*N,e[10]=(p*M-x*b+d*v)*N,e[11]=(u*b-c*M-f*v)*N,e[12]=(o*I-a*O-A*w)*N,e[13]=(t*O-n*I+s*w)*N,e[14]=(x*D-p*E-m*v)*N,e[15]=(c*E-u*D+h*v)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,A=e.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*A,l*A+s*o,0,l*o+s*A,c*o+n,c*A-s*a,0,l*A-s*o,c*A+s*a,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,A=t._w,l=r+r,c=a+a,u=o+o,h=r*l,f=r*c,p=r*u,x=a*c,m=a*u,d=o*u,v=A*l,D=A*c,b=A*u,E=n.x,M=n.y,g=n.z;return s[0]=(1-(x+d))*E,s[1]=(f+b)*E,s[2]=(p-D)*E,s[3]=0,s[4]=(f-b)*M,s[5]=(1-(h+d))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(p+D)*g,s[9]=(m-v)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),A=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let l=1/a,c=1/o,u=1/A;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=c,Jn.elements[5]*=c,Jn.elements[6]*=c,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=A,this}makePerspective(e,t,n,s,r,a,o=Xn,A=!1){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(A)p=r/(a-r),x=a*r/(a-r);else if(o===Xn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===zs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,A=!1){let l=this.elements,c=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(A)p=1/(a-r),x=a/(a-r);else if(o===Xn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===zs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};So.prototype.isMatrix4=!0;var Je=So,Ms=new R,Jn=new Je,hf=new R(0,0,0),uf=new R(1,1,1),Li=new R,fa=new R,Un=new R,Cc=new Je,Tc=new Yt,hi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],A=s[1],l=s[5],c=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ff=0,Dc=new R,ws=new Yt,yi=new Je,da=new R,gr=new R,df=new R,pf=new Yt,Rc=new R(1,0,0),Pc=new R(0,1,0),Ic=new R(0,0,1),Bc={type:"added"},mf={type:"removed"},Ss={type:"childadded",child:null},UA={type:"childremoved",child:null},FA=!0,OA=!0,Jt=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new hi,n=new Yt,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ze}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=FA,this.matrixWorldAutoUpdate=OA,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(Rc,e)}rotateY(e){return this.rotateOnAxis(Pc,e)}rotateZ(e){return this.rotateOnAxis(Ic,e)}translateOnAxis(e,t){return Dc.copy(e).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rc,e)}translateY(e){return this.translateOnAxis(Pc,e)}translateZ(e){return this.translateOnAxis(Ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(gr,da,this.up):yi.lookAt(da,gr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(yi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bc),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mf),UA.child=e,this.dispatchEvent(UA),UA.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bc),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,df),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];r(e.shapes,u)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,l=this.material.length;A<l;A++)o.push(r(e.materials,this.material[A]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];s.animations.push(r(e.animations,A))}}if(t){let o=a(e.geometries),A=a(e.materials),l=a(e.textures),c=a(e.images),u=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let A=[];for(let l in o){let c=o[l];delete c.metadata,A.push(c)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),FA}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),FA=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),OA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),OA=e}};Jt.DEFAULT_UP=new R(0,1,0);var tn=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gf={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&h>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gf)))}return o!==null&&(o.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function zA(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=rf(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zA(a,r,e+1/3),this.g=zA(a,r,e),this.b=zA(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return lt.workingToColorSpace(mn.copy(this),e),Math.round(rt(mn.r*255,0,255))*65536+Math.round(rt(mn.g*255,0,255))*256+Math.round(rt(mn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),A,l,c=(o+a)/2;if(o===a)A=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return e.h=A,e.s=l,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Ut){lt.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(Ki),Zn.s===0&&(Zn.h=Ki.h),Ki.s===0&&(Ki.h=Zn.h);let n=PA(Zn.h,Ki.h,t),s=PA(Zn.s,Ki.s,t),r=PA(Zn.l,Ki.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ue;Ue.NAMES=qh;var Ir=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xs=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new R,Mi=new R,HA=new R,wi=new R,bs=new R,Es=new R,Lc=new R,kA=new R,GA=new R,VA=new R,XA=new ct,WA=new ct,QA=new ct,Br=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),Mi.subVectors(n,t),HA.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(Mi),A=Kn.dot(HA),l=Mi.dot(Mi),c=Mi.dot(HA),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*A-o*c)*h,p=(a*c-o*A)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,a,o,A){return this.getBarycoord(e,t,n,s,wi)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,wi.x),A.addScaledVector(a,wi.y),A.addScaledVector(o,wi.z),A)}static getInterpolatedAttribute(e,t,n,s,r,a){return XA.setScalar(0),WA.setScalar(0),QA.setScalar(0),XA.fromBufferAttribute(e,t),WA.fromBufferAttribute(e,n),QA.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(XA,r.x),a.addScaledVector(WA,r.y),a.addScaledVector(QA,r.z),a}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),Mi.subVectors(e,t),Kn.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Kn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Es.subVectors(r,n),kA.subVectors(e,n);let A=bs.dot(kA),l=Es.dot(kA);if(A<=0&&l<=0)return t.copy(n);GA.subVectors(e,s);let c=bs.dot(GA),u=Es.dot(GA);if(c>=0&&u<=c)return t.copy(s);let h=A*u-c*l;if(h<=0&&A>=0&&c<=0&&A-c>0)return a=A/(A-c),t.copy(n).addScaledVector(bs,a);VA.subVectors(e,r);let f=bs.dot(VA),p=Es.dot(VA);if(p>=0&&f<=p)return t.copy(r);let x=f*l-A*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Es,o);let m=c*p-f*u;if(m<=0&&u-c>=0&&f-p>=0)return Lc.subVectors(r,s),o=(u-c)/(u-c+(f-p)),t.copy(s).addScaledVector(Lc,o);let d=1/(m+x+h);return a=x*d,o=h*d,t.copy(n).addScaledVector(bs,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xr),ma.subVectors(this.max,xr),Cs.subVectors(e.a,xr),Ts.subVectors(e.b,xr),Ds.subVectors(e.c,xr),!qA(xf,Cs,Ts,Ds,ma)))return!1;Ni.subVectors(Ts,Cs),Ui.subVectors(Ds,Ts),ji.subVectors(Cs,Ds);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-ji.z,ji.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,ji.z,0,-ji.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-ji.y,ji.x,0];return qA(t,Cs,Ts,Ds,ma)?(ga.crossVectors(Ni,Ui),t=[ga.x,ga.y,ga.z],qA(t,Cs,Ts,Ds,ma)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new R,new R,new R,new R,new R,new R,new R,new R],jn=new R,pa=new $n,Cs=new R,Ts=new R,Ds=new R,Ni=new R,Ui=new R,ji=new R,xr=new R,ma=new R,ga=new R,$i=new R,xf=[1,0,0,0,1,0,0,0,1];function qA(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),A=e.dot($i),l=t.dot($i),c=n.dot($i);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>o)return!1}return!0}var Kt=new R,xa=new qe,vf=0,zn=class extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?Fl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):af(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}};var Oi=class extends zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ws=class extends zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends zn{constructor(e,t,n){super(new Float32Array(e),t,n)}},_f=new $n,vr=new R,YA=new R,Wn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_f.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(YA.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(YA)),this.expandByPoint(vr.copy(e.center).sub(YA))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yf=0,Vn=new Je,JA=new Jt,Rs=new R,Fn=new $n,_r=new $n,ri=new R,va=new R,_a=new R,wt=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?Ws:Oi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return JA.lookAt(e),JA.updateMatrix(),this.applyMatrix4(JA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(va.addVectors(this.boundingBox.min,Fn.min),_a.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(va),this.boundingBox.expandByPoint(_a)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(va.addVectors(Fn.min,_r.min),_a.addVectors(Fn.max,_r.max),Fn.expandByPoint(va),Fn.expandByPoint(_a)):(Fn.expandByPoint(_r.min),Fn.expandByPoint(_r.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],A=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)ri.fromBufferAttribute(o,l),A&&(Rs.fromBufferAttribute(e,l),ri.add(Rs)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],A=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new R,A[I]=new R;let c=new R,u=new R,h=new R,f=new qe,p=new qe,x=new qe,m=new R,d=new R;function v(I,C,O){l[I]=l[C]=l[O]=1,c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,O),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,O),u.sub(c),h.sub(c),p.sub(f),x.sub(f);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(k),d.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(k),o[I].add(m),o[C].add(m),o[O].add(m),A[I].add(d),A[C].add(d),A[O].add(d))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let I=0,C=D.length;I<C;++I){let O=D[I],k=O.start,U=O.count;for(let P=k,N=Math.min(e.count,k+U);P<N;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let b=new R,E=new R,M=new R,g=new R;function w(I){M.fromBufferAttribute(s,I),g.copy(M);let C=o[I];b.copy(C),b.sub(M.multiplyScalar(M.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),E.crossVectors(g,C);let k=E.dot(A[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,k)}for(let I=0,C=n.count;I<C;++I)l[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new R,r=new R,a=new R,o=new R,A=new R,l=new R,c=new R,u=new R;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,p),A.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(c),A.add(c),l.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,A.x,A.y,A.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(o,A){let l=o.array,c=o.itemSize,u=o.normalized,h=new l.constructor(A.length*c),f=0,p=0;for(let x=0,m=A.length;x<m;x++){o.isInterleavedBufferAttribute?f=A[x]*o.data.stride+o.offset:f=A[x]*c;for(let d=0;d<c;d++)h[p++]=l[f++]}return new zn(h,c,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let A=s[o],l=e(A,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let A=[],l=r[o];for(let c=0,u=l.length;c<u;c++){let h=l[c],f=e(h,n);A.push(f)}t.morphAttributes[o]=A}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let l=n[A];e.data.attributes[A]=l.toJSON(e.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];c.push(f.toJSON(e.data))}c.length>0&&(s[A]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],u=r[l];for(let h=0,f=u.length;h<f;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ZA=new R,Mf=new R,wf=new Ze,On=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ZA.subVectors(n,t).cross(Mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ZA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wf.getNormalMatrix(e),s=this.coplanarPoint(ZA).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sf=0,ei=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=nr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let A=r[o];delete A.metadata,a.push(A)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bi=new R,KA=new R,ya=new R,Ma=new R,ns=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){KA.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(KA);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ya),o=Ma.dot(this.direction),A=-Ma.dot(ya),l=Ma.lengthSq(),c=Math.abs(1-a*a),u,h,f,p;if(c>0)if(u=a*A-o,h=a*o-A,p=r*c,u>=0)if(h>=-p)if(h<=p){let x=1/c;u*=x,h*=x,f=u*(u+a*h+2*o)+h*(a*u+h+2*A)+l}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*A)+l;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*A)+l;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-A),r),f=-u*u+h*(h+2*A)+l):h<=p?(u=0,h=Math.min(Math.max(-r,-A),r),f=h*(h+2*A)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-A),r),f=-u*u+h*(h+2*A)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(KA).addScaledVector(ya,h),f}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,A=n+a;return A<0?null:o<0?this.at(A,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),c>=0?(r=(e.min.y-h.y)*c,a=(e.max.y-h.y)*c):(r=(e.max.y-h.y)*c,a=(e.min.y-h.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,A=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,A=(e.min.z-h.z)*u),n>A||o>s)||((o>n||n!==n)&&(n=o),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,A=o.x,l=o.y,c=o.z,u=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,d=n.x-a.x,v=n.y-a.y,D=n.z-a.z,b=Math.abs(A),E=Math.abs(l),M=Math.abs(c),g,w,I,C,O,k,U,P,N,H,G,J;if(b>=E&&b>=M?(I=A,k=u,N=p,J=d,A>=0?(g=l,w=c,C=h,O=f,U=x,P=m,H=v,G=D):(g=c,w=l,C=f,O=h,U=m,P=x,H=D,G=v)):E>=M?(I=l,k=h,N=x,J=v,l>=0?(g=c,w=A,C=f,O=u,U=m,P=p,H=D,G=d):(g=A,w=c,C=u,O=f,U=p,P=m,H=d,G=D)):(I=c,k=f,N=m,J=D,c>=0?(g=A,w=l,C=u,O=h,U=p,P=x,H=d,G=v):(g=l,w=A,C=h,O=u,U=x,P=p,H=v,G=d)),I===0)return null;let X=g/I,K=w/I,le=1/I,de=C-X*k,We=O-K*k,Z=U-X*N,ne=P-K*N,Ae=H-X*J,he=G-K*J,ie=Ae*ne-he*Z,_e=de*he-We*Ae,Le=Z*We-ne*de;if(s){if(ie<0||_e<0||Le<0)return null}else if((ie<0||_e<0||Le<0)&&(ie>0||_e>0||Le>0))return null;let ce=ie+_e+Le;if(ce===0)return null;let oe=le*(ie*k+_e*N+Le*J);return(ce>0?oe<0:oe>0)?null:this.at(oe/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nc=new Je,es=new ns,wa=new Wn,Uc=new R,Sa=new R,ba=new R,Ea=new R,Fc=new R,Oc=new R,zc=new R,Ca=new qe,Ta=new qe,Da=new qe,jA=new ct,Ra=new ct,Hc=new R,Pa=new R,Fe=class extends Jt{constructor(e=new wt,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let A=this.morphTargetInfluences;if(a&&A){Ra.setScalar(0);for(let l=0,c=a.length;l<c;l++){let u=A[l];u!==0&&(jA.fromBufferAttribute(a[l],t),o?Ra.addScaledVector(jA,u):Ra.addScaledVector(jA.sub(n),u))}n.add(Ra)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(wa.containsPoint(es.origin)===!1&&(es.intersectSphere(wa,Uc)===null||es.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Nc.copy(r).invert(),es.copy(e.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],d=a[m.materialIndex],v=Math.max(m.start,f.start),D=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,E=D;b<E;b+=3){let M=o.getX(b),g=o.getX(b+1),w=o.getX(b+2);s=Ia(this,d,e,n,l,c,u,M,g,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,d=x;m<d;m+=3){let v=o.getX(m),D=o.getX(m+1),b=o.getX(m+2);s=Ia(this,a,e,n,l,c,u,v,D,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],d=a[m.materialIndex],v=Math.max(m.start,f.start),D=Math.min(A.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,E=D;b<E;b+=3){let M=b,g=b+1,w=b+2;s=Ia(this,d,e,n,l,c,u,M,g,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(A.count,f.start+f.count);for(let m=p,d=x;m<d;m+=3){let v=m,D=m+1,b=m+2;s=Ia(this,a,e,n,l,c,u,v,D,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bf(i,e,t,n,s,r,a,o){let A;if(e.side===An?A=n.intersectTriangle(a,r,s,!0,o):A=n.intersectTriangle(s,r,a,e.side===Xi,o),A===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Pa);return l<t.near||l>t.far?null:{distance:l,point:Pa.clone(),object:i}}function Ia(i,e,t,n,s,r,a,o,A,l){i.getVertexAttribute("position",o,Sa),i.getVertexAttribute("position",A,ba),i.getVertexAttribute("position",l,Ea);let c=bf(i,e,t,n,Sa,ba,Ea,Hc);if(c){let u=new R;Br.getBarycoord(Hc,Sa,ba,Ea,u),s&&(i.getVertexAttribute("uv",o,Ca),i.getVertexAttribute("uv",A,Ta),i.getVertexAttribute("uv",l,Da),c.uv=new qe().addScaledVector(Ca,u.x).addScaledVector(Ta,u.y).addScaledVector(Da,u.z)),r&&(i.getVertexAttribute("uv1",o,Ca),i.getVertexAttribute("uv1",A,Ta),i.getVertexAttribute("uv1",l,Da),c.uv1=new qe().addScaledVector(Ca,u.x).addScaledVector(Ta,u.y).addScaledVector(Da,u.z)),a&&(i.getVertexAttribute("normal",o,Fc),i.getVertexAttribute("normal",A,Oc),i.getVertexAttribute("normal",l,zc),c.normal=new R().addScaledVector(Fc,u.x).addScaledVector(Oc,u.y).addScaledVector(zc,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:A,c:l,normal:new R,materialIndex:0};Br.getNormal(Sa,ba,Ea,h.normal),c.face=h,c.barycoord=u}return c}var yr=new ct,kc=new ct,Gc=new ct,Vc=new ct,Mr=new ct,Ba=new R,$A=new Wn,Xc=new Je,el=new ns,Lr=class extends Fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=il,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingSphere.expandByPoint(Ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$A.copy(this.boundingSphere),$A.applyMatrix4(s),e.ray.intersectsSphere($A)!==!1&&(Xc.copy(s).invert(),el.copy(e.ray).applyMatrix4(Xc),!(this.boundingBox!==null&&el.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,el)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Mr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Mr),n.x=Mr.x,n.y=Mr.y,n.z=Mr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===il?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ih?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;kc.fromBufferAttribute(s.attributes.skinIndex,e),Gc.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(yr.copy(t),t.set(0,0,0,0)):(yr.set(t.x,t.y,t.z,1),t.set(0,0,0)),yr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Gc.getComponent(r);if(a!==0){let o=kc.getComponent(r);Vc.copy(yr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Vc,a)}}return t.isVector4&&(t.w=yr.w),t.applyMatrix4(this.bindMatrixInverse)}},Qs=class extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},qs=class extends xn{constructor(e=null,t=1,n=1,s,r,a,o,A,l=zt,c=zt,u,h){super(null,a,o,A,l,c,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wc=new Je,Ef=new Je,Nr=class i{constructor(e=[],t=[]){this.uuid=rr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ef;Wc.multiplyMatrices(o,t[r]),Wc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qs(t,e,e,qn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new Qs),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},zi=class extends zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new Je,Qc=new Je,La=[],qc=new $n,Cf=new Je,wr=new Fe,Sr=new Wn,Ci=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),qc.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(qc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Sr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Qc.multiplyMatrices(n,Ps),wr.matrixWorld=Qc,wr.raycast(e,La);for(let a=0,o=La.length;a<o;a++){let A=La[a];A.instanceId=r,A.object=this,t.push(A)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,Po,vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,A=s*e;return r[A]=o,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ts=new Wn,Tf=new qe(.5,.5),Na=new R,Hi=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],A=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],p=r[8],x=r[9],m=r[10],d=r[11],v=r[12],D=r[13],b=r[14],E=r[15];if(s[0].setComponents(l-a,f-c,d-p,E-v).normalize(),s[1].setComponents(l+a,f+c,d+p,E+v).normalize(),s[2].setComponents(l+o,f+u,d+x,E+D).normalize(),s[3].setComponents(l-o,f-u,d-x,E-D).normalize(),n)s[4].setComponents(A,h,m,b).normalize(),s[5].setComponents(l-A,f-h,d-m,E-b).normalize();else if(s[4].setComponents(l-A,f-h,d-m,E-b).normalize(),t===Xn)s[5].setComponents(l+A,f+h,d+m,E+b).normalize();else if(t===zs)s[5].setComponents(A,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=Tf.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yc=new Je,ro=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(Yc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var is=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ao=new R,oo=new R,Jc=new Je,br=new ns,Ua=new Wn,tl=new R,Zc=new R,Ao=class extends Jt{constructor(e=new wt,t=new is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ao.fromBufferAttribute(t,s-1),oo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ao.distanceTo(oo);e.setAttribute("lineDistance",new Xe(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;Jc.copy(s).invert(),br.copy(e.ray).applyMatrix4(Jc);let o=r/s.getMaxScaleOnAxis(),A=o*o,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=l){let d=c.getX(x),v=c.getX(x+1),D=Fa(this,e,br,A,d,v,x);D&&t.push(D)}if(this.isLineLoop){let x=c.getX(p-1),m=c.getX(f),d=Fa(this,e,br,A,x,m,p-1);d&&t.push(d)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=l){let d=Fa(this,e,br,A,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Fa(this,e,br,A,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ao.fromBufferAttribute(o,s),oo.fromBufferAttribute(o,r),t.distanceSqToSegment(ao,oo,tl,Zc)>n)return;tl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(tl);if(!(l<e.near||l>e.far))return{distance:l,point:Zc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Kc=new R,jc=new R,Ys=class extends Ao{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Kc.fromBufferAttribute(t,s),jc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kc.distanceTo(jc);e.setAttribute("lineDistance",new Xe(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Js=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$c=new Je,Al=new ns,Oa=new Wn,za=new R,Ur=class extends Jt{constructor(e=new wt,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;$c.copy(s).invert(),Al.copy(e.ray).applyMatrix4($c);let o=r/s.getMaxScaleOnAxis(),A=o*o,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=h,x=f;p<x;p++){let m=l.getX(p);za.fromBufferAttribute(u,m),eh(za,m,A,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=h,x=f;p<x;p++)za.fromBufferAttribute(u,p),eh(za,p,A,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eh(i,e,t,n,s,r,a){let o=Al.distanceSqToPoint(i);if(o<t){let A=new R;Al.closestPointToPoint(i,A),A.applyMatrix4(n);let l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fr=class extends xn{constructor(e=[],t=Di,n,s,r,a,o,A,l,c){super(e,t,n,s,r,a,o,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dn=class extends xn{constructor(e,t,n,s,r,a,o,A,l){super(e,t,n,s,r,a,o,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends xn{constructor(e,t,n=ti,s,r,a,o=zt,A=zt,l,c=li,u=1){if(c!==li&&c!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,A,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Or=class extends Ti{constructor(e,t=ti,n=Di,s,r,a=zt,o=zt,A,l=li){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,o,A,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zr=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bt=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let A=[],l=[],c=[],u=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2));function p(x,m,d,v,D,b,E,M,g,w,I){let C=b/g,O=E/w,k=b/2,U=E/2,P=M/2,N=g+1,H=w+1,G=0,J=0,X=new R;for(let K=0;K<H;K++){let le=K*O-U;for(let de=0;de<N;de++){let We=de*C-k;X[x]=We*v,X[m]=le*D,X[d]=P,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[d]=M>0?1:-1,c.push(X.x,X.y,X.z),u.push(de/g),u.push(1-K/w),G+=1}}for(let K=0;K<w;K++)for(let le=0;le<g;le++){let de=h+le+N*K,We=h+le+N*(K+1),Z=h+(le+1)+N*(K+1),ne=h+(le+1)+N*K;A.push(de,We,ne),A.push(We,Z,ne),J+=6}o.addGroup(f,J,I),f+=J,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ui=class i extends wt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],A=[],l=[],c=t/2,u=Math.PI/2*e,h=t,f=2*u+h,p=n*2+r,x=s+1,m=new R,d=new R;for(let v=0;v<=p;v++){let D=0,b=0,E=0,M=0;if(v<=n){let I=v/n,C=I*Math.PI/2;b=-c-e*Math.cos(C),E=e*Math.sin(C),M=-e*Math.cos(C),D=I*u}else if(v<=n+r){let I=(v-n)/r;b=-c+I*t,E=e,M=0,D=u+I*h}else{let I=(v-n-r)/n,C=I*Math.PI/2;b=c+e*Math.sin(C),E=e*Math.cos(C),M=e*Math.sin(C),D=u+h+I*u}let g=Math.max(0,Math.min(1,D/f)),w=0;v===0?w=-.5/s:v===p&&(w=.5/s);for(let I=0;I<=s;I++){let C=I/s,O=C*Math.PI*2,k=Math.sin(O),U=Math.cos(O);d.x=-E*U,d.y=b,d.z=E*k,o.push(d.x,d.y,d.z),m.set(-E*U,M,E*k),m.normalize(),A.push(m.x,m.y,m.z),l.push(C+w,g)}if(v>0){let I=(v-1)*x;for(let C=0;C<s;C++){let O=I+C,k=I+C+1,U=v*x+C,P=v*x+C+1;a.push(O,k,U),a.push(k,P,U)}}}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(A,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ss=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],A=[],l=new R,c=new qe;a.push(0,0,0),o.push(0,0,1),A.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[h]/e+1)/2,c.y=(a[h+1]/e+1)/2,A.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Hn=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],h=[],f=[],p=0,x=[],m=n/2,d=0;v(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(c),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(f,2));function v(){let b=new R,E=new R,M=0,g=(t-e)/n;for(let w=0;w<=r;w++){let I=[],C=w/r,O=C*(t-e)+e;for(let k=0;k<=s;k++){let U=k/s,P=U*A+o,N=Math.sin(P),H=Math.cos(P);E.x=O*N,E.y=-C*n+m,E.z=O*H,u.push(E.x,E.y,E.z),b.set(N,g,H).normalize(),h.push(b.x,b.y,b.z),f.push(U,1-C),I.push(p++)}x.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let C=x[I][w],O=x[I+1][w],k=x[I+1][w+1],U=x[I][w+1];(e>0||I!==0)&&(c.push(C,O,U),M+=3),(t>0||I!==r-1)&&(c.push(O,k,U),M+=3)}l.addGroup(d,M,0),d+=M}function D(b){let E=p,M=new qe,g=new R,w=0,I=b===!0?e:t,C=b===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),p++;let O=p;for(let k=0;k<=s;k++){let P=k/s*A+o,N=Math.cos(P),H=Math.sin(P);g.x=I*H,g.y=m*C,g.z=I*N,u.push(g.x,g.y,g.z),h.push(0,C,0),M.x=N*.5+.5,M.y=H*.5*C+.5,f.push(M.x,M.y),p++}for(let k=0;k<s;k++){let U=E+k,P=O+k;b===!0?c.push(P,P+1,U):c.push(P+1,P,U),w+=3}l.addGroup(d,w,b===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hr=class i extends wt{constructor(e=[new qe(0,-.5),new qe(.5,0),new qe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],a=[],o=[],A=[],l=[],c=1/t,u=new R,h=new qe,f=new R,p=new R,x=new R,m=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,f.x=d*1,f.y=-m,f.z=d*0,x.copy(f),f.normalize(),A.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),A.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,f.x=d*1,f.y=-m,f.z=d*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),A.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=t;v++){let D=n+v*c*s,b=Math.sin(D),E=Math.cos(D);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*b,u.y=e[M].y,u.z=e[M].x*E,a.push(u.x,u.y,u.z),h.x=v/t,h.y=M/(e.length-1),o.push(h.x,h.y);let g=A[3*M+0]*b,w=A[3*M+1],I=A[3*M+0]*E;l.push(g,w,I)}}for(let v=0;v<t;v++)for(let D=0;D<e.length-1;D++){let b=D+v*e.length,E=b,M=b+e.length,g=b+e.length+1,w=b+1;r.push(E,M,w),r.push(g,w,M)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var nn=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),A=Math.floor(s),l=o+1,c=A+1,u=e/o,h=t/A,f=[],p=[],x=[],m=[];for(let d=0;d<c;d++){let v=d*h-a;for(let D=0;D<l;D++){let b=D*u-r;p.push(b,-v,0),x.push(0,0,1),m.push(D/o),m.push(1-d/A)}}for(let d=0;d<A;d++)for(let v=0;v<o;v++){let D=v+l*d,b=v+l*(d+1),E=v+1+l*(d+1),M=v+1+l*d;f.push(D,b,M),f.push(b,E,M)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rn=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let A=Math.min(a+o,Math.PI),l=0,c=[],u=new R,h=new R,f=[],p=[],x=[],m=[];for(let d=0;d<=n;d++){let v=[],D=d/n,b=a+D*o,E=e*Math.cos(b),M=Math.sqrt(e*e-E*E),g=0;d===0&&a===0?g=.5/t:d===n&&A===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let I=w/t,C=s+I*r;u.x=-M*Math.cos(C),u.y=E,u.z=M*Math.sin(C),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(I+g,1-D),v.push(l++)}c.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let D=c[d][v+1],b=c[d][v],E=c[d+1][v],M=c[d+1][v+1];(d!==0||a>0)&&f.push(D,b,M),(d!==n-1||A<Math.PI)&&f.push(b,E,M)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zs=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let A=[],l=[],c=[],u=[],h=new R,f=new R,p=new R;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let d=0;d<=s;d++){let v=d/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),u.push(d/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let d=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,D=(s+1)*(x-1)+m,b=(s+1)*x+m;A.push(d,v,b),A.push(v,D,b)}this.setIndex(A),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(th(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(th(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let s in n)e[s]=n[s]}return e}function th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Df(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ol(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var uA={clone:hs,merge:_n},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=Df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lo=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mt=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var rs=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Eo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},co=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ho=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uo=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],A=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case al:r=e,o=2*t-n;break;case ol:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(A===void 0)switch(this.getSettings_().endingEnd){case al:a=e,A=2*n-t;break;case ol:a=1,A=n+s[1]-s[0];break;default:a=e-1,A=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(A-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,d=-h*m+2*h*x-h*p,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,D=(-1-f)*m+(1.5+f)*x+.5*p,b=f*m-f*x;for(let E=0;E!==o;++E)r[E]=d*a[c+E]+v*a[l+E]+D*a[A+E]+b*a[u+E];return r}},fo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=(n-t)/(s-t),u=1-c;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[A+h]*c;return r}},po=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mo=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[A+m]*p;return r}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[A+p],d=f*h+p*2,v=u[d],D=u[d+1],b=e*h+p*2,E=c[b],M=c[b+1],g=Bf(n,t,v,E,s);r[p]=Yh(g,x,D,M,m)}return r}};function Yh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function If(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Bf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Yh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let A=If(r,e,t,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-o/A))}return r}var kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ha(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case to:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break;case sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ha(this.settings)&&(nh(this.settings.inTangents,e),nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ha(this.settings)&&(ih(this.settings.inTangents,e),ih(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let A=n[o];if(typeof A=="number"&&isNaN(A)){Qe("KeyframeTrack: Time is not a valid number.",this,o,A),e=!1;break}if(a!==null&&a>A){Qe("KeyframeTrack: Out of order keys.",this,o,A,a),e=!1;break}a=A}if(s!==void 0&&sf(s))for(let o=0,A=s.length;o!==A;++o){let l=s[o];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=e.length-1,a=1;for(let o=1;o<r;++o){let A=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(s)A=!0;else{let u=o*n,h=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[h+p]||x!==t[f+p]){A=!0;break}}}if(A){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,A=a*n,l=0;l!==n;++l)t[A+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ih(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=to;var Gi=class extends kn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Er;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="color";var xo=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="number";var vo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(n-t)/(s-t),l=e*o;for(let c=l+o;l!==c;l+=4)Yt.slerpFlat(r,0,a,l-o,a,l,A);return r}},kr=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends kn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Er;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};_o.prototype.ValueTypeName="vector";var Qa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(sh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!sh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var yo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,A,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jh=new yo,Ks=class{constructor(e){this.manager=e!==void 0?e:Jh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=new WeakMap,Mo=class extends Ks{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Bs.get(a);u===void 0&&(u=[],Bs.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Hs("img");function A(){c(),t&&t(this);let u=Bs.get(this)||[];for(let h=0;h<u.length;h++){let f=u[h];f.onLoad&&f.onLoad(this)}Bs.delete(this),r.manager.itemEnd(e)}function l(u){c(),s&&s(u),Qa.remove(`image:${e}`);let h=Bs.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(u)}Bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",A,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",A,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Gr=class extends Ks{constructor(e){super(e)}load(e,t,n,s){let r=new xn,a=new Mo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},js=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vr=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nl=new Je,rh=new R,ah=new R,Xr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ah),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ka=new R,Ga=new Yt,ai=new R,Wr=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ka,Ga,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ka,Ga,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new R,oh=new qe,Ah=new qe,gn=class extends Wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(RA*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(RA*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,oh,Ah),t.subVectors(Ah,oh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(RA*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/A,t-=a.offsetY*n/l,s*=a.width/A,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ll=class extends Xr{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qr=class extends js{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ll}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var qr=class extends Wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,A=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,A=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cl=class extends Xr{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new cl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ls=-90,Ns=1,er=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Ls,Ns,e,t);s.layers=this.layers,this.add(s);let r=new gn(Ls,Ns,e,t);r.layers=this.layers,this.add(r);let a=new gn(Ls,Ns,e,t);a.layers=this.layers,this.add(a);let o=new gn(Ls,Ns,e,t);o.layers=this.layers,this.add(o);let A=new gn(Ls,Ns,e,t);A.layers=this.layers,this.add(A);let l=new gn(Ls,Ns,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,A]=t;for(let l of t)this.remove(l);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,A,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wo=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zl="\\[\\]\\.:\\/",Lf=new RegExp("["+zl+"]","g"),Hl="[^"+zl+"]",Nf="[^"+zl.replace("\\.","")+"]",Uf=/((?:WC+[\/:])*)/.source.replace("WC",Hl),Ff=/(WCOD+)?/.source.replace("WCOD",Nf),Of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),zf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),Hf=new RegExp("^"+Uf+Ff+Of+zf+"$"),kf=["material","materials","bones","map"],Va=["__proto__","constructor","prototype"],hl=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lf,"")}static parseTrackName(e){let t=Hf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let A=n(o.children);if(A)return A}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Va.includes(n)||Va.includes(t.objectIndex)||Va.includes(s)||Va.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=hl;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var Ql=class Ql{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ql.prototype.isMatrix2=!0;var ul=Ql;function kl(i,e,t,n){let s=Gf(n);switch(t){case Rl:return i*e;case Po:return i*e/s.components*s.byteLength;case Io:return i*e/s.components*s.byteLength;case Qi:return i*e*2/s.components*s.byteLength;case Bo:return i*e*2/s.components*s.byteLength;case Pl:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case Lo:return i*e*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $r:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:case Oo:return Math.max(i,16)*Math.max(e,8)/4;case No:case Fo:return Math.max(i,8)*Math.max(e,8)/2;case zo:case Ho:case Go:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case ta:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eA:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tA:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nA:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case iA:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sA:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rA:case aA:case oA:return Math.ceil(i/4)*Math.ceil(e/4)*16;case AA:case lA:return Math.ceil(i/4)*Math.ceil(e/4)*8;case na:case cA:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gf(i){switch(i){case Pn:case El:return{byteLength:1,components:1};case sr:case Cl:case Gn:return{byteLength:2,components:1};case Do:case Ro:return{byteLength:2,components:4};case ti:case To:case vn:return{byteLength:4,components:1};case Tl:case Dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bo}}));typeof window!="undefined"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bo);function gu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jf(i){let e=new WeakMap;function t(A,l){let c=A.array,u=A.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),A.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:A.version,size:h}}function n(A,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,A),h.length===0)i.bufferSubData(c,0,u);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let x=h[f],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];i.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),e.get(A)}function a(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=e.get(A);l&&(i.deleteBuffer(l.buffer),e.delete(A))}function o(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let u=e.get(A);(!u||u.version<A.version)&&e.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let c=e.get(A);if(c===void 0)e.set(A,t(A,l));else if(c.version<A.version){if(c.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,A,l),c.version=A.version}}return{get:r,remove:a,update:o}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ed=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nd=`#ifdef USE_AOMAP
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
#endif`,id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sd=`#ifdef USE_BATCHING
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
#endif`,rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ld=`#ifdef USE_IRIDESCENCE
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
#endif`,cd=`#ifdef USE_BUMPMAP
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
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vd=`#define PI 3.141592653589793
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
} // validated`,_d=`vec3 transformedNormal = objectNormal;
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
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ed=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ud=`#ifdef USE_GRADIENTMAP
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
}`,Fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kd=`#ifdef USE_ANISOTROPY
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
#endif`,Gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qd=`PhysicalMaterial material;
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
#endif`,qd=`uniform sampler2D dfgLUT;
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
}`,Yd=`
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
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rp=`#if defined( USE_POINTS_UV )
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
#endif`,ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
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
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xp=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lp=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform float backgroundBlurriness;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,dm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,Mm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Zf,alphahash_pars_fragment:Kf,alphamap_fragment:jf,alphamap_pars_fragment:$f,alphatest_fragment:ed,alphatest_pars_fragment:td,aomap_fragment:nd,aomap_pars_fragment:id,batching_pars_vertex:sd,batching_vertex:rd,begin_vertex:ad,beginnormal_vertex:od,bsdfs:Ad,iridescence_fragment:ld,bumpmap_pars_fragment:cd,clipping_planes_fragment:hd,clipping_planes_pars_fragment:ud,clipping_planes_pars_vertex:fd,clipping_planes_vertex:dd,color_fragment:pd,color_pars_fragment:md,color_pars_vertex:gd,color_vertex:xd,common:vd,defaultnormal_vertex:_d,displacementmap_pars_vertex:yd,displacementmap_vertex:Md,emissivemap_fragment:wd,emissivemap_pars_fragment:Sd,colorspace_fragment:bd,colorspace_pars_fragment:Ed,envmap_fragment:Cd,envmap_common_pars_fragment:Td,envmap_pars_fragment:Dd,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:kd,envmap_vertex:Pd,fog_vertex:Id,fog_pars_vertex:Bd,fog_fragment:Ld,fog_pars_fragment:Nd,gradientmap_pars_fragment:Ud,lightmap_pars_fragment:Fd,lights_lambert_fragment:Od,lights_lambert_pars_fragment:zd,lights_pars_begin:Hd,lights_toon_fragment:Gd,lights_toon_pars_fragment:Vd,lights_phong_fragment:Xd,lights_phong_pars_fragment:Wd,lights_physical_fragment:Qd,lights_physical_pars_fragment:qd,lights_fragment_begin:Yd,lights_fragment_maps:Jd,lights_fragment_end:Zd,lightprobes_pars_fragment:Kd,logdepthbuf_fragment:jd,logdepthbuf_pars_fragment:$d,logdepthbuf_pars_vertex:ep,logdepthbuf_vertex:tp,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:rp,metalnessmap_fragment:ap,metalnessmap_pars_fragment:op,morphinstance_vertex:Ap,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:hp,morphtarget_vertex:up,normal_fragment_begin:fp,normal_fragment_maps:dp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:yp,iridescence_pars_fragment:Mp,opaque_fragment:wp,packing:Sp,premultiplied_alpha_fragment:bp,project_vertex:Ep,dithering_fragment:Cp,dithering_pars_fragment:Tp,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Bp,shadowmask_pars_fragment:Lp,skinbase_vertex:Np,skinning_pars_vertex:Up,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:zp,specularmap_pars_fragment:Hp,tonemapping_fragment:kp,tonemapping_pars_fragment:Gp,transmission_fragment:Vp,transmission_pars_fragment:Xp,uv_pars_fragment:Wp,uv_pars_vertex:Qp,uv_vertex:qp,worldpos_vertex:Yp,background_vert:Jp,background_frag:Zp,backgroundCube_vert:Kp,backgroundCube_frag:jp,cube_vert:$p,cube_frag:em,depth_vert:tm,depth_frag:nm,distance_vert:im,distance_frag:sm,equirect_vert:rm,equirect_frag:am,linedashed_vert:om,linedashed_frag:Am,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:fm,meshmatcap_frag:dm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:xm,meshphysical_vert:vm,meshphysical_frag:_m,meshtoon_vert:ym,meshtoon_frag:Mm,points_vert:wm,points_frag:Sm,shadow_vert:bm,shadow_frag:Em,sprite_vert:Cm,sprite_frag:Tm},aa=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bt(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:os});r.uniforms.tEquirect.value=t;let a=new Fe(s,r),o=t.minFilter;return t.minFilter===ls&&(t.minFilter=bn),new er(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},pA=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new er(1,10,null),this._boxMesh=new Fe(new bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Di||e.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mA(i,e,t){return new aa(i,{minFilter:ls,generateMipmaps:e,type:Gn,colorSpace:Cr,depthBuffer:t})}function Ar(i,e,t){return new Qn({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:An,blending:os,depthTest:!1,depthWrite:!1})}function Zh(i){return Ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kh(i){return Ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dm=256,jh=256,Rm=512,Jl=class{constructor(e){this._cubeMapGenerator=new pA(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(hA(6/r),16),Dm),o=Math.min(2*a,jh),A=2/o,l=2/a,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mA(a,!1,!1),n.texture.minFilter=bn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Pm());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*c/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Di||e.mapping===Wi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hA(s),jh),Rm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mA(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Pm(){return Ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},mi={basic:{uniforms:_n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:_n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:_n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:_n([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:_n([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:_n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:_n([Ce.points,Ce.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:_n([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:_n([Ce.common,Ce.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:_n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:_n([Ce.sprite,Ce.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:_n([Ce.common,Ce.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:_n([Ce.lights,Ce.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};mi.physical={uniforms:_n([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var fA={r:0,b:0,g:0},Im=new Je,xu=new Ze;xu.set(-1,0,0,0,1,0,0,0,1);function Bm(i,e,t,n,s,r){let a=new Ue(0),o=s===!0?0:1,A,l,c=null,u=0,h=null,f=new WeakMap,p=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let g=M.mapping;(g===Di||g===Wi||g===Jr||g===Zr)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=e.get(M)}return M}function m(E){let M=E.background,g=f.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(E,g));let w=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==w){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Jl(i)),g.renderTarget=p.fromTexture(M,w,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function d(E){let M=!1,g=x(E);g===null?D(a,o):g&&g.isColor&&(D(g,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,M){let g=x(M);g&&g.isCubeTexture?(l===void 0&&(l=new Fe(new bt(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:hs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xu),l.material.toneMapped=lt.getTransfer(g.colorSpace)!==gt,(c!==g||u!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,c=g,u=g.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(A===void 0&&(A=new Fe(new nn(2,2),new Qn({name:"BackgroundMaterial",uniforms:hs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=g,A.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,A.material.toneMapped=lt.getTransfer(g.colorSpace)!==gt,g.matrixAutoUpdate===!0&&g.updateMatrix(),A.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||u!==g.version||h!==i.toneMapping)&&(A.material.needsUpdate=!0,c=g,u=g.version,h=i.toneMapping),A.layers.enableAll(),E.unshift(A,A.geometry,A.material,0,0,null))}function D(E,M){E.getRGB(fA,Ol(i)),t.buffers.color.setClear(fA.r,fA.g,fA.b,M,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,D(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,D(a,o)},render:d,addToRenderList:v,dispose:b}}function Lm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(O,k,U,P,N){let H=!1,G=u(O,P,U,k);r!==G&&(r=G,l(r.object)),H=f(O,P,U,N),H&&p(O,P,U,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(O,k,U,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function A(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function c(O){return i.deleteVertexArray(O)}function u(O,k,U,P){let N=P.wireframe===!0,H=n[k.id];H===void 0&&(H={},n[k.id]=H);let G=O.isInstancedMesh===!0?O.id:0,J=H[G];J===void 0&&(J={},H[G]=J);let X=J[U.id];X===void 0&&(X={},J[U.id]=X);let K=X[N];return K===void 0&&(K=h(A()),X[N]=K),K}function h(O){let k=[],U=[],P=[];for(let N=0;N<t;N++)k[N]=0,U[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:P,object:O,attributes:{},index:null}}function f(O,k,U,P){let N=r.attributes,H=k.attributes,G=0,J=U.getAttributes();for(let X in J)if(J[X].location>=0){let le=N[X],de=H[X];if(de===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(de=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(de=O.instanceColor)),le===void 0||le.attribute!==de||de&&le.data!==de.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function p(O,k,U,P){let N={},H=k.attributes,G=0,J=U.getAttributes();for(let X in J)if(J[X].location>=0){let le=H[X];le===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(le=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(le=O.instanceColor));let de={};de.attribute=le,le&&le.data&&(de.data=le.data),N[X]=de,G++}r.attributes=N,r.attributesNum=G,r.index=P}function x(){let O=r.newAttributes;for(let k=0,U=O.length;k<U;k++)O[k]=0}function m(O){d(O,0)}function d(O,k){let U=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;U[O]=1,P[O]===0&&(i.enableVertexAttribArray(O),P[O]=1),N[O]!==k&&(i.vertexAttribDivisor(O,k),N[O]=k)}function v(){let O=r.newAttributes,k=r.enabledAttributes;for(let U=0,P=k.length;U<P;U++)k[U]!==O[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function D(O,k,U,P,N,H,G){G===!0?i.vertexAttribIPointer(O,k,U,N,H):i.vertexAttribPointer(O,k,U,P,N,H)}function b(O,k,U,P){x();let N=P.attributes,H=U.getAttributes(),G=k.defaultAttributeValues;for(let J in H){let X=H[J];if(X.location>=0){let K=N[J];if(K===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(K=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(K=O.instanceColor)),K!==void 0){let le=K.normalized,de=K.itemSize,We=e.get(K);if(We===void 0)continue;let Z=We.buffer,ne=We.type,Ae=We.bytesPerElement,he=ne===i.INT||ne===i.UNSIGNED_INT||K.gpuType===To;if(K.isInterleavedBufferAttribute){let ie=K.data,_e=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Le=K.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let ce=0;ce<X.locationSize;ce++)d(X.location+ce,ie.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ce=0;ce<X.locationSize;ce++)m(X.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ce=0;ce<X.locationSize;ce++)D(X.location+ce,de/X.locationSize,ne,le,_e*Ae,(Le+de/X.locationSize*ce)*Ae,he)}else{if(K.isInstancedBufferAttribute){for(let ie=0;ie<X.locationSize;ie++)d(X.location+ie,K.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ie=0;ie<X.locationSize;ie++)m(X.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ie=0;ie<X.locationSize;ie++)D(X.location+ie,de/X.locationSize,ne,le,de*Ae,de/X.locationSize*ie*Ae,he)}}else if(G!==void 0){let le=G[J];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(X.location,le);break;case 3:i.vertexAttrib3fv(X.location,le);break;case 4:i.vertexAttrib4fv(X.location,le);break;default:i.vertexAttrib1fv(X.location,le)}}}}v()}function E(){I();for(let O in n){let k=n[O];for(let U in k){let P=k[U];for(let N in P){let H=P[N];for(let G in H)c(H[G].object),delete H[G];delete P[N]}}delete n[O]}}function M(O){if(n[O.id]===void 0)return;let k=n[O.id];for(let U in k){let P=k[U];for(let N in P){let H=P[N];for(let G in H)c(H[G].object),delete H[G];delete P[N]}}delete n[O.id]}function g(O){for(let k in n){let U=n[k];for(let P in U){let N=U[P];if(N[O.id]===void 0)continue;let H=N[O.id];for(let G in H)c(H[G].object),delete H[G];delete N[O.id]}}}function w(O){for(let k in n){let U=n[k],P=O.isInstancedMesh===!0?O.id:0,N=U[P];if(N!==void 0){for(let H in N){let G=N[H];for(let J in G)c(G[J].object),delete G[J];delete N[H]}delete U[P],Object.keys(U).length===0&&delete n[k]}}}function I(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Nm(i,e,t){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),t.update(l,n,1)}function a(A,l,c){c!==0&&(i.drawArraysInstanced(n,A,l,c),t.update(l,n,c))}function o(A,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,c);let h=0;for(let f=0;f<c;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==qn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Pn&&g!==vn&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=A(l);c!==l&&(Ge("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:D,maxFragmentUniforms:b,maxSamples:E,samples:M}}function Fm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new On,o=new Ze,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?c(null):l();else{let v=r?0:n,D=v*4,b=d.clippingState||null;A.value=b,b=c(p,h,D,f);for(let E=0;E!==D;++E)b[E]=t[E];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,h,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=A.value,p!==!0||m===null){let d=f+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let D=0,b=f;D!==x;++D,b+=4)a.copy(u[D]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}A.value=m,A.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var $h=256,Om=3,zm=20,vu=256,_u=16,Hm=3,km=new R,Gm=new Ue,or=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pA(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=km}=r,A=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,h=A.autoClearColor,f=A.autoClearDepth,p=A.autoClearStencil,x=e.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,x===null&&(e.background=A.getClearColor(Gm));let m=new er(n,s,c);return m.position.copy(o),m.update(A,e),A.autoClear=u,A.autoClearColor=h,A.autoClearDepth=f,A.autoClearStencil=p,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($h,hA(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===Wi?this._setSize(e.image.length===0?$h:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mA(e,!1,!1),n=Math.log2(e)-Om;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mA(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vm(),this._integrationMaterial=Xm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_u);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let A=o>0?Math.log2(t)+.5*Math.log2(6/(vu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=A,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Vm(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vu}u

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
	`)}function Xm(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_u}},`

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
	`)}function Wm(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zm}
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
	`)}function Qm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Jr||f===Zr)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new aa(p.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Jr||f===Zr,x=f===Di||f===Wi;if(p||x){let m=t.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new or(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&A(v)?(n===null&&(n=new or(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",c),m.texture):null}}}return h}function o(h,f){return f===Jr?h.mapping=Di:f===Zr&&(h.mapping=Wi),h}function A(h){let f=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&f++;return f===p}function l(h){let f=h.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function qm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ai("WebGLRenderer: "+n+" extension not supported."),s}}}function Ym(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){A(p.target)}function A(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function c(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,d=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,D=m.count>=65535?Ws:Oi,b=new D(Math.ceil(v/3)*6,1),E=b.array;if(x!==null){let g=x.array;d=x.version;for(let w=0,I=0;w<v;w+=3){let C=g[w+0],O=g[w+1],k=g[w+2];E[I++]=C,E[I++]=O,E[I++]=O,E[I++]=k,E[I++]=k,E[I++]=C}}else{d=m.version;for(let g=0,w=0;g<v;g+=3){let I=g+0,C=g+1,O=g+2;E[w++]=I,E[w++]=C,E[w++]=C,E[w++]=O,E[w++]=O,E[w++]=I}}b.version=d;let M=r.get(p);M&&e.remove(M),r.set(p,b)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&A(x)}}return{get:l,update:c,getWireframeAttribute:h,dispose:f}}function Jm(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function A(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function l(u,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,u*a,f),t.update(h,n,f))}function c(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=A,this.renderInstances=l,this.renderMultiDraw=c}function Zm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Km(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,A){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(o);if(h===void 0||h.count!==u){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],D=0;f===!0&&(D=1),p===!0&&(D=2),x===!0&&(D=3);let b=o.attributes.position.count*D,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*E*4*u),g=new Rr(M,b,E,u);g.type=vn,g.needsUpdate=!0;let w=D*4;for(let C=0;C<u;C++){let O=m[C],k=d[C],U=v[C],P=b*E*4*C;for(let N=0;N<O.count;N++){let H=N*w;f===!0&&(s.fromBufferAttribute(O,N),M[P+H+0]=s.x,M[P+H+1]=s.y,M[P+H+2]=s.z,M[P+H+3]=0),p===!0&&(s.fromBufferAttribute(k,N),M[P+H+4]=s.x,M[P+H+5]=s.y,M[P+H+6]=s.z,M[P+H+7]=0),x===!0&&(s.fromBufferAttribute(U,N),M[P+H+8]=s.x,M[P+H+9]=s.y,M[P+H+10]=s.z,M[P+H+11]=U.itemSize===4?s.w:1)}}h={count:u,texture:g,size:new qe(b,E)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;A.getUniforms().setValue(i,"morphTargetBaseInfluence",p),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function jm(i,e,t,n,s){let r=new WeakMap;function a(l){let c=s.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function A(l){let c=l.target;c.removeEventListener("dispose",A),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}var $m={[xl]:"LINEAR_TONE_MAPPING",[vl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[yl]:"ACES_FILMIC_TONE_MAPPING",[wl]:"AGX_TONE_MAPPING",[Yr]:"NEUTRAL_TONE_MAPPING",[Ml]:"CUSTOM_TONE_MAPPING"};function e0(i,e,t,n,s,r){let a=new En(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,A=null,l=null,c=new wt;c.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let u=new lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Fe(c,u),f=new qr(-1,1,1,-1,0,1),p=null,x=null,m=!1,d,v=null,D=[],b=!1,E=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),A!==null&&A.setSize(M,g);for(let w=0;w<D.length;w++){let I=D[w];I.setSize&&I.setSize(M,g)}},this.setEffects=function(M){D=M,b=D.length>0&&D[0].isRenderPass===!0;let g=a.width,w=a.height;D.length>0&&o===null&&(o=new En(g,w,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),A=new En(g,w,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&D.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Ti(g,w),r===!0&&(l.format=di,l.type=cs)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<D.length;C++){let O=D[C];O.setSize&&O.setSize(g,w),I&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(M,g){if(m||M.toneMapping===fi&&D.length===0)return!1;if(v=g,g!==null){let w=g.width,I=g.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return b===!1&&M.setRenderTarget(a),d=M.toneMapping,M.toneMapping=fi,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=d,m=!0;let g=performance.now(),w=(g-E)/1e3;E=g;let I=a,C=o;for(let O=0;O<D.length;O++){let k=D[O];k.enabled!==!1&&(k.render(M,C,I,w),k.needsSwap!==!1&&(I=C,C=C===o?A:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},lt.getTransfer(p)===gt&&(u.defines.SRGB_TRANSFER="");let O=$m[x];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(v),M.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var yu=new xn,Mu=new Ti(1,1),wu=new Or(1),Su=new Rr,bu=new so,Eu=new Fr,eu=[],tu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=eu[s];if(r===void 0&&(r=new Float32Array(s),eu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xA(i,e){let t=tu[e];t===void 0&&(t=new Int32Array(e),tu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function t0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function r0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),rn(t,n)}}function a0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),rn(t,n)}}function o0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),rn(t,n)}}function A0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function h0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function u0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function f0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function d0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function vA(i){return i.version===0&&(i.compareFunction=Ll,i.needsUpdate=!0),i}function m0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vA(Mu):r=yu,t.setTexture2D(e||r,s)}function g0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bu,s)}function x0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vA(wu):r=Eu,t.setTextureCube(e||r,s)}function v0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Su,s)}function _0(i){switch(i){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return A0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return f0;case 36295:return d0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return v0}}function y0(i,e){i.uniform1fv(this.addr,e)}function M0(i,e){let t=lr(e,this.size,2);i.uniform2fv(this.addr,t)}function w0(i,e){let t=lr(e,this.size,3);i.uniform3fv(this.addr,t)}function S0(i,e){let t=lr(e,this.size,4);i.uniform4fv(this.addr,t)}function b0(i,e){let t=lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function E0(i,e){let t=lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function C0(i,e){let t=lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function T0(i,e){i.uniform1iv(this.addr,e)}function D0(i,e){i.uniform2iv(this.addr,e)}function R0(i,e){i.uniform3iv(this.addr,e)}function P0(i,e){i.uniform4iv(this.addr,e)}function I0(i,e){i.uniform1uiv(this.addr,e)}function B0(i,e){i.uniform2uiv(this.addr,e)}function L0(i,e){i.uniform3uiv(this.addr,e)}function N0(i,e){i.uniform4uiv(this.addr,e)}function U0(i,e,t){let n=this.cache,s=e.length,r=xA(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vA(Mu):a=yu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function F0(i,e,t){let n=this.cache,s=e.length,r=xA(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bu,r[a])}function O0(i,e,t){let n=this.cache,s=e.length,r=xA(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vA(wu):a=Eu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function z0(i,e,t){let n=this.cache,s=e.length,r=xA(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Su,r[a])}function H0(i){switch(i){case 5126:return y0;case 35664:return M0;case 35665:return w0;case 35666:return S0;case 35674:return b0;case 35675:return E0;case 35676:return C0;case 5124:case 35670:return T0;case 35667:case 35671:return D0;case 35668:case 35672:return R0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return B0;case 36295:return L0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return z0}}var Zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_0(t.type)}},Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H0(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ql=/(\w+)(\])?(\[|\.)?/g;function ru(i,e){i.seq.push(e),i.map[e.id]=e}function k0(i,e,t){let n=i.name,s=n.length;for(ql.lastIndex=0;;){let r=ql.exec(n),a=ql.lastIndex,o=r[1],A=r[2]==="]",l=r[3];if(A&&(o=o|0),l===void 0||l==="["&&a+2===s){ru(t,l===void 0?new Zl(o,i,e):new Kl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new jl(o),ru(t,u)),t=u}}}var ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),A=e.getUniformLocation(t,o.name);k0(o,A,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],A=n[o.id];A.needsUpdate!==!1&&o.setValue(e,A.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function au(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var G0=37297,V0=0;function X0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ou=new Ze;function W0(i){lt._getMatrix(ou,lt.workingColorSpace,i);let e=`mat3( ${ou.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Tr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Au(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+X0(i.getShaderSource(e),o)}else return r}function Q0(i,e){let t=W0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q0={[xl]:"Linear",[vl]:"Reinhard",[_l]:"Cineon",[yl]:"ACESFilmic",[wl]:"AgX",[Yr]:"Neutral",[Ml]:"Custom"};function Y0(i,e){let t=q0[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dA=new R;function J0(){lt.getLuminanceCoefficients(dA);let i=dA.x.toFixed(4),e=dA.y.toFixed(4),t=dA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function K0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function j0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ra(i){return i!==""}function lu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $0=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(i){return i.replace($0,eg)}function eg(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $l(t)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hu(i){return i.replace(tg,ng)}function ng(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ig={[as]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function sg(i){return ig[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rg={[Wi]:"ENVMAP_MODE_REFRACTION"};function ag(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var og={[Eo]:"ENVMAP_BLENDING_MULTIPLY",[Rh]:"ENVMAP_BLENDING_MIX",[Ph]:"ENVMAP_BLENDING_ADD"};function Ag(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":og[i.combine]||"ENVMAP_BLENDING_NONE"}function lg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,A=sg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=ag(t),u=Ag(t),h=Z0(t),f=K0(r),p=s.createProgram(),x,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ra).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ra).join(`
`),m.length>0&&(m+=`
`)):(x=[uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),m=[uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?nt.tonemapping_pars_fragment:"",t.toneMapping!==fi?Y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Q0("linearToOutputTexel",t.outputColorSpace),J0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),a=$l(a),a=lu(a,t),a=cu(a,t),o=$l(o),o=lu(o,t),o=cu(o,t),a=hu(a),o=hu(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=d+x+a,D=d+m+o,b=au(s,s.VERTEX_SHADER,v),E=au(s,s.FRAGMENT_SHADER,D);s.attachShader(p,b),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(E)||"",P=O.trim(),N=k.trim(),H=U.trim(),G=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,E);else{let X=Au(s,b,"vertex"),K=Au(s,E,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+X+`
`+K)}else P!==""?Ge("WebGLProgram: Program Info Log:",P):(N===""||H==="")&&(J=!1);J&&(C.diagnostics={runnable:G,programLog:P,vertexShader:{log:N,prefix:x},fragmentShader:{log:H,prefix:m}})}s.deleteShader(b),s.deleteShader(E),g=new ar(s,p),w=j0(s,p)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,G0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V0++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var cg=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tc(e),t.set(e,n)),n}},tc=class{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}};function hg(i){return i===Qi||i===ta||i===na}function ug(i,e,t,n,s,r){let a=new Pr,o=new ec,A=new Set,l=[],c=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return A.add(g),g===0?"uv":`uv${g}`}function p(g,w,I,C,O,k){let U=C.fog,P=O.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||N,H),J=h[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&Ge("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,le=K!==void 0?K.length:0,de=0;P.morphAttributes.position!==void 0&&(de=1),P.morphAttributes.normal!==void 0&&(de=2),P.morphAttributes.color!==void 0&&(de=3);let We,Z,ne,Ae;if(J){let re=mi[J];We=re.vertexShader,Z=re.fragmentShader}else{We=g.vertexShader,Z=g.fragmentShader;let re=o.getVertexShaderStage(g),De=o.getFragmentShaderStage(g);o.update(g,re,De),ne=re.id,Ae=De.id}let he=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),_e=O.isInstancedMesh===!0,Le=O.isBatchedMesh===!0,ce=!!g.map,oe=!!g.matcap,$e=!!G,Ie=$e&&G.isPMREMTexture===!0,Ct=!!g.aoMap,ht=!!g.lightMap,Vt=!!g.bumpMap&&g.wireframe===!1,ft=!!g.normalMap,Pt=!!g.displacementMap,xt=!!g.emissiveMap,Ft=!!g.metalnessMap,Xt=!!g.roughnessMap,It=g.anisotropy>0,z=g.clearcoat>0,cn=g.diffuseRoughness>0,dt=g.dispersion>0,pt=g.retroreflectivity>0,ge=g.iridescence>0,St=g.sheen>0,ze=g.transmission>0,He=It&&!!g.anisotropyMap,T=z&&!!g.clearcoatMap,_=z&&!!g.clearcoatNormalMap,Q=z&&!!g.clearcoatRoughnessMap,ue=cn&&!!g.diffuseRoughnessMap,se=ge&&!!g.iridescenceMap,xe=ge&&!!g.iridescenceThicknessMap,ye=St&&!!g.sheenColorMap,te=St&&!!g.sheenRoughnessMap,$=!!g.specularMap,me=!!g.specularColorMap,Te=!!g.specularIntensityMap,B=ze&&!!g.transmissionMap,j=ze&&!!g.thicknessMap,fe=!!g.gradientMap,pe=!!g.alphaMap,Se=g.alphaTest>0,S=!!g.alphaHash,L=!!g.extensions,V=fi;g.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(V=i.toneMapping);let ee=Ie?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ae={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:We,fragmentShader:Z,defines:g.defines,customVertexShaderID:ne,customFragmentShaderID:Ae,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Le,batchingColor:Le&&O._colorsTexture!==null,instancing:_e,instancingColor:_e&&O.instanceColor!==null,instancingMorph:_e&&O.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ce,matcap:oe,envMap:$e,envMapMode:$e&&G.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?ee.length-1:null,envMapSize:Ie?ee[0].width:null,aoMap:Ct,lightMap:ht,bumpMap:Vt,normalMap:ft,displacementMap:Pt,emissiveMap:xt,normalMapObjectSpace:ft&&g.normalMapType===Nh,normalMapTangentSpace:ft&&g.normalMapType===ia,packedNormalMap:ft&&g.normalMapType===ia&&hg(g.normalMap.format),metalnessMap:Ft,roughnessMap:Xt,anisotropy:It,anisotropyMap:He,clearcoat:z,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:Q,diffuseRoughness:cn,diffuseRoughnessMap:ue,dispersion:dt,retroreflection:pt,iridescence:ge,iridescenceMap:se,iridescenceThicknessMap:xe,sheen:St,sheenColorMap:ye,sheenRoughnessMap:te,specularMap:$,specularColorMap:me,specularIntensityMap:Te,transmission:ze,transmissionMap:B,thicknessMap:j,gradientMap:fe,opaque:g.transparent===!1&&g.blending===nr&&g.alphaToCoverage===!1,alphaMap:pe,alphaTest:Se,alphaHash:S,combine:g.combine,mapUv:ce&&f(g.map.channel),aoMapUv:Ct&&f(g.aoMap.channel),lightMapUv:ht&&f(g.lightMap.channel),bumpMapUv:Vt&&f(g.bumpMap.channel),normalMapUv:ft&&f(g.normalMap.channel),displacementMapUv:Pt&&f(g.displacementMap.channel),emissiveMapUv:xt&&f(g.emissiveMap.channel),metalnessMapUv:Ft&&f(g.metalnessMap.channel),roughnessMapUv:Xt&&f(g.roughnessMap.channel),anisotropyMapUv:He&&f(g.anisotropyMap.channel),clearcoatMapUv:T&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(g.sheenRoughnessMap.channel),specularMapUv:$&&f(g.specularMap.channel),specularColorMapUv:me&&f(g.specularColorMap.channel),specularIntensityMapUv:Te&&f(g.specularIntensityMap.channel),transmissionMapUv:B&&f(g.transmissionMap.channel),thicknessMapUv:j&&f(g.thicknessMap.channel),alphaMapUv:pe&&f(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ft||It),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!P.attributes.uv&&(ce||pe),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&ft===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:de,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(re=>re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:V,decodeVideoTexture:ce&&g.map.isVideoTexture===!0&&lt.getTransfer(g.map.colorSpace)===gt,decodeVideoTextureEmissive:xt&&g.emissiveMap.isVideoTexture===!0&&lt.getTransfer(g.emissiveMap.colorSpace)===gt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ln,flipSided:g.side===An,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:L&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(L&&g.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ae.vertexUv1s=A.has(1),ae.vertexUv2s=A.has(2),ae.vertexUv3s=A.has(3),A.clear(),ae}function x(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)w.push(I),w.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(w,g),d(w,g)),w.push(g.customProgramCacheKey),w.join()}function m(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function d(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let w=h[g.type],I;if(w){let C=mi[w];I=uA.clone(C.uniforms)}else I=g.uniforms;return I}function D(g,w){let I=c.get(w);return I!==void 0?++I.usedTimes:(I=new lg(i,w,g,s),l.push(I),c.set(w,I)),I}function b(g){if(--g.usedTimes===0){let w=l.indexOf(g);l[w]=l[l.length-1],l.pop(),c.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:D,releaseProgram:b,releaseShaderCache:E,programs:l,dispose:M}}function fg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,A){i.get(a)[o]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function du(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,x,m,d){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:d},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=d),e++,v}function A(h,f,p,x,m,d,v){v.reversedDepth===!0&&(m=-m);let D=o(h,f,p,x,m,d);p.transmission>0?n.push(D):p.transparent===!0?s.push(D):t.push(D)}function l(h,f,p,x,m,d){let v=o(h,f,p,x,m,d);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function c(h,f){t.length>1&&t.sort(h||dg),n.length>1&&n.sort(f||fu),s.length>1&&s.sort(f||fu)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:u,sort:c}}function pg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new du,i.set(n,[a])):s>=r.length?(a=new du,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Ue};break;case"SpotLight":t={position:new R,direction:new R,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xg=0;function vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){let e=new mg,t=gg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new Je,a=new Je;function o(l){let c=0,u=0,h=0,f=0,p=0,x=0,m=0,d=0,v=0,D=0,b=0,E=0,M=0,g=0,w=0,I=0;l.sort(vg);for(let O=0,k=l.length;O<k;O++){let U=l[O],P=U.color,N=U.intensity,H=U.distance,G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Qi?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)c+=P.r*N,u+=P.g*N,h+=P.b*N;else if(U.isSunLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,K=t.get(U);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=G;let le=X.getViewportCount();for(let de=0;de<le;de++)n.sunShadowMatrix[x+de]=X.getMatrix(de),n.sunShadowCascade[x+de]=X._cascadeData[de];x+=le,p++}n.sun[f]=J,f++}else if(U.isDirectionalLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,K=t.get(U);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=U.shadow.matrix,E++}n.directional[m]=J,m++}else if(U.isSpotLight){let J=e.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(P).multiplyScalar(N),J.distance=H,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,n.spot[v]=J;let X=U.shadow;if(U.map&&(n.spotLightMap[w]=U.map,w++,X.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[v]=X.matrix,U.castShadow){let K=t.get(U);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=G,g++}v++}else if(U.isRectAreaLight){let J=e.get(U);J.color.copy(P).multiplyScalar(N),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),n.rectArea[D]=J,D++}else if(U.isPointLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){let X=U.shadow,K=t.get(U);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,n.pointShadow[d]=K,n.pointShadowMap[d]=G,n.pointShadowMatrix[d]=U.shadow.matrix,M++}n.point[d]=J,d++}else if(U.isHemisphereLight){let J=e.get(U);J.skyColor.copy(U.color).multiplyScalar(N),J.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[b]=J,b++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=h;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==d||C.spotLength!==v||C.rectAreaLength!==D||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==g||C.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=D,n.point.length=d,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=m,C.pointLength=d,C.spotLength=v,C.rectAreaLength=D,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=g,C.numSpotMaps=w,n.version=xg++)}function A(l,c){let u=0,h=0,f=0,p=0,x=0,m=0,d=c.matrixWorldInverse;for(let v=0,D=l.length;v<D;v++){let b=l[v];if(b.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(d),u++}else if(b.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),h++}else if(b.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),p++}else if(b.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),f++}else if(b.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:o,setupView:A,state:n}}function pu(i){let e=new _g(i),t=[],n=[],s=[];function r(u){c.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function A(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:A,setupLightsView:l,pushLight:a,pushShadow:o}}function yg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pu(i),e.set(s,[o])):r>=a.length?(o=new pu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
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
}`,Sg=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],bg=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],mu=new Je,sa=new R,Yl=new R;function Eg(i,e,t){let n=new Hi,s=new qe,r=new qe,a=new ct,o=new co,A=new ho,l={},c=t.maxTextureSize,u={[Xi]:An,[An]:Xi,[ln]:ln},h=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Mg,fragmentShader:wg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Fe(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let d=this.type;this.render=function(M,g,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===hh&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),k=i.state;k.setBlending(os),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=d!==this.type;U&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=M.length;P<N;P++){let H=M[P],G=H.shadow;if(G===void 0){Ge("WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let J=G.getFrameExtents();s.multiply(J),r.copy(G.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/J.x),s.x=r.x*J.x,G.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/J.y),s.y=r.y*J.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===tr){if(H.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new En(s.x,s.y,{format:Qi,type:Gn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),G.map.texture.name=H.name+".shadowMap",G.map.depthTexture=new Ti(s.x,s.y,vn),G.map.depthTexture.name=H.name+".shadowMapDepth",G.map.depthTexture.format=li,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=zt,G.map.depthTexture.magFilter=zt}else H.isPointLight?(G.map=new aa(s.x),G.map.depthTexture=new Or(s.x,ti)):(G.map=new En(s.x,s.y),G.map.depthTexture=new Ti(s.x,s.y,ti)),G.map.depthTexture.name=H.name+".shadowMap",G.map.depthTexture.format=li,this.type===as?(G.map.depthTexture.compareFunction=X?Bl:Il,G.map.depthTexture.minFilter=bn,G.map.depthTexture.magFilter=bn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=zt,G.map.depthTexture.magFilter=zt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();H.isPointLight!==!0&&G.updateMatrices(H,w);let le=G.camera.layers.mask&4294967294?G.camera.layers:w.layers;for(let de=0;de<K;de++){let We=G.getCamera(de);if(H.isPointLight){let Z=G.camera,ne=G.matrix,Ae=H.distance||Z.far;Ae!==Z.far&&(Z.far=Ae,Z.updateProjectionMatrix()),sa.setFromMatrixPosition(H.matrixWorld),Z.position.copy(sa),Yl.copy(Z.position),Yl.add(Sg[de]),Z.up.copy(bg[de]),Z.lookAt(Yl),Z.updateMatrixWorld(),ne.makeTranslation(-sa.x,-sa.y,-sa.z),mu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(mu,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,de),i.clear();else{de===0&&(i.setRenderTarget(G.map),i.clear());let Z=G.getViewport(de);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(a)}n=G.getFrustum(de),b(g,w,We,H,le,this.type)}G.isPointLightShadow!==!0&&this.type===tr&&v(G,w),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,O)};function v(M,g){let w=e.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new En(s.x,s.y,{format:Qi,type:Gn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,w,h,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,w,f,x,null)}function D(M,g,w,I){let C=null,O=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)C=O;else if(C=w.isPointLight===!0?A:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=C.uuid,U=g.uuid,P=l[k];P===void 0&&(P={},l[k]=P);let N=P[U];N===void 0&&(N=C.clone(),P[U]=N,g.addEventListener("dispose",E)),C=N}if(C.visible=g.visible,C.wireframe=g.wireframe,I===tr?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=w}return C}function b(M,g,w,I,C,O){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===tr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let P=e.update(M),N=M.material;if(Array.isArray(N)){let H=P.groups;for(let G=0,J=H.length;G<J;G++){let X=H[G],K=N[X.materialIndex];if(K&&K.visible){let le=D(M,K,I,O);M.onBeforeShadow(i,M,g,w,P,le,X),i.renderBufferDirect(w,null,P,le,M,X),M.onAfterShadow(i,M,g,w,P,le,X)}}}else if(N.visible){let H=D(M,N,I,O);M.onBeforeShadow(i,M,g,w,P,H,null),i.renderBufferDirect(w,null,P,H,M,null),M.onAfterShadow(i,M,g,w,P,H,null)}}let U=M.children;for(let P=0,N=U.length;P<N;P++)b(U[P],g,w,I,C,O)}function E(M){M.target.removeEventListener("dispose",E);for(let w in l){let I=l[w],C=M.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Cg(i,e){function t(){let B=!1,j=new ct,fe=null,pe=new ct(0,0,0,0);return{setMask:function(Se){fe!==Se&&!B&&(i.colorMask(Se,Se,Se,Se),fe=Se)},setLocked:function(Se){B=Se},setClear:function(Se,S,L,V,ee){ee===!0&&(Se*=V,S*=V,L*=V),j.set(Se,S,L,V),pe.equals(j)===!1&&(i.clearColor(Se,S,L,V),pe.copy(j))},reset:function(){B=!1,fe=null,pe.set(-1,0,0,0)}}}function n(){let B=!1,j=!1,fe=null,pe=null,Se=null;return{setReversed:function(S){if(j!==S){let L=e.get("EXT_clip_control");S?L.clipControlEXT(L.LOWER_LEFT_EXT,L.ZERO_TO_ONE_EXT):L.clipControlEXT(L.LOWER_LEFT_EXT,L.NEGATIVE_ONE_TO_ONE_EXT),j=S;let V=Se;Se=null,this.setClear(V)}},getReversed:function(){return j},setTest:function(S){S?ie(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(S){fe!==S&&!B&&(i.depthMask(S),fe=S)},setFunc:function(S){if(j&&(S=Qh[S]),pe!==S){switch(S){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Ja:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case ja:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=S}},setLocked:function(S){B=S},setClear:function(S){Se!==S&&(Se=S,j&&(S=1-S),i.clearDepth(S))},reset:function(){B=!1,fe=null,pe=null,Se=null,j=!1}}}function s(){let B=!1,j=null,fe=null,pe=null,Se=null,S=null,L=null,V=null,ee=null;return{setTest:function(ae){B||(ae?ie(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(ae){j!==ae&&!B&&(i.stencilMask(ae),j=ae)},setFunc:function(ae,re,De){(fe!==ae||pe!==re||Se!==De)&&(i.stencilFunc(ae,re,De),fe=ae,pe=re,Se=De)},setOp:function(ae,re,De){(S!==ae||L!==re||V!==De)&&(i.stencilOp(ae,re,De),S=ae,L=re,V=De)},setLocked:function(ae){B=ae},setClear:function(ae){ee!==ae&&(i.clearStencil(ae),ee=ae)},reset:function(){B=!1,j=null,fe=null,pe=null,Se=null,S=null,L=null,V=null,ee=null}}}let r=new t,a=new n,o=new s,A={},l=new WeakMap,c={},u={},h={},f=new WeakMap,p=[],x=null,m=!1,d=null,v=null,D=null,b=null,E=null,M=null,g=null,w=new Ue(0,0,0),I=0,C=!1,O=null,k=null,U=null,P=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=J>=2);let K=null,le={},de=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),Z=new ct().fromArray(de),ne=new ct().fromArray(We);function Ae(B,j,fe,pe){let Se=new Uint8Array(4),S=i.createTexture();i.bindTexture(B,S),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let L=0;L<fe;L++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(j+L,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return S}let he={};he[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(Fs),ft(!1),Pt(fl),ie(i.CULL_FACE),ht(os);function ie(B){c[B]!==!0&&(i.enable(B),c[B]=!0)}function _e(B){c[B]!==!1&&(i.disable(B),c[B]=!1)}function Le(B,j){return B===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===j&&h[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),h[i.DRAW_FRAMEBUFFER]=j,h[i.READ_FRAMEBUFFER]=j,!0):h[B]===j?!1:(i.bindFramebuffer(B,j),h[B]=j,!0)}function ce(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),h[B]||null}function oe(B,j){let fe=p,pe=!1;if(B){fe=f.get(j),fe===void 0&&(fe=[],f.set(j,fe));let Se=B.textures;if(fe.length!==Se.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let S=0,L=Se.length;S<L;S++)fe[S]=i.COLOR_ATTACHMENT0+S;fe.length=Se.length,pe=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,pe=!0);pe&&i.drawBuffers(fe)}function $e(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let Ie={[As]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[dh]:i.FUNC_REVERSE_SUBTRACT};Ie[ph]=i.MIN,Ie[mh]=i.MAX;let Ct={[gh]:i.ZERO,[xh]:i.ONE,[vh]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[bh]:i.SRC_ALPHA_SATURATE,[wh]:i.DST_COLOR,[yh]:i.DST_ALPHA,[_h]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[Sh]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[Eh]:i.CONSTANT_COLOR,[Ch]:i.ONE_MINUS_CONSTANT_COLOR,[Th]:i.CONSTANT_ALPHA,[Dh]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(B,j,fe,pe,Se,S,L,V,ee,ae){if(B===os){m===!0&&(_e(i.BLEND),m=!1);return}if(m===!1&&(ie(i.BLEND),m=!0),B!==uh){if(B!==d||ae!==C){if((v!==As||E!==As)&&(i.blendEquation(i.FUNC_ADD),v=As,E=As),ae)switch(B){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ir:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",B);break}else switch(B){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",B);break}D=null,b=null,M=null,g=null,w.set(0,0,0),I=0,d=B,C=ae}return}Se=Se||j,S=S||fe,L=L||pe,(j!==v||Se!==E)&&(i.blendEquationSeparate(Ie[j],Ie[Se]),v=j,E=Se),(fe!==D||pe!==b||S!==M||L!==g)&&(i.blendFuncSeparate(Ct[fe],Ct[pe],Ct[S],Ct[L]),D=fe,b=pe,M=S,g=L),(V.equals(w)===!1||ee!==I)&&(i.blendColor(V.r,V.g,V.b,ee),w.copy(V),I=ee),d=B,C=!1}function Vt(B,j){B.side===ln?_e(i.CULL_FACE):ie(i.CULL_FACE);let fe=B.side===An;j&&(fe=!fe),ft(fe),B.blending===nr&&B.transparent===!1?ht(os):ht(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let pe=B.stencilWrite;o.setTest(pe),pe&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ft(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(B){O!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),O=B)}function Pt(B){B!==lh?(ie(i.CULL_FACE),B!==k&&(B===fl?i.cullFace(i.BACK):B===ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),k=B}function xt(B){B!==U&&(G&&i.lineWidth(B),U=B)}function Ft(B,j,fe){B?(ie(i.POLYGON_OFFSET_FILL),(P!==j||N!==fe)&&(P=j,N=fe,a.getReversed()&&(j=-j,fe=-fe),i.polygonOffset(j,fe))):_e(i.POLYGON_OFFSET_FILL)}function Xt(B){B?ie(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function It(B){B===void 0&&(B=i.TEXTURE0+H-1),K!==B&&(i.activeTexture(B),K=B)}function z(B,j,fe){fe===void 0&&(K===null?fe=i.TEXTURE0+H-1:fe=K);let pe=le[fe];pe===void 0&&(pe={type:void 0,texture:void 0},le[fe]=pe),(pe.type!==B||pe.texture!==j)&&(K!==fe&&(i.activeTexture(fe),K=fe),i.bindTexture(B,j||he[B]),pe.type=B,pe.texture=j)}function cn(){let B=le[K];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function ge(){try{i.texSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function St(){try{i.texSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function T(){try{i.texStorage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function _(){try{i.texStorage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function Q(){try{i.texImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function ue(){try{i.texImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function se(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function xe(B,j){u[B]!==j&&(i.pixelStorei(B,j),u[B]=j)}function ye(B){Z.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Z.copy(B))}function te(B){ne.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ne.copy(B))}function $(B,j){let fe=l.get(j);fe===void 0&&(fe=new WeakMap,l.set(j,fe));let pe=fe.get(B);pe===void 0&&(pe=i.getUniformBlockIndex(j,B.name),i.uniformBlockBinding(j,pe,pe),fe.set(B,pe))}function me(B,j,fe){let Se=l.get(j).get(B);A[Se]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,fe),A[Se]=fe)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},K=null,le={},h={},A={},f=new WeakMap,p=[],x=null,m=!1,d=null,v=null,D=null,b=null,E=null,M=null,g=null,w=new Ue(0,0,0),I=0,C=!1,O=null,k=null,U=null,P=null,N=null,Z.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:_e,bindFramebuffer:Le,getBoundFramebuffer:ce,drawBuffers:oe,useProgram:$e,setBlending:ht,setMaterial:Vt,setFlipSided:ft,setCullFace:Pt,setLineWidth:xt,setPolygonOffset:Ft,setScissorTest:Xt,activeTexture:It,bindTexture:z,unbindTexture:cn,compressedTexImage2D:dt,compressedTexImage3D:pt,texImage2D:Q,texImage3D:ue,pixelStorei:xe,getParameter:se,updateUBOMapping:$,uniformBlockBinding:me,texStorage2D:T,texStorage3D:_,texSubImage2D:ge,texSubImage3D:St,compressedTexSubImage2D:ze,compressedTexSubImage3D:He,scissor:ye,viewport:te,reset:Te}}function Tg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,c=new WeakMap,u=new Set,h,f=new WeakMap,p=new Set,x=new FinalizationRegistry(T=>p.delete(T)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,_){return m?new OffscreenCanvas(T,_):Hs("canvas")}function v(T,_,Q){let ue=1,se=He(T);if((se.width>Q||se.height>Q)&&(ue=Q/Math.max(se.width,se.height)),ue<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let xe=Math.floor(ue*se.width),ye=Math.floor(ue*se.height);h===void 0&&(h=d(xe,ye));let te=_?d(xe,ye):h;return te.width=xe,te.height=ye,te.getContext("2d").drawImage(T,0,0,xe,ye),Ge("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+xe+"x"+ye+")."),te}else return"data"in T&&Ge("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),T;return T}function D(T){return T.type===vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,_,Q,ue,se,xe=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ye;ue&&(ye=e.get("EXT_texture_norm16"),ye||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=_;if(_===i.RED&&(Q===i.FLOAT&&(te=i.R32F),Q===i.HALF_FLOAT&&(te=i.R16F),Q===i.UNSIGNED_BYTE&&(te=i.R8),Q===i.UNSIGNED_SHORT&&ye&&(te=ye.R16_EXT),Q===i.SHORT&&ye&&(te=ye.R16_SNORM_EXT)),_===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(te=i.R8UI),Q===i.UNSIGNED_SHORT&&(te=i.R16UI),Q===i.UNSIGNED_INT&&(te=i.R32UI),Q===i.BYTE&&(te=i.R8I),Q===i.SHORT&&(te=i.R16I),Q===i.INT&&(te=i.R32I)),_===i.RG&&(Q===i.FLOAT&&(te=i.RG32F),Q===i.HALF_FLOAT&&(te=i.RG16F),Q===i.UNSIGNED_BYTE&&(te=i.RG8),Q===i.UNSIGNED_SHORT&&ye&&(te=ye.RG16_EXT),Q===i.SHORT&&ye&&(te=ye.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(te=i.RG8UI),Q===i.UNSIGNED_SHORT&&(te=i.RG16UI),Q===i.UNSIGNED_INT&&(te=i.RG32UI),Q===i.BYTE&&(te=i.RG8I),Q===i.SHORT&&(te=i.RG16I),Q===i.INT&&(te=i.RG32I)),_===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(te=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(te=i.RGB16UI),Q===i.UNSIGNED_INT&&(te=i.RGB32UI),Q===i.BYTE&&(te=i.RGB8I),Q===i.SHORT&&(te=i.RGB16I),Q===i.INT&&(te=i.RGB32I)),_===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),Q===i.UNSIGNED_INT&&(te=i.RGBA32UI),Q===i.BYTE&&(te=i.RGBA8I),Q===i.SHORT&&(te=i.RGBA16I),Q===i.INT&&(te=i.RGBA32I)),_===i.RGB&&(Q===i.UNSIGNED_SHORT&&ye&&(te=ye.RGB16_EXT),Q===i.SHORT&&ye&&(te=ye.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),_===i.RGBA){let $=xe?Tr:lt.getTransfer(se);Q===i.FLOAT&&(te=i.RGBA32F),Q===i.HALF_FLOAT&&(te=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(te=$===gt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&ye&&(te=ye.RGBA16_EXT),Q===i.SHORT&&ye&&(te=ye.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function g(T,_){let Q;return T?_===null||_===ti||_===cs?Q=i.DEPTH24_STENCIL8:_===vn?Q=i.DEPTH32F_STENCIL8:_===sr&&(Q=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ti||_===cs?Q=i.DEPTH_COMPONENT24:_===vn?Q=i.DEPTH_COMPONENT32F:_===sr&&(Q=i.DEPTH_COMPONENT16),Q}function w(T,_){return D(T)===!0||T.isFramebufferTexture&&T.minFilter!==zt&&T.minFilter!==bn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function I(T){let _=new WeakRef(T);n.get(T).__ref=_,p.add(_),x.register(T,_,_)}function C(T){let _=n.get(T).__ref;_!==void 0&&(p.delete(_),x.unregister(_))}function O(T){U(T.target)}function k(T){P(T.target)}function U(T){T.removeEventListener("dispose",O),C(T),H(T),T.isVideoTexture&&c.delete(T),T.isHTMLTexture&&u.delete(T)}function P(T){T.removeEventListener("dispose",k),C(T),J(T)}function N(){for(let T of p){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):U(_))}p.clear(),u.clear()}function H(T){let _=n.get(T);if(_.__webglInit===void 0)return;let Q=T.source,ue=f.get(Q);if(ue){let se=ue[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&G(T),Object.keys(ue).length===0&&f.delete(Q)}n.remove(T)}function G(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let Q=T.source,ue=f.get(Q);delete ue[_.__cacheKey],a.memory.textures--}function J(T){let _=n.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let Q=T.depthTexture;if(Q&&Q.renderTarget===T&&U(Q),T.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(_.__webglFramebuffer[se]))for(let xe=0;xe<_.__webglFramebuffer[se].length;xe++)i.deleteFramebuffer(_.__webglFramebuffer[se][xe]);else i.deleteFramebuffer(_.__webglFramebuffer[se]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[se])}else{if(Array.isArray(_.__webglFramebuffer))for(let se=0;se<_.__webglFramebuffer.length;se++)i.deleteFramebuffer(_.__webglFramebuffer[se]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let se=0;se<_.__webglColorRenderbuffer.length;se++)_.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[se]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ue=T.textures;for(let se=0,xe=ue.length;se<xe;se++){let ye=n.get(ue[se]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(ue[se])}n.remove(T)}let X=0;function K(){X=0}function le(){return X}function de(T){X=T}function We(){let T=X;return T>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function Z(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function ne(T,_){let Q=n.get(T);if(T.isVideoTexture&&St(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&Q.__version!==T.version){let ue=T.image;if(ue===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(Q,T,_);return}}else T.isExternalTexture&&(Q.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+_)}function Ae(T,_){let Q=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&Q.__version!==T.version){ht(Q,T,_);return}else T.isExternalTexture&&(Q.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+_)}function he(T,_){let Q=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&Q.__version!==T.version){ht(Q,T,_);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+_)}function ie(T,_){let Q=n.get(T);if(T.version>0&&Q.__version!==T.version){Vt(Q,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+_)}let _e={[Os]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},Le={[zt]:i.NEAREST,[Co]:i.NEAREST_MIPMAP_NEAREST,[bl]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Bh]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},ce={[Fh]:i.NEVER,[Ll]:i.ALWAYS,[Oh]:i.LESS,[Il]:i.LEQUAL,[zh]:i.EQUAL,[Bl]:i.GEQUAL,[Hh]:i.GREATER,[kh]:i.NOTEQUAL};function oe(T,_){let Q=_.magFilter,ue=_.minFilter;if(_.type===vn&&_.format!==li&&_.format!==di&&e.has("OES_texture_float_linear")===!1&&((Q!==zt||ue!==zt&&ue!==Co)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=zt,ue=ue!==zt&&ue!==bn&&_.mipmaps.length>0?Co:zt),i.texParameteri(T,i.TEXTURE_WRAP_S,_e[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,_e[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,_e[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Le[Q]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Le[ue]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ce[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===zt||_.minFilter!==bl&&_.minFilter!==ls||_.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function $e(T,_){let Q=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",O),I(_));let ue=_.source,se=f.get(ue);se===void 0&&(se={},f.set(ue,se));let xe=Z(_);if(xe!==T.__cacheKey){se[xe]===void 0&&(se[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),se[xe].usedTimes++;let ye=se[T.__cacheKey];ye!==void 0&&(se[T.__cacheKey].usedTimes--,ye.usedTimes===0&&G(_)),T.__cacheKey=xe,T.__webglTexture=se[xe].texture}return Q}function Ie(T,_,Q){return Math.floor(Math.floor(T/Q)/_)}function Ct(T,_,Q,ue){let xe=T.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,Q,ue,_.data);else{xe.sort((Te,B)=>Te.start-B.start);let ye=0;for(let Te=1;Te<xe.length;Te++){let B=xe[ye],j=xe[Te],fe=B.start+B.count,pe=Ie(j.start,_.width,4),Se=Ie(B.start,_.width,4);j.start<=fe+1&&pe===Se&&Ie(j.start+j.count-1,_.width,4)===pe?B.count=Math.max(B.count,j.start+j.count-B.start):(++ye,xe[ye]=j)}xe.length=ye+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Te=0,B=xe.length;Te<B;Te++){let j=xe[Te],fe=Math.floor(j.start/4),pe=Math.ceil(j.count/4),Se=fe%_.width,S=Math.floor(fe/_.width),L=pe,V=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,S),t.texSubImage2D(i.TEXTURE_2D,0,Se,S,L,V,Q,ue,_.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ht(T,_,Q){let ue=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ue=i.TEXTURE_3D);let se=$e(T,_),xe=_.source;t.bindTexture(ue,T.__webglTexture,i.TEXTURE0+Q);let ye=n.get(xe);if(xe.version!==ye.__version||se===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap!="undefined"&&_.image instanceof ImageBitmap)===!1){let V=lt.getPrimaries(lt.workingColorSpace),ee=_.colorSpace===Ri?null:lt.getPrimaries(_.colorSpace),ae=_.colorSpace===Ri||V===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let $=v(_.image,!1,s.maxTextureSize);$=ze(_,$);let me=r.convert(_.format,_.colorSpace),Te=r.convert(_.type),B=M(_.internalFormat,me,Te,_.normalized,_.colorSpace,_.isVideoTexture);oe(ue,_);let j,fe=_.mipmaps,pe=_.isVideoTexture!==!0,Se=ye.__version===void 0||se===!0,S=xe.dataReady,L=w(_,$);if(_.isDepthTexture)B=g(_.format===di,_.type),Se&&(pe?t.texStorage2D(i.TEXTURE_2D,1,B,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,B,$.width,$.height,0,me,Te,null));else if(_.isDataTexture)if(fe.length>0){pe&&Se&&t.texStorage2D(i.TEXTURE_2D,L,B,fe[0].width,fe[0].height);for(let V=0,ee=fe.length;V<ee;V++)j=fe[V],pe?S&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,j.width,j.height,me,Te,j.data):t.texImage2D(i.TEXTURE_2D,V,B,j.width,j.height,0,me,Te,j.data);_.generateMipmaps=!1}else pe?(Se&&t.texStorage2D(i.TEXTURE_2D,L,B,$.width,$.height),S&&Ct(_,$,me,Te)):t.texImage2D(i.TEXTURE_2D,0,B,$.width,$.height,0,me,Te,$.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){pe&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,L,B,fe[0].width,fe[0].height,$.depth);for(let V=0,ee=fe.length;V<ee;V++)if(j=fe[V],_.format!==qn)if(me!==null)if(pe){if(S)if(_.layerUpdates.size>0){let ae=kl(j.width,j.height,_.format,_.type);for(let re of _.layerUpdates){let De=j.data.subarray(re*ae/j.data.BYTES_PER_ELEMENT,(re+1)*ae/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,re,j.width,j.height,1,me,De)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,j.width,j.height,$.depth,me,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,B,j.width,j.height,$.depth,0,j.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?S&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,j.width,j.height,$.depth,me,Te,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,B,j.width,j.height,$.depth,0,me,Te,j.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{pe&&Se&&t.texStorage2D(i.TEXTURE_2D,L,B,fe[0].width,fe[0].height);for(let V=0,ee=fe.length;V<ee;V++)j=fe[V],_.format!==qn?me!==null?pe?S&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,j.width,j.height,me,j.data):t.compressedTexImage2D(i.TEXTURE_2D,V,B,j.width,j.height,0,j.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?S&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,j.width,j.height,me,Te,j.data):t.texImage2D(i.TEXTURE_2D,V,B,j.width,j.height,0,me,Te,j.data)}else if(_.isDataArrayTexture)if(pe){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,L,B,$.width,$.height,$.depth),S)if(_.layerUpdates.size>0){let V=kl($.width,$.height,_.format,_.type);for(let ee of _.layerUpdates){let ae=$.data.subarray(ee*V/$.data.BYTES_PER_ELEMENT,(ee+1)*V/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,$.width,$.height,1,me,Te,ae)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,me,Te,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,$.width,$.height,$.depth,0,me,Te,$.data);else if(_.isData3DTexture)pe?(Se&&t.texStorage3D(i.TEXTURE_3D,L,B,$.width,$.height,$.depth),S&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,me,Te,$.data)):t.texImage3D(i.TEXTURE_3D,0,B,$.width,$.height,$.depth,0,me,Te,$.data);else if(_.isFramebufferTexture){if(Se)if(pe)t.texStorage2D(i.TEXTURE_2D,L,B,$.width,$.height);else{let V=$.width,ee=$.height;for(let ae=0;ae<L;ae++)t.texImage2D(i.TEXTURE_2D,ae,B,V,ee,0,me,Te,null),V>>=1,ee>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let V=i.canvas;if(V.getAttribute("content")!=="drawable"&&V.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==V){V.appendChild($),u.add(_),V.onpaint=De=>{let Be=De.changedElements;for(let vt of u)Be.includes(vt.image)&&(vt.needsUpdate=!0)},V.requestPaint();return}let ee;try{ee=V.getElementImageDefaultSize($)}catch(De){if(De.name!=="InvalidStateError")throw De;V.requestPaint();return}let ae=Math.ceil(ee.width),re=Math.ceil(ee.height);if(ae===0||re===0)return;(Se||T.__width!==ae||T.__height!==re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ae,re,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=ae,T.__height=re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:ae,height:re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(pe&&Se){let V=He(fe[0]);t.texStorage2D(i.TEXTURE_2D,L,B,V.width,V.height)}for(let V=0,ee=fe.length;V<ee;V++)j=fe[V],pe?S&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,me,Te,j):t.texImage2D(i.TEXTURE_2D,V,B,me,Te,j);_.generateMipmaps=!1}else if(pe){if(Se){let V=He($);t.texStorage2D(i.TEXTURE_2D,L,B,V.width,V.height)}S&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Te,$)}else t.texImage2D(i.TEXTURE_2D,0,B,me,Te,$);D(_)&&_.mipmapsAutoUpdate===!0&&b(ue),ye.__version=xe.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Vt(T,_,Q){if(_.image.length!==6)return;let ue=$e(T,_),se=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Q);let xe=n.get(se);if(se.version!==xe.__version||ue===!0){t.activeTexture(i.TEXTURE0+Q);let ye=lt.getPrimaries(lt.workingColorSpace),te=_.colorSpace===Ri?null:lt.getPrimaries(_.colorSpace),$=_.colorSpace===Ri||ye===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let me=_.isCompressedTexture||_.image[0].isCompressedTexture,Te=_.image[0]&&_.image[0].isDataTexture,B=[];for(let re=0;re<6;re++)!me&&!Te?B[re]=v(_.image[re],!0,s.maxCubemapSize):B[re]=Te?_.image[re].image:_.image[re],B[re]=ze(_,B[re]);let j=B[0],fe=r.convert(_.format,_.colorSpace),pe=r.convert(_.type),Se=M(_.internalFormat,fe,pe,_.normalized,_.colorSpace),S=_.isVideoTexture!==!0,L=xe.__version===void 0||ue===!0,V=se.dataReady,ee=w(_,j);oe(i.TEXTURE_CUBE_MAP,_);let ae;if(_.isDepthTexture){if(Se=g(_.format===di,_.type),L)if(S)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,j.width,j.height);else for(let re=0;re<6;re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Se,j.width,j.height,0,fe,pe,null)}else if(me){S&&L&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Se,j.width,j.height);for(let re=0;re<6;re++){ae=B[re].mipmaps;for(let De=0;De<ae.length;De++){let Be=ae[De];_.format!==qn?fe!==null?S?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,Be.width,Be.height,fe,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,Se,Be.width,Be.height,0,Be.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):S?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,Be.width,Be.height,fe,pe,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,Se,Be.width,Be.height,0,fe,pe,Be.data)}}}else{if(ae=_.mipmaps,S&&L){ae.length>0&&ee++;let re=He(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Se,re.width,re.height)}for(let re=0;re<6;re++)if(Te){S?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,B[re].width,B[re].height,fe,pe,B[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Se,B[re].width,B[re].height,0,fe,pe,B[re].data);for(let De=0;De<ae.length;De++){let vt=ae[De].image[re].image;S?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,vt.width,vt.height,fe,pe,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,Se,vt.width,vt.height,0,fe,pe,vt.data)}}else{S?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,fe,pe,B[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Se,fe,pe,B[re]);for(let De=0;De<ae.length;De++){let Be=ae[De];S?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,fe,pe,Be.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,Se,fe,pe,Be.image[re])}}}D(_)&&_.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),xe.__version=se.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ft(T,_,Q,ue,se,xe){let ye=r.convert(Q.format,Q.colorSpace),te=r.convert(Q.type),$=M(Q.internalFormat,ye,te,Q.normalized,Q.colorSpace),me=n.get(_),Te=n.get(Q);if(Te.__renderTarget=_,!me.__hasExternalTextures){let B=Math.max(1,_.width>>xe),j=Math.max(1,_.height>>xe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,xe,$,B,j,_.depth,0,ye,te,null):t.texImage2D(se,xe,$,B,j,0,ye,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ge(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,se,Te.__webglTexture,0,pt(_)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,se,Te.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(T,_,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let ue=_.depthTexture,se=ue&&ue.isDepthTexture?ue.type:null,xe=g(_.stencilBuffer,se),ye=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(_),xe,_.width,_.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(_),xe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,xe,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,T)}else{let ue=_.textures;for(let se=0;se<ue.length;se++){let xe=ue[se],ye=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),$=M(xe.internalFormat,ye,te,xe.normalized,xe.colorSpace);ge(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(_),$,_.width,_.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(_),$,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,$,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(T,_,Q){let ue=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(_.depthTexture);se.__renderTarget=_;let xe=ue?_.depthTexture.image[0]:_.depthTexture.image;(!se.__webglTexture||xe.width!==_.width||xe.height!==_.height)&&(xe.width=_.width,xe.height=_.height,_.depthTexture.needsUpdate=!0),ue?ie(_.depthTexture,0):ne(_.depthTexture,0);let ye=se.__webglTexture,te=pt(_),$=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,me=_.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===li)ge(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,$,ye,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,me,$,ye,0);else if(_.depthTexture.format===di)ge(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,$,ye,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,me,$,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(T){let _=n.get(T),Q=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let ue=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ue){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ue.removeEventListener("dispose",se)};ue.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=ue}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(Q)for(let ue=0;ue<6;ue++)xt(_.__webglFramebuffer[ue],T,ue);else T.texture.mipmaps.length>0?xt(_.__webglFramebuffer[0],T,0):xt(_.__webglFramebuffer,T,0);else if(Q){_.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ue]),_.__webglDepthbuffer[ue]===void 0)_.__webglDepthbuffer[ue]=i.createRenderbuffer(),Pt(_.__webglDepthbuffer[ue],T,!1);else{let se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=_.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Pt(_.__webglDepthbuffer,T,!1);else{let se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(T,_,Q){let ue=n.get(T);_!==void 0&&ft(ue.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Ft(T)}function It(T){let _=T.texture,Q=n.get(T),ue=n.get(_);T.addEventListener("dispose",k),I(T);let se=T.textures,xe=T.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(ye||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=_.version,a.memory.textures++),xe){Q.__webglFramebuffer=[];for(let te=0;te<6;te++)if(_.mipmaps.length>0){Q.__webglFramebuffer[te]=[];for(let $=0;$<_.mipmaps.length;$++)Q.__webglFramebuffer[te][$]=i.createFramebuffer()}else Q.__webglFramebuffer[te]=i.createFramebuffer()}else{if(_.mipmaps.length>0){Q.__webglFramebuffer=[];for(let te=0;te<_.mipmaps.length;te++)Q.__webglFramebuffer[te]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(ye)for(let te=0,$=se.length;te<$;te++){let me=n.get(se[te]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ge(T)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let $=se[te];Q.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[te]);let me=r.convert($.format,$.colorSpace),Te=r.convert($.type),B=M($.internalFormat,me,Te,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),j=pt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,B,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,Q.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(Q.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),oe(i.TEXTURE_CUBE_MAP,_);for(let te=0;te<6;te++)if(_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)ft(Q.__webglFramebuffer[te][$],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,$);else ft(Q.__webglFramebuffer[te],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);D(_)?b(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let te=0,$=se.length;te<$;te++){let me=se[te],Te=n.get(me),B=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(B=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,Te.__webglTexture),oe(B,me),ft(Q.__webglFramebuffer,T,me,i.COLOR_ATTACHMENT0+te,B,0),D(me)&&b(B)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(te=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ue.__webglTexture),oe(te,_),_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)ft(Q.__webglFramebuffer[$],T,_,i.COLOR_ATTACHMENT0,te,$);else ft(Q.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,te,0);D(_)?b(te):_.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ft(T)}function z(T){let _=T.textures;for(let Q=0,ue=_.length;Q<ue;Q++){let se=_[Q];if(D(se)&&se.mipmapsAutoUpdate===!0){let xe=E(T),ye=n.get(se).__webglTexture;t.bindTexture(xe,ye),b(xe),t.unbindTexture()}}}let cn=[];function dt(T){if(T.samples>0){if(ge(T)===!1){let _=T.textures,Q=T.width,ue=T.height,se=i.COLOR_BUFFER_BIT,xe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(T),te=_.length>1;if(te)for(let me=0;me<_.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let me=0;me<_.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);let Te=n.get(_[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,Q,ue,0,0,Q,ue,se,i.NEAREST),A===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&cn.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let me=0;me<_.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);let Te=n.get(_[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&A){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function pt(T){return Math.min(s.maxSamples,T.samples)}function ge(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function St(T){let _=a.render.frame;c.get(T)!==_&&(c.set(T,_),T.update())}function ze(T,_){let Q=T.colorSpace,ue=T.format,se=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Q!==Cr&&Q!==Ri&&(lt.getTransfer(Q)===gt?(ue!==qn||se!==Pn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",Q)),_}function He(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=We,this.resetTextureUnits=K,this.getTextureUnits=le,this.setTextureUnits=de,this.setTexture2D=ne,this.setTexture2DArray=Ae,this.setTexture3D=he,this.setTextureCube=ie,this.rebindTextures=Xt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ge,this.dispose=N}function Dg(i,e){function t(n,s=Ri){let r,a=lt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Do)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===El)return i.BYTE;if(n===Cl)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===To)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===Rl)return i.ALPHA;if(n===Pl)return i.RGB;if(n===qn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Po)return i.RED;if(n===Io)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===Bo)return i.RG_INTEGER;if(n===Lo)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===$r||n===ea)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===Uo||n===Fo||n===Oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zo||n===Ho||n===ko||n===Go||n===Vo||n===ta||n===Xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zo||n===Ho)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ko)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Go)return r.COMPRESSED_R11_EAC;if(n===Vo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wo||n===Qo||n===qo||n===Yo||n===Jo||n===Zo||n===Ko||n===jo||n===$o||n===eA||n===tA||n===nA||n===iA||n===sA)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eA)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tA)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nA)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===iA)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sA)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rA||n===aA||n===oA)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rA)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===aA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===AA||n===lA||n===na||n===cA)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===AA)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`,nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:Rg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ic=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",A=1,l=null,c=null,u=null,h=null,f=null,p=null,x=typeof XRWebGLBinding!="undefined",m=new nc,d={},v=t.getContextAttributes(),D=null,b=null,E=[],M=[],g=new qe,w=null,I=null,C=new gn;C.viewport=new ct;let O=new gn;O.viewport=new ct;let k=[C,O],U=new wo,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=E[Z];return ne===void 0&&(ne=new Vs,E[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=E[Z];return ne===void 0&&(ne=new Vs,E[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=E[Z];return ne===void 0&&(ne=new Vs,E[Z]=ne),ne.getHandSpace()};function H(Z){let ne=M.indexOf(Z.inputSource);if(ne===-1)return;let Ae=E[ne];Ae!==void 0&&(Ae.update(Z.inputSource,Z.frame,l||a),Ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",J);for(let Z=0;Z<E.length;Z++){let ne=M[Z];ne!==null&&(M[Z]=null,E[Z].disconnect(ne))}P=null,N=null,m.reset();for(let Z in d)delete d[Z];if(e.setRenderTarget(D),f=null,h=null,u=null,s=null,b=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",G),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,he=null,ie=null;v.depth&&(ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=v.stencil?di:li,he=v.stencil?cs:ti);let _e={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(_e),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new En(h.textureWidth,h.textureHeight,{format:qn,type:Pn,depthTexture:new Ti(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new En(f.framebufferWidth,f.framebufferHeight,{format:qn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(A),l=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Z){for(let ne=0;ne<Z.removed.length;ne++){let Ae=Z.removed[ne],he=M.indexOf(Ae);he>=0&&(M[he]=null,E[he].disconnect(Ae))}for(let ne=0;ne<Z.added.length;ne++){let Ae=Z.added[ne],he=M.indexOf(Ae);if(he===-1){for(let _e=0;_e<E.length;_e++)if(_e>=M.length){M.push(Ae),he=_e;break}else if(M[_e]===null){M[_e]=Ae,he=_e;break}if(he===-1)break}let ie=E[he];ie&&ie.connect(Ae)}}function X(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ne=Z.near,Ae=Z.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),U.near=O.near=C.near=ne,U.far=O.far=C.far=Ae,(P!==U.near||N!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,N=U.far),U.layers.mask=Z.layers.mask|6,C.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let he=Z.parent,ie=U.cameras;X(U,he);for(let _e=0;_e<ie.length;_e++)X(ie[_e],he);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,U,he)};function K(Z,ne,Ae){Ae===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(Ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Dr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return A},this.setFoveation=function(Z){A=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return d[Z]};let le=null;function de(Z,ne){if(c=ne.getViewerPose(l||a),p=ne,c!==null){let Ae=c.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let he=!1;Ae.length!==U.cameras.length&&(U.cameras.length=0,he=!0);for(let ce=0;ce<Ae.length;ce++){let oe=Ae[ce],$e=null;if(f!==null)$e=f.getViewport(oe);else{let Ct=u.getViewSubImage(h,oe);$e=Ct.viewport,ce===0&&(e.setRenderTargetTextures(b,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(b))}let Ie=k[ce];Ie===void 0&&(Ie=new gn,Ie.layers.enable(ce),Ie.viewport=new ct,k[ce]=Ie),Ie.matrix.fromArray(oe.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(oe.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set($e.x,$e.y,$e.width,$e.height),ce===0&&(U.matrix.copy(Ie.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),he===!0&&U.cameras.push(Ie)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ce=u.getDepthInformation(Ae[0]);ce&&ce.isValid&&ce.texture&&m.init(ce,s.renderState)}if(ie&&ie.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ce=0;ce<Ae.length;ce++){let oe=Ae[ce].camera;if(oe){let $e=d[oe];$e||($e=new zr,d[oe]=$e);let Ie=u.getCameraImage(oe);$e.sourceTexture=Ie}}}}for(let Ae=0;Ae<E.length;Ae++){let he=M[Ae],ie=E[Ae];he!==null&&ie!==void 0&&ie.update(he,ne,l||a)}le&&le(Z,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let We=new gu;We.setAnimationLoop(de),this.setAnimationLoop=function(Z){le=Z},this.dispose=function(){}}},Ig=new Je,Cu=new Ze;Cu.set(-1,0,0,0,1,0,0,0,1);function Bg(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ol(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,D,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),c(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&f(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),p(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?A(m,d,v,D):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===An&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===An&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),D=v.envMap,b=v.envMapRotation;D&&(m.envMap.value=D,m.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(b)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cu),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function A(m,d,v,D){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=D*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,v){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===An&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lg(i,e,t,n){let s={},r={};function a(v,D){let b=D.program;n.uniformBlockBinding(v,b,s[v.id])}function o(v,D){let b=s[v.id];b===void 0&&(p(v),b=A(v),s[v.id]=b,v.addEventListener("dispose",m));let E=D.program;n.updateUBOMapping(v,E);let M=e.render.frame;r[v.id]!==M&&(l(v),r[v.id]=M)}function A(v){let D=i.createBuffer(),b=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function l(v){let D=s[v.id],b=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let M=0,g=b.length;M<g;M++){let w=b[M];if(Array.isArray(w))for(let I=0,C=w.length;I<C;I++)c(w[I],M,I,E);else c(w,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(v,D,b,E){if(h(v,D,b,E)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let w=0;for(let I=0;I<g.length;I++){let C=g[I],O=x(C,!0);u(C,v.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,D,b){typeof v=="number"||typeof v=="boolean"?D[b]=v:v.isMatrix3?(D[b]=v.elements[0],D[b+1]=v.elements[1],D[b+2]=v.elements[2],D[b+3]=0,D[b+4]=v.elements[3],D[b+5]=v.elements[4],D[b+6]=v.elements[5],D[b+7]=0,D[b+8]=v.elements[6],D[b+9]=v.elements[7],D[b+10]=v.elements[8],D[b+11]=0):ArrayBuffer.isView(v)?D.set(v.subarray(0,D.length-b),b):v.toArray(D,b)}function h(v,D,b,E){let M=v.value,g=D+"_"+b;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);let w=E[g],I=!1;for(let C=0;C<M.length;C++)f(M[C],w,C)===!0&&(I=!0);return I}return f(M,E,g)}function f(v,D,b){if(D[b]===void 0)return typeof v=="number"||typeof v=="boolean"?D[b]=v:ArrayBuffer.isView(v)?D[b]=v.slice():D[b]=v.clone(),!0;{let E=D[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return D[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let D=v.uniforms,b=0,E=16;for(let g=0,w=D.length;g<w;g++){let I=Array.isArray(D[g])?D[g]:[D[g]];for(let C=0,O=I.length;C<O;C++){let k=I[C],U=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(D[g])||Array.isArray(k.value),N=b;for(let G=0,J=U.length;G<J;G++){let X=U[G],K=x(X,P),le=b%E,de=le%K.boundary,We=le+de;b+=de,We!==0&&E-We<K.storage&&(b+=E-We),G===0&&(N=b),b+=K.storage}let H=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new H((b-N)/Float32Array.BYTES_PER_ELEMENT),k.__offset=N}}let M=b%E;return M>0&&(b+=E-M),v.__size=b,v.__cache={},this}function x(v,D){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),D===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let D=v.target;D.removeEventListener("dispose",m),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:d}}var Ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Ug(){return pi===null&&(pi=new qs(Ng,16,16,Qi,Gn),pi.name="DFG_LUT",pi.minFilter=bn,pi.magFilter=bn,pi.wrapS=oi,pi.wrapT=oi,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var gA=class{constructor(e={}){let{canvas:t=Vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Lo,Bo,Io]),d=new Set([Pn,ti,sr,cs,Do,Ro]),v=new Uint32Array(4),D=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,g=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,k=null,U=null,P=null,N=null;this._outputColorSpace=Ut;let H=0,G=0,J=null,X=-1,K=null,le=new ct,de=new ct,We=null,Z=new Ue(0),ne=0,Ae=t.width,he=t.height,ie=1,_e=null,Le=null,ce=new ct(0,0,Ae,he),oe=new ct(0,0,Ae,he),$e=!1,Ie=new Hi,Ct=new ro,ht=!1,Vt=!1,ft=new Je,Pt=new R,xt=new ct,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function It(){return J===null?ie:1}let z=n;function cn(y,F){return t.getContext(y,F)}let dt,pt,ge,St,ze,He,T,_,Q,ue,se,xe,ye,te,$,me,Te,B,j,fe,pe,Se,S;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bo}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",re,!1),z===null){let F="webgl2";if(z=cn(F,y),z===null)throw cn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}L()}catch(y){throw t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Qe("WebGLRenderer: "+y.message),y}function L(){dt=new qm(z),dt.init(),pe=new Dg(z,dt),pt=new Um(z,dt,e,pe),ge=new Cg(z,dt),pt.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),U=z.createFramebuffer(),P=z.createFramebuffer(),N=z.createFramebuffer(),St=new Zm(z),ze=new fg,He=new Tg(z,dt,ge,ze,pt,pe,St),T=new Qm(C),_=new Jf(z),Se=new Lm(z,_),Q=new Ym(z,_,St,Se),ue=new jm(z,Q,_,Se,St),B=new Km(z,pt,He),$=new Fm(ze),se=new ug(C,T,dt,pt,Se,$),xe=new Bg(C,ze),ye=new pg,te=new yg(dt),Te=new Bm(C,T,ge,ue,p,A),me=new Eg(C,ue,pt),S=new Lg(z,St,pt,ge),j=new Nm(z,dt,St),fe=new Jm(z,dt,St),St.programs=se.programs,C.capabilities=pt,C.extensions=dt,C.properties=ze,C.renderLists=ye,C.shadowMap=me,C.state=ge,C.info=St}x!==Pn&&(I=new e0(x,t.width,t.height,o,s,r));let V=new ic(C,z);this.xr=V,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let y=dt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=dt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(y){y===void 0||y===ie||(ie=y,this.setSize(Ae,he,!1))},this.getSize=function(y){return y.set(Ae,he)},this.setSize=function(y,F,Y=!0){if(V.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=y,he=F,t.width=Math.floor(y*ie),t.height=Math.floor(F*ie),Y===!0&&(t.style.width=y+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(Ae*ie,he*ie).floor()},this.setDrawingBufferSize=function(y,F,Y){Ae=y,he=F,ie=Y,t.width=Math.floor(y*Y),t.height=Math.floor(F*Y),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(x===Pn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(le)},this.getViewport=function(y){return y.copy(ce)},this.setViewport=function(y,F,Y,W){y.isVector4?ce.set(y.x,y.y,y.z,y.w):ce.set(y,F,Y,W),ge.viewport(le.copy(ce).multiplyScalar(It()).round())},this.getScissor=function(y){return y.copy(oe)},this.setScissor=function(y,F,Y,W){y.isVector4?oe.set(y.x,y.y,y.z,y.w):oe.set(y,F,Y,W),ge.scissor(de.copy(oe).multiplyScalar(It()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(y){ge.setScissorTest($e=y)},this.setOpaqueSort=function(y){_e=y},this.setTransparentSort=function(y){Le=y},this.getClearColor=function(y){return y.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,Y=!0){let W=0;if(y){let q=!1;if(J!==null){let Me=J.texture.format;q=m.has(Me)}if(q){let Me=J.texture.type,Re=d.has(Me),we=Te.getClearColor(),Ee=Te.getClearAlpha(),Oe=we.r,ke=we.g,je=we.b;Re?(v[0]=Oe,v[1]=ke,v[2]=je,v[3]=Ee,z.clearBufferuiv(z.COLOR,0,v)):(D[0]=Oe,D[1]=ke,D[2]=je,D[3]=Ee,z.clearBufferiv(z.COLOR,0,D))}else W|=z.COLOR_BUFFER_BIT}F&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",re,!1),I!==null&&I.dispose(),Te.dispose(),ye.dispose(),te.dispose(),He.dispose(),ze.dispose(),T.dispose(),ue.dispose(),Q.dispose(),Se.dispose(),S.dispose(),se.dispose(),V.dispose(),V.removeEventListener("sessionstart",Ht),V.removeEventListener("sessionend",Wt),mt.stop()};function ee(y){y.preventDefault(),Ul("WebGLRenderer: Context Lost."),O=!0}function ae(){Ul("WebGLRenderer: Context Restored."),O=!1;let y=St.autoReset,F=me.enabled,Y=me.autoUpdate,W=me.needsUpdate,q=me.type;L(),St.autoReset=y,me.enabled=F,me.autoUpdate=Y,me.needsUpdate=W,me.type=q}function re(y){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function De(y){let F=y.target;F.removeEventListener("dispose",De),Be(F)}function Be(y){vt(y),ze.remove(y)}function vt(y){let F=ze.get(y).programs;F!==void 0&&(F.forEach(function(Y){se.releaseProgram(Y)}),(y.isShaderMaterial||y.isNodeMaterial)&&se.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,Y,W,q,Me){F===null&&(F=Ft);let Re=q.isMesh&&q.matrixWorld.determinantAffine()<0,we=pr(y,F,Y,W,q);ge.setMaterial(W,Re);let Ee=Y.index,Oe=1;if(W.wireframe===!0){if(Ee=Q.getWireframeAttribute(Y),Ee===void 0)return;Oe=2}let ke=Y.drawRange,je=Y.attributes.position,be=ke.start*Oe,et=(ke.start+ke.count)*Oe;Me!==null&&(be=Math.max(be,Me.start*Oe),et=Math.min(et,(Me.start+Me.count)*Oe)),Ee!==null?(be=Math.max(be,0),et=Math.min(et,Ee.count)):je!=null&&(be=Math.max(be,0),et=Math.min(et,je.count));let Nt=et-be;if(Nt<0||Nt===1/0)return;Se.setup(q,W,we,Y,Ee);let _t,yt=j;if(Ee!==null&&(_t=_.get(Ee),yt=fe,yt.setIndex(_t)),q.isMesh)W.wireframe===!0?(ge.setLineWidth(W.wireframeLinewidth*It()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(q.isLine){let $t=W.linewidth;$t===void 0&&($t=1),ge.setLineWidth($t*It()),q.isLineSegments?yt.setMode(z.LINES):q.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else q.isPoints?yt.setMode(z.POINTS):q.isSprite&&yt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let $t=q._multiDrawStarts,Pe=q._multiDrawCounts,en=q._multiDrawCount,st=Ee?_.get(Ee).bytesPerElement:1,vi=ze.get(W).currentProgram.getUniforms();for(let on=0;on<en;on++)vi.setValue(z,"_gl_DrawID",on),yt.render($t[on]/st,Pe[on])}else if(q.isInstancedMesh)yt.renderInstances(be,Nt,q.count);else if(Y.isInstancedBufferGeometry){let $t=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pe=Math.min(Y.instanceCount,$t);yt.renderInstances(be,Nt,Pe)}else yt.render(be,Nt)};function Lt(y,F,Y,W){k!==null&&y.isNodeMaterial&&k.setObject(W,y),ht===!0&&$.setState(y,Y,!1),y.transparent===!0&&y.side===ln&&y.forceSinglePass===!1?(y.side=An,y.needsUpdate=!0,un(y,F,W),y.side=Xi,y.needsUpdate=!0,un(y,F,W),y.side=ln):un(y,F,W)}this.compile=function(y,F,Y=null){Y===null&&(Y=y),k!==null&&k.renderStart(y,F,Y),M=te.get(Y),M.init(F),w.push(M),Y.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),y!==Y&&y.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),Vt=this.localClippingEnabled,ht=$.init(this.clippingPlanes,Vt),ht===!0&&$.setGlobalState(this.clippingPlanes,F),k!==null&&me.render(M.state.shadowsArray,Y,F);let W=new Set;return y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Me=q.material;if(Me)if(Array.isArray(Me))for(let Re=0;Re<Me.length;Re++){let we=Me[Re];Lt(we,Y,F,q),W.add(we)}else Lt(Me,Y,F,q),W.add(Me)}),M=w.pop(),k!==null&&k.renderEnd(),W},this.compileAsync=function(y,F,Y=null){let W=this.compile(y,F,Y);return new Promise(q=>{function Me(){if(W.forEach(function(Re){let Ee=ze.get(Re).currentProgram;(Ee===void 0||Ee.isReady())&&W.delete(Re)}),W.size===0){q(y);return}setTimeout(Me,10)}dt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let dn=null;function wn(y){dn&&dn(y)}function Ht(){mt.stop()}function Wt(){mt.start()}let mt=new gu;mt.setAnimationLoop(wn),typeof self!="undefined"&&mt.setContext(self),this.setAnimationLoop=function(y){dn=y,V.setAnimationLoop(y),y===null?mt.stop():mt.start()},V.addEventListener("sessionstart",Ht),V.addEventListener("sessionend",Wt),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;k!==null&&k.renderStart(y,F);let Y=V.enabled===!0&&V.isPresenting===!0,W=I!==null&&(J===null||Y)&&I.begin(C,J);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(F),F=V.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,F,J),M=te.get(y,w.length),M.init(F),M.state.textureUnits=He.getTextureUnits(),w.push(M),ft.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ct.setFromArrayCamera(F):Ie.setFromProjectionMatrix(ft,Xn,F.reversedDepth),Vt=this.localClippingEnabled,ht=$.init(this.clippingPlanes,Vt),E=ye.get(y,g.length),E.init(),g.push(E),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let Re=C.xr.getDepthSensingMesh();Re!==null&&Qt(Re,F,-1/0,C.sortObjects)}Qt(y,F,0,C.sortObjects),E.finish(),k!==null&&k.updateLights(M.state.lightsArray),C.sortObjects===!0&&E.sort(_e,Le),Xt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Xt&&Te.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),ht===!0&&$.beginShadows();let q=M.state.shadowsArray;if(me.render(q,y,F),ht===!0&&$.endShadows(),(W&&I.hasRenderPass())===!1){let Re=E.opaque,we=E.transmissive;if(M.setupLights(),F.isArrayCamera){let Ee=F.cameras;if(we.length>0)for(let Oe=0,ke=Ee.length;Oe<ke;Oe++){let je=Ee[Oe];jt(Re,we,y,je)}Xt&&Te.render(y);for(let Oe=0,ke=Ee.length;Oe<ke;Oe++){let je=Ee[Oe];it(E,y,je,je.viewport)}}else we.length>0&&jt(Re,we,y,F),Xt&&Te.render(y),it(E,y,F)}J!==null&&G===0&&(He.updateMultisampleRenderTarget(J),He.updateRenderTargetMipmap(J)),W&&I.end(C),y.isScene===!0&&y.onAfterRender(C,y,F),Se.resetDefaultState(),X=-1,K=null,w.pop(),w.length>0?(M=w[w.length-1],He.setTextureUnits(M.state.textureUnits),ht===!0&&$.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,k!==null&&k.renderEnd()};function Qt(y,F,Y,W){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){let Re=F.isArrayCamera?Ct:Ie;if(!y.frustumCulled||y.intersectsFrustum(Re)){W&&xt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ft);let we=ue.update(y),Ee=y.material;Ee.visible&&E.push(y,we,Ee,Y,xt.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){let Re=F.isArrayCamera?Ct:Ie;if(!y.frustumCulled||y.intersectsFrustum(Re)){let we=ue.update(y),Ee=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),xt.copy(y.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),xt.copy(we.boundingSphere.center)),xt.applyMatrix4(y.matrixWorld).applyMatrix4(ft)),Array.isArray(Ee)){let Oe=we.groups;for(let ke=0,je=Oe.length;ke<je;ke++){let be=Oe[ke],et=Ee[be.materialIndex];et&&et.visible&&E.push(y,we,et,Y,xt.z,be,F)}}else Ee.visible&&E.push(y,we,Ee,Y,xt.z,null,F)}}}let Me=y.children;for(let Re=0,we=Me.length;Re<we;Re++)Qt(Me[Re],F,Y,W)}function it(y,F,Y,W){let{opaque:q,transmissive:Me,transparent:Re}=y;M.setupLightsView(Y),ht===!0&&$.setGlobalState(C.clippingPlanes,Y),W&&ge.viewport(le.copy(W)),q.length>0&&hn(q,F,Y),Me.length>0&&hn(Me,F,Y),Re.length>0&&hn(Re,F,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function jt(y,F,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let be=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new En(1,1,{generateMipmaps:!0,type:be?Gn:Pn,minFilter:ls,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Me=M.state.transmissionRenderTarget[W.id],Re=W.viewport||le;Me.setSize(Re.z*C.transmissionResolutionScale,Re.w*C.transmissionResolutionScale);let we=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Oe=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(Z),ne=C.getClearAlpha(),ne<1&&C.setClearColor(16777215,.5),C.clear(),Xt&&Te.render(Y);let ke=C.toneMapping;C.toneMapping=fi;let je=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),ht===!0&&$.setGlobalState(C.clippingPlanes,W),hn(y,Y,W),He.updateMultisampleRenderTarget(Me),He.updateRenderTargetMipmap(Me),dt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let et=0,Nt=F.length;et<Nt;et++){let _t=F[et],{object:yt,geometry:$t,material:Pe,group:en}=_t;if(Pe.side===ln&&yt.layers.test(W.layers)){let st=Pe.side;Pe.side=An,Pe.needsUpdate=!0,Ot(yt,Y,W,$t,Pe,en),Pe.side=st,Pe.needsUpdate=!0,be=!0}}be===!0&&(He.updateMultisampleRenderTarget(Me),He.updateRenderTargetMipmap(Me))}C.setRenderTarget(we,Ee,Oe),C.setClearColor(Z,ne),je!==void 0&&(W.viewport=je),C.toneMapping=ke}function hn(y,F,Y){let W=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Me=y.length;q<Me;q++){let Re=y[q],{object:we,geometry:Ee,group:Oe}=Re,ke=Re.material;ke.allowOverride===!0&&W!==null&&(ke=W),we.layers.test(Y.layers)&&Ot(we,F,Y,Ee,ke,Oe)}}function Ot(y,F,Y,W,q,Me){k!==null&&q.isNodeMaterial&&k.setObject(y,q),y.onBeforeRender(C,F,Y,W,q,Me),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(C,F,Y,W,y,Me),q.transparent===!0&&q.side===ln&&q.forceSinglePass===!1?(q.side=An,q.needsUpdate=!0,C.renderBufferDirect(Y,F,W,q,y,Me),q.side=Xi,q.needsUpdate=!0,C.renderBufferDirect(Y,F,W,q,y,Me),q.side=ln):C.renderBufferDirect(Y,F,W,q,y,Me),y.onAfterRender(C,F,Y,W,q,Me)}function Tn(y){let F=0;for(let Y of y)Y.texture!==null&&F++;return F}function un(y,F,Y){F.isScene!==!0&&(F=Ft);let W=ze.get(y),q=M.state.lights,Me=M.state.shadowsArray,Re=q.state.version,we=se.getParameters(y,q.state,Me,F,Y,M.state.lightProbeGridArray),Ee=se.getProgramCacheKey(we),Oe=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let ke=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;W.envMap=T.get(y.envMap||W.environment,ke),W.envMapRotation=W.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Oe===void 0&&(y.addEventListener("dispose",De),Oe=new Map,W.programs=Oe,W.programVariants=new Map);let je=Oe.get(Ee);if(je!==void 0){if(W.currentProgram===je&&W.lightsStateVersion===Re)return Tt(y,we),je}else we.uniforms=se.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,Y,we),y.onBeforeCompile(we,C),je=se.acquireProgram(we,Ee),Oe.set(Ee,je),W.uniforms=we.uniforms;let be=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(be.clippingPlanes=$.uniform),Tt(y,we),W.needsLights=mr(y),W.lightsStateVersion=Re,W.needsLights&&(be.ambientLightColor.value=q.state.ambient,be.sunLights.value=q.state.sun,be.sunLightShadows.value=q.state.sunShadow,be.directionalLights.value=q.state.directional,be.directionalLightShadows.value=q.state.directionalShadow,be.spotLights.value=q.state.spot,be.spotLightShadows.value=q.state.spotShadow,be.rectAreaLights.value=q.state.rectArea,be.ltc_1.value=q.state.rectAreaLTC1,be.ltc_2.value=q.state.rectAreaLTC2,be.pointLights.value=q.state.point,be.pointLightShadows.value=q.state.pointShadow,be.hemisphereLights.value=q.state.hemi,be.sunShadowMatrix.value=q.state.sunShadowMatrix,be.sunShadowCascade.value=q.state.sunShadowCascade,be.directionalShadowMatrix.value=q.state.directionalShadowMatrix,be.spotLightMatrix.value=q.state.spotLightMatrix,be.spotLightMap.value=q.state.spotLightMap,be.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Tn(M.state.lightProbeGridArray),W.currentProgram=je,W.uniformsList=null,je}function Nn(y,F,Y,W,q){let Me=ze.get(y),Re=Me.currentProgram.id+","+W+","+q,we=Me.programVariants.get(Re);return we===void 0?(we=un(y,F,Y),Me.programVariants.set(Re,we)):(Me.currentProgram=we,Me.uniformsList=null,Me.outputColorSpace=W,Me.toneMapping=q),we}function Sn(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=ar.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function Tt(y,F){let Y=ze.get(y);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function pr(y,F,Y,W,q){F.isScene!==!0&&(F=Ft),He.resetTextureUnits();let Me=F.fog,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,we=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:lt.workingColorSpace,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Oe=T.get(W.envMap||Re,Ee),ke=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,je=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),be=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,Nt=!!Y.morphAttributes.color,_t=fi;W.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_t=C.toneMapping);let yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,$t=yt!==void 0?yt.length:0,Pe=ze.get(W),en=M.state.lights;if(ht===!0&&(Vt===!0||y!==K)){let Ne=y===K&&W.id===X;$.setState(W,y,Ne)}let st=!1,vi=!1;W.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==en.state.version||q.isBatchedMesh&&Pe.batching===!1||!q.isBatchedMesh&&Pe.batching===!0||q.isBatchedMesh&&Pe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Pe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Pe.instancing===!1||!q.isInstancedMesh&&Pe.instancing===!0||q.isSkinnedMesh&&Pe.skinning===!1||!q.isSkinnedMesh&&Pe.skinning===!0||q.isInstancedMesh&&Pe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Pe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Pe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Pe.instancingMorph===!1&&q.morphTexture!==null||Pe.envMap!==Oe||W.fog===!0&&Pe.fog!==Me||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==$.numPlanes||Pe.numIntersection!==$.numIntersection)||Pe.vertexAlphas!==ke||Pe.vertexTangents!==je||Pe.morphTargets!==be||Pe.morphNormals!==et||Pe.morphColors!==Nt||Pe.morphTargetsCount!==$t||Pe.numLightProbeGrids!==Tn(M.state.lightProbeGridArray)?st=!0:(Pe.outputColorSpace!==we||Pe.toneMapping!==_t)&&(vi=!0):(st=!0,Pe.__version=W.version);let on=Pe.currentProgram;(st===!0||vi===!0)&&(on=vi===!0?Nn(W,F,q,we,_t):un(W,F,q),k&&W.isNodeMaterial&&k.onUpdateProgram(W,on,Pe));let ii=!1,Yn=!1,si=!1,ot=on.getUniforms(),qt=Pe.uniforms;if(ge.useProgram(on.program)&&(ii=!0,Yn=!0,si=!0),W.id!==X&&(X=W.id,Yn=!0),ii||K!==y){ge.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ot.setValue(z,"projectionMatrix",y.projectionMatrix),ot.setValue(z,"viewMatrix",y.matrixWorldInverse);let tt=ot.map.cameraPosition;tt!==void 0&&tt.setValue(z,Pt.setFromMatrixPosition(y.matrixWorld)),pt.logarithmicDepthBuffer&&ot.setValue(z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ot.setValue(z,"isOrthographic",y.isOrthographicCamera===!0),K!==y&&(K=y,Yn=!0,si=!0)}if(Pe.needsLights&&(en.state.sunShadowMap.length>0&&ot.setValue(z,"sunShadowMap",en.state.sunShadowMap,He),en.state.directionalShadowMap.length>0&&ot.setValue(z,"directionalShadowMap",en.state.directionalShadowMap,He),en.state.spotShadowMap.length>0&&ot.setValue(z,"spotShadowMap",en.state.spotShadowMap,He),en.state.pointShadowMap.length>0&&ot.setValue(z,"pointShadowMap",en.state.pointShadowMap,He)),q.isSkinnedMesh){ot.setOptional(z,q,"bindMatrix"),ot.setOptional(z,q,"bindMatrixInverse");let Ne=q.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ot.setValue(z,"boneTexture",Ne.boneTexture,He))}q.isBatchedMesh&&(ot.setOptional(z,q,"batchingTexture"),ot.setValue(z,"batchingTexture",q._matricesTexture,He),ot.setOptional(z,q,"batchingIdTexture"),ot.setValue(z,"batchingIdTexture",q._indirectTexture,He),ot.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&ot.setValue(z,"batchingColorTexture",q._colorsTexture,He));let ve=Y.morphAttributes;if((ve.position!==void 0||ve.normal!==void 0||ve.color!==void 0)&&B.update(q,Y,on),(Yn||Pe.receiveShadow!==q.receiveShadow)&&(Pe.receiveShadow=q.receiveShadow,ot.setValue(z,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(qt.envMapIntensity.value=F.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=Ug()),Yn){if(ot.setValue(z,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&Bi(qt,si),Me&&W.fog===!0&&xe.refreshFogUniforms(qt,Me),xe.refreshMaterialUniforms(qt,W,ie,he,M.state.transmissionRenderTarget[y.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Ne=b,tt=0;for(let At of M.state.lightProbeGridArray)At.texture!==null&&(Ne.textures[tt]=At.texture,Ne.min[tt]=At.boundingBox.min,Ne.max[tt]=At.boundingBox.max,Ne.resolution[tt]=At.resolution,Ne.intensity[tt]=At.intensity,tt++);for(let At in Ne)Ne[At].length=tt;qt.probesSH.value=Ne.textures,qt.probesMin.value=Ne.min,qt.probesMax.value=Ne.max,qt.probesResolution.value=Ne.resolution,qt.probesIntensity.value=Ne.intensity}ar.upload(z,Sn(Pe),qt,He)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ar.upload(z,Sn(Pe),qt,He),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ot.setValue(z,"center",q.center),ot.setValue(z,"modelViewMatrix",q.modelViewMatrix),ot.setValue(z,"normalMatrix",q.normalMatrix),ot.setValue(z,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ne=W.uniformsGroups;for(let tt=0,At=Ne.length;tt<At;tt++){let kt=Ne[tt];S.update(kt,on),S.bind(kt,on)}}return on}function Bi(y,F){y.ambientLightColor.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function mr(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(y,F,Y){let W=ze.get(y);W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ze.get(y.texture).__webglTexture=F,ze.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let Y=ze.get(y);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,Y=0){J=y,H=F,G=Y;let W=null,q=!1,Me=!1;if(y){let we=ze.get(y);if(we.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(z.FRAMEBUFFER,we.__webglFramebuffer),le.copy(y.viewport),de.copy(y.scissor),We=y.scissorTest,ge.viewport(le),ge.scissor(de),ge.setScissorTest(We),X=-1;return}else if(we.__webglFramebuffer===void 0)He.setupRenderTarget(y);else if(we.__hasExternalTextures)He.rebindTextures(y,ze.get(y.texture).__webglTexture,ze.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ke=y.depthTexture;if(we.__boundDepthTexture!==ke){if(ke!==null&&ze.has(ke)&&(y.width!==ke.image.width||y.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(y)}}let Ee=y.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Me=!0);let Oe=ze.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?W=Oe[F][Y]:W=Oe[F],q=!0):y.samples>0&&He.useMultisampledRTT(y)===!1?W=ze.get(y).__webglMultisampledFramebuffer:Array.isArray(Oe)?W=Oe[Y]:W=Oe,le.copy(y.viewport),de.copy(y.scissor),We=y.scissorTest}else le.copy(ce).multiplyScalar(ie).round(),de.copy(oe).multiplyScalar(ie).round(),We=$e;if(Y!==0&&(W=U),ge.bindFramebuffer(z.FRAMEBUFFER,W)&&ge.drawBuffers(y,W),ge.viewport(le),ge.scissor(de),ge.setScissorTest(We),q){let we=ze.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,Y)}else if(Me){let we=F;for(let Ee=0;Ee<y.textures.length;Ee++){let Oe=ze.get(y.textures[Ee]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ee,Oe.__webglTexture,Y,we)}}else if(y!==null&&Y!==0){let we=ze.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,we.__webglTexture,Y)}X=-1};function _s(y){let F=ze.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=pt.textureFormatReadable(y.format),F.__typeReadable=pt.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,Y,W,q,Me,Re,we=0){if(!(y&&y.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ze.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Oe=ge.getBoundFramebuffer(z.READ_FRAMEBUFFER);ge.bindFramebuffer(z.READ_FRAMEBUFFER,Ee);try{let ke=y.textures[we],je=ke.format,be=ke.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+we);let et=_s(ke);if(et.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-W&&Y>=0&&Y<=y.height-q&&z.readPixels(F,Y,W,q,pe.convert(je),pe.convert(be),Me)}finally{ge.bindFramebuffer(z.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(y,F,Y,W,q,Me,Re,we=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ze.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(F>=0&&F<=y.width-W&&Y>=0&&Y<=y.height-q){let Oe=ge.getBoundFramebuffer(z.READ_FRAMEBUFFER);ge.bindFramebuffer(z.READ_FRAMEBUFFER,Ee);let ke=y.textures[we],je=ke.format,be=ke.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+we);let et=_s(ke);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Nt),z.bufferData(z.PIXEL_PACK_BUFFER,Me.byteLength,z.STREAM_READ),z.readPixels(F,Y,W,q,pe.convert(je),pe.convert(be),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(z.READ_FRAMEBUFFER,Oe);let _t=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Wh(z,_t,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Nt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Nt),z.deleteSync(_t),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(y.image.width*W),Me=Math.floor(y.image.height*W),Re=F!==null?F.x:0,we=F!==null?F.y:0;He.setTexture2D(y,0),ge.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Re,we,q,Me),ge.unbindTexture()},this.copyTextureToTexture=function(y,F,Y=null,W=null,q=0,Me=0){let Re,we,Ee,Oe,ke,je,be,et,Nt,_t=y.isCompressedTexture?y.mipmaps[Me]:y.image;if(Y!==null)Re=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Oe=Y.min.x,ke=Y.min.y,je=Y.isBox3?Y.min.z:0;else{let ot=Math.pow(2,-q);Re=Math.floor(y.width*ot),we=Math.floor(y.height*ot),y.isDataArrayTexture?Ee=_t.depth:y.isData3DTexture?Ee=Math.floor(_t.depth*ot):Ee=1,Oe=0,ke=0,je=0}W!==null?(be=W.x,et=W.y,Nt=W.z):(be=0,et=0,Nt=0);let yt=pe.convert(F.format),$t=pe.convert(F.type),Pe;F.isData3DTexture?(He.setTexture3D(F,0),Pe=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(He.setTexture2DArray(F,0),Pe=z.TEXTURE_2D_ARRAY):(He.setTexture2D(F,0),Pe=z.TEXTURE_2D),ge.activeTexture(z.TEXTURE0),ge.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),ge.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ge.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let en=ge.getParameter(z.UNPACK_ROW_LENGTH),st=ge.getParameter(z.UNPACK_IMAGE_HEIGHT),vi=ge.getParameter(z.UNPACK_SKIP_PIXELS),on=ge.getParameter(z.UNPACK_SKIP_ROWS),ii=ge.getParameter(z.UNPACK_SKIP_IMAGES);ge.pixelStorei(z.UNPACK_ROW_LENGTH,_t.width),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_t.height),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,Oe),ge.pixelStorei(z.UNPACK_SKIP_ROWS,ke),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,je);let Yn=y.isDataArrayTexture||y.isData3DTexture,si=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let ot=ze.get(y),qt=ze.get(F),ve=ze.get(ot.__renderTarget),Ne=ze.get(qt.__renderTarget);ge.bindFramebuffer(z.READ_FRAMEBUFFER,ve.__webglFramebuffer),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let tt=0;tt<Ee;tt++)Yn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(y).__webglTexture,q,je+tt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(F).__webglTexture,Me,Nt+tt)),z.blitFramebuffer(Oe,ke,Oe+Re,ke+we,be,et,be+Re,et+we,z.DEPTH_BUFFER_BIT,z.NEAREST);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||y.isRenderTargetTexture||ze.has(y)){let ot=ze.get(y),qt=ze.get(F);ge.bindFramebuffer(z.READ_FRAMEBUFFER,P),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let ve=0;ve<Ee;ve++)Yn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.__webglTexture,q,je+ve):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ot.__webglTexture,q),si?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.__webglTexture,Me,Nt+ve):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qt.__webglTexture,Me),q!==0?z.blitFramebuffer(Oe,ke,Oe+Re,ke+we,be,et,be+Re,et+we,z.COLOR_BUFFER_BIT,z.NEAREST):si?z.copyTexSubImage3D(Pe,Me,be,et,Nt+ve,Oe,ke,Re,we):z.copyTexSubImage2D(Pe,Me,be,et,Oe,ke,Re,we);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else si?y.isDataTexture||y.isData3DTexture?z.texSubImage3D(Pe,Me,be,et,Nt,Re,we,Ee,yt,$t,_t.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Pe,Me,be,et,Nt,_t.width,_t.height,Ee,yt,_t.data):z.texSubImage3D(Pe,Me,be,et,Nt,Re,we,Ee,yt,$t,_t):y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Me,be,et,Re,we,yt,$t,_t.data):y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Me,be,et,_t.width,_t.height,yt,_t.data):z.texSubImage2D(z.TEXTURE_2D,Me,be,et,Re,we,yt,$t,_t);ge.pixelStorei(z.UNPACK_ROW_LENGTH,en),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,st),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,vi),ge.pixelStorei(z.UNPACK_SKIP_ROWS,on),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,ii),Me===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Pe),ge.unbindTexture()},this.initRenderTarget=function(y){ze.get(y).__webglFramebuffer===void 0&&He.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?He.setTextureCube(y,0):y.isData3DTexture?He.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?He.setTexture2DArray(y,0):He.setTexture2D(y,0),ge.unbindTexture()},this.resetState=function(){H=0,G=0,J=null,ge.reset(),Se.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var oa=class i extends Fe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Ue(t.color):new Ue(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,A=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,c=new On,u=new R,h=new R,f=new R,p=new Je,x=new R(0,0,-1),m=new ct,d=new R,v=new R,D=new ct,b=new Je,E=new En(r,a,{samples:l,type:Gn}),M=new Qn({name:A.name!==void 0?A.name:"unspecified",uniforms:uA.clone(A.uniforms),fragmentShader:A.fragmentShader,vertexShader:A.vertexShader});M.uniforms.tDiffuse.value=E.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=b,this.material=M,this.onBeforeRender=function(g,w,I){let C=this.getReflectionCamera(I);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(I.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),d.subVectors(h,f),d.dot(u)>0===!0&&this.forceUpdate===!1)return;d.reflect(u).negate(),d.add(h),p.extractRotation(I.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(f),v.subVectors(h,x),v.reflect(u).negate(),v.add(h),C.position.copy(d),C.up.set(0,1,0),C.up.applyMatrix4(p),C.up.reflect(u),C.lookAt(v),C.far=I.far,C.updateMatrixWorld(),C.projectionMatrix.copy(I.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(C.projectionMatrix),b.multiply(C.matrixWorldInverse),b.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(u,h),c.applyMatrix4(C.matrixWorldInverse),m.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let k=C.projectionMatrix;C.isOrthographicCamera?(D.x=(Math.sign(m.x)+k.elements[8])/k.elements[0],D.y=(Math.sign(m.y)+k.elements[9])/k.elements[5],D.z=-I.far,D.w=1):(D.x=(Math.sign(m.x)+k.elements[8])/k.elements[0],D.y=(Math.sign(m.y)+k.elements[9])/k.elements[5],D.z=-1,D.w=(1+k.elements[10])/k.elements[14]),m.multiplyScalar(2/m.dot(D)),k.elements[2]=m.x,k.elements[6]=m.y,C.isOrthographicCamera?(k.elements[10]=m.z-o,k.elements[14]=m.w-1):(k.elements[10]=m.z+1-o,k.elements[14]=m.w),n.visible=!1;let U=g.getRenderTarget(),P=g.xr.enabled,N=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(E),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(w,C),g.xr.enabled=P,g.shadowMap.autoUpdate=N,g.setRenderTarget(U);let H=I.viewport;H!==void 0&&g.state.viewport(H),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=()=>{super.dispose(),E.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let w=this._reflectionCameras.get(g);return w===void 0&&(w=g.clone(),this._reflectionCameras.set(g,w)),w}}};oa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function cr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,A=new wt;A.morphTargetsRelative=o;let l=0;for(let c=0;c<i.length;++c){let u=i[c],h=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;A.addGroup(l,p,c),l+=p}}if(t){let c=0,u=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=i[h].attributes.position.count}A.setIndex(u)}for(let c in r){let u=Tu(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;A.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u!==0){A.morphAttributes=A.morphAttributes||{},A.morphAttributes[c]=[];for(let h=0;h<u;++h){let f=[];for(let x=0;x<a[c].length;++x)f.push(a[c][x][h]);let p=Tu(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;A.morphAttributes[c].push(p)}}}return A}function Tu(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let c=i[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?vn:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),o=new zn(a,t,n),A=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=A/t;for(let h=0,f=c.count;h<f;h++)for(let p=0;p<t;p++){let x=c.getComponent(h,p);o.setComponent(h+u,p,x)}}else a.set(c.array,A);A+=c.count*t}return s!==void 0&&(o.gpuType=s),o}var Fg=new Float64Array(1),Py=new Int32Array(Fg.buffer);var yn=88.75,Gt=25,sc=[yn,10.2,Gt];var Og={x:.35,z:.8};function Rt(i,e){return{x:i,z:e}}function Ye(i,e){return Rt(i.x+e.x,i.z+e.z)}function Ke(i,e){return Rt(i.x-e.x,i.z-e.z)}function Ve(i,e){return Rt(i.x*e,i.z*e)}function Dt(i){return Math.hypot(i.x,i.z)}function Et(i){var e=Dt(i);return e>1e-6?Rt(i.x/e,i.z/e):Rt(-1,0)}function la(i){return Rt(-i.z,i.x)}function Aa(i,e){var t=Math.cos(e),n=Math.sin(e);return Rt(i.x*t-i.z*n,i.x*n+i.z*t)}function Cn(i,e,t){return i+(e-i)*t}function us(i){return i<0?0:i>1?1:i}function at(i){return i=us(i),i*i*(3-2*i)}function ut(i){return Rt(Math.max(49,Math.min(92.6,i.x)),Math.max(1.6,Math.min(48.4,i.z)))}function Ru(i){return Rt(Math.max(46,Math.min(93.2,i.x)),Math.max(1,Math.min(49,i.z)))}function Du(i,e){return Rt(yn-e,i)}function zg(i,e){return i==="l"?e:i==="i"?e*e:i==="o"?1-(1-e)*(1-e):at(e)}function yA(i){this.k=[{t:0,p:i}]}yA.prototype.to=function(i,e,t){return this.k.push({t:i,p:e,e:t||"io"}),this};yA.prototype.at=function(i){var e=this.k;if(i<=e[0].t)return e[0].p;for(var t=1;t<e.length;t++)if(i<=e[t].t){var n=e[t-1],s=e[t],r=zg(s.e,(i-n.t)/(s.t-n.t||1));return Rt(Cn(n.p.x,s.p.x,r),Cn(n.p.z,s.p.z,r))}return e[e.length-1].p};function fs(i,e){var t=0;return i.forEach(function(n){if(e>n.a&&e<n.b){var s=(e-n.a)/(n.b-n.a);t+=n.h*4*s*(1-s)}}),t}function Hg(i,e,t,n){var s=i[1],r=e[1],a=Math.max(0,t-(s+r)/2);return[Cn(i[0],e[0],n),Cn(s,r,n)+4*a*n*(1-n),Cn(i[2],e[2],n)]}function Pu(i,e,t){var n=Rt(yn,Gt),s=Du(i.x,i.y),r=Du(i.ox,i.oy),a=Dt(Ke(s,n)),o=i.q>=3,A=o?-1:1,l=(e*7+(i.q||0))%2?1:-1,c=Math.abs(s.z-Gt)>.6?s.z>Gt?1:-1:l,u=a>4?Et(Ke(s,n)):Et(Rt(-1,c*.75)),h=la(u),f=i.m,p=i.f,x=p==="j"&&f!=="turn"&&f!=="fade"&&f!=="post",m=p==="d"||p==="l",d,v,D=null,b=s,E=f==="oop",M=[],g=.25;if(m&&a<2.6&&(b=Ye(n,Ve(u,2.4))),p==="d"&&(f==="run"||f==="drive"||f==="cut"||f==="roll")&&(b=Ye(n,Ve(u,5.2))),f==="spot")d=s,v=ut(Ye(s,Ve(Et(Ye(Ve(h,l),Ve(u,-.55))),8.5))),D=ut(Ye(v,Ve(Et(Ke(n,v)),3.8)));else if(f==="pull")d=ut(Ye(s,Ye(Ve(u,6),Ve(h,3*l)))),v=ut(Ye(d,Ve(h,6*l))),D=ut(Ye(v,Ve(Et(Ke(n,v)),3))),M=[["d",s,.42],["h",s,.1]];else if(f==="step"){d=ut(Ye(s,Ve(u,1)));var w=ut(Ke(s,Ve(u,1.6)));v=ut(Ye(d,Ve(h,6*l))),D=ut(Ye(v,Ve(Et(Ke(n,v)),3))),M=[["d",w,.3],["h",s,.24]]}else f==="drive"||f==="float"?(d=a<14?ut(Ye(n,Ve(u,21))):ut(Ye(s,Ve(u,9))),v=ut(Ye(d,Ye(Ve(h,6*l),Ve(u,2)))),M=[["d",b,Math.max(.42,Dt(Ke(d,b))/20)]]):f==="cut"?(v=ut(Ye(n,Ve(Aa(u,l*1.25),17))),D=ut(Ye(v,Ve(Aa(Et(Ke(n,v)),-l*1.3),2.6))),d=ut(Ye(n,Ve(Et(Ke(v,n)),7.5))),M=[["h",b,.24]]):f==="roll"?(v=ut(Ye(n,Ye(Ve(u,18),Ve(h,3*l)))),d=ut(Ye(n,Ve(Et(Ke(v,n)),8))),M=[["h",b,.27]]):f==="oop"?(v=ut(Ye(n,Ve(Aa(u,l*1),18))),D=ut(Ye(v,Ve(Aa(Et(Ke(n,v)),l*1.4),2.5))),b=Ye(n,Ve(Et(Ke(v,n)),2.3)),d=b):f==="run"?(v=ut(Ye(s,Ve(u,21))),d=p==="j"?s:ut(Ye(b,Ve(u,6.5))),d!==s&&(M=[["h",b,p==="d"?Math.max(.3,Dt(Ke(d,b))/15):.24]])):(d=s,v=ut(Ye(s,Ye(Ve(h,3.5*l),Ve(u,-1)))),D=ut(Ye(s,Ve(h,-1.2*l))),M=f==="turn"?[["h",s,.32],["h",s,.22]]:[["h",ut(Ye(s,Ve(h,.8*l))),.18],["h",s,.18]]);var I=Dt(Ke(r,n)),C=Et(Ke(r,n)),O=x?I<15?r:ut(Ye(n,Ve(C,8.5))):m?I<15?r:ut(Ye(n,Ve(C,13))):I<15?ut(Ye(n,Ve(C,17))):r;if(Dt(Ke(O,d))<7){var k=Ke(O,d);O=ut(Ye(d,Ve(Dt(k)>.3?Et(k):Et(la(u)),7.5)))}var U=Et(Ke(O,n)),P=ut(Ye(n,Ve(U,Math.max(24,Dt(Ke(O,n))+4))));if(Dt(Ke(P,v))<7){var N=Et(Ke(v,P));v=ut(Ye(v,Ve(Dt(N)?N:h,7))),Dt(Ke(P,v))<7&&(v=ut(Ke(P,Ve(h,8*l))))}D&&Dt(Ke(D,O))<4&&(D=null);var H=Dt(Ke(O,d)),G=E?Math.min(.85,.55+H/100):Math.max(.3,Math.min(.62,.2+H/75)),J=Math.max(.6,Dt(Ke(P,O))/17),X=Dt(Ke(v,D||d))+(D?Dt(Ke(D,d)):0),K=Math.max(.75,X/18),le=Math.max(g+J+G,.08+K),de=le-G,We=de-J,Z=le-K,ne=new yA(P).to(We,P).to(de,O,"io").to(de+.6,ut(Ye(O,Ve(Et(Ke(O,P)),1.6))),"o"),Ae=new yA(v).to(Z,v);if(D){var he=Z+K*Dt(Ke(v,D))/Math.max(.1,X);Ae.to(he,D,"io").to(le,d,f==="cut"||f==="oop"?"i":"io")}else Ae.to(le,d,f==="cut"||f==="run"||f==="oop"||f==="roll"?"i":"io");var ie=[],_e=[],Le=[],ce={},oe=le;Le.push({a:0,b:de,k:"drib",w:"P"});var $e=E?[d.x,10.7,d.z]:{w:"S",t:le};E&&ie.push(p==="d"?{a:le-.38,b:le+.42,h:1}:{a:le-.3,b:le+.32,h:3.1}),Le.push({a:de,b:le,k:"air",p:{w:"P",t:de},q:$e,h:E?15:4.8+H*.04,pass:1}),M.forEach(function(T){var _=oe;oe+=T[2],Ae.to(oe,T[1],p==="d"&&!E?"l":T[0]==="d"?"io":"o"),Le.push({a:_,b:oe,k:T[0]==="d"?"drib":"hold",w:"S"})});var Ie,Ct,ht,Vt=12;if(m){if(E)Le.push({a:le,b:le+.04,k:"hold",w:"S"});else{var ft=Ye(n,Ve(Et(Ke(b,n)),p==="d"?1.3:2.1));i.fl.indexOf("r")>=0&&(ft=Ye(n,Ve(Aa(Et(Ke(b,n)),-l*1.9),2.2))),p==="d"?(Ae.to(oe+.4,ft,"l"),ie.push({a:oe+.02,b:oe+.82,h:1}),Le.push({a:oe,b:oe+.4,k:"hold",w:"S"}),oe+=.4):(Ae.to(oe+.26,ft,"o"),ie.push({a:oe-.02,b:oe+.54,h:2.4}),Le.push({a:oe,b:oe+.24,k:"hold",w:"S"}),oe+=.24)}var Pt=Ae.at(oe);ht=oe,p==="d"?(Ct=[yn+(Pt.x-yn)*.35,10.9,Gt+(Pt.z-Gt)*.35],Le.push({a:oe,b:oe+.06,k:"line",p:E?$e:{w:"S",t:oe,y:4.9+fs(ie,oe)+1.5},q:Ct}),Le.push({a:oe+.06,b:oe+.16,k:"line",p:Ct,q:[yn,9.6,Gt]}),Ie=oe+.16,ce.dunk=Ie):(Le.push({a:oe,b:oe+.3,k:"air",p:{w:"S",t:oe,y:4.9+fs(ie,oe)+3.9},q:sc,h:12}),Ie=oe+.3),_e.push({a:Ie-.32,b:Ie+.18,h:1.5})}else{var xt=f==="spot"?.16:f==="run"?.06:.04;Le.push({a:oe,b:oe+xt+.14,k:"hold",w:"S"}),oe+=xt;var Ft=p==="h"?1.1:p==="f"?1:1.7;ie.push({a:oe,b:oe+.46,h:Ft}),oe+=.14,ht=oe,i.fl.indexOf("f")>=0&&Ae.to(oe+.36,ut(Ye(Ae.at(oe),Ve(Et(Ke(Ae.at(oe),n)),1.6))),"o");var Xt=Ae.at(oe),It=Dt(Ke(Xt,n)),z=p==="h"?.5:p==="f"?.62:.42+It*.016;if(Vt=p==="f"?13.5+It*.1:p==="h"?12.6+It*.12:11.6+It*.22,Ct=[Xt.x,9.2+Ft*.9,Xt.z],i.fl.indexOf("b")>=0){var cn=[89.85,11.3,Gt+Math.max(-1.3,Math.min(1.3,(Xt.z-Gt)*.08))];Le.push({a:oe,b:oe+z*.86,k:"air",p:Ct,q:cn,h:Vt}),Le.push({a:oe+z*.86,b:oe+z,k:"line",p:cn,q:sc}),ce.bank=oe+z*.86}else Le.push({a:oe,b:oe+z,k:"air",p:Ct,q:sc,h:Vt,shot:1});Ie=oe+z,_e.push({a:ht+.05,b:ht+.5,h:1.3})}Le.push({a:Ie,b:Ie+2.2,k:"fall",p:[yn,9.6,Gt],dx:-(1.6+e%3*.6),dz:l*.7}),ce.make=Ie;var dt=t==="a"?i.a:i.h,pt=t==="a"?i.h:i.a,ge=i.q>=4&&i.s<=120&&Math.abs(dt-pt)<=6||i.q>=5,St=i.q>=4&&dt-i.p<=pt&&dt>=pt,ze=p==="d"||E||ge||St?1:i.p===3?.45:.12,He={p:i,i:e,left:o,cz:A,PA:ne,SC:Ae,J:ie,JD:_e,B:Le,ev:ce,tP:de,tC:le,tR:ht,tD:We,O,C:d,S:s,F:b,sP:P,sS:v,pre:D,kick:x,I:ze,ap:Vt,dur:Ie+.9};return He.bp=kg(He),He}function kg(i){var e=[i.sP,i.O,i.sS,i.C,i.S,i.F];i.pre&&e.push(i.pre);for(var t=Math.min.apply(null,e.map(function(v){return v.x})),n=e.map(function(v){return v.z}).concat([Gt-5,Gt+5]),s=Math.min.apply(null,n),r=Math.max.apply(null,n),a=(s+r)/2,o=10.5,A,l,c=13.5,u=0;u<6&&(A=Math.max(12,t-c),l=0,e.concat([Rt(yn,Gt)]).forEach(function(v){l=Math.max(l,Math.abs(Math.atan2(v.z-a,v.x-A)))}),!(l<.72));u++)c+=3.5;l=l*1.12+.09;var h=[[90.5,13.6],[(i.S.x+yn)/2,i.ap+.8]],f=Math.atan2(-o,t-A),p=-9;h.forEach(function(v){p=Math.max(p,Math.atan2(v[1]-o,v[0]-A))});var x=(f+p)/2,m=(p-f)/2*1.1+.03,d=Math.max(.42,Math.min(1.5,Math.min(.32/Math.tan(m),.5/Math.tan(l))));return{px:A,py:o,pz:a,tx:A+30,ty:o+30*Math.tan(x),tz:a,k:d,cy:.5}}function _A(i,e,t){if(Array.isArray(e))return e;var n=e.w==="P"?i.PA:i.SC,s=n.at(e.t),r=e.y!=null?e.y:4.9+(e.w==="S"?fs(i.J,e.t):0);return[s.x+t.x,r,s.z+t.z]}function ca(i,e,t){t=t||Og;for(var n=i.B,s=n[0],r=0;r<n.length&&e>=n[r].a;r++)s=n[r];var a=us((e-s.a)/(s.b-s.a||1));if(s.k==="drib"||s.k==="hold"){var o=s.w==="P"?i.PA:i.SC,A=o.at(e),l=s.w==="S"?fs(i.J,e):0;if(s.k==="hold")return[A.x+t.x,4.9+l,A.z+t.z];var c=Math.abs(Math.sin(Math.PI*(e-s.a)/.34));return[A.x+t.x*1.4,.45+3.4*c,A.z+t.z*1.4]}if(s.k==="air")return Hg(_A(i,s.p,t),_A(i,s.q,t),s.h,a);if(s.k==="line"){var u=_A(i,s.p,t),h=_A(i,s.q,t);return[Cn(u[0],h[0],a),Cn(u[1],h[1],a),Cn(u[2],h[2],a)]}var f=e-s.a,p=32,x=s.p[1],m=Math.sqrt(2*x/p),d,v=Math.sqrt(2*2.2/p)*2,D=Math.sqrt(2*.6/p)*2;if(f<m)d=x-.5*p*f*f;else if(f<m+v){var b=f-m;d=Math.max(0,Math.sqrt(2*p*2.2)*b-.5*p*b*b)}else if(f<m+v+D){var E=f-m-v;d=Math.max(0,Math.sqrt(2*p*.6)*E-.5*p*E*E)}else d=0;var M=us(f/1.6);return[s.p[0]+s.dx*at(M),d+.38,s.p[2]+s.dz*at(M)]}function MA(i,e){var t=Rt(yn,Gt),n=i.p.f==="d"||i.p.f==="l",s=i.SC.at(Math.max(0,e-(n?.34:.2))),r=i.SC.at(e),a=4.2,o=(i.i%2?1:-1)*(i.left?-1:1);!n&&e>i.tC&&(a=Cn(4.2,2.7,at((e-i.tC)/Math.max(.2,i.tR-i.tC))));var A=Et(Ke(t,s)),l=Ye(Ye(s,Ve(A,a)),Ve(la(A),1.1*o));if(i.kick){var c=i.PA.at(e),u=Rt(Cn(r.x,c.x,.55)+1.5,Cn(r.z,c.z,.55)),h=e<i.tP?at((e-(i.tP-.85))/.6):1-at((e-i.tP)/Math.max(.25,(i.tR-i.tP)*.8));l=Rt(Cn(l.x,u.x,.85*h),Cn(l.z,u.z,.85*h))}var f=Ke(l,r);return Dt(f)<2.6&&(l=Ye(r,Ve(Dt(f)>.01?Et(f):la(Et(Ke(t,r))),2.6))),Ru(l)}function rc(i,e){var t=Rt(yn,Gt),n=i.PA.at(Math.max(0,e-.14)),s=Et(Ke(t,n)),r=Ye(Ye(n,Ve(s,3.4)),Ve(la(s),-1*(i.i%2?1:-1)*(i.left?-1:1)));if(e>i.tP){var a=i.SC.at(e),o=.4*at((e-i.tP)/.7);r=Rt(Cn(r.x,(n.x+a.x)/2,o),Cn(r.z,(n.z+a.z)/2,o))}var A=i.PA.at(e),l=Ke(r,A);Dt(l)<2.4&&(r=Ye(A,Ve(Dt(l)>.01?Et(l):Rt(1,0),2.4)));var c=i.SC.at(e),u=Ke(r,c);Dt(u)<2.6&&(r=Ye(c,Ve(Dt(u)>.01?Et(u):Rt(0,1),2.6)));var h=MA(i,e),f=Ke(r,h);return Dt(f)<3&&(r=Ye(h,Ve(Dt(f)>.01?Et(f):Rt(0,1),3))),Ru(r)}var wA=null;function Vg(){return wA||(wA={uarm:new ui(.165,.84,4,12),farm:new ui(.14,.8,4,12),hand:new Rn(.155,12,10),thigh:new ui(.25,1.05,4,14),shin:new ui(.19,1.1,4,12),torso:new ui(.5,.78,6,18),shorts:new Hn(.6,.66,.78,18),sleeve:new Hn(.33,.37,.8,14),head:new Rn(.355,22,18),neck:new ui(.15,.22,3,10),shoe:new bt(.44,.27,.98),sock:new Hn(.2,.19,.42,12),num:new nn(.66,.66)},wA)}function Xg(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d");s.font="900 "+(String(i).length>1?86:100)+"px Figtree, Arial Black, Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",s.lineWidth=10,s.strokeStyle=t,s.strokeText(String(i),64,70),s.fillStyle=e,s.fillText(String(i),64,70);let r=new Dn(n);return r.colorSpace=Ut,r.anisotropy=4,r}function gi(i,e,t,n){let s=new Jt;return s.position.set(e,t,n),i.add(s),s}function In(i,e,t,n,s,r,a,o,A){let l=new Fe(e,t);return l.position.set(n||0,s||0,r||0),a&&l.scale.set(a,o,A),l.castShadow=!0,i.add(l),l}function Iu(i){let e=Vg(),t=new Mt({color:i.skin||"#8d5a3b",roughness:.62,metalness:0}),n=new Mt({color:i.jersey,roughness:.78,metalness:0}),s=i.suit?n:t,r=new Mt({color:i.suit?"#14161b":"#f2f2f2",roughness:.9}),a=new Mt({color:i.shoe||"#151515",roughness:.55}),o=new tn,A=gi(o,0,3.3,0);In(A,e.shorts,n,0,-.1,0,1,1,.74);let l=gi(A,0,.2,0);if(In(l,e.torso,n,0,.92,0,1.28,1,.76),i.num!==void 0&&i.num!==""){let p=new Mt({map:Xg(i.num,i.numFill||"#ffffff",i.numEdge||"#111"),transparent:!0,alphaTest:.45,roughness:.8}),x=In(l,e.num,p,0,1.1,.4);x.castShadow=!1;let m=In(l,e.num,p,0,1.15,-.4);m.rotation.y=Math.PI,m.castShadow=!1}let c=gi(l,0,1.84,0);In(c,e.neck,t,0,.12,0);let u=gi(c,0,.5,.02);In(u,e.head,t,0,0,0,.92,1.06,1);let h={};for(let p of[1,-1]){let x=gi(l,.74*p,1.68,0);In(x,e.uarm,s,0,-.56,0);let m=gi(x,0,-1.12,0);In(m,e.farm,s,0,-.52,0);let d=gi(m,0,-1.08,0);In(d,e.hand,t,0,-.05,.02,.9,1.15,.75),h[p>0?"L":"R"]={sh:x,el:m,hd:d}}let f={};for(let p of[1,-1]){let x=gi(A,.33*p,-.06,0);In(x,e.sleeve,n,0,-.36,0),In(x,e.thigh,s,0,-.78,0);let m=gi(x,0,-1.55,0);In(m,e.shin,s,0,-.72,0),In(m,e.sock,r,0,-1.15,0);let d=gi(m,0,-1.43,0);In(d,e.shoe,a,0,-.09,.2),f[p>0?"L":"R"]={hp:x,kn:m,an:d}}return{root:o,pelvis:A,spine:l,neck:c,head:u,arms:h,legs:f,yaw:0,mats:{skin:t,cloth:n}}}var ac=["spX","spZ","nkX","lsX","lsZ","leX","rsX","rsZ","reX","lhX","lhZ","lkX","rhX","rhZ","rkX","laX","raX","dy"];function ni(i){let e=new Float32Array(ac.length);return ac.forEach((t,n)=>{e[n]=i[t]||0}),e}var fn={stand:ni({spX:.04,lsX:.06,lsZ:.14,leX:-.28,rsX:.06,rsZ:-.14,reX:-.28,lhX:-.06,lkX:.12,rhX:-.06,rkX:.12,laX:-.06,raX:-.06}),defend:ni({spX:.42,nkX:-.3,lsX:-.5,lsZ:1,leX:-.5,rsX:-.5,rsZ:-1,reX:-.5,lhX:-.75,lhZ:.18,lkX:1.15,rhX:-.75,rhZ:-.18,rkX:1.15,laX:-.42,raX:-.42,dy:-.62}),hold:ni({spX:.12,lsX:-.95,lsZ:.22,leX:-1.45,rsX:-.95,rsZ:-.22,reX:-1.45,lhX:-.25,lkX:.45,rhX:-.25,rkX:.45,laX:-.2,raX:-.2,dy:-.22}),setShot:ni({spX:-.02,nkX:-.18,lsX:-2.25,lsZ:.28,leX:-1.55,rsX:-2.45,rsZ:-.1,reX:-1.95,lhX:-.45,lkX:.75,rhX:-.45,rkX:.75,laX:-.3,raX:-.3,dy:-.38}),release:ni({spX:-.06,nkX:-.25,lsX:-2.55,lsZ:.25,leX:-.75,rsX:-2.85,rsZ:-.05,reX:-.12,lhX:-.05,lkX:.1,rhX:-.05,rkX:.1,laX:.55,raX:.55}),layup:ni({spX:-.08,nkX:-.3,lsX:-.9,lsZ:.35,leX:-1,rsX:-2.95,rsZ:-.12,reX:-.2,lhX:-1.35,lkX:1.65,rhX:.12,rkX:.22,laX:-.3,raX:.6}),dunk:ni({spX:.1,nkX:-.25,lsX:-2.7,lsZ:.2,leX:-.45,rsX:-2.9,rsZ:-.18,reX:-.35,lhX:-.65,lkX:1.35,rhX:-.45,rkX:1.1,laX:.4,raX:.4}),slam:ni({spX:.35,nkX:.1,lsX:-1.6,lsZ:.3,leX:-.25,rsX:-1.7,rsZ:-.25,reX:-.2,lhX:-.85,lkX:1.5,rhX:-.7,rkX:1.35,laX:.4,raX:.4}),pass:ni({spX:.18,lsX:-1.45,lsZ:.12,leX:-.18,rsX:-1.45,rsZ:-.12,reX:-.18,lhX:-.55,lkX:.35,rhX:.25,rkX:.4,laX:-.25,raX:.25,dy:-.12}),contest:ni({spX:-.05,nkX:-.3,lsX:-.6,lsZ:.7,leX:-.4,rsX:-3,rsZ:-.1,reX:-.08,lhX:-.15,lkX:.3,rhX:-.15,rkX:.3,laX:.5,raX:.5}),celebrate:ni({spX:-.1,nkX:-.35,lsX:-.35,lsZ:.55,leX:-2.1,rsX:-2.9,rsZ:-.35,reX:-.6,lhX:-.08,lkX:.12,rhX:-.08,rkX:.12})};function oc(i){let e=new Float32Array(ac.length),t=0;for(let[n,s]of i)if(!(s<=0)){t+=s;for(let r=0;r<e.length;r++)e[r]+=n[r]*s}if(t>0)for(let n=0;n<e.length;n++)e[n]/=t;return e}function ds(i,e,t,n){let s=t||{a:0,ph:0},r=s.a,a=Math.sin(s.ph),o=Math.cos(s.ph),A=.78*r,l=c=>r*(.28+1.05*Math.max(0,c));if(i.spine.rotation.set(e[0]+.2*r,0,e[1]),i.neck.rotation.set(e[2]-.12*r,0,0),i.arms.L.sh.rotation.set(e[3]+.62*r*a,0,e[4]+.08*r),i.arms.L.el.rotation.set(e[5]-.95*r,0,0),i.arms.R.sh.rotation.set(e[6]-.62*r*a,0,e[7]-.08*r),i.arms.R.el.rotation.set(e[8]-.95*r,0,0),i.legs.L.hp.rotation.set(e[9]-A*a,0,e[10]),i.legs.L.kn.rotation.set(e[11]+l(-o),0,0),i.legs.R.hp.rotation.set(e[12]+A*a,0,e[13]),i.legs.R.kn.rotation.set(e[14]+l(o),0,0),i.legs.L.an.rotation.set(e[15]-.25*r*Math.max(0,a),0,0),i.legs.R.an.rotation.set(e[16]-.25*r*Math.max(0,-a),0,0),i.pelvis.position.y=3.3+e[17]+.13*r*Math.abs(o)-.06*r,n){let c=n.bp;i.arms.R.sh.rotation.set(-.5+.18*c,0,-.28),i.arms.R.el.rotation.set(-.95+.55*c,0,0),i.arms.L.sh.rotation.set(-.55,0,.42),i.arms.L.el.rotation.set(-.95,0,0)}}var Bu=.3,Uu=["pelvis","spine","neck","head","shL","elL","hdL","shR","elR","hdR","hpL","knL","anL","hpR","knR","anR"],Lu=Object.fromEntries(Uu.map((i,e)=>[i,e])),Pi=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Nu(i,e,t,n,s,r,a){let o=document.createElement("canvas");o.width=n,o.height=s;let A=o.getContext("2d");A.font=(a||900)+" "+r+"px Figtree, Arial Black, Arial, sans-serif",A.textAlign="center",A.textBaseline="middle",A.lineJoin="round";let l=r;for(;A.measureText(i).width>n*.94&&l>8;)l-=2,A.font=(a||900)+" "+l+"px Figtree, Arial Black, Arial, sans-serif";t&&(A.lineWidth=Math.max(4,l*.1),A.strokeStyle=t,A.strokeText(i,n/2,s/2+l*.05)),A.fillStyle=e,A.fillText(i,n/2,s/2+l*.05);let c=new Dn(o);return c.colorSpace=Ut,c.anisotropy=4,c}function Wg(){return{pos:[],col:[],rg:[],si:[],sw:[],idx:[],n:0}}function Qg(i){let e=Math.abs(i.z)>.9?new R(1,0,0):new R(0,0,1),t=new R().crossVectors(i,e).normalize(),n=new R().crossVectors(t,i).normalize();return(t.x<0||Math.abs(t.x)<1e-6&&t.z<0)&&(t.negate(),n.negate()),{u:t,v:n}}function an(i,e,t,n,s,r){let a=i.n;for(let f=0;f<e.length;f++){let p=e[f],x=e[Math.min(f+1,e.length-1)],m=e[Math.max(f-1,0)],d=new R().subVectors(x.c,m.c).normalize(),v=s?{u:s,v:r}:Qg(d),D=p.w.slice().sort((E,M)=>M[1]-E[1]).slice(0,4),b=0;for(let E of D)b+=E[1];for(let E=0;E<t;E++){let M=E/t*Math.PI*2,g=Math.cos(M)*p.a,w=Math.sin(M)*p.b;i.pos.push(p.c.x+v.u.x*g+v.v.x*w,p.c.y+v.u.y*g+v.v.y*w,p.c.z+v.u.z*g+v.v.z*w),i.col.push(n.r,n.g,n.b),i.rg.push(n.rough==null?.62:n.rough);for(let I=0;I<4;I++)i.si.push(D[I]?Lu[D[I][0]]:0),i.sw.push(D[I]?D[I][1]/b:0)}}for(let f=0;f<e.length-1;f++)for(let p=0;p<t;p++){let x=a+f*t+p,m=a+f*t+(p+1)%t,d=x+t,v=m+t;i.idx.push(x,d,m,m,d,v)}let o=(f,p)=>{let x=e[f],m=a+e.length*t+(p?1:0);return{R:x,ci:m}},A=o(0,!1),l=o(e.length-1,!0);for(let[f,p]of[[A,0],[l,e.length-1]]){i.pos.push(f.R.c.x,f.R.c.y,f.R.c.z),i.col.push(n.r,n.g,n.b),i.rg.push(n.rough==null?.62:n.rough);let x=f.R.w.slice().sort((d,v)=>v[1]-d[1]).slice(0,4),m=0;for(let d of x)m+=d[1];for(let d=0;d<4;d++)i.si.push(x[d]?Lu[x[d][0]]:0),i.sw.push(x[d]?x[d][1]/m:0)}let c=a+e.length*t,u=c+1,h=a+(e.length-1)*t;for(let f=0;f<t;f++)i.idx.push(c,a+f,a+(f+1)%t),i.idx.push(u,h+(f+1)%t,h+f);i.n=a+e.length*t+2}function SA(i,e,t,n,s,r,a,o,A,l,c,u){let h=[],f=Math.cos(u||0),p=Math.sin(u||0),x=new R(0,f,p),m=new R(1,0,0),d=new R(0,-p,f);for(let v=0;v<=A;v++){let D=l+(c-l)*(v/A),b=Math.sin(D)*n,E=Math.max(.02,Math.cos(D));h.push({c:e.clone().addScaledVector(x,b),a:t*E,b:s*E,w:r})}an(i,h,o,a,m,d)}function Ac(i){let e=new tn,t={},n=(P,N,H,G,J)=>{let X=new Qs;return X.name=P,X.position.set(H,G,J),(N||e).add(X),t[P]=X,X},s=n("pelvis",null,0,3.3,0),r=n("spine",s,0,.2,0),a=n("neck",r,0,1.84,0),o=n("head",a,0,.5,.02),A={},l={};for(let[P,N]of[[1,"L"],[-1,"R"]]){let H=n("sh"+N,r,.74*P,1.68,0),G=n("el"+N,H,0,-1.12,0),J=n("hd"+N,G,0,-1.08,0);H.rotation.z=Bu*P,A[N]={sh:H,el:G,hd:J};let X=n("hp"+N,s,.33*P,-.06,0),K=n("kn"+N,X,0,-1.55,0),le=n("an"+N,K,0,-1.43,0);l[N]={hp:X,kn:K,an:le}}e.updateMatrixWorld(!0);let c=P=>t[P].getWorldPosition(new R),u=P=>new Ue(P),h=u(i.skin||"#8d5a3b"),f=u(i.jersey),p=u(i.trim||i.numFill||"#ffffff"),x=u(i.shorts||i.jersey),m=u(i.sock||"#f1f1f1"),d=u(i.shoe||"#141414"),v=i.pants?u(i.pants):null,D=u(i.sole||"#e9e9e9"),b=i.hair===""?h.clone().multiplyScalar(.9):u(i.hair||"#17120e");h.rough=.5,f.rough=.82,p.rough=.72,x.rough=.42,m.rough=.9,d.rough=.36,D.rough=.6,b.rough=.92,v&&(v.rough=.7);let E=Wg(),M=[[3,.62,.45],[3.3,.612,.43],[3.65,.588,.402],[4.05,.602,.406],[4.5,.665,.42],[4.85,.71,.41],[5.08,.67,.37],[5.22,.56,.315],[5.3,.37,.255]],g=P=>{for(let N=1;N<M.length;N++)if(P<=M[N][0]){let H=(P-M[N-1][0])/(M[N][0]-M[N-1][0]);return M[N-1][1]+(M[N][1]-M[N-1][1])*H}return M[M.length-1][1]},w=P=>{let N=Pi(3.35,3.85,P);return[["pelvis",1-N],["spine",N]]};an(E,M.map(([P,N,H])=>({c:new R(0,P,0),a:N,b:H,w:w(P)})),28,f,new R(1,0,0),new R(0,0,1));for(let P of[1,-1])an(E,[3.45,3.8,4.15,4.5,4.78].map(N=>({c:new R(P*(g(N)+.005),N,0),a:.01,b:.05,w:w(N)})),6,p,new R(1,0,0),new R(0,0,1));an(E,[[5.24,.33,.245],[5.33,.255,.215]].map(([P,N,H])=>({c:new R(0,P,.01),a:N,b:H,w:[["spine",1]]})),20,p,new R(1,0,0),new R(0,0,1)),an(E,[[5.25,.21,.19,0],[5.45,.19,.175,.3],[5.66,.175,.17,.75],[5.8,.16,.16,1]].map(([P,N,H,G])=>({c:new R(0,P,.02),a:N,b:H,w:[["spine",(1-G)*.6],["neck",.4+(1-G)*0+G*.3],["head",G*.3]]})),16,h,new R(1,0,0),new R(0,0,1));let I=c("head").add(new R(0,.13,0));SA(E,I,.29,.37,.335,[["head",1]],h,22,14,-Math.PI/2,Math.PI/2,0),SA(E,I.clone().add(new R(0,.07,-.025)),.305,.36,.35,[["head",1]],b,22,7,.15,Math.PI/2,-.38);for(let P of[1,-1])SA(E,I.clone().add(new R(.285*P,-.02,-.02)),.05,.1,.075,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,0);SA(E,I.clone().add(new R(0,-.04,.325)),.055,.085,.06,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,.35);for(let P of["L","R"]){let N=P==="L"?1:-1,H=c("sh"+P),G=c("el"+P),J=c("hd"+P),X=new R().subVectors(G,H).normalize(),K=new R().subVectors(J,G).normalize(),le=[[-.16,.12],[-.08,.2],[.02,.235],[.25,.222],[.55,.198],[.88,.17],[1.06,.15],[1.12,.145],[1.2,.15],[1.38,.162],[1.62,.148],[1.86,.128],[2.06,.108],[2.16,.1]],de=le.map(([he,ie])=>{let _e=he<=1.12?H.clone().addScaledVector(X,he):G.clone().addScaledVector(K,he-1.12),Le=.45*(1-Pi(-.16,.22,he)),ce=Pi(.95,1.3,he),oe=.45*Pi(1.98,2.18,he),[$e,Ie]=he<.3?[1.1,1]:he<.95?[.94,1.1]:he<1.25?[.95,.95]:he<1.7?[1.05,.9]:[1,.78];return{c:_e,a:ie*$e,b:ie*Ie,w:[["spine",Le],["sh"+P,(1-Le)*(1-ce)],["el"+P,ce*(1-oe)],["hd"+P,oe]]}});if(i.sleeve){let he=de.findIndex((ie,_e)=>le[_e][0]>=.5);an(E,de.slice(0,he+1).map(ie=>Object.assign({},ie,{a:ie.a*1.13,b:ie.b*1.13})),16,f),an(E,de.slice(he),16,h)}else an(E,de,16,h);let We=[[0,.095,.065],[.12,.12,.062],[.3,.128,.058],[.44,.112,.05],[.53,.07,.04]],Z=new R(0,0,1);an(E,We.map(([he,ie,_e])=>({c:J.clone().addScaledVector(K,he).addScaledVector(Z,.015),a:_e,b:ie,w:[["hd"+P,1]]})),12,h,new R(1,0,0).applyAxisAngle(new R(0,0,1),Bu*N),new R(0,0,-1));let ne=J.clone().addScaledVector(K,.1).add(new R(-.05*N,0,.09)),Ae=new R(-.25*N,-1,.55).normalize();an(E,[[0,.042],[.12,.045],[.24,.035]].map(([he,ie])=>({c:ne.clone().addScaledVector(Ae,he),a:ie,b:ie,w:[["hd"+P,1]]})),8,h)}for(let P of["L","R"]){let N=P==="L"?1:-1,H=c("hp"+P),G=c("kn"+P),J=c("an"+P),X=new R().subVectors(G,H).normalize(),K=new R().subVectors(J,G).normalize(),le=ce=>ce<=1.55?H.clone().addScaledVector(X,ce):G.clone().addScaledVector(K,ce-1.55),de=ce=>{let oe=.5*(1-Pi(-.2,.3,ce)),$e=Pi(1.4,1.72,ce),Ie=.5*Pi(2.8,3,ce);return[["pelvis",oe],["hp"+P,(1-oe)*(1-$e)],["kn"+P,$e*(1-Ie)],["an"+P,Ie]]};an(E,[[-.2,.2],[-.08,.29],[.1,.305],[.45,.29],[.9,.255],[1.3,.2],[1.5,.178],[1.58,.175],[1.72,.18],[1.95,.195],[2.15,.19],[2.3,.17]].map(([ce,oe])=>({c:le(ce).add(new R(0,0,ce>1.7&&ce<2.4?-.035:0)),a:oe*(v?1.12:ce<1.4?.97:1),b:oe*(ce<1.4?1.08:ce>1.7&&ce<2.4?1.12:1)*(v?1.12:1),w:de(ce)})),16,v||h),an(E,[[2.28,.172],[2.5,.15],[2.72,.125],[2.9,.118],[3.02,.11]].map(([ce,oe])=>({c:le(ce),a:oe,b:oe,w:de(ce)})),14,m);let ne=new R(0,0,1),Ae=new R(J.x,0,J.z),he=[[-.2,.15,.2,.36],[-.12,.19,.21,.46],[.05,.2,.2,.44],[.25,.2,.15,.3],[.45,.19,.11,.22],[.6,.15,.085,.16],[.68,.08,.06,.11]],ie=[["an"+P,1]];an(E,he.map(([ce,oe,$e,Ie])=>({c:Ae.clone().addScaledVector(ne,ce).add(new R(0,Ie*.5+.045,0)),a:oe,b:Ie*.5,w:ie})),14,d,new R(1,0,0),new R(0,-1,0)),an(E,he.map(([ce,oe])=>({c:Ae.clone().addScaledVector(ne,ce).add(new R(0,.03,0)),a:oe*1.03,b:.03,w:ie})),14,D,new R(1,0,0),new R(0,-1,0));let _e=[[-.18,.37],[.1,.375],[.5,.36],[.95,.345],[1.18,.34]],Le=ce=>[["pelvis",.5*(1-Pi(-.18,.45,ce))],["hp"+P,1-.5*(1-Pi(-.18,.45,ce))]];v||(an(E,_e.map(([ce,oe])=>({c:le(ce).add(new R(.02*N,0,0)),a:oe,b:oe*1.05,w:Le(ce)})),18,x),an(E,[[1.17,.343],[1.26,.338]].map(([ce,oe])=>({c:le(ce).add(new R(.02*N,0,0)),a:oe,b:oe*1.05,w:Le(ce)})),18,p),an(E,_e.slice(1).map(([ce,oe])=>({c:le(ce).add(new R(.02*N+N*(oe+.006),0,0)),a:.012,b:.055,w:Le(ce)})),6,p,new R(1,0,0),new R(0,0,-1)))}an(E,[[2.98,.66,.47],[3.2,.665,.475],[3.45,.635,.44],[3.55,.6,.41]].map(([P,N,H])=>({c:new R(0,P,0),a:N,b:H,w:[["pelvis",1]]})),28,x,new R(1,0,0),new R(0,0,1)),an(E,[[3.54,.606,.416],[3.62,.585,.4]].map(([P,N,H])=>({c:new R(0,P,0),a:N,b:H,w:[["pelvis",.7],["spine",.3]]})),28,p,new R(1,0,0),new R(0,0,1));let C=new wt;C.setAttribute("position",new Xe(E.pos,3)),C.setAttribute("color",new Xe(E.col,3)),C.setAttribute("rough",new Xe(E.rg,1)),C.setAttribute("skinIndex",new Oi(E.si,4)),C.setAttribute("skinWeight",new Xe(E.sw,4)),C.setIndex(E.idx),C.computeVertexNormals();let O=new Mt({vertexColors:!0,roughness:.62,metalness:0});O.onBeforeCompile=P=>{P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute float rough;
varying float vRough;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRough = rough;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying float vRough;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vRough;")};let k=new Lr(C,O);k.castShadow=!0,k.frustumCulled=!1,e.add(k);let U=Uu.map(P=>t[P]);if(k.bind(new Nr(U),new Je),i.num!==void 0&&i.num!==""){let P=new Mt({map:Nu(String(i.num),i.numFill||"#fff",i.numEdge||"#111",128,128,String(i.num).length>1?86:100),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),N=new nn(.56,.56),H=new Fe(N,P);H.position.set(0,1.02,.438),H.rotation.x=-.06,r.add(H);let G=new Fe(new nn(.66,.66),P);if(G.position.set(0,1,-.43),G.rotation.y=Math.PI,G.rotation.x=.05,r.add(G),i.name){let J=new Mt({map:Nu(String(i.name).toUpperCase(),i.numFill||"#fff",null,256,64,44,800),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),X=new Fe(new nn(.74,.185),J);X.position.set(0,1.42,-.415),X.rotation.y=Math.PI,X.rotation.x=.1,r.add(X)}}return i.scale&&e.scale.setScalar(i.scale),{root:e,pelvis:s,spine:r,neck:a,head:o,arms:A,legs:l,yaw:0,mats:{body:O},body:k}}var ha={fps:30,bones:["pelvis","spine","neck","head","shL","elL","shR","elR","hpL","knL","anL","hpR","knR","anR"],src:"CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), BVH: cgspeed",clips:{dribble:{n:64,loop:!0,speed:4.27,ev:{drib:[[.1,1,.467],[.967,1,1.333],[1.867,1,2.1]]},desc:"kozio\u0142 w marszu do przodu",file:"006/06_02",p:"TwAEDe3+SAD0DB7/QADgDE//OQDGDIz/KgDADM//HADHDA4ACgDMDDsA7v/bDFsA3f/sDGYA0P/5DGgAwv8HDWAAuf8GDU4Arf/8DD0Apf/1DCsAnv/0DB0Amv/zDBEAnv/2DBQAo//tDA4Arf/dDA8Avf/SDB4A1f/RDDMA7f/TDEMAAwDaDE8AEgDoDE8AIgD6DFAALwAJDUkAOwANDUMAQwAHDTcARgACDSkARgACDSEAQAABDR0ANQAADR0AIgD4DCMADgDmDC0A9v/SDEUA2f/WDGIAw//eDHYAsv/tDIYAo//9DIMAoP8XDYIApf8uDX8Ar/8zDXQAu/8vDWEAyP8sDVYA1/8lDUQA6/8YDS4AAwAQDSUAGAAEDRsANQD1DBoAUQDjDB8AbwDfDDoAhQDcDE4AmwDgDF4ArgDvDGwArQACDXEAowATDW8AjAAZDXYAaQAaDX4ANgAQDZAA/P8QDa0A2/8ODXAA0v8GDUAA3f/xDBUA/f/QDPH/",q:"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"},cross:{n:81,loop:!0,speed:3.75,ev:{drib:[[.533,1,.8],[1.133,0,1.433],[1.8,1,2.1],[2.433,1,2.667]]},desc:"nisko, szybko, zmiany r\u0119ki (crossover)",file:"006/06_13",p:"0f+zC43+8v+vC/f+//+1C0z/FAC9C5T/JQDGC8P/NwDNC+D/TwDeC/L/XQDkC/n/YADuC///VAAKDAkAQgBFDBcAKQB3DC8ADgCLDFQA8v+ZDHoA3/+BDJ8Azf80DLgAxv/wC7IAyv/AC54A0f+bC4AA5P98C2cA8v9sC1IAAgBxC1IAFQB5C1sANAB8C30AYwBnC6IAigBWC8EAogBhC9gApgBwC9UAowCKC8sAlgC1C70AggDcC60AXwD8C6AAMgAWDKYABgAeDLQA0v8GDM0AoP/MC/EAZP9tCxgBNf8RCyQBG//VChgBD/+1CvcACv+mCrwADP+yCogAD//JClQAE//iCjAALP/9CigAUP8OCy0Aff8UC0kAsP8SC3IA1v8GC4wA+v8DC6MAIAAPC5oAPAAyC3oAWABmC1QAaQCYCzAAVQC/CwIAMADxC9f/BQAoDLP/3f9ZDJ7/sv92DIb/kP99DIb/c/9oDIT/Yv89DIn/Xf8QDJT/X//yC6f/XP/eC7j/X//UC8P/f//PC8j/uf/ZC8//CADkC9b/WQADDN3/jwAgDOX/mAA8DOL/kABnDOT/hACBDOD/fgB7DNv/hABfDN7/kgAUDN7/eACwC5n/WwBuC2v/PABlC2P/JwCJC33/",q:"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"},walk:{n:66,loop:!0,speed:3.26,ev:{},desc:"marsz",file:"006/06_01",p:"8f8xDSL//v85DWD/BAA8DZH/DQA4Db3/FAAwDd7/GQAkDfX/HQAbDQcAHgAaDRIAHQAhDRUAGwAmDRYAFgAyDRUADwAxDRcACwAoDRMAAwAaDSMA9/8rDTgA9P87DVYA7v9IDWIA6v9XDW4A5f9eDWsA4f9lDWYA3v9kDWAA3v9eDVMA3/9RDUUA4v9CDTgA4/81DSkA5/8xDR4A6/8tDRQA8P8oDQwA9v8pDQ0AAQAqDRIACQAgDRQAEwANDR4AHwAUDTsAJgAcDVMAKwAdDWAANQAoDW0APAAvDW4APwAxDWsANwAvDWEALgArDVoAIwAkDVMAEwAbDUAAAgAYDTYA9/8VDSsA7v8aDR4A6/8iDR0A4P8hDRoA0/8WDRUAyf8IDREAw//4DBQAuf8HDSkAuv8XDUIAvP8lDVEAvv80DV0Au/9ADWQAvP9GDWQAxf9IDV4A0f9HDVQA4P9FDVEA8/9ADVUABwAzDVwAIAAmDW0AIgAmDUMAIgAqDSYAHgAyDRIAGwA0DQAA",q:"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"},run:{n:22,loop:!0,speed:13.14,ev:{},desc:"bieg bez pi\u0142ki",file:"102/102_10",p:"cAARDdT7QgAwDe38IgAODdb9BwDODIH+6f+UDPT+3f+HDGj/0v+dDOn/x//cDHkAyP8jDecAyf9dDSsBwv9zDUsBv/9MDU8Bv/8IDUYBu//MDBYByf/dDAwB0v8HDTEB4P9GDZ4B5v9yDTMCAABuDXgBEABtDf8AEAA+DYwAAgDjDOr/",q:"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"},jumpShot:{n:70,loop:!1,speed:3.05,ev:{release:1.367,peak:1.333,dip:.933},desc:"rzut z wyskoku",file:"124/124_05",p:"7//UDAgA1//SDAwAxf/QDAwAu//MDAcAtP/GDP3/r/+/DOz/q/+3DNP/qP+tDLf/qP+dDJv/rP+JDIL/sf9wDHH/qf9XDGf/nP89DGH/k/8jDF7/kf8LDF7/mv/8C2P/rf/3C2//x//+C4H/6v8SDJH/HwAvDKD/WgBEDKz/iQBCDLH/swAqDLP/4QADDL3/EAHUC9T/MgGdC/n/QAFVCygALQEIC10ACAHbCpAA4gD6CsIAwABtC/AApAAvDBcBiwArDTUBewArDkgBbwADDz0BZgC4DxsBWwBMEAkBSAC8EAIBNAALEfoAHwA8Ee8ABwBPEeQA8P9EEdcA3/8XEcoA0//FEL0Ay/9PEK4AxP+2D6AAvv/7DpEAuf8fDn8AtP8tDV4Aov9ZDDIAlf/RCw0Anv+WC/P/sP+XC+n/wP/LC/P/zf8BDAEA1/8rDAkA3v9GDAYA4P9VDP3/3f9hDPP/2v9sDOj/1v98DOP/0v+QDOL/0f+nDOX/0/+/DOv/1f/VDPH/1//lDPb/2P/xDPv/2f/4DPz/2//8DPr/3/8ADfT/",q:"8x94/4H/8XuZCYP/axd4fcT3AACt9VB/EBcAAJ8LXX26+JHzuAInf7jOAAAAACF2n/CE+CL2d37vrAAAAABhYeXRJArsBN92TiIAAAAAUHum+AAAAADJf8PQT//uA+V20ykAAAAA+HhT6gAAAAAmfvAgXAGM/617GQpX/5cYNH2r9gAApfU8f4MVAAD7C5t9BvhX9DYDLH/+zAAAAABldVD1JfY3+O5+BaUAAAAACFq9z2UKcgQCduYjAAAAANx6k/gAAAAAyH9Rz9b+rgNQdiUrAAAAAIF4CeoAAAAAGX5BIowCrv9Ne7gKQ//HGel8ePUAAEj1HH/sEwAA4gvgfSf3/PX7AkN/PssAAAAAnnQj+DX3TPlGf6afAAAAAEJUDc0fC9ED1HTaJQAAAABFesn4AAAAAMt/ms2i/lcDmnUoLAAAAAAjePDpAAAAABV+2yPMAgYA13o4C7T/jRq1fIX0AAAI9QJ/OxIAADkLMX519lX3iwJSf6rJAAAAAORzhfec+jf5bH9jnwAAAAD1U8zJjAz0AjxzbCgAAAAAcnne+AAAAADMf6PLu/7jAsF0yywAAAAA53e36QAAAAALfpklRAKDAFR6iwvWAN0anHy18wAA+PTtfvkQAABhCnF+hfVS91YCQH+gyAAAAABmc2LzjvzJ+B9/W6QAAAAAW1lRxlkO9gFXcU0rAAAAAHN4AfgAAAAAv3/IyRv/XQLrc+IsAAAAAN53BekAAAAA633OJ+oAoQClebkLVwMDG4V8U/IAAM/0xX4mEAAA8gmVfprzAvaRAvp+WcgAAAAARHO06wj8PvgTfhKuAAAAAFZiScLMD5oBAW/RLQAAAACEdzT2AAAAAJ9/ZMfW/0YCxnICLQAAAADSd6XoAAAAANl9bSo2/7MAwXjgC30GqBp1fK3wAAC89JN+gQ4AALgJzX408cT0GQOafijIAAAAACxzhN+G+Gb4WHu5vgAAAAAZbs29PhCOAVNsHi8AAAAAAndA9QAAAACLfz3ELABAAitxmS0AAAAAmXd76AAAAADRffksnv1tAc53Jwx/CacZc3y17gAAo/RQfnQMAAAYCRB/6O6M890DLX7pxwAAAAANc8PR7+/9+il2/NIAAAAA0nedueAPBAG3acsuAAAAACN3gPUAAAAAkX//wFIAlgFob54uAAAAADV39ucAAAAAuH1hL1/8+gHVdmoMtwwKGUJ8VuwAAHj08311CgAAAAhRf9LsO/LiBLR9pscAAAAA7XJrx9riLwANb3ziAAAAAIx8fLUbD8YA92ZpLQAAAACrdzX2AAAAAJ9/u70GADoBf204MAAAAACRdijnAAAAAJB9GTEH/EoCHna2DMwO9RgEfErqAACM9J99ZAgAAA4Hh38h7CjzlQWrfdvGAAAAAIhyjcJ22CcEAmm65wAAAACsfQKyRA5wAHtkQCsAAAAAeHiW9gAAAACmfxi7k/4QAdprgjIAAAAAnHXd5QAAAABNfSYyyfwPArN1mgwFD3EZ5nsI6QAAF/VyfeUFAACWBrF/bO1W98UFNn4hxgAAAAArcozDbNh9AaRpUeIAAAAAgnxHr94N3v9cYpQoAAAAAGV5mvcAAAAAuH99uQn8aAG9au80AAAAAIp0JeQAAAAA7nwvMoj9eQG2dekMdA5jGfN79ecAAOn1UH3eAgAA5AbHf8/vJv2BBsV+NcYAAAAANXJRySbb0P2uba3XAAAAAHp5rK2BDnr/7WAQJgAAAAA1em/6AAAAAOB/VLk3+UoCemojNwAAAACDczXiAAAAAHt8ADKw/bMAzXUbDS0OxRgVfDbmAABd9gB9W/8AAG0Hx3/x8kUDxAcNf+LGAAAAAItyKdFX3OH7lHHEywAAAADadGSskQ+v/6hfSCQAAAAAv3ql/QAAAAD5f9C5svaPA5JqEzkAAAAAkXIZ4AAAAAD1e5wxlv2B//d1LA0yDncYInw25AAAP/aQfMX6AADKB6d/6Pa4CDQJC3/ixgAAAACMcrrZ9ts5+5t0H78AAAAAVW5Eq/sP1gCWXsQjAAAAAOZ6Bv8AAAAA/n8Uu6/0QgUha246AAAAAOJxFN4AAAAAa3sZMaf9xf0pduEMGA6QGCl8X+IAADn2I3zw9QAA+Adaf9D7ggzHCtx+dMQAAAAATXE24kHaqPuKduCzAAAAAOZm/akdEF0CYV1EJQAAAAB0etL/AAAAAP9/LL0y83MHJ2z4OgAAAACbcUbcAAAAAOl6/i8X/t37knaiDJcNiRg/fK7gAACw9sF7JfIAAEoI+X5fAVoOLwyZfu6+AAAAADluCOr92Cv82XcorAAAAAC3YECpcxB0A5pceCgAAAAAbnmJ/wAAAAD/f6/A3PGyCeltaToAAAAA5HG02gAAAABxerIu5P5Y+gl3yAvcDEEYdnx/3wAA+/Z5e8fvAADOCKl+dga2DaAMd35+twAAAAB6acvwSNnS+/p4fKcAAAAAdVx5qeoPRQTeXAosAAAAAC54Yf4AAAAA/H89xZbwfwsTcKE4AAAAAMlyoNkAAAAAHHrGLOb/c/m7d+EKHAymF7x8Et8AAO/2W3s77gAADQlvfhEKbAkSDK1+zq8AAAAAwmNo9svaMPv/eROlAAAAABZaaasfDhwF4V7dLgAAAAAcdxr8AAAAAPB/p8rZ74QMinKZNgAAAADEc5LZAAAAABd67yrOAED5ZHjlCYcLYxYbfdbeAACc9kV7Mu0AAD8JRX4fC2IB/goIf4SpAAAAAFxen/rT3ez6IXuIowAAAACAWD+uIgxfBZZh3S8AAAAAtnar+gAAAADjfzbObPBtDDh0hDcAAAAAVXNj3QAAAAA6e2ApAwGU+fN4IQkwC/sUcH153gAA5/UdeyvsAAB0CRl+Igib9uoIFH8MpgAAAAAPW9r8TeOp+pV8BqMAAAAA+FeksWoKNQWJZD8vAAAAAPV24vkAAAAA2n+VzcjxGAtCdBk+AAAAAO1vL+cAAAAAkX3gJ/8AFPuGea0ILAo4E9Z99t0AAB716Hr26gAAhQnlfSgBfepMBgN+nqUAAAAAolr5/KnrK/ozfhSjAAAAAAZYVrXrCPYDgWdiLgAAAABMdx35AAAAANB/8MhB8+MHknLeRwAAAADqaXb1AAAAAJB/hyaEAeX8A3ouCB8IWBFKfvDcAACY9JJ6JuoAAMMJvX2x92rfkgRqe12nAAAAAFZcwPo49j/6Yn+9owAAAAC4WPm3lwdsAoJpMy8AAAAA+nb19wAAAAC+f9nCZfVmBNtvGFAAAAAA12PS9QAAAACXf80kIAIJ/o96tgdsBfcPpX4R3AAARfRKepHpAACGCpN93u0s1/wD4neiqgAAAABeX+D10AJA+m9/tqUAAAAAulqOucgGsQGjanUyAAAAAKJ1A/UAAAAAhn/evIf4vQG1bElUAAAAAFRgPfEAAAAAJH+ZIg8Cif82e0IHRQK8DQh/kdsAAFr0JnqJ6QAAhAt7fZzm9dmmAoR3FK4AAAAAWWLG7RgMUPr8feOoAAAAAMddFbteBvAAq2vKNgAAAACtcxrxAAAAACB/CLgz/dn9yWkyUwAAAABFYXztAAAAAKZ+PR88AewAHnw4BwkAtwtBf/TbAAC98zR6r+kAAIQLgn324MDgIgQceHauAAAAAKpiW+XeDuH5KHxTqQAAAAAvXsO9Sga6AFdtSzsAAAAAb3Gs7AAAAACHfsm2cASc+KJoa0wAAAAArmaN7AAAAACDfuoaz/92ASB9Jwc0/+QKVH+F3QAApfKKeizqAAD1CqV9Pddw4MIKqXRWrgAAAACPYjncuBFo9SZ5yacAAAAAvlxywcwGAQJyb/Y/AAAAAN5uwecAAAAArn2PuXMOJPMbaU1DAAAAAOBsAvAAAAAA/n7SFev+7wAdftYGdP6mClx/neAAACjyUHt76wAAAwvcfY/KseFREfJu664AAAAACmO3z3QR2fBEdFamAAAAAFhbyMVhBq8Et3HyRAAAAADXa7biAAAAAJp83L5pF0bvXGq/PgAAAACQb6bzAAAAAGZ/mxD3ANP+6H7PBQ38CQtTf0HlAAAw8mh89+wAAOIKG36TvErjaRdMZg6wAAAAAPZjmsGADvTsKm2/pAAAAADBWTTKCAPACMZzPEkAAAAA+mja3QAAAABbe+zDLRnm7wBt7EIAAAAAHG3F7gAAAADVfgQMBAN3/Fl/uATZ+Z8LO3+u6AAAnvEIfaXuAACdCl5+MK9+5mIb71vbsgAAAAAjZnq0TQpO6A9kIKQAAAAAHlmIzwn/cg2ydZxKAAAAAAFovNkAAAAAJHrXxyYUSfW7cGpIAAAAAItpKekAAAAA8X2FCUMCTfyRf10Dsfm2CW1/Q+kAABLxEn2t8AAAwgqfflak4OkZH8VQprgAAAAARGpdqQ4GAeTCWeikAAAAAOtZmNZk/S8QAHiSRgAAAADJasfYAAAAANd5Is34EDL5BnR2SAAAAACDaTXmAAAAAF99iAfgAeb8uX8wAib5pgeRf53pAABj8A19mvIAAOIK1H5anRzssCIVRyrAAAAAAPFulKGRAqjgfVDTpgAAAADSWzvgZfsXEbl6hjwAAAAAyXAF3QAAAAAge23V5A3/+s132kIAAAAAJm0y5wAAAACSfR8FLAPr/NF//gDO9lQGgX+B6wAAEvBWffDzAABJC+1+dJkj7VklKUDixgAAAACMclqdbADV3oFKQagAAAAAMF3Y63T3tRHcfFstAAAAALF3/ukAAAAAF34q4IUHMPywe3Y4AAAAAN9yXe4AAAAAxn5CArEEIv3cf8b/LfT2BFp/oe4AAJ7vwH279AAA0QvzfuaWVO3dJZ875ssAAAAA6XR6mwv/I96gR6yoAAAAAJRdUvaI83ER0X1QHQAAAACYfK0HAAAAAMR/iet/BIP8OX7VKgAAAACeeEwAAAAAAP9/BADtBHn94H+M/onyZQM7f/bwAADC7u99e/YAAM0MAH/vlG7t8iX+NxnPAAAAAEl2/pn2/a/dP0U1qQAAAAATXvb5SPSeD1t+pxYAAAAA+n07HQAAAACdfHTziQjo/A5/ux4AAAAAQXw2FwAAAADgfX8AQwSh/OF/a/3C8VUDIn/m8AAA7+3QfUb3AAB5Dfx+zpEx7uAl4jEp1AAAAABBeMWWl/wM3dg/8qsAAAAAiGCc9lH5jA6lfkwaAAAAAER9FB4AAAAAaXx/82UKzv70fsYcAAAAALh8lh0AAAAAiHzuAhYD1/vcfw/9+PHVAyJ/FO8AAFftfn0Z9gAA2A3cfiOOJO+tJEsqzNoAAAAAeHp5kif7yts/NymxAAAAANVkgfJt+yINhX7GHQAAAAB8fPEdAAAAAHJ8Uu+SBvQAu35uIAAAAADSe/keAAAAADF8jAPWAfL61X9R/bDyJwQ1f5LuAADN7Fd9l/UAAH8Ov37fjPnu6iRrJpDeAAAAAI1704/5+nzZ3S+AuQAAAADVaprxzPwvDI9+4B8AAAAA93vGGgAAAAAqfSHu7gN5A6J+OyIAAAAAVXsSHQAAAACnfJMCcAEJ+tN/TP3E8k0ENX9c7wAADOxVfYP1AADQDrR+wY2i7scmDif53gAAAACpew2OXvzQ1xMqCccAAAAAn3KU8k7+8Au4ftogAAAAALV73BQAAAAASX5W75QDygW5frUhAAAAAHp7/BgAAAAAiX2GAfABTPnMfxf9bfIfAzR/GPAAAHvsf33l9QAAWg+rfiKPI+5YKDEp8d0AAAAAYnvRi5/9hthVJMzYAAAAANh5pfOI/uYL1X5MIQAAAACXe2EOAAAAADB/nvDoA1MHzH7zIAAAAACve5gUAAAAAFR+zQDJApD4v3/x/I3yfwE+f/rwAAAX7bJ9F/UAAEMPnX7UkJHtcipkK4vcAAAAAP16/Ii5/ZXdEyDM5gAAAAB+fUH0h/5GDNt+0yEAAAAAcnvxCgAAAACHf7nxswNHCOB+nyAAAAAAxXtJEQAAAADTfiEAuANr+Lh/6PyP8i3/QH/68QAAMe75fQ70AADbDpJ+LJPw7OUtfi0X2wAAAACPej6GbfzX5jYeXewAAAAAe34d9Zn+fgzpfgsiAAAAAGN7oQoAAAAAjn/J8g4EWgj5fhQhAAAAAKZ7pA8AAAAACX+v/6AE4veofwP9M/IO/jN/oPIAAPPuJn7c8gAAxQ52fpOV3O0eMhIvNdoAAAAASnophnv83ObmHdXsAAAAAI1+6vUk/kQN5X5iIgAAAABLey8LAAAAAIJ/lPNUBI0ICH/NIQAAAAB0e5kPAAAAAAt/Uf9EBaP2i380/RryjP4zf0/zAADR7jN+NfEAACQOWX5UmJnwZzdBMMbYAAAAANZ5x4eF/L/gqR5+6wAAAABYfon28v3EDsZ+dSMAAAAA/XrLCwAAAAB0f3P0zgMYCRh/MSIAAAAAWHspEAAAAAD5fv/+ewWV9XN/df0r8kT/OH+b8wAAve44fizwAABoDU5+Zptk9OY8LzEo1wAAAABOeXyJSfsM3PgfvOkAAAAAC35b9w7+6w+xfpUkAAAAAKh6og0AAAAARX9M9fYC/ggyf1kiAAAAAE17AREAAAAA3X65/iQF5fRnf7n9o/Lx/0d/o/MAAIjuMn7J7gAA9QwrfoSfJPl7Q7sxO9YAAAAA/Xjkigf6hNjDIOzoAAAAAOZ9l/hM/pMQsX7pJAAAAACPev4QAAAAAN1+BvbQAk8ITn99IgAAAABDe24RAAAAAM5+UP6EBET0Xn8v/lPzpwBaf+nzAACp7Rl+yuwAAM0M5n2IpI/+7Ul+Mt3VAAAAANx4pos7+CXXaSH06AAAAADnfWn6//37ELp+EiQAAAAAz3rwFAAAAABGfvP2OAN0B2t/kSIAAAAAPXtvEQAAAADOfvL91QPa81h/tP7P808BZ3/z8wAAQ+0LfvfqAAACDK99lKrKBNFP4zNV1AAAAABReFqNMvYd1OEiC+gAAAAAvH2L/AL90xDOfkkiAAAAAFF7nxYAAAAA+33D9xEERwaDf+kiAAAAACV7ZxIAAAAAq37h/W8DffNSf1L/H/QhAm1/3PMAABLtAX7y6AAAtwpyffSx0gtIVag1QtEAAAAAKHfWj1f01M+uJKTmAAAAAHV9+P2V+04Q3H5TIQAAAACVexITAAAAAJF+/PfOBPUEj38SJAAAAADPejMTAAAAAIx+mP69A9PyQX9hAG/0NgNuf2fzAABB7f19oeUAAH4J5Hy2t0kTlFfRN4rOAAAAAA52pZG38efMRyXG5QAAAABIfUT8mP0HEch+/SYAAAAA6nlr/AAAAADyf2D3pQTlA5B/3ScAAAAAoXlXBAAAAADsf/wAvAT28j1/VAGo87sDVn938gAA8u3+fRTgAADmB7N7SrsYHW5VTztBywAAAACfdCuVA+6GyJsnPt8AAAAAvHvg9FwB7BIYfk0wAAAAAIh2tOYAAAAAeX1E9OICPwNif1EuAAAAAFJ3Fu0AAAAAl345AucEV/NBfxcD4PSBAXd/YvEAAHLvFH7y3AAAAQfnequ+IijQTbNCXMIAAAAALXDan27mmcClMVnNAAAAAIx1Qe/QAmAUOH3DNgAAAACwc93bAAAAAMp6UPCq/iUE9X4ANAAAAAD1dOnfAAAAAOl7IQL7Am/zU3/7BML3AgCif6HwAABz7/1959oAADYHSnoYyUU0HkInT864AAAAAF5qVa+o3dy9vUHMtQAAAABLaBXtDAIGFdF81DoAAAAArXHk2gAAAACAejbtWP+PBXx+ijgAAAAA1XL32wAAAADSerEBsgCt82N/uwVz+hH/vn+R8AAAme8Afi/aAAAMBxR6RNh0PVcyKVxOtwAAAABZaYfCDtgRwrFUQqUAAAAARVof7vgA1xQDfYQ6AAAAANZxp9sAAAAAunr+64UAWAZDfrw5AAAAADxycNwAAAAA9XqrAcL/OvRxf/oE4fsD/tF/BvEAAC3wIX5Q2gAAcAcZeivnyEEiIwVl57wAAAAAAG1O1cjXrMsEZXygAAAAADVVsvDf/zEUd30gNgAAAAD9c5HeAAAAAI17h+2z/0EGgH5UNgAAAADlcxjeAAAAAGx70wFO/0n0cn8DBPr8Ff7ifw7xAADT7xZ+7doAAHkIN3qo9fE/rBfUa9TGAAAAAIVyiOHD2vrWSm+LogAAAAB1VxXzYP+UFKt9IDEAAAAAMnZB4QAAAABAfDjvm/5xBrh+VjIAAAAAr3Wp3wAAAADYe+kBIf+O9Hd/owNa/YP+6X/z8AAApO8NfgnbAAA2CER6fv8sPSUNqW9w0QAAAAA6d23lkttv4I5z3akAAAAArV4K9d7+0xTPfbMsAAAAAPB3nuMAAAAAz3xx8H38Fgbafm8vAAAAAOJ2E+AAAAAA83vYAgX/zPR4f6UD/P2f/+5/AfAAAK3v8H212gAAmQc1eugC6z3mA+tvGNoAAAAAQXpi4lXaN+Mlc+ayAAAAACtmh/WZ/ecU0n1+KQAAAAAWeazlAAAAAEJ9JvBB+tAFv36hLQAAAACWd7PgAAAAABx8hATL/mX1eH+sA9b/oAHvf77uAADs7qx9O9oAAMYFKXpnAw48Ef3ycCTfAAAAALV7Ntw12Kvg+G8NtgAAAAB5aLT0yPzHFMB9SycAAAAA0Xk+5wAAAACUfRbvRPhyBYV+1isAAAAAQXh84wAAAADIfGsG1P6b9nx/fAPOAToD5X+m7QAA9e1ifezZAAACBCN6tQInNy36VHOS4AAAAAAUfLHTW9Ti3YtqnbUAAAAAKWhD81z8JBS1fX8lAAAAAGF6wugAAAAA3n2K7X72twQ2fpcqAAAAALR49eUAAAAAUn0yCP3+L/dtfxwDiAJPBdN/b+wAAAPuNX0L2gAAjQMwehkCSTLa+pN1/N4AAAAAqnuEyJLRPdxZY221AAAAAAdomPH9+xUUhn1zJAAAAACyeizqAAAAAB9+letQ9/0E9n30KQAAAADteDrnAAAAAJN9VwkLABz4aX+yAv0BXQe+f8frAACU7i59wNoAAIYDaHqkAf8ve/2edpzcAAAAAAF7a71T0YDadltTuAAAAAAMal3wrfteE3p9fSMAAAAA+nrY6wAAAABmfsjqSPjUBOV9CSkAAAAAPXmO5wAAAACkfdwJOQI7+Wt/ZgKjAHIJn3916wAAEe8yfQbcAADtA8Z6iwCALdcAoneJ2gAAAABkeg20wtEb2XNTdr0AAAAAV22073D7aBKIfTIiAAAAAFh7De4AAAAAu34p61T4LgT8fZMnAAAAALl5xecAAAAArn0iCswDMPpofwACRwCoC3N/iesAADXvO31l3QAAaQQnexr/3yoIBIh4QdgAAAAAq3mGrPXR7NjxS/zDAAAAAA5xbe/f+7YRnH3tIAAAAACwe/HwAAAAABt/Huz193oDI36QJQAAAABcekToAAAAAMd9WgpPBHD7bH+OAbAAJA1Pf+7rAACQ71d9vd4AAL4Egnvc/fkpAAeyeJzVAAAAAMZ4lqa/0dvayEUOywAAAACIdKnvTvzBEMl9mh8AAAAACXzY8wAAAABrfxHtAPhrAlB+gSMAAAAA+Xr+6AAAAADpfZMKHQS5/HN/OwHxAEsOMH9T7AAA6u9zfaPgAACxBfd7U/2dKb0Jn3hR0wAAAADxd/Khr9DN30ZBONEAAAAAJHcJ8Of82Q/3fV4eAAAAAFd8nvYAAAAAp3+67ZX4VwF2fs4hAAAAAHR7rukAAAAACX7gCo4Dif12fwoB/gC3DwV/l+wAAOjvfX3x4gAAdAdufFv9TSkWDIR4OdEAAAAAJXdAn7TOUOa2PvLVAAAAAOR4JPBY/X0PCX6hHQAAAACFfPr4AAAAAM5/LO5y+dAAlH48IAAAAADfe43qAAAAADB+LAvZAi/+dn8MASgB4hDeftjsAADc74V9K+UAACwJ0Xxw/Ucp/A1SeCTPAAAAAE52+53byp3uZzw53QAAAAAue03wP/1JDxR+FR0AAAAApnzZ+gAAAADkf1Puh/qIAKZ+Fh8AAAAAKnw86wAAAABNfokLrQHL/nV/ZQE2AVkSqX707AAADe9ufUPnAAD3Chp9Pf7fKP4OWnjTzAAAAABSdQugi8Yv9Uw9VOMAAAAAvnyD8Gj9Fw8hfqAcAAAAAMF8U/wAAAAA8X8B7sf7XgCnfoweAAAAAEx8ousAAAAAXX40DG3/rf9pf+MBbgEQE4x+Hu0AAI3uY33n6AAAIgxPfcf/hCfUD7Z4a8oAAAAAPnT7p6rHKvPISBXcAAAAANp6kPBM/nwOOX5eHAAAAADQfGr9AAAAAPh/wey0/Or/gH65HgAAAABBfB/sAAAAAHF++gzU+/MARH/BApIBSRN/fkHtAABN7l99puoAAPMMiX3jAWMkgw+3ebrHAAAAAPZyRrGHz2zwI1cx1gAAAAD6eNbwif9XDWR+AxwAAAAA5XxL/gAAAAD8f3fqiv0Z/yV+4B8AAAAA93uO7AAAAACDfg=="},layup:{n:76,loop:!1,speed:8.76,ev:{release:1.533,peak:1.533,dip:1.033},desc:"lay-up",file:"124/124_06",p:"7/9EDDv/IAAqDEn/UgAQDFL/gADwC1j/mgDLC17/kQCmC2H/YwCAC2P/FABZC2b/s/8xC3D/Uv8LC4b/D//qCqb/9P7fCsj//v7gCuj/HP/lCgYAR//qChYAev/qChcArf/kCgUA3P/UCuL/CgC8Crb/QgCgCor/kACZCnX/+AC4CpD/dQHkCt7/+AEOC1MAZgI2C9sAqgJIC1sBwQJIC8gBrwIeCyICZgLbCmQC6wGXCokCYQFsCqYCzwBfCsQCKwBoCuYCrP/WCuwCTv+pC9sC//7GDLYCuP77DX8Ch/4hDwcCbf4qEGUBZ/4aEe8AbP4DEq0AbP7REo8Aaf57E5oAZ/4FFLgAZf5rFMsAYf6qFMgAXP7AFKkAWf6rFGMAYf5sFPf/e/4FFHX/pP54E+7+z/7LEpb+5v7/EZv+5v4TEeH+0/4JEDr/tv7dDn//mP6JDZj/ff47DHL/ef5PCyP/pv6zCsP+A/9+Cnz+Zv+KCkj+uP/ECjD+8v8aCzL+GgBzC0b+NgC8C2b+RQD5C43+RQAqDLH+MABNDOH+KwBkDAn/XQBrDBH/qABiDAP//ABKDOX+XgEmDLz+ygEFDI/+LgL1C2j+",q:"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"},slide:{n:35,loop:!0,speed:7.61,ev:{},desc:"krok obronny w bok",file:"102/102_27",p:"EAFsCxYAAgEaC9n/9ADUCrb/6gCgCrb/3wB0Csr/1gBbCuP/zwBlCvb/xgCEChQArgDBCi8AgAAaCzwAPQBkCygA6P+nC///n//fC9L/a//xC6r/Sv/oC5b/P//RC4n/WP+dC4f/kf82C5r/yv/wCrT/6P+vCtL/CgBlCuL/FwBNCuz/FgA+Cvr/+/9nCg4AvP+mCicAeP/xCisAQP85Cx8AA/99CxcA0P6jCxwAkf6nCycAU/6RCzkAp/57C0oAD/8/CzUAef8DCxIAEADECu3/",q:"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"},spin:{n:44,loop:!1,speed:8.9,ev:{},desc:"piruet z pi\u0142k\u0105",file:"102/102_11",p:"vfvkDKf+PvzKDJz++/zrDL/+l/0YDRH/Jf5ODYz/wf6pDSkAXv/xDcsAAgAXDnoBrAAgDh0ChAEEDqQCdQLeDfYC6wObDZMD6gSDDXYDfgU3DdcCrQULDdsBhgX9DKYADAXzDGj/WwQIDVX+igNMDYz9mwKTDRL9sAHkDdz85QBDDub8PQCkDh/9uv/cDnX9VP/iDtT9Cf+6Dir+3v54Dn3+xP5HDsn+v/5SDhj/wP52Dmj/yf6lDr7/5P7DDgQA+v6xDi0AG/94Dk4AXf8mDlwAmv8RDnEA0/8DDnMADAAyDo4AQwBhDrsAegCYDhQBtADTDqcBAQH2DlwCVQH9Dh8DtgHbDtYD",q:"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"},pass:{n:35,loop:!1,speed:.18,ev:{release:.567},desc:"podanie obur\u0105cz sprzed klatki",file:"015/15_12",p:"/v/wDPr////xDPv/AQDwDP7/AQDsDAIABgDkDAcACADYDA4ACADLDBMACgDCDBwABgDCDCYAAwDODCoA///jDCoA/v/zDB0AAAD8DAIAAwD/DOD///8CDcb//v8CDbf///8DDbf///8HDcP///8JDdP/+/8HDd7/+v8EDef/+f//DO//+P/7DPf/9//4DAAA9v/3DAcA9//1DBAA9f/xDBUA9//sDCAA9f/mDCAA/f/iDCgAAADfDCEA///hDBoABADkDBsACQDoDBIADADtDA8A",q:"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"}}};var hr=ha.bones.length;function Fu(i,e){let t=atob(i),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let s=new Int16Array(n.buffer),r=new Float32Array(s.length);for(let a=0;a<s.length;a++)r[a]=s[a]/e;return r}var Bn={};for(let[i,e]of Object.entries(ha.clips))Bn[i]={name:i,n:e.n,loop:e.loop,speed:e.speed,ev:e.ev,dur:e.n/ha.fps,p:Fu(e.p,1e3),q:Fu(e.q,32767)};var Ou=new Yt,zu=new Yt;function lc(){return{q:Array.from({length:hr},()=>new Yt),p:new R(0,3.3,0)}}function ps(i,e,t){let n=e*ha.fps,s,r,a;i.loop?(n=(n%i.n+i.n)%i.n,s=Math.floor(n),r=(s+1)%i.n,a=n-s):(n=Math.max(0,Math.min(i.n-1,n)),s=Math.floor(n),r=Math.min(i.n-1,s+1),a=n-s);for(let A=0;A<hr;A++)Ou.fromArray(i.q,(s*hr+A)*4),zu.fromArray(i.q,(r*hr+A)*4),t.q[A].slerpQuaternions(Ou,zu,a);let o=i.p;return t.p.set(o[s*3]+(o[r*3]-o[s*3])*a,o[s*3+1]+(o[r*3+1]-o[s*3+1])*a,o[s*3+2]+(o[r*3+2]-o[s*3+2])*a),t}function Hu(i,e,t){if(t<=0)return i;for(let n=0;n<hr;n++)i.q[n].slerp(e.q[n],Math.min(1,t));return i.p.lerp(e.p,Math.min(1,t)),i}var Yg=i=>[i.pelvis,i.spine,i.neck,i.head,i.arms.L.sh,i.arms.L.el,i.arms.R.sh,i.arms.R.el,i.legs.L.hp,i.legs.L.kn,i.legs.L.an,i.legs.R.hp,i.legs.R.kn,i.legs.R.an];function xi(i,e,t,n,s){if(t<=0&&!(n>0)&&!(s>0))return;let r=i._mb||(i._mb=Yg(i)),a=s!=null?s:t;for(let o=0;o<hr;o++){let A=o>=4&&o<=7&&n!=null?n:o===0||o>=8?a:t;A>0&&r[o].quaternion.slerp(e.q[o],Math.min(1,A))}a>0&&i.pelvis.position.lerp(e.p,Math.min(1,a))}var gs={time:{value:0},cheer:{value:0},home:{value:1}},EA=new Je,qi=new Yt,Yi=new R,Ji=new R,hc=new R(0,1,0),bA=new Ue;function ua(i,e,t,n,s,r,a,o){return qi.setFromAxisAngle(new R(1,0,0),s||0),Yi.set(r||1,a||1,o||1),Ji.set(e,t,n),i.applyMatrix4(EA.compose(Ji,qi,Yi))}var CA=(i,e,t,n,s,r,a)=>ua(new bt(i,e,t),n,s,r,a),ku=i=>(i.deleteAttribute("uv"),i),Jg=i=>cr(i.map(ku)),Ln=(i,e,t)=>new R(i,e,t);function Mn(i,e,t){ku(i);let n=i.attributes.position.count,s=new Float32Array(n*2);for(let r=0;r<n;r++)s[r*2]=e,s[r*2+1]=t;return i.setAttribute("aPart",new Xe(s,2)),i}function ms(i,e,t,n,s,r){let a=new R().subVectors(e,i),o=a.length(),A=new Hn(n,t,o,s,1,!r);return qi.setFromUnitVectors(hc,a.normalize()),Ji.addVectors(i,e).multiplyScalar(.5),Yi.set(1,1,1),A.applyMatrix4(EA.compose(Ji,qi,Yi))}var Zg=(i,e)=>new Hr(i.map(([t,n])=>new qe(t,n)),e);function cc(i,e,t,n,s,r){let a=CA(i,e,t,n,s,r),o=Array.from(a.index.array);return a.clearGroups(),a.setIndex([...o.slice(0,18),...o.slice(24,30)]),a}function Kg(i){let e=[];if(i===2)return e.push(Mn(cc(.85,1.4,.55,0,2.3,-.05),0,0),Mn(new Rn(.31,5,3).translate(0,3.3,0),1,0),Mn(cc(.8,.35,1,0,1.62,.4),3,2),Mn(cc(.7,1.3,.3,0,.9,.95),3,3)),cr(e);let t=i===0,n=t?7:6,s=t?6:5;e.push(Mn(ua(Zg(t?[[.05,0],[.35,.04],[.385,.5],[.45,1.12],[.37,1.32],[.13,1.39]]:[[.05,0],[.36,.05],[.41,.62],[.45,1.12],[.3,1.36]],n),0,1.64,-.06,-.07,1,1,.62),0,0)),e.push(Mn(ua(new Rn(.29,n,5),0,3.38,-.02,0,1,1.12,1),1,0)),e.push(Mn(ua(new Rn(.305,n,2,0,Math.PI*2,0,Math.PI*.42),0,3.41,-.05,0,1,1.12,1),2,0)),t&&e.push(Mn(ms(Ln(0,2.94,-.08),Ln(0,3.2,-.05),.12,.11,6,!1),1,0));for(let r of[1,-1])t?(e.push(Mn(ms(Ln(r*.5,2.9,-.04),Ln(r*.54,2.5,-.02),.115,.105,s,!1),0,1)),e.push(Mn(ms(Ln(r*.54,2.52,-.02),Ln(r*.56,1.98,0),.1,.09,s,!1),5,1)),e.push(Mn(ua(new Rn(.1,5,2),r*.47,1.95,.88,0,.75,.55,1.2),1,1))):e.push(Mn(ms(Ln(r*.52,2.9,-.03),Ln(r*.56,1.98,0),.11,.09,s,!1),5,1)),e.push(Mn(ms(Ln(r*.56,1.98,-.06),Ln(r*.48,1.96,.8),.085,.07,s,!1),5,1)),e.push(Mn(ms(Ln(r*.21,1.68,-.05),Ln(r*.22,1.68,1),.16,.14,s,!1),3,2)),e.push(Mn(ms(Ln(r*.22,1.84,1),Ln(r*.22,t?.16:.08,1.04),.125,.1,s,t),3,3)),t&&e.push(Mn(CA(.22,.16,.46,r*.22,.08,1.12),4,3));return cr(e)}var jg=()=>Jg([CA(1.5,.22,1.2,0,1.42,-.12),CA(1.5,1.25,.16,0,2.12,-.8)]);function $g(i){let e=new rs({color:"#ffffff"});return e.onBeforeCompile=t=>{t.uniforms.uTime=gs.time,t.uniforms.uCheer=gs.cheer,t.uniforms.uHome=gs.home,t.uniforms.uSelf={value:i},t.vertexShader=`attribute vec2 aPart;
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
 totalEmissiveRadiance += diffuseColor.rgb * uSelf;`)},e}function xs(i,e){let t=new tn,n=e.self||[.72,.62,.48],s=r=>r-Math.floor(r);for(let r of[0,1,2]){let a=i.filter(u=>u.d===r);if(!a.length)continue;let o=Kg(r),A=a.length,l=[0,1,2,3].map(()=>new Float32Array(A*4)),c=new Ci(o,$g(n[r]),A);a.forEach((u,h)=>{let f=u.sc||1,p=.93+.16*s(u.ph*5.31),x=.95+.1*s(u.ph*3.17);qi.setFromAxisAngle(hc,u.yaw),Ji.set(u.x,u.y,u.z),Yi.set(f*p,f*x,f*p),c.setMatrixAt(h,EA.compose(Ji,qi,Yi));let m=(d,v,D)=>{bA.set(v).multiplyScalar(u.k),d[h*4]=bA.r,d[h*4+1]=bA.g,d[h*4+2]=bA.b,d[h*4+3]=D};m(l[0],u.shirt,u.ph),m(l[1],u.skin,u.fan),m(l[2],u.hair,(u.sleeve?1:0)+(u.bald?2:0)),m(l[3],u.pants,u.k)}),l.forEach((u,h)=>o.setAttribute("c"+h,new zi(u,4))),c.frustumCulled=!1,c.castShadow=!!e.shadow&&r===0,c.receiveShadow=!1,t.add(c)}if(e.chairs){let r=e.chairs,a=jg(),o=new rs({color:e.chairCol||"#1a2030"}),A=new Ci(a,o,r.length);r.forEach((l,c)=>{qi.setFromAxisAngle(hc,l.yaw),Ji.set(l.x,l.y,l.z),Yi.set(1,1,1),A.setMatrixAt(c,EA.compose(Ji,qi,Yi))}),A.frustumCulled=!1,t.add(A)}return t}function uc(i,e,t){let n=[],o=[[i-t,e-t,0],[-(i-t),e-t,Math.PI/2],[-(i-t),-(e-t),Math.PI],[i-t,-(e-t),Math.PI*1.5]];for(let[A,l,c]of o)for(let u=0;u<=24;u++){let h=c+Math.PI/2*u/24;n.push([47+A+t*Math.cos(h),25+l+t*Math.sin(h),h])}return n.push(n[0]),n}function ex(i,e,t){let n=[],s=t;for(let r=1;r<i.length;r++){let[a,o]=i[r-1],[A,l]=i[r],c=Math.hypot(A-a,l-o);if(!(c<1e-6)){for(;s<=c;){let u=s/c,h=a+(A-a)*u,f=o+(l-o)*u,p=-(l-o)/c,x=(A-a)/c;p*(47-h)+x*(25-f)<0&&(p=-p,x=-x),n.push({x:h,z:f,nx:p,nz:x}),s+=e}s-=c}}return n}function tx(i){let e=Math.abs(i.x-47),t=Math.abs(i.z-25);return e<54&&t>30?e%22<1.7:t<32&&e>52?t%22<1.7:(Math.atan2(i.z-25,i.x-47)*60%24+24)%24<1.7}function fc(i,e,t){let n=[],s=[],r=[],{hw:a,hd:o,rad:A,depth:l,y0:c,y1:u,rows:h,sp:f,occ:p,detail:x,k0:m,k1:d}=i,v=l/h,D=(u-c)/h;for(let b=0;b<h;b++){let E=c+b*D,M=b*v,g=uc(a+M+1.15,o+M+1.15,A+M+1.15),w=b/Math.max(1,h-1),I=m+(d-m)*w,C=p[0]+(p[1]-p[0])*w;for(let O of ex(g,f,b%2*f*.5)){if(tx(O))continue;let k=Math.atan2(O.nx,O.nz);i.chairs&&b<i.chairs&&s.push({x:O.x,y:E,z:O.z,yaw:k}),!(e()>C)&&n.push(vs(O.x,E,O.z,k+(e()-.5)*.3,b<x[0]?0:b<x[1]?1:2,I,e,t))}r.push([a+M,o+M,A+M,E,E+D,v])}return{seats:n,chairs:s,steps:r}}function vs(i,e,t,n,s,r,a,o){let A=a()<o.awayShare,l=A?o.away[Math.floor(a()*o.away.length)]:a()<.42?o.home[Math.floor(a()*o.home.length)]:o.mix[Math.floor(a()*o.mix.length)];return{x:i,y:e,z:t,yaw:n,d:s,k:r,ph:a(),fan:A?0:1,shirt:l,skin:o.skin[Math.floor(a()*o.skin.length)],hair:o.hair[Math.floor(a()*o.hair.length)],pants:o.pants[Math.floor(a()*o.pants.length)],sleeve:a()<.45,bald:a()<.12}}function dc(i,e){let t=[],n=[];for(let[a,o,A,l,c,u]of i){let h=uc(a,o,A),f=uc(a+u,o+u,A+u),p=Math.min(h.length,f.length),x=t.length/3;for(let m=0;m<p;m++)t.push(h[m][0],l,h[m][1],f[m][0],l,f[m][1],f[m][0],c,f[m][1]);for(let m=0;m<p-1;m++){let d=x+m*3,v=d+3;n.push(d,d+1,v,d+1,v+1,v,d+1,d+2,v+1,d+2,v+2,v+1)}}let s=new wt;s.setAttribute("position",new Xe(t,3)),s.setIndex(n),s.computeVertexNormals();let r=new rs({color:e,side:ln});return r.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.35;`)},new Fe(s,r)}function fr(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function nx(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function dr(i,e){let t=new Dn(i);return t.colorSpace=Ut,e&&(t.wrapS=Os),t.anisotropy=8,t}function Gu(i,e){let[s,r]=fr(2048,96),a=r.createLinearGradient(0,0,2048,0);a.addColorStop(0,i[0]),a.addColorStop(.5,i[1]),a.addColorStop(1,i[0]),r.fillStyle=a,r.fillRect(0,0,2048,96),r.fillStyle="rgba(0,0,0,0.28)",r.fillRect(0,0,2048,7),r.fillRect(0,89,2048,7),r.font="900 54px Figtree, Arial Black, Arial, sans-serif",r.textBaseline="middle",r.fillStyle="#ffffff";let o=30,A=0;for(;o<2048;){let l=e[A%e.length];r.fillText(l,o,96/2+2),o+=r.measureText(l).width+70,r.fillText("\u2022",o-46,96/2),A++}return dr(s,!0)}function ix(){let[i,e]=fr(8,64),t=e.createLinearGradient(0,0,0,64);return t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.5,"rgba(255,255,255,1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,8,64),dr(i,!1)}function gc(i,e,t,n){let s=[],o=[[i-t,e-t,0],[-(i-t),e-t,Math.PI/2],[-(i-t),-(e-t),Math.PI],[i-t,-(e-t),Math.PI*1.5]];for(let[A,l,c]of o)for(let u=0;u<=n;u++){let h=c+Math.PI/2*u/n;s.push([47+A+t*Math.cos(h),25+l+t*Math.sin(h)])}return s.push(s[0]),s}function sx(i,e,t,n,s,r,a){let o=gc(i,e,t,a),A=gc(i+n,e+n,t+n,a),l=[],c=[],u=[],h=0;for(let p=0;p<o.length;p++)if(p&&(h+=Math.hypot(o[p][0]-o[p-1][0],o[p][1]-o[p-1][1])),l.push(o[p][0],s,o[p][1],A[p][0],r,A[p][1]),c.push(h/90,0,h/90,1),p){let x=2*(p-1);u.push(x,x+1,x+2,x+1,x+3,x+2)}let f=new wt;return f.setAttribute("position",new Xe(l,3)),f.setAttribute("uv",new Xe(c,2)),f.setIndex(u),f}function rx(i,e){let[s,r]=fr(1024,256);r.fillStyle="#0b0f18",r.fillRect(0,0,1024,256);let a=[...i.home,...i.home,...i.mix,...i.mix];for(let o=0;o<18;o++)for(let A=0;A<120;A++){if(e()<.2)continue;let l=(A+o%2*.5)/120*1024,c=256-(o+.5)/18*256;r.fillStyle=a[Math.floor(e()*a.length)],r.fillRect(l-2.5,c-4,5,7),r.fillStyle=i.skin[Math.floor(e()*i.skin.length)],r.fillRect(l-1.6,c-8,3.2,3.5)}return dr(s,!0)}function pc(i,e,t,n,s,r){let a=gc(i,e,t,r),o=[],A=[],l=[],c=0;for(let h=0;h<a.length;h++)if(h&&(c+=Math.hypot(a[h][0]-a[h-1][0],a[h][1]-a[h-1][1])),o.push(a[h][0],n,a[h][1],a[h][0],s,a[h][1]),A.push(c/60,0,c/60,1),h){let f=2*(h-1);l.push(f,f+2,f+1,f+1,f+2,f+3)}let u=new wt;return u.setAttribute("position",new Xe(o,3)),u.setAttribute("uv",new Xe(A,2)),u.setIndex(l),u}var Ii={tex:{value:null},mat:{value:new Je},k:{value:0},texel:{value:new qe(1/512,1/512)}};function ax(i){let e=new Mt({map:i,roughness:.3,metalness:0,envMapIntensity:.25});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{tRefl:Ii.tex,uReflMat:Ii.mat,uReflK:Ii.k,uReflTexel:Ii.texel}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
  #include <opaque_fragment>`)},e}var mc=7,Zi=12;function ox(i){let e=[];for(let o=0;o<mc;o++){let A=o/(mc-1),l=9.96-1.3*A,c=.72-.3*Math.pow(A,.75);for(let u=0;u<Zi;u++){let h=(u+o%2*.5)/Zi*Math.PI*2;e.push([i+c*Math.cos(h),l,25+c*Math.sin(h),A,h,c])}}let t=[];for(let o=0;o<mc-1;o++)for(let A=0;A<Zi;A++){let l=o*Zi+A,c=(o+1)*Zi+A,u=(o+1)*Zi+(A+(o%2?1:Zi-1))%Zi;t.push(l,c,l,u)}let n=new Float32Array(e.length*3),s=new wt;s.setAttribute("position",new Xe(n,3)),s.setIndex(t);let r=new Ys(s,new is({color:"#eeeeee",transparent:!0,opacity:.72}));r.frustumCulled=!1;let a={obj:r,base:e,rcx:i};return xc(a,0,0,0,0),a}function xc(i,e,t,n,s){let r=i.obj.geometry.attributes.position,a=i.base;for(let o=0;o<a.length;o++){let[A,l,c,u,h,f]=a[o],p=Math.pow(u,1.7),x=f*(1+n*Math.sin(Math.PI*Math.min(1,u*1.3)));r.setXYZ(o,i.rcx+x*Math.cos(h)+e*p,l-s*p,25+x*Math.sin(h)+t*p)}r.needsUpdate=!0}var ur=(()=>{let i=document.createElement("canvas");i.width=256,i.height=128;let e=new Dn(i);return e.colorSpace=Ut,{c:i,t:e,key:""}})();function Wu(i){if(!i)return;let e=i.s>=60||i.s===Math.floor(i.s)?Math.floor(i.s/60)+":"+String(Math.floor(i.s%60)).padStart(2,"0"):i.s.toFixed(1);if(e===ur.key)return;ur.key=e;let t=ur.c.getContext("2d");t.fillStyle="#070707",t.fillRect(0,0,256,128),t.font="900 86px 'Courier New', monospace",t.textAlign="center",t.textBaseline="middle",t.fillStyle="rgba(255,40,30,0.16)",t.fillText("8:88",128,66),t.fillStyle="#ff3324",t.shadowColor="#ff2a1a",t.shadowBlur=14,t.fillText(e,128,66),ur.t.needsUpdate=!0}function Vu(i,e){let t=new tn,n=i?-1:1,s=47+n*43,r=new Mt({color:"#dfe9f5",transparent:!0,opacity:.16,roughness:.05,metalness:.1,envMapIntensity:1.4,depthWrite:!1}),a=new Mt({color:"#f5f7fa",roughness:.4}),o=new Fe(new bt(.12,3.5,6),r);o.position.set(s+n*.06,11.25,25),t.add(o);let A=(b,E,M,g)=>{let w=new Fe(new bt(.14,M,g),a);w.position.set(s+n*.02,b,E),t.add(w)};A(13-.08,25,.16,6),A(9.5+.08,25,.16,6),A(11.25,22.08,3.5,.16),A(11.25,27.92,3.5,.16),A(11.5,25,.12,2.1),A(10.75,23.98,1.5,.12),A(10.75,26.02,1.5,.12),A(10.02,25,.12,2.1);let l=new Mt({color:"#ff5a12",roughness:.35,metalness:.45}),c=new Fe(new Zs(.76,.05,12,48),l);c.rotation.x=Math.PI/2,c.position.set(47+n*41.75,10,25),c.castShadow=!0,t.add(c);let u=new Fe(new Zs(.73,.022,8,48),l);u.rotation.x=Math.PI/2,u.position.set(47+n*41.75,9.95,25),t.add(u);let h=new Fe(new bt(.55,.12,.35),l);h.position.set(s-n*.3,10,25),t.add(h);let f=ox(47+n*41.75);t.add(f.obj);let p=new Fe(new bt(.7,1.15,2.3),[new Zt({map:ur.t,toneMapped:!1}),new Zt({map:ur.t,toneMapped:!1}),a,a,a,a]);p.position.set(s+n*.3,13.62,25),p.scale.x=1,t.add(p);let x=new Mt({color:e,roughness:.7}),m=new Fe(new bt(4.2,3.2,5.2),x);m.position.set(47+n*53.2,1.6,25),m.castShadow=!0,m.receiveShadow=!0,t.add(m);let d=new Mt({color:"#2a2f38",roughness:.5,metalness:.6}),v=new Fe(new bt(1,9.5,1.2),x);v.position.set(47+n*52.6,7.8,25),v.castShadow=!0,t.add(v);let D=new Fe(new bt(9.6,.5,.7),d);return D.position.set(47+n*48,12,25),D.rotation.z=n*.12,D.castShadow=!0,t.add(D),{g:t,net:f,rim:c}}function Xu(i,e,t,n,s,r,a){let o="Figtree, Arial Black, Arial, sans-serif",A=s.q<=4?s.q+". KWARTA":s.q===5?"DOGRYWKA":s.q-4+". DOGR.",l=s.s>=60||s.s===Math.floor(s.s)?Math.floor(s.s/60)+":"+String(Math.floor(s.s%60)).padStart(2,"0"):"0:"+(s.s<10?"0":"")+s.s.toFixed(1).replace(".",",");i.fillStyle="#05070d",i.fillRect(0,0,e,t);let c=(u,h,f)=>{let p=i.createLinearGradient(h,0,f,0);p.addColorStop(0,u),p.addColorStop(1,"rgba(5,7,13,0)"),i.fillStyle=p,i.fillRect(Math.min(h,f),0,Math.abs(f-h),t)};if(i.textAlign="center",i.textBaseline="middle",a){i.globalAlpha=.7,c(n.vc,0,e*.5),c(n.hc,e,e*.5),i.globalAlpha=1;let u=t*.42;r.a&&i.drawImage(r.a,e*.05,t*.1,u,u),r.h&&i.drawImage(r.h,e*.95-u,t*.1,u,u),i.fillStyle="#ffffff",i.font="900 "+Math.round(t*.4)+"px "+o,i.fillText(String(s.sa),e*.37,t*.36),i.fillText(String(s.sh),e*.63,t*.36),i.font="800 "+Math.round(t*.1)+"px "+o,i.fillText(n.away,e*.05+u/2,t*.62),i.fillText(n.home,e*.95-u/2,t*.62),i.fillStyle="#fbbf24",i.font="900 "+Math.round(t*.085)+"px "+o,i.fillText(A,e*.5,t*.6),i.fillStyle="#ffffff",i.font="800 "+Math.round(t*.11)+"px "+o,i.fillText(l,e*.5,t*.71),i.fillStyle="#0b0d12",i.fillRect(0,t*.82,e,t*.18),i.fillStyle=n.hc,i.fillRect(0,t*.82,e,t*.014),i.fillStyle="#e6e9ef",i.font="800 "+Math.round(t*.075)+"px "+o,i.fillText("MORNINGBALL  \xB7  "+(n.name||"").toUpperCase()+"  \xB7  "+n.n+" "+(n.aw||"AST").toUpperCase(),e*.5,t*.915)}else{i.globalAlpha=.65,c(n.vc,0,e),i.globalAlpha=1;let u=i.createLinearGradient(0,t*.42,0,t*.84);u.addColorStop(0,"rgba(5,7,13,0)"),u.addColorStop(1,n.hc),i.globalAlpha=.75,i.fillStyle=u,i.fillRect(0,t*.42,e,t*.42),i.globalAlpha=1;let h=t*.3;for(let[f,p,x,m]of[[r.a,n.away,s.sa,.22],[r.h,n.home,s.sh,.6]])f&&i.drawImage(f,e*.06,t*m-h/2,h,h),i.fillStyle="#ffffff",i.font="800 "+Math.round(t*.1)+"px "+o,i.textAlign="left",i.fillText(p,e*.08+h,t*m),i.textAlign="right",i.font="900 "+Math.round(t*.27)+"px "+o,i.fillText(String(x),e*.95,t*m+t*.01);i.textAlign="center",i.fillStyle="#0b0d12",i.fillRect(0,t*.84,e,t*.16),i.fillStyle="#fbbf24",i.font="900 "+Math.round(t*.085)+"px "+o,i.fillText(A+"  "+l,e*.5,t*.92)}}function Ax(i,e){let t=new tn,n=44,s=16,r=30,a=19,o={},[A,l]=fr(1024,512),[c,u]=fr(640,512),h=dr(A),f=dr(c),p=new Zt({map:h,toneMapped:!1}),x=new Zt({map:f,toneMapped:!1}),m=new Mt({color:"#0b0d13",roughness:.55,metalness:.4}),d=new Fe(new bt(r,s,a),[x,x,m,m,p,p]);d.position.set(47,n+s/2,25),t.add(d);for(let[P,N,H]of[[n+s+1,2,1],[n-1,2,1],[n-3.6,2.4,.62]]){let G=new Fe(new bt(r*H+.4,N,a*H+.4),[e,e,m,m,e,e]);G.position.set(47,P,25),t.add(G)}let v=new Fe(new bt(r*.75,6,a*.75),m);v.position.set(47,n+s+5,25),t.add(v);let[D,b]=fr(256,256);b.shadowColor="#ffffff",b.shadowBlur=34,b.fillStyle="#ffffff",b.fillRect(40,40,176,176),b.globalCompositeOperation="destination-out",b.shadowBlur=0,b.fillRect(40,40,176,176);let E=new Zt({map:dr(D),color:new Ue(i.hc||"#ffffff").lerp(new Ue("#ffffff"),.55).multiplyScalar(.9),transparent:!0,blending:ir,depthWrite:!1,toneMapped:!1,side:ln}),M=256/176;for(let[P,N,H]of[[r,0,1],[r,0,-1],[a,1,0],[a,-1,0]]){let G=new Fe(new nn(P*M,s*M),E);G.position.set(47+N*(a/2*0+(N?r/2:0)+.15),n+s/2,25+H*((H?a/2:0)+.15)),G.rotation.y=N?Math.PI/2:0,t.add(G)}let g=[];for(let[P,N]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.push(47+P*r*.33,n+s+8,25+N*a*.33,47+P*r*.45,118,25+N*a*.45);let w=new wt;w.setAttribute("position",new Xe(g,3)),t.add(new Ys(w,new is({color:"#2a303b"})));let I=null,C=!1,O="";function k(){if(!I)return;let P=I,N=P.a-(!C&&i.side==="a"&&P.p||0),H=P.h-(!C&&i.side==="h"&&P.p||0),G=[N,H,P.q,P.s,!!o.a,!!o.h].join(":");if(G===O)return;O=G;let J=Object.assign({},P,{sa:N,sh:H});Xu(l,1024,512,i,J,o,!0),Xu(u,640,512,i,J,o,!1),h.needsUpdate=!0,f.needsUpdate=!0}function U(P,N){P&&(I=P),C=!!N,k()}for(let P of["a","h"]){let N=i["l"+P];if(!N)continue;let H=new Image;H.onload=()=>{o[P]=H,k()},H.src=N}return{g:t,update:U}}function Qu(i,e,t){let n=new tn,s=[i.hc,i.hc2],r=(i.arena||"MB").split("").reduce((ne,Ae)=>ne*31+Ae.charCodeAt(0)>>>0,7);e.colorSpace=Ut,e.anisotropy=Math.min(8,t||8);let a=new Fe(new nn(106,60.8),ax(e));a.rotation.x=-Math.PI/2,a.position.set(47,0,24),a.receiveShadow=!0,a.layers.set(1),n.add(a);let o=new Fe(new nn(320,260),new Mt({color:"#0b0e14",roughness:.9}));o.rotation.x=-Math.PI/2,o.position.set(47,-.02,25),o.receiveShadow=!0,o.layers.set(1),n.add(o);let A=nx(r^625341585),l={home:[s[0],s[1],s[0]],away:[i.vc,i.vc2],awayShare:.08,mix:["#f2f2f2","#f2f2f2","#16181d","#16181d","#2b2f38","#8f949e","#b8322f","#2f6fd6","#3f7d4e","#d9a441"],skin:["#f1c7a5","#e0b08a","#c68f66","#a8714c","#7f5036","#5a3825","#3f271a"],hair:["#14110f","#14110f","#2a1d14","#4a3222","#8a6a3a","#c9b48a","#6b6b6b"],pants:["#1d2129","#2a3446","#3b4e72","#5a5f69","#c2b59b","#1d2129"]},c=fc({hw:70,hd:48,rad:16,depth:52,y0:.6,y1:27,rows:18,sp:2.5,occ:[.9,.72],detail:[7,13],k0:1,k1:.72,chairs:18},A,l),u=fc({hw:126,hd:104,rad:72,depth:50,y0:35,y1:74,rows:16,sp:3.2,occ:[.6,.45],detail:[0,0],k0:.55,k1:.14},A,l),h=[dc(c.steps,"#121722"),xs(c.seats,{chairs:c.chairs,chairCol:"#161c2a"}),dc(u.steps,"#0b0e15"),xs(u.seats,{})];for(let ne of h)ne.traverse(Ae=>Ae.layers.set(1)),n.add(ne);let f=new Fe(sx(70,48,16,52,.6,27,10),new Zt({map:rx(l,A),color:new Ue(.55,.55,.6),side:ln}));f.layers.set(2),n.add(f);let p=[],x=[];for(let[ne,Ae]of[[57.4,0],[60.4,1.4]])for(let he=1.2;he<=93;he+=2.3)A()>.1&&p.push(vs(he,Ae,ne,Math.PI,0,1,A,l)),x.push({x:he,y:Ae,z:ne,yaw:Math.PI});for(let ne of[-1,1])for(let Ae=3;Ae<=47;Ae+=2.3){if(Math.abs(Ae-25)<4.5)continue;let he=47+ne*58,ie=ne>0?-Math.PI/2:Math.PI/2;A()>.18&&p.push(vs(he,0,Ae,ie,0,1,A,l)),x.push({x:he,y:0,z:Ae,yaw:ie})}n.add(xs(p,{chairs:x,chairCol:"#10141d",shadow:!0}));let m=[],d=[];for(let ne of[-1,1])for(let Ae of[9.6,12.4,15.2,34.8,37.6,40.4]){if(A()<.2)continue;let he=47+ne*(49.4+A()*.8),ie=(ne>0?-Math.PI/2:Math.PI/2)+(A()-.5)*.6,_e=vs(he,-1.05,Ae,ie,0,.9,A,l);m.push(Object.assign(_e,{shirt:A()<.7?"#15171c":"#3a3f4a",pants:"#15171c",sleeve:!0,fan:2})),d.push(new Je().compose(new R(he,-1.05,Ae),new Yt().setFromAxisAngle(new R(0,1,0),ie),new R(1,1,1)))}n.add(xs(m,{}));let v=new bt(.42,.34,.3).translate(.05,3.32,.42),D=new Hn(.11,.13,.62,10).rotateX(Math.PI/2).translate(.05,3.3,.86),b=new Ci(v,new Mt({color:"#0c0d10",roughness:.45,metalness:.3}),d.length),E=new Ci(D,new Mt({color:"#16181d",roughness:.3,metalness:.5}),d.length);d.forEach((ne,Ae)=>{b.setMatrixAt(Ae,ne),E.setMatrixAt(Ae,ne)}),n.add(b,E);let M=new Fe(new bt(96,1.4,3.2),new Mt({color:"#0e121a",roughness:.8}));M.position.set(47,.7,61.2),n.add(M);let g=new Fe(pc(121.5,99.5,67.5,26.5,35.2,10),new Zt({color:"#05070b",side:ln}));n.add(g);let w=["MORNINGBALL",(i.arena||"").toUpperCase(),(i.city||"").toUpperCase()].filter(Boolean),I=Gu(s,w),C=new Zt({map:I,toneMapped:!1,side:ln}),O=ix(),k=new Zt({map:O,color:new Ue(s[0]).lerp(new Ue("#ffffff"),.3),transparent:!0,opacity:.8,blending:ir,depthWrite:!1,toneMapped:!1,side:ln}),U=[];for(let[ne,Ae,he]of[[28.2,31.6,0],[76.5,79,0]]){let ie=ne<40?122:176,_e=ne<40?100:154,Le=ne<40?68:122,ce=new Fe(pc(ie-he,_e-he,Le-he,ne,Ae,10),C.clone());ce.material.map=I.clone(),n.add(ce),U.push(ce);let oe=new Fe(pc(ie-.6,_e-.6,Le-.6,ne-3.2,Ae+3.2,10),k);n.add(oe)}let P=Gu(s,["MORNINGBALL",(i.short||"").toUpperCase(),"ASYSTY",(i.arena||"").toUpperCase()].filter(Boolean)),N=new Zt({map:P,toneMapped:!1}),H=new Fe(new bt(30,2.6,2.4),new Mt({color:"#10141c",roughness:.6}));H.position.set(47,1.3,-11.6),n.add(H);let G=new Fe(new nn(30,2.2),N);G.position.set(47,1.35,-10.38),n.add(G),U.push(G);for(let[ne,Ae]of[[-2,30.5],[63.5,96]]){let he=Ae-ne,ie=new Fe(new nn(he,2),new Zt({map:P.clone(),toneMapped:!1}));ie.material.map.repeat.set(he/30,1),ie.position.set((ne+Ae)/2,1.05,-10),n.add(ie),U.push(ie);let _e=new Fe(new bt(he,2.1,.4),new Mt({color:"#0c0f15",roughness:.7}));_e.position.set((ne+Ae)/2,1.05,-10.25),n.add(_e)}let J=[];for(let[ne,Ae,he]of[[96,74,104],[132,108,112],[60,42,98]])for(let ie=0;ie<140;ie++){let _e=ie/140*Math.PI*2;J.push(47+ne*Math.cos(_e),he+2*Math.sin(_e*3),25+Ae*Math.sin(_e))}let X=new wt;X.setAttribute("position",new Xe(J,3)),n.add(new Ur(X,new Js({color:"#fff6e0",size:3.2,sizeAttenuation:!1,toneMapped:!1})));let K=[Vu(!1,i.hc),Vu(!0,i.hc)];K.forEach(ne=>n.add(ne.g));let le=new Zt({map:I.clone(),toneMapped:!1});U.push({material:le});let de=Ax(i,le);n.add(de.g);let We=(ne,Ae,he,ie)=>{let _e=[],Le=[];for(let ce=0;ce<12;ce++){let oe=ne+ce*1.72,$e=-5.4;if(Le.push({x:oe,y:0,z:$e,yaw:0}),A()<.14)continue;let Ie=vs(oe,0,$e,(A()-.5)*.4,0,1,A,l);_e.push(Object.assign(Ie,{shirt:A()<.7?Ae:he,pants:A()<.6?Ae:"#16181d",sleeve:!0,fan:ie,sc:1.16,bald:A()<.25}))}return xs(_e,{chairs:Le,chairCol:Ae,shadow:!0})};n.add(We(12.2,i.hc,i.hc2,1),We(62.8,i.vc,i.vc2,0));let Z=[];for(let ne=0;ne<6;ne++){let Ae=vs(35+ne*4.8,0,-13.7,0,0,1,A,l);Z.push(Object.assign(Ae,{shirt:ne%3===1?"#7a7f89":"#1b1e25",pants:"#1b1e25",sleeve:!0,fan:2}))}return n.add(xs(Z,{})),{grp:n,leds:U,baskets:K,floor:a,jumbo:de}}function qu(i,e){for(let t of i.leds)t.material.map&&(t.material.map.offset.x=e*.02%1)}var lx=9.1,cx=1,hx=.9,vc=4,_c=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function ux(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#e07a2e"),t.addColorStop(1,"#c45f1c"),e.fillStyle=t,e.fillRect(0,0,256,128);for(let s=0;s<2600;s++)e.fillStyle=Math.random()<.5?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.05)",e.fillRect(Math.random()*256,Math.random()*128,1.5,1.5);e.strokeStyle="#1c120c",e.lineWidth=3.2,e.beginPath(),e.moveTo(0,64),e.lineTo(256,64),e.stroke(),e.beginPath(),e.moveTo(64,0),e.lineTo(64,128),e.moveTo(192,0),e.lineTo(192,128),e.stroke(),e.beginPath(),e.ellipse(0,64,40,64,0,-Math.PI/2,Math.PI/2),e.stroke(),e.beginPath(),e.ellipse(256,64,40,64,0,Math.PI/2,Math.PI*1.5),e.stroke(),e.beginPath(),e.ellipse(128,64,40,64,0,0,Math.PI*2),e.stroke();let n=new Dn(i);return n.colorSpace=Ut,n}function fx(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Dn(i)}function dx(i,e){let t=new Xs,n=(A,l,c)=>new Zt({color:new Ue(A).multiplyScalar(l),side:c||0});t.add(new Fe(new Rn(400,32,16),n("#04060b",1,An)));let s=new Fe(new ss(70,32),n("#6b4524",.55));s.rotation.x=-Math.PI/2,s.position.y=-7,t.add(s);let r=(A,l,c,u,h)=>{let f=new Fe(new Hn(A,A,c-l,48,1,!0),n(u,h,An));f.position.y=(l+c)/2,t.add(f)};r(95,-7,16,"#1a2233",.3),r(115,21,25,e.hc||"#1d428a",2.2),r(165,69,72,e.hc||"#1d428a",1.4);for(let A=0;A<18;A++){let l=A/18*Math.PI*2,c=new Fe(new bt(7,1,7),n("#fff3df",14));c.position.set(72*Math.cos(l),92,56*Math.sin(l)),t.add(c)}let a=new or(i),o=a.fromScene(t,.02,.1,1e3).texture;return a.dispose(),o}function px(i){i.root.updateMatrixWorld(!0);let e=i.root.matrixWorld.clone().invert(),t=new Map;i.root.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(let a of Object.keys(r.attributes))a!=="position"&&a!=="normal"&&a!=="uv"&&r.deleteAttribute(a);r.attributes.uv||r.setAttribute("uv",new Xe(new Float32Array(r.attributes.position.count*2),2)),r.applyMatrix4(e.clone().multiply(s.matrixWorld)),t.has(s.material)||t.set(s.material,[]),t.get(s.material).push(r)});let n=new tn;n.position.copy(i.root.position),n.rotation.copy(i.root.rotation);for(let[s,r]of t){let a=cr(r);if(a){let o=new Fe(a,s);o.castShadow=!0,n.add(o)}}return n}function TA(i){let e=parseInt(i.slice(1),16);return(.299*(e>>16)+.587*(e>>8&255)+.114*(e&255))/255}function Yu(i,e,t){t=t||{};let n=i.querySelector(".s3w"),s=n.querySelector("canvas"),r=new gA({canvas:s,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.capture});s.addEventListener("webglcontextlost",S=>{S.preventDefault(),Z=!1,de&&cancelAnimationFrame(de),de=0,t.onLost&&t.onLost()}),r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),r.toneMapping=Yr,r.toneMappingExposure=.95,r.outputColorSpace=Ut,r.shadowMap.enabled=!0,r.shadowMap.type=as;let a=new Xs;a.background=new Ue("#010204"),a.fog=new Ir("#010204",120,300),a.environment=dx(r,e),a.add(new Vr("#9aabc9","#3a2614",.34));let o=new Qr("#fff1dc",3.5,0,.64,.32,0);o.position.set(47,95,30),o.target.position.set(47,0,25),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.near=40,o.shadow.camera.far=140,o.shadow.bias=-4e-4,o.shadow.normalBias=.02,a.add(o,o.target);let A=new $s("#c9dcff",.35);A.position.set(-40,50,-60),a.add(A);let l=new $s("#fff4e6",.55);l.position.set(47,40,110),l.target.position.set(47,0,25),a.add(l,l.target);let c=new gn(48,.8,.5,900);t.logos&&(e=Object.assign({},e),e.la||(e.la=t.logos.a),e.lh||(e.lh=t.logos.h));let u=Qu(e,t.floorTex,r.capabilities.getMaxAnisotropy());a.add(u.grp),c.layers.enable(1);let h=new oa(new nn(106,60.8),{textureWidth:256,textureHeight:256,clipBias:.002,multisample:0});h.rotation.x=-Math.PI/2,h.position.set(47,0,24),h.renderOrder=-10,h.material.colorWrite=!1,h.material.depthWrite=!1,h.getReflectionCamera(c).layers.set(0),h.getReflectionCamera(c).layers.enable(2),a.add(h),Ii.tex.value=h.getRenderTarget().texture,Ii.mat.value=h.material.uniforms.textureMatrix.value;let f=t.quality!=null?t.quality:2,p=.5,x=0,m=0,d=0;function v(){let S=window.devicePixelRatio||1;r.setPixelRatio(f>=2?Math.min(2,S):f===1?Math.min(1.5,S):1),p=f>=2?.5:.36,h.visible=f>=1,Ii.k.value=f>=1?.92:0}v();let D=e.c,b=e.jt||(TA(D)>.6?"#0b0d12":"#ffffff"),E=e.co,M=TA(E)>.6?"#0b0d12":"#ffffff",g=e.ppl||{},w=(S,L)=>{let V=g[S]||{};return{sk:V.sk||L,hr:V.hr,sc:V.ht?Math.min(1.14,Math.max(.92,V.ht/76.5)):1}},I=(S,L,V,ee,ae)=>Ac({jersey:S,num:L,numFill:V,numEdge:TA(V)>.5?"#0b0d12":"#ffffff",trim:V,name:ee,skin:ae.sk||"#8a5a3c",hair:ae.hr,scale:ae.sc,shoe:TA(S)<.3?"#ececec":"#141414"}),C={pa:I(D,e.j||"",b,e.short,w(e.id)),sc:null,ds:I(E,"",M,"",w(null,"#7a4e33")),dp:I(E,"",M,"",w(null,"#b07a55"))};for(let S of["pa","ds","dp"])a.add(C[S].root);let O=[["#c98f66","#2a1c13"],["#6e452d","#121010"],["#e8bc96",""]].map(([S,L])=>{let V=Ac({jersey:"#8f949b",trim:"#202126",pants:"#141519",sock:"#101012",shoe:"#0d0d0f",sole:"#1d1d20",sleeve:!0,skin:S,hair:L,num:""});return a.add(V.root),V}),k=(()=>{let S=document.createElement("canvas");S.width=S.height=64;let L=S.getContext("2d"),V=L.createRadialGradient(32,32,1,32,32,31);return V.addColorStop(0,"rgba(0,0,0,0.8)"),V.addColorStop(.5,"rgba(0,0,0,0.38)"),V.addColorStop(1,"rgba(0,0,0,0)"),L.fillStyle=V,L.fillRect(0,0,64,64),new Dn(S)})(),U=Array.from({length:7},()=>{let S=new Fe(new ss(1.2,24),new Zt({map:k,color:"#000000",transparent:!0,depthWrite:!1}));return S.rotation.x=-Math.PI/2,S.renderOrder=1,S.layers.set(1),a.add(S),S});for(let[S,L,V]of[[31.6,"#1b1f28","#e0b08a"],[62.4,"#23262e","#7f5036"]]){let ee=Iu({jersey:L,num:"",numFill:"#ffffff",numEdge:"#000000",skin:V,shoe:"#0c0c0e",suit:!0});ee.root.position.set(S,0,-2.4),ds(ee,fn.stand,{a:0,ph:0}),a.add(px(ee))}let P={},N=new Mt({map:ux(),roughness:.62,metalness:0}),H=new Fe(new Rn(.4,28,20),N);H.castShadow=!0,a.add(H);let G=new Fe(new ss(.55,24),new Zt({map:fx(),transparent:!0,depthWrite:!1}));G.rotation.x=-Math.PI/2,a.add(G);let J=e.plays.map((S,L)=>Pu(S,L,e.side)),X=0,K=-.35,le=!1,de=0,We=0,Z=typeof IntersectionObserver!="function",ne=0,Ae=t.onCaption||(()=>{}),he=t.intro===!1||_c?-1:0,ie={i:-1,made:null},_e={pos:new R,look:new R,init:!1},Le=(S,L)=>S.left?94-L:L,ce=(S,L)=>S.left?50-L:L;function oe(S,L,V,ee){if(Math.hypot(L,V)<1e-4)return;let re=Math.atan2(L,V)-S.yaw;for(;re>Math.PI;)re-=2*Math.PI;for(;re<-Math.PI;)re+=2*Math.PI;S.yaw+=re*(ee==null?1:ee),S.root.rotation.y=S.yaw}function $e(S,L,V,ee){S.root.position.set(Le(L,V.x),ee||0,ce(L,V.z))}function Ie(S,L){let V=S.at(L-.05),ee=S.at(L+.05),ae=Math.hypot(ee.x-V.x,ee.z-V.z)/.1;return{a:Math.min(1,ae/14),v:ae,dx:ee.x-V.x,dz:ee.z-V.z}}function Ct(S,L,V){let ee=V||S;P[ee]||(P[ee]=I(D,S,b,L,w(V)),a.add(P[ee].root));for(let ae in P)P[ae].root.visible=ae===ee;C.sc=P[ee]}let ht={},Vt={ds:C.ds,dp:C.dp};function ft(S){let L={};for(let[V,ee]of[["ds",S&&S[0]],["dp",S&&S[1]]]){if(!ee){C[V]=Vt[V],L["g"+V]=1;continue}let ae=ee[2]||ee[1];ht[ae]||(ht[ae]=I(E,ee[0]||"",M,ee[1],w(ee[2],V==="ds"?"#7a4e33":"#b07a55")),a.add(ht[ae].root)),C[V]=ht[ae],L[ae]=1}for(let V in ht)ht[V].root.visible=!!L[V];Vt.ds.root.visible=!!L.gds,Vt.dp.root.visible=!!L.gdp}let Pt={a:lc(),b:lc()},xt=1/30;function Ft(S,L,V){let ee=S.mo||(S.mo={});if(V){let re=L>1.6?Bn.dribble:Bn.cross,De="dr_"+re.name;return ee[De]=(ee[De]||0)+xt*(L>1.6?Math.min(2.2,L/re.speed):1),ee.drc=re,ee.drt=ee[De],ps(re,ee[De],Pt.a)}if(L<1.2)return null;ee.wk=(ee.wk||0)+xt*L/Bn.walk.speed,ee.rn=(ee.rn||0)+xt*Math.min(1.6,L/Bn.run.speed);let ae=at((L-5.5)/1.5);if(ae<1&&ps(Bn.walk,ee.wk,Pt.a),ae>0)if(ps(Bn.run,ee.rn,Pt.b),ae<1)Hu(Pt.a,Pt.b,ae);else return Pt.b;return Pt.a}let Xt=new R,It=new R,z=new R,cn=new R(0,-.32,.07),dt=new Yt,pt=new R(1,0,0),ge=new R,St=new R,ze=new R,He=(S,L,V)=>V.copy(cn).applyMatrix4(S.arms[L].hd.matrixWorld);function T(S,L){return S.root.updateMatrixWorld(!0),He(S,"L",Xt),He(S,"R",It),L.addVectors(Xt,It).multiplyScalar(.5),L.x+=Math.sin(S.yaw)*.12,L.z+=Math.cos(S.yaw)*.12,L}function _(S,L,V,ee){S.root.updateMatrixWorld(!0);let ae=L.ev.drib,re=L.dur,De=(V%re+re)%re,Be=ae.length,vt=S.root.scale.x,Lt=.42*vt,dn=Math.sin(S.yaw)*.12,wn=Math.cos(S.yaw)*.12,Ht=-1;for(let Tt=0;Tt<Be;Tt++)De>=ae[Tt][0]&&(Ht=Tt);let Wt,mt,Qt,it;if(Ht<0)Wt=ae[Be-1][2]-re,mt=ae[Be-1][1],Qt=ae[0][0],it=ae[0][1];else{Wt=ae[Ht][2],mt=ae[Ht][1];let Tt=Ht+1<Be?Ht+1:0;Qt=ae[Tt][0]+(Ht+1<Be?0:re),it=ae[Tt][1]}let jt=He(S,mt?"R":"L",Xt);if(De<Wt)return ee.set(jt.x+dn,jt.y-Lt,jt.z+wn);let hn=He(S,it?"R":"L",It),Ot=Math.min(1,(De-Wt)/Math.max(.05,Qt-Wt)),Tn=Math.max(0,jt.y-Lt-.4),un=Math.max(0,hn.y-Lt-.4),Nn=Tn/Math.max(.01,Tn+un),Sn=Ot<Nn?.4+Tn*(1-Ot/Math.max(.01,Nn)):.4+un*((Ot-Nn)/Math.max(.01,1-Nn));return ee.set(jt.x+(hn.x-jt.x)*Ot+dn,Sn,jt.z+(hn.z-jt.z)*Ot+wn)}function Q(S,L,V){return S.root.updateMatrixWorld(!0),He(S,"R",It),V.set(It.x+Math.sin(S.yaw)*.12,.4+Math.max(0,It.y-.42*S.root.scale.x-.4)*(1-L),It.z+Math.cos(S.yaw)*.12),V}function ue(S,L,V){let ee=Math.atan2(L.x-S.root.position.x,L.z-S.root.position.z)-S.yaw;for(;ee>Math.PI;)ee-=2*Math.PI;for(;ee<-Math.PI;)ee+=2*Math.PI;ee=Math.max(-1.2,Math.min(1.2,ee))*V,S.neck.rotation.y=ee*.4,S.head.rotation.y=ee*.6}function se(S,L){let V=Rt(yn,Gt),ee=S.p,ae=ee.f==="d"||ee.f==="l";Ct(ee.j||"",ee.n,ee.id),ft(ee.dd);let re=S.PA.at(L),De=Ie(S.PA,L),Be=C.pa;$e(Be,S,re);let vt=Ke(S.SC.at(S.tC),re),Lt=Math.max(0,1-Math.abs(L-S.tP)/.22);L<S.tP-.18&&De.v>1.5?oe(Be,(S.left?-1:1)*De.dx,(S.left?-1:1)*De.dz,.25):oe(Be,(S.left?-1:1)*vt.x,(S.left?-1:1)*vt.z,.3);let dn=L<S.tP-.05,wn=Math.abs(Math.sin(Math.PI*L/.34));ds(Be,oc([[fn.stand,1-Lt],[fn.pass,Lt*1.6]]),{a:De.a,ph:L*2*Math.PI*1.55},dn?{bp:wn}:null);let Ht=dn?1-at((L-(S.tP-.32))/.26):0;if(Ht>0)xi(Be,Ft(Be,De.v,!0),Ht);else if(L>S.tP+.3){let ve=Ft(Be,De.v,!1);ve&&xi(Be,ve,at((De.v-1.2)/1.5))}let Wt=at((L-(S.tP-.5))/.16)*(1-at((L-(S.tP+.3))/.25));Wt>0&&xi(Be,ps(Bn.pass,L-S.tP+Bn.pass.ev.release,Pt.b),Wt,Wt,Wt*(1-at((De.v-2)/3)));let mt=S.SC.at(L),Qt=Ie(S.SC,L),it=C.sc,jt=fs(S.J,L),hn=ee.f==="j"?Bn.jumpShot:ae||ee.f==="f"?Bn.layup:null,Ot=0,Tn=0,un=ee.f==="d";if(hn){let ve=S.tR-hn.ev.release+(ee.f==="j"?ee.m==="step"||ee.m==="pull"?.85:.55:.5);Ot=at((L-ve)/.25)*(1-at((L-(S.ev.make+.45))/.4)),un&&(Tn=at((L-(S.tR-.22))/.16)*(1-at((L-(S.tR+.2))/.25)))}let Nn=un?jt*Math.max(.3,Math.min(3,10.55-it.root.scale.x*lx)):jt*(1-Ot);if(ee.m==="step"){let ve=(L-(S.tC+.31))/.22;ve>0&&ve<1&&(Nn+=.5*4*ve*(1-ve))}$e(it,S,mt,Nn);let Sn=Ke(V,mt);if(L<S.tC-.25&&Qt.v>2)oe(it,(S.left?-1:1)*Qt.dx,(S.left?-1:1)*Qt.dz,.3);else if(L<S.tC)oe(it,(S.left?-1:1)*(re.x-mt.x),(S.left?-1:1)*(re.z-mt.z),.25);else if(ee.m==="turn"&&L<S.tC+.56){let ve=S.left?-1:1,Ne=Math.atan2(ve*(re.x-mt.x),ve*(re.z-mt.z)),At=Math.atan2(ve*Sn.x,ve*Sn.z)-Ne;for(;At>Math.PI;)At-=2*Math.PI;for(;At<-Math.PI;)At+=2*Math.PI;it.yaw=Ne+At*at((L-(S.tC+.28))/.26),it.root.rotation.y=it.yaw}else oe(it,(S.left?-1:1)*Sn.x,(S.left?-1:1)*Sn.z,.3);let Tt;if(L<S.tC-.15)Tt=[[fn.stand,1]];else if(L<S.tR)Tt=un&&L>S.tR-.24?[[fn.dunk,1]]:[[fn.hold,1]];else if(ae){let ve=at((L-S.tR-.02)/.14);Tt=un?[[fn.dunk,1-ve],[fn.slam,ve]]:[[fn.layup,1]]}else{let ve=us((L-S.tR+.14)/.22);Tt=[[fn.setShot,1-ve],[fn.release,ve]]}L>S.ev.make+.35&&(Tt=[[fn.celebrate,us((L-S.ev.make-.35)/.3)],...Tt.map(([ve,Ne])=>[ve,Ne*(1-us((L-S.ev.make-.35)/.3))])]);let pr=Nn>.15,Bi=S.B.some(ve=>ve.k==="drib"&&ve.w==="S"&&L>=ve.a&&L<ve.b);if(ds(it,oc(Tt),{a:pr?0:Qt.a,ph:L*2*Math.PI*1.6},Bi?{bp:wn}:null),Ot<1){if(Bi)xi(it,Ft(it,Qt.v,!0),1-Ot);else if(L<S.tC-.1){let ve=Ft(it,Qt.v,!1);ve&&xi(it,ve,(1-Ot)*at((Qt.v-1.2)/1.5))}}if(Ot>0&&xi(it,ps(hn,L-S.tR+hn.ev.release,Pt.b),Ot,un?Ot*(1-Tn):Ot),ee.f==="j"&&(ee.fl||"").indexOf("f")>=0){let ve=at((L-(S.tR-.3))/.24)*(1-at((L-(S.tR+.22))/.26));ve>0&&it.pelvis.quaternion.premultiply(dt.setFromAxisAngle(pt,-.32*ve))}let mr=MA(S,L),_s=rc(S,L),y=fs(S.JD,L);$e(C.ds,S,mr,y),$e(C.dp,S,_s);let F=Ie({at:ve=>MA(S,ve)},L),Y=Ie({at:ve=>rc(S,ve)},L);F.v>8&&y<.1?oe(C.ds,(S.left?-1:1)*F.dx,(S.left?-1:1)*F.dz,.3):oe(C.ds,(S.left?-1:1)*(mt.x-mr.x),(S.left?-1:1)*(mt.z-mr.z),.35),oe(C.dp,(S.left?-1:1)*(re.x-_s.x),(S.left?-1:1)*(re.z-_s.z),.35),ds(C.ds,y>.1?fn.contest:fn.defend,{a:y>.1?0:F.a*.7,ph:L*2*Math.PI*1.9}),ds(C.dp,fn.defend,{a:Y.a*.7,ph:L*2*Math.PI*1.9});for(let[ve,Ne,tt]of[[C.ds,F,y],[C.dp,Y,0]]){if(tt>.1)continue;let At=ve.mo||(ve.mo={}),kt=at((Ne.v-6.5)/2.5);if(At.sl=(At.sl||0)+xt*Math.min(1.8,Ne.v/Bn.slide.speed),kt<1&&xi(ve,ps(Bn.slide,At.sl,Pt.a),at((Ne.v-1.5)/2)*.85*(1-kt)),kt>0){let _i=Ft(ve,Ne.v,!1);_i&&xi(ve,_i,kt)}}let W=S.B.find(ve=>L>=ve.a&&L<ve.b)||S.B[S.B.length-1],Me=(W.w==="P"?Be:it).yaw,Re=Math.sin(Me),we=Math.cos(Me),Ee=-we,Oe=Re,ke={x:(Re*.75+Ee*.38)*(S.left?-1:1),z:(we*.75+Oe*.38)*(S.left?-1:1)},je=ca(S,L,ke);H.position.set(Le(S,je[0]),je[1],ce(S,je[2]));let be=W;if(be.k==="drib"){let ve=be.w==="P",Ne=ve?Be:it,tt=ve?Ht:Bi?1-Ot:0,At=ve?at((L-(S.tP-.3))/.18):Math.max(Ot,at((L-(be.b-.25))/.2));tt>.5&&Ne.mo&&Ne.mo.drc?_(Ne,Ne.mo.drc,Ne.mo.drt,H.position):Q(Ne,Math.abs(Math.sin(Math.PI*(L-be.a)/.34)),H.position),At>0&&H.position.lerp(T(Ne,z),At)}else if(be.k==="hold"&&be.w==="S")T(it,H.position);else if(be.pass){let ve=at((L-be.a)/.14),Ne=at((be.b-L)/.16);ve<1&&H.position.lerpVectors(T(Be,z),H.position,ve),Ne<1&&H.position.lerpVectors(T(it,z),H.position,Ne)}else(be.k==="air"||be.k==="line")&&be.a>=S.tR-.01&&L-S.tR<.3&&H.position.lerpVectors(T(it,z),H.position,un?at((L-(S.tR+.03))/.09):at((L-S.tR)/.28));St.subVectors(H.position,ge),ge.copy(H.position);let et=Math.min(30,Math.hypot(St.x,St.z)/xt);et>.5&&be.k!=="hold"&&(ze.set(-St.z,0,St.x).normalize(),be.k==="drib"?H.rotateOnWorldAxis(ze.negate(),et/.4*xt*.5):H.rotateOnWorldAxis(ze,15.7*xt*(be.k==="fall"?.35:1))),G.position.set(H.position.x,.02,H.position.z),G.material.opacity=Math.max(.15,1-je[1]/14);let Nt={x:H.position.x,z:H.position.z},_t=ve=>{let Ne=ca(S,Math.max(0,ve),ke),tt=Le(S,Ne[0]),At=ce(S,Ne[2]),kt=S.left?-1:1;return[[(S.left?0:94)+kt*2.6,Math.min(44,Math.max(6,25+(At-25)*.45-5))],[Math.min(90,Math.max(4,tt-kt*13)),52.6],[Math.min(90,Math.max(4,tt-kt*3)),-2.6]]},yt=_t(L-.7),$t=_t(L-.8);O.forEach((ve,Ne)=>{let[tt,At]=yt[Ne],kt=Math.hypot(tt-$t[Ne][0],At-$t[Ne][1])/.1;ve.root.position.set(tt,0,At),oe(ve,H.position.x-tt,H.position.z-At,.2),ds(ve,fn.stand,{a:Math.min(1,kt/11),ph:L*2*Math.PI*1.35});let _i=Ft(ve,kt,!1);_i&&xi(ve,_i,at((kt-1)/1.5)),ue(ve,Nt,.9)}),[Be,it,C.ds,C.dp,...O].forEach((ve,Ne)=>{let tt=U[Ne],At=ve.root.position.y,kt=ve.root.scale.x*(1+At*.12);tt.position.set(ve.root.position.x,.012,ve.root.position.z),tt.scale.set(kt,kt,kt),tt.material.opacity=.62*Math.max(0,1-At/5)});let Pe={x:Le(S,yn),z:ce(S,Gt)},en={x:H.position.x,z:H.position.z};ue(it,L<S.tC?Be.root.position:Pe,1),ue(Be,L<S.tP?it.root.position:en,.8),ue(C.ds,en,.9),ue(C.dp,en,.9);let st=(ve,Ne,tt)=>at((tt-ve)/(Ne-ve));it.arms.R.hd.rotation.x=ae?.5*st(S.tR,S.tR+.15,L)-.5*st(S.ev.make+.2,S.ev.make+.5,L):-.75*st(S.tC,S.tC+.25,L)+1.75*st(S.tR-.1,S.tR+.06,L)-1*st(S.ev.make+.25,S.ev.make+.7,L);let vi=u.baskets[S.left?1:0].net,on=S.left?94-88.75:88.75,ii=L-S.ev.make+.12,Yn=0,si=0,ot=0,qt=0;if(ii>0&&ii<2.2){let ve=ca(S,S.ev.make-.08,ke),Ne=ca(S,S.ev.make,ke),tt=Le(S,Ne[0])-Le(S,ve[0]),At=ce(S,Ne[2])-ce(S,ve[2]),kt=Math.hypot(tt,At)||1;tt/=kt,At/=kt;let _i=.38*Math.exp(-ii*2.6)*Math.sin(ii*11.5);Yn=tt*_i,si=At*_i;let yc=H.position.y,Mc=Math.hypot(H.position.x-on,H.position.z-25)<.8&&yc<10.1&&yc>8.2;ot=Mc?.28:0,qt=Mc?.25:.12*Math.exp(-ii*4)}return xc(vi,Yn,si,ot,qt),je}function xe(S,L,V){let ee=S.PA.at(L),ae=S.SC.at(L),re=[ee,ae,Rt(V[0],V[2]),Rt(yn,Gt)],De=Math.atan(Math.tan(c.fov*Math.PI/360)*c.aspect)*.86,Be=.3*V[2]+.25*ae.z+.2*ee.z+.25*Gt,vt=Math.min(...re.map(mt=>mt.x)),Lt=22,dn=0;for(let mt=0;mt<14;mt++){dn=vt-Lt;let Qt=0;for(let it of re)Qt=Math.max(Qt,Math.abs(Math.atan2(it.z-Be,it.x-dn)));if(Qt<De)break;Lt+=3}let wn=Math.max(...re.map(mt=>mt.x))*.6+(dn+Lt)*.4,Ht=new R(dn,9+Lt*.12,Be),Wt=new R(wn+4,7.4,.7*Be+.3*Gt);return S.left&&(Ht.set(94-Ht.x,Ht.y,50-Ht.z),Wt.set(94-Wt.x,Wt.y,50-Wt.z)),{pos:Ht,look:Wt}}function ye(S,L,V){let ee=S.left?-1:1,ae=S.PA.at(L),re=S.SC.at(L),De=[new R(Le(S,V[0]),V[1],ce(S,V[2])),new R(Le(S,ae.x),3,ce(S,ae.z)),new R(Le(S,re.x),3,ce(S,re.z)),new R(Le(S,yn),10,ce(S,Gt))],Be=1-at((L-(S.tP-.7))/.5),vt=at((L-(S.tC-.1))/.45),Lt=Math.max(0,1-Be-vt),dn=[.55*Be+.45*Lt+.5*vt,.35*Be+.2*Lt+.04*vt,.05*Be+.3*Lt+.38*vt,.05*Be+.05*Lt+.08*vt],wn=new R;dn.forEach((Sn,Tt)=>wn.addScaledVector(De[Tt],Sn)),wn.y=3.4;let Ht=[De[0],De[1],De[2]].filter((Sn,Tt)=>Tt===0||(Tt===1?Be+Lt>.3:vt+Lt>.3)),Wt=new R(-.3*ee,.47,.83).normalize(),mt=c.fov*Math.PI/360,Qt=Math.atan(Math.tan(mt)*c.aspect),it=new R,jt=new R,hn=new R,Ot=new R,Tn=new R,un=new R(0,1,0),Nn=23;for(let Sn=0;Sn<10;Sn++){it.copy(wn).addScaledVector(Wt,Nn),jt.subVectors(wn,it).normalize(),hn.crossVectors(jt,un).normalize(),Ot.crossVectors(hn,jt);let Tt=!0;for(let pr of Ht){Tn.subVectors(pr,it);let Bi=Tn.dot(jt);if(Math.abs(Tn.dot(hn)/Bi)>Math.tan(Qt)*.78||Math.abs(Tn.dot(Ot)/Bi)>Math.tan(mt)*.74){Tt=!1;break}}if(Tt)break;Nn+=3}return{pos:it.clone(),look:wn.clone()}}function te(S,L,V){L=Math.max(0,(L-.14)/.86);let ee=L*L*L*(L*(L*6-15)+10),ae=ye(S,0,V),re=new R(-38,55,25),De=new R(50,32,25);S.left&&(re.set(132,55,25),De.set(44,32,25));let Be=new R().lerpVectors(re,ae.pos,ee);return Be.y=re.y+(ae.pos.y-re.y)*Math.pow(ee,1.5),{pos:Be,look:new R().lerpVectors(De,ae.look,ee)}}function $(){let S=n.getBoundingClientRect(),L=Math.round(S.width),V=Math.round(S.height);if(L<10||V<10)return;r.setSize(L,V,!1),c.aspect=L/V,c.fov=L/V<.7?50:42,c.updateProjectionMatrix();let ee=r.getPixelRatio(),ae=Math.max(64,Math.round(L*ee*p)),re=Math.max(64,Math.round(V*ee*p));h.getRenderTarget().setSize(ae,re),Ii.texel.value.set(1/ae,1/re)}let me=null;function Te(S,L,V,ee){xt=V==null?1/30:Math.max(.001,Math.min(.1,V));let ae=J[S],re=se(ae,Math.max(0,L)),De=me?{pos:new R(...me[0]),look:new R(...me[1])}:ee!=null?te(ae,ee,re):ye(ae,Math.max(0,L),re);(me||ee!=null)&&(V=null);let Be=L>ae.ev.make;if(u.jumbo.update(null,Be),(Be!==ie.made||S!==ie.i)&&(ie.made=Be,ie.i=S,t.onScore&&t.onScore({i:S,p:ae.p,made:Be,side:e.side})),!_e.init||V==null)_e.pos.copy(De.pos),_e.look.copy(De.look),_e.init=!0;else{let Lt=1-Math.exp(-V*2.6);_e.pos.lerp(De.pos,Lt),_e.look.lerp(De.look,Lt)}c.position.copy(_e.pos),c.lookAt(_e.look),qu(u,ne);let vt=L-ae.ev.make;gs.time.value=ne,gs.home.value=e.side==="h"?1:0,gs.cheer.value=vt>0?Math.min(1,.35+ae.I)*at(vt/.25)*(1-at((vt-1.3)/.9)):0,r.render(a,c)}function B(S){let L=J[S].p;u.jumbo.update(L,!1),Wu(L),Ae({i:S,n:J.length,p:L,D:e})}function j(S){de=0;let L=Math.max(0,Math.min(.05,(S-We)/1e3));if(We=S,ne+=L,t.quality==null&&f>0&&(d+=L,d>2&&(x++,m+=L,x>=90&&(m/x>.036&&(f--,v(),$()),x=0,m=0))),he>=0){if(le||(he+=L),he<vc){Te(X,-.35,null,he/vc),Z&&!_c&&!le&&(de=requestAnimationFrame(j));return}he=-1,K=-.35}le||(K+=L*cx,K>J[X].dur+hx&&(X=(X+1)%J.length,K=-.25,_e.init=!1,X===0&&t.intro!==!1&&(he=0),B(X))),Te(X,K,_e.init?L:null),Z&&!_c&&!le&&(de=requestAnimationFrame(j))}let fe=!1;function pe(){!de&&Z&&fe&&(We=performance.now(),de=requestAnimationFrame(j))}new ResizeObserver(()=>{$(),!de&&fe&&Te(X,K,null)}).observe(n),$(),typeof IntersectionObserver=="function"&&new IntersectionObserver(S=>{Z=S[0].isIntersecting,Z&&pe()},{threshold:.05}).observe(n),document.addEventListener("visibilitychange",()=>{Z=!document.hidden,Z&&pe()}),B(0);let Se=(r.compileAsync&&!t.capture?r.compileAsync(a,c):Promise.resolve()).catch(()=>null).then(()=>{fe=!0,t.capture?Te(0,0,null):pe()});return{pause(S){return le=S==null?!le:S,le||pe(),le},next(){if(he>=0){he=-1,K=-.35,_e.init=!1,le&&Te(X,K,null);return}X=(X+1)%J.length,K=-.25,_e.init=!1,B(X),le&&Te(X,K,null)},debugCam(S,L){me=S?[S,L]:null},renderAt(S,L,V){he=-1,X=S,K=L,ne=S*10+L,B(S),Te(S,L,V)},figs(){let S={};for(let L of["pa","sc","ds","dp"])C[L]&&(S[L]=C[L].root.position.toArray().map(V=>+V.toFixed(2)));if(S.ball=H.position.toArray().map(L=>+L.toFixed(2)),C.sc&&(S.scS=+C.sc.root.scale.x.toFixed(3)),C.sc){let L=new Yt;C.sc.pelvis.getWorldQuaternion(L);let V=new R(0,1,0).applyQuaternion(L),ee=new R(0,0,1).applyQuaternion(C.sc.root.quaternion);S.lean=+V.dot(ee).toFixed(3),S.fw=ee.toArray().map(ae=>+ae.toFixed(2))}return S},stop(){Z=!1,de&&cancelAnimationFrame(de),de=0},renderIntro(S,L){he=-1,X=S,ne=L*vc,B(S),Te(S,-.35,null,L)},plays:J.map(S=>({dur:S.dur,make:S.ev.make,m:S.p.m,f:S.p.f,tR:S.tR,tC:S.tC,tP:S.tP})),quality(S){return S!=null&&(f=S,v(),$()),f},resize(){$(),!de&&fe&&Te(X,K,null)},renderer:r,ready:Se}}function mx(i,e,t,n){try{if(!document.createElement("canvas").getContext("webgl2"))return Promise.resolve(null)}catch{return Promise.resolve(null)}return new Promise(s=>{new Gr().load(t,r=>{let a=null;try{a=Yu(i,e,Object.assign({},n,{floorTex:r}))}catch(o){typeof console!="undefined"&&console.error(o),s(null);return}a.ready.then(()=>s(a),()=>s(a))},void 0,()=>s(null))})}return ef(gx);})();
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
