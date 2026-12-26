var MB3D=(()=>{var wA=Object.defineProperty;var ku=Object.getOwnPropertyDescriptor;var Gu=Object.getOwnPropertyNames;var Vu=Object.prototype.hasOwnProperty;var Xu=(i,e)=>{for(var t in e)wA(i,t,{get:e[t],enumerable:!0})},Wu=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Gu(e))!Vu.call(i,s)&&s!==t&&wA(i,s,{get:()=>e[s],enumerable:!(n=ku(e,s))||n.enumerable});return i};var Qu=i=>Wu(wA({},"__esModule",{value:!0}),i);var ox={};Xu(ox,{init:()=>Hu,start:()=>ax});var xo="188";var eh=0,ol=1,th=2;var Ji=1,nh=2,ks=3,Ii=0,$t=1,en=2,Zi=0,Gs=1,Vs=2,Al=3,ll=4,ih=5;var Ki=100,sh=101,rh=102,ah=103,oh=104,Ah=200,lh=201,ch=202,hh=203,cl=204,hl=205,uh=206,fh=207,dh=208,ph=209,mh=210,gh=211,xh=212,vh=213,_h=214,Ha=0,ka=1,Ga=2,Ms=3,Va=4,Xa=5,Wa=6,Qa=7,vo=0,yh=1,Mh=2,ni=0,ul=1,fl=2,dl=3,pl=4,ml=5,gl=6,Ur=7,KA="attached",wh="detached",xl=300,pi=301,Bi=302,Fr=303,Or=304,ws=1e3,Zn=1001,qa=1002,Bt=1003,_o=1004;var vl=1005;var un=1006,Sh=1007;var ji=1008;var xn=1009,_l=1010,yl=1011,Xs=1012,yo=1013,Xn=1014,An=1015,Cn=1016,Mo=1017,wo=1018,$i=1020,Ml=35902,wl=35899,Sl=1021,bl=1022,Bn=1023,jn=1026,ii=1027,So=1028,bo=1029,Li=1030,Eo=1031;var To=1033,zr=33776,Hr=33777,kr=33778,Gr=33779,Co=35840,Ro=35841,Po=35842,Do=35843,Io=36196,Bo=37492,Lo=37496,No=37488,Uo=37489,Vr=37490,Fo=37491,Oo=37808,zo=37809,Ho=37810,ko=37811,Go=37812,Vo=37813,Xo=37814,Wo=37815,Qo=37816,qo=37817,Yo=37818,Jo=37819,Zo=37820,Ko=37821,jo=36492,$o=36494,eA=36495,tA=36283,nA=36284,Xr=36285,iA=36286;var pr=2300,Ya=2301,Fa=2302,jA=2303,$A=2400,el=2401,tl=2402;var bh=3200;var Wr=0,Eh=1,mi="",Pt="srgb",mr="srgb-linear",gr="linear",dt="srgb";var Oa=7680;var Th=519,Ch=512,Rh=513,Ph=514,El=515,Dh=516,Ih=517,Tl=518,Cl=519,Bh=35044;var Rl="300 es",Pn=2e3,Ss=2001;function qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Yu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Yu.Float16Array=Float16Array);function Ju(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){let i=bs("canvas");return i.style.display="block",i}var dc={},Es=null;function Pl(...i){let e="THREE."+i.shift();Es?Es("log",e,...i):console.log(e,...i)}function Nh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Nh(i);let e="THREE."+i.shift();if(Es)Es("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Nh(i);let e="THREE."+i.shift();if(Es)Es("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Kn(...i){let e=i.join(" ");e in dc||(dc[e]=!0,Fe(...i))}function Uh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Fh={[Ha]:Ha,[Ga]:Wa,[Va]:Va,[Ms]:Xa,[ka]:ka,[Wa]:Ga,[Qa]:Qa,[Xa]:Ms},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var SA=Math.PI/180,xr=180/Math.PI;function Ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Zu(i,e){return(i%e+e)%e}function bA(i,e,t){return(1-t)*i+t*e}function sA(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ku(i,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return i;let t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ju(i,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return i;let t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ul=class Ul{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ul.prototype.isVector2=!0;var Ze=Ul,jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let A=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a+0],f=r[a+1],d=r[a+2],x=r[a+3];if(u!==x||A!==h||l!==f||c!==d){let m=A*h+l*f+c*d+u*x;m<0&&(h=-h,f=-f,d=-d,x=-x,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),P=Math.sin(v);p=Math.sin(p*v)/P,o=Math.sin(o*v)/P,A=A*p+h*o,l=l*p+f*o,c=c*p+d*o,u=u*p+x*o}else{A=A*p+h*o,l=l*p+f*o,c=c*p+d*o,u=u*p+x*o;let v=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=v,l*=v,c*=v,u*=v}}e[t]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],A=n[s+1],l=n[s+2],c=n[s+3],u=r[a],h=r[a+1],f=r[a+2],d=r[a+3];return e[t]=o*d+c*u+A*f-l*h,e[t+1]=A*d+c*h+l*u-o*f,e[t+2]=l*d+c*f+o*h-A*u,e[t+3]=c*d-o*u-A*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,A=Math.sin,l=o(n/2),c=o(s/2),u=o(r/2),h=A(n/2),f=A(s/2),d=A(r/2);switch(a){case"XYZ":this._x=h*c*u+l*f*d,this._y=l*f*u-h*c*d,this._z=l*c*d+h*f*u,this._w=l*c*u-h*f*d;break;case"YXZ":this._x=h*c*u+l*f*d,this._y=l*f*u-h*c*d,this._z=l*c*d-h*f*u,this._w=l*c*u+h*f*d;break;case"ZXY":this._x=h*c*u-l*f*d,this._y=l*f*u+h*c*d,this._z=l*c*d+h*f*u,this._w=l*c*u-h*f*d;break;case"ZYX":this._x=h*c*u-l*f*d,this._y=l*f*u+h*c*d,this._z=l*c*d-h*f*u,this._w=l*c*u+h*f*d;break;case"YZX":this._x=h*c*u+l*f*d,this._y=l*f*u+h*c*d,this._z=l*c*d-h*f*u,this._w=l*c*u-h*f*d;break;case"XZY":this._x=h*c*u-l*f*d,this._y=l*f*u-h*c*d,this._z=l*c*d+h*f*u,this._w=l*c*u+h*f*d;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],A=t[9],l=t[2],c=t[6],u=t[10],h=n+o+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-A)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(c-A)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(A+c)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(A+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,A=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+s*l-r*A,this._y=s*c+a*A+r*o-n*l,this._z=r*c+a*l+n*A-s*o,this._w=a*c-n*o-s*A-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let A=1-t;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);A=Math.sin(A*l)/c,t=Math.sin(t*l)/c,this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this._onChangeCallback()}else this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fl=class Fl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,A=e.w,l=2*(a*s-o*n),c=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+A*l+a*u-o*c,this.y=n+A*c+o*l-r*u,this.z=s+A*u+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,A=t.z;return this.x=s*A-r*o,this.y=r*a-n*A,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return EA.copy(this).projectOnVector(e),this.sub(EA)}reflect(e){return this.sub(EA.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fl.prototype.isVector3=!0;var I=Fl,EA=new I,pc=new jt,Ol=class Ol{constructor(e,t,n,s,r,a,o,A,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,l)}set(e,t,n,s,r,a,o,A,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=A,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],f=n[5],d=n[8],x=s[0],m=s[3],p=s[6],v=s[1],P=s[4],S=s[7],b=s[2],w=s[5],g=s[8];return r[0]=a*x+o*v+A*b,r[3]=a*m+o*P+A*w,r[6]=a*p+o*S+A*g,r[1]=l*x+c*v+u*b,r[4]=l*m+c*P+u*w,r[7]=l*p+c*S+u*g,r[2]=h*x+f*v+d*b,r[5]=h*m+f*P+d*w,r[8]=h*p+f*S+d*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*r*c+n*o*A+s*r*l-s*a*A}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8],u=c*a-o*l,h=o*A-c*r,f=l*r-a*A,d=t*u+n*h+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return e[0]=u*x,e[1]=(s*l-c*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(c*t-s*A)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*A-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*a+l*o)+a+e,-s*l,s*A,-s*(-l*a+A*o)+o+t,0,0,1),this}scale(e,t){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(TA.makeScale(e,t)),this}rotate(e){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(TA.makeRotation(-e)),this}translate(e,t){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(TA.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ol.prototype.isMatrix3=!0;var Ye=Ol,TA=new Ye,mc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $u(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var it=$u();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{as===void 0&&(as=bs("canvas")),as.width=e.width,as.height=e.height;let s=as.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ef=0,Ts=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(CA(s[a].image)):r.push(CA(s[a]))}else r=CA(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function CA(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var tf=0,RA=new I,on=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=un,a=ji,o=Bn,A=xn,l=i.DEFAULT_ANISOTROPY,c=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Ws(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=A,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(RA).x}get height(){return this.source.getSize(RA).y}get depth(){return this.source.getSize(RA).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=xl;on.DEFAULT_ANISOTROPY=1;var zl=class zl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,A=e.elements,l=A[0],c=A[4],u=A[8],h=A[1],f=A[5],d=A[9],x=A[2],m=A[6],p=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+x)<.1&&Math.abs(d+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,S=(f+1)/2,b=(p+1)/2,w=(c+h)/4,g=(u+x)/4,M=(d+m)/4;return P>S&&P>b?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=w/n,r=g/n):S>b?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-d)*(m-d)+(u-x)*(u-x)+(h-c)*(h-c));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(u-x)/v,this.z=(h-c)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zl.prototype.isVector4=!0;var rt=zl,Za=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],A=o.images?o.images[0]:o.image;A.width=e,A.height=t,A.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ts(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var go=class go{constructor(e,t,n,s,r,a,o,A,l,c,u,h,f,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,l,c,u,h,f,d,x,m)}set(e,t,n,s,r,a,o,A,l,c,u,h,f,d,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=A,p[2]=l,p[6]=c,p[10]=u,p[14]=h,p[3]=f,p[7]=d,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new go().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),A=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*c,f=a*u,d=o*c,x=o*u;t[0]=A*c,t[4]=-A*u,t[8]=l,t[1]=f+d*l,t[5]=h-x*l,t[9]=-o*A,t[2]=x-h*l,t[6]=d+f*l,t[10]=a*A}else if(e.order==="YXZ"){let h=A*c,f=A*u,d=l*c,x=l*u;t[0]=h+x*o,t[4]=d*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=f*o-d,t[6]=x+h*o,t[10]=a*A}else if(e.order==="ZXY"){let h=A*c,f=A*u,d=l*c,x=l*u;t[0]=h-x*o,t[4]=-a*u,t[8]=d+f*o,t[1]=f+d*o,t[5]=a*c,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*A}else if(e.order==="ZYX"){let h=a*c,f=a*u,d=o*c,x=o*u;t[0]=A*c,t[4]=d*l-f,t[8]=h*l+x,t[1]=A*u,t[5]=x*l+h,t[9]=f*l-d,t[2]=-l,t[6]=o*A,t[10]=a*A}else if(e.order==="YZX"){let h=a*A,f=a*l,d=o*A,x=o*l;t[0]=A*c,t[4]=x-h*u,t[8]=d*u+f,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=f*u+d,t[10]=h-x*u}else if(e.order==="XZY"){let h=a*A,f=a*l,d=o*A,x=o*l;t[0]=A*c,t[4]=-u,t[8]=l*c,t[1]=h*u+x,t[5]=a*c,t[9]=f*u-d,t[2]=d*u-f,t[6]=o*c,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nf,e,sf)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Mi.crossVectors(n,_n),Mi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Mi.crossVectors(n,_n)),Mi.normalize(),aa.crossVectors(_n,Mi),s[0]=Mi.x,s[4]=aa.x,s[8]=_n.x,s[1]=Mi.y,s[5]=aa.y,s[9]=_n.y,s[2]=Mi.z,s[6]=aa.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],f=n[13],d=n[2],x=n[6],m=n[10],p=n[14],v=n[3],P=n[7],S=n[11],b=n[15],w=s[0],g=s[4],M=s[8],L=s[12],C=s[1],O=s[5],H=s[9],D=s[13],B=s[2],k=s[6],V=s[10],G=s[14],Z=s[3],J=s[7],K=s[11],he=s[15];return r[0]=a*w+o*C+A*B+l*Z,r[4]=a*g+o*O+A*k+l*J,r[8]=a*M+o*H+A*V+l*K,r[12]=a*L+o*D+A*G+l*he,r[1]=c*w+u*C+h*B+f*Z,r[5]=c*g+u*O+h*k+f*J,r[9]=c*M+u*H+h*V+f*K,r[13]=c*L+u*D+h*G+f*he,r[2]=d*w+x*C+m*B+p*Z,r[6]=d*g+x*O+m*k+p*J,r[10]=d*M+x*H+m*V+p*K,r[14]=d*L+x*D+m*G+p*he,r[3]=v*w+P*C+S*B+b*Z,r[7]=v*g+P*O+S*k+b*J,r[11]=v*M+P*H+S*V+b*K,r[15]=v*L+P*D+S*G+b*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],A=e[9],l=e[13],c=e[2],u=e[6],h=e[10],f=e[14],d=e[3],x=e[7],m=e[11],p=e[15],v=A*f-l*h,P=o*f-l*u,S=o*h-A*u,b=a*f-l*c,w=a*h-A*c,g=a*u-o*c;return t*(x*v-m*P+p*S)-n*(d*v-m*b+p*w)+s*(d*P-x*b+p*g)-r*(d*S-x*w+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],A=e[2],l=e[6],c=e[10];return t*(a*c-o*l)-n*(r*c-o*A)+s*(r*l-a*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8],u=e[9],h=e[10],f=e[11],d=e[12],x=e[13],m=e[14],p=e[15],v=t*o-n*a,P=t*A-s*a,S=t*l-r*a,b=n*A-s*o,w=n*l-r*o,g=s*l-r*A,M=c*x-u*d,L=c*m-h*d,C=c*p-f*d,O=u*m-h*x,H=u*p-f*x,D=h*p-f*m,B=v*D-P*H+S*O+b*C-w*L+g*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return e[0]=(o*D-A*H+l*O)*k,e[1]=(s*H-n*D-r*O)*k,e[2]=(x*g-m*w+p*b)*k,e[3]=(h*w-u*g-f*b)*k,e[4]=(A*C-a*D-l*L)*k,e[5]=(t*D-s*C+r*L)*k,e[6]=(m*S-d*g-p*P)*k,e[7]=(c*g-h*S+f*P)*k,e[8]=(a*H-o*C+l*M)*k,e[9]=(n*C-t*H-r*M)*k,e[10]=(d*w-x*S+p*v)*k,e[11]=(u*S-c*w-f*v)*k,e[12]=(o*L-a*O-A*M)*k,e[13]=(t*O-n*L+s*M)*k,e[14]=(x*P-d*b-m*v)*k,e[15]=(c*b-u*P+h*v)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,A=e.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*A,l*A+s*o,0,l*o+s*A,c*o+n,c*A-s*a,0,l*A-s*o,c*A+s*a,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,A=t._w,l=r+r,c=a+a,u=o+o,h=r*l,f=r*c,d=r*u,x=a*c,m=a*u,p=o*u,v=A*l,P=A*c,S=A*u,b=n.x,w=n.y,g=n.z;return s[0]=(1-(x+p))*b,s[1]=(f+S)*b,s[2]=(d-P)*b,s[3]=0,s[4]=(f-S)*w,s[5]=(1-(h+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(d+P)*g,s[9]=(m-v)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),A=os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let l=1/a,c=1/o,u=1/A;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=c,On.elements[5]*=c,On.elements[6]*=c,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,t.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=A,this}makePerspective(e,t,n,s,r,a,o=Pn,A=!1){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),d,x;if(A)d=r/(a-r),x=a*r/(a-r);else if(o===Pn)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ss)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pn,A=!1){let l=this.elements,c=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),d,x;if(A)d=1/(a-r),x=a/(a-r);else if(o===Pn)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ss)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};go.prototype.isMatrix4=!0;var Qe=go,os=new I,On=new Qe,nf=new I(0,0,0),sf=new I(1,1,1),Mi=new I,aa=new I,_n=new I,xc=new Qe,vc=new jt,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],A=s[1],l=s[5],c=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vc.setFromEuler(this),this.setFromQuaternion(vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rf=0,_c=new I,As=new jt,oi=new Qe,oa=new I,ar=new I,af=new I,of=new jt,yc=new I(1,0,0),Mc=new I(0,1,0),wc=new I(0,0,1),Sc={type:"added"},Af={type:"removed"},ls={type:"childadded",child:null},PA={type:"childremoved",child:null},DA=!0,IA=!0,zt=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new ei,n=new jt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ye}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=DA,this.matrixWorldAutoUpdate=IA,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(yc,e)}rotateY(e){return this.rotateOnAxis(Mc,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return _c.copy(e).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yc,e)}translateY(e){return this.translateOnAxis(Mc,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ar,oa,this.up):oi.lookAt(oa,ar,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(oi),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sc),ls.child=e,this.dispatchEvent(ls),ls.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Af),PA.child=e,this.dispatchEvent(PA),PA.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sc),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,of,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];r(e.shapes,u)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,l=this.material.length;A<l;A++)o.push(r(e.materials,this.material[A]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];s.animations.push(r(e.animations,A))}}if(t){let o=a(e.geometries),A=a(e.materials),l=a(e.textures),c=a(e.images),u=a(e.shapes),h=a(e.skeletons),f=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let A=[];for(let l in o){let c=o[l];delete c.metadata,A.push(c)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),DA}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),DA=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),IA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),IA=e}};zt.DEFAULT_UP=new I(0,1,0);var Qt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lf={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),f=.02,d=.005;l.inputState.pinching&&h>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return o!==null&&(o.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},ki={h:0,s:0,l:0};function BA(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Zu(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=BA(a,r,e+1/3),this.g=BA(a,r,e),this.b=BA(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=Oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return it.workingToColorSpace(rn.copy(this),e),Math.round(st(rn.r*255,0,255))*65536+Math.round(st(rn.g*255,0,255))*256+Math.round(st(rn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),A,l,c=(o+a)/2;if(o===a)A=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return e.h=A,e.s=l,e.l=c,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Pt){it.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(ki),zn.s===0&&(zn.h=ki.h),ki.s===0&&(ki.h=zn.h);let n=bA(zn.h,ki.h,t),s=bA(zn.s,ki.s,t),r=bA(zn.l,ki.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Be;Be.NAMES=Oh;var yr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rs=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new I,Ai=new I,LA=new I,li=new I,cs=new I,hs=new I,bc=new I,NA=new I,UA=new I,FA=new I,OA=new rt,zA=new rt,HA=new rt,Mr=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),Ai.subVectors(n,t),LA.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(Ai),A=Hn.dot(LA),l=Ai.dot(Ai),c=Ai.dot(LA),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*A-o*c)*h,d=(a*c-o*A)*h;return r.set(1-f-d,d,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,A){return this.getBarycoord(e,t,n,s,li)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,li.x),A.addScaledVector(a,li.y),A.addScaledVector(o,li.z),A)}static getInterpolatedAttribute(e,t,n,s,r,a){return OA.setScalar(0),zA.setScalar(0),HA.setScalar(0),OA.fromBufferAttribute(e,t),zA.fromBufferAttribute(e,n),HA.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(OA,r.x),a.addScaledVector(zA,r.y),a.addScaledVector(HA,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),Ai.subVectors(e,t),Hn.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Hn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;cs.subVectors(s,n),hs.subVectors(r,n),NA.subVectors(e,n);let A=cs.dot(NA),l=hs.dot(NA);if(A<=0&&l<=0)return t.copy(n);UA.subVectors(e,s);let c=cs.dot(UA),u=hs.dot(UA);if(c>=0&&u<=c)return t.copy(s);let h=A*u-c*l;if(h<=0&&A>=0&&c<=0&&A-c>0)return a=A/(A-c),t.copy(n).addScaledVector(cs,a);FA.subVectors(e,r);let f=cs.dot(FA),d=hs.dot(FA);if(d>=0&&f<=d)return t.copy(r);let x=f*l-A*d;if(x<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(hs,o);let m=c*d-f*u;if(m<=0&&u-c>=0&&f-d>=0)return bc.subVectors(r,s),o=(u-c)/(u-c+(f-d)),t.copy(s).addScaledVector(bc,o);let p=1/(m+x+h);return a=x*p,o=h*p,t.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(or),la.subVectors(this.max,or),us.subVectors(e.a,or),fs.subVectors(e.b,or),ds.subVectors(e.c,or),!kA(cf,us,fs,ds,la)))return!1;wi.subVectors(fs,us),Si.subVectors(ds,fs),Gi.subVectors(us,ds);let t=[0,-wi.z,wi.y,0,-Si.z,Si.y,0,-Gi.z,Gi.y,wi.z,0,-wi.x,Si.z,0,-Si.x,Gi.z,0,-Gi.x,-wi.y,wi.x,0,-Si.y,Si.x,0,-Gi.y,Gi.x,0];return kA(t,us,fs,ds,la)?(ca.crossVectors(wi,Si),t=[ca.x,ca.y,ca.z],kA(t,us,fs,ds,la)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new I,new I,new I,new I,new I,new I,new I,new I],kn=new I,Aa=new Gn,us=new I,fs=new I,ds=new I,wi=new I,Si=new I,Gi=new I,or=new I,la=new I,ca=new I,Vi=new I,cf=[1,0,0,0,1,0,0,0,1];function kA(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);let o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),A=e.dot(Vi),l=t.dot(Vi),c=n.dot(Vi);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>o)return!1}return!0}var Gt=new I,ha=new Ze,hf=0,wn=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?Dl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ku(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ju(e,this.array)}};var Ei=class extends wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ps=class extends wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends wn{constructor(e,t,n){super(new Float32Array(e),t,n)}},uf=new Gn,Ar=new I,GA=new I,Dn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):uf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(GA.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(GA)),this.expandByPoint(Ar.copy(e.center).sub(GA))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ff=0,Rn=new Qe,VA=new zt,ps=new I,yn=new Gn,lr=new Gn,Yn=new I,ua=new I,fa=new I,vt=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qu(e)?Ps:Ei)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return VA.lookAt(e),VA.updateMatrix(),this.applyMatrix4(VA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,yn.min),fa.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(fa)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(ua.addVectors(yn.min,lr.min),fa.addVectors(yn.max,lr.max),yn.expandByPoint(ua),yn.expandByPoint(fa)):(yn.expandByPoint(lr.min),yn.expandByPoint(lr.max))}yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],A=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Yn.fromBufferAttribute(o,l),A&&(ps.fromBufferAttribute(e,l),Yn.add(ps)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],A=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new I,A[L]=new I;let c=new I,u=new I,h=new I,f=new Ze,d=new Ze,x=new Ze,m=new I,p=new I;function v(L,C,O){l[L]=l[C]=l[O]=1,c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,O),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,C),x.fromBufferAttribute(r,O),u.sub(c),h.sub(c),d.sub(f),x.sub(f);let H=1/(d.x*x.y-x.x*d.y);isFinite(H)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(H),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(H),o[L].add(m),o[C].add(m),o[O].add(m),A[L].add(p),A[C].add(p),A[O].add(p))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let L=0,C=P.length;L<C;++L){let O=P[L],H=O.start,D=O.count;for(let B=H,k=Math.min(e.count,H+D);B<k;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new I,b=new I,w=new I,g=new I;function M(L){w.fromBufferAttribute(s,L),g.copy(w);let C=o[L];S.copy(C),S.sub(w.multiplyScalar(w.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),b.crossVectors(g,C);let H=b.dot(A[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,H)}for(let L=0,C=n.count;L<C;++L)l[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new I,r=new I,a=new I,o=new I,A=new I,l=new I,c=new I,u=new I;if(e)for(let h=0,f=e.count;h<f;h+=3){let d=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,d),A.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(c),A.add(c),l.add(c),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,A.x,A.y,A.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(o,A){let l=o.array,c=o.itemSize,u=o.normalized,h=new l.constructor(A.length*c),f=0,d=0;for(let x=0,m=A.length;x<m;x++){o.isInterleavedBufferAttribute?f=A[x]*o.data.stride+o.offset:f=A[x]*c;for(let p=0;p<c;p++)h[d++]=l[f++]}return new wn(h,c,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let A=s[o],l=e(A,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let A=[],l=r[o];for(let c=0,u=l.length;c<u;c++){let h=l[c],f=e(h,n);A.push(f)}t.morphAttributes[o]=A}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let l=n[A];e.data.attributes[A]=l.toJSON(e.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];c.push(f.toJSON(e.data))}c.length>0&&(s[A]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],u=r[l];for(let h=0,f=u.length;h<f;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var XA=new I,df=new I,pf=new Ye,Mn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=XA.subVectors(n,t).cross(df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(XA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pf.getNormalMatrix(e),s=this.coplanarPoint(XA).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mf=0,Vn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Gs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=hl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let A=r[o];delete A.metadata,a.push(A)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hi=new I,WA=new I,da=new I,pa=new I,Qi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){WA.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),pa.copy(this.origin).sub(WA);let r=e.distanceTo(t)*.5,a=-this.direction.dot(da),o=pa.dot(this.direction),A=-pa.dot(da),l=pa.lengthSq(),c=Math.abs(1-a*a),u,h,f,d;if(c>0)if(u=a*A-o,h=a*o-A,d=r*c,u>=0)if(h>=-d)if(h<=d){let x=1/c;u*=x,h*=x,f=u*(u+a*h+2*o)+h*(a*u+h+2*A)+l}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*A)+l;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*A)+l;else h<=-d?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-A),r),f=-u*u+h*(h+2*A)+l):h<=d?(u=0,h=Math.min(Math.max(-r,-A),r),f=h*(h+2*A)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-A),r),f=-u*u+h*(h+2*A)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(WA).addScaledVector(da,h),f}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,A=n+a;return A<0?null:o<0?this.at(A,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),c>=0?(r=(e.min.y-h.y)*c,a=(e.max.y-h.y)*c):(r=(e.max.y-h.y)*c,a=(e.min.y-h.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,A=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,A=(e.min.z-h.z)*u),n>A||o>s)||((o>n||n!==n)&&(n=o),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,A=o.x,l=o.y,c=o.z,u=e.x-a.x,h=e.y-a.y,f=e.z-a.z,d=t.x-a.x,x=t.y-a.y,m=t.z-a.z,p=n.x-a.x,v=n.y-a.y,P=n.z-a.z,S=Math.abs(A),b=Math.abs(l),w=Math.abs(c),g,M,L,C,O,H,D,B,k,V,G,Z;if(S>=b&&S>=w?(L=A,H=u,k=d,Z=p,A>=0?(g=l,M=c,C=h,O=f,D=x,B=m,V=v,G=P):(g=c,M=l,C=f,O=h,D=m,B=x,V=P,G=v)):b>=w?(L=l,H=h,k=x,Z=v,l>=0?(g=c,M=A,C=f,O=u,D=m,B=d,V=P,G=p):(g=A,M=c,C=u,O=f,D=d,B=m,V=p,G=P)):(L=c,H=f,k=m,Z=P,c>=0?(g=A,M=l,C=u,O=h,D=d,B=x,V=p,G=v):(g=l,M=A,C=h,O=u,D=x,B=d,V=v,G=p)),L===0)return null;let J=g/L,K=M/L,he=1/L,me=C-J*H,Oe=O-K*H,j=D-J*k,ne=B-K*k,$=V-J*Z,ce=G-K*Z,re=$*ne-ce*j,we=me*ce-Oe*$,_e=j*Oe-ne*me;if(s){if(re<0||we<0||_e<0)return null}else if((re<0||we<0||_e<0)&&(re>0||we>0||_e>0))return null;let de=re+we+_e;if(de===0)return null;let xe=he*(re*H+we*k+_e*Z);return(de>0?xe<0:xe>0)?null:this.at(xe/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ec=new Qe,Xi=new Qi,ma=new Dn,Tc=new I,ga=new I,xa=new I,va=new I,Cc=new I,Rc=new I,Pc=new I,_a=new Ze,ya=new Ze,Ma=new Ze,QA=new rt,wa=new rt,Dc=new I,Sa=new I,Ne=class extends zt{constructor(e=new vt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let A=this.morphTargetInfluences;if(a&&A){wa.setScalar(0);for(let l=0,c=a.length;l<c;l++){let u=A[l];u!==0&&(QA.fromBufferAttribute(a[l],t),o?wa.addScaledVector(QA,u):wa.addScaledVector(QA.sub(n),u))}n.add(wa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(ma.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ma,Tc)===null||Xi.origin.distanceToSquared(Tc)>(e.far-e.near)**2))&&(Ec.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=h.length;d<x;d++){let m=h[d],p=a[m.materialIndex],v=Math.max(m.start,f.start),P=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,b=P;S<b;S+=3){let w=o.getX(S),g=o.getX(S+1),M=o.getX(S+2);s=ba(this,p,e,n,l,c,u,w,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=d,p=x;m<p;m+=3){let v=o.getX(m),P=o.getX(m+1),S=o.getX(m+2);s=ba(this,a,e,n,l,c,u,v,P,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(a))for(let d=0,x=h.length;d<x;d++){let m=h[d],p=a[m.materialIndex],v=Math.max(m.start,f.start),P=Math.min(A.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,b=P;S<b;S+=3){let w=S,g=S+1,M=S+2;s=ba(this,p,e,n,l,c,u,w,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,f.start),x=Math.min(A.count,f.start+f.count);for(let m=d,p=x;m<p;m+=3){let v=m,P=m+1,S=m+2;s=ba(this,a,e,n,l,c,u,v,P,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gf(i,e,t,n,s,r,a,o){let A;if(e.side===$t?A=n.intersectTriangle(a,r,s,!0,o):A=n.intersectTriangle(s,r,a,e.side===Ii,o),A===null)return null;Sa.copy(o),Sa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sa);return l<t.near||l>t.far?null:{distance:l,point:Sa.clone(),object:i}}function ba(i,e,t,n,s,r,a,o,A,l){i.getVertexAttribute("position",o,ga),i.getVertexAttribute("position",A,xa),i.getVertexAttribute("position",l,va);let c=gf(i,e,t,n,ga,xa,va,Dc);if(c){let u=new I;Mr.getBarycoord(Dc,ga,xa,va,u),s&&(i.getVertexAttribute("uv",o,_a),i.getVertexAttribute("uv",A,ya),i.getVertexAttribute("uv",l,Ma),c.uv=new Ze().addScaledVector(_a,u.x).addScaledVector(ya,u.y).addScaledVector(Ma,u.z)),r&&(i.getVertexAttribute("uv1",o,_a),i.getVertexAttribute("uv1",A,ya),i.getVertexAttribute("uv1",l,Ma),c.uv1=new Ze().addScaledVector(_a,u.x).addScaledVector(ya,u.y).addScaledVector(Ma,u.z)),a&&(i.getVertexAttribute("normal",o,Cc),i.getVertexAttribute("normal",A,Rc),i.getVertexAttribute("normal",l,Pc),c.normal=new I().addScaledVector(Cc,u.x).addScaledVector(Rc,u.y).addScaledVector(Pc,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:A,c:l,normal:new I,materialIndex:0};Mr.getNormal(ga,xa,va,h.normal),c.face=h,c.barycoord=u}return c}var cr=new rt,Ic=new rt,Bc=new rt,Lc=new rt,hr=new rt,Ea=new I,qA=new Dn,Nc=new Qe,YA=new Qi,wr=class extends Ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=KA,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingBox.expandByPoint(Ea)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingSphere.expandByPoint(Ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qA.copy(this.boundingSphere),qA.applyMatrix4(s),e.ray.intersectsSphere(qA)!==!1&&(Nc.copy(s).invert(),YA.copy(e.ray).applyMatrix4(Nc),!(this.boundingBox!==null&&YA.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,YA)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(hr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,hr),n.x=hr.x,n.y=hr.y,n.z=hr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===KA?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ic.fromBufferAttribute(s.attributes.skinIndex,e),Bc.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(cr.copy(t),t.set(0,0,0,0)):(cr.set(t.x,t.y,t.z,1),t.set(0,0,0)),cr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Bc.getComponent(r);if(a!==0){let o=Ic.getComponent(r);Lc.copy(cr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Lc,a)}}return t.isVector4&&(t.w=cr.w),t.applyMatrix4(this.bindMatrixInverse)}},Ds=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Is=class extends on{constructor(e=null,t=1,n=1,s,r,a,o,A,l=Bt,c=Bt,u,h){super(null,a,o,A,l,c,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uc=new Qe,xf=new Qe,Sr=class i{constructor(e=[],t=[]){this.uuid=Ws(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:xf;Uc.multiplyMatrices(o,t[r]),Uc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Is(t,e,e,Bn,An);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new Ds),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ti=class extends wn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new Qe,Fc=new Qe,Ta=[],Oc=new Gn,vf=new Qe,ur=new Ne,fr=new Dn,fi=class extends Ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),Oc.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(Oc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),fr.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),e.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),Fc.multiplyMatrices(n,ms),ur.matrixWorld=Fc,ur.raycast(e,Ta);for(let a=0,o=Ta.length;a<o;a++){let A=Ta[a];A.instanceId=r,A.object=this,t.push(A)}Ta.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,So,An));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,A=s*e;return r[A]=o,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Wi=new Dn,_f=new Ze(.5,.5),Ca=new I,Ci=class{constructor(e=new Mn,t=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],A=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],x=r[9],m=r[10],p=r[11],v=r[12],P=r[13],S=r[14],b=r[15];if(s[0].setComponents(l-a,f-c,p-d,b-v).normalize(),s[1].setComponents(l+a,f+c,p+d,b+v).normalize(),s[2].setComponents(l+o,f+u,p+x,b+P).normalize(),s[3].setComponents(l-o,f-u,p-x,b-P).normalize(),n)s[4].setComponents(A,h,m,S).normalize(),s[5].setComponents(l-A,f-h,p-m,b-S).normalize();else if(s[4].setComponents(l-A,f-h,p-m,b-S).normalize(),t===Pn)s[5].setComponents(l+A,f+h,p+m,b+S).normalize();else if(t===Ss)s[5].setComponents(A,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=_f.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zc=new Qe,ja=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(zc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var qi=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$a=new I,eo=new I,Hc=new Qe,dr=new Qi,Ra=new Dn,JA=new I,kc=new I,to=class extends zt{constructor(e=new vt,t=new qi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$a.fromBufferAttribute(t,s-1),eo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$a.distanceTo(eo);e.setAttribute("lineDistance",new qe(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;Hc.copy(s).invert(),dr.copy(e.ray).applyMatrix4(Hc);let o=r/s.getMaxScaleOnAxis(),A=o*o,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let x=f,m=d-1;x<m;x+=l){let p=c.getX(x),v=c.getX(x+1),P=Pa(this,e,dr,A,p,v,x);P&&t.push(P)}if(this.isLineLoop){let x=c.getX(d-1),m=c.getX(f),p=Pa(this,e,dr,A,x,m,d-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=f,m=d-1;x<m;x+=l){let p=Pa(this,e,dr,A,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Pa(this,e,dr,A,d-1,f,d-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if($a.fromBufferAttribute(o,s),eo.fromBufferAttribute(o,r),t.distanceSqToSegment($a,eo,JA,kc)>n)return;JA.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(JA);if(!(l<e.near||l>e.far))return{distance:l,point:kc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Gc=new I,Vc=new I,Bs=class extends to{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gc.fromBufferAttribute(t,s),Vc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gc.distanceTo(Vc);e.setAttribute("lineDistance",new qe(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ls=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xc=new Qe,nl=new Qi,Da=new Dn,Ia=new I,br=class extends zt{constructor(e=new vt,t=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;Xc.copy(s).invert(),nl.copy(e.ray).applyMatrix4(Xc);let o=r/s.getMaxScaleOnAxis(),A=o*o,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let d=h,x=f;d<x;d++){let m=l.getX(d);Ia.fromBufferAttribute(u,m),Wc(Ia,m,A,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let d=h,x=f;d<x;d++)Ia.fromBufferAttribute(u,d),Wc(Ia,d,A,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wc(i,e,t,n,s,r,a){let o=nl.distanceSqToPoint(i);if(o<t){let A=new I;nl.closestPointToPoint(i,A),A.applyMatrix4(n);let l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Er=class extends on{constructor(e=[],t=pi,n,s,r,a,o,A,l,c){super(e,t,n,s,r,a,o,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sn=class extends on{constructor(e,t,n,s,r,a,o,A,l){super(e,t,n,s,r,a,o,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends on{constructor(e,t,n=Xn,s,r,a,o=Bt,A=Bt,l,c=jn,u=1){if(c!==jn&&c!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,A,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tr=class extends di{constructor(e,t=Xn,n=pi,s,r,a=Bt,o=Bt,A,l=jn){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,o,A,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cr=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_t=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let A=[],l=[],c=[],u=[],h=0,f=0;d("z","y","x",-1,-1,n,t,e,a,r,0),d("z","y","x",1,-1,n,t,-e,a,r,1),d("x","z","y",1,1,e,n,t,s,a,2),d("x","z","y",1,-1,e,n,-t,s,a,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(u,2));function d(x,m,p,v,P,S,b,w,g,M,L){let C=S/g,O=b/M,H=S/2,D=b/2,B=w/2,k=g+1,V=M+1,G=0,Z=0,J=new I;for(let K=0;K<V;K++){let he=K*O-D;for(let me=0;me<k;me++){let Oe=me*C-H;J[x]=Oe*v,J[m]=he*P,J[p]=B,l.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=w>0?1:-1,c.push(J.x,J.y,J.z),u.push(me/g),u.push(1-K/M),G+=1}}for(let K=0;K<M;K++)for(let he=0;he<g;he++){let me=h+he+k*K,Oe=h+he+k*(K+1),j=h+(he+1)+k*(K+1),ne=h+(he+1)+k*K;A.push(me,Oe,ne),A.push(Oe,j,ne),Z+=6}o.addGroup(f,Z,L),f+=Z,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ti=class i extends vt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],A=[],l=[],c=t/2,u=Math.PI/2*e,h=t,f=2*u+h,d=n*2+r,x=s+1,m=new I,p=new I;for(let v=0;v<=d;v++){let P=0,S=0,b=0,w=0;if(v<=n){let L=v/n,C=L*Math.PI/2;S=-c-e*Math.cos(C),b=e*Math.sin(C),w=-e*Math.cos(C),P=L*u}else if(v<=n+r){let L=(v-n)/r;S=-c+L*t,b=e,w=0,P=u+L*h}else{let L=(v-n-r)/n,C=L*Math.PI/2;S=c+e*Math.sin(C),b=e*Math.cos(C),w=e*Math.sin(C),P=u+h+L*u}let g=Math.max(0,Math.min(1,P/f)),M=0;v===0?M=-.5/s:v===d&&(M=.5/s);for(let L=0;L<=s;L++){let C=L/s,O=C*Math.PI*2,H=Math.sin(O),D=Math.cos(O);p.x=-b*D,p.y=S,p.z=b*H,o.push(p.x,p.y,p.z),m.set(-b*D,w,b*H),m.normalize(),A.push(m.x,m.y,m.z),l.push(C+M,g)}if(v>0){let L=(v-1)*x;for(let C=0;C<s;C++){let O=L+C,H=L+C+1,D=v*x+C,B=v*x+C+1;a.push(O,H,D),a.push(H,B,D)}}}this.setIndex(a),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(A,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ns=class i extends vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],A=[],l=new I,c=new Ze;a.push(0,0,0),o.push(0,0,1),A.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[h]/e+1)/2,c.y=(a[h+1]/e+1)/2,A.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bn=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],h=[],f=[],d=0,x=[],m=n/2,p=0;v(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(c),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2));function v(){let S=new I,b=new I,w=0,g=(t-e)/n;for(let M=0;M<=r;M++){let L=[],C=M/r,O=C*(t-e)+e;for(let H=0;H<=s;H++){let D=H/s,B=D*A+o,k=Math.sin(B),V=Math.cos(B);b.x=O*k,b.y=-C*n+m,b.z=O*V,u.push(b.x,b.y,b.z),S.set(k,g,V).normalize(),h.push(S.x,S.y,S.z),f.push(D,1-C),L.push(d++)}x.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let C=x[L][M],O=x[L+1][M],H=x[L+1][M+1],D=x[L][M+1];(e>0||L!==0)&&(c.push(C,O,D),w+=3),(t>0||L!==r-1)&&(c.push(O,H,D),w+=3)}l.addGroup(p,w,0),p+=w}function P(S){let b=d,w=new Ze,g=new I,M=0,L=S===!0?e:t,C=S===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),d++;let O=d;for(let H=0;H<=s;H++){let B=H/s*A+o,k=Math.cos(B),V=Math.sin(B);g.x=L*V,g.y=m*C,g.z=L*k,u.push(g.x,g.y,g.z),h.push(0,C,0),w.x=k*.5+.5,w.y=V*.5*C+.5,f.push(w.x,w.y),d++}for(let H=0;H<s;H++){let D=b+H,B=O+H;S===!0?c.push(B,B+1,D):c.push(B+1,B,D),M+=3}l.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qt=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),A=Math.floor(s),l=o+1,c=A+1,u=e/o,h=t/A,f=[],d=[],x=[],m=[];for(let p=0;p<c;p++){let v=p*h-a;for(let P=0;P<l;P++){let S=P*u-r;d.push(S,-v,0),x.push(0,0,1),m.push(P/o),m.push(1-p/A)}}for(let p=0;p<A;p++)for(let v=0;v<o;v++){let P=v+l*p,S=v+l*(p+1),b=v+1+l*(p+1),w=v+1+l*p;f.push(P,S,w),f.push(S,b,w)}this.setIndex(f),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var En=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let A=Math.min(a+o,Math.PI),l=0,c=[],u=new I,h=new I,f=[],d=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],P=p/n,S=a+P*o,b=e*Math.cos(S),w=Math.sqrt(e*e-b*b),g=0;p===0&&a===0?g=.5/t:p===n&&A===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let L=M/t,C=s+L*r;u.x=-w*Math.cos(C),u.y=b,u.z=w*Math.sin(C),d.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(L+g,1-P),v.push(l++)}c.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let P=c[p][v+1],S=c[p][v],b=c[p+1][v],w=c[p+1][v+1];(p!==0||a>0)&&f.push(P,S,w),(p!==n-1||A<Math.PI)&&f.push(S,b,w)}this.setIndex(f),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Us=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let A=[],l=[],c=[],u=[],h=new I,f=new I,d=new I;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),u.push(p/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,P=(s+1)*(x-1)+m,S=(s+1)*x+m;A.push(p,v,S),A.push(v,P,S)}this.setIndex(A),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qc(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let s in n)e[s]=n[s]}return e}function Qc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Il(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var rA={clone:es,merge:ln},Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},no=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mt=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yi=class extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=vo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},io=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},so=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$A,endingEnd:$A}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],A=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case el:r=e,o=2*t-n;break;case tl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(A===void 0)switch(this.getSettings_().endingEnd){case el:a=e,A=2*n-t;break;case tl:a=1,A=n+s[1]-s[0];break;default:a=e-1,A=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(A-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,d=(n-t)/(s-t),x=d*d,m=x*d,p=-h*m+2*h*x-h*d,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*d+1,P=(-1-f)*m+(1.5+f)*x+.5*d,S=f*m-f*x;for(let b=0;b!==o;++b)r[b]=p*a[c+b]+v*a[l+b]+P*a[A+b]+S*a[u+b];return r}},ao=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=(n-t)/(s-t),u=1-c;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[A+h]*c;return r}},oo=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ao=class extends Ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let d=(n-t)/(s-t),x=1-d;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[A+m]*d;return r}let h=o*2,f=e-1;for(let d=0;d!==o;++d){let x=a[l+d],m=a[A+d],p=f*h+d*2,v=u[p],P=u[p+1],S=e*h+d*2,b=c[S],w=c[S+1],g=bf(n,t,v,b,s);r[d]=zh(g,x,P,w,m)}return r}};function zh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=zh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let A=Sf(r,e,t,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-o/A))}return r}var Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ba(e.settings)&&(n.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break;case jA:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return jA}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ba(this.settings)&&(qc(this.settings.inTangents,e),qc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ba(this.settings)&&(Yc(this.settings.inTangents,e),Yc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let A=n[o];if(typeof A=="number"&&isNaN(A)){Ve("KeyframeTrack: Time is not a valid number.",this,o,A),e=!1;break}if(a!==null&&a>A){Ve("KeyframeTrack: Out of order keys.",this,o,A,a),e=!1;break}a=A}if(s!==void 0&&Ju(s))for(let o=0,A=s.length;o!==A;++o){let l=s[o];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=e.length-1,a=1;for(let o=1;o<r;++o){let A=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(s)A=!0;else{let u=o*n,h=u-n,f=u+n;for(let d=0;d!==n;++d){let x=t[u+d];if(x!==t[h+d]||x!==t[f+d]){A=!0;break}}}if(A){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,A=a*n,l=0;l!==n;++l)t[A+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Yc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Ya;var Pi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=pr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};lo.prototype.ValueTypeName="color";var co=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};co.prototype.ValueTypeName="number";var ho=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(n-t)/(s-t),l=e*o;for(let c=l+o;l!==c;l+=4)jt.slerpFlat(r,0,a,l-o,a,l,A);return r}},Rr=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Tn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=pr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="vector";var za={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Jc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Jc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Jc(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,A,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],d=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hh=new fo,Fs=class{constructor(e){this.manager=e!==void 0?e:Hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=new WeakMap,po=class extends Fs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=za.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=xs.get(a);u===void 0&&(u=[],xs.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=bs("img");function A(){c(),t&&t(this);let u=xs.get(this)||[];for(let h=0;h<u.length;h++){let f=u[h];f.onLoad&&f.onLoad(this)}xs.delete(this),r.manager.itemEnd(e)}function l(u){c(),s&&s(u),za.remove(`image:${e}`);let h=xs.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onError&&d.onError(u)}xs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",A,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",A,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),za.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Pr=class extends Fs{constructor(e){super(e)}load(e,t,n,s){let r=new on,a=new po(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Os=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Dr=class extends Os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ZA=new Qe,Zc=new I,Kc=new I,Ir=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zc),Kc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ZA.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ZA,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ss||e.reversedDepth?t.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ZA)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},La=new I,Na=new jt,Jn=new I,Br=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(La,Na,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Na,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(La,Na,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Na,Jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bi=new I,jc=new Ze,$c=new Ze,an=class extends Br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(SA*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(SA*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,jc,$c),t.subVectors($c,jc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(SA*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/A,t-=a.offsetY*n/l,s*=a.width/A,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},il=class extends Ir{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Lr=class extends Os{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new il}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Nr=class extends Br{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,A=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,A=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sl=class extends Ir{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new sl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vs=-90,_s=1,Hs=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(vs,_s,e,t);s.layers=this.layers,this.add(s);let r=new an(vs,_s,e,t);r.layers=this.layers,this.add(r);let a=new an(vs,_s,e,t);a.layers=this.layers,this.add(a);let o=new an(vs,_s,e,t);o.layers=this.layers,this.add(o);let A=new an(vs,_s,e,t);A.layers=this.layers,this.add(A);let l=new an(vs,_s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,A]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,A,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,h,f),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},mo=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bl="\\[\\]\\.:\\/",Ef=new RegExp("["+Bl+"]","g"),Ll="[^"+Bl+"]",Tf="[^"+Bl.replace("\\.","")+"]",Cf=/((?:WC+[\/:])*)/.source.replace("WC",Ll),Rf=/(WCOD+)?/.source.replace("WCOD",Tf),Pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),Df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),If=new RegExp("^"+Cf+Rf+Pf+Df+"$"),Bf=["material","materials","bones","map"],Ua=["__proto__","constructor","prototype"],rl=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ef,"")}static parseTrackName(e){let t=If.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let A=n(o.children);if(A)return A}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ua.includes(n)||Ua.includes(t.objectIndex)||Ua.includes(s)||Ua.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=rl;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lx=new Float32Array(1);var Hl=class Hl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Hl.prototype.isMatrix2=!0;var al=Hl;function Nl(i,e,t,n){let s=Lf(n);switch(t){case Sl:return i*e;case So:return i*e/s.components*s.byteLength;case bo:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case Eo:return i*e*2/s.components*s.byteLength;case bl:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case To:return i*e*4/s.components*s.byteLength;case zr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kr:case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:case Do:return Math.max(i,16)*Math.max(e,8)/4;case Co:case Po:return Math.max(i,8)*Math.max(e,8)/2;case Io:case Bo:case No:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Vr:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jo:case $o:case eA:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tA:case nA:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xr:case iA:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(i){switch(i){case xn:case _l:return{byteLength:1,components:1};case Xs:case yl:case Cn:return{byteLength:2,components:1};case Mo:case wo:return{byteLength:2,components:4};case Xn:case yo:case An:return{byteLength:4,components:1};case Ml:case wl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xo}}));typeof window!="undefined"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xo);function Au(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kf(i){let e=new WeakMap;function t(A,l){let c=A.array,u=A.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),A.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:A.version,size:h}}function n(A,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,A),h.length===0)i.bufferSubData(c,0,u);else{h.sort(s);let f=0;for(let d=1;d<h.length;d++){let x=h[f],m=h[d];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let m=h[d];i.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),e.get(A)}function a(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=e.get(A);l&&(i.deleteBuffer(l.buffer),e.delete(A))}function o(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let u=e.get(A);(!u||u.version<A.version)&&e.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let c=e.get(A);if(c===void 0)e.set(A,t(A,l));else if(c.version<A.version){if(c.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,A,l),c.version=A.version}}return{get:r,remove:a,update:o}}var Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,td=`#ifdef USE_IRIDESCENCE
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
#endif`,nd=`#ifdef USE_BUMPMAP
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
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hd=`#define PI 3.141592653589793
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
} // validated`,ud=`vec3 transformedNormal = objectNormal;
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
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cd=`#ifdef USE_GRADIENTMAP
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
}`,Rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Id=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bd=`#ifdef USE_ANISOTROPY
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
#endif`,Ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Od=`PhysicalMaterial material;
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
#endif`,zd=`uniform sampler2D dfgLUT;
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
}`,Hd=`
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kd=`#if defined( USE_POINTS_UV )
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
#endif`,jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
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
#endif`,sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform float backgroundBlurriness;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,Jp=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,Am=`#define NORMAL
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
}`,lm=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,hm=`#define STANDARD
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
}`,um=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,dm=`#define TOON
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
}`,pm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,xm=`uniform vec3 color;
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
}`,vm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Gf,alphahash_pars_fragment:Vf,alphamap_fragment:Xf,alphamap_pars_fragment:Wf,alphatest_fragment:Qf,alphatest_pars_fragment:qf,aomap_fragment:Yf,aomap_pars_fragment:Jf,batching_pars_vertex:Zf,batching_vertex:Kf,begin_vertex:jf,beginnormal_vertex:$f,bsdfs:ed,iridescence_fragment:td,bumpmap_pars_fragment:nd,clipping_planes_fragment:id,clipping_planes_pars_fragment:sd,clipping_planes_pars_vertex:rd,clipping_planes_vertex:ad,color_fragment:od,color_pars_fragment:Ad,color_pars_vertex:ld,color_vertex:cd,common:hd,defaultnormal_vertex:ud,displacementmap_pars_vertex:fd,displacementmap_vertex:dd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:xd,envmap_fragment:vd,envmap_common_pars_fragment:_d,envmap_pars_fragment:yd,envmap_pars_vertex:Md,envmap_physical_pars_fragment:Bd,envmap_vertex:wd,fog_vertex:Sd,fog_pars_vertex:bd,fog_fragment:Ed,fog_pars_fragment:Td,gradientmap_pars_fragment:Cd,lightmap_pars_fragment:Rd,lights_lambert_fragment:Pd,lights_lambert_pars_fragment:Dd,lights_pars_begin:Id,lights_toon_fragment:Ld,lights_toon_pars_fragment:Nd,lights_phong_fragment:Ud,lights_phong_pars_fragment:Fd,lights_physical_fragment:Od,lights_physical_pars_fragment:zd,lights_fragment_begin:Hd,lights_fragment_maps:kd,lights_fragment_end:Gd,lightprobes_pars_fragment:Vd,logdepthbuf_fragment:Xd,logdepthbuf_pars_fragment:Wd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:qd,map_fragment:Yd,map_pars_fragment:Jd,map_particle_fragment:Zd,map_particle_pars_fragment:Kd,metalnessmap_fragment:jd,metalnessmap_pars_fragment:$d,morphinstance_vertex:ep,morphcolor_vertex:tp,morphnormal_vertex:np,morphtarget_pars_vertex:ip,morphtarget_vertex:sp,normal_fragment_begin:rp,normal_fragment_maps:ap,normal_pars_fragment:op,normal_pars_vertex:Ap,normal_vertex:lp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:fp,iridescence_pars_fragment:dp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:xp,dithering_fragment:vp,dithering_pars_fragment:_p,roughnessmap_fragment:yp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Sp,shadowmap_vertex:bp,shadowmask_pars_fragment:Ep,skinbase_vertex:Tp,skinning_pars_vertex:Cp,skinning_vertex:Rp,skinnormal_vertex:Pp,specularmap_fragment:Dp,specularmap_pars_fragment:Ip,tonemapping_fragment:Bp,tonemapping_pars_fragment:Lp,transmission_fragment:Np,transmission_pars_fragment:Up,uv_pars_fragment:Fp,uv_pars_vertex:Op,uv_vertex:zp,worldpos_vertex:Hp,background_vert:kp,background_frag:Gp,backgroundCube_vert:Vp,backgroundCube_frag:Xp,cube_vert:Wp,cube_frag:Qp,depth_vert:qp,depth_frag:Yp,distance_vert:Jp,distance_frag:Zp,equirect_vert:Kp,equirect_frag:jp,linedashed_vert:$p,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:am,meshnormal_vert:om,meshnormal_frag:Am,meshphong_vert:lm,meshphong_frag:cm,meshphysical_vert:hm,meshphysical_frag:um,meshtoon_vert:fm,meshtoon_frag:dm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:xm,sprite_vert:vm,sprite_frag:_m},Yr=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Er(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _t(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Zi});r.uniforms.tEquirect.value=t;let a=new Ne(s,r),o=t.minFilter;return t.minFilter===ji&&(t.minFilter=un),new Hs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},AA=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new Ne(new _t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===pi||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lA(i,e,t){return new Yr(i,{minFilter:ji,generateMipmaps:e,type:Cn,colorSpace:mr,depthBuffer:t})}function Ys(i,e,t){return new In({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:$t,blending:Zi,depthTest:!1,depthWrite:!1})}function kh(i){return Ys(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gh(i){return Ys(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ym=256,Vh=256,Mm=512,Vl=class{constructor(e){this._cubeMapGenerator=new AA(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(sA(6/r),16),ym),o=Math.min(2*a,Vh),A=2/o,l=2/a,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lA(a,!1,!1),n.texture.minFilter=un);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wm());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*c/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===pi||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sA(s),Vh),Mm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lA(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function wm(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ri={basic:{uniforms:ln([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:ln([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:ln([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:ln([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:ln([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:ln([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:ln([be.points,be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:ln([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:ln([be.common,be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:ln([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:ln([be.sprite,be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:ln([be.common,be.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:ln([be.lights,be.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ri.physical={uniforms:ln([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var aA={r:0,b:0,g:0},Sm=new Qe,lu=new Ye;lu.set(-1,0,0,0,1,0,0,0,1);function bm(i,e,t,n,s,r){let a=new Be(0),o=s===!0?0:1,A,l,c=null,u=0,h=null,f=new WeakMap,d=null;function x(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let g=w.mapping;(g===pi||g===Bi||g===Fr||g===Or)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(b):w=e.get(w)}return w}function m(b){let w=b.background,g=f.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(b,g));let M=b.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==M){let L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;d===null&&(d=new Vl(i)),g.renderTarget=d.fromTexture(w,M,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function p(b){let w=!1,g=x(b);g===null?P(a,o):g&&g.isColor&&(P(g,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,w){let g=x(w);g&&g.isCubeTexture?(l===void 0&&(l=new Ne(new _t(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:es(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lu),l.material.toneMapped=it.getTransfer(g.colorSpace)!==dt,(c!==g||u!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,c=g,u=g.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(A===void 0&&(A=new Ne(new qt(2,2),new In({name:"BackgroundMaterial",uniforms:es(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=g,A.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,A.material.toneMapped=it.getTransfer(g.colorSpace)!==dt,g.matrixAutoUpdate===!0&&g.updateMatrix(),A.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||u!==g.version||h!==i.toneMapping)&&(A.material.needsUpdate=!0,c=g,u=g.version,h=i.toneMapping),A.layers.enableAll(),b.unshift(A,A.geometry,A.material,0,0,null))}function P(b,w){b.getRGB(aA,Il(i)),t.buffers.color.setClear(aA.r,aA.g,aA.b,w,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,P(a,o)},render:p,addToRenderList:v,dispose:S}}function Em(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(O,H,D,B,k){let V=!1,G=u(O,B,D,H);r!==G&&(r=G,l(r.object)),V=f(O,B,D,k),V&&d(O,B,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(O,H,D,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function A(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function c(O){return i.deleteVertexArray(O)}function u(O,H,D,B){let k=B.wireframe===!0,V=n[H.id];V===void 0&&(V={},n[H.id]=V);let G=O.isInstancedMesh===!0?O.id:0,Z=V[G];Z===void 0&&(Z={},V[G]=Z);let J=Z[D.id];J===void 0&&(J={},Z[D.id]=J);let K=J[k];return K===void 0&&(K=h(A()),J[k]=K),K}function h(O){let H=[],D=[],B=[];for(let k=0;k<t;k++)H[k]=0,D[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:B,object:O,attributes:{},index:null}}function f(O,H,D,B){let k=r.attributes,V=H.attributes,G=0,Z=D.getAttributes();for(let J in Z)if(Z[J].location>=0){let he=k[J],me=V[J];if(me===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(me=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(me=O.instanceColor)),he===void 0||he.attribute!==me||me&&he.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function d(O,H,D,B){let k={},V=H.attributes,G=0,Z=D.getAttributes();for(let J in Z)if(Z[J].location>=0){let he=V[J];he===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(he=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(he=O.instanceColor));let me={};me.attribute=he,he&&he.data&&(me.data=he.data),k[J]=me,G++}r.attributes=k,r.attributesNum=G,r.index=B}function x(){let O=r.newAttributes;for(let H=0,D=O.length;H<D;H++)O[H]=0}function m(O){p(O,0)}function p(O,H){let D=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;D[O]=1,B[O]===0&&(i.enableVertexAttribArray(O),B[O]=1),k[O]!==H&&(i.vertexAttribDivisor(O,H),k[O]=H)}function v(){let O=r.newAttributes,H=r.enabledAttributes;for(let D=0,B=H.length;D<B;D++)H[D]!==O[D]&&(i.disableVertexAttribArray(D),H[D]=0)}function P(O,H,D,B,k,V,G){G===!0?i.vertexAttribIPointer(O,H,D,k,V):i.vertexAttribPointer(O,H,D,B,k,V)}function S(O,H,D,B){x();let k=B.attributes,V=D.getAttributes(),G=H.defaultAttributeValues;for(let Z in V){let J=V[Z];if(J.location>=0){let K=k[Z];if(K===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(K=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(K=O.instanceColor)),K!==void 0){let he=K.normalized,me=K.itemSize,Oe=e.get(K);if(Oe===void 0)continue;let j=Oe.buffer,ne=Oe.type,$=Oe.bytesPerElement,ce=ne===i.INT||ne===i.UNSIGNED_INT||K.gpuType===yo;if(K.isInterleavedBufferAttribute){let re=K.data,we=re.isInterleavedBuffer===!0?re.stride:re.itemSize,_e=K.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let de=0;de<J.locationSize;de++)p(J.location+de,re.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let de=0;de<J.locationSize;de++)m(J.location+de);i.bindBuffer(i.ARRAY_BUFFER,j);for(let de=0;de<J.locationSize;de++)P(J.location+de,me/J.locationSize,ne,he,we*$,(_e+me/J.locationSize*de)*$,ce)}else{if(K.isInstancedBufferAttribute){for(let re=0;re<J.locationSize;re++)p(J.location+re,K.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let re=0;re<J.locationSize;re++)m(J.location+re);i.bindBuffer(i.ARRAY_BUFFER,j);for(let re=0;re<J.locationSize;re++)P(J.location+re,me/J.locationSize,ne,he,me*$,me/J.locationSize*re*$,ce)}}else if(G!==void 0){let he=G[Z];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(J.location,he);break;case 3:i.vertexAttrib3fv(J.location,he);break;case 4:i.vertexAttrib4fv(J.location,he);break;default:i.vertexAttrib1fv(J.location,he)}}}}v()}function b(){L();for(let O in n){let H=n[O];for(let D in H){let B=H[D];for(let k in B){let V=B[k];for(let G in V)c(V[G].object),delete V[G];delete B[k]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let H=n[O.id];for(let D in H){let B=H[D];for(let k in B){let V=B[k];for(let G in V)c(V[G].object),delete V[G];delete B[k]}}delete n[O.id]}function g(O){for(let H in n){let D=n[H];for(let B in D){let k=D[B];if(k[O.id]===void 0)continue;let V=k[O.id];for(let G in V)c(V[G].object),delete V[G];delete k[O.id]}}}function M(O){for(let H in n){let D=n[H],B=O.isInstancedMesh===!0?O.id:0,k=D[B];if(k!==void 0){for(let V in k){let G=k[V];for(let Z in G)c(G[Z].object),delete G[Z];delete k[V]}delete D[B],Object.keys(D).length===0&&delete n[H]}}}function L(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Tm(i,e,t){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),t.update(l,n,1)}function a(A,l,c){c!==0&&(i.drawArraysInstanced(n,A,l,c),t.update(l,n,c))}function o(A,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,c);let h=0;for(let f=0;f<c;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Cm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Bn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==xn&&g!==An&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=A(l);c!==l&&(Fe("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:P,maxFragmentUniforms:S,maxSamples:b,samples:w}}function Rm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Mn,o=new Ye,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let d=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?c(null):l();else{let v=r?0:n,P=v*4,S=p.clippingState||null;A.value=S,S=c(d,h,P,f);for(let b=0;b!==P;++b)S[b]=t[b];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,h,f,d){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=A.value,d!==!0||m===null){let p=f+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let P=0,S=f;P!==x;++P,S+=4)a.copy(u[P]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}A.value=m,A.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Xh=256,Pm=3,Dm=20,cu=256,hu=16,Im=3,Bm=new I,Lm=new Be,qs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new AA(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Bm}=r,A=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,h=A.autoClearColor,f=A.autoClearDepth,d=A.autoClearStencil,x=e.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,x===null&&(e.background=A.getClearColor(Lm));let m=new Hs(n,s,c);return m.position.copy(o),m.update(A,e),A.autoClear=u,A.autoClearColor=h,A.autoClearDepth=f,A.autoClearStencil=d,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xh,sA(e))}_fromTexture(e,t){e.mapping===pi||e.mapping===Bi?this._setSize(e.image.length===0?Xh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lA(e,!1,!1),n=Math.log2(e)-Pm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lA(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nm(),this._integrationMaterial=Um());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Im)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let A=o>0?Math.log2(t)+.5*Math.log2(6/(cu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=A,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Nm(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cu}u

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
	`)}function Um(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hu}},`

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
	`)}function Fm(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dm}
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
	`)}function Om(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Fr||f===Or)if(e.has(h)){let d=e.get(h).texture;return o(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let x=new Yr(d.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,d=f===Fr||f===Or,x=f===pi||f===Bi;if(d||x){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new qs(i)),m=d?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return d&&v&&v.height>0||x&&v&&A(v)?(n===null&&(n=new qs(i)),m=d?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",c),m.texture):null}}}return h}function o(h,f){return f===Fr?h.mapping=pi:f===Or&&(h.mapping=Bi),h}function A(h){let f=0,d=6;for(let x=0;x<d;x++)h[x]!==void 0&&f++;return f===d}function l(h){let f=h.target;f.removeEventListener("dispose",l);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function c(h){let f=h.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function zm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function Hm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){A(d.target)}function A(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let x=r.get(d);x&&(e.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function c(d){let x=d.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(d){let x=d.index,m=d.attributes.position,p=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,P=m.count>=65535?Ps:Ei,S=new P(Math.ceil(v/3)*6,1),b=S.array;if(x!==null){let g=x.array;p=x.version;for(let M=0,L=0;M<v;M+=3){let C=g[M+0],O=g[M+1],H=g[M+2];b[L++]=C,b[L++]=O,b[L++]=O,b[L++]=H,b[L++]=H,b[L++]=C}}else{p=m.version;for(let g=0,M=0;g<v;g+=3){let L=g+0,C=g+1,O=g+2;b[M++]=L,b[M++]=C,b[M++]=C,b[M++]=O,b[M++]=O,b[M++]=L}}S.version=p;let w=r.get(d);w&&e.remove(w),r.set(d,S)}function h(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&u(d)}else u(d);return r.get(d)}function f(){for(let d in s){let x=s[d].deref();x!==void 0&&A(x)}}return{get:l,update:c,getWireframeAttribute:h,dispose:f}}function km(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function A(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function l(u,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,u*a,f),t.update(h,n,f))}function c(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=A,this.renderInstances=l,this.renderMultiDraw=c}function Gm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vm(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,A){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(o);if(h===void 0||h.count!==u){let L=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],P=0;f===!0&&(P=1),d===!0&&(P=2),x===!0&&(P=3);let S=o.attributes.position.count*P,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*b*4*u),g=new vr(w,S,b,u);g.type=An,g.needsUpdate=!0;let M=P*4;for(let C=0;C<u;C++){let O=m[C],H=p[C],D=v[C],B=S*b*4*C;for(let k=0;k<O.count;k++){let V=k*M;f===!0&&(s.fromBufferAttribute(O,k),w[B+V+0]=s.x,w[B+V+1]=s.y,w[B+V+2]=s.z,w[B+V+3]=0),d===!0&&(s.fromBufferAttribute(H,k),w[B+V+4]=s.x,w[B+V+5]=s.y,w[B+V+6]=s.z,w[B+V+7]=0),x===!0&&(s.fromBufferAttribute(D,k),w[B+V+8]=s.x,w[B+V+9]=s.y,w[B+V+10]=s.z,w[B+V+11]=D.itemSize===4?s.w:1)}}h={count:u,texture:g,size:new Ze(S,b)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let d=o.morphTargetsRelative?1:1-f;A.getUniforms().setValue(i,"morphTargetBaseInfluence",d),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Xm(i,e,t,n,s){let r=new WeakMap;function a(l){let c=s.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function A(l){let c=l.target;c.removeEventListener("dispose",A),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}var Wm={[ul]:"LINEAR_TONE_MAPPING",[fl]:"REINHARD_TONE_MAPPING",[dl]:"CINEON_TONE_MAPPING",[pl]:"ACES_FILMIC_TONE_MAPPING",[gl]:"AGX_TONE_MAPPING",[Ur]:"NEUTRAL_TONE_MAPPING",[ml]:"CUSTOM_TONE_MAPPING"};function Qm(i,e,t,n,s,r){let a=new fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,A=null,l=null,c=new vt;c.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new qe([0,2,0,0,2,0],2));let u=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ne(c,u),f=new Nr(-1,1,1,-1,0,1),d=null,x=null,m=!1,p,v=null,P=[],S=!1,b=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),A!==null&&A.setSize(w,g);for(let M=0;M<P.length;M++){let L=P[M];L.setSize&&L.setSize(w,g)}},this.setEffects=function(w){P=w,S=P.length>0&&P[0].isRenderPass===!0;let g=a.width,M=a.height;P.length>0&&o===null&&(o=new fn(g,M,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),A=new fn(g,M,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&P.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new di(g,M),r===!0&&(l.format=ii,l.type=$i)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<P.length;C++){let O=P[C];O.setSize&&O.setSize(g,M),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(w,g){if(m||w.toneMapping===ni&&P.length===0)return!1;if(v=g,g!==null){let M=g.width,L=g.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return S===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=ni,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=p,m=!0;let g=performance.now(),M=(g-b)/1e3;b=g;let L=a,C=o;for(let O=0;O<P.length;O++){let H=P[O];H.enabled!==!1&&(H.render(w,C,L,M),H.needsSwap!==!1&&(L=C,C=C===o?A:o))}if(d!==w.outputColorSpace||x!==w.toneMapping){d=w.outputColorSpace,x=w.toneMapping,u.defines={},it.getTransfer(d)===dt&&(u.defines.SRGB_TRANSFER="");let O=Wm[x];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(v),w.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var uu=new on,fu=new di(1,1),du=new Tr(1),pu=new vr,mu=new Ka,gu=new Er,Wh=[],Qh=[],qh=new Float32Array(16),Yh=new Float32Array(9),Jh=new Float32Array(4);function Js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hA(i,e){let t=Qh[e];t===void 0&&(t=new Int32Array(e),Qh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Yt(t,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),Jt(t,n)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Yt(t,n))return;Yh.set(n),i.uniformMatrix3fv(this.addr,!1,Yh),Jt(t,n)}}function $m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Yt(t,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),Jt(t,n)}}function e0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function s0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function uA(i){return i.version===0&&(i.compareFunction=Cl,i.needsUpdate=!0),i}function A0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uA(fu):r=uu,t.setTexture2D(e||r,s)}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mu,s)}function c0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uA(du):r=gu,t.setTextureCube(e||r,s)}function h0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pu,s)}function u0(i){switch(i){case 5126:return qm;case 35664:return Ym;case 35665:return Jm;case 35666:return Zm;case 35674:return Km;case 35675:return jm;case 35676:return $m;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}}function f0(i,e){i.uniform1fv(this.addr,e)}function d0(i,e){let t=Js(e,this.size,2);i.uniform2fv(this.addr,t)}function p0(i,e){let t=Js(e,this.size,3);i.uniform3fv(this.addr,t)}function m0(i,e){let t=Js(e,this.size,4);i.uniform4fv(this.addr,t)}function g0(i,e){let t=Js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x0(i,e){let t=Js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v0(i,e){let t=Js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _0(i,e){i.uniform1iv(this.addr,e)}function y0(i,e){i.uniform2iv(this.addr,e)}function M0(i,e){i.uniform3iv(this.addr,e)}function w0(i,e){i.uniform4iv(this.addr,e)}function S0(i,e){i.uniform1uiv(this.addr,e)}function b0(i,e){i.uniform2uiv(this.addr,e)}function E0(i,e){i.uniform3uiv(this.addr,e)}function T0(i,e){i.uniform4uiv(this.addr,e)}function C0(i,e,t){let n=this.cache,s=e.length,r=hA(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uA(fu):a=uu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function R0(i,e,t){let n=this.cache,s=e.length,r=hA(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mu,r[a])}function P0(i,e,t){let n=this.cache,s=e.length,r=hA(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uA(du):a=gu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function D0(i,e,t){let n=this.cache,s=e.length,r=hA(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pu,r[a])}function I0(i){switch(i){case 5126:return f0;case 35664:return d0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return x0;case 35676:return v0;case 5124:case 35670:return _0;case 35667:case 35671:return y0;case 35668:case 35672:return M0;case 35669:case 35673:return w0;case 5125:return S0;case 36294:return b0;case 36295:return E0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return D0}}var Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u0(t.type)}},Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I0(t.type)}},Ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Zh(i,e){i.seq.push(e),i.map[e.id]=e}function B0(i,e,t){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),a=kl.lastIndex,o=r[1],A=r[2]==="]",l=r[3];if(A&&(o=o|0),l===void 0||l==="["&&a+2===s){Zh(t,l===void 0?new Xl(o,i,e):new Wl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ql(o),Zh(t,u)),t=u}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),A=e.getUniformLocation(t,o.name);B0(o,A,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],A=n[o.id];A.needsUpdate!==!1&&o.setValue(e,A.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Kh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var L0=37297,N0=0;function U0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var jh=new Ye;function F0(i){it._getMatrix(jh,it.workingColorSpace,i);let e=`mat3( ${jh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case gr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $h(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U0(i.getShaderSource(e),o)}else return r}function O0(i,e){let t=F0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z0={[ul]:"Linear",[fl]:"Reinhard",[dl]:"Cineon",[pl]:"ACESFilmic",[gl]:"AgX",[Ur]:"Neutral",[ml]:"Custom"};function H0(i,e){let t=z0[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oA=new I;function k0(){it.getLuminanceCoefficients(oA);let i=oA.x.toFixed(4),e=oA.y.toFixed(4),t=oA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function V0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function X0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qr(i){return i!==""}function eu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(W0,Q0)}function Q0(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ql(t)}var q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(i){return i.replace(q0,Y0)}function Y0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function iu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var J0={[Ji]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Z0(i){return J0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K0={[Bi]:"ENVMAP_MODE_REFRACTION"};function j0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $0={[vo]:"ENVMAP_BLENDING_MULTIPLY",[yh]:"ENVMAP_BLENDING_MIX",[Mh]:"ENVMAP_BLENDING_ADD"};function eg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$0[i.combine]||"ENVMAP_BLENDING_NONE"}function tg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,A=Z0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=j0(t),u=eg(t),h=G0(t),f=V0(r),d=s.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qr).join(`
`),m.length>0&&(m+=`
`)):(x=[iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),m=[iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?et.tonemapping_pars_fragment:"",t.toneMapping!==ni?H0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,O0("linearToOutputTexel",t.outputColorSpace),k0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),a=ql(a),a=eu(a,t),a=tu(a,t),o=ql(o),o=eu(o,t),o=tu(o,t),a=nu(a),o=nu(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+x+a,P=p+m+o,S=Kh(s,s.VERTEX_SHADER,v),b=Kh(s,s.FRAGMENT_SHADER,P);s.attachShader(d,S),s.attachShader(d,b),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function w(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(d)||"",H=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(b)||"",B=O.trim(),k=H.trim(),V=D.trim(),G=!0,Z=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,S,b);else{let J=$h(s,S,"vertex"),K=$h(s,b,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+J+`
`+K)}else B!==""?Fe("WebGLProgram: Program Info Log:",B):(k===""||V==="")&&(Z=!1);Z&&(C.diagnostics={runnable:G,programLog:B,vertexShader:{log:k,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(b),g=new Qs(s,d),M=X0(s,d)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(d,L0)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N0++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=b,this}var ng=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jl(e),t.set(e,n)),n}},Jl=class{constructor(e){this.id=ng++,this.code=e,this.usedTimes=0}};function ig(i){return i===Li||i===Vr||i===Xr}function sg(i,e,t,n,s,r){let a=new _r,o=new Yl,A=new Set,l=[],c=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return A.add(g),g===0?"uv":`uv${g}`}function d(g,M,L,C,O,H){let D=C.fog,B=O.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||k,V),Z=h[g.type],J=n.precision;g.precision!==null&&(J=n.getMaxPrecision(g.precision),J!==g.precision&&Fe("WebGLProgram.getParameters:",g.precision,"not supported, using",J,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=K!==void 0?K.length:0,me=0;B.morphAttributes.position!==void 0&&(me=1),B.morphAttributes.normal!==void 0&&(me=2),B.morphAttributes.color!==void 0&&(me=3);let Oe,j,ne,$;if(Z){let ue=ri[Z];Oe=ue.vertexShader,j=ue.fragmentShader}else{Oe=g.vertexShader,j=g.fragmentShader;let ue=o.getVertexShaderStage(g),Pe=o.getFragmentShaderStage(g);o.update(g,ue,Pe),ne=ue.id,$=Pe.id}let ce=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),we=O.isInstancedMesh===!0,_e=O.isBatchedMesh===!0,de=!!g.map,xe=!!g.matcap,tt=!!G,Le=tt&&G.isPMREMTexture===!0,gt=!!g.aoMap,ct=!!g.lightMap,xt=!!g.bumpMap&&g.wireframe===!1,at=!!g.normalMap,Ht=!!g.displacementMap,Ct=!!g.emissiveMap,Rt=!!g.metalnessMap,Lt=!!g.roughnessMap,Xt=g.anisotropy>0,z=g.clearcoat>0,Ut=g.diffuseRoughness>0,ht=g.dispersion>0,ut=g.retroreflectivity>0,pe=g.iridescence>0,Dt=g.sheen>0,ze=g.transmission>0,He=Xt&&!!g.anisotropyMap,R=z&&!!g.clearcoatMap,_=z&&!!g.clearcoatNormalMap,X=z&&!!g.clearcoatRoughnessMap,Ae=Ut&&!!g.diffuseRoughnessMap,se=pe&&!!g.iridescenceMap,ge=pe&&!!g.iridescenceThicknessMap,ve=Dt&&!!g.sheenColorMap,ee=Dt&&!!g.sheenRoughnessMap,ie=!!g.specularMap,E=!!g.specularColorMap,N=!!g.specularIntensityMap,T=ze&&!!g.transmissionMap,U=ze&&!!g.thicknessMap,q=!!g.gradientMap,te=!!g.alphaMap,le=g.alphaTest>0,oe=!!g.alphaHash,De=!!g.extensions,ae=ni;g.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Ue=Le?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ee={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:Oe,fragmentShader:j,defines:g.defines,customVertexShaderID:ne,customFragmentShaderID:$,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:J,batching:_e,batchingColor:_e&&O._colorsTexture!==null,instancing:we,instancingColor:we&&O.instanceColor!==null,instancingMorph:we&&O.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:de,matcap:xe,envMap:tt,envMapMode:tt&&G.mapping,envMapPMREM:Le,envMapMaxLod:Le?Ue.length-1:null,envMapSize:Le?Ue[0].width:null,aoMap:gt,lightMap:ct,bumpMap:xt,normalMap:at,displacementMap:Ht,emissiveMap:Ct,normalMapObjectSpace:at&&g.normalMapType===Eh,normalMapTangentSpace:at&&g.normalMapType===Wr,packedNormalMap:at&&g.normalMapType===Wr&&ig(g.normalMap.format),metalnessMap:Rt,roughnessMap:Lt,anisotropy:Xt,anisotropyMap:He,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:_,clearcoatRoughnessMap:X,diffuseRoughness:Ut,diffuseRoughnessMap:Ae,dispersion:ht,retroreflection:ut,iridescence:pe,iridescenceMap:se,iridescenceThicknessMap:ge,sheen:Dt,sheenColorMap:ve,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:E,specularIntensityMap:N,transmission:ze,transmissionMap:T,thicknessMap:U,gradientMap:q,opaque:g.transparent===!1&&g.blending===Gs&&g.alphaToCoverage===!1,alphaMap:te,alphaTest:le,alphaHash:oe,combine:g.combine,mapUv:de&&f(g.map.channel),aoMapUv:gt&&f(g.aoMap.channel),lightMapUv:ct&&f(g.lightMap.channel),bumpMapUv:xt&&f(g.bumpMap.channel),normalMapUv:at&&f(g.normalMap.channel),displacementMapUv:Ht&&f(g.displacementMap.channel),emissiveMapUv:Ct&&f(g.emissiveMap.channel),metalnessMapUv:Rt&&f(g.metalnessMap.channel),roughnessMapUv:Lt&&f(g.roughnessMap.channel),anisotropyMapUv:He&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(g.sheenRoughnessMap.channel),specularMapUv:ie&&f(g.specularMap.channel),specularColorMapUv:E&&f(g.specularColorMap.channel),specularIntensityMapUv:N&&f(g.specularIntensityMap.channel),transmissionMapUv:T&&f(g.transmissionMap.channel),thicknessMapUv:U&&f(g.thicknessMap.channel),alphaMapUv:te&&f(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(at||Xt),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(de||te),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&at===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:de&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===dt,decodeVideoTextureEmissive:Ct&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===dt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===en,flipSided:g.side===$t,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:De&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&g.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ee.vertexUv1s=A.has(1),Ee.vertexUv2s=A.has(2),Ee.vertexUv3s=A.has(3),A.clear(),Ee}function x(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)M.push(L),M.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(M,g),p(M,g)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let M=h[g.type],L;if(M){let C=ri[M];L=rA.clone(C.uniforms)}else L=g.uniforms;return L}function P(g,M){let L=c.get(M);return L!==void 0?++L.usedTimes:(L=new tg(i,M,g,s),l.push(L),c.set(M,L)),L}function S(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),c.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function w(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:P,releaseProgram:S,releaseShaderCache:b,programs:l,dispose:w}}function rg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,A){i.get(a)[o]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ag(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function su(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ru(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,d,x,m,p){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:d,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:p},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=d,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=p),e++,v}function A(h,f,d,x,m,p,v){v.reversedDepth===!0&&(m=-m);let P=o(h,f,d,x,m,p);d.transmission>0?n.push(P):d.transparent===!0?s.push(P):t.push(P)}function l(h,f,d,x,m,p){let v=o(h,f,d,x,m,p);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):t.unshift(v)}function c(h,f){t.length>1&&t.sort(h||ag),n.length>1&&n.sort(f||su),s.length>1&&s.sort(f||su)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:u,sort:c}}function og(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ru,i.set(n,[a])):s>=r.length?(a=new ru,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Be};break;case"SpotLight":t={position:new I,direction:new I,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cg=0;function hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ug(i){let e=new Ag,t=lg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Qe,a=new Qe;function o(l){let c=0,u=0,h=0,f=0,d=0,x=0,m=0,p=0,v=0,P=0,S=0,b=0,w=0,g=0,M=0,L=0;l.sort(hg);for(let O=0,H=l.length;O<H;O++){let D=l[O],B=D.color,k=D.intensity,V=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Li?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=B.r*k,u+=B.g*k,h+=B.b*k;else if(D.isSunLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,K=t.get(D);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[d]=K,n.sunShadowMap[d]=G;let he=J.getViewportCount();for(let me=0;me<he;me++)n.sunShadowMatrix[x+me]=J.getMatrix(me),n.sunShadowCascade[x+me]=J._cascadeData[me];x+=he,d++}n.sun[f]=Z,f++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,K=t.get(D);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=D.shadow.matrix,b++}n.directional[m]=Z,m++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(B).multiplyScalar(k),Z.distance=V,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[v]=Z;let J=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,J.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[v]=J.matrix,D.castShadow){let K=t.get(D);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=G,g++}v++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(B).multiplyScalar(k),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[P]=Z,P++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let J=D.shadow,K=t.get(D);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,K.shadowCameraNear=J.camera.near,K.shadowCameraFar=J.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=D.shadow.matrix,w++}n.point[p]=Z,p++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(k),Z.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[S]=Z,S++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=h;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==P||C.hemiLength!==S||C.numSunShadows!==d||C.numDirectionalShadows!==b||C.numPointShadows!==w||C.numSpotShadows!==g||C.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=P,n.point.length=p,n.hemi.length=S,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=v,C.rectAreaLength=P,C.hemiLength=S,C.numSunShadows=d,C.numDirectionalShadows=b,C.numPointShadows=w,C.numSpotShadows=g,C.numSpotMaps=M,n.version=cg++)}function A(l,c){let u=0,h=0,f=0,d=0,x=0,m=0,p=c.matrixWorldInverse;for(let v=0,P=l.length;v<P;v++){let S=l[v];if(S.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(S.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(S.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:A,state:n}}function au(i){let e=new ug(i),t=[],n=[],s=[];function r(u){c.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function A(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:A,setupLightsView:l,pushLight:a,pushShadow:o}}function fg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new au(i),e.set(s,[o])):r>=a.length?(o=new au(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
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
}`,mg=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],gg=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],ou=new Qe,Qr=new I,Gl=new I;function xg(i,e,t){let n=new Ci,s=new Ze,r=new Ze,a=new rt,o=new io,A=new so,l={},c=t.maxTextureSize,u={[Ii]:$t,[$t]:Ii,[en]:en},h=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:dg,fragmentShader:pg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let d=new vt;d.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(d,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ji;let p=this.type;this.render=function(w,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===nh&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ji);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Zi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=p!==this.type;D&&g.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(k=>k.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,k=w.length;B<k;B++){let V=w[B],G=V.shadow;if(G===void 0){Fe("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();s.multiply(Z),r.copy(G.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=J,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ks){if(V.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new fn(s.x,s.y,{format:Li,type:Cn,minFilter:un,magFilter:un,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new di(s.x,s.y,An),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=jn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Bt,G.map.depthTexture.magFilter=Bt}else V.isPointLight?(G.map=new Yr(s.x),G.map.depthTexture=new Tr(s.x,Xn)):(G.map=new fn(s.x,s.y),G.map.depthTexture=new di(s.x,s.y,Xn)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=jn,this.type===Ji?(G.map.depthTexture.compareFunction=J?Tl:El,G.map.depthTexture.minFilter=un,G.map.depthTexture.magFilter=un):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Bt,G.map.depthTexture.magFilter=Bt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,M);let he=G.camera.layers.mask&4294967294?G.camera.layers:M.layers;for(let me=0;me<K;me++){let Oe=G.getCamera(me);if(V.isPointLight){let j=G.camera,ne=G.matrix,$=V.distance||j.far;$!==j.far&&(j.far=$,j.updateProjectionMatrix()),Qr.setFromMatrixPosition(V.matrixWorld),j.position.copy(Qr),Gl.copy(j.position),Gl.add(mg[me]),j.up.copy(gg[me]),j.lookAt(Gl),j.updateMatrixWorld(),ne.makeTranslation(-Qr.x,-Qr.y,-Qr.z),ou.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ou,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,me),i.clear();else{me===0&&(i.setRenderTarget(G.map),i.clear());let j=G.getViewport(me);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),H.viewport(a)}n=G.getFrustum(me),S(g,M,Oe,V,he,this.type)}G.isPointLightShadow!==!0&&this.type===ks&&v(G,M),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(L,C,O)};function v(w,g){let M=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new fn(s.x,s.y,{format:Li,type:Cn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,M,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,M,f,x,null)}function P(w,g,M,L){let C=null,O=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)C=O;else if(C=M.isPointLight===!0?A:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let H=C.uuid,D=g.uuid,B=l[H];B===void 0&&(B={},l[H]=B);let k=B[D];k===void 0&&(k=C.clone(),B[D]=k,g.addEventListener("dispose",b)),C=k}if(C.visible=g.visible,C.wireframe=g.wireframe,L===ks?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=i.properties.get(C);H.light=M}return C}function S(w,g,M,L,C,O){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===ks)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let B=e.update(w),k=w.material;if(Array.isArray(k)){let V=B.groups;for(let G=0,Z=V.length;G<Z;G++){let J=V[G],K=k[J.materialIndex];if(K&&K.visible){let he=P(w,K,L,O);w.onBeforeShadow(i,w,g,M,B,he,J),i.renderBufferDirect(M,null,B,he,w,J),w.onAfterShadow(i,w,g,M,B,he,J)}}}else if(k.visible){let V=P(w,k,L,O);w.onBeforeShadow(i,w,g,M,B,V,null),i.renderBufferDirect(M,null,B,V,w,null),w.onAfterShadow(i,w,g,M,B,V,null)}}let D=w.children;for(let B=0,k=D.length;B<k;B++)S(D[B],g,M,L,C,O)}function b(w){w.target.removeEventListener("dispose",b);for(let M in l){let L=l[M],C=w.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function vg(i,e){function t(){let T=!1,U=new rt,q=null,te=new rt(0,0,0,0);return{setMask:function(le){q!==le&&!T&&(i.colorMask(le,le,le,le),q=le)},setLocked:function(le){T=le},setClear:function(le,oe,De,ae,Ue){Ue===!0&&(le*=ae,oe*=ae,De*=ae),U.set(le,oe,De,ae),te.equals(U)===!1&&(i.clearColor(le,oe,De,ae),te.copy(U))},reset:function(){T=!1,q=null,te.set(-1,0,0,0)}}}function n(){let T=!1,U=!1,q=null,te=null,le=null;return{setReversed:function(oe){if(U!==oe){let De=e.get("EXT_clip_control");oe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),U=oe;let ae=le;le=null,this.setClear(ae)}},getReversed:function(){return U},setTest:function(oe){oe?re(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(oe){q!==oe&&!T&&(i.depthMask(oe),q=oe)},setFunc:function(oe){if(U&&(oe=Fh[oe]),te!==oe){switch(oe){case Ha:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Va:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=oe}},setLocked:function(oe){T=oe},setClear:function(oe){le!==oe&&(le=oe,U&&(oe=1-oe),i.clearDepth(oe))},reset:function(){T=!1,q=null,te=null,le=null,U=!1}}}function s(){let T=!1,U=null,q=null,te=null,le=null,oe=null,De=null,ae=null,Ue=null;return{setTest:function(Ee){T||(Ee?re(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Ee){U!==Ee&&!T&&(i.stencilMask(Ee),U=Ee)},setFunc:function(Ee,ue,Pe){(q!==Ee||te!==ue||le!==Pe)&&(i.stencilFunc(Ee,ue,Pe),q=Ee,te=ue,le=Pe)},setOp:function(Ee,ue,Pe){(oe!==Ee||De!==ue||ae!==Pe)&&(i.stencilOp(Ee,ue,Pe),oe=Ee,De=ue,ae=Pe)},setLocked:function(Ee){T=Ee},setClear:function(Ee){Ue!==Ee&&(i.clearStencil(Ee),Ue=Ee)},reset:function(){T=!1,U=null,q=null,te=null,le=null,oe=null,De=null,ae=null,Ue=null}}}let r=new t,a=new n,o=new s,A={},l=new WeakMap,c={},u={},h={},f=new WeakMap,d=[],x=null,m=!1,p=null,v=null,P=null,S=null,b=null,w=null,g=null,M=new Be(0,0,0),L=0,C=!1,O=null,H=null,D=null,B=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=Z>=1):J.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=Z>=2);let K=null,he={},me=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),j=new rt().fromArray(me),ne=new rt().fromArray(Oe);function $(T,U,q,te){let le=new Uint8Array(4),oe=i.createTexture();i.bindTexture(T,oe),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<q;De++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(U+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return oe}let ce={};ce[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(Ms),at(!1),Ht(ol),re(i.CULL_FACE),ct(Zi);function re(T){c[T]!==!0&&(i.enable(T),c[T]=!0)}function we(T){c[T]!==!1&&(i.disable(T),c[T]=!1)}function _e(T,U){return T===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===U&&h[i.READ_FRAMEBUFFER]===U?!1:(i.bindFramebuffer(i.FRAMEBUFFER,U),h[i.DRAW_FRAMEBUFFER]=U,h[i.READ_FRAMEBUFFER]=U,!0):h[T]===U?!1:(i.bindFramebuffer(T,U),h[T]=U,!0)}function de(T){return T===i.FRAMEBUFFER&&(T=i.DRAW_FRAMEBUFFER),h[T]||null}function xe(T,U){let q=d,te=!1;if(T){q=f.get(U),q===void 0&&(q=[],f.set(U,q));let le=T.textures;if(q.length!==le.length||q[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,De=le.length;oe<De;oe++)q[oe]=i.COLOR_ATTACHMENT0+oe;q.length=le.length,te=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,te=!0);te&&i.drawBuffers(q)}function tt(T){return x!==T?(i.useProgram(T),x=T,!0):!1}let Le={[Ki]:i.FUNC_ADD,[sh]:i.FUNC_SUBTRACT,[rh]:i.FUNC_REVERSE_SUBTRACT};Le[ah]=i.MIN,Le[oh]=i.MAX;let gt={[Ah]:i.ZERO,[lh]:i.ONE,[ch]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[mh]:i.SRC_ALPHA_SATURATE,[dh]:i.DST_COLOR,[uh]:i.DST_ALPHA,[hh]:i.ONE_MINUS_SRC_COLOR,[hl]:i.ONE_MINUS_SRC_ALPHA,[ph]:i.ONE_MINUS_DST_COLOR,[fh]:i.ONE_MINUS_DST_ALPHA,[gh]:i.CONSTANT_COLOR,[xh]:i.ONE_MINUS_CONSTANT_COLOR,[vh]:i.CONSTANT_ALPHA,[_h]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(T,U,q,te,le,oe,De,ae,Ue,Ee){if(T===Zi){m===!0&&(we(i.BLEND),m=!1);return}if(m===!1&&(re(i.BLEND),m=!0),T!==ih){if(T!==p||Ee!==C){if((v!==Ki||b!==Ki)&&(i.blendEquation(i.FUNC_ADD),v=Ki,b=Ki),Ee)switch(T){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ll:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",T);break}else switch(T){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Al:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ll:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",T);break}P=null,S=null,w=null,g=null,M.set(0,0,0),L=0,p=T,C=Ee}return}le=le||U,oe=oe||q,De=De||te,(U!==v||le!==b)&&(i.blendEquationSeparate(Le[U],Le[le]),v=U,b=le),(q!==P||te!==S||oe!==w||De!==g)&&(i.blendFuncSeparate(gt[q],gt[te],gt[oe],gt[De]),P=q,S=te,w=oe,g=De),(ae.equals(M)===!1||Ue!==L)&&(i.blendColor(ae.r,ae.g,ae.b,Ue),M.copy(ae),L=Ue),p=T,C=!1}function xt(T,U){T.side===en?we(i.CULL_FACE):re(i.CULL_FACE);let q=T.side===$t;U&&(q=!q),at(q),T.blending===Gs&&T.transparent===!1?ct(Zi):ct(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let te=T.stencilWrite;o.setTest(te),te&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Rt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(T){O!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),O=T)}function Ht(T){T!==eh?(re(i.CULL_FACE),T!==H&&(T===ol?i.cullFace(i.BACK):T===th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),H=T}function Ct(T){T!==D&&(G&&i.lineWidth(T),D=T)}function Rt(T,U,q){T?(re(i.POLYGON_OFFSET_FILL),(B!==U||k!==q)&&(B=U,k=q,a.getReversed()&&(U=-U,q=-q),i.polygonOffset(U,q))):we(i.POLYGON_OFFSET_FILL)}function Lt(T){T?re(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Xt(T){T===void 0&&(T=i.TEXTURE0+V-1),K!==T&&(i.activeTexture(T),K=T)}function z(T,U,q){q===void 0&&(K===null?q=i.TEXTURE0+V-1:q=K);let te=he[q];te===void 0&&(te={type:void 0,texture:void 0},he[q]=te),(te.type!==T||te.texture!==U)&&(K!==q&&(i.activeTexture(q),K=q),i.bindTexture(T,U||ce[T]),te.type=T,te.texture=U)}function Ut(){let T=he[K];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(T){Ve("WebGLState:",T)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(T){Ve("WebGLState:",T)}}function pe(){try{i.texSubImage2D(...arguments)}catch(T){Ve("WebGLState:",T)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(T){Ve("WebGLState:",T)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(T){Ve("WebGLState:",T)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(T){Ve("WebGLState:",T)}}function R(){try{i.texStorage2D(...arguments)}catch(T){Ve("WebGLState:",T)}}function _(){try{i.texStorage3D(...arguments)}catch(T){Ve("WebGLState:",T)}}function X(){try{i.texImage2D(...arguments)}catch(T){Ve("WebGLState:",T)}}function Ae(){try{i.texImage3D(...arguments)}catch(T){Ve("WebGLState:",T)}}function se(T){return u[T]!==void 0?u[T]:i.getParameter(T)}function ge(T,U){u[T]!==U&&(i.pixelStorei(T,U),u[T]=U)}function ve(T){j.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),j.copy(T))}function ee(T){ne.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),ne.copy(T))}function ie(T,U){let q=l.get(U);q===void 0&&(q=new WeakMap,l.set(U,q));let te=q.get(T);te===void 0&&(te=i.getUniformBlockIndex(U,T.name),i.uniformBlockBinding(U,te,te),q.set(T,te))}function E(T,U,q){let le=l.get(U).get(T);A[le]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,q),A[le]=q)}function N(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},K=null,he={},h={},A={},f=new WeakMap,d=[],x=null,m=!1,p=null,v=null,P=null,S=null,b=null,w=null,g=null,M=new Be(0,0,0),L=0,C=!1,O=null,H=null,D=null,B=null,k=null,j.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:we,bindFramebuffer:_e,getBoundFramebuffer:de,drawBuffers:xe,useProgram:tt,setBlending:ct,setMaterial:xt,setFlipSided:at,setCullFace:Ht,setLineWidth:Ct,setPolygonOffset:Rt,setScissorTest:Lt,activeTexture:Xt,bindTexture:z,unbindTexture:Ut,compressedTexImage2D:ht,compressedTexImage3D:ut,texImage2D:X,texImage3D:Ae,pixelStorei:ge,getParameter:se,updateUBOMapping:ie,uniformBlockBinding:E,texStorage2D:R,texStorage3D:_,texSubImage2D:pe,texSubImage3D:Dt,compressedTexSubImage2D:ze,compressedTexSubImage3D:He,scissor:ve,viewport:ee,reset:N}}function _g(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,c=new WeakMap,u=new Set,h,f=new WeakMap,d=new Set,x=new FinalizationRegistry(R=>d.delete(R)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,_){return m?new OffscreenCanvas(R,_):bs("canvas")}function v(R,_,X){let Ae=1,se=He(R);if((se.width>X||se.height>X)&&(Ae=X/Math.max(se.width,se.height)),Ae<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let ge=Math.floor(Ae*se.width),ve=Math.floor(Ae*se.height);h===void 0&&(h=p(ge,ve));let ee=_?p(ge,ve):h;return ee.width=ge,ee.height=ve,ee.getContext("2d").drawImage(R,0,0,ge,ve),Fe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+ve+")."),ee}else return"data"in R&&Fe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function P(R){return R.type===An&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,_,X,Ae,se,ge=!1){if(R!==null){if(i[R]!==void 0)return i[R];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;Ae&&(ve=e.get("EXT_texture_norm16"),ve||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=_;if(_===i.RED&&(X===i.FLOAT&&(ee=i.R32F),X===i.HALF_FLOAT&&(ee=i.R16F),X===i.UNSIGNED_BYTE&&(ee=i.R8),X===i.UNSIGNED_SHORT&&ve&&(ee=ve.R16_EXT),X===i.SHORT&&ve&&(ee=ve.R16_SNORM_EXT)),_===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.R8UI),X===i.UNSIGNED_SHORT&&(ee=i.R16UI),X===i.UNSIGNED_INT&&(ee=i.R32UI),X===i.BYTE&&(ee=i.R8I),X===i.SHORT&&(ee=i.R16I),X===i.INT&&(ee=i.R32I)),_===i.RG&&(X===i.FLOAT&&(ee=i.RG32F),X===i.HALF_FLOAT&&(ee=i.RG16F),X===i.UNSIGNED_BYTE&&(ee=i.RG8),X===i.UNSIGNED_SHORT&&ve&&(ee=ve.RG16_EXT),X===i.SHORT&&ve&&(ee=ve.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RG8UI),X===i.UNSIGNED_SHORT&&(ee=i.RG16UI),X===i.UNSIGNED_INT&&(ee=i.RG32UI),X===i.BYTE&&(ee=i.RG8I),X===i.SHORT&&(ee=i.RG16I),X===i.INT&&(ee=i.RG32I)),_===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),X===i.UNSIGNED_INT&&(ee=i.RGB32UI),X===i.BYTE&&(ee=i.RGB8I),X===i.SHORT&&(ee=i.RGB16I),X===i.INT&&(ee=i.RGB32I)),_===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),X===i.UNSIGNED_INT&&(ee=i.RGBA32UI),X===i.BYTE&&(ee=i.RGBA8I),X===i.SHORT&&(ee=i.RGBA16I),X===i.INT&&(ee=i.RGBA32I)),_===i.RGB&&(X===i.UNSIGNED_SHORT&&ve&&(ee=ve.RGB16_EXT),X===i.SHORT&&ve&&(ee=ve.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),_===i.RGBA){let ie=ge?gr:it.getTransfer(se);X===i.FLOAT&&(ee=i.RGBA32F),X===i.HALF_FLOAT&&(ee=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ee=ie===dt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ve&&(ee=ve.RGBA16_EXT),X===i.SHORT&&ve&&(ee=ve.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function g(R,_){let X;return R?_===null||_===Xn||_===$i?X=i.DEPTH24_STENCIL8:_===An?X=i.DEPTH32F_STENCIL8:_===Xs&&(X=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Xn||_===$i?X=i.DEPTH_COMPONENT24:_===An?X=i.DEPTH_COMPONENT32F:_===Xs&&(X=i.DEPTH_COMPONENT16),X}function M(R,_){return P(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bt&&R.minFilter!==un?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function L(R){let _=new WeakRef(R);n.get(R).__ref=_,d.add(_),x.register(R,_,_)}function C(R){let _=n.get(R).__ref;_!==void 0&&(d.delete(_),x.unregister(_))}function O(R){D(R.target)}function H(R){B(R.target)}function D(R){R.removeEventListener("dispose",O),C(R),V(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",H),C(R),Z(R)}function k(){for(let R of d){let _=R.deref();_!==void 0&&(_.isRenderTarget===!0?B(_):D(_))}d.clear(),u.clear()}function V(R){let _=n.get(R);if(_.__webglInit===void 0)return;let X=R.source,Ae=f.get(X);if(Ae){let se=Ae[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&G(R),Object.keys(Ae).length===0&&f.delete(X)}n.remove(R)}function G(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let X=R.source,Ae=f.get(X);delete Ae[_.__cacheKey],a.memory.textures--}function Z(R){let _=n.get(R);_.__depthDisposeCallback&&_.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&D(X),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(_.__webglFramebuffer[se]))for(let ge=0;ge<_.__webglFramebuffer[se].length;ge++)i.deleteFramebuffer(_.__webglFramebuffer[se][ge]);else i.deleteFramebuffer(_.__webglFramebuffer[se]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[se])}else{if(Array.isArray(_.__webglFramebuffer))for(let se=0;se<_.__webglFramebuffer.length;se++)i.deleteFramebuffer(_.__webglFramebuffer[se]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let se=0;se<_.__webglColorRenderbuffer.length;se++)_.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[se]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let Ae=R.textures;for(let se=0,ge=Ae.length;se<ge;se++){let ve=n.get(Ae[se]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(Ae[se])}n.remove(R)}let J=0;function K(){J=0}function he(){return J}function me(R){J=R}function Oe(){let R=J;return R>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,R}function j(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.mipmapsAutoUpdate),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function ne(R,_){let X=n.get(R);if(R.isVideoTexture&&Dt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let Ae=R.image;if(Ae===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(X,R,_);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+_)}function $(R,_){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ct(X,R,_);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+_)}function ce(R,_){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ct(X,R,_);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+_)}function re(R,_){let X=n.get(R);if(R.version>0&&X.__version!==R.version){xt(X,R,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+_)}let we={[ws]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},_e={[Bt]:i.NEAREST,[_o]:i.NEAREST_MIPMAP_NEAREST,[vl]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Sh]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},de={[Ch]:i.NEVER,[Cl]:i.ALWAYS,[Rh]:i.LESS,[El]:i.LEQUAL,[Ph]:i.EQUAL,[Tl]:i.GEQUAL,[Dh]:i.GREATER,[Ih]:i.NOTEQUAL};function xe(R,_){let X=_.magFilter,Ae=_.minFilter;if(_.type===An&&_.format!==jn&&_.format!==ii&&e.has("OES_texture_float_linear")===!1&&((X!==Bt||Ae!==Bt&&Ae!==_o)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Bt,Ae=Ae!==Bt&&Ae!==un&&_.mipmaps.length>0?_o:Bt),i.texParameteri(R,i.TEXTURE_WRAP_S,we[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,we[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,we[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,_e[X]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,_e[Ae]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,de[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Bt||_.minFilter!==vl&&_.minFilter!==ji||_.type===An&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function tt(R,_){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",O),L(_));let Ae=_.source,se=f.get(Ae);se===void 0&&(se={},f.set(Ae,se));let ge=j(_);if(ge!==R.__cacheKey){se[ge]===void 0&&(se[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),se[ge].usedTimes++;let ve=se[R.__cacheKey];ve!==void 0&&(se[R.__cacheKey].usedTimes--,ve.usedTimes===0&&G(_)),R.__cacheKey=ge,R.__webglTexture=se[ge].texture}return X}function Le(R,_,X){return Math.floor(Math.floor(R/X)/_)}function gt(R,_,X,Ae){let ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,X,Ae,_.data);else{ge.sort((N,T)=>N.start-T.start);let ve=0;for(let N=1;N<ge.length;N++){let T=ge[ve],U=ge[N],q=T.start+T.count,te=Le(U.start,_.width,4),le=Le(T.start,_.width,4);U.start<=q+1&&te===le&&Le(U.start+U.count-1,_.width,4)===te?T.count=Math.max(T.count,U.start+U.count-T.start):(++ve,ge[ve]=U)}ge.length=ve+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),E=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let N=0,T=ge.length;N<T;N++){let U=ge[N],q=Math.floor(U.start/4),te=Math.ceil(U.count/4),le=q%_.width,oe=Math.floor(q/_.width),De=te,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(i.TEXTURE_2D,0,le,oe,De,ae,X,Ae,_.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,E)}}function ct(R,_,X){let Ae=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Ae=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Ae=i.TEXTURE_3D);let se=tt(R,_),ge=_.source;t.bindTexture(Ae,R.__webglTexture,i.TEXTURE0+X);let ve=n.get(ge);if(ge.version!==ve.__version||se===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap!="undefined"&&_.image instanceof ImageBitmap)===!1){let ae=it.getPrimaries(it.workingColorSpace),Ue=_.colorSpace===mi?null:it.getPrimaries(_.colorSpace),Ee=_.colorSpace===mi||ae===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ie=v(_.image,!1,s.maxTextureSize);ie=ze(_,ie);let E=r.convert(_.format,_.colorSpace),N=r.convert(_.type),T=w(_.internalFormat,E,N,_.normalized,_.colorSpace,_.isVideoTexture);xe(Ae,_);let U,q=_.mipmaps,te=_.isVideoTexture!==!0,le=ve.__version===void 0||se===!0,oe=ge.dataReady,De=M(_,ie);if(_.isDepthTexture)T=g(_.format===ii,_.type),le&&(te?t.texStorage2D(i.TEXTURE_2D,1,T,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,T,ie.width,ie.height,0,E,N,null));else if(_.isDataTexture)if(q.length>0){te&&le&&t.texStorage2D(i.TEXTURE_2D,De,T,q[0].width,q[0].height);for(let ae=0,Ue=q.length;ae<Ue;ae++)U=q[ae],te?oe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,U.width,U.height,E,N,U.data):t.texImage2D(i.TEXTURE_2D,ae,T,U.width,U.height,0,E,N,U.data);_.generateMipmaps=!1}else te?(le&&t.texStorage2D(i.TEXTURE_2D,De,T,ie.width,ie.height),oe&&gt(_,ie,E,N)):t.texImage2D(i.TEXTURE_2D,0,T,ie.width,ie.height,0,E,N,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){te&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,T,q[0].width,q[0].height,ie.depth);for(let ae=0,Ue=q.length;ae<Ue;ae++)if(U=q[ae],_.format!==Bn)if(E!==null)if(te){if(oe)if(_.layerUpdates.size>0){let Ee=Nl(U.width,U.height,_.format,_.type);for(let ue of _.layerUpdates){let Pe=U.data.subarray(ue*Ee/U.data.BYTES_PER_ELEMENT,(ue+1)*Ee/U.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,ue,U.width,U.height,1,E,Pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,U.width,U.height,ie.depth,E,U.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,T,U.width,U.height,ie.depth,0,U.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,U.width,U.height,ie.depth,E,N,U.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,T,U.width,U.height,ie.depth,0,E,N,U.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{te&&le&&t.texStorage2D(i.TEXTURE_2D,De,T,q[0].width,q[0].height);for(let ae=0,Ue=q.length;ae<Ue;ae++)U=q[ae],_.format!==Bn?E!==null?te?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,U.width,U.height,E,U.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,T,U.width,U.height,0,U.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?oe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,U.width,U.height,E,N,U.data):t.texImage2D(i.TEXTURE_2D,ae,T,U.width,U.height,0,E,N,U.data)}else if(_.isDataArrayTexture)if(te){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,T,ie.width,ie.height,ie.depth),oe)if(_.layerUpdates.size>0){let ae=Nl(ie.width,ie.height,_.format,_.type);for(let Ue of _.layerUpdates){let Ee=ie.data.subarray(Ue*ae/ie.data.BYTES_PER_ELEMENT,(Ue+1)*ae/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,ie.width,ie.height,1,E,N,Ee)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,E,N,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,T,ie.width,ie.height,ie.depth,0,E,N,ie.data);else if(_.isData3DTexture)te?(le&&t.texStorage3D(i.TEXTURE_3D,De,T,ie.width,ie.height,ie.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,E,N,ie.data)):t.texImage3D(i.TEXTURE_3D,0,T,ie.width,ie.height,ie.depth,0,E,N,ie.data);else if(_.isFramebufferTexture){if(le)if(te)t.texStorage2D(i.TEXTURE_2D,De,T,ie.width,ie.height);else{let ae=ie.width,Ue=ie.height;for(let Ee=0;Ee<De;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,T,ae,Ue,0,E,N,null),ae>>=1,Ue>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ae){ae.appendChild(ie),u.add(_),ae.onpaint=Pe=>{let je=Pe.changedElements;for(let Je of u)je.includes(Je.image)&&(Je.needsUpdate=!0)},ae.requestPaint();return}let Ue;try{Ue=ae.getElementImageDefaultSize(ie)}catch(Pe){if(Pe.name!=="InvalidStateError")throw Pe;ae.requestPaint();return}let Ee=Math.ceil(Ue.width),ue=Math.ceil(Ue.height);if(Ee===0||ue===0)return;(le||R.__width!==Ee||R.__height!==ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ee,ue,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ee,R.__height=ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Ee,height:ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(q.length>0){if(te&&le){let ae=He(q[0]);t.texStorage2D(i.TEXTURE_2D,De,T,ae.width,ae.height)}for(let ae=0,Ue=q.length;ae<Ue;ae++)U=q[ae],te?oe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,E,N,U):t.texImage2D(i.TEXTURE_2D,ae,T,E,N,U);_.generateMipmaps=!1}else if(te){if(le){let ae=He(ie);t.texStorage2D(i.TEXTURE_2D,De,T,ae.width,ae.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,E,N,ie)}else t.texImage2D(i.TEXTURE_2D,0,T,E,N,ie);P(_)&&_.mipmapsAutoUpdate===!0&&S(Ae),ve.__version=ge.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function xt(R,_,X){if(_.image.length!==6)return;let Ae=tt(R,_),se=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let ge=n.get(se);if(se.version!==ge.__version||Ae===!0){t.activeTexture(i.TEXTURE0+X);let ve=it.getPrimaries(it.workingColorSpace),ee=_.colorSpace===mi?null:it.getPrimaries(_.colorSpace),ie=_.colorSpace===mi||ve===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let E=_.isCompressedTexture||_.image[0].isCompressedTexture,N=_.image[0]&&_.image[0].isDataTexture,T=[];for(let ue=0;ue<6;ue++)!E&&!N?T[ue]=v(_.image[ue],!0,s.maxCubemapSize):T[ue]=N?_.image[ue].image:_.image[ue],T[ue]=ze(_,T[ue]);let U=T[0],q=r.convert(_.format,_.colorSpace),te=r.convert(_.type),le=w(_.internalFormat,q,te,_.normalized,_.colorSpace),oe=_.isVideoTexture!==!0,De=ge.__version===void 0||Ae===!0,ae=se.dataReady,Ue=M(_,U);xe(i.TEXTURE_CUBE_MAP,_);let Ee;if(_.isDepthTexture){if(le=g(_.format===ii,_.type),De)if(oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,U.width,U.height);else for(let ue=0;ue<6;ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,U.width,U.height,0,q,te,null)}else if(E){oe&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,le,U.width,U.height);for(let ue=0;ue<6;ue++){Ee=T[ue].mipmaps;for(let Pe=0;Pe<Ee.length;Pe++){let je=Ee[Pe];_.format!==Bn?q!==null?oe?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,0,0,je.width,je.height,q,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,le,je.width,je.height,0,je.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,0,0,je.width,je.height,q,te,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,le,je.width,je.height,0,q,te,je.data)}}}else{if(Ee=_.mipmaps,oe&&De){Ee.length>0&&Ue++;let ue=He(T[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,le,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(N){oe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,T[ue].width,T[ue].height,q,te,T[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,T[ue].width,T[ue].height,0,q,te,T[ue].data);for(let Pe=0;Pe<Ee.length;Pe++){let Je=Ee[Pe].image[ue].image;oe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,0,0,Je.width,Je.height,q,te,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,le,Je.width,Je.height,0,q,te,Je.data)}}else{oe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,q,te,T[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,q,te,T[ue]);for(let Pe=0;Pe<Ee.length;Pe++){let je=Ee[Pe];oe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,0,0,q,te,je.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,le,q,te,je.image[ue])}}}P(_)&&_.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ge.__version=se.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function at(R,_,X,Ae,se,ge){let ve=r.convert(X.format,X.colorSpace),ee=r.convert(X.type),ie=w(X.internalFormat,ve,ee,X.normalized,X.colorSpace),E=n.get(_),N=n.get(X);if(N.__renderTarget=_,!E.__hasExternalTextures){let T=Math.max(1,_.width>>ge),U=Math.max(1,_.height>>ge);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ge,ie,T,U,_.depth,0,ve,ee,null):t.texImage2D(se,ge,ie,T,U,0,ve,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),pe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,se,N.__webglTexture,0,ut(_)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ae,se,N.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(R,_,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let Ae=_.depthTexture,se=Ae&&Ae.isDepthTexture?Ae.type:null,ge=g(_.stencilBuffer,se),ve=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(_),ge,_.width,_.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(_),ge,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ge,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,R)}else{let Ae=_.textures;for(let se=0;se<Ae.length;se++){let ge=Ae[se],ve=r.convert(ge.format,ge.colorSpace),ee=r.convert(ge.type),ie=w(ge.internalFormat,ve,ee,ge.normalized,ge.colorSpace);pe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(_),ie,_.width,_.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(_),ie,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ie,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(R,_,X){let Ae=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(_.depthTexture);se.__renderTarget=_;let ge=Ae?_.depthTexture.image[0]:_.depthTexture.image;(!se.__webglTexture||ge.width!==_.width||ge.height!==_.height)&&(ge.width=_.width,ge.height=_.height,_.depthTexture.needsUpdate=!0),Ae?re(_.depthTexture,0):ne(_.depthTexture,0);let ve=se.__webglTexture,ee=ut(_),ie=Ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,E=_.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===jn)pe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,ie,ve,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,E,ie,ve,0);else if(_.depthTexture.format===ii)pe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,ie,ve,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,E,ie,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(R){let _=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let Ae=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Ae){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Ae.removeEventListener("dispose",se)};Ae.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=Ae}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(X)for(let Ae=0;Ae<6;Ae++)Ct(_.__webglFramebuffer[Ae],R,Ae);else R.texture.mipmaps.length>0?Ct(_.__webglFramebuffer[0],R,0):Ct(_.__webglFramebuffer,R,0);else if(X){_.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Ae]),_.__webglDepthbuffer[Ae]===void 0)_.__webglDepthbuffer[Ae]=i.createRenderbuffer(),Ht(_.__webglDepthbuffer[Ae],R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=_.__webglDepthbuffer[Ae];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ht(_.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(R,_,X){let Ae=n.get(R);_!==void 0&&at(Ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Rt(R)}function Xt(R){let _=R.texture,X=n.get(R),Ae=n.get(_);R.addEventListener("dispose",H),L(R);let se=R.textures,ge=R.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(ve||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture()),Ae.__version=_.version,a.memory.textures++),ge){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let ie=0;ie<_.mipmaps.length;ie++)X.__webglFramebuffer[ee][ie]=i.createFramebuffer()}else X.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(_.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<_.mipmaps.length;ee++)X.__webglFramebuffer[ee]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ee=0,ie=se.length;ee<ie;ee++){let E=n.get(se[ee]);E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&pe(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let ie=se[ee];X.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);let E=r.convert(ie.format,ie.colorSpace),N=r.convert(ie.type),T=w(ie.internalFormat,E,N,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),U=ut(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,T,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,Ae.__webglTexture),xe(i.TEXTURE_CUBE_MAP,_);for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)at(X.__webglFramebuffer[ee][ie],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else at(X.__webglFramebuffer[ee],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);P(_)?S(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ee=0,ie=se.length;ee<ie;ee++){let E=se[ee],N=n.get(E),T=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(T=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(T,N.__webglTexture),xe(T,E),at(X.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0+ee,T,0),P(E)&&S(T)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,Ae.__webglTexture),xe(ee,_),_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)at(X.__webglFramebuffer[ie],R,_,i.COLOR_ATTACHMENT0,ee,ie);else at(X.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,ee,0);P(_)?S(ee):_.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Rt(R)}function z(R){let _=R.textures;for(let X=0,Ae=_.length;X<Ae;X++){let se=_[X];if(P(se)&&se.mipmapsAutoUpdate===!0){let ge=b(R),ve=n.get(se).__webglTexture;t.bindTexture(ge,ve),S(ge),t.unbindTexture()}}}let Ut=[];function ht(R){if(R.samples>0){if(pe(R)===!1){let _=R.textures,X=R.width,Ae=R.height,se=i.COLOR_BUFFER_BIT,ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(R),ee=_.length>1;if(ee)for(let E=0;E<_.length;E++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let E=0;E<_.length;E++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[E]);let N=n.get(_[E]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,X,Ae,0,0,X,Ae,se,i.NEAREST),A===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+E),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ut.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let E=0;E<_.length;E++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,ve.__webglColorRenderbuffer[E]);let N=n.get(_[E]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&A){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ut(R){return Math.min(s.maxSamples,R.samples)}function pe(R){let _=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Dt(R){let _=a.render.frame;c.get(R)!==_&&(c.set(R,_),R.update())}function ze(R,_){let X=R.colorSpace,Ae=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==mr&&X!==mi&&(it.getTransfer(X)===dt?(Ae!==Bn||se!==xn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",X)),_}function He(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Oe,this.resetTextureUnits=K,this.getTextureUnits=he,this.setTextureUnits=me,this.setTexture2D=ne,this.setTexture2DArray=$,this.setTexture3D=ce,this.setTextureCube=re,this.rebindTextures=Lt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=pe,this.dispose=k}function yg(i,e){function t(n,s=mi){let r,a=it.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===yl)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===Sl)return i.ALPHA;if(n===bl)return i.RGB;if(n===Bn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===So)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===Eo)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===zr||n===Hr||n===kr||n===Gr)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Ro||n===Po||n===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Bo||n===Lo||n===No||n===Uo||n===Vr||n===Fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Bo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oo||n===zo||n===Ho||n===ko||n===Go||n===Vo||n===Xo||n===Wo||n===Qo||n===qo||n===Yo||n===Jo||n===Zo||n===Ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===$o||n===eA)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tA||n===nA||n===Xr||n===iA)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tA)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===iA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:Mg,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",A=1,l=null,c=null,u=null,h=null,f=null,d=null,x=typeof XRWebGLBinding!="undefined",m=new Zl,p={},v=t.getContextAttributes(),P=null,S=null,b=[],w=[],g=new Ze,M=null,L=null,C=new an;C.viewport=new rt;let O=new an;O.viewport=new rt;let H=[C,O],D=new mo,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=b[j];return ne===void 0&&(ne=new Cs,b[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=b[j];return ne===void 0&&(ne=new Cs,b[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=b[j];return ne===void 0&&(ne=new Cs,b[j]=ne),ne.getHandSpace()};function V(j){let ne=w.indexOf(j.inputSource);if(ne===-1)return;let $=b[ne];$!==void 0&&($.update(j.inputSource,j.frame,l||a),$.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<b.length;j++){let ne=w[j];ne!==null&&(w[j]=null,b[j].disconnect(ne))}B=null,k=null,m.reset();for(let j in p)delete p[j];if(e.setRenderTarget(P),f=null,h=null,u=null,s=null,S=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ce=null,re=null;v.depth&&(re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=v.stencil?ii:jn,ce=v.stencil?$i:Xn);let we={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(we),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new fn(h.textureWidth,h.textureHeight,{format:Bn,type:xn,depthTexture:new di(h.textureWidth,h.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let $={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new fn(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(A),l=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(j){for(let ne=0;ne<j.removed.length;ne++){let $=j.removed[ne],ce=w.indexOf($);ce>=0&&(w[ce]=null,b[ce].disconnect($))}for(let ne=0;ne<j.added.length;ne++){let $=j.added[ne],ce=w.indexOf($);if(ce===-1){for(let we=0;we<b.length;we++)if(we>=w.length){w.push($),ce=we;break}else if(w[we]===null){w[we]=$,ce=we;break}if(ce===-1)break}let re=b[ce];re&&re.connect($)}}function J(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ne=j.near,$=j.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&($=m.depthFar)),D.near=O.near=C.near=ne,D.far=O.far=C.far=$,(B!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,k=D.far),D.layers.mask=j.layers.mask|6,C.layers.mask=D.layers.mask&-5,O.layers.mask=D.layers.mask&-3;let ce=j.parent,re=D.cameras;J(D,ce);for(let we=0;we<re.length;we++)J(re[we],ce);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),K(j,D,ce)};function K(j,ne,$){$===null?j.matrix.copy(ne.matrixWorld):(j.matrix.copy($.matrixWorld),j.matrix.invert(),j.matrix.multiply(ne.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=xr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return A},this.setFoveation=function(j){A=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return p[j]};let he=null;function me(j,ne){if(c=ne.getViewerPose(l||a),d=ne,c!==null){let $=c.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ce=!1;$.length!==D.cameras.length&&(D.cameras.length=0,ce=!0);for(let de=0;de<$.length;de++){let xe=$[de],tt=null;if(f!==null)tt=f.getViewport(xe);else{let gt=u.getViewSubImage(h,xe);tt=gt.viewport,de===0&&(e.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(S))}let Le=H[de];Le===void 0&&(Le=new an,Le.layers.enable(de),Le.viewport=new rt,H[de]=Le),Le.matrix.fromArray(xe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(xe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(tt.x,tt.y,tt.width,tt.height),de===0&&(D.matrix.copy(Le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ce===!0&&D.cameras.push(Le)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let de=u.getDepthInformation($[0]);de&&de.isValid&&de.texture&&m.init(de,s.renderState)}if(re&&re.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let de=0;de<$.length;de++){let xe=$[de].camera;if(xe){let tt=p[xe];tt||(tt=new Cr,p[xe]=tt);let Le=u.getCameraImage(xe);tt.sourceTexture=Le}}}}for(let $=0;$<b.length;$++){let ce=w[$],re=b[$];ce!==null&&re!==void 0&&re.update(ce,ne,l||a)}he&&he(j,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),d=null}let Oe=new Au;Oe.setAnimationLoop(me),this.setAnimationLoop=function(j){he=j},this.dispose=function(){}}},Sg=new Qe,xu=new Ye;xu.set(-1,0,0,0,1,0,0,0,1);function bg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Il(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,P,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),d(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?A(m,p,v,P):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),P=v.envMap,S=v.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(S)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function A(m,p,v,P){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=P*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eg(i,e,t,n){let s={},r={};function a(v,P){let S=P.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,P){let S=s[v.id];S===void 0&&(d(v),S=A(v),s[v.id]=S,v.addEventListener("dispose",m));let b=P.program;n.updateUBOMapping(v,b);let w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function A(v){let P=i.createBuffer(),S=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function l(v){let P=s[v.id],S=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let w=0,g=S.length;w<g;w++){let M=S[w];if(Array.isArray(M))for(let L=0,C=M.length;L<C;L++)c(M[L],w,L,b);else c(M,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(v,P,S,b){if(h(v,P,S,b)===!0){let w=v.__offset,g=v.value;if(Array.isArray(g)){let M=0;for(let L=0;L<g.length;L++){let C=g[L],O=x(C,!0);u(C,v.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,P,S){typeof v=="number"||typeof v=="boolean"?P[S]=v:v.isMatrix3?(P[S]=v.elements[0],P[S+1]=v.elements[1],P[S+2]=v.elements[2],P[S+3]=0,P[S+4]=v.elements[3],P[S+5]=v.elements[4],P[S+6]=v.elements[5],P[S+7]=0,P[S+8]=v.elements[6],P[S+9]=v.elements[7],P[S+10]=v.elements[8],P[S+11]=0):ArrayBuffer.isView(v)?P.set(v.subarray(0,P.length-S),S):v.toArray(P,S)}function h(v,P,S,b){let w=v.value,g=P+"_"+S;if(Array.isArray(w)){b[g]===void 0&&(b[g]=[]);let M=b[g],L=!1;for(let C=0;C<w.length;C++)f(w[C],M,C)===!0&&(L=!0);return L}return f(w,b,g)}function f(v,P,S){if(P[S]===void 0)return typeof v=="number"||typeof v=="boolean"?P[S]=v:ArrayBuffer.isView(v)?P[S]=v.slice():P[S]=v.clone(),!0;{let b=P[S];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return P[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function d(v){let P=v.uniforms,S=0,b=16;for(let g=0,M=P.length;g<M;g++){let L=Array.isArray(P[g])?P[g]:[P[g]];for(let C=0,O=L.length;C<O;C++){let H=L[C],D=Array.isArray(H.value)?H.value:[H.value],B=Array.isArray(P[g])||Array.isArray(H.value),k=S;for(let G=0,Z=D.length;G<Z;G++){let J=D[G],K=x(J,B),he=S%b,me=he%K.boundary,Oe=he+me;S+=me,Oe!==0&&b-Oe<K.storage&&(S+=b-Oe),G===0&&(k=S),S+=K.storage}let V=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new V((S-k)/Float32Array.BYTES_PER_ELEMENT),H.__offset=k}}let w=S%b;return w>0&&(S+=b-w),v.__size=S,v.__cache={},this}function x(v,P){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",v),P===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let P=v.target;P.removeEventListener("dispose",m),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var Tg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function Cg(){return si===null&&(si=new Is(Tg,16,16,Li,Cn),si.name="DFG_LUT",si.minFilter=un,si.magFilter=un,si.wrapS=Zn,si.wrapT=Zn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var cA=class{constructor(e={}){let{canvas:t=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=xn}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=f,m=new Set([To,Eo,bo]),p=new Set([xn,Xn,Xs,$i,Mo,wo]),v=new Uint32Array(4),P=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,g=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,H=null,D=null,B=null,k=null;this._outputColorSpace=Pt;let V=0,G=0,Z=null,J=-1,K=null,he=new rt,me=new rt,Oe=null,j=new Be(0),ne=0,$=t.width,ce=t.height,re=1,we=null,_e=null,de=new rt(0,0,$,ce),xe=new rt(0,0,$,ce),tt=!1,Le=new Ci,gt=new ja,ct=!1,xt=!1,at=new Qe,Ht=new I,Ct=new rt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Xt(){return Z===null?re:1}let z=n;function Ut(y,F){return t.getContext(y,F)}let ht,ut,pe,Dt,ze,He,R,_,X,Ae,se,ge,ve,ee,ie,E,N,T,U,q,te,le,oe;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xo}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ue,!1),z===null){let F="webgl2";if(z=Ut(F,y),z===null)throw Ut(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(y){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ve("WebGLRenderer: "+y.message),y}function De(){ht=new zm(z),ht.init(),te=new yg(z,ht),ut=new Cm(z,ht,e,te),pe=new vg(z,ht),ut.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),D=z.createFramebuffer(),B=z.createFramebuffer(),k=z.createFramebuffer(),Dt=new Gm(z),ze=new rg,He=new _g(z,ht,pe,ze,ut,te,Dt),R=new Om(C),_=new kf(z),le=new Em(z,_),X=new Hm(z,_,Dt,le),Ae=new Xm(z,X,_,le,Dt),T=new Vm(z,ut,He),ie=new Rm(ze),se=new sg(C,R,ht,ut,le,ie),ge=new bg(C,ze),ve=new og,ee=new fg(ht),N=new bm(C,R,pe,Ae,d,A),E=new xg(C,Ae,ut),oe=new Eg(z,Dt,ut,pe),U=new Tm(z,ht,Dt),q=new km(z,ht,Dt),Dt.programs=se.programs,C.capabilities=ut,C.extensions=ht,C.properties=ze,C.renderLists=ve,C.shadowMap=E,C.state=pe,C.info=Dt}x!==xn&&(L=new Qm(x,t.width,t.height,o,s,r));let ae=new Kl(C,z);this.xr=ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let y=ht.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ht.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(y){y===void 0||y===re||(re=y,this.setSize($,ce,!1))},this.getSize=function(y){return y.set($,ce)},this.setSize=function(y,F,Y=!0){if(ae.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}$=y,ce=F,t.width=Math.floor(y*re),t.height=Math.floor(F*re),Y===!0&&(t.style.width=y+"px",t.style.height=F+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set($*re,ce*re).floor()},this.setDrawingBufferSize=function(y,F,Y){$=y,ce=F,re=Y,t.width=Math.floor(y*Y),t.height=Math.floor(F*Y),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(x===xn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(he)},this.getViewport=function(y){return y.copy(de)},this.setViewport=function(y,F,Y,W){y.isVector4?de.set(y.x,y.y,y.z,y.w):de.set(y,F,Y,W),pe.viewport(he.copy(de).multiplyScalar(Xt()).round())},this.getScissor=function(y){return y.copy(xe)},this.setScissor=function(y,F,Y,W){y.isVector4?xe.set(y.x,y.y,y.z,y.w):xe.set(y,F,Y,W),pe.scissor(me.copy(xe).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(y){pe.setScissorTest(tt=y)},this.setOpaqueSort=function(y){we=y},this.setTransparentSort=function(y){_e=y},this.getClearColor=function(y){return y.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,Y=!0){let W=0;if(y){let Q=!1;if(Z!==null){let ye=Z.texture.format;Q=m.has(ye)}if(Q){let ye=Z.texture.type,Ce=p.has(ye),Me=N.getClearColor(),Se=N.getClearAlpha(),Ie=Me.r,Ge=Me.g,nt=Me.b;Ce?(v[0]=Ie,v[1]=Ge,v[2]=nt,v[3]=Se,z.clearBufferuiv(z.COLOR,0,v)):(P[0]=Ie,P[1]=Ge,P[2]=nt,P[3]=Se,z.clearBufferiv(z.COLOR,0,P))}else W|=z.COLOR_BUFFER_BIT}F&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),H=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),L!==null&&L.dispose(),N.dispose(),ve.dispose(),ee.dispose(),He.dispose(),ze.dispose(),R.dispose(),Ae.dispose(),X.dispose(),le.dispose(),oe.dispose(),se.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",nn),ae.removeEventListener("sessionend",Nn),Ot.stop()};function Ue(y){y.preventDefault(),Pl("WebGLRenderer: Context Lost."),O=!0}function Ee(){Pl("WebGLRenderer: Context Restored."),O=!1;let y=Dt.autoReset,F=E.enabled,Y=E.autoUpdate,W=E.needsUpdate,Q=E.type;De(),Dt.autoReset=y,E.enabled=F,E.autoUpdate=Y,E.needsUpdate=W,E.type=Q}function ue(y){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Pe(y){let F=y.target;F.removeEventListener("dispose",Pe),je(F)}function je(y){Je(y),ze.remove(y)}function Je(y){let F=ze.get(y).programs;F!==void 0&&(F.forEach(function(Y){se.releaseProgram(Y)}),(y.isShaderMaterial||y.isNodeMaterial)&&se.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,Y,W,Q,ye){F===null&&(F=Rt);let Ce=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Me=ia(y,F,Y,W,Q);pe.setMaterial(W,Ce);let Se=Y.index,Ie=1;if(W.wireframe===!0){if(Se=X.getWireframeAttribute(Y),Se===void 0)return;Ie=2}let Ge=Y.drawRange,nt=Y.attributes.position,Re=Ge.start*Ie,$e=(Ge.start+Ge.count)*Ie;ye!==null&&(Re=Math.max(Re,ye.start*Ie),$e=Math.min($e,(ye.start+ye.count)*Ie)),Se!==null?(Re=Math.max(Re,0),$e=Math.min($e,Se.count)):nt!=null&&(Re=Math.max(Re,0),$e=Math.min($e,nt.count));let wt=$e-Re;if(wt<0||wt===1/0)return;le.setup(Q,W,Me,Y,Se);let pt,ft=U;if(Se!==null&&(pt=_.get(Se),ft=q,ft.setIndex(pt)),Q.isMesh)W.wireframe===!0?(pe.setLineWidth(W.wireframeLinewidth*Xt()),ft.setMode(z.LINES)):ft.setMode(z.TRIANGLES);else if(Q.isLine){let Te=W.linewidth;Te===void 0&&(Te=1),pe.setLineWidth(Te*Xt()),Q.isLineSegments?ft.setMode(z.LINES):Q.isLineLoop?ft.setMode(z.LINE_LOOP):ft.setMode(z.LINE_STRIP)}else Q.isPoints?ft.setMode(z.POINTS):Q.isSprite&&ft.setMode(z.TRIANGLES);if(Q.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))ft.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Te=Q._multiDrawStarts,fe=Q._multiDrawCounts,lt=Q._multiDrawCount,Xe=Se?_.get(Se).bytesPerElement:1,Zt=ze.get(W).currentProgram.getUniforms();for(let It=0;It<lt;It++)Zt.setValue(z,"_gl_DrawID",It),ft.render(Te[It]/Xe,fe[It])}else if(Q.isInstancedMesh)ft.renderInstances(Re,wt,Q.count);else if(Y.isInstancedBufferGeometry){let Te=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,fe=Math.min(Y.instanceCount,Te);ft.renderInstances(Re,wt,fe)}else ft.render(Re,wt)};function mn(y,F,Y,W){H!==null&&y.isNodeMaterial&&H.setObject(W,y),ct===!0&&ie.setState(y,Y,!1),y.transparent===!0&&y.side===en&&y.forceSinglePass===!1?(y.side=$t,y.needsUpdate=!0,yi(y,F,W),y.side=Ii,y.needsUpdate=!0,yi(y,F,W),y.side=en):yi(y,F,W)}this.compile=function(y,F,Y=null){Y===null&&(Y=y),H!==null&&H.renderStart(y,F,Y),w=ee.get(Y),w.init(F),M.push(w),Y.traverseVisible(function(Q){Q.isLight&&Q.layers.test(F.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),y!==Y&&y.traverseVisible(function(Q){Q.isLight&&Q.layers.test(F.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),xt=this.localClippingEnabled,ct=ie.init(this.clippingPlanes,xt),ct===!0&&ie.setGlobalState(this.clippingPlanes,F),H!==null&&E.render(w.state.shadowsArray,Y,F);let W=new Set;return y.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ye=Q.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){let Me=ye[Ce];mn(Me,Y,F,Q),W.add(Me)}else mn(ye,Y,F,Q),W.add(ye)}),w=M.pop(),H!==null&&H.renderEnd(),W},this.compileAsync=function(y,F,Y=null){let W=this.compile(y,F,Y);return new Promise(Q=>{function ye(){if(W.forEach(function(Ce){let Se=ze.get(Ce).currentProgram;(Se===void 0||Se.isReady())&&W.delete(Ce)}),W.size===0){Q(y);return}setTimeout(ye,10)}ht.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let kt=null;function Ft(y){kt&&kt(y)}function nn(){Ot.stop()}function Nn(){Ot.start()}let Ot=new Au;Ot.setAnimationLoop(Ft),typeof self!="undefined"&&Ot.setContext(self),this.setAnimationLoop=function(y){kt=y,ae.setAnimationLoop(y),y===null?Ot.stop():Ot.start()},ae.addEventListener("sessionstart",nn),ae.addEventListener("sessionend",Nn),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;H!==null&&H.renderStart(y,F);let Y=ae.enabled===!0&&ae.isPresenting===!0,W=L!==null&&(Z===null||Y)&&L.begin(C,Z);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,F,Z),w=ee.get(y,M.length),w.init(F),w.state.textureUnits=He.getTextureUnits(),M.push(w),at.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?gt.setFromArrayCamera(F):Le.setFromProjectionMatrix(at,Pn,F.reversedDepth),xt=this.localClippingEnabled,ct=ie.init(this.clippingPlanes,xt),b=ve.get(y,g.length),b.init(),g.push(b),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ce=C.xr.getDepthSensingMesh();Ce!==null&&Qn(Ce,F,-1/0,C.sortObjects)}Qn(y,F,0,C.sortObjects),b.finish(),H!==null&&H.updateLights(w.state.lightsArray),C.sortObjects===!0&&b.sort(we,_e),Lt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Lt&&N.addToRenderList(b,y),this.info.autoReset===!0&&this.info.reset(),ct===!0&&ie.beginShadows();let Q=w.state.shadowsArray;if(E.render(Q,y,F),ct===!0&&ie.endShadows(),(W&&L.hasRenderPass())===!1){let Ce=b.opaque,Me=b.transmissive;if(w.setupLights(),F.isArrayCamera){let Se=F.cameras;if(Me.length>0)for(let Ie=0,Ge=Se.length;Ie<Ge;Ie++){let nt=Se[Ie];gn(Ce,Me,y,nt)}Lt&&N.render(y);for(let Ie=0,Ge=Se.length;Ie<Ge;Ie++){let nt=Se[Ie];vi(b,y,nt,nt.viewport)}}else Me.length>0&&gn(Ce,Me,y,F),Lt&&N.render(y),vi(b,y,F)}Z!==null&&G===0&&(He.updateMultisampleRenderTarget(Z),He.updateRenderTargetMipmap(Z)),W&&L.end(C),y.isScene===!0&&y.onAfterRender(C,y,F),le.resetDefaultState(),J=-1,K=null,M.pop(),M.length>0?(w=M[M.length-1],He.setTextureUnits(w.state.textureUnits),ct===!0&&ie.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,H!==null&&H.renderEnd()};function Qn(y,F,Y,W){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let Ce=F.isArrayCamera?gt:Le;if(!y.frustumCulled||y.intersectsFrustum(Ce)){W&&Ct.setFromMatrixPosition(y.matrixWorld).applyMatrix4(at);let Me=Ae.update(y),Se=y.material;Se.visible&&b.push(y,Me,Se,Y,Ct.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){let Ce=F.isArrayCamera?gt:Le;if(!y.frustumCulled||y.intersectsFrustum(Ce)){let Me=Ae.update(y),Se=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ct.copy(y.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ct.copy(Me.boundingSphere.center)),Ct.applyMatrix4(y.matrixWorld).applyMatrix4(at)),Array.isArray(Se)){let Ie=Me.groups;for(let Ge=0,nt=Ie.length;Ge<nt;Ge++){let Re=Ie[Ge],$e=Se[Re.materialIndex];$e&&$e.visible&&b.push(y,Me,$e,Y,Ct.z,Re,F)}}else Se.visible&&b.push(y,Me,Se,Y,Ct.z,null,F)}}}let ye=y.children;for(let Ce=0,Me=ye.length;Ce<Me;Ce++)Qn(ye[Ce],F,Y,W)}function vi(y,F,Y,W){let{opaque:Q,transmissive:ye,transparent:Ce}=y;w.setupLightsView(Y),ct===!0&&ie.setGlobalState(C.clippingPlanes,Y),W&&pe.viewport(he.copy(W)),Q.length>0&&_i(Q,F,Y),ye.length>0&&_i(ye,F,Y),Ce.length>0&&_i(Ce,F,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function gn(y,F,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Re=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new fn(1,1,{generateMipmaps:!0,type:Re?Cn:xn,minFilter:ji,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let ye=w.state.transmissionRenderTarget[W.id],Ce=W.viewport||he;ye.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),Se=C.getActiveCubeFace(),Ie=C.getActiveMipmapLevel();C.setRenderTarget(ye),C.getClearColor(j),ne=C.getClearAlpha(),ne<1&&C.setClearColor(16777215,.5),C.clear(),Lt&&N.render(Y);let Ge=C.toneMapping;C.toneMapping=ni;let nt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),ct===!0&&ie.setGlobalState(C.clippingPlanes,W),_i(y,Y,W),He.updateMultisampleRenderTarget(ye),He.updateRenderTargetMipmap(ye),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let $e=0,wt=F.length;$e<wt;$e++){let pt=F[$e],{object:ft,geometry:Te,material:fe,group:lt}=pt;if(fe.side===en&&ft.layers.test(W.layers)){let Xe=fe.side;fe.side=$t,fe.needsUpdate=!0,Oi(ft,Y,W,Te,fe,lt),fe.side=Xe,fe.needsUpdate=!0,Re=!0}}Re===!0&&(He.updateMultisampleRenderTarget(ye),He.updateRenderTargetMipmap(ye))}C.setRenderTarget(Me,Se,Ie),C.setClearColor(j,ne),nt!==void 0&&(W.viewport=nt),C.toneMapping=Ge}function _i(y,F,Y){let W=F.isScene===!0?F.overrideMaterial:null;for(let Q=0,ye=y.length;Q<ye;Q++){let Ce=y[Q],{object:Me,geometry:Se,group:Ie}=Ce,Ge=Ce.material;Ge.allowOverride===!0&&W!==null&&(Ge=W),Me.layers.test(Y.layers)&&Oi(Me,F,Y,Se,Ge,Ie)}}function Oi(y,F,Y,W,Q,ye){H!==null&&Q.isNodeMaterial&&H.setObject(y,Q),y.onBeforeRender(C,F,Y,W,Q,ye),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Q.onBeforeRender(C,F,Y,W,y,ye),Q.transparent===!0&&Q.side===en&&Q.forceSinglePass===!1?(Q.side=$t,Q.needsUpdate=!0,C.renderBufferDirect(Y,F,W,Q,y,ye),Q.side=Ii,Q.needsUpdate=!0,C.renderBufferDirect(Y,F,W,Q,y,ye),Q.side=en):C.renderBufferDirect(Y,F,W,Q,y,ye),y.onAfterRender(C,F,Y,W,Q,ye)}function sr(y){let F=0;for(let Y of y)Y.texture!==null&&F++;return F}function yi(y,F,Y){F.isScene!==!0&&(F=Rt);let W=ze.get(y),Q=w.state.lights,ye=w.state.shadowsArray,Ce=Q.state.version,Me=se.getParameters(y,Q.state,ye,F,Y,w.state.lightProbeGridArray),Se=se.getProgramCacheKey(Me),Ie=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Ge=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;W.envMap=R.get(y.envMap||W.environment,Ge),W.envMapRotation=W.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Ie===void 0&&(y.addEventListener("dispose",Pe),Ie=new Map,W.programs=Ie,W.programVariants=new Map);let nt=Ie.get(Se);if(nt!==void 0){if(W.currentProgram===nt&&W.lightsStateVersion===Ce)return rr(y,Me),nt}else Me.uniforms=se.getUniforms(y),H!==null&&y.isNodeMaterial&&H.build(y,Y,Me),y.onBeforeCompile(Me,C),nt=se.acquireProgram(Me,Se),Ie.set(Se,nt),W.uniforms=Me.uniforms;let Re=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Re.clippingPlanes=ie.uniform),rr(y,Me),W.needsLights=MA(y),W.lightsStateVersion=Ce,W.needsLights&&(Re.ambientLightColor.value=Q.state.ambient,Re.sunLights.value=Q.state.sun,Re.sunLightShadows.value=Q.state.sunShadow,Re.directionalLights.value=Q.state.directional,Re.directionalLightShadows.value=Q.state.directionalShadow,Re.spotLights.value=Q.state.spot,Re.spotLightShadows.value=Q.state.spotShadow,Re.rectAreaLights.value=Q.state.rectArea,Re.ltc_1.value=Q.state.rectAreaLTC1,Re.ltc_2.value=Q.state.rectAreaLTC2,Re.pointLights.value=Q.state.point,Re.pointLightShadows.value=Q.state.pointShadow,Re.hemisphereLights.value=Q.state.hemi,Re.sunShadowMatrix.value=Q.state.sunShadowMatrix,Re.sunShadowCascade.value=Q.state.sunShadowCascade,Re.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Re.spotLightMatrix.value=Q.state.spotLightMatrix,Re.spotLightMap.value=Q.state.spotLightMap,Re.pointShadowMatrix.value=Q.state.pointShadowMatrix),W.numLightProbeGrids=sr(w.state.lightProbeGridArray),W.currentProgram=nt,W.uniformsList=null,nt}function na(y,F,Y,W,Q){let ye=ze.get(y),Ce=ye.currentProgram.id+","+W+","+Q,Me=ye.programVariants.get(Ce);return Me===void 0?(Me=yi(y,F,Y),ye.programVariants.set(Ce,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=W,ye.toneMapping=Q),Me}function yA(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=Qs.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function rr(y,F){let Y=ze.get(y);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function ia(y,F,Y,W,Q){F.isScene!==!0&&(F=Rt),He.resetTextureUnits();let ye=F.fog,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Me=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:it.workingColorSpace,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ie=R.get(W.envMap||Ce,Se),Ge=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,nt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Re=!!Y.morphAttributes.position,$e=!!Y.morphAttributes.normal,wt=!!Y.morphAttributes.color,pt=ni;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(pt=C.toneMapping);let ft=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Te=ft!==void 0?ft.length:0,fe=ze.get(W),lt=w.state.lights;if(ct===!0&&(xt===!0||y!==K)){let St=y===K&&W.id===J;ie.setState(W,y,St)}let Xe=!1,Zt=!1;W.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==lt.state.version||Q.isBatchedMesh&&fe.batching===!1||!Q.isBatchedMesh&&fe.batching===!0||Q.isBatchedMesh&&fe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&fe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&fe.instancing===!1||!Q.isInstancedMesh&&fe.instancing===!0||Q.isSkinnedMesh&&fe.skinning===!1||!Q.isSkinnedMesh&&fe.skinning===!0||Q.isInstancedMesh&&fe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&fe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&fe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&fe.instancingMorph===!1&&Q.morphTexture!==null||fe.envMap!==Ie||W.fog===!0&&fe.fog!==ye||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==ie.numPlanes||fe.numIntersection!==ie.numIntersection)||fe.vertexAlphas!==Ge||fe.vertexTangents!==nt||fe.morphTargets!==Re||fe.morphNormals!==$e||fe.morphColors!==wt||fe.morphTargetsCount!==Te||fe.numLightProbeGrids!==sr(w.state.lightProbeGridArray)?Xe=!0:(fe.outputColorSpace!==Me||fe.toneMapping!==pt)&&(Zt=!0):(Xe=!0,fe.__version=W.version);let It=fe.currentProgram;(Xe===!0||Zt===!0)&&(It=Zt===!0?na(W,F,Q,Me,pt):yi(W,F,Q),H&&W.isNodeMaterial&&H.onUpdateProgram(W,It,fe));let zi=!1,Un=!1,Hi=!1,ot=It.getUniforms(),Kt=fe.uniforms;if(pe.useProgram(It.program)&&(zi=!0,Un=!0,Hi=!0),W.id!==J&&(J=W.id,Un=!0),zi||K!==y){pe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ot.setValue(z,"projectionMatrix",y.projectionMatrix),ot.setValue(z,"viewMatrix",y.matrixWorldInverse);let Wt=ot.map.cameraPosition;Wt!==void 0&&Wt.setValue(z,Ht.setFromMatrixPosition(y.matrixWorld)),ut.logarithmicDepthBuffer&&ot.setValue(z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ot.setValue(z,"isOrthographic",y.isOrthographicCamera===!0),K!==y&&(K=y,Un=!0,Hi=!0)}if(fe.needsLights&&(lt.state.sunShadowMap.length>0&&ot.setValue(z,"sunShadowMap",lt.state.sunShadowMap,He),lt.state.directionalShadowMap.length>0&&ot.setValue(z,"directionalShadowMap",lt.state.directionalShadowMap,He),lt.state.spotShadowMap.length>0&&ot.setValue(z,"spotShadowMap",lt.state.spotShadowMap,He),lt.state.pointShadowMap.length>0&&ot.setValue(z,"pointShadowMap",lt.state.pointShadowMap,He)),Q.isSkinnedMesh){ot.setOptional(z,Q,"bindMatrix"),ot.setOptional(z,Q,"bindMatrixInverse");let St=Q.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ot.setValue(z,"boneTexture",St.boneTexture,He))}Q.isBatchedMesh&&(ot.setOptional(z,Q,"batchingTexture"),ot.setValue(z,"batchingTexture",Q._matricesTexture,He),ot.setOptional(z,Q,"batchingIdTexture"),ot.setValue(z,"batchingIdTexture",Q._indirectTexture,He),ot.setOptional(z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ot.setValue(z,"batchingColorTexture",Q._colorsTexture,He));let Fn=Y.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&T.update(Q,Y,It),(Un||fe.receiveShadow!==Q.receiveShadow)&&(fe.receiveShadow=Q.receiveShadow,ot.setValue(z,"receiveShadow",Q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Kt.envMapIntensity.value=F.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Cg()),Un){if(ot.setValue(z,"toneMappingExposure",C.toneMappingExposure),fe.needsLights&&sa(Kt,Hi),ye&&W.fog===!0&&ge.refreshFogUniforms(Kt,ye),ge.refreshMaterialUniforms(Kt,W,re,ce,w.state.transmissionRenderTarget[y.id]),fe.needsLights&&fe.numLightProbeGrids>0){let St=S,Wt=0;for(let qn of w.state.lightProbeGridArray)qn.texture!==null&&(St.textures[Wt]=qn.texture,St.min[Wt]=qn.boundingBox.min,St.max[Wt]=qn.boundingBox.max,St.resolution[Wt]=qn.resolution,St.intensity[Wt]=qn.intensity,Wt++);for(let qn in St)St[qn].length=Wt;Kt.probesSH.value=St.textures,Kt.probesMin.value=St.min,Kt.probesMax.value=St.max,Kt.probesResolution.value=St.resolution,Kt.probesIntensity.value=St.intensity}Qs.upload(z,yA(fe),Kt,He)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Qs.upload(z,yA(fe),Kt,He),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ot.setValue(z,"center",Q.center),ot.setValue(z,"modelViewMatrix",Q.modelViewMatrix),ot.setValue(z,"normalMatrix",Q.normalMatrix),ot.setValue(z,"modelMatrix",Q.matrixWorld),W.uniformsGroups!==void 0){let St=W.uniformsGroups;for(let Wt=0,qn=St.length;Wt<qn;Wt++){let fc=St[Wt];oe.update(fc,It),oe.bind(fc,It)}}return It}function sa(y,F){y.ambientLightColor.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function MA(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(y,F,Y){let W=ze.get(y);W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ze.get(y.texture).__webglTexture=F,ze.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let Y=ze.get(y);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,Y=0){Z=y,V=F,G=Y;let W=null,Q=!1,ye=!1;if(y){let Me=ze.get(y);if(Me.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(z.FRAMEBUFFER,Me.__webglFramebuffer),he.copy(y.viewport),me.copy(y.scissor),Oe=y.scissorTest,pe.viewport(he),pe.scissor(me),pe.setScissorTest(Oe),J=-1;return}else if(Me.__webglFramebuffer===void 0)He.setupRenderTarget(y);else if(Me.__hasExternalTextures)He.rebindTextures(y,ze.get(y.texture).__webglTexture,ze.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ge=y.depthTexture;if(Me.__boundDepthTexture!==Ge){if(Ge!==null&&ze.has(Ge)&&(y.width!==Ge.image.width||y.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(y)}}let Se=y.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ye=!0);let Ie=ze.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ie[F])?W=Ie[F][Y]:W=Ie[F],Q=!0):y.samples>0&&He.useMultisampledRTT(y)===!1?W=ze.get(y).__webglMultisampledFramebuffer:Array.isArray(Ie)?W=Ie[Y]:W=Ie,he.copy(y.viewport),me.copy(y.scissor),Oe=y.scissorTest}else he.copy(de).multiplyScalar(re).round(),me.copy(xe).multiplyScalar(re).round(),Oe=tt;if(Y!==0&&(W=D),pe.bindFramebuffer(z.FRAMEBUFFER,W)&&pe.drawBuffers(y,W),pe.viewport(he),pe.scissor(me),pe.setScissorTest(Oe),Q){let Me=ze.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Me.__webglTexture,Y)}else if(ye){let Me=F;for(let Se=0;Se<y.textures.length;Se++){let Ie=ze.get(y.textures[Se]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Se,Ie.__webglTexture,Y,Me)}}else if(y!==null&&Y!==0){let Me=ze.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Me.__webglTexture,Y)}J=-1};function ra(y){let F=ze.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=ut.textureFormatReadable(y.format),F.__typeReadable=ut.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,Y,W,Q,ye,Ce,Me=0){if(!(y&&y.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ze.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Se=Se[Ce]),Array.isArray(Se)&&(Se=Se[0]),Se){let Ie=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Se);try{let Ge=y.textures[Me],nt=Ge.format,Re=Ge.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Me);let $e=ra(Ge);if($e.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-W&&Y>=0&&Y<=y.height-Q&&z.readPixels(F,Y,W,Q,te.convert(nt),te.convert(Re),ye)}finally{pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(y,F,Y,W,Q,ye,Ce,Me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ze.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Se=Se[Ce]),Array.isArray(Se)&&(Se=Se[0]),Se)if(F>=0&&F<=y.width-W&&Y>=0&&Y<=y.height-Q){let Ie=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Se);let Ge=y.textures[Me],nt=Ge.format,Re=Ge.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Me);let $e=ra(Ge);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),z.readPixels(F,Y,W,Q,te.convert(nt),te.convert(Re),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ie);let pt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Uh(z,pt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(wt),z.deleteSync(pt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,Y=0){let W=Math.pow(2,-Y),Q=Math.floor(y.image.width*W),ye=Math.floor(y.image.height*W),Ce=F!==null?F.x:0,Me=F!==null?F.y:0;He.setTexture2D(y,0),pe.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Ce,Me,Q,ye),pe.unbindTexture()},this.copyTextureToTexture=function(y,F,Y=null,W=null,Q=0,ye=0){let Ce,Me,Se,Ie,Ge,nt,Re,$e,wt,pt=y.isCompressedTexture?y.mipmaps[ye]:y.image;if(Y!==null)Ce=Y.max.x-Y.min.x,Me=Y.max.y-Y.min.y,Se=Y.isBox3?Y.max.z-Y.min.z:1,Ie=Y.min.x,Ge=Y.min.y,nt=Y.isBox3?Y.min.z:0;else{let ot=Math.pow(2,-Q);Ce=Math.floor(y.width*ot),Me=Math.floor(y.height*ot),y.isDataArrayTexture?Se=pt.depth:y.isData3DTexture?Se=Math.floor(pt.depth*ot):Se=1,Ie=0,Ge=0,nt=0}W!==null?(Re=W.x,$e=W.y,wt=W.z):(Re=0,$e=0,wt=0);let ft=te.convert(F.format),Te=te.convert(F.type),fe;F.isData3DTexture?(He.setTexture3D(F,0),fe=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(He.setTexture2DArray(F,0),fe=z.TEXTURE_2D_ARRAY):(He.setTexture2D(F,0),fe=z.TEXTURE_2D),pe.activeTexture(z.TEXTURE0),pe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),pe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pe.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let lt=pe.getParameter(z.UNPACK_ROW_LENGTH),Xe=pe.getParameter(z.UNPACK_IMAGE_HEIGHT),Zt=pe.getParameter(z.UNPACK_SKIP_PIXELS),It=pe.getParameter(z.UNPACK_SKIP_ROWS),zi=pe.getParameter(z.UNPACK_SKIP_IMAGES);pe.pixelStorei(z.UNPACK_ROW_LENGTH,pt.width),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pt.height),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ie),pe.pixelStorei(z.UNPACK_SKIP_ROWS,Ge),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,nt);let Un=y.isDataArrayTexture||y.isData3DTexture,Hi=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let ot=ze.get(y),Kt=ze.get(F),Fn=ze.get(ot.__renderTarget),St=ze.get(Kt.__renderTarget);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Fn.__webglFramebuffer),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Wt=0;Wt<Se;Wt++)Un&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(y).__webglTexture,Q,nt+Wt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(F).__webglTexture,ye,wt+Wt)),z.blitFramebuffer(Ie,Ge,Ie+Ce,Ge+Me,Re,$e,Re+Ce,$e+Me,z.DEPTH_BUFFER_BIT,z.NEAREST);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||y.isRenderTargetTexture||ze.has(y)){let ot=ze.get(y),Kt=ze.get(F);pe.bindFramebuffer(z.READ_FRAMEBUFFER,B),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let Fn=0;Fn<Se;Fn++)Un?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.__webglTexture,Q,nt+Fn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ot.__webglTexture,Q),Hi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Kt.__webglTexture,ye,wt+Fn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Kt.__webglTexture,ye),Q!==0?z.blitFramebuffer(Ie,Ge,Ie+Ce,Ge+Me,Re,$e,Re+Ce,$e+Me,z.COLOR_BUFFER_BIT,z.NEAREST):Hi?z.copyTexSubImage3D(fe,ye,Re,$e,wt+Fn,Ie,Ge,Ce,Me):z.copyTexSubImage2D(fe,ye,Re,$e,Ie,Ge,Ce,Me);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Hi?y.isDataTexture||y.isData3DTexture?z.texSubImage3D(fe,ye,Re,$e,wt,Ce,Me,Se,ft,Te,pt.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(fe,ye,Re,$e,wt,pt.width,pt.height,Se,ft,pt.data):z.texSubImage3D(fe,ye,Re,$e,wt,Ce,Me,Se,ft,Te,pt):y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ye,Re,$e,Ce,Me,ft,Te,pt.data):y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ye,Re,$e,pt.width,pt.height,ft,pt.data):z.texSubImage2D(z.TEXTURE_2D,ye,Re,$e,Ce,Me,ft,Te,pt);pe.pixelStorei(z.UNPACK_ROW_LENGTH,lt),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xe),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Zt),pe.pixelStorei(z.UNPACK_SKIP_ROWS,It),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,zi),ye===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(fe),pe.unbindTexture()},this.initRenderTarget=function(y){ze.get(y).__webglFramebuffer===void 0&&He.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?He.setTextureCube(y,0):y.isData3DTexture?He.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?He.setTexture2DArray(y,0):He.setTexture2D(y,0),pe.unbindTexture()},this.resetState=function(){V=0,G=0,Z=null,pe.reset(),le.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Jr=class i extends Ne{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Be(t.color):new Be(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,A=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,c=new Mn,u=new I,h=new I,f=new I,d=new Qe,x=new I(0,0,-1),m=new rt,p=new I,v=new I,P=new rt,S=new Qe,b=new fn(r,a,{samples:l,type:Cn}),w=new In({name:A.name!==void 0?A.name:"unspecified",uniforms:rA.clone(A.uniforms),fragmentShader:A.fragmentShader,vertexShader:A.vertexShader});w.uniforms.tDiffuse.value=b.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=S,this.material=w,this.onBeforeRender=function(g,M,L){let C=this.getReflectionCamera(L);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(L.matrixWorld),d.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(d),p.subVectors(h,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(h),d.extractRotation(L.matrixWorld),x.set(0,0,-1),x.applyMatrix4(d),x.add(f),v.subVectors(h,x),v.reflect(u).negate(),v.add(h),C.position.copy(p),C.up.set(0,1,0),C.up.applyMatrix4(d),C.up.reflect(u),C.lookAt(v),C.far=L.far,C.updateMatrixWorld(),C.projectionMatrix.copy(L.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(C.projectionMatrix),S.multiply(C.matrixWorldInverse),S.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(u,h),c.applyMatrix4(C.matrixWorldInverse),m.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let H=C.projectionMatrix;C.isOrthographicCamera?(P.x=(Math.sign(m.x)+H.elements[8])/H.elements[0],P.y=(Math.sign(m.y)+H.elements[9])/H.elements[5],P.z=-L.far,P.w=1):(P.x=(Math.sign(m.x)+H.elements[8])/H.elements[0],P.y=(Math.sign(m.y)+H.elements[9])/H.elements[5],P.z=-1,P.w=(1+H.elements[10])/H.elements[14]),m.multiplyScalar(2/m.dot(P)),H.elements[2]=m.x,H.elements[6]=m.y,C.isOrthographicCamera?(H.elements[10]=m.z-o,H.elements[14]=m.w-1):(H.elements[10]=m.z+1-o,H.elements[14]=m.w),n.visible=!1;let D=g.getRenderTarget(),B=g.xr.enabled,k=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(b),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(M,C),g.xr.enabled=B,g.shadowMap.autoUpdate=k,g.setRenderTarget(D);let V=L.viewport;V!==void 0&&g.state.viewport(V),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=()=>{super.dispose(),b.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let M=this._reflectionCameras.get(g);return M===void 0&&(M=g.clone(),this._reflectionCameras.set(g,M)),M}}};Jr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function fA(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,A=new vt;A.morphTargetsRelative=o;let l=0;for(let c=0;c<i.length;++c){let u=i[c],h=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;A.addGroup(l,d,c),l+=d}}if(t){let c=0,u=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let d=0;d<f.count;++d)u.push(f.getX(d)+c);c+=i[h].attributes.position.count}A.setIndex(u)}for(let c in r){let u=vu(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;A.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u!==0){A.morphAttributes=A.morphAttributes||{},A.morphAttributes[c]=[];for(let h=0;h<u;++h){let f=[];for(let x=0;x<a[c].length;++x)f.push(a[c][x][h]);let d=vu(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;A.morphAttributes[c].push(d)}}}return A}function vu(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let c=i[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?An:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),o=new wn(a,t,n),A=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=A/t;for(let h=0,f=c.count;h<f;h++)for(let d=0;d<t;d++){let x=c.getComponent(h,d);o.setComponent(h+u,d,x)}}else a.set(c.array,A);A+=c.count*t}return s!==void 0&&(o.gpuType=s),o}var Rg=new Float64Array(1),My=new Int32Array(Rg.buffer);var cn=88.75,Nt=25,jl=[cn,10.2,Nt];var Pg={x:.35,z:.8};function Mt(i,e){return{x:i,z:e}}function We(i,e){return Mt(i.x+e.x,i.z+e.z)}function Ke(i,e){return Mt(i.x-e.x,i.z-e.z)}function ke(i,e){return Mt(i.x*e,i.z*e)}function Et(i){return Math.hypot(i.x,i.z)}function yt(i){var e=Et(i);return e>1e-6?Mt(i.x/e,i.z/e):Mt(-1,0)}function Kr(i){return Mt(-i.z,i.x)}function Zr(i,e){var t=Math.cos(e),n=Math.sin(e);return Mt(i.x*t-i.z*n,i.x*n+i.z*t)}function dn(i,e,t){return i+(e-i)*t}function Ni(i){return i<0?0:i>1?1:i}function Tt(i){return i=Ni(i),i*i*(3-2*i)}function At(i){return Mt(Math.max(49,Math.min(92.6,i.x)),Math.max(1.6,Math.min(48.4,i.z)))}function yu(i){return Mt(Math.max(46,Math.min(93.2,i.x)),Math.max(1,Math.min(49,i.z)))}function _u(i,e){return Mt(cn-e,i)}function Dg(i,e){return i==="l"?e:i==="i"?e*e:i==="o"?1-(1-e)*(1-e):Tt(e)}function pA(i){this.k=[{t:0,p:i}]}pA.prototype.to=function(i,e,t){return this.k.push({t:i,p:e,e:t||"io"}),this};pA.prototype.at=function(i){var e=this.k;if(i<=e[0].t)return e[0].p;for(var t=1;t<e.length;t++)if(i<=e[t].t){var n=e[t-1],s=e[t],r=Dg(s.e,(i-n.t)/(s.t-n.t||1));return Mt(dn(n.p.x,s.p.x,r),dn(n.p.z,s.p.z,r))}return e[e.length-1].p};function ts(i,e){var t=0;return i.forEach(function(n){if(e>n.a&&e<n.b){var s=(e-n.a)/(n.b-n.a);t+=n.h*4*s*(1-s)}}),t}function Ig(i,e,t,n){var s=i[1],r=e[1],a=Math.max(0,t-(s+r)/2);return[dn(i[0],e[0],n),dn(s,r,n)+4*a*n*(1-n),dn(i[2],e[2],n)]}function Mu(i,e,t){var n=Mt(cn,Nt),s=_u(i.x,i.y),r=_u(i.ox,i.oy),a=Et(Ke(s,n)),o=i.q>=3,A=o?-1:1,l=(e*7+(i.q||0))%2?1:-1,c=Math.abs(s.z-Nt)>.6?s.z>Nt?1:-1:l,u=a>4?yt(Ke(s,n)):yt(Mt(-1,c*.75)),h=Kr(u),f=i.m,d=i.f,x=d==="j"&&f!=="turn"&&f!=="fade"&&f!=="post",m=d==="d"||d==="l",p,v,P=null,S=s,b=f==="oop",w=[],g=.25;if(m&&a<2.6&&(S=We(n,ke(u,2.4))),f==="spot")p=s,v=At(We(s,ke(yt(We(ke(h,l),ke(u,-.55))),8.5))),P=At(We(v,ke(yt(Ke(n,v)),3.8)));else if(f==="pull")p=At(We(s,We(ke(u,6),ke(h,3*l)))),v=At(We(p,ke(h,6*l))),P=At(We(v,ke(yt(Ke(n,v)),3))),w=[["d",s,.42],["h",s,.1]];else if(f==="step"){p=At(We(s,ke(u,2.5)));var M=At(Ke(p,ke(u,3)));v=At(We(p,ke(h,6*l))),P=At(We(v,ke(yt(Ke(n,v)),3))),w=[["d",M,.26],["h",s,.18]]}else f==="drive"||f==="float"?(p=a<14?At(We(n,ke(u,21))):At(We(s,ke(u,9))),v=At(We(p,We(ke(h,6*l),ke(u,2)))),w=[["d",S,Math.max(.42,Et(Ke(p,S))/20)]]):f==="cut"?(v=At(We(n,ke(Zr(u,l*1.25),17))),P=At(We(v,ke(Zr(yt(Ke(n,v)),-l*1.3),2.6))),p=At(We(n,ke(yt(Ke(v,n)),7.5))),w=[["h",S,.24]]):f==="roll"?(v=At(We(n,We(ke(u,18),ke(h,3*l)))),p=At(We(n,ke(yt(Ke(v,n)),8))),w=[["h",S,.27]]):f==="oop"?(v=At(We(n,ke(Zr(u,l*1),18))),P=At(We(v,ke(Zr(yt(Ke(n,v)),l*1.4),2.5))),S=We(n,ke(yt(Ke(v,n)),2.3)),p=S):f==="run"?(v=At(We(s,ke(u,21))),p=d==="j"?s:At(We(S,ke(u,6.5))),p!==s&&(w=[["h",S,.24]])):(p=s,v=At(We(s,We(ke(h,3.5*l),ke(u,-1)))),P=At(We(s,ke(h,-1.2*l))),w=[["h",At(We(s,ke(h,.8*l))),.18],["h",s,.18]]);var L=Et(Ke(r,n)),C=yt(Ke(r,n)),O=x?L<15?r:At(We(n,ke(C,8.5))):m?L<15?r:At(We(n,ke(C,13))):L<15?At(We(n,ke(C,17))):r;if(Et(Ke(O,p))<7){var H=Ke(O,p);O=At(We(p,ke(Et(H)>.3?yt(H):yt(Kr(u)),7.5)))}var D=yt(Ke(O,n)),B=At(We(n,ke(D,Math.max(24,Et(Ke(O,n))+4))));if(Et(Ke(B,v))<7){var k=yt(Ke(v,B));v=At(We(v,ke(Et(k)?k:h,7))),Et(Ke(B,v))<7&&(v=At(Ke(B,ke(h,8*l))))}P&&Et(Ke(P,O))<4&&(P=null);var V=Et(Ke(O,p)),G=b?Math.min(.85,.55+V/100):Math.max(.3,Math.min(.62,.2+V/75)),Z=Math.max(.6,Et(Ke(B,O))/17),J=Et(Ke(v,P||p))+(P?Et(Ke(P,p)):0),K=Math.max(.75,J/18),he=Math.max(g+Z+G,.08+K),me=he-G,Oe=me-Z,j=he-K,ne=new pA(B).to(Oe,B).to(me,O,"io").to(me+.6,At(We(O,ke(yt(Ke(O,B)),1.6))),"o"),$=new pA(v).to(j,v);if(P){var ce=j+K*Et(Ke(v,P))/Math.max(.1,J);$.to(ce,P,"io").to(he,p,f==="cut"||f==="oop"?"i":"io")}else $.to(he,p,f==="cut"||f==="run"||f==="oop"||f==="roll"?"i":"io");var re=[],we=[],_e=[],de={},xe=he;_e.push({a:0,b:me,k:"drib",w:"P"});var tt=b?[p.x,10.7,p.z]:{w:"S",t:he};b&&re.push({a:he-.3,b:he+.32,h:3.1}),_e.push({a:me,b:he,k:"air",p:{w:"P",t:me},q:tt,h:b?15:4.8+V*.04,pass:1}),w.forEach(function(R){var _=xe;xe+=R[2],$.to(xe,R[1],R[0]==="d"?"io":"o"),_e.push({a:_,b:xe,k:R[0]==="d"?"drib":"hold",w:"S"})});var Le,gt,ct,xt=12;if(m){if(b)_e.push({a:he,b:he+.04,k:"hold",w:"S"});else{var at=We(n,ke(yt(Ke(S,n)),d==="d"?1.3:2.1));i.fl.indexOf("r")>=0&&(at=We(n,ke(Zr(yt(Ke(S,n)),-l*1.9),2.2))),$.to(xe+.26,at,"o"),re.push({a:xe-.02,b:xe+.54,h:d==="d"?3.2:2.4}),_e.push({a:xe,b:xe+.24,k:"hold",w:"S"}),xe+=.24}var Ht=$.at(xe);ct=xe,d==="d"?(gt=[cn+(Ht.x-cn)*.35,11.4,Nt+(Ht.z-Nt)*.35],_e.push({a:xe,b:xe+.06,k:"line",p:b?tt:{w:"S",t:xe,y:4.9+ts(re,xe)+1.5},q:gt}),_e.push({a:xe+.06,b:xe+.16,k:"line",p:gt,q:[cn,9.6,Nt]}),Le=xe+.16,de.dunk=Le):(_e.push({a:xe,b:xe+.3,k:"air",p:{w:"S",t:xe,y:4.9+ts(re,xe)+3.9},q:jl,h:12}),Le=xe+.3),we.push({a:Le-.32,b:Le+.18,h:1.5})}else{var Ct=f==="spot"?.16:f==="run"?.06:.04;_e.push({a:xe,b:xe+Ct+.14,k:"hold",w:"S"}),xe+=Ct;var Rt=d==="h"?1.1:d==="f"?1:1.7;re.push({a:xe,b:xe+.46,h:Rt}),xe+=.14,ct=xe,i.fl.indexOf("f")>=0&&$.to(xe+.36,At(We($.at(xe),ke(yt(Ke($.at(xe),n)),1.6))),"o");var Lt=$.at(xe),Xt=Et(Ke(Lt,n)),z=d==="h"?.5:d==="f"?.62:.42+Xt*.016;if(xt=d==="f"?13.5+Xt*.1:d==="h"?12.6+Xt*.12:11.6+Xt*.22,gt=[Lt.x,9.2+Rt*.9,Lt.z],i.fl.indexOf("b")>=0){var Ut=[89.85,11.3,Nt+Math.max(-1.3,Math.min(1.3,(Lt.z-Nt)*.08))];_e.push({a:xe,b:xe+z*.86,k:"air",p:gt,q:Ut,h:xt}),_e.push({a:xe+z*.86,b:xe+z,k:"line",p:Ut,q:jl}),de.bank=xe+z*.86}else _e.push({a:xe,b:xe+z,k:"air",p:gt,q:jl,h:xt,shot:1});Le=xe+z,we.push({a:ct+.05,b:ct+.5,h:1.3})}_e.push({a:Le,b:Le+2.2,k:"fall",p:[cn,9.6,Nt],dx:-(1.6+e%3*.6),dz:l*.7}),de.make=Le;var ht=t==="a"?i.a:i.h,ut=t==="a"?i.h:i.a,pe=i.q>=4&&i.s<=120&&Math.abs(ht-ut)<=6||i.q>=5,Dt=i.q>=4&&ht-i.p<=ut&&ht>=ut,ze=d==="d"||b||pe||Dt?1:i.p===3?.45:.12,He={p:i,i:e,left:o,cz:A,PA:ne,SC:$,J:re,JD:we,B:_e,ev:de,tP:me,tC:he,tR:ct,tD:Oe,O,C:p,S:s,F:S,sP:B,sS:v,pre:P,kick:x,I:ze,ap:xt,dur:Le+.9};return He.bp=Bg(He),He}function Bg(i){var e=[i.sP,i.O,i.sS,i.C,i.S,i.F];i.pre&&e.push(i.pre);for(var t=Math.min.apply(null,e.map(function(v){return v.x})),n=e.map(function(v){return v.z}).concat([Nt-5,Nt+5]),s=Math.min.apply(null,n),r=Math.max.apply(null,n),a=(s+r)/2,o=10.5,A,l,c=13.5,u=0;u<6&&(A=Math.max(12,t-c),l=0,e.concat([Mt(cn,Nt)]).forEach(function(v){l=Math.max(l,Math.abs(Math.atan2(v.z-a,v.x-A)))}),!(l<.72));u++)c+=3.5;l=l*1.12+.09;var h=[[90.5,13.6],[(i.S.x+cn)/2,i.ap+.8]],f=Math.atan2(-o,t-A),d=-9;h.forEach(function(v){d=Math.max(d,Math.atan2(v[1]-o,v[0]-A))});var x=(f+d)/2,m=(d-f)/2*1.1+.03,p=Math.max(.42,Math.min(1.5,Math.min(.32/Math.tan(m),.5/Math.tan(l))));return{px:A,py:o,pz:a,tx:A+30,ty:o+30*Math.tan(x),tz:a,k:p,cy:.5}}function dA(i,e,t){if(Array.isArray(e))return e;var n=e.w==="P"?i.PA:i.SC,s=n.at(e.t),r=e.y!=null?e.y:4.9+(e.w==="S"?ts(i.J,e.t):0);return[s.x+t.x,r,s.z+t.z]}function jr(i,e,t){t=t||Pg;for(var n=i.B,s=n[0],r=0;r<n.length&&e>=n[r].a;r++)s=n[r];var a=Ni((e-s.a)/(s.b-s.a||1));if(s.k==="drib"||s.k==="hold"){var o=s.w==="P"?i.PA:i.SC,A=o.at(e),l=s.w==="S"?ts(i.J,e):0;if(s.k==="hold")return[A.x+t.x,4.9+l,A.z+t.z];var c=Math.abs(Math.sin(Math.PI*(e-s.a)/.34));return[A.x+t.x*1.4,.45+3.4*c,A.z+t.z*1.4]}if(s.k==="air")return Ig(dA(i,s.p,t),dA(i,s.q,t),s.h,a);if(s.k==="line"){var u=dA(i,s.p,t),h=dA(i,s.q,t);return[dn(u[0],h[0],a),dn(u[1],h[1],a),dn(u[2],h[2],a)]}var f=e-s.a,d=32,x=s.p[1],m=Math.sqrt(2*x/d),p,v=Math.sqrt(2*2.2/d)*2,P=Math.sqrt(2*.6/d)*2;if(f<m)p=x-.5*d*f*f;else if(f<m+v){var S=f-m;p=Math.max(0,Math.sqrt(2*d*2.2)*S-.5*d*S*S)}else if(f<m+v+P){var b=f-m-v;p=Math.max(0,Math.sqrt(2*d*.6)*b-.5*d*b*b)}else p=0;var w=Ni(f/1.6);return[s.p[0]+s.dx*Tt(w),p+.38,s.p[2]+s.dz*Tt(w)]}function mA(i,e){var t=Mt(cn,Nt),n=i.p.f==="d"||i.p.f==="l",s=i.SC.at(Math.max(0,e-(n?.34:.2))),r=i.SC.at(e),a=4.2,o=(i.i%2?1:-1)*(i.left?-1:1);!n&&e>i.tC&&(a=dn(4.2,2.7,Tt((e-i.tC)/Math.max(.2,i.tR-i.tC))));var A=yt(Ke(t,s)),l=We(We(s,ke(A,a)),ke(Kr(A),1.1*o));if(i.kick){var c=i.PA.at(e),u=Mt(dn(r.x,c.x,.55)+1.5,dn(r.z,c.z,.55)),h=e<i.tP?Tt((e-(i.tP-.85))/.6):1-Tt((e-i.tP)/Math.max(.25,(i.tR-i.tP)*.8));l=Mt(dn(l.x,u.x,.85*h),dn(l.z,u.z,.85*h))}var f=Ke(l,r);return Et(f)<2.6&&(l=We(r,ke(Et(f)>.01?yt(f):Kr(yt(Ke(t,r))),2.6))),yu(l)}function $l(i,e){var t=Mt(cn,Nt),n=i.PA.at(Math.max(0,e-.14)),s=yt(Ke(t,n)),r=We(We(n,ke(s,3.4)),ke(Kr(s),-1*(i.i%2?1:-1)*(i.left?-1:1)));if(e>i.tP){var a=i.SC.at(e),o=.4*Tt((e-i.tP)/.7);r=Mt(dn(r.x,(n.x+a.x)/2,o),dn(r.z,(n.z+a.z)/2,o))}var A=i.PA.at(e),l=Ke(r,A);Et(l)<2.4&&(r=We(A,ke(Et(l)>.01?yt(l):Mt(1,0),2.4)));var c=i.SC.at(e),u=Ke(r,c);Et(u)<2.6&&(r=We(c,ke(Et(u)>.01?yt(u):Mt(0,1),2.6)));var h=mA(i,e),f=Ke(r,h);return Et(f)<3&&(r=We(h,ke(Et(f)>.01?yt(f):Mt(0,1),3))),yu(r)}var gA=null;function Ng(){return gA||(gA={uarm:new ti(.165,.84,4,12),farm:new ti(.14,.8,4,12),hand:new En(.155,12,10),thigh:new ti(.25,1.05,4,14),shin:new ti(.19,1.1,4,12),torso:new ti(.5,.78,6,18),shorts:new bn(.6,.66,.78,18),sleeve:new bn(.33,.37,.8,14),head:new En(.355,22,18),neck:new ti(.15,.22,3,10),shoe:new _t(.44,.27,.98),sock:new bn(.2,.19,.42,12),num:new qt(.66,.66)},gA)}function Ug(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d");s.font="900 "+(String(i).length>1?86:100)+"px Figtree, Arial Black, Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",s.lineWidth=10,s.strokeStyle=t,s.strokeText(String(i),64,70),s.fillStyle=e,s.fillText(String(i),64,70);let r=new Sn(n);return r.colorSpace=Pt,r.anisotropy=4,r}function ai(i,e,t,n){let s=new zt;return s.position.set(e,t,n),i.add(s),s}function vn(i,e,t,n,s,r,a,o,A){let l=new Ne(e,t);return l.position.set(n||0,s||0,r||0),a&&l.scale.set(a,o,A),l.castShadow=!0,i.add(l),l}function wu(i){let e=Ng(),t=new mt({color:i.skin||"#8d5a3b",roughness:.62,metalness:0}),n=new mt({color:i.jersey,roughness:.78,metalness:0}),s=i.suit?n:t,r=new mt({color:i.suit?"#14161b":"#f2f2f2",roughness:.9}),a=new mt({color:i.shoe||"#151515",roughness:.55}),o=new Qt,A=ai(o,0,3.3,0);vn(A,e.shorts,n,0,-.1,0,1,1,.74);let l=ai(A,0,.2,0);if(vn(l,e.torso,n,0,.92,0,1.28,1,.76),i.num!==void 0&&i.num!==""){let d=new mt({map:Ug(i.num,i.numFill||"#ffffff",i.numEdge||"#111"),transparent:!0,alphaTest:.45,roughness:.8}),x=vn(l,e.num,d,0,1.1,.4);x.castShadow=!1;let m=vn(l,e.num,d,0,1.15,-.4);m.rotation.y=Math.PI,m.castShadow=!1}let c=ai(l,0,1.84,0);vn(c,e.neck,t,0,.12,0);let u=ai(c,0,.5,.02);vn(u,e.head,t,0,0,0,.92,1.06,1);let h={};for(let d of[1,-1]){let x=ai(l,.74*d,1.68,0);vn(x,e.uarm,s,0,-.56,0);let m=ai(x,0,-1.12,0);vn(m,e.farm,s,0,-.52,0);let p=ai(m,0,-1.08,0);vn(p,e.hand,t,0,-.05,.02,.9,1.15,.75),h[d>0?"L":"R"]={sh:x,el:m,hd:p}}let f={};for(let d of[1,-1]){let x=ai(A,.33*d,-.06,0);vn(x,e.sleeve,n,0,-.36,0),vn(x,e.thigh,s,0,-.78,0);let m=ai(x,0,-1.55,0);vn(m,e.shin,s,0,-.72,0),vn(m,e.sock,r,0,-1.15,0);let p=ai(m,0,-1.43,0);vn(p,e.shoe,a,0,-.09,.2),f[d>0?"L":"R"]={hp:x,kn:m,an:p}}return{root:o,pelvis:A,spine:l,neck:c,head:u,arms:h,legs:f,yaw:0,mats:{skin:t,cloth:n}}}var ec=["spX","spZ","nkX","lsX","lsZ","leX","rsX","rsZ","reX","lhX","lhZ","lkX","rhX","rhZ","rkX","laX","raX","dy"];function Wn(i){let e=new Float32Array(ec.length);return ec.forEach((t,n)=>{e[n]=i[t]||0}),e}var hn={stand:Wn({spX:.04,lsX:.06,lsZ:.14,leX:-.28,rsX:.06,rsZ:-.14,reX:-.28,lhX:-.06,lkX:.12,rhX:-.06,rkX:.12,laX:-.06,raX:-.06}),defend:Wn({spX:.42,nkX:-.3,lsX:-.5,lsZ:1,leX:-.5,rsX:-.5,rsZ:-1,reX:-.5,lhX:-.75,lhZ:.18,lkX:1.15,rhX:-.75,rhZ:-.18,rkX:1.15,laX:-.42,raX:-.42,dy:-.62}),hold:Wn({spX:.12,lsX:-.95,lsZ:.22,leX:-1.45,rsX:-.95,rsZ:-.22,reX:-1.45,lhX:-.25,lkX:.45,rhX:-.25,rkX:.45,laX:-.2,raX:-.2,dy:-.22}),setShot:Wn({spX:-.02,nkX:-.18,lsX:-2.25,lsZ:.28,leX:-1.55,rsX:-2.45,rsZ:-.1,reX:-1.95,lhX:-.45,lkX:.75,rhX:-.45,rkX:.75,laX:-.3,raX:-.3,dy:-.38}),release:Wn({spX:-.06,nkX:-.25,lsX:-2.55,lsZ:.25,leX:-.75,rsX:-2.85,rsZ:-.05,reX:-.12,lhX:-.05,lkX:.1,rhX:-.05,rkX:.1,laX:.55,raX:.55}),layup:Wn({spX:-.08,nkX:-.3,lsX:-.9,lsZ:.35,leX:-1,rsX:-2.95,rsZ:-.12,reX:-.2,lhX:-1.35,lkX:1.65,rhX:.12,rkX:.22,laX:-.3,raX:.6}),dunk:Wn({spX:.1,nkX:-.25,lsX:-2.7,lsZ:.2,leX:-.45,rsX:-2.9,rsZ:-.18,reX:-.35,lhX:-.65,lkX:1.35,rhX:-.45,rkX:1.1,laX:.4,raX:.4}),slam:Wn({spX:.35,nkX:.1,lsX:-1.6,lsZ:.3,leX:-.25,rsX:-1.7,rsZ:-.25,reX:-.2,lhX:-.85,lkX:1.5,rhX:-.7,rkX:1.35,laX:.4,raX:.4}),pass:Wn({spX:.18,lsX:-1.45,lsZ:.12,leX:-.18,rsX:-1.45,rsZ:-.12,reX:-.18,lhX:-.55,lkX:.35,rhX:.25,rkX:.4,laX:-.25,raX:.25,dy:-.12}),contest:Wn({spX:-.05,nkX:-.3,lsX:-.6,lsZ:.7,leX:-.4,rsX:-3,rsZ:-.1,reX:-.08,lhX:-.15,lkX:.3,rhX:-.15,rkX:.3,laX:.5,raX:.5}),celebrate:Wn({spX:-.1,nkX:-.35,lsX:-.35,lsZ:.55,leX:-2.1,rsX:-2.9,rsZ:-.35,reX:-.6,lhX:-.08,lkX:.12,rhX:-.08,rkX:.12})};function tc(i){let e=new Float32Array(ec.length),t=0;for(let[n,s]of i)if(!(s<=0)){t+=s;for(let r=0;r<e.length;r++)e[r]+=n[r]*s}if(t>0)for(let n=0;n<e.length;n++)e[n]/=t;return e}function ns(i,e,t,n){let s=t||{a:0,ph:0},r=s.a,a=Math.sin(s.ph),o=Math.cos(s.ph),A=.78*r,l=c=>r*(.28+1.05*Math.max(0,c));if(i.spine.rotation.set(e[0]+.2*r,0,e[1]),i.neck.rotation.set(e[2]-.12*r,0,0),i.arms.L.sh.rotation.set(e[3]+.62*r*a,0,e[4]+.08*r),i.arms.L.el.rotation.set(e[5]-.95*r,0,0),i.arms.R.sh.rotation.set(e[6]-.62*r*a,0,e[7]-.08*r),i.arms.R.el.rotation.set(e[8]-.95*r,0,0),i.legs.L.hp.rotation.set(e[9]-A*a,0,e[10]),i.legs.L.kn.rotation.set(e[11]+l(-o),0,0),i.legs.R.hp.rotation.set(e[12]+A*a,0,e[13]),i.legs.R.kn.rotation.set(e[14]+l(o),0,0),i.legs.L.an.rotation.set(e[15]-.25*r*Math.max(0,a),0,0),i.legs.R.an.rotation.set(e[16]-.25*r*Math.max(0,-a),0,0),i.pelvis.position.y=3.3+e[17]+.13*r*Math.abs(o)-.06*r,n){let c=n.bp;i.arms.R.sh.rotation.set(-.5+.18*c,0,-.28),i.arms.R.el.rotation.set(-.95+.55*c,0,0),i.arms.L.sh.rotation.set(-.55,0,.42),i.arms.L.el.rotation.set(-.95,0,0)}}var Su=.3,Tu=["pelvis","spine","neck","head","shL","elL","hdL","shR","elR","hdR","hpL","knL","anL","hpR","knR","anR"],bu=Object.fromEntries(Tu.map((i,e)=>[i,e])),gi=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Eu(i,e,t,n,s,r,a){let o=document.createElement("canvas");o.width=n,o.height=s;let A=o.getContext("2d");A.font=(a||900)+" "+r+"px Figtree, Arial Black, Arial, sans-serif",A.textAlign="center",A.textBaseline="middle",A.lineJoin="round";let l=r;for(;A.measureText(i).width>n*.94&&l>8;)l-=2,A.font=(a||900)+" "+l+"px Figtree, Arial Black, Arial, sans-serif";t&&(A.lineWidth=Math.max(4,l*.1),A.strokeStyle=t,A.strokeText(i,n/2,s/2+l*.05)),A.fillStyle=e,A.fillText(i,n/2,s/2+l*.05);let c=new Sn(o);return c.colorSpace=Pt,c.anisotropy=4,c}function Fg(){return{pos:[],col:[],si:[],sw:[],idx:[],n:0}}function Og(i){let e=Math.abs(i.z)>.9?new I(1,0,0):new I(0,0,1),t=new I().crossVectors(i,e).normalize(),n=new I().crossVectors(t,i).normalize();return(t.x<0||Math.abs(t.x)<1e-6&&t.z<0)&&(t.negate(),n.negate()),{u:t,v:n}}function tn(i,e,t,n,s,r){let a=i.n;for(let f=0;f<e.length;f++){let d=e[f],x=e[Math.min(f+1,e.length-1)],m=e[Math.max(f-1,0)],p=new I().subVectors(x.c,m.c).normalize(),v=s?{u:s,v:r}:Og(p),P=d.w.slice().sort((b,w)=>w[1]-b[1]).slice(0,4),S=0;for(let b of P)S+=b[1];for(let b=0;b<t;b++){let w=b/t*Math.PI*2,g=Math.cos(w)*d.a,M=Math.sin(w)*d.b;i.pos.push(d.c.x+v.u.x*g+v.v.x*M,d.c.y+v.u.y*g+v.v.y*M,d.c.z+v.u.z*g+v.v.z*M),i.col.push(n.r,n.g,n.b);for(let L=0;L<4;L++)i.si.push(P[L]?bu[P[L][0]]:0),i.sw.push(P[L]?P[L][1]/S:0)}}for(let f=0;f<e.length-1;f++)for(let d=0;d<t;d++){let x=a+f*t+d,m=a+f*t+(d+1)%t,p=x+t,v=m+t;i.idx.push(x,p,m,m,p,v)}let o=(f,d)=>{let x=e[f],m=a+e.length*t+(d?1:0);return{R:x,ci:m}},A=o(0,!1),l=o(e.length-1,!0);for(let[f,d]of[[A,0],[l,e.length-1]]){i.pos.push(f.R.c.x,f.R.c.y,f.R.c.z),i.col.push(n.r,n.g,n.b);let x=f.R.w.slice().sort((p,v)=>v[1]-p[1]).slice(0,4),m=0;for(let p of x)m+=p[1];for(let p=0;p<4;p++)i.si.push(x[p]?bu[x[p][0]]:0),i.sw.push(x[p]?x[p][1]/m:0)}let c=a+e.length*t,u=c+1,h=a+(e.length-1)*t;for(let f=0;f<t;f++)i.idx.push(c,a+f,a+(f+1)%t),i.idx.push(u,h+(f+1)%t,h+f);i.n=a+e.length*t+2}function xA(i,e,t,n,s,r,a,o,A,l,c,u){let h=[],f=Math.cos(u||0),d=Math.sin(u||0),x=new I(0,f,d),m=new I(1,0,0),p=new I(0,-d,f);for(let v=0;v<=A;v++){let P=l+(c-l)*(v/A),S=Math.sin(P)*n,b=Math.max(.02,Math.cos(P));h.push({c:e.clone().addScaledVector(x,S),a:t*b,b:s*b,w:r})}tn(i,h,o,a,m,p)}function nc(i){let e=new Qt,t={},n=(D,B,k,V,G)=>{let Z=new Ds;return Z.name=D,Z.position.set(k,V,G),(B||e).add(Z),t[D]=Z,Z},s=n("pelvis",null,0,3.3,0),r=n("spine",s,0,.2,0),a=n("neck",r,0,1.84,0),o=n("head",a,0,.5,.02),A={},l={};for(let[D,B]of[[1,"L"],[-1,"R"]]){let k=n("sh"+B,r,.74*D,1.68,0),V=n("el"+B,k,0,-1.12,0),G=n("hd"+B,V,0,-1.08,0);k.rotation.z=Su*D,A[B]={sh:k,el:V,hd:G};let Z=n("hp"+B,s,.33*D,-.06,0),J=n("kn"+B,Z,0,-1.55,0),K=n("an"+B,J,0,-1.43,0);l[B]={hp:Z,kn:J,an:K}}e.updateMatrixWorld(!0);let c=D=>t[D].getWorldPosition(new I),u=D=>new Be(D),h=u(i.skin||"#8d5a3b"),f=u(i.jersey),d=u(i.trim||i.numFill||"#ffffff"),x=u(i.shorts||i.jersey),m=u(i.sock||"#f1f1f1"),p=u(i.shoe||"#141414"),v=i.pants?u(i.pants):null,P=u(i.sole||"#e9e9e9"),S=i.hair===""?h.clone().multiplyScalar(.9):u(i.hair||"#17120e"),b=Fg(),w=[[3,.6,.43],[3.3,.585,.41],[3.65,.52,.355],[4.05,.55,.37],[4.5,.65,.41],[4.85,.7,.4],[5.08,.66,.36],[5.22,.55,.31],[5.3,.36,.25]],g=D=>{let B=gi(3.35,3.85,D);return[["pelvis",1-B],["spine",B]]};tn(b,w.map(([D,B,k])=>({c:new I(0,D,0),a:B,b:k,w:g(D)})),28,f,new I(1,0,0),new I(0,0,1)),tn(b,[[5.24,.33,.245],[5.33,.255,.215]].map(([D,B,k])=>({c:new I(0,D,.01),a:B,b:k,w:[["spine",1]]})),20,d,new I(1,0,0),new I(0,0,1)),tn(b,[[5.25,.21,.19,0],[5.45,.19,.175,.3],[5.66,.175,.17,.75],[5.8,.16,.16,1]].map(([D,B,k,V])=>({c:new I(0,D,.02),a:B,b:k,w:[["spine",(1-V)*.6],["neck",.4+(1-V)*0+V*.3],["head",V*.3]]})),16,h,new I(1,0,0),new I(0,0,1));let M=c("head").add(new I(0,.13,0));xA(b,M,.29,.37,.335,[["head",1]],h,22,14,-Math.PI/2,Math.PI/2,0),xA(b,M.clone().add(new I(0,.07,-.025)),.305,.36,.35,[["head",1]],S,22,7,.15,Math.PI/2,-.38);for(let D of[1,-1])xA(b,M.clone().add(new I(.285*D,-.02,-.02)),.05,.1,.075,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,0);xA(b,M.clone().add(new I(0,-.04,.325)),.055,.085,.06,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,.35);for(let D of["L","R"]){let B=D==="L"?1:-1,k=c("sh"+D),V=c("el"+D),G=c("hd"+D),Z=new I().subVectors(V,k).normalize(),J=new I().subVectors(G,V).normalize(),K=[[-.16,.12],[-.08,.2],[.02,.235],[.25,.222],[.55,.198],[.88,.17],[1.06,.15],[1.12,.145],[1.2,.15],[1.38,.162],[1.62,.148],[1.86,.128],[2.06,.108],[2.16,.1]],he=K.map(([$,ce])=>{let re=$<=1.12?k.clone().addScaledVector(Z,$):V.clone().addScaledVector(J,$-1.12),we=.45*(1-gi(-.16,.22,$)),_e=gi(.95,1.3,$),de=.45*gi(1.98,2.18,$);return{c:re,a:ce*($<.3?1.08:1),b:ce*($>1.25?.86:1),w:[["spine",we],["sh"+D,(1-we)*(1-_e)],["el"+D,_e*(1-de)],["hd"+D,de]]}});if(i.sleeve){let $=he.findIndex((ce,re)=>K[re][0]>=.5);tn(b,he.slice(0,$+1).map(ce=>Object.assign({},ce,{a:ce.a*1.13,b:ce.b*1.13})),16,f),tn(b,he.slice($),16,h)}else tn(b,he,16,h);let me=[[0,.095,.065],[.12,.12,.062],[.3,.128,.058],[.44,.112,.05],[.53,.07,.04]],Oe=new I(0,0,1);tn(b,me.map(([$,ce,re])=>({c:G.clone().addScaledVector(J,$).addScaledVector(Oe,.015),a:re,b:ce,w:[["hd"+D,1]]})),12,h,new I(1,0,0).applyAxisAngle(new I(0,0,1),Su*B),new I(0,0,-1));let j=G.clone().addScaledVector(J,.1).add(new I(-.05*B,0,.09)),ne=new I(-.25*B,-1,.55).normalize();tn(b,[[0,.042],[.12,.045],[.24,.035]].map(([$,ce])=>({c:j.clone().addScaledVector(ne,$),a:ce,b:ce,w:[["hd"+D,1]]})),8,h)}for(let D of["L","R"]){let B=D==="L"?1:-1,k=c("hp"+D),V=c("kn"+D),G=c("an"+D),Z=new I().subVectors(V,k).normalize(),J=new I().subVectors(G,V).normalize(),K=_e=>_e<=1.55?k.clone().addScaledVector(Z,_e):V.clone().addScaledVector(J,_e-1.55),he=_e=>{let de=.5*(1-gi(-.2,.3,_e)),xe=gi(1.4,1.72,_e),tt=.5*gi(2.8,3,_e);return[["pelvis",de],["hp"+D,(1-de)*(1-xe)],["kn"+D,xe*(1-tt)],["an"+D,tt]]};tn(b,[[-.2,.2],[-.08,.29],[.1,.305],[.45,.29],[.9,.255],[1.3,.2],[1.5,.178],[1.58,.175],[1.72,.18],[1.95,.195],[2.15,.19],[2.3,.17]].map(([_e,de])=>({c:K(_e).add(new I(0,0,_e>1.7&&_e<2.4?-.025:0)),a:de*(v?1.12:1),b:de*(_e<1.4?1.06:1)*(v?1.12:1),w:he(_e)})),16,v||h),tn(b,[[2.28,.172],[2.5,.15],[2.72,.125],[2.9,.118],[3.02,.11]].map(([_e,de])=>({c:K(_e),a:de,b:de,w:he(_e)})),14,m);let j=new I(0,0,1),ne=new I(G.x,0,G.z),$=[[-.2,.15,.2,.36],[-.12,.19,.21,.46],[.05,.2,.2,.44],[.25,.2,.15,.3],[.45,.19,.11,.22],[.6,.15,.085,.16],[.68,.08,.06,.11]],ce=[["an"+D,1]];tn(b,$.map(([_e,de,xe,tt])=>({c:ne.clone().addScaledVector(j,_e).add(new I(0,tt*.5+.045,0)),a:de,b:tt*.5,w:ce})),14,p,new I(1,0,0),new I(0,-1,0)),tn(b,$.map(([_e,de])=>({c:ne.clone().addScaledVector(j,_e).add(new I(0,.03,0)),a:de*1.03,b:.03,w:ce})),14,P,new I(1,0,0),new I(0,-1,0));let re=[[-.18,.37],[.1,.375],[.5,.36],[.95,.345],[1.18,.34]],we=_e=>[["pelvis",.5*(1-gi(-.18,.45,_e))],["hp"+D,1-.5*(1-gi(-.18,.45,_e))]];v||(tn(b,re.map(([_e,de])=>({c:K(_e).add(new I(.02*B,0,0)),a:de,b:de*1.05,w:we(_e)})),18,x),tn(b,[[1.17,.343],[1.26,.338]].map(([_e,de])=>({c:K(_e).add(new I(.02*B,0,0)),a:de,b:de*1.05,w:we(_e)})),18,d))}tn(b,[[2.98,.66,.47],[3.2,.665,.475],[3.45,.635,.44],[3.55,.6,.41]].map(([D,B,k])=>({c:new I(0,D,0),a:B,b:k,w:[["pelvis",1]]})),28,x,new I(1,0,0),new I(0,0,1)),tn(b,[[3.54,.606,.416],[3.62,.585,.4]].map(([D,B,k])=>({c:new I(0,D,0),a:B,b:k,w:[["pelvis",.7],["spine",.3]]})),28,d,new I(1,0,0),new I(0,0,1));let L=new vt;L.setAttribute("position",new qe(b.pos,3)),L.setAttribute("color",new qe(b.col,3)),L.setAttribute("skinIndex",new Ei(b.si,4)),L.setAttribute("skinWeight",new qe(b.sw,4)),L.setIndex(b.idx),L.computeVertexNormals();let C=new mt({vertexColors:!0,roughness:.62,metalness:0}),O=new wr(L,C);O.castShadow=!0,O.frustumCulled=!1,e.add(O);let H=Tu.map(D=>t[D]);if(O.bind(new Sr(H),new Qe),i.num!==void 0&&i.num!==""){let D=new mt({map:Eu(String(i.num),i.numFill||"#fff",i.numEdge||"#111",128,128,String(i.num).length>1?86:100),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),B=new qt(.56,.56),k=new Ne(B,D);k.position.set(0,1.02,.425),k.rotation.x=-.06,r.add(k);let V=new Ne(new qt(.66,.66),D);if(V.position.set(0,1,-.415),V.rotation.y=Math.PI,V.rotation.x=.05,r.add(V),i.name){let G=new mt({map:Eu(String(i.name).toUpperCase(),i.numFill||"#fff",null,256,64,44,800),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),Z=new Ne(new qt(.74,.185),G);Z.position.set(0,1.42,-.405),Z.rotation.y=Math.PI,Z.rotation.x=.1,r.add(Z)}}return i.scale&&e.scale.setScalar(i.scale),{root:e,pelvis:s,spine:r,neck:a,head:o,arms:A,legs:l,yaw:0,mats:{body:C},body:O}}var $r={fps:30,bones:["pelvis","spine","neck","head","shL","elL","shR","elR","hpL","knL","anL","hpR","knR","anR"],src:"CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), BVH: cgspeed",clips:{dribble:{n:64,loop:!0,speed:4.27,ev:{drib:[[.1,1,.467],[.967,1,1.333],[1.867,1,2.1]]},desc:"kozio\u0142 w marszu do przodu",file:"006/06_02",p:"TwAEDe3+SAD0DB7/QADgDE//OQDGDIz/KgDADM//HADHDA4ACgDMDDsA7v/bDFsA3f/sDGYA0P/5DGgAwv8HDWAAuf8GDU4Arf/8DD0Apf/1DCsAnv/0DB0Amv/zDBEAnv/2DBQAo//tDA4Arf/dDA8Avf/SDB4A1f/RDDMA7f/TDEMAAwDaDE8AEgDoDE8AIgD6DFAALwAJDUkAOwANDUMAQwAHDTcARgACDSkARgACDSEAQAABDR0ANQAADR0AIgD4DCMADgDmDC0A9v/SDEUA2f/WDGIAw//eDHYAsv/tDIYAo//9DIMAoP8XDYIApf8uDX8Ar/8zDXQAu/8vDWEAyP8sDVYA1/8lDUQA6/8YDS4AAwAQDSUAGAAEDRsANQD1DBoAUQDjDB8AbwDfDDoAhQDcDE4AmwDgDF4ArgDvDGwArQACDXEAowATDW8AjAAZDXYAaQAaDX4ANgAQDZAA/P8QDa0A2/8ODXAA0v8GDUAA3f/xDBUA/f/QDPH/",q:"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"},cross:{n:81,loop:!0,speed:3.75,ev:{drib:[[.533,1,.8],[1.133,0,1.433],[1.8,1,2.1],[2.433,1,2.667]]},desc:"nisko, szybko, zmiany r\u0119ki (crossover)",file:"006/06_13",p:"0f+zC43+8v+vC/f+//+1C0z/FAC9C5T/JQDGC8P/NwDNC+D/TwDeC/L/XQDkC/n/YADuC///VAAKDAkAQgBFDBcAKQB3DC8ADgCLDFQA8v+ZDHoA3/+BDJ8Azf80DLgAxv/wC7IAyv/AC54A0f+bC4AA5P98C2cA8v9sC1IAAgBxC1IAFQB5C1sANAB8C30AYwBnC6IAigBWC8EAogBhC9gApgBwC9UAowCKC8sAlgC1C70AggDcC60AXwD8C6AAMgAWDKYABgAeDLQA0v8GDM0AoP/MC/EAZP9tCxgBNf8RCyQBG//VChgBD/+1CvcACv+mCrwADP+yCogAD//JClQAE//iCjAALP/9CigAUP8OCy0Aff8UC0kAsP8SC3IA1v8GC4wA+v8DC6MAIAAPC5oAPAAyC3oAWABmC1QAaQCYCzAAVQC/CwIAMADxC9f/BQAoDLP/3f9ZDJ7/sv92DIb/kP99DIb/c/9oDIT/Yv89DIn/Xf8QDJT/X//yC6f/XP/eC7j/X//UC8P/f//PC8j/uf/ZC8//CADkC9b/WQADDN3/jwAgDOX/mAA8DOL/kABnDOT/hACBDOD/fgB7DNv/hABfDN7/kgAUDN7/eACwC5n/WwBuC2v/PABlC2P/JwCJC33/",q:"oSIR/EH0mXrYFyQLEwQyfZ70AACeBV1/PAwAAAoGRH/L03Tz5QzEdp6cAAAAAKlQD+378FL9qn02uwAAAADxa9St//SFEe5fMioAAAAA13hYAgAAAAD6f0Pldv3gDkJ89S0AAAAAdnfP4gAAAACffFIkTgA4+H160Rd0B4wBiH2/8gAADAU1f7gLAACSBkp/hNG+6rwIBnUNpAAAAAAKWXXpKPNW/lR92LoAAAAAtWsdrAr7xQgmYJYuAAAAADh3awcAAAAAyH/15Zf+qgrbfMowAAAAAFV2b+oAAAAAK379J/wES/lNeQAXUwWnAcp9su8AADcF2X4VCgAALgdlfy/OF+MnBiRyHLEAAAAAy2SO5J7z2QBnfJC7AAAAACpsMKh8AG4BHV1sNAAAAADFdJsHAAAAAMV/MOH0AK4KxXvCNgAAAACxc1b5AAAAANN/WyvGCEn6+XdqFvAC2gPtfd3sAADiA39+gAkAAO0GdH+Jx4LdRAR8bZHDAAAAANVwP95E9LkA53rpvwAAAADMbkin8v3L/TZctjcAAAAAPXNhAQAAAAD9f3XZ+P7qCaZ5Jz8AAAAAVW9RBwAAAADJf7ItHQhO+zJ3ahZWA7gD63226gAABQMtfkQJAAASB3d/ecM627MDjWrD0QAAAABad1rV2/IUAvJ338oAAAAAc3T9pqv8U/3gW2E7AAAAAGNx1vsAAAAA7n9Q0Bv89QhhdmFIAAAAAJFptgcAAAAAw3/FL9QFcfyNdlQW5QTuAuh9COkAAHAC5X3cCAAARQaJfx3DiNpIBBVqz9cAAAAAhnmSzIjs0wVvc2PYAAAAALZ5FKfB/Hv9+VvxPgAAAABzbxb2AAAAAJ1/UcZv+D8ItnECUAAAAADpY0z+AAAAAPx/HzH6A6b/IXYnFogE6QH4ffXnAAA5AbZ9tAkAABIFh3+OxDvhOwEYbTrZAAAAAPt5lMip5rkHS3A63gAAAAB2e7Kom/zS+mVdZ0AAAAAAnW5K8gAAAABCf8672PTjBKFrsFQAAAAA+l/X9wAAAAC8f0MxQALCAhV2iRYXA4UC732W5wAAm/+lfX0JAACxAp5/xMff6T//1HDA1wAAAACBefzHf+MzBlRvXd0AAAAAOXuXq1X9IPjcX6FBAAAAAORt2O8AAAAA+X4aszL0pwGgZZBWAAAAAEleB+4AAAAAun6xMa4BCAXWdSsWTwGDAwJ+gOcAAJL+n31jCAAAXQKzf0PNPu8LAU50RdMAAAAA7XeJyPDh7ANNb1rYAAAAALN5Wq7Z/Ov1AWLeQgAAAAAkbUbuAAAAAMN+KKvO9Yj+SF8bVQAAAACaX5rqAAAAADJ+0zAjAKoGInY4Fl//RwT6fVHnAADV/pd9MwkAAA0Cpn9S1Bb1AgTAd7rPAAAAAIt2rMtu4OcBcnDe0QAAAABld86yAf3p9HNl9UIAAAAAFm2A7gAAAADLftmmwfqs+5dbsE8AAAAAKmTZ6AAAAADjfUsvaf5hB7N2DRZz/WYF8X1t6AAA6P7NfdsIAAC3Aa5/UN13+jIH33pezQAAAACOdaDQZt8HAFlyZMkAAAAAw3OvuWP87fRQakdAAAAAALBu/PAAAAAAHX/spZ7+c/mwWpNFAAAAAHBrI+4AAAAAvn67LVn9gwdIdxQWLvxzBtt9UugAACT/yX2oCAAALwGzf1DmaP+PCQZ9vcwAAAAASHVn1m/eRf5KdN+/AAAAAMZufcD6+3D1jW6+PQAAAAAfcAT1AAAAAIZ/U6aZ/574B1t0OQAAAABhcj77AAAAAOh/Syta/XgHMXhgFnz6oQa7fTTpAAAoAPN9eQgAAIYAt38w7gcGaAsYfoPOAAAAAAt2f9yn3Lb9w3UuuAAAAADzaQDHvPs99htytTwAAAAAr3B0/AAAAADyf6Oo8vxY+UJdyy8AAAAAvXZWAQAAAAD9f2cpKf4wB+N46hVB+tgGyn1Z6gAANwAnflgIAABIALl/t/T0C+wMR35v0QAAAAA5d/DilNYb/o51DbAAAAAA9WNDyuj7FfjTc6w+AAAAAJpvdwgAAAAAt3+Sqmj6r/oAX6UqAAAAAK94WQIAAAAA+X/cJ1v/pAdkeUUVg/mEBuJ9OuoAAML/IX7CCAAAXwCyf1P6mxJGDrR9ttMAAAAAF3gn6lTU/vxHdmmmAAAAAGtbocks/DH5nHMARQAAAADOazgVAAAAADp+vat09sj7yF8rLAAAAAAieHcIAAAAALd/hCRjAFAHdXrFFn75cQaffZbpAAAx/wR+kQkAAPkAon8A/4IZ0w9sfK3UAAAAAHF4xu9b1yj7L3i0mwAAAACFT9jHuv0X++RyxU4AAAAA5GSMEAAAAADsfrOu0fD5/aph+zMAAAAA93ShAQAAAAD8f38jsADfBOF6jRfZ+tMHdn3U6AAAEv/hfakIAAAJAbN/xAE3IWoQgXoL1QAAAACSeP/tTNKV+x12zJkAAAAADk1Qwav/sv+Yb0VXAAAAAKJdxgUAAAAA3n93rynxEQFeYqk7AAAAAD5x9fcAAAAAvn9CJJv/2QG9evcXR/21CGd9I+cAAHf/j30pCAAABAG7fyoDRieiEKR4TdQAAAAATniE6ErRF/3LdKuXAAAAACZK0LgDAcEEQ2plWwAAAACdWQ39AAAAAPZ/Gq+w85oEUGK3QgAAAAA8bVHwAAAAAAh/aiUpAcQBY3rrF3z9vQd6fc/mAAAcAH59ZgYAAJP/1n8ZAkkprxD8d7bUAAAAAHR4QOFc1bb+snQqlgAAAAD8Rw6wXf/KBNhjzVoAAAAAN1oA+AAAAAC/fwavSPRCBFdiYkcAAAAAPmr96QAAAAAXfn8l5QHOAF16Axhv/9oHen245wAA5v6rfREHAAAeAcx/CP/OKKEPTXjc1gAAAAA0ebHa09siAPl0ZZgAAAAAKUtcqsL9dgXxXh5WAAAAALJex/MAAAAAaX80sT/zJgXtY1tKAAAAAC9oieMAAAAAynxYJsT/hv8eekkXPQSaBp59duYAAAj/a33ECgAAz/+LfwX8dCaoDUF5b9QAAAAAWnhl1UDjlwA4dYqhAAAAAF9WGqd5/ccIoluJTAAAAACYZlnyAAAAAER/8bMS9OsH8mUqSwAAAACaZ9zfAAAAAOV7yCMI/pD+3noPGMgH/ARgfcDpAABv/gp+6gkAALsBmn9c/PshpQvMevLMAAAAAF916M8c6k7/lHRCtAAAAAAuZ/mp4/rDDMZd+D0AAAAA/2+J9gAAAAClf1W7ovNECehqF0oAAAAAX2gL2wAAAACLeigivPsY/T97shejC/oCNn3i6gAA1P49fnsLAAAmA3F/XPz9G+YJdHznwwAAAAADcZfIaO6p/QJy48wAAAAAWXWurgj3HxOQYCUuAAAAAGN3FPoAAAAA3H8Lw8DzPwtQb8pHAAAAAPhpl9cAAAAAc3lOH1L7Z/z4e6gXNw58Afp8UuwAAMz/eX5mDQAAHANBfyD7GhQQCA5+Y7wAAAAArmxoxsLxT/pGcfHdAAAAAGJ7rLSZ8rwWEGRyJAAAAACzepz5AAAAANZ/qsuJ8CMLPnPDRgAAAACoasHXAAAAAIF50Bys+5r6hXz/FkQPMgH7fCLuAAAOAb1+1g4AAAkEEn/S+C8MhAYMf3a2AAAAAMNoYMkb8nz71HKE4wAAAADJfPy1BPUQF0FlEycAAAAA43kPBQAAAADlfwvQVeuBCmN0+EsAAAAABGcQ3wAAAACwe9AbG/4L+9N8hhYbDdf+T32t7gAAzALKfgkPAAB4Bf5+lvQ8BOAFSH9hsQAAAAABZe3PcvOF/e911NwAAAAAEnuMs/f48hN0ZLAwAAAAAGB2KQQAAAAA7n8FzsjmmAX4cqRUAAAAAARgA/EAAAAAHn9ZGh//GvwxfekWugu+/Fd9b+8AADgD4X4vEAAA3QXVfqHupfsKBph+Oq8AAAAASmO31hj34fzJeDrTAAAAAOl3Q7QS/l4RsWVTNwAAAABsc43/AAAAAP9/68ng5JAAy3BAWwAAAADCWW0AAAAAAP9/UBm9/xv8aH02F8wJhPxyfbzvAAAyA+t+aREAABgGqX645sb1twbgfCGxAAAAAM9kgdz++V38xnp6ywAAAAC5dAC2av7+EAlnKDsAAAAAgXFD+wAAAADpf+HFDeVk/sxu5F4AAAAA51V5+gAAAADgf2IalQAX/C99EhYeBnj84n127gAAvQO8fi4SAABnBol+6+Bm9NMHYHvFsAAAAACHZHngMf3d+/R72cUAAAAABnJot977PRHrZ988AAAAAJhwY/cAAAAAtX8Wv/3mlv1qa/peAAAAAM5V2/YAAAAAq38CGm4A8v1PfRIWNQId+/d9A+8AACcEzH5eEAAAYQbJfqTdHffTCKl6Aq4AAAAASWIs5Ib/rfvcfBzCAAAAAApwjrsO+xwQ12phPAAAAADccLP0AAAAAH9/Rbr368b6UWkcWwAAAADnWSP0AAAAAHJ/GBofAHz+TH2zFe7+IPsLfuXuAADIBMJ+oRAAAEwFzX4V3MP7/wpKerCoAAAAAJddu+eZAKr7mX2qvgAAAAARbuO+pPvjEM9sozsAAAAAQXEQ8wAAAABXf1a3zvE2+TBoe1MAAAAAB2G58gAAAABOf4oZkP+E/mp95RUG/V78Bn557gAArgS0fpUQAADJBNR+ItzKAiEMPHrzogAAAADjVz3rRACN+i9+IrsAAAAA5Gsnwlz8iRJ1bpc7AAAAAEdxB/UAAAAAhn8It134PfeEaBdIAAAAAMRp+PEAAAAAOX8iF3r+xP7gfc0WcvxW/d99CPAAAKkE6X7ADwAAHQT1fqng+wm5DtF6bZwAAAAAbFAx8PD9j/nWfvK2AAAAABppy8dF/VkUJnEwOwAAAAB9cVb1AAAAAI1/krqe/zD04GrGOQAAAAA3crX7AAAAAO1/whgw/z7/k33NFED7Mf80fhXvAAAgBM5+ChAAAOkC9H5M3OkPWA4JecKaAAAAAFBOiPRG+mD4IH/QsgAAAAAaZv3IF/5RFZNx2DoAAAAAq3G/9QAAAACWf/y7RQUo7/xqeSsAAAAAY3irDAAAAABefw8XuQAr/+Z94BTW+bcBH35B8AAAbgP6ft0PAABZAQF/ZttvFF0NMnjQmAAAAAC7S1X3wPc99yJ/kbAAAAAAXmSWzKr+7RbycvI6AAAAAJ5xEvUAAAAAh3/jvyYLluoebJAiAAAAAD578hQAAAAARX53FVkDhP8jfp0UtPddAwJ+OfEAACIDGn9JEAAAbwD0fp3bmxS6DTF49pcAAAAAj0om+JL2FPcYfyqvAAAAAD1jfc/o/X8Y3nMVPAAAAAAFcVLwAAAAAAh/VcHZDNrnNGytIgAAAAA2e5sYAAAAAJx9cBSmBVsAOn5LFEn2YAP1fRbxAAByAxR/7hAAADsA337k274RhQ3BeCGZAAAAAClMEPcJ94L4Jn99rQAAAADaYdfQ5vweGgx0+D4AAAAAcG9g7AAAAAB8fta96gX56PZqxC0AAAAAiXfKDQAAAABAf8MUdQbAACJ+fhQW9jEE431k7wAA0gLifn4QAACv/+5+FdxCDfILjXnFnAAAAADYUFDyXfpx+fh+Pq0AAAAApWFy0Bz87Btxc79CAAAAADdthusAAAAAWX6mt1wA1epxZ0Y7AAAAAHJxRwMAAAAA9H++FsoDGP/mfbkUQfmMBvV97OwAAAkCjX4gEQAAYf7Wfm7bcAfjCvN566QAAAAA7Vl16jkAA/n6fbeuAAAAAOBiqM5X/bgfu3GdRgAAAADCapTrAAAAAFt+DLKc/i3vHGTRQgAAAAAsbd7+AAAAAP5/hBnTAlsBY32wFC35cQb3fdbqAAB5ATp+shAAAIz8235H2O0AbAo6eXiyAAAAANhlSOHlBjX3wXt7swAAAACbZtPKR/xjHZlwWEoAAAAAMWi/7QAAAACwfn6t4fss7iFgmEYAAAAAxWry/AAAAAD2f0EdOQDFAJt8nRT0+vYH+X1q6QAAyQH6fXEPAACd+vJ+zdPj+mALeXeFwQAAAAC2b5bWgA079vZ3+LwAAAAACm3cxYv9wR7HbZBNAAAAANJlKPIAAAAAP3+TqTT60vABXWNHAAAAAD1q+vsAAAAA739YIE7+LALQe6oUFvuYB/59L+gAAN4Bv31xDgAAhfj1fsTQDvf+CwR21c0AAAAAwXVAzHISnPY5c1rKAAAAADZ0PMJi/UodL2wNTwAAAACrZP/5AAAAANt/vKav+D3xPlpQRwAAAABKalv8AAAAAPJ/xSPj/BcD0Xo5FKz7dAcYfnTmAAB3AWp9lA0AAE33+n4E0Gj4VAkNdjfUAAAAAEZ4g8OYFfP2WG5w2AAAAAC6eYq+Q/yWHCVqtU8AAAAAJmTs/AAAAAD2f4ekE/iS8QFY5kUAAAAAOmt7/QAAAAD5f+YlRPzbAyN6/RMW/eQGNH495gAA5gBgfUIMAAAv9gd/a9LN+lcGU3f70gAAAADRdzK/vRRV9xBsgN8AAAAAzXswvPP6WRyraKtPAAAAAC5k3AAAAAAA/n+mozL4TvEMV8FEAAAAAPZr7f0AAAAA+3/wJaL8YAUUet4UXv2zBCt+4eUAAJ0BS30vDAAAEfXyfsLW/fx3BQJ5Tc0AAAAAh3UOwP8RCfgebQPaAAAAADt68bvG+Hoa32gYTwAAAACiZHcDAAAAAPN/faTt91vvj1cAQwAAAAAPbcT+AAAAAP1/eCWt/UYES3qnFfAAhwUHfvvlAACc/1N9lAwAAFr2A3/M20X8yQSfelLHAAAAAMNyocPFDovzM29LzgAAAADzdUq7y/eiGxJoB08AAAAAr2QYBQAAAADlf8Glh/dR79FYz0EAAAAAyW3I/wAAAAD/f3EkT/8pA6h67hVuAgoG8H1I5gAAfv5gfYANAAAN9/h+COLG/PYFQXzCwgAAAABlcMLI5ge884lyob8AAAAAom52u+T3fBz3Z7xOAAAAAOpk5wEAAAAA+39hp9f2ye5GWiFBAAAAADBuZwAAAAAA/38hI/8AOQESe78VgQObB9t9zeYAAKj8cn3oDQAAHPj+fgHpuP9KBsF9zb0AAAAAjG0dzbcAePTgdNmwAAAAAJdkB7zg+MQdDGgTTgAAAABtZU7+AAAAAPx/g6n+9c3uO1xEQAAAAACxbsr/AAAAAP9/kiC/AZv/xXveFZoC/gfVfdnoAADz/Nl9Vg0AAEj3AH/A734FhQeefh+7AAAAAOJreM/I/evzzXXtpwAAAADgXBS9SfudHehopU0AAAAAwmUk/QAAAAD3f2WsiPZp7tZeRT8AAAAARG+R/wAAAAD/f1AdbQJ7/pB8QBauACMIyH2p6wAAK/5bfsQLAAA99QB/LvXPChcJwX7muwAAAABgbPjMLv0o8Wh0Z6QAAAAAZ1lxv6v9tBv4akVNAAAAAApmu/cAAAAAu3+rsNL3Hu1RYiA9AAAAAHVw3P8AAAAA/398G/MBMv77fCAWlgDBB9R9FOwAAPX9a35uDQAAYPTCfj/5zA3+Ca1+ObwAAAAAlGwOxsv7qe65cOejAAAAAONYpcGS/pwYB23FTAAAAABrZiDtAAAAAJl+2rSS+g7rVGVZOAAAAADtcmgCAAAAAPl/8RpVAAH/IH2VFQ8C7Qb1fSLsAAC+/W1+iA8AAL3yW36R+W0OEgqefsi/AAAAALhuqL0C+yLrVmuUpgAAAACUW7XD8/0aFBVvqUkAAAAArWij5AAAAAAJfWK5Xv8f6AxoHjAAAAAAnHYJBwAAAADNf30aUf3kADF9fBX/BFoF+H0+7QAAifyRfrsPAABK82N+YPnMDKoJ0X57xAAAAABRcfi2EPtL5w1mBKsAAAAAtl8Zxlb+iw41cYBFAAAAAHxr7+AAAAAAK3wAvm8GKeThaYgmAAAAAA96ww0AAAAAQX/xGmD76QEHfcwUTQesBP99tu0AAKH8o35LEAAA8/EtftP5DglWCht/aMcAAAAAznKZswD9YOJIYmKwAAAAADhkE8b5/+EJtnGOQgAAAABVbf/gAAAAAC98x75KBeXjW2qhIwAAAADwevEKAAAAAId/cRwn+vYAqHxuFEsJPwXnfdPsAABT/H9+5hAAAAvzNn55+f8FLQszf2vIAAAAAExzd7KhACreDWAptQAAAADWZ83C+P/YCfxvmUEAAAAA6W2t5AAAAAAMfQi7JgB16XJpZysAAAAAangzAgAAAAD6f7kdBfrkAVd8kRSICckD6n3Q7AAA2vyDfrAQAACX80x+TfnZA2QMKX8xyAAAAAAwc8W00wP33F9hrLYAAAAA6WhgwCwCPQfOboU/AAAAACBvqOkAAAAACH5CtyT6t+2NZ5s3AAAAAEpzLPwAAAAA8H+kHoz7jwIrfMsUAwmJA+19Ku0AAPz7in6VEAAAU/RhfnT4xQJBDCd/occAAAAA6nLBuG0F+N2ZZIW3AAAAAH9pj76SBIIE0G3sPAAAAACRcCDwAAAAAAJ/MLVV83XxDWa0QgAAAAA+ba34AAAAAMl/1B/H/U0D6XvMFMIIeAPyfTPtAAAE+4N+ihAAAHP1fH7o9ikCOgspfzvHAAAAALhyFL69BePfwWjmuQAAAAAYa6e8MAaCAqRsPzoAAAAA+nH2+AAAAADNf3m0Qe1q9PZktUoAAAAA7mds9wAAAAC1f64hPADMAnR7dBRTCZME7H2D7AAAfvlWfmQQAACZ+Lp+t/XaAbAJM39mxQAAAADLcanCkgSg4lZsh8AAAAAAJm90uV8FDAOfajI4AAAAAABzWQQAAAAA7H8QtG7plvhCZNxOAAAAANFknvwAAAAA9H8DIhcDXQRHe8YUKQgDBPl9bewAAL75Vn47EAAAvPjBfpj1pgErCE1/ssMAAAAA5nBHxYYBEuf0binKAAAAAB90erivA+gBEWqbNgAAAADEc94GAAAAANB/r7WK5p352mReTwAAAABrZDsBAAAAAP1/1SJZAzoEDHtyFBoL9QLUfaHsAACd+mh+AhAAAKn51X589hX/yAhWf0nBAAAAAJRvJ8UY+m7t/G/E1QAAAADUeHq2WQKcBKVoFjoAAAAAD3LB+wAAAADtfw64CeqR/IBn00oAAAAA2Wcq9gAAAACef/YhiANjA1B7ExXMDGEEhn0/7QAACvp5fnUQAADu+cp+qfeS/d4HdX/NvwAAAAC7bqvDIe9H9RpvceEAAAAAS3xctmb/RglHaMc+AAAAAItvvfYAAAAAqX9murPw2PxHagRIAAAAANFpau4AAAAAyH6fIQEEygJoexkVVAyzBYN9hO0AAHn5fH5mEQAAL/qtfgr59/2oBp5/Sr8AAAAAb24sxJ/atQLEapvnAAAAAKZ9A7d6/KoNMmgNQgAAAACjbe32AAAAAK1/Ebpa9HX7eWr+RwAAAADVaR/rAAAAAEh+CSH4BckBgXsUFaoKjweSfdrtAABi+Yh+YREAAOb6tX4N+sP+XAW9fxfAAAAAAOZufcnY0QsGC2rb4wAAAADdfI+4t/liEZVo1UIAAAAAKm2p+gAAAADif1C5QPMM+sZpFUkAAAAAFGkl6gAAAAAefjogFAalArJ7oxXYB/kHqH1q7QAAR/l2fisSAAC0+Yt+VvtgAH4D3X/9wQAAAAD5bwfPJM+aBYxrZ9wAAAAA8np3u7T5LBMzappBAAAAAOhtw/wAAAAA9X/FuGj0VvZFae5JAAAAAHxoausAAAAAVH5tH3IFpQHze8wVggZpCZt9X+0AAP34cH5nEgAA7fh4frL8rAE1Aux/y8QAAAAAe3Fa01LNgAOrbGfVAAAAALN4tr4b+kAWqWt5PwAAAAAnb2X9AAAAAPh/MLnU9Sb1lWk/SQAAAAD4aHHsAAAAAH5+bB9MBFUB/3tpFSEFEQqwfXDtAABD+Gh+HhIAAOr4gn4r/n4CWgH0f5DHAAAAAOJyJNaGysUBe2wdzQAAAABydVLB2PlmF/JsnTwAAAAAvHAo+gAAAADdf2q5G/j98q9pPUcAAAAAV2ry7QAAAAC3frEfeQIsAvh7/BSPA24J3X2G7QAAbfhufqQRAACt9m5+bv+QAh8B93+0ygAAAABfdDLX6ceb/5NrJ8UAAAAAqnFbwhr8/RQfbpg5AAAAAE9yjvQAAAAAfH/9uZD8U+/KactDAAAAAJFsgPAAAAAADn/kH/z/TQPrewEVZAKUCPJ9vewAAHf3QH7BEgAAKvUnfp8ApwH5APt/x8wAAAAATXXv1BHGO/yiaXW+AAAAAPFtb8CTAqMP9m1qOgAAAADkcfjwAAAAABx/Qbrd/6rrYWm1PwAAAAAEb3r1AAAAAJB/dCBA/Q8Dv3vpFHQCQQj8fezsAADH901+ZhEAAFDyEX6bAbkAowH5f8HNAAAAALl1K9EsxHP5zGanuAAAAABEaoi/VQUCDa1tjDkAAAAAVXLO7wAAAAD4fp26vQCx6mxpuDkAAAAAPnLe+QAAAADZfzwgkvv3Acd75hTsAvcH/n287QAAAfhvfsIRAAAm8eN9EwNJARgD6n/rzAAAAABddUvP4sWY9Zdm0LEAAAAAV2VNvzgEzQydbXI4AAAAAOFyZfAAAAAAC3+kuxP/H+xeauA1AAAAABt0+PkAAAAA23/OH4f6bgDce9IUDgMdBw5+gu4AAAD4i36HEgAAqPC3fSwDHwZdBLx/pc0AAAAArXUzzwPKXvJpaFerAAAAAABg9L1RBTENtmzBOAAAAAC6ch30AAAAAHF/nbzx/jrvhGvsNwAAAAAic4b1AAAAAJF/rB63/Lr/OXwIFW0B0gUdfgjwAADD+Mp+NhIAAAbvjX3gAyoJogZwf2PMAAAAACF1J9HezmjwYmtApQAAAABEWmu83gS0DNlrlzgAAAAAznJi/AAAAADyf4G/Svwj8X5tlzwAAAAAv3D08gAAAABUfwEew/9C/WZ86hR7AeoFIX4E8QAASfnwfoESAACJ75R9NAI2DO0HJX8gzAAAAAADdU3VlNRT7i9vZaAAAAAAGlU5udYD8A6Hado4AAAAAK1yVwcAAAAAyX8Ow134VPSwbzRBAAAAACVuTvUAAAAAjH+CHMsBRvqjfBcV6wIUBhF+YPIAAAf6IX8sEgAApfDEfeYBlg0jCe5+NMoAAAAAJHSU153cwOtmcuqfAAAAAJBUm7f/ANMS3GcmOQAAAACIclEIAAAAALp/5sc39Sf3M3K/RAAAAAD4a8z5AAAAANl/7xkhAv73EX1cFb4FxAXwffzzAACZ+lF/6BIAAP3vk338AgsOvQjjfsrIAAAAAHpzHdqf5Q/qWXW0ogAAAAChVwe5XP4mF/VnzTgAAAAAtHJwBwAAAADIf7/Ol/Kk+CV1zEYAAAAAomrw+wAAAADvfzIXLABC95N9NBWJCUsD033x9AAAIvttf58TAAAY8Ht9KQUMD9UHw344xwAAAAC2csbcTe6/7D54kqcAAAAAilx/u8r+qRrHaOw3AAAAACJz/woAAAAAhn9o1KjwbPcNd6ZIAAAAAGFp4f0AAAAA+3+0FsL/vvagfa8VbgzDAYV9fPYAADb+oX81EgAA+/MffmT89gkzCEt/ub4AAAAAGW525NPyf/Xbe6SvAAAAAKFjVLh//38YLmf7NwAAAAAbc04EAAAAAOx/jN117/v49HlaRAAAAAA4bNX1AAAAAJd/Lxk2AD33MH0RFi0OlQBHfcj1AAC4/5Z/pBAAACL5uX4e8Yz+mQfkfny5AAAAANJqLudI9Zr7CH3RtwAAAACzaaGyNwFQExxkTTkAAAAAdHK6BAAAAADpf5Hi6vHw+7N78j8AAAAA4W5W8AAAAAAJf0IezwO3+Bl8nxbCC18Abn1e8wAADgFef0QOAADr/S5/FOPw8dQFwXuYuwAAAAAvbEjl/faA/9p8Yb8AAAAAfW6nrVYAogppYdQ5AAAAADByLQUAAAAA5H9r4tj22P8xfHs+AAAAALZvZ/MAAAAAYH+CJSgHuvkCepoWvgeZArh9c+8AAL0B6X7ZCwAACwJufx/SkOURBHV0osUAAAAA6nE73w73iwBoe5DEAAAAAFxxK6q4/TkD315mOQAAAABocngBAAAAAP1/X9uD+0AFc3rMQQAAAADKbX//AAAAAP9/"},walk:{n:66,loop:!0,speed:3.26,ev:{},desc:"marsz",file:"006/06_01",p:"8f8xDSL//v85DWD/BAA8DZH/DQA4Db3/FAAwDd7/GQAkDfX/HQAbDQcAHgAaDRIAHQAhDRUAGwAmDRYAFgAyDRUADwAxDRcACwAoDRMAAwAaDSMA9/8rDTgA9P87DVYA7v9IDWIA6v9XDW4A5f9eDWsA4f9lDWYA3v9kDWAA3v9eDVMA3/9RDUUA4v9CDTgA4/81DSkA5/8xDR4A6/8tDRQA8P8oDQwA9v8pDQ0AAQAqDRIACQAgDRQAEwANDR4AHwAUDTsAJgAcDVMAKwAdDWAANQAoDW0APAAvDW4APwAxDWsANwAvDWEALgArDVoAIwAkDVMAEwAbDUAAAgAYDTYA9/8VDSsA7v8aDR4A6/8iDR0A4P8hDRoA0/8WDRUAyf8IDREAw//4DBQAuf8HDSkAuv8XDUIAvP8lDVEAvv80DV0Au/9ADWQAvP9GDWQAxf9IDV4A0f9HDVQA4P9FDVEA8/9ADVUABwAzDVwAIAAmDW0AIgAmDUMAIgAqDSYAHgAyDRIAGwA0DQAA",q:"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"},run:{n:22,loop:!0,speed:13.14,ev:{},desc:"bieg bez pi\u0142ki",file:"102/102_10",p:"cAARDdT7QgAwDe38IgAODdb9BwDODIH+6f+UDPT+3f+HDGj/0v+dDOn/x//cDHkAyP8jDecAyf9dDSsBwv9zDUsBv/9MDU8Bv/8IDUYBu//MDBYByf/dDAwB0v8HDTEB4P9GDZ4B5v9yDTMCAABuDXgBEABtDf8AEAA+DYwAAgDjDOr/",q:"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"},jumpShot:{n:70,loop:!1,speed:3.05,ev:{release:1.367,peak:1.333,dip:.933},desc:"rzut z wyskoku",file:"124/124_05",p:"7//UDAgA1//SDAwAxf/QDAwAu//MDAcAtP/GDP3/r/+/DOz/q/+3DNP/qP+tDLf/qP+dDJv/rP+JDIL/sf9wDHH/qf9XDGf/nP89DGH/k/8jDF7/kf8LDF7/mv/8C2P/rf/3C2//x//+C4H/6v8SDJH/HwAvDKD/WgBEDKz/iQBCDLH/swAqDLP/4QADDL3/EAHUC9T/MgGdC/n/QAFVCygALQEIC10ACAHbCpAA4gD6CsIAwABtC/AApAAvDBcBiwArDTUBewArDkgBbwADDz0BZgC4DxsBWwBMEAkBSAC8EAIBNAALEfoAHwA8Ee8ABwBPEeQA8P9EEdcA3/8XEcoA0//FEL0Ay/9PEK4AxP+2D6AAvv/7DpEAuf8fDn8AtP8tDV4Aov9ZDDIAlf/RCw0Anv+WC/P/sP+XC+n/wP/LC/P/zf8BDAEA1/8rDAkA3v9GDAYA4P9VDP3/3f9hDPP/2v9sDOj/1v98DOP/0v+QDOL/0f+nDOX/0/+/DOv/1f/VDPH/1//lDPb/2P/xDPv/2f/4DPz/2//8DPr/3/8ADfT/",q:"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"},layup:{n:76,loop:!1,speed:8.76,ev:{release:1.533,peak:1.533,dip:1.033},desc:"lay-up",file:"124/124_06",p:"7/9EDDv/IAAqDEn/UgAQDFL/gADwC1j/mgDLC17/kQCmC2H/YwCAC2P/FABZC2b/s/8xC3D/Uv8LC4b/D//qCqb/9P7fCsj//v7gCuj/HP/lCgYAR//qChYAev/qChcArf/kCgUA3P/UCuL/CgC8Crb/QgCgCor/kACZCnX/+AC4CpD/dQHkCt7/+AEOC1MAZgI2C9sAqgJIC1sBwQJIC8gBrwIeCyICZgLbCmQC6wGXCokCYQFsCqYCzwBfCsQCKwBoCuYCrP/WCuwCTv+pC9sC//7GDLYCuP77DX8Ch/4hDwcCbf4qEGUBZ/4aEe8AbP4DEq0AbP7REo8Aaf57E5oAZ/4FFLgAZf5rFMsAYf6qFMgAXP7AFKkAWf6rFGMAYf5sFPf/e/4FFHX/pP54E+7+z/7LEpb+5v7/EZv+5v4TEeH+0/4JEDr/tv7dDn//mP6JDZj/ff47DHL/ef5PCyP/pv6zCsP+A/9+Cnz+Zv+KCkj+uP/ECjD+8v8aCzL+GgBzC0b+NgC8C2b+RQD5C43+RQAqDLH+MABNDOH+KwBkDAn/XQBrDBH/qABiDAP//ABKDOX+XgEmDLz+ygEFDI/+LgL1C2j+",q:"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"},slide:{n:35,loop:!0,speed:7.61,ev:{},desc:"krok obronny w bok",file:"102/102_27",p:"EAFsCxYAAgEaC9n/9ADUCrb/6gCgCrb/3wB0Csr/1gBbCuP/zwBlCvb/xgCEChQArgDBCi8AgAAaCzwAPQBkCygA6P+nC///n//fC9L/a//xC6r/Sv/oC5b/P//RC4n/WP+dC4f/kf82C5r/yv/wCrT/6P+vCtL/CgBlCuL/FwBNCuz/FgA+Cvr/+/9nCg4AvP+mCicAeP/xCisAQP85Cx8AA/99CxcA0P6jCxwAkf6nCycAU/6RCzkAp/57C0oAD/8/CzUAef8DCxIAEADECu3/",q:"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"},spin:{n:44,loop:!1,speed:8.9,ev:{},desc:"piruet z pi\u0142k\u0105",file:"102/102_11",p:"vfvkDKf+PvzKDJz++/zrDL/+l/0YDRH/Jf5ODYz/wf6pDSkAXv/xDcsAAgAXDnoBrAAgDh0ChAEEDqQCdQLeDfYC6wObDZMD6gSDDXYDfgU3DdcCrQULDdsBhgX9DKYADAXzDGj/WwQIDVX+igNMDYz9mwKTDRL9sAHkDdz85QBDDub8PQCkDh/9uv/cDnX9VP/iDtT9Cf+6Dir+3v54Dn3+xP5HDsn+v/5SDhj/wP52Dmj/yf6lDr7/5P7DDgQA+v6xDi0AG/94Dk4AXf8mDlwAmv8RDnEA0/8DDnMADAAyDo4AQwBhDrsAegCYDhQBtADTDqcBAQH2DlwCVQH9Dh8DtgHbDtYD",q:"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"}}};var Zs=$r.bones.length;function Cu(i,e){let t=atob(i),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let s=new Int16Array(n.buffer),r=new Float32Array(s.length);for(let a=0;a<s.length;a++)r[a]=s[a]/e;return r}var Ln={};for(let[i,e]of Object.entries($r.clips))Ln[i]={name:i,n:e.n,loop:e.loop,speed:e.speed,ev:e.ev,dur:e.n/$r.fps,p:Cu(e.p,1e3),q:Cu(e.q,32767)};var Ru=new jt,Pu=new jt;function ic(){return{q:Array.from({length:Zs},()=>new jt),p:new I(0,3.3,0)}}function Ks(i,e,t){let n=e*$r.fps,s,r,a;i.loop?(n=(n%i.n+i.n)%i.n,s=Math.floor(n),r=(s+1)%i.n,a=n-s):(n=Math.max(0,Math.min(i.n-1,n)),s=Math.floor(n),r=Math.min(i.n-1,s+1),a=n-s);for(let A=0;A<Zs;A++)Ru.fromArray(i.q,(s*Zs+A)*4),Pu.fromArray(i.q,(r*Zs+A)*4),t.q[A].slerpQuaternions(Ru,Pu,a);let o=i.p;return t.p.set(o[s*3]+(o[r*3]-o[s*3])*a,o[s*3+1]+(o[r*3+1]-o[s*3+1])*a,o[s*3+2]+(o[r*3+2]-o[s*3+2])*a),t}function Du(i,e,t){if(t<=0)return i;for(let n=0;n<Zs;n++)i.q[n].slerp(e.q[n],Math.min(1,t));return i.p.lerp(e.p,Math.min(1,t)),i}var Hg=i=>[i.pelvis,i.spine,i.neck,i.head,i.arms.L.sh,i.arms.L.el,i.arms.R.sh,i.arms.R.el,i.legs.L.hp,i.legs.L.kn,i.legs.L.an,i.legs.R.hp,i.legs.R.kn,i.legs.R.an];function Ui(i,e,t){if(t<=0)return;let n=i._mb||(i._mb=Hg(i));for(let s=0;s<Zs;s++)n[s].quaternion.slerp(e.q[s],Math.min(1,t));i.pelvis.position.lerp(e.p,Math.min(1,t))}var is={time:{value:0},cheer:{value:0},home:{value:1}},vA=new Qe,js=new jt,$s=new I,er=new I,Iu=new I(0,1,0),kg=new Be;function Bu(i,e,t,n,s,r,a,o){return js.setFromAxisAngle(new I(1,0,0),s||0),$s.set(r||1,a||1,o||1),er.set(e,t,n),i.applyMatrix4(vA.compose(er,js,$s))}var pn=(i,e,t,n,s,r,a)=>Bu(new _t(i,e,t),n,s,r,a),ea=i=>(i.deleteAttribute("uv"),i),ta=i=>fA(i.map(ea));function Gg(i){if(i===2)return{body:ta([pn(.85,1.4,.55,0,2.3,-.05),pn(.8,.35,1,0,1.62,.4),pn(.7,1.3,.3,0,.9,.95)]),head:ea(new En(.31,6,4)).translate(0,3.3,0)};let e=ea(new bn(.43,.36,1.3,7));Bu(e,0,2.33,-.06,-.07,1,1,.64);let t=ta([pn(.34,.3,1.2,.24,1.66,.42),pn(.34,.3,1.2,-.24,1.66,.42),pn(.3,1.62,.34,.24,.82,1.04),pn(.3,1.62,.34,-.24,.82,1.04)]),n=ea(new En(.3,i?7:8,i?5:6)).translate(0,3.36,0),s={torso:e,legs:t,head:n};return i===0?(s.hair=ea(new En(.315,8,3,0,Math.PI*2,0,Math.PI*.42)).translate(0,3.38,-.03),s.arms=ta([pn(.21,.95,.22,.56,2.45,.02),pn(.21,.95,.22,-.56,2.45,.02),pn(.19,.19,.86,.5,1.98,.4),pn(.19,.19,.86,-.5,1.98,.4)])):s.torso=ta([e,pn(.2,.9,.22,.55,2.45,.02),pn(.2,.9,.22,-.55,2.45,.02)]),s}var Vg=()=>ta([pn(1.5,.22,1.2,0,1.42,-.12),pn(1.5,1.25,.16,0,2.12,-.8)]);function Xg(i,e){let t=new Yi({color:"#ffffff"});return t.onBeforeCompile=n=>{n.uniforms.uTime=is.time,n.uniforms.uCheer=is.cheer,n.uniforms.uHome=is.home,n.uniforms.uSelf={value:e};let s=i==="arms"?`
      float clap = step(fract(aPh.x * 3.7), 0.33);
      float ang = mix(-ch * (2.35 + 0.45 * sin(aPh.x * 17.0)) - ch * 0.3 * sin(uTime * 11.0 + aPh.x * 9.0),
                      -ch * (1.3 + 0.22 * sin(uTime * 17.0 + aPh.x * 23.0)), clap);
      vec3 q = transformed - vec3(0.0, 2.92, 0.0);
      transformed = vec3(0.0, 2.92, 0.0) + vec3(q.x, q.y * cos(ang) - q.z * sin(ang), q.y * sin(ang) + q.z * cos(ang));`:"",r=i==="legs"||i==="seat"?i==="legs"?"transformed.y += ch * 0.42 * step(1.2, transformed.y);":"":"transformed.y += bob + ch * (0.85 + 0.35 * max(0.0, sin(uTime * 9.0 + aPh.x * 6.2831)));";n.vertexShader=`attribute vec2 aPh;
uniform float uTime;
uniform float uCheer;
uniform float uHome;
`+n.vertexShader.replace("#include <begin_vertex>",`
      vec3 transformed = vec3(position);
      float w = aPh.y > 1.5 ? 0.0 : mix(1.0 - aPh.y, aPh.y, uHome) * step(0.18, fract(aPh.x * 7.31)); // 2 = neutralni (stolik s\u0119dziowski)
      float ch = uCheer * w;
      float bob = sin(uTime * 1.6 + aPh.x * 6.2831) * 0.03;
      ${s}
      ${r}`),n.fragmentShader=`uniform float uSelf;
`+n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * uSelf;`)},t}function ss(i,e){let t=new Qt,n=e.self||[.72,.62,.48];for(let s of[0,1,2]){let r=i.filter(l=>l.d===s);if(!r.length)continue;let a=Gg(s),o=r.length,A=new Float32Array(o*2);r.forEach((l,c)=>{A[c*2]=l.ph,A[c*2+1]=l.fan});for(let l in a){let c=a[l];c.setAttribute("aPh",new Ti(A,2));let u=new fi(c,Xg(l==="arms"?"arms":l==="legs"?"legs":"body",n[s]),o);r.forEach((h,f)=>{js.setFromAxisAngle(Iu,h.yaw),er.set(h.x,h.y,h.z),$s.setScalar(h.sc||1),u.setMatrixAt(f,vA.compose(er,js,$s));let d=l==="head"?h.skin:l==="hair"?h.hair:l==="legs"?h.pants:l==="arms"?h.sleeve?h.shirt:h.skin:h.shirt;u.setColorAt(f,kg.set(d).multiplyScalar(h.k)),l==="hair"&&h.bald&&u.setMatrixAt(f,vA.makeScale(0,0,0))}),u.frustumCulled=!1,u.castShadow=!!e.shadow&&s===0,u.receiveShadow=!1,t.add(u)}}if(e.chairs){let s=e.chairs,r=Vg(),a=new Yi({color:e.chairCol||"#1a2030"}),o=new fi(r,a,s.length);s.forEach((A,l)=>{js.setFromAxisAngle(Iu,A.yaw),er.set(A.x,A.y,A.z),$s.set(1,1,1),o.setMatrixAt(l,vA.compose(er,js,$s))}),o.frustumCulled=!1,t.add(o)}return t}function sc(i,e,t){let n=[],o=[[i-t,e-t,0],[-(i-t),e-t,Math.PI/2],[-(i-t),-(e-t),Math.PI],[i-t,-(e-t),Math.PI*1.5]];for(let[A,l,c]of o)for(let u=0;u<=24;u++){let h=c+Math.PI/2*u/24;n.push([47+A+t*Math.cos(h),25+l+t*Math.sin(h),h])}return n.push(n[0]),n}function Wg(i,e,t){let n=[],s=t;for(let r=1;r<i.length;r++){let[a,o]=i[r-1],[A,l]=i[r],c=Math.hypot(A-a,l-o);if(!(c<1e-6)){for(;s<=c;){let u=s/c,h=a+(A-a)*u,f=o+(l-o)*u,d=-(l-o)/c,x=(A-a)/c;d*(47-h)+x*(25-f)<0&&(d=-d,x=-x),n.push({x:h,z:f,nx:d,nz:x}),s+=e}s-=c}}return n}function Qg(i){let e=Math.abs(i.x-47),t=Math.abs(i.z-25);return e<54&&t>30?e%22<1.7:t<32&&e>52?t%22<1.7:(Math.atan2(i.z-25,i.x-47)*60%24+24)%24<1.7}function rc(i,e,t){let n=[],s=[],r=[],{hw:a,hd:o,rad:A,depth:l,y0:c,y1:u,rows:h,sp:f,occ:d,detail:x,k0:m,k1:p}=i,v=l/h,P=(u-c)/h;for(let S=0;S<h;S++){let b=c+S*P,w=S*v,g=sc(a+w+1.15,o+w+1.15,A+w+1.15),M=S/Math.max(1,h-1),L=m+(p-m)*M,C=d[0]+(d[1]-d[0])*M;for(let O of Wg(g,f,S%2*f*.5)){if(Qg(O))continue;let H=Math.atan2(O.nx,O.nz);i.chairs&&S<i.chairs&&s.push({x:O.x,y:b,z:O.z,yaw:H}),!(e()>C)&&n.push(rs(O.x,b,O.z,H+(e()-.5)*.3,S<x[0]?0:S<x[1]?1:2,L,e,t))}r.push([a+w,o+w,A+w,b,b+P,v])}return{seats:n,chairs:s,steps:r}}function rs(i,e,t,n,s,r,a,o){let A=a()<o.awayShare,l=A?o.away[Math.floor(a()*o.away.length)]:a()<.42?o.home[Math.floor(a()*o.home.length)]:o.mix[Math.floor(a()*o.mix.length)];return{x:i,y:e,z:t,yaw:n,d:s,k:r,ph:a(),fan:A?0:1,shirt:l,skin:o.skin[Math.floor(a()*o.skin.length)],hair:o.hair[Math.floor(a()*o.hair.length)],pants:o.pants[Math.floor(a()*o.pants.length)],sleeve:a()<.45,bald:a()<.12}}function ac(i,e){let t=[],n=[];for(let[a,o,A,l,c,u]of i){let h=sc(a,o,A),f=sc(a+u,o+u,A+u),d=Math.min(h.length,f.length),x=t.length/3;for(let m=0;m<d;m++)t.push(h[m][0],l,h[m][1],f[m][0],l,f[m][1],f[m][0],c,f[m][1]);for(let m=0;m<d-1;m++){let p=x+m*3,v=p+3;n.push(p,p+1,v,p+1,v+1,v,p+1,p+2,v+1,p+2,v+2,v+1)}}let s=new vt;s.setAttribute("position",new qe(t,3)),s.setIndex(n),s.computeVertexNormals();let r=new Yi({color:e,side:en});return r.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.35;`)},new Ne(s,r)}function nr(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function qg(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ir(i,e){let t=new Sn(i);return t.colorSpace=Pt,e&&(t.wrapS=ws),t.anisotropy=8,t}function Lu(i,e){let[s,r]=nr(2048,96),a=r.createLinearGradient(0,0,2048,0);a.addColorStop(0,i[0]),a.addColorStop(.5,i[1]),a.addColorStop(1,i[0]),r.fillStyle=a,r.fillRect(0,0,2048,96),r.fillStyle="rgba(0,0,0,0.28)",r.fillRect(0,0,2048,7),r.fillRect(0,89,2048,7),r.font="900 54px Figtree, Arial Black, Arial, sans-serif",r.textBaseline="middle",r.fillStyle="#ffffff";let o=30,A=0;for(;o<2048;){let l=e[A%e.length];r.fillText(l,o,96/2+2),o+=r.measureText(l).width+70,r.fillText("\u2022",o-46,96/2),A++}return ir(s,!0)}function Yg(){let[i,e]=nr(8,64),t=e.createLinearGradient(0,0,0,64);return t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.5,"rgba(255,255,255,1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,8,64),ir(i,!1)}function lc(i,e,t,n){let s=[],o=[[i-t,e-t,0],[-(i-t),e-t,Math.PI/2],[-(i-t),-(e-t),Math.PI],[i-t,-(e-t),Math.PI*1.5]];for(let[A,l,c]of o)for(let u=0;u<=n;u++){let h=c+Math.PI/2*u/n;s.push([47+A+t*Math.cos(h),25+l+t*Math.sin(h)])}return s.push(s[0]),s}function Jg(i,e,t,n,s,r,a){let o=lc(i,e,t,a),A=lc(i+n,e+n,t+n,a),l=[],c=[],u=[],h=0;for(let d=0;d<o.length;d++)if(d&&(h+=Math.hypot(o[d][0]-o[d-1][0],o[d][1]-o[d-1][1])),l.push(o[d][0],s,o[d][1],A[d][0],r,A[d][1]),c.push(h/90,0,h/90,1),d){let x=2*(d-1);u.push(x,x+1,x+2,x+1,x+3,x+2)}let f=new vt;return f.setAttribute("position",new qe(l,3)),f.setAttribute("uv",new qe(c,2)),f.setIndex(u),f}function Zg(i,e){let[s,r]=nr(1024,256);r.fillStyle="#0b0f18",r.fillRect(0,0,1024,256);let a=[...i.home,...i.home,...i.mix,...i.mix];for(let o=0;o<18;o++)for(let A=0;A<120;A++){if(e()<.2)continue;let l=(A+o%2*.5)/120*1024,c=256-(o+.5)/18*256;r.fillStyle=a[Math.floor(e()*a.length)],r.fillRect(l-2.5,c-4,5,7),r.fillStyle=i.skin[Math.floor(e()*i.skin.length)],r.fillRect(l-1.6,c-8,3.2,3.5)}return ir(s,!0)}function oc(i,e,t,n,s,r){let a=lc(i,e,t,r),o=[],A=[],l=[],c=0;for(let h=0;h<a.length;h++)if(h&&(c+=Math.hypot(a[h][0]-a[h-1][0],a[h][1]-a[h-1][1])),o.push(a[h][0],n,a[h][1],a[h][0],s,a[h][1]),A.push(c/60,0,c/60,1),h){let f=2*(h-1);l.push(f,f+2,f+1,f+1,f+2,f+3)}let u=new vt;return u.setAttribute("position",new qe(o,3)),u.setAttribute("uv",new qe(A,2)),u.setIndex(l),u}var xi={tex:{value:null},mat:{value:new Qe},k:{value:0},texel:{value:new Ze(1/512,1/512)}};function Kg(i){let e=new mt({map:i,roughness:.3,metalness:0,envMapIntensity:.25});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{tRefl:xi.tex,uReflMat:xi.mat,uReflK:xi.k,uReflTexel:xi.texel}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
  #include <opaque_fragment>`)},e}var Ac=7,Fi=12;function jg(i){let e=[];for(let o=0;o<Ac;o++){let A=o/(Ac-1),l=9.96-1.3*A,c=.72-.3*Math.pow(A,.75);for(let u=0;u<Fi;u++){let h=(u+o%2*.5)/Fi*Math.PI*2;e.push([i+c*Math.cos(h),l,25+c*Math.sin(h),A,h,c])}}let t=[];for(let o=0;o<Ac-1;o++)for(let A=0;A<Fi;A++){let l=o*Fi+A,c=(o+1)*Fi+A,u=(o+1)*Fi+(A+(o%2?1:Fi-1))%Fi;t.push(l,c,l,u)}let n=new Float32Array(e.length*3),s=new vt;s.setAttribute("position",new qe(n,3)),s.setIndex(t);let r=new Bs(s,new qi({color:"#eeeeee",transparent:!0,opacity:.72}));r.frustumCulled=!1;let a={obj:r,base:e,rcx:i};return cc(a,0,0,0,0),a}function cc(i,e,t,n,s){let r=i.obj.geometry.attributes.position,a=i.base;for(let o=0;o<a.length;o++){let[A,l,c,u,h,f]=a[o],d=Math.pow(u,1.7),x=f*(1+n*Math.sin(Math.PI*Math.min(1,u*1.3)));r.setXYZ(o,i.rcx+x*Math.cos(h)+e*d,l-s*d,25+x*Math.sin(h)+t*d)}r.needsUpdate=!0}var tr=(()=>{let i=document.createElement("canvas");i.width=256,i.height=128;let e=new Sn(i);return e.colorSpace=Pt,{c:i,t:e,key:""}})();function Fu(i){if(!i)return;let e=i.s>=60||i.s===Math.floor(i.s)?Math.floor(i.s/60)+":"+String(Math.floor(i.s%60)).padStart(2,"0"):i.s.toFixed(1);if(e===tr.key)return;tr.key=e;let t=tr.c.getContext("2d");t.fillStyle="#070707",t.fillRect(0,0,256,128),t.font="900 86px 'Courier New', monospace",t.textAlign="center",t.textBaseline="middle",t.fillStyle="rgba(255,40,30,0.16)",t.fillText("8:88",128,66),t.fillStyle="#ff3324",t.shadowColor="#ff2a1a",t.shadowBlur=14,t.fillText(e,128,66),tr.t.needsUpdate=!0}function Nu(i,e){let t=new Qt,n=i?-1:1,s=47+n*43,r=new mt({color:"#dfe9f5",transparent:!0,opacity:.16,roughness:.05,metalness:.1,envMapIntensity:1.4,depthWrite:!1}),a=new mt({color:"#f5f7fa",roughness:.4}),o=new Ne(new _t(.12,3.5,6),r);o.position.set(s+n*.06,11.25,25),t.add(o);let A=(S,b,w,g)=>{let M=new Ne(new _t(.14,w,g),a);M.position.set(s+n*.02,S,b),t.add(M)};A(13-.08,25,.16,6),A(9.5+.08,25,.16,6),A(11.25,22.08,3.5,.16),A(11.25,27.92,3.5,.16),A(11.5,25,.12,2.1),A(10.75,23.98,1.5,.12),A(10.75,26.02,1.5,.12),A(10.02,25,.12,2.1);let l=new mt({color:"#ff5a12",roughness:.35,metalness:.45}),c=new Ne(new Us(.76,.05,12,48),l);c.rotation.x=Math.PI/2,c.position.set(47+n*41.75,10,25),c.castShadow=!0,t.add(c);let u=new Ne(new Us(.73,.022,8,48),l);u.rotation.x=Math.PI/2,u.position.set(47+n*41.75,9.95,25),t.add(u);let h=new Ne(new _t(.55,.12,.35),l);h.position.set(s-n*.3,10,25),t.add(h);let f=jg(47+n*41.75);t.add(f.obj);let d=new Ne(new _t(.7,1.15,2.3),[new Vt({map:tr.t,toneMapped:!1}),new Vt({map:tr.t,toneMapped:!1}),a,a,a,a]);d.position.set(s+n*.3,13.62,25),d.scale.x=1,t.add(d);let x=new mt({color:e,roughness:.7}),m=new Ne(new _t(4.2,3.2,5.2),x);m.position.set(47+n*53.2,1.6,25),m.castShadow=!0,m.receiveShadow=!0,t.add(m);let p=new mt({color:"#2a2f38",roughness:.5,metalness:.6}),v=new Ne(new _t(1,9.5,1.2),x);v.position.set(47+n*52.6,7.8,25),v.castShadow=!0,t.add(v);let P=new Ne(new _t(9.6,.5,.7),p);return P.position.set(47+n*48,12,25),P.rotation.z=n*.12,P.castShadow=!0,t.add(P),{g:t,net:f,rim:c}}function Uu(i,e,t,n,s,r,a){let o="Figtree, Arial Black, Arial, sans-serif",A=s.q<=4?s.q+". KWARTA":s.q===5?"DOGRYWKA":s.q-4+". DOGR.",l=s.s>=60||s.s===Math.floor(s.s)?Math.floor(s.s/60)+":"+String(Math.floor(s.s%60)).padStart(2,"0"):"0:"+(s.s<10?"0":"")+s.s.toFixed(1).replace(".",",");i.fillStyle="#05070d",i.fillRect(0,0,e,t);let c=(u,h,f)=>{let d=i.createLinearGradient(h,0,f,0);d.addColorStop(0,u),d.addColorStop(1,"rgba(5,7,13,0)"),i.fillStyle=d,i.fillRect(Math.min(h,f),0,Math.abs(f-h),t)};if(i.textAlign="center",i.textBaseline="middle",a){i.globalAlpha=.7,c(n.vc,0,e*.5),c(n.hc,e,e*.5),i.globalAlpha=1;let u=t*.42;r.a&&i.drawImage(r.a,e*.05,t*.1,u,u),r.h&&i.drawImage(r.h,e*.95-u,t*.1,u,u),i.fillStyle="#ffffff",i.font="900 "+Math.round(t*.4)+"px "+o,i.fillText(String(s.sa),e*.37,t*.36),i.fillText(String(s.sh),e*.63,t*.36),i.font="800 "+Math.round(t*.1)+"px "+o,i.fillText(n.away,e*.05+u/2,t*.62),i.fillText(n.home,e*.95-u/2,t*.62),i.fillStyle="#fbbf24",i.font="900 "+Math.round(t*.085)+"px "+o,i.fillText(A,e*.5,t*.6),i.fillStyle="#ffffff",i.font="800 "+Math.round(t*.11)+"px "+o,i.fillText(l,e*.5,t*.71),i.fillStyle="#0b0d12",i.fillRect(0,t*.82,e,t*.18),i.fillStyle=n.hc,i.fillRect(0,t*.82,e,t*.014),i.fillStyle="#e6e9ef",i.font="800 "+Math.round(t*.075)+"px "+o,i.fillText("MORNINGBALL  \xB7  "+(n.name||"").toUpperCase()+"  \xB7  "+n.n+" "+(n.aw||"AST").toUpperCase(),e*.5,t*.915)}else{i.globalAlpha=.65,c(n.vc,0,e),i.globalAlpha=1;let u=i.createLinearGradient(0,t*.42,0,t*.84);u.addColorStop(0,"rgba(5,7,13,0)"),u.addColorStop(1,n.hc),i.globalAlpha=.75,i.fillStyle=u,i.fillRect(0,t*.42,e,t*.42),i.globalAlpha=1;let h=t*.3;for(let[f,d,x,m]of[[r.a,n.away,s.sa,.22],[r.h,n.home,s.sh,.6]])f&&i.drawImage(f,e*.06,t*m-h/2,h,h),i.fillStyle="#ffffff",i.font="800 "+Math.round(t*.1)+"px "+o,i.textAlign="left",i.fillText(d,e*.08+h,t*m),i.textAlign="right",i.font="900 "+Math.round(t*.27)+"px "+o,i.fillText(String(x),e*.95,t*m+t*.01);i.textAlign="center",i.fillStyle="#0b0d12",i.fillRect(0,t*.84,e,t*.16),i.fillStyle="#fbbf24",i.font="900 "+Math.round(t*.085)+"px "+o,i.fillText(A+"  "+l,e*.5,t*.92)}}function $g(i,e){let t=new Qt,n=44,s=16,r=30,a=19,o={},[A,l]=nr(1024,512),[c,u]=nr(640,512),h=ir(A),f=ir(c),d=new Vt({map:h,toneMapped:!1}),x=new Vt({map:f,toneMapped:!1}),m=new mt({color:"#0b0d13",roughness:.55,metalness:.4}),p=new Ne(new _t(r,s,a),[x,x,m,m,d,d]);p.position.set(47,n+s/2,25),t.add(p);for(let[B,k,V]of[[n+s+1,2,1],[n-1,2,1],[n-3.6,2.4,.62]]){let G=new Ne(new _t(r*V+.4,k,a*V+.4),[e,e,m,m,e,e]);G.position.set(47,B,25),t.add(G)}let v=new Ne(new _t(r*.75,6,a*.75),m);v.position.set(47,n+s+5,25),t.add(v);let[P,S]=nr(256,256);S.shadowColor="#ffffff",S.shadowBlur=34,S.fillStyle="#ffffff",S.fillRect(40,40,176,176),S.globalCompositeOperation="destination-out",S.shadowBlur=0,S.fillRect(40,40,176,176);let b=new Vt({map:ir(P),color:new Be(i.hc||"#ffffff").lerp(new Be("#ffffff"),.55).multiplyScalar(.9),transparent:!0,blending:Vs,depthWrite:!1,toneMapped:!1,side:en}),w=256/176;for(let[B,k,V]of[[r,0,1],[r,0,-1],[a,1,0],[a,-1,0]]){let G=new Ne(new qt(B*w,s*w),b);G.position.set(47+k*(a/2*0+(k?r/2:0)+.15),n+s/2,25+V*((V?a/2:0)+.15)),G.rotation.y=k?Math.PI/2:0,t.add(G)}let g=[];for(let[B,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.push(47+B*r*.33,n+s+8,25+k*a*.33,47+B*r*.45,118,25+k*a*.45);let M=new vt;M.setAttribute("position",new qe(g,3)),t.add(new Bs(M,new qi({color:"#2a303b"})));let L=null,C=!1,O="";function H(){if(!L)return;let B=L,k=B.a-(!C&&i.side==="a"&&B.p||0),V=B.h-(!C&&i.side==="h"&&B.p||0),G=[k,V,B.q,B.s,!!o.a,!!o.h].join(":");if(G===O)return;O=G;let Z=Object.assign({},B,{sa:k,sh:V});Uu(l,1024,512,i,Z,o,!0),Uu(u,640,512,i,Z,o,!1),h.needsUpdate=!0,f.needsUpdate=!0}function D(B,k){B&&(L=B),C=!!k,H()}for(let B of["a","h"]){let k=i["l"+B];if(!k)continue;let V=new Image;V.onload=()=>{o[B]=V,H()},V.src=k}return{g:t,update:D}}function Ou(i,e,t){let n=new Qt,s=[i.hc,i.hc2],r=(i.arena||"MB").split("").reduce((ne,$)=>ne*31+$.charCodeAt(0)>>>0,7);e.colorSpace=Pt,e.anisotropy=Math.min(8,t||8);let a=new Ne(new qt(106,60.8),Kg(e));a.rotation.x=-Math.PI/2,a.position.set(47,0,24),a.receiveShadow=!0,a.layers.set(1),n.add(a);let o=new Ne(new qt(320,260),new mt({color:"#0b0e14",roughness:.9}));o.rotation.x=-Math.PI/2,o.position.set(47,-.02,25),o.receiveShadow=!0,o.layers.set(1),n.add(o);let A=qg(r^625341585),l={home:[s[0],s[1],s[0]],away:[i.vc,i.vc2],awayShare:.08,mix:["#f2f2f2","#f2f2f2","#16181d","#16181d","#2b2f38","#8f949e","#b8322f","#2f6fd6","#3f7d4e","#d9a441"],skin:["#f1c7a5","#e0b08a","#c68f66","#a8714c","#7f5036","#5a3825","#3f271a"],hair:["#14110f","#14110f","#2a1d14","#4a3222","#8a6a3a","#c9b48a","#6b6b6b"],pants:["#1d2129","#2a3446","#3b4e72","#5a5f69","#c2b59b","#1d2129"]},c=rc({hw:70,hd:48,rad:16,depth:52,y0:.6,y1:27,rows:18,sp:2.5,occ:[.9,.72],detail:[7,13],k0:1,k1:.72,chairs:18},A,l),u=rc({hw:126,hd:104,rad:72,depth:50,y0:35,y1:74,rows:16,sp:3.2,occ:[.6,.45],detail:[0,0],k0:.55,k1:.14},A,l),h=[ac(c.steps,"#121722"),ss(c.seats,{chairs:c.chairs,chairCol:"#161c2a"}),ac(u.steps,"#0b0e15"),ss(u.seats,{})];for(let ne of h)ne.traverse($=>$.layers.set(1)),n.add(ne);let f=new Ne(Jg(70,48,16,52,.6,27,10),new Vt({map:Zg(l,A),color:new Be(.55,.55,.6),side:en}));f.layers.set(2),n.add(f);let d=[],x=[];for(let[ne,$]of[[57.4,0],[60.4,1.4]])for(let ce=1.2;ce<=93;ce+=2.3)A()>.1&&d.push(rs(ce,$,ne,Math.PI,0,1,A,l)),x.push({x:ce,y:$,z:ne,yaw:Math.PI});for(let ne of[-1,1])for(let $=3;$<=47;$+=2.3){if(Math.abs($-25)<4.5)continue;let ce=47+ne*58,re=ne>0?-Math.PI/2:Math.PI/2;A()>.18&&d.push(rs(ce,0,$,re,0,1,A,l)),x.push({x:ce,y:0,z:$,yaw:re})}n.add(ss(d,{chairs:x,chairCol:"#10141d",shadow:!0}));let m=[],p=[];for(let ne of[-1,1])for(let $ of[9.6,12.4,15.2,34.8,37.6,40.4]){if(A()<.2)continue;let ce=47+ne*(49.4+A()*.8),re=(ne>0?-Math.PI/2:Math.PI/2)+(A()-.5)*.6,we=rs(ce,-1.05,$,re,0,.9,A,l);m.push(Object.assign(we,{shirt:A()<.7?"#15171c":"#3a3f4a",pants:"#15171c",sleeve:!0,fan:2})),p.push(new Qe().compose(new I(ce,-1.05,$),new jt().setFromAxisAngle(new I(0,1,0),re),new I(1,1,1)))}n.add(ss(m,{}));let v=new _t(.42,.34,.3).translate(.05,3.32,.42),P=new bn(.11,.13,.62,10).rotateX(Math.PI/2).translate(.05,3.3,.86),S=new fi(v,new mt({color:"#0c0d10",roughness:.45,metalness:.3}),p.length),b=new fi(P,new mt({color:"#16181d",roughness:.3,metalness:.5}),p.length);p.forEach((ne,$)=>{S.setMatrixAt($,ne),b.setMatrixAt($,ne)}),n.add(S,b);let w=new Ne(new _t(96,1.4,3.2),new mt({color:"#0e121a",roughness:.8}));w.position.set(47,.7,61.2),n.add(w);let g=new Ne(oc(121.5,99.5,67.5,26.5,35.2,10),new Vt({color:"#05070b",side:en}));n.add(g);let M=["MORNINGBALL",(i.arena||"").toUpperCase(),(i.city||"").toUpperCase()].filter(Boolean),L=Lu(s,M),C=new Vt({map:L,toneMapped:!1,side:en}),O=Yg(),H=new Vt({map:O,color:new Be(s[0]).lerp(new Be("#ffffff"),.3),transparent:!0,opacity:.8,blending:Vs,depthWrite:!1,toneMapped:!1,side:en}),D=[];for(let[ne,$,ce]of[[28.2,31.6,0],[76.5,79,0]]){let re=ne<40?122:176,we=ne<40?100:154,_e=ne<40?68:122,de=new Ne(oc(re-ce,we-ce,_e-ce,ne,$,10),C.clone());de.material.map=L.clone(),n.add(de),D.push(de);let xe=new Ne(oc(re-.6,we-.6,_e-.6,ne-3.2,$+3.2,10),H);n.add(xe)}let B=Lu(s,["MORNINGBALL",(i.short||"").toUpperCase(),"ASYSTY",(i.arena||"").toUpperCase()].filter(Boolean)),k=new Vt({map:B,toneMapped:!1}),V=new Ne(new _t(30,2.6,2.4),new mt({color:"#10141c",roughness:.6}));V.position.set(47,1.3,-11.6),n.add(V);let G=new Ne(new qt(30,2.2),k);G.position.set(47,1.35,-10.38),n.add(G),D.push(G);for(let[ne,$]of[[-2,30.5],[63.5,96]]){let ce=$-ne,re=new Ne(new qt(ce,2),new Vt({map:B.clone(),toneMapped:!1}));re.material.map.repeat.set(ce/30,1),re.position.set((ne+$)/2,1.05,-10),n.add(re),D.push(re);let we=new Ne(new _t(ce,2.1,.4),new mt({color:"#0c0f15",roughness:.7}));we.position.set((ne+$)/2,1.05,-10.25),n.add(we)}let Z=[];for(let[ne,$,ce]of[[96,74,104],[132,108,112],[60,42,98]])for(let re=0;re<140;re++){let we=re/140*Math.PI*2;Z.push(47+ne*Math.cos(we),ce+2*Math.sin(we*3),25+$*Math.sin(we))}let J=new vt;J.setAttribute("position",new qe(Z,3)),n.add(new br(J,new Ls({color:"#fff6e0",size:3.2,sizeAttenuation:!1,toneMapped:!1})));let K=[Nu(!1,i.hc),Nu(!0,i.hc)];K.forEach(ne=>n.add(ne.g));let he=new Vt({map:L.clone(),toneMapped:!1});D.push({material:he});let me=$g(i,he);n.add(me.g);let Oe=(ne,$,ce,re)=>{let we=[],_e=[];for(let de=0;de<12;de++){let xe=ne+de*1.72,tt=-5.4;if(_e.push({x:xe,y:0,z:tt,yaw:0}),A()<.14)continue;let Le=rs(xe,0,tt,(A()-.5)*.4,0,1,A,l);we.push(Object.assign(Le,{shirt:A()<.7?$:ce,pants:A()<.6?$:"#16181d",sleeve:!0,fan:re,sc:1.16,bald:A()<.25}))}return ss(we,{chairs:_e,chairCol:$,shadow:!0})};n.add(Oe(12.2,i.hc,i.hc2,1),Oe(62.8,i.vc,i.vc2,0));let j=[];for(let ne=0;ne<6;ne++){let $=rs(35+ne*4.8,0,-13.7,0,0,1,A,l);j.push(Object.assign($,{shirt:ne%3===1?"#7a7f89":"#1b1e25",pants:"#1b1e25",sleeve:!0,fan:2}))}return n.add(ss(j,{})),{grp:n,leds:D,baskets:K,floor:a,jumbo:me}}function zu(i,e){for(let t of i.leds)t.material.map&&(t.material.map.offset.x=e*.02%1)}var ex=1,tx=.9,hc=4,uc=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function nx(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#e07a2e"),t.addColorStop(1,"#c45f1c"),e.fillStyle=t,e.fillRect(0,0,256,128);for(let s=0;s<2600;s++)e.fillStyle=Math.random()<.5?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.05)",e.fillRect(Math.random()*256,Math.random()*128,1.5,1.5);e.strokeStyle="#1c120c",e.lineWidth=3.2,e.beginPath(),e.moveTo(0,64),e.lineTo(256,64),e.stroke(),e.beginPath(),e.moveTo(64,0),e.lineTo(64,128),e.moveTo(192,0),e.lineTo(192,128),e.stroke(),e.beginPath(),e.ellipse(0,64,40,64,0,-Math.PI/2,Math.PI/2),e.stroke(),e.beginPath(),e.ellipse(256,64,40,64,0,Math.PI/2,Math.PI*1.5),e.stroke(),e.beginPath(),e.ellipse(128,64,40,64,0,0,Math.PI*2),e.stroke();let n=new Sn(i);return n.colorSpace=Pt,n}function ix(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Sn(i)}function sx(i,e){let t=new Rs,n=(A,l,c)=>new Vt({color:new Be(A).multiplyScalar(l),side:c||0});t.add(new Ne(new En(400,32,16),n("#04060b",1,$t)));let s=new Ne(new Ns(70,32),n("#6b4524",.55));s.rotation.x=-Math.PI/2,s.position.y=-7,t.add(s);let r=(A,l,c,u,h)=>{let f=new Ne(new bn(A,A,c-l,48,1,!0),n(u,h,$t));f.position.y=(l+c)/2,t.add(f)};r(95,-7,16,"#1a2233",.3),r(115,21,25,e.hc||"#1d428a",2.2),r(165,69,72,e.hc||"#1d428a",1.4);for(let A=0;A<18;A++){let l=A/18*Math.PI*2,c=new Ne(new _t(7,1,7),n("#fff3df",14));c.position.set(72*Math.cos(l),92,56*Math.sin(l)),t.add(c)}let a=new qs(i),o=a.fromScene(t,.02,.1,1e3).texture;return a.dispose(),o}function rx(i){i.root.updateMatrixWorld(!0);let e=i.root.matrixWorld.clone().invert(),t=new Map;i.root.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(let a of Object.keys(r.attributes))a!=="position"&&a!=="normal"&&a!=="uv"&&r.deleteAttribute(a);r.attributes.uv||r.setAttribute("uv",new qe(new Float32Array(r.attributes.position.count*2),2)),r.applyMatrix4(e.clone().multiply(s.matrixWorld)),t.has(s.material)||t.set(s.material,[]),t.get(s.material).push(r)});let n=new Qt;n.position.copy(i.root.position),n.rotation.copy(i.root.rotation);for(let[s,r]of t){let a=fA(r);if(a){let o=new Ne(a,s);o.castShadow=!0,n.add(o)}}return n}function _A(i){let e=parseInt(i.slice(1),16);return(.299*(e>>16)+.587*(e>>8&255)+.114*(e&255))/255}function Hu(i,e,t){t=t||{};let n=i.querySelector(".s3w"),s=n.querySelector("canvas"),r=new cA({canvas:s,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.capture});s.addEventListener("webglcontextlost",E=>{E.preventDefault(),me=!1,K&&cancelAnimationFrame(K),K=0,t.onLost&&t.onLost()}),r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),r.toneMapping=Ur,r.toneMappingExposure=.95,r.outputColorSpace=Pt,r.shadowMap.enabled=!0,r.shadowMap.type=Ji;let a=new Rs;a.background=new Be("#010204"),a.fog=new yr("#010204",120,300),a.environment=sx(r,e),a.add(new Dr("#9aabc9","#3a2614",.34));let o=new Lr("#fff1dc",3.5,0,.64,.32,0);o.position.set(47,95,30),o.target.position.set(47,0,25),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.near=40,o.shadow.camera.far=140,o.shadow.bias=-4e-4,o.shadow.normalBias=.02,a.add(o,o.target);let A=new zs("#c9dcff",.35);A.position.set(-40,50,-60),a.add(A);let l=new zs("#fff4e6",.55);l.position.set(47,40,110),l.target.position.set(47,0,25),a.add(l,l.target);let c=new an(48,.8,.5,900);t.logos&&(e=Object.assign({},e),e.la||(e.la=t.logos.a),e.lh||(e.lh=t.logos.h));let u=Ou(e,t.floorTex,r.capabilities.getMaxAnisotropy());a.add(u.grp),c.layers.enable(1);let h=new Jr(new qt(106,60.8),{textureWidth:256,textureHeight:256,clipBias:.002,multisample:0});h.rotation.x=-Math.PI/2,h.position.set(47,0,24),h.renderOrder=-10,h.material.colorWrite=!1,h.material.depthWrite=!1,h.getReflectionCamera(c).layers.set(0),h.getReflectionCamera(c).layers.enable(2),a.add(h),xi.tex.value=h.getRenderTarget().texture,xi.mat.value=h.material.uniforms.textureMatrix.value;let f=t.quality!=null?t.quality:2,d=.5,x=0,m=0,p=0;function v(){let E=window.devicePixelRatio||1;r.setPixelRatio(f>=2?Math.min(2,E):f===1?Math.min(1.5,E):1),d=f>=2?.5:.36,h.visible=f>=1,xi.k.value=f>=1?.92:0}v();let P=e.c,S=e.jt||(_A(P)>.6?"#0b0d12":"#ffffff"),b=e.co,w=_A(b)>.6?"#0b0d12":"#ffffff",g=e.ppl||{},M=(E,N)=>{let T=g[E]||{};return{sk:T.sk||N,hr:T.hr,sc:T.ht?Math.min(1.14,Math.max(.92,T.ht/76.5)):1}},L=(E,N,T,U,q)=>nc({jersey:E,num:N,numFill:T,numEdge:_A(T)>.5?"#0b0d12":"#ffffff",trim:T,name:U,skin:q.sk||"#8a5a3c",hair:q.hr,scale:q.sc,shoe:_A(E)<.3?"#ececec":"#141414"}),C={pa:L(P,e.j||"",S,e.short,M(e.id)),sc:null,ds:L(b,"",w,"",M(null,"#7a4e33")),dp:L(b,"",w,"",M(null,"#b07a55"))};for(let E of["pa","ds","dp"])a.add(C[E].root);let O=[["#c98f66","#2a1c13"],["#6e452d","#121010"],["#e8bc96",""]].map(([E,N])=>{let T=nc({jersey:"#8f949b",trim:"#202126",pants:"#141519",sock:"#101012",shoe:"#0d0d0f",sole:"#1d1d20",sleeve:!0,skin:E,hair:N,num:""});return a.add(T.root),T});for(let[E,N,T]of[[31.6,"#1b1f28","#e0b08a"],[62.4,"#23262e","#7f5036"]]){let U=wu({jersey:N,num:"",numFill:"#ffffff",numEdge:"#000000",skin:T,shoe:"#0c0c0e",suit:!0});U.root.position.set(E,0,-2.4),ns(U,hn.stand,{a:0,ph:0}),a.add(rx(U))}let H={},D=new mt({map:nx(),roughness:.62,metalness:0}),B=new Ne(new En(.4,28,20),D);B.castShadow=!0,a.add(B);let k=new Ne(new Ns(.55,24),new Vt({map:ix(),transparent:!0,depthWrite:!1}));k.rotation.x=-Math.PI/2,a.add(k);let V=e.plays.map((E,N)=>Mu(E,N,e.side)),G=0,Z=-.35,J=!1,K=0,he=0,me=typeof IntersectionObserver!="function",Oe=0,j=t.onCaption||(()=>{}),ne=t.intro===!1||uc?-1:0,$={i:-1,made:null},ce={pos:new I,look:new I,init:!1},re=(E,N)=>E.left?94-N:N,we=(E,N)=>E.left?50-N:N;function _e(E,N,T,U){if(Math.hypot(N,T)<1e-4)return;let te=Math.atan2(N,T)-E.yaw;for(;te>Math.PI;)te-=2*Math.PI;for(;te<-Math.PI;)te+=2*Math.PI;E.yaw+=te*(U==null?1:U),E.root.rotation.y=E.yaw}function de(E,N,T,U){E.root.position.set(re(N,T.x),U||0,we(N,T.z))}function xe(E,N){let T=E.at(N-.05),U=E.at(N+.05),q=Math.hypot(U.x-T.x,U.z-T.z)/.1;return{a:Math.min(1,q/14),v:q,dx:U.x-T.x,dz:U.z-T.z}}function tt(E,N,T){let U=T||E;H[U]||(H[U]=L(P,E,S,N,M(T)),a.add(H[U].root));for(let q in H)H[q].root.visible=q===U;C.sc=H[U]}let Le={},gt={ds:C.ds,dp:C.dp};function ct(E){let N={};for(let[T,U]of[["ds",E&&E[0]],["dp",E&&E[1]]]){if(!U){C[T]=gt[T],N["g"+T]=1;continue}let q=U[2]||U[1];Le[q]||(Le[q]=L(b,U[0]||"",w,U[1],M(U[2],T==="ds"?"#7a4e33":"#b07a55")),a.add(Le[q].root)),C[T]=Le[q],N[q]=1}for(let T in Le)Le[T].root.visible=!!N[T];gt.ds.root.visible=!!N.gds,gt.dp.root.visible=!!N.gdp}let xt={a:ic(),b:ic()},at=1/30;function Ht(E,N,T){let U=E.mo||(E.mo={});if(T){let te=N>1.6?Ln.dribble:Ln.cross,le="dr_"+te.name;return U[le]=(U[le]||0)+at*(N>1.6?Math.min(2.2,N/te.speed):1),U.drc=te,U.drt=U[le],Ks(te,U[le],xt.a)}if(N<1.2)return null;U.wk=(U.wk||0)+at*N/Ln.walk.speed,U.rn=(U.rn||0)+at*Math.min(1.6,N/Ln.run.speed);let q=Tt((N-5.5)/1.5);if(q<1&&Ks(Ln.walk,U.wk,xt.a),q>0)if(Ks(Ln.run,U.rn,xt.b),q<1)Du(xt.a,xt.b,q);else return xt.b;return xt.a}let Ct=new I,Rt=new I,Lt=new I,Xt=new I(0,-.32,.07),z=(E,N,T)=>T.copy(Xt).applyMatrix4(E.arms[N].hd.matrixWorld);function Ut(E,N){return E.root.updateMatrixWorld(!0),z(E,"L",Ct),z(E,"R",Rt),N.addVectors(Ct,Rt).multiplyScalar(.5),N.x+=Math.sin(E.yaw)*.12,N.z+=Math.cos(E.yaw)*.12,N}function ht(E,N,T,U){E.root.updateMatrixWorld(!0);let q=N.ev.drib,te=N.dur,le=(T%te+te)%te,oe=q.length,De=E.root.scale.x,ae=.42*De,Ue=Math.sin(E.yaw)*.12,Ee=Math.cos(E.yaw)*.12,ue=-1;for(let gn=0;gn<oe;gn++)le>=q[gn][0]&&(ue=gn);let Pe,je,Je,mn;if(ue<0)Pe=q[oe-1][2]-te,je=q[oe-1][1],Je=q[0][0],mn=q[0][1];else{Pe=q[ue][2],je=q[ue][1];let gn=ue+1<oe?ue+1:0;Je=q[gn][0]+(ue+1<oe?0:te),mn=q[gn][1]}let kt=z(E,je?"R":"L",Ct);if(le<Pe)return U.set(kt.x+Ue,kt.y-ae,kt.z+Ee);let Ft=z(E,mn?"R":"L",Rt),nn=Math.min(1,(le-Pe)/Math.max(.05,Je-Pe)),Nn=Math.max(0,kt.y-ae-.4),Ot=Math.max(0,Ft.y-ae-.4),Qn=Nn/Math.max(.01,Nn+Ot),vi=nn<Qn?.4+Nn*(1-nn/Math.max(.01,Qn)):.4+Ot*((nn-Qn)/Math.max(.01,1-Qn));return U.set(kt.x+(Ft.x-kt.x)*nn+Ue,vi,kt.z+(Ft.z-kt.z)*nn+Ee)}function ut(E,N,T){return E.root.updateMatrixWorld(!0),z(E,"R",Rt),T.set(Rt.x+Math.sin(E.yaw)*.12,.4+Math.max(0,Rt.y-.42*E.root.scale.x-.4)*(1-N),Rt.z+Math.cos(E.yaw)*.12),T}function pe(E,N,T){let U=Math.atan2(N.x-E.root.position.x,N.z-E.root.position.z)-E.yaw;for(;U>Math.PI;)U-=2*Math.PI;for(;U<-Math.PI;)U+=2*Math.PI;U=Math.max(-1.2,Math.min(1.2,U))*T,E.neck.rotation.y=U*.4,E.head.rotation.y=U*.6}function Dt(E,N){let T=Mt(cn,Nt),U=E.p,q=U.f==="d"||U.f==="l";tt(U.j||"",U.n,U.id),ct(U.dd);let te=E.PA.at(N),le=xe(E.PA,N),oe=C.pa;de(oe,E,te);let De=Ke(E.SC.at(E.tC),te),ae=Math.max(0,1-Math.abs(N-E.tP)/.22);N<E.tP-.18&&le.v>1.5?_e(oe,(E.left?-1:1)*le.dx,(E.left?-1:1)*le.dz,.25):_e(oe,(E.left?-1:1)*De.x,(E.left?-1:1)*De.z,.3);let Ue=N<E.tP-.05,Ee=Math.abs(Math.sin(Math.PI*N/.34));ns(oe,tc([[hn.stand,1-ae],[hn.pass,ae*1.6]]),{a:le.a,ph:N*2*Math.PI*1.55},Ue?{bp:Ee}:null);let ue=Ue?1-Tt((N-(E.tP-.32))/.26):0;if(ue>0)Ui(oe,Ht(oe,le.v,!0),ue);else if(N>E.tP+.3){let Te=Ht(oe,le.v,!1);Te&&Ui(oe,Te,Tt((le.v-1.2)/1.5))}let Pe=E.SC.at(N),je=xe(E.SC,N),Je=C.sc,mn=ts(E.J,N),kt=U.f==="j"?Ln.jumpShot:q||U.f==="f"?Ln.layup:null,Ft=0;if(kt){let Te=E.tR-kt.ev.release+(U.f==="j"?.55:.5);Ft=Tt((N-Te)/.25)*(1-Tt((N-(E.ev.make+.45))/.4)),U.f==="d"&&(Ft*=1-Tt((N-(E.tR-.12))/.14))}let nn=U.f==="d"?mn:mn*(1-Ft);de(Je,E,Pe,nn);let Nn=Ke(T,Pe);N<E.tC-.25&&je.v>2?_e(Je,(E.left?-1:1)*je.dx,(E.left?-1:1)*je.dz,.3):N<E.tC?_e(Je,(E.left?-1:1)*(te.x-Pe.x),(E.left?-1:1)*(te.z-Pe.z),.25):_e(Je,(E.left?-1:1)*Nn.x,(E.left?-1:1)*Nn.z,.3);let Ot;if(N<E.tC-.15)Ot=[[hn.stand,1]];else if(N<E.tR)Ot=[[hn.hold,1]];else if(q){let Te=Ni((N-E.tR)/.3);Ot=U.f==="d"?[[hn.dunk,1-Te*.7],[hn.slam,N>E.ev.make-.05?1:0]]:[[hn.layup,1]]}else{let Te=Ni((N-E.tR+.14)/.22);Ot=[[hn.setShot,1-Te],[hn.release,Te]]}N>E.ev.make+.35&&(Ot=[[hn.celebrate,Ni((N-E.ev.make-.35)/.3)],...Ot.map(([Te,fe])=>[Te,fe*(1-Ni((N-E.ev.make-.35)/.3))])]);let Qn=nn>.15,vi=E.B.some(Te=>Te.k==="drib"&&Te.w==="S"&&N>=Te.a&&N<Te.b);if(ns(Je,tc(Ot),{a:Qn?0:je.a,ph:N*2*Math.PI*1.6},vi?{bp:Ee}:null),Ft<1){if(vi)Ui(Je,Ht(Je,je.v,!0),1-Ft);else if(N<E.tC-.1){let Te=Ht(Je,je.v,!1);Te&&Ui(Je,Te,(1-Ft)*Tt((je.v-1.2)/1.5))}}Ft>0&&Ui(Je,Ks(kt,N-E.tR+kt.ev.release,xt.b),Ft);let gn=mA(E,N),_i=$l(E,N),Oi=ts(E.JD,N);de(C.ds,E,gn,Oi),de(C.dp,E,_i),_e(C.ds,(E.left?-1:1)*(Pe.x-gn.x),(E.left?-1:1)*(Pe.z-gn.z),.35),_e(C.dp,(E.left?-1:1)*(te.x-_i.x),(E.left?-1:1)*(te.z-_i.z),.35);let sr=xe({at:Te=>mA(E,Te)},N),yi=xe({at:Te=>$l(E,Te)},N);ns(C.ds,Oi>.1?hn.contest:hn.defend,{a:Oi>.1?0:sr.a*.7,ph:N*2*Math.PI*1.9}),ns(C.dp,hn.defend,{a:yi.a*.7,ph:N*2*Math.PI*1.9});for(let[Te,fe,lt]of[[C.ds,sr,Oi],[C.dp,yi,0]]){if(lt>.1)continue;let Xe=Te.mo||(Te.mo={});Xe.sl=(Xe.sl||0)+at*Math.min(1.8,fe.v/Ln.slide.speed),Ui(Te,Ks(Ln.slide,Xe.sl,xt.a),Tt((fe.v-1.5)/2)*.85)}let na=E.B.find(Te=>N>=Te.a&&N<Te.b)||E.B[E.B.length-1],rr=(na.w==="P"?oe:Je).yaw,ia=Math.sin(rr),sa=Math.cos(rr),MA=-sa,ra=ia,y={x:(ia*.75+MA*.38)*(E.left?-1:1),z:(sa*.75+ra*.38)*(E.left?-1:1)},F=jr(E,N,y);B.position.set(re(E,F[0]),F[1],we(E,F[2]));let Y=na;if(Y.k==="drib"){let Te=Y.w==="P",fe=Te?oe:Je,lt=Te?ue:vi?1-Ft:0,Xe=Te?Tt((N-(E.tP-.3))/.18):Math.max(Ft,Tt((N-(Y.b-.25))/.2));lt>.5&&fe.mo&&fe.mo.drc?ht(fe,fe.mo.drc,fe.mo.drt,B.position):ut(fe,Math.abs(Math.sin(Math.PI*(N-Y.a)/.34)),B.position),Xe>0&&B.position.lerp(Ut(fe,Lt),Xe)}else if(Y.k==="hold"&&Y.w==="S")Ut(Je,B.position);else if(Y.pass){let Te=Tt((N-Y.a)/.14),fe=Tt((Y.b-N)/.16);Te<1&&B.position.lerpVectors(Ut(oe,Lt),B.position,Te),fe<1&&B.position.lerpVectors(Ut(Je,Lt),B.position,fe)}else(Y.k==="air"||Y.k==="line")&&Y.a>=E.tR-.01&&N-E.tR<.3&&B.position.lerpVectors(Ut(Je,Lt),B.position,Tt((N-E.tR)/.28));B.rotation.x+=.12,B.rotation.z+=.05,k.position.set(B.position.x,.02,B.position.z),k.material.opacity=Math.max(.15,1-F[1]/14);let W={x:B.position.x,z:B.position.z},Q=Te=>{let fe=jr(E,Math.max(0,Te),y),lt=re(E,fe[0]),Xe=we(E,fe[2]),Zt=E.left?-1:1;return[[(E.left?0:94)+Zt*2.6,Math.min(44,Math.max(6,25+(Xe-25)*.45-5))],[Math.min(90,Math.max(4,lt-Zt*13)),52.6],[Math.min(90,Math.max(4,lt-Zt*3)),-2.6]]},ye=Q(N-.7),Ce=Q(N-.8);O.forEach((Te,fe)=>{let[lt,Xe]=ye[fe],Zt=Math.hypot(lt-Ce[fe][0],Xe-Ce[fe][1])/.1;Te.root.position.set(lt,0,Xe),_e(Te,B.position.x-lt,B.position.z-Xe,.2),ns(Te,hn.stand,{a:Math.min(1,Zt/11),ph:N*2*Math.PI*1.35});let It=Ht(Te,Zt,!1);It&&Ui(Te,It,Tt((Zt-1)/1.5)),pe(Te,W,.9)});let Me={x:re(E,cn),z:we(E,Nt)},Se={x:B.position.x,z:B.position.z};pe(Je,N<E.tC?oe.root.position:Me,1),pe(oe,N<E.tP?Je.root.position:Se,.8),pe(C.ds,Se,.9),pe(C.dp,Se,.9);let Ie=(Te,fe,lt)=>Tt((lt-Te)/(fe-Te));Je.arms.R.hd.rotation.x=q?.5*Ie(E.tR,E.tR+.15,N)-.5*Ie(E.ev.make+.2,E.ev.make+.5,N):-.75*Ie(E.tC,E.tC+.25,N)+1.75*Ie(E.tR-.1,E.tR+.06,N)-1*Ie(E.ev.make+.25,E.ev.make+.7,N);let Ge=u.baskets[E.left?1:0].net,nt=E.left?94-88.75:88.75,Re=N-E.ev.make+.12,$e=0,wt=0,pt=0,ft=0;if(Re>0&&Re<2.2){let Te=jr(E,E.ev.make-.08,y),fe=jr(E,E.ev.make,y),lt=re(E,fe[0])-re(E,Te[0]),Xe=we(E,fe[2])-we(E,Te[2]),Zt=Math.hypot(lt,Xe)||1;lt/=Zt,Xe/=Zt;let It=.38*Math.exp(-Re*2.6)*Math.sin(Re*11.5);$e=lt*It,wt=Xe*It;let zi=B.position.y,Un=Math.hypot(B.position.x-nt,B.position.z-25)<.8&&zi<10.1&&zi>8.2;pt=Un?.28:0,ft=Un?.25:.12*Math.exp(-Re*4)}return cc(Ge,$e,wt,pt,ft),F}function ze(E,N,T){let U=E.PA.at(N),q=E.SC.at(N),te=[U,q,Mt(T[0],T[2]),Mt(cn,Nt)],le=Math.atan(Math.tan(c.fov*Math.PI/360)*c.aspect)*.86,oe=.3*T[2]+.25*q.z+.2*U.z+.25*Nt,De=Math.min(...te.map(je=>je.x)),ae=22,Ue=0;for(let je=0;je<14;je++){Ue=De-ae;let Je=0;for(let mn of te)Je=Math.max(Je,Math.abs(Math.atan2(mn.z-oe,mn.x-Ue)));if(Je<le)break;ae+=3}let Ee=Math.max(...te.map(je=>je.x))*.6+(Ue+ae)*.4,ue=new I(Ue,9+ae*.12,oe),Pe=new I(Ee+4,7.4,.7*oe+.3*Nt);return E.left&&(ue.set(94-ue.x,ue.y,50-ue.z),Pe.set(94-Pe.x,Pe.y,50-Pe.z)),{pos:ue,look:Pe}}function He(E,N,T){let U=E.left?-1:1,q=E.PA.at(N),te=E.SC.at(N),le=[new I(re(E,T[0]),T[1],we(E,T[2])),new I(re(E,q.x),3,we(E,q.z)),new I(re(E,te.x),3,we(E,te.z)),new I(re(E,cn),10,we(E,Nt))],oe=new I;[.42,.2,.24,.14].forEach((Ft,nn)=>oe.addScaledVector(le[nn],Ft)),oe.y=3.4;let De=new I(-.3*U,.47,.83).normalize(),ae=c.fov*Math.PI/360,Ue=Math.atan(Math.tan(ae)*c.aspect),Ee=new I,ue=new I,Pe=new I,je=new I,Je=new I,mn=new I(0,1,0),kt=31;for(let Ft=0;Ft<6;Ft++){Ee.copy(oe).addScaledVector(De,kt),ue.subVectors(oe,Ee).normalize(),Pe.crossVectors(ue,mn).normalize(),je.crossVectors(Pe,ue);let nn=!0;for(let Nn of le.slice(0,3)){Je.subVectors(Nn,Ee);let Ot=Je.dot(ue);if(Math.abs(Je.dot(Pe)/Ot)>Math.tan(Ue)*.8||Math.abs(Je.dot(je)/Ot)>Math.tan(ae)*.78){nn=!1;break}}if(nn)break;kt+=4}return{pos:Ee.clone(),look:oe.clone()}}function R(E,N,T){N=Math.max(0,(N-.14)/.86);let U=N*N*N*(N*(N*6-15)+10),q=He(E,0,T),te=new I(-38,55,25),le=new I(50,32,25);E.left&&(te.set(132,55,25),le.set(44,32,25));let oe=new I().lerpVectors(te,q.pos,U);return oe.y=te.y+(q.pos.y-te.y)*Math.pow(U,1.5),{pos:oe,look:new I().lerpVectors(le,q.look,U)}}function _(){let E=n.getBoundingClientRect(),N=Math.round(E.width),T=Math.round(E.height);if(N<10||T<10)return;r.setSize(N,T,!1),c.aspect=N/T,c.fov=N/T<.7?50:42,c.updateProjectionMatrix();let U=r.getPixelRatio(),q=Math.max(64,Math.round(N*U*d)),te=Math.max(64,Math.round(T*U*d));h.getRenderTarget().setSize(q,te),xi.texel.value.set(1/q,1/te)}let X=null;function Ae(E,N,T,U){at=T==null?1/30:Math.max(.001,Math.min(.1,T));let q=V[E],te=Dt(q,Math.max(0,N)),le=X?{pos:new I(...X[0]),look:new I(...X[1])}:U!=null?R(q,U,te):He(q,Math.max(0,N),te);(X||U!=null)&&(T=null);let oe=N>q.ev.make;if(u.jumbo.update(null,oe),(oe!==$.made||E!==$.i)&&($.made=oe,$.i=E,t.onScore&&t.onScore({i:E,p:q.p,made:oe,side:e.side})),!ce.init||T==null)ce.pos.copy(le.pos),ce.look.copy(le.look),ce.init=!0;else{let ae=1-Math.exp(-T*2.6);ce.pos.lerp(le.pos,ae),ce.look.lerp(le.look,ae)}c.position.copy(ce.pos),c.lookAt(ce.look),zu(u,Oe);let De=N-q.ev.make;is.time.value=Oe,is.home.value=e.side==="h"?1:0,is.cheer.value=De>0?Math.min(1,.35+q.I)*Tt(De/.25)*(1-Tt((De-1.3)/.9)):0,r.render(a,c)}function se(E){let N=V[E].p;u.jumbo.update(N,!1),Fu(N),j({i:E,n:V.length,p:N,D:e})}function ge(E){K=0;let N=Math.max(0,Math.min(.05,(E-he)/1e3));if(he=E,Oe+=N,t.quality==null&&f>0&&(p+=N,p>2&&(x++,m+=N,x>=90&&(m/x>.036&&(f--,v(),_()),x=0,m=0))),ne>=0){if(J||(ne+=N),ne<hc){Ae(G,-.35,null,ne/hc),me&&!uc&&!J&&(K=requestAnimationFrame(ge));return}ne=-1,Z=-.35}J||(Z+=N*ex,Z>V[G].dur+tx&&(G=(G+1)%V.length,Z=-.25,ce.init=!1,G===0&&t.intro!==!1&&(ne=0),se(G))),Ae(G,Z,ce.init?N:null),me&&!uc&&!J&&(K=requestAnimationFrame(ge))}let ve=!1;function ee(){!K&&me&&ve&&(he=performance.now(),K=requestAnimationFrame(ge))}new ResizeObserver(()=>{_(),!K&&ve&&Ae(G,Z,null)}).observe(n),_(),typeof IntersectionObserver=="function"&&new IntersectionObserver(E=>{me=E[0].isIntersecting,me&&ee()},{threshold:.05}).observe(n),document.addEventListener("visibilitychange",()=>{me=!document.hidden,me&&ee()}),se(0);let ie=(r.compileAsync&&!t.capture?r.compileAsync(a,c):Promise.resolve()).catch(()=>null).then(()=>{ve=!0,t.capture?Ae(0,0,null):ee()});return{pause(E){return J=E==null?!J:E,J||ee(),J},next(){if(ne>=0){ne=-1,Z=-.35,ce.init=!1,J&&Ae(G,Z,null);return}G=(G+1)%V.length,Z=-.25,ce.init=!1,se(G),J&&Ae(G,Z,null)},debugCam(E,N){X=E?[E,N]:null},renderAt(E,N,T){ne=-1,G=E,Z=N,Oe=E*10+N,se(E),Ae(E,N,T)},figs(){let E={};for(let N of["pa","sc","ds","dp"])C[N]&&(E[N]=C[N].root.position.toArray().map(T=>+T.toFixed(2)));return E},stop(){me=!1,K&&cancelAnimationFrame(K),K=0},renderIntro(E,N){ne=-1,G=E,Oe=N*hc,se(E),Ae(E,-.35,null,N)},plays:V.map(E=>({dur:E.dur,make:E.ev.make,m:E.p.m,f:E.p.f,tR:E.tR,tC:E.tC,tP:E.tP})),quality(E){return E!=null&&(f=E,v(),_()),f},resize(){_(),!K&&ve&&Ae(G,Z,null)},renderer:r,ready:ie}}function ax(i,e,t,n){try{if(!document.createElement("canvas").getContext("webgl2"))return Promise.resolve(null)}catch{return Promise.resolve(null)}return new Promise(s=>{new Pr().load(t,r=>{let a=null;try{a=Hu(i,e,Object.assign({},n,{floorTex:r}))}catch(o){typeof console!="undefined"&&console.error(o),s(null);return}a.ready.then(()=>s(a),()=>s(a))},void 0,()=>s(null))})}return Qu(ox);})();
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
