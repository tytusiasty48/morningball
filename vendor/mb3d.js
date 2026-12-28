var MB3D=(()=>{var Ll=Object.defineProperty;var Sd=Object.getOwnPropertyDescriptor;var bd=Object.getOwnPropertyNames;var Ed=Object.prototype.hasOwnProperty;var Cd=(i,e)=>{for(var t in e)Ll(i,t,{get:e[t],enumerable:!0})},Td=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of bd(e))!Ed.call(i,s)&&s!==t&&Ll(i,s,{get:()=>e[s],enumerable:!(n=Sd(e,s))||n.enumerable});return i};var Pd=i=>Td(Ll({},"__esModule",{value:!0}),i);var Wv={};Cd(Wv,{init:()=>pd,start:()=>Xv});var yA="188";var Eu=0,xc=1,Cu=2;var zs=1,Tu=2,Ur=3,Ms=0,Bn=1,Ln=2,ks=0,Or=1,zr=2,vc=3,_c=4,Pu=5;var Hs=100,Ru=101,Du=102,Iu=103,Bu=104,Lu=200,Nu=201,Fu=202,Uu=203,yc=204,Mc=205,Ou=206,zu=207,ku=208,Hu=209,Gu=210,Vu=211,Xu=212,Wu=213,Qu=214,Xa=0,Wa=1,Qa=2,vr=3,qa=4,Ya=5,Ja=6,Za=7,MA=0,qu=1,Yu=2,Gi=0,wc=1,Sc=2,bc=3,Ec=4,Cc=5,Tc=6,Go=7,Ac="attached",Ju="detached",Pc=300,rs=301,ws=302,Vo=303,Xo=304,_r=1e3,Fi=1001,Ka=1002,dn=1003,wA=1004;var Rc=1005;var qn=1006,Zu=1007;var Gs=1008;var ei=1009,Dc=1010,Ic=1011,kr=1012,SA=1013,Ci=1014,Vn=1015,ci=1016,bA=1017,EA=1018,Vs=1020,Bc=35902,Lc=35899,Nc=1021,Fc=1022,mi=1023,Oi=1026,Vi=1027,CA=1028,TA=1029,Ss=1030,PA=1031;var RA=1033,Wo=33776,Qo=33777,qo=33778,Yo=33779,DA=35840,IA=35841,BA=35842,LA=35843,NA=36196,FA=37492,UA=37496,OA=37488,zA=37489,Jo=37490,kA=37491,HA=37808,GA=37809,VA=37810,XA=37811,WA=37812,QA=37813,qA=37814,YA=37815,JA=37816,ZA=37817,KA=37818,jA=37819,$A=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,Zo=36285,ol=36286;var _o=2300,ja=2301,Ha=2302,lc=2303,cc=2400,hc=2401,uc=2402;var Ku=3200;var Ko=0,ju=1,os="",cn="srgb",yo="srgb-linear",Mo="linear",$t="srgb";var Ga=7680;var $u=519,ef=512,tf=513,nf=514,Uc=515,sf=516,rf=517,Oc=518,zc=519,of=35044;var kc="300 es",fi=2e3,yr=2001;function Rd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Dd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Dd.Float16Array=Float16Array);function Id(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){let i=Mr("canvas");return i.style.display="block",i}var kh={},wr=null;function Hc(...i){let e="THREE."+i.shift();wr?wr("log",e,...i):console.log(e,...i)}function Af(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function dt(...i){i=Af(i);let e="THREE."+i.shift();if(wr)wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function xt(...i){i=Af(i);let e="THREE."+i.shift();if(wr)wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ui(...i){let e=i.join(" ");e in kh||(kh[e]=!0,dt(...i))}function lf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cf={[Xa]:Xa,[Qa]:Ja,[qa]:qa,[vr]:Ya,[Wa]:Wa,[Ja]:Qa,[Za]:Za,[Ya]:vr},zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nl=Math.PI/180,wo=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function Bd(i,e){return(i%e+e)%e}function Fl(i,e,t){return(1-t)*i+t*e}function al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ld(i,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return i;let t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nd(i,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return i;let t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var qc=class qc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qc.prototype.isVector2=!0;var vt=qc,vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let A=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||A!==h||l!==f||c!==p){let m=A*h+l*f+c*p+u*_;m<0&&(h=-h,f=-f,p=-p,_=-_,m=-m);let d=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);d=Math.sin(d*v)/T,a=Math.sin(a*v)/T,A=A*d+h*a,l=l*d+f*a,c=c*d+p*a,u=u*d+_*a}else{A=A*d+h*a,l=l*d+f*a,c=c*d+p*a,u=u*d+_*a;let v=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=v,l*=v,c*=v,u*=v}}e[t]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],A=n[s+1],l=n[s+2],c=n[s+3],u=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+c*u+A*f-l*h,e[t+1]=A*p+c*h+l*u-a*f,e[t+2]=l*p+c*f+a*h-A*u,e[t+3]=c*p-a*u-A*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,A=Math.sin,l=a(n/2),c=a(s/2),u=a(r/2),h=A(n/2),f=A(s/2),p=A(r/2);switch(o){case"XYZ":this._x=h*c*u+l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u-h*f*p;break;case"YXZ":this._x=h*c*u+l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u+h*f*p;break;case"ZXY":this._x=h*c*u-l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u-h*f*p;break;case"ZYX":this._x=h*c*u-l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u+h*f*p;break;case"YZX":this._x=h*c*u+l*f*p,this._y=l*f*u+h*c*p,this._z=l*c*p-h*f*u,this._w=l*c*u-h*f*p;break;case"XZY":this._x=h*c*u-l*f*p,this._y=l*f*u-h*c*p,this._z=l*c*p+h*f*u,this._w=l*c*u+h*f*p;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],A=t[9],l=t[2],c=t[6],u=t[10],h=n+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-A)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-A)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(A+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(A+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,A=t._y,l=t._z,c=t._w;return this._x=n*c+o*a+s*l-r*A,this._y=s*c+o*A+r*a-n*l,this._z=r*c+o*l+n*A-s*a,this._w=o*c-n*a-s*A-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let A=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);A=Math.sin(A*l)/c,t=Math.sin(t*l)/c,this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+o*t,this._onChangeCallback()}else this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yc=class Yc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,A=e.w,l=2*(o*s-a*n),c=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+A*l+o*u-a*c,this.y=n+A*c+a*l-r*u,this.z=s+A*u+r*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,A=t.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yc.prototype.isVector3=!0;var D=Yc,Ul=new D,Hh=new vn,Jc=class Jc{constructor(e,t,n,s,r,o,a,A,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,l)}set(e,t,n,s,r,o,a,A,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=A,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],f=n[5],p=n[8],_=s[0],m=s[3],d=s[6],v=s[1],T=s[4],w=s[7],E=s[2],M=s[5],g=s[8];return r[0]=o*_+a*v+A*E,r[3]=o*m+a*T+A*M,r[6]=o*d+a*w+A*g,r[1]=l*_+c*v+u*E,r[4]=l*m+c*T+u*M,r[7]=l*d+c*w+u*g,r[2]=h*_+f*v+p*E,r[5]=h*m+f*T+p*M,r[8]=h*d+f*w+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-n*r*c+n*a*A+s*r*l-s*o*A}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8],u=c*o-a*l,h=a*A-c*r,f=l*r-o*A,p=t*u+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*l-c*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(c*t-s*A)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*A-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*o+l*a)+o+e,-s*l,s*A,-s*(-l*o+A*a)+a+t,0,0,1),this}scale(e,t){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jc.prototype.isMatrix3=!0;var wt=Jc,Ol=new wt,Gh=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let i={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$t&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$t&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yo]:{primaries:e,whitePoint:n,transfer:Mo,toXYZ:Gh,fromXYZ:Vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:$t,toXYZ:Gh,fromXYZ:Vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var kt=Fd();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=Mr("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ud=0,Sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zl(s[o].image)):r.push(zl(s[o]))}else r=zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var Od=0,kl=new D,Gn=class i extends zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=qn,o=Gs,a=mi,A=ei,l=i.DEFAULT_ANISOTROPY,c=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Hr(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=A,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Pc;Gn.DEFAULT_ANISOTROPY=1;var Zc=class Zc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=zt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,A=e.elements,l=A[0],c=A[4],u=A[8],h=A[1],f=A[5],p=A[9],_=A[2],m=A[6],d=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,w=(f+1)/2,E=(d+1)/2,M=(c+h)/4,g=(u+_)/4,b=(p+m)/4;return T>w&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=g/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(h-c)*(h-c));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(h-c)/v,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zc.prototype.isVector4=!0;var Ht=Zc,eA=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],A=a.images?a.images[0]:a.image;A.width=e,A.height=t,A.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends eA{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},So=class extends Gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tA=class extends Gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _A=class _A{constructor(e,t,n,s,r,o,a,A,l,c,u,h,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,l,c,u,h,f,p,_,m)}set(e,t,n,s,r,o,a,A,l,c,u,h,f,p,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=A,d[2]=l,d[6]=c,d[10]=u,d[14]=h,d[3]=f,d[7]=p,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _A().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=o*c,f=o*u,p=a*c,_=a*u;t[0]=A*c,t[4]=-A*u,t[8]=l,t[1]=f+p*l,t[5]=h-_*l,t[9]=-a*A,t[2]=_-h*l,t[6]=p+f*l,t[10]=o*A}else if(e.order==="YXZ"){let h=A*c,f=A*u,p=l*c,_=l*u;t[0]=h+_*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*c,t[9]=-a,t[2]=f*a-p,t[6]=_+h*a,t[10]=o*A}else if(e.order==="ZXY"){let h=A*c,f=A*u,p=l*c,_=l*u;t[0]=h-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*c,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*A}else if(e.order==="ZYX"){let h=o*c,f=o*u,p=a*c,_=a*u;t[0]=A*c,t[4]=p*l-f,t[8]=h*l+_,t[1]=A*u,t[5]=_*l+h,t[9]=f*l-p,t[2]=-l,t[6]=a*A,t[10]=o*A}else if(e.order==="YZX"){let h=o*A,f=o*l,p=a*A,_=a*l;t[0]=A*c,t[4]=_-h*u,t[8]=p*u+f,t[1]=u,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=f*u+p,t[10]=h-_*u}else if(e.order==="XZY"){let h=o*A,f=o*l,p=a*A,_=a*l;t[0]=A*c,t[4]=-u,t[8]=l*c,t[1]=h*u+_,t[5]=o*c,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*c,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,kd)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),us.crossVectors(n,si),us.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),us.crossVectors(n,si)),us.normalize(),ca.crossVectors(si,us),s[0]=us.x,s[4]=ca.x,s[8]=si.x,s[1]=us.y,s[5]=ca.y,s[9]=si.y,s[2]=us.z,s[6]=ca.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],f=n[13],p=n[2],_=n[6],m=n[10],d=n[14],v=n[3],T=n[7],w=n[11],E=n[15],M=s[0],g=s[4],b=s[8],B=s[12],P=s[1],U=s[5],N=s[9],F=s[13],O=s[2],X=s[6],Q=s[10],H=s[14],he=s[3],z=s[7],W=s[11],se=s[15];return r[0]=o*M+a*P+A*O+l*he,r[4]=o*g+a*U+A*X+l*z,r[8]=o*b+a*N+A*Q+l*W,r[12]=o*B+a*F+A*H+l*se,r[1]=c*M+u*P+h*O+f*he,r[5]=c*g+u*U+h*X+f*z,r[9]=c*b+u*N+h*Q+f*W,r[13]=c*B+u*F+h*H+f*se,r[2]=p*M+_*P+m*O+d*he,r[6]=p*g+_*U+m*X+d*z,r[10]=p*b+_*N+m*Q+d*W,r[14]=p*B+_*F+m*H+d*se,r[3]=v*M+T*P+w*O+E*he,r[7]=v*g+T*U+w*X+E*z,r[11]=v*b+T*N+w*Q+E*W,r[15]=v*B+T*F+w*H+E*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],A=e[9],l=e[13],c=e[2],u=e[6],h=e[10],f=e[14],p=e[3],_=e[7],m=e[11],d=e[15],v=A*f-l*h,T=a*f-l*u,w=a*h-A*u,E=o*f-l*c,M=o*h-A*c,g=o*u-a*c;return t*(_*v-m*T+d*w)-n*(p*v-m*E+d*M)+s*(p*T-_*E+d*g)-r*(p*w-_*M+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],A=e[2],l=e[6],c=e[10];return t*(o*c-a*l)-n*(r*c-a*A)+s*(r*l-o*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],l=e[7],c=e[8],u=e[9],h=e[10],f=e[11],p=e[12],_=e[13],m=e[14],d=e[15],v=t*a-n*o,T=t*A-s*o,w=t*l-r*o,E=n*A-s*a,M=n*l-r*a,g=s*l-r*A,b=c*_-u*p,B=c*m-h*p,P=c*d-f*p,U=u*m-h*_,N=u*d-f*_,F=h*d-f*m,O=v*F-T*N+w*U+E*P-M*B+g*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/O;return e[0]=(a*F-A*N+l*U)*X,e[1]=(s*N-n*F-r*U)*X,e[2]=(_*g-m*M+d*E)*X,e[3]=(h*M-u*g-f*E)*X,e[4]=(A*P-o*F-l*B)*X,e[5]=(t*F-s*P+r*B)*X,e[6]=(m*w-p*g-d*T)*X,e[7]=(c*g-h*w+f*T)*X,e[8]=(o*N-a*P+l*b)*X,e[9]=(n*P-t*N-r*b)*X,e[10]=(p*M-_*w+d*v)*X,e[11]=(u*w-c*M-f*v)*X,e[12]=(a*B-o*U-A*b)*X,e[13]=(t*U-n*B+s*b)*X,e[14]=(_*T-p*E-m*v)*X,e[15]=(c*E-u*T+h*v)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,A=e.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-s*A,l*A+s*a,0,l*a+s*A,c*a+n,c*A-s*o,0,l*A-s*a,c*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,A=t._w,l=r+r,c=o+o,u=a+a,h=r*l,f=r*c,p=r*u,_=o*c,m=o*u,d=a*u,v=A*l,T=A*c,w=A*u,E=n.x,M=n.y,g=n.z;return s[0]=(1-(_+d))*E,s[1]=(f+w)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(h+d))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(p+T)*g,s[9]=(m-v)*g,s[10]=(1-(h+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=sr.set(s[0],s[1],s[2]).length(),a=sr.set(s[4],s[5],s[6]).length(),A=sr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let l=1/o,c=1/a,u=1/A;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=c,yi.elements[5]*=c,yi.elements[6]*=c,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=A,this}makePerspective(e,t,n,s,r,o,a=fi,A=!1){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(A)p=r/(o-r),_=o*r/(o-r);else if(a===fi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===yr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fi,A=!1){let l=this.elements,c=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(A)p=1/(o-r),_=o/(o-r);else if(a===fi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===yr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_A.prototype.isMatrix4=!0;var Mt=_A,sr=new D,yi=new Mt,zd=new D(0,0,0),kd=new D(1,1,1),us=new D,ca=new D,si=new D,Xh=new Mt,Wh=new vn,ki=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],A=s[1],l=s[5],c=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hd=0,Qh=new D,rr=new vn,Ki=new Mt,ha=new D,co=new D,Gd=new D,Vd=new vn,qh=new D(1,0,0),Yh=new D(0,1,0),Jh=new D(0,0,1),Zh={type:"added"},Xd={type:"removed"},or={type:"childadded",child:null},Hl={type:"childremoved",child:null},Gl=!0,Vl=!0,_n=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new ki,n=new vn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new wt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Gl,this.matrixWorldAutoUpdate=Vl,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(co,ha,this.up):Ki.lookAt(ha,co,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Ki),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zh),or.child=e,this.dispatchEvent(or),or.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xd),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zh),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,Gd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,Vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];r(e.shapes,u)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,l=this.material.length;A<l;A++)a.push(r(e.materials,this.material[A]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(e.animations,A))}}if(t){let a=o(e.geometries),A=o(e.materials),l=o(e.textures),c=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let A=[];for(let l in a){let c=a[l];delete c.metadata,A.push(c)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl=e}};_n.DEFAULT_UP=new D(0,1,0);var Sn=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wd={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&h>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Xl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=kt.workingColorSpace){if(e=Bd(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xl(o,r,e+1/3),this.g=Xl(o,r,e),this.b=Xl(o,r,e-1/3)}return kt.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return kt.workingToColorSpace(kn.copy(this),e),Math.round(zt(kn.r*255,0,255))*65536+Math.round(zt(kn.g*255,0,255))*256+Math.round(zt(kn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.workingToColorSpace(kn.copy(this),t);let n=kn.r,s=kn.g,r=kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,l,c=(a+o)/2;if(a===o)A=0,l=0;else{let u=o-a;switch(l=c<=.5?u/(o+a):u/(2-o-a),o){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return e.h=A,e.s=l,e.l=c,e}getRGB(e,t=kt.workingColorSpace){return kt.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=cn){kt.workingToColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,s=kn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Rs),Mi.s===0&&(Mi.h=Rs.h),Rs.s===0&&(Rs.h=Mi.h);let n=Fl(Mi.h,Rs.h,t),s=Fl(Mi.s,Rs.s,t),r=Fl(Mi.l,Rs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new rt;rt.NAMES=hf;var Eo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Er=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new D,ji=new D,Wl=new D,$i=new D,ar=new D,Ar=new D,Kh=new D,Ql=new D,ql=new D,Yl=new D,Jl=new Ht,Zl=new Ht,Kl=new Ht,Co=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),ji.subVectors(n,t),Wl.subVectors(e,t);let o=wi.dot(wi),a=wi.dot(ji),A=wi.dot(Wl),l=ji.dot(ji),c=ji.dot(Wl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*A-a*c)*h,p=(o*c-a*A)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,s,r,o,a,A){return this.getBarycoord(e,t,n,s,$i)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,$i.x),A.addScaledVector(o,$i.y),A.addScaledVector(a,$i.z),A)}static getInterpolatedAttribute(e,t,n,s,r,o){return Jl.setScalar(0),Zl.setScalar(0),Kl.setScalar(0),Jl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),Kl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jl,r.x),o.addScaledVector(Zl,r.y),o.addScaledVector(Kl,r.z),o}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),ji.subVectors(e,t),wi.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),wi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,n),Ar.subVectors(r,n),Ql.subVectors(e,n);let A=ar.dot(Ql),l=Ar.dot(Ql);if(A<=0&&l<=0)return t.copy(n);ql.subVectors(e,s);let c=ar.dot(ql),u=Ar.dot(ql);if(c>=0&&u<=c)return t.copy(s);let h=A*u-c*l;if(h<=0&&A>=0&&c<=0&&A-c>0)return o=A/(A-c),t.copy(n).addScaledVector(ar,o);Yl.subVectors(e,r);let f=ar.dot(Yl),p=Ar.dot(Yl);if(p>=0&&f<=p)return t.copy(r);let _=f*l-A*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ar,a);let m=c*p-f*u;if(m<=0&&u-c>=0&&f-p>=0)return Kh.subVectors(r,s),a=(u-c)/(u-c+(f-p)),t.copy(s).addScaledVector(Kh,a);let d=1/(m+_+h);return o=_*d,a=h*d,t.copy(n).addScaledVector(ar,o).addScaledVector(Ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ho),fa.subVectors(this.max,ho),lr.subVectors(e.a,ho),cr.subVectors(e.b,ho),hr.subVectors(e.c,ho),!jl(Qd,lr,cr,hr,fa)))return!1;fs.subVectors(cr,lr),ds.subVectors(hr,cr),Ds.subVectors(lr,hr);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Ds.z,Ds.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Ds.z,0,-Ds.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Ds.y,Ds.x,0];return jl(t,lr,cr,hr,fa)?(da.crossVectors(fs,ds),t=[da.x,da.y,da.z],jl(t,lr,cr,hr,fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new D,new D,new D,new D,new D,new D,new D,new D],Si=new D,ua=new bi,lr=new D,cr=new D,hr=new D,fs=new D,ds=new D,Ds=new D,ho=new D,fa=new D,da=new D,Is=new D,Qd=[1,0,0,0,1,0,0,0,1];function jl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),A=e.dot(Is),l=t.dot(Is),c=n.dot(Is);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>a)return!1}return!0}var wn=new D,pa=new vt,qd=0,ai=class extends zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=of,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?Gc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ld(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.array)}};var ms=class extends ai{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cr=class extends ai{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends ai{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yd=new bi,uo=new D,$l=new D,di=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add($l)),this.expandByPoint(uo.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jd=0,ui=new Mt,ec=new _n,ur=new D,ri=new bi,fo=new bi,Li=new D,ma=new D,ga=new D,sn=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rd(e)?Cr:ms)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,ri.min),ga.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(ma.addVectors(ri.min,fo.min),ga.addVectors(ri.max,fo.max),ri.expandByPoint(ma),ri.expandByPoint(ga)):(ri.expandByPoint(fo.min),ri.expandByPoint(fo.max))}ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Li));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],A=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Li.fromBufferAttribute(a,l),A&&(ur.fromBufferAttribute(e,l),Li.add(ur)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ai(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],A=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new D,A[B]=new D;let c=new D,u=new D,h=new D,f=new vt,p=new vt,_=new vt,m=new D,d=new D;function v(B,P,U){l[B]=l[P]=l[U]=1,c.fromBufferAttribute(n,B),u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,U),f.fromBufferAttribute(r,B),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,U),u.sub(c),h.sub(c),p.sub(f),_.sub(f);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(N),d.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(N),a[B].add(m),a[P].add(m),a[U].add(m),A[B].add(d),A[P].add(d),A[U].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let B=0,P=T.length;B<P;++B){let U=T[B],N=U.start,F=U.count;for(let O=N,X=Math.min(e.count,N+F);O<X;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let w=new D,E=new D,M=new D,g=new D;function b(B){M.fromBufferAttribute(s,B),g.copy(M);let P=a[B];w.copy(P),w.sub(M.multiplyScalar(M.dot(P))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),E.crossVectors(g,P);let N=E.dot(A[B])<0?-1:1;o.setXYZW(B,w.x,w.y,w.z,N)}for(let B=0,P=n.count;B<P;++B)l[B]&&b(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ai(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new D,r=new D,o=new D,a=new D,A=new D,l=new D,c=new D,u=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,p),A.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(c),A.add(c),l.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,A.x,A.y,A.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(a,A){let l=a.array,c=a.itemSize,u=a.normalized,h=new l.constructor(A.length*c),f=0,p=0;for(let _=0,m=A.length;_<m;_++){a.isInterleavedBufferAttribute?f=A[_]*a.data.stride+a.offset:f=A[_]*c;for(let d=0;d<c;d++)h[p++]=l[f++]}return new ai(h,c,u)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],l=e(A,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let A=[],l=r[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],f=e(h,n);A.push(f)}t.morphAttributes[a]=A}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let l=n[A];e.data.attributes[A]=l.toJSON(e.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];c.push(f.toJSON(e.data))}c.length>0&&(s[A]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],u=r[l];for(let h=0,f=u.length;h<f;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tc=new D,Zd=new D,Kd=new wt,oi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tc.subVectors(n,t).cross(Zd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kd.getNormalMatrix(e),s=this.coplanarPoint(tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jd=0,Ei=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Or,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Mc,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new D,nc=new D,xa=new D,va=new D,Ns=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nc.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),va.copy(this.origin).sub(nc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=va.dot(this.direction),A=-va.dot(xa),l=va.lengthSq(),c=Math.abs(1-o*o),u,h,f,p;if(c>0)if(u=o*A-a,h=o*a-A,p=r*c,u>=0)if(h>=-p)if(h<=p){let _=1/c;u*=_,h*=_,f=u*(u+o*h+2*a)+h*(o*u+h+2*A)+l}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;else h<=-p?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-A),r),f=-u*u+h*(h+2*A)+l):h<=p?(u=0,h=Math.min(Math.max(-r,-A),r),f=h*(h+2*A)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-A),r),f=-u*u+h*(h+2*A)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nc).addScaledVector(xa,h),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),c>=0?(r=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(r=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-h.z)*u,A=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,A=(e.min.z-h.z)*u),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,A=a.x,l=a.y,c=a.z,u=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,d=n.x-o.x,v=n.y-o.y,T=n.z-o.z,w=Math.abs(A),E=Math.abs(l),M=Math.abs(c),g,b,B,P,U,N,F,O,X,Q,H,he;if(w>=E&&w>=M?(B=A,N=u,X=p,he=d,A>=0?(g=l,b=c,P=h,U=f,F=_,O=m,Q=v,H=T):(g=c,b=l,P=f,U=h,F=m,O=_,Q=T,H=v)):E>=M?(B=l,N=h,X=_,he=v,l>=0?(g=c,b=A,P=f,U=u,F=m,O=p,Q=T,H=d):(g=A,b=c,P=u,U=f,F=p,O=m,Q=d,H=T)):(B=c,N=f,X=m,he=T,c>=0?(g=A,b=l,P=u,U=h,F=p,O=_,Q=d,H=v):(g=l,b=A,P=h,U=u,F=_,O=p,Q=v,H=d)),B===0)return null;let z=g/B,W=b/B,se=1/B,te=P-z*N,Re=U-W*N,G=F-z*X,J=O-W*X,ae=Q-z*he,be=H-W*he,de=ae*J-be*G,Ce=te*be-Re*ae,lt=G*Re-J*te;if(s){if(de<0||Ce<0||lt<0)return null}else if((de<0||Ce<0||lt<0)&&(de>0||Ce>0||lt>0))return null;let Oe=de+Ce+lt;if(Oe===0)return null;let Ge=se*(de*N+Ce*X+lt*he);return(Oe>0?Ge<0:Ge>0)?null:this.at(Ge/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=MA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jh=new Mt,Bs=new Ns,_a=new di,$h=new D,ya=new D,Ma=new D,wa=new D,eu=new D,tu=new D,nu=new D,Sa=new vt,ba=new vt,Ea=new vt,ic=new Ht,Ca=new Ht,iu=new D,Ta=new D,et=class extends _n{constructor(e=new sn,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let A=this.morphTargetInfluences;if(o&&A){Ca.setScalar(0);for(let l=0,c=o.length;l<c;l++){let u=A[l];u!==0&&(ic.fromBufferAttribute(o[l],t),a?Ca.addScaledVector(ic,u):Ca.addScaledVector(ic.sub(n),u))}n.add(Ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(_a.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(_a,$h)===null||Bs.origin.distanceToSquared($h)>(e.far-e.near)**2))&&(jh.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],d=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,E=T;w<E;w+=3){let M=a.getX(w),g=a.getX(w+1),b=a.getX(w+2);s=Pa(this,d,e,n,l,c,u,M,g,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,d=_;m<d;m+=3){let v=a.getX(m),T=a.getX(m+1),w=a.getX(m+2);s=Pa(this,o,e,n,l,c,u,v,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],d=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(A.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,E=T;w<E;w+=3){let M=w,g=w+1,b=w+2;s=Pa(this,d,e,n,l,c,u,M,g,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(A.count,f.start+f.count);for(let m=p,d=_;m<d;m+=3){let v=m,T=m+1,w=m+2;s=Pa(this,o,e,n,l,c,u,v,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function $d(i,e,t,n,s,r,o,a){let A;if(e.side===Bn?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,e.side===Ms,a),A===null)return null;Ta.copy(a),Ta.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ta);return l<t.near||l>t.far?null:{distance:l,point:Ta.clone(),object:i}}function Pa(i,e,t,n,s,r,o,a,A,l){i.getVertexAttribute("position",a,ya),i.getVertexAttribute("position",A,Ma),i.getVertexAttribute("position",l,wa);let c=$d(i,e,t,n,ya,Ma,wa,iu);if(c){let u=new D;Co.getBarycoord(iu,ya,Ma,wa,u),s&&(i.getVertexAttribute("uv",a,Sa),i.getVertexAttribute("uv",A,ba),i.getVertexAttribute("uv",l,Ea),c.uv=new vt().addScaledVector(Sa,u.x).addScaledVector(ba,u.y).addScaledVector(Ea,u.z)),r&&(i.getVertexAttribute("uv1",a,Sa),i.getVertexAttribute("uv1",A,ba),i.getVertexAttribute("uv1",l,Ea),c.uv1=new vt().addScaledVector(Sa,u.x).addScaledVector(ba,u.y).addScaledVector(Ea,u.z)),o&&(i.getVertexAttribute("normal",a,eu),i.getVertexAttribute("normal",A,tu),i.getVertexAttribute("normal",l,nu),c.normal=new D().addScaledVector(eu,u.x).addScaledVector(tu,u.y).addScaledVector(nu,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:A,c:l,normal:new D,materialIndex:0};Co.getNormal(ya,Ma,wa,h.normal),c.face=h,c.barycoord=u}return c}var po=new Ht,su=new Ht,ru=new Ht,ou=new Ht,mo=new Ht,Ra=new D,sc=new di,au=new Mt,rc=new Ns,To=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ac,this.bindMatrix=new Mt,this.bindMatrixInverse=new Mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(s),e.ray.intersectsSphere(sc)!==!1&&(au.copy(s).invert(),rc.copy(e.ray).applyMatrix4(au),!(this.boundingBox!==null&&rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(mo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,mo),n.x=mo.x,n.y=mo.y,n.z=mo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ac?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ju?this.bindMatrixInverse.copy(this.bindMatrix).invert():dt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;su.fromBufferAttribute(s.attributes.skinIndex,e),ru.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(po.copy(t),t.set(0,0,0,0)):(po.set(t.x,t.y,t.z,1),t.set(0,0,0)),po.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ru.getComponent(r);if(o!==0){let a=su.getComponent(r);ou.copy(po).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(ou,o)}}return t.isVector4&&(t.w=po.w),t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends _n{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pr=class extends Gn{constructor(e=null,t=1,n=1,s,r,o,a,A,l=dn,c=dn,u,h){super(null,o,a,A,l,c,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Au=new Mt,ep=new Mt,Po=class i{constructor(e=[],t=[]){this.uuid=Hr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){dt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Mt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ep;Au.multiplyMatrices(a,t[r]),Au.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pr(t,e,e,mi,Vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(dt("Skeleton: No bone found with UUID:",r),o=new Tr),this.bones.push(o),this.boneInverses.push(new Mt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},gs=class extends ai{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new Mt,lu=new Mt,Da=[],cu=new bi,tp=new Mt,go=new et,xo=new di,is=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),cu.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),xo.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),lu.multiplyMatrices(n,fr),go.matrixWorld=lu,go.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){let A=Da[o];A.instanceId=r,A.object=this,t.push(A)}Da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(s*this.count),s,this.count,CA,Vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*e;return r[A]=a,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new di,np=new vt(.5,.5),Ia=new D,xs=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],A=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],p=r[8],_=r[9],m=r[10],d=r[11],v=r[12],T=r[13],w=r[14],E=r[15];if(s[0].setComponents(l-o,f-c,d-p,E-v).normalize(),s[1].setComponents(l+o,f+c,d+p,E+v).normalize(),s[2].setComponents(l+a,f+u,d+_,E+T).normalize(),s[3].setComponents(l-a,f-u,d-_,E-T).normalize(),n)s[4].setComponents(A,h,m,w).normalize(),s[5].setComponents(l-A,f-h,d-m,E-w).normalize();else if(s[4].setComponents(l-A,f-h,d-m,E-w).normalize(),t===fi)s[5].setComponents(l+A,f+h,d+m,E+w).normalize();else if(t===yr)s[5].setComponents(A,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=np.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ia.x=s.normal.x>0?e.max.x:e.min.x,Ia.y=s.normal.y>0?e.max.y:e.min.y,Ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new Mt,nA=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xs),n[s].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new xs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fs=class extends Ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},iA=new D,sA=new D,uu=new Mt,vo=new Ns,Ba=new di,oc=new D,fu=new D,rA=class extends _n{constructor(e=new sn,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)iA.fromBufferAttribute(t,s-1),sA.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=iA.distanceTo(sA);e.setAttribute("lineDistance",new pt(n,1))}else dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,e.ray.intersectsSphere(Ba)===!1)return;uu.copy(s).invert(),vo.copy(e.ray).applyMatrix4(uu);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=l){let d=c.getX(_),v=c.getX(_+1),T=La(this,e,vo,A,d,v,_);T&&t.push(T)}if(this.isLineLoop){let _=c.getX(p-1),m=c.getX(f),d=La(this,e,vo,A,_,m,p-1);d&&t.push(d)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=l){let d=La(this,e,vo,A,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){let _=La(this,e,vo,A,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function La(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(iA.fromBufferAttribute(a,s),sA.fromBufferAttribute(a,r),t.distanceSqToSegment(iA,sA,oc,fu)>n)return;oc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(oc);if(!(l<e.near||l>e.far))return{distance:l,point:fu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var du=new D,pu=new D,Rr=class extends rA{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)du.fromBufferAttribute(t,s),pu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+du.distanceTo(pu);e.setAttribute("lineDistance",new pt(n,1))}else dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Dr=class extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mu=new Mt,fc=new Ns,Na=new di,Fa=new D,Ro=class extends _n{constructor(e=new sn,t=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;mu.copy(s).invert(),fc.copy(e.ray).applyMatrix4(mu);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=h,_=f;p<_;p++){let m=l.getX(p);Fa.fromBufferAttribute(u,m),gu(Fa,m,A,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=h,_=f;p<_;p++)Fa.fromBufferAttribute(u,p),gu(Fa,p,A,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gu(i,e,t,n,s,r,o){let a=fc.distanceSqToPoint(i);if(a<t){let A=new D;fc.closestPointToPoint(i,A),A.applyMatrix4(n);let l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Do=class extends Gn{constructor(e=[],t=rs,n,s,r,o,a,A,l,c){super(e,t,n,s,r,o,a,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jn=class extends Gn{constructor(e,t,n,s,r,o,a,A,l){super(e,t,n,s,r,o,a,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends Gn{constructor(e,t,n=Ci,s,r,o,a=dn,A=dn,l,c=Oi,u=1){if(c!==Oi&&c!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,o,a,A,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Io=class extends ss{constructor(e,t=Ci,n=rs,s,r,o=dn,a=dn,A,l=Oi){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,s,r,o,a,A,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bo=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rn=class i extends sn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],l=[],c=[],u=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(u,2));function p(_,m,d,v,T,w,E,M,g,b,B){let P=w/g,U=E/b,N=w/2,F=E/2,O=M/2,X=g+1,Q=b+1,H=0,he=0,z=new D;for(let W=0;W<Q;W++){let se=W*U-F;for(let te=0;te<X;te++){let Re=te*P-N;z[_]=Re*v,z[m]=se*T,z[d]=O,l.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[d]=M>0?1:-1,c.push(z.x,z.y,z.z),u.push(te/g),u.push(1-W/b),H+=1}}for(let W=0;W<b;W++)for(let se=0;se<g;se++){let te=h+se+X*W,Re=h+se+X*(W+1),G=h+(se+1)+X*(W+1),J=h+(se+1)+X*W;A.push(te,Re,J),A.push(Re,G,J),he+=6}a.addGroup(f,he,B),f+=he,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Hi=class i extends sn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],A=[],l=[],c=t/2,u=Math.PI/2*e,h=t,f=2*u+h,p=n*2+r,_=s+1,m=new D,d=new D;for(let v=0;v<=p;v++){let T=0,w=0,E=0,M=0;if(v<=n){let B=v/n,P=B*Math.PI/2;w=-c-e*Math.cos(P),E=e*Math.sin(P),M=-e*Math.cos(P),T=B*u}else if(v<=n+r){let B=(v-n)/r;w=-c+B*t,E=e,M=0,T=u+B*h}else{let B=(v-n-r)/n,P=B*Math.PI/2;w=c+e*Math.sin(P),E=e*Math.cos(P),M=e*Math.sin(P),T=u+h+B*u}let g=Math.max(0,Math.min(1,T/f)),b=0;v===0?b=-.5/s:v===p&&(b=.5/s);for(let B=0;B<=s;B++){let P=B/s,U=P*Math.PI*2,N=Math.sin(U),F=Math.cos(U);d.x=-E*F,d.y=w,d.z=E*N,a.push(d.x,d.y,d.z),m.set(-E*F,M,E*N),m.normalize(),A.push(m.x,m.y,m.z),l.push(P+b,g)}if(v>0){let B=(v-1)*_;for(let P=0;P<s;P++){let U=B+P,N=B+P+1,F=v*_+P,O=v*_+P+1;o.push(U,N,F),o.push(N,O,F)}}}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(A,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Us=class i extends sn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],A=[],l=new D,c=new vt;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,A.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ai=class i extends sn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],h=[],f=[],p=0,_=[],m=n/2,d=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(c),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(f,2));function v(){let w=new D,E=new D,M=0,g=(t-e)/n;for(let b=0;b<=r;b++){let B=[],P=b/r,U=P*(t-e)+e;for(let N=0;N<=s;N++){let F=N/s,O=F*A+a,X=Math.sin(O),Q=Math.cos(O);E.x=U*X,E.y=-P*n+m,E.z=U*Q,u.push(E.x,E.y,E.z),w.set(X,g,Q).normalize(),h.push(w.x,w.y,w.z),f.push(F,1-P),B.push(p++)}_.push(B)}for(let b=0;b<s;b++)for(let B=0;B<r;B++){let P=_[B][b],U=_[B+1][b],N=_[B+1][b+1],F=_[B][b+1];(e>0||B!==0)&&(c.push(P,U,F),M+=3),(t>0||B!==r-1)&&(c.push(U,N,F),M+=3)}l.addGroup(d,M,0),d+=M}function T(w){let E=p,M=new vt,g=new D,b=0,B=w===!0?e:t,P=w===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*P,0),h.push(0,P,0),f.push(.5,.5),p++;let U=p;for(let N=0;N<=s;N++){let O=N/s*A+a,X=Math.cos(O),Q=Math.sin(O);g.x=B*Q,g.y=m*P,g.z=B*X,u.push(g.x,g.y,g.z),h.push(0,P,0),M.x=X*.5+.5,M.y=Q*.5*P+.5,f.push(M.x,M.y),p++}for(let N=0;N<s;N++){let F=E+N,O=U+N;w===!0?c.push(O,O+1,F):c.push(O+1,O,F),b+=3}l.addGroup(d,b,w===!0?1:2),d+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Lo=class i extends sn{constructor(e=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=zt(s,0,Math.PI*2);let r=[],o=[],a=[],A=[],l=[],c=1/t,u=new D,h=new vt,f=new D,p=new D,_=new D,m=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,f.x=d*1,f.y=-m,f.z=d*0,_.copy(f),f.normalize(),A.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),A.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,f.x=d*1,f.y=-m,f.z=d*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),A.push(f.x,f.y,f.z),_.copy(p)}for(let v=0;v<=t;v++){let T=n+v*c*s,w=Math.sin(T),E=Math.cos(T);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*w,u.y=e[M].y,u.z=e[M].x*E,o.push(u.x,u.y,u.z),h.x=v/t,h.y=M/(e.length-1),a.push(h.x,h.y);let g=A[3*M+0]*w,b=A[3*M+1],B=A[3*M+0]*E;l.push(g,b,B)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let w=T+v*e.length,E=w,M=w+e.length,g=w+e.length+1,b=w+1;r.push(E,M,b),r.push(g,b,M)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var bn=class i extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),A=Math.floor(s),l=a+1,c=A+1,u=e/a,h=t/A,f=[],p=[],_=[],m=[];for(let d=0;d<c;d++){let v=d*h-o;for(let T=0;T<l;T++){let w=T*u-r;p.push(w,-v,0),_.push(0,0,1),m.push(T/a),m.push(1-d/A)}}for(let d=0;d<A;d++)for(let v=0;v<a;v++){let T=v+l*d,w=v+l*(d+1),E=v+1+l*(d+1),M=v+1+l*d;f.push(T,w,M),f.push(w,E,M)}this.setIndex(f),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var $n=class i extends sn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),l=0,c=[],u=new D,h=new D,f=[],p=[],_=[],m=[];for(let d=0;d<=n;d++){let v=[],T=d/n,w=o+T*a,E=e*Math.cos(w),M=Math.sqrt(e*e-E*E),g=0;d===0&&o===0?g=.5/t:d===n&&A===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){let B=b/t,P=s+B*r;u.x=-M*Math.cos(P),u.y=E,u.z=M*Math.sin(P),p.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(B+g,1-T),v.push(l++)}c.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let T=c[d][v+1],w=c[d][v],E=c[d+1][v],M=c[d+1][v+1];(d!==0||o>0)&&f.push(T,w,M),(d!==n-1||A<Math.PI)&&f.push(w,E,M)}this.setIndex(f),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ir=class i extends sn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let A=[],l=[],c=[],u=[],h=new D,f=new D,p=new D;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let d=0;d<=s;d++){let v=d/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),u.push(d/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let d=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,w=(s+1)*_+m;A.push(d,v,w),A.push(v,T,w)}this.setIndex(A),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xu(s))s.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=Xs(i[t]);for(let s in n)e[s]=n[s]}return e}function xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}var Al={clone:Xs,merge:Xn},sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oA=class extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},en=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Os=class extends Ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=MA,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},aA=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},AA=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lA=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hc:r=e,a=2*t-n;break;case uc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case hc:o=e,A=2*n-t;break;case uc:o=1,A=n+s[1]-s[0];break;default:o=e-1,A=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(A-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,d=-h*m+2*h*_-h*p,v=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,T=(-1-f)*m+(1.5+f)*_+.5*p,w=f*m-f*_;for(let E=0;E!==a;++E)r[E]=d*o[c+E]+v*o[l+E]+T*o[A+E]+w*o[u+E];return r}},cA=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=(n-t)/(s-t),u=1-c;for(let h=0;h!==a;++h)r[h]=o[l+h]*u+o[A+h]*c;return r}},hA=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},uA=class extends vs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,l=A-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[A+m]*p;return r}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[l+p],m=o[A+p],d=f*h+p*2,v=u[d],T=u[d+1],w=e*h+p*2,E=c[w],M=c[w+1],g=ap(n,t,v,E,s);r[p]=uf(g,_,T,M,m)}return r}};function uf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function op(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ap(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=uf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let A=op(r,e,t,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-a/A))}return r}var li=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ua(e.settings)&&(n.settings={inTangents:dr(e.settings.inTangents,Array),outTangents:dr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uA(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case ja:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case lc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ua(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ua(this.settings)&&(_u(this.settings.inTangents,e),_u(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){xt("KeyframeTrack: Time is not a valid number.",this,a,A),e=!1;break}if(o!==null&&o>A){xt("KeyframeTrack: Out of order keys.",this,a,A,o),e=!1;break}o=A}if(s!==void 0&&Id(s))for(let a=0,A=s.length;a!==A;++a){let l=s[a];if(isNaN(l)){xt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=e.length-1,o=1;for(let a=1;a<r;++a){let A=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(s)A=!0;else{let u=a*n,h=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[h+p]||_!==t[f+p]){A=!0;break}}}if(A){if(a!==o){e[o]=e[a];let u=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,A=o*n,l=0;l!==n;++l)t[A+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _u(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=ja;var _s=class extends li{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=_o;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var fA=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};fA.prototype.ValueTypeName="color";var dA=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};dA.prototype.ValueTypeName="number";var pA=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-t)/(s-t),l=e*a;for(let c=l+a;l!==c;l+=4)vn.slerpFlat(r,0,o,l-a,o,l,A);return r}},No=class extends li{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pA(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends li{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=_o;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var mA=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};mA.prototype.ValueTypeName="vector";var Va={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(yu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!yu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function yu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var gA=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,A,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new gA,Br=class{constructor(e){this.manager=e!==void 0?e:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Br.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=new WeakMap,xA=class extends Br{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Va.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=pr.get(o);u===void 0&&(u=[],pr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Mr("img");function A(){c(),t&&t(this);let u=pr.get(this)||[];for(let h=0;h<u.length;h++){let f=u[h];f.onLoad&&f.onLoad(this)}pr.delete(this),r.manager.itemEnd(e)}function l(u){c(),s&&s(u),Va.remove(`image:${e}`);let h=pr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(u)}pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){a.removeEventListener("load",A,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Va.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Fo=class extends Br{constructor(e){super(e)}load(e,t,n,s){let r=new Gn,o=new xA(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Lr=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Uo=class extends Lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ac=new Mt,Mu=new D,wu=new D,Oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mu),wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ac,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===yr||e.reversedDepth?t.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oa=new D,za=new vn,Ni=new D,zo=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oa,za,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,za,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Oa,za,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,za,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ps=new D,Su=new vt,bu=new vt,Hn=class extends zo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Su,bu),t.subVectors(bu,Su)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/A,t-=o.offsetY*n/l,s*=o.width/A,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dc=class extends Oo{constructor(){super(new Hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=wo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ko=class extends Lr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Ho=class extends zo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,A=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,A=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pc=class extends Oo{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends Lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new pc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var mr=-90,gr=1,Fr=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Hn(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new Hn(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new Hn(mr,gr,e,t);a.layers=this.layers,this.add(a);let A=new Hn(mr,gr,e,t);A.layers=this.layers,this.add(A);let l=new Hn(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,A]=t;for(let l of t)this.remove(l);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vA=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xc="\\[\\]\\.:\\/",Ap=new RegExp("["+Xc+"]","g"),Wc="[^"+Xc+"]",lp="[^"+Xc.replace("\\.","")+"]",cp=/((?:WC+[\/:])*)/.source.replace("WC",Wc),hp=/(WCOD+)?/.source.replace("WCOD",lp),up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),dp=new RegExp("^"+cp+hp+up+fp+"$"),pp=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],mc=class{constructor(e,t,n){let s=n||An.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},An=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(e){let t=dp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let A=n(a.children);if(A)return A}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(t.objectIndex)||ka.includes(s)||ka.includes(r)){xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};An.Composite=mc;An.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};An.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};An.prototype.GetterByBindingType=[An.prototype._getValue_direct,An.prototype._getValue_array,An.prototype._getValue_arrayElement,An.prototype._getValue_toArray];An.prototype.SetterByBindingTypeAndVersioning=[[An.prototype._setValue_direct,An.prototype._setValue_direct_setNeedsUpdate,An.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[An.prototype._setValue_array,An.prototype._setValue_array_setNeedsUpdate,An.prototype._setValue_array_setMatrixWorldNeedsUpdate],[An.prototype._setValue_arrayElement,An.prototype._setValue_arrayElement_setNeedsUpdate,An.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[An.prototype._setValue_fromArray,An.prototype._setValue_fromArray_setNeedsUpdate,An.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yv=new Float32Array(1);var Kc=class Kc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Kc.prototype.isMatrix2=!0;var gc=Kc;function Qc(i,e,t,n){let s=mp(n);switch(t){case Nc:return i*e;case CA:return i*e/s.components*s.byteLength;case TA:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case PA:return i*e*2/s.components*s.byteLength;case Fc:return i*e*3/s.components*s.byteLength;case mi:return i*e*4/s.components*s.byteLength;case RA:return i*e*4/s.components*s.byteLength;case Wo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case IA:case LA:return Math.max(i,16)*Math.max(e,8)/4;case DA:case BA:return Math.max(i,8)*Math.max(e,8)/2;case NA:case FA:case OA:case zA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case UA:case Jo:case kA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case HA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case GA:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case VA:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case XA:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case WA:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case QA:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qA:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case YA:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case JA:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ZA:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case KA:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jA:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $A:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zo:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mp(i){switch(i){case ei:case Dc:return{byteLength:1,components:1};case kr:case Ic:case ci:return{byteLength:2,components:1};case bA:case EA:return{byteLength:2,components:4};case Ci:case SA:case Vn:return{byteLength:4,components:1};case Bc:case Lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yA}}));typeof window!="undefined"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yA);function Nf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wp(i){let e=new WeakMap;function t(A,l){let c=A.array,u=A.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),A.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:A.version,size:h}}function n(A,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,A),h.length===0)i.bufferSubData(c,0,u);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let _=h[f],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),e.get(A)}function o(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=e.get(A);l&&(i.deleteBuffer(l.buffer),e.delete(A))}function a(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let u=e.get(A);(!u||u.version<A.version)&&e.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let c=e.get(A);if(c===void 0)e.set(A,t(A,l));else if(c.version<A.version){if(c.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,A,l),c.version=A.version}}return{get:r,remove:o,update:a}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pm=`#ifdef USE_ANISOTROPY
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,ym=`uniform sampler2D dfgLUT;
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
}`,Mm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bm=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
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
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform float backgroundBlurriness;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,k0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Sp,alphahash_pars_fragment:bp,alphamap_fragment:Ep,alphamap_pars_fragment:Cp,alphatest_fragment:Tp,alphatest_pars_fragment:Pp,aomap_fragment:Rp,aomap_pars_fragment:Dp,batching_pars_vertex:Ip,batching_vertex:Bp,begin_vertex:Lp,beginnormal_vertex:Np,bsdfs:Fp,iridescence_fragment:Up,bumpmap_pars_fragment:Op,clipping_planes_fragment:zp,clipping_planes_pars_fragment:kp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Gp,color_fragment:Vp,color_pars_fragment:Xp,color_pars_vertex:Wp,color_vertex:Qp,common:qp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Jp,displacementmap_vertex:Zp,emissivemap_fragment:Kp,emissivemap_pars_fragment:jp,colorspace_fragment:$p,colorspace_pars_fragment:em,envmap_fragment:tm,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:pm,envmap_vertex:rm,fog_vertex:om,fog_pars_vertex:am,fog_fragment:Am,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:fm,lights_pars_begin:dm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:xm,lights_phong_pars_fragment:vm,lights_physical_fragment:_m,lights_physical_pars_fragment:ym,lights_fragment_begin:Mm,lights_fragment_maps:wm,lights_fragment_end:Sm,lightprobes_pars_fragment:bm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Pm,map_fragment:Rm,map_pars_fragment:Dm,map_particle_fragment:Im,map_particle_pars_fragment:Bm,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Fm,morphcolor_vertex:Um,morphnormal_vertex:Om,morphtarget_pars_vertex:zm,morphtarget_vertex:km,normal_fragment_begin:Hm,normal_fragment_maps:Gm,normal_pars_fragment:Vm,normal_pars_vertex:Xm,normal_vertex:Wm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Zm,opaque_fragment:Km,packing:jm,premultiplied_alpha_fragment:$m,project_vertex:e0,dithering_fragment:t0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:o0,shadowmap_vertex:a0,shadowmask_pars_fragment:A0,skinbase_vertex:l0,skinning_pars_vertex:c0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:f0,specularmap_pars_fragment:d0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:x0,uv_pars_fragment:v0,uv_pars_vertex:_0,uv_vertex:y0,worldpos_vertex:M0,background_vert:w0,background_frag:S0,backgroundCube_vert:b0,backgroundCube_frag:E0,cube_vert:C0,cube_frag:T0,depth_vert:P0,depth_frag:R0,distance_vert:D0,distance_frag:I0,equirect_vert:B0,equirect_frag:L0,linedashed_vert:N0,linedashed_frag:F0,meshbasic_vert:U0,meshbasic_frag:O0,meshlambert_vert:z0,meshlambert_frag:k0,meshmatcap_vert:H0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:X0,meshphong_vert:W0,meshphong_frag:Q0,meshphysical_vert:q0,meshphysical_frag:Y0,meshtoon_vert:J0,meshtoon_frag:Z0,points_vert:K0,points_frag:j0,shadow_vert:$0,shadow_frag:eg,sprite_vert:tg,sprite_frag:ng},ea=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Do(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:ks});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===Gs&&(t.minFilter=qn),new Fr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},hl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new et(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===rs||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ul(i,e,t){return new ea(i,{minFilter:Gs,generateMipmaps:e,type:ci,colorSpace:yo,depthBuffer:t})}function Xr(i,e,t){return new pi({name:i,uniforms:e,vertexShader:Bt.cube_vert,fragmentShader:t,side:Bn,blending:ks,depthTest:!1,depthWrite:!1})}function df(i){return Xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pf(i){return Xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ig=256,mf=256,sg=512,eh=class{constructor(e){this._cubeMapGenerator=new hl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(al(6/r),16),ig),a=Math.min(2*o,mf),A=2/a,l=2/o,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ul(o,!1,!1),n.texture.minFilter=qn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rg());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*c/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===rs||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(al(s),mf),sg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function rg(){return Xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Wi={basic:{uniforms:Xn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Xn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Xn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Xn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Xn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new rt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Xn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Xn([He.points,He.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Xn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Xn([He.common,He.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Xn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Xn([He.sprite,He.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:Xn([He.common,He.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:Xn([He.lights,He.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Wi.physical={uniforms:Xn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var ll={r:0,b:0,g:0},og=new Mt,Ff=new wt;Ff.set(-1,0,0,0,1,0,0,0,1);function ag(i,e,t,n,s,r){let o=new rt(0),a=s===!0?0:1,A,l,c=null,u=0,h=null,f=new WeakMap,p=null;function _(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let g=M.mapping;(g===rs||g===ws||g===Vo||g===Xo)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=e.get(M)}return M}function m(E){let M=E.background,g=f.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(E,g));let b=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==b){let B=M.image;if(!(B&&(M.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;p===null&&(p=new eh(i)),g.renderTarget=p.fromTexture(M,b,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function d(E){let M=!1,g=_(E);g===null?T(o,a):g&&g.isColor&&(T(g,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,M){let g=_(M);g&&g.isCubeTexture?(l===void 0&&(l=new et(new rn(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Xs(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,B,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ff),l.material.toneMapped=kt.getTransfer(g.colorSpace)!==$t,(c!==g||u!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,c=g,u=g.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(A===void 0&&(A=new et(new bn(2,2),new pi({name:"BackgroundMaterial",uniforms:Xs(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=g,A.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,A.material.toneMapped=kt.getTransfer(g.colorSpace)!==$t,g.matrixAutoUpdate===!0&&g.updateMatrix(),A.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||u!==g.version||h!==i.toneMapping)&&(A.material.needsUpdate=!0,c=g,u=g.version,h=i.toneMapping),A.layers.enableAll(),E.unshift(A,A.geometry,A.material,0,0,null))}function T(E,M){E.getRGB(ll,Vc(i)),t.buffers.color.setClear(ll.r,ll.g,ll.b,M,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,T(o,a)},render:d,addToRenderList:v,dispose:w}}function Ag(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(U,N,F,O,X){let Q=!1,H=u(U,O,F,N);r!==H&&(r=H,l(r.object)),Q=f(U,O,F,X),Q&&p(U,O,F,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,w(U,N,F,O),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function A(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function c(U){return i.deleteVertexArray(U)}function u(U,N,F,O){let X=O.wireframe===!0,Q=n[N.id];Q===void 0&&(Q={},n[N.id]=Q);let H=U.isInstancedMesh===!0?U.id:0,he=Q[H];he===void 0&&(he={},Q[H]=he);let z=he[F.id];z===void 0&&(z={},he[F.id]=z);let W=z[X];return W===void 0&&(W=h(A()),z[X]=W),W}function h(U){let N=[],F=[],O=[];for(let X=0;X<t;X++)N[X]=0,F[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:O,object:U,attributes:{},index:null}}function f(U,N,F,O){let X=r.attributes,Q=N.attributes,H=0,he=F.getAttributes();for(let z in he)if(he[z].location>=0){let se=X[z],te=Q[z];if(te===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),se===void 0||se.attribute!==te||te&&se.data!==te.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function p(U,N,F,O){let X={},Q=N.attributes,H=0,he=F.getAttributes();for(let z in he)if(he[z].location>=0){let se=Q[z];se===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(se=U.instanceColor));let te={};te.attribute=se,se&&se.data&&(te.data=se.data),X[z]=te,H++}r.attributes=X,r.attributesNum=H,r.index=O}function _(){let U=r.newAttributes;for(let N=0,F=U.length;N<F;N++)U[N]=0}function m(U){d(U,0)}function d(U,N){let F=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;F[U]=1,O[U]===0&&(i.enableVertexAttribArray(U),O[U]=1),X[U]!==N&&(i.vertexAttribDivisor(U,N),X[U]=N)}function v(){let U=r.newAttributes,N=r.enabledAttributes;for(let F=0,O=N.length;F<O;F++)N[F]!==U[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function T(U,N,F,O,X,Q,H){H===!0?i.vertexAttribIPointer(U,N,F,X,Q):i.vertexAttribPointer(U,N,F,O,X,Q)}function w(U,N,F,O){_();let X=O.attributes,Q=F.getAttributes(),H=N.defaultAttributeValues;for(let he in Q){let z=Q[he];if(z.location>=0){let W=X[he];if(W===void 0&&(he==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),he==="instanceColor"&&U.instanceColor&&(W=U.instanceColor)),W!==void 0){let se=W.normalized,te=W.itemSize,Re=e.get(W);if(Re===void 0)continue;let G=Re.buffer,J=Re.type,ae=Re.bytesPerElement,be=J===i.INT||J===i.UNSIGNED_INT||W.gpuType===SA;if(W.isInterleavedBufferAttribute){let de=W.data,Ce=de.isInterleavedBuffer===!0?de.stride:de.itemSize,lt=W.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Oe=0;Oe<z.locationSize;Oe++)d(z.location+Oe,de.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Oe=0;Oe<z.locationSize;Oe++)m(z.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Oe=0;Oe<z.locationSize;Oe++)T(z.location+Oe,te/z.locationSize,J,se,Ce*ae,(lt+te/z.locationSize*Oe)*ae,be)}else{if(W.isInstancedBufferAttribute){for(let de=0;de<z.locationSize;de++)d(z.location+de,W.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let de=0;de<z.locationSize;de++)m(z.location+de);i.bindBuffer(i.ARRAY_BUFFER,G);for(let de=0;de<z.locationSize;de++)T(z.location+de,te/z.locationSize,J,se,te*ae,te/z.locationSize*de*ae,be)}}else if(H!==void 0){let se=H[he];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(z.location,se);break;case 3:i.vertexAttrib3fv(z.location,se);break;case 4:i.vertexAttrib4fv(z.location,se);break;default:i.vertexAttrib1fv(z.location,se)}}}}v()}function E(){B();for(let U in n){let N=n[U];for(let F in N){let O=N[F];for(let X in O){let Q=O[X];for(let H in Q)c(Q[H].object),delete Q[H];delete O[X]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let N=n[U.id];for(let F in N){let O=N[F];for(let X in O){let Q=O[X];for(let H in Q)c(Q[H].object),delete Q[H];delete O[X]}}delete n[U.id]}function g(U){for(let N in n){let F=n[N];for(let O in F){let X=F[O];if(X[U.id]===void 0)continue;let Q=X[U.id];for(let H in Q)c(Q[H].object),delete Q[H];delete X[U.id]}}}function b(U){for(let N in n){let F=n[N],O=U.isInstancedMesh===!0?U.id:0,X=F[O];if(X!==void 0){for(let Q in X){let H=X[Q];for(let he in H)c(H[he].object),delete H[he];delete X[Q]}delete F[O],Object.keys(F).length===0&&delete n[N]}}}function B(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function lg(i,e,t){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),t.update(l,n,1)}function o(A,l,c){c!==0&&(i.drawArraysInstanced(n,A,l,c),t.update(l,n,c))}function a(A,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,c);let h=0;for(let f=0;f<c;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==mi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ei&&g!==Vn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=A(l);c!==l&&(dt("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:w,maxSamples:E,samples:M}}function hg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new oi,a=new wt,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?c(null):l();else{let v=r?0:n,T=v*4,w=d.clippingState||null;A.value=w,w=c(p,h,T,f);for(let E=0;E!==T;++E)w[E]=t[E];d.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,h,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=A.value,p!==!0||m===null){let d=f+_*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,w=f;T!==_;++T,w+=4)o.copy(u[T]).applyMatrix4(v,a),o.normal.toArray(m,w),m[w+3]=o.constant}A.value=m,A.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var gf=256,ug=3,fg=20,Uf=256,Of=16,dg=3,pg=new D,mg=new rt,Vr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=pg}=r,A=this._renderer;this._setSize(o);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,h=A.autoClearColor,f=A.autoClearDepth,p=A.autoClearStencil,_=e.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,_===null&&(e.background=A.getClearColor(mg));let m=new Fr(n,s,c);return m.position.copy(a),m.update(A,e),A.autoClear=u,A.autoClearColor=h,A.autoClearDepth=f,A.autoClearStencil=p,e.background=_,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gf,al(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===ws?this._setSize(e.image.length===0?gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ul(e,!1,!1),n=Math.log2(e)-ug;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ul(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gg(),this._integrationMaterial=xg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Of);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-dg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let A=a>0?Math.log2(t)+.5*Math.log2(6/(Uf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=A,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function gg(){return Xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uf}u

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
	`)}function xg(){return Xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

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
	`)}function vg(){return Xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fg}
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
	`)}function _g(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Vo||f===Xo)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new ea(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Vo||f===Xo,_=f===rs||f===ws;if(p||_){let m=t.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Vr(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||_&&v&&A(v)?(n===null&&(n=new Vr(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",c),m.texture):null}}}return h}function a(h,f){return f===Vo?h.mapping=rs:f===Xo&&(h.mapping=ws),h}function A(h){let f=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&f++;return f===p}function l(h){let f=h.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function yg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ui("WebGLRenderer: "+n+" extension not supported."),s}}}function Mg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){A(p.target)}function A(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function c(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,d=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,T=m.count>=65535?Cr:ms,w=new T(Math.ceil(v/3)*6,1),E=w.array;if(_!==null){let g=_.array;d=_.version;for(let b=0,B=0;b<v;b+=3){let P=g[b+0],U=g[b+1],N=g[b+2];E[B++]=P,E[B++]=U,E[B++]=U,E[B++]=N,E[B++]=N,E[B++]=P}}else{d=m.version;for(let g=0,b=0;g<v;g+=3){let B=g+0,P=g+1,U=g+2;E[b++]=B,E[b++]=P,E[b++]=P,E[b++]=U,E[b++]=U,E[b++]=B}}w.version=d;let M=r.get(p);M&&e.remove(M),r.set(p,w)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&A(_)}}return{get:l,update:c,getWireframeAttribute:h,dispose:f}}function wg(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function A(u,h){i.drawElements(n,h,r,u*o),t.update(h,n,1)}function l(u,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,u*o,f),t.update(h,n,f))}function c(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=l,this.renderMultiDraw=c}function Sg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bg(i,e,t){let n=new WeakMap,s=new Ht;function r(o,a,A){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(a);if(h===void 0||h.count!==u){let B=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let w=a.attributes.position.count*T,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*E*4*u),g=new So(M,w,E,u);g.type=Vn,g.needsUpdate=!0;let b=T*4;for(let P=0;P<u;P++){let U=m[P],N=d[P],F=v[P],O=w*E*4*P;for(let X=0;X<U.count;X++){let Q=X*b;f===!0&&(s.fromBufferAttribute(U,X),M[O+Q+0]=s.x,M[O+Q+1]=s.y,M[O+Q+2]=s.z,M[O+Q+3]=0),p===!0&&(s.fromBufferAttribute(N,X),M[O+Q+4]=s.x,M[O+Q+5]=s.y,M[O+Q+6]=s.z,M[O+Q+7]=0),_===!0&&(s.fromBufferAttribute(F,X),M[O+Q+8]=s.x,M[O+Q+9]=s.y,M[O+Q+10]=s.z,M[O+Q+11]=F.itemSize===4?s.w:1)}}h={count:u,texture:g,size:new vt(w,E)},n.set(a,h),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=a.morphTargetsRelative?1:1-f;A.getUniforms().setValue(i,"morphTargetBaseInfluence",p),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Eg(i,e,t,n,s){let r=new WeakMap;function o(l){let c=s.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function A(l){let c=l.target;c.removeEventListener("dispose",A),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}var Cg={[wc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[bc]:"CINEON_TONE_MAPPING",[Ec]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[Go]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function Tg(i,e,t,n,s,r){let o=new Yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,A=null,l=null,c=new sn;c.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new oA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new et(c,u),f=new Ho(-1,1,1,-1,0,1),p=null,_=null,m=!1,d,v=null,T=[],w=!1,E=performance.now();this.setSize=function(M,g){o.setSize(M,g),a!==null&&a.setSize(M,g),A!==null&&A.setSize(M,g);for(let b=0;b<T.length;b++){let B=T[b];B.setSize&&B.setSize(M,g)}},this.setEffects=function(M){T=M,w=T.length>0&&T[0].isRenderPass===!0;let g=o.width,b=o.height;T.length>0&&a===null&&(a=new Yn(g,b,{type:ci,depthBuffer:!1,stencilBuffer:!1}),A=new Yn(g,b,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&T.some(P=>P.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&l===null&&(l=new ss(g,b),r===!0&&(l.format=Vi,l.type=Vs)),o.dispose(),o.depthTexture=B?l:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let P=0;P<T.length;P++){let U=T[P];U.setSize&&U.setSize(g,b),B&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(M,g){if(m||M.toneMapping===Gi&&T.length===0)return!1;if(v=g,g!==null){let b=g.width,B=g.height;(o.width!==b||o.height!==B)&&this.setSize(b,B)}return w===!1&&M.setRenderTarget(o),d=M.toneMapping,M.toneMapping=Gi,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=d,m=!0;let g=performance.now(),b=(g-E)/1e3;E=g;let B=o,P=a;for(let U=0;U<T.length;U++){let N=T[U];N.enabled!==!1&&(N.render(M,P,B,b),N.needsSwap!==!1&&(B=P,P=P===a?A:a))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,u.defines={},kt.getTransfer(p)===$t&&(u.defines.SRGB_TRANSFER="");let U=Cg[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=B.texture,M.setRenderTarget(v),M.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var zf=new Gn,kf=new ss(1,1),Hf=new Io(1),Gf=new So,Vf=new tA,Xf=new Do,xf=[],vf=[],_f=new Float32Array(16),yf=new Float32Array(9),Mf=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dl(i,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2fv(this.addr,e),Rn(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;i.uniform3fv(this.addr,e),Rn(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4fv(this.addr,e),Rn(t,e)}}function Bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(Pn(t,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),Rn(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(Pn(t,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),Rn(t,n)}}function Ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(Pn(t,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),Rn(t,n)}}function Fg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2iv(this.addr,e),Rn(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3iv(this.addr,e),Rn(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4iv(this.addr,e),Rn(t,e)}}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2uiv(this.addr,e),Rn(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3uiv(this.addr,e),Rn(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4uiv(this.addr,e),Rn(t,e)}}function pl(i){return i.version===0&&(i.compareFunction=zc,i.needsUpdate=!0),i}function Xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pl(kf):r=zf,t.setTexture2D(e||r,s)}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vf,s)}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pl(Hf):r=Xf,t.setTextureCube(e||r,s)}function qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gf,s)}function Yg(i){switch(i){case 5126:return Pg;case 35664:return Rg;case 35665:return Dg;case 35666:return Ig;case 35674:return Bg;case 35675:return Lg;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Ug;case 35668:case 35672:return Og;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Hg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return qg}}function Jg(i,e){i.uniform1fv(this.addr,e)}function Zg(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function Kg(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function jg(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function $g(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ex(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tx(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nx(i,e){i.uniform1iv(this.addr,e)}function ix(i,e){i.uniform2iv(this.addr,e)}function sx(i,e){i.uniform3iv(this.addr,e)}function rx(i,e){i.uniform4iv(this.addr,e)}function ox(i,e){i.uniform1uiv(this.addr,e)}function ax(i,e){i.uniform2uiv(this.addr,e)}function Ax(i,e){i.uniform3uiv(this.addr,e)}function lx(i,e){i.uniform4uiv(this.addr,e)}function cx(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=pl(kf):o=zf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function hx(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vf,r[o])}function ux(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=pl(Hf):o=Xf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function fx(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gf,r[o])}function dx(i){switch(i){case 5126:return Jg;case 35664:return Zg;case 35665:return Kg;case 35666:return jg;case 35674:return $g;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return Ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yg(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dx(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},jc=/(\w+)(\])?(\[|\.)?/g;function wf(i,e){i.seq.push(e),i.map[e.id]=e}function px(i,e,t){let n=i.name,s=n.length;for(jc.lastIndex=0;;){let r=jc.exec(n),o=jc.lastIndex,a=r[1],A=r[2]==="]",l=r[3];if(A&&(a=a|0),l===void 0||l==="["&&o+2===s){wf(t,l===void 0?new th(a,i,e):new nh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ih(a),wf(t,u)),t=u}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),A=e.getUniformLocation(t,a.name);px(a,A,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(e,A.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Sf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mx=37297,gx=0;function xx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bf=new wt;function vx(i){kt._getMatrix(bf,kt.workingColorSpace,i);let e=`mat3( ${bf.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(i)){case Mo:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ef(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+xx(i.getShaderSource(e),a)}else return r}function _x(i,e){let t=vx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[wc]:"Linear",[Sc]:"Reinhard",[bc]:"Cineon",[Ec]:"ACESFilmic",[Tc]:"AgX",[Go]:"Neutral",[Cc]:"Custom"};function Mx(i,e){let t=yx[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cl=new D;function wx(){kt.getLuminanceCoefficients(cl);let i=cl.x.toFixed(4),e=cl.y.toFixed(4),t=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function bx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ex(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $o(i){return i!==""}function Cf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(Cx,Tx)}function Tx(i,e){let t=Bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sh(t)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(i){return i.replace(Px,Rx)}function Rx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Dx={[zs]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function Ix(i){return Dx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bx={[ws]:"ENVMAP_MODE_REFRACTION"};function Lx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nx={[MA]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function Fx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ux(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,A=Ix(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Lx(t),u=Fx(t),h=Sx(t),f=bx(r),p=s.createProgram(),_,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($o).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($o).join(`
`),m.length>0&&(m+=`
`)):(_=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),m=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Bt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Mx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,_x("linearToOutputTexel",t.outputColorSpace),wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=sh(o),o=Cf(o,t),o=Tf(o,t),a=sh(a),a=Cf(a,t),a=Tf(a,t),o=Pf(o),a=Pf(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=d+_+o,T=d+m+a,w=Sf(s,s.VERTEX_SHADER,v),E=Sf(s,s.FRAGMENT_SHADER,T);s.attachShader(p,w),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(E)||"",O=U.trim(),X=N.trim(),Q=F.trim(),H=!0,he=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,E);else{let z=Ef(s,w,"vertex"),W=Ef(s,E,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+z+`
`+W)}else O!==""?dt("WebGLProgram: Program Info Log:",O):(X===""||Q==="")&&(he=!1);he&&(P.diagnostics={runnable:H,programLog:O,vertexShader:{log:X,prefix:_},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(w),s.deleteShader(E),g=new Gr(s,p),b=Ex(s,p)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,mx)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=E,this}var Ox=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=Ox++,this.code=e,this.usedTimes=0}};function zx(i){return i===Ss||i===Jo||i===Zo}function kx(i,e,t,n,s,r){let o=new bo,a=new rh,A=new Set,l=[],c=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return A.add(g),g===0?"uv":`uv${g}`}function p(g,b,B,P,U,N){let F=P.fog,O=U.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||X,Q),he=h[g.type],z=n.precision;g.precision!==null&&(z=n.getMaxPrecision(g.precision),z!==g.precision&&dt("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let W=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,se=W!==void 0?W.length:0,te=0;O.morphAttributes.position!==void 0&&(te=1),O.morphAttributes.normal!==void 0&&(te=2),O.morphAttributes.color!==void 0&&(te=3);let Re,G,J,ae;if(he){let Ie=Wi[he];Re=Ie.vertexShader,G=Ie.fragmentShader}else{Re=g.vertexShader,G=g.fragmentShader;let Ie=a.getVertexShaderStage(g),_t=a.getFragmentShaderStage(g);a.update(g,Ie,_t),J=Ie.id,ae=_t.id}let be=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ce=U.isInstancedMesh===!0,lt=U.isBatchedMesh===!0,Oe=!!g.map,Ge=!!g.matcap,nt=!!H,it=nt&&H.isPMREMTexture===!0,Rt=!!g.aoMap,Ae=!!g.lightMap,ut=!!g.bumpMap&&g.wireframe===!1,St=!!g.normalMap,Lt=!!g.displacementMap,bt=!!g.emissiveMap,hn=!!g.metalnessMap,tn=!!g.roughnessMap,$=g.anisotropy>0,L=g.clearcoat>0,pe=g.diffuseRoughness>0,Be=g.dispersion>0,Ne=g.retroreflectivity>0,le=g.iridescence>0,_e=g.sheen>0,we=g.transmission>0,ce=$&&!!g.anisotropyMap,C=L&&!!g.clearcoatMap,y=L&&!!g.clearcoatNormalMap,V=L&&!!g.clearcoatRoughnessMap,ee=pe&&!!g.diffuseRoughnessMap,K=le&&!!g.iridescenceMap,xe=le&&!!g.iridescenceThicknessMap,ue=_e&&!!g.sheenColorMap,ne=_e&&!!g.sheenRoughnessMap,re=!!g.specularMap,Te=!!g.specularColorMap,Ue=!!g.specularIntensityMap,I=we&&!!g.transmissionMap,oe=we&&!!g.thicknessMap,fe=!!g.gradientMap,Ee=!!g.alphaMap,ye=g.alphaTest>0,Pe=!!g.alphaHash,Ze=!!g.extensions,ge=Gi;g.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ge=i.toneMapping);let gt=it?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Xe={shaderID:he,shaderType:g.type,shaderName:g.name,vertexShader:Re,fragmentShader:G,defines:g.defines,customVertexShaderID:J,customFragmentShaderID:ae,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:lt,batchingColor:lt&&U._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&U.instanceColor!==null,instancingMorph:Ce&&U.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:kt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Oe,matcap:Ge,envMap:nt,envMapMode:nt&&H.mapping,envMapPMREM:it,envMapMaxLod:it?gt.length-1:null,envMapSize:it?gt[0].width:null,aoMap:Rt,lightMap:Ae,bumpMap:ut,normalMap:St,displacementMap:Lt,emissiveMap:bt,normalMapObjectSpace:St&&g.normalMapType===ju,normalMapTangentSpace:St&&g.normalMapType===Ko,packedNormalMap:St&&g.normalMapType===Ko&&zx(g.normalMap.format),metalnessMap:hn,roughnessMap:tn,anisotropy:$,anisotropyMap:ce,clearcoat:L,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:pe,diffuseRoughnessMap:ee,dispersion:Be,retroreflection:Ne,iridescence:le,iridescenceMap:K,iridescenceThicknessMap:xe,sheen:_e,sheenColorMap:ue,sheenRoughnessMap:ne,specularMap:re,specularColorMap:Te,specularIntensityMap:Ue,transmission:we,transmissionMap:I,thicknessMap:oe,gradientMap:fe,opaque:g.transparent===!1&&g.blending===Or&&g.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ye,alphaHash:Pe,combine:g.combine,mapUv:Oe&&f(g.map.channel),aoMapUv:Rt&&f(g.aoMap.channel),lightMapUv:Ae&&f(g.lightMap.channel),bumpMapUv:ut&&f(g.bumpMap.channel),normalMapUv:St&&f(g.normalMap.channel),displacementMapUv:Lt&&f(g.displacementMap.channel),emissiveMapUv:bt&&f(g.emissiveMap.channel),metalnessMapUv:hn&&f(g.metalnessMap.channel),roughnessMapUv:tn&&f(g.roughnessMap.channel),anisotropyMapUv:ce&&f(g.anisotropyMap.channel),clearcoatMapUv:C&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(g.sheenRoughnessMap.channel),specularMapUv:re&&f(g.specularMap.channel),specularColorMapUv:Te&&f(g.specularColorMap.channel),specularIntensityMapUv:Ue&&f(g.specularIntensityMap.channel),transmissionMapUv:I&&f(g.transmissionMap.channel),thicknessMapUv:oe&&f(g.thicknessMap.channel),alphaMapUv:Ee&&f(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(St||$),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Oe||Ee),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&St===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:te,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Oe&&g.map.isVideoTexture===!0&&kt.getTransfer(g.map.colorSpace)===$t,decodeVideoTextureEmissive:bt&&g.emissiveMap.isVideoTexture===!0&&kt.getTransfer(g.emissiveMap.colorSpace)===$t,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ln,flipSided:g.side===Bn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ze&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&g.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Xe.vertexUv1s=A.has(1),Xe.vertexUv2s=A.has(2),Xe.vertexUv3s=A.has(3),A.clear(),Xe}function _(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let B in g.defines)b.push(B),b.push(g.defines[B]);return g.isRawShaderMaterial===!1&&(m(b,g),d(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function d(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let b=h[g.type],B;if(b){let P=Wi[b];B=Al.clone(P.uniforms)}else B=g.uniforms;return B}function T(g,b){let B=c.get(b);return B!==void 0?++B.usedTimes:(B=new Ux(i,b,g,s),l.push(B),c.set(b,B)),B}function w(g){if(--g.usedTimes===0){let b=l.indexOf(g);l[b]=l[l.length-1],l.pop(),c.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:M}}function Hx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Df(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function If(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,_,m,d){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:d},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=m,v.group=d),e++,v}function A(h,f,p,_,m,d,v){v.reversedDepth===!0&&(m=-m);let T=a(h,f,p,_,m,d);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function l(h,f,p,_,m,d){let v=a(h,f,p,_,m,d);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function c(h,f){t.length>1&&t.sort(h||Gx),n.length>1&&n.sort(f||Df),s.length>1&&s.sort(f||Df)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:u,sort:c}}function Vx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new If,i.set(n,[o])):s>=r.length?(o=new If,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new rt};break;case"SpotLight":t={position:new D,direction:new D,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Wx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qx=0;function qx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yx(i){let e=new Xx,t=Wx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Mt,o=new Mt;function a(l){let c=0,u=0,h=0,f=0,p=0,_=0,m=0,d=0,v=0,T=0,w=0,E=0,M=0,g=0,b=0,B=0;l.sort(qx);for(let U=0,N=l.length;U<N;U++){let F=l[U],O=F.color,X=F.intensity,Q=F.distance,H=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ss?H=F.shadow.map.texture:H=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)c+=O.r*X,u+=O.g*X,h+=O.b*X;else if(F.isSunLight){let he=e.get(F);if(he.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let z=F.shadow,W=t.get(F);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=H;let se=z.getViewportCount();for(let te=0;te<se;te++)n.sunShadowMatrix[_+te]=z.getMatrix(te),n.sunShadowCascade[_+te]=z._cascadeData[te];_+=se,p++}n.sun[f]=he,f++}else if(F.isDirectionalLight){let he=e.get(F);if(he.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let z=F.shadow,W=t.get(F);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=F.shadow.matrix,E++}n.directional[m]=he,m++}else if(F.isSpotLight){let he=e.get(F);he.position.setFromMatrixPosition(F.matrixWorld),he.color.copy(O).multiplyScalar(X),he.distance=Q,he.coneCos=Math.cos(F.angle),he.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),he.decay=F.decay,n.spot[v]=he;let z=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,z.updateMatrices(F),F.castShadow&&B++),n.spotLightMatrix[v]=z.matrix,F.castShadow){let W=t.get(F);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=H,g++}v++}else if(F.isRectAreaLight){let he=e.get(F);he.color.copy(O).multiplyScalar(X),he.halfWidth.set(F.width*.5,0,0),he.halfHeight.set(0,F.height*.5,0),n.rectArea[T]=he,T++}else if(F.isPointLight){let he=e.get(F);if(he.color.copy(F.color).multiplyScalar(F.intensity),he.distance=F.distance,he.decay=F.decay,F.castShadow){let z=F.shadow,W=t.get(F);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,W.shadowCameraNear=z.camera.near,W.shadowCameraFar=z.camera.far,n.pointShadow[d]=W,n.pointShadowMap[d]=H,n.pointShadowMatrix[d]=F.shadow.matrix,M++}n.point[d]=he,d++}else if(F.isHemisphereLight){let he=e.get(F);he.skyColor.copy(F.color).multiplyScalar(X),he.groundColor.copy(F.groundColor).multiplyScalar(X),n.hemi[w]=he,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=h;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==d||P.spotLength!==v||P.rectAreaLength!==T||P.hemiLength!==w||P.numSunShadows!==p||P.numDirectionalShadows!==E||P.numPointShadows!==M||P.numSpotShadows!==g||P.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=d,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-B,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=B,P.sunLength=f,P.directionalLength=m,P.pointLength=d,P.spotLength=v,P.rectAreaLength=T,P.hemiLength=w,P.numSunShadows=p,P.numDirectionalShadows=E,P.numPointShadows=M,P.numSpotShadows=g,P.numSpotMaps=b,n.version=Qx++)}function A(l,c){let u=0,h=0,f=0,p=0,_=0,m=0,d=c.matrixWorldInverse;for(let v=0,T=l.length;v<T;v++){let w=l[v];if(w.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(d),u++}else if(w.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),h++}else if(w.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),p++}else if(w.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(d),o.identity(),r.copy(w.matrixWorld),r.premultiply(d),o.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(d),f++}else if(w.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:a,setupView:A,state:n}}function Bf(i){let e=new Yx(i),t=[],n=[],s=[];function r(u){c.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function A(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:A,setupLightsView:l,pushLight:o,pushShadow:a}}function Jx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Bf(i),e.set(s,[a])):r>=o.length?(a=new Bf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`,jx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],$x=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Lf=new Mt,jo=new D,$c=new D;function ev(i,e,t){let n=new xs,s=new vt,r=new vt,o=new Ht,a=new aA,A=new AA,l={},c=t.maxTextureSize,u={[Ms]:Bn,[Bn]:Ms,[Ln]:Ln},h=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Zx,fragmentShader:Kx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new sn;p.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new et(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let d=this.type;this.render=function(M,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Tu&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let B=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ks),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=d!==this.type;F&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(X=>X.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,X=M.length;O<X;O++){let Q=M[O],H=Q.shadow;if(H===void 0){dt("WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let he=H.getFrameExtents();s.multiply(he),r.copy(H.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/he.x),s.x=r.x*he.x,H.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/he.y),s.y=r.y*he.y,H.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ur){if(Q.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Yn(s.x,s.y,{format:Ss,type:ci,minFilter:qn,magFilter:qn,generateMipmaps:!1}),H.map.texture.name=Q.name+".shadowMap",H.map.depthTexture=new ss(s.x,s.y,Vn),H.map.depthTexture.name=Q.name+".shadowMapDepth",H.map.depthTexture.format=Oi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dn,H.map.depthTexture.magFilter=dn}else Q.isPointLight?(H.map=new ea(s.x),H.map.depthTexture=new Io(s.x,Ci)):(H.map=new Yn(s.x,s.y),H.map.depthTexture=new ss(s.x,s.y,Ci)),H.map.depthTexture.name=Q.name+".shadowMap",H.map.depthTexture.format=Oi,this.type===zs?(H.map.depthTexture.compareFunction=z?Oc:Uc,H.map.depthTexture.minFilter=qn,H.map.depthTexture.magFilter=qn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dn,H.map.depthTexture.magFilter=dn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let W=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Q.isPointLight!==!0&&H.updateMatrices(Q,b);let se=H.camera.layers.mask&4294967294?H.camera.layers:b.layers;for(let te=0;te<W;te++){let Re=H.getCamera(te);if(Q.isPointLight){let G=H.camera,J=H.matrix,ae=Q.distance||G.far;ae!==G.far&&(G.far=ae,G.updateProjectionMatrix()),jo.setFromMatrixPosition(Q.matrixWorld),G.position.copy(jo),$c.copy(G.position),$c.add(jx[te]),G.up.copy($x[te]),G.lookAt($c),G.updateMatrixWorld(),J.makeTranslation(-jo.x,-jo.y,-jo.z),Lf.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Lf,G.coordinateSystem,G.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,te),i.clear();else{te===0&&(i.setRenderTarget(H.map),i.clear());let G=H.getViewport(te);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),N.viewport(o)}n=H.getFrustum(te),w(g,b,Re,Q,se,this.type)}H.isPointLightShadow!==!0&&this.type===Ur&&v(H,b),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(B,P,U)};function v(M,g){let b=e.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Yn(s.x,s.y,{format:Ss,type:ci}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,b,h,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,b,f,_,null)}function T(M,g,b,B){let P=null,U=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)P=U;else if(P=b.isPointLight===!0?A:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=P.uuid,F=g.uuid,O=l[N];O===void 0&&(O={},l[N]=O);let X=O[F];X===void 0&&(X=P.clone(),O[F]=X,g.addEventListener("dispose",E)),P=X}if(P.visible=g.visible,P.wireframe=g.wireframe,B===Ur?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:u[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=b}return P}function w(M,g,b,B,P,U){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===Ur)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let O=e.update(M),X=M.material;if(Array.isArray(X)){let Q=O.groups;for(let H=0,he=Q.length;H<he;H++){let z=Q[H],W=X[z.materialIndex];if(W&&W.visible){let se=T(M,W,B,U);M.onBeforeShadow(i,M,g,b,O,se,z),i.renderBufferDirect(b,null,O,se,M,z),M.onAfterShadow(i,M,g,b,O,se,z)}}}else if(X.visible){let Q=T(M,X,B,U);M.onBeforeShadow(i,M,g,b,O,Q,null),i.renderBufferDirect(b,null,O,Q,M,null),M.onAfterShadow(i,M,g,b,O,Q,null)}}let F=M.children;for(let O=0,X=F.length;O<X;O++)w(F[O],g,b,B,P,U)}function E(M){M.target.removeEventListener("dispose",E);for(let b in l){let B=l[b],P=M.target.uuid;P in B&&(B[P].dispose(),delete B[P])}}}function tv(i,e){function t(){let I=!1,oe=new Ht,fe=null,Ee=new Ht(0,0,0,0);return{setMask:function(ye){fe!==ye&&!I&&(i.colorMask(ye,ye,ye,ye),fe=ye)},setLocked:function(ye){I=ye},setClear:function(ye,Pe,Ze,ge,gt){gt===!0&&(ye*=ge,Pe*=ge,Ze*=ge),oe.set(ye,Pe,Ze,ge),Ee.equals(oe)===!1&&(i.clearColor(ye,Pe,Ze,ge),Ee.copy(oe))},reset:function(){I=!1,fe=null,Ee.set(-1,0,0,0)}}}function n(){let I=!1,oe=!1,fe=null,Ee=null,ye=null;return{setReversed:function(Pe){if(oe!==Pe){let Ze=e.get("EXT_clip_control");Pe?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),oe=Pe;let ge=ye;ye=null,this.setClear(ge)}},getReversed:function(){return oe},setTest:function(Pe){Pe?de(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Pe){fe!==Pe&&!I&&(i.depthMask(Pe),fe=Pe)},setFunc:function(Pe){if(oe&&(Pe=cf[Pe]),Ee!==Pe){switch(Pe){case Xa:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Pe}},setLocked:function(Pe){I=Pe},setClear:function(Pe){ye!==Pe&&(ye=Pe,oe&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){I=!1,fe=null,Ee=null,ye=null,oe=!1}}}function s(){let I=!1,oe=null,fe=null,Ee=null,ye=null,Pe=null,Ze=null,ge=null,gt=null;return{setTest:function(Xe){I||(Xe?de(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Xe){oe!==Xe&&!I&&(i.stencilMask(Xe),oe=Xe)},setFunc:function(Xe,Ie,_t){(fe!==Xe||Ee!==Ie||ye!==_t)&&(i.stencilFunc(Xe,Ie,_t),fe=Xe,Ee=Ie,ye=_t)},setOp:function(Xe,Ie,_t){(Pe!==Xe||Ze!==Ie||ge!==_t)&&(i.stencilOp(Xe,Ie,_t),Pe=Xe,Ze=Ie,ge=_t)},setLocked:function(Xe){I=Xe},setClear:function(Xe){gt!==Xe&&(i.clearStencil(Xe),gt=Xe)},reset:function(){I=!1,oe=null,fe=null,Ee=null,ye=null,Pe=null,Ze=null,ge=null,gt=null}}}let r=new t,o=new n,a=new s,A={},l=new WeakMap,c={},u={},h={},f=new WeakMap,p=[],_=null,m=!1,d=null,v=null,T=null,w=null,E=null,M=null,g=null,b=new rt(0,0,0),B=0,P=!1,U=null,N=null,F=null,O=null,X=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,he=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=he>=1):z.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=he>=2);let W=null,se={},te=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),G=new Ht().fromArray(te),J=new Ht().fromArray(Re);function ae(I,oe,fe,Ee){let ye=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(I,Pe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<fe;Ze++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(oe+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Pe}let be={};be[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(vr),St(!1),Lt(xc),de(i.CULL_FACE),Ae(ks);function de(I){c[I]!==!0&&(i.enable(I),c[I]=!0)}function Ce(I){c[I]!==!1&&(i.disable(I),c[I]=!1)}function lt(I,oe){return I===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===oe&&h[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),h[i.DRAW_FRAMEBUFFER]=oe,h[i.READ_FRAMEBUFFER]=oe,!0):h[I]===oe?!1:(i.bindFramebuffer(I,oe),h[I]=oe,!0)}function Oe(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),h[I]||null}function Ge(I,oe){let fe=p,Ee=!1;if(I){fe=f.get(oe),fe===void 0&&(fe=[],f.set(oe,fe));let ye=I.textures;if(fe.length!==ye.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Ze=ye.length;Pe<Ze;Pe++)fe[Pe]=i.COLOR_ATTACHMENT0+Pe;fe.length=ye.length,Ee=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(fe)}function nt(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let it={[Hs]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};it[Iu]=i.MIN,it[Bu]=i.MAX;let Rt={[Lu]:i.ZERO,[Nu]:i.ONE,[Fu]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[Mc]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Qu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(I,oe,fe,Ee,ye,Pe,Ze,ge,gt,Xe){if(I===ks){m===!0&&(Ce(i.BLEND),m=!1);return}if(m===!1&&(de(i.BLEND),m=!0),I!==Pu){if(I!==d||Xe!==P){if((v!==Hs||E!==Hs)&&(i.blendEquation(i.FUNC_ADD),v=Hs,E=Hs),Xe)switch(I){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xt("WebGLState: Invalid blending: ",I);break}else switch(I){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",I);break}T=null,w=null,M=null,g=null,b.set(0,0,0),B=0,d=I,P=Xe}return}ye=ye||oe,Pe=Pe||fe,Ze=Ze||Ee,(oe!==v||ye!==E)&&(i.blendEquationSeparate(it[oe],it[ye]),v=oe,E=ye),(fe!==T||Ee!==w||Pe!==M||Ze!==g)&&(i.blendFuncSeparate(Rt[fe],Rt[Ee],Rt[Pe],Rt[Ze]),T=fe,w=Ee,M=Pe,g=Ze),(ge.equals(b)===!1||gt!==B)&&(i.blendColor(ge.r,ge.g,ge.b,gt),b.copy(ge),B=gt),d=I,P=!1}function ut(I,oe){I.side===Ln?Ce(i.CULL_FACE):de(i.CULL_FACE);let fe=I.side===Bn;oe&&(fe=!fe),St(fe),I.blending===Or&&I.transparent===!1?Ae(ks):Ae(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let Ee=I.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),hn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function Lt(I){I!==Eu?(de(i.CULL_FACE),I!==N&&(I===xc?i.cullFace(i.BACK):I===Cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),N=I}function bt(I){I!==F&&(H&&i.lineWidth(I),F=I)}function hn(I,oe,fe){I?(de(i.POLYGON_OFFSET_FILL),(O!==oe||X!==fe)&&(O=oe,X=fe,o.getReversed()&&(oe=-oe,fe=-fe),i.polygonOffset(oe,fe))):Ce(i.POLYGON_OFFSET_FILL)}function tn(I){I?de(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function $(I){I===void 0&&(I=i.TEXTURE0+Q-1),W!==I&&(i.activeTexture(I),W=I)}function L(I,oe,fe){fe===void 0&&(W===null?fe=i.TEXTURE0+Q-1:fe=W);let Ee=se[fe];Ee===void 0&&(Ee={type:void 0,texture:void 0},se[fe]=Ee),(Ee.type!==I||Ee.texture!==oe)&&(W!==fe&&(i.activeTexture(fe),W=fe),i.bindTexture(I,oe||be[I]),Ee.type=I,Ee.texture=oe)}function pe(){let I=se[W];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Be(){try{i.compressedTexImage2D(...arguments)}catch(I){xt("WebGLState:",I)}}function Ne(){try{i.compressedTexImage3D(...arguments)}catch(I){xt("WebGLState:",I)}}function le(){try{i.texSubImage2D(...arguments)}catch(I){xt("WebGLState:",I)}}function _e(){try{i.texSubImage3D(...arguments)}catch(I){xt("WebGLState:",I)}}function we(){try{i.compressedTexSubImage2D(...arguments)}catch(I){xt("WebGLState:",I)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(I){xt("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){xt("WebGLState:",I)}}function y(){try{i.texStorage3D(...arguments)}catch(I){xt("WebGLState:",I)}}function V(){try{i.texImage2D(...arguments)}catch(I){xt("WebGLState:",I)}}function ee(){try{i.texImage3D(...arguments)}catch(I){xt("WebGLState:",I)}}function K(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function xe(I,oe){u[I]!==oe&&(i.pixelStorei(I,oe),u[I]=oe)}function ue(I){G.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),G.copy(I))}function ne(I){J.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),J.copy(I))}function re(I,oe){let fe=l.get(oe);fe===void 0&&(fe=new WeakMap,l.set(oe,fe));let Ee=fe.get(I);Ee===void 0&&(Ee=i.getUniformBlockIndex(oe,I.name),i.uniformBlockBinding(oe,Ee,Ee),fe.set(I,Ee))}function Te(I,oe,fe){let ye=l.get(oe).get(I);A[ye]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,fe),A[ye]=fe)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},W=null,se={},h={},A={},f=new WeakMap,p=[],_=null,m=!1,d=null,v=null,T=null,w=null,E=null,M=null,g=null,b=new rt(0,0,0),B=0,P=!1,U=null,N=null,F=null,O=null,X=null,G.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ce,bindFramebuffer:lt,getBoundFramebuffer:Oe,drawBuffers:Ge,useProgram:nt,setBlending:Ae,setMaterial:ut,setFlipSided:St,setCullFace:Lt,setLineWidth:bt,setPolygonOffset:hn,setScissorTest:tn,activeTexture:$,bindTexture:L,unbindTexture:pe,compressedTexImage2D:Be,compressedTexImage3D:Ne,texImage2D:V,texImage3D:ee,pixelStorei:xe,getParameter:K,updateUBOMapping:re,uniformBlockBinding:Te,texStorage2D:C,texStorage3D:y,texSubImage2D:le,texSubImage3D:_e,compressedTexSubImage2D:we,compressedTexSubImage3D:ce,scissor:ue,viewport:ne,reset:Ue}}function nv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,c=new WeakMap,u=new Set,h,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,y){return m?new OffscreenCanvas(C,y):Mr("canvas")}function v(C,y,V){let ee=1,K=ce(C);if((K.width>V||K.height>V)&&(ee=V/Math.max(K.width,K.height)),ee<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let xe=Math.floor(ee*K.width),ue=Math.floor(ee*K.height);h===void 0&&(h=d(xe,ue));let ne=y?d(xe,ue):h;return ne.width=xe,ne.height=ue,ne.getContext("2d").drawImage(C,0,0,xe,ue),dt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+xe+"x"+ue+")."),ne}else return"data"in C&&dt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function T(C){return C.type===Vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,y,V,ee,K,xe=!1){if(C!==null){if(i[C]!==void 0)return i[C];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;ee&&(ue=e.get("EXT_texture_norm16"),ue||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=y;if(y===i.RED&&(V===i.FLOAT&&(ne=i.R32F),V===i.HALF_FLOAT&&(ne=i.R16F),V===i.UNSIGNED_BYTE&&(ne=i.R8),V===i.UNSIGNED_SHORT&&ue&&(ne=ue.R16_EXT),V===i.SHORT&&ue&&(ne=ue.R16_SNORM_EXT)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.R8UI),V===i.UNSIGNED_SHORT&&(ne=i.R16UI),V===i.UNSIGNED_INT&&(ne=i.R32UI),V===i.BYTE&&(ne=i.R8I),V===i.SHORT&&(ne=i.R16I),V===i.INT&&(ne=i.R32I)),y===i.RG&&(V===i.FLOAT&&(ne=i.RG32F),V===i.HALF_FLOAT&&(ne=i.RG16F),V===i.UNSIGNED_BYTE&&(ne=i.RG8),V===i.UNSIGNED_SHORT&&ue&&(ne=ue.RG16_EXT),V===i.SHORT&&ue&&(ne=ue.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RG8UI),V===i.UNSIGNED_SHORT&&(ne=i.RG16UI),V===i.UNSIGNED_INT&&(ne=i.RG32UI),V===i.BYTE&&(ne=i.RG8I),V===i.SHORT&&(ne=i.RG16I),V===i.INT&&(ne=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),V===i.UNSIGNED_INT&&(ne=i.RGB32UI),V===i.BYTE&&(ne=i.RGB8I),V===i.SHORT&&(ne=i.RGB16I),V===i.INT&&(ne=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),V===i.UNSIGNED_INT&&(ne=i.RGBA32UI),V===i.BYTE&&(ne=i.RGBA8I),V===i.SHORT&&(ne=i.RGBA16I),V===i.INT&&(ne=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_SHORT&&ue&&(ne=ue.RGB16_EXT),V===i.SHORT&&ue&&(ne=ue.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),y===i.RGBA){let re=xe?Mo:kt.getTransfer(K);V===i.FLOAT&&(ne=i.RGBA32F),V===i.HALF_FLOAT&&(ne=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ne=re===$t?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ue&&(ne=ue.RGBA16_EXT),V===i.SHORT&&ue&&(ne=ue.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function g(C,y){let V;return C?y===null||y===Ci||y===Vs?V=i.DEPTH24_STENCIL8:y===Vn?V=i.DEPTH32F_STENCIL8:y===kr&&(V=i.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ci||y===Vs?V=i.DEPTH_COMPONENT24:y===Vn?V=i.DEPTH_COMPONENT32F:y===kr&&(V=i.DEPTH_COMPONENT16),V}function b(C,y){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==dn&&C.minFilter!==qn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function B(C){let y=new WeakRef(C);n.get(C).__ref=y,p.add(y),_.register(C,y,y)}function P(C){let y=n.get(C).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function U(C){F(C.target)}function N(C){O(C.target)}function F(C){C.removeEventListener("dispose",U),P(C),Q(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&u.delete(C)}function O(C){C.removeEventListener("dispose",N),P(C),he(C)}function X(){for(let C of p){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):F(y))}p.clear(),u.clear()}function Q(C){let y=n.get(C);if(y.__webglInit===void 0)return;let V=C.source,ee=f.get(V);if(ee){let K=ee[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(C),Object.keys(ee).length===0&&f.delete(V)}n.remove(C)}function H(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let V=C.source,ee=f.get(V);delete ee[y.__cacheKey],o.memory.textures--}function he(C){let y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&F(V),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let xe=0;xe<y.__webglFramebuffer[K].length;xe++)i.deleteFramebuffer(y.__webglFramebuffer[K][xe]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ee=C.textures;for(let K=0,xe=ee.length;K<xe;K++){let ue=n.get(ee[K]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(ee[K])}n.remove(C)}let z=0;function W(){z=0}function se(){return z}function te(C){z=C}function Re(){let C=z;return C>=s.maxTextures&&dt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function G(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function J(C,y){let V=n.get(C);if(C.isVideoTexture&&_e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let ee=C.image;if(ee===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(V,C,y);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function ae(C,y){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ae(V,C,y);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function be(C,y){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ae(V,C,y);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function de(C,y){let V=n.get(C);if(C.version>0&&V.__version!==C.version){ut(V,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}let Ce={[_r]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},lt={[dn]:i.NEAREST,[wA]:i.NEAREST_MIPMAP_NEAREST,[Rc]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[Zu]:i.LINEAR_MIPMAP_NEAREST,[Gs]:i.LINEAR_MIPMAP_LINEAR},Oe={[ef]:i.NEVER,[zc]:i.ALWAYS,[tf]:i.LESS,[Uc]:i.LEQUAL,[nf]:i.EQUAL,[Oc]:i.GEQUAL,[sf]:i.GREATER,[rf]:i.NOTEQUAL};function Ge(C,y){let V=y.magFilter,ee=y.minFilter;if(y.type===Vn&&y.format!==Oi&&y.format!==Vi&&e.has("OES_texture_float_linear")===!1&&((V!==dn||ee!==dn&&ee!==wA)&&Ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=dn,ee=ee!==dn&&ee!==qn&&y.mipmaps.length>0?wA:dn),i.texParameteri(C,i.TEXTURE_WRAP_S,Ce[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ce[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ce[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,lt[V]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,lt[ee]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Oe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===dn||y.minFilter!==Rc&&y.minFilter!==Gs||y.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function nt(C,y){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",U),B(y));let ee=y.source,K=f.get(ee);K===void 0&&(K={},f.set(ee,K));let xe=G(y);if(xe!==C.__cacheKey){K[xe]===void 0&&(K[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),K[xe].usedTimes++;let ue=K[C.__cacheKey];ue!==void 0&&(K[C.__cacheKey].usedTimes--,ue.usedTimes===0&&H(y)),C.__cacheKey=xe,C.__webglTexture=K[xe].texture}return V}function it(C,y,V){return Math.floor(Math.floor(C/V)/y)}function Rt(C,y,V,ee){let xe=C.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,ee,y.data);else{xe.sort((Ue,I)=>Ue.start-I.start);let ue=0;for(let Ue=1;Ue<xe.length;Ue++){let I=xe[ue],oe=xe[Ue],fe=I.start+I.count,Ee=it(oe.start,y.width,4),ye=it(I.start,y.width,4);oe.start<=fe+1&&Ee===ye&&it(oe.start+oe.count-1,y.width,4)===Ee?I.count=Math.max(I.count,oe.start+oe.count-I.start):(++ue,xe[ue]=oe)}xe.length=ue+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Ue=0,I=xe.length;Ue<I;Ue++){let oe=xe[Ue],fe=Math.floor(oe.start/4),Ee=Math.ceil(oe.count/4),ye=fe%y.width,Pe=Math.floor(fe/y.width),Ze=Ee,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,ye,Pe,Ze,ge,V,ee,y.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function Ae(C,y,V){let ee=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ee=i.TEXTURE_3D);let K=nt(C,y),xe=y.source;t.bindTexture(ee,C.__webglTexture,i.TEXTURE0+V);let ue=n.get(xe);if(xe.version!==ue.__version||K===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap!="undefined"&&y.image instanceof ImageBitmap)===!1){let ge=kt.getPrimaries(kt.workingColorSpace),gt=y.colorSpace===os?null:kt.getPrimaries(y.colorSpace),Xe=y.colorSpace===os||ge===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let re=v(y.image,!1,s.maxTextureSize);re=we(y,re);let Te=r.convert(y.format,y.colorSpace),Ue=r.convert(y.type),I=M(y.internalFormat,Te,Ue,y.normalized,y.colorSpace,y.isVideoTexture);Ge(ee,y);let oe,fe=y.mipmaps,Ee=y.isVideoTexture!==!0,ye=ue.__version===void 0||K===!0,Pe=xe.dataReady,Ze=b(y,re);if(y.isDepthTexture)I=g(y.format===Vi,y.type),ye&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,I,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,I,re.width,re.height,0,Te,Ue,null));else if(y.isDataTexture)if(fe.length>0){Ee&&ye&&t.texStorage2D(i.TEXTURE_2D,Ze,I,fe[0].width,fe[0].height);for(let ge=0,gt=fe.length;ge<gt;ge++)oe=fe[ge],Ee?Pe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,oe.width,oe.height,Te,Ue,oe.data):t.texImage2D(i.TEXTURE_2D,ge,I,oe.width,oe.height,0,Te,Ue,oe.data);y.generateMipmaps=!1}else Ee?(ye&&t.texStorage2D(i.TEXTURE_2D,Ze,I,re.width,re.height),Pe&&Rt(y,re,Te,Ue)):t.texImage2D(i.TEXTURE_2D,0,I,re.width,re.height,0,Te,Ue,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ee&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,I,fe[0].width,fe[0].height,re.depth);for(let ge=0,gt=fe.length;ge<gt;ge++)if(oe=fe[ge],y.format!==mi)if(Te!==null)if(Ee){if(Pe)if(y.layerUpdates.size>0){let Xe=Qc(oe.width,oe.height,y.format,y.type);for(let Ie of y.layerUpdates){let _t=oe.data.subarray(Ie*Xe/oe.data.BYTES_PER_ELEMENT,(Ie+1)*Xe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Ie,oe.width,oe.height,1,Te,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,oe.width,oe.height,re.depth,Te,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,I,oe.width,oe.height,re.depth,0,oe.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,oe.width,oe.height,re.depth,Te,Ue,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,I,oe.width,oe.height,re.depth,0,Te,Ue,oe.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ee&&ye&&t.texStorage2D(i.TEXTURE_2D,Ze,I,fe[0].width,fe[0].height);for(let ge=0,gt=fe.length;ge<gt;ge++)oe=fe[ge],y.format!==mi?Te!==null?Ee?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,oe.width,oe.height,Te,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,I,oe.width,oe.height,0,oe.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Pe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,oe.width,oe.height,Te,Ue,oe.data):t.texImage2D(i.TEXTURE_2D,ge,I,oe.width,oe.height,0,Te,Ue,oe.data)}else if(y.isDataArrayTexture)if(Ee){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,I,re.width,re.height,re.depth),Pe)if(y.layerUpdates.size>0){let ge=Qc(re.width,re.height,y.format,y.type);for(let gt of y.layerUpdates){let Xe=re.data.subarray(gt*ge/re.data.BYTES_PER_ELEMENT,(gt+1)*ge/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,re.width,re.height,1,Te,Ue,Xe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Te,Ue,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,re.width,re.height,re.depth,0,Te,Ue,re.data);else if(y.isData3DTexture)Ee?(ye&&t.texStorage3D(i.TEXTURE_3D,Ze,I,re.width,re.height,re.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Te,Ue,re.data)):t.texImage3D(i.TEXTURE_3D,0,I,re.width,re.height,re.depth,0,Te,Ue,re.data);else if(y.isFramebufferTexture){if(ye)if(Ee)t.texStorage2D(i.TEXTURE_2D,Ze,I,re.width,re.height);else{let ge=re.width,gt=re.height;for(let Xe=0;Xe<Ze;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,I,ge,gt,0,Te,Ue,null),ge>>=1,gt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ge=i.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==ge){ge.appendChild(re),u.add(y),ge.onpaint=_t=>{let Jt=_t.changedElements;for(let gn of u)Jt.includes(gn.image)&&(gn.needsUpdate=!0)},ge.requestPaint();return}let gt;try{gt=ge.getElementImageDefaultSize(re)}catch(_t){if(_t.name!=="InvalidStateError")throw _t;ge.requestPaint();return}let Xe=Math.ceil(gt.width),Ie=Math.ceil(gt.height);if(Xe===0||Ie===0)return;(ye||C.__width!==Xe||C.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Xe,C.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:Xe,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(Ee&&ye){let ge=ce(fe[0]);t.texStorage2D(i.TEXTURE_2D,Ze,I,ge.width,ge.height)}for(let ge=0,gt=fe.length;ge<gt;ge++)oe=fe[ge],Ee?Pe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Te,Ue,oe):t.texImage2D(i.TEXTURE_2D,ge,I,Te,Ue,oe);y.generateMipmaps=!1}else if(Ee){if(ye){let ge=ce(re);t.texStorage2D(i.TEXTURE_2D,Ze,I,ge.width,ge.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ue,re)}else t.texImage2D(i.TEXTURE_2D,0,I,Te,Ue,re);T(y)&&y.mipmapsAutoUpdate===!0&&w(ee),ue.__version=xe.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ut(C,y,V){if(y.image.length!==6)return;let ee=nt(C,y),K=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let xe=n.get(K);if(K.version!==xe.__version||ee===!0){t.activeTexture(i.TEXTURE0+V);let ue=kt.getPrimaries(kt.workingColorSpace),ne=y.colorSpace===os?null:kt.getPrimaries(y.colorSpace),re=y.colorSpace===os||ue===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Te=y.isCompressedTexture||y.image[0].isCompressedTexture,Ue=y.image[0]&&y.image[0].isDataTexture,I=[];for(let Ie=0;Ie<6;Ie++)!Te&&!Ue?I[Ie]=v(y.image[Ie],!0,s.maxCubemapSize):I[Ie]=Ue?y.image[Ie].image:y.image[Ie],I[Ie]=we(y,I[Ie]);let oe=I[0],fe=r.convert(y.format,y.colorSpace),Ee=r.convert(y.type),ye=M(y.internalFormat,fe,Ee,y.normalized,y.colorSpace),Pe=y.isVideoTexture!==!0,Ze=xe.__version===void 0||ee===!0,ge=K.dataReady,gt=b(y,oe);Ge(i.TEXTURE_CUBE_MAP,y);let Xe;if(y.isDepthTexture){if(ye=g(y.format===Vi,y.type),Ze)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,oe.width,oe.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ye,oe.width,oe.height,0,fe,Ee,null)}else if(Te){Pe&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ye,oe.width,oe.height);for(let Ie=0;Ie<6;Ie++){Xe=I[Ie].mipmaps;for(let _t=0;_t<Xe.length;_t++){let Jt=Xe[_t];y.format!==mi?fe!==null?Pe?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t,0,0,Jt.width,Jt.height,fe,Jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t,ye,Jt.width,Jt.height,0,Jt.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t,0,0,Jt.width,Jt.height,fe,Ee,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t,ye,Jt.width,Jt.height,0,fe,Ee,Jt.data)}}}else{if(Xe=y.mipmaps,Pe&&Ze){Xe.length>0&&gt++;let Ie=ce(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ye,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Ue){Pe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,I[Ie].width,I[Ie].height,fe,Ee,I[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ye,I[Ie].width,I[Ie].height,0,fe,Ee,I[Ie].data);for(let _t=0;_t<Xe.length;_t++){let gn=Xe[_t].image[Ie].image;Pe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t+1,0,0,gn.width,gn.height,fe,Ee,gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t+1,ye,gn.width,gn.height,0,fe,Ee,gn.data)}}else{Pe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,fe,Ee,I[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ye,fe,Ee,I[Ie]);for(let _t=0;_t<Xe.length;_t++){let Jt=Xe[_t];Pe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t+1,0,0,fe,Ee,Jt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t+1,ye,fe,Ee,Jt.image[Ie])}}}T(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),xe.__version=K.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function St(C,y,V,ee,K,xe){let ue=r.convert(V.format,V.colorSpace),ne=r.convert(V.type),re=M(V.internalFormat,ue,ne,V.normalized,V.colorSpace),Te=n.get(y),Ue=n.get(V);if(Ue.__renderTarget=y,!Te.__hasExternalTextures){let I=Math.max(1,y.width>>xe),oe=Math.max(1,y.height>>xe);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,xe,re,I,oe,y.depth,0,ue,ne,null):t.texImage2D(K,xe,re,I,oe,0,ue,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),le(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,K,Ue.__webglTexture,0,Ne(y)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,K,Ue.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let ee=y.depthTexture,K=ee&&ee.isDepthTexture?ee.type:null,xe=g(y.stencilBuffer,K),ue=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(y),xe,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(y),xe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,xe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,C)}else{let ee=y.textures;for(let K=0;K<ee.length;K++){let xe=ee[K],ue=r.convert(xe.format,xe.colorSpace),ne=r.convert(xe.type),re=M(xe.internalFormat,ue,ne,xe.normalized,xe.colorSpace);le(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(y),re,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(y),re,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,re,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(C,y,V){let ee=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(y.depthTexture);K.__renderTarget=y;let xe=ee?y.depthTexture.image[0]:y.depthTexture.image;(!K.__webglTexture||xe.width!==y.width||xe.height!==y.height)&&(xe.width=y.width,xe.height=y.height,y.depthTexture.needsUpdate=!0),ee?de(y.depthTexture,0):J(y.depthTexture,0);let ue=K.__webglTexture,ne=Ne(y),re=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Te=y.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Oi)le(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,re,ue,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Te,re,ue,0);else if(y.depthTexture.format===Vi)le(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,re,ue,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Te,re,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(C){let y=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ee){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ee.removeEventListener("dispose",K)};ee.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=ee}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let ee=0;ee<6;ee++)bt(y.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?bt(y.__webglFramebuffer[0],C,0):bt(y.__webglFramebuffer,C,0);else if(V){y.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ee]),y.__webglDepthbuffer[ee]===void 0)y.__webglDepthbuffer[ee]=i.createRenderbuffer(),Lt(y.__webglDepthbuffer[ee],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=y.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,xe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Lt(y.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(C,y,V){let ee=n.get(C);y!==void 0&&St(ee.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&hn(C)}function $(C){let y=C.texture,V=n.get(C),ee=n.get(y);C.addEventListener("dispose",N),B(C);let K=C.textures,xe=C.isWebGLCubeRenderTarget===!0,ue=K.length>1;if(ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=y.version,o.memory.textures++),xe){V.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0){V.__webglFramebuffer[ne]=[];for(let re=0;re<y.mipmaps.length;re++)V.__webglFramebuffer[ne][re]=i.createFramebuffer()}else V.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let ne=0;ne<y.mipmaps.length;ne++)V.__webglFramebuffer[ne]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ue)for(let ne=0,re=K.length;ne<re;ne++){let Te=n.get(K[ne]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&le(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ne=0;ne<K.length;ne++){let re=K[ne];V.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ne]);let Te=r.convert(re.format,re.colorSpace),Ue=r.convert(re.type),I=M(re.internalFormat,Te,Ue,re.normalized,re.colorSpace,C.isXRRenderTarget===!0),oe=Ne(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,V.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,y);for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0)for(let re=0;re<y.mipmaps.length;re++)St(V.__webglFramebuffer[ne][re],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,re);else St(V.__webglFramebuffer[ne],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);T(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let ne=0,re=K.length;ne<re;ne++){let Te=K[ne],Ue=n.get(Te),I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ue.__webglTexture),Ge(I,Te),St(V.__webglFramebuffer,C,Te,i.COLOR_ATTACHMENT0+ne,I,0),T(Te)&&w(I)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ee.__webglTexture),Ge(ne,y),y.mipmaps.length>0)for(let re=0;re<y.mipmaps.length;re++)St(V.__webglFramebuffer[re],C,y,i.COLOR_ATTACHMENT0,ne,re);else St(V.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,ne,0);T(y)?w(ne):y.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&hn(C)}function L(C){let y=C.textures;for(let V=0,ee=y.length;V<ee;V++){let K=y[V];if(T(K)&&K.mipmapsAutoUpdate===!0){let xe=E(C),ue=n.get(K).__webglTexture;t.bindTexture(xe,ue),w(xe),t.unbindTexture()}}}let pe=[];function Be(C){if(C.samples>0){if(le(C)===!1){let y=C.textures,V=C.width,ee=C.height,K=i.COLOR_BUFFER_BIT,xe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(C),ne=y.length>1;if(ne)for(let Te=0;Te<y.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Te=0;Te<y.length;Te++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[Te]);let Ue=n.get(y[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,V,ee,0,0,V,ee,K,i.NEAREST),A===!0&&(pe.length=0,pe.push(i.COLOR_ATTACHMENT0+Te),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&pe.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Te=0;Te<y.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,ue.__webglColorRenderbuffer[Te]);let Ue=n.get(y[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&A){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ne(C){return Math.min(s.maxSamples,C.samples)}function le(C){let y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function _e(C){let y=o.render.frame;c.get(C)!==y&&(c.set(C,y),C.update())}function we(C,y){let V=C.colorSpace,ee=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==yo&&V!==os&&(kt.getTransfer(V)===$t?(ee!==mi||K!==ei)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",V)),y}function ce(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Re,this.resetTextureUnits=W,this.getTextureUnits=se,this.setTextureUnits=te,this.setTexture2D=J,this.setTexture2DArray=ae,this.setTexture3D=be,this.setTextureCube=de,this.rebindTextures=tn,this.setupRenderTarget=$,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=St,this.useMultisampledRTT=le,this.dispose=X}function iv(i,e){function t(n,s=os){let r,o=kt.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===bA)return i.UNSIGNED_SHORT_4_4_4_4;if(n===EA)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===SA)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Fc)return i.RGB;if(n===mi)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===CA)return i.RED;if(n===TA)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===PA)return i.RG_INTEGER;if(n===RA)return i.RGBA_INTEGER;if(n===Wo||n===Qo||n===qo||n===Yo)if(o===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===DA||n===IA||n===BA||n===LA)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===DA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===IA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===BA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===LA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===NA||n===FA||n===UA||n===OA||n===zA||n===Jo||n===kA)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===NA||n===FA)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===UA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===OA)return r.COMPRESSED_R11_EAC;if(n===zA)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===kA)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===HA||n===GA||n===VA||n===XA||n===WA||n===QA||n===qA||n===YA||n===JA||n===ZA||n===KA||n===jA||n===$A||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===HA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===GA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===VA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===XA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===WA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===QA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===YA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===JA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ZA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===KA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jA)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$A)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===Zo||n===ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pi({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends zi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,l=null,c=null,u=null,h=null,f=null,p=null,_=typeof XRWebGLBinding!="undefined",m=new ah,d={},v=t.getContextAttributes(),T=null,w=null,E=[],M=[],g=new vt,b=null,B=null,P=new Hn;P.viewport=new Ht;let U=new Hn;U.viewport=new Ht;let N=[P,U],F=new vA,O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=E[G];return J===void 0&&(J=new br,E[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=E[G];return J===void 0&&(J=new br,E[G]=J),J.getGripSpace()},this.getHand=function(G){let J=E[G];return J===void 0&&(J=new br,E[G]=J),J.getHandSpace()};function Q(G){let J=M.indexOf(G.inputSource);if(J===-1)return;let ae=E[J];ae!==void 0&&(ae.update(G.inputSource,G.frame,l||o),ae.dispatchEvent({type:G.type,data:G.inputSource}))}function H(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",he);for(let G=0;G<E.length;G++){let J=M[G];J!==null&&(M[G]=null,E[G].disconnect(J))}O=null,X=null,m.reset();for(let G in d)delete d[G];if(e.setRenderTarget(T),f=null,h=null,u=null,s=null,w=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),B!==null){let G=B.camera;G.fov=B.fov,G.zoom=B.zoom,G.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",he),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,be=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?Vi:Oi,be=v.stencil?Vs:Ci);let Ce={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ce),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Yn(h.textureWidth,h.textureHeight,{format:mi,type:ei,depthTexture:new ss(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Yn(f.framebufferWidth,f.framebufferHeight,{format:mi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(A),l=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he(G){for(let J=0;J<G.removed.length;J++){let ae=G.removed[J],be=M.indexOf(ae);be>=0&&(M[be]=null,E[be].disconnect(ae))}for(let J=0;J<G.added.length;J++){let ae=G.added[J],be=M.indexOf(ae);if(be===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=M.length){M.push(ae),be=Ce;break}else if(M[Ce]===null){M[Ce]=ae,be=Ce;break}if(be===-1)break}let de=E[be];de&&de.connect(ae)}}function z(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let J=G.near,ae=G.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),F.near=U.near=P.near=J,F.far=U.far=P.far=ae,(O!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,X=F.far),F.layers.mask=G.layers.mask|6,P.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let be=G.parent,de=F.cameras;z(F,be);for(let Ce=0;Ce<de.length;Ce++)z(de[Ce],be);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),B===null&&G.isPerspectiveCamera&&(B={camera:G,fov:G.fov,zoom:G.zoom}),W(G,F,be)};function W(G,J,ae){ae===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(ae.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=wo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&f===null))return A},this.setFoveation=function(G){A=G,h!==null&&(h.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(G){return d[G]};let se=null;function te(G,J){if(c=J.getViewerPose(l||o),p=J,c!==null){let ae=c.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let be=!1;ae.length!==F.cameras.length&&(F.cameras.length=0,be=!0);for(let Oe=0;Oe<ae.length;Oe++){let Ge=ae[Oe],nt=null;if(f!==null)nt=f.getViewport(Ge);else{let Rt=u.getViewSubImage(h,Ge);nt=Rt.viewport,Oe===0&&(e.setRenderTargetTextures(w,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(w))}let it=N[Oe];it===void 0&&(it=new Hn,it.layers.enable(Oe),it.viewport=new Ht,N[Oe]=it),it.matrix.fromArray(Ge.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Ge.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(nt.x,nt.y,nt.width,nt.height),Oe===0&&(F.matrix.copy(it.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),be===!0&&F.cameras.push(it)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Oe=u.getDepthInformation(ae[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<ae.length;Oe++){let Ge=ae[Oe].camera;if(Ge){let nt=d[Ge];nt||(nt=new Bo,d[Ge]=nt);let it=u.getCameraImage(Ge);nt.sourceTexture=it}}}}for(let ae=0;ae<E.length;ae++){let be=M[ae],de=E[ae];be!==null&&de!==void 0&&de.update(be,J,l||o)}se&&se(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let Re=new Nf;Re.setAnimationLoop(te),this.setAnimationLoop=function(G){se=G},this.dispose=function(){}}},ov=new Mt,Wf=new wt;Wf.set(-1,0,0,0,1,0,0,0,1);function av(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Vc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,T,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),c(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&f(m,d,w)):d.isMeshMatcapMaterial?(r(m,d),p(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?A(m,d,v,T):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Bn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Bn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),T=v.envMap,w=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(ov.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wf),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function A(m,d,v,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,v){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Bn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Av(i,e,t,n){let s={},r={};function o(v,T){let w=T.program;n.uniformBlockBinding(v,w,s[v.id])}function a(v,T){let w=s[v.id];w===void 0&&(p(v),w=A(v),s[v.id]=w,v.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(v,E);let M=e.render.frame;r[v.id]!==M&&(l(v),r[v.id]=M)}function A(v){let T=i.createBuffer(),w=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(v){let T=s[v.id],w=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,g=w.length;M<g;M++){let b=w[M];if(Array.isArray(b))for(let B=0,P=b.length;B<P;B++)c(b[B],M,B,E);else c(b,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(v,T,w,E){if(h(v,T,w,E)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let B=0;B<g.length;B++){let P=g[B],U=_(P,!0);u(P,v.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,T,w){typeof v=="number"||typeof v=="boolean"?T[w]=v:v.isMatrix3?(T[w]=v.elements[0],T[w+1]=v.elements[1],T[w+2]=v.elements[2],T[w+3]=0,T[w+4]=v.elements[3],T[w+5]=v.elements[4],T[w+6]=v.elements[5],T[w+7]=0,T[w+8]=v.elements[6],T[w+9]=v.elements[7],T[w+10]=v.elements[8],T[w+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-w),w):v.toArray(T,w)}function h(v,T,w,E){let M=v.value,g=T+"_"+w;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);let b=E[g],B=!1;for(let P=0;P<M.length;P++)f(M[P],b,P)===!0&&(B=!0);return B}return f(M,E,g)}function f(v,T,w){if(T[w]===void 0)return typeof v=="number"||typeof v=="boolean"?T[w]=v:ArrayBuffer.isView(v)?T[w]=v.slice():T[w]=v.clone(),!0;{let E=T[w];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let T=v.uniforms,w=0,E=16;for(let g=0,b=T.length;g<b;g++){let B=Array.isArray(T[g])?T[g]:[T[g]];for(let P=0,U=B.length;P<U;P++){let N=B[P],F=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(T[g])||Array.isArray(N.value),X=w;for(let H=0,he=F.length;H<he;H++){let z=F[H],W=_(z,O),se=w%E,te=se%W.boundary,Re=se+te;w+=te,Re!==0&&E-Re<W.storage&&(w+=E-Re),H===0&&(X=w),w+=W.storage}let Q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Q((w-X)/Float32Array.BYTES_PER_ELEMENT),N.__offset=X}}let M=w%E;return M>0&&(w+=E-M),v.__size=w,v.__cache={},this}function _(v,T){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:d}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function cv(){return Xi===null&&(Xi=new Pr(lv,16,16,Ss,ci),Xi.name="DFG_LUT",Xi.minFilter=qn,Xi.magFilter=qn,Xi.wrapS=Fi,Xi.wrapT=Fi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var fl=class{constructor(e={}){let{canvas:t=af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ei}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([RA,PA,TA]),d=new Set([ei,Ci,kr,Vs,bA,EA]),v=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,g=[],b=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,N=null,F=null,O=null,X=null;this._outputColorSpace=cn;let Q=0,H=0,he=null,z=-1,W=null,se=new Ht,te=new Ht,Re=null,G=new rt(0),J=0,ae=t.width,be=t.height,de=1,Ce=null,lt=null,Oe=new Ht(0,0,ae,be),Ge=new Ht(0,0,ae,be),nt=!1,it=new xs,Rt=new nA,Ae=!1,ut=!1,St=new Mt,Lt=new D,bt=new Ht,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function $(){return he===null?de:1}let L=n;function pe(S,k){return t.getContext(S,k)}let Be,Ne,le,_e,we,ce,C,y,V,ee,K,xe,ue,ne,re,Te,Ue,I,oe,fe,Ee,ye,Pe;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yA}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),L===null){let k="webgl2";if(L=pe(k,S),L===null)throw pe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(S){throw t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),xt("WebGLRenderer: "+S.message),S}function Ze(){Be=new yg(L),Be.init(),Ee=new iv(L,Be),Ne=new cg(L,Be,e,Ee),le=new tv(L,Be),Ne.reversedDepthBuffer&&h&&le.buffers.depth.setReversed(!0),F=L.createFramebuffer(),O=L.createFramebuffer(),X=L.createFramebuffer(),_e=new Sg(L),we=new Hx,ce=new nv(L,Be,le,we,Ne,Ee,_e),C=new _g(P),y=new wp(L),ye=new Ag(L,y),V=new Mg(L,y,_e,ye),ee=new Eg(L,V,y,ye,_e),I=new bg(L,Ne,ce),re=new hg(we),K=new kx(P,C,Be,Ne,ye,re),xe=new av(P,we),ue=new Vx,ne=new Jx(Be),Ue=new ag(P,C,le,ee,p,A),Te=new ev(P,ee,Ne),Pe=new Av(L,_e,Ne,le),oe=new lg(L,Be,_e),fe=new wg(L,Be,_e),_e.programs=K.programs,P.capabilities=Ne,P.extensions=Be,P.properties=we,P.renderLists=ue,P.shadowMap=Te,P.state=le,P.info=_e}_!==ei&&(B=new Tg(_,t.width,t.height,a,s,r));let ge=new Ah(P,L);this.xr=ge,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=Be.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Be.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(S){S===void 0||S===de||(de=S,this.setSize(ae,be,!1))},this.getSize=function(S){return S.set(ae,be)},this.setSize=function(S,k,j=!0){if(ge.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=S,be=k,t.width=Math.floor(S*de),t.height=Math.floor(k*de),j===!0&&(t.style.width=S+"px",t.style.height=k+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(ae*de,be*de).floor()},this.setDrawingBufferSize=function(S,k,j){ae=S,be=k,de=j,t.width=Math.floor(S*j),t.height=Math.floor(k*j),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(_===ei){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(se)},this.getViewport=function(S){return S.copy(Oe)},this.setViewport=function(S,k,j,q){S.isVector4?Oe.set(S.x,S.y,S.z,S.w):Oe.set(S,k,j,q),le.viewport(se.copy(Oe).multiplyScalar($()).round())},this.getScissor=function(S){return S.copy(Ge)},this.setScissor=function(S,k,j,q){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,k,j,q),le.scissor(te.copy(Ge).multiplyScalar($()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(S){le.setScissorTest(nt=S)},this.setOpaqueSort=function(S){Ce=S},this.setTransparentSort=function(S){lt=S},this.getClearColor=function(S){return S.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,j=!0){let q=0;if(S){let Y=!1;if(he!==null){let Le=he.texture.format;Y=m.has(Le)}if(Y){let Le=he.texture.type,Je=d.has(Le),Fe=Ue.getClearColor(),ke=Ue.getClearAlpha(),At=Fe.r,ct=Fe.g,It=Fe.b;Je?(v[0]=At,v[1]=ct,v[2]=It,v[3]=ke,L.clearBufferuiv(L.COLOR,0,v)):(T[0]=At,T[1]=ct,T[2]=It,T[3]=ke,L.clearBufferiv(L.COLOR,0,T))}else q|=L.COLOR_BUFFER_BIT}k&&(q|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),B!==null&&B.dispose(),Ue.dispose(),ue.dispose(),ne.dispose(),ce.dispose(),we.dispose(),C.dispose(),ee.dispose(),V.dispose(),ye.dispose(),Pe.dispose(),K.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",eo),ge.removeEventListener("sessionend",$s),Di.stop()};function gt(S){S.preventDefault(),Hc("WebGLRenderer: Context Lost."),U=!0}function Xe(){Hc("WebGLRenderer: Context Restored."),U=!1;let S=_e.autoReset,k=Te.enabled,j=Te.autoUpdate,q=Te.needsUpdate,Y=Te.type;Ze(),_e.autoReset=S,Te.enabled=k,Te.autoUpdate=j,Te.needsUpdate=q,Te.type=Y}function Ie(S){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function _t(S){let k=S.target;k.removeEventListener("dispose",_t),Jt(k)}function Jt(S){gn(S),we.remove(S)}function gn(S){let k=we.get(S).programs;k!==void 0&&(k.forEach(function(j){K.releaseProgram(j)}),(S.isShaderMaterial||S.isNodeMaterial)&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,j,q,Y,Le){k===null&&(k=hn);let Je=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Fe=Ii(S,k,j,q,Y);le.setMaterial(q,Je);let ke=j.index,At=1;if(q.wireframe===!0){if(ke=V.getWireframeAttribute(j),ke===void 0)return;At=2}let ct=j.drawRange,It=j.attributes.position,qe=ct.start*At,Ct=(ct.start+ct.count)*At;Le!==null&&(qe=Math.max(qe,Le.start*At),Ct=Math.min(Ct,(Le.start+Le.count)*At)),ke!==null?(qe=Math.max(qe,0),Ct=Math.min(Ct,ke.count)):It!=null&&(qe=Math.max(qe,0),Ct=Math.min(Ct,It.count));let ln=Ct-qe;if(ln<0||ln===1/0)return;ye.setup(Y,q,Fe,j,ke);let nn,Ft=oe;if(ke!==null&&(nn=y.get(ke),Ft=fe,Ft.setIndex(nn)),Y.isMesh)q.wireframe===!0?(le.setLineWidth(q.wireframeLinewidth*$()),Ft.setMode(L.LINES)):Ft.setMode(L.TRIANGLES);else if(Y.isLine){let En=q.linewidth;En===void 0&&(En=1),le.setLineWidth(En*$()),Y.isLineSegments?Ft.setMode(L.LINES):Y.isLineLoop?Ft.setMode(L.LINE_LOOP):Ft.setMode(L.LINE_STRIP)}else Y.isPoints?Ft.setMode(L.POINTS):Y.isSprite&&Ft.setMode(L.TRIANGLES);if(Y.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Ft.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let En=Y._multiDrawStarts,We=Y._multiDrawCounts,Fn=Y._multiDrawCount,Xt=ke?y.get(ke).bytesPerElement:1,cs=we.get(q).currentProgram.getUniforms();for(let Cn=0;Cn<Fn;Cn++)cs.setValue(L,"_gl_DrawID",Cn),Ft.render(En[Cn]/Xt,We[Cn])}else if(Y.isInstancedMesh)Ft.renderInstances(qe,ln,Y.count);else if(j.isInstancedBufferGeometry){let En=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,We=Math.min(j.instanceCount,En);Ft.renderInstances(qe,ln,We)}else Ft.render(qe,ln)};function hi(S,k,j,q){N!==null&&S.isNodeMaterial&&N.setObject(q,S),Ae===!0&&re.setState(S,j,!1),S.transparent===!0&&S.side===Ln&&S.forceSinglePass===!1?(S.side=Bn,S.needsUpdate=!0,vi(S,k,q),S.side=Ms,S.needsUpdate=!0,vi(S,k,q),S.side=Ln):vi(S,k,q)}this.compile=function(S,k,j=null){j===null&&(j=S),N!==null&&N.renderStart(S,k,j),M=ne.get(j),M.init(k),b.push(M),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),S!==j&&S.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),ut=this.localClippingEnabled,Ae=re.init(this.clippingPlanes,ut),Ae===!0&&re.setGlobalState(this.clippingPlanes,k),N!==null&&Te.render(M.state.shadowsArray,j,k);let q=new Set;return S.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Le=Y.material;if(Le)if(Array.isArray(Le))for(let Je=0;Je<Le.length;Je++){let Fe=Le[Je];hi(Fe,j,k,Y),q.add(Fe)}else hi(Le,j,k,Y),q.add(Le)}),M=b.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(S,k,j=null){let q=this.compile(S,k,j);return new Promise(Y=>{function Le(){if(q.forEach(function(Je){let ke=we.get(Je).currentProgram;(ke===void 0||ke.isReady())&&q.delete(Je)}),q.size===0){Y(S);return}setTimeout(Le,10)}Be.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let $r=null;function js(S){$r&&$r(S)}function eo(){Di.stop()}function $s(){Di.start()}let Di=new Nf;Di.setAnimationLoop(js),typeof self!="undefined"&&Di.setContext(self),this.setAnimationLoop=function(S){$r=S,ge.setAnimationLoop(S),S===null?Di.stop():Di.start()},ge.addEventListener("sessionstart",eo),ge.addEventListener("sessionend",$s),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;N!==null&&N.renderStart(S,k);let j=ge.enabled===!0&&ge.isPresenting===!0,q=B!==null&&(he===null||j)&&B.begin(P,he);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(k),k=ge.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,k,he),M=ne.get(S,b.length),M.init(k),M.state.textureUnits=ce.getTextureUnits(),b.push(M),St.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Rt.setFromArrayCamera(k):it.setFromProjectionMatrix(St,fi,k.reversedDepth),ut=this.localClippingEnabled,Ae=re.init(this.clippingPlanes,ut),E=ue.get(S,g.length),E.init(),g.push(E),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Je=P.xr.getDepthSensingMesh();Je!==null&&er(Je,k,-1/0,P.sortObjects)}er(S,k,0,P.sortObjects),E.finish(),N!==null&&N.updateLights(M.state.lightsArray),P.sortObjects===!0&&E.sort(Ce,lt),tn=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,tn&&Ue.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&re.beginShadows();let Y=M.state.shadowsArray;if(Te.render(Y,S,k),Ae===!0&&re.endShadows(),(q&&B.hasRenderPass())===!1){let Je=E.opaque,Fe=E.transmissive;if(M.setupLights(),k.isArrayCamera){let ke=k.cameras;if(Fe.length>0)for(let At=0,ct=ke.length;At<ct;At++){let It=ke[At];Nt(Je,Fe,S,It)}tn&&Ue.render(S);for(let At=0,ct=ke.length;At<ct;At++){let It=ke[At];aa(E,S,It,It.viewport)}}else Fe.length>0&&Nt(Je,Fe,S,k),tn&&Ue.render(S),aa(E,S,k)}he!==null&&H===0&&(ce.updateMultisampleRenderTarget(he),ce.updateRenderTargetMipmap(he)),q&&B.end(P),S.isScene===!0&&S.onAfterRender(P,S,k),ye.resetDefaultState(),z=-1,W=null,b.pop(),b.length>0?(M=b[b.length-1],ce.setTextureUnits(M.state.textureUnits),Ae===!0&&re.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,N!==null&&N.renderEnd()};function er(S,k,j,q){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Je=k.isArrayCamera?Rt:it;if(!S.frustumCulled||S.intersectsFrustum(Je)){q&&bt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(St);let Fe=ee.update(S),ke=S.material;ke.visible&&E.push(S,Fe,ke,j,bt.z,null,k)}}else if(S.isMesh||S.isLine||S.isPoints){let Je=k.isArrayCamera?Rt:it;if(!S.frustumCulled||S.intersectsFrustum(Je)){let Fe=ee.update(S),ke=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),bt.copy(S.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),bt.copy(Fe.boundingSphere.center)),bt.applyMatrix4(S.matrixWorld).applyMatrix4(St)),Array.isArray(ke)){let At=Fe.groups;for(let ct=0,It=At.length;ct<It;ct++){let qe=At[ct],Ct=ke[qe.materialIndex];Ct&&Ct.visible&&E.push(S,Fe,Ct,j,bt.z,qe,k)}}else ke.visible&&E.push(S,Fe,ke,j,bt.z,null,k)}}}let Le=S.children;for(let Je=0,Fe=Le.length;Je<Fe;Je++)er(Le[Je],k,j,q)}function aa(S,k,j,q){let{opaque:Y,transmissive:Le,transparent:Je}=S;M.setupLightsView(j),Ae===!0&&re.setGlobalState(P.clippingPlanes,j),q&&le.viewport(se.copy(q)),Y.length>0&&qi(Y,k,j),Le.length>0&&qi(Le,k,j),Je.length>0&&qi(Je,k,j),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Nt(S,k,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let qe=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new Yn(1,1,{generateMipmaps:!0,type:qe?ci:ei,minFilter:Gs,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:kt.workingColorSpace})}let Le=M.state.transmissionRenderTarget[q.id],Je=q.viewport||se;Le.setSize(Je.z*P.transmissionResolutionScale,Je.w*P.transmissionResolutionScale);let Fe=P.getRenderTarget(),ke=P.getActiveCubeFace(),At=P.getActiveMipmapLevel();P.setRenderTarget(Le),P.getClearColor(G),J=P.getClearAlpha(),J<1&&P.setClearColor(16777215,.5),P.clear(),tn&&Ue.render(j);let ct=P.toneMapping;P.toneMapping=Gi;let It=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),Ae===!0&&re.setGlobalState(P.clippingPlanes,q),qi(S,j,q),ce.updateMultisampleRenderTarget(Le),ce.updateRenderTargetMipmap(Le),Be.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ct=0,ln=k.length;Ct<ln;Ct++){let nn=k[Ct],{object:Ft,geometry:En,material:We,group:Fn}=nn;if(We.side===Ln&&Ft.layers.test(q.layers)){let Xt=We.side;We.side=Bn,We.needsUpdate=!0,to(Ft,j,q,En,We,Fn),We.side=Xt,We.needsUpdate=!0,qe=!0}}qe===!0&&(ce.updateMultisampleRenderTarget(Le),ce.updateRenderTargetMipmap(Le))}P.setRenderTarget(Fe,ke,At),P.setClearColor(G,J),It!==void 0&&(q.viewport=It),P.toneMapping=ct}function qi(S,k,j){let q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,Le=S.length;Y<Le;Y++){let Je=S[Y],{object:Fe,geometry:ke,group:At}=Je,ct=Je.material;ct.allowOverride===!0&&q!==null&&(ct=q),Fe.layers.test(j.layers)&&to(Fe,k,j,ke,ct,At)}}function to(S,k,j,q,Y,Le){N!==null&&Y.isNodeMaterial&&N.setObject(S,Y),S.onBeforeRender(P,k,j,q,Y,Le),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Y.onBeforeRender(P,k,j,q,S,Le),Y.transparent===!0&&Y.side===Ln&&Y.forceSinglePass===!1?(Y.side=Bn,Y.needsUpdate=!0,P.renderBufferDirect(j,k,q,Y,S,Le),Y.side=Ms,Y.needsUpdate=!0,P.renderBufferDirect(j,k,q,Y,S,Le),Y.side=Ln):P.renderBufferDirect(j,k,q,Y,S,Le),S.onAfterRender(P,k,j,q,Y,Le)}function As(S){let k=0;for(let j of S)j.texture!==null&&k++;return k}function vi(S,k,j){k.isScene!==!0&&(k=hn);let q=we.get(S),Y=M.state.lights,Le=M.state.shadowsArray,Je=Y.state.version,Fe=K.getParameters(S,Y.state,Le,k,j,M.state.lightProbeGridArray),ke=K.getProgramCacheKey(Fe),At=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let ct=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=C.get(S.envMap||q.environment,ct),q.envMapRotation=q.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,At===void 0&&(S.addEventListener("dispose",_t),At=new Map,q.programs=At,q.programVariants=new Map);let It=At.get(ke);if(It!==void 0){if(q.currentProgram===It&&q.lightsStateVersion===Je)return Zt(S,Fe),It}else Fe.uniforms=K.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,j,Fe),S.onBeforeCompile(Fe,P),It=K.acquireProgram(Fe,ke),At.set(ke,It),q.uniforms=Fe.uniforms;let qe=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(qe.clippingPlanes=re.uniform),Zt(S,Fe),q.needsLights=bl(S),q.lightsStateVersion=Je,q.needsLights&&(qe.ambientLightColor.value=Y.state.ambient,qe.sunLights.value=Y.state.sun,qe.sunLightShadows.value=Y.state.sunShadow,qe.directionalLights.value=Y.state.directional,qe.directionalLightShadows.value=Y.state.directionalShadow,qe.spotLights.value=Y.state.spot,qe.spotLightShadows.value=Y.state.spotShadow,qe.rectAreaLights.value=Y.state.rectArea,qe.ltc_1.value=Y.state.rectAreaLTC1,qe.ltc_2.value=Y.state.rectAreaLTC2,qe.pointLights.value=Y.state.point,qe.pointLightShadows.value=Y.state.pointShadow,qe.hemisphereLights.value=Y.state.hemi,qe.sunShadowMatrix.value=Y.state.sunShadowMatrix,qe.sunShadowCascade.value=Y.state.sunShadowCascade,qe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,qe.spotLightMatrix.value=Y.state.spotLightMatrix,qe.spotLightMap.value=Y.state.spotLightMap,qe.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=As(M.state.lightProbeGridArray),q.currentProgram=It,q.uniformsList=null,It}function xn(S,k,j,q,Y){let Le=we.get(S),Je=Le.currentProgram.id+","+q+","+Y,Fe=Le.programVariants.get(Je);return Fe===void 0?(Fe=vi(S,k,j),Le.programVariants.set(Je,Fe)):(Le.currentProgram=Fe,Le.uniformsList=null,Le.outputColorSpace=q,Le.toneMapping=Y),Fe}function un(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Gr.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Zt(S,k){let j=we.get(S);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Ii(S,k,j,q,Y){k.isScene!==!0&&(k=hn),ce.resetTextureUnits();let Le=k.fog,Je=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Fe=he===null?P.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:kt.workingColorSpace,ke=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,At=C.get(q.envMap||Je,ke),ct=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,It=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),qe=!!j.morphAttributes.position,Ct=!!j.morphAttributes.normal,ln=!!j.morphAttributes.color,nn=Gi;q.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(nn=P.toneMapping);let Ft=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,En=Ft!==void 0?Ft.length:0,We=we.get(q),Fn=M.state.lights;if(Ae===!0&&(ut===!0||S!==W)){let R=S===W&&q.id===z;re.setState(q,S,R)}let Xt=!1,cs=!1;q.version===We.__version?We.needsLights&&We.lightsStateVersion!==Fn.state.version||Y.isBatchedMesh&&We.batching===!1||!Y.isBatchedMesh&&We.batching===!0||Y.isBatchedMesh&&We.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&We.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&We.instancing===!1||!Y.isInstancedMesh&&We.instancing===!0||Y.isSkinnedMesh&&We.skinning===!1||!Y.isSkinnedMesh&&We.skinning===!0||Y.isInstancedMesh&&We.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&We.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&We.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&We.instancingMorph===!1&&Y.morphTexture!==null||We.envMap!==At||q.fog===!0&&We.fog!==Le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==re.numPlanes||We.numIntersection!==re.numIntersection)||We.vertexAlphas!==ct||We.vertexTangents!==It||We.morphTargets!==qe||We.morphNormals!==Ct||We.morphColors!==ln||We.morphTargetsCount!==En||We.numLightProbeGrids!==As(M.state.lightProbeGridArray)?Xt=!0:(We.outputColorSpace!==Fe||We.toneMapping!==nn)&&(cs=!0):(Xt=!0,We.__version=q.version);let Cn=We.currentProgram;(Xt===!0||cs===!0)&&(Cn=cs===!0?xn(q,k,Y,Fe,nn):vi(q,k,Y),N&&q.isNodeMaterial&&N.onUpdateProgram(q,Cn,We));let tr=!1,Bi=!1,Ji=!1,Gt=Cn.getUniforms(),Mn=We.uniforms;if(le.useProgram(Cn.program)&&(tr=!0,Bi=!0,Ji=!0),q.id!==z&&(z=q.id,Bi=!0),tr||W!==S){le.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Gt.setValue(L,"projectionMatrix",S.projectionMatrix),Gt.setValue(L,"viewMatrix",S.matrixWorldInverse);let Z=Gt.map.cameraPosition;Z!==void 0&&Z.setValue(L,Lt.setFromMatrixPosition(S.matrixWorld)),Ne.logarithmicDepthBuffer&&Gt.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Gt.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),W!==S&&(W=S,Bi=!0,Ji=!0)}if(We.needsLights&&(Fn.state.sunShadowMap.length>0&&Gt.setValue(L,"sunShadowMap",Fn.state.sunShadowMap,ce),Fn.state.directionalShadowMap.length>0&&Gt.setValue(L,"directionalShadowMap",Fn.state.directionalShadowMap,ce),Fn.state.spotShadowMap.length>0&&Gt.setValue(L,"spotShadowMap",Fn.state.spotShadowMap,ce),Fn.state.pointShadowMap.length>0&&Gt.setValue(L,"pointShadowMap",Fn.state.pointShadowMap,ce)),Y.isSkinnedMesh){Gt.setOptional(L,Y,"bindMatrix"),Gt.setOptional(L,Y,"bindMatrixInverse");let R=Y.skeleton;R&&(R.boneTexture===null&&R.computeBoneTexture(),Gt.setValue(L,"boneTexture",R.boneTexture,ce))}Y.isBatchedMesh&&(Gt.setOptional(L,Y,"batchingTexture"),Gt.setValue(L,"batchingTexture",Y._matricesTexture,ce),Gt.setOptional(L,Y,"batchingIdTexture"),Gt.setValue(L,"batchingIdTexture",Y._indirectTexture,ce),Gt.setOptional(L,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Gt.setValue(L,"batchingColorTexture",Y._colorsTexture,ce));let x=j.morphAttributes;if((x.position!==void 0||x.normal!==void 0||x.color!==void 0)&&I.update(Y,j,Cn),(Bi||We.receiveShadow!==Y.receiveShadow)&&(We.receiveShadow=Y.receiveShadow,Gt.setValue(L,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=cv()),Bi){if(Gt.setValue(L,"toneMappingExposure",P.toneMappingExposure),We.needsLights&&ls(Mn,Ji),Le&&q.fog===!0&&xe.refreshFogUniforms(Mn,Le),xe.refreshMaterialUniforms(Mn,q,de,be,M.state.transmissionRenderTarget[S.id]),We.needsLights&&We.numLightProbeGrids>0){let R=w,Z=0;for(let ie of M.state.lightProbeGridArray)ie.texture!==null&&(R.textures[Z]=ie.texture,R.min[Z]=ie.boundingBox.min,R.max[Z]=ie.boundingBox.max,R.resolution[Z]=ie.resolution,R.intensity[Z]=ie.intensity,Z++);for(let ie in R)R[ie].length=Z;Mn.probesSH.value=R.textures,Mn.probesMin.value=R.min,Mn.probesMax.value=R.max,Mn.probesResolution.value=R.resolution,Mn.probesIntensity.value=R.intensity}Gr.upload(L,un(We),Mn,ce)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Gr.upload(L,un(We),Mn,ce),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Gt.setValue(L,"center",Y.center),Gt.setValue(L,"modelViewMatrix",Y.modelViewMatrix),Gt.setValue(L,"normalMatrix",Y.normalMatrix),Gt.setValue(L,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let R=q.uniformsGroups;for(let Z=0,ie=R.length;Z<ie;Z++){let Se=R[Z];Pe.update(Se,Cn),Pe.bind(Se,Cn)}}return Cn}function ls(S,k){S.ambientLightColor.needsUpdate=k,S.sunLights.needsUpdate=k,S.sunLightShadows.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function bl(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(S,k,j){let q=we.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),we.get(S.texture).__webglTexture=k,we.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let j=we.get(S);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,j=0){he=S,Q=k,H=j;let q=null,Y=!1,Le=!1;if(S){let Fe=we.get(S);if(Fe.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(L.FRAMEBUFFER,Fe.__webglFramebuffer),se.copy(S.viewport),te.copy(S.scissor),Re=S.scissorTest,le.viewport(se),le.scissor(te),le.setScissorTest(Re),z=-1;return}else if(Fe.__webglFramebuffer===void 0)ce.setupRenderTarget(S);else if(Fe.__hasExternalTextures)ce.rebindTextures(S,we.get(S.texture).__webglTexture,we.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ct=S.depthTexture;if(Fe.__boundDepthTexture!==ct){if(ct!==null&&we.has(ct)&&(S.width!==ct.image.width||S.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(S)}}let ke=S.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Le=!0);let At=we.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(At[k])?q=At[k][j]:q=At[k],Y=!0):S.samples>0&&ce.useMultisampledRTT(S)===!1?q=we.get(S).__webglMultisampledFramebuffer:Array.isArray(At)?q=At[j]:q=At,se.copy(S.viewport),te.copy(S.scissor),Re=S.scissorTest}else se.copy(Oe).multiplyScalar(de).round(),te.copy(Ge).multiplyScalar(de).round(),Re=nt;if(j!==0&&(q=F),le.bindFramebuffer(L.FRAMEBUFFER,q)&&le.drawBuffers(S,q),le.viewport(se),le.scissor(te),le.setScissorTest(Re),Y){let Fe=we.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Fe.__webglTexture,j)}else if(Le){let Fe=k;for(let ke=0;ke<S.textures.length;ke++){let At=we.get(S.textures[ke]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ke,At.__webglTexture,j,Fe)}}else if(S!==null&&j!==0){let Fe=we.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,j)}z=-1};function Yi(S){let k=we.get(S);return(k.__readFormat!==S.format||k.__readType!==S.type)&&(k.__readFormat=S.format,k.__readType=S.type,k.__formatReadable=Ne.textureFormatReadable(S.format),k.__typeReadable=Ne.textureTypeReadable(S.type)),k}this.readRenderTargetPixels=function(S,k,j,q,Y,Le,Je,Fe=0){if(!(S&&S.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Je!==void 0&&(ke=ke[Je]),Array.isArray(ke)&&(ke=ke[0]),ke){let At=le.getBoundFramebuffer(L.READ_FRAMEBUFFER);le.bindFramebuffer(L.READ_FRAMEBUFFER,ke);try{let ct=S.textures[Fe],It=ct.format,qe=ct.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe);let Ct=Yi(ct);if(Ct.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-q&&j>=0&&j<=S.height-Y&&L.readPixels(k,j,q,Y,Ee.convert(It),Ee.convert(qe),Le)}finally{le.bindFramebuffer(L.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(S,k,j,q,Y,Le,Je,Fe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Je!==void 0&&(ke=ke[Je]),Array.isArray(ke)&&(ke=ke[0]),ke)if(k>=0&&k<=S.width-q&&j>=0&&j<=S.height-Y){let At=le.getBoundFramebuffer(L.READ_FRAMEBUFFER);le.bindFramebuffer(L.READ_FRAMEBUFFER,ke);let ct=S.textures[Fe],It=ct.format,qe=ct.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe);let Ct=Yi(ct);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ln),L.bufferData(L.PIXEL_PACK_BUFFER,Le.byteLength,L.STREAM_READ),L.readPixels(k,j,q,Y,Ee.convert(It),Ee.convert(qe),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(L.READ_FRAMEBUFFER,At);let nn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await lf(L,nn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ln),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Le),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ln),L.deleteSync(nn),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,j=0){let q=Math.pow(2,-j),Y=Math.floor(S.image.width*q),Le=Math.floor(S.image.height*q),Je=k!==null?k.x:0,Fe=k!==null?k.y:0;ce.setTexture2D(S,0),le.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,Je,Fe,Y,Le),le.unbindTexture()},this.copyTextureToTexture=function(S,k,j=null,q=null,Y=0,Le=0){let Je,Fe,ke,At,ct,It,qe,Ct,ln,nn=S.isCompressedTexture?S.mipmaps[Le]:S.image;if(j!==null)Je=j.max.x-j.min.x,Fe=j.max.y-j.min.y,ke=j.isBox3?j.max.z-j.min.z:1,At=j.min.x,ct=j.min.y,It=j.isBox3?j.min.z:0;else{let Gt=Math.pow(2,-Y);Je=Math.floor(S.width*Gt),Fe=Math.floor(S.height*Gt),S.isDataArrayTexture?ke=nn.depth:S.isData3DTexture?ke=Math.floor(nn.depth*Gt):ke=1,At=0,ct=0,It=0}q!==null?(qe=q.x,Ct=q.y,ln=q.z):(qe=0,Ct=0,ln=0);let Ft=Ee.convert(k.format),En=Ee.convert(k.type),We;k.isData3DTexture?(ce.setTexture3D(k,0),We=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ce.setTexture2DArray(k,0),We=L.TEXTURE_2D_ARRAY):(ce.setTexture2D(k,0),We=L.TEXTURE_2D),le.activeTexture(L.TEXTURE0),le.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),le.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),le.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let Fn=le.getParameter(L.UNPACK_ROW_LENGTH),Xt=le.getParameter(L.UNPACK_IMAGE_HEIGHT),cs=le.getParameter(L.UNPACK_SKIP_PIXELS),Cn=le.getParameter(L.UNPACK_SKIP_ROWS),tr=le.getParameter(L.UNPACK_SKIP_IMAGES);le.pixelStorei(L.UNPACK_ROW_LENGTH,nn.width),le.pixelStorei(L.UNPACK_IMAGE_HEIGHT,nn.height),le.pixelStorei(L.UNPACK_SKIP_PIXELS,At),le.pixelStorei(L.UNPACK_SKIP_ROWS,ct),le.pixelStorei(L.UNPACK_SKIP_IMAGES,It);let Bi=S.isDataArrayTexture||S.isData3DTexture,Ji=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let Gt=we.get(S),Mn=we.get(k),x=we.get(Gt.__renderTarget),R=we.get(Mn.__renderTarget);le.bindFramebuffer(L.READ_FRAMEBUFFER,x.__webglFramebuffer),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,R.__webglFramebuffer);for(let Z=0;Z<ke;Z++)Bi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(S).__webglTexture,Y,It+Z),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(k).__webglTexture,Le,ln+Z)),L.blitFramebuffer(At,ct,At+Je,ct+Fe,qe,Ct,qe+Je,Ct+Fe,L.DEPTH_BUFFER_BIT,L.NEAREST);le.bindFramebuffer(L.READ_FRAMEBUFFER,null),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Y!==0||S.isRenderTargetTexture||we.has(S)){let Gt=we.get(S),Mn=we.get(k);le.bindFramebuffer(L.READ_FRAMEBUFFER,O),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,X);for(let x=0;x<ke;x++)Bi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gt.__webglTexture,Y,It+x):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Gt.__webglTexture,Y),Ji?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mn.__webglTexture,Le,ln+x):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mn.__webglTexture,Le),Y!==0?L.blitFramebuffer(At,ct,At+Je,ct+Fe,qe,Ct,qe+Je,Ct+Fe,L.COLOR_BUFFER_BIT,L.NEAREST):Ji?L.copyTexSubImage3D(We,Le,qe,Ct,ln+x,At,ct,Je,Fe):L.copyTexSubImage2D(We,Le,qe,Ct,At,ct,Je,Fe);le.bindFramebuffer(L.READ_FRAMEBUFFER,null),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ji?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(We,Le,qe,Ct,ln,Je,Fe,ke,Ft,En,nn.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(We,Le,qe,Ct,ln,nn.width,nn.height,ke,Ft,nn.data):L.texSubImage3D(We,Le,qe,Ct,ln,Je,Fe,ke,Ft,En,nn):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Le,qe,Ct,Je,Fe,Ft,En,nn.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Le,qe,Ct,nn.width,nn.height,Ft,nn.data):L.texSubImage2D(L.TEXTURE_2D,Le,qe,Ct,Je,Fe,Ft,En,nn);le.pixelStorei(L.UNPACK_ROW_LENGTH,Fn),le.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xt),le.pixelStorei(L.UNPACK_SKIP_PIXELS,cs),le.pixelStorei(L.UNPACK_SKIP_ROWS,Cn),le.pixelStorei(L.UNPACK_SKIP_IMAGES,tr),Le===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&L.generateMipmap(We),le.unbindTexture()},this.initRenderTarget=function(S){we.get(S).__webglFramebuffer===void 0&&ce.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ce.setTextureCube(S,0):S.isData3DTexture?ce.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ce.setTexture2DArray(S,0):ce.setTexture2D(S,0),le.unbindTexture()},this.resetState=function(){Q=0,H=0,he=null,le.reset(),ye.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}};var ta=class i extends et{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new rt(t.color):new rt(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,A=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,c=new oi,u=new D,h=new D,f=new D,p=new Mt,_=new D(0,0,-1),m=new Ht,d=new D,v=new D,T=new Ht,w=new Mt,E=new Yn(r,o,{samples:l,type:ci}),M=new pi({name:A.name!==void 0?A.name:"unspecified",uniforms:Al.clone(A.uniforms),fragmentShader:A.fragmentShader,vertexShader:A.vertexShader});M.uniforms.tDiffuse.value=E.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=w,this.material=M,this.onBeforeRender=function(g,b,B){let P=this.getReflectionCamera(B);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(B.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),d.subVectors(h,f),d.dot(u)>0===!0&&this.forceUpdate===!1)return;d.reflect(u).negate(),d.add(h),p.extractRotation(B.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(f),v.subVectors(h,_),v.reflect(u).negate(),v.add(h),P.position.copy(d),P.up.set(0,1,0),P.up.applyMatrix4(p),P.up.reflect(u),P.lookAt(v),P.far=B.far,P.updateMatrixWorld(),P.projectionMatrix.copy(B.projectionMatrix),P.projectionMatrix.elements[8]*=-1,P.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(P.projectionMatrix),w.multiply(P.matrixWorldInverse),w.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(u,h),c.applyMatrix4(P.matrixWorldInverse),m.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let N=P.projectionMatrix;P.isOrthographicCamera?(T.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],T.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],T.z=-B.far,T.w=1):(T.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],T.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],T.z=-1,T.w=(1+N.elements[10])/N.elements[14]),m.multiplyScalar(2/m.dot(T)),N.elements[2]=m.x,N.elements[6]=m.y,P.isOrthographicCamera?(N.elements[10]=m.z-a,N.elements[14]=m.w-1):(N.elements[10]=m.z+1-a,N.elements[14]=m.w),n.visible=!1;let F=g.getRenderTarget(),O=g.xr.enabled,X=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(E),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(b,P),g.xr.enabled=O,g.shadowMap.autoUpdate=X,g.setRenderTarget(F);let Q=B.viewport;Q!==void 0&&g.state.viewport(Q),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=()=>{super.dispose(),E.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let b=this._reflectionCameras.get(g);return b===void 0&&(b=g.clone(),this._reflectionCameras.set(g,b)),b}}};ta.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Qr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,A=new sn;A.morphTargetsRelative=a;let l=0;for(let c=0;c<i.length;++c){let u=i[c],h=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;A.addGroup(l,p,c),l+=p}}if(t){let c=0,u=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=i[h].attributes.position.count}A.setIndex(u)}for(let c in r){let u=Qf(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;A.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){A.morphAttributes=A.morphAttributes||{},A.morphAttributes[c]=[];for(let h=0;h<u;++h){let f=[];for(let _=0;_<o[c].length;++_)f.push(o[c][_][h]);let p=Qf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;A.morphAttributes[c].push(p)}}}return A}function Qf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let c=i[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?Vn:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let o=new e(r),a=new ai(o,t,n),A=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=A/t;for(let h=0,f=c.count;h<f;h++)for(let p=0;p<t;p++){let _=c.getComponent(h,p);a.setComponent(h+u,p,_)}}else o.set(c.array,A);A+=c.count*t}return s!==void 0&&(a.gpuType=s),a}var hv=new Float64Array(1),o1=new Int32Array(hv.buffer);var qt=88.75,at=25,Ws=[qt,10.2,at];var uv={x:.35,z:.8};function ze(i,e){return{x:i,z:e}}function Me(i,e){return ze(i.x+e.x,i.z+e.z)}function ve(i,e){return ze(i.x-e.x,i.z-e.z)}function me(i,e){return ze(i.x*e,i.z*e)}function tt(i){return Math.hypot(i.x,i.z)}function ot(i){var e=tt(i);return e>1e-6?ze(i.x/e,i.z/e):ze(-1,0)}function Jn(i){return ze(-i.z,i.x)}function na(i,e){var t=Math.cos(e),n=Math.sin(e);return ze(i.x*t-i.z*n,i.x*n+i.z*t)}function Kt(i,e,t){return i+(e-i)*t}function qr(i){return i<0?0:i>1?1:i}function Ke(i){return i=qr(i),i*i*(3-2*i)}function ht(i){return ze(Math.max(49,Math.min(92.6,i.x)),Math.max(1.6,Math.min(48.4,i.z)))}function qf(i){return ze(Math.max(46,Math.min(93.2,i.x)),Math.max(1,Math.min(49,i.z)))}function gl(i,e){return ze(qt-e,i)}function fv(i,e){return i==="l"?e:i==="i"?e*e:i==="o"?1-(1-e)*(1-e):Ke(e)}function Wn(i){this.k=[{t:0,p:i}]}Wn.prototype.to=function(i,e,t){return this.k.push({t:i,p:e,e:t||"io"}),this};Wn.prototype.at=function(i){var e=this.k;if(i<=e[0].t)return e[0].p;for(var t=1;t<e.length;t++)if(i<=e[t].t){var n=e[t-1],s=e[t],r=fv(s.e,(i-n.t)/(s.t-n.t||1));return ze(Kt(n.p.x,s.p.x,r),Kt(n.p.z,s.p.z,r))}return e[e.length-1].p};function Ti(i,e){var t=0;return i.forEach(function(n){if(e>n.a&&e<n.b){var s=(e-n.a)/(n.b-n.a);t+=n.h*4*s*(1-s)}}),t}function dv(i,e,t,n){var s=i[1],r=e[1],o=Math.max(0,t-(s+r)/2);return[Kt(i[0],e[0],n),Kt(s,r,n)+4*o*n*(1-n),Kt(i[2],e[2],n)]}function lh(i){var e=i>>>0;return function(){e=e+1831565813>>>0;var t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ia(i){for(var e=2166136261,t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Yf(i,e,t){var n=ze(qt,at),s=gl(i.x,i.y),r=gl(i.ox,i.oy),o=tt(ve(s,n)),a=i.q>=3,A=a?-1:1,l=(e*7+(i.q||0))%2?1:-1,c=Math.abs(s.z-at)>.6?s.z>at?1:-1:l,u=o>4?ot(ve(s,n)):ot(ze(-1,c*.75)),h=Jn(u),f=i.m,p=i.f,_=p==="j"&&f!=="turn"&&f!=="fade"&&f!=="post",m=p==="d"||p==="l",d,v,T=null,w=s,E=f==="oop",M=[],g=.25;if(m&&o<2.6&&(w=Me(n,me(u,2.4))),p==="d"&&(f==="run"||f==="drive"||f==="cut"||f==="roll")&&(w=Me(n,me(u,5.2))),f==="spot")d=s,v=ht(Me(s,me(ot(Me(me(h,l),me(u,-.55))),8.5))),T=ht(Me(v,me(ot(ve(n,v)),3.8)));else if(f==="pull")d=ht(Me(s,Me(me(u,6),me(h,3*l)))),v=ht(Me(d,me(h,6*l))),T=ht(Me(v,me(ot(ve(n,v)),3))),M=[["d",s,.42],["h",s,.1]];else if(f==="step"){d=ht(Me(s,me(u,1)));var b=ht(ve(s,me(u,1.6)));v=ht(Me(d,me(h,6*l))),T=ht(Me(v,me(ot(ve(n,v)),3))),M=[["d",b,.3],["h",s,.24]]}else f==="drive"||f==="float"?(d=o<14?ht(Me(n,me(u,21))):ht(Me(s,me(u,9))),v=ht(Me(d,Me(me(h,6*l),me(u,2)))),M=[["d",w,Math.max(.42,tt(ve(d,w))/20)]]):f==="cut"?(v=ht(Me(n,me(na(u,l*1.25),17))),T=ht(Me(v,me(na(ot(ve(n,v)),-l*1.3),2.6))),d=ht(Me(n,me(ot(ve(v,n)),7.5))),M=[["h",w,.24]]):f==="roll"?(v=ht(Me(n,Me(me(u,18),me(h,3*l)))),d=ht(Me(n,me(ot(ve(v,n)),8))),M=[["h",w,.27]]):f==="oop"?(v=ht(Me(n,me(na(u,l*1),18))),T=ht(Me(v,me(na(ot(ve(n,v)),l*1.4),2.5))),w=Me(n,me(ot(ve(v,n)),2.3)),d=w):f==="run"?(v=ht(Me(s,me(u,21))),d=p==="j"?s:ht(Me(w,me(u,6.5))),d!==s&&(M=[["h",w,p==="d"?Math.max(.3,tt(ve(d,w))/15):.24]])):(d=s,v=ht(Me(s,Me(me(h,3.5*l),me(u,-1)))),T=ht(Me(s,me(h,-1.2*l))),M=f==="turn"?[["h",s,.32],["h",s,.22]]:[["h",ht(Me(s,me(h,.8*l))),.18],["h",s,.18]]);var B=tt(ve(r,n)),P=ot(ve(r,n)),U=_?B<15?r:ht(Me(n,me(P,8.5))):m?B<15?r:ht(Me(n,me(P,13))):B<15?ht(Me(n,me(P,17))):r;if(tt(ve(U,d))<7){var N=ve(U,d);U=ht(Me(d,me(tt(N)>.3?ot(N):ot(Jn(u)),7.5)))}var F=ot(ve(U,n)),O=ht(Me(n,me(F,Math.max(24,tt(ve(U,n))+4))));if(tt(ve(O,v))<7){var X=ot(ve(v,O));v=ht(Me(v,me(tt(X)?X:h,7))),tt(ve(O,v))<7&&(v=ht(ve(O,me(h,8*l))))}T&&tt(ve(T,U))<4&&(T=null);var Q=lh(ia("mb"+e+":"+(i.q||0)+":"+(i.c||"")+":"+i.x+":"+i.y)),H=11+6*Q(),he=f==="run"||f==="oop"?16.5+1.5*Q():11.5+5*Q(),z=Q()<.45,W=Q(),se=Q()<.5?1:-1,te=Q()<.5,Re=tt(ve(U,d)),G=E?Math.min(.85,.55+Re/100):Math.max(.3,Math.min(.62,.2+Re/75)),J=Math.max(.6,tt(ve(O,U))/H),ae=tt(ve(v,T||d))+(T?tt(ve(T,d)):0),be=Math.max(.75,ae/he),de=z&&J>.75?.16:0,Ce=Math.max(g+J+de+G,.08+be),lt=Ce-G,Oe=lt-J-de,Ge=Ce-be,nt=ot(ve(n,O)),it=Jn(nt),Rt=Oe+.25,Ae;if(Rt>.35&&W<.5?(Ae=new Wn(ht(Me(O,me(it,se*Math.min(2.6,1.4+Rt))))),Ae.k[0].t=-.25,Ae.to(Oe,O,"io")):Rt>.35?(Ae=new Wn(ht(Me(O,me(it,se*.9)))),Ae.k[0].t=-.25,Ae.to(-.25+Rt*.45,ht(Me(O,me(nt,Math.min(1.8,.8+Rt*.8)))),"io").to(Oe,O,"io")):(Ae=new Wn(O),Ae.k[0].t=-.25,Ae.to(Oe,O)),de){var ut=ze(Kt(O.x,U.x,.45),Kt(O.z,U.z,.45));Ae.to(Oe+J*.45,ut,"io").to(Oe+J*.45+de,ut,"l").to(lt,U,"io")}else Ae.to(lt,U,"io");Ae.to(lt+.6,ht(Me(U,me(ot(ve(U,O)),1.6))),"o");var St=T||d,Lt=Ge+.25,bt;if(Lt>.3&&f==="run")bt=new Wn(ht(Me(v,me(ot(ve(v,d)),Math.min(14,.8*he*Lt))))),bt.k[0].t=-.25,bt.to(Ge,v,"l");else if(Lt>.3){var hn=Jn(ot(ve(n,v))),tn=ot(ve(St,v)),$=hn.x*tn.x+hn.z*tn.z,L=Math.abs($)>.2?$>0?1:-1:se;bt=new Wn(ht(Me(v,me(hn,L*Math.min(3.6,2.4*Lt))))),bt.k[0].t=-.25,bt.to(Ge,v,"io")}else bt=new Wn(v),bt.k[0].t=-.25,bt.to(Ge,v);var pe=te?"i":"io";if(T){var Be=Ge+be*tt(ve(v,T))/Math.max(.1,ae);bt.to(Be,T,"io").to(Ce,d,f==="cut"||f==="oop"?f==="oop"?"i":pe:"io")}else bt.to(Ce,d,f==="run"||f==="oop"?"i":f==="cut"||f==="roll"?pe:"io");var Ne=[],le=[],_e=[],we={},ce=Ce;_e.push({a:-.3,b:lt,k:"drib",w:"P"});var C=E?[d.x,10.7,d.z]:{w:"S",t:Ce};E&&Ne.push(p==="d"?{a:Ce-.38,b:Ce+.42,h:1}:{a:Ce-.3,b:Ce+.32,h:3.1}),_e.push({a:lt,b:Ce,k:"air",p:{w:"P",t:lt},q:C,h:E?15:4.8+Re*.04,pass:1}),M.forEach(function(ge){var gt=ce,Xe=ge[0]==="d"&&p!=="d"&&(f==="drive"||f==="float")?20/(13+5*Q()):1;ce+=ge[2]*Xe,bt.to(ce,ge[1],p==="d"&&!E?"l":ge[0]==="d"?"io":"o"),_e.push({a:gt,b:ce,k:ge[0]==="d"?"drib":"hold",w:"S"})});var y,V,ee,K=12;if(m){if(E)_e.push({a:Ce,b:Ce+.04,k:"hold",w:"S"});else{var xe=Me(n,me(ot(ve(w,n)),p==="d"?1.3:2.1));i.fl.indexOf("r")>=0&&(xe=Me(n,me(na(ot(ve(w,n)),-l*1.9),2.2))),p==="d"?(bt.to(ce+.4,xe,"l"),Ne.push({a:ce+.02,b:ce+.82,h:1}),_e.push({a:ce,b:ce+.4,k:"hold",w:"S"}),ce+=.4):(bt.to(ce+.26,xe,"o"),Ne.push({a:ce-.02,b:ce+.54,h:2.4}),_e.push({a:ce,b:ce+.24,k:"hold",w:"S"}),ce+=.24)}var ue=bt.at(ce);ee=ce,p==="d"?(V=[qt+(ue.x-qt)*.35,10.9,at+(ue.z-at)*.35],_e.push({a:ce,b:ce+.06,k:"line",p:E?C:{w:"S",t:ce,y:4.9+Ti(Ne,ce)+1.5},q:V}),_e.push({a:ce+.06,b:ce+.16,k:"line",p:V,q:[qt,9.6,at]}),y=ce+.16,we.dunk=y):(_e.push({a:ce,b:ce+.3,k:"air",p:{w:"S",t:ce,y:4.9+Ti(Ne,ce)+3.9},q:Ws,h:12}),y=ce+.3),le.push({a:y-.32,b:y+.18,h:1.5})}else{var ne=f==="spot"?.16:f==="run"?.06:.04;_e.push({a:ce,b:ce+ne+.14,k:"hold",w:"S"}),ce+=ne;var re=p==="h"?1.1:p==="f"?1:1.7;Ne.push({a:ce,b:ce+.46,h:re}),ce+=.14,ee=ce,i.fl.indexOf("f")>=0&&bt.to(ce+.36,ht(Me(bt.at(ce),me(ot(ve(bt.at(ce),n)),1.6))),"o");var Te=bt.at(ce),Ue=tt(ve(Te,n)),tn=p==="h"?.5:p==="f"?.62:.42+Ue*.016;if(K=p==="f"?13.5+Ue*.1:p==="h"?12.6+Ue*.12:11.6+Ue*.22,V=[Te.x,9.2+re*.9,Te.z],i.fl.indexOf("b")>=0){var I=[89.85,11.3,at+Math.max(-1.3,Math.min(1.3,(Te.z-at)*.08))];_e.push({a:ce,b:ce+tn*.86,k:"air",p:V,q:I,h:K}),_e.push({a:ce+tn*.86,b:ce+tn,k:"line",p:I,q:Ws}),we.bank=ce+tn*.86}else _e.push({a:ce,b:ce+tn,k:"air",p:V,q:Ws,h:K,shot:1});y=ce+tn,le.push({a:ee+.05,b:ee+.5,h:1.3})}_e.push({a:y,b:y+2.2,k:"fall",p:[qt,9.6,at],dx:-(1.6+e%3*.6),dz:l*.7}),we.make=y;var oe=t==="a"?i.a:i.h,fe=t==="a"?i.h:i.a,Ee=i.q>=4&&i.s<=120&&Math.abs(oe-fe)<=6||i.q>=5,ye=i.q>=4&&oe-i.p<=fe&&oe>=fe,Pe=p==="d"||E||Ee||ye?1:i.p===3?.45:.12,Ze={p:i,i:e,left:a,cz:A,PA:Ae,SC:bt,J:Ne,JD:le,B:_e,ev:we,tP:lt,tC:Ce,tR:ee,tD:Oe,tS:Ge,O:U,C:d,S:s,F:w,sP:O,sS:v,pre:T,kick:_,I:Pe,ap:K,dur:y+.9};return Ze.bp=pv(Ze),Ze}function pv(i){var e=[i.sP,i.O,i.sS,i.C,i.S,i.F];i.pre&&e.push(i.pre);for(var t=Math.min.apply(null,e.map(function(v){return v.x})),n=e.map(function(v){return v.z}).concat([at-5,at+5]),s=Math.min.apply(null,n),r=Math.max.apply(null,n),o=(s+r)/2,a=10.5,A,l,c=13.5,u=0;u<6&&(A=Math.max(12,t-c),l=0,e.concat([ze(qt,at)]).forEach(function(v){l=Math.max(l,Math.abs(Math.atan2(v.z-o,v.x-A)))}),!(l<.72));u++)c+=3.5;l=l*1.12+.09;var h=[[90.5,13.6],[(i.S.x+qt)/2,i.ap+.8]],f=Math.atan2(-a,t-A),p=-9;h.forEach(function(v){p=Math.max(p,Math.atan2(v[1]-a,v[0]-A))});var _=(f+p)/2,m=(p-f)/2*1.1+.03,d=Math.max(.42,Math.min(1.5,Math.min(.32/Math.tan(m),.5/Math.tan(l))));return{px:A,py:a,pz:o,tx:A+30,ty:a+30*Math.tan(_),tz:o,k:d,cy:.5}}function Jf(i,e){return e==="P"?i.PA:e==="S"?i.SC:e==="O"?i.OB:e==="X"?i.XA:i.SC}function ml(i,e,t){if(Array.isArray(e))return e;var n=Jf(i,e.w),s=n.at(e.t),r=e.y!=null?e.y:4.9+(e.w==="S"?Ti(i.J,e.t):0);return[s.x+t.x,r,s.z+t.z]}function Qs(i,e,t){t=t||uv;for(var n=i.B,s=n[0],r=0;r<n.length&&e>=n[r].a;r++)s=n[r];var o=qr((e-s.a)/(s.b-s.a||1));if(s.k==="drib"||s.k==="hold"){var a=Jf(i,s.w),A=a.at(e),l=s.w==="S"?Ti(i.J,e):0;if(s.k==="hold")return[A.x+t.x,4.9+l,A.z+t.z];var c=Math.abs(Math.sin(Math.PI*(e-s.a)/.34));return[A.x+t.x*1.4,.45+3.4*c,A.z+t.z*1.4]}if(s.k==="air")return dv(ml(i,s.p,t),ml(i,s.q,t),s.h,o);if(s.k==="line"){var u=ml(i,s.p,t),h=ml(i,s.q,t);return[Kt(u[0],h[0],o),Kt(u[1],h[1],o),Kt(u[2],h[2],o)]}var f=e-s.a,p=32,_=s.p[1],m=Math.sqrt(2*_/p),d,v=Math.sqrt(2*2.2/p)*2,T=Math.sqrt(2*.6/p)*2;if(f<m)d=_-.5*p*f*f;else if(f<m+v){var w=f-m;d=Math.max(0,Math.sqrt(2*p*2.2)*w-.5*p*w*w)}else if(f<m+v+T){var E=f-m-v;d=Math.max(0,Math.sqrt(2*p*.6)*E-.5*p*E*E)}else d=0;var M=qr(f/1.6);return[s.p[0]+s.dx*Ke(M),d+.38,s.p[2]+s.dz*Ke(M)]}function ch(i,e){var t=ze(qt,at),n=i.p.f==="d"||i.p.f==="l",s=i.SC.at(Math.max(-.25,e-(n?.34:.2))),r=i.SC.at(e),o=4.2,a=(i.i%2?1:-1)*(i.left?-1:1);!n&&e>i.tC&&(o=Kt(4.2,2.7,Ke((e-i.tC)/Math.max(.2,i.tR-i.tC))));var A=ot(ve(t,s)),l=Me(Me(s,me(A,o)),me(Jn(A),1.1*a));if(i.kick){var c=i.PA.at(e),u=ze(Kt(r.x,c.x,.55)+1.5,Kt(r.z,c.z,.55)),h=e<i.tP?Ke((e-(i.tP-.85))/.6):1-Ke((e-i.tP)/Math.max(.25,(i.tR-i.tP)*.8));l=ze(Kt(l.x,u.x,.85*h),Kt(l.z,u.z,.85*h))}var f=ve(l,r);return tt(f)<2.6&&(l=Me(r,me(tt(f)>.01?ot(f):Jn(ot(ve(t,r))),2.6))),qf(l)}function Zf(i,e){var t=ze(qt,at),n=i.PA.at(Math.max(-.25,e-.14)),s=ot(ve(t,n)),r=Me(Me(n,me(s,3.4)),me(Jn(s),-1*(i.i%2?1:-1)*(i.left?-1:1)));if(e>i.tP){var o=i.SC.at(e),a=.4*Ke((e-i.tP)/.7);r=ze(Kt(r.x,(n.x+o.x)/2,a),Kt(r.z,(n.z+o.z)/2,a))}var A=i.PA.at(e),l=ve(r,A);tt(l)<2.4&&(r=Me(A,me(tt(l)>.01?ot(l):ze(1,0),2.4)));var c=i.SC.at(e),u=ve(r,c);tt(u)<2.6&&(r=Me(c,me(tt(u)>.01?ot(u):ze(0,1),2.6)));var h=ch(i,e),f=ve(r,h);return tt(f)<3&&(r=Me(h,me(tt(f)>.01?ot(f):ze(0,1),3))),qf(r)}var qs=94-qt,Dn=i=>ze(Math.max(1.8,Math.min(92.2,i.x)),Math.max(1.8,Math.min(48.2,i.z)));function hh(i,e,t){this.t0=i,this.dt=e,this.p=t}hh.prototype.at=function(i){let e=(i-this.t0)/this.dt,t=this.p.length;if(e<=0)return this.p[0];if(e>=t-1)return this.p[t-1];let n=Math.floor(e),s=e-n,r=this.p[n],o=this.p[n+1];return ze(Kt(r.x,o.x,s),Kt(r.z,o.z,s))};function xl(i,e,t,n,s,r,o){let a=.03333333333333333,A=Math.max(2,Math.ceil((e-i)/a)+1),l=[],c=t,u=ze(0,0);for(let h=0;h<A;h++){let f=i+h*a;l.push(c);let p=n(f),_=ve(p,c),m=tt(_),d=typeof s=="function"?s(f):s,v=m>.001?me(_,Math.min(d,m*2.4)/m):ze(0,0),T=ve(v,u),w=tt(T),E=r*a;if(w>E&&(T=me(T,E/w)),u=Me(u,T),c=Me(c,me(u,a)),o)for(let M of o(f+a)){let g=ve(c,M),b=tt(g);b<2.6&&(c=Me(M,me(b>.001?me(g,1/b):ze(0,1),2.6)))}c=Dn(c)}return new hh(i,a,l)}function Kf(i,e,t,n,s,r,o,a){let A=.03333333333333333,l=Math.max(2,Math.ceil((e-i)/A)+1),c=t.length,u=t.map(()=>[]),h=t.slice(),f=t.map(()=>ze(0,0));for(let p=0;p<l;p++){let _=i+p*A;for(let v=0;v<c;v++)u[v].push(h[v]);let m=n(_);for(let v=0;v<c;v++){let T=ve(m[v]||h[v],h[v]),w=tt(T),E=s[v]||16,M=w>.001?me(T,Math.min(E,w*2.4)/w):ze(0,0),g=ve(M,f[v]),b=tt(g),B=r*A;b>B&&(g=me(g,B/b)),f[v]=Me(f[v],g),h[v]=Me(h[v],me(f[v],A))}let d=o?o(_+A):[];for(let v=0;v<2;v++)for(let T=0;T<c;T++){for(let w=0;w<c;w++)if(w!==T){let E=ve(h[T],h[w]),M=tt(E);if(M<a){let g=me(M>.001?me(E,1/M):ze(T<w?-1:1,0),(a-M)/2);h[T]=Me(h[T],g),h[w]=ve(h[w],g)}}for(let w of d){let E=ve(h[T],w),M=tt(E);M<2.8&&(h[T]=Me(w,me(M>.001?me(E,1/M):ze(0,1),2.8)))}h[T]=Dn(h[T])}}return u.map(p=>new hh(i,A,p))}function vl(i,e,t){let n=i.map(s=>ze(s.x,s.z));for(let s=0;s<12;s++)for(let r=0;r<n.length;r++){for(let[o,a]of e){let A=ve(n[r],o),l=tt(A);l<a&&(n[r]=Me(o,me(l>.001?me(A,1/l):ze(1,0),a)))}for(let o=0;o<n.length;o++)if(o!==r){let a=ve(n[r],n[o]),A=tt(a);if(A<t){let l=me(A>.001?me(a,1/A):ze(0,1),(t-A)/2);n[r]=Me(n[r],l),n[o]=ve(n[o],l)}}n[r]=Dn(n[r])}return n}function jf(i,e,t){let n=ze(qt,at),s=ze(qs,at),r=gl(i.x,i.y),o=tt(ve(r,n)),a=i.q>=3,A=a?-1:1,l=lh(ia("mb2:"+e+":"+(i.q||0)+":"+i.s+":"+i.x+":"+i.y+":"+(i.id||""))),c=l()<.5?1:-1,u=Math.abs(r.z-at)>.6?r.z>at?1:-1:c,h=o>4?ot(ve(r,n)):ot(ze(-1,u*.75)),f=Jn(h),p=i.m,_=i.f,m=i.fl||"",d=_==="d"||_==="l",v=i.tr,T=!!i.pa,w=T&&(!!i.oop||p==="oop"),E=r.x>qt-12&&Math.abs(r.z-at)>17,M=E?ze(-1,0):h,g=16+2.5*l(),b=19+2.5*l(),B=r,P,U=[];d?w?(B=Me(n,me(h,2.3)),P=B):(B=_==="d"?Me(n,me(h,5.2)):o<2.6?Me(n,me(h,2.4)):r,P=ht(Me(B,me(h,6.5))),U=[["h",B,_==="d"?Math.max(.3,tt(ve(P,B))/15):.24]]):p==="step"?(P=ht(Me(r,me(M,1))),U=[["d",ht(ve(r,me(M,1.6))),.3],["h",r,.24]]):p==="turn"?(P=r,U=[["h",r,.32],["h",r,.22]]):p==="fade"||p==="post"?(P=r,U=[["h",ht(Me(r,me(f,.8*c))),.18],["h",r,.18]]):_==="f"||_==="h"||p==="float"?(P=ht(Me(r,me(h,7.5))),U=[["d",r,.4]]):p==="spot"&&T?P=r:(P=ht(Me(r,me(M,T?5.5:4.5))),U=[["d",r,T?.42:.32],["h",r,.1]]);let N=[],F=[],O=[],X={},Q,H,he=null,z=null,W,se,te,Re=null,G=null,J,ae=null,be=T?"P":"S",de=null,Ce=null,lt=null,Oe=null,Ge=null,nt=0,it=-.25,Rt=null;if(v){let _e=v.k==="st",we=l()<.5?1:-1;ae=v.r||be,ae==="P"&&!T&&(ae="S");let ce=Math.abs(P.z-at)>3?P.z>at?1:-1:-we,C,y=null,V=_e&&v.tk==="pass";_e?(C=v.g?Dn(ze(Math.min(46,qs+Math.max(2,v.g[1])),50-v.g[0])):ze(27+8*l(),at+we*(4+9*l())),V?(J=-1.2,Re=-.3,y=Re-.34,G=-.1):(J=-1.25,Re=-.3,G=-.02)):(C=ze(qs+3.5+3*l(),at+we*(2+4*l())),J=-.6,Re=J,G=-.18),lt=_e?Dn(Me(C,V?ze(2.8,we*.6):Me(me(ot(ve(s,C)),2.2),ze(.6,we*1.8)))):C;let ee=Dn(_e?ze(C.x+7+5*l(),at-we*(8+6*l())):ze(qs+15+4*l(),at-we*(9+5*l()))),K=Dn(_e?ze(C.x+4+6*l(),at+ce*(9+7*l())):ze(qs+10+6*l(),at+ce*(10+6*l()))),[xe,ue]=vl([ee,K],[[C,10],[s,6]],10),ne=Re+.22,re=null;_e&&(re=Dn(V?ze(Math.min(46,C.x+9),Kt(C.z,at,.6)+(l()-.5)*6):Me(C,ze(7.5,-we*2)))),V&&tt(ve(re,C))<8&&(re=Dn(Me(C,me(ot(ve(re,C)),8))));let Te=V?ot(ve(C,re)):null,Ue=V?Jn(Te):null,I=ye=>{let Pe=re?ze(Kt(re.x,C.x,Ke((ye-J)/(Re-J))),Kt(re.z,C.z,Ke((ye-J)/(Re-J)))):C;return Me(Pe,me(ot(ve(s,Pe)),Kt(3.4,1.6,Ke((ye-(Re-.3))/.3))))},oe=()=>{if(V){let Pe=Dn(Me(C,Me(me(Ue,4.2*(l()<.5?1:-1)),me(Te,1.2)))),Ze=new Wn(Pe);return Ze.k[0].t=J-.1,Ze.to(Re-.42,Dn(Me(Pe,me(Te,-.6))),"io").to(Re,C,"i").to(G,lt,"o"),Ze}let ye=new Wn(I(J));return ye.k[0].t=J-.1,_e?ye.to(Re-.3,I(Re-.3),"l").to(Re,I(Re),"io").to(G,lt,"o"):ye.to(G,C,"l"),ye},fe=null,Ee=null;if(ae!==be){fe=G+.24;let ye=be==="P"?xe:ue;Ce=Dn(ze(Math.max(ye.x,lt.x+13),Kt(ye.z,at,.35)));let Pe=(fe+.45-ne)*b;tt(ve(Ce,ye))>Pe&&(Ce=Me(ye,me(ot(ve(Ce,ye)),Pe))),Ee=fe+Math.max(.34,Math.min(.6,tt(ve(Ce,lt))/42)),te=Ee}else Ce=lt,te=G;if(be==="P"){de=w?ht(ze(qt-24-4*l(),at-ce*(5+5*l()))):d?ht(ze(qt-21-4*l(),at-ce*(2+4*l()))):ht(ze(Math.min(qt-20,P.x-7),at-ce*(4+6*l()))),tt(ve(de,P))<8&&(de=ht(Me(P,me(ot(ve(de,P)),8)))),nt=tt(ve(de,P));let ye=w?Math.min(.85,.55+nt/100):Math.max(.3,Math.min(.62,.2+nt/75)),Pe=ae==="S"?lt:ue,Ze=ae==="S"?fe+.12:ne,ge=Dn(ze(Math.max(Pe.x+6,P.x-(w?20:16)),at+ce*(w?13:15))),gt=tt(ve(ge,Pe)),Xe=tt(ve(P,ge)),Ie=(gt+Xe)/b,_t=tt(ve(de,Ce))/g;Ze+Ie>te+_t+ye&&(_t=Math.min(tt(ve(de,Ce))/9,Ze+Ie-ye-te)),W=te+_t,se=W+ye;let Jt=Math.max(Ze,se-Ie),gn=ae==="S"?null:ue;H=ae==="S"?oe():new Wn(gn),ae!=="S"?(H.k[0].t=J-.1,H.to(Jt,ue,"io")):H.to(Math.max(G+.1,Jt),lt,"l");let hi=Jt+(se-Jt)*gt/(gt+Xe);H.to(hi,ge,"i").to(se,P,w?"i":"l"),ae==="P"?Q=oe():(Q=new Wn(xe),Q.k[0].t=J-.1,Q.to(ne,xe,"io").to(te,Ce,"io")),Q.to(W,de,"l").to(W+.6,ht(Me(de,me(ot(ve(de,Ce)),1.6))),"o"),it=Jt}else{H=ae==="S"?oe():new Wn(ue),ae!=="S"&&(H.k[0].t=J-.1,H.to(ne,ue,"io").to(te,Ce,"io"));let ye=Dn(ze(Kt(Ce.x,P.x,.5),Kt(Ce.z,P.z,.8)));se=te+(tt(ve(ye,Ce))+tt(ve(P,ye)))/g,H.to(Kt(te,se,tt(ve(ye,Ce))/Math.max(.1,tt(ve(ye,Ce))+tt(ve(P,ye)))),ye,"l").to(se,P,"l"),W=se,Q=H,it=te}ae==="X"&&(z={pre:oe(),tEnd:fe+.2}),V?(N.push({a:J-.1,b:y,k:"drib",w:"O"}),N.push({a:y,b:Re,k:"air",p:{w:"O",t:y},q:{w:ae,t:Re},h:5.6,pass:1}),N.push({a:Re,b:G,k:"hold",w:ae})):_e?(N.push({a:J-.1,b:Re,k:"drib",w:"O"}),N.push({a:Re,b:G,k:"air",p:{w:"O",t:Re,y:2.4},q:{w:ae,t:G,y:3.4},h:3.6,poke:1})):N.push({a:J-.1,b:G,k:"hold",w:ae}),ae!==be&&(N.push({a:G,b:fe,k:"hold",w:ae}),N.push({a:fe,b:Ee,k:"air",p:{w:ae,t:fe},q:{w:be,t:Ee},h:7,pass:1})),N.push({a:te,b:be==="P"?W:se,k:"drib",w:be}),Rt={steal:_e,ic:V,tPass:y,G:C,Gc:lt,Go:re,Ppre:xe,Spre:ue,react:ne,sG:we,sL:ce,tThrow:fe,tO:Ee}}else{let _e=p==="turn"||p==="fade"||p==="post",we=ot(Me(h,ze(-.6,0))),ce=_e?ht(Me(r,me(h,5.5))):d||_==="f"||_==="h"?ht(Me(n,me(we,23))):ht(Me(r,Me(me(M,8),me(f,2.4*c)))),C=me(Jn(ot(ve(n,ce))),_e?.5:1.25);H=new Wn(Me(ce,me(C,.4))),H.k[0].t=-.25;let y=-.25,V=2+Math.floor(l()*2);for(let ee=0;ee<V;ee++)y+=.36+.14*l(),H.to(y,Me(ce,me(C,(ee%2?1:-1)*(.6+.5*l()))),"io");if(Oe=y,_e)se=y+1.2,H.to(se,P,"io"),Ge=[-.3,se+(p==="turn"?.3:.1)];else{let ee=Me(H.at(y),me(Jn(ot(ve(n,ce))),c*1.6));H.to(y+.22,ee,"io"),se=y+.22+Math.max(.3,tt(ve(P,ee))/(d?g*.95:15)),H.to(se,P,d?"i":"io")}W=se,te=-.25,Q=H,N.push({a:-.3,b:se,k:"drib",w:"S"})}if(be==="P"&&v){let _e=w?[P.x,10.7,P.z]:{w:"S",t:se};w&&F.push(_==="d"?{a:se-.38,b:se+.42,h:1}:{a:se-.3,b:se+.32,h:3.1}),N.push({a:W,b:se,k:"air",p:{w:"P",t:W},q:_e,h:w?15:4.8+nt*.04,pass:1})}let Ae=se;U.forEach(_e=>{let we=Ae;Ae+=_e[2],H.to(Ae,_e[1],_==="d"&&!w?"l":_e[0]==="d"?"io":"o"),N.push({a:we,b:Ae,k:_e[0]==="d"?"drib":"hold",w:"S"})});let ut,St,Lt,bt=12;if(d){if(w)N.push({a:se,b:se+.04,k:"hold",w:"S"});else{let we=Me(n,me(ot(ve(B,n)),_==="d"?1.3:2.1));m.indexOf("r")>=0&&(we=Me(n,me(ot(ze(ve(B,n).x*Math.cos(-c*1.9)-ve(B,n).z*Math.sin(-c*1.9),ve(B,n).x*Math.sin(-c*1.9)+ve(B,n).z*Math.cos(-c*1.9))),2.2))),_==="d"?(H.to(Ae+.4,we,"l"),F.push({a:Ae+.02,b:Ae+.82,h:1}),N.push({a:Ae,b:Ae+.4,k:"hold",w:"S"}),Ae+=.4):(H.to(Ae+.26,we,"o"),F.push({a:Ae-.02,b:Ae+.54,h:2.4}),N.push({a:Ae,b:Ae+.24,k:"hold",w:"S"}),Ae+=.24)}let _e=H.at(Ae);if(Lt=Ae,_==="d"){St=[qt+(_e.x-qt)*.35,10.9,at+(_e.z-at)*.35];let we=w?[P.x,10.7,P.z]:null;N.push({a:Ae,b:Ae+.06,k:"line",p:w?we:{w:"S",t:Ae,y:4.9+Ti(F,Ae)+1.5},q:St}),N.push({a:Ae+.06,b:Ae+.16,k:"line",p:St,q:[qt,9.6,at]}),ut=Ae+.16,X.dunk=ut}else N.push({a:Ae,b:Ae+.3,k:"air",p:{w:"S",t:Ae,y:4.9+Ti(F,Ae)+3.9},q:Ws,h:12}),ut=Ae+.3;O.push({a:ut-.32,b:ut+.18,h:1.5})}else{let _e=p==="spot"?.16:.05;N.push({a:Ae,b:Ae+_e+.14,k:"hold",w:"S"}),Ae+=_e;let we=_==="h"?1.1:_==="f"?1:1.7;F.push({a:Ae,b:Ae+.46,h:we}),Ae+=.14,Lt=Ae,m.indexOf("f")>=0&&H.to(Ae+.36,ht(Me(H.at(Ae),me(ot(ve(H.at(Ae),n)),1.6))),"o");let ce=H.at(Ae),C=tt(ve(ce,n)),y=_==="h"?.5:_==="f"?.62:.42+C*.016;if(bt=_==="f"?13.5+C*.1:_==="h"?12.6+C*.12:11.6+C*.22,St=[ce.x,9.2+we*.9,ce.z],m.indexOf("b")>=0){let V=[89.85,11.3,at+Math.max(-1.3,Math.min(1.3,(ce.z-at)*.08))];N.push({a:Ae,b:Ae+y*.86,k:"air",p:St,q:V,h:bt}),N.push({a:Ae+y*.86,b:Ae+y,k:"line",p:V,q:Ws}),X.bank=Ae+y*.86}else N.push({a:Ae,b:Ae+y,k:"air",p:St,q:Ws,h:bt,shot:1});ut=Ae+y,O.push({a:Lt+.05,b:Lt+.5,h:1.3})}N.push({a:ut,b:ut+2.2,k:"fall",p:[qt,9.6,at],dx:-(1.6+e%3*.6),dz:c*.7}),X.make=ut;let hn=t==="a"?i.a:i.h,tn=t==="a"?i.h:i.a,$=i.q>=4&&i.s<=120&&Math.abs(hn-tn)<=6||i.q>=5,L=i.q>=4&&hn-i.p<=tn&&hn>=tn,pe=_==="d"||w||$||L||i.bz?1:i.p===3?.6:.35,Be=ut+.9,Ne=v?J-.05:-.25,le={p:i,i:e,left:a,cz:A,PA:Q,SC:H,J:F,JD:O,B:N,ev:X,tP:W,tC:se,tR:Lt,tD:v?te:Oe,tS:it,O:de||P,C:P,S:r,F:B,sP:Ce||P,sS:H.at(Ne),pre:null,kick:!1,I:pe,ap:bt,dur:Be,t0:Ne,tH:te,tSt:Re,tG:G,H0:ae,CH:be,solo:!T,tr:!!v,tAt:Oe,bk:Ge,v2:1,lob:w};if(v){let _e=Rt,we=Be+.3,ce=ee=>{for(let K of N)if(ee>=K.a&&ee<K.b&&(K.k==="drib"||K.k==="hold"))return Yr(le,K.w).at(ee);return H.at(ee)};if(z){let ee=z.pre,K=z.tEnd,xe=xl(K,we,ee.at(K),ue=>{let ne=ce(ue);return Dn(ze(ne.x-13,Kt(ne.z,at,.5)+_e.sG*6))},15.5,22,ue=>[H.at(ue),Q.at(ue)]);le.XA={at:ue=>ue<=K?ee.at(ue):xe.at(ue)}}if(_e.steal){let ee=new Wn(_e.ic?Dn(Me(_e.Go,ze(3.5,0))):_e.Go);ee.k[0].t=J-.1,_e.ic?ee.to(_e.tPass,_e.Go,"io"):ee.to(Re,_e.G,"l");let K=ee.at(Re),xe=xl(Re,we,K,ue=>ue<Re+.4?K:Me(ce(ue-.25),me(ot(ve(n,ce(ue-.25))),2.8)),17.5,24,ue=>[H.at(ue),Q.at(ue),...le.XA?[le.XA.at(ue)]:[]]);le.OB={at:ue=>ue<=Re?ee.at(ue):xe.at(ue)}}let C=Dn(Me(ae==="S"?Me(_e.G,ze(5,_e.sL*9)):_e.Spre,me(ot(ve(ae==="S"?Me(_e.G,ze(5,_e.sL*9)):_e.Spre,s)),3.4)));_e.ds0=C;let y=ee=>{if(ee<_e.react+.12)return C;let K=H.at(ee),xe=tt(ve(n,K));return Me(K,me(ot(ve(n,K)),Math.min(4.6,Math.max(2.4,xe*.22))))},V=ee=>{let K=[Q.at(ee)];return le.OB&&K.push(le.OB.at(ee)),le.XA&&K.push(le.XA.at(ee)),K};if(le.DS=xl(J-.1,we,C,y,ee=>ee<Lt-.2?18.5:12,26,ee=>[H.at(ee),...V(ee)]),T){let ee=Dn(Me(_e.Ppre,me(ot(ve(_e.Ppre,s)),3.4))),K=xe=>{if(xe<_e.react+.18)return ee;let ue=Q.at(xe),ne=Me(ue,me(ot(ve(n,ue)),3.4));return xe>W&&(ne=ze(Kt(ne.x,(ue.x+H.at(xe).x)/2,.4),Kt(ne.z,(ue.z+H.at(xe).z)/2,.4))),ne};le.DPt=xl(J-.1,we,ee,K,17.5,24,xe=>[Q.at(xe),H.at(xe),le.DS.at(xe),...le.OB?[le.OB.at(xe)]:[],...le.XA?[le.XA.at(xe)]:[]]),_e.dp0=ee}tt(ve(le.DS.at(Lt),H.at(Lt)))>6.5&&(le.JD=[]),le.X=_e}return le}function Yr(i,e){return e==="P"?i.PA:e==="S"?i.SC:e==="O"?i.OB:e==="X"?i.XA:i.SC}var _l=null;function xv(){return _l||(_l={uarm:new Hi(.165,.84,4,12),farm:new Hi(.14,.8,4,12),hand:new $n(.155,12,10),thigh:new Hi(.25,1.05,4,14),shin:new Hi(.19,1.1,4,12),torso:new Hi(.5,.78,6,18),shorts:new Ai(.6,.66,.78,18),sleeve:new Ai(.33,.37,.8,14),head:new $n(.355,22,18),neck:new Hi(.15,.22,3,10),shoe:new rn(.44,.27,.98),sock:new Ai(.2,.19,.42,12),num:new bn(.66,.66)},_l)}function vv(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d");s.font="900 "+(String(i).length>1?86:100)+"px Figtree, Arial Black, Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",s.lineWidth=10,s.strokeStyle=t,s.strokeText(String(i),64,70),s.fillStyle=e,s.fillText(String(i),64,70);let r=new jn(n);return r.colorSpace=cn,r.anisotropy=4,r}function Qi(i,e,t,n){let s=new _n;return s.position.set(e,t,n),i.add(s),s}function ti(i,e,t,n,s,r,o,a,A){let l=new et(e,t);return l.position.set(n||0,s||0,r||0),o&&l.scale.set(o,a,A),l.castShadow=!0,i.add(l),l}function $f(i){let e=xv(),t=new en({color:i.skin||"#8d5a3b",roughness:.62,metalness:0}),n=new en({color:i.jersey,roughness:.78,metalness:0}),s=i.suit?n:t,r=new en({color:i.suit?"#14161b":"#f2f2f2",roughness:.9}),o=new en({color:i.shoe||"#151515",roughness:.55}),a=new Sn,A=Qi(a,0,3.3,0);ti(A,e.shorts,n,0,-.1,0,1,1,.74);let l=Qi(A,0,.2,0);if(ti(l,e.torso,n,0,.92,0,1.28,1,.76),i.num!==void 0&&i.num!==""){let p=new en({map:vv(i.num,i.numFill||"#ffffff",i.numEdge||"#111"),transparent:!0,alphaTest:.45,roughness:.8}),_=ti(l,e.num,p,0,1.1,.4);_.castShadow=!1;let m=ti(l,e.num,p,0,1.15,-.4);m.rotation.y=Math.PI,m.castShadow=!1}let c=Qi(l,0,1.84,0);ti(c,e.neck,t,0,.12,0);let u=Qi(c,0,.5,.02);ti(u,e.head,t,0,0,0,.92,1.06,1);let h={};for(let p of[1,-1]){let _=Qi(l,.74*p,1.68,0);ti(_,e.uarm,s,0,-.56,0);let m=Qi(_,0,-1.12,0);ti(m,e.farm,s,0,-.52,0);let d=Qi(m,0,-1.08,0);ti(d,e.hand,t,0,-.05,.02,.9,1.15,.75),h[p>0?"L":"R"]={sh:_,el:m,hd:d}}let f={};for(let p of[1,-1]){let _=Qi(A,.33*p,-.06,0);ti(_,e.sleeve,n,0,-.36,0),ti(_,e.thigh,s,0,-.78,0);let m=Qi(_,0,-1.55,0);ti(m,e.shin,s,0,-.72,0),ti(m,e.sock,r,0,-1.15,0);let d=Qi(m,0,-1.43,0);ti(d,e.shoe,o,0,-.09,.2),f[p>0?"L":"R"]={hp:_,kn:m,an:d}}return{root:a,pelvis:A,spine:l,neck:c,head:u,arms:h,legs:f,yaw:0,mats:{skin:t,cloth:n}}}var uh=["spX","spZ","nkX","lsX","lsZ","leX","rsX","rsZ","reX","lhX","lhZ","lkX","rhX","rhZ","rkX","laX","raX","dy"];function gi(i){let e=new Float32Array(uh.length);return uh.forEach((t,n)=>{e[n]=i[t]||0}),e}var Vt={stand:gi({spX:.04,lsX:.06,lsZ:.14,leX:-.28,rsX:.06,rsZ:-.14,reX:-.28,lhX:-.06,lkX:.12,rhX:-.06,rkX:.12,laX:-.06,raX:-.06}),defend:gi({spX:.42,nkX:-.3,lsX:-.5,lsZ:1,leX:-.5,rsX:-.5,rsZ:-1,reX:-.5,lhX:-.75,lhZ:.18,lkX:1.15,rhX:-.75,rhZ:-.18,rkX:1.15,laX:-.42,raX:-.42,dy:-.62}),hold:gi({spX:.12,lsX:-.95,lsZ:.22,leX:-1.45,rsX:-.95,rsZ:-.22,reX:-1.45,lhX:-.25,lkX:.45,rhX:-.25,rkX:.45,laX:-.2,raX:-.2,dy:-.22}),setShot:gi({spX:-.02,nkX:-.18,lsX:-2.25,lsZ:.28,leX:-1.55,rsX:-2.45,rsZ:-.1,reX:-1.95,lhX:-.45,lkX:.75,rhX:-.45,rkX:.75,laX:-.3,raX:-.3,dy:-.38}),release:gi({spX:-.06,nkX:-.25,lsX:-2.55,lsZ:.25,leX:-.75,rsX:-2.85,rsZ:-.05,reX:-.12,lhX:-.05,lkX:.1,rhX:-.05,rkX:.1,laX:.55,raX:.55}),layup:gi({spX:-.08,nkX:-.3,lsX:-.9,lsZ:.35,leX:-1,rsX:-2.95,rsZ:-.12,reX:-.2,lhX:-1.35,lkX:1.65,rhX:.12,rkX:.22,laX:-.3,raX:.6}),dunk:gi({spX:.1,nkX:-.25,lsX:-2.7,lsZ:.2,leX:-.45,rsX:-2.9,rsZ:-.18,reX:-.35,lhX:-.65,lkX:1.35,rhX:-.45,rkX:1.1,laX:.4,raX:.4}),slam:gi({spX:.35,nkX:.1,lsX:-1.6,lsZ:.3,leX:-.25,rsX:-1.7,rsZ:-.25,reX:-.2,lhX:-.85,lkX:1.5,rhX:-.7,rkX:1.35,laX:.4,raX:.4}),pass:gi({spX:.18,lsX:-1.45,lsZ:.12,leX:-.18,rsX:-1.45,rsZ:-.12,reX:-.18,lhX:-.55,lkX:.35,rhX:.25,rkX:.4,laX:-.25,raX:.25,dy:-.12}),contest:gi({spX:-.05,nkX:-.3,lsX:-.6,lsZ:.7,leX:-.4,rsX:-3,rsZ:-.1,reX:-.08,lhX:-.15,lkX:.3,rhX:-.15,rkX:.3,laX:.5,raX:.5}),reach:gi({spX:.55,nkX:-.4,lsX:-.45,lsZ:.85,leX:-.6,rsX:-1.4,rsZ:-.2,reX:-.08,lhX:-.95,lhZ:.12,lkX:1.1,rhX:.15,rhZ:-.1,rkX:.55,laX:-.3,raX:.2,dy:-.55}),celebrate:gi({spX:-.1,nkX:-.35,lsX:-.35,lsZ:.55,leX:-2.1,rsX:-2.9,rsZ:-.35,reX:-.6,lhX:-.08,lkX:.12,rhX:-.08,rkX:.12})};function bs(i){let e=new Float32Array(uh.length),t=0;for(let[n,s]of i)if(!(s<=0)){t+=s;for(let r=0;r<e.length;r++)e[r]+=n[r]*s}if(t>0)for(let n=0;n<e.length;n++)e[n]/=t;return e}function Nn(i,e,t,n){let s=t||{a:0,ph:0},r=s.a,o=Math.sin(s.ph),a=Math.cos(s.ph),A=.78*r,l=c=>r*(.28+1.05*Math.max(0,c));if(i.spine.rotation.set(e[0]+.2*r,0,e[1]),i.neck.rotation.set(e[2]-.12*r,0,0),i.arms.L.sh.rotation.set(e[3]+.62*r*o,0,e[4]+.08*r),i.arms.L.el.rotation.set(e[5]-.95*r,0,0),i.arms.R.sh.rotation.set(e[6]-.62*r*o,0,e[7]-.08*r),i.arms.R.el.rotation.set(e[8]-.95*r,0,0),i.legs.L.hp.rotation.set(e[9]-A*o,0,e[10]),i.legs.L.kn.rotation.set(e[11]+l(-a),0,0),i.legs.R.hp.rotation.set(e[12]+A*o,0,e[13]),i.legs.R.kn.rotation.set(e[14]+l(a),0,0),i.legs.L.an.rotation.set(e[15]-.25*r*Math.max(0,o),0,0),i.legs.R.an.rotation.set(e[16]-.25*r*Math.max(0,-o),0,0),i.pelvis.position.y=3.3+e[17]+.13*r*Math.abs(a)-.06*r,n){let c=n.bp;i.arms.R.sh.rotation.set(-.5+.18*c,0,-.28),i.arms.R.el.rotation.set(-.95+.55*c,0,0),i.arms.L.sh.rotation.set(-.55,0,.42),i.arms.L.el.rotation.set(-.95,0,0)}}var ed=.3,nd=["pelvis","spine","neck","head","shL","elL","hdL","shR","elR","hdR","hpL","knL","anL","hpR","knR","anR"],td=Object.fromEntries(nd.map((i,e)=>[i,e])),as=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function fh(i,e,t,n,s,r,o){let a=document.createElement("canvas");a.width=n,a.height=s;let A=a.getContext("2d");A.font=(o||900)+" "+r+"px Figtree, Arial Black, Arial, sans-serif",A.textAlign="center",A.textBaseline="middle",A.lineJoin="round";let l=r;for(;A.measureText(i).width>n*.94&&l>8;)l-=2,A.font=(o||900)+" "+l+"px Figtree, Arial Black, Arial, sans-serif";t&&(A.lineWidth=Math.max(4,l*.1),A.strokeStyle=t,A.strokeText(i,n/2,s/2+l*.05)),A.fillStyle=e,A.fillText(i,n/2,s/2+l*.05);let c=new jn(a);return c.colorSpace=cn,c.anisotropy=4,c}function _v(){return{pos:[],col:[],rg:[],si:[],sw:[],idx:[],n:0}}function yv(i){let e=Math.abs(i.z)>.9?new D(1,0,0):new D(0,0,1),t=new D().crossVectors(i,e).normalize(),n=new D().crossVectors(t,i).normalize();return(t.x<0||Math.abs(t.x)<1e-6&&t.z<0)&&(t.negate(),n.negate()),{u:t,v:n}}function In(i,e,t,n,s,r){let o=i.n;for(let f=0;f<e.length;f++){let p=e[f],_=e[Math.min(f+1,e.length-1)],m=e[Math.max(f-1,0)],d=new D().subVectors(_.c,m.c).normalize(),v=s?{u:s,v:r}:yv(d),T=p.w.slice().sort((E,M)=>M[1]-E[1]).slice(0,4),w=0;for(let E of T)w+=E[1];for(let E=0;E<t;E++){let M=E/t*Math.PI*2,g=Math.cos(M)*p.a,b=Math.sin(M)*p.b;i.pos.push(p.c.x+v.u.x*g+v.v.x*b,p.c.y+v.u.y*g+v.v.y*b,p.c.z+v.u.z*g+v.v.z*b),i.col.push(n.r,n.g,n.b),i.rg.push(n.rough==null?.62:n.rough);for(let B=0;B<4;B++)i.si.push(T[B]?td[T[B][0]]:0),i.sw.push(T[B]?T[B][1]/w:0)}}for(let f=0;f<e.length-1;f++)for(let p=0;p<t;p++){let _=o+f*t+p,m=o+f*t+(p+1)%t,d=_+t,v=m+t;i.idx.push(_,d,m,m,d,v)}let a=(f,p)=>{let _=e[f],m=o+e.length*t+(p?1:0);return{R:_,ci:m}},A=a(0,!1),l=a(e.length-1,!0);for(let[f,p]of[[A,0],[l,e.length-1]]){i.pos.push(f.R.c.x,f.R.c.y,f.R.c.z),i.col.push(n.r,n.g,n.b),i.rg.push(n.rough==null?.62:n.rough);let _=f.R.w.slice().sort((d,v)=>v[1]-d[1]).slice(0,4),m=0;for(let d of _)m+=d[1];for(let d=0;d<4;d++)i.si.push(_[d]?td[_[d][0]]:0),i.sw.push(_[d]?_[d][1]/m:0)}let c=o+e.length*t,u=c+1,h=o+(e.length-1)*t;for(let f=0;f<t;f++)i.idx.push(c,o+f,o+(f+1)%t),i.idx.push(u,h+(f+1)%t,h+f);i.n=o+e.length*t+2}function xi(i,e,t,n,s,r,o,a,A,l,c,u){let h=[],f=Math.cos(u||0),p=Math.sin(u||0),_=new D(0,f,p),m=new D(1,0,0),d=new D(0,-p,f);for(let v=0;v<=A;v++){let T=l+(c-l)*(v/A),w=Math.sin(T)*n,E=Math.max(.02,Math.cos(T));h.push({c:e.clone().addScaledVector(_,w),a:t*E,b:s*E,w:r})}In(i,h,a,o,m,d)}function dh(i){let e=new Sn,t={},n=(z,W,se,te,Re)=>{let G=new Tr;return G.name=z,G.position.set(se,te,Re),(W||e).add(G),t[z]=G,G},s=n("pelvis",null,0,3.3,0),r=n("spine",s,0,.2,0),o=n("neck",r,0,1.84,0),a=n("head",o,0,.5,.02),A={},l={};for(let[z,W]of[[1,"L"],[-1,"R"]]){let se=n("sh"+W,r,.74*z,1.68,0),te=n("el"+W,se,0,-1.12,0),Re=n("hd"+W,te,0,-1.08,0);se.rotation.z=ed*z,A[W]={sh:se,el:te,hd:Re};let G=n("hp"+W,s,.33*z,-.06,0),J=n("kn"+W,G,0,-1.55,0),ae=n("an"+W,J,0,-1.43,0);l[W]={hp:G,kn:J,an:ae}}e.updateMatrixWorld(!0);let c=z=>t[z].getWorldPosition(new D),u=z=>new rt(z),h=u(i.skin||"#8d5a3b"),f=u(i.jersey),p=u(i.trim||i.numFill||"#ffffff"),_=u(i.shorts||i.jersey),m=u(i.sock||"#f1f1f1"),d=u(i.shoe||"#141414"),v=i.pants?u(i.pants):null,T=u(i.sole||"#e9e9e9"),w=i.hair===""?h.clone().multiplyScalar(.9):u(i.hair||"#17120e");h.rough=.5,f.rough=.82,p.rough=.72,_.rough=.42,m.rough=.9,d.rough=.36,T.rough=.6,w.rough=.92,v&&(v.rough=.7);let E=_v(),M=[[3,.62,.45],[3.3,.612,.43],[3.65,.588,.402],[4.05,.602,.406],[4.5,.665,.42],[4.85,.71,.41],[5.08,.67,.37],[5.22,.56,.315],[5.3,.37,.255]],g=z=>{for(let W=1;W<M.length;W++)if(z<=M[W][0]){let se=(z-M[W-1][0])/(M[W][0]-M[W-1][0]);return M[W-1][1]+(M[W][1]-M[W-1][1])*se}return M[M.length-1][1]},b=z=>{let W=as(3.35,3.85,z);return[["pelvis",1-W],["spine",W]]};In(E,M.map(([z,W,se])=>({c:new D(0,z,0),a:W,b:se,w:b(z)})),28,f,new D(1,0,0),new D(0,0,1));for(let z of[1,-1])In(E,[3.45,3.8,4.15,4.5,4.78].map(W=>({c:new D(z*(g(W)+.005),W,0),a:.01,b:.05,w:b(W)})),6,p,new D(1,0,0),new D(0,0,1));In(E,[[5.24,.33,.245],[5.33,.255,.215]].map(([z,W,se])=>({c:new D(0,z,.01),a:W,b:se,w:[["spine",1]]})),20,p,new D(1,0,0),new D(0,0,1)),In(E,[[5.25,.21,.19,0],[5.45,.19,.175,.3],[5.66,.175,.17,.75],[5.8,.16,.16,1]].map(([z,W,se,te])=>({c:new D(0,z,.02),a:W,b:se,w:[["spine",(1-te)*.6],["neck",.4+(1-te)*0+te*.3],["head",te*.3]]})),16,h,new D(1,0,0),new D(0,0,1));let B=c("head").add(new D(0,.13,0));xi(E,B,.29,.37,.335,[["head",1]],h,22,14,-Math.PI/2,Math.PI/2,0);let P=i.hs||"s",U=[["head",1]];if(xi(E,B.clone().add(new D(0,.07,-.025)),.305,.36,.35,U,w,22,7,.15,Math.PI/2,-.38),P==="a"&&xi(E,B.clone().add(new D(0,.15,-.05)),.37,.4,.405,U,w,22,9,-.05,Math.PI/2,-.25),P==="l"&&(xi(E,B.clone().add(new D(0,.1,-.04)),.33,.37,.37,U,w,22,8,-.2,Math.PI/2,-.3),xi(E,B.clone().add(new D(0,-.2,-.16)),.32,.46,.22,[["head",.75],["neck",.25]],w,18,8,-Math.PI/2,Math.PI/2,.2)),P==="t"&&xi(E,B.clone().add(new D(0,.27,-.27)),.13,.12,.13,U,w,12,6,-Math.PI/2,Math.PI/2,0),i.hb){let z=u(i.hb);z.rough=.8,xi(E,B.clone().add(new D(0,.11,-.01)),.318,.37,.362,U,z,22,2,.02,.3,-.32)}for(let z of[1,-1])xi(E,B.clone().add(new D(.285*z,-.02,-.02)),.05,.1,.075,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,0);xi(E,B.clone().add(new D(0,-.04,.325)),.055,.085,.06,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,.35);let N=u("#17110d"),F=i.hair?u(i.hair).multiplyScalar(.8):u("#241a13"),O=h.clone().multiplyScalar(.74);N.rough=.3,F.rough=.9,O.rough=.55;for(let z of[1,-1])xi(E,B.clone().add(new D(.105*z,.045,.298)),.048,.022,.02,[["head",1]],N,8,4,-Math.PI/2,Math.PI/2,0),xi(E,B.clone().add(new D(.11*z,.105,.302)),.062,.013,.02,[["head",1]],F,8,3,-Math.PI/2,Math.PI/2,0);xi(E,B.clone().add(new D(0,-.165,.29)),.065,.012,.02,[["head",1]],O,8,3,-Math.PI/2,Math.PI/2,0);for(let z of["L","R"]){let W=z==="L"?1:-1,se=c("sh"+z),te=c("el"+z),Re=c("hd"+z),G=new D().subVectors(te,se).normalize(),J=new D().subVectors(Re,te).normalize(),ae=[[-.16,.12],[-.08,.2],[.02,.235],[.25,.222],[.55,.198],[.88,.17],[1.06,.15],[1.12,.145],[1.2,.15],[1.38,.162],[1.62,.148],[1.86,.128],[2.06,.108],[2.16,.1]],be=ae.map(([Ge,nt])=>{let it=Ge<=1.12?se.clone().addScaledVector(G,Ge):te.clone().addScaledVector(J,Ge-1.12),Rt=.45*(1-as(-.16,.22,Ge)),Ae=as(.95,1.3,Ge),ut=.45*as(1.98,2.18,Ge),[St,Lt]=Ge<.3?[1.1,1]:Ge<.95?[.94,1.1]:Ge<1.25?[.95,.95]:Ge<1.7?[1.05,.9]:[1,.78];return{c:it,a:nt*St,b:nt*Lt,w:[["spine",Rt],["sh"+z,(1-Rt)*(1-Ae)],["el"+z,Ae*(1-ut)],["hd"+z,ut]]}});if(i.sleeve){let Ge=be.findIndex((nt,it)=>ae[it][0]>=.5);In(E,be.slice(0,Ge+1).map(nt=>Object.assign({},nt,{a:nt.a*1.13,b:nt.b*1.13})),16,f),In(E,be.slice(Ge),16,h)}else In(E,be,16,h);let de=[[0,.095,.065],[.12,.12,.062],[.3,.128,.058],[.44,.112,.05],[.53,.07,.04]],Ce=new D(0,0,1);In(E,de.map(([Ge,nt,it])=>({c:Re.clone().addScaledVector(J,Ge).addScaledVector(Ce,.015),a:it,b:nt,w:[["hd"+z,1]]})),12,h,new D(1,0,0).applyAxisAngle(new D(0,0,1),ed*W),new D(0,0,-1));let lt=Re.clone().addScaledVector(J,.1).add(new D(-.05*W,0,.09)),Oe=new D(-.25*W,-1,.55).normalize();In(E,[[0,.042],[.12,.045],[.24,.035]].map(([Ge,nt])=>({c:lt.clone().addScaledVector(Oe,Ge),a:nt,b:nt,w:[["hd"+z,1]]})),8,h)}for(let z of["L","R"]){let W=z==="L"?1:-1,se=c("hp"+z),te=c("kn"+z),Re=c("an"+z),G=new D().subVectors(te,se).normalize(),J=new D().subVectors(Re,te).normalize(),ae=Ae=>Ae<=1.55?se.clone().addScaledVector(G,Ae):te.clone().addScaledVector(J,Ae-1.55),be=Ae=>{let ut=.5*(1-as(-.2,.3,Ae)),St=as(1.4,1.72,Ae),Lt=.5*as(2.8,3,Ae);return[["pelvis",ut],["hp"+z,(1-ut)*(1-St)],["kn"+z,St*(1-Lt)],["an"+z,Lt]]};In(E,[[-.2,.2],[-.08,.29],[.1,.305],[.45,.29],[.9,.255],[1.3,.2],[1.5,.178],[1.58,.175],[1.72,.18],[1.95,.195],[2.15,.19],[2.3,.17]].map(([Ae,ut])=>({c:ae(Ae).add(new D(0,0,Ae>1.7&&Ae<2.4?-.035:0)),a:ut*(v?1.12:Ae<1.4?.97:1),b:ut*(Ae<1.4?1.08:Ae>1.7&&Ae<2.4?1.12:1)*(v?1.12:1),w:be(Ae)})),16,v||h),In(E,[[2.28,.172],[2.5,.15],[2.72,.125],[2.9,.118],[3.02,.11]].map(([Ae,ut])=>({c:ae(Ae),a:ut,b:ut,w:be(Ae)})),14,m);let lt=new D(0,0,1),Oe=new D(Re.x,0,Re.z),Ge=[[-.2,.15,.2,.36],[-.12,.19,.21,.46],[.05,.2,.2,.44],[.25,.2,.15,.3],[.45,.19,.11,.22],[.6,.15,.085,.16],[.68,.08,.06,.11]],nt=[["an"+z,1]];In(E,Ge.map(([Ae,ut,St,Lt])=>({c:Oe.clone().addScaledVector(lt,Ae).add(new D(0,Lt*.5+.045,0)),a:ut,b:Lt*.5,w:nt})),14,d,new D(1,0,0),new D(0,-1,0)),In(E,Ge.map(([Ae,ut])=>({c:Oe.clone().addScaledVector(lt,Ae).add(new D(0,.03,0)),a:ut*1.03,b:.03,w:nt})),14,T,new D(1,0,0),new D(0,-1,0));let it=[[-.18,.37],[.1,.375],[.5,.36],[.95,.345],[1.18,.34]],Rt=Ae=>[["pelvis",.5*(1-as(-.18,.45,Ae))],["hp"+z,1-.5*(1-as(-.18,.45,Ae))]];v||(In(E,it.map(([Ae,ut])=>({c:ae(Ae).add(new D(.02*W,0,0)),a:ut,b:ut*1.05,w:Rt(Ae)})),18,_),In(E,[[1.17,.343],[1.26,.338]].map(([Ae,ut])=>({c:ae(Ae).add(new D(.02*W,0,0)),a:ut,b:ut*1.05,w:Rt(Ae)})),18,p),In(E,it.slice(1).map(([Ae,ut])=>({c:ae(Ae).add(new D(.02*W+W*(ut+.006),0,0)),a:.012,b:.055,w:Rt(Ae)})),6,p,new D(1,0,0),new D(0,0,-1)))}In(E,[[2.98,.66,.47],[3.2,.665,.475],[3.45,.635,.44],[3.55,.6,.41]].map(([z,W,se])=>({c:new D(0,z,0),a:W,b:se,w:[["pelvis",1]]})),28,_,new D(1,0,0),new D(0,0,1)),In(E,[[3.54,.606,.416],[3.62,.585,.4]].map(([z,W,se])=>({c:new D(0,z,0),a:W,b:se,w:[["pelvis",.7],["spine",.3]]})),28,p,new D(1,0,0),new D(0,0,1));let X=new sn;X.setAttribute("position",new pt(E.pos,3)),X.setAttribute("color",new pt(E.col,3)),X.setAttribute("rough",new pt(E.rg,1)),X.setAttribute("skinIndex",new ms(E.si,4)),X.setAttribute("skinWeight",new pt(E.sw,4)),X.setIndex(E.idx),X.computeVertexNormals();let Q=new en({vertexColors:!0,roughness:.62,metalness:0});Q.onBeforeCompile=z=>{z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
attribute float rough;
varying float vRough;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRough = rough;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying float vRough;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vRough;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
  totalEmissiveRadiance += diffuseColor.rgb * 0.55 * pow(fr, 3.0) + vec3(0.05, 0.048, 0.045) * pow(fr, 4.0); }`)};let H=new To(X,Q);H.castShadow=!0,H.frustumCulled=!1,e.add(H);let he=nd.map(z=>t[z]);if(H.bind(new Po(he),new Mt),i.num!==void 0&&i.num!==""){let z=new en({map:fh(String(i.num),i.numFill||"#fff",i.numEdge||"#111",128,128,String(i.num).length>1?86:100),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),W=new bn(.56,.56),se=new et(W,z);se.position.set(0,1.02,.438),se.rotation.x=-.06,r.add(se);let te=new et(new bn(.66,.66),z);if(te.position.set(0,1,-.43),te.rotation.y=Math.PI,te.rotation.x=.05,r.add(te),i.team){let Re=new en({map:fh(String(i.team).toUpperCase(),i.numFill||"#fff",i.numEdge||"#111",256,64,46,900),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),G=new et(new bn(.62,.155),Re);G.position.set(0,1.37,.425),G.rotation.x=-.12,r.add(G)}if(i.name){let Re=new en({map:fh(String(i.name).toUpperCase(),i.numFill||"#fff",null,256,64,44,800),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),G=new et(new bn(.74,.185),Re);G.position.set(0,1.42,-.415),G.rotation.y=Math.PI,G.rotation.x=.1,r.add(G)}}return i.scale&&e.scale.setScalar(i.scale),{root:e,pelvis:s,spine:r,neck:o,head:a,arms:A,legs:l,yaw:0,mats:{body:Q},body:H}}var sa={fps:30,bones:["pelvis","spine","neck","head","shL","elL","shR","elR","hpL","knL","anL","hpR","knR","anR"],src:"CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), BVH: cgspeed",clips:{dribble:{n:64,loop:!0,speed:4.27,ev:{drib:[[.1,1,.467],[.967,1,1.333],[1.867,1,2.1]]},desc:"kozio\u0142 w marszu do przodu",file:"006/06_02",p:"TwAEDe3+SAD0DB7/QADgDE//OQDGDIz/KgDADM//HADHDA4ACgDMDDsA7v/bDFsA3f/sDGYA0P/5DGgAwv8HDWAAuf8GDU4Arf/8DD0Apf/1DCsAnv/0DB0Amv/zDBEAnv/2DBQAo//tDA4Arf/dDA8Avf/SDB4A1f/RDDMA7f/TDEMAAwDaDE8AEgDoDE8AIgD6DFAALwAJDUkAOwANDUMAQwAHDTcARgACDSkARgACDSEAQAABDR0ANQAADR0AIgD4DCMADgDmDC0A9v/SDEUA2f/WDGIAw//eDHYAsv/tDIYAo//9DIMAoP8XDYIApf8uDX8Ar/8zDXQAu/8vDWEAyP8sDVYA1/8lDUQA6/8YDS4AAwAQDSUAGAAEDRsANQD1DBoAUQDjDB8AbwDfDDoAhQDcDE4AmwDgDF4ArgDvDGwArQACDXEAowATDW8AjAAZDXYAaQAaDX4ANgAQDZAA/P8QDa0A2/8ODXAA0v8GDUAA3f/xDBUA/f/QDPH/",q:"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"},cross:{n:81,loop:!0,speed:3.75,ev:{drib:[[.533,1,.8],[1.133,0,1.433],[1.8,1,2.1],[2.433,1,2.667]]},desc:"nisko, szybko, zmiany r\u0119ki (crossover)",file:"006/06_13",p:"0f+zC43+8v+vC/f+//+1C0z/FAC9C5T/JQDGC8P/NwDNC+D/TwDeC/L/XQDkC/n/YADuC///VAAKDAkAQgBFDBcAKQB3DC8ADgCLDFQA8v+ZDHoA3/+BDJ8Azf80DLgAxv/wC7IAyv/AC54A0f+bC4AA5P98C2cA8v9sC1IAAgBxC1IAFQB5C1sANAB8C30AYwBnC6IAigBWC8EAogBhC9gApgBwC9UAowCKC8sAlgC1C70AggDcC60AXwD8C6AAMgAWDKYABgAeDLQA0v8GDM0AoP/MC/EAZP9tCxgBNf8RCyQBG//VChgBD/+1CvcACv+mCrwADP+yCogAD//JClQAE//iCjAALP/9CigAUP8OCy0Aff8UC0kAsP8SC3IA1v8GC4wA+v8DC6MAIAAPC5oAPAAyC3oAWABmC1QAaQCYCzAAVQC/CwIAMADxC9f/BQAoDLP/3f9ZDJ7/sv92DIb/kP99DIb/c/9oDIT/Yv89DIn/Xf8QDJT/X//yC6f/XP/eC7j/X//UC8P/f//PC8j/uf/ZC8//CADkC9b/WQADDN3/jwAgDOX/mAA8DOL/kABnDOT/hACBDOD/fgB7DNv/hABfDN7/kgAUDN7/eACwC5n/WwBuC2v/PABlC2P/JwCJC33/",q:"IRbo+rX0dX1lDzgKgASTfiT6fP/OBbt/1PoGAYcFxX9u6N/ypAuUfJ6cAAAAAKlQTAI485L7Qn82uwAAAADxa963wvWdEOtnMioAAAAA13hYAgAAAAD6f97xSv6fDXh+9S0AAAAAdnfP4gAAAACffGYXf/87+Jl9Sw+WBn0B5n7i+C7/dAWuf6D6rgCfBcJ/bOYh67UGfHsNpAAAAAAKWS7/hPWR/Yp/2LoAAAAAtWuUtpn78AhfaJYuAAAAADh3awcAAAAAyH8a8xv/ZArrfsowAAAAAFV2b+oAAAAAK37pGTAExfgRfcMOVgQmARB/1vbt/v8Fhn/R+YoAsQW4f77jM+SlA6Z5HLEAAAAAy2Q4+/H1BAGCf5C7AAAAACpsTLM4ASYDaWZsNAAAAADFdJsHAAAAAMV/hO9YAbsLYX7CNgAAAACxc1b5AAAAANN/OhwBCD/5aHxVDvoBCwMkf/f0E//0BGx/evmNABYFun+N3WjeBQGadpHDAAAAANVw1vUe9pABM3/pvwAAAADMbiyzov4aAF5mtjcAAAAAPXNhAQAAAAD9f7voQf/OC059Jz8AAAAAVW9RBwAAAADJf8EdbgdK+iN8Vg6EAusCIn+V8z7/OQRSf0j5rQAlBbd/7dnS293/uXTD0QAAAABad4Xt7PPHAgx+38oAAAAAc3Sbs1b9Vv+pZmE7AAAAAGNx1vsAAAAA7n8t4Cv8gQp5e2FIAAAAAJFptgcAAAAAw38VH0kFrfv6e04OSwQ5Ahp/gPKF/7QDOn8I+dEAUQS7f0Laj9oIAG90z9cAAAAAhnn/5D3sMAVve2PYAAAAALZ5cLRu/ej+RmfxPgAAAABzbxb2AAAAAJ1/gtY2+M4Ig3gCUAAAAADpY0z+AAAAAPx/8R/jAxf/4ns5DlYEOgEgf9XxDABrAjB/d/kRARgDyn+J3Nvg7/31djrZAAAAAPt5COH65HEFGHk63gAAAAB2e762Ev17+9JoZ0AAAAAAnW5K8gAAAABCf8XLLfRiBCx0sFQAAAAA+l/X9wAAAAC8fwEgngJpAuF7cg5jA+MBH3+w8d4AegAwf3z5WgEGAdJ/ceBc6Nn8u3nA1wAAAACBeXHgueBTAgN4Xd0AAAAAOXsTuoj9LvjlaqFBAAAAAORt2O8AAAAA+X5bwivzYgBwb5BWAAAAAEleB+4AAAAAun5FIGICvQS/ey4O8wHmAil/tPGIASf/L3//+MMB9wDKf2nmKuwb/9V7RdMAAAAA7Xf94I3eBP+Xd1rYAAAAALN5U73O/Jz1t2zeQgAAAAAkbUbuAAAAAMN+wLmb9BX9WGobVQAAAACaX5rqAAAAADJ+rh8TAZQG1ns0DlkA1wMmf5XxPQLh/ih/ovlxAjoBz39i7WHwQgKmfbrPAAAAAIt20eOq3K77rHfe0QAAAABld/jBxvwo9Elv9UIAAAAAFm2A7gAAAADLfqu0qflS+iFnsE8AAAAAKmTZ6AAAAADjfa0ebv+HBwl8HA6y/joFGn9K8tUCYP44f7f54wKYAc1/vPVD9HcF7X5ezQAAAACOdRfoYNug+BF4ZMkAAAAAw3PpyA38tvPPckdAAAAAALBu/PAAAAAAHX8ls9f9I/gHZpNFAAAAAHBrI+4AAAAAvn6oHVz+zAdCfCoOlP16BgZ/JfIgAzL+MX8f+hoDlwHQfwj+KfhECHl/vcwAAAAASHVL7VHaQfZ9eN+/AAAAAMZuos+P+wT00HW+PQAAAAAfcAT1AAAAAIZ/GLMK/zT372V0OQAAAABhcj77AAAAAOh/ChxM/r4Ho3xlDun7yQbwfqDyLAP6/kB/cfopA1IB1H8GBXT+AAtqf4POAAAAAAt2i/K/2Eb1m3guuAAAAADzaabVN/vs9C94tTwAAAAAr3B0/AAAAADyf+e0Wvyv90Fnyy8AAAAAvXZWAQAAAAD9f8YaBv9bB/J8FQ6X+/UG9H5V8wMDKv9Uf6b6AwMBAdh/pQpnBN0NuH5v0QAAAAA5dwT48NI39Qx3DbAAAAAA9WNm2Dr7DPdLeaw+AAAAAJpvdwgAAAAAt39xtq75/vhTaKUqAAAAAK94WQIAAAAA+X+7GTwAqgcmfaQNx/qJBv5+M/O3Asv+Un9J+8cCDgHgf1wPJguhEHx9ttMAAAAAF3ii/hvRaPSGdmmmAAAAAGtbNNdD+3L4/ngARQAAAADOazgVAAAAADp+Prd19ej5mWgrLAAAAAAieHcIAAAAALd/hBcnATwHm32WDsH6XwblfrryWQJc/kZ/JfyOAo4B538hEz0SoxOwe63UAAAAAHF4DQSi1MfzvHe0mwAAAACFTyXUu/y2+hZ4xU4AAAAA5GSMEAAAAADsfl65sO/i+2lp+zMAAAAA93ShAQAAAAD8f98WLQHHBNd9Fg/u+8cHzX428hkCUv45f/b7NwJ+Aeh/dxUpGrIVhXkL1QAAAACSeOQB88+A8/Z1zJkAAAAADk3ozLb+kv9ZdUVXAAAAAKJdxgUAAAAA3n/auSzwTv/iaak7AAAAAD5x9fcAAAAAvn9lF83/4QHTfWUPIP7OCL9+F/HXAbL+G3/k+/EBegHof/cWcyAGF3h3TdQAAAAATniT/CPPifSydauXAAAAACZKJcQtAKQEC3FlWwAAAACdWQ39AAAAAPZ/q7n28hUDGWq3QgAAAAA8bVHwAAAAAAh/JhhYAaIBrn1PDyn+pAfWfufwoQGg/xd/4/qHAbT/4n9GFu8i7he4drbUAAAAAHR4A/Zi0/T2NncqlgAAAAD8RyW7av7IBMhrzVoAAAAAN1oA+AAAAAC/f/65dPMRA19qYkcAAAAAPmr96QAAAAAXfjUY+AGaAKt9Uw/0/5cH2X6N8V4B2v4qf9n6ZAHNAOJ/UBMRI2kXTHfc1gAAAAA0ed/vvtkJ+u54ZZgAAAAAKUv/tNz8fAWGZx5WAAAAALJex/MAAAAAaX9evHfyEgS/a1tKAAAAAC9oieMAAAAAynzEGLf/jf+UfeAOoQRdBuN+rfAXAWP/En/Z/D4BC//zf3UQnCGyFXd4b9QAAAAAWnjT6kPhgvxieoqhAAAAAF9WqLGl/HMIz2SJTAAAAACYZlnyAAAAAER/ib9k840GqW0qSwAAAACaZ9zfAAAAAOV7FBfl/cb+4H1nDw0IxQS5ftnyuQAX/1B/EPzxAIgA7n92EFMeLBPCefLMAAAAAF91ouSu6BP9z3pCtAAAAAAuZ/izDfrzCxlm+D0AAAAA/2+J9gAAAAClf4vGJfOpB2RxF0oAAAAAX2gL2wAAAACLev8VefuG/fx9NA+2C+AChH6F80oArv9jf+X8sACeAfJ/LBCeGX8QQ3vnwwAAAAADcTvcxO2t/H5548wAAAAAWXVruBH2phEpaCUuAAAAAGN3FPoAAAAA3H8SznTzVQnQdMpHAAAAAPhpl9cAAAAAc3kfFAT71vxEfi8PHQ5MAU1+VPT3/+EAdn8b/mcADAH6f0IO8BKkDQp9Y7wAAAAArmzd2AbyrPryePHdAAAAAGJ71r2H8fEUkmpyJAAAAACzepz5AAAAANZ/CNZh8AUJkXfDRgAAAACoasHXAAAAAIF5eBI++/r6eH7DDuUO/wBDfmj1qv8kAop/+P42AL0B+38yCwcMywp6fna2AAAAAMNo6trM8j78vHmE4wAAAADJfJK+PfTJFTBrEycAAAAA43kPBQAAAADlf6TZhOs7CBp4+EsAAAAABGcQ3wAAAACwe9kRuP02+6J+fg6FDHn+jH6r9U7/5wOEfy//EAAgA/V/lgYEBfIIan9hsQAAAAABZS7hwfSv/rZ71NwAAAAAEnvKuz34YhNHarAwAAAAAGB2KQQAAAAA7n8u1zvncgO1dqRUAAAAAARgA/EAAAAAHn/rENX+LfzPfsoOEgtK/Jp+JfYU/0oEin/S/8X/eAPzf0cAyPznB7Z/Oq8AAAAASmO45wL5iP54fTrTAAAAAOl3Ibxc/UwRGWtTNwAAAABsc43/AAAAAP9/b9J+5Yz+oXRAWwAAAADCWW0AAAAAAP9/QBB2/yL85n76DhcJG/y7fmP2BP8dBJB/gwCm//4D738Q+NT2fwczfyGxAAAAAM9ka+05/Pf9kX56ywAAAAC5dKO9uP0HERdsKDsAAAAAgXFD+wAAAADpf+zNxeWV/Mly5F4AAAAA51V5+gAAAADgf/QQSgAO/M9+Ng5oBTX8CX+c9Rb/aQR+fzgB0v8CBeR/JPJX9bsHkH7FsAAAAACHZH/xrv8W/SN/2cUAAAAABnJwvxf7MBERbd88AAAAAJhwY/cAAAAAtX9Dx8Dn//sScPpeAAAAAM5V2/YAAAAAq3+3EEcA6/3ifi0OowEI+xp/D/Y1/2wEiH+BABUA7gXcf6bu0vc5CEl+Aq4AAAAASWI19fgBPfx4fxzCAAAAAApwpMMk+t4PmG9hPAAAAADccLP0AAAAAH9/MsKo7Hz5Nm4cWwAAAADnWSP0AAAAAHJ/xRACAHv+4n7lDXP+Qfskfwv2Y/+pBIZ/3wBJAKwF3n/77A/8HQocfrCoAAAAAJddzPjlAmn7rn+qvgAAAAARbiDHnPqbEFRxozsAAAAAQXEQ8wAAAABXfza/i/JJ+Ette1MAAAAAB2G58gAAAABOf2kQdf+N/u5+Aw6m/K78JH/D9aP/QQSEfyQBkAC7Bd1/7eyNAoALBH7zogAAAADjVz/8SAKS+cJ/IrsAAAAA5GtSykH7OhKpcpc7AAAAAEdxB/UAAAAAhn/Bvjz5vfaFbRdIAAAAAMRp+PEAAAAAOX/ZDmb+3v4ef50OM/zQ/RV/xPbm/xMEmX/QAN4AZQXgf/7w7wiQDvZ9bZwAAAAAbFCsAI//5fe9f/K2AAAAABppVM8n/PsTnnQwOwAAAAB9cVb1AAAAAI1/ssGeABH0K2/GOQAAAAA3crX7AAAAAO1/5w8j/03/AH9bDSr7mP80fxX2JQB1A5B/MAEKAUEE6n9I7G8O2g7DfMKaAAAAAFBO0wSB+zX2c3/QsgAAAAAaZhfRvPwMFSt12DoAAAAAq3G/9QAAAACWf6PDkwZ/73dveSsAAAAAY3irDAAAAABef84OqwAg/yJ/bw3U+QcCIH/L9mAAyQKifyQBKQGtAvV/qOqmEl8O/XvQmAAAAAC7S/0Gl/jl9Bt/kbAAAAAAXmQ01EL96BYJdvI6AAAAAJ5xEvUAAAAAh38Kx5cMe+sRcJAiAAAAAD578hQAAAAARX7JDVADUP81fz8NvPd+A/5+YfeBAJECrn94AUUBpgH5fyvqlhLJDt179pcAAAAAj0ooByP31fT/fiqvAAAAAD1jndZl/LkYhHYVPAAAAAAFcVLwAAAAAAh/7sc0DhHp22+tIgAAAAA2e5sYAAAAAJx9Hw2pBQcAMn8BDVX2TQPsfkD3gQD6Aql/CQJXATYB+H8I6sQPdA5FfCGZAAAAAClMqgVs95r2PH99rQAAAADaYZ3XOPuCGm92+D4AAAAAcG9g7AAAAAB8fg3E8gbu6bJuxC0AAAAAiXfKDQAAAABAf1QNfQZeACJ/HQ0w9gYE4X4c9o0AXgKXfwoCRgGCAPl/d+o7C4IMDH3FnAAAAADYUC8BdvoK+J9/Pq0AAAAApWFL1zz6WRzadb9CAAAAADdthusAAAAAWX7NvTIBh+uca0Y7AAAAAHJxRwMAAAAA9H+eDrkD2/4Zf0gNZ/mNBvd+fvSvAIEBeH9kAk8BQf/3f4nqFwW8Cp9966QAAAAA7VkS+v//O/iff7euAAAAAOBiGtZR+/gfjHSdRgAAAADCapTrAAAAAFt+mbiS/5rv9WjRQgAAAAAsbd7+AAAAAP5/YxDqAiUB535EDZj5dwb7fifz8gDJAFh/CgJ2AY/9838v6P79PAlofXiyAAAAANhlwfFRBhT3u357swAAAACbZhTT4/liHQl0WEoAAAAAMWi/7QAAAACwfqy00Pwu7uNlmEYAAAAAxWry/AAAAAD2f9ISSQDAAJp+Sg1++y8I9n5H8koB1gBAfwsBrwHl++p/kOQ/99oIZnyFwQAAAAC2b/HnlgyN9rp8+LwAAAAACm0jz9/6ch40cpBNAAAAANJlKPIAAAAAP3+asVr7XfDaY2NHAAAAAD1q+vsAAAAA73/YFIP+UQJCfmEN1/vxB/t+g/GbAZ4AKX8xAMoBG/rZfzniy/JJCIF71c0AAAAAwXUk3iEREffqeVrKAAAAADZ0T8xp+ogcbXENTwAAAACrZP/5AAAAANt/bq/h+Srw/2FQRwAAAABKalv8AAAAAPJ/GRc3/WQD0X0fDZH82gcIf2rw0gH+/wh/iP/IAQX5y39/4vPzdQXYezfUAAAAAEZ4y9X3E4P34HZw2AAAAAC6eXXJ9fhNG09wtU8AAAAAJmTs/AAAAAD2f/2tWvn977pg5kUAAAAAOmt7/QAAAAD5f4EYtPw8BIN97wwM/joHH39Z8PYBlf8Ff5f+mgGR97N/6eVa9i0D5Xz70gAAAADRd8rR1hL895h1gN8AAAAAzXuVx133qhpsb6tPAAAAAC5k3AAAAAAA/n+hrX/5dO9YYMFEAAAAAPZr7f0AAAAA+3+HGDv9tQV3fXANZP7rBC9/JfDrAYYA/355/nkBJvaZfwHrtfg+AwN+Tc0AAAAAh3Uk0w4Q0viUdgPaAAAAADt6UscS9Y0Yk28YTwAAAACiZHcDAAAAAPN/l64c+WbtwWAAQwAAAAAPbcT+AAAAAP1/NBgl/n8EmH3gDeABegUcf0bwuAFD/wN/wP4qAXr2oX+H8A349AO/flLHAAAAAMNyJddKDU/1GXhLzgAAAADzdYbGL/TjGcVuB08AAAAAr2QYBQAAAADlf9evy/im7dJhz0EAAAAAyW3I/wAAAAD/f4MXpP83A8d9AA4yA8cFDn978GwBov4Jf1v/zgCU9qV/wfa/+DYGTn/CwgAAAABlcIDcnQZk9VZ6ob8AAAAAom52xmn0Kxt0brxOAAAAAOpk5wEAAAAA+39PsSv4gO3uYiFBAAAAADBuZwAAAAAA/3+nFh0BHgH3fdMNDwQyB/t+2fAYASj9D3/H/1gAMvexf1z9B/y6B6x/zb0AAAAAjG274Jb/pvWve9mwAAAAAJdkvcao9QUdQG4TTgAAAABtZU7+AAAAAPx/NbN19/Ptb2REQAAAAACxbsr/AAAAAP9//BS0AXL/QH7oDfcCogf6fiby3wBc/Td/iP/3/4X2pX88AzMCnAmTfx+7AAAAAOJrX+JS/Xj09XvtpwAAAADgXBvHi/hfHZVupU0AAAAAwmUk/QAAAAD3f4W1Hvjt7TZmRT8AAAAARG+R/wAAAAD/f98SSwJJ/pF+LA7mAN4H9n7t88cAWv5qf7z+uv/T9IB/lAfBB2MLB3/muwAAAABgbK/elf0p8at6Z6QAAAAAZ1mdyH773Rvjb0VNAAAAAApmu/cAAAAAu38RuXf5+OygaCA9AAAAAHVw3P8AAAAA/3+uEc0BDf6+fh8OxQCQB/1+JvSoABT+bn/G/3f/FvRwf98K1gp6DHV+ObwAAAAAlGyi1rT8Qe7Gd+ejAAAAAONYYMrW/MoYgXHFTAAAAABrZiDtAAAAAJl+6LxY/BTr6mpZOAAAAADtcmgCAAAAAPl/UhFBAPv+0X7MDVoCywYMfyj0sgDj/W1/DwFQ/2byRH+8CmQLrQxnfsi/AAAAALhuPs08/I7qd3OUpgAAAACUW2HMjfz6E1tzqUkAAAAArWij5AAAAAAJfX7BTwE+6CJtHjAAAAAAnHYJBwAAAADNfwkRZP0XAdN+xA2JBU0FBn/s9M0Ax/x5fzMBY/+78k1/RAqOCUYMon57xAAAAABRccTFZfyz5hRvBKsAAAAAtl+0zjr99Q1DdYBFAAAAAHxr7+AAAAAAK3wtxoMITuR0bogmAAAAAA96ww0AAAAAQX9aEYn7QgK3flUN+QepBPd+PPX1APL8gX+mAXf/NfEgf5YKigWuDM5+aMcAAAAAznLnwab+E+LXa2KwAAAAADhk1s4g/xgJ03WOQgAAAABVbf/gAAAAAC98J8ddB6Pj326hIwAAAADwevEKAAAAAId/VBI/+m4Bin4cDfAJSQXTfq/0+QC1/HN/5wGS/y3yO3+kCkUCSQ3XfmvIAAAAAExz2sDEAnPeIGoptQAAAADWZ+/LSf/dCJd0mUEAAAAA6W2t5AAAAAAMfcPDIQKf6HhuZysAAAAAangzAgAAAAD6fy0TM/pjAmV+MQ01CsgD2X6y9PwATf13f4YBpf+U8kh//goFAF8Otn4xyAAAAAAwc7TDOAb53XlrrLYAAAAA6WjZyYoBWAbLc4U/AAAAACBvqOkAAAAACH41wMP7QOwdbZs3AAAAAEpzLPwAAAAA8H/DE8n77wJbflENsAldA+N+AfXsAJj8eX8+AXj//PJTf5cK9v5zDrt+occAAAAA6nJnyJ4Hqd9mboW3AAAAAH9pTMj3AwUEGnPsPAAAAACRcCDwAAAAAAJ/TL6G9Ivv/2u0QgAAAAA+ba34AAAAAMl/gxQV/n0DR35MDWkJBgPrfhv10wDr+3d/JAFP/5DzYn+DCYb+/g3dfjvHAAAAALhyjc6LB2biCnLmuQAAAAAYa7fGfQV/Ak5yPzoAAAAA+nH2+AAAAADNf+i9++0v8jxrtUoAAAAA7mds9wAAAAC1f7MVgADDAh1+CA3dCdwD5H7A9KcAzvplf/AASf8I9pp/4wh8/kgN/H5mxQAAAADLcQHU4gXu5TB1h8AAAAAAJm/1w4gEbAPmcDI4AAAAAABzWQQAAAAA7H8Rvr3pTvb8atxOAAAAANFknvwAAAAA9H/jFX8DCwT/fUYNtAj4Avl+q/SeAFj7aH/5AE3/rfWTf/sIpf5wDBF/ssMAAAAA5nAi1yMCqOpjdynKAAAAAB90C8N9Ao0CfnCbNgAAAADEc94GAAAAANB/+79L5m73eWteTwAAAABrZDsBAAAAAP1/bBbAA+AD530lDYoLvwHJfqv0eQCd/HN/AAFY/9/1l3/uCYX8mw3WfknBAAAAAJRvRNfd+ePwPXjE1QAAAADUeCzB3gAsBWVvFjoAAAAAD3LB+wAAAADtf9XCfenC+glu00oAAAAA2Wcq9gAAAACef90V2AMIAwV+fA06DQkDj34Z9YAAMvx5f1gBUP+39ZN/BQsf+/YMxH7NvwAAAAC7bvvVfO1U9yl3ceEAAAAAS3y+wKn9mAnVbsc+AAAAAItvvfYAAAAAqX8YxUDw1Pt2cARIAAAAANFpau4AAAAAyH6mFUEEZAIPfmwNwgxYBJN+WPWMAJX7eX+9AUX/5PWVf1sMkvvDC8d+Sr8AAAAAb26U1iTXLQEAcpvnAAAAAKZ9ScFv+s0NlW4NQgAAAACjbe32AAAAAK1/psQZ9O36qnD+RwAAAADVaR/rAAAAAEh+SBUcBjcBD35LDQILHQaufpb1jgBu+31/lgFX/6P2pH9EDY/8gQrTfhfAAAAAAOZu9ds3zhYDO3Db4wAAAADdfLXCcPeoEaRu1UIAAAAAKm2p+gAAAADif6PDMfPU+fhvFUkAAAAAFGkl6gAAAAAefr0USwYTAiF+oQ1TCJwG035a9cEACvt0f/YBb//69ZZ/kA4O/kAI4n79wQAAAAD5b4/hssubAcZwZ9wAAAAA8np6xS/3aRPSb5pBAAAAAOhtw/wAAAAA9X/OwoT0NPZnb+5JAAAAAHxoausAAAAAVH47FJIFJwFCfqkNAwc+CM5+X/XeAHL6bn8AAnb/yfWSf8oPQP99Btp+y8QAAAAAe3G45UzKrv4qcWfVAAAAALN4lsiY93cW3HB5PwAAAAAnb2X9AAAAAPh/88I89hn1i28/SQAAAAD4aHHsAAAAAH5+OxRmBPEAT35qDbEFKAnVfnj19gBh+WN/pQGD/3D2oH8sEdz/BwW9fpDHAAAAAOJyK+jLx9r7bHAdzQAAAABydU3LW/drF/FxnTwAAAAAvHAo+gAAAADdfynD0vj68qBvPUcAAAAAV2ry7QAAAAC3fmUUqQLwAVF+OQ1ABM8I736B9SQBJPlgf1IBg/8A9YR/WxKZ//sDnH60ygAAAABfdL3ogMWD+DFvJ8UAAAAAqnF8zL754RQgc5g5AAAAAE9yjvQAAAAAfH/Ww5H9YO+4b8tDAAAAAJFsgPAAAAAADn+IFEgASgNMflcNRgNCCP1++PRBAcn3QH+9AVr/R/Ryf4sTPv7lAnN+x8wAAAAATXXy5QvE+fNibXW+AAAAAPFtksqTAKUPQXNqOgAAAADkcfjwAAAAABx/K8QmAYvrSG+1PwAAAAAEb3r1AAAAAJB/7RSL/UwDNX5jDWgDPgj7fgb1aAHB90B/2QA5/x3yPH+OFO38uQJFfsHNAAAAALl1nOGhwhnw9WqnuAAAAABEatPJtwPODDNzjDkAAAAAVXLO7wAAAAD4frXEUwIz6ktvuDkAAAAAPnLe+QAAAADZf8sUxPtcAjR+dw3PAykI+H599VkB0fdLf7UA7/5W8SZ/0RVp/csDCn7rzAAAAABddXbfKcU27Blr0LEAAAAAV2WFyeoCQwwjc3I4AAAAAOFyZfAAAAAAC3+yxc0AQOsJcOA1AAAAABt0+PkAAAAA23+CFJf67AA5fnsNwwN8BwJ/5vUIAbP3U3+zAE7+Q/Eif7UVgwI6BQJ+pc0AAAAArXVI30DKeekpbVerAAAAAABg/sdSBKgMUHLBOAAAAAC6ch30AAAAAHF/lMatAD/uAXHsNwAAAAAic4b1AAAAAJF/wBO0/AQAbH6RDeQBGAYdf9v2nACN+HN/PgB7/Zzv634uFg8GywesfWPMAAAAACF1YeH8z5ToNnBApQAAAABEWg/G+AONDF5xlzgAAAAAznJi/AAAAADyf0HJzf1X8J1ylzwAAAAAv3D08gAAAABUf04Th/9K/YF+bA2KAfgFJH+C9wUAVPmKf2MAtfyi7+d+WxT6CdUJl30gzAAAAAADdevlpdYi6NtzZaAAAAAAGlWDwgADVg8rb9o4AAAAAK1yVwcAAAAAyX+6zNj5zvN7dDRBAAAAACVuTvUAAAAAjH9YElMBJvqIfn0NjwL1BR5/Zvhw/1D6pH9cACb8L/D1fqITQgydC1l9NMoAAAAAJHQ16KvfnOcRd+qfAAAAAJBUVsA4AHQTU20mOQAAAACIclEIAAAAALp/NtHL9s72bXa/RAAAAAD4a8z5AAAAANl/rRCJAdv3on6kDRQFhQUMf2z5//4T+7p/DAFm+/buxX7eE6MNqgsqfcrIAAAAAHpzQOpB6Qzou3m0ogAAAAChVwLBoP2xF9lszTgAAAAAtHJwBwAAAADIf1nXP/Q2+Ix4zEYAAAAAomrw+wAAAADvf9wOmP9E99R+kw24CA4D8H76+aX+vPvHf/QB1fqm7rJ+6hSCDwYL1Xw4xwAAAAC2chXs4vF37B58kqcAAAAAily7whT++hoTbew3AAAAACJz/woAAAAAhn8v3F/ypvbEeaZIAAAAAGFp4f0AAAAA+3+HDiT/0vbWfvENegtvAbV+/vqZ/tz+439MAdT7B/Iofx4M1gruCn1+ub4AAAAAGW4X9Kf1FPaifqSvAAAAAKFjR78l/7kYn2v7NwAAAAAbc04EAAAAAOx/ZOXx8AT4CXxaRAAAAAA4bNX1AAAAAJd/JhCb/0P3rH42Di0NFgCFfpP6h/6DAN9/bADM/LH2nn/aAeP/Pwmmf3y5AAAAANJq3/e899T8bn/RtwAAAACzaR66IwHEE2VpTTkAAAAAdHK6BAAAAADpf3DrGPM8+5V98j8AAAAA4W5W8AAAAAAJf4QTLgNk+Dt+og61CpL/tH4V+X/+CALJf6H+y/1H++J/n/Wz8yIG1X6YuwAAAAAvbNv3QvkuAY5/Yb8AAAAAfW5atpIA1AsDaNQ5AAAAADByLQUAAAAA5H8r7aH3KgBTfns+AAAAALZvZ/MAAAAAYH9SGHUG6fhMfYwOugapAfp+nvbI/uICnX9F/A3/lf/wf8TmCOdyAvN6osUAAAAA6nFu9Oz4QAJBf5DEAAAAAFxxr7Qy/hwFWmdmOQAAAABocngBAAAAAP1/jej3+6kGl33MQQAAAADKbX//AAAAAP9/"},walk:{n:66,loop:!0,speed:3.26,ev:{},desc:"marsz",file:"006/06_01",p:"8f8xDSL//v85DWD/BAA8DZH/DQA4Db3/FAAwDd7/GQAkDfX/HQAbDQcAHgAaDRIAHQAhDRUAGwAmDRYAFgAyDRUADwAxDRcACwAoDRMAAwAaDSMA9/8rDTgA9P87DVYA7v9IDWIA6v9XDW4A5f9eDWsA4f9lDWYA3v9kDWAA3v9eDVMA3/9RDUUA4v9CDTgA4/81DSkA5/8xDR4A6/8tDRQA8P8oDQwA9v8pDQ0AAQAqDRIACQAgDRQAEwANDR4AHwAUDTsAJgAcDVMAKwAdDWAANQAoDW0APAAvDW4APwAxDWsANwAvDWEALgArDVoAIwAkDVMAEwAbDUAAAgAYDTYA9/8VDSsA7v8aDR4A6/8iDR0A4P8hDRoA0/8WDRUAyf8IDREAw//4DBQAuf8HDSkAuv8XDUIAvP8lDVEAvv80DV0Au/9ADWQAvP9GDWQAxf9IDV4A0f9HDVQA4P9FDVEA8/9ADVUABwAzDVwAIAAmDW0AIgAmDUMAIgAqDSYAHgAyDRIAGwA0DQAA",q:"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"},run:{n:22,loop:!0,speed:13.14,ev:{},desc:"bieg bez pi\u0142ki",file:"102/102_10",p:"cAARDdT7QgAwDe38IgAODdb9BwDODIH+6f+UDPT+3f+HDGj/0v+dDOn/x//cDHkAyP8jDecAyf9dDSsBwv9zDUsBv/9MDU8Bv/8IDUYBu//MDBYByf/dDAwB0v8HDTEB4P9GDZ4B5v9yDTMCAABuDXgBEABtDf8AEAA+DYwAAgDjDOr/",q:"GRIt/nv+sH6/CmcN/v3Sfuv5AAAe9WN/XeYAAJsQTHxIQNTo+AuRaxOlAAAAABZa5v+cG7L76XzRlwAAAABaSom+2gFQ/fFtJDYAAAAA+3Nc/QAAAAD4fy0Zp/vCCQp9pSMAAAAA73oqBgAAAADZf+0RYQC//bd+0ArhClT8BX/O+QAAHfeJf33nAAA6Ekx8xDUk66EI8XGYpQAAAACcWpkHKRb0As19CqQAAAAACFm+yIsGAvspc4AiAAAAAEJ7pQEAAAAA/H+/ErL0NQnGfeo8AAAAAJNw+QEAAAAA+396ESsDB//BfsULZwVM+Sp/cfkAAL35rX9b5wAAmhMQfCMpuexTBJZ3jqUAAAAAkloUDX0PEAggfqq0AAAAAHpnkNHECHf3pXaaIQAAAACCe0ACAAAAAPp/yge269oCG37EVQAAAAADXz7+AAAAAPx/2BLhBBAAgn4ODL/+/fcrf5D3AACW+pp/8uYAANoWbHs7GBnsqP4XfPGkAAAAAPRZ2RBuCVcHUX4EyAAAAAAac17UHgUy9tJ3TS0AAAAAtnfj8wAAAABsf6r2bOUU+ap8fGgAAAAA70k7/QAAAAD3f4QTrQRmBkB+8wwU+p7yf34r9gAALfp8fxfmAABPFyl7ZwXE5zT8gn3yogAAAADjV2kacQkuA9h8s80AAAAAs3Wu3UoDEPFbeqAvAAAAAM52pukAAAAAB37/4HriYObfdRNzAAAAAAs43vMAAAAAa3+aEp0C/QZrfuELOfdF8mZ+JfgAAMv6pn9o6AAAcxeZezX54+fH+3N9pp4AAAAAGlMGKdgSlP7Dd0DEAAAAADJxk+0SBcjy3n0FKQAAAAA/eXPoAAAAANB9tMq963ftFnGsdAAAAACiNAv0AAAAAHB/yRCRAl8Il36pCTLvifLNfY35AACr+rl/Ze4AAEwXn3zI9kLrQP71fdWXAAAAAGBKSTahGiD5m3B7uAAAAAAnapD/8wNO9GZ/ph4AAAAARnyh9QAAAACTf028jvbb84hr828AAAAADj6A9QAAAACRf0kO+gBmCdh+wQfk6gL0b31F+wAA/vnEf3TxAACXFH19zPpZ7XMBhH4lkwAAAABUQ65AzRpI9Z1q+q0AAAAAQ2IQFN4AlPX7fQkMAAAAAG5/vxIAAAAAnn4Iuev/vPYeamNjAAAAAKhQc/UAAAAAkH/EC+7+kgkXf1AI4OvL9KJ94voAAKz5vX9L9AAAwxISftkAQ+y7Bkh+wJEAAAAABkHqRV4Vs/WPaC2mAAAAAC9bICTP/DL1Rnr3AgAAAAD2f40VAAAAACt+prwUBa73aGwHTgAAAAB3ZVP1AAAAAI1/7Qo1/kEM7X5TBzbrOvSIfTL7AABZ+bx/M/QAAO8RL34/CiHtegYEfhiUAAAAANdEFEfnD97222gOoQAAAADXVSkgNP658ip76BwAAAAAsHwYEQAAAADZfuLDhQbV9EJwaDMAAAAAOHX29AAAAACFf4cJpP0iDfF+RwjT6/n0pH3Z+QAALfmqfzv0AAD2ES9+8BN574gCU308mgAAAACiTQ5CDQ0M+rFsqJ4AAAAAHFPZGkcCYfN9fBo3AAAAAIdzkQoAAAAAj3+zy2QDKvVFdD4iAAAAAFV7TvkAAAAA0n9FCa38jQsYf1cJK+9h+V5+MfgAAHf3eX8c8wAASxBMfjUaFPKi/Xx8/aQAAAAAAFoROIwL2Pxwcl2eAAAAAMRSWBCrCcb4X375UAAAAAAhY9EFAAAAAN1/8NG1/Dn5L3c3IQAAAACde9X8AAAAAPV/+Qit/GAJS38uC4L1mvwHfzX3AADL9Ul/f/AAAJMPGH5MHq7vWf5Ge0q0AAAAADRnvikoDIoBYHgXnwAAAACeUy4DGBBAAux+CGQAAAAA208EBgAAAADbfxXYAfsD/HJ5/ikAAAAA6Xi59QAAAACVf2QKK/z/A3R/ZQwL/hcCXX+h9QAAifUlf3/sAACzDN19/yH/6vUAmHllwQAAAACkb+kVOA/GAyF9cp4AAAAA3VKw78YVJxK/exdwAAAAAM09nQYAAAAA03/S3h0AxwOQe3QwAAAAAHh2wOwAAAAAin6hCiH9zQCFf6YMCQQeBD1/t/UAABX2Mn9c6QAAsAxWfXArpOVhBGZ1NMEAAAAAiG/jA+wPNATffrGbAAAAAIJPK9zwFOQSmXdXcwAAAAB/NyIFAAAAAOV/Ku0E/BUGZX5KKwAAAAB0eHTpAAAAAP99WAoy/uYAkH+DC8AKCgP9fgn3AABG9lB/s+cAAHgN8nwmNQ/hPwjzbw+6AAAAADNrEPv2CzADTX9xlQAAAADpRnnM4A+5B9RznHAAAAAA2DwXBQAAAADlf9b8cvqrBMB/8iIAAAAAInvO8AAAAAAXf6wIBv+D/7N/5AkdEuoBT370+AAAOfeAfzHnAADdDrB83T0v4HUNmGrHsgAAAAAUZhf5GAgzAYx/vo8AAAAAfj3/xVEK5gGecddnAAAAANZKAgMAAAAA9n/xD4P6BATRfmsTAAAAAIR+7QsAAAAAcH97Bu0ABP/Tf74IaRWWAON9BfsAADD3mH/Y5gAAZRFKfLFEyeHkEE5muKwAAAAAMmEB+04HlPylfzSMAAAAAIk29MRbBrP+YHHCWAAAAAA5XKEDAAAAAPJ/9x6e+0wEC3yBDgAAAAAsf54MAAAAAF9/pQfmAPX8un+fCIcUNwEKfgD8AACq9YR/u+UAAI8S5HsHRzHmVg8pZgaoAAAAAPhccgAtDqr5DX+AjgAAAAAqO5rGRQRb/1NycD8AAAAAK28WBAAAAADufyQi8fpuBhZ7mBsAAAAA/XzgCAAAAACwf5IJOQHk+5F/JQkuEV4Agn6/+gAAMfaDf2/nAAAtEkt8SkF46QkLMmtupgAAAABvW4UI4hBF/ZB+gZcAAAAA60lLzsIEm/7YdXEiAAAAAEZ7OQkAAAAAqn93Hvz2vQbPe5EwAAAAAG121AQAAAAA6H+zC0MCEP1of3oKVQsD/Qd/S/oAAEr4o39I5wAAgBI3fGE0WOsiBshydKYAAAAAdVt6DqwOlwNGflmoAAAAAEZdEdcLBb/7GHmKFgAAAAD/fXMKAAAAAJJ/RBIV7xsCiX1dTAAAAAC4ZnABAAAAAP1/tw/dA/v+936BC6gCrflLfwf4AACu+Zd/D+cAAEsWjHu1H5vrFABResqlAAAAAM1acBF3CScGTX5ZwAAAAAAMb8/WbwbR9714QScAAAAA1HnO+gAAAADkfyj9h+dd+W19lGQAAAAAKk89/gAAAAD8fw=="},jumpShot:{n:70,loop:!1,speed:3.05,ev:{release:1.367,peak:1.333,dip:.933},desc:"rzut z wyskoku",file:"124/124_05",p:"7//UDAgA1//SDAwAxf/QDAwAu//MDAcAtP/GDP3/r/+/DOz/q/+3DNP/qP+tDLf/qP+dDJv/rP+JDIL/sf9wDHH/qf9XDGf/nP89DGH/k/8jDF7/kf8LDF7/mv/8C2P/rf/3C2//x//+C4H/6v8SDJH/HwAvDKD/WgBEDKz/iQBCDLH/swAqDLP/4QADDL3/EAHUC9T/MgGdC/n/QAFVCygALQEIC10ACAHbCpAA4gD6CsIAwABtC/AApAAvDBcBiwArDTUBewArDkgBbwADDz0BZgC4DxsBWwBMEAkBSAC8EAIBNAALEfoAHwA8Ee8ABwBPEeQA8P9EEdcA3/8XEcoA0//FEL0Ay/9PEK4AxP+2D6AAvv/7DpEAuf8fDn8AtP8tDV4Aov9ZDDIAlf/RCw0Anv+WC/P/sP+XC+n/wP/LC/P/zf8BDAEA1/8rDAkA3v9GDAYA4P9VDP3/3f9hDPP/2v9sDOj/1v98DOP/0v+QDOL/0f+nDOX/0/+/DOv/1f/VDPH/1//lDPb/2P/xDPv/2f/4DPz/2//8DPr/3/8ADfT/",q:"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"},layup:{n:76,loop:!1,speed:8.76,ev:{release:1.533,peak:1.533,dip:1.033},desc:"lay-up",file:"124/124_06",p:"7/9EDDv/IAAqDEn/UgAQDFL/gADwC1j/mgDLC17/kQCmC2H/YwCAC2P/FABZC2b/s/8xC3D/Uv8LC4b/D//qCqb/9P7fCsj//v7gCuj/HP/lCgYAR//qChYAev/qChcArf/kCgUA3P/UCuL/CgC8Crb/QgCgCor/kACZCnX/+AC4CpD/dQHkCt7/+AEOC1MAZgI2C9sAqgJIC1sBwQJIC8gBrwIeCyICZgLbCmQC6wGXCokCYQFsCqYCzwBfCsQCKwBoCuYCrP/WCuwCTv+pC9sC//7GDLYCuP77DX8Ch/4hDwcCbf4qEGUBZ/4aEe8AbP4DEq0AbP7REo8Aaf57E5oAZ/4FFLgAZf5rFMsAYf6qFMgAXP7AFKkAWf6rFGMAYf5sFPf/e/4FFHX/pP54E+7+z/7LEpb+5v7/EZv+5v4TEeH+0/4JEDr/tv7dDn//mP6JDZj/ff47DHL/ef5PCyP/pv6zCsP+A/9+Cnz+Zv+KCkj+uP/ECjD+8v8aCzL+GgBzC0b+NgC8C2b+RQD5C43+RQAqDLH+MABNDOH+KwBkDAn/XQBrDBH/qABiDAP//ABKDOX+XgEmDLz+ygEFDI/+LgL1C2j+",q:"URsQAT33vHzMB+0Bxwhxf731AADO+np/cBQAAKoVfHwu6+TnpQPqe2u9AAAAAFFtRuoVBlkB/H0q0AAAAAC5dtXfrgDS/uF7gzEAAAAACHb43wAAAADsexu6n/s3Cb5qezYAAAAA03Oq8gAAAABNf/McjQAR91x8kgiMA80JSH9D9QAAXPpsf3sTAACsFaN8Be2K6S8DiHw6vAAAAACUbEvnTwYOAW19L8wAAAAACnX73RMDLP9aewY1AAAAAH902t8AAAAA5Xsut5f6/wmlaHk2AAAAANRzjPMAAAAAZH8KH80AzfbVe1EJRQRHCxZ/ZfQAABD6VX9DEgAATBXifFjuuOsHAxp9x7sAAAAATGx440kG7P+efAnGAAAAAB9y7tsmBeX/s3o3OAAAAAD+ch3gAAAAAPZ70LNH+aYKFGbaNQAAAAAedGv0AAAAAHl/3iAMAQb3YHsGClAEHgz0fuzzAAA3+kt/cREAAKQUHH3g72fuZgO1fee7AAAAAGFsGeDZBd/+0Ht+vwAAAACNbvTa0AY4AFR6ezoAAAAA23Hr3wAAAADpe5Sw1/cpC2tjTTQAAAAA03Rr9QAAAACPf7IiiQGX9+h6pwojBDMM5n6Q8wAApfpHf1EQAABlFE59P/HV8JMEJ34BvAAAAABxbE3erwOG/mt7z7cAAAAAsmnV2vQH8v85erY7AAAAADdxVt8AAAAAwnt7rdX1+guTYKAxAAAAAPx1lvYAAAAApn/yJAkD6/c+ekoLswM9DNt+wfIAAA/7Nn8LDgAAuxSGfRzyFfOEBmp+fbsAAAAAHmye3acAWv5HewOvAAAAAB1j0dpACLn/M3oxPAAAAAD2cAXfAAAAAK17cKqB8x4NdV34LQAAAAB1dyD3AAAAALB/micqBeL3VnkSDNQCTwzMfm7xAACH+xZ/JAsAAJ4U1X3d8tT1+wiYfiO6AAAAAEBrdt1X/fH9NHtHpQAAAABLWmvaTAjD/xJ6qTwAAAAAtnBM3wAAAAC/e22nDvI+DjlamSkAAAAADHli9wAAAAC1f7YqwAdT9xl4wwyNAeQMsn6B7wAA4/vdfqgIAADYEyd+x/Ow+IALrn7ttwAAAADGaVHcL/wg/M16aZ4AAAAA0lKq2dUHKgDeed88AAAAAJlwXuAAAAAAB3xRpOvx0g7xVmIlAAAAAGp68PcAAAAAvn9yLRMKlvbcdoQNfACGDY9+De4AABL8rH4xBgAACRNsfqL0t/r0DZ1+VLYAAAAAq2hu2Rr80PnUeWadAAAAAJxRgNoMB5EALXpYOwAAAABoccHhAAAAAF98q6Gu8vkOKVShIgAAAAA5e0b4AAAAAMN/5S+9C/71sXUJDnIA5g12fvvsAAAQ/IR+qwMAAHwSmn5u9HD6QRBPflm2AAAAAK9ovdX6+y/4f3gCoQAAAADKVcDdiQZUACh7wzYAAAAAsXNr4wAAAADEfD+fuvPrDopRkyMAAAAA9Hoy9wAAAACxf38ytg1q9VV0Lw5GAD0PS35N6wAAifs7fqkBAADCEb9++fLt9y4SxX1HtwAAAABVaXDQ7fxh9md29qkAAAAAw16C4kAFjv9xfIEvAAAAANt2nOcAAAAAp32ZnMPzBA52TkYqAAAAANB41PUAAAAAl3/ENSQP/fOKcvwNuADVEfl9o+gAALf6vH2C/wAAsBDnfrfwIPWcExZ9NrgAAAAA+Gnax6n9hfRtcuW7AAAAAF9sreWuAoX/O33qJwAAAACdeXvyAAAAAEh/X5kM84gNKEqTMwAAAAAldZD3AAAAALh/1TloDZrymnBiDRUE5xLRfYflAADo+RV92PwAAFsPCH977QP0HBR3fEK6AAAAAFNrw7wf+6D0NWyQ0wAAAAAJeJflxf4L/zt9LCIAAAAAWntHBgAAAADYf2qWvfOODs5FhTsAAAAAUXF69wAAAAC2f+Y9rAnk8bhuhgwhCRMSw31R4gAAMflSfH36AAC4DSR/Qer89o0TSXyavQAAAABtbdO0jvDr+1tmLOMAAAAAtXzl4Wj8MP5XfOAhAAAAAG97IhgAAAAAs30GlbTznRHqQnZBAAAAAP5tLfQAAAAAc38nQaEFH/EFbf0Liw0WEY59Gt8AAG74d3sI+AAAsgwef4npkADaEb18/sEAAAAA+W+Bt6zrsP6AZ1HXAAAAAFx5x9pe/2P9b3pDKwAAAAB3eL4ZAAAAAGF9+pTu8o8U2EG0RgAAAACyakbtAAAAAJ5+1kIiAn7v42uaCwUQIxBtfcPcAADa+Nh6GfUAAHgM7H7O7IAOfBJZfHzIAAAAAFRzCcB37tT7ZW18wgAAAAA/cNzR+QR+/kd3azoAAAAA43E8DwAAAAAWf4CWRfJDF0JDwUoAAAAA5mem5gAAAAB2faRDK/+17RxrKAuZECgPg31s2gAA1vkzegDxAAASDXF+UfJLHnYVunl/0AAAAADbdjLKk+90++JyUa8AAAAAXWOsxtUKrgHqcUtLAAAAAIJneQUAAAAA4X/PmFTzKRlKRqpNAAAAAL5liOEAAAAAUXygQ6L9D+zNaiMKXxDXDqt9gdgAAOP6pHnO7AAAbA65fVH5FSxgGUR1yNcAAAAAhHll1KTtW/vXdlygAAAAABBVRLpUEKYG4GmaWgAAAABqWr77AAAAAO1/z5sy9eIZjkrrTwAAAAD7Y+LcAAAAABZ7fEFU/rzq42vVCQcQ5Q67fRvXAACm+zZ5yukAAJkPFn3W/yg2Sh03cLzcAAAAAAt7Idza64n4+Xj8mQAAAABNTeWu+xO5DCZgamUAAAAAF07e8wAAAABrf9igMPY2GThRw1EAAAAAemJr1wAAAABleYI+sv+26qZtewiqEOcN231q1gAANvv1eBvoAADfD718qwUtO88ggWzI3QAAAABWe/riFeiK9M95bJcAAAAAzUlKpI8V6BD7VNJqAAAAAIRGB+8AAAAA3n5hp672Axf1WD9TAAAAADthINMAAAAA33d5OtsAHOwbcPgGnRLuC+F9j9YAAM358XgC5wAALg+cfDAMtzl7I+lrYtgAAAAAtnlz6UHi2+9deUWWAAAAACRIZJxzFD4SkEu9agAAAACkRl/tAAAAAKJ+ILEN9pITYmLHUgAAAACgYT7RAAAAACZ39DRQAiTuIXOsBcUURgrBfVLYAAA/+HF5ouYAAOENsHzqFVYySiVybRLKAAAAABV0GvAF3oDrpXhalwAAAACzSSyZVREQEv1HFWUAAAAAhk4u7QAAAACbfi7A7/MSD0JtC04AAAAAc2UZ0wAAAADdd78tyQTo71t27ATyFTMKl3302wAA/vZ8etPmAADYDNZ8pSB9KBcmk25FuQAAAACuatj3NN7g58x4/ZkAAAAAT01wmmANEhHRSn5aAAAAAIZaRO4AAAAAw35b1EryQQoadxZFAAAAAMBritsAAAAAsXq8JVUHqu/9eHIEOxbYDFF97t8AACH2hXsk5wAAyQzofHkqUx52JApv7qsAAAAAhGCp/8ThP+V2eYmcAAAAAI9Q0p6uCQsQK1ErSwAAAACZZ3nzAAAAAGJ/R+lU9toIR33+OQAAAAAbck/xAAAAACZ/oR9SCfnsNHqaA+cUTREJfYThAABk9dx7N+cAACgN4nx5Md0V/R+Cb+ihAAAAAMZWOQVf59zkh3qangAAAAALUzqk3gd2DrFX9zcAAAAAHXO2AAAAAAD+fyr2xf4yDe5+wjMAAAAAEHUBCQAAAACuf1wcKQmT68t65gI6EyETDn064QAAfPS1ex3mAAD1DK584DPMDOcYnXF0mgAAAADrTbQJj+5Q5/97454AAAAAYVMKqU0LRAnHXJwnAAAAALd5OQ8AAAAAFn9x9ckAvhB0fvY+AAAAAHFv3AYAAAAA0H+dG/8FRu1tez0DmBL+EHR9WN8AAKDzJHtz5AAAoAxbfGkvewI8EMB1ppYAAAAAsUhVCw74seudfZWeAAAAAAVTjazxEE4CiV94IwAAAAD8ehkYAAAAALV9jurS/M8ORn0kUgAAAAAqYlMAAAAAAP9/VBx+AQHvp3vZAksSAw/CfavcAAB382J6kuMAAEsMMXxTJej2GAjUeRaXAAAAAFNJcwk9BJbwpH4BoAAAAACqVPWsrBNh/mFfOi0AAAAAvXdkEAAAAADxfk/ZRPjuCkV5KGEAAAAAVVOn9wAAAAC5f8YdRwCG8sF7VwIwDhgMnH5u2QAAfvNoeeLhAAB5DMd74Rai6xsDPXyMmgAAAAALTskCmRKm9S9+l6MAAAAAkFisqrsS9vppXW88AAAAANVwwAEAAAAA/H9cxI/17gSpcA9oAAAAAIhKPO8AAAAA5X61Hs4ALPXIezQCAwqiCTh/SNcAAMjyoHhE3gAAOQzdetcDsOIBBW98LZ8AAAAAt1Nc9lAfvPiFe5eoAAAAAIBdgahlE1b6NlvCSQAAAACbaK32AAAAAKh/WbJy/LD/sGWwZAAAAAAHT0nrAAAAAE9+oB2EAVH1DXwnAkAIsghqf5HXAACd8ZZ4K9wAAHIKb3qL8LDoAQmUfKeiAAAAAJNX3OdUH0L5jHlUqgAAAAAZX6+qTBRd/TFdnFEAAAAAm2Ky6gAAAAA2fmys5wnY+T1gy1UAAAAA/V527gAAAADKfqEYrAXo8+R8DAMABY0KbX8W2wAAf/CTeX3cAABoCK96b9+C52wS7nf+oQAAAADdVljaFBxe8kh2PKcAAAAAN1zAsbIP0QIHZMBVAAAAAAdf3eAAAAAAJ3yrtOsYifKHY1lDAAAAANlsW/YAAAAAon+vEQoNe/AjfToDhP+YDTt/peAAAD3wF3sE4AAAJQire6LNY+XfHxpueqAAAAAAM1X4yQcVPeoFcBSlAAAAABhaWLv/BjMLN2sTVwAAAADRXa7ZAAAAACB6iL/6GgD1q2pcQQAAAAANbjr0AAAAAHR/2QwbEHrvPn2nAoL9qQtpf7PkAABb8BF8geEAAJYHFHw8vOHnAyu+YEqgAAAAAPxUurhVCvLljmYOogAAAADvVkLHKQANEXVxYVIAAAAA9mHv2AAAAADjebXHkxBS/LFx/UIAAAAAEW0/7wAAAADlfqsJQw3f8Sd+BgLh/kAHxX9M5QAA9u8mfD/jAAC6B3x8nbDo7u8y0lS+oQAAAACYVkmqZQLN479a758AAAAAlVSQ1pv9zhKcd/ZGAAAAAIZqW+AAAAAABnxZ1OoLY/+7dyQ7AAAAAIRxsu8AAAAA9H7jBjMJdfPcfuP/Vf+aA/J/TuYAANvweXwK5gAAmQgKfSOqJPUuOjdKFaYAAAAAF1sEoQn9kOPlUJOiAAAAAH1XcOeC+qUT83uTNQAAAAA/dPPzAAAAAG1/WuJ0COcBN3yVLQAAAACbd3/8AAAAAPN/AQSZBWr0SX8R/b39AAHwf6HnAABI8cp8x+oAAP4J1H2FpvP3IEHNP4ytAAAAAOdhoZsR+YLgl0g+qQAAAAAbXpX1wvOAEqF9ZCYAAAAAGno8EgAAAACxfnvrlgEnA0t+ciUAAAAAZXoYEQAAAADZftoDNgGM9Gt/9PpN/cMB23+L5gAAte9gfMbsAABhCh5+/6Bt+pRDhzRruQAAAADHal6VgvVe3do8UbIAAAAAumXX+QD1gBBNfsElAAAAAE165xsAAAAA63wR7vv5JwONfqonAAAAALJ53xsAAAAA7XxiBdb9w/Itf/b6pfvUBLt/quQAAI7u0nvM7AAAhgocfoKZBvtvP8YqRcQAAAAANXGEj1nxS97GMCa5AAAAAJlqe/rl/+ARn36HKwAAAABeeGwjAAAAAP96cu4k/JUGj35gLAAAAAAPeLggAAAAAL57WATV/B7zPH/n+h75EASlf8/lAAC07hd8be4AAJwKV37Ek8r08zPwKgXGAAAAABxyT40C7dXeDCq8vAAAAADmbL7+cAPPD/d+eTEAAAAADHZZJgAAAAAeetHvhvs4CKB+1TIAAAAAeHUWHgAAAABpfBgC2v2l811/Cvpl9sEAfn/Z6AAAQO/EfATvAAAkC2B+/JUA6WcsaTN3vgAAAADybfeNGemc2x8nxL4AAAAAIG71BKQE1g70fuwxAAAAANx1lSQAAAAAqHqI8UH38wl8fgw4AAAAABNzsB4AAAAAQ3z0ABYC9PJPf9/55/GF/Qx/BesAACDvIn3I7gAAkwtOfgOgl9phKgo/mbYAAAAA22irjx7mitXwI6fBAAAAAMlvzQgBBL8RZH52LgAAAABEd/MdAAAAAHF8d/KR9EEO9n1VNwAAAABrcyQiAAAAAFx79AHXCCr0IH8o+qfs+/cjfvnrAAB671Z9ou0AAA4LMH6Or3HKcCcVSsy2AAAAAP9oRpFc5CbPLh81xwAAAAC1coEHYAHMEzp+EysAAAAAiHiXGQAAAABpfRLwNfYVEXd9yjIAAAAAfXUrHgAAAABkfFoEXg9e9Y1+E/vc5nXzx3wU6wAABvBCfUTsAACVCgZ+BMFswE8gnlXYvwAAAADBbqqR/+QYyxca9M4AAAAAOnY0Au3/0hUbfs8oAAAAAFF5vhgAAAAAlX2c6j/6aBK3fPItAAAAAHd3tRgAAAAAl33gBT0R4/Q1fpX89uSR8Tp8LuoAAG7wKH2E6wAAIgvbfdzR9cEPGeFi38oAAAAAc3QXkVjoIMmbFijZAAAAAPZ5rP0jAEIYqH1BJwAAAADUedIWAAAAAPJ9ceVO/tkTnntxKgAAAADBeD0XAAAAAN59hAbmDR31m34z/RPngu9tfDvpAAC18AZ9a+oAAPgLmH3w4V3PDhZfcGnSAAAAAJp3SpHq7C/HGxf55QAAAABSfTf8iv49GJ19OSYAAAAAKHreDwAAAAACf0DiKf9VFNF6PCgAAAAAgnlOFQAAAAA2fmwGrgg59RV/hf0M63bt4HzJ6AAAufDxfPvoAAChDEZ90O3w6jMVH3vr1wAAAACPeeqfxPCGskQeCOoAAAAAGX7M+1z7vReffa4mAAAAAAN6LgkAAAAAq3/64X376hSSemUmAAAAABp68w4AAAAAH3+KBaICq/RZf/391vHx65p9GuoAACXv+nyz5gAAjgzXfOLzHgxQGH58ltgAAAAAx3lLxmf5NpRNJS3oAAAAAMJ9MvsE+1gYeH1HKAAAAAB+eWQGAAAAANZ/lePn+ZAVxnoMJQAAAACEesoIAAAAALJ/WATU/O7zUH8k/tT4FesPfknsAAA47RF9x+QAAJsLh3zR9pYjFyBVdpTSAAAAAKp3ONE6/l2RLCxa5gAAAABmfWP63vsOGVR9tCkAAAAAA3lJCAAAAAC6f1vlV/xIFVF7tSQAAAAAn3qZBwAAAADFf6cDOfnk8hd/RP58+3rrP34l7AAA2uz9fFzkAACACol8P/azM5opBG0MzgAAAADYdX7RqwAcldw0kuYAAAAAcn1l+Iv7iBkdfckqAAAAAKJ42QoAAAAAiX+y5hX/IBTXewclAAAAAIZ6CQkAAAAArX8uBPv3HvHOfjb+VPwc7Yd+wuoAAKPsunwW5AAAmwmMfGnznDuLMpVkX80AAAAAj3UX1RQBVZk/PzbnAAAAAJN9l/Th+moannyyKwAAAABPeGoKAAAAAJJ/NufMACMTG3yCJQAAAABhelUKAAAAAJR/bwXk+CDvkH4V/h78KfDwfp3oAACV6yx8m+MAANwIfnwJ82E9YjmuX6TKAAAAAFh0DdN8+qWhr0l96AAAAADRfQXw5foXG/d7MiwAAAAAIHgdCAAAAAC9f23nVQEbEkx85SUAAAAAQno6CwAAAACBf+gGx/uf7Wl+IP6c+/7yPn9E5gAA/ulwexnjAABOB3p8S/WXOxA/fl2PxQAAAADgcYbjBf06oSBRW+gAAAAAy32668H7ohp4eywsAAAAACJ41AcAAAAAwn/A5xcBZxCZfEkmAAAAACN6DAsAAAAAhX87CKP/TOw0fhb+r/p+9XB/F+UAAL7o9HrM4QAApwVBfGb3RDvOQQNcn78AAAAAoG5R7QP4jKdBWjbnAAAAAJN9aOjy/GsZLHtcLAAAAAAQeOsJAAAAAJx/tegkAZoOAX1GJgAAAAAkepsKAAAAAI5/FgmrAyXr6H0s/or52fePf4jkAAAS6LR60OAAAD4EEXzB9yE9gUEKW1u5AAAAALxqYu5o5jCzjmFE4QAAAABAfF7m5f7wFxh7Wi0AAAAAsXeUDAAAAABgf3bqcQIcDXd9+SUAAAAAPHpKDAAAAABof7EJaweC6pZ9dv519/T6mn/c4wAAD+dZeunfAAC0A9p7w/dzQA0+K1sRsgAAAACJZbDv0dJ2wDFkBtIAAAAAdHdV5XYBTxYte4AvAAAAANt2SxAAAAAA9H5G7P8D1QvZfcgmAAAAAPt5iQ8AAAAADX+0CQML8uk6fTn/F/TV/m9/IuQAALrmWHo+3wAAdwOveyP3fkQYN55c2qkAAAAAql5T8xTGOc1vZd6+AAAAADBuzuRqAzUVN3sSNAAAAADtdOsHAAAAAMB/9O09BCQLKH4YKgAAAADgeFgPAAAAABN/eAonDkDq5nwIAKDvggLrfkLkAAB66Lh6qt0AAD0DQ3uy9WdHbCtmYJugAAAAAFdVZfbBwjHXSGj4rgAAAAAVY6rhkgVwFIh6RjsAAAAAcnEJ5wAAAACKfSbusAJMCkx+kDEAAAAAA3bK9QAAAACXfzUNvhAl63l8kf/o6o8EKn7f4gAAmuv1eiLbAABrA4Z6vvJ/Q2McJWjSmQAAAAAWTRv3e8aT4JVt86MAAAAA8FjE1j0D6RN7d4hGAAAAAM9qM9kAAAAA+XkF6VX9OAp5fXw6AAAAANpxyd0AAAAAV3usDDQOjOmRfJwBx+0rBoh+ROEAAGXt2noB2QAA9ATPeXrvmjR3DppySpgAAAAAA0s89+nODOrSc4edAAAAAMRRwM1HAmEYJXP6UQAAAABNYpHcAAAAAP56eOXF+bIOMnxaQQAAAAAObuTSAAAAAMl3WAnZBW/qr30mA730hARif4HgAADr7bx6UdgAANsFjHlx8SMiEwZZet2XAAAAAGtKhPV13RrufXlkmgAAAADWTQTOTAUfG4xyfFYAAAAAXF4J3QAAAAAhe57lBv0sECp8x0QAAAAA82sZ0AAAAACydj8HggFh7ER+JAOu9roCl3+G3wAA/+1+etLYAABQBrB5mvKpD7sCTH5ylwAAAADVSTfuiOzj7Ml7JpgAAAAA0kpOzuUDGRr3cslXAAAAACZd9+UAAAAAUn0D5tr9SA9gfL1FAAAAAFRr6NAAAAAABXcrBgwA1u2NfsECE/chAqN/xd4AAK/tPnqf2QAAxQbref7vxv23A+t+cZcAAAAA1Ek55Db2h+qyegaVAAAAAEhG+c1vAtoYI3PCVgAAAAAcXrntAAAAAK9+hOes/ZcOw3wlQwAAAAD5bBzTAAAAAN53MgWX/onv0X4wAkz4LgG9f8jeAABj7TN6EdsAADwHVnqr6V/xCQjsfC2WAAAAAAFIFdry+zbpCnhqkQAAAAB0QLrOYASFGHpzjFMAAAAA+GCq7wAAAADzftHpDP/VDUt9bz4AAAAAvG+j1gAAAAAheZMEVf5R8Q9/kQGT+GEAxX893wAAtOw4ej/dAAChB/R6quCY6y4MznkTlAAAAADPRFTPEABN6Pxzu44AAAAAmzte0CMHgBgIdK1OAAAAAPZkf+4AAAAAy35X7Kr/swzWfe44AAAAAKRyhNoAAAAAY3ohBBf/BPNEfwIB6few/7x/DuAAADjsW3rx3wAA7gepezHWleoNDxx2lJIAAAAAaUIExZ4DgufdbmKNAAAAAPk4ptLVCIAY03R1SgAAAAAcaCDqAAAAAB1+ku7d/2QLS37UMwAAAAAIdQjeAAAAAGh7XgPs/7v0dH+yAEX3FP+xf2/hAAD666t6N+IAAEgINXxqyxjscA/ycZOSAAAAAGZC3rxZB/flkWmjjAAAAABzN2XV6wjAGMx1KUoAAAAAU2gl7QAAAACafqPw7QArCql+di8AAAAA33ZV4QAAAABFfDADfABR9pd///+Y98b+t3/o4gAA8usGe7DkAABYCMV8xsJu7NQM8W3ekwAAAAB9RNe4GwvH4/plE4wAAAAARDbr1/YHphmOdnBMAAAAAKpmXPUAAAAAjn+s8bkCIwnVfukrAAAAADp4S+QAAAAA9nxNAwsB+fezf7j+NfgR/r1/aOMAAGnsN3vG6QAADAm6fQjAxOnjChFsgJQAAAAAeUVou5EPJeP5Zq6LAAAAAGk1QdtSB5cad3faTQAAAACZZaT5AAAAANd/BfKeA5IH9H5rKQAAAAAceWLmAAAAAGh9YwIeAY35zn/f/SX5sPzAf23iAAC87S978/IAADEK7H7Xw77iKQuNbCCTAAAAAE1DHsQVFU/ko2s8iwAAAABtNKvhIQcCGyx5/EsAAAAAAGdG+QAAAADSfx7zEQN6BTF/9ScAAAAAmXlo5wAAAACcfacALwCw+uJ/Bf7S+iv7yX+T4QAAeO85e4X8AAA7Cop/Lc1J2yUKIG8EkwAAAAAfQwbRxRpr52JxlYkAAAAAlDCR6hkHyxobe4tGAAAAAM1qWPgAAAAAxH9a9EACiwNlf+onAAAAAJ15xOcAAAAArn2y/+v/rPvsf7P+ivt++st/LOEAAPPwUHu6AgAA1Qe6f1DXCdd2B/1xZ5MAAAAAv0NG3EkfEusBdeCIAAAAANMuNPJjBmYZh3yhPwAAAAAPb8r4AAAAAMt/o/M2AbQBYX/xKQAAAADueErnAAAAAJZ9bf8XAdb883+m/9H5nPq7fyXiAAAq8rJ7cAUAANMEyn9x3cDThwfHcgSTAAAAACBDx+I0IHrt83ZeiQAAAAANMGL3OwX5FoN9DTkAAAAAlHKi+gAAAADifyDxZ/+I/yB/yC0AAAAAh3dK5gAAAABjfb3/lQKl/fN/tAA4+CX8s3/s4wAAaPIjfLYGAABIAs1/+eBn0TwIz3IJkwAAAAAoQxDnqB5w7VJ4CooAAAAArTHO+g0FbxQmfsUyAAAAAH91jPsAAAAA63+h7fX8TP2bfiMyAAAAAMV1JOUAAAAAJX2gAHkEDf3if54Bfva6/6J/uOUAACbygHz/BgAAPQDOf47js8/hCLpyNpMAAAAAcEN46bgdo+u9eIyKAAAAAOAyMvyABWkTV37ELQAAAACJdwv2AAAAAJx/Tup5+QX86n01NQAAAABqdLzkAAAAAA99uAEDB739xn9RAj31RQGEfyPnAAAF8sd8hgcAAPj+xX+W5q3NqwmBcjiTAAAAAHRD9usUHsnq8XgeigAAAADdMVL7yQVkEZd+GSoAAAAA4HjX7QAAAACzfpTnS/Zd+Rh9AjcAAAAAk3Pp5AAAAAAZfQ=="},slide:{n:35,loop:!0,speed:7.61,ev:{},desc:"krok obronny w bok",file:"102/102_27",p:"EAFsCxYAAgEaC9n/9ADUCrb/6gCgCrb/3wB0Csr/1gBbCuP/zwBlCvb/xgCEChQArgDBCi8AgAAaCzwAPQBkCygA6P+nC///n//fC9L/a//xC6r/Sv/oC5b/P//RC4n/WP+dC4f/kf82C5r/yv/wCrT/6P+vCtL/CgBlCuL/FwBNCuz/FgA+Cvr/+/9nCg4AvP+mCicAeP/xCisAQP85Cx8AA/99CxcA0P6jCxwAkf6nCycAU/6RCzkAp/57C0oAD/8/CzUAef8DCxIAEADECu3/",q:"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"},spin:{n:44,loop:!1,speed:8.9,ev:{},desc:"piruet z pi\u0142k\u0105",file:"102/102_11",p:"vfvkDKf+PvzKDJz++/zrDL/+l/0YDRH/Jf5ODYz/wf6pDSkAXv/xDcsAAgAXDnoBrAAgDh0ChAEEDqQCdQLeDfYC6wObDZMD6gSDDXYDfgU3DdcCrQULDdsBhgX9DKYADAXzDGj/WwQIDVX+igNMDYz9mwKTDRL9sAHkDdz85QBDDub8PQCkDh/9uv/cDnX9VP/iDtT9Cf+6Dir+3v54Dn3+xP5HDsn+v/5SDhj/wP52Dmj/yf6lDr7/5P7DDgQA+v6xDi0AG/94Dk4AXf8mDlwAmv8RDnEA0/8DDnMADAAyDo4AQwBhDrsAegCYDhQBtADTDqcBAQH2DlwCVQH9Dh8DtgHbDtYD",q:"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"},pass:{n:35,loop:!1,speed:.18,ev:{release:.567},desc:"podanie obur\u0105cz sprzed klatki",file:"015/15_12",p:"/v/wDPr////xDPv/AQDwDP7/AQDsDAIABgDkDAcACADYDA4ACADLDBMACgDCDBwABgDCDCYAAwDODCoA///jDCoA/v/zDB0AAAD8DAIAAwD/DOD///8CDcb//v8CDbf///8DDbf///8HDcP///8JDdP/+/8HDd7/+v8EDef/+f//DO//+P/7DPf/9//4DAAA9v/3DAcA9//1DBAA9f/xDBUA9//sDCAA9f/mDCAA/f/iDCgAAADfDCEA///hDBoABADkDBsACQDoDBIADADtDA8A",q:"rwqW//b9iH9XBBIEpgTGfyLmAABu9v18hw8AACMOQ36A+fDpXAPefcKkAAAAAMRZN/cSEMf3aX6qoQAAAACCViDr3QL2AzB+XBsAAAAACn0/9AAAAAB1f9DpRQDBAA5+/h0AAAAAb3zS8gAAAABRf7YKdv85/ol/bQTYA3IEyX/35QAAb/b0fPgPAABIDjF+cft06XED3X0EowAAAAD2Vy75JxHS92V+0J8AAAAAclQ0698CnwM2fj0bAAAAABF9SfQAAAAAdX/M6eb/ZAAOfhweAAAAAGh8sPIAAAAATX9ZCrn/D/6Qf6gEVAPNBMd/buYAAHD2DX1EEAAABQ4vfq79cuhzA75936AAAAAAo1Vm+yAStPdafpKdAAAAANJRZetfAsIDQH6aGwAAAAD8fOXzAAAAAGx/Q+q0/4EAI34fHgAAAABnfI7yAAAAAEp/eAoFAM/9jH+/BI4CUQXGfzjmAABj9gF98hAAABUOFn7U/yHneQOCfWyeAAAAANVSof1pE4v3Nn72mgAAAACTTtDqHAInBCV+YRwAAAAAz3x48wAAAABifwrqhP/cABh+rh4AAAAARHwM8gAAAAA8f0gKOP+C/pJ/PAWSAsIExn+u5gAAcvYafecQAAANDhh+QwGA5aMDKn06nAAAAAAuUFH/7RQV9/V9bpgAAAAANUum6tICYgMgfnYdAAAAAI98lvIAAAAAS3+h6YL+3/8EfvUfAAAAAPF7SvEAAAAAJn9ZCpv+I/6Of4YFagKZBbt/F+cAAG/2L33SEAAAsg0lftAC4uOZA8l8rJkAAAAA40ynAEYXDPZ3fQCWAAAAAL5Houl/A+ID631jHwAAAAAWfJjxAAAAAC9/8ui8/TEA4n1rIQAAAACPeyTwAAAAAAJ/wgo6/qj9gn/kBQUCXwawf8zmAAB39iF9KREAAIsNHn7qAgziQwRWfIOXAAAAAO1JCQFWGer0+HxHkwAAAACLQ9nntwOYBI99xyEAAAAAdXvE8AAAAAAWf8vnEv2/AKZ9+yIAAAAAIHsg7wAAAADhflULyf13/XN/+gV8AbYGrH+z5gAA2fYjfQ8RAADRDDV+tQIn4HkF0ns2lQAAAACPRo4A+RqN84B8KpEAAAAABECY5kwDzARQfesiAAAAACR7mvAAAAAAEX+z5gv7zABffVMkAAAAALx6mO4AAAAAz35HDJj9YP1bf9QF2ADKBq5/AuYAAFv3CH3dEQAAaAwjfrwAxd77B1l7bpMAAAAAy0O//sAb3vElfMuPAAAAAJU9rOVXAvcEI322IgAAAAAzeyLxAAAAACF/nOUQ+gsBGn2gJAAAAAClesruAAAAANV+gw1A/t39QH9oBcUAEga8f5TlAAAy9+586REAAKYNAH69+5nczQxDeu2SAAAAAPlCF/tlGsvvGHwrjwAAAABuPPPkbwFVBAZ9UCEAAAAAlnsL8gAAAAA8f/XkEvmVAOp8fCMAAAAA+3qY7wAAAADxfuUON/8+/h1/3AQeAUwFyn+O5QAAzPblfEARAACuDvp9UfI/2zATUng3kwAAAABxQ0/1UheG7OF76Y4AAAAA8juO5NsAzwP1fIIeAAAAAE98vfMAAAAAaH+Y5LP4VwDQfH4hAAAAAIl7ufAAAAAAFX8QEW8AL/7Xfl4EFgK3BNF/z+QAAEj2snyvDwAA2w8Kfk/i0dxiGbR0BpYAAAAAyEdF69gSMOdnelKPAAAAALc8ueJKALMDjHxoHAAAAADOfIn1AAAAAJF/EuML+H8AbnyvHwAAAAADfPfxAAAAADl/YBLQASP+pX6wBDYDyQTIfyLlAABR9bB8nw0AAFYQN36qzjTfkRsQbq2dAAAAAPNRsN3ZDTbgVnZ6kQAAAACOQOLg8f9nAxx8chsAAAAABX309gAAAACtf7zhnvdqABV8ux4AAAAAQXzO8gAAAABQf18U7QIX/lF+hQQlBFgExn8I5QAATvWqfJAMAACdEEp+Gryl4P4ZkmSqrAAAAAAmYVzKPgVY3hxvLJsAAAAA2U4R3tX/BANhexUbAAAAABl9RvgAAAAAw38a39b2SABbe8oeAAAAAD18bfMAAAAAYH9LFrwDef76fTYEMgStA85/TuQAAKX1iXzEDAAAThBPfnmt+eE8FORal8EAAAAAwG8RuAUB1OAsZaGuAAAAAM1iatun/2QConqkGgAAAAAxfaL5AAAAANZ/Rtwb9/P/lnpiHwAAAAAXfLDzAAAAAGd/DBfPAyn/2H12BJACywTOf7zjAAB89E58Mg0AALYPV36Nor/n6wiPU0LYAAAAAKt5BKphAc/mZVs3wgAAAAAYcIPaeP+uAV96GhoAAAAATn1E+gAAAADef6XaC/dA/xh6SyAAAAAA23u68wAAAABof50XmwOU/799iAQfAogFx38+4wAAefMYfNIMAAAnD3N+NJ0I7CMA5E7U5gAAAAB/ffahu/358alVNNEAAAAAI3cM2l3/PQE7eqEZAAAAAGh90voAAAAA5H/n2ef20/7aeXcgAAAAANB7+fMAAAAAbn9fF3wDJwDMfYYEWwJYBch/EuQAABnzPnwbDAAAbg98foKeW+diCL9OoOMAAAAA0HxIoRj9P/Q8VTTXAAAAAFJ5+Nq3/r0Ag3rqGAAAAACMfQn7AAAAAOZ/idoS90P+DXpSIAAAAADZe9HzAAAAAGp/PRXnAgkAMH7MBSQDxQS9fx/lAABt84J8EwwAAJAQWH6HodHjqA17UOTcAAAAABZ7c6SY/qTwHVg21AAAAABGeJXdGP8BAUZ7oRgAAAAAm335+gAAAADmf0PdcPd+/uN66B8AAAAA9XuY8wAAAABlfzQUGQMTAFt+YQbwAuoEtX+/5QAAaPOkfG8LAABBEVB+bqSV4pUPAVOo1QAAAADKeDaoUwAa7mlbIc4AAAAA4nWw3nb/FwGUe/YYAAAAAIp9y/oAAAAA5H+43lj3lf5IewMgAAAAAO577PIAAAAAVH/0FW8Cr/8TfsoEJAMWBcR/WeQAAKTzXHwRDAAALxFDfomnhuJYEfRVxM4AAAAAJnZ8q54BJu0/Xm/IAAAAAE5z49xh/7oBEnvhGQAAAABafdv5AAAAANl/Ct2z907/2XpsIAAAAADSe9DyAAAAAFF/3xXlAcn/GX5ZBLkCmATQfwrkAADg81B8bQwAAIIRL34XrN3jSRHXWorHAAAAAN9y86/UArHtJGJ7wQAAAACxb8DcSP/GAQh7DxsAAAAAGn3m+AAAAADNfwTdovdb/9Z6KyEAAAAAoHtu8wAAAABhf7UUIQHF/05+6QSbA9IEw3+P5AAAdfNkfIkLAABzEUZ+nrA65PQQ/F4+wQAAAACOb0y19APi7BZmt7oAAAAAn2vY3V3/BAJWexwcAAAAAN98yPcAAAAAu39J3j/4ev87e3whAAAAAIp7UvMAAAAAXn+zE0ABRP93fvwEbgMbBcB/gOQAAM/zaXwiDAAAMBFBfky3aOR+ESZkqLkAAAAA72qLuxkFKe1gama0AAAAAEhnI99I/6kCrXuqHAAAAAC/fNT2AAAAAKt/gd9E+AAAkHvJIQAAAAB1e+ryAAAAAFN/FBMwATv/j36jBOIC3QTJf5nkAABu9H58bAwAACIRPH4Zv7rkdRJKaS+zAAAAAGJm6cL8BwPtk26lrQAAAAD8YTbgdP/BAvR75RwAAAAAsXxO9gAAAAChf6bg3fgRAOR7piEAAAAAfnuI8gAAAABJf7oRkQFG/8B+4QRGAhsFyH+u5AAAtPSJfBgNAAANES5+T8gl5UYSkm7RrAAAAABIYb/Kewo27DhyMKkAAAAAD14f4mr/pwJufB8dAAAAAKR8fPUAAAAAkH+d4gX55P9ifIwhAAAAAIV7/fEAAAAAOn9aERUC1v7LfkoEdgHVBNN/pOQAAH31mHxpDQAAfhEWfqnRH+WBEsRy7acAAAAA4Fzd0vcMCu2NdWilAAAAAGtapeJx/y4Di3ypHQAAAACDfOf0AAAAAIR/euNI+VsAmXxrIQAAAACOe5HxAAAAAC5/hQ9/AFf+Cn98BE4CBQXMf63lAAA19uB8Ug0AADwRIX7w29LlUBG7doekAAAAAIhZg9tgD/ntYHj8ogAAAADtVxflUQD1AxN9Lh4AAAAAY3zN8wAAAABqf8/lBPv8AC99+SAAAAAArXtd8QAAAAAofzEOSADL/TB/3gRpAlYFxX9+5QAAhfbdfEAOAADPEBZ+keSu5Z8POHl6ogAAAABjV8LjbRLI7kR6bqEAAAAAQVao5lYAwARffYEeAAAAAE98CPMAAAAAVn9v51L8wAGNfb0gAAAAAL17MvEAAAAAI39GDZD/N/5Lf4wE/gL+BMh/OuYAAIn2BH1UDgAAlhAbfgDtxuXtDCh7JaIAAAAACFdj7PoT+O/de86gAAAAAI9VZujAABoEu31cHgAAAABYfBzyAAAAAD5/regy/AABy328IAAAAAC9e9bwAAAAABh/2Qx0/+H9VX+OBMUCqAXDf5DlAABU9t18Qg8AALsQ+n1M85vm9AlpfC6iAAAAABFXZvENFS3xh3zNoQAAAACoVgjp0wBkBNd9Xx4AAAAAV3zK8QAAAAA0fyvpjPxFAeR9pSAAAAAAw3u68AAAAAAVf4UMfPzR/VF/PgRRBTQFtn+x5QAAzvbtfPkPAABREPF9M/mm54QHQH2TogAAAAB+V/r1+BXo8gN9GKMAAAAAC1gD6r4CrQT6fSMeAAAAAGZ8JfEAAAAAIn8r6U//kQHufXsgAAAAAM57c/AAAAAADH+jC2T7C/5ef20E+wUEBa5/3+UAAMb29nxAEAAANhDsfYD96+jYBMh9t6MAAAAAsVjC+XkWK/RMfWmkAAAAAGlZ9uttA1QETH4nHQAAAACifOzwAAAAABt/p+owADgBM35wHwAAAAATfBPwAAAAAAB/lgsa/UL+bX89BB8EKgXBf7nlAACP9up8OxAAABAQ8X28AEPqzwIafo6kAAAAAI9Zw/yRFvT0d30hpQAAAAAlWn/sVALWA2x+DhwAAAAA4nyf8QAAAAAwf43rcP+1AFl+SB4AAAAAXXxi8AAAAAAKf0QLhf3C/XV/6wNvA5sFxH/H5QAA4PbzfJ4QAAC/D+99+AO06zYBT37zpAAAAAD2WWb/RBe19XF9kKUAAAAAlFpG7ToCXASGfiQbAAAAABZ9D/IAAAAAPH9F7K7/NQF2fnMdAAAAAJB8pPAAAAAAEn8="}}};var Jr=sa.bones.length;function id(i,e){let t=atob(i),n=new Uint8Array(t.length);for(let o=0;o<t.length;o++)n[o]=t.charCodeAt(o);let s=new Int16Array(n.buffer),r=new Float32Array(s.length);for(let o=0;o<s.length;o++)r[o]=s[o]/e;return r}var pn={};for(let[i,e]of Object.entries(sa.clips))pn[i]={name:i,n:e.n,loop:e.loop,speed:e.speed,ev:e.ev,dur:e.n/sa.fps,p:id(e.p,1e3),q:id(e.q,32767)};var sd=new vn,rd=new vn;function ph(){return{q:Array.from({length:Jr},()=>new vn),p:new D(0,3.3,0)}}function Pi(i,e,t){let n=e*sa.fps,s,r,o;i.loop?(n=(n%i.n+i.n)%i.n,s=Math.floor(n),r=(s+1)%i.n,o=n-s):(n=Math.max(0,Math.min(i.n-1,n)),s=Math.floor(n),r=Math.min(i.n-1,s+1),o=n-s);for(let A=0;A<Jr;A++)sd.fromArray(i.q,(s*Jr+A)*4),rd.fromArray(i.q,(r*Jr+A)*4),t.q[A].slerpQuaternions(sd,rd,o);let a=i.p;return t.p.set(a[s*3]+(a[r*3]-a[s*3])*o,a[s*3+1]+(a[r*3+1]-a[s*3+1])*o,a[s*3+2]+(a[r*3+2]-a[s*3+2])*o),t}function od(i,e,t){if(t<=0)return i;for(let n=0;n<Jr;n++)i.q[n].slerp(e.q[n],Math.min(1,t));return i.p.lerp(e.p,Math.min(1,t)),i}var wv=i=>[i.pelvis,i.spine,i.neck,i.head,i.arms.L.sh,i.arms.L.el,i.arms.R.sh,i.arms.R.el,i.legs.L.hp,i.legs.L.kn,i.legs.L.an,i.legs.R.hp,i.legs.R.kn,i.legs.R.an];function yn(i,e,t,n,s){if(t<=0&&!(n>0)&&!(s>0))return;let r=i._mb||(i._mb=wv(i)),o=s!=null?s:t;for(let a=0;a<Jr;a++){let A=a>=4&&a<=7&&n!=null?n:a===0||a>=8?o:t;A>0&&r[a].quaternion.slerp(e.q[a],Math.min(1,A))}o>0&&i.pelvis.position.lerp(e.p,Math.min(1,o))}var Js={time:{value:0},cheer:{value:0},home:{value:1}},Ml=new Mt,Es=new vn,Cs=new D,Ts=new D,gh=new D(0,1,0),yl=new rt;function ra(i,e,t,n,s,r,o,a){return Es.setFromAxisAngle(new D(1,0,0),s||0),Cs.set(r||1,o||1,a||1),Ts.set(e,t,n),i.applyMatrix4(Ml.compose(Ts,Es,Cs))}var wl=(i,e,t,n,s,r,o)=>ra(new rn(i,e,t),n,s,r,o),ad=i=>(i.deleteAttribute("uv"),i),Sv=i=>Qr(i.map(ad)),ni=(i,e,t)=>new D(i,e,t);function Qn(i,e,t){ad(i);let n=i.attributes.position.count,s=new Float32Array(n*2);for(let r=0;r<n;r++)s[r*2]=e,s[r*2+1]=t;return i.setAttribute("aPart",new pt(s,2)),i}function Ys(i,e,t,n,s,r){let o=new D().subVectors(e,i),a=o.length(),A=new Ai(n,t,a,s,1,!r);return Es.setFromUnitVectors(gh,o.normalize()),Ts.addVectors(i,e).multiplyScalar(.5),Cs.set(1,1,1),A.applyMatrix4(Ml.compose(Ts,Es,Cs))}var bv=(i,e)=>new Lo(i.map(([t,n])=>new vt(t,n)),e);function mh(i,e,t,n,s,r){let o=wl(i,e,t,n,s,r),a=Array.from(o.index.array);return o.clearGroups(),o.setIndex([...a.slice(0,18),...a.slice(24,30)]),o}function Ev(i){let e=[];if(i===2)return e.push(Qn(mh(.85,1.4,.55,0,2.3,-.05),0,0),Qn(new $n(.31,5,3).translate(0,3.3,0),1,0),Qn(mh(.8,.35,1,0,1.62,.4),3,2),Qn(mh(.7,1.3,.3,0,.9,.95),3,3)),Qr(e);let t=i===0,n=t?7:6,s=t?6:5;e.push(Qn(ra(bv(t?[[.05,0],[.35,.04],[.385,.5],[.45,1.12],[.37,1.32],[.13,1.39]]:[[.05,0],[.36,.05],[.41,.62],[.45,1.12],[.3,1.36]],n),0,1.64,-.06,-.07,1,1,.62),0,0)),e.push(Qn(ra(new $n(.29,n,5),0,3.38,-.02,0,1,1.12,1),1,0)),e.push(Qn(ra(new $n(.305,n,2,0,Math.PI*2,0,Math.PI*.42),0,3.41,-.05,0,1,1.12,1),2,0)),t&&e.push(Qn(Ys(ni(0,2.94,-.08),ni(0,3.2,-.05),.12,.11,6,!1),1,0));for(let r of[1,-1])t?(e.push(Qn(Ys(ni(r*.5,2.9,-.04),ni(r*.54,2.5,-.02),.115,.105,s,!1),0,1)),e.push(Qn(Ys(ni(r*.54,2.52,-.02),ni(r*.56,1.98,0),.1,.09,s,!1),5,1)),e.push(Qn(ra(new $n(.1,5,2),r*.47,1.95,.88,0,.75,.55,1.2),1,1))):e.push(Qn(Ys(ni(r*.52,2.9,-.03),ni(r*.56,1.98,0),.11,.09,s,!1),5,1)),e.push(Qn(Ys(ni(r*.56,1.98,-.06),ni(r*.48,1.96,.8),.085,.07,s,!1),5,1)),e.push(Qn(Ys(ni(r*.21,1.68,-.05),ni(r*.22,1.68,1),.16,.14,s,!1),3,2)),e.push(Qn(Ys(ni(r*.22,1.84,1),ni(r*.22,t?.16:.08,1.04),.125,.1,s,t),3,3)),t&&e.push(Qn(wl(.22,.16,.46,r*.22,.08,1.12),4,3));return Qr(e)}var Cv=()=>Sv([wl(1.5,.22,1.2,0,1.42,-.12),wl(1.5,1.25,.16,0,2.12,-.8)]);function Tv(i){let e=new Os({color:"#ffffff"});return e.onBeforeCompile=t=>{t.uniforms.uTime=Js.time,t.uniforms.uCheer=Js.cheer,t.uniforms.uHome=Js.home,t.uniforms.uSelf={value:i},t.vertexShader=`attribute vec2 aPart;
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
 totalEmissiveRadiance += diffuseColor.rgb * uSelf;`)},e}function Zs(i,e){let t=new Sn,n=e.self||[.72,.62,.48],s=r=>r-Math.floor(r);for(let r of[0,1,2]){let o=i.filter(u=>u.d===r);if(!o.length)continue;let a=Ev(r),A=o.length,l=[0,1,2,3].map(()=>new Float32Array(A*4)),c=new is(a,Tv(n[r]),A);o.forEach((u,h)=>{let f=u.sc||1,p=.93+.16*s(u.ph*5.31),_=.95+.1*s(u.ph*3.17);Es.setFromAxisAngle(gh,u.yaw),Ts.set(u.x,u.y,u.z),Cs.set(f*p,f*_,f*p),c.setMatrixAt(h,Ml.compose(Ts,Es,Cs));let m=(d,v,T)=>{yl.set(v).multiplyScalar(u.k),d[h*4]=yl.r,d[h*4+1]=yl.g,d[h*4+2]=yl.b,d[h*4+3]=T};m(l[0],u.shirt,u.ph),m(l[1],u.skin,u.fan),m(l[2],u.hair,(u.sleeve?1:0)+(u.bald?2:0)),m(l[3],u.pants,u.k)}),l.forEach((u,h)=>a.setAttribute("c"+h,new gs(u,4))),c.frustumCulled=!1,c.castShadow=!!e.shadow&&r===0,c.receiveShadow=!1,t.add(c)}if(e.chairs){let r=e.chairs,o=Cv(),a=new Os({color:e.chairCol||"#1a2030"}),A=new is(o,a,r.length);r.forEach((l,c)=>{Es.setFromAxisAngle(gh,l.yaw),Ts.set(l.x,l.y,l.z),Cs.set(1,1,1),A.setMatrixAt(c,Ml.compose(Ts,Es,Cs))}),A.frustumCulled=!1,t.add(A)}return t}function xh(i,e,t){let n=[],a=[[i-t,e-t,0],[-(i-t),e-t,Math.PI/2],[-(i-t),-(e-t),Math.PI],[i-t,-(e-t),Math.PI*1.5]];for(let[A,l,c]of a)for(let u=0;u<=24;u++){let h=c+Math.PI/2*u/24;n.push([47+A+t*Math.cos(h),25+l+t*Math.sin(h),h])}return n.push(n[0]),n}function Pv(i,e,t){let n=[],s=t;for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[A,l]=i[r],c=Math.hypot(A-o,l-a);if(!(c<1e-6)){for(;s<=c;){let u=s/c,h=o+(A-o)*u,f=a+(l-a)*u,p=-(l-a)/c,_=(A-o)/c;p*(47-h)+_*(25-f)<0&&(p=-p,_=-_),n.push({x:h,z:f,nx:p,nz:_}),s+=e}s-=c}}return n}function Rv(i){let e=Math.abs(i.x-47),t=Math.abs(i.z-25);return e<54&&t>30?e%22<1.7:t<32&&e>52?t%22<1.7:(Math.atan2(i.z-25,i.x-47)*60%24+24)%24<1.7}function vh(i,e,t){let n=[],s=[],r=[],{hw:o,hd:a,rad:A,depth:l,y0:c,y1:u,rows:h,sp:f,occ:p,detail:_,k0:m,k1:d}=i,v=l/h,T=(u-c)/h;for(let w=0;w<h;w++){let E=c+w*T,M=w*v,g=xh(o+M+1.15,a+M+1.15,A+M+1.15),b=w/Math.max(1,h-1),B=m+(d-m)*b,P=p[0]+(p[1]-p[0])*b;for(let U of Pv(g,f,w%2*f*.5)){if(Rv(U))continue;let N=Math.atan2(U.nx,U.nz);i.chairs&&w<i.chairs&&s.push({x:U.x,y:E,z:U.z,yaw:N}),!(e()>P)&&n.push(Ks(U.x,E,U.z,N+(e()-.5)*.3,w<_[0]?0:w<_[1]?1:2,B,e,t))}r.push([o+M,a+M,A+M,E,E+T,v])}return{seats:n,chairs:s,steps:r}}function Ks(i,e,t,n,s,r,o,a){let A=o()<a.awayShare,l=A?a.away[Math.floor(o()*a.away.length)]:o()<.42?a.home[Math.floor(o()*a.home.length)]:a.mix[Math.floor(o()*a.mix.length)];return{x:i,y:e,z:t,yaw:n,d:s,k:r,ph:o(),fan:A?0:1,shirt:l,skin:a.skin[Math.floor(o()*a.skin.length)],hair:a.hair[Math.floor(o()*a.hair.length)],pants:a.pants[Math.floor(o()*a.pants.length)],sleeve:o()<.45,bald:o()<.12}}function _h(i,e){let t=[],n=[];for(let[o,a,A,l,c,u]of i){let h=xh(o,a,A),f=xh(o+u,a+u,A+u),p=Math.min(h.length,f.length),_=t.length/3;for(let m=0;m<p;m++)t.push(h[m][0],l,h[m][1],f[m][0],l,f[m][1],f[m][0],c,f[m][1]);for(let m=0;m<p-1;m++){let d=_+m*3,v=d+3;n.push(d,d+1,v,d+1,v+1,v,d+1,d+2,v+1,d+2,v+2,v+1)}}let s=new sn;s.setAttribute("position",new pt(t,3)),s.setIndex(n),s.computeVertexNormals();let r=new Os({color:e,side:Ln});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.35;`)},new et(s,r)}function Kr(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Dv(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function jr(i,e){let t=new jn(i);return t.colorSpace=cn,e&&(t.wrapS=_r),t.anisotropy=8,t}function Ad(i,e){let[s,r]=Kr(2048,96),o=r.createLinearGradient(0,0,2048,0);o.addColorStop(0,i[0]),o.addColorStop(.5,i[1]),o.addColorStop(1,i[0]),r.fillStyle=o,r.fillRect(0,0,2048,96),r.fillStyle="rgba(0,0,0,0.28)",r.fillRect(0,0,2048,7),r.fillRect(0,89,2048,7),r.font="900 54px Figtree, Arial Black, Arial, sans-serif",r.textBaseline="middle",r.fillStyle="#ffffff";let a=30,A=0;for(;a<2048;){let l=e[A%e.length];r.fillText(l,a,96/2+2),a+=r.measureText(l).width+70,r.fillText("\u2022",a-46,96/2),A++}return jr(s,!0)}function Iv(){let[i,e]=Kr(8,64),t=e.createLinearGradient(0,0,0,64);return t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.5,"rgba(255,255,255,1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,8,64),jr(i,!1)}function wh(i,e,t,n){let s=[],a=[[i-t,e-t,0],[-(i-t),e-t,Math.PI/2],[-(i-t),-(e-t),Math.PI],[i-t,-(e-t),Math.PI*1.5]];for(let[A,l,c]of a)for(let u=0;u<=n;u++){let h=c+Math.PI/2*u/n;s.push([47+A+t*Math.cos(h),25+l+t*Math.sin(h)])}return s.push(s[0]),s}function Bv(i,e,t,n,s,r,o){let a=wh(i,e,t,o),A=wh(i+n,e+n,t+n,o),l=[],c=[],u=[],h=0;for(let p=0;p<a.length;p++)if(p&&(h+=Math.hypot(a[p][0]-a[p-1][0],a[p][1]-a[p-1][1])),l.push(a[p][0],s,a[p][1],A[p][0],r,A[p][1]),c.push(h/90,0,h/90,1),p){let _=2*(p-1);u.push(_,_+1,_+2,_+1,_+3,_+2)}let f=new sn;return f.setAttribute("position",new pt(l,3)),f.setAttribute("uv",new pt(c,2)),f.setIndex(u),f}function Lv(i,e){let[s,r]=Kr(1024,256);r.fillStyle="#0b0f18",r.fillRect(0,0,1024,256);let o=[...i.home,...i.home,...i.mix,...i.mix];for(let a=0;a<18;a++)for(let A=0;A<120;A++){if(e()<.2)continue;let l=(A+a%2*.5)/120*1024,c=256-(a+.5)/18*256;r.fillStyle=o[Math.floor(e()*o.length)],r.fillRect(l-2.5,c-4,5,7),r.fillStyle=i.skin[Math.floor(e()*i.skin.length)],r.fillRect(l-1.6,c-8,3.2,3.5)}return jr(s,!0)}function yh(i,e,t,n,s,r){let o=wh(i,e,t,r),a=[],A=[],l=[],c=0;for(let h=0;h<o.length;h++)if(h&&(c+=Math.hypot(o[h][0]-o[h-1][0],o[h][1]-o[h-1][1])),a.push(o[h][0],n,o[h][1],o[h][0],s,o[h][1]),A.push(c/60,0,c/60,1),h){let f=2*(h-1);l.push(f,f+2,f+1,f+1,f+2,f+3)}let u=new sn;return u.setAttribute("position",new pt(a,3)),u.setAttribute("uv",new pt(A,2)),u.setIndex(l),u}var Ri={tex:{value:null},mat:{value:new Mt},k:{value:0},texel:{value:new vt(1/512,1/512)}};function Nv(i){let e=new en({map:i,roughness:.3,metalness:0,envMapIntensity:.25});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{tRefl:Ri.tex,uReflMat:Ri.mat,uReflK:Ri.k,uReflTexel:Ri.texel}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
  #include <opaque_fragment>`)},e}var Mh=7,Ps=12;function Fv(i){let e=[];for(let a=0;a<Mh;a++){let A=a/(Mh-1),l=9.96-1.3*A,c=.72-.3*Math.pow(A,.75);for(let u=0;u<Ps;u++){let h=(u+a%2*.5)/Ps*Math.PI*2;e.push([i+c*Math.cos(h),l,25+c*Math.sin(h),A,h,c])}}let t=[];for(let a=0;a<Mh-1;a++)for(let A=0;A<Ps;A++){let l=a*Ps+A,c=(a+1)*Ps+A,u=(a+1)*Ps+(A+(a%2?1:Ps-1))%Ps;t.push(l,c,l,u)}let n=new Float32Array(e.length*3),s=new sn;s.setAttribute("position",new pt(n,3)),s.setIndex(t);let r=new Rr(s,new Fs({color:"#eeeeee",transparent:!0,opacity:.72}));r.frustumCulled=!1;let o={obj:r,base:e,rcx:i};return Sh(o,0,0,0,0),o}function Sh(i,e,t,n,s){let r=i.obj.geometry.attributes.position,o=i.base;for(let a=0;a<o.length;a++){let[A,l,c,u,h,f]=o[a],p=Math.pow(u,1.7),_=f*(1+n*Math.sin(Math.PI*Math.min(1,u*1.3)));r.setXYZ(a,i.rcx+_*Math.cos(h)+e*p,l-s*p,25+_*Math.sin(h)+t*p)}r.needsUpdate=!0}var Zr=(()=>{let i=document.createElement("canvas");i.width=256,i.height=128;let e=new jn(i);return e.colorSpace=cn,e.userData.shared=!0,{c:i,t:e,key:""}})();function bh(i){if(!i)return;let e=i.s>=60||i.s===Math.floor(i.s)&&!i.bz?Math.floor(i.s/60)+":"+String(Math.floor(i.s%60)).padStart(2,"0"):i.s.toFixed(1);if(e===Zr.key)return;Zr.key=e;let t=Zr.c.getContext("2d");t.fillStyle="#070707",t.fillRect(0,0,256,128),t.font="900 86px 'Courier New', monospace",t.textAlign="center",t.textBaseline="middle",t.fillStyle="rgba(255,40,30,0.16)",t.fillText("8:88",128,66),t.fillStyle="#ff3324",t.shadowColor="#ff2a1a",t.shadowBlur=14,t.fillText(e,128,66),Zr.t.needsUpdate=!0}function ld(i,e){let t=new Sn,n=i?-1:1,s=47+n*43,r=new en({color:"#dfe9f5",transparent:!0,opacity:.16,roughness:.05,metalness:.1,envMapIntensity:1.4,depthWrite:!1}),o=new en({color:"#f5f7fa",roughness:.4}),a=new et(new rn(.12,3.5,6),r);a.position.set(s+n*.06,11.25,25),t.add(a);let A=(M,g,b,B)=>{let P=new et(new rn(.14,b,B),o);P.position.set(s+n*.02,M,g),t.add(P)};A(13-.08,25,.16,6),A(9.5+.08,25,.16,6),A(11.25,22.08,3.5,.16),A(11.25,27.92,3.5,.16),A(11.5,25,.12,2.1),A(10.75,23.98,1.5,.12),A(10.75,26.02,1.5,.12),A(10.02,25,.12,2.1);let l=new en({color:"#ff5a12",roughness:.35,metalness:.45}),c=new et(new Ir(.76,.05,12,48),l);c.rotation.x=Math.PI/2,c.position.set(47+n*41.75,10,25),c.castShadow=!0,t.add(c);let u=new et(new Ir(.73,.022,8,48),l);u.rotation.x=Math.PI/2,u.position.set(47+n*41.75,9.95,25),t.add(u);let h=new et(new rn(.55,.12,.35),l);h.position.set(s-n*.3,10,25),t.add(h);let f=Fv(47+n*41.75);t.add(f.obj);let p=new mn({color:"#ff2216",toneMapped:!1}),_=new Sn;for(let[M,g,b,B]of[[13,25,.1,6.06],[9.5,25,.1,6.06],[11.25,21.98,3.6,.1],[11.25,28.02,3.6,.1]]){let P=new et(new rn(.16,b,B),p);P.position.set(s+n*.03,M,g),_.add(P)}_.visible=!1,t.add(_);let m=new et(new rn(.7,1.15,2.3),[new mn({map:Zr.t,toneMapped:!1}),new mn({map:Zr.t,toneMapped:!1}),o,o,o,o]);m.position.set(s+n*.3,13.62,25),m.scale.x=1,t.add(m);let d=new en({color:e,roughness:.7}),v=new et(new rn(4.2,3.2,5.2),d);v.position.set(47+n*53.2,1.6,25),v.castShadow=!0,v.receiveShadow=!0,t.add(v);let T=new en({color:"#2a2f38",roughness:.5,metalness:.6}),w=new et(new rn(1,9.5,1.2),d);w.position.set(47+n*52.6,7.8,25),w.castShadow=!0,t.add(w);let E=new et(new rn(9.6,.5,.7),T);return E.position.set(47+n*48,12,25),E.rotation.z=n*.12,E.castShadow=!0,t.add(E),{g:t,net:f,rim:c,led:_}}function cd(i,e,t,n,s,r,o){let a="Figtree, Arial Black, Arial, sans-serif",A=s.q<=4?s.q+". KWARTA":s.q===5?"DOGRYWKA":s.q-4+". DOGR.",l=s.s>=60||s.s===Math.floor(s.s)&&!s.bz?Math.floor(s.s/60)+":"+String(Math.floor(s.s%60)).padStart(2,"0"):"0:"+(s.s<10?"0":"")+s.s.toFixed(1).replace(".",",");i.fillStyle="#05070d",i.fillRect(0,0,e,t);let c=(u,h,f)=>{let p=i.createLinearGradient(h,0,f,0);p.addColorStop(0,u),p.addColorStop(1,"rgba(5,7,13,0)"),i.fillStyle=p,i.fillRect(Math.min(h,f),0,Math.abs(f-h),t)};if(i.textAlign="center",i.textBaseline="middle",o){i.globalAlpha=.7,c(n.vc,0,e*.5),c(n.hc,e,e*.5),i.globalAlpha=1;let u=t*.42;r.a&&i.drawImage(r.a,e*.05,t*.1,u,u),r.h&&i.drawImage(r.h,e*.95-u,t*.1,u,u),i.fillStyle="#ffffff",i.font="900 "+Math.round(t*.4)+"px "+a,i.fillText(String(s.sa),e*.37,t*.36),i.fillText(String(s.sh),e*.63,t*.36),i.font="800 "+Math.round(t*.1)+"px "+a,i.fillText(n.away,e*.05+u/2,t*.62),i.fillText(n.home,e*.95-u/2,t*.62),i.fillStyle="#fbbf24",i.font="900 "+Math.round(t*.085)+"px "+a,i.fillText(A,e*.5,t*.6),i.fillStyle="#ffffff",i.font="800 "+Math.round(t*.11)+"px "+a,i.fillText(l,e*.5,t*.71),i.fillStyle="#0b0d12",i.fillRect(0,t*.82,e,t*.18),i.fillStyle=n.hc,i.fillRect(0,t*.82,e,t*.014),i.fillStyle="#e6e9ef",i.font="800 "+Math.round(t*.075)+"px "+a,i.fillText("MORNINGBALL  \xB7  "+(n.name||"").toUpperCase()+"  \xB7  "+n.n+" "+(n.aw||"AST").toUpperCase(),e*.5,t*.915)}else{i.globalAlpha=.65,c(n.vc,0,e),i.globalAlpha=1;let u=i.createLinearGradient(0,t*.42,0,t*.84);u.addColorStop(0,"rgba(5,7,13,0)"),u.addColorStop(1,n.hc),i.globalAlpha=.75,i.fillStyle=u,i.fillRect(0,t*.42,e,t*.42),i.globalAlpha=1;let h=t*.3;for(let[f,p,_,m]of[[r.a,n.away,s.sa,.22],[r.h,n.home,s.sh,.6]])f&&i.drawImage(f,e*.06,t*m-h/2,h,h),i.fillStyle="#ffffff",i.font="800 "+Math.round(t*.1)+"px "+a,i.textAlign="left",i.fillText(p,e*.08+h,t*m),i.textAlign="right",i.font="900 "+Math.round(t*.27)+"px "+a,i.fillText(String(_),e*.95,t*m+t*.01);i.textAlign="center",i.fillStyle="#0b0d12",i.fillRect(0,t*.84,e,t*.16),i.fillStyle="#fbbf24",i.font="900 "+Math.round(t*.085)+"px "+a,i.fillText(A+"  "+l,e*.5,t*.92)}}function Uv(i,e){let t=new Sn,n=44,s=16,r=30,o=19,a={},[A,l]=Kr(1024,512),[c,u]=Kr(640,512),h=jr(A),f=jr(c),p=new mn({map:h,toneMapped:!1}),_=new mn({map:f,toneMapped:!1}),m=new en({color:"#0b0d13",roughness:.55,metalness:.4}),d=new et(new rn(r,s,o),[_,_,m,m,p,p]);d.position.set(47,n+s/2,25),t.add(d);for(let[O,X,Q]of[[n+s+1,2,1],[n-1,2,1],[n-3.6,2.4,.62]]){let H=new et(new rn(r*Q+.4,X,o*Q+.4),[e,e,m,m,e,e]);H.position.set(47,O,25),t.add(H)}let v=new et(new rn(r*.75,6,o*.75),m);v.position.set(47,n+s+5,25),t.add(v);let[T,w]=Kr(256,256);w.shadowColor="#ffffff",w.shadowBlur=34,w.fillStyle="#ffffff",w.fillRect(40,40,176,176),w.globalCompositeOperation="destination-out",w.shadowBlur=0,w.fillRect(40,40,176,176);let E=new mn({map:jr(T),color:new rt(i.hc||"#ffffff").lerp(new rt("#ffffff"),.55).multiplyScalar(.9),transparent:!0,blending:zr,depthWrite:!1,toneMapped:!1,side:Ln}),M=256/176;for(let[O,X,Q]of[[r,0,1],[r,0,-1],[o,1,0],[o,-1,0]]){let H=new et(new bn(O*M,s*M),E);H.position.set(47+X*(o/2*0+(X?r/2:0)+.15),n+s/2,25+Q*((Q?o/2:0)+.15)),H.rotation.y=X?Math.PI/2:0,t.add(H)}let g=[];for(let[O,X]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.push(47+O*r*.33,n+s+8,25+X*o*.33,47+O*r*.45,118,25+X*o*.45);let b=new sn;b.setAttribute("position",new pt(g,3)),t.add(new Rr(b,new Fs({color:"#2a303b"})));let B=null,P=!1,U="";function N(){if(!B)return;let O=B,X=O.a-(!P&&i.side==="a"&&O.p||0),Q=O.h-(!P&&i.side==="h"&&O.p||0),H=[X,Q,O.q,O.s,!!a.a,!!a.h].join(":");if(H===U)return;U=H;let he=Object.assign({},O,{sa:X,sh:Q});cd(l,1024,512,i,he,a,!0),cd(u,640,512,i,he,a,!1),h.needsUpdate=!0,f.needsUpdate=!0}function F(O,X){O&&(B=O),P=!!X,N()}for(let O of["a","h"]){let X=i["l"+O];if(!X)continue;let Q=new Image;Q.onload=()=>{a[O]=Q,N()},Q.src=X}return{g:t,update:F}}function hd(i,e,t){let n=new Sn,s=[i.hc,i.hc2],r=(i.arena||"MB").split("").reduce((J,ae)=>J*31+ae.charCodeAt(0)>>>0,7);e.colorSpace=cn,e.anisotropy=Math.min(8,t||8);let o=new et(new bn(106,60.8),Nv(e));o.rotation.x=-Math.PI/2,o.position.set(47,0,24),o.receiveShadow=!0,o.layers.set(1),n.add(o);let a=new et(new bn(320,260),new en({color:"#0b0e14",roughness:.9}));a.rotation.x=-Math.PI/2,a.position.set(47,-.02,25),a.receiveShadow=!0,a.layers.set(1),n.add(a);let A=Dv(r^625341585),l={home:[s[0],s[1],s[0]],away:[i.vc,i.vc2],awayShare:.08,mix:["#f2f2f2","#f2f2f2","#16181d","#16181d","#2b2f38","#8f949e","#b8322f","#2f6fd6","#3f7d4e","#d9a441"],skin:["#f1c7a5","#e0b08a","#c68f66","#a8714c","#7f5036","#5a3825","#3f271a"],hair:["#14110f","#14110f","#2a1d14","#4a3222","#8a6a3a","#c9b48a","#6b6b6b"],pants:["#1d2129","#2a3446","#3b4e72","#5a5f69","#c2b59b","#1d2129"]},c=vh({hw:70,hd:48,rad:16,depth:52,y0:.6,y1:27,rows:18,sp:2.5,occ:[.9,.72],detail:[7,13],k0:1,k1:.72,chairs:18},A,l),u=vh({hw:126,hd:104,rad:72,depth:50,y0:35,y1:74,rows:16,sp:3.2,occ:[.6,.45],detail:[0,0],k0:.55,k1:.14},A,l),h=[_h(c.steps,"#121722"),Zs(c.seats,{chairs:c.chairs,chairCol:"#161c2a"}),_h(u.steps,"#0b0e15"),Zs(u.seats,{})];for(let J of h)J.traverse(ae=>ae.layers.set(1)),n.add(J);let f=new et(Bv(70,48,16,52,.6,27,10),new mn({map:Lv(l,A),color:new rt(.55,.55,.6),side:Ln}));f.layers.set(2),n.add(f);let p=[],_=[];for(let[J,ae]of[[57.4,0],[60.4,1.4]])for(let be=1.2;be<=93;be+=2.3)A()>.1&&p.push(Ks(be,ae,J,Math.PI,0,1,A,l)),_.push({x:be,y:ae,z:J,yaw:Math.PI});for(let J of[-1,1])for(let ae=3;ae<=47;ae+=2.3){if(Math.abs(ae-25)<4.5)continue;let be=47+J*58,de=J>0?-Math.PI/2:Math.PI/2;A()>.18&&p.push(Ks(be,0,ae,de,0,1,A,l)),_.push({x:be,y:0,z:ae,yaw:de})}n.add(Zs(p,{chairs:_,chairCol:"#10141d",shadow:!0}));let m=[],d=[];for(let J of[-1,1])for(let ae of[9.6,12.4,15.2,34.8,37.6,40.4]){if(A()<.2)continue;let be=47+J*(49.4+A()*.8),de=(J>0?-Math.PI/2:Math.PI/2)+(A()-.5)*.6,Ce=Ks(be,-1.05,ae,de,0,.9,A,l);m.push(Object.assign(Ce,{shirt:A()<.7?"#15171c":"#3a3f4a",pants:"#15171c",sleeve:!0,fan:2})),d.push(new Mt().compose(new D(be,-1.05,ae),new vn().setFromAxisAngle(new D(0,1,0),de),new D(1,1,1)))}n.add(Zs(m,{}));let v=new rn(.42,.34,.3).translate(.05,3.32,.42),T=new Ai(.11,.13,.62,10).rotateX(Math.PI/2).translate(.05,3.3,.86),w=new is(v,new en({color:"#0c0d10",roughness:.45,metalness:.3}),d.length),E=new is(T,new en({color:"#16181d",roughness:.3,metalness:.5}),d.length);d.forEach((J,ae)=>{w.setMatrixAt(ae,J),E.setMatrixAt(ae,J)}),n.add(w,E);let M=new et(new rn(96,1.4,3.2),new en({color:"#0e121a",roughness:.8}));M.position.set(47,.7,61.2),n.add(M);let g=new et(yh(121.5,99.5,67.5,26.5,35.2,10),new mn({color:"#05070b",side:Ln}));n.add(g);let b=["MORNINGBALL",(i.arena||"").toUpperCase(),(i.city||"").toUpperCase()].filter(Boolean),B=Ad(s,b),P=new mn({map:B,toneMapped:!1,side:Ln}),U=Iv(),N=new mn({map:U,color:new rt(s[0]).lerp(new rt("#ffffff"),.3),transparent:!0,opacity:.8,blending:zr,depthWrite:!1,toneMapped:!1,side:Ln}),F=[];for(let[J,ae,be]of[[28.2,31.6,0],[76.5,79,0]]){let de=J<40?122:176,Ce=J<40?100:154,lt=J<40?68:122,Oe=new et(yh(de-be,Ce-be,lt-be,J,ae,10),P.clone());Oe.material.map=B.clone(),n.add(Oe),F.push(Oe);let Ge=new et(yh(de-.6,Ce-.6,lt-.6,J-3.2,ae+3.2,10),N);n.add(Ge)}let O=Ad(s,i.ledw||["MORNINGBALL",(i.short||"").toUpperCase(),"ASYSTY",(i.arena||"").toUpperCase()].filter(Boolean)),X=new mn({map:O,toneMapped:!1}),Q=new et(new rn(30,2.6,2.4),new en({color:"#10141c",roughness:.6}));Q.position.set(47,1.3,-11.6),n.add(Q);let H=new et(new bn(30,2.2),X);H.position.set(47,1.35,-10.38),n.add(H),F.push(H);for(let[J,ae]of[[-2,30.5],[63.5,96]]){let be=ae-J,de=new et(new bn(be,2),new mn({map:O.clone(),toneMapped:!1}));de.material.map.repeat.set(be/30,1),de.position.set((J+ae)/2,1.05,-10),n.add(de),F.push(de);let Ce=new et(new rn(be,2.1,.4),new en({color:"#0c0f15",roughness:.7}));Ce.position.set((J+ae)/2,1.05,-10.25),n.add(Ce)}let he=[];for(let[J,ae,be]of[[96,74,104],[132,108,112],[60,42,98]])for(let de=0;de<140;de++){let Ce=de/140*Math.PI*2;he.push(47+J*Math.cos(Ce),be+2*Math.sin(Ce*3),25+ae*Math.sin(Ce))}let z=new sn;z.setAttribute("position",new pt(he,3)),n.add(new Ro(z,new Dr({color:"#fff6e0",size:3.2,sizeAttenuation:!1,toneMapped:!1})));let W=[ld(!1,i.hc),ld(!0,i.hc)];W.forEach(J=>n.add(J.g));let se=new mn({map:B.clone(),toneMapped:!1});F.push({material:se});let te=Uv(i,se);n.add(te.g);let Re=(J,ae,be,de)=>{let Ce=[],lt=[];for(let Oe=0;Oe<12;Oe++){let Ge=J+Oe*1.72,nt=-5.4;if(lt.push({x:Ge,y:0,z:nt,yaw:0}),A()<.14)continue;let it=Ks(Ge,0,nt,(A()-.5)*.4,0,1,A,l);Ce.push(Object.assign(it,{shirt:A()<.7?ae:be,pants:A()<.6?ae:"#16181d",sleeve:!0,fan:de,sc:1.16,bald:A()<.25}))}return Zs(Ce,{chairs:lt,chairCol:ae,shadow:!0})};n.add(Re(12.2,i.hc,i.hc2,1),Re(62.8,i.vc,i.vc2,0));let G=[];for(let J=0;J<6;J++){let ae=Ks(35+J*4.8,0,-13.7,0,0,1,A,l);G.push(Object.assign(ae,{shirt:J%3===1?"#7a7f89":"#1b1e25",pants:"#1b1e25",sleeve:!0,fan:2}))}return n.add(Zs(G,{})),{grp:n,leds:F,baskets:W,floor:o,jumbo:te}}function ud(i,e){for(let t of i.leds)t.material.map&&(t.material.map.offset.x=e*.02%1)}var Ov=9.1,fd=1,zv=.9,dd=4,Eh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function kv(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#e07a2e"),t.addColorStop(1,"#c45f1c"),e.fillStyle=t,e.fillRect(0,0,256,128);for(let s=0;s<2600;s++)e.fillStyle=Math.random()<.5?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.05)",e.fillRect(Math.random()*256,Math.random()*128,1.5,1.5);e.strokeStyle="#1c120c",e.lineWidth=3.2,e.beginPath(),e.moveTo(0,64),e.lineTo(256,64),e.stroke(),e.beginPath(),e.moveTo(64,0),e.lineTo(64,128),e.moveTo(192,0),e.lineTo(192,128),e.stroke(),e.beginPath(),e.ellipse(0,64,40,64,0,-Math.PI/2,Math.PI/2),e.stroke(),e.beginPath(),e.ellipse(256,64,40,64,0,Math.PI/2,Math.PI*1.5),e.stroke(),e.beginPath(),e.ellipse(128,64,40,64,0,0,Math.PI*2),e.stroke();let n=new jn(i);return n.colorSpace=cn,n}function Hv(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new jn(i)}var oa=null;function Gv(i,e){let t=new Er,n=(a,A,l)=>new mn({color:new rt(a).multiplyScalar(A),side:l||0});t.add(new et(new $n(400,32,16),n("#04060b",1,Bn)));let s=new et(new Us(70,32),n("#6b4524",.55));s.rotation.x=-Math.PI/2,s.position.y=-7,t.add(s);let r=(a,A,l,c,u)=>{let h=new et(new Ai(a,a,l-A,48,1,!0),n(c,u,Bn));h.position.y=(A+l)/2,t.add(h)};r(95,-7,16,"#1a2233",.3),r(115,21,25,e.hc||"#1d428a",2.2),r(165,69,72,e.hc||"#1d428a",1.4);for(let a=0;a<18;a++){let A=a/18*Math.PI*2,l=new et(new rn(7,1,7),n("#fff3df",14));l.position.set(72*Math.cos(A),92,56*Math.sin(A)),t.add(l)}(!oa||oa._r!==i)&&(oa=new Vr(i),oa._r=i);let o=oa.fromScene(t,.02,.1,1e3).texture;return t.traverse(a=>{a.geometry&&a.geometry.dispose(),a.material&&a.material.dispose()}),o}function Vv(i){i.root.updateMatrixWorld(!0);let e=i.root.matrixWorld.clone().invert(),t=new Map;i.root.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(let o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&r.deleteAttribute(o);r.attributes.uv||r.setAttribute("uv",new pt(new Float32Array(r.attributes.position.count*2),2)),r.applyMatrix4(e.clone().multiply(s.matrixWorld)),t.has(s.material)||t.set(s.material,[]),t.get(s.material).push(r)});let n=new Sn;n.position.copy(i.root.position),n.rotation.copy(i.root.rotation);for(let[s,r]of t){let o=Qr(r);if(o){let a=new et(o,s);a.castShadow=!0,n.add(a)}}return n}function Sl(i){let e=parseInt(i.slice(1),16);return(.299*(e>>16)+.587*(e>>8&255)+.114*(e&255))/255}function pd(i,e,t){t=t||{},t=t||{};let n=i.querySelector(".s3w"),s=n.querySelector("canvas"),r=new fl({canvas:s,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.capture});s.addEventListener("webglcontextlost",$=>{$.preventDefault(),u=!1,l&&cancelAnimationFrame(l),l=0,t.onLost&&t.onLost()}),r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),r.toneMapping=Go,r.toneMappingExposure=.95,r.outputColorSpace=cn,r.shadowMap.enabled=!0,r.shadowMap.type=zs;let o=new Hn(48,.8,.5,900);o.layers.enable(1);let a=-.35,A=!1,l=0,c=0,u=typeof IntersectionObserver!="function",h=0,f=t.onCaption||(()=>{}),p=t.onSeg||(()=>{}),_=t.onTick||(()=>{}),m={i:-1,made:null},d={pos:new D,look:new D,init:!1},v={a:ph(),b:ph()},T=1/30,w=t.quality!=null?t.quality:2,E=.5,M=0,g=0,b=0,B=!!e.reel,P=B?e.games:[e],U=Array.isArray(t.floorTex)?t.floorTex:[t.floorTex],N=[];function F($){return N[$]||(N[$]=Q(P[$],U[$]||U[0]),N[$].refl.visible=w>=1,H(N[$])),N[$]}function O($){let L=N[$];if(!L)return;N[$]=null;let pe=new Set,Be=Ne=>{for(let le in Ne){let _e=Ne[le];_e&&_e.isTexture&&!_e.userData.shared&&!pe.has(_e)&&(pe.add(_e),_e.dispose())}};L.scene.traverse(Ne=>{Ne.geometry&&!pe.has(Ne.geometry)&&(pe.add(Ne.geometry),Ne.geometry.dispose());for(let le of[].concat(Ne.material||[]))if(!pe.has(le)){if(pe.add(le),Be(le),le.uniforms)for(let _e of Object.values(le.uniforms))_e&&_e.value&&_e.value.isTexture&&!_e.value.userData.shared&&_e.value.dispose();le.dispose()}Ne.isLight&&Ne.shadow&&Ne.shadow.map&&(Ne.shadow.map.dispose(),Ne.shadow.map=null)}),L.refl.getRenderTarget().dispose(),L.scene.environment&&L.scene.environment.dispose()}function X(){let $=window.devicePixelRatio||1;r.setPixelRatio(w>=2?Math.min(2,$):w===1?Math.min(1.5,$):1),E=w>=2?.5:.36;for(let L of N)L&&(L.refl.visible=w>=1);Ri.k.value=w>=1?.92:0}X();function Q($,L){let pe=new Er;pe.background=new rt("#010204"),pe.fog=new Eo("#010204",120,300),pe.environment=Gv(r,$),pe.add(new Uo("#9aabc9","#3a2614",.34));let Be=new ko("#fff1dc",3.5,0,.64,.32,0);Be.position.set(47,95,30),Be.target.position.set(47,0,25),Be.castShadow=!0,Be.shadow.mapSize.set(2048,2048),Be.shadow.camera.near=40,Be.shadow.camera.far=140,Be.shadow.bias=-4e-4,Be.shadow.normalBias=.02,pe.add(Be,Be.target);let Ne=new Nr("#c9dcff",.35);Ne.position.set(-40,50,-60),pe.add(Ne);let le=new Nr("#fff4e6",.55);le.position.set(47,40,110),le.target.position.set(47,0,25),pe.add(le,le.target),t.logos&&($=Object.assign({},$),$.la||($.la=t.logos.a),$.lh||($.lh=t.logos.h));let _e=hd($,L,r.capabilities.getMaxAnisotropy());pe.add(_e.grp);let we=new ta(new bn(106,60.8),{textureWidth:256,textureHeight:256,clipBias:.002,multisample:0});we.rotation.x=-Math.PI/2,we.position.set(47,0,24),we.renderOrder=-10,we.material.colorWrite=!1,we.material.depthWrite=!1,we.getReflectionCamera(o).layers.set(0),we.getReflectionCamera(o).layers.enable(2),pe.add(we),Ri.tex.value=we.getRenderTarget().texture,Ri.mat.value=we.material.uniforms.textureMatrix.value;let ce=$.c,C=$.jt||(Sl(ce)>.6?"#0b0d12":"#ffffff"),y=$.co,V=Sl(y)>.6?"#0b0d12":"#ffffff",ee=$.ppl||{},K=(x,R)=>{let Z=ee[x]||{};return{sk:Z.sk||R,hr:Z.hr,hs:Z.hs,hb:Z.hb,id:x,sc:Z.ht?Math.min(1.14,Math.max(.92,Z.ht/76.5)):1}},xe=[["#f4f4f4","#f4f4f4"],["#151515","#151515"],["#151515","#f2f2f2"],["#f4f4f4","#151515"],[null,"#f2f2f2"],["#c8102e","#f2f2f2"],["#8f959c","#f2f2f2"],["#f4f4f4","#a8754a"],["#1d428a","#f2f2f2"],["#e8e1cf","#f2f2f2"],[null,"#151515"],["#f4f4f4","#f4f4f4"]],ue=(x,R)=>{if(!$.reel||!x.id)return[Sl(R)<.3?"#ececec":"#141414","#e9e9e9"];let Z=xe[ia("but"+x.id)%xe.length];return[Z[0]||R,Z[1]]},ne={ATL:"Hawks",BOS:"Celtics",BKN:"Nets",CHA:"Hornets",CHI:"Bulls",CLE:"Cavaliers",DAL:"Mavericks",DEN:"Nuggets",DET:"Pistons",GSW:"Warriors",HOU:"Rockets",IND:"Pacers",LAC:"Clippers",LAL:"Lakers",MEM:"Grizzlies",MIA:"Heat",MIL:"Bucks",MIN:"Timberwolves",NOP:"Pelicans",NYK:"Knicks",OKC:"Thunder",ORL:"Magic",PHI:"76ers",PHX:"Suns",POR:"Trail Blazers",SAC:"Kings",SAS:"Spurs",TOR:"Raptors",UTA:"Jazz",WAS:"Wizards"},re=ne[$.t]||"",Te=ne[$.t===$.home?$.away:$.home]||"",Ue=(x,R,Z,ie,Se,Ve)=>{let[je,Qe]=ue(Se,x);return dh({jersey:x,num:R,numFill:Z,numEdge:Sl(Z)>.5?"#0b0d12":"#ffffff",trim:Z,name:ie,team:Ve,skin:Se.sk||"#8a5a3c",hair:$.reel&&Se.hs==="b"?"":Se.hr,hs:$.reel?Se.hs:null,hb:$.reel?Se.hb:null,scale:Se.sc,shoe:je,sole:Qe})},I={pa:Ue(ce,$.j||"",C,$.short,K($.id),re),sc:null,ds:Ue(y,"",V,"",K(null,"#7a4e33"),Te),dp:Ue(y,"",V,"",K(null,"#b07a55"),Te)};for(let x of["pa","ds","dp"])pe.add(I[x].root);let oe={},fe={},Ee={},ye=I.pa,Pe=(x,R,Z,ie)=>{let Se=R[2]||R[1];return x[Se]||(x[Se]=Z?Ue(ce,R[0]||"",C,R[1],K(R[2]),re):Ue(y,R[0]||"",V,R[1],K(R[2],ie),Te),x[Se].root.visible=!1,pe.add(x[Se].root)),x[Se]};$.plays.forEach(x=>{x.pa&&Pe(oe,x.pa,!0),x.tr&&x.tr.o&&Pe(fe,x.tr.o,!1,"#7a4e33"),x.tr&&x.tr.x&&Pe(Ee,x.tr.x,!0)});function Ze(x,R){let Z=x.pa?Pe(oe,x.pa,!0):ye,ie=R.OB&&x.tr.o?Pe(fe,x.tr.o,!1,"#7a4e33"):null,Se=R.XA&&x.tr.x?Pe(Ee,x.tr.x,!0):null;for(let Ve of[oe,fe,Ee])for(let je in Ve){let Qe=Ve[je];Qe.root.visible=Qe===Z||Qe===ie||Qe===Se}ye.root.visible=Z===ye,R.solo&&(Z.root.visible=!1),I.pa=Z,I.ob=ie,I.xa=Se}let ge=[["#c98f66","#2a1c13"],["#6e452d","#121010"],["#e8bc96",""]].map(([x,R])=>{let Z=dh({jersey:"#8f949b",trim:"#202126",pants:"#141519",sock:"#101012",shoe:"#0d0d0f",sole:"#1d1d20",sleeve:!0,skin:x,hair:R,num:""});return pe.add(Z.root),Z}),gt=(()=>{let x=document.createElement("canvas");x.width=x.height=64;let R=x.getContext("2d"),Z=R.createRadialGradient(32,32,1,32,32,31);return Z.addColorStop(0,"rgba(0,0,0,0.8)"),Z.addColorStop(.5,"rgba(0,0,0,0.38)"),Z.addColorStop(1,"rgba(0,0,0,0)"),R.fillStyle=Z,R.fillRect(0,0,64,64),new jn(x)})(),Xe=Array.from({length:16},()=>{let x=new et(new Us(1.2,24),new mn({map:gt,color:"#000000",transparent:!0,depthWrite:!1}));return x.rotation.x=-Math.PI/2,x.renderOrder=1,x.layers.set(1),pe.add(x),x});for(let[x,R,Z]of[[31.6,"#1b1f28","#e0b08a"],[62.4,"#23262e","#7f5036"]]){let ie=$f({jersey:R,num:"",numFill:"#ffffff",numEdge:"#000000",skin:Z,shoe:"#0c0c0e",suit:!0});ie.root.position.set(x,0,-2.4),Nn(ie,Vt.stand,{a:0,ph:0}),pe.add(Vv(ie))}let Ie={},_t={},Jt=(x,R)=>{let Z=(R?"t":"o")+(x[2]||x[1]);if(!_t[Z]){let ie=R?Ue(ce,x[0]||"",C,x[1],K(x[2]),re):Ue(y,x[0]||"",V,x[1],K(x[2],"#7a4e33"),Te);ie.root.visible=!1,pe.add(ie.root),_t[Z]=ie}return _t[Z]};$.plays.forEach(x=>{(x.tm||[]).forEach(R=>Jt(R,!0)),(x.op||[]).forEach(R=>Jt(R,!1))});let gn=[],hi=[];function $r(x){let R=(x.tm||[]).map(ie=>Jt(ie,!0)),Z=(x.op||[]).map(ie=>Jt(ie,!1));for(let ie of[...gn,...hi])!R.includes(ie)&&!Z.includes(ie)&&(ie.root.visible=!1);gn=R,hi=Z;for(let ie of[...gn,...hi])ie.root.visible=!0}let js=(()=>{let x=(R,Z)=>ze(qt-R*Math.cos(Z*Math.PI/180),at+R*Math.sin(Z*Math.PI/180));return{c1:x(22,88),c2:x(22,-88),w1:x(23.8,52),w2:x(23.8,-52),t1:x(24.5,18),t2:x(24.5,-18),d1:x(6,72),d2:x(6,-72),e1:x(15.5,38),e2:x(15.5,-38)}})(),eo={C:["d1","d2","e1","e2","w1","w2"],F:["c1","c2","w1","w2","e1","e2"],G:["w1","w2","t1","t2","c1","c2"]};function $s(x){if(x._xs)return x._xs;let R=x.p.tm||[],Z=x.p.op||[],ie=[],Se=[],Ve=[];for(let $e=-.25;$e<=x.tR+.01;$e+=.2)ie.push(x.PA.at($e),x.SC.at($e));let je=R.map(($e,st)=>st).sort(($e,st)=>"CFG".indexOf(R[$e][3]||"F")-"CFG".indexOf(R[st][3]||"F"));for(let $e of je){let st=eo[R[$e][3]]||eo.F,Ye=null,mt=-1e9;for(let Dt of st){if(Se.includes(Dt))continue;let yt=js[Dt],Wt=99;for(let ft of ie)Wt=Math.min(Wt,Math.hypot(yt.x-ft.x,yt.z-ft.z));for(let ft of Se)Wt=Math.min(Wt,Math.hypot(yt.x-js[ft].x,yt.z-js[ft].z));let Qt=Math.min(Wt,14)-st.indexOf(Dt)*1.2;Qt>mt&&(mt=Qt,Ye=Dt)}Se.push(Ye),Ve[$e]=js[Ye]}let Qe=R.map(($e,st)=>st),Tt=Z.map($e=>{let st=Qe.find(Ye=>(R[Ye][3]||"F")===($e[3]||"F"));return st==null&&(st=Qe[0]),st!=null&&Qe.splice(Qe.indexOf(st),1),st==null?0:st});return x._xs={T:Ve,A:Tt}}function Di(x,R){if(!x.tr)return er(x,R);if(!x._xt){let Z=$s(x),ie=x.p.tm||[],Se=x.p.op||[],Ve=ze(qs,at),je=ft=>ze(94-ft.x,50-ft.z),Qe=x.X,Tt=x.t0-.1,$e=x.dur+.4,st=[[x.PA.at(Tt),5.5],[x.SC.at(Tt),5.5],[As(x,Tt),5],[vi(x,Tt),5],[Qe.G,8]];x.OB&&st.push([x.OB.at(Tt),7]),x.XA&&st.push([x.XA.at(Tt),5.5]);let Ye=vl(Se.map((ft,Ut)=>je(Z.T[Z.A[Ut]]||Z.T[0]||ze(70,25))),st,7),mt=vl(ie.map((ft,Ut)=>{let Pt=Z.A.indexOf(Ut),Un=Pt>=0?Ye[Pt]:je(Z.T[Ut]||ze(70,25));return Me(Un,me(ot(ve(Ve,Un)),3))}),[...st,...Ye.map(ft=>[ft,2.8])],5),Dt=ft=>{let Ut=[x.PA.at(ft),x.SC.at(ft),As(x,ft),vi(x,ft)];return x.OB&&Ut.push(x.OB.at(ft)),x.XA&&Ut.push(x.XA.at(ft)),Ut},yt=mt.length,Wt=[...mt.map((ft,Ut)=>Qe.react+.2+.25*Ut),...Ye.map((ft,Ut)=>Qe.react+.12+.2*Ut)],Qt=Kf(Tt,$e,[...mt,...Ye],ft=>{let Ut=er(x,ft);return[...mt,...Ye].map((Un,Zn)=>ft<Wt[Zn]?Un:(Zn<yt?Ut.T[Zn]:Ut.O[Zn-yt])||Un)},[...mt.map((ft,Ut)=>16+Ut%2),...Ye.map((ft,Ut)=>16.5+Ut%2*.8)],22,Dt,3);x._xt={T:Qt.slice(0,yt),O:Qt.slice(yt)}}return{T:x._xt.T.map(Z=>Z.at(R)),O:x._xt.O.map(Z=>Z.at(R))}}function er(x,R){let Z=$s(x),ie=ze(qt,at),Se=x.PA.at(R),Ve=x.SC.at(R),je=x.p.tm||[],Qe=[Se,Ve,As(x,R),vi(x,R)],Tt=R<x.tC?Se:Ve,$e=Z.T.map((mt,Dt)=>{if(!mt)return null;let yt=ot(ve(mt,ie)),Wt=Jn(yt),Qt=(je[Dt][3]||"F")==="C",ft=Wt.x*(mt.x-x.O.x)+Wt.z*(mt.z-x.O.z)>=0?1:-1,Ut=.5*Math.sin(R*1.2+Dt*2.1)+ft*2.2*Ke((R-x.tD)/.8),Pt=.3*Math.cos(R*1.5+Dt)-(Qt?4.2*Ke((R-x.tR-.15)/.7):0);return Me(mt,Me(me(Wt,Ut),me(yt,Pt)))}),st=(x.p.op||[]).map((mt,Dt)=>{let yt=$e[Z.A[Dt]]||$e[0];if(!yt)return null;let Wt=Math.max(.15,Math.min(.85,tt(ve(yt,Tt))/26));return Me(yt,Me(me(ot(ve(ie,yt)),3),me(ot(ve(Tt,yt)),2.6*Wt)))}),Ye=[...$e,...st];for(let mt=0;mt<2;mt++)for(let Dt=0;Dt<Ye.length;Dt++)if(Ye[Dt])for(let yt of[...Qe,...Ye.filter((Wt,Qt)=>Qt!==Dt&&Wt)]){let Wt=ve(Ye[Dt],yt),Qt=tt(Wt);Qt<3.2&&(Ye[Dt]=Me(yt,me(Qt>.001?me(Wt,1/Qt):ze(0,1),3.2)))}return{T:Ye.slice(0,$e.length),O:Ye.slice($e.length)}}let aa=new en({map:kv(),roughness:.62,metalness:0}),Nt=new et(new $n(.4,28,20),aa);Nt.castShadow=!0,pe.add(Nt);let qi=new et(new Us(.55,24),new mn({map:Hv(),transparent:!0,depthWrite:!1}));qi.rotation.x=-Math.PI/2,pe.add(qi);let to=$.plays.map((x,R)=>x.tr||x.k==="solo"?jf(x,R,$.side):Yf(x,R,$.side)),As=(x,R)=>x.DS?x.DS.at(R):ch(x,R),vi=(x,R)=>x.DPt?x.DPt.at(R):Zf(x,R),xn=(x,R)=>x.left?94-R:R,un=(x,R)=>x.left?50-R:R;function Zt(x,R,Z,ie){if(Math.hypot(R,Z)<1e-4)return;let Ve=Math.atan2(R,Z)-x.yaw;for(;Ve>Math.PI;)Ve-=2*Math.PI;for(;Ve<-Math.PI;)Ve+=2*Math.PI;x.yaw+=Ve*(ie==null?1:ie),x.root.rotation.y=x.yaw}function Ii(x,R,Z,ie){x.root.position.set(xn(R,Z.x),ie||0,un(R,Z.z))}function ls(x,R){let Z=x.at(R-.05),ie=x.at(R+.05),Se=Math.hypot(ie.x-Z.x,ie.z-Z.z)/.1;return{a:Math.min(1,Se/14),v:Se,dx:ie.x-Z.x,dz:ie.z-Z.z}}function bl(x,R,Z){let ie=Z||x;Ie[ie]||(Ie[ie]=Ue(ce,x,C,R,K(Z),re),pe.add(Ie[ie].root));for(let Se in Ie)Ie[Se].root.visible=Se===ie;I.sc=Ie[ie]}let Yi={},S={ds:I.ds,dp:I.dp};function k(x){let R={};for(let[Z,ie]of[["ds",x&&x[0]],["dp",x&&x[1]]]){if(!ie){I[Z]=S[Z],R["g"+Z]=1;continue}let Se=ie[2]||ie[1];Yi[Se]||(Yi[Se]=Ue(y,ie[0]||"",V,ie[1],K(ie[2],Z==="ds"?"#7a4e33":"#b07a55"),Te),pe.add(Yi[Se].root)),I[Z]=Yi[Se],R[Se]=1}for(let Z in Yi)Yi[Z].root.visible=!!R[Z];S.ds.root.visible=!!R.gds,S.dp.root.visible=!!R.gdp}function j(x,R,Z,ie){let Se=x.mo||(x.mo={});if(Z){let je=R>1.6&&!ie?pn.dribble:pn.cross,Qe="dr_"+je.name;return Se[Qe]=(Se[Qe]||0)+T*(je===pn.dribble?Math.min(2.2,R/je.speed):1),Se.drc=je,Se.drt=Se[Qe],Pi(je,Se[Qe],v.a)}if(R<1.2)return null;Se.wk=(Se.wk||0)+T*R/pn.walk.speed,Se.rn=(Se.rn||0)+T*Math.min(1.6,R/pn.run.speed);let Ve=Ke((R-5.5)/1.5);if(Ve<1&&Pi(pn.walk,Se.wk,v.a),Ve>0)if(Pi(pn.run,Se.rn,v.b),Ve<1)od(v.a,v.b,Ve);else return v.b;return v.a}let q=new D,Y=new D,Le=new D,Je=new D(0,-.32,.07),Fe=new vn,ke=new D(1,0,0),At=new D,ct=new D,It=new D,qe=(x,R,Z)=>Z.copy(Je).applyMatrix4(x.arms[R].hd.matrixWorld);function Ct(x,R){return x.root.updateMatrixWorld(!0),qe(x,"L",q),qe(x,"R",Y),R.addVectors(q,Y).multiplyScalar(.5),R.x+=Math.sin(x.yaw)*.12,R.z+=Math.cos(x.yaw)*.12,R}function ln(x,R,Z,ie){x.root.updateMatrixWorld(!0);let Se=R.ev.drib,Ve=R.dur,je=(Z%Ve+Ve)%Ve,Qe=Se.length,Tt=x.root.scale.x,$e=.42*Tt,st=Math.sin(x.yaw)*.12,Ye=Math.cos(x.yaw)*.12,mt=-1;for(let an=0;an<Qe;an++)je>=Se[an][0]&&(mt=an);let Dt,yt,Wt,Qt;if(mt<0)Dt=Se[Qe-1][2]-Ve,yt=Se[Qe-1][1],Wt=Se[0][0],Qt=Se[0][1];else{Dt=Se[mt][2],yt=Se[mt][1];let an=mt+1<Qe?mt+1:0;Wt=Se[an][0]+(mt+1<Qe?0:Ve),Qt=Se[an][1]}let ft=qe(x,yt?"R":"L",q);if(je<Dt)return ie.set(ft.x+st,ft.y-$e,ft.z+Ye);let Ut=qe(x,Qt?"R":"L",Y),Pt=Math.min(1,(je-Dt)/Math.max(.05,Wt-Dt)),Un=Math.max(0,ft.y-$e-.4),Zn=Math.max(0,Ut.y-$e-.4),Tn=Un/Math.max(.01,Un+Zn),Kn=Pt<Tn?.4+Un*(1-Pt/Math.max(.01,Tn)):.4+Zn*((Pt-Tn)/Math.max(.01,1-Tn));return ie.set(ft.x+(Ut.x-ft.x)*Pt+st,Kn,ft.z+(Ut.z-ft.z)*Pt+Ye)}function nn(x,R,Z){return x.root.updateMatrixWorld(!0),qe(x,"R",Y),Z.set(Y.x+Math.sin(x.yaw)*.12,.4+Math.max(0,Y.y-.42*x.root.scale.x-.4)*(1-R),Y.z+Math.cos(x.yaw)*.12),Z}function Ft(x,R,Z){let ie=Math.atan2(R.x-x.root.position.x,R.z-x.root.position.z)-x.yaw;for(;ie>Math.PI;)ie-=2*Math.PI;for(;ie<-Math.PI;)ie+=2*Math.PI;ie=Math.max(-1.2,Math.min(1.2,ie))*Z,x.neck.rotation.y=ie*.4,x.head.rotation.y=ie*.6}function En(x,R,Z){let ie=x.mo||(x.mo={}),Se=Ke((R.v-6.5)/2.5);if(ie.sl=(ie.sl||0)+T*Math.min(1.8,R.v/pn.slide.speed),Se<1){let Ve=Ke((R.v-1.5)/2)*.85*(1-Se)*(1-Z);Ve>0&&yn(x,Pi(pn.slide,ie.sl,v.a),Ve)}if(Se>0){let Ve=j(x,R.v,!1);Ve&&yn(x,Ve,Se,Se*(1-Z))}}function We(x,R,Z,ie){let Se=Yr(R,Z),Ve=Se.at(ie),je=ls(Se,ie),Qe=R.X,Tt=R.left?-1:1,$e=R.H0===Z,st=Nt.position;if(Ii(x,R,Ve),$e&&ie<R.tG+.02)if(Qe.ic&&ie>R.tSt){Zt(x,Tt,0,.2),Nn(x,Vt.hold,{a:je.a,ph:ie*2*Math.PI*1.6});let Ye=j(x,je.v,!1);Ye&&yn(x,Ye,Ke((je.v-1.2)/1.5)*.8)}else if(Qe.steal){let Ye=R.OB.at(ie);Zt(x,Tt*(Ye.x-Ve.x),Tt*(Ye.z-Ve.z),.35);let mt=Ke((ie-(R.tSt-.24))/.14)*(1-Ke((ie-(R.tSt+.1))/.2));Nn(x,mt>0?bs([[Vt.defend,1-mt],[Vt.reach,mt]]):Vt.defend,{a:je.a*.6,ph:ie*2*Math.PI*1.9}),En(x,je,mt)}else Zt(x,Tt,0,.12),Nn(x,Vt.hold,{a:0,ph:0});else if($e&&Qe.tThrow!=null&&ie<Qe.tThrow+.35){let Ye=Qe.tThrow,mt=Yr(R,R.CH).at(Qe.tO),Dt=ve(mt,Ve);Zt(x,Tt*Dt.x,Tt*Dt.z,.3);let yt=Ke((ie-(Ye-.5))/.16)*(1-Ke((ie-(Ye+.3))/.25));Nn(x,bs([[Vt.hold,1-yt],[Vt.pass,yt*1.6]]),{a:je.a,ph:ie*2*Math.PI*1.5}),yt>0&&yn(x,Pi(pn.pass,ie-Ye+pn.pass.ev.release,v.b),yt,yt,yt*(1-Ke((je.v-2)/3)))}else if(!$e&&ie<Qe.react)Zt(x,st.x-x.root.position.x,st.z-x.root.position.z,.25),Nn(x,Vt.defend,{a:je.a*.7,ph:ie*2*Math.PI*1.9}),En(x,je,0);else{je.v>1.5?Zt(x,Tt*je.dx,Tt*je.dz,.25):Zt(x,st.x-x.root.position.x,st.z-x.root.position.z,.2),Nn(x,Vt.stand,{a:je.a,ph:ie*2*Math.PI*1.55});let Ye=j(x,je.v,!1);Ye&&yn(x,Ye,Ke((je.v-1.2)/1.5))}Ft(x,st,.9)}function Fn(x,R){let Z=I.ob,ie=x.OB.at(R),Se=ls(x.OB,R),Ve=x.left?-1:1;Ii(Z,x,ie);let je=x.X,Qe=je.ic?je.tPass:null;if(Qe!=null&&R>Qe-.5&&R<Qe+.55){let Tt=x.SC&&Yr(x,x.H0).at(x.tSt),$e=ve(Tt,ie);Zt(Z,Ve*$e.x,Ve*$e.z,.35);let st=Ke((R-(Qe-.5))/.16)*(1-Ke((R-(Qe+.3))/.25));Nn(Z,bs([[Vt.stand,1-st],[Vt.pass,st*1.6]]),{a:Se.a,ph:R*2*Math.PI*1.55},R<Qe-.05?{bp:.5}:null),R<Qe-.05&&yn(Z,j(Z,Se.v,!0),1-st),st>0&&yn(Z,Pi(pn.pass,R-Qe+pn.pass.ev.release,v.b),st,st,st*(1-Ke((Se.v-2)/3)))}else if(R<(Qe!=null?Qe:x.tSt))Se.v>1.2&&Zt(Z,Ve*Se.dx,Ve*Se.dz,.3),Nn(Z,Vt.stand,{a:Se.a,ph:R*2*Math.PI*1.55},{bp:.5}),yn(Z,j(Z,Se.v,!0),1);else{Se.v>2?Zt(Z,Ve*Se.dx,Ve*Se.dz,.25):Zt(Z,Nt.position.x-Z.root.position.x,Nt.position.z-Z.root.position.z,.3),Nn(Z,Vt.stand,{a:Se.a,ph:R*2*Math.PI*1.6});let Tt=j(Z,Se.v,!1);Tt&&yn(Z,Tt,Ke((Se.v-1.2)/1.5))}Ft(Z,Nt.position,.9)}function Xt(x,R){let Z=ze(qt,at),ie=x.p,Se=ie.f==="d"||ie.f==="l",Ve=x.tr,je=x.X;bl(ie.j||"",ie.n,ie.id),k(ie.dd),$r(ie),Ze(ie,x),x.solo&&(I.dp.root.visible=!1);let Qe=Ve&&!x.solo&&R<(x.H0==="P"?x.tG+.02:x.tH),Tt=Ve&&(x.H0==="S"?R<x.tG+.02||x.CH!=="S"&&R<je.tThrow+.3:R<je.react),$e=x.PA.at(R),st=ls(x.PA,R),Ye=I.pa,mt=ve(x.SC.at(x.tC),$e),Dt=Math.max(0,1-Math.abs(R-x.tP)/.22),yt=R<x.tP-.05&&(!Ve||R>=x.tH),Wt=Math.abs(Math.sin(Math.PI*R/.34)),Qt=yt?1-Ke((R-(x.tP-.32))/.26):0;if(Qe)We(Ye,x,"P",R);else if(!x.solo){if(Ii(Ye,x,$e),R<x.tD-.05&&!Ve){let Ot=ve(Z,$e);Zt(Ye,(x.left?-1:1)*Ot.x,(x.left?-1:1)*Ot.z,.2)}else R<x.tP-.18&&st.v>1.5?Zt(Ye,(x.left?-1:1)*st.dx,(x.left?-1:1)*st.dz,.25):Zt(Ye,(x.left?-1:1)*mt.x,(x.left?-1:1)*mt.z,.3);if(Nn(Ye,bs([[Vt.stand,1-Dt],[Vt.pass,Dt*1.6]]),{a:st.a,ph:R*2*Math.PI*1.55},yt?{bp:Wt}:null),Qt>0)yn(Ye,j(Ye,st.v,!0,R<x.tD&&!Ve),Qt);else if(R>x.tP+.3){let Ot=j(Ye,st.v,!1);Ot&&yn(Ye,Ot,Ke((st.v-1.2)/1.5))}let De=Ke((R-(x.tP-.5))/.16)*(1-Ke((R-(x.tP+.3))/.25));De>0&&yn(Ye,Pi(pn.pass,R-x.tP+pn.pass.ev.release,v.b),De,De,De*(1-Ke((st.v-2)/3)))}let ft=x.SC.at(R),Ut=ls(x.SC,R),Pt=I.sc,Un=Ti(x.J,R),Zn=ie.f==="j"?pn.jumpShot:Se||ie.f==="f"?pn.layup:null,Tn=0,Kn=0,an=ie.f==="d";if(Zn){let De=x.tR-Zn.ev.release+(ie.f==="j"?ie.m==="step"||ie.m==="pull"?.85:.55:.5);Tn=Ke((R-De)/.25)*(1-Ke((R-(x.ev.make+.45))/.4)),an&&(Kn=Ke((R-(x.tR-.22))/.16)*(1-Ke((R-(x.tR+.2))/.25)))}let hs=an?Un*Math.max(.3,Math.min(3,10.55-Pt.root.scale.x*Ov)):Un*(1-Tn);if(ie.m==="step"){let De=(R-(x.tC+.31))/.22;De>0&&De<1&&(hs+=.5*4*De*(1-De))}Ii(Pt,x,ft,hs);let ii=ve(Z,ft);if(!Tt)if(x.bk&&R>x.bk[0]&&R<x.bk[1])Zt(Pt,-(x.left?-1:1)*ii.x,-(x.left?-1:1)*ii.z,.3);else if(x.solo&&R<x.tC&&(x.tAt==null||R<x.tAt))Zt(Pt,(x.left?-1:1)*ii.x,(x.left?-1:1)*ii.z,.3);else if(R<x.tC-.25&&Ut.v>1.2)Zt(Pt,(x.left?-1:1)*Ut.dx,(x.left?-1:1)*Ut.dz,.3);else if(R<x.tC&&!x.solo)Zt(Pt,(x.left?-1:1)*($e.x-ft.x),(x.left?-1:1)*($e.z-ft.z),.25);else if(ie.m==="turn"&&R<x.tC+.56){let De=x.left?-1:1,Ot=Math.atan2(De*($e.x-ft.x),De*($e.z-ft.z)),Et=Math.atan2(De*ii.x,De*ii.z)-Ot;for(;Et>Math.PI;)Et-=2*Math.PI;for(;Et<-Math.PI;)Et+=2*Math.PI;Pt.yaw=Ot+Et*Ke((R-(x.tC+.28))/.26),Pt.root.rotation.y=Pt.yaw}else Zt(Pt,(x.left?-1:1)*ii.x,(x.left?-1:1)*ii.z,.3);let Zi;if(R<x.tC-.15)Zi=[[Vt.stand,1]];else if(R<x.tR)Zi=an&&R>x.tR-.24?[[Vt.dunk,1]]:[[Vt.hold,1]];else if(Se){let De=Ke((R-x.tR-.02)/.14);Zi=an?[[Vt.dunk,1-De],[Vt.slam,De]]:[[Vt.layup,1]]}else{let De=qr((R-x.tR+.14)/.22);Zi=[[Vt.setShot,1-De],[Vt.release,De]]}if(R>x.ev.make+.35){let De=qr((R-x.ev.make-.35)/.3);Zi=[[x.I>=1||ie.p===3?Vt.celebrate:Vt.stand,De],...Zi.map(([Yt,Et])=>[Yt,Et*(1-De)])]}let El=hs>.15,Cl=x.B.some(De=>De.k==="drib"&&De.w==="S"&&R>=De.a&&R<De.b);if(Nn(Pt,bs(Zi),{a:El?0:Ut.a,ph:R*2*Math.PI*1.6},Cl?{bp:Wt}:null),Tn<1&&!Tt){if(Cl)yn(Pt,j(Pt,Ut.v,!0,x.solo&&x.tAt!=null&&R<x.tAt),1-Tn);else if(R<x.tC-.1){let De=j(Pt,Ut.v,!1);De&&yn(Pt,De,(1-Tn)*Ke((Ut.v-1.2)/1.5))}}if(Tn>0&&yn(Pt,Pi(Zn,R-x.tR+Zn.ev.release,v.b),Tn,an?Tn*(1-Kn):Tn),ie.f==="j"&&(ie.fl||"").indexOf("f")>=0){let De=Ke((R-(x.tR-.3))/.24)*(1-Ke((R-(x.tR+.22))/.26));De>0&&Pt.pelvis.quaternion.premultiply(Fe.setFromAxisAngle(ke,-.32*De))}Tt&&We(Pt,x,"S",R),x.OB&&I.ob&&Fn(x,R),x.XA&&I.xa&&We(I.xa,x,"X",R);let Tl=As(x,R),Pl=vi(x,R),no=Ti(x.JD,R);Ii(I.ds,x,Tl,no),Ii(I.dp,x,Pl);let io=ls({at:De=>As(x,De)},R),so=ls({at:De=>vi(x,De)},R),Rl=Ve&&R<je.react+.1;if(Rl)for(let De of[I.ds,I.dp])Zt(De,Nt.position.x-De.root.position.x,Nt.position.z-De.root.position.z,.3);else io.v>8&&no<.1?Zt(I.ds,(x.left?-1:1)*io.dx,(x.left?-1:1)*io.dz,.3):Zt(I.ds,(x.left?-1:1)*(ft.x-Tl.x),(x.left?-1:1)*(ft.z-Tl.z),.35);Rl||(Ve&&so.v>8?Zt(I.dp,(x.left?-1:1)*so.dx,(x.left?-1:1)*so.dz,.3):Zt(I.dp,(x.left?-1:1)*($e.x-Pl.x),(x.left?-1:1)*($e.z-Pl.z),.35));let Aa=Math.max(no>.1?1:0,ie.f==="j"?Ke((R-(x.tR-.55))/.3)*(1-Ke((R-(x.ev.make+.2))/.4)):0),Dl=Rl?Vt.stand:Vt.defend;Nn(I.ds,Aa>0?bs([[Dl,1-Aa],[Vt.contest,Aa]]):Dl,{a:no>.1?0:io.a*.7,ph:R*2*Math.PI*1.9}),Nn(I.dp,Dl,{a:so.a*.7,ph:R*2*Math.PI*1.9});for(let[De,Ot,Yt,Et]of[[I.ds,io,no,Aa],[I.dp,so,0,0]]){if(Yt>.1)continue;let jt=De.mo||(De.mo={}),on=Ke((Ot.v-6.5)/2.5);if(jt.sl=(jt.sl||0)+T*Math.min(1.8,Ot.v/pn.slide.speed),on<1){let On=Ke((Ot.v-1.5)/2)*.85*(1-on)*(1-Et);On>0&&yn(De,Pi(pn.slide,jt.sl,v.a),On)}if(on>0){let On=j(De,Ot.v,!1);On&&yn(De,On,on,on*(1-Et))}}let nr={P:Ye,S:Pt,O:I.ob||Pt,X:I.xa||Pt},Ch=x.B.find(De=>R>=De.a&&R<De.b)||x.B[x.B.length-1],Th=(nr[Ch.w]||Pt).yaw,Ph=Math.sin(Th),Rh=Math.cos(Th),md=-Rh,gd=Ph,la={x:(Ph*.75+md*.38)*(x.left?-1:1),z:(Rh*.75+gd*.38)*(x.left?-1:1)},ro=Qs(x,R,la);Nt.position.set(xn(x,ro[0]),ro[1],un(x,ro[2]));let fn=Ch;if(fn.k==="drib"){let De=fn.w==="P",Ot=fn.w==="O",Yt=nr[fn.w]||Pt,Et=De?Qt:Ot?1:Cl?1-Tn:0,jt=Ot?0:De?Ke((R-(x.tP-.3))/.18):Math.max(Tn,Ke((R-(fn.b-.25))/.2));Et>.5&&Yt.mo&&Yt.mo.drc?ln(Yt,Yt.mo.drc,Yt.mo.drt,Nt.position):nn(Yt,Math.abs(Math.sin(Math.PI*(R-fn.a)/.34)),Nt.position),jt>0&&Nt.position.lerp(Ct(Yt,Le),jt)}else if(fn.k==="hold"&&nr[fn.w])Ct(nr[fn.w],Nt.position);else if(fn.pass||fn.poke){let De=Ke((R-fn.a)/(fn.poke?.06:.14)),Ot=Ke((fn.b-R)/.16);De<1&&Nt.position.lerpVectors(Ct(nr[fn.p.w]||Ye,Le),Nt.position,De),Ot<1&&Nt.position.lerpVectors(Ct(nr[fn.q&&fn.q.w||"S"]||Pt,Le),Nt.position,Ot)}else(fn.k==="air"||fn.k==="line")&&fn.a>=x.tR-.01&&R-x.tR<.3&&Nt.position.lerpVectors(Ct(Pt,Le),Nt.position,an?Ke((R-(x.tR+.03))/.09):Ke((R-x.tR)/.28));ct.subVectors(Nt.position,At),At.copy(Nt.position);let Dh=Math.min(30,Math.hypot(ct.x,ct.z)/T);Dh>.5&&fn.k!=="hold"&&(It.set(-ct.z,0,ct.x).normalize(),fn.k==="drib"?Nt.rotateOnWorldAxis(It.negate(),Dh/.4*T*.5):Nt.rotateOnWorldAxis(It,15.7*T*(fn.k==="fall"?.35:1))),qi.position.set(Nt.position.x,.02,Nt.position.z),qi.material.opacity=Math.max(.15,1-ro[1]/14);let oo={x:Nt.position.x,z:Nt.position.z},Ih=De=>{let Ot=Qs(x,Math.max(x.t0!=null?x.t0:0,De),la),Yt=xn(x,Ot[0]),Et=un(x,Ot[2]),jt=x.left?-1:1;return[[(x.left?0:94)+jt*2.6,Math.min(44,Math.max(6,25+(Et-25)*.45-5))],[Math.min(90,Math.max(4,Yt-jt*13)),52.6],[Math.min(90,Math.max(4,Yt-jt*3)),-2.6]]},xd=Ih(R-.7),Bh=Ih(R-.8);if(ge.forEach((De,Ot)=>{let[Yt,Et]=xd[Ot],jt=Math.hypot(Yt-Bh[Ot][0],Et-Bh[Ot][1])/.1;De.root.position.set(Yt,0,Et),Zt(De,Nt.position.x-Yt,Nt.position.z-Et,.2),Nn(De,Vt.stand,{a:Math.min(1,jt/11),ph:R*2*Math.PI*1.35});let on=j(De,jt,!1);on&&yn(De,on,Ke((jt-1)/1.5)),Ft(De,oo,.9)}),gn.length||hi.length){let De=Di(x,R),Ot=Di(x,R-.06),Yt=x.I>=1&&R>x.ev.make+.4;gn.forEach((Et,jt)=>{let on=De.T[jt],On=Ot.T[jt];if(!on){Et.root.visible=!1;return}Ii(Et,x,on);let _i=Math.hypot(on.x-On.x,on.z-On.z)/.06;_i>2.6?Zt(Et,(x.left?-1:1)*(on.x-On.x),(x.left?-1:1)*(on.z-On.z),.2):Zt(Et,oo.x-Et.root.position.x,oo.z-Et.root.position.z,.12),Nn(Et,Yt?bs([[Vt.stand,.4],[Vt.celebrate,.6]]):Vt.stand,{a:Math.min(1,_i/14),ph:R*2*Math.PI*1.4+jt});let lo=j(Et,_i,!1);lo&&yn(Et,lo,Ke((_i-1)/1.5)),Ft(Et,oo,.9)}),hi.forEach((Et,jt)=>{let on=De.O[jt],On=Ot.O[jt];if(!on){Et.root.visible=!1;return}Ii(Et,x,on);let _i=Math.hypot(on.x-On.x,on.z-On.z)/.06,lo=De.T[$s(x).A[jt]]||on,Md=(lo.x+(R<x.tC?$e.x:ft.x))/2-on.x,wd=(lo.z+(R<x.tC?$e.z:ft.z))/2-on.z;Zt(Et,(x.left?-1:1)*Md,(x.left?-1:1)*wd,.15),Nn(Et,Vt.defend,{a:Math.min(1,_i/14)*.7,ph:R*2*Math.PI*1.9+jt});let Bl=Et.mo||(Et.mo={});Bl.sl=(Bl.sl||0)+T*Math.min(1.8,_i/pn.slide.speed);let zh=Ke((_i-1.5)/2)*.85;zh>0&&yn(Et,Pi(pn.slide,Bl.sl,v.a),zh),Ft(Et,oo,.9)})}let Lh=[Ye,Pt,I.ds,I.dp,...ge,...gn,...hi,I.ob,I.xa].filter(Boolean);Lh.forEach((De,Ot)=>{let Yt=Xe[Ot];if(!Yt)return;let Et=De.root.position.y,jt=De.root.scale.x*(1+Et*.12);Yt.position.set(De.root.position.x,.012,De.root.position.z),Yt.scale.set(jt,jt,jt),Yt.material.opacity=De.root.visible?.62*Math.max(0,1-Et/5):0});for(let De=Lh.length;De<Xe.length;De++)Xe[De].material.opacity=0;let vd={x:xn(x,qt),z:un(x,at)},Il={x:Nt.position.x,z:Nt.position.z};Tt||Ft(Pt,R<x.tC&&!x.solo?Ye.root.position:vd,1),!Qe&&!x.solo&&Ft(Ye,R<x.tP?Pt.root.position:Il,.8),Ft(I.ds,Il,.9),Ft(I.dp,Il,.9);let ao=(De,Ot,Yt)=>Ke((Yt-De)/(Ot-De));Pt.arms.R.hd.rotation.x=Se?.5*ao(x.tR,x.tR+.15,R)-.5*ao(x.ev.make+.2,x.ev.make+.5,R):-.75*ao(x.tC,x.tC+.25,R)+1.75*ao(x.tR-.1,x.tR+.06,R)-1*ao(x.ev.make+.25,x.ev.make+.7,R);let _d=_e.baskets[x.left?1:0].net,yd=x.left?94-88.75:88.75,Ao=R-x.ev.make+.12,Nh=0,Fh=0,Uh=0,Oh=0;if(Ao>0&&Ao<2.2){let De=Qs(x,x.ev.make-.08,la),Ot=Qs(x,x.ev.make,la),Yt=xn(x,Ot[0])-xn(x,De[0]),Et=un(x,Ot[2])-un(x,De[2]),jt=Math.hypot(Yt,Et)||1;Yt/=jt,Et/=jt;let on=.38*Math.exp(-Ao*2.6)*Math.sin(Ao*11.5);Nh=Yt*on,Fh=Et*on;let On=Nt.position.y,_i=Math.hypot(Nt.position.x-yd,Nt.position.z-25)<.8&&On<10.1&&On>8.2;Uh=_i?.28:0,Oh=_i?.25:.12*Math.exp(-Ao*4)}return Sh(_d,Nh,Fh,Uh,Oh),ro}function cs(x,R,Z){let ie=x.PA.at(R),Se=x.SC.at(R),Ve=[ie,Se,ze(Z[0],Z[2]),ze(qt,at)],je=Math.atan(Math.tan(o.fov*Math.PI/360)*o.aspect)*.86,Qe=.3*Z[2]+.25*Se.z+.2*ie.z+.25*at,Tt=Math.min(...Ve.map(yt=>yt.x)),$e=22,st=0;for(let yt=0;yt<14;yt++){st=Tt-$e;let Wt=0;for(let Qt of Ve)Wt=Math.max(Wt,Math.abs(Math.atan2(Qt.z-Qe,Qt.x-st)));if(Wt<je)break;$e+=3}let Ye=Math.max(...Ve.map(yt=>yt.x))*.6+(st+$e)*.4,mt=new D(st,9+$e*.12,Qe),Dt=new D(Ye+4,7.4,.7*Qe+.3*at);return x.left&&(mt.set(94-mt.x,mt.y,50-mt.z),Dt.set(94-Dt.x,Dt.y,50-Dt.z)),{pos:mt,look:Dt}}function Cn(x,R,Z){let ie=x.left?-1:1,Se=x.PA.at(R),Ve=x.SC.at(R),je=[new D(xn(x,Z[0]),Z[1],un(x,Z[2])),new D(xn(x,Se.x),3,un(x,Se.z)),new D(xn(x,Ve.x),3,un(x,Ve.z)),new D(xn(x,qt),10,un(x,at))],Qe=1-Ke((R-(x.tP-.7))/.5),Tt=Ke((R-(x.tC-.1))/.45),$e=Math.max(0,1-Qe-Tt),st=[.55*Qe+.45*$e+.5*Tt,.35*Qe+.2*$e+.04*Tt,.05*Qe+.3*$e+.38*Tt,.05*Qe+.05*$e+.08*Tt],Ye=new D;st.forEach((Kn,an)=>Ye.addScaledVector(je[an],Kn)),Ye.y=3.4;let mt=[je[0],je[1],je[2]].filter((Kn,an)=>an===0||(an===1?Qe+$e>.3:Tt+$e>.3));if(x.solo&&(mt=[je[0],je[2]]),x.tr){let Kn=1-Ke((R-x.tH)/.6),an=R<x.tSt&&x.OB?x.OB.at(R):Yr(x,x.H0).at(R),hs=new D(xn(x,an.x),3,un(x,an.z)),ii=Qs(x,R-.1),Zi=Qs(x,R+.1),El=Math.max(-5,Math.min(5,(Zi[0]-ii[0])/.2*.28))*ie;Kn>0&&(Ye.lerp(new D().addScaledVector(je[0],.7).addScaledVector(hs,.3),Kn),Ye.y=3.4,mt=Kn>.5?[je[0],hs]:mt),R<x.tC&&(Ye.x+=El)}let Dt=new D(-.3*ie,.47,.83).normalize(),yt=o.fov*Math.PI/360,Wt=Math.atan(Math.tan(yt)*o.aspect),Qt=new D,ft=new D,Ut=new D,Pt=new D,Un=new D,Zn=new D(0,1,0),Tn=23;for(let Kn=0;Kn<10;Kn++){Qt.copy(Ye).addScaledVector(Dt,Tn),ft.subVectors(Ye,Qt).normalize(),Ut.crossVectors(ft,Zn).normalize(),Pt.crossVectors(Ut,ft);let an=!0;for(let hs of mt){Un.subVectors(hs,Qt);let ii=Un.dot(ft);if(Math.abs(Un.dot(Ut)/ii)>Math.tan(Wt)*.78||Math.abs(Un.dot(Pt)/ii)>Math.tan(yt)*.74){an=!1;break}}if(an)break;Tn+=3}return{pos:Qt.clone(),look:Ye.clone()}}function tr(x,R,Z){R=Math.max(0,(R-.14)/.86);let ie=R*R*R*(R*(R*6-15)+10),Se=Cn(x,x.t0!=null?x.t0+.1:0,Z),Ve=new D(-38,55,25),je=new D(50,32,25);x.left&&(Ve.set(132,55,25),je.set(44,32,25));let Qe=new D().lerpVectors(Ve,Se.pos,ie);return Qe.y=Ve.y+(Se.pos.y-Ve.y)*Math.pow(ie,1.5),{pos:Qe,look:new D().lerpVectors(je,Se.look,ie)}}function Bi(x,R,Z){let ie=ze(qt,at),Se=x.SC.at(Math.min(R,x.tR)),Ve="dlfh".indexOf(x.p.f)>=0,je=new D(xn(x,Z[0]),Z[1],un(x,Z[2]));if(Ve){let Ye=Se.z>at?-1:1,mt=x.SC.at(R),Dt=Ke((R-(x.tR-.4))/.4),yt=new D(xn(x,mt.x),5.2+Ti(x.J,R)*.8,un(x,mt.z)),Wt=new D(xn(x,qt),9.6,un(x,at)),Qt=je.clone();return Qt.y=Math.min(Qt.y,10.5),{pos:new D(xn(x,qt+4.2),6,un(x,at+Ye*13.5)),look:yt.lerp(Wt,.3+.45*Dt).lerp(Qt,.2)}}let Qe=ot(ve(Se,ie)),Tt=Jn(Qe),$e=Me(Se,Me(me(Qe,9.5),me(Tt,3.2))),st=Me(Se,me(ve(ie,Se),.42));return{pos:new D(xn(x,$e.x),6.2,un(x,$e.z)),look:new D(xn(x,st.x),7.5,un(x,st.z)).lerp(je,.5)}}function Ji(x,R,Z){let ie=new D(xn(x,Z[0]),0,un(x,Z[2]));return{pos:new D(xn(x,qt+22),24,un(x,at)*.65+ie.z*.35),look:new D(ie.x,4,ie.z*.8+un(x,at)*.2)}}function Gt(x){let R=to[x].p;_e.jumbo.update(R,!1),bh(R)}function Mn(){let x={};for(let R of["pa","sc","ds","dp","ob","xa"])I[R]&&I[R].root.visible&&(x[R]=I[R].root.position.toArray().map(Z=>+Z.toFixed(2)));if(x.ball=Nt.position.toArray().map(R=>+R.toFixed(2)),I.sc&&(x.scS=+I.sc.root.scale.x.toFixed(3)),x.x=[...gn,...hi].filter(R=>R.root.visible).map(R=>R.root.position.toArray().map(Z=>+Z.toFixed(2))),I.sc){let R=new vn;I.sc.pelvis.getWorldQuaternion(R);let Z=new D(0,1,0).applyQuaternion(R),ie=new D(0,0,1).applyQuaternion(I.sc.root.quaternion);x.lean=+Z.dot(ie).toFixed(3),x.fw=ie.toArray().map(Se=>+Se.toFixed(2))}return x}return{D:$,scene:pe,arena:_e,refl:we,PL:to,pose:Xt,camTV:Cn,introCam:tr,replayCam:Bi,baseCam:Ji,caption:Gt,figs:Mn}}function H($){let L=n.getBoundingClientRect(),pe=r.getPixelRatio(),Be=Math.max(64,Math.round(Math.max(10,L.width)*pe*E)),Ne=Math.max(64,Math.round(Math.max(10,L.height)*pe*E));$.refl.getRenderTarget().setSize(Be,Ne),Ri.texel.value.set(1/Be,1/Ne)}function he(){let $=n.getBoundingClientRect(),L=Math.round($.width),pe=Math.round($.height);if(!(L<10||pe<10)){r.setSize(L,pe,!1),o.aspect=L/pe,o.fov=L/pe<.7?50:42,o.updateProjectionMatrix();for(let Be of N)Be&&H(Be)}}let z=3,W=.42,se=B?e.order:P[0].plays.map(($,L)=>[0,L]),te=[];se.forEach(([$,L],pe)=>{let Be=pe?se[pe-1][0]:-1;(B?($!==Be||pe===0)&&!Eh:pe===0&&t.intro!==!1&&!Eh)&&te.push({k:"intro",g:$,i:L,r:pe,dur:B?z:dd}),te.push({k:"live",g:$,i:L,r:pe}),B&&te.push({k:"replay",g:$,i:L,r:pe})});let Re=t.camera==="tv"||t.camera==="base"?t.camera:"auto",G=0,J=0,ae=null,be=-1,de=null,Ce=$=>F($.g).PL[$.i],lt=$=>{let L=Ce($).t0;return L!=null?L:-.25},Oe=$=>$.k==="replay"?Ce($).tR-1.15:$.k==="live"?lt($)-(G>0&&te[G-1].k==="intro"&&te[G-1].i===$.i?.1:0):lt($)-.1,Ge=$=>$.k==="intro"?$.dur:$.k==="replay"?(Ce($).ev.make+.75-Oe($))/W:(Ce($).dur+zv-Oe($))/fd,nt=$=>$.k==="intro"?lt($)-.1:Oe($)+J*($.k==="replay"?W:fd),it=$=>$.k==="replay"&&Re!=="auto";function Rt($){let L=te[G];G=($+te.length)%te.length,J=0;let pe=te[G],Be=0;for(;it(pe)&&Be++<te.length;)G=(G+1)%te.length,pe=te[G];let Ne=F(pe.g);if(pe.k==="live"&&L&&L.k==="intro"&&L.i===pe.i&&L.g===pe.g||(d.init=!1),B&&(!L||L.r!==pe.r)){let le=se[pe.r][0],_e=se[(pe.r+1)%se.length][0];for(let we=0;we<N.length;we++)N[we]&&we!==le&&we!==_e&&O(we);N[_e]||(be=_e)}Ne.caption(pe.i),f({i:pe.r,n:se.length,p:Ne.PL[pe.i].p,D:Ne.D,k:pe.k}),p({k:pe.k,r:pe.r,n:se.length,p:Ne.PL[pe.i].p,D:Ne.D,after:!!(L&&L.k==="intro"&&L.r===pe.r)})}function Ae($,L,pe){T=pe==null?1/30:Math.max(.001,Math.min(.1,pe));let Be=F($.g),Ne=Be.PL[$.i],le=Ne.t0!=null?Ne.t0-.05:-.3,_e=Be.pose(Ne,Math.max(le,L)),we;ae?we={pos:new D(...ae[0]),look:new D(...ae[1])}:$.k==="intro"?we=Be.introCam(Ne,Math.min(1,J/$.dur),_e):$.k==="replay"?we=Be.replayCam(Ne,L,_e):Re==="base"?we=Be.baseCam(Ne,Math.max(le,L),_e):we=Be.camTV(Ne,Math.max(le,L),_e),(ae||$.k==="intro")&&(pe=null);let ce=L>Ne.ev.make;if(Ne.p.bz&&$.k!=="intro"){let y=Math.max(0,Ne.p.s+(Ne.tR-L)),V=Object.assign({},Ne.p,{s:Math.round(y*10)/10});Be.arena.jumbo.update(V,ce),bh(V),de=V.s;for(let ee of Be.arena.baskets)ee.led.visible=y<=0}else{Be.arena.jumbo.update(null,ce),de=null;for(let y of Be.arena.baskets)y.led.visible=!1}if((ce!==m.made||$.r!==m.i)&&(m.made=ce,m.i=$.r,t.onScore&&t.onScore({i:$.r,p:Ne.p,made:ce,side:Be.D.side,D:Be.D})),!d.init||pe==null)d.pos.copy(we.pos),d.look.copy(we.look),d.init=!0;else{let y=1-Math.exp(-pe*($.k==="replay"?5:2.6));d.pos.lerp(we.pos,y),d.look.lerp(we.look,y)}o.position.copy(d.pos),o.lookAt(d.look),Ri.tex.value=Be.refl.getRenderTarget().texture,Ri.mat.value=Be.refl.material.uniforms.textureMatrix.value,ud(Be.arena,h);let C=L-Ne.ev.make;Js.time.value=h,Js.home.value=Be.D.side==="h"?1:0,Js.cheer.value=C>0?Math.min(1,.35+Ne.I)*Ke(C/.25)*(1-Ke((C-1.3)/.9)):0,r.render(Be.scene,o)}function ut($){l=0;let L=Math.max(0,Math.min(.05,($-c)/1e3));c=$,h+=L,t.quality==null&&w>0&&(b+=L,b>2&&(M++,g+=L,M>=90&&(g/M>.036&&(w--,X(),he()),M=0,g=0))),A||(J+=L,J>Ge(te[G])&&Rt(G+1));let pe=te[G];if(a=nt(pe),Ae(pe,a,d.init?L:null),_({k:pe.k,st:J,r:pe.r,clk:de}),be>=0&&St&&J>.04){let Be=be;be=-1,N[Be]||F(Be)}u&&!Eh&&!A&&(l=requestAnimationFrame(ut))}let St=!1;function Lt(){!l&&u&&St&&(c=performance.now(),l=requestAnimationFrame(ut))}new ResizeObserver(()=>{he(),!l&&St&&Ae(te[G],a,null)}).observe(n),he(),typeof IntersectionObserver=="function"&&new IntersectionObserver($=>{u=$[0].isIntersecting,u&&Lt()},{threshold:.05}).observe(n),document.addEventListener("visibilitychange",()=>{u=!document.hidden,u&&Lt()}),G=0,Rt(0);let bt=F(te[0].g),hn=(r.compileAsync&&!t.capture?r.compileAsync(bt.scene,o):Promise.resolve()).catch(()=>null).then(()=>{St=!0,B&&Rt(G),t.capture?Ae(te[G],0,null):Lt()}),tn=$=>te.findIndex(L=>L.k==="live"&&L.r===$);return{pause($){return A=$==null?!A:$,A||Lt(),A},next(){let $=(te[G].r+(te[G].k==="intro"?0:1))%se.length,L=te.findIndex(pe=>pe.r===$&&(pe.k==="intro"||pe.k==="live"));Rt(te[G].k==="intro"?tn(te[G].r):L),A&&Ae(te[G],nt(te[G]),null)},tick($){h+=$,J+=$,J>Ge(te[G])&&Rt(G+1);let L=te[G];if(a=nt(L),Ae(L,a,d.init?$:null),_({k:L.k,st:J,r:L.r,clk:de}),be>=0&&J>.04){let pe=be;be=-1,N[pe]||F(pe)}},get segs(){return te.map($=>({k:$.k,r:$.r,dur:Ge($)}))},go($){let L=te.findIndex(pe=>pe.r===$&&!it(pe));L>=0&&(Rt(L),A&&Ae(te[G],nt(te[G]),null))},camera($){return $&&(Re=$,it(te[G])&&Rt(G+1),d.init=!1,A&&Ae(te[G],nt(te[G]),null)),Re},debugCam($,L){ae=$?[$,L]:null},renderAt($,L,pe){G=tn($);let Be=te[G];J=0,h=$*10+L,F(Be.g).caption(Be.i),a=L,Ae(Be,L,pe)},renderReplay($,L,pe){let Be=te.findIndex(le=>le.k==="replay"&&le.r===$);if(Be<0)return;G=Be;let Ne=te[G];F(Ne.g).caption(Ne.i),a=L,Ae(Ne,L,pe)},figs(){return F(te[G].g).figs()},stop(){u=!1,l&&cancelAnimationFrame(l),l=0},renderIntro($,L){let pe=te.findIndex(Ne=>Ne.k==="intro"&&Ne.r===$);G=pe>=0?pe:0;let Be=te[G];J=L*(Be.dur||dd),h=J,F(Be.g).caption(Be.i),Ae(Be,nt(Be),null)},get plays(){return se.map(([$,L])=>{let pe=F($).PL[L];return{dur:pe.dur,make:pe.ev.make,m:pe.p.m,f:pe.p.f,tR:pe.tR,tC:pe.tC,tP:pe.tP,g:$,t0:pe.t0!=null?pe.t0:-.25,tr:!!pe.tr,solo:!!pe.solo}})},quality($){return $!=null&&(w=$,X(),he()),w},resize(){he(),!l&&St&&Ae(te[G],a,null)},renderer:r,ready:hn}}function Xv(i,e,t,n){try{if(!document.createElement("canvas").getContext("webgl2"))return Promise.resolve(null)}catch{return Promise.resolve(null)}let s=Array.isArray(t)?t:[t],r=new Fo;return Promise.all(s.map(o=>new Promise((a,A)=>r.load(o,a,void 0,A)))).then(o=>{let a=null;try{a=pd(i,e,Object.assign({},n,{floorTex:Array.isArray(t)?o:o[0]}))}catch(A){return typeof console!="undefined"&&console.error(A),null}return a.ready.then(()=>a,()=>a)},()=>null)}return Pd(Wv);})();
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
