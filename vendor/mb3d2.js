var MB3D2=(()=>{var vh=Object.defineProperty;var mx=Object.getOwnPropertyDescriptor;var gx=Object.getOwnPropertyNames;var xx=Object.prototype.hasOwnProperty;var gp=(n,t)=>{for(var e in t)vh(n,e,{get:t[e],enumerable:!0})},vx=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of gx(t))!xx.call(n,s)&&s!==e&&vh(n,s,{get:()=>t[s],enumerable:!(i=mx(t,s))||i.enumerable});return n};var yx=n=>vx(vh({},"__esModule",{value:!0}),n);var hb={};gp(hb,{init:()=>Hg,start:()=>fb});var Qc="188";var s0=0,iu=1,r0=2;var zo=1,o0=2,ka=3,oo=0,yi=1,Vn=2,Er=0,Ha=1,Va=2,su=3,ru=4,a0=5;var Oo=100,A0=101,l0=102,c0=103,f0=104,h0=200,u0=201,d0=202,p0=203,ou=204,au=205,m0=206,g0=207,x0=208,v0=209,y0=210,_0=211,M0=212,w0=213,b0=214,mc=0,gc=1,xc=2,Sa=3,vc=4,yc=5,_c=6,Mc=7,qc=0,S0=1,E0=2,ir=0,Au=1,lu=2,cu=3,fu=4,hu=5,uu=6,WA=7,qh="attached",C0="detached",du=300,Cr=301,ao=302,QA=303,qA=304,Ea=1e3,Zs=1001,wc=1002,Nn=1003,Yc=1004;var pu=1005;var ei=1006,T0=1007;var Tr=1008;var Ei=1009,mu=1010,gu=1011,Ga=1012,Jc=1013,ds=1014,_i=1015,Ni=1016,Zc=1017,Kc=1018,ko=1020,xu=35902,vu=35899,yu=1021,_u=1022,Fi=1023,js=1026,sr=1027,jc=1028,$c=1029,Ao=1030,tf=1031;var ef=1033,YA=33776,JA=33777,ZA=33778,KA=33779,nf=35840,sf=35841,rf=35842,of=35843,af=36196,Af=37492,lf=37496,cf=37488,ff=37489,jA=37490,hf=37491,uf=37808,df=37809,pf=37810,mf=37811,gf=37812,xf=37813,vf=37814,yf=37815,_f=37816,Mf=37817,wf=37818,bf=37819,Sf=37820,Ef=37821,Cf=36492,Tf=36494,Pf=36495,Rf=36283,Df=36284,$A=36285,If=36286;var EA=2300,bc=2301,uc=2302,Yh=2303,Jh=2400,Zh=2401,Kh=2402;var P0=3200,Mu=3201;var tl=0,R0=1,ps="",Ln="srgb",CA="srgb-linear",TA="linear",Tn="srgb";var dc=7680;var D0=519,I0=512,B0=513,L0=514,wu=515,N0=516,F0=517,bu=518,Su=519,U0=35044;var Eu="300 es",Es=2e3,Ca=2001;function _x(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Mx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Mx.Float16Array=Float16Array);function wx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function z0(){let n=Ta("canvas");return n.style.display="block",n}var xp={},Pa=null;function Cu(...n){let t="THREE."+n.shift();Pa?Pa("log",t,...n):console.log(t,...n)}function O0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=O0(n);let t="THREE."+n.shift();if(Pa)Pa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qe(...n){n=O0(n);let t="THREE."+n.shift();if(Pa)Pa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ks(...n){let t=n.join(" ");t in xp||(xp[t]=!0,ke(...n))}function k0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var H0={[mc]:mc,[xc]:_c,[vc]:vc,[Sa]:yc,[gc]:gc,[_c]:xc,[Mc]:Mc,[yc]:Sa},$s=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yh=Math.PI/180,PA=180/Math.PI;function Xa(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Di[n&255]+Di[n>>8&255]+Di[n>>16&255]+Di[n>>24&255]+"-"+Di[t&255]+Di[t>>8&255]+"-"+Di[t>>16&15|64]+Di[t>>24&255]+"-"+Di[e&63|128]+Di[e>>8&255]+"-"+Di[e>>16&255]+Di[e>>24&255]+Di[i&255]+Di[i>>8&255]+Di[i>>16&255]+Di[i>>24&255]).toLowerCase()}function ln(n,t,e){return Math.max(t,Math.min(e,n))}function bx(n,t){return(n%t+t)%t}function _h(n,t,e){return(1-e)*n+e*t}function Bf(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Tu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sx(n,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return n;let e=Tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ex(n,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return n;let e=Tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Bu=class Bu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ln(this.x,t.x,e.x),this.y=ln(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ln(this.x,t,e),this.y=ln(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ln(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bu.prototype.isVector2=!0;var Ie=Bu,He=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let A=i[s+0],l=i[s+1],c=i[s+2],f=i[s+3],h=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||A!==h||l!==d||c!==p){let g=A*h+l*d+c*p+f*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),P=Math.sin(y);m=Math.sin(m*y)/P,a=Math.sin(a*y)/P,A=A*m+h*a,l=l*m+d*a,c=c*m+p*a,f=f*m+x*a}else{A=A*m+h*a,l=l*m+d*a,c=c*m+p*a,f=f*m+x*a;let y=1/Math.sqrt(A*A+l*l+c*c+f*f);A*=y,l*=y,c*=y,f*=y}}t[e]=A,t[e+1]=l,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],A=i[s+1],l=i[s+2],c=i[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+c*f+A*d-l*h,t[e+1]=A*p+c*h+l*f-a*d,t[e+2]=l*p+c*d+a*h-A*f,t[e+3]=c*p-a*f-A*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,A=Math.sin,l=a(i/2),c=a(s/2),f=a(r/2),h=A(i/2),d=A(s/2),p=A(r/2);switch(o){case"XYZ":this._x=h*c*f+l*d*p,this._y=l*d*f-h*c*p,this._z=l*c*p+h*d*f,this._w=l*c*f-h*d*p;break;case"YXZ":this._x=h*c*f+l*d*p,this._y=l*d*f-h*c*p,this._z=l*c*p-h*d*f,this._w=l*c*f+h*d*p;break;case"ZXY":this._x=h*c*f-l*d*p,this._y=l*d*f+h*c*p,this._z=l*c*p+h*d*f,this._w=l*c*f-h*d*p;break;case"ZYX":this._x=h*c*f-l*d*p,this._y=l*d*f+h*c*p,this._z=l*c*p-h*d*f,this._w=l*c*f+h*d*p;break;case"YZX":this._x=h*c*f+l*d*p,this._y=l*d*f+h*c*p,this._z=l*c*p-h*d*f,this._w=l*c*f-h*d*p;break;case"XZY":this._x=h*c*f-l*d*p,this._y=l*d*f-h*c*p,this._z=l*c*p+h*d*f,this._w=l*c*f+h*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],A=e[9],l=e[2],c=e[6],f=e[10],h=i+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-A)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(c-A)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(A+c)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(A+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,A=e._y,l=e._z,c=e._w;return this._x=i*c+o*a+s*l-r*A,this._y=s*c+o*A+r*a-i*l,this._z=r*c+o*l+i*A-s*a,this._w=o*c-i*a-s*A-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let A=1-e;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);A=Math.sin(A*l)/c,e=Math.sin(e*l)/c,this._x=this._x*A+i*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this._onChangeCallback()}else this._x=this._x*A+i*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lu=class Lu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,A=t.w,l=2*(o*s-a*i),c=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+A*l+o*f-a*c,this.y=i+A*c+a*l-r*f,this.z=s+A*f+r*c-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ln(this.x,t.x,e.x),this.y=ln(this.y,t.y,e.y),this.z=ln(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ln(this.x,t,e),this.y=ln(this.y,t,e),this.z=ln(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ln(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,A=e.z;return this.x=s*A-r*a,this.y=r*o-i*A,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lu.prototype.isVector3=!0;var E=Lu,Mh=new E,vp=new He,Nu=class Nu{constructor(t,e,i,s,r,o,a,A,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,A,l)}set(t,e,i,s,r,o,a,A,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=A,c[6]=i,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],A=i[6],l=i[1],c=i[4],f=i[7],h=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],P=s[4],M=s[7],C=s[2],b=s[5],v=s[8];return r[0]=o*x+a*y+A*C,r[3]=o*g+a*P+A*b,r[6]=o*m+a*M+A*v,r[1]=l*x+c*y+f*C,r[4]=l*g+c*P+f*b,r[7]=l*m+c*M+f*v,r[2]=h*x+d*y+p*C,r[5]=h*g+d*P+p*b,r[8]=h*m+d*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8];return e*o*c-e*a*l-i*r*c+i*a*A+s*r*l-s*o*A}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8],f=c*o-a*l,h=a*A-c*r,d=l*r-o*A,p=e*f+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*l-c*i)*x,t[2]=(a*i-s*o)*x,t[3]=h*x,t[4]=(c*e-s*A)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*A-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let A=Math.cos(r),l=Math.sin(r);return this.set(i*A,i*l,-i*(A*o+l*a)+o+t,-s*l,s*A,-s*(-l*o+A*a)+a+e,0,0,1),this}scale(t,e){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wh.makeScale(t,e)),this}rotate(t){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wh.makeRotation(-t)),this}translate(t,e){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nu.prototype.isMatrix3=!0;var Ke=Nu,wh=new Ke,yp=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_p=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cx(){let n={enabled:!0,workingColorSpace:CA,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tn&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tn&&(s.r=ba(s.r),s.g=ba(s.g),s.b=ba(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?TA:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[CA]:{primaries:t,whitePoint:i,transfer:TA,toXYZ:yp,fromXYZ:_p,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:Tn,toXYZ:yp,fromXYZ:_p,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var dn=Cx();function Sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ba(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var la,Sc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{la===void 0&&(la=Ta("canvas")),la.width=t.width,la.height=t.height;let s=la.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=la}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Sr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Sr(e[i]/255)*255):e[i]=Sr(e[i]);return{data:e,width:t.width,height:t.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tx=0,Ra=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Xa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bh(s[o].image)):r.push(bh(s[o]))}else r=bh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function bh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Sc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Px=0,Sh=new E,Li=class n extends $s{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zs,s=Zs,r=ei,o=Tr,a=Fi,A=Ei,l=n.DEFAULT_ANISOTROPY,c=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Xa(),this.name="",this.source=new Ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=A,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ea:t.x=t.x-Math.floor(t.x);break;case Zs:t.x=t.x<0?0:1;break;case wc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ea:t.y=t.y-Math.floor(t.y);break;case Zs:t.y=t.y<0?0:1;break;case wc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Li.DEFAULT_IMAGE=null;Li.DEFAULT_MAPPING=du;Li.DEFAULT_ANISOTROPY=1;var Fu=class Fu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ln(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,A=t.elements,l=A[0],c=A[4],f=A[8],h=A[1],d=A[5],p=A[9],x=A[2],g=A[6],m=A[10];if(Math.abs(c-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(l+1)/2,M=(d+1)/2,C=(m+1)/2,b=(c+h)/4,v=(f+x)/4,I=(p+g)/4;return P>M&&P>C?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=b/i,r=v/i):M>C?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=I/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=v/r,s=I/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(h-c)*(h-c));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-x)/y,this.z=(h-c)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ln(this.x,t.x,e.x),this.y=ln(this.y,t.y,e.y),this.z=ln(this.z,t.z,e.z),this.w=ln(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ln(this.x,t,e),this.y=ln(this.y,t,e),this.z=ln(this.z,t,e),this.w=ln(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ln(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fu.prototype.isVector4=!0;var en=Fu,Ec=class extends $s{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Li({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],A=a.images?a.images[0]:a.image;A.width=t,A.height=e,A.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ra(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Ec{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},RA=class extends Li{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends Li{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wc=class Wc{constructor(t,e,i,s,r,o,a,A,l,c,f,h,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,A,l,c,f,h,d,p,x,g)}set(t,e,i,s,r,o,a,A,l,c,f,h,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=A,m[2]=l,m[6]=c,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ca.setFromMatrixColumn(t,0).length(),r=1/ca.setFromMatrixColumn(t,1).length(),o=1/ca.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),A=Math.cos(s),l=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*c,d=o*f,p=a*c,x=a*f;e[0]=A*c,e[4]=-A*f,e[8]=l,e[1]=d+p*l,e[5]=h-x*l,e[9]=-a*A,e[2]=x-h*l,e[6]=p+d*l,e[10]=o*A}else if(t.order==="YXZ"){let h=A*c,d=A*f,p=l*c,x=l*f;e[0]=h+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*c,e[9]=-a,e[2]=d*a-p,e[6]=x+h*a,e[10]=o*A}else if(t.order==="ZXY"){let h=A*c,d=A*f,p=l*c,x=l*f;e[0]=h-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*c,e[9]=x-h*a,e[2]=-o*l,e[6]=a,e[10]=o*A}else if(t.order==="ZYX"){let h=o*c,d=o*f,p=a*c,x=a*f;e[0]=A*c,e[4]=p*l-d,e[8]=h*l+x,e[1]=A*f,e[5]=x*l+h,e[9]=d*l-p,e[2]=-l,e[6]=a*A,e[10]=o*A}else if(t.order==="YZX"){let h=o*A,d=o*l,p=a*A,x=a*l;e[0]=A*c,e[4]=x-h*f,e[8]=p*f+d,e[1]=f,e[5]=o*c,e[9]=-a*c,e[2]=-l*c,e[6]=d*f+p,e[10]=h-x*f}else if(t.order==="XZY"){let h=o*A,d=o*l,p=a*A,x=a*l;e[0]=A*c,e[4]=-f,e[8]=l*c,e[1]=h*f+x,e[5]=o*c,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*c,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rx,t,Dx)}lookAt(t,e,i){let s=this.elements;return ls.subVectors(t,e),ls.lengthSq()===0&&(ls.z=1),ls.normalize(),Yr.crossVectors(i,ls),Yr.lengthSq()===0&&(Math.abs(i.z)===1?ls.x+=1e-4:ls.z+=1e-4,ls.normalize(),Yr.crossVectors(i,ls)),Yr.normalize(),Fl.crossVectors(ls,Yr),s[0]=Yr.x,s[4]=Fl.x,s[8]=ls.x,s[1]=Yr.y,s[5]=Fl.y,s[9]=ls.y,s[2]=Yr.z,s[6]=Fl.z,s[10]=ls.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],A=i[8],l=i[12],c=i[1],f=i[5],h=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],P=i[7],M=i[11],C=i[15],b=s[0],v=s[4],I=s[8],T=s[12],w=s[1],U=s[5],D=s[9],N=s[13],F=s[2],G=s[6],Y=s[10],V=s[14],X=s[3],$=s[7],et=s[11],ot=s[15];return r[0]=o*b+a*w+A*F+l*X,r[4]=o*v+a*U+A*G+l*$,r[8]=o*I+a*D+A*Y+l*et,r[12]=o*T+a*N+A*V+l*ot,r[1]=c*b+f*w+h*F+d*X,r[5]=c*v+f*U+h*G+d*$,r[9]=c*I+f*D+h*Y+d*et,r[13]=c*T+f*N+h*V+d*ot,r[2]=p*b+x*w+g*F+m*X,r[6]=p*v+x*U+g*G+m*$,r[10]=p*I+x*D+g*Y+m*et,r[14]=p*T+x*N+g*V+m*ot,r[3]=y*b+P*w+M*F+C*X,r[7]=y*v+P*U+M*G+C*$,r[11]=y*I+P*D+M*Y+C*et,r[15]=y*T+P*N+M*V+C*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],A=t[9],l=t[13],c=t[2],f=t[6],h=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=A*d-l*h,P=a*d-l*f,M=a*h-A*f,C=o*d-l*c,b=o*h-A*c,v=o*f-a*c;return e*(x*y-g*P+m*M)-i*(p*y-g*C+m*b)+s*(p*P-x*C+m*v)-r*(p*M-x*b+g*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],A=t[2],l=t[6],c=t[10];return e*(o*c-a*l)-i*(r*c-a*A)+s*(r*l-o*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8],f=t[9],h=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*a-i*o,P=e*A-s*o,M=e*l-r*o,C=i*A-s*a,b=i*l-r*a,v=s*l-r*A,I=c*x-f*p,T=c*g-h*p,w=c*m-d*p,U=f*g-h*x,D=f*m-d*x,N=h*m-d*g,F=y*N-P*D+M*U+C*w-b*T+v*I;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return t[0]=(a*N-A*D+l*U)*G,t[1]=(s*D-i*N-r*U)*G,t[2]=(x*v-g*b+m*C)*G,t[3]=(h*b-f*v-d*C)*G,t[4]=(A*w-o*N-l*T)*G,t[5]=(e*N-s*w+r*T)*G,t[6]=(g*M-p*v-m*P)*G,t[7]=(c*v-h*M+d*P)*G,t[8]=(o*D-a*w+l*I)*G,t[9]=(i*w-e*D-r*I)*G,t[10]=(p*b-x*M+m*y)*G,t[11]=(f*M-c*b-d*y)*G,t[12]=(a*T-o*U-A*I)*G,t[13]=(e*U-i*T+s*I)*G,t[14]=(x*P-p*C-g*y)*G,t[15]=(c*C-f*P+h*y)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,A=t.z,l=r*o,c=r*a;return this.set(l*o+i,l*a-s*A,l*A+s*a,0,l*a+s*A,c*a+i,c*A-s*o,0,l*A-s*a,c*A+s*o,r*A*A+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,A=e._w,l=r+r,c=o+o,f=a+a,h=r*l,d=r*c,p=r*f,x=o*c,g=o*f,m=a*f,y=A*l,P=A*c,M=A*f,C=i.x,b=i.y,v=i.z;return s[0]=(1-(x+m))*C,s[1]=(d+M)*C,s[2]=(p-P)*C,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(h+m))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(p+P)*v,s[9]=(g-y)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ca.set(s[0],s[1],s[2]).length(),a=ca.set(s[4],s[5],s[6]).length(),A=ca.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ns.copy(this);let l=1/o,c=1/a,f=1/A;return Ns.elements[0]*=l,Ns.elements[1]*=l,Ns.elements[2]*=l,Ns.elements[4]*=c,Ns.elements[5]*=c,Ns.elements[6]*=c,Ns.elements[8]*=f,Ns.elements[9]*=f,Ns.elements[10]*=f,e.setFromRotationMatrix(Ns),i.x=o,i.y=a,i.z=A,this}makePerspective(t,e,i,s,r,o,a=Es,A=!1){let l=this.elements,c=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(A)p=r/(o-r),x=o*r/(o-r);else if(a===Es)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ca)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Es,A=!1){let l=this.elements,c=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(A)p=1/(o-r),x=o/(o-r);else if(a===Es)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ca)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Wc.prototype.isMatrix4=!0;var qe=Wc,ca=new E,Ns=new qe,Rx=new E(0,0,0),Dx=new E(1,1,1),Yr=new E,Fl=new E,ls=new E,Mp=new qe,wp=new He,Ji=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],A=s[1],l=s[5],c=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-ln(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ln(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wp.setFromEuler(this),this.setFromQuaternion(wp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var DA=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ix=0,bp=new E,fa=new He,yr=new qe,Ul=new E,gA=new E,Bx=new E,Lx=new He,Sp=new E(1,0,0),Ep=new E(0,1,0),Cp=new E(0,0,1),Tp={type:"added"},Nx={type:"removed"},ha={type:"childadded",child:null},Eh={type:"childremoved",child:null},Ch=!0,Th=!0,qn=class n extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new E,e=new Ji,i=new He,s=new E(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ke}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Ch,this.matrixWorldAutoUpdate=Th,this.matrixWorldNeedsUpdate=!1,this.layers=new DA,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fa.setFromAxisAngle(t,e),this.quaternion.multiply(fa),this}rotateOnWorldAxis(t,e){return fa.setFromAxisAngle(t,e),this.quaternion.premultiply(fa),this}rotateX(t){return this.rotateOnAxis(Sp,t)}rotateY(t){return this.rotateOnAxis(Ep,t)}rotateZ(t){return this.rotateOnAxis(Cp,t)}translateOnAxis(t,e){return bp.copy(t).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sp,t)}translateY(t){return this.translateOnAxis(Ep,t)}translateZ(t){return this.translateOnAxis(Cp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ul.copy(t):Ul.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gA.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(gA,Ul,this.up):yr.lookAt(Ul,gA,this.up),this.quaternion.setFromRotationMatrix(yr),s&&(yr.extractRotation(s.matrixWorld),fa.setFromRotationMatrix(yr),this.quaternion.premultiply(fa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tp),ha.child=t,this.dispatchEvent(ha),ha.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nx),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yr.multiply(t.parent.matrixWorld)),t.applyMatrix4(yr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tp),ha.child=t,this.dispatchEvent(ha),ha.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gA,t,Bx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gA,Lx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let f=A[l];r(t.shapes,f)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,l=this.material.length;A<l;A++)a.push(r(t.materials,this.material[A]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(t.animations,A))}}if(e){let a=o(t.geometries),A=o(t.materials),l=o(t.textures),c=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),A.length>0&&(i.materials=A),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let A=[];for(let l in a){let c=a[l];delete c.metadata,A.push(c)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ks('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ks('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ks('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ks('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th=t}};qn.DEFAULT_UP=new E(0,1,0);var Qn=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},Da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=c.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},V0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function Ph(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,dn.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=dn.workingColorSpace){return this.r=t,this.g=e,this.b=i,dn.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=dn.workingColorSpace){if(t=bx(t,1),e=ln(e,0,1),i=ln(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ph(o,r,t+1/3),this.g=Ph(o,r,t),this.b=Ph(o,r,t-1/3)}return dn.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let i=V0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}copyLinearToSRGB(t){return this.r=ba(t.r),this.g=ba(t.g),this.b=ba(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return dn.workingToColorSpace(Ii.copy(this),t),Math.round(ln(Ii.r*255,0,255))*65536+Math.round(ln(Ii.g*255,0,255))*256+Math.round(ln(Ii.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=dn.workingColorSpace){dn.workingToColorSpace(Ii.copy(this),e);let i=Ii.r,s=Ii.g,r=Ii.b,o=Math.max(i,s,r),a=Math.min(i,s,r),A,l,c=(a+o)/2;if(a===o)A=0,l=0;else{let f=o-a;switch(l=c<=.5?f/(o+a):f/(2-o-a),o){case i:A=(s-r)/f+(s<r?6:0);break;case s:A=(r-i)/f+2;break;case r:A=(i-s)/f+4;break}A/=6}return t.h=A,t.s=l,t.l=c,t}getRGB(t,e=dn.workingColorSpace){return dn.workingToColorSpace(Ii.copy(this),e),t.r=Ii.r,t.g=Ii.g,t.b=Ii.b,t}getStyle(t=Ln){dn.workingToColorSpace(Ii.copy(this),t);let e=Ii.r,i=Ii.g,s=Ii.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fs),this.setHSL(Fs.h+t,Fs.s+e,Fs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fs),t.getHSL(Eo),Fs.s===0&&(Fs.h=Eo.h),Eo.s===0&&(Eo.h=Fs.h);let i=_h(Fs.h,Eo.h,e),s=_h(Fs.s,Eo.s,e),r=_h(Fs.l,Eo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ii=new le;le.NAMES=V0;var IA=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},jr=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Us=new E,_r=new E,Rh=new E,Mr=new E,ua=new E,da=new E,Pp=new E,Dh=new E,Ih=new E,Bh=new E,Lh=new en,Nh=new en,Fh=new en,BA=class n{constructor(t=new E,e=new E,i=new E){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Us.subVectors(t,e),s.cross(Us);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Us.subVectors(s,e),_r.subVectors(i,e),Rh.subVectors(t,e);let o=Us.dot(Us),a=Us.dot(_r),A=Us.dot(Rh),l=_r.dot(_r),c=_r.dot(Rh),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*A-a*c)*h,p=(o*c-a*A)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Mr)===null?!1:Mr.x>=0&&Mr.y>=0&&Mr.x+Mr.y<=1}static getInterpolation(t,e,i,s,r,o,a,A){return this.getBarycoord(t,e,i,s,Mr)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,Mr.x),A.addScaledVector(o,Mr.y),A.addScaledVector(a,Mr.z),A)}static getInterpolatedAttribute(t,e,i,s,r,o){return Lh.setScalar(0),Nh.setScalar(0),Fh.setScalar(0),Lh.fromBufferAttribute(t,e),Nh.fromBufferAttribute(t,i),Fh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lh,r.x),o.addScaledVector(Nh,r.y),o.addScaledVector(Fh,r.z),o}static isFrontFacing(t,e,i,s){return Us.subVectors(i,e),_r.subVectors(t,e),Us.cross(_r).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Us.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),Us.cross(_r).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ua.subVectors(s,i),da.subVectors(r,i),Dh.subVectors(t,i);let A=ua.dot(Dh),l=da.dot(Dh);if(A<=0&&l<=0)return e.copy(i);Ih.subVectors(t,s);let c=ua.dot(Ih),f=da.dot(Ih);if(c>=0&&f<=c)return e.copy(s);let h=A*f-c*l;if(h<=0&&A>=0&&c<=0&&A-c>0)return o=A/(A-c),e.copy(i).addScaledVector(ua,o);Bh.subVectors(t,r);let d=ua.dot(Bh),p=da.dot(Bh);if(p>=0&&d<=p)return e.copy(r);let x=d*l-A*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(da,a);let g=c*p-d*f;if(g<=0&&f-c>=0&&d-p>=0)return Pp.subVectors(r,s),a=(f-c)/(f-c+(d-p)),e.copy(s).addScaledVector(Pp,a);let m=1/(g+x+h);return o=x*m,a=h*m,e.copy(i).addScaledVector(ua,o).addScaledVector(da,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Os=class{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zs):zs.fromBufferAttribute(r,o),zs.applyMatrix4(t.matrixWorld),this.expandByPoint(zs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zl.copy(i.boundingBox)),zl.applyMatrix4(t.matrixWorld),this.union(zl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zs),zs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xA),Ol.subVectors(this.max,xA),pa.subVectors(t.a,xA),ma.subVectors(t.b,xA),ga.subVectors(t.c,xA),!Uh(Ux,pa,ma,ga,Ol)))return!1;Jr.subVectors(ma,pa),Zr.subVectors(ga,ma),Co.subVectors(pa,ga);let e=[0,-Jr.z,Jr.y,0,-Zr.z,Zr.y,0,-Co.z,Co.y,Jr.z,0,-Jr.x,Zr.z,0,-Zr.x,Co.z,0,-Co.x,-Jr.y,Jr.x,0,-Zr.y,Zr.x,0,-Co.y,Co.x,0];return Uh(e,pa,ma,ga,Ol)?(kl.crossVectors(Jr,Zr),e=[kl.x,kl.y,kl.z],Uh(e,pa,ma,ga,Ol)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wr=[new E,new E,new E,new E,new E,new E,new E,new E],zs=new E,zl=new Os,pa=new E,ma=new E,ga=new E,Jr=new E,Zr=new E,Co=new E,xA=new E,Ol=new E,kl=new E,To=new E,Ux=[1,0,0,0,1,0,0,0,1];function Uh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){To.fromArray(n,r);let a=s.x*Math.abs(To.x)+s.y*Math.abs(To.y)+s.z*Math.abs(To.z),A=t.dot(To),l=e.dot(To),c=i.dot(To);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>a)return!1}return!0}var fi=new E,Hl=new Ie,zx=0,Fn=class extends $s{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=U0,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Tu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Hl.fromBufferAttribute(this,e),Hl.applyMatrix3(t),this.setXY(e,Hl.x,Hl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix3(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix4(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyNormalMatrix(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.transformDirection(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ex(t,this.array)}};var ks=class extends Fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends Fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ne=class extends Fn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ox=new Os,vA=new E,zh=new E,Cs=class{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ox.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vA.subVectors(t,this.center);let e=vA.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vA,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vA.copy(t.center).add(zh)),this.expandByPoint(vA.copy(t.center).sub(zh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kx=0,Ss=new qe,Oh=new qn,xa=new E,cs=new Os,yA=new Os,Ys=new E,Vl=new E,Gl=new E,pn=class n extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_x(t)?$r:ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ss.makeRotationFromQuaternion(t),this.applyMatrix4(Ss),this}rotateX(t){return Ss.makeRotationX(t),this.applyMatrix4(Ss),this}rotateY(t){return Ss.makeRotationY(t),this.applyMatrix4(Ss),this}rotateZ(t){return Ss.makeRotationZ(t),this.applyMatrix4(Ss),this}translate(t,e,i){return Ss.makeTranslation(t,e,i),this.applyMatrix4(Ss),this}scale(t,e,i){return Ss.makeScale(t,e,i),this.applyMatrix4(Ss),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];cs.setFromBufferAttribute(r),this.morphTargetsRelative?(Vl.addVectors(this.boundingBox.min,cs.min),Gl.addVectors(this.boundingBox.max,cs.max),this.boundingBox.expandByPoint(Vl),this.boundingBox.expandByPoint(Gl)):(this.boundingBox.expandByPoint(cs.min),this.boundingBox.expandByPoint(cs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){let i=this.boundingSphere.center;if(cs.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yA.setFromBufferAttribute(a),this.morphTargetsRelative?(Vl.addVectors(cs.min,yA.min),Gl.addVectors(cs.max,yA.max),cs.expandByPoint(Vl),cs.expandByPoint(Gl)):(cs.expandByPoint(yA.min),cs.expandByPoint(yA.max))}cs.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ys.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ys));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],A=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Ys.fromBufferAttribute(a,l),A&&(xa.fromBufferAttribute(t,l),Ys.add(xa)),s=Math.max(s,i.distanceToSquared(Ys))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],A=[],l=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new E,A[T]=new E;let c=new E,f=new E,h=new E,d=new Ie,p=new Ie,x=new Ie,g=new E,m=new E;function y(T,w,U){l[T]=l[w]=l[U]=1,c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,U),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,U),f.sub(c),h.sub(c),p.sub(d),x.sub(d);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(D),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(D),a[T].add(g),a[w].add(g),a[U].add(g),A[T].add(m),A[w].add(m),A[U].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let T=0,w=P.length;T<w;++T){let U=P[T],D=U.start,N=U.count;for(let F=D,G=Math.min(t.count,D+N);F<G;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new E,C=new E,b=new E,v=new E;function I(T){b.fromBufferAttribute(s,T),v.copy(b);let w=a[T];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),C.crossVectors(v,w);let D=C.dot(A[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,D)}for(let T=0,w=i.count;T<w;++T)l[T]&&I(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new E,r=new E,o=new E,a=new E,A=new E,l=new E,c=new E,f=new E;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(i,p),A.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(c),A.add(c),l.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,A.x,A.y,A.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ys.fromBufferAttribute(t,e),Ys.normalize(),t.setXYZ(e,Ys.x,Ys.y,Ys.z)}toNonIndexed(){function t(a,A){let l=a.array,c=a.itemSize,f=a.normalized,h=new l.constructor(A.length*c),d=0,p=0;for(let x=0,g=A.length;x<g;x++){a.isInterleavedBufferAttribute?d=A[x]*a.data.stride+a.offset:d=A[x]*c;for(let m=0;m<c;m++)h[p++]=l[d++]}return new Fn(h,c,f)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let A=s[a],l=t(A,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let A=[],l=r[a];for(let c=0,f=l.length;c<f;c++){let h=l[c],d=t(h,i);A.push(d)}e.morphAttributes[a]=A}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(t[l]=A[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let A in i){let l=i[A];t.data.attributes[A]=l.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];c.push(d.toJSON(t.data))}c.length>0&&(s[A]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],f=r[l];for(let h=0,d=f.length;h<d;h++)c.push(f[h].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,c=o.length;l<c;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kh=new E,Hx=new E,Vx=new Ke,fs=class{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kh.subVectors(i,e).cross(Hx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vx.getNormalMatrix(t),s=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gx=0,Hs=class extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Xa(),this.name="",this.type="Material",this.blending=Ha,this.side=oo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=au,this.blendEquation=Oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dc,this.stencilZFail=dc,this.stencilZPass=dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new fs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var br=new E,Hh=new E,Xl=new E,Wl=new E,Do=class{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,br)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=br.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(br.copy(this.origin).addScaledVector(this.direction,e),br.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Hh.copy(t).add(e).multiplyScalar(.5),Xl.copy(e).sub(t).normalize(),Wl.copy(this.origin).sub(Hh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xl),a=Wl.dot(this.direction),A=-Wl.dot(Xl),l=Wl.lengthSq(),c=Math.abs(1-o*o),f,h,d,p;if(c>0)if(f=o*A-a,h=o*a-A,p=r*c,f>=0)if(h>=-p)if(h<=p){let x=1/c;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*A)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*A)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*A)+l;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-A),r),d=-f*f+h*(h+2*A)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-A),r),d=h*(h+2*A)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-A),r),d=-f*f+h*(h+2*A)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*A)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hh).addScaledVector(Xl,h),d}intersectSphere(t,e){if(t.radius<0)return null;br.subVectors(t.center,this.origin);let i=br.dot(this.direction),s=br.dot(br)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,A=i+o;return A<0?null:a<0?this.at(A,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,A,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),c>=0?(r=(t.min.y-h.y)*c,o=(t.max.y-h.y)*c):(r=(t.max.y-h.y)*c,o=(t.min.y-h.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,A=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,A=(t.min.z-h.z)*f),i>A||a>s)||((a>i||i!==i)&&(i=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,br)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,A=a.x,l=a.y,c=a.z,f=t.x-o.x,h=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=i.x-o.x,y=i.y-o.y,P=i.z-o.z,M=Math.abs(A),C=Math.abs(l),b=Math.abs(c),v,I,T,w,U,D,N,F,G,Y,V,X;if(M>=C&&M>=b?(T=A,D=f,G=p,X=m,A>=0?(v=l,I=c,w=h,U=d,N=x,F=g,Y=y,V=P):(v=c,I=l,w=d,U=h,N=g,F=x,Y=P,V=y)):C>=b?(T=l,D=h,G=x,X=y,l>=0?(v=c,I=A,w=d,U=f,N=g,F=p,Y=P,V=m):(v=A,I=c,w=f,U=d,N=p,F=g,Y=m,V=P)):(T=c,D=d,G=g,X=P,c>=0?(v=A,I=l,w=f,U=h,N=p,F=x,Y=m,V=y):(v=l,I=A,w=h,U=f,N=x,F=p,Y=y,V=m)),T===0)return null;let $=v/T,et=I/T,ot=1/T,xt=w-$*D,Vt=U-et*D,rt=N-$*G,k=F-et*G,W=Y-$*X,tt=V-et*X,nt=W*k-tt*rt,gt=xt*tt-Vt*W,mt=rt*Vt-k*xt;if(s){if(nt<0||gt<0||mt<0)return null}else if((nt<0||gt<0||mt<0)&&(nt>0||gt>0||mt>0))return null;let ct=nt+gt+mt;if(ct===0)return null;let st=ot*(nt*D+gt*G+mt*X);return(ct>0?st<0:st>0)?null:this.at(st/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hn=class extends Hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rp=new qe,Po=new Do,Ql=new Cs,Dp=new E,ql=new E,Yl=new E,Jl=new E,Ip=new E,Bp=new E,Lp=new E,Zl=new Ie,Kl=new Ie,jl=new Ie,Vh=new en,$l=new en,Np=new E,tc=new E,De=class extends qn{constructor(t=new pn,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let A=this.morphTargetInfluences;if(o&&A){$l.setScalar(0);for(let l=0,c=o.length;l<c;l++){let f=A[l];f!==0&&(Vh.fromBufferAttribute(o[l],e),a?$l.addScaledVector(Vh,f):$l.addScaledVector(Vh.sub(i),f))}i.add($l)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),Po.copy(t.ray).recast(t.near),!(Ql.containsPoint(Po.origin)===!1&&(Po.intersectSphere(Ql,Dp)===null||Po.origin.distanceToSquared(Dp)>(t.far-t.near)**2))&&(Rp.copy(r).invert(),Po.copy(t.ray).applyMatrix4(Rp),!(i.boundingBox!==null&&Po.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Po)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),P=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,C=P;M<C;M+=3){let b=a.getX(M),v=a.getX(M+1),I=a.getX(M+2);s=ec(this,m,t,i,l,c,f,b,v,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),P=a.getX(g+1),M=a.getX(g+2);s=ec(this,o,t,i,l,c,f,y,P,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),P=Math.min(A.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,C=P;M<C;M+=3){let b=M,v=M+1,I=M+2;s=ec(this,m,t,i,l,c,f,b,v,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(A.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,P=g+1,M=g+2;s=ec(this,o,t,i,l,c,f,y,P,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Xx(n,t,e,i,s,r,o,a){let A;if(t.side===yi?A=i.intersectTriangle(o,r,s,!0,a):A=i.intersectTriangle(s,r,o,t.side===oo,a),A===null)return null;tc.copy(a),tc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(tc);return l<e.near||l>e.far?null:{distance:l,point:tc.clone(),object:n}}function ec(n,t,e,i,s,r,o,a,A,l){n.getVertexAttribute("position",a,ql),n.getVertexAttribute("position",A,Yl),n.getVertexAttribute("position",l,Jl);let c=Xx(n,t,e,i,ql,Yl,Jl,Np);if(c){let f=new E;BA.getBarycoord(Np,ql,Yl,Jl,f),s&&(n.getVertexAttribute("uv",a,Zl),n.getVertexAttribute("uv",A,Kl),n.getVertexAttribute("uv",l,jl),c.uv=new Ie().addScaledVector(Zl,f.x).addScaledVector(Kl,f.y).addScaledVector(jl,f.z)),r&&(n.getVertexAttribute("uv1",a,Zl),n.getVertexAttribute("uv1",A,Kl),n.getVertexAttribute("uv1",l,jl),c.uv1=new Ie().addScaledVector(Zl,f.x).addScaledVector(Kl,f.y).addScaledVector(jl,f.z)),o&&(n.getVertexAttribute("normal",a,Ip),n.getVertexAttribute("normal",A,Bp),n.getVertexAttribute("normal",l,Lp),c.normal=new E().addScaledVector(Ip,f.x).addScaledVector(Bp,f.y).addScaledVector(Lp,f.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:A,c:l,normal:new E,materialIndex:0};BA.getNormal(ql,Yl,Jl,h.normal),c.face=h,c.barycoord=f}return c}var _A=new en,Fp=new en,Up=new en,zp=new en,MA=new en,nc=new E,Gh=new Cs,Op=new qe,Xh=new Do,Io=class extends De{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Os),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,nc),this.boundingBox.expandByPoint(nc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,nc),this.boundingSphere.expandByPoint(nc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gh.copy(this.boundingSphere),Gh.applyMatrix4(s),t.ray.intersectsSphere(Gh)!==!1&&(Op.copy(s).invert(),Xh.copy(t.ray).applyMatrix4(Op),!(this.boundingBox!==null&&Xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Xh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(MA.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,MA),i.x=MA.x,i.y=MA.y,i.z=MA.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new en,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===C0?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Fp.fromBufferAttribute(s.attributes.skinIndex,t),Up.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(_A.copy(e),e.set(0,0,0,0)):(_A.set(e.x,e.y,e.z,1),e.set(0,0,0)),_A.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Up.getComponent(r);if(o!==0){let a=Fp.getComponent(r);zp.copy(_A).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(zp,o)}}return e.isVector4&&(e.w=_A.w),e.applyMatrix4(this.bindMatrixInverse)}},to=class extends qn{constructor(){super(),this.isBone=!0,this.type="Bone"}},tr=class extends Li{constructor(t=null,e=1,i=1,s,r,o,a,A,l=Nn,c=Nn,f,h){super(null,o,a,A,l,c,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kp=new qe,Wx=new qe,Bo=class n{constructor(t=[],e=[]){this.uuid=Xa(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new qe;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Wx;kp.multiplyMatrices(a,e[r]),kp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new tr(e,t,t,Fi,_i);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(ke("Skeleton: No bone found with UUID:",r),o=new to),this.bones.push(o),this.boneInverses.push(new qe().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},eo=class extends Fn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},va=new qe,Hp=new qe,ic=[],Vp=new Os,Qx=new qe,wA=new De,bA=new Cs,er=class extends De{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new eo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,va),Vp.copy(t.boundingBox).applyMatrix4(va),this.boundingBox.union(Vp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,va),bA.copy(t.boundingSphere).applyMatrix4(va),this.boundingSphere.union(bA)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(wA.geometry=this.geometry,wA.material=this.material,wA.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bA.copy(this.boundingSphere),bA.applyMatrix4(i),t.ray.intersectsSphere(bA)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,va),Hp.multiplyMatrices(i,va),wA.matrixWorld=Hp,wA.raycast(t,ic);for(let o=0,a=ic.length;o<a;o++){let A=ic[o];A.instanceId=r,A.object=this,e.push(A)}ic.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(s*this.count),s,this.count,jc,_i));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*t;return r[A]=a,r.set(i,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ro=new Cs,qx=new Ie(.5,.5),sc=new E,no=class{constructor(t=new fs,e=new fs,i=new fs,s=new fs,r=new fs,o=new fs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Es,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],A=r[2],l=r[3],c=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],P=r[13],M=r[14],C=r[15];if(s[0].setComponents(l-o,d-c,m-p,C-y).normalize(),s[1].setComponents(l+o,d+c,m+p,C+y).normalize(),s[2].setComponents(l+a,d+f,m+x,C+P).normalize(),s[3].setComponents(l-a,d-f,m-x,C-P).normalize(),i)s[4].setComponents(A,h,g,M).normalize(),s[5].setComponents(l-A,d-h,m-g,C-M).normalize();else if(s[4].setComponents(l-A,d-h,m-g,C-M).normalize(),e===Es)s[5].setComponents(l+A,d+h,m+g,C+M).normalize();else if(e===Ca)s[5].setComponents(A,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ro.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ro.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ro)}intersectsSprite(t){Ro.center.set(0,0,0);let e=qx.distanceTo(t.center);return Ro.radius=.7071067811865476+e,Ro.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ro)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(sc.x=s.normal.x>0?t.max.x:t.min.x,sc.y=s.normal.y>0?t.max.y:t.min.y,sc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gp=new qe,Tc=class n{constructor(){this.coordinateSystem=Es,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new no),i[s].setFromProjectionMatrix(Gp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new no),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Lo=class extends Hs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pc=new E,Rc=new E,Xp=new qe,SA=new Do,rc=new Cs,Wh=new E,Wp=new E,Dc=class extends qn{constructor(t=new pn,e=new Lo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Pc.fromBufferAttribute(e,s-1),Rc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Pc.distanceTo(Rc);t.setAttribute("lineDistance",new Ne(i,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,t.ray.intersectsSphere(rc)===!1)return;Xp.copy(s).invert(),SA.copy(t.ray).applyMatrix4(Xp);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=c.getX(x),y=c.getX(x+1),P=oc(this,t,SA,A,m,y,x);P&&e.push(P)}if(this.isLineLoop){let x=c.getX(p-1),g=c.getX(d),m=oc(this,t,SA,A,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=oc(this,t,SA,A,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=oc(this,t,SA,A,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function oc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Pc.fromBufferAttribute(a,s),Rc.fromBufferAttribute(a,r),e.distanceSqToSegment(Pc,Rc,Wh,Wp)>i)return;Wh.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Wh);if(!(l<t.near||l>t.far))return{distance:l,point:Wp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Qp=new E,qp=new E,Ia=class extends Dc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Qp.fromBufferAttribute(e,s),qp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Qp.distanceTo(qp);t.setAttribute("lineDistance",new Ne(i,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ba=class extends Hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yp=new qe,jh=new Do,ac=new Cs,Ac=new E,LA=class extends qn{constructor(t=new pn,e=new Ba){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,t.ray.intersectsSphere(ac)===!1)return;Yp.copy(s).invert(),jh.copy(t.ray).applyMatrix4(Yp);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=i.index,f=i.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=h,x=d;p<x;p++){let g=l.getX(p);Ac.fromBufferAttribute(f,g),Jp(Ac,g,A,s,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,x=d;p<x;p++)Ac.fromBufferAttribute(f,p),Jp(Ac,p,A,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jp(n,t,e,i,s,r,o){let a=jh.distanceSqToPoint(n);if(a<e){let A=new E;jh.closestPointToPoint(n,A),A.applyMatrix4(i);let l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:A,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var NA=class extends Li{constructor(t=[],e=Cr,i,s,r,o,a,A,l,c){super(t,e,i,s,r,o,a,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hi=class extends Li{constructor(t,e,i,s,r,o,a,A,l){super(t,e,i,s,r,o,a,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vs=class extends Li{constructor(t,e,i=ds,s,r,o,a=Nn,A=Nn,l,c=js,f=1){if(c!==js&&c!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,A,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ra(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},FA=class extends Vs{constructor(t,e=ds,i=Cr,s,r,o=Nn,a=Nn,A,l=js){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,i,s,r,o,a,A,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},UA=class extends Li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class n extends pn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],l=[],c=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(A),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(f,2));function p(x,g,m,y,P,M,C,b,v,I,T){let w=M/v,U=C/I,D=M/2,N=C/2,F=b/2,G=v+1,Y=I+1,V=0,X=0,$=new E;for(let et=0;et<Y;et++){let ot=et*U-N;for(let xt=0;xt<G;xt++){let Vt=xt*w-D;$[x]=Vt*y,$[g]=ot*P,$[m]=F,l.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[m]=b>0?1:-1,c.push($.x,$.y,$.z),f.push(xt/v),f.push(1-et/I),V+=1}}for(let et=0;et<I;et++)for(let ot=0;ot<v;ot++){let xt=h+ot+G*et,Vt=h+ot+G*(et+1),rt=h+(ot+1)+G*(et+1),k=h+(ot+1)+G*et;A.push(xt,Vt,k),A.push(Vt,rt,k),X+=6}a.addGroup(d,X,T),d+=X,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nr=class n extends pn{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],A=[],l=[],c=e/2,f=Math.PI/2*t,h=e,d=2*f+h,p=i*2+r,x=s+1,g=new E,m=new E;for(let y=0;y<=p;y++){let P=0,M=0,C=0,b=0;if(y<=i){let T=y/i,w=T*Math.PI/2;M=-c-t*Math.cos(w),C=t*Math.sin(w),b=-t*Math.cos(w),P=T*f}else if(y<=i+r){let T=(y-i)/r;M=-c+T*e,C=t,b=0,P=f+T*h}else{let T=(y-i-r)/i,w=T*Math.PI/2;M=c+t*Math.sin(w),C=t*Math.cos(w),b=t*Math.sin(w),P=f+h+T*f}let v=Math.max(0,Math.min(1,P/d)),I=0;y===0?I=-.5/s:y===p&&(I=.5/s);for(let T=0;T<=s;T++){let w=T/s,U=w*Math.PI*2,D=Math.sin(U),N=Math.cos(U);m.x=-C*N,m.y=M,m.z=C*D,a.push(m.x,m.y,m.z),g.set(-C*N,b,C*D),g.normalize(),A.push(g.x,g.y,g.z),l.push(w+I,v)}if(y>0){let T=(y-1)*x;for(let w=0;w<s;w++){let U=T+w,D=T+w+1,N=y*x+w,F=y*x+w+1;o.push(U,D,N),o.push(D,F,N)}}}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(A,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},No=class n extends pn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],A=[],l=new E,c=new Ie;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[h]/t+1)/2,c.y=(o[h+1]/t+1)/2,A.push(c.x,c.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hs=class n extends pn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],h=[],d=[],p=0,x=[],g=i/2,m=0;y(),o===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(c),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function y(){let M=new E,C=new E,b=0,v=(e-t)/i;for(let I=0;I<=r;I++){let T=[],w=I/r,U=w*(e-t)+t;for(let D=0;D<=s;D++){let N=D/s,F=N*A+a,G=Math.sin(F),Y=Math.cos(F);C.x=U*G,C.y=-w*i+g,C.z=U*Y,f.push(C.x,C.y,C.z),M.set(G,v,Y).normalize(),h.push(M.x,M.y,M.z),d.push(N,1-w),T.push(p++)}x.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){let w=x[T][I],U=x[T+1][I],D=x[T+1][I+1],N=x[T][I+1];(t>0||T!==0)&&(c.push(w,U,N),b+=3),(e>0||T!==r-1)&&(c.push(U,D,N),b+=3)}l.addGroup(m,b,0),m+=b}function P(M){let C=p,b=new Ie,v=new E,I=0,T=M===!0?t:e,w=M===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*w,0),h.push(0,w,0),d.push(.5,.5),p++;let U=p;for(let D=0;D<=s;D++){let F=D/s*A+a,G=Math.cos(F),Y=Math.sin(F);v.x=T*Y,v.y=g*w,v.z=T*G,f.push(v.x,v.y,v.z),h.push(0,w,0),b.x=G*.5+.5,b.y=Y*.5*w+.5,d.push(b.x,b.y),p++}for(let D=0;D<s;D++){let N=C+D,F=U+D;M===!0?c.push(F,F+1,N):c.push(F+1,F,N),I+=3}l.addGroup(m,I,M===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zA=class n extends pn{constructor(t=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ln(s,0,Math.PI*2);let r=[],o=[],a=[],A=[],l=[],c=1/e,f=new E,h=new Ie,d=new E,p=new E,x=new E,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),A.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),A.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),A.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let P=i+y*c*s,M=Math.sin(P),C=Math.cos(P);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*M,f.y=t[b].y,f.z=t[b].x*C,o.push(f.x,f.y,f.z),h.x=y/e,h.y=b/(t.length-1),a.push(h.x,h.y);let v=A[3*b+0]*M,I=A[3*b+1],T=A[3*b+0]*C;l.push(v,I,T)}}for(let y=0;y<e;y++)for(let P=0;P<t.length-1;P++){let M=P+y*t.length,C=M,b=M+t.length,v=M+t.length+1,I=M+1;r.push(C,b,I),r.push(v,I,b)}this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(a,2)),this.setAttribute("normal",new Ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var si=class n extends pn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),A=Math.floor(s),l=a+1,c=A+1,f=t/a,h=e/A,d=[],p=[],x=[],g=[];for(let m=0;m<c;m++){let y=m*h-o;for(let P=0;P<l;P++){let M=P*f-r;p.push(M,-y,0),x.push(0,0,1),g.push(P/a),g.push(1-m/A)}}for(let m=0;m<A;m++)for(let y=0;y<a;y++){let P=y+l*m,M=y+l*(m+1),C=y+1+l*(m+1),b=y+1+l*m;d.push(P,M,b),d.push(M,C,b)}this.setIndex(d),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zi=class n extends pn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let A=Math.min(o+a,Math.PI),l=0,c=[],f=new E,h=new E,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],P=m/i,M=o+P*a,C=t*Math.cos(M),b=Math.sqrt(t*t-C*C),v=0;m===0&&o===0?v=.5/e:m===i&&A===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){let T=I/e,w=s+T*r;f.x=-b*Math.cos(w),f.y=C,f.z=b*Math.sin(w),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(T+v,1-P),y.push(l++)}c.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let P=c[m][y+1],M=c[m][y],C=c[m+1][y],b=c[m+1][y+1];(m!==0||o>0)&&d.push(P,M,b),(m!==i-1||A<Math.PI)&&d.push(M,C,b)}this.setIndex(d),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var La=class n extends pn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let A=[],l=[],c=[],f=[],h=new E,d=new E,p=new E;for(let x=0;x<=i;x++){let g=o+x/i*a;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),f.push(m/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,P=(s+1)*(x-1)+g,M=(s+1)*x+g;A.push(m,y,M),A.push(y,P,M)}this.setIndex(A),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ho(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Zp(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Zp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ui(n){let t={};for(let e=0;e<n.length;e++){let i=Ho(n[e]);for(let s in i)t[s]=i[s]}return t}function Zp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Yx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dn.workingColorSpace}var Lf={clone:Ho,merge:Ui},Jx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ki=class extends Hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jx,this.fragmentShader=Zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ho(t.uniforms),this.uniformsGroups=Yx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new le().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new E().fromArray(s.value);break;case"v4":this.uniforms[i].value=new en().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new qe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ic=class extends Ki{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends Hs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fo=class extends Hs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=qc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Na=class extends Hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bc=class extends Hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ya(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function lc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var io=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let A=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===A)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lc=class extends io{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,a=2*e-i;break;case Kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(A===void 0)switch(this.getSettings_().endingEnd){case Zh:o=t,A=2*i-e;break;case Kh:o=1,A=i+s[1]-s[0];break;default:o=t-1,A=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(A-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,y=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,P=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let C=0;C!==a;++C)r[C]=m*o[c+C]+y*o[l+C]+P*o[A+C]+M*o[f+C];return r}},Nc=class extends io{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=(i-e)/(s-e),f=1-c;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[A+h]*c;return r}},Fc=class extends io{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Uc=class extends io{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=this.inTangents,f=this.outTangents;if(!c||!f){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[A+g]*p;return r}let h=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[l+p],g=o[A+p],m=d*h+p*2,y=f[m],P=f[m+1],M=t*h+p*2,C=c[M],b=c[M+1],v=jx(i,e,y,C,s);r[p]=G0(v,x,P,b,g)}return r}};function G0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Kx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function jx(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=G0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let A=Kx(r,t,e,i,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-a/A))}return r}var us=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ya(e,this.TimeBufferType),this.values=ya(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ya(t.times,Array),values:ya(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),lc(t.settings)&&(i.settings={inTangents:ya(t.settings.inTangents,Array),outTangents:ya(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Uc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case EA:e=this.InterpolantFactoryMethodDiscrete;break;case bc:e=this.InterpolantFactoryMethodLinear;break;case uc:e=this.InterpolantFactoryMethodSmooth;break;case Yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return EA;case this.InterpolantFactoryMethodLinear:return bc;case this.InterpolantFactoryMethodSmooth:return uc;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;lc(this.settings)&&(Kp(this.settings.inTangents,t),Kp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;lc(this.settings)&&(jp(this.settings.inTangents,t),jp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let A=i[a];if(typeof A=="number"&&isNaN(A)){Qe("KeyframeTrack: Time is not a valid number.",this,a,A),t=!1;break}if(o!==null&&o>A){Qe("KeyframeTrack: Out of order keys.",this,a,A,o),t=!1;break}o=A}if(s!==void 0&&wx(s))for(let a=0,A=s.length;a!==A;++a){let l=s[a];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uc,r=t.length-1,o=1;for(let a=1;a<r;++a){let A=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(s)A=!0;else{let f=a*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[h+p]||x!==e[d+p]){A=!0;break}}}if(A){if(a!==o){t[o]=t[a];let f=a*i,h=o*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,A=o*i,l=0;l!==i;++l)e[A+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,lc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function jp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}us.prototype.ValueTypeName="";us.prototype.TimeBufferType=Float32Array;us.prototype.ValueBufferType=Float32Array;us.prototype.DefaultInterpolation=bc;var so=class extends us{constructor(t,e,i){super(t,e,i)}};so.prototype.ValueTypeName="bool";so.prototype.ValueBufferType=Array;so.prototype.DefaultInterpolation=EA;so.prototype.InterpolantFactoryMethodLinear=void 0;so.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends us{constructor(t,e,i,s){super(t,e,i,s)}};zc.prototype.ValueTypeName="color";var Oc=class extends us{constructor(t,e,i,s){super(t,e,i,s)}};Oc.prototype.ValueTypeName="number";var kc=class extends io{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(i-e)/(s-e),l=t*a;for(let c=l+a;l!==c;l+=4)He.slerpFlat(r,0,o,l-a,o,l,A);return r}},OA=class extends us{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}};OA.prototype.ValueTypeName="quaternion";OA.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends us{constructor(t,e,i){super(t,e,i)}};ro.prototype.ValueTypeName="string";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=EA;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends us{constructor(t,e,i,s){super(t,e,i,s)}};Hc.prototype.ValueTypeName="vector";var pc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&($p(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!$p(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function $p(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Vc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,A,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);return f!==-1&&l.splice(f,2),this},this.getHandler=function(c){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},X0=new Vc,Fa=class{constructor(t){this.manager=t!==void 0?t:X0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=new WeakMap,Gc=class extends Fa{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=pc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=_a.get(o);f===void 0&&(f=[],_a.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Ta("img");function A(){c(),e&&e(this);let f=_a.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}_a.delete(this),r.manager.itemEnd(t)}function l(f){c(),s&&s(f),pc.remove(`image:${t}`);let h=_a.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}_a.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",A,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pc.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var kA=class extends Fa{constructor(t){super(t)}load(t,e,i,s){let r=new Li,o=new Gc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Ua=class extends qn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},HA=class extends Ua{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Qh=new qe,t0=new E,e0=new E,VA=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;t0.setFromMatrixPosition(t.matrixWorld),e.position.copy(t0),e0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(e0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Qh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ca||t.reversedDepth?e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},cc=new E,fc=new He,Js=new E,Uo=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Es,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(cc,fc,Js),Js.x===1&&Js.y===1&&Js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,fc,Js.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(cc,fc,Js),Js.x===1&&Js.y===1&&Js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,fc,Js.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Kr=new E,n0=new Ie,i0=new Ie,Bi=class extends Uo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=PA*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return PA*2*Math.atan(Math.tan(yh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kr.x,Kr.y).multiplyScalar(-t/Kr.z),Kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kr.x,Kr.y).multiplyScalar(-t/Kr.z)}getViewSize(t,e){return this.getViewBounds(t,n0,i0),e.subVectors(i0,n0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/A,e-=o.offsetY*i/l,s*=o.width/A,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$h=class extends VA{constructor(){super(new Bi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=PA*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},GA=class extends Ua{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new $h}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var XA=class extends Uo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,A=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends VA{constructor(){super(new XA(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends Ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ma=-90,wa=1,Oa=class extends qn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bi(Ma,wa,t,e);s.layers=this.layers,this.add(s);let r=new Bi(Ma,wa,t,e);r.layers=this.layers,this.add(r);let o=new Bi(Ma,wa,t,e);o.layers=this.layers,this.add(o);let a=new Bi(Ma,wa,t,e);a.layers=this.layers,this.add(a);let A=new Bi(Ma,wa,t,e);A.layers=this.layers,this.add(A);let l=new Bi(Ma,wa,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,A]=e;for(let l of e)this.remove(l);if(t===Es)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,l,c]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(f,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Xc=class extends Bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ru="\\[\\]\\.:\\/",$x=new RegExp("["+Ru+"]","g"),Du="[^"+Ru+"]",t1="[^"+Ru.replace("\\.","")+"]",e1=/((?:WC+[\/:])*)/.source.replace("WC",Du),n1=/(WCOD+)?/.source.replace("WCOD",t1),i1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),s1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),r1=new RegExp("^"+e1+n1+i1+s1+"$"),o1=["material","materials","bones","map"],hc=["__proto__","constructor","prototype"],eu=class{constructor(t,e,i){let s=i||On.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},On=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($x,"")}static parseTrackName(t){let e=r1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);o1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let A=i(a.children);if(A)return A}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(hc.includes(i)||hc.includes(e.objectIndex)||hc.includes(s)||hc.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};On.Composite=eu;On.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};On.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};On.prototype.GetterByBindingType=[On.prototype._getValue_direct,On.prototype._getValue_array,On.prototype._getValue_arrayElement,On.prototype._getValue_toArray];On.prototype.SetterByBindingTypeAndVersioning=[[On.prototype._setValue_direct,On.prototype._setValue_direct_setNeedsUpdate,On.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[On.prototype._setValue_array,On.prototype._setValue_array_setNeedsUpdate,On.prototype._setValue_array_setMatrixWorldNeedsUpdate],[On.prototype._setValue_arrayElement,On.prototype._setValue_arrayElement_setNeedsUpdate,On.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[On.prototype._setValue_fromArray,On.prototype._setValue_fromArray_setNeedsUpdate,On.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pb=new Float32Array(1);var Uu=class Uu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Uu.prototype.isMatrix2=!0;var nu=Uu;function Iu(n,t,e,i){let s=a1(i);switch(e){case yu:return n*t;case jc:return n*t/s.components*s.byteLength;case $c:return n*t/s.components*s.byteLength;case Ao:return n*t*2/s.components*s.byteLength;case tf:return n*t*2/s.components*s.byteLength;case _u:return n*t*3/s.components*s.byteLength;case Fi:return n*t*4/s.components*s.byteLength;case ef:return n*t*4/s.components*s.byteLength;case YA:case JA:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ZA:case KA:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sf:case of:return Math.max(n,16)*Math.max(t,8)/4;case nf:case rf:return Math.max(n,8)*Math.max(t,8)/2;case af:case Af:case cf:case ff:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lf:case jA:case hf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case df:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case pf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case yf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _f:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Mf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ef:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Cf:case Tf:case Pf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rf:case Df:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $A:case If:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a1(n){switch(n){case Ei:case mu:return{byteLength:1,components:1};case Ga:case gu:case Ni:return{byteLength:2,components:1};case Zc:case Kc:return{byteLength:2,components:4};case ds:case Jc:case _i:return{byteLength:4,components:1};case xu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window!="undefined"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);function hm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function d1(n){let t=new WeakMap;function e(A,l){let c=A.array,f=A.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),A.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:A.version,size:h}}function i(A,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,A),h.length===0)n.bufferSubData(c,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];n.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),t.get(A)}function o(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=t.get(A);l&&(n.deleteBuffer(l.buffer),t.delete(A))}function a(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let f=t.get(A);(!f||f.version<A.version)&&t.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let c=t.get(A);if(c===void 0)t.set(A,e(A,l));else if(c.version<A.version){if(c.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,A,l),c.version=A.version}}return{get:r,remove:o,update:a}}var p1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m1=`#ifdef USE_ALPHAHASH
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
#endif`,g1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_1=`#ifdef USE_AOMAP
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
#endif`,M1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w1=`#ifdef USE_BATCHING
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
#endif`,b1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T1=`#ifdef USE_IRIDESCENCE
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
#endif`,P1=`#ifdef USE_BUMPMAP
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
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z1=`#define PI 3.141592653589793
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
} // validated`,O1=`vec3 transformedNormal = objectNormal;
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
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X1="gl_FragColor = linearToOutputTexel( gl_FragColor );",W1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ev=`#ifdef USE_GRADIENTMAP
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
}`,nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ov=`#ifdef USE_ANISOTROPY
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
#endif`,av=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fv=`PhysicalMaterial material;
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
#endif`,hv=`uniform sampler2D dfgLUT;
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
}`,uv=`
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
#endif`,dv=`#if defined( RE_IndirectDiffuse )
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
#endif`,pv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_v=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bv=`#if defined( USE_POINTS_UV )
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
#endif`,Sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ev=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rv=`#ifdef USE_MORPHTARGETS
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
#endif`,Dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Uv=`#ifdef USE_NORMALMAP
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
#endif`,zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$v=`float getShadowMask() {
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
}`,ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ay=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,py=`uniform sampler2D t2D;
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform float backgroundBlurriness;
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`#include <common>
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
}`,_y=`#if DEPTH_PACKING == 3200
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
}`,My=`#define DISTANCE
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
}`,wy=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`uniform float scale;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Py=`uniform vec3 diffuse;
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
}`,Ry=`#define LAMBERT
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
}`,Dy=`#define LAMBERT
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
}`,Iy=`#define MATCAP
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
}`,By=`#define MATCAP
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
}`,Ly=`#define NORMAL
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
}`,Ny=`#define NORMAL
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
}`,Fy=`#define PHONG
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
}`,Uy=`#define PHONG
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
}`,zy=`#define STANDARD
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
}`,Oy=`#define STANDARD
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
}`,ky=`#define TOON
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
}`,Hy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,Wy=`uniform vec3 color;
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
}`,Qy=`uniform float rotation;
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
}`,qy=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:p1,alphahash_pars_fragment:m1,alphamap_fragment:g1,alphamap_pars_fragment:x1,alphatest_fragment:v1,alphatest_pars_fragment:y1,aomap_fragment:_1,aomap_pars_fragment:M1,batching_pars_vertex:w1,batching_vertex:b1,begin_vertex:S1,beginnormal_vertex:E1,bsdfs:C1,iridescence_fragment:T1,bumpmap_pars_fragment:P1,clipping_planes_fragment:R1,clipping_planes_pars_fragment:D1,clipping_planes_pars_vertex:I1,clipping_planes_vertex:B1,color_fragment:L1,color_pars_fragment:N1,color_pars_vertex:F1,color_vertex:U1,common:z1,defaultnormal_vertex:O1,displacementmap_pars_vertex:k1,displacementmap_vertex:H1,emissivemap_fragment:V1,emissivemap_pars_fragment:G1,colorspace_fragment:X1,colorspace_pars_fragment:W1,envmap_fragment:Q1,envmap_common_pars_fragment:q1,envmap_pars_fragment:Y1,envmap_pars_vertex:J1,envmap_physical_pars_fragment:ov,envmap_vertex:Z1,fog_vertex:K1,fog_pars_vertex:j1,fog_fragment:$1,fog_pars_fragment:tv,gradientmap_pars_fragment:ev,lightmap_pars_fragment:nv,lights_lambert_fragment:iv,lights_lambert_pars_fragment:sv,lights_pars_begin:rv,lights_toon_fragment:av,lights_toon_pars_fragment:Av,lights_phong_fragment:lv,lights_phong_pars_fragment:cv,lights_physical_fragment:fv,lights_physical_pars_fragment:hv,lights_fragment_begin:uv,lights_fragment_maps:dv,lights_fragment_end:pv,lightprobes_pars_fragment:mv,logdepthbuf_fragment:gv,logdepthbuf_pars_fragment:xv,logdepthbuf_pars_vertex:vv,logdepthbuf_vertex:yv,map_fragment:_v,map_pars_fragment:Mv,map_particle_fragment:wv,map_particle_pars_fragment:bv,metalnessmap_fragment:Sv,metalnessmap_pars_fragment:Ev,morphinstance_vertex:Cv,morphcolor_vertex:Tv,morphnormal_vertex:Pv,morphtarget_pars_vertex:Rv,morphtarget_vertex:Dv,normal_fragment_begin:Iv,normal_fragment_maps:Bv,normal_pars_fragment:Lv,normal_pars_vertex:Nv,normal_vertex:Fv,normalmap_pars_fragment:Uv,clearcoat_normal_fragment_begin:zv,clearcoat_normal_fragment_maps:Ov,clearcoat_pars_fragment:kv,iridescence_pars_fragment:Hv,opaque_fragment:Vv,packing:Gv,premultiplied_alpha_fragment:Xv,project_vertex:Wv,dithering_fragment:Qv,dithering_pars_fragment:qv,roughnessmap_fragment:Yv,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:Zv,shadowmap_pars_vertex:Kv,shadowmap_vertex:jv,shadowmask_pars_fragment:$v,skinbase_vertex:ty,skinning_pars_vertex:ey,skinning_vertex:ny,skinnormal_vertex:iy,specularmap_fragment:sy,specularmap_pars_fragment:ry,tonemapping_fragment:oy,tonemapping_pars_fragment:ay,transmission_fragment:Ay,transmission_pars_fragment:ly,uv_pars_fragment:cy,uv_pars_vertex:fy,uv_vertex:hy,worldpos_vertex:uy,background_vert:dy,background_frag:py,backgroundCube_vert:my,backgroundCube_frag:gy,cube_vert:xy,cube_frag:vy,depth_vert:yy,depth_frag:_y,distance_vert:My,distance_frag:wy,equirect_vert:by,equirect_frag:Sy,linedashed_vert:Ey,linedashed_frag:Cy,meshbasic_vert:Ty,meshbasic_frag:Py,meshlambert_vert:Ry,meshlambert_frag:Dy,meshmatcap_vert:Iy,meshmatcap_frag:By,meshnormal_vert:Ly,meshnormal_frag:Ny,meshphong_vert:Fy,meshphong_frag:Uy,meshphysical_vert:zy,meshphysical_frag:Oy,meshtoon_vert:ky,meshtoon_frag:Hy,points_vert:Vy,points_frag:Gy,shadow_vert:Xy,shadow_frag:Wy,sprite_vert:Qy,sprite_frag:qy},il=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new NA(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new Ki({name:"CubemapFromEquirect",uniforms:Ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yi,blending:Er});r.uniforms.tEquirect.value=e;let o=new De(s,r),a=e.minFilter;return e.minFilter===Tr&&(e.minFilter=ei),new Oa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Uf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Oa(1,10,null),this._boxMesh=new De(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Cr||t.mapping===ao?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=W0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zf(n,t,e){return new il(n,{minFilter:Tr,generateMipmaps:t,type:Ni,colorSpace:CA,depthBuffer:e})}function qa(n,t,e){return new Ki({name:n,uniforms:t,vertexShader:je.cube_vert,fragmentShader:e,side:yi,blending:Er,depthTest:!1,depthWrite:!1})}function W0(n){return qa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Q0(n){return qa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yy=256,q0=256,Jy=512,ku=class{constructor(t){this._cubeMapGenerator=new Uf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Bf(6/r),16),Yy),a=Math.min(2*o,q0),A=2/a,l=2/o,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=zf(o,!1,!1),i.texture.minFilter=ei);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Zy());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*c/A):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Cr||t.mapping===ao?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bf(s),q0),Jy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Zy(){return qa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var he={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},or={basic:{uniforms:Ui([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Ui([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Ui([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Ui([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Ui([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new le(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Ui([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Ui([he.points,he.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Ui([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Ui([he.common,he.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Ui([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Ui([he.sprite,he.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Ui([he.common,he.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Ui([he.lights,he.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};or.physical={uniforms:Ui([or.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Nf={r:0,b:0,g:0},Ky=new qe,um=new Ke;um.set(-1,0,0,0,1,0,0,0,1);function jy(n,t,e,i,s,r){let o=new le(0),a=s===!0?0:1,A,l,c=null,f=0,h=null,d=new WeakMap,p=null;function x(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Cr||v===ao||v===QA||v===qA)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(C):b=t.get(b)}return b}function g(C){let b=C.background,v=d.get(C);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(C,v));let I=C.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==I){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new ku(n)),v.renderTarget=p.fromTexture(b,I,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=I}return v.renderTarget.texture}function m(C){let b=!1,v=x(C);v===null?P(o,a):v&&v.isColor&&(P(v,1),b=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(C,b){let v=x(b);v&&v.isCubeTexture?(l===void 0&&(l=new De(new Pn(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:Ho(or.backgroundCube.uniforms),vertexShader:or.backgroundCube.vertexShader,fragmentShader:or.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(um),l.material.toneMapped=dn.getTransfer(v.colorSpace)!==Tn,(c!==v||f!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=v,f=v.version,h=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(A===void 0&&(A=new De(new si(2,2),new Ki({name:"BackgroundMaterial",uniforms:Ho(or.background.uniforms),vertexShader:or.background.vertexShader,fragmentShader:or.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(A)),A.material.uniforms.t2D.value=v,A.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,A.material.toneMapped=dn.getTransfer(v.colorSpace)!==Tn,v.matrixAutoUpdate===!0&&v.updateMatrix(),A.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||f!==v.version||h!==n.toneMapping)&&(A.material.needsUpdate=!0,c=v,f=v.version,h=n.toneMapping),A.layers.enableAll(),C.unshift(A,A.geometry,A.material,0,0,null))}function P(C,b){C.getRGB(Nf,Pu(n)),e.buffers.color.setClear(Nf.r,Nf.g,Nf.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(C,b=1){o.set(C),a=b,P(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,P(o,a)},render:m,addToRenderList:y,dispose:M}}function $y(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(U,D,N,F,G){let Y=!1,V=f(U,F,N,D);r!==V&&(r=V,l(r.object)),Y=d(U,F,N,G),Y&&p(U,F,N,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(U,D,N,F),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function A(){return n.createVertexArray()}function l(U){return n.bindVertexArray(U)}function c(U){return n.deleteVertexArray(U)}function f(U,D,N,F){let G=F.wireframe===!0,Y=i[D.id];Y===void 0&&(Y={},i[D.id]=Y);let V=U.isInstancedMesh===!0?U.id:0,X=Y[V];X===void 0&&(X={},Y[V]=X);let $=X[N.id];$===void 0&&($={},X[N.id]=$);let et=$[G];return et===void 0&&(et=h(A()),$[G]=et),et}function h(U){let D=[],N=[],F=[];for(let G=0;G<e;G++)D[G]=0,N[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:F,object:U,attributes:{},index:null}}function d(U,D,N,F){let G=r.attributes,Y=D.attributes,V=0,X=N.getAttributes();for(let $ in X)if(X[$].location>=0){let ot=G[$],xt=Y[$];if(xt===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(xt=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(xt=U.instanceColor)),ot===void 0||ot.attribute!==xt||xt&&ot.data!==xt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function p(U,D,N,F){let G={},Y=D.attributes,V=0,X=N.getAttributes();for(let $ in X)if(X[$].location>=0){let ot=Y[$];ot===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));let xt={};xt.attribute=ot,ot&&ot.data&&(xt.data=ot.data),G[$]=xt,V++}r.attributes=G,r.attributesNum=V,r.index=F}function x(){let U=r.newAttributes;for(let D=0,N=U.length;D<N;D++)U[D]=0}function g(U){m(U,0)}function m(U,D){let N=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;N[U]=1,F[U]===0&&(n.enableVertexAttribArray(U),F[U]=1),G[U]!==D&&(n.vertexAttribDivisor(U,D),G[U]=D)}function y(){let U=r.newAttributes,D=r.enabledAttributes;for(let N=0,F=D.length;N<F;N++)D[N]!==U[N]&&(n.disableVertexAttribArray(N),D[N]=0)}function P(U,D,N,F,G,Y,V){V===!0?n.vertexAttribIPointer(U,D,N,G,Y):n.vertexAttribPointer(U,D,N,F,G,Y)}function M(U,D,N,F){x();let G=F.attributes,Y=N.getAttributes(),V=D.defaultAttributeValues;for(let X in Y){let $=Y[X];if($.location>=0){let et=G[X];if(et===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(et=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(et=U.instanceColor)),et!==void 0){let ot=et.normalized,xt=et.itemSize,Vt=t.get(et);if(Vt===void 0)continue;let rt=Vt.buffer,k=Vt.type,W=Vt.bytesPerElement,tt=k===n.INT||k===n.UNSIGNED_INT||et.gpuType===Jc;if(et.isInterleavedBufferAttribute){let nt=et.data,gt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,mt=et.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let ct=0;ct<$.locationSize;ct++)m($.location+ct,nt.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ct=0;ct<$.locationSize;ct++)g($.location+ct);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let ct=0;ct<$.locationSize;ct++)P($.location+ct,xt/$.locationSize,k,ot,gt*W,(mt+xt/$.locationSize*ct)*W,tt)}else{if(et.isInstancedBufferAttribute){for(let nt=0;nt<$.locationSize;nt++)m($.location+nt,et.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let nt=0;nt<$.locationSize;nt++)g($.location+nt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let nt=0;nt<$.locationSize;nt++)P($.location+nt,xt/$.locationSize,k,ot,xt*W,xt/$.locationSize*nt*W,tt)}}else if(V!==void 0){let ot=V[X];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv($.location,ot);break;case 3:n.vertexAttrib3fv($.location,ot);break;case 4:n.vertexAttrib4fv($.location,ot);break;default:n.vertexAttrib1fv($.location,ot)}}}}y()}function C(){T();for(let U in i){let D=i[U];for(let N in D){let F=D[N];for(let G in F){let Y=F[G];for(let V in Y)c(Y[V].object),delete Y[V];delete F[G]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;let D=i[U.id];for(let N in D){let F=D[N];for(let G in F){let Y=F[G];for(let V in Y)c(Y[V].object),delete Y[V];delete F[G]}}delete i[U.id]}function v(U){for(let D in i){let N=i[D];for(let F in N){let G=N[F];if(G[U.id]===void 0)continue;let Y=G[U.id];for(let V in Y)c(Y[V].object),delete Y[V];delete G[U.id]}}}function I(U){for(let D in i){let N=i[D],F=U.isInstancedMesh===!0?U.id:0,G=N[F];if(G!==void 0){for(let Y in G){let V=G[Y];for(let X in V)c(V[X].object),delete V[X];delete G[Y]}delete N[F],Object.keys(N).length===0&&delete i[D]}}}function T(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:I,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function t_(n,t,e){let i;function s(A){i=A}function r(A,l){n.drawArrays(i,A,l),e.update(l,i,1)}function o(A,l,c){c!==0&&(n.drawArraysInstanced(i,A,l,c),e.update(l,i,c))}function a(A,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,A,0,l,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function e_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Fi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let I=v===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ei&&v!==_i&&!I&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function A(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=A(l);c!==l&&(ke("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:P,maxFragmentUniforms:M,maxSamples:C,samples:b}}function n_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new fs,a=new Ke,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=c(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?c(null):l();else{let y=r?0:i,P=y*4,M=m.clippingState||null;A.value=M,M=c(p,h,P,d);for(let C=0;C!==P;++C)M[C]=e[C];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){A.value!==e&&(A.value=e,A.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(f,h,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=A.value,p!==!0||g===null){let m=d+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let P=0,M=d;P!==x;++P,M+=4)o.copy(f[P]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}A.value=g,A.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Y0=256,i_=3,s_=20,dm=256,pm=16,r_=3,o_=new E,a_=new le,Qa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=o_}=r,A=this._renderer;this._setSize(o);let l=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let f=A.autoClear,h=A.autoClearColor,d=A.autoClearDepth,p=A.autoClearStencil,x=t.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,x===null&&(t.background=A.getClearColor(a_));let g=new Oa(i,s,c);return g.position.copy(a),g.update(A,t),A.autoClear=f,A.autoClearColor=h,A.autoClearDepth=d,A.autoClearStencil=p,t.background=x,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Y0,Bf(t))}_fromTexture(t,e){t.mapping===Cr||t.mapping===ao?this._setSize(t.image.length===0?Y0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=zf(t,!1,!1),i=Math.log2(t)-i_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A_(),this._integrationMaterial=l_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-r_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let A=a>0?Math.log2(e)+.5*Math.log2(6/(dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=A,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function A_(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`)}function l_(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function c_(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s_}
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
	`)}function f_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===QA||d===qA)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new il(p.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===QA||d===qA,x=d===Cr||d===ao;if(p||x){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Qa(n)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return p&&y&&y.height>0||x&&y&&A(y)?(i===null&&(i=new Qa(n)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",c),g.texture):null}}}return h}function a(h,d){return d===QA?h.mapping=Cr:d===qA&&(h.mapping=ao),h}function A(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function h_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ks("WebGLRenderer: "+i+" extension not supported."),s}}}function u_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){A(p.target)}function A(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function c(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.count:g.count-1,P=g.count>=65535?$r:ks,M=new P(Math.ceil(y/3)*6,1),C=M.array;if(x!==null){let v=x.array;m=x.version;for(let I=0,T=0;I<y;I+=3){let w=v[I+0],U=v[I+1],D=v[I+2];C[T++]=w,C[T++]=U,C[T++]=U,C[T++]=D,C[T++]=D,C[T++]=w}}else{m=g.version;for(let v=0,I=0;v<y;v+=3){let T=v+0,w=v+1,U=v+2;C[I++]=T,C[I++]=w,C[I++]=w,C[I++]=U,C[I++]=U,C[I++]=T}}M.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&A(x)}}return{get:l,update:c,getWireframeAttribute:h,dispose:d}}function d_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function A(f,h){n.drawElements(i,h,r,f*o),e.update(h,i,1)}function l(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*o,d),e.update(h,i,d))}function c(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=l,this.renderMultiDraw=c}function p_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function m_(n,t,e){let i=new WeakMap,s=new en;function r(o,a,A){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,h=i.get(a);if(h===void 0||h.count!==f){let T=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],P=0;d===!0&&(P=1),p===!0&&(P=2),x===!0&&(P=3);let M=a.attributes.position.count*P,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*C*4*f),v=new RA(b,M,C,f);v.type=_i,v.needsUpdate=!0;let I=P*4;for(let w=0;w<f;w++){let U=g[w],D=m[w],N=y[w],F=M*C*4*w;for(let G=0;G<U.count;G++){let Y=G*I;d===!0&&(s.fromBufferAttribute(U,G),b[F+Y+0]=s.x,b[F+Y+1]=s.y,b[F+Y+2]=s.z,b[F+Y+3]=0),p===!0&&(s.fromBufferAttribute(D,G),b[F+Y+4]=s.x,b[F+Y+5]=s.y,b[F+Y+6]=s.z,b[F+Y+7]=0),x===!0&&(s.fromBufferAttribute(N,G),b[F+Y+8]=s.x,b[F+Y+9]=s.y,b[F+Y+10]=s.z,b[F+Y+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new Ie(M,C)},i.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;A.getUniforms().setValue(n,"morphTargetBaseInfluence",p),A.getUniforms().setValue(n,"morphTargetInfluences",l)}A.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),A.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function g_(n,t,e,i,s){let r=new WeakMap;function o(l){let c=s.render.frame,f=l.geometry,h=t.get(l,f);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function a(){r=new WeakMap}function A(l){let c=l.target;c.removeEventListener("dispose",A),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var x_={[Au]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[fu]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[WA]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};function v_(n,t,e,i,s,r){let o=new ni(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,A=null,l=null,c=new pn;c.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let f=new Ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new De(c,f),d=new XA(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,P=[],M=!1,C=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),A!==null&&A.setSize(b,v);for(let I=0;I<P.length;I++){let T=P[I];T.setSize&&T.setSize(b,v)}},this.setEffects=function(b){P=b,M=P.length>0&&P[0].isRenderPass===!0;let v=o.width,I=o.height;P.length>0&&a===null&&(a=new ni(v,I,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),A=new ni(v,I,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&P.some(w=>w.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new Vs(v,I),r===!0&&(l.format=sr,l.type=ko)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let w=0;w<P.length;w++){let U=P[w];U.setSize&&U.setSize(v,I),T&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(b,v){if(g||b.toneMapping===ir&&P.length===0)return!1;if(y=v,v!==null){let I=v.width,T=v.height;(o.width!==I||o.height!==T)&&this.setSize(I,T)}return M===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=ir,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,g=!0;let v=performance.now(),I=(v-C)/1e3;C=v;let T=o,w=a;for(let U=0;U<P.length;U++){let D=P[U];D.enabled!==!1&&(D.render(b,w,T,I),D.needsSwap!==!1&&(T=w,w=w===a?A:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},dn.getTransfer(p)===Tn&&(f.defines.SRGB_TRANSFER="");let U=x_[x];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(y),b.render(h,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var mm=new Li,gm=new Vs(1,1),xm=new FA(1),vm=new RA,ym=new Cc,_m=new NA,J0=[],Z0=[],K0=new Float32Array(16),j0=new Float32Array(9),$0=new Float32Array(4);function Ya(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=J0[s];if(r===void 0&&(r=new Float32Array(s),J0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function gi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kf(n,t){let e=Z0[t];e===void 0&&(e=new Int32Array(t),Z0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;n.uniform2fv(this.addr,t),xi(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gi(e,t))return;n.uniform3fv(this.addr,t),xi(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;n.uniform4fv(this.addr,t),xi(e,t)}}function b_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xi(e,t)}else{if(gi(e,i))return;$0.set(i),n.uniformMatrix2fv(this.addr,!1,$0),xi(e,i)}}function S_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xi(e,t)}else{if(gi(e,i))return;j0.set(i),n.uniformMatrix3fv(this.addr,!1,j0),xi(e,i)}}function E_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xi(e,t)}else{if(gi(e,i))return;K0.set(i),n.uniformMatrix4fv(this.addr,!1,K0),xi(e,i)}}function C_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;n.uniform2iv(this.addr,t),xi(e,t)}}function P_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gi(e,t))return;n.uniform3iv(this.addr,t),xi(e,t)}}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;n.uniform4iv(this.addr,t),xi(e,t)}}function D_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;n.uniform2uiv(this.addr,t),xi(e,t)}}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gi(e,t))return;n.uniform3uiv(this.addr,t),xi(e,t)}}function L_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;n.uniform4uiv(this.addr,t),xi(e,t)}}function Hf(n){return n.version===0&&(n.compareFunction=Su,n.needsUpdate=!0),n}function N_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Hf(gm):r=mm,e.setTexture2D(t||r,s)}function F_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ym,s)}function U_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hf(xm):r=_m,e.setTextureCube(t||r,s)}function z_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||vm,s)}function O_(n){switch(n){case 5126:return y_;case 35664:return __;case 35665:return M_;case 35666:return w_;case 35674:return b_;case 35675:return S_;case 35676:return E_;case 5124:case 35670:return C_;case 35667:case 35671:return T_;case 35668:case 35672:return P_;case 35669:case 35673:return R_;case 5125:return D_;case 36294:return I_;case 36295:return B_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return z_}}function k_(n,t){n.uniform1fv(this.addr,t)}function H_(n,t){let e=Ya(t,this.size,2);n.uniform2fv(this.addr,e)}function V_(n,t){let e=Ya(t,this.size,3);n.uniform3fv(this.addr,e)}function G_(n,t){let e=Ya(t,this.size,4);n.uniform4fv(this.addr,e)}function X_(n,t){let e=Ya(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function W_(n,t){let e=Ya(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Q_(n,t){let e=Ya(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function q_(n,t){n.uniform1iv(this.addr,t)}function Y_(n,t){n.uniform2iv(this.addr,t)}function J_(n,t){n.uniform3iv(this.addr,t)}function Z_(n,t){n.uniform4iv(this.addr,t)}function K_(n,t){n.uniform1uiv(this.addr,t)}function j_(n,t){n.uniform2uiv(this.addr,t)}function $_(n,t){n.uniform3uiv(this.addr,t)}function tM(n,t){n.uniform4uiv(this.addr,t)}function eM(n,t,e){let i=this.cache,s=t.length,r=kf(e,s);gi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Hf(gm):o=mm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function nM(n,t,e){let i=this.cache,s=t.length,r=kf(e,s);gi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ym,r[o])}function iM(n,t,e){let i=this.cache,s=t.length,r=kf(e,s);gi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Hf(xm):o=_m;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sM(n,t,e){let i=this.cache,s=t.length,r=kf(e,s);gi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vm,r[o])}function rM(n){switch(n){case 5126:return k_;case 35664:return H_;case 35665:return V_;case 35666:return G_;case 35674:return X_;case 35675:return W_;case 35676:return Q_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return J_;case 35669:case 35673:return Z_;case 5125:return K_;case 36294:return j_;case 36295:return $_;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return sM}}var Hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=O_(e.type)}},Vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rM(e.type)}},Gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},zu=/(\w+)(\])?(\[|\.)?/g;function tm(n,t){n.seq.push(t),n.map[t.id]=t}function oM(n,t,e){let i=n.name,s=i.length;for(zu.lastIndex=0;;){let r=zu.exec(i),o=zu.lastIndex,a=r[1],A=r[2]==="]",l=r[3];if(A&&(a=a|0),l===void 0||l==="["&&o+2===s){tm(e,l===void 0?new Hu(a,n,t):new Vu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Gu(a),tm(e,f)),e=f}}}var Wa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),A=t.getUniformLocation(e,a.name);oM(a,A,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],A=i[a.id];A.needsUpdate!==!1&&a.setValue(t,A.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function em(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var aM=37297,AM=0;function lM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var nm=new Ke;function cM(n){dn._getMatrix(nm,dn.workingColorSpace,n);let t=`mat3( ${nm.elements.map(e=>e.toFixed(4))} )`;switch(dn.getTransfer(n)){case TA:return[t,"LinearTransferOETF"];case Tn:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function im(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+lM(n.getShaderSource(t),a)}else return r}function fM(n,t){let e=cM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hM={[Au]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[fu]:"ACESFilmic",[uu]:"AgX",[WA]:"Neutral",[hu]:"Custom"};function uM(n,t){let e=hM[t];return e===void 0?(ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ff=new E;function dM(){dn.getLuminanceCoefficients(Ff);let n=Ff.x.toFixed(4),t=Ff.y.toFixed(4),e=Ff.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function mM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function gM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function nl(n){return n!==""}function sm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(n){return n.replace(xM,vM)}function vM(n,t){let e=je[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xu(e)}var yM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function om(n){return n.replace(yM,_M)}function _M(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var MM={[zo]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function wM(n){return MM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bM={[ao]:"ENVMAP_MODE_REFRACTION"};function SM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var EM={[qc]:"ENVMAP_BLENDING_MULTIPLY",[S0]:"ENVMAP_BLENDING_MIX",[E0]:"ENVMAP_BLENDING_ADD"};function CM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":EM[n.combine]||"ENVMAP_BLENDING_NONE"}function TM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,A=wM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=SM(e),f=CM(e),h=pM(e),d=mM(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(nl).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(nl).join(`
`),g.length>0&&(g+=`
`)):(x=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),g=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ir?"#define TONE_MAPPING":"",e.toneMapping!==ir?je.tonemapping_pars_fragment:"",e.toneMapping!==ir?uM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,fM("linearToOutputTexel",e.outputColorSpace),dM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nl).join(`
`)),o=Xu(o),o=sm(o,e),o=rm(o,e),a=Xu(a),a=sm(a,e),a=rm(a,e),o=om(o),a=om(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+o,P=m+g+a,M=em(s,s.VERTEX_SHADER,y),C=em(s,s.FRAGMENT_SHADER,P);s.attachShader(p,M),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(w){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(C)||"",F=U.trim(),G=D.trim(),Y=N.trim(),V=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,C);else{let $=im(s,M,"vertex"),et=im(s,C,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+$+`
`+et)}else F!==""?ke("WebGLProgram: Program Info Log:",F):(G===""||Y==="")&&(X=!1);X&&(w.diagnostics={runnable:V,programLog:F,vertexShader:{log:G,prefix:x},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(M),s.deleteShader(C),v=new Wa(s,p),I=gM(s,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let I;this.getAttributes=function(){return I===void 0&&b(this),I};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,aM)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=AM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=C,this}var PM=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qu(t),e.set(t,i)),i}},Qu=class{constructor(t){this.id=PM++,this.code=t,this.usedTimes=0}};function RM(n){return n===Ao||n===jA||n===$A}function DM(n,t,e,i,s,r){let o=new DA,a=new Wu,A=new Set,l=[],c=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return A.add(v),v===0?"uv":`uv${v}`}function p(v,I,T,w,U,D){let N=w.fog,F=U.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=t.get(v.envMap||G,Y),X=h[v.type],$=i.precision;v.precision!==null&&($=i.getMaxPrecision(v.precision),$!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ot=et!==void 0?et.length:0,xt=0;F.morphAttributes.position!==void 0&&(xt=1),F.morphAttributes.normal!==void 0&&(xt=2),F.morphAttributes.color!==void 0&&(xt=3);let Vt,rt,k,W;if(X){let Bt=or[X];Vt=Bt.vertexShader,rt=Bt.fragmentShader}else{Vt=v.vertexShader,rt=v.fragmentShader;let Bt=a.getVertexShaderStage(v),ie=a.getFragmentShaderStage(v);a.update(v,Bt,ie),k=Bt.id,W=ie.id}let tt=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),gt=U.isInstancedMesh===!0,mt=U.isBatchedMesh===!0,ct=!!v.map,st=!!v.matcap,Rt=!!V,wt=Rt&&V.isPMREMTexture===!0,ne=!!v.aoMap,ce=!!v.lightMap,ge=!!v.bumpMap&&v.wireframe===!1,_e=!!v.normalMap,Xt=!!v.displacementMap,de=!!v.emissiveMap,Re=!!v.metalnessMap,Qt=!!v.roughnessMap,Lt=v.anisotropy>0,Q=v.clearcoat>0,Zt=v.diffuseRoughness>0,oe=v.dispersion>0,qt=v.retroreflectivity>0,Nt=v.iridescence>0,Ce=v.sheen>0,Gt=v.transmission>0,Wt=Lt&&!!v.anisotropyMap,R=Q&&!!v.clearcoatMap,_=Q&&!!v.clearcoatNormalMap,K=Q&&!!v.clearcoatRoughnessMap,lt=Zt&&!!v.diffuseRoughnessMap,pt=Nt&&!!v.iridescenceMap,Ct=Nt&&!!v.iridescenceThicknessMap,St=Ce&&!!v.sheenColorMap,Z=Ce&&!!v.sheenRoughnessMap,ft=!!v.specularMap,Tt=!!v.specularColorMap,Ht=!!v.specularIntensityMap,H=Gt&&!!v.transmissionMap,L=Gt&&!!v.thicknessMap,it=!!v.gradientMap,J=!!v.alphaMap,ut=v.alphaTest>0,It=!!v.alphaHash,Ft=!!v.extensions,yt=ir;v.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(yt=n.toneMapping);let Yt=wt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Kt={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Vt,fragmentShader:rt,defines:v.defines,customVertexShaderID:k,customFragmentShaderID:W,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:mt,batchingColor:mt&&U._colorsTexture!==null,instancing:gt,instancingColor:gt&&U.instanceColor!==null,instancingMorph:gt&&U.morphTexture!==null,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:dn.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ct,matcap:st,envMap:Rt,envMapMode:Rt&&V.mapping,envMapPMREM:wt,envMapMaxLod:wt?Yt.length-1:null,envMapSize:wt?Yt[0].width:null,aoMap:ne,lightMap:ce,bumpMap:ge,normalMap:_e,displacementMap:Xt,emissiveMap:de,normalMapObjectSpace:_e&&v.normalMapType===R0,normalMapTangentSpace:_e&&v.normalMapType===tl,packedNormalMap:_e&&v.normalMapType===tl&&RM(v.normalMap.format),metalnessMap:Re,roughnessMap:Qt,anisotropy:Lt,anisotropyMap:Wt,clearcoat:Q,clearcoatMap:R,clearcoatNormalMap:_,clearcoatRoughnessMap:K,diffuseRoughness:Zt,diffuseRoughnessMap:lt,dispersion:oe,retroreflection:qt,iridescence:Nt,iridescenceMap:pt,iridescenceThicknessMap:Ct,sheen:Ce,sheenColorMap:St,sheenRoughnessMap:Z,specularMap:ft,specularColorMap:Tt,specularIntensityMap:Ht,transmission:Gt,transmissionMap:H,thicknessMap:L,gradientMap:it,opaque:v.transparent===!1&&v.blending===Ha&&v.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:It,combine:v.combine,mapUv:ct&&d(v.map.channel),aoMapUv:ne&&d(v.aoMap.channel),lightMapUv:ce&&d(v.lightMap.channel),bumpMapUv:ge&&d(v.bumpMap.channel),normalMapUv:_e&&d(v.normalMap.channel),displacementMapUv:Xt&&d(v.displacementMap.channel),emissiveMapUv:de&&d(v.emissiveMap.channel),metalnessMapUv:Re&&d(v.metalnessMap.channel),roughnessMapUv:Qt&&d(v.roughnessMap.channel),anisotropyMapUv:Wt&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(v.sheenRoughnessMap.channel),specularMapUv:ft&&d(v.specularMap.channel),specularColorMapUv:Tt&&d(v.specularColorMap.channel),specularIntensityMapUv:Ht&&d(v.specularIntensityMap.channel),transmissionMapUv:H&&d(v.transmissionMap.channel),thicknessMapUv:L&&d(v.thicknessMap.channel),alphaMapUv:J&&d(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_e||Lt),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(ct||J),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&_e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:xt,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:ct&&v.map.isVideoTexture===!0&&dn.getTransfer(v.map.colorSpace)===Tn,decodeVideoTextureEmissive:de&&v.emissiveMap.isVideoTexture===!0&&dn.getTransfer(v.emissiveMap.colorSpace)===Tn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Vn,flipSided:v.side===yi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ft&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&v.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Kt.vertexUv1s=A.has(1),Kt.vertexUv2s=A.has(2),Kt.vertexUv3s=A.has(3),A.clear(),Kt}function x(v){let I=[];if(v.shaderID?I.push(v.shaderID):(I.push(v.customVertexShaderID),I.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)I.push(T),I.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(g(I,v),m(I,v)),I.push(v.customProgramCacheKey),I.join()}function g(v,I){v.push(I.precision),v.push(I.outputColorSpace),v.push(I.envMapMode),v.push(I.envMapPMREM),v.push(I.envMapMaxLod),v.push(I.envMapSize),v.push(I.mapUv),v.push(I.alphaMapUv),v.push(I.lightMapUv),v.push(I.aoMapUv),v.push(I.bumpMapUv),v.push(I.normalMapUv),v.push(I.displacementMapUv),v.push(I.emissiveMapUv),v.push(I.metalnessMapUv),v.push(I.roughnessMapUv),v.push(I.anisotropyMapUv),v.push(I.clearcoatMapUv),v.push(I.clearcoatNormalMapUv),v.push(I.clearcoatRoughnessMapUv),v.push(I.diffuseRoughnessMapUv),v.push(I.iridescenceMapUv),v.push(I.iridescenceThicknessMapUv),v.push(I.sheenColorMapUv),v.push(I.sheenRoughnessMapUv),v.push(I.specularMapUv),v.push(I.specularColorMapUv),v.push(I.specularIntensityMapUv),v.push(I.transmissionMapUv),v.push(I.thicknessMapUv),v.push(I.combine),v.push(I.fogExp2),v.push(I.sizeAttenuation),v.push(I.morphTargetsCount),v.push(I.numSunLights),v.push(I.numDirLights),v.push(I.numPointLights),v.push(I.numSpotLights),v.push(I.numSpotLightMaps),v.push(I.numHemiLights),v.push(I.numRectAreaLights),v.push(I.numSunLightShadows),v.push(I.numDirLightShadows),v.push(I.numPointLightShadows),v.push(I.numSpotLightShadows),v.push(I.numSpotLightShadowsWithMaps),v.push(I.numLightProbeGrids),v.push(I.shadowMapType),v.push(I.toneMapping),v.push(I.numClippingPlanes),v.push(I.numClipIntersection),v.push(I.depthPacking)}function m(v,I){o.disableAll(),I.instancing&&o.enable(0),I.instancingColor&&o.enable(1),I.instancingMorph&&o.enable(2),I.matcap&&o.enable(3),I.envMap&&o.enable(4),I.normalMapObjectSpace&&o.enable(5),I.normalMapTangentSpace&&o.enable(6),I.clearcoat&&o.enable(7),I.iridescence&&o.enable(8),I.alphaTest&&o.enable(9),I.vertexColors&&o.enable(10),I.vertexAlphas&&o.enable(11),I.vertexUv1s&&o.enable(12),I.vertexUv2s&&o.enable(13),I.vertexUv3s&&o.enable(14),I.vertexTangents&&o.enable(15),I.anisotropy&&o.enable(16),I.alphaHash&&o.enable(17),I.batching&&o.enable(18),I.dispersion&&o.enable(19),I.retroreflection&&o.enable(24),I.diffuseRoughness&&o.enable(25),I.batchingColor&&o.enable(20),I.gradientMap&&o.enable(21),I.packedNormalMap&&o.enable(22),I.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reversedDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),I.numLightProbeGrids>0&&o.enable(22),I.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let I=h[v.type],T;if(I){let w=or[I];T=Lf.clone(w.uniforms)}else T=v.uniforms;return T}function P(v,I){let T=c.get(I);return T!==void 0?++T.usedTimes:(T=new TM(n,I,v,s),l.push(T),c.set(I,T)),T}function M(v){if(--v.usedTimes===0){let I=l.indexOf(v);l[I]=l[l.length-1],l.pop(),c.delete(v.cacheKey),v.destroy()}}function C(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:P,releaseProgram:M,releaseShaderCache:C,programs:l,dispose:b}}function IM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,A){n.get(o)[a]=A}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function BM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Am(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,x,g,m){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},n[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=o(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=g,y.group=m),t++,y}function A(h,d,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let P=a(h,d,p,x,g,m);p.transmission>0?i.push(P):p.transparent===!0?s.push(P):e.push(P)}function l(h,d,p,x,g,m){let y=a(h,d,p,x,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function c(h,d){e.length>1&&e.sort(h||BM),i.length>1&&i.sort(d||Am),s.length>1&&s.sort(d||Am)}function f(){for(let h=t,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:A,unshift:l,finish:f,sort:c}}function LM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new lm,n.set(i,[o])):s>=r.length?(o=new lm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function NM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new E,color:new le};break;case"SpotLight":e={position:new E,direction:new E,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new E,halfWidth:new E,halfHeight:new E};break}return n[t.id]=e,e}}}function FM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var UM=0;function zM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function OM(n){let t=new NM,e=FM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new E,r=new qe,o=new qe;function a(l){let c=0,f=0,h=0,d=0,p=0,x=0,g=0,m=0,y=0,P=0,M=0,C=0,b=0,v=0,I=0,T=0;l.sort(zM);for(let U=0,D=l.length;U<D;U++){let N=l[U],F=N.color,G=N.intensity,Y=N.distance,V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ao?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=F.r*G,f+=F.g*G,h+=F.b*G;else if(N.isSunLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,et=e.get(N);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[p]=et,i.sunShadowMap[p]=V;let ot=$.getViewportCount();for(let xt=0;xt<ot;xt++)i.sunShadowMatrix[x+xt]=$.getMatrix(xt),i.sunShadowCascade[x+xt]=$._cascadeData[xt];x+=ot,p++}i.sun[d]=X,d++}else if(N.isDirectionalLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,et=e.get(N);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,i.directionalShadow[g]=et,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=N.shadow.matrix,C++}i.directional[g]=X,g++}else if(N.isSpotLight){let X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(F).multiplyScalar(G),X.distance=Y,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,i.spot[y]=X;let $=N.shadow;if(N.map&&(i.spotLightMap[I]=N.map,I++,$.updateMatrices(N),N.castShadow&&T++),i.spotLightMatrix[y]=$.matrix,N.castShadow){let et=e.get(N);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,i.spotShadow[y]=et,i.spotShadowMap[y]=V,v++}y++}else if(N.isRectAreaLight){let X=t.get(N);X.color.copy(F).multiplyScalar(G),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),i.rectArea[P]=X,P++}else if(N.isPointLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let $=N.shadow,et=e.get(N);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,et.shadowCameraNear=$.camera.near,et.shadowCameraFar=$.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=N.shadow.matrix,b++}i.point[m]=X,m++}else if(N.isHemisphereLight){let X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(G),X.groundColor.copy(N.groundColor).multiplyScalar(G),i.hemi[M]=X,M++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=h;let w=i.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==m||w.spotLength!==y||w.rectAreaLength!==P||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==C||w.numPointShadows!==b||w.numSpotShadows!==v||w.numSpotMaps!==I)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=P,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,w.sunLength=d,w.directionalLength=g,w.pointLength=m,w.spotLength=y,w.rectAreaLength=P,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=C,w.numPointShadows=b,w.numSpotShadows=v,w.numSpotMaps=I,i.version=UM++)}function A(l,c){let f=0,h=0,d=0,p=0,x=0,g=0,m=c.matrixWorldInverse;for(let y=0,P=l.length;y<P;y++){let M=l[y];if(M.isSunLight){let C=i.sun[f];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),h++}else if(M.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let C=i.rectArea[x];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let C=i.point[d];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let C=i.hemi[g];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:a,setupView:A,state:i}}function cm(n){let t=new OM(n),e=[],i=[],s=[];function r(f){c.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function A(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:A,setupLightsView:l,pushLight:o,pushShadow:a}}function kM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cm(n),t.set(s,[a])):r>=o.length?(a=new cm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var HM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VM=`uniform sampler2D shadow_pass;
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
}`,GM=[new E(1,0,0),new E(-1,0,0),new E(0,1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1)],XM=[new E(0,-1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1),new E(0,-1,0),new E(0,-1,0)],fm=new qe,el=new E,Ou=new E;function WM(n,t,e){let i=new no,s=new Ie,r=new Ie,o=new en,a=new Na,A=new Bc,l={},c=e.maxTextureSize,f={[oo]:yi,[yi]:oo,[Vn]:Vn},h=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:HM,fragmentShader:VM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new pn;p.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new De(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let m=this.type;this.render=function(b,v,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===o0&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);let T=n.getRenderTarget(),w=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Er),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=m!==this.type;N&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=b.length;F<G;F++){let Y=b[F],V=Y.shadow;if(V===void 0){ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let X=V.getFrameExtents();s.multiply(X),r.copy(V.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/X.x),s.x=r.x*X.x,V.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/X.y),s.y=r.y*X.y,V.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=$,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ka){if(Y.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ni(s.x,s.y,{format:Ao,type:Ni,minFilter:ei,magFilter:ei,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Vs(s.x,s.y,_i),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=js,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Nn,V.map.depthTexture.magFilter=Nn}else Y.isPointLight?(V.map=new il(s.x),V.map.depthTexture=new FA(s.x,ds)):(V.map=new ni(s.x,s.y),V.map.depthTexture=new Vs(s.x,s.y,ds)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=js,this.type===zo?(V.map.depthTexture.compareFunction=$?bu:wu,V.map.depthTexture.minFilter=ei,V.map.depthTexture.magFilter=ei):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Nn,V.map.depthTexture.magFilter=Nn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let et=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,I);let ot=V.camera.layers.mask&4294967294?V.camera.layers:I.layers;for(let xt=0;xt<et;xt++){let Vt=V.getCamera(xt);if(Y.isPointLight){let rt=V.camera,k=V.matrix,W=Y.distance||rt.far;W!==rt.far&&(rt.far=W,rt.updateProjectionMatrix()),el.setFromMatrixPosition(Y.matrixWorld),rt.position.copy(el),Ou.copy(rt.position),Ou.add(GM[xt]),rt.up.copy(XM[xt]),rt.lookAt(Ou),rt.updateMatrixWorld(),k.makeTranslation(-el.x,-el.y,-el.z),fm.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),V._frustum.setFromProjectionMatrix(fm,rt.coordinateSystem,rt.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,xt),n.clear();else{xt===0&&(n.setRenderTarget(V.map),n.clear());let rt=V.getViewport(xt);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),D.viewport(o)}i=V.getFrustum(xt),M(v,I,Vt,Y,ot,this.type)}V.isPointLightShadow!==!0&&this.type===ka&&y(V,I),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(T,w,U)};function y(b,v){let I=t.update(x);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new ni(s.x,s.y,{format:Ao,type:Ni}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,I,h,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,I,d,x,null)}function P(b,v,I,T){let w=null,U=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)w=U;else if(w=I.isPointLight===!0?A:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=w.uuid,N=v.uuid,F=l[D];F===void 0&&(F={},l[D]=F);let G=F[N];G===void 0&&(G=w.clone(),F[N]=G,v.addEventListener("dispose",C)),w=G}if(w.visible=v.visible,w.wireframe=v.wireframe,T===ka?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:f[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=n.properties.get(w);D.light=I}return w}function M(b,v,I,T,w,U){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===ka)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let F=t.update(b),G=b.material;if(Array.isArray(G)){let Y=F.groups;for(let V=0,X=Y.length;V<X;V++){let $=Y[V],et=G[$.materialIndex];if(et&&et.visible){let ot=P(b,et,T,U);b.onBeforeShadow(n,b,v,I,F,ot,$),n.renderBufferDirect(I,null,F,ot,b,$),b.onAfterShadow(n,b,v,I,F,ot,$)}}}else if(G.visible){let Y=P(b,G,T,U);b.onBeforeShadow(n,b,v,I,F,Y,null),n.renderBufferDirect(I,null,F,Y,b,null),b.onAfterShadow(n,b,v,I,F,Y,null)}}let N=b.children;for(let F=0,G=N.length;F<G;F++)M(N[F],v,I,T,w,U)}function C(b){b.target.removeEventListener("dispose",C);for(let I in l){let T=l[I],w=b.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function QM(n,t){function e(){let H=!1,L=new en,it=null,J=new en(0,0,0,0);return{setMask:function(ut){it!==ut&&!H&&(n.colorMask(ut,ut,ut,ut),it=ut)},setLocked:function(ut){H=ut},setClear:function(ut,It,Ft,yt,Yt){Yt===!0&&(ut*=yt,It*=yt,Ft*=yt),L.set(ut,It,Ft,yt),J.equals(L)===!1&&(n.clearColor(ut,It,Ft,yt),J.copy(L))},reset:function(){H=!1,it=null,J.set(-1,0,0,0)}}}function i(){let H=!1,L=!1,it=null,J=null,ut=null;return{setReversed:function(It){if(L!==It){let Ft=t.get("EXT_clip_control");It?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),L=It;let yt=ut;ut=null,this.setClear(yt)}},getReversed:function(){return L},setTest:function(It){It?nt(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(It){it!==It&&!H&&(n.depthMask(It),it=It)},setFunc:function(It){if(L&&(It=H0[It]),J!==It){switch(It){case mc:n.depthFunc(n.NEVER);break;case gc:n.depthFunc(n.ALWAYS);break;case xc:n.depthFunc(n.LESS);break;case Sa:n.depthFunc(n.LEQUAL);break;case vc:n.depthFunc(n.EQUAL);break;case yc:n.depthFunc(n.GEQUAL);break;case _c:n.depthFunc(n.GREATER);break;case Mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=It}},setLocked:function(It){H=It},setClear:function(It){ut!==It&&(ut=It,L&&(It=1-It),n.clearDepth(It))},reset:function(){H=!1,it=null,J=null,ut=null,L=!1}}}function s(){let H=!1,L=null,it=null,J=null,ut=null,It=null,Ft=null,yt=null,Yt=null;return{setTest:function(Kt){H||(Kt?nt(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(Kt){L!==Kt&&!H&&(n.stencilMask(Kt),L=Kt)},setFunc:function(Kt,Bt,ie){(it!==Kt||J!==Bt||ut!==ie)&&(n.stencilFunc(Kt,Bt,ie),it=Kt,J=Bt,ut=ie)},setOp:function(Kt,Bt,ie){(It!==Kt||Ft!==Bt||yt!==ie)&&(n.stencilOp(Kt,Bt,ie),It=Kt,Ft=Bt,yt=ie)},setLocked:function(Kt){H=Kt},setClear:function(Kt){Yt!==Kt&&(n.clearStencil(Kt),Yt=Kt)},reset:function(){H=!1,L=null,it=null,J=null,ut=null,It=null,Ft=null,yt=null,Yt=null}}}let r=new e,o=new i,a=new s,A={},l=new WeakMap,c={},f={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,P=null,M=null,C=null,b=null,v=null,I=new le(0,0,0),T=0,w=!1,U=null,D=null,N=null,F=null,G=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec($)[1]),V=X>=1):$.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),V=X>=2);let et=null,ot={},xt=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),rt=new en().fromArray(xt),k=new en().fromArray(Vt);function W(H,L,it,J){let ut=new Uint8Array(4),It=n.createTexture();n.bindTexture(H,It),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<it;Ft++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(L,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(L+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return It}let tt={};tt[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(Sa),_e(!1),Xt(iu),nt(n.CULL_FACE),ce(Er);function nt(H){c[H]!==!0&&(n.enable(H),c[H]=!0)}function gt(H){c[H]!==!1&&(n.disable(H),c[H]=!1)}function mt(H,L){return H===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===L&&h[n.READ_FRAMEBUFFER]===L?!1:(n.bindFramebuffer(n.FRAMEBUFFER,L),h[n.DRAW_FRAMEBUFFER]=L,h[n.READ_FRAMEBUFFER]=L,!0):h[H]===L?!1:(n.bindFramebuffer(H,L),h[H]=L,!0)}function ct(H){return H===n.FRAMEBUFFER&&(H=n.DRAW_FRAMEBUFFER),h[H]||null}function st(H,L){let it=p,J=!1;if(H){it=d.get(L),it===void 0&&(it=[],d.set(L,it));let ut=H.textures;if(it.length!==ut.length||it[0]!==n.COLOR_ATTACHMENT0){for(let It=0,Ft=ut.length;It<Ft;It++)it[It]=n.COLOR_ATTACHMENT0+It;it.length=ut.length,J=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,J=!0);J&&n.drawBuffers(it)}function Rt(H){return x!==H?(n.useProgram(H),x=H,!0):!1}let wt={[Oo]:n.FUNC_ADD,[A0]:n.FUNC_SUBTRACT,[l0]:n.FUNC_REVERSE_SUBTRACT};wt[c0]=n.MIN,wt[f0]=n.MAX;let ne={[h0]:n.ZERO,[u0]:n.ONE,[d0]:n.SRC_COLOR,[ou]:n.SRC_ALPHA,[y0]:n.SRC_ALPHA_SATURATE,[x0]:n.DST_COLOR,[m0]:n.DST_ALPHA,[p0]:n.ONE_MINUS_SRC_COLOR,[au]:n.ONE_MINUS_SRC_ALPHA,[v0]:n.ONE_MINUS_DST_COLOR,[g0]:n.ONE_MINUS_DST_ALPHA,[_0]:n.CONSTANT_COLOR,[M0]:n.ONE_MINUS_CONSTANT_COLOR,[w0]:n.CONSTANT_ALPHA,[b0]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(H,L,it,J,ut,It,Ft,yt,Yt,Kt){if(H===Er){g===!0&&(gt(n.BLEND),g=!1);return}if(g===!1&&(nt(n.BLEND),g=!0),H!==a0){if(H!==m||Kt!==w){if((y!==Oo||C!==Oo)&&(n.blendEquation(n.FUNC_ADD),y=Oo,C=Oo),Kt)switch(H){case Ha:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Va:n.blendFunc(n.ONE,n.ONE);break;case su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ru:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",H);break}else switch(H){case Ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Va:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case su:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",H);break}P=null,M=null,b=null,v=null,I.set(0,0,0),T=0,m=H,w=Kt}return}ut=ut||L,It=It||it,Ft=Ft||J,(L!==y||ut!==C)&&(n.blendEquationSeparate(wt[L],wt[ut]),y=L,C=ut),(it!==P||J!==M||It!==b||Ft!==v)&&(n.blendFuncSeparate(ne[it],ne[J],ne[It],ne[Ft]),P=it,M=J,b=It,v=Ft),(yt.equals(I)===!1||Yt!==T)&&(n.blendColor(yt.r,yt.g,yt.b,Yt),I.copy(yt),T=Yt),m=H,w=!1}function ge(H,L){H.side===Vn?gt(n.CULL_FACE):nt(n.CULL_FACE);let it=H.side===yi;L&&(it=!it),_e(it),H.blending===Ha&&H.transparent===!1?ce(Er):ce(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let J=H.stencilWrite;a.setTest(J),J&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Re(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(H){U!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),U=H)}function Xt(H){H!==s0?(nt(n.CULL_FACE),H!==D&&(H===iu?n.cullFace(n.BACK):H===r0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),D=H}function de(H){H!==N&&(V&&n.lineWidth(H),N=H)}function Re(H,L,it){H?(nt(n.POLYGON_OFFSET_FILL),(F!==L||G!==it)&&(F=L,G=it,o.getReversed()&&(L=-L,it=-it),n.polygonOffset(L,it))):gt(n.POLYGON_OFFSET_FILL)}function Qt(H){H?nt(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function Lt(H){H===void 0&&(H=n.TEXTURE0+Y-1),et!==H&&(n.activeTexture(H),et=H)}function Q(H,L,it){it===void 0&&(et===null?it=n.TEXTURE0+Y-1:it=et);let J=ot[it];J===void 0&&(J={type:void 0,texture:void 0},ot[it]=J),(J.type!==H||J.texture!==L)&&(et!==it&&(n.activeTexture(it),et=it),n.bindTexture(H,L||tt[H]),J.type=H,J.texture=L)}function Zt(){let H=ot[et];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function oe(){try{n.compressedTexImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function qt(){try{n.compressedTexImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function Nt(){try{n.texSubImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function Ce(){try{n.texSubImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function R(){try{n.texStorage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function _(){try{n.texStorage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function K(){try{n.texImage2D(...arguments)}catch(H){Qe("WebGLState:",H)}}function lt(){try{n.texImage3D(...arguments)}catch(H){Qe("WebGLState:",H)}}function pt(H){return f[H]!==void 0?f[H]:n.getParameter(H)}function Ct(H,L){f[H]!==L&&(n.pixelStorei(H,L),f[H]=L)}function St(H){rt.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),rt.copy(H))}function Z(H){k.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),k.copy(H))}function ft(H,L){let it=l.get(L);it===void 0&&(it=new WeakMap,l.set(L,it));let J=it.get(H);J===void 0&&(J=n.getUniformBlockIndex(L,H.name),n.uniformBlockBinding(L,J,J),it.set(H,J))}function Tt(H,L,it){let ut=l.get(L).get(H);A[ut]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,it),A[ut]=it)}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},et=null,ot={},h={},A={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,P=null,M=null,C=null,b=null,v=null,I=new le(0,0,0),T=0,w=!1,U=null,D=null,N=null,F=null,G=null,rt.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:gt,bindFramebuffer:mt,getBoundFramebuffer:ct,drawBuffers:st,useProgram:Rt,setBlending:ce,setMaterial:ge,setFlipSided:_e,setCullFace:Xt,setLineWidth:de,setPolygonOffset:Re,setScissorTest:Qt,activeTexture:Lt,bindTexture:Q,unbindTexture:Zt,compressedTexImage2D:oe,compressedTexImage3D:qt,texImage2D:K,texImage3D:lt,pixelStorei:Ct,getParameter:pt,updateUBOMapping:ft,uniformBlockBinding:Tt,texStorage2D:R,texStorage3D:_,texSubImage2D:Nt,texSubImage3D:Ce,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Wt,scissor:St,viewport:Z,reset:Ht}}function qM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,c=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,_){return g?new OffscreenCanvas(R,_):Ta("canvas")}function y(R,_,K){let lt=1,pt=Wt(R);if((pt.width>K||pt.height>K)&&(lt=K/Math.max(pt.width,pt.height)),lt<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let Ct=Math.floor(lt*pt.width),St=Math.floor(lt*pt.height);h===void 0&&(h=m(Ct,St));let Z=_?m(Ct,St):h;return Z.width=Ct,Z.height=St,Z.getContext("2d").drawImage(R,0,0,Ct,St),ke("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Ct+"x"+St+")."),Z}else return"data"in R&&ke("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),R;return R}function P(R){return R.type===_i&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){n.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,_,K,lt,pt,Ct=!1){if(R!==null){if(n[R]!==void 0)return n[R];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let St;lt&&(St=t.get("EXT_texture_norm16"),St||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===n.RED&&(K===n.FLOAT&&(Z=n.R32F),K===n.HALF_FLOAT&&(Z=n.R16F),K===n.UNSIGNED_BYTE&&(Z=n.R8),K===n.UNSIGNED_SHORT&&St&&(Z=St.R16_EXT),K===n.SHORT&&St&&(Z=St.R16_SNORM_EXT)),_===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(Z=n.R8UI),K===n.UNSIGNED_SHORT&&(Z=n.R16UI),K===n.UNSIGNED_INT&&(Z=n.R32UI),K===n.BYTE&&(Z=n.R8I),K===n.SHORT&&(Z=n.R16I),K===n.INT&&(Z=n.R32I)),_===n.RG&&(K===n.FLOAT&&(Z=n.RG32F),K===n.HALF_FLOAT&&(Z=n.RG16F),K===n.UNSIGNED_BYTE&&(Z=n.RG8),K===n.UNSIGNED_SHORT&&St&&(Z=St.RG16_EXT),K===n.SHORT&&St&&(Z=St.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(Z=n.RG8UI),K===n.UNSIGNED_SHORT&&(Z=n.RG16UI),K===n.UNSIGNED_INT&&(Z=n.RG32UI),K===n.BYTE&&(Z=n.RG8I),K===n.SHORT&&(Z=n.RG16I),K===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),K===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),K===n.UNSIGNED_INT&&(Z=n.RGB32UI),K===n.BYTE&&(Z=n.RGB8I),K===n.SHORT&&(Z=n.RGB16I),K===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),K===n.UNSIGNED_INT&&(Z=n.RGBA32UI),K===n.BYTE&&(Z=n.RGBA8I),K===n.SHORT&&(Z=n.RGBA16I),K===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&(K===n.UNSIGNED_SHORT&&St&&(Z=St.RGB16_EXT),K===n.SHORT&&St&&(Z=St.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),_===n.RGBA){let ft=Ct?TA:dn.getTransfer(pt);K===n.FLOAT&&(Z=n.RGBA32F),K===n.HALF_FLOAT&&(Z=n.RGBA16F),K===n.UNSIGNED_BYTE&&(Z=ft===Tn?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&St&&(Z=St.RGBA16_EXT),K===n.SHORT&&St&&(Z=St.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(R,_){let K;return R?_===null||_===ds||_===ko?K=n.DEPTH24_STENCIL8:_===_i?K=n.DEPTH32F_STENCIL8:_===Ga&&(K=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ds||_===ko?K=n.DEPTH_COMPONENT24:_===_i?K=n.DEPTH_COMPONENT32F:_===Ga&&(K=n.DEPTH_COMPONENT16),K}function I(R,_){return P(R)===!0||R.isFramebufferTexture&&R.minFilter!==Nn&&R.minFilter!==ei?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function T(R){let _=new WeakRef(R);i.get(R).__ref=_,p.add(_),x.register(R,_,_)}function w(R){let _=i.get(R).__ref;_!==void 0&&(p.delete(_),x.unregister(_))}function U(R){N(R.target)}function D(R){F(R.target)}function N(R){R.removeEventListener("dispose",U),w(R),Y(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&f.delete(R)}function F(R){R.removeEventListener("dispose",D),w(R),X(R)}function G(){for(let R of p){let _=R.deref();_!==void 0&&(_.isRenderTarget===!0?F(_):N(_))}p.clear(),f.clear()}function Y(R){let _=i.get(R);if(_.__webglInit===void 0)return;let K=R.source,lt=d.get(K);if(lt){let pt=lt[_.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&V(R),Object.keys(lt).length===0&&d.delete(K)}i.remove(R)}function V(R){let _=i.get(R);n.deleteTexture(_.__webglTexture);let K=R.source,lt=d.get(K);delete lt[_.__cacheKey],o.memory.textures--}function X(R){let _=i.get(R);_.__depthDisposeCallback&&_.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R&&N(K),R.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(_.__webglFramebuffer[pt]))for(let Ct=0;Ct<_.__webglFramebuffer[pt].length;Ct++)n.deleteFramebuffer(_.__webglFramebuffer[pt][Ct]);else n.deleteFramebuffer(_.__webglFramebuffer[pt]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[pt])}else{if(Array.isArray(_.__webglFramebuffer))for(let pt=0;pt<_.__webglFramebuffer.length;pt++)n.deleteFramebuffer(_.__webglFramebuffer[pt]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let pt=0;pt<_.__webglColorRenderbuffer.length;pt++)_.__webglColorRenderbuffer[pt]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[pt]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let lt=R.textures;for(let pt=0,Ct=lt.length;pt<Ct;pt++){let St=i.get(lt[pt]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),o.memory.textures--),i.remove(lt[pt])}i.remove(R)}let $=0;function et(){$=0}function ot(){return $}function xt(R){$=R}function Vt(){let R=$;return R>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function rt(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.mipmapsAutoUpdate),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function k(R,_){let K=i.get(R);if(R.isVideoTexture&&Ce(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let lt=R.image;if(lt===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(K,R,_);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+_)}function W(R,_){let K=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){ce(K,R,_);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+_)}function tt(R,_){let K=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){ce(K,R,_);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+_)}function nt(R,_){let K=i.get(R);if(R.version>0&&K.__version!==R.version){ge(K,R,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+_)}let gt={[Ea]:n.REPEAT,[Zs]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},mt={[Nn]:n.NEAREST,[Yc]:n.NEAREST_MIPMAP_NEAREST,[pu]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[T0]:n.LINEAR_MIPMAP_NEAREST,[Tr]:n.LINEAR_MIPMAP_LINEAR},ct={[I0]:n.NEVER,[Su]:n.ALWAYS,[B0]:n.LESS,[wu]:n.LEQUAL,[L0]:n.EQUAL,[bu]:n.GEQUAL,[N0]:n.GREATER,[F0]:n.NOTEQUAL};function st(R,_){let K=_.magFilter,lt=_.minFilter;if(_.type===_i&&_.format!==js&&_.format!==sr&&t.has("OES_texture_float_linear")===!1&&((K!==Nn||lt!==Nn&&lt!==Yc)&&Ks("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Nn,lt=lt!==Nn&&lt!==ei&&_.mipmaps.length>0?Yc:Nn),n.texParameteri(R,n.TEXTURE_WRAP_S,gt[_.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,gt[_.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,gt[_.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,mt[K]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,mt[lt]),_.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ct[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Nn||_.minFilter!==pu&&_.minFilter!==Tr||_.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Rt(R,_){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",U),T(_));let lt=_.source,pt=d.get(lt);pt===void 0&&(pt={},d.set(lt,pt));let Ct=rt(_);if(Ct!==R.__cacheKey){pt[Ct]===void 0&&(pt[Ct]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),pt[Ct].usedTimes++;let St=pt[R.__cacheKey];St!==void 0&&(pt[R.__cacheKey].usedTimes--,St.usedTimes===0&&V(_)),R.__cacheKey=Ct,R.__webglTexture=pt[Ct].texture}return K}function wt(R,_,K){return Math.floor(Math.floor(R/K)/_)}function ne(R,_,K,lt){let Ct=R.updateRanges;if(Ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,K,lt,_.data);else{Ct.sort((Ht,H)=>Ht.start-H.start);let St=0;for(let Ht=1;Ht<Ct.length;Ht++){let H=Ct[St],L=Ct[Ht],it=H.start+H.count,J=wt(L.start,_.width,4),ut=wt(H.start,_.width,4);L.start<=it+1&&J===ut&&wt(L.start+L.count-1,_.width,4)===J?H.count=Math.max(H.count,L.start+L.count-H.start):(++St,Ct[St]=L)}Ct.length=St+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),ft=e.getParameter(n.UNPACK_SKIP_PIXELS),Tt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let Ht=0,H=Ct.length;Ht<H;Ht++){let L=Ct[Ht],it=Math.floor(L.start/4),J=Math.ceil(L.count/4),ut=it%_.width,It=Math.floor(it/_.width),Ft=J,yt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,It),e.texSubImage2D(n.TEXTURE_2D,0,ut,It,Ft,yt,K,lt,_.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function ce(R,_,K){let lt=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(lt=n.TEXTURE_3D);let pt=Rt(R,_),Ct=_.source;e.bindTexture(lt,R.__webglTexture,n.TEXTURE0+K);let St=i.get(Ct);if(Ct.version!==St.__version||pt===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap!="undefined"&&_.image instanceof ImageBitmap)===!1){let yt=dn.getPrimaries(dn.workingColorSpace),Yt=_.colorSpace===ps?null:dn.getPrimaries(_.colorSpace),Kt=_.colorSpace===ps||yt===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let ft=y(_.image,!1,s.maxTextureSize);ft=Gt(_,ft);let Tt=r.convert(_.format,_.colorSpace),Ht=r.convert(_.type),H=b(_.internalFormat,Tt,Ht,_.normalized,_.colorSpace,_.isVideoTexture);st(lt,_);let L,it=_.mipmaps,J=_.isVideoTexture!==!0,ut=St.__version===void 0||pt===!0,It=Ct.dataReady,Ft=I(_,ft);if(_.isDepthTexture)H=v(_.format===sr,_.type),ut&&(J?e.texStorage2D(n.TEXTURE_2D,1,H,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,H,ft.width,ft.height,0,Tt,Ht,null));else if(_.isDataTexture)if(it.length>0){J&&ut&&e.texStorage2D(n.TEXTURE_2D,Ft,H,it[0].width,it[0].height);for(let yt=0,Yt=it.length;yt<Yt;yt++)L=it[yt],J?It&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,L.width,L.height,Tt,Ht,L.data):e.texImage2D(n.TEXTURE_2D,yt,H,L.width,L.height,0,Tt,Ht,L.data);_.generateMipmaps=!1}else J?(ut&&e.texStorage2D(n.TEXTURE_2D,Ft,H,ft.width,ft.height),It&&ne(_,ft,Tt,Ht)):e.texImage2D(n.TEXTURE_2D,0,H,ft.width,ft.height,0,Tt,Ht,ft.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){J&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,H,it[0].width,it[0].height,ft.depth);for(let yt=0,Yt=it.length;yt<Yt;yt++)if(L=it[yt],_.format!==Fi)if(Tt!==null)if(J){if(It)if(_.layerUpdates.size>0){let Kt=Iu(L.width,L.height,_.format,_.type);for(let Bt of _.layerUpdates){let ie=L.data.subarray(Bt*Kt/L.data.BYTES_PER_ELEMENT,(Bt+1)*Kt/L.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,Bt,L.width,L.height,1,Tt,ie)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,L.width,L.height,ft.depth,Tt,L.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,H,L.width,L.height,ft.depth,0,L.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?It&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,L.width,L.height,ft.depth,Tt,Ht,L.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,H,L.width,L.height,ft.depth,0,Tt,Ht,L.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{J&&ut&&e.texStorage2D(n.TEXTURE_2D,Ft,H,it[0].width,it[0].height);for(let yt=0,Yt=it.length;yt<Yt;yt++)L=it[yt],_.format!==Fi?Tt!==null?J?It&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,L.width,L.height,Tt,L.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,H,L.width,L.height,0,L.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?It&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,L.width,L.height,Tt,Ht,L.data):e.texImage2D(n.TEXTURE_2D,yt,H,L.width,L.height,0,Tt,Ht,L.data)}else if(_.isDataArrayTexture)if(J){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,H,ft.width,ft.height,ft.depth),It)if(_.layerUpdates.size>0){let yt=Iu(ft.width,ft.height,_.format,_.type);for(let Yt of _.layerUpdates){let Kt=ft.data.subarray(Yt*yt/ft.data.BYTES_PER_ELEMENT,(Yt+1)*yt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,ft.width,ft.height,1,Tt,Ht,Kt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Ht,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,H,ft.width,ft.height,ft.depth,0,Tt,Ht,ft.data);else if(_.isData3DTexture)J?(ut&&e.texStorage3D(n.TEXTURE_3D,Ft,H,ft.width,ft.height,ft.depth),It&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Ht,ft.data)):e.texImage3D(n.TEXTURE_3D,0,H,ft.width,ft.height,ft.depth,0,Tt,Ht,ft.data);else if(_.isFramebufferTexture){if(ut)if(J)e.texStorage2D(n.TEXTURE_2D,Ft,H,ft.width,ft.height);else{let yt=ft.width,Yt=ft.height;for(let Kt=0;Kt<Ft;Kt++)e.texImage2D(n.TEXTURE_2D,Kt,H,yt,Yt,0,Tt,Ht,null),yt>>=1,Yt>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let yt=n.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==yt){yt.appendChild(ft),f.add(_),yt.onpaint=ie=>{let Je=ie.changedElements;for(let Mn of f)Je.includes(Mn.image)&&(Mn.needsUpdate=!0)},yt.requestPaint();return}let Yt;try{Yt=yt.getElementImageDefaultSize(ft)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;yt.requestPaint();return}let Kt=Math.ceil(Yt.width),Bt=Math.ceil(Yt.height);if(Kt===0||Bt===0)return;(ut||R.__width!==Kt||R.__height!==Bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Kt,Bt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Kt,R.__height=Bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ft,{width:Kt,height:Bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(J&&ut){let yt=Wt(it[0]);e.texStorage2D(n.TEXTURE_2D,Ft,H,yt.width,yt.height)}for(let yt=0,Yt=it.length;yt<Yt;yt++)L=it[yt],J?It&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Tt,Ht,L):e.texImage2D(n.TEXTURE_2D,yt,H,Tt,Ht,L);_.generateMipmaps=!1}else if(J){if(ut){let yt=Wt(ft);e.texStorage2D(n.TEXTURE_2D,Ft,H,yt.width,yt.height)}It&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Ht,ft)}else e.texImage2D(n.TEXTURE_2D,0,H,Tt,Ht,ft);P(_)&&_.mipmapsAutoUpdate===!0&&M(lt),St.__version=Ct.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function ge(R,_,K){if(_.image.length!==6)return;let lt=Rt(R,_),pt=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+K);let Ct=i.get(pt);if(pt.version!==Ct.__version||lt===!0){e.activeTexture(n.TEXTURE0+K);let St=dn.getPrimaries(dn.workingColorSpace),Z=_.colorSpace===ps?null:dn.getPrimaries(_.colorSpace),ft=_.colorSpace===ps||St===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Tt=_.isCompressedTexture||_.image[0].isCompressedTexture,Ht=_.image[0]&&_.image[0].isDataTexture,H=[];for(let Bt=0;Bt<6;Bt++)!Tt&&!Ht?H[Bt]=y(_.image[Bt],!0,s.maxCubemapSize):H[Bt]=Ht?_.image[Bt].image:_.image[Bt],H[Bt]=Gt(_,H[Bt]);let L=H[0],it=r.convert(_.format,_.colorSpace),J=r.convert(_.type),ut=b(_.internalFormat,it,J,_.normalized,_.colorSpace),It=_.isVideoTexture!==!0,Ft=Ct.__version===void 0||lt===!0,yt=pt.dataReady,Yt=I(_,L);st(n.TEXTURE_CUBE_MAP,_);let Kt;if(_.isDepthTexture){if(ut=v(_.format===sr,_.type),Ft)if(It)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,L.width,L.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,ut,L.width,L.height,0,it,J,null)}else if(Tt){It&&Ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,ut,L.width,L.height);for(let Bt=0;Bt<6;Bt++){Kt=H[Bt].mipmaps;for(let ie=0;ie<Kt.length;ie++){let Je=Kt[ie];_.format!==Fi?it!==null?It?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ie,0,0,Je.width,Je.height,it,Je.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ie,ut,Je.width,Je.height,0,Je.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ie,0,0,Je.width,Je.height,it,J,Je.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ie,ut,Je.width,Je.height,0,it,J,Je.data)}}}else{if(Kt=_.mipmaps,It&&Ft){Kt.length>0&&Yt++;let Bt=Wt(H[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,ut,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Ht){It?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,H[Bt].width,H[Bt].height,it,J,H[Bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,ut,H[Bt].width,H[Bt].height,0,it,J,H[Bt].data);for(let ie=0;ie<Kt.length;ie++){let Mn=Kt[ie].image[Bt].image;It?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ie+1,0,0,Mn.width,Mn.height,it,J,Mn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ie+1,ut,Mn.width,Mn.height,0,it,J,Mn.data)}}else{It?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,it,J,H[Bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,ut,it,J,H[Bt]);for(let ie=0;ie<Kt.length;ie++){let Je=Kt[ie];It?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ie+1,0,0,it,J,Je.image[Bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ie+1,ut,it,J,Je.image[Bt])}}}P(_)&&_.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Ct.__version=pt.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function _e(R,_,K,lt,pt,Ct){let St=r.convert(K.format,K.colorSpace),Z=r.convert(K.type),ft=b(K.internalFormat,St,Z,K.normalized,K.colorSpace),Tt=i.get(_),Ht=i.get(K);if(Ht.__renderTarget=_,!Tt.__hasExternalTextures){let H=Math.max(1,_.width>>Ct),L=Math.max(1,_.height>>Ct);pt===n.TEXTURE_3D||pt===n.TEXTURE_2D_ARRAY?e.texImage3D(pt,Ct,ft,H,L,_.depth,0,St,Z,null):e.texImage2D(pt,Ct,ft,H,L,0,St,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Nt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,pt,Ht.__webglTexture,0,qt(_)):(pt===n.TEXTURE_2D||pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,pt,Ht.__webglTexture,Ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(R,_,K){if(n.bindRenderbuffer(n.RENDERBUFFER,R),_.depthBuffer){let lt=_.depthTexture,pt=lt&&lt.isDepthTexture?lt.type:null,Ct=v(_.stencilBuffer,pt),St=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Nt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(_),Ct,_.width,_.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(_),Ct,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,R)}else{let lt=_.textures;for(let pt=0;pt<lt.length;pt++){let Ct=lt[pt],St=r.convert(Ct.format,Ct.colorSpace),Z=r.convert(Ct.type),ft=b(Ct.internalFormat,St,Z,Ct.normalized,Ct.colorSpace);Nt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(_),ft,_.width,_.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(_),ft,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ft,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(R,_,K){let lt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=i.get(_.depthTexture);pt.__renderTarget=_;let Ct=lt?_.depthTexture.image[0]:_.depthTexture.image;(!pt.__webglTexture||Ct.width!==_.width||Ct.height!==_.height)&&(Ct.width=_.width,Ct.height=_.height,_.depthTexture.needsUpdate=!0),lt?nt(_.depthTexture,0):k(_.depthTexture,0);let St=pt.__webglTexture,Z=qt(_),ft=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Tt=_.depthTexture.format===sr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===js)Nt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Tt,ft,St,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,Tt,ft,St,0);else if(_.depthTexture.format===sr)Nt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Tt,ft,St,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,Tt,ft,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(R){let _=i.get(R),K=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let lt=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),lt){let pt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,lt.removeEventListener("dispose",pt)};lt.addEventListener("dispose",pt),_.__depthDisposeCallback=pt}_.__boundDepthTexture=lt}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(K)for(let lt=0;lt<6;lt++)de(_.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?de(_.__webglFramebuffer[0],R,0):de(_.__webglFramebuffer,R,0);else if(K){_.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[lt]),_.__webglDepthbuffer[lt]===void 0)_.__webglDepthbuffer[lt]=n.createRenderbuffer(),Xt(_.__webglDepthbuffer[lt],R,!1);else{let pt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=_.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,Ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Xt(_.__webglDepthbuffer,R,!1);else{let pt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,Ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(R,_,K){let lt=i.get(R);_!==void 0&&_e(lt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Re(R)}function Lt(R){let _=R.texture,K=i.get(R),lt=i.get(_);R.addEventListener("dispose",D),T(R);let pt=R.textures,Ct=R.isWebGLCubeRenderTarget===!0,St=pt.length>1;if(St||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=_.version,o.memory.textures++),Ct){K.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0){K.__webglFramebuffer[Z]=[];for(let ft=0;ft<_.mipmaps.length;ft++)K.__webglFramebuffer[Z][ft]=n.createFramebuffer()}else K.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(_.mipmaps.length>0){K.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)K.__webglFramebuffer[Z]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(St)for(let Z=0,ft=pt.length;Z<ft;Z++){let Tt=i.get(pt[Z]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Nt(R)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Z=0;Z<pt.length;Z++){let ft=pt[Z];K.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Z]);let Tt=r.convert(ft.format,ft.colorSpace),Ht=r.convert(ft.type),H=b(ft.internalFormat,Tt,Ht,ft.normalized,ft.colorSpace,R.isXRRenderTarget===!0),L=qt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,L,H,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,K.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Xt(K.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),st(n.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0)for(let ft=0;ft<_.mipmaps.length;ft++)_e(K.__webglFramebuffer[Z][ft],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft);else _e(K.__webglFramebuffer[Z],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);P(_)?M(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(St){for(let Z=0,ft=pt.length;Z<ft;Z++){let Tt=pt[Z],Ht=i.get(Tt),H=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(H=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(H,Ht.__webglTexture),st(H,Tt),_e(K.__webglFramebuffer,R,Tt,n.COLOR_ATTACHMENT0+Z,H,0),P(Tt)&&M(H)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,lt.__webglTexture),st(Z,_),_.mipmaps.length>0)for(let ft=0;ft<_.mipmaps.length;ft++)_e(K.__webglFramebuffer[ft],R,_,n.COLOR_ATTACHMENT0,Z,ft);else _e(K.__webglFramebuffer,R,_,n.COLOR_ATTACHMENT0,Z,0);P(_)?M(Z):_.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Re(R)}function Q(R){let _=R.textures;for(let K=0,lt=_.length;K<lt;K++){let pt=_[K];if(P(pt)&&pt.mipmapsAutoUpdate===!0){let Ct=C(R),St=i.get(pt).__webglTexture;e.bindTexture(Ct,St),M(Ct),e.unbindTexture()}}}let Zt=[];function oe(R){if(R.samples>0){if(Nt(R)===!1){let _=R.textures,K=R.width,lt=R.height,pt=n.COLOR_BUFFER_BIT,Ct=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(R),Z=_.length>1;if(Z)for(let Tt=0;Tt<_.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Tt=0;Tt<_.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(pt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(pt|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[Tt]);let Ht=i.get(_[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ht,0)}n.blitFramebuffer(0,0,K,lt,0,0,K,lt,pt,n.NEAREST),A===!0&&(Zt.length=0,Zt.push(n.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Zt.push(Ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let Tt=0;Tt<_.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,St.__webglColorRenderbuffer[Tt]);let Ht=i.get(_[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,Ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&A){let _=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function qt(R){return Math.min(s.maxSamples,R.samples)}function Nt(R){let _=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ce(R){let _=o.render.frame;c.get(R)!==_&&(c.set(R,_),R.update())}function Gt(R,_){let K=R.colorSpace,lt=R.format,pt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==CA&&K!==ps&&(dn.getTransfer(K)===Tn?(lt!==Fi||pt!==Ei)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",K)),_}function Wt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Vt,this.resetTextureUnits=et,this.getTextureUnits=ot,this.setTextureUnits=xt,this.setTexture2D=k,this.setTexture2DArray=W,this.setTexture3D=tt,this.setTextureCube=nt,this.rebindTextures=Qt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Nt,this.dispose=G}function YM(n,t){function e(i,s=ps){let r,o=dn.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mu)return n.BYTE;if(i===gu)return n.SHORT;if(i===Ga)return n.UNSIGNED_SHORT;if(i===Jc)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===Ni)return n.HALF_FLOAT;if(i===yu)return n.ALPHA;if(i===_u)return n.RGB;if(i===Fi)return n.RGBA;if(i===js)return n.DEPTH_COMPONENT;if(i===sr)return n.DEPTH_STENCIL;if(i===jc)return n.RED;if(i===$c)return n.RED_INTEGER;if(i===Ao)return n.RG;if(i===tf)return n.RG_INTEGER;if(i===ef)return n.RGBA_INTEGER;if(i===YA||i===JA||i===ZA||i===KA)if(o===Tn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===YA)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===JA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ZA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===KA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===YA)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===JA)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ZA)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===KA)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nf||i===sf||i===rf||i===of)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===of)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===af||i===Af||i===lf||i===cf||i===ff||i===jA||i===hf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===af||i===Af)return o===Tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cf)return r.COMPRESSED_R11_EAC;if(i===ff)return r.COMPRESSED_SIGNED_R11_EAC;if(i===jA)return r.COMPRESSED_RG11_EAC;if(i===hf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uf||i===df||i===pf||i===mf||i===gf||i===xf||i===vf||i===yf||i===_f||i===Mf||i===wf||i===bf||i===Sf||i===Ef)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===df)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_f)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sf)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ef)return o===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cf||i===Tf||i===Pf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Cf)return o===Tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rf||i===Df||i===$A||i===If)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Df)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$A)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===If)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ko?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var JM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZM=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new UA(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ki({vertexShader:JM,fragmentShader:ZM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends $s{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",A=1,l=null,c=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding!="undefined",g=new qu,m={},y=e.getContextAttributes(),P=null,M=null,C=[],b=[],v=new Ie,I=null,T=null,w=new Bi;w.viewport=new en;let U=new Bi;U.viewport=new en;let D=[w,U],N=new Xc,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let k=C[rt];return k===void 0&&(k=new Da,C[rt]=k),k.getTargetRaySpace()},this.getControllerGrip=function(rt){let k=C[rt];return k===void 0&&(k=new Da,C[rt]=k),k.getGripSpace()},this.getHand=function(rt){let k=C[rt];return k===void 0&&(k=new Da,C[rt]=k),k.getHandSpace()};function Y(rt){let k=b.indexOf(rt.inputSource);if(k===-1)return;let W=C[k];W!==void 0&&(W.update(rt.inputSource,rt.frame,l||o),W.dispatchEvent({type:rt.type,data:rt.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let rt=0;rt<C.length;rt++){let k=b[rt];k!==null&&(b[rt]=null,C[rt].disconnect(k))}F=null,G=null,g.reset();for(let rt in m)delete m[rt];if(t.setRenderTarget(P),d=null,h=null,f=null,s=null,M=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(v.width,v.height,!1),T!==null){let rt=T.camera;rt.fov=T.fov,rt.zoom=T.zoom,rt.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(rt){l=rt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,tt=null,nt=null;y.depth&&(nt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=y.stencil?sr:js,tt=y.stencil?ko:ds);let gt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(gt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new ni(h.textureWidth,h.textureHeight,{format:Fi,type:Ei,depthTexture:new Vs(h.textureWidth,h.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let W={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ni(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(A),l=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(rt){for(let k=0;k<rt.removed.length;k++){let W=rt.removed[k],tt=b.indexOf(W);tt>=0&&(b[tt]=null,C[tt].disconnect(W))}for(let k=0;k<rt.added.length;k++){let W=rt.added[k],tt=b.indexOf(W);if(tt===-1){for(let gt=0;gt<C.length;gt++)if(gt>=b.length){b.push(W),tt=gt;break}else if(b[gt]===null){b[gt]=W,tt=gt;break}if(tt===-1)break}let nt=C[tt];nt&&nt.connect(W)}}function $(rt,k){k===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(k.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let k=rt.near,W=rt.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(W=g.depthFar)),N.near=U.near=w.near=k,N.far=U.far=w.far=W,(F!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,G=N.far),N.layers.mask=rt.layers.mask|6,w.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let tt=rt.parent,nt=N.cameras;$(N,tt);for(let gt=0;gt<nt.length;gt++)$(nt[gt],tt);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&rt.isPerspectiveCamera&&(T={camera:rt,fov:rt.fov,zoom:rt.zoom}),et(rt,N,tt)};function et(rt,k,W){W===null?rt.matrix.copy(k.matrixWorld):(rt.matrix.copy(W.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(k.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(k.projectionMatrix),rt.projectionMatrixInverse.copy(k.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=PA*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return A},this.setFoveation=function(rt){A=rt,h!==null&&(h.fixedFoveation=rt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=rt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(rt){return m[rt]};let ot=null;function xt(rt,k){if(c=k.getViewerPose(l||o),p=k,c!==null){let W=c.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let tt=!1;W.length!==N.cameras.length&&(N.cameras.length=0,tt=!0);for(let ct=0;ct<W.length;ct++){let st=W[ct],Rt=null;if(d!==null)Rt=d.getViewport(st);else{let ne=f.getViewSubImage(h,st);Rt=ne.viewport,ct===0&&(t.setRenderTargetTextures(M,ne.colorTexture,ne.depthStencilTexture),t.setRenderTarget(M))}let wt=D[ct];wt===void 0&&(wt=new Bi,wt.layers.enable(ct),wt.viewport=new en,D[ct]=wt),wt.matrix.fromArray(st.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(st.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),ct===0&&(N.matrix.copy(wt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),tt===!0&&N.cameras.push(wt)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let ct=f.getDepthInformation(W[0]);ct&&ct.isValid&&ct.texture&&g.init(ct,s.renderState)}if(nt&&nt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let ct=0;ct<W.length;ct++){let st=W[ct].camera;if(st){let Rt=m[st];Rt||(Rt=new UA,m[st]=Rt);let wt=f.getCameraImage(st);Rt.sourceTexture=wt}}}}for(let W=0;W<C.length;W++){let tt=b[W],nt=C[W];tt!==null&&nt!==void 0&&nt.update(tt,k,l||o)}ot&&ot(rt,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),p=null}let Vt=new hm;Vt.setAnimationLoop(xt),this.setAnimationLoop=function(rt){ot=rt},this.dispose=function(){}}},KM=new qe,Mm=new Ke;Mm.set(-1,0,0,0,1,0,0,0,1);function jM(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Pu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,P,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),c(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?A(g,m,y,P):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===yi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===yi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),P=y.envMap,M=y.envMapRotation;P&&(g.envMap.value=P,g.envMapRotation.value.setFromMatrix4(KM.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Mm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function A(g,m,y,P){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=P*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $M(n,t,e,i){let s={},r={};function o(y,P){let M=P.program;i.uniformBlockBinding(y,M,s[y.id])}function a(y,P){let M=s[y.id];M===void 0&&(p(y),M=A(y),s[y.id]=M,y.addEventListener("dispose",g));let C=P.program;i.updateUBOMapping(y,C);let b=t.render.frame;r[y.id]!==b&&(l(y),r[y.id]=b)}function A(y){let P=n.createBuffer(),M=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,M,C),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function l(y){let P=s[y.id],M=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let b=0,v=M.length;b<v;b++){let I=M[b];if(Array.isArray(I))for(let T=0,w=I.length;T<w;T++)c(I[T],b,T,C);else c(I,b,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(y,P,M,C){if(h(y,P,M,C)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let I=0;for(let T=0;T<v.length;T++){let w=v[T],U=x(w,!0);f(w,y.__data,I),I+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function f(y,P,M){typeof y=="number"||typeof y=="boolean"?P[M]=y:y.isMatrix3?(P[M]=y.elements[0],P[M+1]=y.elements[1],P[M+2]=y.elements[2],P[M+3]=0,P[M+4]=y.elements[3],P[M+5]=y.elements[4],P[M+6]=y.elements[5],P[M+7]=0,P[M+8]=y.elements[6],P[M+9]=y.elements[7],P[M+10]=y.elements[8],P[M+11]=0):ArrayBuffer.isView(y)?P.set(y.subarray(0,P.length-M),M):y.toArray(P,M)}function h(y,P,M,C){let b=y.value,v=P+"_"+M;if(Array.isArray(b)){C[v]===void 0&&(C[v]=[]);let I=C[v],T=!1;for(let w=0;w<b.length;w++)d(b[w],I,w)===!0&&(T=!0);return T}return d(b,C,v)}function d(y,P,M){if(P[M]===void 0)return typeof y=="number"||typeof y=="boolean"?P[M]=y:ArrayBuffer.isView(y)?P[M]=y.slice():P[M]=y.clone(),!0;{let C=P[M];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return P[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(y){let P=y.uniforms,M=0,C=16;for(let v=0,I=P.length;v<I;v++){let T=Array.isArray(P[v])?P[v]:[P[v]];for(let w=0,U=T.length;w<U;w++){let D=T[w],N=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(P[v])||Array.isArray(D.value),G=M;for(let V=0,X=N.length;V<X;V++){let $=N[V],et=x($,F),ot=M%C,xt=ot%et.boundary,Vt=ot+xt;M+=xt,Vt!==0&&C-Vt<et.storage&&(M+=C-Vt),V===0&&(G=M),M+=et.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((M-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let b=M%C;return b>0&&(M+=C-b),y.__size=M,y.__cache={},this}function x(y,P){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",y),P===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let P=y.target;P.removeEventListener("dispose",g),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var tw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rr=null;function ew(){return rr===null&&(rr=new tr(tw,16,16,Ao,Ni),rr.name="DFG_LUT",rr.minFilter=ei,rr.magFilter=ei,rr.wrapS=Zs,rr.wrapT=Zs,rr.generateMipmaps=!1,rr.needsUpdate=!0),rr}var Of=class{constructor(t={}){let{canvas:e=z0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ei}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,g=new Set([ef,tf,$c]),m=new Set([Ei,ds,Ga,ko,Zc,Kc]),y=new Uint32Array(4),P=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,v=[],I=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,U=!1,D=null,N=null,F=null,G=null;this._outputColorSpace=Ln;let Y=0,V=0,X=null,$=-1,et=null,ot=new en,xt=new en,Vt=null,rt=new le(0),k=0,W=e.width,tt=e.height,nt=1,gt=null,mt=null,ct=new en(0,0,W,tt),st=new en(0,0,W,tt),Rt=!1,wt=new no,ne=new Tc,ce=!1,ge=!1,_e=new qe,Xt=new E,de=new en,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function Lt(){return X===null?nt:1}let Q=i;function Zt(B,j){return e.getContext(B,j)}let oe,qt,Nt,Ce,Gt,Wt,R,_,K,lt,pt,Ct,St,Z,ft,Tt,Ht,H,L,it,J,ut,It;try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qc}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),Q===null){let j="webgl2";if(Q=Zt(j,B),Q===null)throw Zt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(B){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Qe("WebGLRenderer: "+B.message),B}function Ft(){oe=new h_(Q),oe.init(),J=new YM(Q,oe),qt=new e_(Q,oe,t,J),Nt=new QM(Q,oe),qt.reversedDepthBuffer&&h&&Nt.buffers.depth.setReversed(!0),N=Q.createFramebuffer(),F=Q.createFramebuffer(),G=Q.createFramebuffer(),Ce=new p_(Q),Gt=new IM,Wt=new qM(Q,oe,Nt,Gt,qt,J,Ce),R=new f_(w),_=new d1(Q),ut=new $y(Q,_),K=new u_(Q,_,Ce,ut),lt=new g_(Q,K,_,ut,Ce),H=new m_(Q,qt,Wt),ft=new n_(Gt),pt=new DM(w,R,oe,qt,ut,ft),Ct=new jM(w,Gt),St=new LM,Z=new kM(oe),Ht=new jy(w,R,Nt,lt,p,A),Tt=new WM(w,lt,qt),It=new $M(Q,Ce,qt,Nt),L=new t_(Q,oe,Ce),it=new d_(Q,oe,Ce),Ce.programs=pt.programs,w.capabilities=qt,w.extensions=oe,w.properties=Gt,w.renderLists=St,w.shadowMap=Tt,w.state=Nt,w.info=Ce}x!==Ei&&(T=new v_(x,e.width,e.height,a,s,r));let yt=new Yu(w,Q);this.xr=yt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let B=oe.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=oe.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(B){B===void 0||B===nt||(nt=B,this.setSize(W,tt,!1))},this.getSize=function(B){return B.set(W,tt)},this.setSize=function(B,j,vt=!0){if(yt.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}W=B,tt=j,e.width=Math.floor(B*nt),e.height=Math.floor(j*nt),vt===!0&&(e.style.width=B+"px",e.style.height=j+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,B,j)},this.getDrawingBufferSize=function(B){return B.set(W*nt,tt*nt).floor()},this.setDrawingBufferSize=function(B,j,vt){W=B,tt=j,nt=vt,e.width=Math.floor(B*vt),e.height=Math.floor(j*vt),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,B,j)},this.setEffects=function(B){if(x===Ei){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let j=0;j<B.length;j++)if(B[j].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(ot)},this.getViewport=function(B){return B.copy(ct)},this.setViewport=function(B,j,vt,At){B.isVector4?ct.set(B.x,B.y,B.z,B.w):ct.set(B,j,vt,At),Nt.viewport(ot.copy(ct).multiplyScalar(Lt()).round())},this.getScissor=function(B){return B.copy(st)},this.setScissor=function(B,j,vt,At){B.isVector4?st.set(B.x,B.y,B.z,B.w):st.set(B,j,vt,At),Nt.scissor(xt.copy(st).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(B){Nt.setScissorTest(Rt=B)},this.setOpaqueSort=function(B){gt=B},this.setTransparentSort=function(B){mt=B},this.getClearColor=function(B){return B.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(B=!0,j=!0,vt=!0){let At=0;if(B){let ht=!1;if(X!==null){let ee=X.texture.format;ht=g.has(ee)}if(ht){let ee=X.texture.type,Me=m.has(ee),se=Ht.getClearColor(),ae=Ht.getClearAlpha(),Ue=se.r,Ge=se.g,Jt=se.b;Me?(y[0]=Ue,y[1]=Ge,y[2]=Jt,y[3]=ae,Q.clearBufferuiv(Q.COLOR,0,y)):(P[0]=Ue,P[1]=Ge,P[2]=Jt,P[3]=ae,Q.clearBufferiv(Q.COLOR,0,P))}else At|=Q.COLOR_BUFFER_BIT}j&&(At|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(At|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),At!==0&&Q.clear(At)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),D=B},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),T!==null&&T.dispose(),Ht.dispose(),St.dispose(),Z.dispose(),Wt.dispose(),Gt.dispose(),R.dispose(),lt.dispose(),K.dispose(),ut.dispose(),It.dispose(),pt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",ai),yt.removeEventListener("sessionend",di),Fe.stop()};function Yt(B){B.preventDefault(),Cu("WebGLRenderer: Context Lost."),U=!0}function Kt(){Cu("WebGLRenderer: Context Restored."),U=!1;let B=Ce.autoReset,j=Tt.enabled,vt=Tt.autoUpdate,At=Tt.needsUpdate,ht=Tt.type;Ft(),Ce.autoReset=B,Tt.enabled=j,Tt.autoUpdate=vt,Tt.needsUpdate=At,Tt.type=ht}function Bt(B){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ie(B){let j=B.target;j.removeEventListener("dispose",ie),Je(j)}function Je(B){Mn(B),Gt.remove(B)}function Mn(B){let j=Gt.get(B).programs;j!==void 0&&(j.forEach(function(vt){pt.releaseProgram(vt)}),(B.isShaderMaterial||B.isNodeMaterial)&&pt.releaseShaderCache(B))}this.renderBufferDirect=function(B,j,vt,At,ht,ee){j===null&&(j=Re);let Me=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,se=is(B,j,vt,At,ht);Nt.setMaterial(At,Me);let ae=vt.index,Ue=1;if(At.wireframe===!0){if(ae=K.getWireframeAttribute(vt),ae===void 0)return;Ue=2}let Ge=vt.drawRange,Jt=vt.attributes.position,we=Ge.start*Ue,$e=(Ge.start+Ge.count)*Ue;ee!==null&&(we=Math.max(we,ee.start*Ue),$e=Math.min($e,(ee.start+ee.count)*Ue)),ae!==null?(we=Math.max(we,0),$e=Math.min($e,ae.count)):Jt!=null&&(we=Math.max(we,0),$e=Math.min($e,Jt.count));let Un=$e-we;if(Un<0||Un===1/0)return;ut.setup(ht,At,se,vt,ae);let yn,mn=L;if(ae!==null&&(yn=_.get(ae),mn=it,mn.setIndex(yn)),ht.isMesh)At.wireframe===!0?(Nt.setLineWidth(At.wireframeLinewidth*Lt()),mn.setMode(Q.LINES)):mn.setMode(Q.TRIANGLES);else if(ht.isLine){let Ai=At.linewidth;Ai===void 0&&(Ai=1),Nt.setLineWidth(Ai*Lt()),ht.isLineSegments?mn.setMode(Q.LINES):ht.isLineLoop?mn.setMode(Q.LINE_LOOP):mn.setMode(Q.LINE_STRIP)}else ht.isPoints?mn.setMode(Q.POINTS):ht.isSprite&&mn.setMode(Q.TRIANGLES);if(ht.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))mn.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let Ai=ht._multiDrawStarts,fe=ht._multiDrawCounts,li=ht._multiDrawCount,ze=ae?_.get(ae).bytesPerElement:1,gn=Gt.get(At).currentProgram.getUniforms();for(let jn=0;jn<li;jn++)gn.setValue(Q,"_gl_DrawID",jn),mn.render(Ai[jn]/ze,fe[jn])}else if(ht.isInstancedMesh)mn.renderInstances(we,Un,ht.count);else if(vt.isInstancedBufferGeometry){let Ai=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,fe=Math.min(vt.instanceCount,Ai);mn.renderInstances(we,Un,fe)}else mn.render(we,Un)};function Zn(B,j,vt,At){D!==null&&B.isNodeMaterial&&D.setObject(At,B),ce===!0&&ft.setState(B,vt,!1),B.transparent===!0&&B.side===Vn&&B.forceSinglePass===!1?(B.side=yi,B.needsUpdate=!0,Ti(B,j,At),B.side=oo,B.needsUpdate=!0,Ti(B,j,At),B.side=Vn):Ti(B,j,At)}this.compile=function(B,j,vt=null){vt===null&&(vt=B),D!==null&&D.renderStart(B,j,vt),b=Z.get(vt),b.init(j),I.push(b),vt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(j.layers)&&(b.pushLight(ht),ht.castShadow&&b.pushShadow(ht))}),B!==vt&&B.traverseVisible(function(ht){ht.isLight&&ht.layers.test(j.layers)&&(b.pushLight(ht),ht.castShadow&&b.pushShadow(ht))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),ge=this.localClippingEnabled,ce=ft.init(this.clippingPlanes,ge),ce===!0&&ft.setGlobalState(this.clippingPlanes,j),D!==null&&Tt.render(b.state.shadowsArray,vt,j);let At=new Set;return B.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let ee=ht.material;if(ee)if(Array.isArray(ee))for(let Me=0;Me<ee.length;Me++){let se=ee[Me];Zn(se,vt,j,ht),At.add(se)}else Zn(ee,vt,j,ht),At.add(ee)}),b=I.pop(),D!==null&&D.renderEnd(),At},this.compileAsync=function(B,j,vt=null){let At=this.compile(B,j,vt);return new Promise(ht=>{function ee(){if(At.forEach(function(Me){let ae=Gt.get(Me).currentProgram;(ae===void 0||ae.isReady())&&At.delete(Me)}),At.size===0){ht(B);return}setTimeout(ee,10)}oe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let bi=null;function Oi(B){bi&&bi(B)}function ai(){Fe.stop()}function di(){Fe.start()}let Fe=new hm;Fe.setAnimationLoop(Oi),typeof self!="undefined"&&Fe.setContext(self),this.setAnimationLoop=function(B){bi=B,yt.setAnimationLoop(B),B===null?Fe.stop():Fe.start()},yt.addEventListener("sessionstart",ai),yt.addEventListener("sessionend",di),this.render=function(B,j){if(j!==void 0&&j.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;D!==null&&D.renderStart(B,j);let vt=yt.enabled===!0&&yt.isPresenting===!0,At=T!==null&&(X===null||vt)&&T.begin(w,X);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(j),j=yt.getCamera()),B.isScene===!0&&B.onBeforeRender(w,B,j,X),b=Z.get(B,I.length),b.init(j),b.state.textureUnits=Wt.getTextureUnits(),I.push(b),_e.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?ne.setFromArrayCamera(j):wt.setFromProjectionMatrix(_e,Es,j.reversedDepth),ge=this.localClippingEnabled,ce=ft.init(this.clippingPlanes,ge),C=St.get(B,v.length),C.init(),v.push(C),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Me=w.xr.getDepthSensingMesh();Me!==null&&Kn(Me,j,-1/0,w.sortObjects)}Kn(B,j,0,w.sortObjects),C.finish(),D!==null&&D.updateLights(b.state.lightsArray),w.sortObjects===!0&&C.sort(gt,mt),Qt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Qt&&Ht.addToRenderList(C,B),this.info.autoReset===!0&&this.info.reset(),ce===!0&&ft.beginShadows();let ht=b.state.shadowsArray;if(Tt.render(ht,B,j),ce===!0&&ft.endShadows(),(At&&T.hasRenderPass())===!1){let Me=C.opaque,se=C.transmissive;if(b.setupLights(),j.isArrayCamera){let ae=j.cameras;if(se.length>0)for(let Ue=0,Ge=ae.length;Ue<Ge;Ue++){let Jt=ae[Ue];Dn(Me,se,B,Jt)}Qt&&Ht.render(B);for(let Ue=0,Ge=ae.length;Ue<Ge;Ue++){let Jt=ae[Ue];Vi(C,B,Jt,Jt.viewport)}}else se.length>0&&Dn(Me,se,B,j),Qt&&Ht.render(B),Vi(C,B,j)}X!==null&&V===0&&(Wt.updateMultisampleRenderTarget(X),Wt.updateRenderTargetMipmap(X)),At&&T.end(w),B.isScene===!0&&B.onAfterRender(w,B,j),ut.resetDefaultState(),$=-1,et=null,I.pop(),I.length>0?(b=I[I.length-1],Wt.setTextureUnits(b.state.textureUnits),ce===!0&&ft.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,D!==null&&D.renderEnd()};function Kn(B,j,vt,At){if(B.visible===!1)return;if(B.layers.test(j.layers)){if(B.isGroup)vt=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(j);else if(B.isLight)b.pushLight(B),B.castShadow&&b.pushShadow(B);else if(B.isSprite){let Me=j.isArrayCamera?ne:wt;if(!B.frustumCulled||B.intersectsFrustum(Me)){At&&de.setFromMatrixPosition(B.matrixWorld).applyMatrix4(_e);let se=lt.update(B),ae=B.material;ae.visible&&C.push(B,se,ae,vt,de.z,null,j)}}else if(B.isMesh||B.isLine||B.isPoints){let Me=j.isArrayCamera?ne:wt;if(!B.frustumCulled||B.intersectsFrustum(Me)){let se=lt.update(B),ae=B.material;if(At&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),de.copy(B.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),de.copy(se.boundingSphere.center)),de.applyMatrix4(B.matrixWorld).applyMatrix4(_e)),Array.isArray(ae)){let Ue=se.groups;for(let Ge=0,Jt=Ue.length;Ge<Jt;Ge++){let we=Ue[Ge],$e=ae[we.materialIndex];$e&&$e.visible&&C.push(B,se,$e,vt,de.z,we,j)}}else ae.visible&&C.push(B,se,ae,vt,de.z,null,j)}}}let ee=B.children;for(let Me=0,se=ee.length;Me<se;Me++)Kn(ee[Me],j,vt,At)}function Vi(B,j,vt,At){let{opaque:ht,transmissive:ee,transparent:Me}=B;b.setupLightsView(vt),ce===!0&&ft.setGlobalState(w.clippingPlanes,vt),At&&Nt.viewport(ot.copy(At)),ht.length>0&&ve(ht,j,vt),ee.length>0&&ve(ee,j,vt),Me.length>0&&ve(Me,j,vt),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Dn(B,j,vt,At){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[At.id]===void 0){let we=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[At.id]=new ni(1,1,{generateMipmaps:!0,type:we?Ni:Ei,minFilter:Tr,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dn.workingColorSpace})}let ee=b.state.transmissionRenderTarget[At.id],Me=At.viewport||ot;ee.setSize(Me.z*w.transmissionResolutionScale,Me.w*w.transmissionResolutionScale);let se=w.getRenderTarget(),ae=w.getActiveCubeFace(),Ue=w.getActiveMipmapLevel();w.setRenderTarget(ee),w.getClearColor(rt),k=w.getClearAlpha(),k<1&&w.setClearColor(16777215,.5),w.clear(),Qt&&Ht.render(vt);let Ge=w.toneMapping;w.toneMapping=ir;let Jt=At.viewport;if(At.viewport!==void 0&&(At.viewport=void 0),b.setupLightsView(At),ce===!0&&ft.setGlobalState(w.clippingPlanes,At),ve(B,vt,At),Wt.updateMultisampleRenderTarget(ee),Wt.updateRenderTargetMipmap(ee),oe.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let $e=0,Un=j.length;$e<Un;$e++){let yn=j[$e],{object:mn,geometry:Ai,material:fe,group:li}=yn;if(fe.side===Vn&&mn.layers.test(At.layers)){let ze=fe.side;fe.side=yi,fe.needsUpdate=!0,ys(mn,vt,At,Ai,fe,li),fe.side=ze,fe.needsUpdate=!0,we=!0}}we===!0&&(Wt.updateMultisampleRenderTarget(ee),Wt.updateRenderTargetMipmap(ee))}w.setRenderTarget(se,ae,Ue),w.setClearColor(rt,k),Jt!==void 0&&(At.viewport=Jt),w.toneMapping=Ge}function ve(B,j,vt){let At=j.isScene===!0?j.overrideMaterial:null;for(let ht=0,ee=B.length;ht<ee;ht++){let Me=B[ht],{object:se,geometry:ae,group:Ue}=Me,Ge=Me.material;Ge.allowOverride===!0&&At!==null&&(Ge=At),se.layers.test(vt.layers)&&ys(se,j,vt,ae,Ge,Ue)}}function ys(B,j,vt,At,ht,ee){D!==null&&ht.isNodeMaterial&&D.setObject(B,ht),B.onBeforeRender(w,j,vt,At,ht,ee),B.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ht.onBeforeRender(w,j,vt,At,B,ee),ht.transparent===!0&&ht.side===Vn&&ht.forceSinglePass===!1?(ht.side=yi,ht.needsUpdate=!0,w.renderBufferDirect(vt,j,At,ht,B,ee),ht.side=oo,ht.needsUpdate=!0,w.renderBufferDirect(vt,j,At,ht,B,ee),ht.side=Vn):w.renderBufferDirect(vt,j,At,ht,B,ee),B.onAfterRender(w,j,vt,At,ht,ee)}function _s(B){let j=0;for(let vt of B)vt.texture!==null&&j++;return j}function Ti(B,j,vt){j.isScene!==!0&&(j=Re);let At=Gt.get(B),ht=b.state.lights,ee=b.state.shadowsArray,Me=ht.state.version,se=pt.getParameters(B,ht.state,ee,j,vt,b.state.lightProbeGridArray),ae=pt.getProgramCacheKey(se),Ue=At.programs;At.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?j.environment:null,At.fog=j.fog;let Ge=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;At.envMap=R.get(B.envMap||At.environment,Ge),At.envMapRotation=At.environment!==null&&B.envMap===null?j.environmentRotation:B.envMapRotation,Ue===void 0&&(B.addEventListener("dispose",ie),Ue=new Map,At.programs=Ue,At.programVariants=new Map);let Jt=Ue.get(ae);if(Jt!==void 0){if(At.currentProgram===Jt&&At.lightsStateVersion===Me)return Ms(B,se),Jt}else se.uniforms=pt.getUniforms(B),D!==null&&B.isNodeMaterial&&D.build(B,vt,se),B.onBeforeCompile(se,w),Jt=pt.acquireProgram(se,ae),Ue.set(ae,Jt),At.uniforms=se.uniforms;let we=At.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(we.clippingPlanes=ft.uniform),Ms(B,se),At.needsLights=Gr(B),At.lightsStateVersion=Me,At.needsLights&&(we.ambientLightColor.value=ht.state.ambient,we.sunLights.value=ht.state.sun,we.sunLightShadows.value=ht.state.sunShadow,we.directionalLights.value=ht.state.directional,we.directionalLightShadows.value=ht.state.directionalShadow,we.spotLights.value=ht.state.spot,we.spotLightShadows.value=ht.state.spotShadow,we.rectAreaLights.value=ht.state.rectArea,we.ltc_1.value=ht.state.rectAreaLTC1,we.ltc_2.value=ht.state.rectAreaLTC2,we.pointLights.value=ht.state.point,we.pointLightShadows.value=ht.state.pointShadow,we.hemisphereLights.value=ht.state.hemi,we.sunShadowMatrix.value=ht.state.sunShadowMatrix,we.sunShadowCascade.value=ht.state.sunShadowCascade,we.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,we.spotLightMatrix.value=ht.state.spotLightMatrix,we.spotLightMap.value=ht.state.spotLightMap,we.pointShadowMatrix.value=ht.state.pointShadowMatrix),At.numLightProbeGrids=_s(b.state.lightProbeGridArray),At.currentProgram=Jt,At.uniformsList=null,Jt}function Gi(B,j,vt,At,ht){let ee=Gt.get(B),Me=ee.currentProgram.id+","+At+","+ht,se=ee.programVariants.get(Me);return se===void 0?(se=Ti(B,j,vt),ee.programVariants.set(Me,se)):(ee.currentProgram=se,ee.uniformsList=null,ee.outputColorSpace=At,ee.toneMapping=ht),se}function Xi(B){if(B.uniformsList===null){let j=B.currentProgram.getUniforms();B.uniformsList=Wa.seqWithValue(j.seq,B.uniforms)}return B.uniformsList}function Ms(B,j){let vt=Gt.get(B);vt.outputColorSpace=j.outputColorSpace,vt.batching=j.batching,vt.batchingColor=j.batchingColor,vt.instancing=j.instancing,vt.instancingColor=j.instancingColor,vt.instancingMorph=j.instancingMorph,vt.skinning=j.skinning,vt.morphTargets=j.morphTargets,vt.morphNormals=j.morphNormals,vt.morphColors=j.morphColors,vt.morphTargetsCount=j.morphTargetsCount,vt.numClippingPlanes=j.numClippingPlanes,vt.numIntersection=j.numClipIntersection,vt.vertexAlphas=j.vertexAlphas,vt.vertexTangents=j.vertexTangents,vt.toneMapping=j.toneMapping}function is(B,j,vt,At,ht){j.isScene!==!0&&(j=Re),Wt.resetTextureUnits();let ee=j.fog,Me=At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial?j.environment:null,se=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:dn.workingColorSpace,ae=At.isMeshStandardMaterial||At.isMeshLambertMaterial&&!At.envMap||At.isMeshPhongMaterial&&!At.envMap,Ue=R.get(At.envMap||Me,ae),Ge=At.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,Jt=!!vt.attributes.tangent&&(!!At.normalMap||At.anisotropy>0),we=!!vt.morphAttributes.position,$e=!!vt.morphAttributes.normal,Un=!!vt.morphAttributes.color,yn=ir;At.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(yn=w.toneMapping);let mn=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,Ai=mn!==void 0?mn.length:0,fe=Gt.get(At),li=b.state.lights;if(ce===!0&&(ge===!0||B!==et)){let In=B===et&&At.id===$;ft.setState(At,B,In)}let ze=!1,gn=!1;At.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==li.state.version||ht.isBatchedMesh&&fe.batching===!1||!ht.isBatchedMesh&&fe.batching===!0||ht.isBatchedMesh&&fe.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&fe.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&fe.instancing===!1||!ht.isInstancedMesh&&fe.instancing===!0||ht.isSkinnedMesh&&fe.skinning===!1||!ht.isSkinnedMesh&&fe.skinning===!0||ht.isInstancedMesh&&fe.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&fe.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&fe.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&fe.instancingMorph===!1&&ht.morphTexture!==null||fe.envMap!==Ue||At.fog===!0&&fe.fog!==ee||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==ft.numPlanes||fe.numIntersection!==ft.numIntersection)||fe.vertexAlphas!==Ge||fe.vertexTangents!==Jt||fe.morphTargets!==we||fe.morphNormals!==$e||fe.morphColors!==Un||fe.morphTargetsCount!==Ai||fe.numLightProbeGrids!==_s(b.state.lightProbeGridArray)?ze=!0:(fe.outputColorSpace!==se||fe.toneMapping!==yn)&&(gn=!0):(ze=!0,fe.__version=At.version);let jn=fe.currentProgram;(ze===!0||gn===!0)&&(jn=gn===!0?Gi(At,j,ht,se,yn):Ti(At,j,ht),D&&At.isNodeMaterial&&D.onUpdateProgram(At,jn,fe));let na=!1,ss=!1,hn=!1,un=jn.getUniforms(),En=fe.uniforms;if(Nt.useProgram(jn.program)&&(na=!0,ss=!0,hn=!0),At.id!==$&&($=At.id,ss=!0),na||et!==B){Nt.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),un.setValue(Q,"projectionMatrix",B.projectionMatrix),un.setValue(Q,"viewMatrix",B.matrixWorldInverse);let $n=un.map.cameraPosition;$n!==void 0&&$n.setValue(Q,Xt.setFromMatrixPosition(B.matrixWorld)),qt.logarithmicDepthBuffer&&un.setValue(Q,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(At.isMeshPhongMaterial||At.isMeshToonMaterial||At.isMeshLambertMaterial||At.isMeshBasicMaterial||At.isMeshStandardMaterial||At.isShaderMaterial)&&un.setValue(Q,"isOrthographic",B.isOrthographicCamera===!0),et!==B&&(et=B,ss=!0,hn=!0)}if(fe.needsLights&&(li.state.sunShadowMap.length>0&&un.setValue(Q,"sunShadowMap",li.state.sunShadowMap,Wt),li.state.directionalShadowMap.length>0&&un.setValue(Q,"directionalShadowMap",li.state.directionalShadowMap,Wt),li.state.spotShadowMap.length>0&&un.setValue(Q,"spotShadowMap",li.state.spotShadowMap,Wt),li.state.pointShadowMap.length>0&&un.setValue(Q,"pointShadowMap",li.state.pointShadowMap,Wt)),ht.isSkinnedMesh){un.setOptional(Q,ht,"bindMatrix"),un.setOptional(Q,ht,"bindMatrixInverse");let In=ht.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),un.setValue(Q,"boneTexture",In.boneTexture,Wt))}ht.isBatchedMesh&&(un.setOptional(Q,ht,"batchingTexture"),un.setValue(Q,"batchingTexture",ht._matricesTexture,Wt),un.setOptional(Q,ht,"batchingIdTexture"),un.setValue(Q,"batchingIdTexture",ht._indirectTexture,Wt),un.setOptional(Q,ht,"batchingColorTexture"),ht._colorsTexture!==null&&un.setValue(Q,"batchingColorTexture",ht._colorsTexture,Wt));let Wi=vt.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&H.update(ht,vt,jn),(ss||fe.receiveShadow!==ht.receiveShadow)&&(fe.receiveShadow=ht.receiveShadow,un.setValue(Q,"receiveShadow",ht.receiveShadow)),(At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial)&&At.envMap===null&&j.environment!==null&&(En.envMapIntensity.value=j.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=ew()),ss){if(un.setValue(Q,"toneMappingExposure",w.toneMappingExposure),fe.needsLights&&Vr(En,hn),ee&&At.fog===!0&&Ct.refreshFogUniforms(En,ee),Ct.refreshMaterialUniforms(En,At,nt,tt,b.state.transmissionRenderTarget[B.id]),fe.needsLights&&fe.numLightProbeGrids>0){let In=M,$n=0;for(let rs of b.state.lightProbeGridArray)rs.texture!==null&&(In.textures[$n]=rs.texture,In.min[$n]=rs.boundingBox.min,In.max[$n]=rs.boundingBox.max,In.resolution[$n]=rs.resolution,In.intensity[$n]=rs.intensity,$n++);for(let rs in In)In[rs].length=$n;En.probesSH.value=In.textures,En.probesMin.value=In.min,En.probesMax.value=In.max,En.probesResolution.value=In.resolution,En.probesIntensity.value=In.intensity}Wa.upload(Q,Xi(fe),En,Wt)}if(At.isShaderMaterial&&At.uniformsNeedUpdate===!0&&(Wa.upload(Q,Xi(fe),En,Wt),At.uniformsNeedUpdate=!1),At.isSpriteMaterial&&un.setValue(Q,"center",ht.center),un.setValue(Q,"modelViewMatrix",ht.modelViewMatrix),un.setValue(Q,"normalMatrix",ht.normalMatrix),un.setValue(Q,"modelMatrix",ht.matrixWorld),At.uniformsGroups!==void 0){let In=At.uniformsGroups;for(let $n=0,rs=In.length;$n<rs;$n++){let Cl=In[$n];It.update(Cl,jn),It.bind(Cl,jn)}}return jn}function Vr(B,j){B.ambientLightColor.needsUpdate=j,B.sunLights.needsUpdate=j,B.sunLightShadows.needsUpdate=j,B.directionalLights.needsUpdate=j,B.directionalLightShadows.needsUpdate=j,B.pointLights.needsUpdate=j,B.pointLightShadows.needsUpdate=j,B.spotLights.needsUpdate=j,B.spotLightShadows.needsUpdate=j,B.rectAreaLights.needsUpdate=j,B.hemisphereLights.needsUpdate=j}function Gr(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(B,j,vt){let At=Gt.get(B);At.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,At.__autoAllocateDepthBuffer===!1&&(At.__useRenderToTexture=!1),Gt.get(B.texture).__webglTexture=j,Gt.get(B.depthTexture).__webglTexture=At.__autoAllocateDepthBuffer?void 0:vt,At.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,j){let vt=Gt.get(B);vt.__webglFramebuffer=j,vt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(B,j=0,vt=0){X=B,Y=j,V=vt;let At=null,ht=!1,ee=!1;if(B){let se=Gt.get(B);if(se.__useDefaultFramebuffer!==void 0){Nt.bindFramebuffer(Q.FRAMEBUFFER,se.__webglFramebuffer),ot.copy(B.viewport),xt.copy(B.scissor),Vt=B.scissorTest,Nt.viewport(ot),Nt.scissor(xt),Nt.setScissorTest(Vt),$=-1;return}else if(se.__webglFramebuffer===void 0)Wt.setupRenderTarget(B);else if(se.__hasExternalTextures)Wt.rebindTextures(B,Gt.get(B.texture).__webglTexture,Gt.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let Ge=B.depthTexture;if(se.__boundDepthTexture!==Ge){if(Ge!==null&&Gt.has(Ge)&&(B.width!==Ge.image.width||B.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(B)}}let ae=B.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(ee=!0);let Ue=Gt.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Ue[j])?At=Ue[j][vt]:At=Ue[j],ht=!0):B.samples>0&&Wt.useMultisampledRTT(B)===!1?At=Gt.get(B).__webglMultisampledFramebuffer:Array.isArray(Ue)?At=Ue[vt]:At=Ue,ot.copy(B.viewport),xt.copy(B.scissor),Vt=B.scissorTest}else ot.copy(ct).multiplyScalar(nt).round(),xt.copy(st).multiplyScalar(nt).round(),Vt=Rt;if(vt!==0&&(At=N),Nt.bindFramebuffer(Q.FRAMEBUFFER,At)&&Nt.drawBuffers(B,At),Nt.viewport(ot),Nt.scissor(xt),Nt.setScissorTest(Vt),ht){let se=Gt.get(B.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+j,se.__webglTexture,vt)}else if(ee){let se=j;for(let ae=0;ae<B.textures.length;ae++){let Ue=Gt.get(B.textures[ae]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+ae,Ue.__webglTexture,vt,se)}}else if(B!==null&&vt!==0){let se=Gt.get(B.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,se.__webglTexture,vt)}$=-1};function ws(B){let j=Gt.get(B);return(j.__readFormat!==B.format||j.__readType!==B.type)&&(j.__readFormat=B.format,j.__readType=B.type,j.__formatReadable=qt.textureFormatReadable(B.format),j.__typeReadable=qt.textureTypeReadable(B.type)),j}this.readRenderTargetPixels=function(B,j,vt,At,ht,ee,Me,se=0){if(!(B&&B.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=Gt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Me!==void 0&&(ae=ae[Me]),Array.isArray(ae)&&(ae=ae[0]),ae){let Ue=Nt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Nt.bindFramebuffer(Q.READ_FRAMEBUFFER,ae);try{let Ge=B.textures[se],Jt=Ge.format,we=Ge.type;B.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+se);let $e=ws(Ge);if($e.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=B.width-At&&vt>=0&&vt<=B.height-ht&&Q.readPixels(j,vt,At,ht,J.convert(Jt),J.convert(we),ee)}finally{Nt.bindFramebuffer(Q.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(B,j,vt,At,ht,ee,Me,se=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=Gt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Me!==void 0&&(ae=ae[Me]),Array.isArray(ae)&&(ae=ae[0]),ae)if(j>=0&&j<=B.width-At&&vt>=0&&vt<=B.height-ht){let Ue=Nt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Nt.bindFramebuffer(Q.READ_FRAMEBUFFER,ae);let Ge=B.textures[se],Jt=Ge.format,we=Ge.type;B.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+se);let $e=ws(Ge);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Un=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Un),Q.bufferData(Q.PIXEL_PACK_BUFFER,ee.byteLength,Q.STREAM_READ),Q.readPixels(j,vt,At,ht,J.convert(Jt),J.convert(we),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Nt.bindFramebuffer(Q.READ_FRAMEBUFFER,Ue);let yn=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await k0(Q,yn,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Un),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,ee),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Un),Q.deleteSync(yn),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,j=null,vt=0){let At=Math.pow(2,-vt),ht=Math.floor(B.image.width*At),ee=Math.floor(B.image.height*At),Me=j!==null?j.x:0,se=j!==null?j.y:0;Wt.setTexture2D(B,0),Nt.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,vt,0,0,Me,se,ht,ee),Nt.unbindTexture()},this.copyTextureToTexture=function(B,j,vt=null,At=null,ht=0,ee=0){let Me,se,ae,Ue,Ge,Jt,we,$e,Un,yn=B.isCompressedTexture?B.mipmaps[ee]:B.image;if(vt!==null)Me=vt.max.x-vt.min.x,se=vt.max.y-vt.min.y,ae=vt.isBox3?vt.max.z-vt.min.z:1,Ue=vt.min.x,Ge=vt.min.y,Jt=vt.isBox3?vt.min.z:0;else{let un=Math.pow(2,-ht);Me=Math.floor(B.width*un),se=Math.floor(B.height*un),B.isDataArrayTexture?ae=yn.depth:B.isData3DTexture?ae=Math.floor(yn.depth*un):ae=1,Ue=0,Ge=0,Jt=0}At!==null?(we=At.x,$e=At.y,Un=At.z):(we=0,$e=0,Un=0);let mn=J.convert(j.format),Ai=J.convert(j.type),fe;j.isData3DTexture?(Wt.setTexture3D(j,0),fe=Q.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Wt.setTexture2DArray(j,0),fe=Q.TEXTURE_2D_ARRAY):(Wt.setTexture2D(j,0),fe=Q.TEXTURE_2D),Nt.activeTexture(Q.TEXTURE0),Nt.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,j.flipY),Nt.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Nt.pixelStorei(Q.UNPACK_ALIGNMENT,j.unpackAlignment);let li=Nt.getParameter(Q.UNPACK_ROW_LENGTH),ze=Nt.getParameter(Q.UNPACK_IMAGE_HEIGHT),gn=Nt.getParameter(Q.UNPACK_SKIP_PIXELS),jn=Nt.getParameter(Q.UNPACK_SKIP_ROWS),na=Nt.getParameter(Q.UNPACK_SKIP_IMAGES);Nt.pixelStorei(Q.UNPACK_ROW_LENGTH,yn.width),Nt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,yn.height),Nt.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ue),Nt.pixelStorei(Q.UNPACK_SKIP_ROWS,Ge),Nt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Jt);let ss=B.isDataArrayTexture||B.isData3DTexture,hn=j.isDataArrayTexture||j.isData3DTexture;if(B.isDepthTexture){let un=Gt.get(B),En=Gt.get(j),Wi=Gt.get(un.__renderTarget),In=Gt.get(En.__renderTarget);Nt.bindFramebuffer(Q.READ_FRAMEBUFFER,Wi.__webglFramebuffer),Nt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let $n=0;$n<ae;$n++)ss&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Gt.get(B).__webglTexture,ht,Jt+$n),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Gt.get(j).__webglTexture,ee,Un+$n)),Q.blitFramebuffer(Ue,Ge,Ue+Me,Ge+se,we,$e,we+Me,$e+se,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Nt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ht!==0||B.isRenderTargetTexture||Gt.has(B)){let un=Gt.get(B),En=Gt.get(j);Nt.bindFramebuffer(Q.READ_FRAMEBUFFER,F),Nt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,G);for(let Wi=0;Wi<ae;Wi++)ss?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,un.__webglTexture,ht,Jt+Wi):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,un.__webglTexture,ht),hn?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,En.__webglTexture,ee,Un+Wi):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,En.__webglTexture,ee),ht!==0?Q.blitFramebuffer(Ue,Ge,Ue+Me,Ge+se,we,$e,we+Me,$e+se,Q.COLOR_BUFFER_BIT,Q.NEAREST):hn?Q.copyTexSubImage3D(fe,ee,we,$e,Un+Wi,Ue,Ge,Me,se):Q.copyTexSubImage2D(fe,ee,we,$e,Ue,Ge,Me,se);Nt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else hn?B.isDataTexture||B.isData3DTexture?Q.texSubImage3D(fe,ee,we,$e,Un,Me,se,ae,mn,Ai,yn.data):j.isCompressedArrayTexture?Q.compressedTexSubImage3D(fe,ee,we,$e,Un,yn.width,yn.height,ae,mn,yn.data):Q.texSubImage3D(fe,ee,we,$e,Un,Me,se,ae,mn,Ai,yn):B.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ee,we,$e,Me,se,mn,Ai,yn.data):B.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ee,we,$e,yn.width,yn.height,mn,yn.data):Q.texSubImage2D(Q.TEXTURE_2D,ee,we,$e,Me,se,mn,Ai,yn);Nt.pixelStorei(Q.UNPACK_ROW_LENGTH,li),Nt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ze),Nt.pixelStorei(Q.UNPACK_SKIP_PIXELS,gn),Nt.pixelStorei(Q.UNPACK_SKIP_ROWS,jn),Nt.pixelStorei(Q.UNPACK_SKIP_IMAGES,na),ee===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&Q.generateMipmap(fe),Nt.unbindTexture()},this.initRenderTarget=function(B){Gt.get(B).__webglFramebuffer===void 0&&Wt.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Wt.setTextureCube(B,0):B.isData3DTexture?Wt.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Wt.setTexture2DArray(B,0):Wt.setTexture2D(B,0),Nt.unbindTexture()},this.resetState=function(){Y=0,V=0,X=null,Nt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=dn._getDrawingBufferColorSpace(t),e.unpackColorSpace=dn._getUnpackColorSpace()}};var sl=class n extends De{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=e.color!==void 0?new le(e.color):new le(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,A=e.shader||n.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,c=new fs,f=new E,h=new E,d=new E,p=new qe,x=new E(0,0,-1),g=new en,m=new E,y=new E,P=new en,M=new qe,C=new ni(r,o,{samples:l,type:Ni}),b=new Ki({name:A.name!==void 0?A.name:"unspecified",uniforms:Lf.clone(A.uniforms),fragmentShader:A.fragmentShader,vertexShader:A.vertexShader});b.uniforms.tDiffuse.value=C.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=M,this.material=b,this.onBeforeRender=function(v,I,T){let w=this.getReflectionCamera(T);if(h.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(T.matrixWorld),p.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),m.subVectors(h,d),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(h),p.extractRotation(T.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),y.subVectors(h,x),y.reflect(f).negate(),y.add(h),w.position.copy(m),w.up.set(0,1,0),w.up.applyMatrix4(p),w.up.reflect(f),w.lookAt(y),w.far=T.far,w.updateMatrixWorld(),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(w.projectionMatrix),M.multiply(w.matrixWorldInverse),M.multiply(i.matrixWorld),c.setFromNormalAndCoplanarPoint(f,h),c.applyMatrix4(w.matrixWorldInverse),g.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let D=w.projectionMatrix;w.isOrthographicCamera?(P.x=(Math.sign(g.x)+D.elements[8])/D.elements[0],P.y=(Math.sign(g.y)+D.elements[9])/D.elements[5],P.z=-T.far,P.w=1):(P.x=(Math.sign(g.x)+D.elements[8])/D.elements[0],P.y=(Math.sign(g.y)+D.elements[9])/D.elements[5],P.z=-1,P.w=(1+D.elements[10])/D.elements[14]),g.multiplyScalar(2/g.dot(P)),D.elements[2]=g.x,D.elements[6]=g.y,w.isOrthographicCamera?(D.elements[10]=g.z-a,D.elements[14]=g.w-1):(D.elements[10]=g.z+1-a,D.elements[14]=g.w),i.visible=!1;let N=v.getRenderTarget(),F=v.xr.enabled,G=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(C),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(I,w),v.xr.enabled=F,v.shadowMap.autoUpdate=G,v.setRenderTarget(N);let Y=T.viewport;Y!==void 0&&v.state.viewport(Y),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=()=>{super.dispose(),C.dispose(),i.material.dispose()},this.getReflectionCamera=function(v){let I=this._reflectionCameras.get(v);return I===void 0&&(I=v.clone(),this._reflectionCameras.set(v,I)),I}}};sl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Ja(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,A=new pn;A.morphTargetsRelative=a;let l=0;for(let c=0;c<n.length;++c){let f=n[c],h=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;A.addGroup(l,p,c),l+=p}}if(e){let c=0,f=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+c);c+=n[h].attributes.position.count}A.setIndex(f)}for(let c in r){let f=wm(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;A.setAttribute(c,f)}for(let c in o){let f=o[c][0].length;if(f!==0){A.morphAttributes=A.morphAttributes||{},A.morphAttributes[c]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<o[c].length;++x)d.push(o[c][x][h]);let p=wm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;A.morphAttributes[c].push(p)}}}return A}function wm(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let c=n[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=c.isInterleavedBufferAttribute?_i:c.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Fn(o,e,i),A=0;for(let l=0;l<n.length;++l){let c=n[l];if(c.isInterleavedBufferAttribute){let f=A/e;for(let h=0,d=c.count;h<d;h++)for(let p=0;p<e;p++){let x=c.getComponent(h,p);a.setComponent(h+f,p,x)}}else o.set(c.array,A);A+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var nw=new Float64Array(1),E3=new Int32Array(nw.buffer);var ju={};gp(ju,{RIM:()=>lo,RX:()=>an,RZ:()=>Ee,Tr:()=>ui,V:()=>te,W:()=>Vo,add:()=>Dt,arc:()=>Sm,ballAt:()=>ar,bpose:()=>Em,cl:()=>Pr,defP:()=>Ku,defS:()=>Gf,dtop:()=>Ka,ease:()=>bm,hop:()=>Rr,hpos:()=>rl,hsh:()=>ja,inC:()=>Oe,inD:()=>Ju,len:()=>me,lerp:()=>wn,mul:()=>Pt,nrm:()=>ue,plan:()=>Zu,prp:()=>Mi,qs:()=>sw,rng:()=>Vf,rot:()=>Za,sm:()=>$t,sub:()=>Et});var an=88.75,Ee=25,lo=[an,10.2,Ee];var iw={x:.35,z:.8};function Ka(n){return[an+n.x*.85,11.2,Ee+n.z*.85]}function te(n,t){return{x:n,z:t}}function Dt(n,t){return te(n.x+t.x,n.z+t.z)}function Et(n,t){return te(n.x-t.x,n.z-t.z)}function Pt(n,t){return te(n.x*t,n.z*t)}function me(n){return Math.hypot(n.x,n.z)}function ue(n){var t=me(n);return t>1e-6?te(n.x/t,n.z/t):te(-1,0)}function Mi(n){return te(-n.z,n.x)}function Za(n,t){var e=Math.cos(t),i=Math.sin(t);return te(n.x*e-n.z*i,n.x*i+n.z*e)}function wn(n,t,e){return n+(t-n)*e}function Pr(n){return n<0?0:n>1?1:n}function $t(n){return n=Pr(n),n*n*(3-2*n)}function Oe(n){return te(Math.max(49,Math.min(92.6,n.x)),Math.max(1.6,Math.min(48.4,n.z)))}function Ju(n){return te(Math.max(46,Math.min(93.2,n.x)),Math.max(1,Math.min(49,n.z)))}function Vo(n,t){return te(an-t,n)}function bm(n,t){return n==="l"?t:n==="i"?t*t:n==="o"?1-(1-t)*(1-t):n==="r"?(t<.3?t*t/.6:t-.15)/.85:$t(t)}function ui(n){this.k=[{t:0,p:n}]}ui.prototype.to=function(n,t,e){return this.k.push({t:n,p:t,e:e||"io"}),this};ui.prototype.at=function(n){var t=this.k;if(n<=t[0].t)return t[0].p;for(var e=1;e<t.length;e++)if(n<=t[e].t){var i=t[e-1],s=t[e],r=bm(s.e,(n-i.t)/(s.t-i.t||1));return te(wn(i.p.x,s.p.x,r),wn(i.p.z,s.p.z,r))}return t[t.length-1].p};function Rr(n,t){var e=0;return n.forEach(function(i){if(t>i.a&&t<i.b){var s=(t-i.a)/(i.b-i.a);e+=i.h*4*s*(1-s)}}),e}function Sm(n,t,e,i){var s=n[1],r=t[1],o=Math.max(0,e-(s+r)/2);return[wn(n[0],t[0],i),wn(s,r,i)+4*o*i*(1-i),wn(n[2],t[2],i)]}function sw(n,t){var e=Math.floor(t/60),i=Math.floor(t%60);return(n<=4?"Q"+n:n===5?"OT":"OT"+(n-4))+" "+e+":"+(i<10?"0":"")+i}function Vf(n){var t=n>>>0;return function(){t=t+1831565813>>>0;var e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ja(n){for(var t=2166136261,e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Zu(n,t,e){var i=te(an,Ee),s=Vo(n.x,n.y),r=Vo(n.ox,n.oy),o=me(Et(s,i)),a=n.q>=3,A=a?-1:1,l=(t*7+(n.q||0))%2?1:-1,c=Math.abs(s.z-Ee)>.6?s.z>Ee?1:-1:l,f=o>4?ue(Et(s,i)):ue(te(-1,c*.75)),h=Mi(f),d=n.m,p=n.f,x=p==="j"&&d!=="turn"&&d!=="fade"&&d!=="post",g=p==="d"||p==="l",m,y,P=null,M=s,C=d==="oop",b=[],v=.25;if(g&&o<2.6&&(M=Dt(i,Pt(f,2.4))),p==="d"&&(d==="run"||d==="drive"||d==="cut"||d==="roll")&&(M=Dt(i,Pt(f,6.8))),d==="spot")m=s,y=Oe(Dt(s,Pt(ue(Dt(Pt(h,l),Pt(f,-.55))),8.5))),P=Oe(Dt(y,Pt(ue(Et(i,y)),3.8)));else if(d==="pull")m=Oe(Dt(s,Dt(Pt(f,6),Pt(h,3*l)))),y=Oe(Dt(m,Pt(h,6*l))),P=Oe(Dt(y,Pt(ue(Et(i,y)),3))),b=[["d",s,.42],["h",s,.1]];else if(d==="step"){m=Oe(Dt(s,Pt(f,1)));var I=Oe(Et(s,Pt(f,1.6)));y=Oe(Dt(m,Pt(h,6*l))),P=Oe(Dt(y,Pt(ue(Et(i,y)),3))),b=[["d",I,.3],["h",s,.24]]}else d==="drive"||d==="float"?(m=o<14?Oe(Dt(i,Pt(f,21))):Oe(Dt(s,Pt(f,9))),y=Oe(Dt(m,Dt(Pt(h,6*l),Pt(f,2)))),b=[["d",M,Math.max(.42,me(Et(m,M))/20)]]):d==="cut"?(y=Oe(Dt(i,Pt(Za(f,l*1.25),17))),P=Oe(Dt(y,Pt(Za(ue(Et(i,y)),-l*1.3),2.6))),m=Oe(Dt(i,Pt(ue(Et(y,i)),7.5))),b=[["h",M,Math.max(.24,me(Et(m,M))/17)]]):d==="roll"?(y=Oe(Dt(i,Dt(Pt(f,18),Pt(h,3*l)))),m=Oe(Dt(i,Pt(ue(Et(y,i)),8))),b=[["h",M,Math.max(.27,me(Et(m,M))/17)]]):d==="oop"?(y=Oe(Dt(i,Pt(Za(f,l*1),18))),P=Oe(Dt(y,Pt(Za(ue(Et(i,y)),l*1.4),2.5))),M=Dt(i,Pt(ue(Et(y,i)),2.3)),m=M):d==="run"?(y=Oe(Dt(s,Pt(f,21))),m=p==="j"?s:Oe(Dt(M,Pt(f,6.5))),m!==s&&(b=[["h",M,p==="d"?Math.max(.3,me(Et(m,M))/15):.24]])):(m=s,y=Oe(Dt(s,Dt(Pt(h,3.5*l),Pt(f,-1)))),P=Oe(Dt(s,Pt(h,-1.2*l))),b=d==="turn"?[["h",s,.32],["h",s,.22]]:[["h",Oe(Dt(s,Pt(h,.8*l))),.18],["h",s,.18]]);var T=me(Et(r,i)),w=ue(Et(r,i)),U=x?T<15?r:Oe(Dt(i,Pt(w,8.5))):g?T<15?r:Oe(Dt(i,Pt(w,13))):T<15?Oe(Dt(i,Pt(w,17))):r;if(me(Et(U,m))<7){var D=Et(U,m);U=Oe(Dt(m,Pt(me(D)>.3?ue(D):ue(Mi(f)),7.5)))}var N=ue(Et(U,i)),F=Oe(Dt(i,Pt(N,Math.max(24,me(Et(U,i))+4))));if(me(Et(F,y))<7){var G=ue(Et(y,F));y=Oe(Dt(y,Pt(me(G)?G:h,7))),me(Et(F,y))<7&&(y=Oe(Et(F,Pt(h,8*l))))}P&&me(Et(P,U))<4&&(P=null);var Y=Vf(ja("mb"+t+":"+(n.q||0)+":"+(n.c||"")+":"+n.x+":"+n.y)),V=11+6*Y(),X=d==="run"||d==="oop"?16.5+1.5*Y():11.5+5*Y(),$=Y()<.45,et=Y(),ot=Y()<.5?1:-1,xt=Y()<.5,Vt=me(Et(U,m)),rt=C?Math.min(.85,.55+Vt/100):Math.max(.3,Math.min(.62,.2+Vt/75)),k=C&&p==="d"?4.6:0,W=Math.max(.6,1.35*me(Et(F,U))/V),tt=me(Et(y,P||m))+(P?me(Et(P,m)):0),nt=Math.max(.75,(tt-k)/X+(k?.38:0)),gt=$&&W>.75?.16:0,mt=Math.max(v+W+gt+rt,.08+nt),ct=mt-rt,st=ct-W-gt,Rt=mt-nt,wt=ue(Et(i,F)),ne=Mi(wt),ce=st+.25,ge;if(ce>.35&&et<.5?(ge=new ui(Oe(Dt(F,Pt(ne,ot*Math.min(2.6,1.4+ce))))),ge.k[0].t=-.25,ge.to(st,F,"io")):ce>.35?(ge=new ui(Oe(Dt(F,Pt(ne,ot*.9)))),ge.k[0].t=-.25,ge.to(-.25+ce*.45,Oe(Dt(F,Pt(wt,Math.min(1.8,.8+ce*.8)))),"io").to(st,F,"io")):(ge=new ui(F),ge.k[0].t=-.25,ge.to(st,F)),gt){var _e=te(wn(F.x,U.x,.45),wn(F.z,U.z,.45));ge.to(st+W*.45,_e,"io").to(st+W*.45+gt,_e,"l").to(ct,U,"io")}else ge.to(ct,U,"io");var Xt=Oe(Dt(U,Pt(ue(Et(U,F)),1.6))),de=Et(i,m),Re=Math.max(.1,me(de)),Qt=Math.max(0,Math.min(1,((Xt.x-m.x)*de.x+(Xt.z-m.z)*de.z)/(Re*Re))),Lt=Dt(m,Pt(de,Qt)),Q=me(Et(Xt,Lt));Q<4.5&&(Xt=Oe(Dt(Lt,Pt(Q>.05?ue(Et(Xt,Lt)):Mi(ue(de)),4.5)))),ge.to(ct+.6,Xt,"o");var Zt=P||m,oe=Rt+.25,qt;if(oe>.3&&d==="run")qt=new ui(Oe(Dt(y,Pt(ue(Et(y,m)),Math.min(14,.8*X*oe))))),qt.k[0].t=-.25,qt.to(Rt,y,"l");else if(oe>.3){var Nt=Mi(ue(Et(i,y))),Ce=ue(Et(Zt,y)),Gt=Nt.x*Ce.x+Nt.z*Ce.z,Wt=Math.abs(Gt)>.2?Gt>0?1:-1:ot;qt=new ui(Oe(Dt(y,Pt(Nt,Wt*Math.min(3.6,2.4*oe))))),qt.k[0].t=-.25,qt.to(Rt,y,"io")}else qt=new ui(y),qt.k[0].t=-.25,qt.to(Rt,y);var R=xt?"r":"io";if(k){var _=Dt(m,Pt(ue(Et(P||y,m)),k));P&&qt.to(Rt+(nt-.38)*me(Et(y,P))/Math.max(.1,tt-k),P,"io"),qt.to(mt-.38,_,"l").to(mt,m,"o")}else if(P){var K=Rt+nt*me(Et(y,P))/Math.max(.1,tt);qt.to(K,P,"io").to(mt,m,d==="cut"||d==="oop"?d==="oop"?"r":R:"io")}else qt.to(mt,m,d==="run"?"l":d==="oop"?"r":d==="cut"||d==="roll"?R:"io");var lt=[],pt=[],Ct=[],St={},Z=mt;Ct.push({a:-.3,b:ct,k:"drib",w:"P"});var ft=p==="d"&&C?Ka(ue(Et(m,i))):null,Tt=C?ft||[m.x,10.7,m.z]:{w:"S",t:mt};C&&lt.push(p==="d"?{a:mt-.38,b:mt+.42,h:1}:{a:mt-.3,b:mt+.32,h:3.1}),Ct.push({a:ct,b:mt,k:"air",p:{w:"P",t:ct},q:Tt,h:C?15:4.8+Vt*.04,pass:1}),b.forEach(function(ai){var di=Z,Fe=ai[0]==="d"&&p!=="d"&&(d==="drive"||d==="float")?20/(13+5*Y()):1;Z+=ai[2]*Fe,qt.to(Z,ai[1],p==="d"&&!C?"l":ai[0]==="d"?"io":"o"),Ct.push({a:di,b:Z,k:ai[0]==="d"?"drib":"hold",w:"S"})});var Ht,H,L,it=12;if(g){if(C)Ct.push({a:mt,b:mt+.04,k:"hold",w:"S"}),p==="d"&&qt.to(mt+.42,Dt(m,Pt(ue(Et(i,m)),.7)),"o");else{var J=Dt(i,Pt(ue(Et(M,i)),p==="d"?1.3:2.1));n.fl.indexOf("r")>=0&&(J=Dt(i,Pt(Za(ue(Et(M,i)),-l*1.9),2.2))),p==="d"?(qt.to(Z+.4,J,"l"),lt.push({a:Z+.02,b:Z+.82,h:1}),Ct.push({a:Z,b:Z+.4,k:"hold",w:"S"}),Z+=.4):(qt.to(Z+.26,J,"o"),lt.push({a:Z-.02,b:Z+.54,h:2.4}),Ct.push({a:Z,b:Z+.24,k:"hold",w:"S"}),Z+=.24)}var ut=qt.at(Z);if(L=Z,p==="d"){ft||(ft=Ka(ue(Et(ut,i)))),H=ft;var It=[an+(ft[0]-an)*.33,10.55,Ee+(ft[2]-Ee)*.33];Ct.push({a:Z,b:Z+.06,k:"line",p:ft,q:It}),Ct.push({a:Z+.06,b:Z+.15,k:"line",p:It,q:[an,9.6,Ee]}),Ht=Z+.15,St.dunk=Ht}else Ct.push({a:Z,b:Z+.3,k:"air",p:{w:"S",t:Z,y:4.9+Rr(lt,Z)+3.9},q:lo,h:12}),Ht=Z+.3;pt.push({a:Ht-.32,b:Ht+.18,h:1.5})}else{var Ft=d==="spot"?.16:d==="run"?.06:.04;Ct.push({a:Z,b:Z+Ft+.14,k:"hold",w:"S"}),Z+=Ft;var yt=p==="h"?1.1:p==="f"?1:1.7;lt.push({a:Z,b:Z+.46,h:yt}),Z+=.14,L=Z,n.fl.indexOf("f")>=0&&qt.to(Z+.36,Oe(Dt(qt.at(Z),Pt(ue(Et(qt.at(Z),i)),1.6))),"o");var Yt=qt.at(Z),Kt=me(Et(Yt,i)),Ce=p==="h"?.5:p==="f"?.62:.42+Kt*.016;if(it=p==="f"?13.5+Kt*.1:p==="h"?12.6+Kt*.12:11.6+Kt*.22,H=[Yt.x,9.2+yt*.9,Yt.z],n.fl.indexOf("b")>=0){var Bt=[89.85,11.3,Ee+Math.max(-1.3,Math.min(1.3,(Yt.z-Ee)*.08))];Ct.push({a:Z,b:Z+Ce*.86,k:"air",p:H,q:Bt,h:it}),Ct.push({a:Z+Ce*.86,b:Z+Ce,k:"line",p:Bt,q:lo}),St.bank=Z+Ce*.86}else Ct.push({a:Z,b:Z+Ce,k:"air",p:H,q:lo,h:it,shot:1});Ht=Z+Ce,pt.push({a:L+.05,b:L+.5,h:1.3})}Ct.push({a:Ht,b:Ht+2.2,k:"fall",p:[an,9.6,Ee],dx:-(1.6+t%3*.6),dz:l*.7}),St.make=Ht;var ie=e==="a"?n.a:n.h,Je=e==="a"?n.h:n.a,Mn=n.q>=4&&n.s<=120&&Math.abs(ie-Je)<=6||n.q>=5,Zn=n.q>=4&&ie-n.p<=Je&&ie>=Je,bi=p==="d"||C||Mn||Zn?1:n.p===3?.45:.12,Oi={p:n,i:t,left:a,cz:A,PA:ge,SC:qt,J:lt,JD:pt,B:Ct,ev:St,tP:ct,tC:mt,tR:L,tD:st,tS:Rt,O:U,C:m,S:s,F:M,sP:F,sS:y,pre:P,kick:x,I:bi,ap:it,dur:Ht+.9,dkT:ft,lob:C};return Oi.bp=Em(Oi),Oi}function Em(n){var t=[n.sP,n.O,n.sS,n.C,n.S,n.F];n.pre&&t.push(n.pre);for(var e=Math.min.apply(null,t.map(function(y){return y.x})),i=t.map(function(y){return y.z}).concat([Ee-5,Ee+5]),s=Math.min.apply(null,i),r=Math.max.apply(null,i),o=(s+r)/2,a=10.5,A,l,c=13.5,f=0;f<6&&(A=Math.max(12,e-c),l=0,t.concat([te(an,Ee)]).forEach(function(y){l=Math.max(l,Math.abs(Math.atan2(y.z-o,y.x-A)))}),!(l<.72));f++)c+=3.5;l=l*1.12+.09;var h=[[90.5,13.6],[(n.S.x+an)/2,n.ap+.8]],d=Math.atan2(-a,e-A),p=-9;h.forEach(function(y){p=Math.max(p,Math.atan2(y[1]-a,y[0]-A))});var x=(d+p)/2,g=(p-d)/2*1.1+.03,m=Math.max(.42,Math.min(1.5,Math.min(.32/Math.tan(g),.5/Math.tan(l))));return{px:A,py:a,pz:o,tx:A+30,ty:a+30*Math.tan(x),tz:o,k:m,cy:.5}}function Cm(n,t){return t==="P"?n.PA:t==="S"?n.SC:t==="O"?n.OB:t==="X"?n.XA:n.SC}function rl(n,t,e){if(Array.isArray(t))return t;var i=Cm(n,t.w),s=i.at(t.t),r=t.y!=null?t.y:4.9+(t.w==="S"?Rr(n.J,t.t):0);return[s.x+e.x,r,s.z+e.z]}function ar(n,t,e){e=e||iw;for(var i=n.B,s=i[0],r=0;r<i.length&&t>=i[r].a;r++)s=i[r];var o=Pr((t-s.a)/(s.b-s.a||1));if(s.k==="drib"||s.k==="hold"){var a=Cm(n,s.w),A=a.at(t),l=s.w==="S"?Rr(n.J,t):0;if(s.k==="hold")return[A.x+e.x,4.9+l,A.z+e.z];var c=Math.abs(Math.sin(Math.PI*(t-s.a)/.34));return[A.x+e.x*1.4,.45+3.4*c,A.z+e.z*1.4]}if(s.k==="air")return Sm(rl(n,s.p,e),rl(n,s.q,e),s.h,o);if(s.k==="line"){var f=rl(n,s.p,e),h=rl(n,s.q,e);return[wn(f[0],h[0],o),wn(f[1],h[1],o),wn(f[2],h[2],o)]}var d=t-s.a,p=32,x=s.p[1],g=Math.sqrt(2*x/p),m,y=Math.sqrt(2*2.2/p)*2,P=Math.sqrt(2*.6/p)*2;if(d<g)m=x-.5*p*d*d;else if(d<g+y){var M=d-g;m=Math.max(0,Math.sqrt(2*p*2.2)*M-.5*p*M*M)}else if(d<g+y+P){var C=d-g-y;m=Math.max(0,Math.sqrt(2*p*.6)*C-.5*p*C*C)}else m=0;var b=Pr(d/1.6);return[s.p[0]+s.dx*$t(b),m+.38,s.p[2]+s.dz*$t(b)]}function Gf(n,t){var e=te(an,Ee),i=n.p.f==="d"||n.p.f==="l",s=n.SC.at(Math.max(-.25,t-(i?.34:.2))),r=n.SC.at(t),o=4.2,a=(n.i%2?1:-1)*(n.left?-1:1);!i&&t>n.tC&&(o=wn(4.2,2.7,$t((t-n.tC)/Math.max(.2,n.tR-n.tC))));var A=ue(Et(e,s)),l=Dt(Dt(s,Pt(A,o)),Pt(Mi(A),1.1*a));if(n.kick){var c=n.PA.at(t),f=te(wn(r.x,c.x,.55)+1.5,wn(r.z,c.z,.55)),h=t<n.tP?$t((t-(n.tP-.85))/.6):1-$t((t-n.tP)/Math.max(.25,(n.tR-n.tP)*.8));l=te(wn(l.x,f.x,.85*h),wn(l.z,f.z,.85*h))}var d=Et(l,r);return me(d)<2.6&&(l=Dt(r,Pt(me(d)>.01?ue(d):Mi(ue(Et(e,r))),2.6))),Ju(l)}function Ku(n,t){var e=te(an,Ee),i=n.PA.at(Math.max(-.25,t-.14)),s=ue(Et(e,i)),r=Dt(Dt(i,Pt(s,3.4)),Pt(Mi(s),-1*(n.i%2?1:-1)*(n.left?-1:1)));if(t>n.tP){var o=n.SC.at(t),a=.4*$t((t-n.tP)/.7);r=te(wn(r.x,(i.x+o.x)/2,a),wn(r.z,(i.z+o.z)/2,a))}var A=n.PA.at(t),l=Et(r,A);me(l)<2.4&&(r=Dt(A,Pt(me(l)>.01?ue(l):te(1,0),2.4)));var c=n.SC.at(t),f=Et(r,c);me(f)<2.6&&(r=Dt(c,Pt(me(f)>.01?ue(f):te(0,1),2.6)));var h=Gf(n,t),d=Et(r,h);return me(d)<3&&(r=Dt(h,Pt(me(d)>.01?ue(d):te(0,1),3))),Ju(r)}var Go=94-an,Rn=n=>te(Math.max(1.8,Math.min(92.2,n.x)),Math.max(1.8,Math.min(48.2,n.z)));function $u(n,t,e){this.t0=n,this.dt=t,this.p=e}$u.prototype.at=function(n){let t=(n-this.t0)/this.dt,e=this.p.length;if(t<=0)return this.p[0];if(t>=e-1)return this.p[e-1];let i=Math.floor(t),s=t-i,r=this.p[i],o=this.p[i+1];return te(wn(r.x,o.x,s),wn(r.z,o.z,s))};var $a=3.4;function Xf(n,t,e,i,s,r,o,a){let A=.03333333333333333,l=Math.max(2,Math.ceil((t-n)/A)+1),c=[],f=a||{},h=f.rad||2.6,d=e,p=f.v0||te(0,0);for(let x=0;x<l;x++){let g=n+x*A;c.push(d);let m=i(g),y=Et(m,d),P=me(y),M=typeof s=="function"?s(g):s,C=P>.001?Pt(y,Math.min(M,P*2.4)/P):te(0,0),b=Et(C,p),v=me(b),I=r*A;if(v>I&&(b=Pt(b,I/v)),p=Dt(p,b),d=Dt(d,Pt(p,A)),o)for(let T of o(g+A)){let w=Et(d,T),U=me(w);U<h&&(d=Dt(T,Pt(U>.001?Pt(w,1/U):te(0,1),f.soft?Math.min(h,U+f.soft(g)*A):h)))}d=Rn(d)}return new $u(n,A,c)}function Tm(n,t,e,i,s,r,o,a){let A=.03333333333333333,l=Math.max(2,Math.ceil((t-n)/A)+1),c=e.length,f=e.map(()=>[]),h=e.slice(),d=e.map(()=>te(0,0));for(let p=0;p<l;p++){let x=n+p*A;for(let y=0;y<c;y++)f[y].push(h[y]);let g=i(x);for(let y=0;y<c;y++){let P=Et(g[y]||h[y],h[y]),M=me(P),C=s[y]||16,b=M>.001?Pt(P,Math.min(C,M*2.4)/M):te(0,0),v=Et(b,d[y]),I=me(v),T=r*A;I>T&&(v=Pt(v,T/I)),d[y]=Dt(d[y],v),h[y]=Dt(h[y],Pt(d[y],A))}let m=o?o(x+A):[];for(let y=0;y<2;y++)for(let P=0;P<c;P++){for(let M=0;M<c;M++)if(M!==P){let C=Et(h[P],h[M]),b=me(C);if(b<a){let v=Pt(b>.001?Pt(C,1/b):te(P<M?-1:1,0),(a-b)/2);h[P]=Dt(h[P],v),h[M]=Et(h[M],v)}}for(let M of m){let C=Et(h[P],M),b=me(C);b<2.8&&(h[P]=Dt(M,Pt(b>.001?Pt(C,1/b):te(0,1),2.8)))}h[P]=Rn(h[P])}}return f.map(p=>new $u(n,A,p))}function Wf(n,t,e){let i=n.map(s=>te(s.x,s.z));for(let s=0;s<12;s++)for(let r=0;r<i.length;r++){for(let[o,a]of t){let A=Et(i[r],o),l=me(A);l<a&&(i[r]=Dt(o,Pt(l>.001?Pt(A,1/l):te(1,0),a)))}for(let o=0;o<i.length;o++)if(o!==r){let a=Et(i[r],i[o]),A=me(a);if(A<e){let l=Pt(A>.001?Pt(a,1/A):te(0,1),(e-A)/2);i[r]=Dt(i[r],l),i[o]=Et(i[o],l)}}i[r]=Rn(i[r])}return i}function rw(n,t,e,i,s){for(let r=0;r<4;r++){let o=null,a=1e9;for(let y=e;y<=i;y+=.04){let P=me(Et(n.at(y),t.at(y)));P<a&&(a=P,o=y)}if(o==null||a>=s||o<=n.k[0].t+.05)return;let A=n.at(o-.05),l=n.at(o+.05),c=Et(l,A),f=t.at(o),h=n.at(o),d=me(c)>.001?Mi(ue(c)):ue(Et(h,f));(h.x-f.x)*d.x+(h.z-f.z)*d.z<0&&(d=Pt(d,-1));let p=Rn(Dt(h,Pt(d,s-a+.4))),x=n.k.findIndex(y=>y.t>o);if(x<1||Math.abs(n.k[x-1].t-o)<.08||Math.abs(n.k[x].t-o)<.08)return;let g=n.k[x].e||"io",m=g==="r"?["r","l"]:g==="io"?["i","o"]:g==="i"?["i","l"]:g==="o"?["l","o"]:["l","l"];n.k.splice(x,0,{t:o,p,e:m[0]}),n.k[x+1].e=m[1]}}function Pm(n,t,e){let i=te(an,Ee),s=te(Go,Ee),r=Vo(n.x,n.y),o=me(Et(r,i)),a=n.q>=3,A=a?-1:1,l=Vf(ja("mb2:"+t+":"+(n.q||0)+":"+n.s+":"+n.x+":"+n.y+":"+(n.id||""))),c=l()<.5?1:-1,f=Math.abs(r.z-Ee)>.6?r.z>Ee?1:-1:c,h=o>4?ue(Et(r,i)):ue(te(-1,f*.75)),d=Mi(h),p=n.m,x=n.f,g=n.fl||"",m=x==="d"||x==="l",y=n.tr,P=!!n.pa,M=P&&(!!n.oop||p==="oop"),C=r.x>an-12&&Math.abs(r.z-Ee)>17,b=C?te(-1,0):h,v=16+2.5*l(),I=19+2.5*l(),T=r,w,U=[];m?M?(T=Dt(i,Pt(h,2.3)),w=T):(T=x==="d"?Dt(i,Pt(h,6.8)):o<2.6?Dt(i,Pt(h,2.4)):r,w=Oe(Dt(T,Pt(h,x==="d"?6.5:5.5))),U=[["h",T,x==="d"?Math.max(.3,me(Et(w,T))/15):Math.max(.3,me(Et(w,T))/10)]]):p==="step"?(w=Oe(Dt(r,Pt(b,1))),U=[["d",Oe(Et(r,Pt(b,1.6))),.3],["h",r,.24]]):p==="turn"?(w=r,U=[["h",r,.32],["h",r,.22]]):p==="fade"||p==="post"?(w=r,U=[["h",Oe(Dt(r,Pt(d,.8*c))),.18],["h",r,.18]]):x==="f"||x==="h"||p==="float"?(w=Oe(Dt(r,Pt(h,7.5))),U=[["d",r,.4]]):p==="spot"&&P?w=r:(w=Oe(Dt(r,Pt(b,P?5.5:4.5))),U=[["d",r,P?.42:.32],["h",r,.1]]);let D=[],N=[],F=[],G={},Y=x==="d"&&M?Ka(ue(Et(w,i))):null,V,X,$=null,et=null,ot,xt,Vt,rt=null,k=null,W,tt=null,nt=P?"P":"S",gt=null,mt=null,ct=null,st=null,Rt=null,wt=0,ne=-.25,ce=null,ge=!1,_e=!y&&r.x<46;if(_e){let R=r.z>Ee?1:-1;if(w=Rn(te(r.x-5,r.z-R*1.5)),U=[["d",r,.36],["h",r,.1]],P)gt=Rn(te(Math.max(6,r.x-21),Ee-R*(6+5*l()))),wt=me(Et(w,gt)),ot=.2,xt=ot+Math.max(.35,Math.min(.62,wt/45)),Vt=-.25,ge=!0,V=new ui(Rn(Dt(gt,te(-1.5,R*.8)))),V.k[0].t=-.25,V.to(ot,gt,"io").to(ot+.6,Rn(Dt(gt,te(2,0))),"o"),X=new ui(Rn(Dt(w,te(-7,R*3)))),X.k[0].t=-.25,X.to(xt,w,"r"),D.push({a:-.3,b:ot,k:"hold",w:"P"}),D.push({a:ot,b:xt,k:"air",p:{w:"P",t:ot},q:{w:"S",t:xt},h:5.2,pass:1});else{let _=Rn(te(r.x-17,r.z-R*2));X=new ui(_),X.k[0].t=-.25,xt=-.25+me(Et(w,_))/15,X.to(xt,w,"l"),ot=xt,Vt=-.25,V=X,D.push({a:-.3,b:xt,k:"drib",w:"S"})}}else if(y){let R=y.k==="st",_=l()<.5?1:-1;tt=y.r||nt,tt==="P"&&!P&&(tt="S");let K=Math.abs(w.z-Ee)>3?w.z>Ee?1:-1:-_,lt,pt=null,Ct=R&&y.tk==="pass";R?(lt=y.g?Rn(te(Math.min(46,Go+Math.max(2,y.g[1])),50-y.g[0])):te(27+8*l(),Ee+_*(4+9*l())),Ct?(W=-1.2,rt=-.3,pt=rt-.34,k=-.1):(W=-1.25,rt=-.3,k=-.02)):(lt=te(Go+3.5+3*l(),Ee+_*(2+4*l())),W=-.6,rt=W,k=-.18);let St=ue(Et(s,lt)),Z=Mi(St);Z.x+.3*_*Z.z<0&&(Z=Pt(Z,-1)),ct=R?Rn(Dt(lt,Ct?te(2.8,_*.6):Dt(Pt(St,1.6),Pt(Z,3.1)))):lt;let ft=Rn(R?te(lt.x+7+5*l(),Ee-_*(8+6*l())):te(Go+15+4*l(),Ee-_*(9+5*l()))),Tt=Rn(R?te(lt.x+4+6*l(),Ee+K*(9+7*l())):te(Go+10+6*l(),Ee+K*(10+6*l()))),[Ht,H]=Wf([ft,Tt],[[lt,10],[s,6]],10),L=rt+.22,it=v+2,J=null;R&&(J=Rn(Ct?te(Math.min(46,lt.x+9),wn(lt.z,Ee,.6)+(l()-.5)*6):Dt(lt,te(7.5,-_*2)))),Ct&&me(Et(J,lt))<8&&(J=Rn(Dt(lt,Pt(ue(Et(J,lt)),8))));let ut=R?Rn(Ct?Dt(J,te(15,_*1.5)):Dt(J,Pt(ue(Et(J,lt)),18.5))):null,It=Ct?ue(Et(lt,J)):null,Ft=Ct?Mi(It):null,yt=ie=>{let Je=Math.max(0,Math.min(1,(ie-W)/(rt-W))),Mn=J?te(wn(J.x,lt.x,Je),wn(J.z,lt.z,Je)):lt;return Dt(Mn,Pt(ue(Et(s,Mn)),wn(4.3,2.5,$t((ie-(rt-.3))/.3))))},Yt=()=>{if(Ct){let Je=Rn(Dt(lt,Dt(Pt(Ft,4.2*(l()<.5?1:-1)),Pt(It,1.2)))),Mn=new ui(Je);return Mn.k[0].t=W-.1,Mn.to(rt-.42,Rn(Dt(Je,Pt(It,-.6))),"io").to(rt,lt,"r").to(k,ct,"o"),Mn}let ie=new ui(R?Rn(Dt(ut,Pt(ue(Et(s,ut)),5))):yt(W));return ie.k[0].t=R?W-$a:W-.1,R&&ie.to(W-.1,yt(W),"l"),R?ie.to(rt-.3,yt(rt-.3),"l").to(rt,yt(rt),"io").to(k,ct,"o"):ie.to(k,lt,"l"),ie},Kt=null,Bt=null;if(tt!==nt){Kt=k+.46;let ie=nt==="P"?Ht:H;mt=Rn(te(Math.max(ie.x,ct.x+13),wn(ie.z,Ee,.35)));let Je=(Kt+.45-L)*I;me(Et(mt,ie))>Je&&(mt=Dt(ie,Pt(ue(Et(mt,ie)),Je))),Bt=Kt+Math.max(.34,Math.min(.6,me(Et(mt,ct))/42)),Vt=Bt}else mt=ct,Vt=k;if(nt==="P"){gt=M?Oe(te(an-24-4*l(),Ee-K*(5+5*l()))):m?Oe(te(an-21-4*l(),Ee-K*(2+4*l()))):Oe(te(Math.min(an-20,w.x-7),Ee-K*(4+6*l()))),me(Et(gt,w))<8&&(gt=Oe(Dt(w,Pt(ue(Et(gt,w)),8)))),wt=me(Et(gt,w));let ie=M?Math.min(.85,.55+wt/100):Math.max(.3,Math.min(.62,.2+wt/75)),Je=tt==="S"?ct:H,Mn=tt==="S"?Kt+.12:L,Zn=Rn(te(Math.max(Je.x+6,w.x-(M?20:16)),Ee+K*(M?13:15))),bi=M&&x==="d"?4.6:0,Oi=bi?.38:0,ai=me(Et(Zn,Je)),di=me(Et(w,Zn)),Fe=(ai/.85+di-bi)/I+Oi,Kn=me(Et(gt,mt))/(.85*it);Mn+Fe>Vt+Kn+ie&&(Kn=Math.min(me(Et(gt,mt))/9,Mn+Fe-ie-Vt));let Vi=Math.max(0,Mn+Oi+(ai/.85+di-bi)/21-ie-Vt-Kn),Dn=null;if(Vi>.05){let Gi=me(Et(gt,mt)),Xi=Gi/(.85*Math.max(.2,Kn)),Ms=Math.min(4,Gi*.5),is=Vt+(Gi-Ms)/(.85*Xi);Dn=[is,Dt(mt,Pt(ue(Et(gt,mt)),Gi-Ms)),is+2*Ms/Xi]}ot=Math.max(Vt+Kn+Vi,Dn?Dn[2]+.1:-1e9),xt=ot+ie;let ve=Math.max(Mn,xt-Fe),ys=tt==="S"?null:H;X=tt==="S"?Yt():new ui(ys),tt!=="S"?(X.k[0].t=W-.1,X.to(ve,H,"io")):X.to(Math.max(k+.1,ve),ct,"l");let _s=(ai/.85+di-bi)/Math.max(.2,xt-Oi-ve),Ti=ve+ai/(.85*_s);bi?X.to(Ti,Zn,"r").to(xt-Oi,Dt(w,Pt(ue(Et(Zn,w)),bi)),"l").to(xt,w,"o"):X.to(Ti,Zn,"r").to(xt,w,"l"),tt==="P"?V=Yt():(V=new ui(Ht),V.k[0].t=W-.1,V.to(L,Ht,"io").to(Vt,mt,"io")),Dn?V.to(Dn[0],Dn[1],"r").to(Dn[2],gt,"o").to(ot,Oe(Dt(gt,Pt(ue(Et(gt,mt)),Math.min(2,(ot-Dn[2])*1.2)))),"io"):V.to(ot,gt,"r"),V.to(ot+.6,Oe(Dt(V.k[V.k.length-1].p,Pt(ue(Et(gt,mt)),1.6))),"o"),rw(X,V,X.k[0].t+.1,xt-.3,3.4),ne=ve}else{X=tt==="S"?Yt():new ui(H),tt!=="S"&&(X.k[0].t=W-.1,X.to(L,H,"io").to(Vt,mt,"io"));let ie=Rn(te(wn(mt.x,w.x,.5),wn(mt.z,w.z,.8)));xt=Vt+(me(Et(ie,mt))+me(Et(w,ie)))/it,X.to(wn(Vt,xt,me(Et(ie,mt))/Math.max(.1,me(Et(ie,mt))+me(Et(w,ie)))),ie,"l").to(xt,w,"l"),ot=xt,V=X,ne=Vt}tt==="X"&&(et={pre:Yt(),tEnd:Kt+.2}),Ct?(D.push({a:W-.1,b:pt,k:"drib",w:"O"}),D.push({a:pt,b:rt,k:"air",p:{w:"O",t:pt},q:{w:tt,t:rt},h:5.6,pass:1}),D.push({a:rt,b:k,k:"hold",w:tt})):R?(D.push({a:W-.1,b:rt,k:"drib",w:"O"}),D.push({a:rt,b:k,k:"air",p:{w:"O",t:rt,y:2.4},q:{w:tt,t:k,y:3.4},h:3.6,poke:1})):D.push({a:W-.1,b:k,k:"hold",w:tt}),tt!==nt&&(D.push({a:k,b:Kt,k:"hold",w:tt}),D.push({a:Kt,b:Bt,k:"air",p:{w:tt,t:Kt},q:{w:nt,t:Bt},h:7,pass:1})),D.push({a:Vt,b:nt==="P"?ot:xt,k:"drib",w:nt}),ce={steal:R,ic:Ct,tPass:pt,G:lt,Gc:ct,Go:J,GoL:ut,Ppre:Ht,Spre:H,react:L,sG:_,sL:K,tThrow:Kt,tO:Bt}}else{let R=p==="turn"||p==="fade"||p==="post",_=ue(Dt(h,te(-.6,0))),K=R?Oe(Dt(r,Pt(h,5.5))):m||x==="f"||x==="h"?Oe(Dt(i,Pt(_,23))):Oe(Dt(r,Dt(Pt(b,8),Pt(d,2.4*c)))),lt=Pt(Mi(ue(Et(i,K))),R?.5:1.25);X=new ui(Dt(K,Pt(lt,.4))),X.k[0].t=-.25;let pt=-.25,Ct=2+Math.floor(l()*2);for(let St=0;St<Ct;St++)pt+=.36+.14*l(),X.to(pt,Dt(K,Pt(lt,(St%2?1:-1)*(.6+.5*l()))),"io");if(st=pt,R)xt=pt+1.2,X.to(xt,w,"io"),Rt=[-.3,xt+(p==="turn"?.3:.1)];else{let St=Dt(X.at(pt),Pt(Mi(ue(Et(i,K))),c*1.6));X.to(pt+.22,St,"io"),xt=pt+.22+Math.max(.3,me(Et(w,St))/(m?v*.95:15)),X.to(xt,w,m?"r":"io")}ot=xt,Vt=-.25,V=X,D.push({a:-.3,b:xt,k:"drib",w:"S"})}if(nt==="P"&&y){let R=M?Y||[w.x,10.7,w.z]:{w:"S",t:xt};M&&N.push(x==="d"?{a:xt-.38,b:xt+.42,h:1}:{a:xt-.3,b:xt+.32,h:3.1}),D.push({a:ot,b:xt,k:"air",p:{w:"P",t:ot},q:R,h:M?15:4.8+wt*.04,pass:1})}let Xt=xt;U.forEach(R=>{let _=Xt;Xt+=R[2],X.to(Xt,R[1],x==="d"&&!M?"l":R[0]==="d"?"io":"o"),D.push({a:_,b:Xt,k:R[0]==="d"?"drib":"hold",w:"S"})});let de,Re,Qt,Lt=12;if(m){if(M)D.push({a:xt,b:xt+.04,k:"hold",w:"S"}),x==="d"&&X.to(xt+.42,Dt(w,Pt(ue(Et(i,w)),.7)),"o");else{let _=Dt(i,Pt(ue(Et(T,i)),x==="d"?1.3:2.1));g.indexOf("r")>=0&&(_=Dt(i,Pt(ue(te(Et(T,i).x*Math.cos(-c*1.9)-Et(T,i).z*Math.sin(-c*1.9),Et(T,i).x*Math.sin(-c*1.9)+Et(T,i).z*Math.cos(-c*1.9))),2.2))),x==="d"?(X.to(Xt+.4,_,"l"),N.push({a:Xt+.02,b:Xt+.82,h:1}),D.push({a:Xt,b:Xt+.4,k:"hold",w:"S"}),Xt+=.4):(X.to(Xt+.26,_,"o"),N.push({a:Xt-.02,b:Xt+.54,h:2.4}),D.push({a:Xt,b:Xt+.24,k:"hold",w:"S"}),Xt+=.24)}let R=X.at(Xt);if(Qt=Xt,x==="d"){Y||(Y=Ka(ue(Et(R,i)))),Re=Y;let _=[an+(Y[0]-an)*.33,10.55,Ee+(Y[2]-Ee)*.33];D.push({a:Xt,b:Xt+.06,k:"line",p:Y,q:_}),D.push({a:Xt+.06,b:Xt+.15,k:"line",p:_,q:[an,9.6,Ee]}),de=Xt+.15,G.dunk=de}else D.push({a:Xt,b:Xt+.3,k:"air",p:{w:"S",t:Xt,y:4.9+Rr(N,Xt)+3.9},q:lo,h:12}),de=Xt+.3;F.push({a:de-.32,b:de+.18,h:1.5})}else{let R=p==="spot"?.16:.05;D.push({a:Xt,b:Xt+R+.14,k:"hold",w:"S"}),Xt+=R;let _=x==="h"?1.1:x==="f"?1:1.7;N.push({a:Xt,b:Xt+.46,h:_}),Xt+=.14,Qt=Xt,g.indexOf("f")>=0&&X.to(Xt+.36,Oe(Dt(X.at(Xt),Pt(ue(Et(X.at(Xt),i)),1.6))),"o");let K=X.at(Xt),lt=me(Et(K,i)),pt=x==="h"?.5:x==="f"?.62:.42+lt*.016;if(Lt=x==="f"?13.5+lt*.1:x==="h"?12.6+lt*.12:11.6+lt*.22,Re=[K.x,9.2+_*.9,K.z],g.indexOf("b")>=0){let Ct=[89.85,11.3,Ee+Math.max(-1.3,Math.min(1.3,(K.z-Ee)*.08))];D.push({a:Xt,b:Xt+pt*.86,k:"air",p:Re,q:Ct,h:Lt}),D.push({a:Xt+pt*.86,b:Xt+pt,k:"line",p:Ct,q:lo}),G.bank=Xt+pt*.86}else D.push({a:Xt,b:Xt+pt,k:"air",p:Re,q:lo,h:Lt,shot:1});de=Xt+pt,F.push({a:Qt+.05,b:Qt+.5,h:1.3})}D.push({a:de,b:de+2.2,k:"fall",p:[an,9.6,Ee],dx:-(1.6+t%3*.6),dz:c*.7}),G.make=de;let Q=e==="a"?n.a:n.h,Zt=e==="a"?n.h:n.a,oe=n.q>=4&&n.s<=120&&Math.abs(Q-Zt)<=6||n.q>=5,qt=n.q>=4&&Q-n.p<=Zt&&Q>=Zt,Nt=x==="d"||M||oe||qt||n.bz?1:n.p===3?.6:.35,Ce=de+.9,Gt=y?W-.05:-.25,Wt={p:n,i:t,left:a,cz:A,PA:V,SC:X,J:N,JD:F,B:D,ev:G,tP:ot,tC:xt,tR:Qt,tD:y?Vt:_e?-.3:st,tS:ne,O:gt||w,C:w,S:r,F:T,sP:mt||w,sS:X.at(Gt),pre:null,kick:!1,pHold:ge,heave:_e,I:Nt,ap:Lt,dur:Ce,t0:Gt,tH:Vt,tSt:rt,tG:k,H0:tt,CH:nt,solo:!P,tr:!!y,tAt:st,bk:Rt,v2:1,lob:M,dkT:Y};if(y){let R=ce,_=Ce+.3,K=St=>{for(let Z of D)if(St>=Z.a&&St<Z.b&&(Z.k==="drib"||Z.k==="hold"))return Dr(Wt,Z.w).at(St);return X.at(St)};if(et){let St=et.pre,Z=et.tEnd,ft=Xf(Z,_,St.at(Z),Tt=>{let Ht=K(Tt);return Rn(te(Ht.x-13,wn(Ht.z,Ee,.5)+R.sG*6))},15.5,22,Tt=>[X.at(Tt),V.at(Tt)]);Wt.XA={at:Tt=>Tt<=Z?St.at(Tt):ft.at(Tt)}}if(R.steal){let St=new ui(R.GoL);St.k[0].t=W-$a,St.to(W-.1,R.ic?Rn(Dt(R.Go,te(3.5,0))):R.Go,"l"),R.ic?St.to(R.tPass,R.Go,"io"):St.to(rt,R.G,"l");let Z=St.at(rt),ft=R.ic?te(0,0):Pt(Et(Z,St.at(rt-.05)),20),Tt=R.ic?Z:Rn(Dt(Z,Pt(ue(ft),1.1))),Ht=Xf(rt,_,Z,H=>H<rt+.36?Tt:Dt(K(H-.25),Pt(ue(Et(i,K(H-.25))),2.8)),17.5,22,H=>[X.at(H),V.at(H),...Wt.XA?[Wt.XA.at(H)]:[]],{v0:ft,soft:H=>H<rt+.35?5:22,rad:2.5});Wt.OB={at:H=>H<=rt?St.at(H):Ht.at(H)}}let lt=Rn(Dt(tt==="S"?Dt(R.G,te(5,R.sL*9)):R.Spre,Pt(ue(Et(tt==="S"?Dt(R.G,te(5,R.sL*9)):R.Spre,s)),3.4)));R.ds0=lt;let pt=St=>{if(St<R.react+.12)return lt;let Z=X.at(St),ft=me(Et(i,Z));return Dt(Z,Pt(ue(Et(i,Z)),Math.min(4.6,Math.max(2.4,ft*.22))))},Ct=St=>{let Z=[V.at(St)];return Wt.OB&&Z.push(Wt.OB.at(St)),Wt.XA&&Z.push(Wt.XA.at(St)),Z};if(Wt.DS=Xf(W-.1,_,lt,pt,St=>St<Qt-.2?18.5:12,26,St=>[X.at(St),...Ct(St)]),P){let St=Rn(Dt(R.Ppre,Pt(ue(Et(R.Ppre,s)),3.4))),Z=ft=>{if(ft<R.react+.18)return St;let Tt=V.at(ft),Ht=Dt(Tt,Pt(ue(Et(i,Tt)),3.4));return ft>ot&&(Ht=te(wn(Ht.x,(Tt.x+X.at(ft).x)/2,.4),wn(Ht.z,(Tt.z+X.at(ft).z)/2,.4))),Ht};Wt.DPt=Xf(W-.1,_,St,Z,17.5,24,ft=>[V.at(ft),X.at(ft),Wt.DS.at(ft),...Wt.OB?[Wt.OB.at(ft)]:[],...Wt.XA?[Wt.XA.at(ft)]:[]]),R.dp0=St}me(Et(Wt.DS.at(Qt),X.at(Qt)))>6.5&&(Wt.JD=[]),Wt.X=R}return Wt}function Dr(n,t){return t==="P"?n.PA:t==="S"?n.SC:t==="O"?n.OB:t==="X"?n.XA:n.SC}var Qf=null;function aw(){return Qf||(Qf={uarm:new nr(.165,.84,4,12),farm:new nr(.14,.8,4,12),hand:new Zi(.155,12,10),thigh:new nr(.25,1.05,4,14),shin:new nr(.19,1.1,4,12),torso:new nr(.5,.78,6,18),shorts:new hs(.6,.66,.78,18),sleeve:new hs(.33,.37,.8,14),head:new Zi(.355,22,18),neck:new nr(.15,.22,3,10),shoe:new Pn(.44,.27,.98),sock:new hs(.2,.19,.42,12),num:new si(.66,.66)},Qf)}function Aw(n,t,e){let i=document.createElement("canvas");i.width=i.height=128;let s=i.getContext("2d");s.font="900 "+(String(n).length>1?86:100)+"px Figtree, Arial Black, Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",s.lineWidth=10,s.strokeStyle=e,s.strokeText(String(n),64,70),s.fillStyle=t,s.fillText(String(n),64,70);let r=new hi(i);return r.colorSpace=Ln,r.anisotropy=4,r}function Ar(n,t,e,i){let s=new qn;return s.position.set(t,e,i),n.add(s),s}function ji(n,t,e,i,s,r,o,a,A){let l=new De(t,e);return l.position.set(i||0,s||0,r||0),o&&l.scale.set(o,a,A),l.castShadow=!0,n.add(l),l}function Rm(n){let t=aw(),e=new cn({color:n.skin||"#8d5a3b",roughness:.62,metalness:0}),i=new cn({color:n.jersey,roughness:.78,metalness:0}),s=n.suit?i:e,r=new cn({color:n.suit?"#14161b":"#f2f2f2",roughness:.9}),o=new cn({color:n.shoe||"#151515",roughness:.55}),a=new Qn,A=Ar(a,0,3.3,0);ji(A,t.shorts,i,0,-.1,0,1,1,.74);let l=Ar(A,0,.2,0);if(ji(l,t.torso,i,0,.92,0,1.28,1,.76),n.num!==void 0&&n.num!==""){let p=new cn({map:Aw(n.num,n.numFill||"#ffffff",n.numEdge||"#111"),transparent:!0,alphaTest:.45,roughness:.8}),x=ji(l,t.num,p,0,1.1,.4);x.castShadow=!1;let g=ji(l,t.num,p,0,1.15,-.4);g.rotation.y=Math.PI,g.castShadow=!1}let c=Ar(l,0,1.84,0);ji(c,t.neck,e,0,.12,0);let f=Ar(c,0,.5,.02);ji(f,t.head,e,0,0,0,.92,1.06,1);let h={};for(let p of[1,-1]){let x=Ar(l,.74*p,1.68,0);ji(x,t.uarm,s,0,-.56,0);let g=Ar(x,0,-1.12,0);ji(g,t.farm,s,0,-.52,0);let m=Ar(g,0,-1.08,0);ji(m,t.hand,e,0,-.05,.02,.9,1.15,.75),h[p>0?"L":"R"]={sh:x,el:g,hd:m}}let d={};for(let p of[1,-1]){let x=Ar(A,.33*p,-.06,0);ji(x,t.sleeve,i,0,-.36,0),ji(x,t.thigh,s,0,-.78,0);let g=Ar(x,0,-1.55,0);ji(g,t.shin,s,0,-.72,0),ji(g,t.sock,r,0,-1.15,0);let m=Ar(g,0,-1.43,0);ji(m,t.shoe,o,0,-.09,.2),d[p>0?"L":"R"]={hp:x,kn:g,an:m}}return{root:a,pelvis:A,spine:l,neck:c,head:f,arms:h,legs:d,yaw:0,mats:{skin:e,cloth:i}}}var td=["spX","spZ","nkX","lsX","lsZ","leX","rsX","rsZ","reX","lhX","lhZ","lkX","rhX","rhZ","rkX","laX","raX","dy"];function Ts(n){let t=new Float32Array(td.length);return td.forEach((e,i)=>{t[i]=n[e]||0}),t}var fn={stand:Ts({spX:.04,lsX:.06,lsZ:.14,leX:-.28,rsX:.06,rsZ:-.14,reX:-.28,lhX:-.06,lkX:.12,rhX:-.06,rkX:.12,laX:-.06,raX:-.06}),defend:Ts({spX:.42,nkX:-.3,lsX:-.5,lsZ:1,leX:-.5,rsX:-.5,rsZ:-1,reX:-.5,lhX:-.75,lhZ:.18,lkX:1.15,rhX:-.75,rhZ:-.18,rkX:1.15,laX:-.42,raX:-.42,dy:-.62}),hold:Ts({spX:.12,lsX:-.95,lsZ:.22,leX:-1.45,rsX:-.95,rsZ:-.22,reX:-1.45,lhX:-.25,lkX:.45,rhX:-.25,rkX:.45,laX:-.2,raX:-.2,dy:-.22}),setShot:Ts({spX:-.02,nkX:-.18,lsX:-2.25,lsZ:.28,leX:-1.55,rsX:-2.45,rsZ:-.1,reX:-1.95,lhX:-.45,lkX:.75,rhX:-.45,rkX:.75,laX:-.3,raX:-.3,dy:-.38}),release:Ts({spX:-.06,nkX:-.25,lsX:-2.55,lsZ:.25,leX:-.75,rsX:-2.85,rsZ:-.05,reX:-.12,lhX:-.05,lkX:.1,rhX:-.05,rkX:.1,laX:.55,raX:.55}),layup:Ts({spX:-.08,nkX:-.3,lsX:-.9,lsZ:.35,leX:-1,rsX:-2.95,rsZ:-.12,reX:-.2,lhX:-1.35,lkX:1.65,rhX:.12,rkX:.22,laX:-.3,raX:.6}),dunk:Ts({spX:.1,nkX:-.25,lsX:-2.7,lsZ:.2,leX:-.45,rsX:-2.9,rsZ:-.18,reX:-.35,lhX:-.65,lkX:1.35,rhX:-.45,rkX:1.1,laX:.4,raX:.4}),slam:Ts({spX:.35,nkX:.1,lsX:-1.6,lsZ:.3,leX:-.25,rsX:-1.7,rsZ:-.25,reX:-.2,lhX:-.85,lkX:1.5,rhX:-.7,rkX:1.35,laX:.4,raX:.4}),pass:Ts({spX:.18,lsX:-1.45,lsZ:.12,leX:-.18,rsX:-1.45,rsZ:-.12,reX:-.18,lhX:-.55,lkX:.35,rhX:.25,rkX:.4,laX:-.25,raX:.25,dy:-.12}),contest:Ts({spX:-.05,nkX:-.3,lsX:-.6,lsZ:.7,leX:-.4,rsX:-3,rsZ:-.1,reX:-.08,lhX:-.15,lkX:.3,rhX:-.15,rkX:.3,laX:.5,raX:.5}),reach:Ts({spX:.55,nkX:-.4,lsX:-.45,lsZ:.85,leX:-.6,rsX:-1.4,rsZ:-.2,reX:-.08,lhX:-.95,lhZ:.12,lkX:1.1,rhX:.15,rhZ:-.1,rkX:.55,laX:-.3,raX:.2,dy:-.55}),celebrate:Ts({spX:-.1,nkX:-.35,lsX:-.35,lsZ:.55,leX:-2.1,rsX:-2.9,rsZ:-.35,reX:-.6,lhX:-.08,lkX:.12,rhX:-.08,rkX:.12})};function co(n){let t=new Float32Array(td.length),e=0;for(let[i,s]of n)if(!(s<=0)){e+=s;for(let r=0;r<t.length;r++)t[r]+=i[r]*s}if(e>0)for(let i=0;i<t.length;i++)t[i]/=e;return t}function wi(n,t,e,i){let s=e||{a:0,ph:0},r=s.a,o=Math.sin(s.ph),a=Math.cos(s.ph),A=.78*r,l=c=>r*(.28+1.05*Math.max(0,c));if(n.spine.rotation.set(t[0]+.2*r,0,t[1]),n.neck.rotation.set(t[2]-.12*r,0,0),n.arms.L.sh.rotation.set(t[3]+.62*r*o,0,t[4]+.08*r),n.arms.L.el.rotation.set(t[5]-.95*r,0,0),n.arms.R.sh.rotation.set(t[6]-.62*r*o,0,t[7]-.08*r),n.arms.R.el.rotation.set(t[8]-.95*r,0,0),n.legs.L.hp.rotation.set(t[9]-A*o,0,t[10]),n.legs.L.kn.rotation.set(t[11]+l(-a),0,0),n.legs.R.hp.rotation.set(t[12]+A*o,0,t[13]),n.legs.R.kn.rotation.set(t[14]+l(a),0,0),n.legs.L.an.rotation.set(t[15]-.25*r*Math.max(0,o),0,0),n.legs.R.an.rotation.set(t[16]-.25*r*Math.max(0,-o),0,0),n.pelvis.position.y=3.3+t[17]+.13*r*Math.abs(a)-.06*r,i){let c=i.bp;n.arms.R.sh.rotation.set(-.5+.18*c,0,-.28),n.arms.R.el.rotation.set(-.95+.55*c,0,0),n.arms.L.sh.rotation.set(-.55,0,.42),n.arms.L.el.rotation.set(-.95,0,0)}}var Dm=.3,Im=["pelvis","spine","neck","head","shL","elL","hdL","shR","elR","hdR","hpL","knL","anL","hpR","knR","anR"],qf=Object.fromEntries(Im.map((n,t)=>[n,t])),Ir=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function ed(n,t,e,i,s,r,o,a){let A=document.createElement("canvas");A.width=i,A.height=s;let l=A.getContext("2d");l.font=(o||900)+" "+r+"px Figtree, Arial Black, Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.lineJoin="round";let c=r;if(a){let h=l.measureText(n).width+(e?c*.16:0),d=Math.min(1,i*.95/h);l.translate(i/2,0),l.scale(d,1),l.translate(-i/2,0)}else for(;l.measureText(n).width>i*.94&&c>8;)c-=2,l.font=(o||900)+" "+c+"px Figtree, Arial Black, Arial, sans-serif";e&&(l.lineWidth=Math.max(4,c*(a?.16:.1)),l.strokeStyle=e,l.strokeText(n,i/2,s/2+c*.05)),l.fillStyle=t,l.fillText(n,i/2,s/2+c*.05);let f=new hi(A);return f.colorSpace=Ln,f.anisotropy=8,f}function lw(){return{pos:[],col:[],rg:[],si:[],sw:[],idx:[],n:0}}function cw(n){let t=Math.abs(n.z)>.9?new E(1,0,0):new E(0,0,1),e=new E().crossVectors(n,t).normalize(),i=new E().crossVectors(e,n).normalize();return(e.x<0||Math.abs(e.x)<1e-6&&e.z<0)&&(e.negate(),i.negate()),{u:e,v:i}}function ri(n,t,e,i,s,r){let o=n.n;for(let d=0;d<t.length;d++){let p=t[d],x=t[Math.min(d+1,t.length-1)],g=t[Math.max(d-1,0)],m=new E().subVectors(x.c,g.c).normalize(),y=s?{u:s,v:r}:cw(m),P=p.w.slice().sort((C,b)=>b[1]-C[1]).slice(0,4),M=0;for(let C of P)M+=C[1];for(let C=0;C<e;C++){let b=C/e*Math.PI*2,v=Math.cos(b)*p.a,I=Math.sin(b)*p.b;n.pos.push(p.c.x+y.u.x*v+y.v.x*I,p.c.y+y.u.y*v+y.v.y*I,p.c.z+y.u.z*v+y.v.z*I),n.col.push(i.r,i.g,i.b),n.rg.push(i.rough==null?.62:i.rough);for(let T=0;T<4;T++)n.si.push(P[T]?qf[P[T][0]]:0),n.sw.push(P[T]?P[T][1]/M:0)}}for(let d=0;d<t.length-1;d++)for(let p=0;p<e;p++){let x=o+d*e+p,g=o+d*e+(p+1)%e,m=x+e,y=g+e;n.idx.push(x,m,g,g,m,y)}let a=(d,p)=>{let x=t[d],g=o+t.length*e+(p?1:0);return{R:x,ci:g}},A=a(0,!1),l=a(t.length-1,!0);for(let[d,p]of[[A,0],[l,t.length-1]]){n.pos.push(d.R.c.x,d.R.c.y,d.R.c.z),n.col.push(i.r,i.g,i.b),n.rg.push(i.rough==null?.62:i.rough);let x=d.R.w.slice().sort((m,y)=>y[1]-m[1]).slice(0,4),g=0;for(let m of x)g+=m[1];for(let m=0;m<4;m++)n.si.push(x[m]?qf[x[m][0]]:0),n.sw.push(x[m]?x[m][1]/g:0)}let c=o+t.length*e,f=c+1,h=o+(t.length-1)*e;for(let d=0;d<e;d++)n.idx.push(c,o+d,o+(d+1)%e),n.idx.push(f,h+(d+1)%e,h+d);n.n=o+t.length*e+2}function Ps(n,t,e,i,s,r,o,a,A,l,c,f){let h=[],d=Math.cos(f||0),p=Math.sin(f||0),x=new E(0,d,p),g=new E(1,0,0),m=new E(0,-p,d);for(let y=0;y<=A;y++){let P=l+(c-l)*(y/A),M=Math.sin(P)*i,C=Math.max(.02,Math.cos(P));h.push({c:t.clone().addScaledVector(x,M),a:e*C,b:s*C,w:r})}ri(n,h,a,o,g,m)}function nd(n){let t=new Qn,e={},i=(k,W,tt,nt,gt)=>{let mt=new to;return mt.name=k,mt.position.set(tt,nt,gt),(W||t).add(mt),e[k]=mt,mt},s=i("pelvis",null,0,3.3,0),r=i("spine",s,0,.2,0),o=i("neck",r,0,1.84,0),a=i("head",o,0,.5,.02),A={},l={};for(let[k,W]of[[1,"L"],[-1,"R"]]){let tt=i("sh"+W,r,.74*k,1.68,0),nt=i("el"+W,tt,0,-1.12,0),gt=i("hd"+W,nt,0,-1.08,0);tt.rotation.z=Dm*k,A[W]={sh:tt,el:nt,hd:gt};let mt=i("hp"+W,s,.33*k,-.06,0),ct=i("kn"+W,mt,0,-1.55,0),st=i("an"+W,ct,0,-1.43,0);l[W]={hp:mt,kn:ct,an:st}}t.updateMatrixWorld(!0);let c=k=>e[k].getWorldPosition(new E),f=k=>new le(k),h=f(n.skin||"#8d5a3b"),d=f(n.jersey),p=f(n.trim||n.numFill||"#ffffff"),x=f(n.shorts||n.jersey),g=f(n.sock||"#f1f1f1"),m=f(n.shoe||"#141414"),y=n.pants?f(n.pants):null,P=f(n.sole||"#e9e9e9"),M=n.hair===""?h.clone().multiplyScalar(.9):f(n.hair||"#17120e");h.rough=.5,d.rough=.82,p.rough=.72,x.rough=.42,g.rough=.9,m.rough=.36,P.rough=.6,M.rough=.92,y&&(y.rough=.7);let C=lw(),b=[[3,.62,.45],[3.3,.612,.43],[3.65,.588,.402],[4.05,.602,.406],[4.5,.665,.42],[4.85,.71,.41],[5.08,.675,.37],[5.2,.625,.325],[5.29,.5,.275],[5.34,.34,.235]],v=k=>{for(let W=1;W<b.length;W++)if(k<=b[W][0]){let tt=(k-b[W-1][0])/(b[W][0]-b[W-1][0]);return b[W-1][1]+(b[W][1]-b[W-1][1])*tt}return b[b.length-1][1]},I=k=>{let W=Ir(3.35,3.85,k);return[["pelvis",1-W],["spine",W]]};ri(C,b.map(([k,W,tt])=>({c:new E(0,k,0),a:W,b:tt,w:I(k)})),28,d,new E(1,0,0),new E(0,0,1));for(let k of[1,-1])ri(C,[3.45,3.8,4.15,4.5,4.78].map(W=>({c:new E(k*(v(W)+.005),W,0),a:.01,b:.05,w:I(W)})),6,p,new E(1,0,0),new E(0,0,1));ri(C,[[5.24,.33,.245],[5.33,.255,.215]].map(([k,W,tt])=>({c:new E(0,k,.01),a:W,b:tt,w:[["spine",1]]})),20,p,new E(1,0,0),new E(0,0,1)),ri(C,[[5.25,.21,.19,0],[5.45,.19,.175,.3],[5.66,.175,.17,.75],[5.8,.16,.16,1]].map(([k,W,tt,nt])=>({c:new E(0,k,.02),a:W,b:tt,w:[["spine",(1-nt)*.6],["neck",.4+(1-nt)*0+nt*.3],["head",nt*.3]]})),16,h,new E(1,0,0),new E(0,0,1));let T=c("head").add(new E(0,.13,0));Ps(C,T,.29,.37,.335,[["head",1]],h,22,14,-Math.PI/2,Math.PI/2,0);let w=n.hs||"s",U=[["head",1]],D=n.hp,N=n.bd,F=.58,G=0;for(let k of String(n.name||"")+String(n.num||""))G=G*31+k.charCodeAt(0)>>>0;let Y=()=>(G=G*1664525+1013904223>>>0,G/4294967296),V=(k,W)=>{for(let tt=k;tt<C.n;tt++){let nt=1+(Y()-.5)*W;C.col[tt*3]*=nt,C.col[tt*3+1]*=nt,C.col[tt*3+2]*=nt}};if(D&&w!=="b"){let k=Math.min(.5,D[0]*F),W=Math.min(.3,D[1]*F/2),tt=(D[2]||0)*F,nt=w==="c"||w==="a"||k>.14||W>.1,gt=.29,mt=.37,ct=.335,st=Math.PI/180,Rt=Math.min(1,W/.2),wt=[[0,31],[45,25],[75,14-22*Rt],[95,12-26*Rt],[120,-7-16*Rt],[150,-22-8*Rt],[180,-29-4*Rt]],ne=Zt=>{let oe=Math.min(180,Math.abs(Zt)/st);for(let qt=1;qt<wt.length;qt++)if(oe<=wt[qt][0]){let Nt=(oe-wt[qt-1][0])/(wt[qt][0]-wt[qt-1][0]);return(wt[qt-1][1]+(wt[qt][1]-wt[qt-1][1])*Nt*Nt*(3-2*Nt))*st}return wt[wt.length-1][1]*st},ce=(Zt,oe,qt)=>{let Nt=Math.max(0,Math.min(1,(qt-Zt)/(oe-Zt)));return Nt*Nt*(3-2*Nt)},ge=nt?.03:.02,_e=Y()*6.28,Xt=Y()*6.28,de=Y()*6.28,Re=nt?Math.min(.03,.01+.07*(k+W)):.004,Qt=(Zt,oe)=>{let qt=ne(oe),Nt=ce(qt-.05,qt+.05,Zt),Ce=ce(qt-.02,qt+.3,Zt),Gt=1-ce(.95,1.45,Zt),Wt=k*ce(-.15,1.3,Zt),R=W*Math.pow(Math.abs(Math.sin(oe)),.8)*Math.max(0,Math.cos(Zt-.3))*Gt,_=W*.85*Math.max(0,-Math.cos(oe))*Math.max(0,Math.cos(Zt-.2))*Gt,K=Re*Math.cos(Zt)*(Math.sin(9*Zt+_e)*Math.sin(7*oe+Xt)+.5*Math.sin(17*Zt+13*oe+de));return-.012*(1-Nt)+Nt*ge+Ce*(Wt+Math.max(R,_)+K)},Lt=(Zt,oe)=>new E(gt*Math.cos(Zt)*Math.sin(oe),mt*Math.sin(Zt),ct*Math.cos(Zt)*Math.cos(oe)),Q=(Zt,oe)=>new E(Math.cos(Zt)*Math.sin(oe)/gt,Math.sin(Zt)/mt,Math.cos(Zt)*Math.cos(oe)/ct).normalize();{let Zt=C.n,oe=24,qt=48,Nt=-.75,Ce=nt?.3:.14;for(let Gt=0;Gt<=oe;Gt++)for(let Wt=0;Wt<=qt;Wt++){let R=Nt+(Math.PI/2-Nt)*Gt/oe,_=-Math.PI+2*Math.PI*Wt/qt,K=Lt(R,_).addScaledVector(Q(R,_),Qt(R,_));C.pos.push(T.x+K.x,T.y+K.y,T.z+K.z);let lt=1+(Y()-.5)*Ce;C.col.push(M.r*lt,M.g*lt,M.b*lt),C.rg.push(M.rough),C.si.push(qf.head,0,0,0),C.sw.push(1,0,0,0)}for(let Gt=0;Gt<oe;Gt++)for(let Wt=0;Wt<qt;Wt++){let R=Zt+Gt*(qt+1)+Wt,_=R+1,K=R+qt+1,lt=K+1;C.idx.push(R,_,K,_,lt,K)}C.n=Zt+(oe+1)*(qt+1)}if(tt>.3){let Zt=[[5.3,.37,.255],[5.22,.56,.315],[5.08,.67,.37],[4.85,.71,.41]].map(([Gt,Wt,R])=>[Gt-T.y,Wt,R]),oe=(Gt,Wt,R)=>1/Math.sqrt((R.x/Gt)**2+(R.z/Wt)**2),qt=(Gt,Wt)=>{let R=.2;if(Gt>-mt&&Gt<mt){let _=Math.asin(Gt/mt),K=Math.atan2(Wt.x,Wt.z);R=Math.max(R,oe(gt,ct,Wt)*Math.cos(_)+Math.max(0,Qt(_,K))*Math.cos(_))}if(Gt<Zt[0][0]){for(let _=1;_<Zt.length;_++)if(Gt>=Zt[_][0]||_===Zt.length-1){let K=Math.min(1,(Zt[_-1][0]-Gt)/(Zt[_-1][0]-Zt[_][0]));R=Math.max(R,oe(Zt[_-1][1]+(Zt[_][1]-Zt[_-1][1])*K,Zt[_-1][2]+(Zt[_][2]-Zt[_-1][2])*K,Wt));break}}return R},Nt=.045-tt,Ce=40;for(let Gt=0;Gt<Ce;Gt++){let Wt=Gt%2?1:-1,R=Wt*(55+125*(((Gt>>1)+.15+Y()*.7)/(Ce/2)))*st,_=ne(R),K=_+.1+(1.2-_)*Math.pow(Y(),1.4)*.85,lt=Lt(K,R).addScaledVector(Q(K,R),Math.max(0,Qt(K,R))*.5),pt=new E(lt.x,0,lt.z).normalize(),Ct=.024+Y()*.014,St=Gt%3*.022,Z=Math.max(.15,lt.y-(Nt+(Y()-.5)*.14)),ft=9,Tt=[],Ht=Math.hypot(lt.x,lt.z),H=(Y()-.5)*.05;for(let J=0;J<=ft;J++){let ut=J/ft,It=lt.y-ut*Z;J&&(Ht=Math.max(Ht,qt(It,pt)+Ct+.012+St));let Ft=Ht+.03*ut*ut,yt=H*ut;Tt.push({c:T.clone().add(new E(pt.x*Ft+pt.z*yt,It,pt.z*Ft-pt.x*yt)),a:Ct*(1-.3*ut),b:Ct*(1-.3*ut),w:U})}let L=.86+Y()*.28,it=M.clone().multiplyScalar(L);it.rough=M.rough,ri(C,Tt,5,it)}}}else D&&w==="b"||(Ps(C,T.clone().add(new E(0,.07,-.025)),.305,.36,.35,U,M,22,7,.15,Math.PI/2,-.38),w==="a"&&Ps(C,T.clone().add(new E(0,.15,-.05)),.37,.4,.405,U,M,22,9,-.05,Math.PI/2,-.25),w==="l"&&(Ps(C,T.clone().add(new E(0,.1,-.04)),.33,.37,.37,U,M,22,8,-.2,Math.PI/2,-.3),Ps(C,T.clone().add(new E(0,-.2,-.16)),.32,.46,.22,[["head",.75],["neck",.25]],M,18,8,-Math.PI/2,Math.PI/2,.2)),w==="t"&&Ps(C,T.clone().add(new E(0,.27,-.27)),.13,.12,.13,U,M,12,6,-Math.PI/2,Math.PI/2,0));if(N){let k=n.hair?f(n.hair):f("#1d1611"),W=h.clone().lerp(k,.5);k.rough=.95,W.rough=.8;let tt=Math.PI/180,nt=(st,Rt,wt,ne,ce,ge,_e)=>{let Xt=C.n,de=6,Re=8;for(let Qt=0;Qt<=de;Qt++)for(let Lt=0;Lt<=Re;Lt++){let Q=wt+(ne-wt)*Lt/Re,Zt=_e?_e(Math.abs(Q)):Rt,oe=(st+(Zt-st)*Qt/de)*tt,qt=Q*tt,Nt=Math.min(Qt,de-Qt,Lt,Re-Lt),Ce=Nt===0?.35:1;C.pos.push(T.x+(.29+ce*Ce)*Math.cos(oe)*Math.sin(qt),T.y+(.37+ce*Ce)*Math.sin(oe),T.z+(.335+ce*Ce)*Math.cos(oe)*Math.cos(qt));let Gt=1+(Y()-.5)*.25,Wt=Nt===0?ge.clone().lerp(h,ce<.01?1:.55):ge;C.col.push(Wt.r*Gt,Wt.g*Gt,Wt.b*Gt),C.rg.push(ge.rough),C.si.push(qf.head,0,0,0),C.sw.push(1,0,0,0)}for(let Qt=0;Qt<de;Qt++)for(let Lt=0;Lt<Re;Lt++){let Q=Xt+Qt*(Re+1)+Lt,Zt=Q+1,oe=Q+Re+1,qt=oe+1;C.idx.push(Q,Zt,oe,Zt,qt,oe)}C.n=Xt+(de+1)*(Re+1)},gt=st=>st>=.3?2:st>=.14?1:0,mt=(st,Rt)=>{let wt=gt(st);wt&&Rt(wt===2?.032:.007,wt===2?k:W)};mt(N[0],(st,Rt)=>nt(-24,-17,-21,21,st*.7,Rt)),mt(N[1],(st,Rt)=>nt(-74,-31,-24,24,st,Rt)),mt(N[2],(st,Rt)=>{nt(-70,-24,16,82,st,Rt),nt(-70,-24,-82,-16,st,Rt)});let ct=st=>-22+16*Math.max(0,Math.min(1,(st-50)/34));mt(N[3],(st,Rt)=>{nt(-44,0,50,84,st*.8,Rt,ct),nt(-44,0,-84,-50,st*.8,Rt,ct)})}if(n.hb){let k=f(n.hb);k.rough=.8,Ps(C,T.clone().add(new E(0,.11,-.01)),.318,.37,.362,U,k,22,2,.02,.3,-.32)}for(let k of[1,-1])Ps(C,T.clone().add(new E(.285*k,-.02,-.02)),.05,.1,.075,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,0);Ps(C,T.clone().add(new E(0,-.04,.325)),.055,.085,.06,[["head",1]],h,8,5,-Math.PI/2,Math.PI/2,.35);let X=f("#17110d"),$=n.hair?f(n.hair).multiplyScalar(.8):f("#241a13"),et=h.clone().multiplyScalar(.74);X.rough=.3,$.rough=.9,et.rough=.55;for(let k of[1,-1])Ps(C,T.clone().add(new E(.105*k,.045,.298)),.048,.022,.02,[["head",1]],X,8,4,-Math.PI/2,Math.PI/2,0),Ps(C,T.clone().add(new E(.11*k,.105,.302)),.062,.013,.02,[["head",1]],$,8,3,-Math.PI/2,Math.PI/2,0);Ps(C,T.clone().add(new E(0,-.165,.29)),.065,.012,.02,[["head",1]],et,8,3,-Math.PI/2,Math.PI/2,0);for(let k of["L","R"]){let W=k==="L"?1:-1,tt=c("sh"+k),nt=c("el"+k),gt=c("hd"+k),mt=new E().subVectors(nt,tt).normalize(),ct=new E().subVectors(gt,nt).normalize(),st=[[-.16,.12],[-.08,.2],[.02,.235],[.25,.222],[.55,.198],[.88,.17],[1.06,.15],[1.12,.145],[1.2,.15],[1.38,.162],[1.62,.148],[1.86,.128],[2.06,.108],[2.16,.1]],Rt=st.map(([Lt,Q])=>{let Zt=Lt<=1.12?tt.clone().addScaledVector(mt,Lt):nt.clone().addScaledVector(ct,Lt-1.12),oe=.45*(1-Ir(-.16,.22,Lt)),qt=Ir(.95,1.3,Lt),Nt=.45*Ir(1.98,2.18,Lt),[Ce,Gt]=Lt<.3?[1.1,1]:Lt<.95?[.94,1.1]:Lt<1.25?[.95,.95]:Lt<1.7?[1.05,.9]:[1,.78];return{c:Zt,a:Q*Ce,b:Q*Gt,w:[["spine",oe],["sh"+k,(1-oe)*(1-qt)],["el"+k,qt*(1-Nt)],["hd"+k,Nt]]}}),wt=(Lt,Q)=>new E(Lt*W,Q,0),ne=(Lt,Q,Zt,oe)=>({c:Lt,a:Q,b:Zt,w:[["spine",oe],["sh"+k,1-oe]]}),ce=Lt=>tt.clone().addScaledVector(mt,Lt),ge=[ne(wt(.1,5.38),.13,.17,1),ne(wt(.24,5.355),.145,.2,1),ne(wt(.38,5.31),.165,.222,.97),ne(wt(.54,5.25),.195,.238,.86),ne(wt(.665,5.185),.225,.246,.6),ne(ce(.07),.246,.243,.34),ne(ce(.2),.243,.235,.12),ne(ce(.36),.222,.226,0)],_e=ge.concat(Rt.filter((Lt,Q)=>st[Q][0]>=.5));if(n.sleeve){let Lt=ge.length;ri(C,_e.slice(0,Lt+1).map(Q=>Object.assign({},Q,{a:Q.a*1.13,b:Q.b*1.13})),18,d),ri(C,_e.slice(Lt),18,h)}else ri(C,_e,18,h),ri(C,[[1,.05],[2,0],[3,-.035]].map(([Lt,Q])=>Object.assign({},ge[Lt],{c:ge[Lt].c.clone().add(new E(Q*W,0,0)),a:ge[Lt].a*1.04,b:ge[Lt].b*1.04})),18,d);let Xt=[[0,.095,.065],[.12,.12,.062],[.3,.128,.058],[.44,.112,.05],[.53,.07,.04]],de=new E(0,0,1);ri(C,Xt.map(([Lt,Q,Zt])=>({c:gt.clone().addScaledVector(ct,Lt).addScaledVector(de,.015),a:Zt,b:Q,w:[["hd"+k,1]]})),12,h,new E(1,0,0).applyAxisAngle(new E(0,0,1),Dm*W),new E(0,0,-1));let Re=gt.clone().addScaledVector(ct,.1).add(new E(-.05*W,0,.09)),Qt=new E(-.25*W,-1,.55).normalize();ri(C,[[0,.042],[.12,.045],[.24,.035]].map(([Lt,Q])=>({c:Re.clone().addScaledVector(Qt,Lt),a:Q,b:Q,w:[["hd"+k,1]]})),8,h)}for(let k of["L","R"]){let W=k==="L"?1:-1,tt=c("hp"+k),nt=c("kn"+k),gt=c("an"+k),mt=new E().subVectors(nt,tt).normalize(),ct=new E().subVectors(gt,nt).normalize(),st=Qt=>Qt<=1.55?tt.clone().addScaledVector(mt,Qt):nt.clone().addScaledVector(ct,Qt-1.55),Rt=Qt=>{let Lt=.5*(1-Ir(-.2,.3,Qt)),Q=Ir(1.4,1.72,Qt),Zt=.5*Ir(2.8,3,Qt);return[["pelvis",Lt],["hp"+k,(1-Lt)*(1-Q)],["kn"+k,Q*(1-Zt)],["an"+k,Zt]]};ri(C,[[-.2,.2],[-.08,.29],[.1,.305],[.45,.29],[.9,.255],[1.3,.2],[1.5,.178],[1.58,.175],[1.72,.18],[1.95,.195],[2.15,.19],[2.3,.17]].map(([Qt,Lt])=>({c:st(Qt).add(new E(0,0,Qt>1.7&&Qt<2.4?-.035:0)),a:Lt*(y?1.12:Qt<1.4?.97:1),b:Lt*(Qt<1.4?1.08:Qt>1.7&&Qt<2.4?1.12:1)*(y?1.12:1),w:Rt(Qt)})),16,y||h),ri(C,[[2.28,.172],[2.5,.15],[2.72,.125],[2.9,.118],[3.02,.11]].map(([Qt,Lt])=>({c:st(Qt),a:Lt,b:Lt,w:Rt(Qt)})),14,g);let ce=new E(0,0,1),ge=new E(gt.x,0,gt.z),_e=[[-.2,.15,.2,.36],[-.12,.19,.21,.46],[.05,.2,.2,.44],[.25,.2,.15,.3],[.45,.19,.11,.22],[.6,.15,.085,.16],[.68,.08,.06,.11]],Xt=[["an"+k,1]];ri(C,_e.map(([Qt,Lt,Q,Zt])=>({c:ge.clone().addScaledVector(ce,Qt).add(new E(0,Zt*.5+.045,0)),a:Lt,b:Zt*.5,w:Xt})),14,m,new E(1,0,0),new E(0,-1,0)),ri(C,_e.map(([Qt,Lt])=>({c:ge.clone().addScaledVector(ce,Qt).add(new E(0,.03,0)),a:Lt*1.03,b:.03,w:Xt})),14,P,new E(1,0,0),new E(0,-1,0));let de=[[-.18,.37],[.1,.375],[.5,.36],[.95,.345],[1.18,.34]],Re=Qt=>[["pelvis",.5*(1-Ir(-.18,.45,Qt))],["hp"+k,1-.5*(1-Ir(-.18,.45,Qt))]];y||(ri(C,de.map(([Qt,Lt])=>({c:st(Qt).add(new E(.02*W,0,0)),a:Lt,b:Lt*1.05,w:Re(Qt)})),18,x),ri(C,[[1.17,.343],[1.26,.338]].map(([Qt,Lt])=>({c:st(Qt).add(new E(.02*W,0,0)),a:Lt,b:Lt*1.05,w:Re(Qt)})),18,p),ri(C,de.slice(1).map(([Qt,Lt])=>({c:st(Qt).add(new E(.02*W+W*(Lt+.006),0,0)),a:.012,b:.055,w:Re(Qt)})),6,p,new E(1,0,0),new E(0,0,-1)))}ri(C,[[2.98,.66,.47],[3.2,.665,.475],[3.45,.635,.44],[3.55,.6,.41]].map(([k,W,tt])=>({c:new E(0,k,0),a:W,b:tt,w:[["pelvis",1]]})),28,x,new E(1,0,0),new E(0,0,1)),ri(C,[[3.54,.606,.416],[3.62,.585,.4]].map(([k,W,tt])=>({c:new E(0,k,0),a:W,b:tt,w:[["pelvis",.7],["spine",.3]]})),28,p,new E(1,0,0),new E(0,0,1));let ot=new pn;ot.setAttribute("position",new Ne(C.pos,3)),ot.setAttribute("color",new Ne(C.col,3)),ot.setAttribute("rough",new Ne(C.rg,1)),ot.setAttribute("skinIndex",new ks(C.si,4)),ot.setAttribute("skinWeight",new Ne(C.sw,4)),ot.setIndex(C.idx),ot.computeVertexNormals();let xt=new cn({vertexColors:!0,roughness:.62,metalness:0});xt.onBeforeCompile=k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
attribute float rough;
varying float vRough;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRough = rough;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying float vRough;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vRough;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
  totalEmissiveRadiance += diffuseColor.rgb * 0.55 * pow(fr, 3.0) + vec3(0.05, 0.048, 0.045) * pow(fr, 4.0); }`)};let Vt=new Io(ot,xt);Vt.castShadow=!0,Vt.frustumCulled=!1,t.add(Vt);let rt=Im.map(k=>e[k]);if(Vt.bind(new Bo(rt),new qe),n.num!==void 0&&n.num!==""){let k=new cn({map:ed(String(n.num),n.numFill||"#fff",n.numEdge||"#111",128,128,String(n.num).length>1?86:100),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),W=new si(.56,.56),tt=new De(W,k);tt.position.set(0,1.02,.438),tt.rotation.x=-.06,r.add(tt);let nt=new De(new si(.66,.66),k);if(nt.position.set(0,1,-.43),nt.rotation.y=Math.PI,nt.rotation.x=.05,r.add(nt),n.team){let gt=new cn({map:ed(String(n.team).toUpperCase(),n.numFill||"#fff",n.numEdge||"#111",256,64,46,900),transparent:!0,alphaTest:.4,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),mt=new De(new si(.62,.155),gt);mt.position.set(0,1.37,.425),mt.rotation.x=-.12,r.add(mt)}if(n.name){let gt=new cn({map:ed(String(n.name).toUpperCase(),n.numFill||"#fff",n.numEdge||"#111",512,128,110,900,!0),transparent:!0,alphaTest:.35,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),mt=new De(new si(1,.27),gt);mt.position.set(0,1.45,-.412),mt.rotation.y=Math.PI,mt.rotation.x=.1,r.add(mt)}}return n.scale&&t.scale.setScalar(n.scale),{root:t,pelvis:s,spine:r,neck:o,head:a,arms:A,legs:l,yaw:0,mats:{body:xt},body:Vt,nm:n.name||""}}var vn=1024,on="#f5f5f2",Ci="#111114",fw={ATL:["klin","#c8102e","#fdb927",Ci,on,Ci,0],BOS:["pasy","#007a33",on,"#b49a5a",on,"#00491f",0],BKN:["romb",Ci,on,"#85888d",on,"#4a4d52",1],CHA:["luk","#1d1160","#00788c","#a7a8aa",on,"#00788c",1],CHI:["panel","#ce1141",Ci,on,on,Ci,0],CLE:["szewron","#6f1d36","#fdbb30","#b9a27a",on,"#fdbb30",0],DAL:["skos","#00538c","#b8c4ca","#002b5e",on,"#002b5e",2],DEN:["obrecz","#0e2240","#fec524","#8b2131","#fec524","#8b2131",1],DET:["pasy","#1d42ba","#c8102e",on,on,"#c8102e",0],GSW:["luk","#1d428a","#ffc72c",on,"#ffc72c","#12295a",1],HOU:["klin","#ce1141",Ci,"#c4ced4",on,Ci,2],IND:["szewron","#002d62","#fdbb30","#bec0c2","#fdbb30","#001938",0],LAC:["raglan","#0c2340","#c8102e","#8fb8de",on,"#c8102e",1],LAL:["panel","#552583","#fdb927",on,"#fdb927","#2f1150",0],MEM:["romb","#12173f","#5d76a9","#f5b112",on,"#5d76a9",0],MIA:["przejscie","#98002e","#f9a01b",Ci,on,"#f9a01b",2],MIL:["luk","#00471b","#eee1c6","#0077c0","#eee1c6","#002a10",0],MIN:["skos","#0c2340","#78be20","#236192",on,"#236192",1],NOP:["klin","#0c2340","#b4975a","#c8102e",on,"#b4975a",0],NYK:["obrecz","#006bb6","#f58426",on,on,"#f58426",0],OKC:["skos","#007ac1","#ef3b24","#002d62",on,"#002d62",1],ORL:["przejscie","#0077c0",Ci,"#c4ced4",on,Ci,1],PHI:["raglan","#006bb6","#ed174c",on,on,"#ed174c",0],PHX:["przejscie","#1d1160","#e56020","#f9ad1b",on,"#e56020",2],POR:["panel",Ci,"#e03a3e",on,on,"#e03a3e",1],SAC:["szewron","#5a2d81","#9aa2a8",Ci,on,"#2f1549",1],SAS:["obrecz",Ci,"#c4ced4",on,"#d6dde1","#55595e",0],TOR:["raglan","#ce1141",Ci,"#b4b5b8",on,Ci,1],UTA:["klin","#3e2680","#79a3dc",Ci,on,"#79a3dc",1],WAS:["pasy","#002b5c","#e31837","#c4ced4",on,"#e31837",2]},ad=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),fo=n=>{let t=ad(n);return(.3*t[0]+.59*t[1]+.11*t[2])/255},ol=(n,t,e)=>{let i=ad(n),s=ad(t);return"#"+i.map((r,o)=>Math.round(r+(s[o]-r)*e).toString(16).padStart(2,"0")).join("")};function Nm(n,t,e){let i=fw[n]||["panel",e&&e.c||"#1d428a",e&&e.s||on,on,e&&e.s||on,Ci,0],[s,r,o,a,A,l,c]=i;if(t){let f=fo(o)>.8?r:o;return{key:n+"L",tpl:s,base:on,main:r,sec:f,acc:fo(a)>.8?ol(r,on,.45):a,tone:"#e4e5e6",text:r,edge:fo(r)<.09?"#a9adb2":fo(o)>.8?on:o,ft:c,light:!0}}return{key:n+"D",tpl:s,base:r,main:o,sec:fo(r)<.09&&fo(o)<.1?"#85888d":o,acc:a,tone:fo(r)<.09?"#24252a":ol(r,"#000000",.24),text:A,edge:l,ft:c,light:!1}}var Gn={x:(n,t)=>(t?.75-n*.24:.25+n*.24)*vn,y:n=>(1-(.42+(n-3.3)/2.32*.575))*vn,w:250},Sn={x:(n,t)=>(t?.75-n/1.2*.24:.25+n/1.2*.24)*vn,y:n=>(1-(.005+(n-1.93)/1.95*.4))*vn,w:207};function Zf(n){let t=(i,s,r,o)=>{n.beginPath(),r.forEach((a,A)=>A?n.lineTo(i.x(a[0],s),i.y(a[1])):n.moveTo(i.x(a[0],s),i.y(a[1]))),o&&n.closePath()};return{fill:(i,s,r,o)=>{t(i,s,r,!0),n.fillStyle=o,n.fill()},line:(i,s,r,o,a,A)=>{t(i,s,r),n.strokeStyle=o,n.lineWidth=a*i.w,n.lineJoin="round",n.lineCap=A||"butt",n.stroke()},smooth:(i,s)=>{let r=[];for(let o=0;o<i.length-1;o++){let a=i[Math.max(0,o-1)],A=i[o],l=i[o+1],c=i[Math.min(i.length-1,o+2)];for(let f=0;f<s;f++){let h=f/s;r.push([0,1].map(d=>.5*(2*A[d]+(l[d]-a[d])*h+(2*a[d]-5*A[d]+4*l[d]-c[d])*h*h+(3*A[d]-a[d]-3*l[d]+c[d])*h*h*h)))}}return r.push(i[i.length-1]),r},clip:(i,s,r)=>{n.save(),n.beginPath(),n.rect(i?vn/2:0,s?0:vn*.594,vn/2,s?vn*.594:vn*.406),n.clip(),r(),n.restore()}}}var Fm=n=>n.map(t=>[-t[0],t[1]]),An=(n,t)=>{t(n),t(Fm(n))},hw={0:[[[0,0],[1,0],[1,1],[0,1],[0,-.001]]],1:[[[.12,.8],[.58,1],[.58,0]]],2:[[[0,.72],[0,1],[1,1],[1,.55],[0,.24],[0,0],[1.06,0]]],3:[[[0,.75],[0,1],[1,1],[1,0],[0,0],[0,.25]],[[.36,.51],[1,.51]]],4:[[[.76,0],[.76,1],[0,.32],[1.12,.32]]],5:[[[1.02,1],[0,1],[0,.56],[1,.56],[1,0],[0,0],[0,.24]]],6:[[[1,.75],[1,1],[0,1],[0,0],[1,0],[1,.55],[0,.55]]],7:[[[-.04,1],[1,1],[.36,0]]],8:[[[0,0],[1,0],[1,1],[0,1],[0,-.001]],[[0,.52],[1,.52]]],9:[[[1,.45],[0,.45],[0,1],[1,1],[1,0],[0,0],[0,.25]]]};function Bm(n,t,e,i,s,r,o){let a=s*.2,A=s*.43,l=s*.33,c=t.length,f=A+l,h=c*A+(c-1)*l+a,d=Math.min(1,r/h),p=s-a;n.save(),n.translate(e,i),o===2&&n.transform(1,0,-.13,1,0,0),n.scale(d,1),n.lineWidth=a,n.lineCap="butt",n.lineJoin=o===0?"bevel":"round";for(let x=0;x<c;x++){let g=-(c*A+(c-1)*l)/2+x*f;for(let m of hw[t[x]]||[]){let y=m.map(P=>[g+P[0]*A,(.5-P[1])*p]);if(n.beginPath(),o===1){let P=y.length,M=Math.hypot(y[0][0]-y[P-1][0],y[0][1]-y[P-1][1])<1.5,C=M?y.slice(0,P-1):y,b=C.length,v=T=>C[(T+b)%b],I=T=>{let w=v(T-1),U=v(T),D=v(T+1),N=Math.hypot(w[0]-U[0],w[1]-U[1]),F=Math.hypot(D[0]-U[0],D[1]-U[1]),G=Math.acos(Math.max(-1,Math.min(1,((w[0]-U[0])*(D[0]-U[0])+(w[1]-U[1])*(D[1]-U[1]))/(N*F||1)))),Y=Math.min(G<1.35?s*.06:s*.2,N*.48,F*.48);n.arcTo(U[0],U[1],D[0],D[1],Y*Math.tan(G/2))};if(M){n.moveTo((C[0][0]+C[1][0])/2,(C[0][1]+C[1][1])/2);for(let T=1;T<=b;T++)I(T);n.closePath()}else{n.moveTo(C[0][0],C[0][1]);for(let T=1;T<b-1;T++)I(T);n.lineTo(C[b-1][0],C[b-1][1])}}else{let P=Math.hypot(y[0][0]-y[y.length-1][0],y[0][1]-y[y.length-1][1])<1.5;(P?y.slice(0,-1):y).forEach((M,C)=>C?n.lineTo(M[0],M[1]):n.moveTo(M[0],M[1])),P&&n.closePath()}n.stroke()}}n.restore()}function Ad(n,t,e,i,s,r,o,a,A){n.save(),n.font="900 "+s+"px Figtree, Arial Black, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";let l=Math.min(1,r/(n.measureText(t).width+(A||0)));n.translate(e,i),n.scale(l,1),a&&(n.lineWidth=A,n.strokeStyle=a,n.strokeText(t,0,0)),o&&(n.fillStyle=o,n.fillText(t,0,0)),n.restore()}var tA=[[.934,3.3],[.95,3.9],[.965,4.58]],eA=[[1.15,1.9],[1.165,2.5],[1.09,3.05],[.92,3.5],[.72,3.9]],Yf=(n,t)=>n.map(e=>[e[0]-(typeof t=="function"?t(e[1]):t),e[1]]),Lm={panel(n,t,e){let i=n.smooth(tA.concat([[.86,4.66]]),10),s=n.smooth([[.7,3.3],[.685,3.9],[.7,4.35],[.8,4.7]],10);An(i.concat(s.slice().reverse()),a=>n.fill(Gn,t,a,e.sec)),An(s,a=>n.line(Gn,t,a,e.acc,.03));let r=n.smooth(eA,10),o=n.smooth([[.8,1.9],[.86,2.5],[.84,3.05],[.76,3.5],[.62,3.9]],10);An(r.concat(o.slice().reverse()),a=>n.fill(Sn,t,a,e.sec)),An(o,a=>n.line(Sn,t,a,e.acc,.03))},pasy(n,t,e){let i=n.smooth(tA.concat([[.93,4.66]]),10),s=n.smooth(eA,10);for(let[r,o,a]of[[.03,.085,e.sec],[.135,.05,e.acc===on&&e.light?e.main:e.acc],[.215,.05,e.sec]])An(Yf(i,r),A=>n.line(Gn,t,A,a,o)),An(Yf(s,r*1.15),A=>n.line(Sn,t,A,a,o*1.1))},raglan(n,t,e){let i=t?[[.22,5.46],[.4,5.12],[.74,4.7]]:[[.27,5.26],[.42,5.02],[.74,4.7]],s=n.smooth(i,12);An(s.concat([[1,4.62],[1,5.7],[.2,5.7]]),o=>n.fill(Gn,t,o,e.sec)),An(s,o=>n.line(Gn,t,o,e.acc,.035)),An(n.smooth(tA,10),o=>n.line(Gn,t,o,e.sec,.1));let r=[[.02,2.13],[.6,2.13],[1.2,2.13]];An(r.concat([[1.2,1.85],[0,1.85]]),o=>n.fill(Sn,t,o,e.sec)),An(r,o=>n.line(Sn,t,o,e.acc,.03)),An(n.smooth(eA,10),o=>n.line(Sn,t,o,e.sec,.12))},skos(n,t,e){let i=t?-1:1,s=e.light?"#d9dbde":e.tone,r=(a,A,l)=>n.fill(Gn,t,[[-.62*i,5.75+a],[-.62*i,5.75+a-A],[1.02*i,3.55+a-A],[1.02*i,3.55+a]],l);r(.02,.62,s),r(.12,.075,e.sec),r(-.63,.045,e.acc);let o=(a,A,l)=>n.fill(Sn,t,[[.1*i,2.62+a],[.1*i,2.62+a-A],[1.25*i,3.42+a-A],[1.25*i,3.42+a]],l);o(0,.34,s),o(.075,.07,e.sec),o(-.37,.045,e.acc),An(n.smooth(tA,8),a=>n.line(Gn,t,a,e.sec,.06)),An(n.smooth(eA,8),a=>n.line(Sn,t,a,e.sec,.07))},obrecz(n,t,e){let i=(r,o,a)=>n.fill(Gn,t,[[-1,r-o/2],[1,r-o/2],[1,r+o/2],[-1,r+o/2]],a);i(3.93,.15,e.sec),i(4.045,.03,e.acc),i(3.815,.03,e.acc);let s=(r,o,a)=>n.fill(Sn,t,[[-1.25,r-o/2],[1.25,r-o/2],[1.25,r+o/2],[-1.25,r+o/2]],a);s(2.2,.13,e.sec),s(2.305,.028,e.acc),s(2.095,.028,e.acc)},szewron(n,t,e){for(let[i,s,r]of[[0,.07,e.sec],[-.12,.05,e.acc],[-.22,.035,e.sec]])n.line(Gn,t,[[-1,4.14+i],[0,3.82+i],[1,4.14+i]],r,s);for(let[i,s,r]of[[0,.075,e.sec],[.13,.05,e.acc],[.235,.035,e.sec]])An([[1.25,2.95-i],[.74,2.62-i],[1.25,2.29-i]],o=>n.line(Sn,t,o,r,s))},przejscie(n,t,e,i){let s=e.light&&fo(e.sec)<.55?e.main:e.sec,r=e.light?2.95:3.86;if(!e.light){let a=i.createLinearGradient(0,Gn.y(4.75),0,Gn.y(3.5));a.addColorStop(0,e.base),a.addColorStop(1,ol(e.base,s,.55)),i.fillStyle=a,i.fillRect(t?vn/2:0,0,vn/2,vn*.594)}let o=i.createLinearGradient(0,Sn.y(r),0,Sn.y(1.95));o.addColorStop(0,e.light?e.base:ol(e.base,s,.55)),o.addColorStop(1,ol(e.base,s,e.light?.9:1)),i.fillStyle=o,i.fillRect(t?vn/2:0,vn*.594,vn/2,vn*.406),An(n.smooth(tA,8),a=>n.line(Gn,t,a,e.acc,.05)),An(n.smooth(eA,8),a=>n.line(Sn,t,a,e.acc,.06))},luk(n,t,e){let i=n.smooth([[.98,4.5],[.78,4.22],[.72,3.9],[.8,3.55],[.98,3.3]],12),s=n.smooth([[1.25,3.3],[.86,2.9],[.76,2.5],[.84,2.15],[1.1,1.85]],12);An(i,r=>n.fill(Gn,t,r,e.tone)),An(i,r=>n.line(Gn,t,r,e.sec,.055)),An(Yf(i,.075),r=>n.line(Gn,t,r,e.acc,.025)),An(s,r=>n.fill(Sn,t,r,e.tone)),An(s,r=>n.line(Sn,t,r,e.sec,.06)),An(Yf(s,.085),r=>n.line(Sn,t,r,e.acc,.028))},klin(n,t,e){An([[1,4.42],[.5,3.3],[1,3.3]],i=>n.fill(Gn,t,i,e.sec)),An([[.985,4.52],[.445,3.3]],i=>n.line(Gn,t,i,e.acc,.03)),An([[1.18,3.2],[.52,1.85],[1.25,1.85]],i=>n.fill(Sn,t,i,e.sec)),An([[1.165,3.32],[.45,1.85]],i=>n.line(Sn,t,i,e.acc,.032))},romb(n,t,e,i){let s=n.smooth(tA.concat([[.88,4.66]]),10),r=n.smooth([[.66,3.3],[.66,3.9],[.7,4.35],[.82,4.7]],10),o=n.smooth(eA,10),a=n.smooth([[.76,1.9],[.82,2.5],[.8,3.05],[.74,3.5],[.6,3.9]],10);for(let[A,l,c,f]of[[Gn,s,r,.105],[Sn,o,a,.115]])An(l.concat(c.slice().reverse()),h=>{i.save(),i.beginPath(),h.forEach((p,x)=>x?i.lineTo(A.x(p[0],t),A.y(p[1])):i.moveTo(A.x(p[0],t),A.y(p[1]))),i.closePath(),i.clip(),i.fillStyle=e.tone,i.fillRect(t?vn/2:0,0,vn/2,vn);let d=h[0][0]<0?-1:1;for(let p=1.85,x=0;p<5;p+=f,x++)for(let g=.5;g<1.35;g+=f*2){let m=d*(g+(x%2?f:0));n.fill(A,t,[[m-f*.8,p],[m,p+f*.8],[m+f*.8,p],[m,p-f*.8]],x%4===1?e.acc:e.sec)}i.restore(),n.line(A,t,d<0?Fm(c):c,e.sec,.028)})}},id={};function Um(n,t,e,i){let s=t.key+(e||"");if(id[s])return id[s];let r=document.createElement("canvas");r.width=r.height=vn;let o=r.getContext("2d"),a=Zf(o);o.fillStyle=t.base,o.fillRect(0,0,vn,vn);for(let l of[!1,!0]){let c=l?"b":"f";a.clip(l,!0,()=>0),o.save(),o.beginPath(),o.rect(l?vn/2:0,0,vn/2,vn),o.clip(),(Lm[t.tpl]||Lm.panel)(a,l,t,o),o.restore(),a.clip(l,!0,()=>{for(let[f,h]of[[t.acc,.175],[t.light?t.main:t.sec,.125]])for(let d of["neckL","neckR","armL","armR"])a.line(Gn,l,n.j[c][d],f,h,"round")}),a.clip(l,!1,()=>{for(let h of["L","R"])a.line(Sn,l,n.s[c]["hem"+h],t.acc,.2),a.line(Sn,l,n.s[c]["hem"+h],t.light?t.main:t.sec,.14);let f=(h,d,p)=>a.fill(Sn,l,[[-1.2,h],[1.2,h],[1.2,d],[-1.2,d]],p);f(3.7,3.95,t.light?t.main:t.tone),f(3.755,3.79,t.light?on:t.sec)})}e&&Ad(o,e.toUpperCase(),Gn.x(0,!1),Gn.y(4.735),60,244,t.text),i&&Ad(o,i,Sn.x(-.46,!1),Sn.y(2.36),42,88,t.text);let A=new hi(r);return A.colorSpace=Ln,A.anisotropy=8,id[s]=A}var al=512,Al=320,Xo={num:[[0,4.355,.44,.31],[286,120,226,159]],back:[[0,4.42,.6,.42],[0,120,286,200]],name:[[0,5.03,.505,.13],[0,0,466,120]]};function zm(n,t,e){let i=document.createElement("canvas");i.width=al,i.height=Al;let s=i.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,al,Al);let r=(A,l,c)=>{let f=document.createElement("canvas");f.width=A[2],f.height=A[3];let h=f.getContext("2d");if(h.strokeStyle=h.fillStyle="#0f0",l(h,A[2],A[3]),s.save(),s.beginPath(),s.rect(A[0],A[1],A[2],A[3]),s.clip(),c)for(let d=0;d<16;d++)s.drawImage(f,A[0]+Math.cos(d*Math.PI/8)*c,A[1]+Math.sin(d*Math.PI/8)*c);h.globalCompositeOperation="source-in",h.fillStyle="#f00",h.fillRect(0,0,A[2],A[3]),s.drawImage(f,A[0],A[1]),s.restore()},o=n==null?"":String(n).replace(/\D/g,"");o&&(r(Xo.num[1],(A,l,c)=>Bm(A,o,l/2,c/2,c*.84,l*.9,e),5),r(Xo.back[1],(A,l,c)=>Bm(A,o,l/2,c/2,c*.88,l*.9,e),7)),t&&r(Xo.name[1],(A,l,c)=>Ad(A,String(t).toUpperCase(),l/2,c*.53,c*.98,l-12,"#0f0"),0);let a=new hi(i);return a.colorSpace=ps,a.anisotropy=8,a}function Om(n,t){let e=n.getImageData(0,0,t,t),i=e.data,s=new Float32Array(t*t);for(let o=0;o<t*t;o++)s[o]=i[o*4]/255;let r=new Float32Array(t*t);for(let o=1;o<t-1;o++)for(let a=o*t+1;a<o*t+t-1;a++)r[a]=(s[a]*4+(s[a-1]+s[a+1]+s[a-t]+s[a+t])*2+s[a-t-1]+s[a-t+1]+s[a+t-1]+s[a+t+1])/16;for(let o=0;o<t;o++)for(let a=o*t,A=a+t;a<A;a++){let l=a%t,c=l?r[a-1]:r[a],f=l<t-1?r[a+1]:r[a],h=o?r[a-t]:r[a],d=o<t-1?r[a+t]:r[a];i[a*4]=128+Math.max(-1,Math.min(1,(f-c)*4))*127,i[a*4+1]=128+Math.max(-1,Math.min(1,(h-d)*4))*127,i[a*4+2]=Math.min(255,255*(.5+r[a])),i[a*4+3]=255}n.putImageData(e,0,0)}var sd=null;function km(n){if(sd)return sd;let t=document.createElement("canvas");t.width=t.height=vn;let e=t.getContext("2d",{willReadFrequently:!0}),i=Zf(e);e.fillStyle="#808080",e.fillRect(0,0,vn,vn);for(let r of[!1,!0]){let o=r?"b":"f";i.clip(r,!0,()=>{for(let a of["L","R"])i.line(Gn,r,n.j[o]["side"+a],"#6a6a6a",.028);for(let[a,A]of[["#5e5e5e",.155],["#b4b4b4",.13],["#a2a2a2",.05]])for(let l of["neckL","neckR","armL","armR"])i.line(Gn,r,n.j[o][l],a,A,"round")}),i.clip(r,!1,()=>{for(let f of["L","R"])i.line(Sn,r,n.s[o]["out"+f],"#6a6a6a",.03),i.line(Sn,r,n.s[o]["hem"+f],"#5c5c5c",.155),i.line(Sn,r,n.s[o]["hem"+f],"#949494",.14),i.line(Sn,r,n.s[o]["hem"+f],"#707070",.09),i.line(Sn,r,n.s[o]["hem"+f],"#909090",.075);let a=Sn.y(3.93),A=Sn.y(3.705);e.fillStyle="#4e4e4e",e.fillRect(r?vn/2:0,A,vn/2,3);let l=r?vn/2:0,c=0;for(;l<(r?vn:vn/2);){let f=4+c*7919%5;e.fillStyle=c%2?"#8f8f8f":"#7a7a7a",e.fillRect(l,a,f,A-a),l+=f,c++}})}Om(e,vn);let s=new hi(t);return s.colorSpace=ps,s.anisotropy=4,sd=s}var ld={f:5.6,b:5.54},Hm={f:[[.3,5.6],[.255,5.4],[.12,5.21],[0,5.1]],b:[[.3,5.54],[.17,5.465],[0,5.44]]},Vm=[[.93,3.3],[.97,3.9],[.985,4.5]],uw=n=>[[.985,4.5],[.86,4.58],[.775,4.78],[.765,5.05],[.8,ld[n]-.2]],Gm=[[.88,.34],[.97,1.2],[1.06,1.75],[1.2,2.35],[1.17,3],[.95,3.5],[.72,3.86]],Xm=n=>({J:{x:(t,e)=>(e?.75-t/.985*.24:.25+t/.985*.24)*n,y:t=>(1-(.47+(t-3.45)/2.15*.335))*n,w:.2*n},A:{x:(t,e)=>(e?.375+t/.72*.115:.125-t/.72*.115)*n,y:t=>(1-(.815+(t+.44)/.94*.18))*n,w:.175*n},T:{x:(t,e)=>(e?.75-t/1.22*.24:.25+t/1.22*.24)*n,y:t=>(1-(.005+(t-.34)/3.52*.455))*n,w:.16*n}}),rd=null,od=null,Jf=(n,t,e,i,s,r)=>{n.save(),n.beginPath(),n.rect(t?s/2:0,(1-i)*s,s/2,(i-e)*s),n.clip(),r(),n.restore()};function Wm(){if(rd)return rd;let n=1024,t=document.createElement("canvas");t.width=t.height=n;let e=t.getContext("2d"),i=Zf(e),{J:s,A:r,T:o}=Xm(n),a="#969ba2",A="#1a1b1f",l="#15161a";e.fillStyle=a,e.fillRect(0,0,n,n),e.fillStyle=l,e.fillRect(0,n*(1-.4645),n,n);for(let f of[!1,!0]){let h=f?"b":"f";Jf(e,f,.4645,.81,n,()=>{let d=i.smooth(Vm.concat([[.93,4.56]]),10),p=i.smooth([[.8,3.3],[.79,3.9],[.8,4.3],[.9,4.56]],10);An(d.concat(p.slice().reverse()),x=>i.fill(s,f,x,A)),An(i.smooth(Hm[h],10),x=>i.line(s,f,x,A,.15,"round"))}),Jf(e,f,0,.4645,n,()=>{An(i.smooth(Gm,10),d=>i.line(o,f,d,"#24262b",.09)),i.fill(o,f,[[-1.3,3.715],[1.3,3.715],[1.3,3.9],[-1.3,3.9]],"#0b0b0d"),f||(i.fill(o,f,[[-.075,3.735],[.075,3.735],[.075,3.845],[-.075,3.845]],"#8f9296"),i.fill(o,f,[[-.048,3.757],[.048,3.757],[.048,3.823],[-.048,3.823]],"#0b0b0d"))})}for(let f of[!0,!1])e.save(),e.beginPath(),e.rect(f?n/4:0,0,n/4,n*.19),e.clip(),i.fill(r,f,[[-.8,-.6],[.8,-.6],[.8,-.372],[-.8,-.372]],A),e.restore();let c=new hi(t);return c.colorSpace=Ln,c.anisotropy=8,rd=c}function Qm(){if(od)return od;let n=1024,t=document.createElement("canvas");t.width=t.height=n;let e=t.getContext("2d",{willReadFrequently:!0}),i=Zf(e),{J:s,A:r,T:o}=Xm(n);e.fillStyle="#808080",e.fillRect(0,0,n,n);for(let A of[!1,!0]){let l=A?"b":"f";Jf(e,A,.4645,.81,n,()=>{An(i.smooth(Vm,10),c=>i.line(s,A,c,"#686868",.03)),An(i.smooth(uw(l),10),c=>i.line(s,A,c,"#686868",.045)),An([[.8,ld[l]-.2],[.3,ld[l]]],c=>i.line(s,A,c,"#686868",.035));for(let[c,f]of[["#5e5e5e",.18],["#b0b0b0",.15],["#a0a0a0",.05]])An(i.smooth(Hm[l],10),h=>i.line(s,A,h,c,f,"round"))}),Jf(e,A,0,.4645,n,()=>{An(i.smooth(Gm,10),c=>i.line(o,A,c,"#666666",.03)),An(A?[[.42,3.5],[.45,2.4],[.5,.34]]:[[.46,3.6],[.5,2.4],[.505,.34]],c=>i.line(o,A,c,"#8c8c8c",.02)),An(A?[[.22,3.42],[.66,3.4]]:[[.58,3.7],[.98,3.26]],c=>i.line(o,A,c,"#5a5a5a",.03)),A||i.line(o,A,[[0,3.7],[0,3.05]],"#666666",.028),i.line(o,A,[[-1.3,3.715],[1.3,3.715]],"#4c4c4c",.035),i.fill(o,A,[[-1.3,3.735],[1.3,3.735],[1.3,3.9],[-1.3,3.9]],"#a4a4a4"),A||i.fill(o,A,[[-.085,3.725],[.085,3.725],[.085,3.855],[-.085,3.855]],"#d8d8d8"),i.line(o,A,[[-1.3,.45],[1.3,.45]],"#6c6c6c",.025)})}for(let A of[!0,!1])e.save(),e.beginPath(),e.rect(A?n/4:0,0,n/4,n*.19),e.clip(),i.line(r,A,[[-.8,-.372],[.8,-.372]],"#5c5c5c",.03),i.fill(r,A,[[-.8,-.6],[.8,-.6],[.8,-.385],[-.8,-.385]],"#989898"),e.restore();Om(e,n);let a=new hi(t);return a.colorSpace=ps,a.anisotropy=4,od=a}var cd=(n,t,e)=>new E(n,t,e).normalize(),lr={rd1:{value:cd(-.62,.42,-.62)},rd2:{value:cd(.78,.12,-.58)},rd3:{value:cd(.42,.42,.8)},rc1:{value:new le(0,0,0)},rc2:{value:new le(0,0,0)},rc3:{value:new le(0,0,0)}},Ym=`uniform vec3 rd1, rd2, rd3, rc1, rc2, rc3;
`,Jm=(n,t)=>` { vec3 nV = normalize(normal), vV = normalize(vViewPosition); float ed_ = pow(1.0 - clamp(dot(nV, vV), 0.0, 1.0), 2.0);
  vec3 rg_ = (rc1 * smoothstep(-0.05, 0.80, dot(nV, rd1)) + rc2 * smoothstep(-0.05, 0.80, dot(nV, rd2))) * ed_;
  totalEmissiveRadiance += ((diffuseColor.rgb * 0.85 + 0.045) * rg_ + diffuseColor.rgb * rc3 * (0.30 + 0.70 * max(dot(nV, rd3), 0.0))) * ${n||"1.0"};
  float gs_ = 1.0 - clamp(roughnessFactor, 0.0, 1.0), pw_ = exp2(1.6 + 6.4 * gs_); vec3 sp_ = rc1 * pow(max(dot(nV, normalize(rd1 + vV)), 0.0), pw_) + rc2 * pow(max(dot(nV, normalize(rd2 + vV)), 0.0), pw_) + rc3 * 1.6 * pow(max(dot(nV, normalize(rd3 + vV)), 0.0), pw_);
  totalEmissiveRadiance += sp_ * (0.02 + 0.55 * gs_ * gs_) * ${t||"0.6"} * ${n||"1.0"}; }`,dw=new le("#dbe6ff"),qm=new le("#fff1e2"),ll=new le;function Zm(n,t){lr.rc1.value.copy(dw).multiplyScalar(.4+1.1*n),ll.set(t||"#ffffff").lerp(qm,.45);let e=Math.max(ll.r,ll.g,ll.b,.05);lr.rc2.value.copy(ll).multiplyScalar((.22+.68*n)/e),lr.rc3.value.copy(qm).multiplyScalar(.1+.26*n)}var Kf=n=>Math.max(0,Math.min(1,n)),Km=n=>(n=Kf(n),n*n*(3-2*n)),cl=1024;function ud(n){if(n.dtex)return n.dtex;let t=n.n,e=Math.ceil(t*8/cl),i=new Float32Array(cl*e*4),s=new Int32Array(t),r=0;for(let[A,l]of n.half){for(let c=0;c<A;c++)s[r+c]=r+c;for(let c=0;c<l;c++)s[r+A+c]=r+A+l+c,s[r+A+l+c]=r+A+c;r+=A+2*l}let o=(A,l,c,f,h,d)=>{let p=(A*8+l)*4;i[p]=c[f*3]*h*d,i[p+1]=c[f*3+1]*h,i[p+2]=c[f*3+2]*h};for(let A=0;A<t&&n.dp.A;A++){let l=s[A];o(A,0,n.dp.A,A,n.ds[0]/127,1),o(A,1,n.dq.A,A,2/127,1),o(A,2,n.dp.A,l,n.ds[0]/127,-1),o(A,3,n.dq.A,l,2/127,-1),n.dp.B&&(o(A,4,n.dp.B,A,n.ds[1]/127,1),o(A,5,n.dq.B,A,2/127,1)),n.dp.C&&(o(A,6,n.dp.C,A,n.ds[2]/127,1),o(A,7,n.dq.C,A,2/127,1))}let a=new tr(i,cl,e,Fi,_i);return a.minFilter=a.magFilter=Nn,a.generateMipmaps=!1,a.needsUpdate=!0,n.dtex=a}var fd=new Map,hd=(n,t,e,i)=>{let s=new tr(new Uint8Array([n,t,e,i]),1,1,Fi,Ei);return s.needsUpdate=!0,s};function fl(n){if(fd.has(n))return fd.get(n);let t={a:{value:hd(128,128,128,128)},b:{value:hd(128,128,128,128)},c:{value:hd(255,255,255,255)},ready:null};return fd.set(n,t),n&&(t.ready=new Promise(e=>{let i=new Image;i.onload=()=>{let s=i.width,r=i.height,o=r/3,a=Math.round(s/o),A=document.createElement("canvas");A.width=s,A.height=r;let l=A.getContext("2d",{willReadFrequently:!0});l.drawImage(i,0,0);let c=l.getImageData(0,0,s,r).data,f=(d,p,x,g)=>c[((p*o+(o-1-g))*s+(d<a?d:0)*o+x)*4],h=d=>{let p=new Uint8Array(o*o*4);for(let g=0;g<o;g++)for(let m=0;m<o;m++)d(p,(g*o+m)*4,m,g);let x=new tr(p,o,o,Fi,Ei);return x.magFilter=ei,x.minFilter=Tr,x.generateMipmaps=!0,x.anisotropy=4,x.needsUpdate=!0,x};t.a.value=h((d,p,x,g)=>{d[p]=f(0,0,x,g),d[p+1]=f(0,1,x,g),d[p+2]=f(1,0,x,g),d[p+3]=f(1,1,x,g)}),t.b.value=h((d,p,x,g)=>{d[p]=f(2,0,x,g),d[p+1]=f(2,1,x,g),d[p+2]=f(3,0,x,g),d[p+3]=f(3,1,x,g)}),t.c.value=h((d,p,x,g)=>{d[p]=f(0,2,x,g),d[p+1]=f(1,2,x,g),d[p+2]=f(2,2,x,g),d[p+3]=f(3,2,x,g)}),e(!0)},i.onerror=()=>e(!1),i.src=n})),t}var eg=`attribute vec3 aux; // luz (stopy), swoboda ruchu, numer wierzcho\u0142ka
uniform highp sampler2D dTex; uniform vec4 pw; uniform vec3 lagL, lagR; uniform vec4 flu; uniform float fat;
vec3 dlt(int s){ int k = int(aux.z + 0.5) * 8 + s; return texelFetch(dTex, ivec2(k % ${cl}, k / ${cl}), 0).xyz; }
vec3 sway(vec3 p, vec3 n, vec3 e){ // bezw\u0142adno\u015B\u0107: tkanina zostaje za udem, ale nie wchodzi w nog\u0119 g\u0142\u0119biej ni\u017C luz w tej pozie (e: poprawka pozy)
 float l = smoothstep(-0.14, 0.14, p.x), m = aux.y; vec3 d = mix(vec3(min(lagR.x, 0.10), lagR.yz), vec3(max(lagL.x, -0.10), lagL.yz), l) * m; /* do \u015Brodka mniej: obok jest druga noga */
 float w = flu.x * m; if (w > 0.0) d += n * w * (sin(p.y * 7.0 + flu.y + 2.4 * atan(p.x, p.z)) + 0.6 * sin(p.y * 12.0 - flu.y * 1.7 + p.x * 9.0));
 return d - n * min(0.0, dot(d, n) + 0.85 * max(0.0, aux.x + min(0.02, dot(e, n)))); }
// udo w pozie wi\u0105zania (przekr\xF3j prawie okr\u0105g\u0142y, zmierzony na modelu, model/udo.py): nogawka zostaje na zewn\u0105trz tak\u017Ce mi\u0119dzy pozami z symulacji i przy szerokim wykroku
vec3 thigh(vec3 p){ float s = position.x < 0.0 ? -1.0 : 1.0; vec3 q = vec3(p.x * s, p.yz) - vec3(0.3300, 3.2400, 0.0000); float t = dot(q, vec3(0.0638, -0.6403, 0.0469)); if (t < 0.1 || t > 1.25) return p;
 vec2 c = vec2(dot(q, vec3(0.9951, 0.0987, -0.0072)) - (-0.1452 + t * (0.5460 + t * ((-1.0334) + t * 0.6129))), dot(q, vec3(0.0000, 0.0731, 0.9973)) - (0.1529 + t * ((-0.1560) + t * (0.3077 + t * (-0.3383))))), r = vec2((0.1430 + t * (1.0576 + t * ((-1.8876) + t * 0.8874))), (0.0541 + t * (1.6246 + t * ((-2.8298) + t * 1.4019)))) * flu.z + 0.012; float e = length(c / r); if (e >= 1.0) return p;
 c *= (1.0 / max(e, 0.2) - 1.0) * smoothstep(0.14, 0.34, t); vec3 d = vec3(0.9951, 0.0987, -0.0072) * c.x + vec3(0.0000, 0.0731, 0.9973) * c.y; return p + vec3(d.x * s, d.yz); }`,ng="float kq_ = smoothstep(2.50, 2.05, position.y); vec2 pq_ = mix(pw.xy, pw.zw, kq_); ",ig=(n,t)=>"{ "+(n===1?"vec3 e_ = vec3(0.0);":n?ng+"vec3 e_ = pq_.x * dlt(0) + pq_.y * dlt(2);":"vec3 e_ = pw.x * dlt(0) + pw.y * dlt(2) + pw.z * dlt(4) + pw.w * dlt(6) + normalize(normal) * fat * aux.y * min(1.0, pw.x + pw.y + pw.z);")+" transformed += e_ + sway(position, normalize(normal), e_); "+(t?"transformed = thigh(transformed); ":"")+"}",pw=n=>n===1?"":n?`
{ `+ng+"objectNormal = normalize(objectNormal + pq_.x * dlt(1) + pq_.y * dlt(3)); }":`
objectNormal = normalize(objectNormal + pw.x * dlt(1) + pw.y * dlt(3) + pw.z * dlt(5) + pw.w * dlt(7));`,mw=`uniform sampler2D fA, fB, fC, rel, ov; uniform vec4 pw; uniform vec3 cF, cE; uniform float swt, sds; uniform vec2 par; vec3 gG = vec3(0.0, 0.0, 1.0);
vec4 plt(vec2 u, vec2 dx, vec2 dy){ // numer i nazwisko: maska z ma\u0142ej mapy zawodnika
 bool b = u.x > 0.5; vec4 c = b ? (u.y > YN ? R2 : R1) : R0, a = b ? (u.y > YN ? A2 : A1) : A0; vec2 q = (u - c.xy) / c.zw;
 if (max(abs(q.x), abs(q.y)) > 1.0) return vec4(0.0); vec2 k = 0.5 / c.zw * a.zw; return textureGrad(ov, a.xy + (q * 0.5 + 0.5) * a.zw, dx * k, dy * k); }
`,gw=je.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","{ float n_ = mix(dot(gG, directLight.direction), dot(geometryNormal, directLight.direction), 0.62), w_ = pow(saturate((n_ + 0.28) / 1.28), 1.3); reflectedLight.directDiffuse += w_ * directLight.color * diffuseBRDF * (1.0 - F); }"),xw=je.lights_fragment_begin.replace(/(directLight\.color \*= \( directLight\.visible && receiveShadow \) \? )(getShadow\( spotShadowMap[^;]*?\))( : 1\.0;)/,"$1mix(1.0, $2, smoothstep(0.0, 0.34, dot(gG, directLight.direction)))$3");function vw(){let n=(s,r)=>r?.75-s*.24:.25+s*.24,t=s=>.42+(s-3.3)/2.32*.575,e=s=>s.toFixed(5),i="";return[["num",!1],["back",!0],["name",!0]].forEach(([s,r],o)=>{let[[a,A,l,c],[f,h,d,p]]=Xo[s];i+="const vec4 R"+o+" = vec4("+[n(a,r),t(A),l*.24,c/2.32*.575].map(e).join(",")+"), A"+o+" = vec4("+[f/al,1-(h+p)/Al,d/al,p/Al].map(e).join(",")+`);
`}),[i,e(t(Xo.name[0][1]-Xo.name[0][3]))]}function dd(n,t,e,i,s){let r=new cn({roughness:.8,metalness:0,side:Vn,map:n.kit});r.userData={u:n};let[o,a]=vw(),A=o+mw.replace(/YN/g,a);return r.onBeforeCompile=function(l){Object.assign(l.uniforms,lr);let c=this.userData.u;for(let f of["dTex","pw","lagL","lagR","flu","fat","fA","fB","fC","rel","ov","cF","cE","swt","sds","par"])l.uniforms[f]=c[f];l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
`+eg).replace("#include <beginnormal_vertex>","#include <beginnormal_vertex>"+pw(s)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+ig(s,!t&&!s)),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+e+A).replace("#include <map_fragment>",`#include <map_fragment>
vec2 uv_ = vMapUv, um_ = vec2((uv_.x < 0.5 ? 0.5 : 1.5) - uv_.x, uv_.y), dx_ = dFdx(uv_), dy_ = dFdy(uv_); ${s===1?"vec4 p_ = vec4(0.0);":s?"vec4 p_ = clamp(vec4(mix(pw.xy, pw.zw, smoothstep(2.50, 2.05, 0.34 + (uv_.y - 0.005) / 0.455 * 3.52)), 0.0, 0.0), 0.0, 1.0);":"vec4 p_ = clamp(pw, 0.0, 1.0);"} float ps_ = p_.x + p_.y + p_.z + p_.w; if (ps_ > 1.0) { p_ /= ps_; ps_ = 1.0; }
vec4 fa_ = texture2D(fA, uv_), fb_ = texture2D(fB, uv_), fc_ = texture2D(fC, uv_), fm_ = texture2D(fA, um_); vec4 pa_ = p_ * p_ * p_; float ao_ = (1.0 - pa_.x - pa_.y - pa_.z - pa_.w) * fc_.x + pa_.x * fc_.y + pa_.y * texture2D(fC, um_).y + pa_.z * fc_.z + pa_.w * fc_.w; // g\u0142\u0119bokie zgi\u0119cie zamyka si\u0119 dopiero przy pe\u0142nej pozie
vec2 nf_ = ((1.0 - ps_) * fa_.xy + p_.x * fa_.zw + p_.z * fb_.xy + p_.w * fb_.zw - (1.0 - p_.y) * 0.50196) * 2.008 + p_.y * (fm_.zw - 0.50196) * 2.008 * vec2(-1.0, 1.0);
vec4 rl_ = texture2D(rel, uv_); float tx_ = max(length(dx_), length(dy_)) * 1024.0, dt_ = 1.0 / (1.0 + tx_ * tx_ * 0.35);
vec2 rn_ = (rl_.xy - 0.50196) * 2.0 * min(1.0, dt_ * 1.4); vec4 pl_ = vec4(0.0);
${t&&!s?"if (par.x > 0.5) { pl_ = plt(uv_, dx_, dy_); float e_ = clamp(pl_.x + pl_.y, 0.0, 1.0); diffuseColor.rgb = mix(diffuseColor.rgb, mix(cE, cF, clamp(pl_.x / max(e_, 0.001), 0.0, 1.0)), smoothstep(0.25, 0.75, e_)); }":""}
${s?"float wet_ = 0.0;":`{ // drobna siateczka dzianiny, widoczna tylko z bliska
 vec2 g_ = uv_ * vec2(1024.0, 1024.0) * 0.36; g_.x += 0.5 * mod(floor(g_.y), 2.0); vec2 c_ = fract(g_) - 0.5; float px_ = tx_ * 0.36, k_ = (1.0 - smoothstep(0.22, 0.6, px_)) * (1.0 - 0.75 * clamp(pl_.x + pl_.y, 0.0, 1.0)); float h_ = smoothstep(0.34, 0.16, length(c_ * vec2(1.0, 1.25))); diffuseColor.rgb *= 1.0 - 0.17 * h_ * k_; rn_ += -c_ * 1.5 * h_ * k_; }
float wet_ = 0.0;
{ // pot na stroju (umowny, ro\u015Bnie z minutami): plama na klatce, plecach i w pasie o nieregularnym brzegu
 float X_ = (uv_.x < 0.5 ? uv_.x - 0.25 : 0.75 - uv_.x) / 0.24, Y_ = ${t?"3.3 + (uv_.y - 0.42) / 0.575 * 2.32":"1.93 + (uv_.y - 0.005) / 0.40 * 1.95"}; bool B_ = uv_.x > 0.5; vec3 q_ = vec3(X_ * 3.0 + sds, Y_ * 3.0, B_ ? 7.0 : 1.0); float n_ = vn3(q_) * 0.6 + vn3(q_ * 2.7) * 0.28 + vn3(q_ * 7.0) * 0.12;
 ${t?"float a_ = B_ ? max(exp(-X_ * X_ * 9.0) * smoothstep(3.4, 3.9, Y_) * smoothstep(5.5, 4.9, Y_), bel_((Y_ - 3.62) / 0.24)) : max(exp(-X_ * X_ * 7.0) * smoothstep(5.05, 4.75, Y_) * smoothstep(3.9, 4.6, Y_), bel_((Y_ - 3.58) / 0.20) * 0.9); a_ = max(a_, smoothstep(0.80, 0.98, abs(X_)) * smoothstep(3.9, 4.5, Y_));":"float a_ = bel_((Y_ - 3.86) / 0.26) * 0.9 + (B_ ? 0.45 * exp(-X_ * X_ * 14.0) * smoothstep(2.6, 3.2, Y_) : 0.0);"}
 wet_ = smoothstep(0.52, 0.70, a_ * (0.35 + 0.75 * swt) * 0.62 + n_ * 0.62) * smoothstep(0.35, 0.8, swt) * smoothstep(0.12, 0.4, a_); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * diffuseColor.rgb * 0.35 + diffuseColor.rgb * vec3(0.47, 0.455, 0.44), wet_ * 0.62); }`}
diffuseColor.rgb *= (0.86 + 0.28 * (rl_.z - 0.5)) * mix(${t?"0.45":"0.66"}, 1.05, smoothstep(0.12, 0.96, ao_));`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness, 0.62, wet_) - 0.12 * clamp(pl_.x + pl_.y, 0.0, 1.0);").replace("#include <lights_physical_pars_fragment>",gw).replace("#include <lights_fragment_begin>",xw).replace("#include <normal_fragment_maps>",`gG = normal; { vec3 q0_ = dFdx(-vViewPosition), q1_ = dFdy(-vViewPosition), N_ = normal * faceDirection, a_ = cross(q1_, N_), b_ = cross(N_, q0_), T_ = a_ * dx_.x + b_ * dy_.x, B_ = a_ * dx_.y + b_ * dy_.y; float d_ = max(dot(T_, T_), dot(B_, B_)), s_ = d_ == 0.0 ? 0.0 : inversesqrt(d_);
 vec2 n_ = nf_ * par.y + rn_ * 0.30; ${t?"vec2 gp_ = vec2(dFdx(pl_.x + pl_.y), dFdy(pl_.x + pl_.y)); n_ -= clamp(vec2(dot(gp_, vec2(dx_.x, dy_.x)), dot(gp_, vec2(dx_.y, dy_.y))) / max(dot(dx_, dx_) + dot(dy_, dy_), 1e-12) * 0.00035, -0.35, 0.35);":""}
 normal = normalize((T_ * s_ * n_.x + B_ * s_ * n_.y) + N_ * sqrt(max(0.15, 1.0 - dot(n_, n_)))) * faceDirection; }`).replace("#include <emissivemap_fragment>",i("0.30","ao_"))},r.customProgramCacheKey=()=>"ath2-tkanina-"+(t?"k":"s")+(s||""),r}function pd(n,t,e){let i=new Na({depthPacking:Mu,side:Vn});return i.userData={u:n},i.onBeforeCompile=function(s){let r=this.userData.u;for(let o of["dTex","pw","lagL","lagR","flu","fat"])s.uniforms[o]=r[o];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+eg).replace("#include <begin_vertex>",`#include <begin_vertex>
`+ig(t,e))},i.customProgramCacheKey=()=>"ath2-tkanina-cien"+(t||"")+(e?"n":""),i}var md=n=>({fat:{value:Math.max(0,n||0)*.055},pw:{value:new en},lagL:{value:new E},lagR:{value:new E},flu:{value:new en(0,0,1+(n||0)*(n<0?.083:.135),0)}}),cr=new E,Wo=new E,V3=new He,jm=new He,$m=new E,sg=new E(0,-1,0),nA=n=>(cr.copy(sg).applyQuaternion(n.quaternion),Math.atan2(cr.z,-cr.y)),tg=n=>(cr.copy(sg).applyQuaternion(n.quaternion),Math.acos(Math.max(-1,Math.min(1,-cr.y))));function iA(n,t,e,i,s,r,o,a,A,l){if(cr.set(0,e,0).applyMatrix4(t.matrixWorld),!s||!n.on||i>.2)n.on=!0,n.p=(n.p||new E).copy(cr),n.v=(n.v||new E).set(0,0,0),n.L=(n.L||new E).set(0,0,0),n.u=(n.u||new E).set(0,0,0),n.fresh=3;else if(i>1e-5){Wo.subVectors(cr,n.p).multiplyScalar(1/i),Wo.lengthSq()>3600&&Wo.copy(n.v),n.fresh>0&&(n.fresh--,n.v.copy(Wo));let c=Math.max(1,Math.ceil(i/.012)),f=i/c;$m.subVectors(Wo,n.v).multiplyScalar(1/i).clampLength(0,260);for(let d=0;d<c;d++)for(let p of["x","y","z"]){let x=-o*o*n.L[p]-2*a*o*n.u[p]-$m[p]-A*o*o*Wo[p];n.u[p]+=x*f,n.L[p]+=n.u[p]*f}let h=n.L.length();h>l&&(n.L.multiplyScalar(l/h),n.u.multiplyScalar(.6)),n.v.copy(Wo),n.p.copy(cr)}return t.getWorldQuaternion(jm).invert(),r.copy(n.L).applyQuaternion(jm).multiplyScalar(1/(t.matrixWorld.getMaxScaleOnAxis()||1)),r.y<0&&(r.y*=.25),n.v.length()}function gd(n,t,e,i){let s=n.cloth;if(!s)return;let r=n.legs.L.hp,o=n.legs.R.hp,a=(y,P)=>Kf(y/P);if(s.ref){let y=s.st||(s.st={l:{},r:{},t:{}}),P=M=>Math.max(0,Math.min(1.15,M));s.s.pw.value.set(P((nA(r)-.03)/.88),P((nA(o)-.03)/.88),P(-nA(n.legs.L.kn)/1.117),P(-nA(n.legs.R.kn)/1.117)),iA(y.l,r,-1.2,t,e,s.s.lagL.value,17,.3,.003,.22),iA(y.r,o,-1.2,t,e,s.s.lagR.value,17,.3,.003,.22),iA(y.t,n.spine,.5,t,e,s.j.lagL.value,22,.32,.003,.12),s.j.lagR.value.copy(s.j.lagL.value);return}let A=a(nA(r)-.1,1.26),l=a(nA(o)-.1,1.26),c=s.j,f=s.s;f.pw.value.set(A*(1-l),l*(1-A),A*l*1.14,0);let h=Km((tg(n.arms.L.sh)-.75)/1.95),d=Km((tg(n.arms.R.sh)-.75)/1.95),p=Kf(Math.asin(Math.max(-1,Math.min(1,cr.set(0,1,0).applyQuaternion(n.spine.quaternion).z)))/.56)*(1-.7*Math.max(h,d));c.pw.value.set(d*(1-h),h*(1-d),p,h*d);let x=s.st||(s.st={l:{},r:{},t:{}}),g=Math.max(iA(x.l,r,-1.2,t,e,f.lagL.value,19,.26,.0042,.34),iA(x.r,o,-1.2,t,e,f.lagR.value,19,.26,.0042,.34));iA(x.t,n.spine,.5,t,e,c.lagL.value,24,.32,.003,.16),c.lagR.value.copy(c.lagL.value);let m=Kf((g-4)/18);x.ph=(x.ph||0)+t*(7+13*m),f.flu.value.x=.026*m,f.flu.value.y=x.ph,c.flu.value.x=.01*m,c.flu.value.y=x.ph*1.2}function rg(n,t){let e=n.n,i=new Float32Array(e*3),s=new Int8Array(e*4),r=new Float32Array(e*3),o=n.va?null:new Int8Array(e*3),a=o||(t<0?n.va:n.vb),A=o||(t<0?n.na:n.nb),l=Math.abs(t);for(let f=0;f<e;f++){let h=n.nr[f*3]+A[f*3]*2*l,d=n.nr[f*3+1]+A[f*3+1]*2*l,p=n.nr[f*3+2]+A[f*3+2]*2*l;for(let g=0;g<3;g++)i[f*3+g]=(n.v[f*3+g]+a[f*3+g]*l)/4096;let x=Math.hypot(h,d,p)||1;s[f*4]=Math.round(h/x*127),s[f*4+1]=Math.round(d/x*127),s[f*4+2]=Math.round(p/x*127),r[f*3]=n.gl[f*2]/510,r[f*3+1]=n.gl[f*2+1]/255,r[f*3+2]=f}let c=new pn;c.setAttribute("position",new Fn(i,3)),c.setAttribute("normal",new Fn(s,4,!0)),c.setAttribute("aux",new Fn(r,3));for(let f in n.att)c.setAttribute(f,n.att[f]);return c.setIndex(n.idx),c}var og="vSkn = zi == 0 || zi == 9 ? 1.0 : zi == 1 ? 0.35 : 0.0;",ag=`
varying float vSkn; uniform float swt; uniform vec3 sdd; uniform vec4 skh; uniform vec3 skc; float gSkn = 0.0, gBmp = 0.0, gDrp = 0.0, gSok = 0.0; vec3 gDn = vec3(0.0, 0.0, 1.0), gN0 = vec3(0.0, 0.0, 1.0);
vec3 bumpN(vec3 P, vec3 N, float h, float fd) { // normalna z wysoko\u015Bci h (stopy) przez pochodne ekranowe
  vec3 sx = dFdx(P), sy = dFdy(P), R1 = cross(sy, N), R2 = cross(N, sx); float det = dot(sx, R1) * fd;
  vec3 g = sign(det) * (dFdx(h) * R1 + dFdy(h) * R2); return normalize(abs(det) * N - g);
}
float bead(vec3 p, float f, float den, float fw) { // kropla potu: najwy\u017Cej jedna w kom\xF3rce o boku 1/f stopy; wysoko\u015B\u0107 w stopach
  float fade = 1.0 - smoothstep(0.10, 0.24, fw * f); if (fade <= 0.0) return 0.0;
  vec3 g = p * f, c = floor(g); float h = hsh3(c + 1.7); if (h < den) return 0.0;
  vec3 o = c + 0.5 + (vec3(hsh3(c + 7.1), hsh3(c + 13.3), hsh3(c + 19.9)) - 0.5) * 0.42; float r = 0.12 + 0.17 * fract(h * 57.0), d = length(g - o) / r;
  return d < 1.0 ? (1.0 - d * d) * r / f * fade : 0.0;
}
`,Ag=`
if (vRest.y < 1.6) {
  float y_ = vRest.y, tp_ = skh.x, s_ = smoothstep(tp_ + 0.004, tp_ - 0.004, y_);
  if (s_ > 0.0) {
    float k_ = (y_ - 0.28) / 1.42, an_ = atan(abs(vRest.x) - mix(0.64, 0.483, k_), vRest.z - mix(0.054, 0.113, k_)), rb_ = smoothstep(tp_ - 0.165, tp_ - 0.155, y_), fd_ = 1.0 - smoothstep(0.0025, 0.007, sfw_);
    float ri_ = cos(an_ * 42.0) * fd_, wr_ = smoothstep(0.80, 0.62, y_), fo_ = sin(y_ * 72.0 + 7.0 * vn3(vRest * vec3(6.0, 2.5, 6.0)) + an_ * 0.7) * (1.0 - smoothstep(0.012, 0.03, sfw_));
    vec3 cs_ = pal[5] * (1.0 + 0.055 * ri_) * (1.0 + 0.09 * fo_ * wr_) * (1.0 + 0.04 * (vn3(vRest * 60.0) - 0.5));
    float st_ = max(smoothstep(0.0145, 0.0105, abs(y_ - (tp_ - 0.062))), smoothstep(0.0145, 0.0105, abs(y_ - (tp_ - 0.104)))); cs_ = mix(cs_, skc * (1.0 + 0.05 * ri_), st_ * skh.y); cs_ *= 1.0 - 0.16 * smoothstep(tp_ - 0.014, tp_ - 0.002, y_);
    diffuseColor.rgb = mix(diffuseColor.rgb, cs_, s_); rgh_ = mix(rgh_, 0.92, s_); gDrp *= 1.0 - s_; gSok = s_ * (ri_ * mix(0.0010, 0.0020, rb_) + fo_ * wr_ * 0.0042);
  } else diffuseColor.rgb *= 1.0 - 0.22 * smoothstep(tp_ + 0.035, tp_, y_);
}`,lg=`
vec3 sp_ = vRest; float sfw_ = max(length(dFdx(sp_)), length(dFdy(sp_)));
gSkn = vSkn * (sp_.y < 1.6 ? smoothstep(skh.x, skh.x + 0.014, sp_.y) : 1.0);
if (gSkn > 0.01) {
  vec3 p = sp_, q = vec3(abs(p.x), p.yz), c0 = diffuseColor.rgb, c = c0; float fw = sfw_;
  vec3 ps = p + sdd; float n1 = vn3(ps * 2.1), n2 = vn3(ps * 5.7), n3 = vn3(ps * 15.0), L_ = dot(c0, vec3(0.3, 0.6, 0.1)), lt = smoothstep(0.10, 0.42, L_);
  float R = 0.55, oil = 0.0, rd = 0.0, dk = 0.0; // R: jak bardzo poci si\u0119 miejsce, oil: po\u0142ysk, rd: cieplejszy odcie\u0144, dk: ciemniej
  if (p.y > HC.y - 0.62) {
    vec3 d_ = p - HC; float th = degrees(asin(clamp(d_.y / length(d_), -1.0, 1.0))), ph = degrees(abs(atan(d_.x, d_.z)));
    float fh = smoothstep(1.0, 9.0, th) * smoothstep(84.0, 62.0, ph), no = exp(-ph * ph / 90.0 - (th + 19.0) * (th + 19.0) / 90.0), ck = exp(-(ph - 37.0) * (ph - 37.0) / 260.0 - (th + 20.0) * (th + 20.0) / 150.0), nk = smoothstep(-52.0, -66.0, th);
    R = 0.62 + 0.36 * fh + 0.3 * no + 0.25 * nk; oil = 0.6 * fh + 0.9 * no + 0.3 * ck;
    rd = 0.75 * ck + 0.9 * no + 0.8 * smoothstep(80.0, 88.0, ph) * smoothstep(-32.0, -22.0, th) * smoothstep(16.0, 6.0, th);
    dk = 0.55 * exp(-(ph - 18.0) * (ph - 18.0) / 70.0 - (th + 8.0) * (th + 8.0) / 14.0) + 0.25 * nk;
  } else {
    float sh = smoothstep(0.50, 0.16, length(q - vec3(0.80, 5.12, 0.0))), ch = smoothstep(0.60, 0.28, q.x) * smoothstep(4.45, 4.95, p.y) * smoothstep(-0.05, 0.12, p.z), lg = smoothstep(3.0, 2.6, p.y);
    R = mix(mix(0.66, 0.95, max(sh * 0.85, ch)), mix(0.36, 0.56, smoothstep(1.2, 2.0, p.y)), lg); R = mix(R, 0.40, smoothstep(1.95, 2.08, q.x)); oil = 0.35 * sh + 0.3 * ch;
    float el = smoothstep(0.24, 0.07, length((q - vec3(1.487, 4.35, -0.13)) * vec3(1.0, 0.8, 1.0))), kn = smoothstep(0.30, 0.10, length((q - vec3(0.483, 1.72, 0.30)) * vec3(1.0, 0.75, 1.0)));
    dk = max(el, kn) * 0.9; rd = max(el, kn) * 0.6;
    vec3 a_ = q - vec3(1.487, 4.346, 0.012); float al = dot(a_, vec3(0.500, -0.480, 0.719)); // \u017Cy\u0142y wzd\u0142u\u017C przedramienia
    if (al > 0.05 && al < 1.0 && fw < 0.016) { vec3 rr = a_ - al * vec3(0.500, -0.480, 0.719); float an = atan(dot(rr, vec3(0.866, 0.277, -0.417)), dot(rr, vec3(0.0, 0.831, 0.556)));
      float w_ = an * 1.1 + 1.5 * vn3(vec3(al * 3.1, an * 0.7, p.x > 0.0 ? 3.0 : 41.0)) + 0.35 * vn3(vec3(al * 9.0, an * 2.0, 7.0)), v_ = smoothstep(0.075, 0.0, abs(fract(w_) - 0.5)) * smoothstep(0.42, 0.62, vn3(vec3(al * 2.6 + 3.0, an, p.x > 0.0 ? 1.0 : 9.0))) * smoothstep(0.05, 0.3, al) * smoothstep(1.0, 0.8, al);
      v_ *= 1.0 - smoothstep(0.008, 0.016, fw); gBmp += v_ * 0.0045; c = mix(c, c * mix(vec3(0.94, 0.95, 0.97), vec3(0.88, 0.94, 0.97), lt), v_ * 0.8); }
  }
  float mo = (n1 - 0.5) * 0.9 + (n2 - 0.5) * 0.8 + (n3 - 0.5) * 0.55; // nier\xF3wny koloryt
  c *= 1.0 + mo * mix(0.30, 0.13, lt);
  c *= mix(vec3(1.0), mix(vec3(1.10, 0.97, 0.90), vec3(1.02, 0.96, 0.94), lt), clamp((n2 * 0.6 + n1 * 0.4 - 0.42) * 2.6, 0.0, 1.0) * mix(1.0, 0.7, lt) + rd * mix(0.35, 0.9, lt)); // miejsca lepiej ukrwione
  c *= 1.0 - dk * mix(0.30, 0.14, lt);
  { vec3 g = ps * 6.0, k = floor(g); float h = hsh3(k + 3.7); if (h > 0.90 && fw < 0.02) { vec3 o = k + 0.5 + (vec3(hsh3(k + 5.1), hsh3(k + 11.7), hsh3(k + 23.9)) - 0.5) * 0.6; c *= 1.0 - 0.5 * smoothstep(0.085, 0.045, length(g - o)) * smoothstep(0.02, 0.01, fw); } } // pieprzyki
  float f1 = 1.0 - smoothstep(0.25, 0.7, fw * 120.0), f2 = 1.0 - smoothstep(0.25, 0.7, fw * 42.0), po = f1 > 0.0 ? vn3(p * 120.0) - 0.5 : 0.0, fi = f2 > 0.0 ? vn3(p * 42.0 + 4.0) - 0.5 : 0.0;
  c *= 1.0 + po * f1 * 0.12 + fi * f2 * 0.10; gBmp += po * f1 * 0.0011 + fi * f2 * 0.0020 + (n3 - 0.5) * 0.0030;
  // pot: mokre plamy, stru\u017Cki, krople
  float w0 = R * swt, wet = clamp((w0 + (n2 * 0.55 + n3 * 0.45 - 0.5) * 1.15 - 0.30) / 0.40, 0.0, 1.0) * smoothstep(0.02, 0.2, swt);
  float st = vn3(vec3(ps.x * 30.0, ps.y * 2.4 + n2 * 2.0, ps.z * 30.0)), rv = smoothstep(0.66, 0.78, st) * smoothstep(0.30, 0.75, wet) * (1.0 - smoothstep(0.012, 0.03, fw));
  float dn_ = smoothstep(0.72, 0.98, R), bd_ = wet > 0.25 ? max(bead(ps, 21.0, mix(0.93, 0.80, dn_), fw), max(bead(ps + 3.3, 34.0, mix(0.86, 0.66, dn_), fw), bead(ps + 8.1, 55.0, mix(0.74, 0.50, dn_), fw))) * smoothstep(0.25, 0.6, wet) : 0.0;
  gBmp += rv * 0.0012; gDrp = (rv * 0.0014 + bd_ * 0.62) * gSkn; float dr = clamp(rv + smoothstep(0.0, 0.0008, bd_), 0.0, 1.0);
  c = mix(c, c * mix(vec3(0.86, 0.84, 0.82), vec3(0.955, 0.94, 0.925), lt), wet * 0.8);
  float r1 = rgh_ + 0.05 + (n3 - 0.5) * 0.22 + (n2 - 0.5) * 0.12 - 0.12 * oil; r1 = mix(r1, 0.27 + 0.10 * (n3 - 0.5), wet * 0.85); r1 = mix(r1, 0.10, dr * 0.85);
  diffuseColor.rgb = mix(c0, c, gSkn); rgh_ = mix(rgh_, clamp(r1, 0.09, 0.75), gSkn); gBmp *= gSkn;
}
`,cg=`#include <normal_fragment_maps>
gN0 = normal; if (gSkn > 0.01) { gDn = bumpN(-vViewPosition, normal, gBmp, faceDirection); normal = gDrp > 0.0 || sfw_ < 0.02 ? bumpN(-vViewPosition, normal, gBmp + gDrp, faceDirection) : gDn; } else gDn = normal; if (gSok != 0.0) { normal = bumpN(-vViewPosition, normal, gSok, faceDirection); gDn = normal; }`,fg=je.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","{ float nb_ = saturate(dot(gDn, directLight.direction)), ns_ = dot(gN0, directLight.direction); vec3 w_ = gSkn * vec3(0.20, 0.085, 0.05), ex_ = max(vec3(0.0), (vec3(ns_) + w_) / (1.0 + w_) - vec3(max(ns_, 0.0))); vec3 wr_ = (vec3(nb_) + ex_) * (1.0 - 0.25 * w_); wr_ *= 1.0 + 0.9 * max(0.0, dot(gDn - geometryNormal, directLight.direction)); reflectedLight.directDiffuse += wr_ * directLight.color * diffuseBRDF * (1.0 - F); }");var hg=[["#f4f4f2","#d9dadc","#f6f6f4","T","#f4f4f2",0],["#17171a","#2c2d32","#f3f3f1","T","#17171a",2],["#f4f4f2","T","#f6f6f4","#dfe1e4","#f4f4f2",1],["#1a1a1d","S","#1c1c20","S","#e9e9e7",3],["T","#f2f2f0","#f5f5f3","T","#f2f2f0",0],["#eceae4","#b9b2a4","#f3f0e8","#a87b4f","#eceae4",2],["T","T","#f4f4f2","S","#f2f2f0",4],["#8f959c","#5f656d","#f0f0ee","#2a2c31","#d7dade",1],["#f4f4f2","S","#f6f6f4","T","#f4f4f2",3],["#c8102e","#8d0b20","#f4f4f2","#c8102e","#f1f1ef",0],["#1d428a","#12295a","#f3f3f1","#ffc72c","#f1f1ef",2],["#141416","#141416","#141416","#3a3b40","#2a2b30",4],["#f2f2f0","#17171a","#f5f5f3","#17171a","#f2f2f0",1],["#37b5a5","#1d7f86","#f4f4f2","#e8487a","#f1f1ef",4],["#e9772e","#b4531a","#f3f3f1","#1b1b1f","#f1f1ef",3],["#f4f4f2","#e6e7ea","#eef0f2","S","#f4f4f2",5]];function ug(n,t){let e=2166136261;for(let o of"but3"+n)e^=o.charCodeAt(0),e=Math.imul(e,16777619);e=(e^e>>>15)>>>0;let i=hg[e%hg.length],s=t?t.light?t.main:t.base:"#1d428a",r=t?t.sec:"#c8102e";return i.map(o=>o==="T"?s:o==="S"?r:o)}var dg=["#121214","#1c1d20","#17171a","#0e0e10","#1a1b1e",5];function pg(n,t,e){let i=new cn({roughness:.6,metalness:0,side:Vn});return i.userData={c:n.slice(0,5).map(s=>new le(s)),p:n[5]},i.onBeforeCompile=function(s){Object.assign(s.uniforms,lr),s.uniforms.sc={value:this.userData.c},s.uniforms.sp={value:this.userData.p},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float zone; attribute vec2 suv; varying vec2 vS; varying float vZ; varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS = vec2(suv.x * 2.0 - 1.0, suv.y * 1.2); vZ = zone; vRest = position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vS; varying float vZ; varying vec3 vRest; uniform vec3 sc[5]; uniform float sp;
`+t).replace("#include <color_fragment>",`#include <color_fragment>
float z_ = floor(vZ + 0.5), su = abs(vS.x), v_ = vS.y, rg_ = 0.6, ao_ = 1.0; vec2 bn_ = vec2(0.0); vec3 cb = sc[0]; float fw_ = max(fwidth(su), 0.0008), fv_ = max(fwidth(v_), 0.0008);
if (z_ < 0.5) { // cholewka
 float d_; if (sp < 0.5) d_ = max(su - (0.745 + 0.09 * v_), (0.185 - 0.06 * v_) - su); else if (sp < 1.5) d_ = 0.125 - 0.05 * v_ - abs(su - (0.50 - 0.13 * v_)); else if (sp < 2.5) d_ = 0.30 + 0.09 * sin(su * 8.0 + 0.6) + 0.30 * smoothstep(0.22, 0.10, su) + 0.34 * smoothstep(0.80, 0.93, su) - v_; else if (sp < 3.5) d_ = su - (0.38 + 0.30 * v_); else if (sp < 4.5) { float n_ = vn3(vRest * vec3(9.0, 11.0, 6.0)) * 7.0; d_ = 0.10 - abs(fract(n_) - 0.5); } else d_ = -1.0;
 float w_ = fwidth(d_) * 0.75 + 0.0006, p_ = smoothstep(-w_, w_, d_), sm_ = sp > 3.5 ? 0.0 : (1.0 - smoothstep(0.004, 0.012 + w_, abs(d_))); cb = mix(sc[0], sc[1], p_ * (sp > 3.5 ? 0.75 : 1.0));
 float st_ = sp > 3.5 ? 0.0 : (1.0 - smoothstep(0.003, 0.006 + w_, abs(abs(d_) - 0.022))) * step(0.5, fract((su + v_ * 0.6) * 55.0)) * (1.0 - smoothstep(0.004, 0.012, max(fw_, fv_))); cb *= 1.0 - 0.28 * sm_ - 0.16 * st_;
 { float ey_ = max(max(0.80 - 0.10 * smoothstep(0.30, 0.52, su) - v_, 0.255 - su), su - 0.60), we_ = fwidth(ey_) * 0.75 + 0.0006, e_ = smoothstep(we_, -we_, ey_); cb = mix(cb, mix(sc[1], sc[0], 0.25), e_ * 0.85); cb *= 1.0 - 0.26 * (1.0 - smoothstep(0.003, 0.010 + we_, abs(ey_))); p_ = max(p_, e_); // wzmocnienie przy sznur\xF3wkach
  float tb_ = max(max(0.955 - su, 0.34 - v_), v_ - 0.80), wt_ = fwidth(tb_) * 0.75 + 0.0006; cb = mix(cb, sc[3], smoothstep(wt_, -wt_, tb_)); } // pasek na pi\u0119cie
 vec2 g_ = vec2(su * 62.0, v_ * 26.0); g_.x += 0.5 * mod(floor(g_.y), 2.0); vec2 c_ = fract(g_) - 0.5; float k_ = (1.0 - smoothstep(0.25, 0.7, max(fw_ * 62.0, fv_ * 26.0))) * (1.0 - p_ * 0.8), h_ = smoothstep(0.38, 0.18, length(c_)); cb *= 1.0 - 0.16 * h_ * k_; bn_ -= c_ * 0.9 * h_ * k_;
 ao_ = mix(0.62, 1.0, smoothstep(0.0, 0.13, v_)) * mix(1.0, 0.8, smoothstep(0.93, 1.0, v_)); rg_ = mix(0.66, 0.46, p_); cb *= 1.0 - 0.10 * smoothstep(0.86, 0.9, v_) * step(0.52, su); }
else if (z_ < 1.5) { cb = mix(sc[1], sc[0], 0.35) * (1.0 - 0.18 * smoothstep(0.82, 1.0, abs(vS.x))); cb = mix(cb, sc[3], smoothstep(0.86, 0.88, v_)); ao_ = mix(0.55, 1.0, smoothstep(0.55, 0.8, v_)); rg_ = 0.75; } // j\u0119zyk
else if (z_ < 2.5) { cb = sc[4] * (0.86 + 0.14 * step(0.5, fract(vS.x * 14.0 + v_ * 1.5))); rg_ = 0.85; } // sznur\xF3wki
else if (z_ < 3.5) { cb = mix(sc[1], sc[0], 0.5) * mix(0.72, 0.22, smoothstep(0.35, 1.0, v_)); rg_ = 0.9; } // wy\u015Bci\xF3\u0142ka
else if (z_ < 4.5) { // podeszwa: pianka z rowkiem, u do\u0142u cienka guma
 float lp_ = smoothstep(0.255 + fv_, 0.235 - fv_, v_); cb = mix(sc[2], sc[3], lp_); float gr_ = 1.0 - smoothstep(0.012, 0.03 + fv_, abs(v_ - (0.62 + 0.10 * sin(su * 5.0 + 0.8)))); cb *= 1.0 - 0.20 * gr_ * (1.0 - lp_); float r2_ = (1.0 - smoothstep(0.2, 0.5, abs(fract(su * 34.0) - 0.5))) * step(0.62, su) * step(v_, 0.56) * (1.0 - lp_) * (1.0 - smoothstep(0.15, 0.5, fw_ * 34.0)); cb *= 1.0 - 0.10 * r2_; ao_ = mix(1.0, 0.72, smoothstep(0.95, 1.08, v_)) * mix(0.80, 1.0, smoothstep(0.0, 0.3, v_)); rg_ = 0.55; }
else { vec2 q_ = vRest.xz * 24.0; float hb_ = smoothstep(0.35, 0.5, abs(fract(q_.y + abs(fract(q_.x * 0.5) - 0.5) * 2.0) - 0.5) * 2.0); cb = sc[3] * (0.72 + 0.28 * hb_); rg_ = 0.7; } // sp\xF3d: jode\u0142ka
diffuseColor.rgb *= cb * ao_;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = rg_;").replace("#include <emissivemap_fragment>",e("0.35","ao_"))},i.customProgramCacheKey=()=>"ath2-but",i}var vd=()=>typeof window!="undefined"&&window.MB3D_ATH||null,sA=null,mg=null,Br={};function ms(n,t){let e=atob(n),i=new Uint8Array(e.length);for(let s=0;s<e.length;s++)i[s]=e.charCodeAt(s);return new t(i.buffer)}function yd(){let n=vd();if(sA&&mg===n)return sA;sA={},mg=n;for(let t in Br)delete Br[t];for(let t of n.parts){let e={name:t.name,n:t.nv,v:ms(t.v,Int16Array),nr:ms(t.n,Int8Array)};for(let r of["a","b"])t["v"+r]&&(e["v"+r]=ms(t["v"+r],Int16Array),e["n"+r]=ms(t["n"+r],Int8Array));let i=ms(t.si,Uint8Array),s=ms(t.sw,Uint8Array);if(t.gl){e.half=t.half,e.ds=t.ds,e.gl=ms(t.gl,Uint8Array),e.dp={},e.dq={};for(let r of["A","B","C"])t["p"+r]&&(e.dp[r]=ms(t["p"+r],Int8Array),e.dq[r]=ms(t["q"+r],Int8Array))}e.att={skinIndex:new Fn(i,4),skinWeight:new Fn(s,4,!0)},t.suv&&(e.att.suv=new Fn(ms(t.suv,Uint16Array),2,!0)),t.z&&(e.att.zone=new Ne(Float32Array.from(ms(t.z,Uint8Array)),1)),t.uv&&(e.att.uv=new Fn(ms(t.uv,Uint16Array),2,!0)),e.idx=new Fn(ms(t.t,Uint16Array),1),(sA[t.name]=sA[t.name]||[]).push(e)}return sA}function xg(n,t){if(!n||!t)return 0;let e=703*t/(n*n),i=e<24.6?(e-24.6)/3.6:(e-24.6)/4;return Math.max(-1.25,Math.min(1.3,i))}function hl(n,t,e){let i=Math.round(e*10)/10,s=n+t+"_"+i;if(Br[s])return Br[s];let r=yd()[n][t];if(r.gl)return Br[s]=rg(r,i);let o=new Float32Array(r.n*3),a=new Int8Array(r.n*4),A=i<0?r.va:r.vb,l=i<0?r.na:r.nb,c=Math.abs(i);for(let h=0;h<r.n;h++){let d=r.nr[h*3],p=r.nr[h*3+1],x=r.nr[h*3+2];for(let m=0;m<3;m++)o[h*3+m]=(r.v[h*3+m]+(A&&c?A[h*3+m]*c:0))/4096;l&&c&&(d+=l[h*3]*2*c,p+=l[h*3+1]*2*c,x+=l[h*3+2]*2*c);let g=Math.hypot(d,p,x)||1;a[h*4]=Math.round(d/g*127),a[h*4+1]=Math.round(p/g*127),a[h*4+2]=Math.round(x/g*127)}let f=new pn;f.setAttribute("position",new Fn(o,3)),f.setAttribute("normal",new Fn(a,4,!0));for(let h in r.att)f.setAttribute(h,r.att[h]);return f.setIndex(r.idx),Br[s]=f}function yw(){if(Br.sedzia)return Br.sedzia;let n=hl("cialo",0,0),t=n.attributes.position.array,e=n.index.array,i=[],s=o=>{let a=Math.abs(t[o*3]),A=t[o*3+1],l=t[o*3+2];return A>.85&&A<3.7&&a<.95||a>(A>5.3?.33:.4)&&A>3.7&&(a-.74)*.667-(A-5.18)*.745+l*.011<.66};for(let o=0;o<e.length;o+=3)s(e[o])&&s(e[o+1])&&s(e[o+2])||i.push(e[o],e[o+1],e[o+2]);let r=new pn;for(let o in n.attributes)r.setAttribute(o,n.attributes[o]);return r.setIndex(new ks(i,1)),Br.sedzia=r}var jf=n=>.3*n.r+.6*n.g+.1*n.b,ul=(n,t,e)=>`#include <emissivemap_fragment>
{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
  totalEmissiveRadiance += diffuseColor.rgb * `+n+` * pow(fr, 3.0) + vec3(0.05, 0.048, 0.045) * pow(fr, 4.0);
  totalEmissiveRadiance += diffuseColor.rgb * vec3(0.34, 0.275, 0.20) * (0.5 - 0.5 * inverseTransformDirection(normalize(normal), viewMatrix).y) * `+(t||"1.0")+"; }"+Jm(t,e),dl=Ym+`
float bel_(float x) { return exp(-x * x); } // zamiast pow(x, 2.0): pot\u0119ga liczby ujemnej jest w GLSL nieokre\u015Blona i na iPhonie da\u0142aby czarne plamy
float hsh3(vec3 p){ p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
 return mix(mix(mix(hsh3(i), hsh3(i + vec3(1,0,0)), f.x), mix(hsh3(i + vec3(0,1,0)), hsh3(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hsh3(i + vec3(0,0,1)), hsh3(i + vec3(1,0,1)), f.x), mix(hsh3(i + vec3(0,1,1)), hsh3(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;function _w(n,t,e,i,s){let r=new cn({metalness:0});r.userData={pal:n,rough:t,hr:e,swt:{value:.7},sdd:{value:new E},skh:{value:new en(1.03,1,0,0)},skc:{value:new le("#888888")}};let o="const vec3 HC = vec3("+s.map(a=>a.toFixed(4)).join(",")+"); const float LT = "+i.lipT.toFixed(2)+", LB = "+i.lipB.toFixed(2)+", LP = "+i.lipP.toFixed(2)+", NB = "+i.noseB.toFixed(2)+", BY = "+i.brow.toFixed(2)+`;
`;return r.onBeforeCompile=function(a){Object.assign(a.uniforms,lr);let A=this.userData;a.uniforms.pal={value:A.pal},a.uniforms.palR={value:A.rough},a.uniforms.hOn={value:A.hr.on},a.uniforms.hFade={value:A.hr.fade},a.uniforms.HLK={value:A.hr.hl},a.uniforms.bdv={value:A.hr.bd},a.uniforms.hCol={value:A.hr.col},a.uniforms.bCol={value:A.hr.bcol},a.uniforms.swt=A.swt,a.uniforms.sdd=A.sdd,a.uniforms.skh=A.skh,a.uniforms.skc=A.skc,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;
uniform vec3 pal[10];
uniform float palR[10];
varying vec3 vPal;
varying float vRough;
varying float vShoe;
varying float vSkn;
varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ int zi = int(zone + 0.5); vPal = pal[zi]; vRough = palR[zi]; vShoe = zi == 6 || zi == 7 ? 1.0 : 0.0; `+og+" vRest = position; }"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPal;
varying float vRough;
varying float vShoe;
varying vec3 vRest;
uniform vec3 pal[10];
uniform vec3 hCol, bCol;
uniform float hOn, hFade, HLK[17];
uniform vec4 bdv;
`+o+dl+ag).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vPal; float rgh_ = vRough;
${lg}
${Ag}
if (vRest.y > HC.y - 0.62) {
  vec3 d_ = vRest - HC; float r_ = length(d_), th = degrees(asin(d_.y / r_)), ph = degrees(abs(atan(d_.x, d_.z)));
  float n_ = vn3(vRest * 150.0), m_ = vn3(vRest * 46.0), e_ = (n_ - 0.5) * 2.6 + (m_ - 0.5) * 2.4;
  float q_ = ph / 11.25; int i_ = int(q_); float h0 = mix(HLK[i_], HLK[min(i_ + 1, 16)], fract(q_)), fd = mix(1.6, hFade, smoothstep(48.0, 66.0, ph));
  float mh = hOn * smoothstep(h0 - 0.8, h0 + fd, th + e_ * mix(0.35, 1.0, smoothstep(48.0, 66.0, ph)));
  float jw = ph < 48.0 ? mix(-53.0, -55.0, ph / 48.0) : mix(-55.0, -32.0, smoothstep(50.0, 92.0, ph)), t_ = th + e_ * 0.8, p_ = ph + e_ * 0.6;
  float mw = smoothstep(LT - 0.5, LT + 0.4, th + e_ * 0.3) * smoothstep(NB + 0.3 - 1.9 * smoothstep(2.0, 7.0, ph), NB - 0.9 - 1.9 * smoothstep(2.0, 7.0, ph), th + e_ * 0.35) * smoothstep(LP + 7.0, LP + 3.0, p_);
  float mc = smoothstep(LP + 1.0, LP + 3.0, p_) * smoothstep(LP + 8.5, LP + 5.0, p_) * smoothstep(LB - 6.0, LB - 3.0, t_) * smoothstep(LT + 0.4, LT - 1.6, t_);
  float ct = LB - 2.0 + 5.0 * smoothstep(LP - 1.0, LP + 6.0, ph) + 1.6 * smoothstep(5.0, 2.5, ph);
  float mb = smoothstep(jw - 9.0, jw - 4.0, t_) * smoothstep(ct + 1.0, ct - 1.4, t_) * smoothstep(LP + 13.0, LP + 7.0, p_);
  float jt = jw + 10.0 + 7.0 * smoothstep(20.0, 80.0, ph), mj = smoothstep(jw - 7.0, jw - 2.0, t_) * smoothstep(jt + 2.5, jt - 2.5, t_) * smoothstep(LP + 4.0, LP + 10.0, p_) * smoothstep(93.0, 87.0, p_);
  float cl = mix(-27.0, 2.0, smoothstep(30.0, 84.0, ph)), mk = smoothstep(jw + 1.0, jw + 6.0, t_) * smoothstep(cl + 2.5, cl - 3.0, t_) * smoothstep(26.0, 36.0, p_) * smoothstep(94.0, 88.0, p_);
  float sb = smoothstep(74.0, 79.0, p_) * smoothstep(92.0, 88.0, p_) * smoothstep(jw + 4.0, jw + 12.0, t_) * smoothstep(h0 + 3.0, h0 - 1.0, th) * hOn;
  float be = max(max(max(mw * bdv.x, mc * min(bdv.x, bdv.y)), max(mb * bdv.y, mj * bdv.z)), max(mk * bdv.w, sb * max(0.35, max(bdv.w, bdv.z * 0.8))));
  float bu = clamp((ph - 8.0) / 29.0, 0.0, 1.0), bc_ = BY + 1.0 * sin(3.1416 * min(1.0, bu * 1.1)) - 4.0 * max(0.0, bu - 0.7), bw = mix(1.75, 0.75, bu), mbr = smoothstep(bw + 0.5, bw - 0.5, abs(th + (n_ - 0.5) * 1.4 - bc_)) * smoothstep(6.5, 9.0, ph) * smoothstep(38.0, 34.0, ph);
  diffuseColor.rgb = mix(diffuseColor.rgb, bCol * (0.75 + 0.5 * n_), max(be * (0.82 + 0.3 * n_), mbr * 0.85)); diffuseColor.rgb = mix(diffuseColor.rgb, hCol * (0.7 + 0.6 * n_), mh * (0.86 + 0.2 * n_)); rgh_ = mix(rgh_, 0.92, max(be, mh));
  gBmp *= 1.0 - 0.9 * max(be, mh); gDrp *= 1.0 - max(be, mh);
}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = rgh_;").replace("#include <normal_fragment_maps>",cg).replace("#include <lights_physical_pars_fragment>",fg).replace("#include <emissivemap_fragment>",ul("0.5",null,"1.0"))},r.customProgramCacheKey=()=>"ath2-cialo",r}function Mw(n){let t=new cn({vertexColors:!0,roughness:.92,metalness:0});return t.userData={nz:n},t.onBeforeCompile=function(e){Object.assign(e.uniforms,lr),e.uniforms.nz={value:this.userData.nz},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float fz;
varying float vFz;
varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFz = fz; vRest = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vFz;
varying vec3 vRest;
uniform vec3 nz;
`+dl).replace("#include <color_fragment>",`#include <color_fragment>
float hn_ = vn3(vRest * nz.x), hm_ = vn3(vRest * nz.x * 0.43 + 7.0); diffuseColor.rgb *= mix(1.0, 1.0 + nz.z * (hn_ * 0.6 + hm_ * 0.8 - 0.7), vFz);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(0.12, 0.93, step(0.01, vFz));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(normal + nz.y * vFz * (vec3(hn_, vn3(vRest * nz.x + 31.0), hm_) - 0.5));`).replace("#include <emissivemap_fragment>",ul("0.4"))},t.customProgramCacheKey=()=>"ath2-wlosy",t}function _d(n){if(!vd()||(n.pants||n.sleeve)&&!(n.ref&&yd().sedzia_koszulka))return nd(n);try{return ww(n)}catch(t){return typeof console!="undefined"&&console.warn("nowy model:",t&&t.message),nd(n)}}function ww(n){let t=vd(),e=yd(),i=new Qn,s={},r=n.ref?0:n.build||0,o=D=>new He().fromArray(t.jq[D]),a=D=>new E().fromArray(t.jp[D]),A={pelvis:[0,3.3,0],spine:[0,.2,0],neck:[0,1.84,0],head:[0,.5,.02]};for(let[D,N]of[[1,"L"],[-1,"R"]])Object.assign(A,{["sh"+N]:[.74*D,1.68,0],["s1"+N]:[.74*D,1.68,0],["s2"+N]:[.74*D,1.68,0],["el"+N]:[0,-1.12,0],["hd"+N]:[0,-1.08,0],["hp"+N]:[.33*D,-.06,0],["kn"+N]:[0,-1.55,0],["an"+N]:[0,-1.43,0]});for(let D of t.bones){let N=new to,F=t.par[D];N.name=D,s[D]=N,(F?s[F]:i).add(N);let G=F?o(F).invert():new He;N.quaternion.copy(G.clone().multiply(o(D))),A[D]?N.position.fromArray(A[D]):N.position.copy(a(D).sub(a(F)).applyQuaternion(G))}i.updateMatrixWorld(!0);let l=new Bo(t.bones.map(D=>s[D])),c=new qe,f=D=>new le(D),d=(D=>{let N=jf(D);return N>.42?D.lerp(f("#d8a785"),Math.min(.7,(N-.42)*2.33)):D})(f(n.skin||"#8d5a3b")),p=n.hair===""?d.clone().multiplyScalar(.9):f(n.hair||"#17120e"),x=Sw(n,p),g=d.clone().lerp(f("#7a2f2c"),.3).multiplyScalar(.84),m=d.clone().lerp(f("#e6b596"),Math.max(0,.5-jf(d)*.55)),y=_w([d,g,p,f("#d9d6cf"),f("#1b120c"),f(n.sock||"#f1f1f1"),f(n.shoe||"#141414"),f(n.sole||"#e9e9e9"),f("#2a2d34"),m],[.46,.4,.8,.2,.1,.9,.5,.6,.85,.55],x,t.face,t.hc);{let D=7;for(let N of String(n.name||"")+(n.num||""))D=D*31+N.charCodeAt(0)>>>0;y.userData.sdd.value.set(5+D%97*.37,9+(D>>7)%89*.41,2+(D>>14)%83*.43)}let P=(D,N)=>{let F=new Io(D,N);return F.castShadow=!0,F.frustumCulled=!1,i.add(F),F.bind(l,c),F},M="",C=M==="stroj"?new Qn:P(n.ref&&M!=="cialo"?yw():hl(M==="cialo"?"cialo_pelne":"cialo",0,r),y);M==="stroj"&&i.add(C);let b=Nm(n.club||"",n.light!=null?n.light:jf(f(n.jersey||"#888888"))>.6,{c:n.jersey,s:n.trim}),v=n.shoes||n.ref&&dg||ug(n.sid||(n.name||"")+(n.num||""),b);M!=="stroj"&&e.buty.forEach((D,N)=>P(hl("buty",N,0),pg(v,dl,ul)));{let D=5;for(let Y of"skar"+(n.sid||n.name||""))D=D*33+Y.charCodeAt(0)>>>0;let N=(D>>>3)%10,F="#f2f2f0",G=jf(f(b.base))<.02;y.userData.pal[5].set(n.sock||(b.light?F:G?"#17171a":F)),y.userData.skh.value.set(N<6?1.03:N<8?.84:1.3,n.sock?0:1,0,0),y.userData.skc.value.set(b.light?b.main:b.sec)}let I=null;if(M!=="cialo"&&n.ref){let D=fl(t.fold2),N={kit:Wm(),rel:{value:Qm()},fA:D.a,fB:D.b,fC:D.c,cF:{value:f("#000000")},cE:{value:f("#000000")},swt:{value:0},sds:{value:0}};y.userData.swt.value=.3,y.userData.pal[5].set("#101012"),y.userData.skh.value.set(1.03,0,0,0);let F=(G,Y)=>{let V=e["sedzia_"+G][0],X=Object.assign(md(0),N,{dTex:{value:Y===2?ud(V):null},ov:{value:null},par:{value:new Ie(0,1.15)}}),$=P(hl("sedzia_"+G,0,0),dd(X,Y===1,dl,ul,Y));return $.customDepthMaterial=pd(X,Y),X};I={j:F("koszulka",1),s:F("spodnie",2),ref:!0,ready:D.ready}}else if(M!=="cialo"){let D=fl(t.fold),N=n.num!==void 0&&n.num!=="",F={kit:Um(t.cut,b,n.team,n.club),rel:{value:km(t.cut)},fA:D.a,fB:D.b,fC:D.c,cF:{value:f(b.text)},cE:{value:f(b.edge)},swt:y.userData.swt,sds:{value:y.userData.sdd.value.x*3.1}},G=(Y,V)=>{let X=e[Y][0],$=Object.assign(md(V?0:r),F,{dTex:{value:ud(X)},ov:{value:V&&N?zm(n.num,n.name,b.ft):null},par:{value:new Ie(V&&N?1:0,1.2)}}),et=P(hl(Y,0,r),dd($,V,dl,ul));return et.customDepthMaterial=pd($,0,!V),$};I={j:G("koszulka",!0),s:G("spodenki",!1),ready:D.ready}}M!=="stroj"&&P(Ew(n,t,x),Mw(x.nz)),n.scale&&i.scale.setScalar(n.scale);let T={},w={},U={};for(let D of["L","R"])T[D]={sh:s["sh"+D],el:s["el"+D],hd:s["hd"+D]},w[D]={hp:s["hp"+D],kn:s["kn"+D],an:s["an"+D],to:s["to"+D]},U[D]={s:D==="L"?1:-1,sh:s["sh"+D],el:s["el"+D],hd:s["hd"+D],tw:s["tw"+D],cl:s["cl"+D],pc:new E().fromArray(t.hands[D].pc),n:new E().fromArray(t.hands[D].n),sp:s.spine,s1:s["s1"+D],s2:s["s2"+D],q0i:o("sh"+D).invert(),a0:new E(0,-1,0).applyQuaternion(o("sh"+D)),f:[1,2,3,4,5].map(N=>[1,2,3].map(F=>{let G=s["f"+D+N+F];return{b:G,q0:G.quaternion.clone()}}))};return{root:i,pelvis:s.pelvis,spine:s.spine,neck:s.neck,head:s.head,arms:T,legs:w,hand:U,yaw:0,mats:{body:y},body:C,cloth:I,nm:n.name||"",build:r}}var Qo=Math.PI/180,xd=.58,oi=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)};function bw(n){let[t,e,i,s]=n||[0,0,0,0];return e>=.1?(e=Math.max(e,.75*i),t=Math.max(t,.45*Math.min(e,i))):i=Math.min(i,.1+1.5*e),[t,e,i,s]}function Sw(n,t){let e=n.hs||"s",i=e!=="b"&&n.hair!==""?1:0,s=n.hp||[e==="a"?.45:e==="c"?.3:.08,e==="a"?.4:e==="c"?.2:0,e==="l"?.8:0],r=Math.min(.5,s[0]*xd),o=Math.min(.3,s[1]*xd/2),a=(s[2]||0)*xd,A=e==="c"||e==="a"||r>.14||o>.1,l=Math.min(1,o/.2),c=[[0,30],[34,29.5],[50,24],[58,13-8*l],[70,11-14*l],[82,8-16*l],[96,5-17*l],[112,-10-9*l],[130,-20-6*l],[180,-30-3*l]],f=x=>{let g=Math.min(180,Math.abs(x));for(let m=1;m<c.length;m++)if(g<=c[m][0]){let y=(g-c[m-1][0])/(c[m][0]-c[m-1][0]);return c[m-1][1]+(c[m][1]-c[m-1][1])*y*y*(3-2*y)}return c[c.length-1][1]},h=x=>.94*oi(.08,.42,x||0),d=bw(n.bd),p=n.hair?new le(n.hair):new le("#1d1611");return{hs:e,on:i,hh:r,hw:o,hg:a,curly:A,big:l,fade:l>.5||a>.3?5:A?9:15,hlf:f,hl:Array.from({length:17},(x,g)=>f(g*11.25)),bd:new en(h(d[0]),h(d[1]),h(d[2]),h(d[3])),raw:d,col:t,bcol:p,nz:new E(...a>.3?[95,.7,.9]:A?[62,1.5,1.25]:[170,.7,.7])}}function ho(n,t,e){let i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)}function gg(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),o=f=>f*f*(3-2*f),a=o(n-i),A=o(t-s),l=o(e-r),c=(f,h,d)=>f+(h-f)*d;return c(c(c(ho(i,s,r),ho(i+1,s,r),a),c(ho(i,s+1,r),ho(i+1,s+1,r),a),A),c(c(ho(i,s,r+1),ho(i+1,s,r+1),a),c(ho(i,s+1,r+1),ho(i+1,s+1,r+1),a),A),l)}function Ew(n,t,e){let i=[],s=[],r=[],o=[],a=[],A=0,l=t.headR,c=t.hc,f=l.length-1,h=l[0].length-1,d=t.face,p=(k,W)=>{let tt=Math.max(0,Math.min(f,(k/180+.5)*f)),nt=((W/360+.5)%1+1)%1*h,gt=Math.min(f-1,tt|0),mt=Math.min(h-1,nt|0),ct=tt-gt,st=nt-mt;return(l[gt][mt]*(1-ct)+l[gt+1][mt]*ct)*(1-st)+(l[gt][mt+1]*(1-ct)+l[gt+1][mt+1]*ct)*st},x=(k,W,tt)=>{let nt=p(k,W)+tt,gt=k*Qo,mt=W*Qo;return[c[0]+nt*Math.cos(gt)*Math.sin(mt),c[1]+nt*Math.sin(gt),c[2]+nt*Math.cos(gt)*Math.cos(mt)]},g=0;for(let k of String(n.name||"")+String(n.num||""))g=g*31+k.charCodeAt(0)>>>0;let m=()=>(g=g*1664525+1013904223>>>0,g/4294967296),y=m()*50,P=(k,W,tt,nt,gt)=>(i.push(k[0],k[1],k[2]),s.push(W.r*tt,W.g*tt,W.b*tt),o.push(nt),a.push(gt||0),A++),M=(k,W,tt,nt)=>{let gt=A;for(let mt=0;mt<=k;mt++)for(let ct=0;ct<=W;ct++){let[st,Rt,wt,ne]=tt(mt,ct);P(st,Rt,wt==null?1:wt,ne==null?1:ne)}for(let mt=0;mt<k;mt++)for(let ct=0;ct<W;ct++){let st=gt+mt*(W+1)+ct,Rt=st+W+1;nt?r.push(st,Rt,st+1,st+1,Rt,Rt+1):r.push(st,st+1,Rt,st+1,Rt+1,Rt)}},C=new le("#cfcac2"),b=new le("#2a1a10"),v=new le("#070504"),I=d.eyeR0;for(let k of[d.eyeL,d.eyeR]){let W=[0,.17,.2,.46,.5,.75,1.05,1.5];M(W.length-1,16,(tt,nt)=>{let gt=W[tt],mt=nt/16*Math.PI*2;return[[k[0]-I*Math.sin(gt)*Math.cos(mt),k[1]+I*Math.sin(gt)*Math.sin(mt),k[2]+I*Math.cos(gt)],tt<2?v:tt<4?b:C,1,0]})}let T=new le("#2c1312");M(2,6,(k,W)=>[x(d.lipB+2+(d.lipT-d.lipB-4)*k/2,(W/6-.5)*2*(d.lipP-1),-.05),T,1,.02]);let{hh:w,hw:U,hg:D,curly:N,big:F,hlf:G,col:Y}=e;if(e.on){let k=N?.03:.012,W=N?.022+.05*Math.min(.5,w+U):.003,tt=e.fade*(F>.5?.1:.45),nt=(ct,st)=>{let Rt=Math.abs(st),wt=G(st)+(Rt>50?tt:.6),ne=oi(wt,wt+7+9*F,ct),ce=oi(wt+1,wt+26,ct),ge=ct*Qo,_e=st*Qo,Xt=1-oi(62,84,ct),de=w*oi(-8,72,ct)*.92,Re=U*Math.max(Math.pow(Math.abs(Math.sin(_e)),.7),.8*Math.min(1,F*1.3))*Math.max(0,Math.cos(ge-.25)),Qt=U*.85*Math.max(0,-Math.cos(_e))*Math.max(0,Math.cos(ge-.2)),Lt=Math.cos(ge)*Math.sin(_e),Q=Math.sin(ge),Zt=Math.cos(ge)*Math.cos(_e),oe=(gg(Lt*5.5+y,Q*5.5,Zt*5.5)-.5)*1.1+(gg(Lt*12+y,Q*12,Zt*12)-.5)*.8;return-.007+ne*(k+.007)+ce*(de+Math.max(Re,Qt)*Xt)+ne*W*oe},gt=N?34:24,mt=N?84:60;if(M(gt,mt,(ct,st)=>{let Rt=-180+360*st/mt,wt=Math.abs(Rt),ne=G(Rt)+(wt>50?tt:.6)-1.5,ce=ne+(90-ne)*Math.pow(ct/gt,1.15);return[x(ce,Rt,nt(ce,Rt)),Y,1+(m()-.5)*.12,1]}),D>.3){let ct=[[5.52,.27,.22],[5.42,.36,.27],[5.32,.52,.33],[5.2,.66,.4],[5.05,.72,.46],[4.8,.74,.48]].map(([Xt,de,Re])=>[Xt-c[1],de,Re]),st=(Xt,de,Re)=>1/Math.sqrt((Re.x/Xt)**2+(Re.z/de)**2),Rt={},wt=Xt=>{let de=Math.round(Xt/6);if(Rt[de])return Rt[de];let Re=[];for(let Qt=-66;Qt<88;Qt+=4){let Lt=p(Qt,de*6)+Math.max(0,nt(Qt,de*6))*.8;Re.push([Lt*Math.sin(Qt*Qo),Lt*Math.cos(Qt*Qo)])}return Rt[de]=Re},ne=(Xt,de)=>{let Re=.22,Qt=wt(Math.atan2(de.x,de.z)/Qo);for(let[Lt,Q]of Qt)Math.abs(Lt-Xt)<.03&&(Re=Math.max(Re,Q));if(Xt<ct[0][0]){for(let Lt=1;Lt<ct.length;Lt++)if(Xt>=ct[Lt][0]||Lt===ct.length-1){let Q=Math.min(1,(ct[Lt-1][0]-Xt)/(ct[Lt-1][0]-ct[Lt][0]));Re=Math.max(Re,st(ct[Lt-1][1]+(ct[Lt][1]-ct[Lt-1][1])*Q,ct[Lt-1][2]+(ct[Lt][2]-ct[Lt-1][2])*Q,de));break}}return Re},ce=.02-D,ge=58,_e=new E(0,1,0);for(let Xt=0;Xt<ge;Xt++){let de=Xt%2?1:-1,Re=Xt%3===0,Qt=de*(58+122*(((Xt>>1)+.15+m()*.7)/(ge/2))),Lt=G(Qt),Q=Re?Lt+4+m()*10:Lt+12+(68-Lt)*Math.pow(m(),1.3)*.9,Zt=x(Q,Qt,Math.max(0,nt(Q,Qt))*.4),oe=Zt[0]-c[0],qt=Zt[1]-c[1],Nt=Zt[2]-c[2],Ce=new E(oe,0,Nt).normalize(),Gt=.026+m()*.012,Wt=Re?0:Xt%2*.018,R=Math.max(.15,qt-(ce+(m()-.5)*.16)),_=9,K=.8+m()*.4,lt=.012+m()*.014,pt=m()*6.28,Ct=[],St=Math.hypot(oe,Nt);for(let Tt=0;Tt<=_;Tt++){let Ht=Tt/_,H=qt-Ht*R;Tt&&(St=Math.max(St*(Re?.985:.995),ne(H,Ce)+Gt*.8+Wt));let L=lt*Math.sin(pt+Ht*9)*Ht;Ct.push(new E(c[0]+Ce.x*St+Ce.z*L,c[1]+H,c[2]+Ce.z*St-Ce.x*L))}let Z=A;for(let Tt=0;Tt<=_;Tt++){let Ht=new E().subVectors(Ct[Math.min(_,Tt+1)],Ct[Math.max(0,Tt-1)]).normalize(),H=new E().crossVectors(Ht,Math.abs(Ht.y)>.9?Ce:_e).normalize(),L=new E().crossVectors(Ht,H),it=Gt*(1-.3*Tt/_);for(let J=0;J<5;J++){let ut=J/5*6.283;P([Ct[Tt].x+(H.x*Math.cos(ut)+L.x*Math.sin(ut))*it,Ct[Tt].y+(H.y*Math.cos(ut)+L.y*Math.sin(ut))*it,Ct[Tt].z+(H.z*Math.cos(ut)+L.z*Math.sin(ut))*it],Y,K,.7,.5*Math.max(0,Tt/_-.25))}}for(let Tt=0;Tt<_;Tt++)for(let Ht=0;Ht<5;Ht++){let H=Z+Tt*5+Ht,L=Z+Tt*5+(Ht+1)%5;r.push(H,H+5,L,L,H+5,L+5)}let ft=P([Ct[_].x,Ct[_].y-Gt*.6,Ct[_].z],Y,K,.7,.4);for(let Tt=0;Tt<5;Tt++)r.push(Z+_*5+Tt,ft,Z+_*5+(Tt+1)%5)}}if(e.hs==="t"){let ct=[c[0],c[1]+.3,c[2]-.42];M(8,14,(st,Rt)=>{let wt=st/8*Math.PI,ne=Rt/14*Math.PI*2;return[[ct[0]+.12*Math.sin(wt)*Math.sin(ne),ct[1]+.12*Math.cos(wt),ct[2]+.12*Math.sin(wt)*Math.cos(ne)],Y,1,1]})}}let V=e.bd,X=k=>oi(.7,1,k);if(Math.max(V.y,V.z,V.w)>.78){let k=d.lipT,W=d.lipB,tt=d.lipP,nt=.012+.022*Math.max(0,Math.max(...e.raw)-.35),gt=(st,Rt)=>{Rt=Math.abs(Rt);let wt=Rt<48?-53-2*Rt/48:-55+23*oi(50,92,Rt),ne=W-3+5*oi(tt-1,tt+6,Rt),ce=wt+9+7*oi(20,80,Rt),ge=-29+29*oi(30,84,Rt),_e=oi(wt-9,wt-2,st)*(1-oi(ne-4,ne,st))*(1-oi(tt+7,tt+13,Rt)),Xt=oi(wt-7,wt-1,st)*(1-oi(ce-4,ce+1,st))*oi(tt+3,tt+10,Rt)*(1-oi(82,90,Rt)),de=oi(wt+1,wt+7,st)*(1-oi(ge-6,ge,st))*oi(30,42,Rt)*(1-oi(82,90,Rt));return Math.max(_e*X(V.y),Xt*X(V.z),de*X(V.w))},mt=r.length,ct=[];M(20,46,(st,Rt)=>{let wt=-92+184*Rt/46,ne=-64+62*st/20,ce=gt(ne,wt);return ct[A]=ce,[x(ne,wt,-.012+(nt+.012)*Math.min(1,ce*1.5)+.004*ce*(m()-.5)),e.bcol,1,1]});for(let st=mt,Rt=mt,wt=r.length;st<=wt;st+=3){if(st===wt){r.length=Rt;break}(ct[r[st]]>.02||ct[r[st+1]]>.02||ct[r[st+2]]>.02)&&(r[Rt++]=r[st],r[Rt++]=r[st+1],r[Rt++]=r[st+2])}}if(n.hb){let k=new le(n.hb);M(3,48,(W,tt)=>[x(17+W*4,-180+tt/48*360,W===0||W===3?.012:.026),k,1,.02])}let $=i.length/3,et=new Uint8Array($*4),ot=new Float32Array($*4),xt=t.bones.indexOf("head"),Vt=t.bones.indexOf("spine");for(let k=0;k<$;k++)et[k*4]=xt,et[k*4+1]=Vt,ot[k*4]=1-a[k],ot[k*4+1]=a[k];let rt=new pn;return rt.setAttribute("position",new Ne(i,3)),rt.setAttribute("color",new Ne(s,3)),rt.setAttribute("fz",new Ne(o,1)),rt.setAttribute("skinIndex",new Fn(et,4)),rt.setAttribute("skinWeight",new Ne(ot,4)),rt.setIndex($>65535?new $r(r,1):new ks(r,1)),rt.computeVertexNormals(),rt}var zr=new E(0,-1,0),vs=new He,ts=new He,gl=new He,kn=new He,rA=new He,qo=new He,$i=new E,mo=new E,Lr=new E,uo=new E,Hi=new E,Rs=new E,Ur=new E,aA=new E,gs=new E,Nr=new E,Yn=new E,xs=(n,t,e)=>Math.max(t,Math.min(e,n)),Yo=n=>(n=xs(n,0,1),n*n*(3-2*n)),Cw=[["spine",5.2],["shL",10.5],["elL",10.5],["shR",10.5],["elR",10.5]];function eh(n,t,e,i){let s=n.sf||(n.sf={}),r={spine:n.spine,shL:n.arms.L.sh,elL:n.arms.L.el,shR:n.arms.R.sh,elR:n.arms.R.el};for(let[o,a]of Cw){let A=r[o].quaternion,l=s[o]||(s[o]={t:new He,o:new He,d:new He,on:!1,u:0,T:.3});if(!t){l.t.copy(A),l.o.copy(A),l.d.identity(),l.on=!1;continue}!i&&l.t.angleTo(A)>a*e+.03&&(l.d.copy(l.o).multiply(gl.copy(A).invert()),l.on=!0,l.u=0,l.T=.2+.07*l.d.angleTo(vs.identity())),l.t.copy(A),l.on&&(l.u+=e/l.T,l.u>=1?l.on=!1:A.premultiply(vs.identity().slerp(l.d,1-Yo(l.u)))),l.o.copy(A)}}function Sd(n){for(let t of["L","R"]){let e=n.hand[t];e.hd.quaternion.identity(),e.tw.quaternion.identity()}}var wg=(n,t,e)=>e.copy(n.hand[t].pc).applyMatrix4(n.hand[t].hd.matrixWorld);function vg(n,t,e){vs.setFromAxisAngle(zr,t),aA.copy(n.n0).applyQuaternion(vs),gs.crossVectors(zr,aA).normalize(),ts.setFromAxisAngle(gs,e),n.hd.quaternion.copy(ts).multiply(vs),n.tw.quaternion.setFromAxisAngle(zr,t*.5)}function yg(n,t,e,i){Ur.copy(e).applyQuaternion(qo.copy(t).invert());let s=Ur.dot(zr);Hi.copy(Ur).addScaledVector(zr,-s);let r=Hi.length(),o=i;if(r>.12){for(Hi.multiplyScalar(1/r),o=Math.atan2(Rs.crossVectors(n.n0,Hi).dot(zr),n.n0.dot(Hi));o-i>Math.PI;)o-=2*Math.PI;for(;o-i<-Math.PI;)o+=2*Math.PI;r<.35&&(o=i+(o-i)*(r-.12)/.23)}let a=n.s,A=a>0?-2:-2.3,l=a>0?2.3:2;for(;o>Math.PI;)o-=2*Math.PI;for(;o<-Math.PI;)o+=2*Math.PI;return Math.abs(o)>2.55&&i*o<0&&(o+=o>0?-2*Math.PI:2*Math.PI),o=xs(o,A,l),gl.setFromAxisAngle(zr,o),aA.copy(n.n0).applyQuaternion(gl),[o,xs(Math.atan2(-s,Ur.dot(aA)),-1.25,1.35)]}var wd=new He,bd=new E,fr=new E,_g=new E,pl=new E,Mg=new E,Tw=(n,t)=>{let e=Yo((n-.5)/.9);return[.74+.1*e+.05*t,.62+.06*e+.04*t]};function Md(n,t,e){if(fr.subVectors(n,bd).applyQuaternion(wd).multiplyScalar(1/t),fr.y<-.9||fr.y>1.4)return 0;let[i,s]=Tw(fr.y,e);return Math.max(0,1-Math.hypot(fr.x/i,(fr.z-.07)/s))}function Ed(n,t,e){let i=n.hand[t],s=n.root.scale.x;i.n0||(i.n0=i.n.clone());let r=e.nd?e.w:0,o=e.cont?1-Math.exp(-e.dt/(e.fast?.05:.13)):1;i.el.getWorldQuaternion(rA);let a=[0,0];r>0&&(a=yg(i,rA,e.nd,i.al||0));let A=a[0]*r,l=a[1]*r+(e.flex||0),c=e.cont?12*e.dt:9;i.al=(i.al||0)+xs((A-(i.al||0))*o,-c,c),i.be=(i.be||0)+xs((l-(i.be||0))*o,-c,c),vg(i,i.al,i.be);let f=e.T?e.wt:0,h=i.wr=e.cont?(i.wr||0)+xs(f-(i.wr||0),-e.dt/.18,e.dt/.13):f,d=i.dv||(i.dv=new E);f>0?Yn.subVectors(e.T,e.P):Yn.set(0,0,0),Yn.sub(d);let p=(f>.5?18:11)*e.dt,x=Yn.length();e.cont&&x>p&&Yn.multiplyScalar(p/x),d.add(Yn),i.sh.getWorldQuaternion(kn),$i.setFromMatrixPosition(i.sh.matrixWorld),mo.setFromMatrixPosition(i.el.matrixWorld),Lr.setFromMatrixPosition(i.hd.matrixWorld),i.sp.getWorldQuaternion(qo),wd.copy(qo).invert(),bd.setFromMatrixPosition(i.sp.matrixWorld);let g=h>.001,m=n.build||0,y=wd.clone(),P=Hi.subVectors(mo,$i).length(),M=Rs.subVectors(Lr,mo).length();for(let C=0;C<2;C++){g?(uo.copy(i.pc).multiplyScalar(s).applyQuaternion(i.hd.quaternion).applyQuaternion(rA),uo.negate().add(e.P).add(d),h<1&&uo.lerpVectors(Lr,uo,Yo(h))):uo.copy(Lr);let b=Md(uo,s,m);if(b>0){let w=1/Math.max(.25,1-b);fr.x*=w,fr.z=.07+(fr.z-.07)*w,uo.copy(fr).multiplyScalar(s).applyQuaternion(qo).add(bd)}Yn.subVectors(uo,$i);let v=Yn.length();Yn.multiplyScalar(1/Math.max(1e-6,v)),v=xs(v,Math.abs(P-M)+.02,P+M-.004),Hi.subVectors(mo,$i),Nr.copy(Hi).addScaledVector(Yn,-Hi.dot(Yn)),Nr.length()<.03&&Nr.set(0,-1,0).addScaledVector(Yn,Yn.y),Nr.normalize();let I=xs((P*P+v*v-M*M)/(2*P*v),-1,1),T=Math.sqrt(1-I*I);if(C===0){pl.set(i.s,-.15,-.1).applyQuaternion(qo),pl.addScaledVector(Yn,-pl.dot(Yn)).normalize();let w=Math.atan2(Ur.crossVectors(Nr,pl).dot(Yn),Nr.dot(pl)),U=0,D=9;for(let N=0;N<=6;N++){Mg.copy(Nr).applyAxisAngle(Yn,w*N/6),Rs.copy($i).addScaledVector(Yn,P*I).addScaledVector(Mg,P*T),Lr.copy($i).addScaledVector(Yn,v);let F=Md(_g.lerpVectors($i,Rs,.8),s,m)*.5;for(let G of[0,.25,.5,.72])F=Math.max(F,Md(_g.lerpVectors(Rs,Lr,G),s,m));if(F<D-.01&&(D=F,U=N/6),F<.04)break}if(i.lm=e.cont?(i.lm||0)+xs(U-(i.lm||0),-3*e.dt,9*e.dt):U,!g&&!(b>0)&&i.lm<.002)return;Lr.setFromMatrixPosition(i.hd.matrixWorld),Nr.applyAxisAngle(Yn,w*i.lm)}if(Rs.copy($i).addScaledVector(Yn,P*I).addScaledVector(Nr,P*T),Ur.subVectors(Rs,$i).normalize(),Hi.normalize(),vs.setFromUnitVectors(Hi,Ur),aA.subVectors(Lr,mo).applyQuaternion(vs).normalize(),kn.premultiply(vs),Ur.copy($i).addScaledVector(Yn,v).sub(Rs).normalize(),ts.setFromUnitVectors(aA,Ur),rA.premultiply(vs).premultiply(ts),mo.copy(Rs),Lr.copy($i).addScaledVector(Yn,v),r>0&&C===0&&!e.cont&&(a=yg(i,rA,e.nd,i.al),i.al=a[0]*r,i.be=a[1]*r+(e.flex||0)),vg(i,i.al,i.be),!g)break}i.sh.quaternion.copy(y).multiply(kn),i.el.quaternion.copy(qo.copy(kn).invert()).multiply(rA)}var ml=new E,po=new E,$f=new E,Fr=new E,oA=new E,th=new E,Pw=new E,Rw=n=>n>10.16||n<8.35?-9:.75-.3*xs((9.85-n)/1.45,0,1);function bg(n,t,e,i,s){let r=n.hand[t],o=Pw.copy(e);if(i.T&&i.wt>0&&o.lerp(i.T,i.wt),ml.set(o.x-s.x,0,o.z-s.z),o.y<8||ml.length()>1.9)return!1;mo.setFromMatrixPosition(r.el.matrixWorld),$i.setFromMatrixPosition(r.sh.matrixWorld);let a=p=>{let x=-9;for(let g of[.35,.55,.75,.9,1,1.08])th.lerpVectors(mo,p,g),x=Math.max(x,(Rw(th.y)+.17-Math.hypot(th.x-s.x,th.z-s.z))/Math.min(1,g));return x},A=a(o);if(A<-.35)return!1;po.set($i.x-s.x,0,$i.z-s.z),po.length()<.2&&po.set(1,0,0),po.normalize(),$f.set(po.z,0,-po.x),Fr.set(r.s,0,0).applyQuaternion(r.sp.getWorldQuaternion(qo)),$f.dot(Fr)<0&&$f.negate();let l=Yo((ml.dot(po)+.25)/.7),c=ml.length();Fr.copy($f).addScaledVector(po,.35).normalize().multiplyScalar(1-l),c>.001&&Fr.addScaledVector(ml,l/c),Fr.normalize();let f=Math.max(c,.75+.36);oA.set(s.x+Fr.x*f,o.y,s.z+Fr.z*f);for(let p=0;p<3;p++){let x=a(oA);if(x<=0)break;f+=x+.02,oA.set(s.x+Fr.x*f,o.y,s.z+Fr.z*f)}let h=Yo((A+.35)/.4),d=i.T?i.wt:0;return d>0&&oA.lerpVectors(i.T,oA,h),i.T=oA,i.wt=Math.max(d,h),!0}var Dw=[-.1,-.16,-.1],Iw=[1.25,1.55,.95],Bw=[0,.17,.04,-.09,-.24],Lw=new E(1,0,0),Sg=new E(0,0,1);function Cd(n,t,e,i,s,r,o,a){let A=n.hand[t],l=r&&A.fc?1-Math.exp(-o/.07):1,c=A.fc||(A.fc=[e,i,s,a||0]);c[0]+=(e-c[0])*l,c[1]+=(i-c[1])*l,c[2]+=(s-c[2])*l,c[3]+=((a||0)-c[3])*l,!(A.fl&&Math.abs(A.fl[0]-c[0])+Math.abs(A.fl[1]-c[1])+Math.abs(A.fl[2]-c[2])+Math.abs(A.fl[3]-c[3])<.004)&&(A.fl=c.slice(),A.f.forEach((f,h)=>f.forEach((d,p)=>{let x,g=0,m=c[0]+((h===0?1.1:h===4?1.05:0)-c[0])*c[3];h===0?(x=p===0?.25*m-.18*c[2]:p===1?.55*m-.05*c[2]:.8*m-.1*c[2],p===0&&(g=-A.s*.38*c[2])):(x=Dw[p]+Iw[p]*m*(.92+.05*h),p===0&&(g=-A.s*Bw[h]*(c[1]+(.7-c[1])*c[3]))),vs.setFromAxisAngle(Sg,g),ts.setFromAxisAngle(Lw,x),d.b.quaternion.copy(d.q0).multiply(vs).multiply(ts)})))}function Td(n){for(let t of["L","R"]){let e=n.hand[t];Hi.copy(zr).applyQuaternion(e.sh.quaternion);let i=Math.acos(xs(-Hi.y,-1,1));if(e.cl.quaternion.setFromAxisAngle(Sg,e.s*.36*Yo((i-.9)/1.9)),e.s1)for(let[s,r]of[[e.s1,1/3],[e.s2,2/3]])s.position.copy(e.sh.position),Nw(e,r,s.quaternion)}}function Pd(n){for(let t of["L","R"]){let e=n.hand[t];if(!e.s1)continue;Hi.copy(zr).applyQuaternion(e.sh.quaternion);let i=Yo((Math.acos(xs(-Hi.y,-1,1))-.9)/1.9);e.sh.position.set(e.s*(.74-.09*i),1.68+.17*i,0)}}function Nw(n,t,e){let i=n.s;kn.copy(n.sh.quaternion).multiply(n.q0i),kn.w<0&&kn.set(-kn.x,-kn.y,-kn.z,-kn.w),kn.w<.26&&-kn.x+i*kn.z<0&&kn.set(-kn.x,-kn.y,-kn.z,-kn.w),gs.set(kn.x,kn.y,kn.z);let s=gs.length();s>1e-6?gs.multiplyScalar(1/s):gs.set(1,0,0),vs.setFromAxisAngle(gs,2*Math.acos(xs(kn.w,-1,1))*t),Rs.copy(n.a0).applyQuaternion(kn),gs.crossVectors(n.a0,Rs);let r=gs.length(),o=Math.atan2(r,n.a0.dot(Rs));r>1e-6?gs.multiplyScalar(1/r):gs.set(0,0,1),ts.setFromAxisAngle(gs,o).invert().multiply(kn);let a=2*Math.atan2(ts.x*n.a0.x+ts.y*n.a0.y+ts.z*n.a0.z,ts.w);for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;a*i>1.92&&(a-=i*2*Math.PI),ts.setFromAxisAngle(gs,o*t),gl.setFromAxisAngle(n.a0,a*t),ts.multiply(gl),e.copy(vs).slerp(ts,.5)}var xl=new E,vl=new E,Rd=new E,Jo=new E,Or=new E,yl=new E,Dd=new E,kr=new E,nh=new He,Eg=new He,ih=new He,sh=new He,Cg=new He,Tg=new He,Uw=new E(1,0,0),Gs=(n,t,e)=>Math.max(t,Math.min(e,n)),Id=[[.02,-.225,.76],[.02,-.282,.47],[.02,-.282,-.22]],_l=(n,t)=>Id.map(e=>kr.fromArray(e).applyMatrix4(n.legs[t].an.matrixWorld).y);function Bd(n,t,e,i,s){let r=n.legs[t];xl.setFromMatrixPosition(r.hp.matrixWorld),vl.setFromMatrixPosition(r.kn.matrixWorld),Rd.setFromMatrixPosition(r.an.matrixWorld),Jo.copy(Rd),Jo.y+=e,Jo.x+=i||0,Jo.z+=s||0;let o=yl.subVectors(vl,xl).length(),a=Dd.subVectors(Rd,vl).length();Or.subVectors(Jo,xl);let A=Gs(Or.length(),Math.abs(o-a)+.02,o+a-.004);Or.normalize(),kr.copy(yl).addScaledVector(Or,-yl.dot(Or)),kr.length()<.02&&kr.set(Math.sin(n.yaw),0,Math.cos(n.yaw)).addScaledVector(Or,-kr.dot(Or)),kr.normalize();let l=Gs((o*o+A*A-a*a)/(2*o*A),-1,1),c=Math.sqrt(1-l*l);r.hp.getWorldQuaternion(ih),r.kn.getWorldQuaternion(sh),r.an.getWorldQuaternion(Cg),r.hp.parent.getWorldQuaternion(Tg),yl.normalize(),kr.multiplyScalar(o*c).addScaledVector(Or,o*l).normalize(),nh.setFromUnitVectors(yl,kr),Dd.normalize().applyQuaternion(nh),vl.copy(xl).addScaledVector(kr,o),Jo.copy(xl).addScaledVector(Or,A).sub(vl).normalize(),Eg.setFromUnitVectors(Dd,Jo),ih.premultiply(nh),sh.premultiply(nh).premultiply(Eg),r.hp.quaternion.copy(Tg.invert()).multiply(ih),r.kn.quaternion.copy(ih.invert()).multiply(sh),r.an.quaternion.copy(sh.invert()).multiply(Cg)}var Pg=[Id[1],Id[2]],Ml=new E,wl=new E,rh=new E;function zw(n,t,e,i,s,r,o){let a=e.k||(e.k={on:!1,bl:!1,j:0,y:0,P:new E,o:new E,A:[new E,new E],has:!1}),A=n.legs[t].an.matrixWorld,l=n.root.scale.x;if(Ml.fromArray(Pg[0]).applyMatrix4(A),wl.fromArray(Pg[1]).applyMatrix4(A),!i||!a.has||s<1e-5){(s>=1e-5||!a.has)&&(a.o.set(0,0,0),a.y=0,a.on=a.bl=!1,a.has=!0,a.A[0].copy(Ml),a.A[1].copy(wl)),(a.o.lengthSq()>1e-5||a.y<-.003)&&Bd(n,t,a.y,a.o.x,a.o.z);return}let c=Ml.y<=wl.y?0:1,f=c?wl:Ml,h=Math.hypot(f.x-a.A[c].x,f.z-a.A[c].z)/s,d=(o<1.5?.38:.55)*l;a.bl&&a.o.length()<.06&&(a.bl=!1),!r&&!a.bl&&f.y<(a.on?.13:.08)*l&&h<.6*o+1.8?((!a.on||a.j!==c)&&(a.on=!0,a.j=c,a.P.copy(f).add(a.o)),rh.subVectors(a.P,f),rh.y=0,rh.length()>d?(a.on=!1,a.bl=!0):a.o.copy(rh)):a.on=!1,a.on||a.o.multiplyScalar(Math.exp(-s/(a.bl?.1:.07))),a.A[0].copy(Ml),a.A[1].copy(wl);let p=a.o.length(),x=a.on?-Math.max(0,f.y-.01):0;a.y+=Gs(x-a.y,-1.6*s,1.6*s),(p>.003||a.y<-.003)&&Bd(n,t,a.y+(a.bl?Math.min(.1,p*.4):0),a.o.x,a.o.z)}function Ld(n,t,e,i){let s=n.mo||(n.mo={}),r=n.root.scale.x;n.root.updateMatrixWorld(!0);let o={L:_l(n,"L"),R:_l(n,"R")},a=Math.min(o.L[1],o.L[2],o.R[1],o.R[2])-n.root.position.y,A=i||n.root.position.y>.04,l=t&&s.gx!=null&&e>1e-5?Math.hypot(n.root.position.x-s.gx,n.root.position.z-s.gz)/e:0;if((e>1e-5||s.gx==null)&&(s.gx=n.root.position.x,s.gz=n.root.position.z),!t||s.gm==null)s.gm=A?.05:Gs(a,-.2,.45),s.go=-s.gm,s.gu=0,s.jt=0,s.gh=a;else{s.gu=A||a<s.gm+.07?0:(s.gu||0)+e,a<s.gm+.07?s.jt=0:(s.jt>0||l>8&&e>1e-5&&(a-s.gh)/e>2.2)&&(s.jt=(s.jt||0)+e);let c=Gs((l-7)/3,0,1),f=s.jt>0&&s.jt<.3,h=f?0:Math.max(1-c,Gs((s.gu-.2)/.1,0,1));!A&&!f&&(a<s.gm+.2||h>0)&&(s.gm=a<s.gm?Math.max(a,s.gm-(1.6+h)*e):Math.min(a,s.gm+(.5+2.3*h)*e)),s.gh=a;let d=-Gs(s.gm,-.16,.5),p=(.9+1.1*h)*e;s.go+=Gs(d-s.go,-p,p)}Math.abs(s.go)>.002&&(n.pelvis.position.y+=s.go/r,n.root.updateMatrixWorld(!0),o={L:_l(n,"L"),R:_l(n,"R")});for(let c of["L","R"]){let f=o[c],h=Math.min(f[1],f[2]),d=s["f"+c]||(s["f"+c]={d:0,t:0}),p=h<0?-h:0;d.d=!t||p>d.d?p:Math.max(p,d.d-1.5*e),d.d>.003&&(Bd(n,c,d.d),n.legs[c].hp.updateMatrixWorld(!0)),zw(n,c,d,t,e,A,l),n.legs[c].hp.updateMatrixWorld(!0);let x=n.legs[c].to;if(!x)continue;let g=_l(n,c),m=1-Gs((g[1]-.1)/.22,0,1),y=g[0]<.01?Math.asin(Gs((.01-g[0])/(.31*r),0,.8))*m:0;d.t=t?d.t+Gs(y-d.t,-9*e,14*e):y,x.quaternion.setFromAxisAngle(Uw,-d.t)}}var bl={fps:30,bones:["pelvis","spine","neck","head","shL","elL","shR","elR","hpL","knL","anL","hpR","knR","anR"],src:"CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), BVH: cgspeed",clips:{walk:{n:64,loop:!0,fps:60,speed:5.17,ev:{},desc:"marsz",file:"007/07_01",p:"RACxDOX/QwCrDN3/QgCnDNb/PgChDNL/OwCZDMz/OACRDMz/NQCIDM3/MQB/DNH/LQB4DNT/KQBuDNr/JQBhDOL/HgBXDOr/GABNDPf/EwBLDAYADgBMDBQABwBODCIAAQBQDC0A9/9XDDQA7f9iDDoA4/9wDDwA2v9/DDsA1P+QDDUAz/+iDC8Ayv+zDCkAxf/ADCIAwP/LDBwAvf/TDBYAuv/VDA0Auv/SDAUAt//LDPv/uf/BDPP/uf+3DOv/vP+xDOX/vf+rDN3/vv+nDNb/wv+hDNL/xf+ZDMz/yP+RDMz/y/+IDM3/z/9/DNH/0/94DNT/1/9uDNr/2/9hDOL/4v9XDOr/6P9NDPf/7f9LDAYA8v9MDBQA+f9ODCIA//9QDC0ACQBXDDQAEwBiDDoAHQBwDDwAJgB/DDsALACQDDUAMQCiDC8ANgCzDCkAOwDADCIAQADLDBwAQwDTDBYARgDVDA0ARgDSDAUASQDLDPv/RwDBDPP/RwC3DOv/",q:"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"},jog:{n:46,loop:!0,fps:60,speed:11.62,ev:{},desc:"trucht",file:"009/09_02",p:"BgAYDO//BQAmDN7/AgA1DNP/AABVDNH//f97DNL/+v+gDNn/+v/GDNX/+f/oDPP/+v8FDf//+v8dDQwA+v8vDRYA+/86DRkA+/89DR4A/f8zDR0A//8gDSQAAQAIDSoAAgDjDC8AAgC+DDkA//+UDDwA/P92DDkA/v9QDCwA/v82DBwA+/8fDAYA+v8YDO//+/8mDN7//v81DNP/AABVDNH/AwB7DNL/BgCgDNn/BgDGDNX/BwDoDPP/BgAFDf//BgAdDQwABgAvDRYABQA6DRkABQA9DR4AAwAzDR0AAQAgDSQA//8IDSoA/v/jDC8A/v++DDkAAQCUDDwABAB2DDkAAgBQDCwAAgA2DBwABQAfDAYA",q:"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"},run:{n:44,loop:!0,fps:60,speed:18.26,ev:{},desc:"bieg bez pi\u0142ki",file:"102/102_10",p:"/v9VDPH//v9eDNz///93DNH/AQCXDNH///+3DNv////UDOj/AgDnDPH/BwD2DPr/CgD/DAEACQAMDQoABAASDRUAAAAODRsA+/8ADR8A9//mDCYA9//ODC4A+P+/DDoA/P+5DEYA//+sDE8AAwCODE4ABgB0DEAAAABRDCEAAABMDAkAAgBVDPH/AgBeDNz/AQB3DNH///+XDNH/AQC3DNv/AQDUDOj//v/nDPH/+f/2DPr/9v//DAEA9/8MDQoA/P8SDRUAAAAODRsABQAADR8ACQDmDCYACQDODC4ACAC/DDoABAC5DEYAAQCsDE8A/f+ODE4A+v90DEAAAABRDCEAAABMDAkA",q:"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"},dribble:{n:64,loop:!0,speed:4.39,ev:{drib:[[.1,1,.467],[.967,1,1.333],[1.867,1,2.1]]},desc:"kozio\u0142 w marszu do przodu",file:"006/06_02",p:"lgAEDSUAgQD0DBwAawDgDBcAWADGDCMAPgDADDwAKQDHDFcAEwDMDGgA9v/bDHMA5P/sDHEA1v/5DGwAxv8HDWIAu/8GDU8Ar//8DD4Apv/1DCwAn//0DB0Amv/zDBIAnv/2DBQAo//tDA4Arf/dDA8Avf/SDB4A1f/RDDMA7f/TDEMAAwDaDE8AEgDoDE8AIgD6DFAALwAJDUkAOwANDUMAQwAHDTcARgACDSkARgACDSEAQAABDR0ANQAADR0AIgD4DCMADgDmDC0A9v/SDEUA2f/WDGIAw//eDHYAsv/tDIYAo//9DIMAoP8XDYIApf8uDX8Ar/8zDXQAu/8vDWEAyP8sDVYA1/8lDUQA6/8YDS4AAwAQDSUAGAAEDRsANQD1DBoAUADjDB8AbQDfDDoAggDcDE4AmADgDF8AqQDvDG0ApgACDXIAmgATDXAAjAAZDW0AdAAWDV8AVwAHDVMASgAEDUkAUQAGDUMAaQALDT8AhQAODTsAmAANDTAA",q:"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"},cross:{n:81,loop:!0,speed:4.27,ev:{drib:[[.533,1,.8],[1.133,0,1.433],[1.8,1,2.1],[2.433,1,2.667]]},desc:"nisko, szybko, zmiany r\u0119ki (crossover)",file:"006/06_13",p:"EAGzC4v+QQGvC+H+RQG1CzD/PgG9C3T/JgHGC6H/CAHNC7z/8ADeC8z/0QDkC9P/rgDuC9v/hQAKDOn/XwBFDAMAOQB3DCIAFgCLDE0A9v+ZDHYA4P+BDJ0Azf80DLcAxv/wC7EAyv/AC54A0f+bC4AA5P98C2cA8v9sC1IAAgBxC1IAFQB5C1sANAB8C30AYwBnC6IAigBWC8EAogBhC9gApgBwC9UAowCKC8sAlgC1C70AggDcC60AXwD8C6AAMgAWDKYABgAeDLQA0v8GDM0AoP/MC/EAZP9tCxgBNf8RCyQBG//VChgBD/+1CvcACv+mCrwADP+yCogAD//JClQAE//iCjAALP/9CigAUP8OCy0Aff8UC0kAsP8SC3IA1v8GC4wA+v8DC6MAIAAPC5oAPAAyC3oAWABmC1QAaQCYCzAAVQC/CwIAMADxC9f/BQAoDLP/3f9ZDJ7/sv92DIb/kP99DIb/c/9oDIT/Yv89DIn/Xf8QDJT/X//yC6f/XP/eC7j/YP/UC8P/gf/PC8n/v//ZC9L/GADkC97/dgADDOz/vwAgDP//4QA8DAkA9gBnDB4ACQGBDDsABAF3DEgA4ABVDC0AsQAZDN//jADdC3L/ewC2C/D+kACuC47+zACxC2P+",q:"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"},jumpShot:{n:70,loop:!1,speed:3.05,ev:{release:1.367,peak:1.333,dip:.933},desc:"rzut z wyskoku",file:"124/124_05",p:"7//UDAgA1//SDAwAxf/QDAwAu//MDAcAtP/GDP3/r/+/DOz/q/+3DNP/qP+tDLf/qP+dDJv/rP+JDIL/sf9wDHH/qf9XDGf/nP89DGH/k/8jDF7/kf8LDF7/mv/8C2P/rf/3C2//x//+C4H/6v8SDJH/HwAvDKD/WgBEDKz/iQBCDLH/swAqDLP/4QADDL3/EAHUC9T/MgGdC/n/QAFVCygALQEIC10ACAHbCpAA4gD6CsIAwABtC/AApAAvDBcBiwArDTUBewArDkgBbwADDz0BZgC4DxsBWwBMEAkBSAC8EAIBNAALEfoAHwA8Ee8ABwBPEeQA8P9EEdcA3/8XEcoA0//FEL0Ay/9PEK4AxP+2D6AAvv/7DpEAuf8fDn8AtP8tDV4Aov9ZDDIAlf/RCw0Anv+WC/P/sP+XC+n/wP/LC/P/zf8BDAEA1/8rDAkA3v9GDAYA4P9VDP3/3f9hDPP/2v9sDOj/1v98DOP/0v+QDOL/0f+nDOX/0/+/DOv/1f/VDPH/1//lDPb/2P/xDPv/2f/4DPz/2//8DPr/3/8ADfT/",q:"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"},layup:{n:76,loop:!1,speed:8.76,ev:{release:1.533,peak:1.533,dip:1.033},desc:"lay-up",file:"124/124_06",p:"7/9EDDv/IAAqDEn/UgAQDFL/gADwC1j/mgDLC17/kQCmC2H/YwCAC2P/FABZC2b/s/8xC3D/Uv8LC4b/D//qCqb/9P7fCsj//v7gCuj/HP/lCgYAR//qChYAev/qChcArf/kCgUA3P/UCuL/CgC8Crb/QgCgCor/kACZCnX/+AC4CpD/dQHkCt7/+AEOC1MAZgI2C9sAqgJIC1sBwQJIC8gBrwIeCyICZgLbCmQC6wGXCokCYQFsCqYCzwBfCsQCKwBoCuYCrP/WCuwCTv+pC9sC//7GDLYCuP77DX8Ch/4hDwcCbf4qEGUBZ/4aEe8AbP4DEq0AbP7REo8Aaf57E5oAZ/4FFLgAZf5rFMsAYf6qFMgAXP7AFKkAWf6rFGMAYf5sFPf/e/4FFHX/pP54E+7+z/7LEpb+5v7/EZv+5v4TEeH+0/4JEDr/tv7dDn//mP6JDZj/ff47DHL/ef5PCyP/pv6zCsP+A/9+Cnz+Zv+KCkj+uP/ECjD+8v8aCzL+GgBzC0b+NgC8C2b+RQD5C43+RQAqDLH+MABNDOH+KwBkDAn/XQBrDBH/qABiDAP//ABKDOX+XgEmDLz+ygEFDI/+LgL1C2j+",q:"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"},slide:{n:35,loop:!0,speed:7.66,ev:{},desc:"krok obronny w bok",file:"102/102_27",p:"OP9WCzsAOf9nC0AATf9qCywAi/9HC/j/9f8DC7v/cACzCpz/rwB0Cq3/sgBbCtP/twBlCvL/ugCEChsAqgDBCkEAgQAaC1UAPgBkCzwA6P+nCw4An//fC93/bP/xC7L/Sv/oC5v/P//RC4z/WP+dC4j/kf82C5r/yv/wCrT/6P+vCtL/CQBlCuL/FwBNCuz/FgA+Cvr/+/9nCg8AvP+mCikAef/xCi4AQv85CyUAHP99CxoAFf+jCxgAGP+nCxcAMv+RCxgAQv9/CyQATv9YCyoA",q:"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"},spin:{n:44,loop:!1,speed:8.9,ev:{},desc:"piruet z pi\u0142k\u0105",file:"102/102_11",p:"vfvkDKf+PvzKDJz++/zrDL/+l/0YDRH/Jf5ODYz/wf6pDSkAXv/xDcsAAgAXDnoBrAAgDh0ChAEEDqQCdQLeDfYC6wObDZMD6gSDDXYDfgU3DdcCrQULDdsBhgX9DKYADAXzDGj/WwQIDVX+igNMDYz9mwKTDRL9sAHkDdz85QBDDub8PQCkDh/9uv/cDnX9VP/iDtT9Cf+6Dir+3v54Dn3+xP5HDsn+v/5SDhj/wP52Dmj/yf6lDr7/5P7DDgQA+v6xDi0AG/94Dk4AXf8mDlwAmv8RDnEA0/8DDnMADAAyDo4AQwBhDrsAegCYDhQBtADTDqcBAQH2DlwCVQH9Dh8DtgHbDtYD",q:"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"},pass:{n:35,loop:!1,speed:.18,ev:{release:.567},desc:"podanie obur\u0105cz sprzed klatki",file:"015/15_12",p:"/v/wDPr////xDPv/AQDwDP7/AQDsDAIABgDkDAcACADYDA4ACADLDBMACgDCDBwABgDCDCYAAwDODCoA///jDCoA/v/zDB0AAAD8DAIAAwD/DOD///8CDcb//v8CDbf///8DDbf///8HDcP///8JDdP/+/8HDd7/+v8EDef/+f//DO//+P/7DPf/9//4DAAA9v/3DAcA9//1DBAA9f/xDBUA9//sDCAA9f/mDCAA/f/iDCgAAADfDCEA///hDBoABADkDBsACQDoDBIADADtDA8A",q:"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"}}};var es=bl.bones.length;function Rg(n,t){let e=atob(n),i=new Uint8Array(e.length);for(let o=0;o<e.length;o++)i[o]=e.charCodeAt(o);let s=new Int16Array(i.buffer),r=new Float32Array(s.length);for(let o=0;o<s.length;o++)r[o]=s[o]/t;return r}var Jn={};for(let[n,t]of Object.entries(bl.clips))Jn[n]={name:n,n:t.n,loop:t.loop,speed:t.speed,ev:t.ev,fps:t.fps||bl.fps,dur:t.n/(t.fps||bl.fps),p:Rg(t.p,1e3),q:Rg(t.q,32767)};var Xs=new He,Dg=new He;function Zo(){return{q:Array.from({length:es},()=>new He),p:new E(0,3.3,0)}}function Ds(n,t,e){let i=t*n.fps,s,r,o;n.loop?(i=(i%n.n+n.n)%n.n,s=Math.floor(i),r=(s+1)%n.n,o=i-s):(i=Math.max(0,Math.min(n.n-1,i)),s=Math.floor(i),r=Math.min(n.n-1,s+1),o=i-s);for(let A=0;A<es;A++)Xs.fromArray(n.q,(s*es+A)*4),Dg.fromArray(n.q,(r*es+A)*4),e.q[A].slerpQuaternions(Xs,Dg,o);let a=n.p;return e.p.set(a[s*3]+(a[r*3]-a[s*3])*o,a[s*3+1]+(a[r*3+1]-a[s*3+1])*o,a[s*3+2]+(a[r*3+2]-a[s*3+2])*o),e}var kw=[0,1,2,3,6,7,4,5,11,12,13,8,9,10],AA={q:Array.from({length:es},()=>new He),p:new E};function Nd(n){for(let t=0;t<es;t++)AA.q[t].copy(n.q[t]);AA.p.copy(n.p);for(let t=0;t<es;t++){let e=AA.q[kw[t]];n.q[t].set(e.x,-e.y,-e.z,e.w)}return n.p.set(-AA.p.x,AA.p.y,AA.p.z),n}function Ko(n,t){for(let e=0;e<es;e++)n.q[e].copy(t.q[e]);return n.p.copy(t.p),n}for(let n of Object.values(Jn)){let t={q:Array.from({length:es},()=>new He(0,0,0,0)),p:new E};for(let e=0;e<n.n;e++)for(let i=0;i<es;i++){Xs.fromArray(n.q,(e*es+i)*4);let s=t.q[i],r=e&&s.x*Xs.x+s.y*Xs.y+s.z*Xs.z+s.w*Xs.w<0?-1:1;s.set(s.x+Xs.x*r,s.y+Xs.y*r,s.z+Xs.z*r,s.w+Xs.w*r)}for(let e=0;e<es;e++)t.q[e].normalize();for(let e=0;e<n.n;e++)t.p.x+=n.p[e*3]/n.n,t.p.y+=n.p[e*3+1]/n.n,t.p.z+=n.p[e*3+2]/n.n;n.mean=t}function Hr(n,t,e){if(e<=0)return n;for(let i=0;i<es;i++)n.q[i].slerp(t.q[i],Math.min(1,e));return n.p.lerp(t.p,Math.min(1,e)),n}var Hw=n=>[n.pelvis,n.spine,n.neck,n.head,n.arms.L.sh,n.arms.L.el,n.arms.R.sh,n.arms.R.el,n.legs.L.hp,n.legs.L.kn,n.legs.L.an,n.legs.R.hp,n.legs.R.kn,n.legs.R.an];function vi(n,t,e,i,s){if(e<=0&&!(i>0)&&!(s>0))return;let r=n._mb||(n._mb=Hw(n)),o=s!=null?s:e;for(let a=0;a<es;a++){let A=a>=4&&a<=7&&i!=null?i:a===0||a>=8?o:e;A>0&&r[a].quaternion.slerp(t.q[a],Math.min(1,A))}o>0&&n.pelvis.position.lerp(t.p,Math.min(1,o))}var $o={time:{value:0},cheer:{value:0},home:{value:1}},ah=new qe,go=new He,xo=new E,vo=new E,Ud=new E(0,1,0),oh=new le;function Sl(n,t,e,i,s,r,o,a){return go.setFromAxisAngle(new E(1,0,0),s||0),xo.set(r||1,o||1,a||1),vo.set(t,e,i),n.applyMatrix4(ah.compose(vo,go,xo))}var Ah=(n,t,e,i,s,r,o)=>Sl(new Pn(n,t,e),i,s,r,o),Ig=n=>(n.deleteAttribute("uv"),n),Vw=n=>Ja(n.map(Ig)),ns=(n,t,e)=>new E(n,t,e);function zi(n,t,e){Ig(n);let i=n.attributes.position.count,s=new Float32Array(i*2);for(let r=0;r<i;r++)s[r*2]=t,s[r*2+1]=e;return n.setAttribute("aPart",new Ne(s,2)),n}function jo(n,t,e,i,s,r){let o=new E().subVectors(t,n),a=o.length(),A=new hs(i,e,a,s,1,!r);return go.setFromUnitVectors(Ud,o.normalize()),vo.addVectors(n,t).multiplyScalar(.5),xo.set(1,1,1),A.applyMatrix4(ah.compose(vo,go,xo))}var Gw=(n,t)=>new zA(n.map(([e,i])=>new Ie(e,i)),t);function Fd(n,t,e,i,s,r){let o=Ah(n,t,e,i,s,r),a=Array.from(o.index.array);return o.clearGroups(),o.setIndex([...a.slice(0,18),...a.slice(24,30)]),o}function Xw(n){let t=[];if(n===2)return t.push(zi(Fd(.85,1.4,.55,0,2.3,-.05),0,0),zi(new Zi(.31,5,3).translate(0,3.3,0),1,0),zi(Fd(.8,.35,1,0,1.62,.4),3,2),zi(Fd(.7,1.3,.3,0,.9,.95),3,3)),Ja(t);let e=n===0,i=e?7:6,s=e?6:5;t.push(zi(Sl(Gw(e?[[.05,0],[.35,.04],[.385,.5],[.45,1.12],[.37,1.32],[.13,1.39]]:[[.05,0],[.36,.05],[.41,.62],[.45,1.12],[.3,1.36]],i),0,1.64,-.06,-.07,1,1,.62),0,0)),t.push(zi(Sl(new Zi(.29,i,5),0,3.38,-.02,0,1,1.12,1),1,0)),t.push(zi(Sl(new Zi(.305,i,2,0,Math.PI*2,0,Math.PI*.42),0,3.41,-.05,0,1,1.12,1),2,0)),e&&t.push(zi(jo(ns(0,2.94,-.08),ns(0,3.2,-.05),.12,.11,6,!1),1,0));for(let r of[1,-1])e?(t.push(zi(jo(ns(r*.5,2.9,-.04),ns(r*.54,2.5,-.02),.115,.105,s,!1),0,1)),t.push(zi(jo(ns(r*.54,2.52,-.02),ns(r*.56,1.98,0),.1,.09,s,!1),5,1)),t.push(zi(Sl(new Zi(.1,5,2),r*.47,1.95,.88,0,.75,.55,1.2),1,1))):t.push(zi(jo(ns(r*.52,2.9,-.03),ns(r*.56,1.98,0),.11,.09,s,!1),5,1)),t.push(zi(jo(ns(r*.56,1.98,-.06),ns(r*.48,1.96,.8),.085,.07,s,!1),5,1)),t.push(zi(jo(ns(r*.21,1.68,-.05),ns(r*.22,1.68,1),.16,.14,s,!1),3,2)),t.push(zi(jo(ns(r*.22,1.84,1),ns(r*.22,e?.16:.08,1.04),.125,.1,s,e),3,3)),e&&t.push(zi(Ah(.22,.16,.46,r*.22,.08,1.12),4,3));return Ja(t)}var Ww=()=>Vw([Ah(1.5,.22,1.2,0,1.42,-.12),Ah(1.5,1.25,.16,0,2.12,-.8)]);function Qw(n){let t=new Fo({color:"#ffffff"});return t.onBeforeCompile=e=>{e.uniforms.uTime=$o.time,e.uniforms.uCheer=$o.cheer,e.uniforms.uHome=$o.home,e.uniforms.uSelf={value:n},e.vertexShader=`attribute vec2 aPart;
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
 totalEmissiveRadiance += diffuseColor.rgb * uSelf;`)},t}function ta(n,t){let e=new Qn,i=t.self||[.72,.62,.48],s=r=>r-Math.floor(r);for(let r of[0,1,2]){let o=n.filter(f=>f.d===r);if(!o.length)continue;let a=Xw(r),A=o.length,l=[0,1,2,3].map(()=>new Float32Array(A*4)),c=new er(a,Qw(i[r]),A);o.forEach((f,h)=>{let d=f.sc||1,p=.93+.16*s(f.ph*5.31),x=.95+.1*s(f.ph*3.17);go.setFromAxisAngle(Ud,f.yaw),vo.set(f.x,f.y,f.z),xo.set(d*p,d*x,d*p),c.setMatrixAt(h,ah.compose(vo,go,xo));let g=(m,y,P)=>{oh.set(y).multiplyScalar(f.k),m[h*4]=oh.r,m[h*4+1]=oh.g,m[h*4+2]=oh.b,m[h*4+3]=P};g(l[0],f.shirt,f.ph),g(l[1],f.skin,f.fan),g(l[2],f.hair,(f.sleeve?1:0)+(f.bald?2:0)),g(l[3],f.pants,f.k)}),l.forEach((f,h)=>a.setAttribute("c"+h,new eo(f,4))),c.frustumCulled=!1,c.castShadow=!!t.shadow&&r===0,c.receiveShadow=!1,e.add(c)}if(t.chairs){let r=t.chairs,o=Ww(),a=new Fo({color:t.chairCol||"#1a2030"}),A=new er(o,a,r.length);r.forEach((l,c)=>{go.setFromAxisAngle(Ud,l.yaw),vo.set(l.x,l.y,l.z),xo.set(1,1,1),A.setMatrixAt(c,ah.compose(vo,go,xo))}),A.frustumCulled=!1,e.add(A)}return e}function zd(n,t,e){let i=[],a=[[n-e,t-e,0],[-(n-e),t-e,Math.PI/2],[-(n-e),-(t-e),Math.PI],[n-e,-(t-e),Math.PI*1.5]];for(let[A,l,c]of a)for(let f=0;f<=24;f++){let h=c+Math.PI/2*f/24;i.push([47+A+e*Math.cos(h),25+l+e*Math.sin(h),h])}return i.push(i[0]),i}function qw(n,t,e){let i=[],s=e;for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[A,l]=n[r],c=Math.hypot(A-o,l-a);if(!(c<1e-6)){for(;s<=c;){let f=s/c,h=o+(A-o)*f,d=a+(l-a)*f,p=-(l-a)/c,x=(A-o)/c;p*(47-h)+x*(25-d)<0&&(p=-p,x=-x),i.push({x:h,z:d,nx:p,nz:x}),s+=t}s-=c}}return i}function Yw(n){let t=Math.abs(n.x-47),e=Math.abs(n.z-25);return t<54&&e>30?t%22<1.7:e<32&&t>52?e%22<1.7:(Math.atan2(n.z-25,n.x-47)*60%24+24)%24<1.7}function Od(n,t,e){let i=[],s=[],r=[],{hw:o,hd:a,rad:A,depth:l,y0:c,y1:f,rows:h,sp:d,occ:p,detail:x,k0:g,k1:m}=n,y=l/h,P=(f-c)/h;for(let M=0;M<h;M++){let C=c+M*P,b=M*y,v=zd(o+b+1.15,a+b+1.15,A+b+1.15),I=M/Math.max(1,h-1),T=g+(m-g)*I,w=p[0]+(p[1]-p[0])*I;for(let U of qw(v,d,M%2*d*.5)){if(Yw(U))continue;let D=Math.atan2(U.nx,U.nz);n.chairs&&M<n.chairs&&s.push({x:U.x,y:C,z:U.z,yaw:D}),!(t()>w)&&i.push(ea(U.x,C,U.z,D+(t()-.5)*.3,M<x[0]?0:M<x[1]?1:2,T,t,e))}r.push([o+b,a+b,A+b,C,C+P,y])}return{seats:i,chairs:s,steps:r}}function ea(n,t,e,i,s,r,o,a){let A=o()<a.awayShare,l=A?a.away[Math.floor(o()*a.away.length)]:o()<.42?a.home[Math.floor(o()*a.home.length)]:a.mix[Math.floor(o()*a.mix.length)];return{x:n,y:t,z:e,yaw:i,d:s,k:r,ph:o(),fan:A?0:1,shirt:l,skin:a.skin[Math.floor(o()*a.skin.length)],hair:a.hair[Math.floor(o()*a.hair.length)],pants:a.pants[Math.floor(o()*a.pants.length)],sleeve:o()<.45,bald:o()<.12}}function kd(n,t){let e=[],i=[];for(let[o,a,A,l,c,f]of n){let h=zd(o,a,A),d=zd(o+f,a+f,A+f),p=Math.min(h.length,d.length),x=e.length/3;for(let g=0;g<p;g++)e.push(h[g][0],l,h[g][1],d[g][0],l,d[g][1],d[g][0],c,d[g][1]);for(let g=0;g<p-1;g++){let m=x+g*3,y=m+3;i.push(m,m+1,y,m+1,y+1,y,m+1,m+2,y+1,m+2,y+2,y+1)}}let s=new pn;s.setAttribute("position",new Ne(e,3)),s.setIndex(i),s.computeVertexNormals();let r=new Fo({color:t,side:Vn});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.35;`)},new De(s,r)}function cA(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]}function Jw(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function fA(n,t){let e=new hi(n);return e.colorSpace=Ln,t&&(e.wrapS=Ea),e.anisotropy=8,e}function Bg(n,t){let[s,r]=cA(2048,96),o=r.createLinearGradient(0,0,2048,0);o.addColorStop(0,n[0]),o.addColorStop(.5,n[1]),o.addColorStop(1,n[0]),r.fillStyle=o,r.fillRect(0,0,2048,96),r.fillStyle="rgba(0,0,0,0.28)",r.fillRect(0,0,2048,7),r.fillRect(0,89,2048,7),r.font="900 54px Figtree, Arial Black, Arial, sans-serif",r.textBaseline="middle",r.fillStyle="#ffffff";let a=30,A=0;for(;a<2048;){let l=t[A%t.length];r.fillText(l,a,96/2+2),a+=r.measureText(l).width+70,r.fillText("\u2022",a-46,96/2),A++}return fA(s,!0)}function Zw(){let[n,t]=cA(8,64),e=t.createLinearGradient(0,0,0,64);return e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.5,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,8,64),fA(n,!1)}function Gd(n,t,e,i){let s=[],a=[[n-e,t-e,0],[-(n-e),t-e,Math.PI/2],[-(n-e),-(t-e),Math.PI],[n-e,-(t-e),Math.PI*1.5]];for(let[A,l,c]of a)for(let f=0;f<=i;f++){let h=c+Math.PI/2*f/i;s.push([47+A+e*Math.cos(h),25+l+e*Math.sin(h)])}return s.push(s[0]),s}function Kw(n,t,e,i,s,r,o){let a=Gd(n,t,e,o),A=Gd(n+i,t+i,e+i,o),l=[],c=[],f=[],h=0;for(let p=0;p<a.length;p++)if(p&&(h+=Math.hypot(a[p][0]-a[p-1][0],a[p][1]-a[p-1][1])),l.push(a[p][0],s,a[p][1],A[p][0],r,A[p][1]),c.push(h/90,0,h/90,1),p){let x=2*(p-1);f.push(x,x+1,x+2,x+1,x+3,x+2)}let d=new pn;return d.setAttribute("position",new Ne(l,3)),d.setAttribute("uv",new Ne(c,2)),d.setIndex(f),d}function jw(n,t){let[s,r]=cA(1024,256);r.fillStyle="#0b0f18",r.fillRect(0,0,1024,256);let o=[...n.home,...n.home,...n.mix,...n.mix];for(let a=0;a<18;a++)for(let A=0;A<120;A++){if(t()<.2)continue;let l=(A+a%2*.5)/120*1024,c=256-(a+.5)/18*256;r.fillStyle=o[Math.floor(t()*o.length)],r.fillRect(l-2.5,c-4,5,7),r.fillStyle=n.skin[Math.floor(t()*n.skin.length)],r.fillRect(l-1.6,c-8,3.2,3.5)}return fA(s,!0)}function Hd(n,t,e,i,s,r){let o=Gd(n,t,e,r),a=[],A=[],l=[],c=0;for(let h=0;h<o.length;h++)if(h&&(c+=Math.hypot(o[h][0]-o[h-1][0],o[h][1]-o[h-1][1])),a.push(o[h][0],i,o[h][1],o[h][0],s,o[h][1]),A.push(c/60,0,c/60,1),h){let d=2*(h-1);l.push(d,d+2,d+1,d+1,d+2,d+3)}let f=new pn;return f.setAttribute("position",new Ne(a,3)),f.setAttribute("uv",new Ne(A,2)),f.setIndex(l),f}var Ws={tex:{value:null},mat:{value:new qe},k:{value:0},texel:{value:new Ie(1/512,1/512)}};function $w(n){let t=new cn({map:n,roughness:.3,metalness:0,envMapIntensity:.25});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{tRefl:Ws.tex,uReflMat:Ws.mat,uReflK:Ws.k,uReflTexel:Ws.texel}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
  #include <opaque_fragment>`)},t}var Vd=7,yo=12;function tb(n){let t=[];for(let a=0;a<Vd;a++){let A=a/(Vd-1),l=9.96-1.3*A,c=.72-.3*Math.pow(A,.75);for(let f=0;f<yo;f++){let h=(f+a%2*.5)/yo*Math.PI*2;t.push([n+c*Math.cos(h),l,25+c*Math.sin(h),A,h,c])}}let e=[];for(let a=0;a<Vd-1;a++)for(let A=0;A<yo;A++){let l=a*yo+A,c=(a+1)*yo+A,f=(a+1)*yo+(A+(a%2?1:yo-1))%yo;e.push(l,c,l,f)}let i=new Float32Array(t.length*3),s=new pn;s.setAttribute("position",new Ne(i,3)),s.setIndex(e);let r=new Ia(s,new Lo({color:"#eeeeee",transparent:!0,opacity:.72}));r.frustumCulled=!1;let o={obj:r,base:t,rcx:n};return Xd(o,0,0,0,0),o}function Xd(n,t,e,i,s){let r=n.obj.geometry.attributes.position,o=n.base;for(let a=0;a<o.length;a++){let[A,l,c,f,h,d]=o[a],p=Math.pow(f,1.7),x=d*(1+i*Math.sin(Math.PI*Math.min(1,f*1.3)));r.setXYZ(a,n.rcx+x*Math.cos(h)+t*p,l-s*p,25+x*Math.sin(h)+e*p)}r.needsUpdate=!0}var lA=(()=>{let n=document.createElement("canvas");n.width=256,n.height=128;let t=new hi(n);return t.colorSpace=Ln,t.userData.shared=!0,{c:n,t,key:""}})();function Wd(n){if(!n)return;let t=n.s>=60||n.s===Math.floor(n.s)&&!n.bz?Math.floor(n.s/60)+":"+String(Math.floor(n.s%60)).padStart(2,"0"):n.s.toFixed(1);if(t===lA.key)return;lA.key=t;let e=lA.c.getContext("2d");e.fillStyle="#070707",e.fillRect(0,0,256,128),e.font="900 86px 'Courier New', monospace",e.textAlign="center",e.textBaseline="middle",e.fillStyle="rgba(255,40,30,0.16)",e.fillText("8:88",128,66),e.fillStyle="#ff3324",e.shadowColor="#ff2a1a",e.shadowBlur=14,e.fillText(t,128,66),lA.t.needsUpdate=!0}function Lg(n,t){let e=new Qn,i=n?-1:1,s=47+i*43,r=new cn({color:"#dfe9f5",transparent:!0,opacity:.16,roughness:.05,metalness:.1,envMapIntensity:1.4,depthWrite:!1}),o=new cn({color:"#f5f7fa",roughness:.4}),a=new De(new Pn(.12,3.5,6),r);a.position.set(s+i*.06,11.25,25),e.add(a);let A=(b,v,I,T)=>{let w=new De(new Pn(.14,I,T),o);w.position.set(s+i*.02,b,v),e.add(w)};A(13-.08,25,.16,6),A(9.5+.08,25,.16,6),A(11.25,22.08,3.5,.16),A(11.25,27.92,3.5,.16),A(11.5,25,.12,2.1),A(10.75,23.98,1.5,.12),A(10.75,26.02,1.5,.12),A(10.02,25,.12,2.1);let l=new cn({color:"#ff5a12",roughness:.35,metalness:.45}),c=new De(new La(.76,.05,12,48),l);c.rotation.x=Math.PI/2,c.position.set(47+i*41.75,10,25),c.castShadow=!0,e.add(c);let f=new De(new La(.73,.022,8,48),l);f.rotation.x=Math.PI/2,f.position.set(47+i*41.75,9.95,25),e.add(f);let h=new De(new Pn(.55,.12,.35),l);h.position.set(s-i*.3,10,25),e.add(h);let d=tb(47+i*41.75);e.add(d.obj);let p=new Hn({color:"#ff2216",toneMapped:!1}),x=new Qn;for(let[b,v,I,T]of[[13,25,.1,6.06],[9.5,25,.1,6.06],[11.25,21.98,3.6,.1],[11.25,28.02,3.6,.1]]){let w=new De(new Pn(.16,I,T),p);w.position.set(s+i*.03,b,v),x.add(w)}x.visible=!1,e.add(x);let g=new De(new Pn(.7,1.15,2.3),[new Hn({map:lA.t,toneMapped:!1}),new Hn({map:lA.t,toneMapped:!1}),o,o,o,o]);g.position.set(s+i*.3,13.62,25),g.scale.x=1,e.add(g);let m=new cn({color:t,roughness:.7}),y=new De(new Pn(4.2,3.2,5.2),m);y.position.set(47+i*53.2,1.6,25),y.castShadow=!0,y.receiveShadow=!0,e.add(y);let P=new cn({color:"#2a2f38",roughness:.5,metalness:.6}),M=new De(new Pn(1,9.5,1.2),m);M.position.set(47+i*52.6,7.8,25),M.castShadow=!0,e.add(M);let C=new De(new Pn(9.6,.5,.7),P);return C.position.set(47+i*48,12,25),C.rotation.z=i*.12,C.castShadow=!0,e.add(C),{g:e,net:d,rim:c,led:x}}function Ng(n,t,e,i,s,r,o){let a="Figtree, Arial Black, Arial, sans-serif",A=s.q<=4?s.q+". KWARTA":s.q===5?"DOGRYWKA":s.q-4+". DOGR.",l=s.s>=60||s.s===Math.floor(s.s)&&!s.bz?Math.floor(s.s/60)+":"+String(Math.floor(s.s%60)).padStart(2,"0"):"0:"+(s.s<10?"0":"")+s.s.toFixed(1).replace(".",",");n.fillStyle="#05070d",n.fillRect(0,0,t,e);let c=(f,h,d)=>{let p=n.createLinearGradient(h,0,d,0);p.addColorStop(0,f),p.addColorStop(1,"rgba(5,7,13,0)"),n.fillStyle=p,n.fillRect(Math.min(h,d),0,Math.abs(d-h),e)};if(n.textAlign="center",n.textBaseline="middle",o){n.globalAlpha=.7,c(i.vc,0,t*.5),c(i.hc,t,t*.5),n.globalAlpha=1;let f=e*.42;r.a&&n.drawImage(r.a,t*.05,e*.1,f,f),r.h&&n.drawImage(r.h,t*.95-f,e*.1,f,f),n.fillStyle="#ffffff",n.font="900 "+Math.round(e*.4)+"px "+a,n.fillText(String(s.sa),t*.37,e*.36),n.fillText(String(s.sh),t*.63,e*.36),n.font="800 "+Math.round(e*.1)+"px "+a,n.fillText(i.away,t*.05+f/2,e*.62),n.fillText(i.home,t*.95-f/2,e*.62),n.fillStyle="#fbbf24",n.font="900 "+Math.round(e*.085)+"px "+a,n.fillText(A,t*.5,e*.6),n.fillStyle="#ffffff",n.font="800 "+Math.round(e*.11)+"px "+a,n.fillText(l,t*.5,e*.71),n.fillStyle="#0b0d12",n.fillRect(0,e*.82,t,e*.18),n.fillStyle=i.hc,n.fillRect(0,e*.82,t,e*.014),n.fillStyle="#e6e9ef",n.font="800 "+Math.round(e*.075)+"px "+a,n.fillText("MORNINGBALL  \xB7  "+(i.name||"").toUpperCase()+"  \xB7  "+i.n+" "+(i.aw||"AST").toUpperCase(),t*.5,e*.915)}else{n.globalAlpha=.65,c(i.vc,0,t),n.globalAlpha=1;let f=n.createLinearGradient(0,e*.42,0,e*.84);f.addColorStop(0,"rgba(5,7,13,0)"),f.addColorStop(1,i.hc),n.globalAlpha=.75,n.fillStyle=f,n.fillRect(0,e*.42,t,e*.42),n.globalAlpha=1;let h=e*.3;for(let[d,p,x,g]of[[r.a,i.away,s.sa,.22],[r.h,i.home,s.sh,.6]])d&&n.drawImage(d,t*.06,e*g-h/2,h,h),n.fillStyle="#ffffff",n.font="800 "+Math.round(e*.1)+"px "+a,n.textAlign="left",n.fillText(p,t*.08+h,e*g),n.textAlign="right",n.font="900 "+Math.round(e*.27)+"px "+a,n.fillText(String(x),t*.95,e*g+e*.01);n.textAlign="center",n.fillStyle="#0b0d12",n.fillRect(0,e*.84,t,e*.16),n.fillStyle="#fbbf24",n.font="900 "+Math.round(e*.085)+"px "+a,n.fillText(A+"  "+l,t*.5,e*.92)}}function eb(n,t){let e=new Qn,i=44,s=16,r=30,o=19,a={},[A,l]=cA(1024,512),[c,f]=cA(640,512),h=fA(A),d=fA(c),p=new Hn({map:h,toneMapped:!1}),x=new Hn({map:d,toneMapped:!1}),g=new cn({color:"#0b0d13",roughness:.55,metalness:.4}),m=new De(new Pn(r,s,o),[x,x,g,g,p,p]);m.position.set(47,i+s/2,25),e.add(m);for(let[F,G,Y]of[[i+s+1,2,1],[i-1,2,1],[i-3.6,2.4,.62]]){let V=new De(new Pn(r*Y+.4,G,o*Y+.4),[t,t,g,g,t,t]);V.position.set(47,F,25),e.add(V)}let y=new De(new Pn(r*.75,6,o*.75),g);y.position.set(47,i+s+5,25),e.add(y);let[P,M]=cA(256,256);M.shadowColor="#ffffff",M.shadowBlur=34,M.fillStyle="#ffffff",M.fillRect(40,40,176,176),M.globalCompositeOperation="destination-out",M.shadowBlur=0,M.fillRect(40,40,176,176);let C=new Hn({map:fA(P),color:new le(n.hc||"#ffffff").lerp(new le("#ffffff"),.55).multiplyScalar(.9),transparent:!0,blending:Va,depthWrite:!1,toneMapped:!1,side:Vn}),b=256/176;for(let[F,G,Y]of[[r,0,1],[r,0,-1],[o,1,0],[o,-1,0]]){let V=new De(new si(F*b,s*b),C);V.position.set(47+G*(o/2*0+(G?r/2:0)+.15),i+s/2,25+Y*((Y?o/2:0)+.15)),V.rotation.y=G?Math.PI/2:0,e.add(V)}let v=[];for(let[F,G]of[[-1,-1],[1,-1],[1,1],[-1,1]])v.push(47+F*r*.33,i+s+8,25+G*o*.33,47+F*r*.45,118,25+G*o*.45);let I=new pn;I.setAttribute("position",new Ne(v,3)),e.add(new Ia(I,new Lo({color:"#2a303b"})));let T=null,w=!1,U="";function D(){if(!T)return;let F=T,G=F.a-(!w&&n.side==="a"&&F.p||0),Y=F.h-(!w&&n.side==="h"&&F.p||0),V=[G,Y,F.q,F.s,!!a.a,!!a.h].join(":");if(V===U)return;U=V;let X=Object.assign({},F,{sa:G,sh:Y});Ng(l,1024,512,n,X,a,!0),Ng(f,640,512,n,X,a,!1),h.needsUpdate=!0,d.needsUpdate=!0}function N(F,G){F&&(T=F),w=!!G,D()}for(let F of["a","h"]){let G=n["l"+F];if(!G)continue;let Y=new Image;Y.onload=()=>{a[F]=Y,D()},Y.src=G}return{g:e,update:N}}function*Fg(n,t,e){let i=new Qn,s=[n.hc,n.hc2],r=(n.arena||"MB").split("").reduce((k,W)=>k*31+W.charCodeAt(0)>>>0,7);t.colorSpace=Ln,t.anisotropy=Math.min(8,e||8);let o=new De(new si(106,60.8),$w(t));o.rotation.x=-Math.PI/2,o.position.set(47,0,24),o.receiveShadow=!0,o.layers.set(1),i.add(o);let a=new De(new si(320,260),new cn({color:"#0b0e14",roughness:.9}));a.rotation.x=-Math.PI/2,a.position.set(47,-.02,25),a.receiveShadow=!0,a.layers.set(1),i.add(a);let A=Jw(r^625341585),l={home:[s[0],s[1],s[0]],away:[n.vc,n.vc2],awayShare:.08,mix:["#f2f2f2","#f2f2f2","#16181d","#16181d","#2b2f38","#8f949e","#b8322f","#2f6fd6","#3f7d4e","#d9a441"],skin:["#f1c7a5","#e0b08a","#c68f66","#a8714c","#7f5036","#5a3825","#3f271a"],hair:["#14110f","#14110f","#2a1d14","#4a3222","#8a6a3a","#c9b48a","#6b6b6b"],pants:["#1d2129","#2a3446","#3b4e72","#5a5f69","#c2b59b","#1d2129"]},c=Od({hw:70,hd:48,rad:16,depth:52,y0:.6,y1:27,rows:18,sp:2.5,occ:[.9,.72],detail:[7,13],k0:1,k1:.72,chairs:18},A,l);yield;let f=Od({hw:126,hd:104,rad:72,depth:50,y0:35,y1:74,rows:16,sp:3.2,occ:[.6,.45],detail:[0,0],k0:.55,k1:.14},A,l);yield;let h=[kd(c.steps,"#121722"),kd(f.steps,"#0b0e15")];yield,h.push(ta(c.seats,{chairs:c.chairs,chairCol:"#161c2a"})),yield,h.push(ta(f.seats,{})),yield;for(let k of h)k.traverse(W=>W.layers.set(1)),i.add(k);let d=new De(Kw(70,48,16,52,.6,27,10),new Hn({map:jw(l,A),color:new le(.55,.55,.6),side:Vn}));d.layers.set(2),i.add(d),yield;let p=[],x=[];for(let[k,W]of[[57.4,0],[60.4,1.4]])for(let tt=1.2;tt<=93;tt+=2.3)A()>.1&&p.push(ea(tt,W,k,Math.PI,0,1,A,l)),x.push({x:tt,y:W,z:k,yaw:Math.PI});for(let k of[-1,1])for(let W=3;W<=47;W+=2.3){if(Math.abs(W-25)<4.5)continue;let tt=47+k*58,nt=k>0?-Math.PI/2:Math.PI/2;A()>.18&&p.push(ea(tt,0,W,nt,0,1,A,l)),x.push({x:tt,y:0,z:W,yaw:nt})}i.add(ta(p,{chairs:x,chairCol:"#10141d",shadow:!0})),yield;let g=[],m=[];for(let k of[-1,1])for(let W of[9.6,12.4,15.2,34.8,37.6,40.4]){if(A()<.2)continue;let tt=47+k*(51.6+A()*.8),nt=(k>0?-Math.PI/2:Math.PI/2)+(A()-.5)*.6,gt=ea(tt,-1.05,W,nt,0,.9,A,l);g.push(Object.assign(gt,{shirt:A()<.7?"#15171c":"#3a3f4a",pants:"#15171c",sleeve:!0,fan:2})),m.push(new qe().compose(new E(tt,-1.05,W),new He().setFromAxisAngle(new E(0,1,0),nt),new E(1,1,1)))}i.add(ta(g,{})),yield;let y=new Pn(.42,.34,.3).translate(.05,3.32,.42),P=new hs(.11,.13,.62,10).rotateX(Math.PI/2).translate(.05,3.3,.86),M=new er(y,new cn({color:"#0c0d10",roughness:.45,metalness:.3}),m.length),C=new er(P,new cn({color:"#16181d",roughness:.3,metalness:.5}),m.length);m.forEach((k,W)=>{M.setMatrixAt(W,k),C.setMatrixAt(W,k)}),i.add(M,C);let b=new De(new Pn(96,1.4,3.2),new cn({color:"#0e121a",roughness:.8}));b.position.set(47,.7,61.2),i.add(b);let v=new De(Hd(121.5,99.5,67.5,26.5,35.2,10),new Hn({color:"#05070b",side:Vn}));i.add(v);let I=["MORNINGBALL",(n.arena||"").toUpperCase(),(n.city||"").toUpperCase()].filter(Boolean),T=Bg(s,I),w=new Hn({map:T,toneMapped:!1,side:Vn}),U=Zw();yield;let D=new Hn({map:U,color:new le(s[0]).lerp(new le("#ffffff"),.3),transparent:!0,opacity:.8,blending:Va,depthWrite:!1,toneMapped:!1,side:Vn}),N=[];for(let[k,W,tt]of[[28.2,31.6,0],[76.5,79,0]]){let nt=k<40?122:176,gt=k<40?100:154,mt=k<40?68:122,ct=new De(Hd(nt-tt,gt-tt,mt-tt,k,W,10),w.clone());ct.material.map=T.clone(),i.add(ct),N.push(ct);let st=new De(Hd(nt-.6,gt-.6,mt-.6,k-3.2,W+3.2,10),D);i.add(st)}let F=Bg(s,n.ledw||["MORNINGBALL",(n.short||"").toUpperCase(),"ASYSTY",(n.arena||"").toUpperCase()].filter(Boolean)),G=new Hn({map:F,toneMapped:!1}),Y=new De(new Pn(30,2.6,2.4),new cn({color:"#10141c",roughness:.6}));Y.position.set(47,1.3,-11.6),i.add(Y);let V=new De(new si(30,2.2),G);V.position.set(47,1.35,-10.38),i.add(V),N.push(V);for(let[k,W]of[[-2,30.5],[63.5,96]]){let tt=W-k,nt=new De(new si(tt,2),new Hn({map:F.clone(),toneMapped:!1}));nt.material.map.repeat.set(tt/30,1),nt.position.set((k+W)/2,1.05,-10),i.add(nt),N.push(nt);let gt=new De(new Pn(tt,2.1,.4),new cn({color:"#0c0f15",roughness:.7}));gt.position.set((k+W)/2,1.05,-10.25),i.add(gt)}let X=[];for(let[k,W,tt]of[[96,74,104],[132,108,112],[60,42,98]])for(let nt=0;nt<140;nt++){let gt=nt/140*Math.PI*2;X.push(47+k*Math.cos(gt),tt+2*Math.sin(gt*3),25+W*Math.sin(gt))}let $=new pn;$.setAttribute("position",new Ne(X,3)),i.add(new LA($,new Ba({color:"#fff6e0",size:3.2,sizeAttenuation:!1,toneMapped:!1})));{let k=[],W=[];for(let gt of[-7,57]){for(let mt=-10;mt<=104;mt+=5.7)k.push([mt,84,gt]);W.push([47,85.4,gt,122,1.1,1.6])}for(let gt of[-16,110]){for(let mt=-4;mt<=54;mt+=5.8)k.push([gt,82,mt]);W.push([gt,83.4,25,1.6,1.1,72])}for(let gt of[11,39])for(let mt of[6,14,80,88])k.push([mt,90,gt]);let tt=new er(new si(2.5,1.5),new Hn({color:new le(11,10.2,8.8),side:Vn,fog:!1}),k.length),nt=new qn;k.forEach(([gt,mt,ct],st)=>{nt.position.set(gt,mt,ct),nt.lookAt(47+(gt-47)*.35,0,25+(ct-25)*.2),nt.updateMatrix(),tt.setMatrixAt(st,nt.matrix)}),tt.layers.set(1),tt.frustumCulled=!1,i.add(tt);for(let[gt,mt,ct,st,Rt,wt]of W){let ne=new De(new Pn(st,Rt,wt),new Hn({color:"#0b0d12"}));ne.position.set(gt,mt,ct),ne.layers.set(1),i.add(ne)}}yield;let et=[Lg(!1,n.hc),Lg(!0,n.hc)];yield,et.forEach(k=>i.add(k.g));let ot=new Hn({map:T.clone(),toneMapped:!1});N.push({material:ot});let xt=eb(n,ot);i.add(xt.g),yield;let Vt=(k,W,tt,nt)=>{let gt=[],mt=[];for(let ct=0;ct<12;ct++){let st=k+ct*1.72,Rt=-5.4;if(mt.push({x:st,y:0,z:Rt,yaw:0}),A()<.14)continue;let wt=ea(st,0,Rt,(A()-.5)*.4,0,1,A,l);gt.push(Object.assign(wt,{shirt:A()<.7?W:tt,pants:A()<.6?W:"#16181d",sleeve:!0,fan:nt,sc:1.16,bald:A()<.25}))}return ta(gt,{chairs:mt,chairCol:W,shadow:!0})};i.add(Vt(12.2,n.hc,n.hc2,1)),yield,i.add(Vt(62.8,n.vc,n.vc2,0)),yield;let rt=[];for(let k=0;k<6;k++){let W=ea(35+k*4.8,0,-13.7,0,0,1,A,l);rt.push(Object.assign(W,{shirt:k%3===1?"#7a7f89":"#1b1e25",pants:"#1b1e25",sleeve:!0,fan:2}))}return i.add(ta(rt,{})),{grp:i,leds:N,baskets:et,floor:o,jumbo:xt}}function Ug(n,t){for(let e of n.leds)e.material.map&&(e.material.map.offset.x=t*.02%1)}var zg=26,nb=2.39996323,ib="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 1.0, 1.0); }",Qd=`uniform sampler2D tDepth; uniform vec2 nf; uniform vec3 foc; // foc: odleg\u0142o\u015B\u0107 ostro\u015Bci, si\u0142a, zapas ostro\u015Bci (stopy)
float viewZ(vec2 u) { float d = texture2D(tDepth, u).x; return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); }
float coc(float z) { return clamp(foc.y * (z - foc.x - foc.z) / z, 0.0, 1.0); }`;function Og(n,t){let e=n.getContext();if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return null;let i={type:Ni,minFilter:ei,magFilter:ei,depthBuffer:!1},s=new ni(4,4,{type:Ni,samples:t==null?4:t,minFilter:ei,magFilter:ei});s.depthTexture=new Vs(4,4,ds),s.depthTexture.minFilter=s.depthTexture.magFilter=Nn;let r=new ni(4,4,i),o=new ni(4,4,i),a=new ni(4,4,i),A=new ni(4,4,i),l=new Uo,c=new jr,f=new pn;f.setAttribute("position",new Ne([-1,-1,0,3,-1,0,-1,3,0],3));let h=new De(f,null);h.frustumCulled=!1,c.add(h);let d={tDepth:{value:s.depthTexture},nf:{value:new Ie(.5,900)},foc:{value:new E(20,0,6)}},p=(V,X,$)=>new Ki({vertexShader:ib,fragmentShader:`varying vec2 vUv;
`+V,uniforms:X,depthTest:!1,depthWrite:!1,blending:Er,toneMapped:!!$}),x=p(`${Qd} uniform sampler2D tCol; uniform vec2 px; void main() { vec3 s = vec3(0.0); float w = 0.0, m = 0.0;
 for (int i = 0; i < 4; i++) { vec2 u = vUv + vec2(i % 2 == 0 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0) * px; float c = coc(viewZ(u)), k = c + 1e-3; vec3 q = min(max(texture2D(tCol, u).rgb, 0.0), vec3(16.0)); k /= 1.0 + 0.35 * max(q.r, max(q.g, q.b)); s += q * k; w += k; m += c; }
 gl_FragColor = vec4(s / w, m * 0.25); }`,{...d,tCol:{value:s.texture},px:{value:new Ie}}),g=p(`uniform sampler2D tA; uniform vec2 px; uniform float rad; void main() { vec4 c = texture2D(tA, vUv); vec3 s = c.rgb * (c.a + 1e-3); float w = c.a + 1e-3;
 for (int i = 1; i <= ${zg}; i++) { float r = sqrt(float(i) / ${zg}.0), a = float(i) * ${nb}; vec4 q = texture2D(tA, vUv + vec2(cos(a), sin(a)) * r * rad * px); float k = q.a * smoothstep(r - 0.12, r + 0.12, q.a + 0.02) + 1e-4; s += q.rgb * k; w += k; }
 gl_FragColor = vec4(s / w, c.a); }`,{tA:{value:r.texture},px:{value:new Ie},rad:{value:6}}),m=p(`uniform sampler2D tA; uniform vec2 px; uniform float rad; void main() { vec4 c = texture2D(tA, vUv); vec3 s = c.rgb; float w = 1.0;
 for (int i = 0; i < 8; i++) { float a = float(i) * 0.7853982 + 0.39; vec4 q = texture2D(tA, vUv + vec2(cos(a), sin(a)) * (i % 2 == 0 ? 0.42 : 0.24) * rad * px * max(c.a, 0.15)); float k = smoothstep(0.0, 0.2, q.a) + 0.02; s += q.rgb * k; w += k; } gl_FragColor = vec4(s / w, 1.0); }`,{tA:{value:o.texture},px:{value:new Ie},rad:{value:6}}),y=p("uniform sampler2D tCol; uniform vec2 px; void main() { vec3 s = vec3(0.0); for (int i = 0; i < 4; i++) { vec3 c = min(texture2D(tCol, vUv + vec2(i % 2 == 0 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0) * px * 2.0).rgb, vec3(6.0)); c = max(c, 0.0); float l = max(c.r, max(c.g, c.b)); s += c * smoothstep(1.15, 2.4, l); } gl_FragColor = vec4(s * 0.25, 1.0); }",{tCol:{value:s.texture},px:{value:new Ie}}),P=p("uniform sampler2D tA; uniform vec2 dir; void main() { vec3 s = texture2D(tA, vUv).rgb * 0.204; s += (texture2D(tA, vUv + dir * 1.41).rgb + texture2D(tA, vUv - dir * 1.41).rgb) * 0.304; s += (texture2D(tA, vUv + dir * 3.29).rgb + texture2D(tA, vUv - dir * 3.29).rgb) * 0.094; gl_FragColor = vec4(s, 1.0); }",{tA:{value:null},dir:{value:new Ie}}),M=p(`${Qd} uniform sampler2D tCol, tB, tG; uniform vec2 bpx; uniform vec4 grd; uniform float seed; // grd: po\u015Bwiata, kontrast, nasycenie, winieta
void main() {
 vec3 c = min(max(texture2D(tCol, vUv).rgb, 0.0), vec3(64.0)); // max(NaN, 0) = 0
 if (foc.y > 0.0) { float k = smoothstep(0.03, 0.22, coc(viewZ(vUv))); if (k > 0.0) { vec3 b = (texture2D(tB, vUv + bpx * vec2(0.5, 0.25)).rgb + texture2D(tB, vUv + bpx * vec2(-0.25, 0.5)).rgb + texture2D(tB, vUv + bpx * vec2(-0.5, -0.25)).rgb + texture2D(tB, vUv + bpx * vec2(0.25, -0.5)).rgb) * 0.25; c = mix(c, b, k); } }
 c += texture2D(tG, vUv).rgb * grd.x; gl_FragColor = vec4(c, 1.0);
 #include <tonemapping_fragment>
 vec3 t = gl_FragColor.rgb; float l = dot(t, vec3(0.2126, 0.7152, 0.0722)); t = max(mix(vec3(l), t, grd.z), 0.0); 
 vec2 q = vUv - 0.5; t *= 1.0 - grd.w * smoothstep(0.35, 0.95, length(q * vec2(1.0, 0.92)) * 1.35); gl_FragColor.rgb = t;
 #include <colorspace_fragment>
 { vec3 e = clamp(gl_FragColor.rgb, 0.0, 1.0); gl_FragColor.rgb = mix(e, e * e * (3.0 - 2.0 * e), grd.y); } // krzywa S w warto\u015Bciach ekranowych
 gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy + seed, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; // drobny szum: g\u0142adkie przej\u015Bcia w ciemnym tle
}`,{...d,tCol:{value:s.texture},tB:{value:r.texture},tG:{value:A.texture},bpx:{value:new Ie},grd:{value:new en(.35,.16,1,.14)},seed:{value:0}},!0),C=p(`${Qd} void main() { float z = viewZ(vUv); gl_FragColor = vec4(z / 255.0, step(1.0, z), 0.0, 1.0); }`,d),b=new ni(12,12,{depthBuffer:!1}),v=0,I=!0,T=!0,w=2;function U(){let V=new Uint8Array(576);Y(C,b);try{n.readRenderTargetPixels(b,0,0,12,12,V)}catch{return}let X=255,$=0;for(let et=0;et<V.length;et+=4)X=Math.min(X,V[et]),$=Math.max($,V[et]);I=$-X>6&&X<200}function D(){let V=new Uint8Array(576);Y(M,b);try{n.readRenderTargetPixels(b,0,0,12,12,V)}catch{return}let X=255,$=0;for(let et=0;et<V.length;et++)et%4<3&&(X=Math.min(X,V[et]),$=Math.max($,V[et]));T=$>24&&$-X>12}function N(){let V=[[x,r],[g,r],[m,r],[y,a],[P,a],[C,b],[M,b],[M,null]];return Promise.all(V.map(([X,$])=>(h.material=X,n.setRenderTarget($),n.compileAsync(c,l)))).then(()=>null,()=>null)}let F=4,G=4,Y=(V,X)=>{h.material=V,n.setRenderTarget(X),n.render(c,l)};return{rt:s,compile:N,grade:M.uniforms.grd.value,get depthOk(){return I},get imageOk(){return T},set level(V){w=V},setSize(V,X){if(V=Math.max(4,Math.round(V)),X=Math.max(4,Math.round(X)),V===F&&X===G)return;F=V,G=X,s.setSize(V,X);let $=Math.max(2,V>>2),et=Math.max(2,X>>2),ot=Math.max(2,V>>3),xt=Math.max(2,X>>3);r.setSize($,et),o.setSize($,et),a.setSize(ot,xt),A.setSize(ot,xt),x.uniforms.px.value.set(1/V,1/X),g.uniforms.px.value.set(1/$,1/et),m.uniforms.px.value.set(1/$,1/et),y.uniforms.px.value.set(1/V,1/X),M.uniforms.bpx.value.set(1/$,1/et)},render(V,X,$){let et=n.shadowMap.autoUpdate;n.setRenderTarget(s),n.render(V,X),n.shadowMap.autoUpdate=!1,d.nf.value.set(X.near,X.far),v<2&&++v===2&&U();let ot=$&&$.k>.01&&I&&w>0;if(d.foc.value.set(ot?$.f:20,ot?$.k:0,ot?$.z:6),ot&&(Y(x,r),g.uniforms.rad.value=$.r*F/856,Y(g,o),m.uniforms.rad.value=$.r*F/856,Y(m,r)),M.uniforms.grd.value.x=w>0?.35:0,w>0){Y(y,a);let xt=1/Math.max(2,F>>3),Vt=1/Math.max(2,G>>3);P.uniforms.tA.value=a.texture,P.uniforms.dir.value.set(xt,0),Y(P,A),P.uniforms.tA.value=A.texture,P.uniforms.dir.value.set(0,Vt),Y(P,a),M.uniforms.tG.value=a.texture}M.uniforms.seed.value=(M.uniforms.seed.value+7.13)%97,v===2&&(v=3,D()),Y(M,null),n.shadowMap.autoUpdate=et},dispose(){for(let V of[s,r,o,a,A,b])V.dispose();s.depthTexture.dispose();for(let V of[C,x,g,m,y,P,M])V.dispose();f.dispose()}}}function kg({P:n,F:t,fx:e,fz:i,simSec:s,simAt:r,refPath:o}){let a=(T,w,U)=>({x:T,y:w,z:U}),A=n.V(n.RX,n.RZ),l=(T,w)=>n.V(T.x*Math.cos(w)-T.z*Math.sin(w),T.x*Math.sin(w)+T.z*Math.cos(w)),c=(T,w)=>{let U=0,D=0;for(let N of[-.2,-.1,0,.1,.2]){let F=T.at(w+N);U+=F.x/5,D+=F.z/5}return n.V(U,D)},f=(T,w,U,D)=>new E(e(T,w),U,i(T,D));function h(T,w,U){let D=s(T),N=[];for(let[F,G]of[["S",T.SC],["P",T.solo?null:T.PA],["O",T.OB],["X",T.XA]])G&&F!==U&&N.push(G.at(w));for(let F=0;F<D.nA;F++){let G=r(D,F,w);G&&N.push(G)}for(let[F,G]of o(T,w))N.push(n.V(e(T,F),i(T,G)));return N}function d(T,w,U,D){let N=0;w.x>91&&Math.abs(w.z-25)<2.4&&w.y<13&&(N+=3),(w.x>98.2||w.z<-4.4||w.z>55.5)&&(N+=.8);let F=U[0][0],G=Math.hypot(F.x-w.x,F.z-w.z)||1,Y=(F.x-w.x)/G,V=(F.z-w.z)/G;for(let X of D){let $=X.x-w.x,et=X.z-w.z,ot=Math.hypot($,et),xt=$*Y+et*V,Vt=Math.abs($*V-et*Y);ot<4.4&&w.y<8.5&&(N+=(4.4-ot)*.6),w.y<8.5&&xt>.5&&xt<.85*G&&(N+=.75*(1-xt/G)*(1-n.sm((Vt-.9-.27*xt)/.5)))}for(let[X,$]of U){let et=0;for(let ot of D){let xt=X.x-w.x,Vt=X.z-w.z,rt=xt*xt+Vt*Vt||1,k=((ot.x-w.x)*xt+(ot.z-w.z)*Vt)/rt;k<.05||k>.93||w.y+k*(X.y-w.y)>7.2||(et=Math.max(et,1-n.sm((Math.hypot(w.x+xt*k-ot.x,w.z+Vt*k-ot.z)-.75)/.8)))}N+=$*et}return N}function p(T,w,U,D,N){let F=[0,.17,.33,.5,.67,.83,1].map(V=>w.a+(w.b-w.a)*V),G=F.map(V=>h(T,V,N)),Y=1e9;for(let V of U){let X=F.reduce(($,et,ot)=>$+d(T,V.cam(et),D(et),G[ot])*(ot>3?1.4:.7),0)/F.length+(V.pen||0);X<Y&&(Y=X,w.c=V)}return w.cost=+Y.toFixed(2),w}function x(T,w,U,D){let N=[],F=w.who,G=0;for(let et=0;et<=24;et++){let ot=w.a+(w.b-w.a)*et/24,xt=c(U,ot),Vt=w.c.cam(ot),rt=xt.x-Vt.x,k=xt.z-Vt.z,W=Math.hypot(rt,k)||1,tt=n.V(-k/W,rt/W);G+=W/25;let nt=T.B.find(_e=>ot>=_e.a&&ot<_e.b);if(!nt||nt.w!==F||nt.k!=="drib"&&nt.k!=="hold")continue;let gt=U.at(ot-.1),mt=U.at(ot+.1),ct=n.V((mt.x-gt.x)/.2,(mt.z-gt.z)/.2),st=n.len(ct),Rt=st>4?n.nrm(ct):n.nrm(n.sub(A,xt)),wt=nt.k==="hold"?.8:Math.min(2.7,1.3+.08*st),ne=nt.k==="hold"?.3:1.5,ce=(Rt.x*tt.x+Rt.z*tt.z)*wt,ge=Math.abs(-Rt.z*tt.x+Rt.x*tt.z)*ne;N.push(ce-ge,ce+ge)}N.sort((et,ot)=>et-ot);let Y=et=>N[Math.round((N.length-1)*et)],V=N.length?Math.min(-.95,Y(.06)-.55):-.95,X=N.length?Math.max(.95,Y(.94)+.55):.95;w.off=Math.max(-1.4,Math.min(1.4,(V+X)/2));let $=Math.max(X-w.off,w.off-V);return w.fv=Math.min(D,Math.max(w.c.fv,Math.atan($/(G*.8))*360/Math.PI)),w}let g=(T,w,U)=>D=>{let N=w.at(D),F=U&&D>T.tR-.35&&D<T.tR+.45?1.6:0;return[[a(N.x,6+F,N.z),1.3],[a(N.x,4.4+F,N.z),1],[a(N.x,2.6+F,N.z),.35]]},m=(T,w,U,D,N,F)=>G=>G<T?D+(N-D)*n.sm((G-(T-w))/(w*.7)):N+(F-N)*n.sm((G-T-U*.4)/(U*.6));function y(T,w){if(T.rsh)return T.rsh;let U=T.p.f,D="dlfh".indexOf(U)>=0,N=T.ev.make,F=T.tR,G=[],Y=T.t0!=null?T.t0:-.25,V=w%2?[1,-1]:[-1,1];if(D){let X=!T.solo&&T.tC-T.tP>.35&&F-T.tC<.45,$=X?T.tP+.1:F-.55,et={k:X?"pass":"ride",a:Math.max(Y,X?T.tP-.95:F-1.78),b:$,vf:()=>.52,who:X?"P":"S"};if(et.b-et.a>.4){let st=X?T.PA:T.SC,Rt=st.at(et.a),wt=st.at(et.b),ne=n.sub(wt,Rt),ce=n.len(ne)>3.5,ge=X?n.nrm(n.sub(T.SC.at(T.tC),st.at(T.tP))):ce?n.nrm(ne):n.nrm(n.sub(A,wt)),_e=n.prp(ge),Xt={front:[[7.6,9.4,4.2,0,34],[9.6,6.6,4.2,.06,34]],side:[[2.4,12,3.8,0,34],[-1,12.4,4,.1,34]],chase:[[-8.2,4.4,4.6,0,40],[-7,6.4,4.4,.06,40]],pass:[[10,5.6,5,0,36],[8,8.6,4.8,.05,36],[11.2,2.4,5.2,.08,36],[3,11.6,4.4,.16,36],[-2,11.8,4.4,.3,36]]},de=X?["pass"]:ce?[["front","side","chase"],["side","front","chase"],["chase","front","side"]][w%3]:["front","side"],Re=[];de.forEach((Qt,Lt)=>{for(let[Q,Zt,oe,qt,Nt]of Xt[Qt])for(let Ce of V)Re.push({nm:Qt,fv:Nt,D:ge,pen:qt+Lt*.22+(Ce===V[1]?.03:0),cam:Gt=>{let Wt=c(st,Gt),R=1.04-.12*n.cl((Gt-et.a)/(et.b-et.a));return a(Wt.x+(ge.x*Q+_e.x*Zt*Ce)*R,oe,Wt.z+(ge.z*Q+_e.z*Zt*Ce)*R)}})}),G.push(x(T,p(T,et,Re,g(T,st,!X),et.who),st,et.c.nm==="chase"?44:42))}let ot=T.SC.at(F-.6),xt=ot.z>n.RZ?1:-1,Vt=U==="d",rt={k:"rim",a:G.length?$:F-.9,b:N+.78,who:"S",vf:m(N,X?.42:.34,.5,.5,Vt?.27:.32,.52)},k={low:st=>[a(97.4,2.4,25+12.4*st),36,.42],side:st=>[a(n.RX-3.4,6.4,25+14*st),38,.36],jib:st=>[a(n.RX-1.2,15.4,25+9.6*st),41,.42],under:st=>[a(95.4,1.1,25+8.8*st),49,.44],glass:st=>[a(n.RX+6.6,12.9,25+2.3*st),46,.5]},W=Vt?[["side","low","jib"],["jib","side","low"],["low","jib","side"],["under","jib","side"],["glass","side","low"]][w%5]:[["side","low","jib"],["low","side","jib"],["jib","side","low"]][w%3],tt=[],nt=T.SC.at(F-.1),gt=n.nrm(n.sub(A,n.len(n.sub(A,nt))>1?nt:ot)),mt=n.V(-gt.z,gt.x);W.forEach((st,Rt)=>{for(let wt of[-xt,xt]){let[ne,ce,ge]=k[st](wt),_e=n.nrm(n.V(ne.x-nt.x,ne.z-nt.z));tt.push({nm:st,g:wt,fv:ce,mx:ge,pen:Rt*.18+(wt===xt?.05:0)+(st==="jib"||st==="glass"?.08:st==="side"?.3:.44)*Math.max(0,_e.x*mt.x+_e.z*mt.z),cam:()=>ne})}});let ct=g(T,T.SC,!0);G.push(p(T,rt,tt,st=>[...ct(st),[a(n.RX,10,n.RZ),1.1]],"S"))}else{let X=T.SC.at(F),$=N-.3-(F+.14),et=n.nrm(n.sub(A,X)),ot=n.prp(et),xt={k:"face",a:Math.max(Y,F-1.12),b:$>.3?F+.14:N-.34,who:"S",vf:m(F-.02,.4,.3,.52,.32,.4)},Vt=[];for(let[W,tt,nt,gt]of[[.55,10.2,5.2,0],[.85,10.2,5.1,.04],[1.2,10.4,5,.12],[1.6,10.6,5,.24],[.25,10.8,5.4,.12]])for(let mt of V)Vt.push({nm:"face"+W,fv:36,pen:gt+(mt===V[1]?.03:0),cam:ct=>{let st=c(T.SC,Math.min(ct,F)),Rt=n.cl((ct-xt.a)/(xt.b-xt.a)),wt=l(et,mt*(W+.16*(Rt-.5))),ne=tt*(1.08-.15*Rt);return a(st.x+wt.x*ne,nt,st.z+wt.z*ne)}});if(G.push(p(T,xt,Vt,g(T,T.SC,!0),"S")),$>.3){let W={k:"fly",a:xt.b,b:N-.3,who:"S",vf:()=>$>.7?.62:.5};Vt=[];for(let tt of V)for(let nt of[1.9,3.2])Vt.push({nm:"fly",fv:50,s0:X,pen:nt>3?.06:0,cam:()=>a(X.x-et.x*10.5+ot.x*nt*tt,5.4,X.z-et.z*10.5+ot.z*nt*tt)});G.push(p(T,W,Vt,()=>[[a(n.RX,10,n.RZ),1.4],[a(X.x,5,X.z),.8]],"S"))}let rt=X.z>n.RZ?1:-1,k={k:"net",a:G[G.length-1].b,b:N+.64,who:"",vf:m(N+.1,.25,.4,.5,.3,.5)};Vt=[];for(let[W,tt,nt,gt,mt]of[[-5.4,7.6,3.4,0,36],[-4.2,6.6,5.2,.05,36],[-2,14.2,6.2,.12,36],[-6.4,8.6,.8,.1,35]].map((ct,st,Rt)=>Rt[(st+w)%2===0||st>1?st:1-st]))for(let ct of[-rt,rt])Vt.push({nm:"net",fv:mt,pen:gt,cam:()=>a(n.RX+W,tt,n.RZ+nt*ct)});G.push(p(T,k,Vt,()=>[[a(n.RX,9.6,n.RZ),2]],""))}for(let X of G){let et=(X.b-X.a)/40;X.tt=[0],X.d=0;for(let ot=0;ot<40;ot++)X.d+=et/X.vf(X.a+(ot+.5)*et),X.tt.push(X.d)}return T.rsh=G}let P=T=>T.reduce((w,U)=>w+U.d,0);function M(T,w){let U=0;for(;U<T.length-1&&w>=T[U].d;)w-=T[U++].d;let D=T[U],N=D.tt.length-1,F=0;for(;F<N-1&&D.tt[F+1]<w;)F++;return Math.min(D.b-1e-4,D.a+(D.b-D.a)/N*(F+n.cl((w-D.tt[F])/(D.tt[F+1]-D.tt[F]))))}let C=new E,b=new E;function v(T,w,U,D,N){let F=D.c,G=F.cam(w),Y=f(T,U[0],U[1],U[2]),V=D.who==="P"?t.pa:t.sc,X=n.cl((w-D.a)/(D.b-D.a)),$=f(T,G.x,G.y,G.z),et,ot=D.fv||F.fv,xt,Vt=5,rt=8,k=8;if(V.head.getWorldPosition(C),V.pelvis.getWorldPosition(b),D.k==="ride"||D.k==="pass"){let W=D.k==="pass",tt=F.D;et=new E(b.x,n.lerp(3.95,b.y+.65,.6),b.z),W?(et.lerp(Y,.12),et.y+=.4*n.sm((w-T.tP+.5)/.4)):et.add(new E(tt.x*(T.left?-1:1),0,tt.z*(T.left?-1:1)).multiplyScalar(F.nm==="chase"?2.5:.25)),F.nm==="chase"&&(et.y+=.9),xt=$.distanceTo(b),et.y=Math.max(et.y,C.y+.72-.78*xt*Math.tan(ot*Math.PI/360)),k=14}else if(D.k==="rim"){let W=f(T,n.RX,9.7,n.RZ),tt=n.sm((w-(T.tR-.45))/.4),nt=Y.clone();nt.y=n.cl((nt.y-4)/7)*7+4,et=new E(b.x,b.y+1.3,b.z).lerp(W,F.mx*(.5+.5*tt)),et.add(nt.sub(et).multiplyScalar(.12).clampLength(0,1)),ot=F.fv*(1-.06*n.sm(X*1.2)),xt=$.distanceTo(b),Vt=Math.max(5,$.distanceTo(W)-xt+3),k=7}else if(D.k==="face"){let W=n.sm((w-(T.tR-.6))/.4);et=new E(b.x,n.lerp(b.y+1.35,C.y+.75,W),b.z),et.add(Y.clone().sub(et).multiplyScalar(.08+.1*W*(w<T.tR+.05?1:.4)).clampLength(0,.62)),xt=$.distanceTo(C),Vt=3.5,rt=9}else if(D.k==="fly"){let W=F.s0,tt=f(T,n.RX,9.6,n.RZ),nt=n.sm(X*1.25),gt=n.lerp(W.x,n.RX,.42),mt=n.lerp(W.z,n.RZ,.42),ct=Math.hypot(gt-G.x,mt-G.z),st=Math.atan2(U[1]-G.y,Math.hypot(U[0]-G.x,U[2]-G.z));ot=F.fv-5*nt,et=f(T,gt,G.y+ct*Math.tan(Math.max(.09,Math.min(.24,st+.1-ot*Math.PI/360))),mt),xt=n.lerp($.distanceTo(C),$.distanceTo(tt),n.sm(nt*1.3)),Vt=n.lerp(5,9,nt),rt=7}else{let W=f(T,n.RX,9.45,n.RZ),tt=Y.clone().sub(W);tt.setLength(Math.min(3.4,tt.length()||.01));let nt=n.sm((w-(T.ev.make-.16))/.2);et=W.clone().addScaledVector(tt,n.lerp(.42,.14,nt)*(1-n.sm((X-.6)/.3))),et.y-=.35*nt,ot=F.fv*n.lerp(1.24,.98,nt)*(1-.04*X),xt=$.distanceTo(W),Vt=2.6,rt=9}if(D.off){let W=b.x-$.x,tt=b.z-$.z,nt=Math.hypot(W,tt)||1;et.x-=tt/nt*D.off,et.z+=W/nt*D.off}return $.add(new E(Math.sin(w*5.1+N)*.05,Math.sin(w*6.7+2*N)*.04,Math.sin(w*4.3+3*N)*.05)),{pos:$,look:et,fov:ot,safe:D.k==="ride"||D.k==="pass"||D.k==="face"?.6:D.k==="rim"?.8:0,rig:F.nm==="low"||F.nm==="under"?1.5:1,who:V,kl:k,dof:{f:xt,k:1,z:Vt,r:rt}}}return{shots:y,dur:P,at:M,cam:v,only:null,log:!1}}var sb=9.1,qd=1,rb=.9,ob=4,Yd=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function ab(){let n=document.createElement("canvas");n.width=256,n.height=128;let t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,128);e.addColorStop(0,"#e07a2e"),e.addColorStop(1,"#c45f1c"),t.fillStyle=e,t.fillRect(0,0,256,128);for(let s=0;s<2600;s++)t.fillStyle=Math.random()<.5?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.05)",t.fillRect(Math.random()*256,Math.random()*128,1.5,1.5);t.strokeStyle="#1c120c",t.lineWidth=3.2,t.beginPath(),t.moveTo(0,64),t.lineTo(256,64),t.stroke(),t.beginPath(),t.moveTo(64,0),t.lineTo(64,128),t.moveTo(192,0),t.lineTo(192,128),t.stroke(),t.beginPath(),t.ellipse(0,64,40,64,0,-Math.PI/2,Math.PI/2),t.stroke(),t.beginPath(),t.ellipse(256,64,40,64,0,Math.PI/2,Math.PI*1.5),t.stroke(),t.beginPath(),t.ellipse(128,64,40,64,0,0,Math.PI*2),t.stroke();let i=new hi(n);return i.colorSpace=Ln,i}function Ab(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,32);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new hi(n)}var El=null;function lb(n,t){let e=new jr,i=(a,A,l)=>new Hn({color:new le(a).multiplyScalar(A),side:l||0});e.add(new De(new Zi(400,32,16),i("#04060b",1,yi)));let s=new De(new No(70,32),i("#6b4524",.55));s.rotation.x=-Math.PI/2,s.position.y=-7,e.add(s);let r=(a,A,l,c,f)=>{let h=new De(new hs(a,a,l-A,48,1,!0),i(c,f,yi));h.position.y=(A+l)/2,e.add(h)};r(95,-7,16,"#1a2233",.3),r(115,21,25,t.hc||"#1d428a",2.2),r(165,69,72,t.hc||"#1d428a",1.4);for(let a=0;a<18;a++){let A=a/18*Math.PI*2,l=new De(new Pn(7,1,7),i("#fff3df",14));l.position.set(72*Math.cos(A),92,56*Math.sin(A)),e.add(l)}(!El||El._r!==n)&&(El=new Qa(n),El._r=n);let o=El.fromScene(e,.02,.1,1e3).texture;return e.traverse(a=>{a.geometry&&a.geometry.dispose(),a.material&&a.material.dispose()}),o}function cb(n){n.root.updateMatrixWorld(!0);let t=n.root.matrixWorld.clone().invert(),e=new Map;n.root.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(let o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&r.deleteAttribute(o);r.attributes.uv||r.setAttribute("uv",new Ne(new Float32Array(r.attributes.position.count*2),2)),r.applyMatrix4(t.clone().multiply(s.matrixWorld)),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(r)});let i=new Qn;i.position.copy(n.root.position),i.rotation.copy(n.root.rotation);for(let[s,r]of e){let o=Ja(r);if(o){let a=new De(o,s);a.castShadow=!0,i.add(a)}}return i}function lh(n){let t=parseInt(n.slice(1),16);return(.299*(t>>16)+.587*(t>>8&255)+.114*(t&255))/255}function Hg(n,t,e){e=e||{},e=e||{};let i=n.querySelector(".s3w"),s=i.querySelector("canvas"),r=new Of({canvas:s,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.capture});s.addEventListener("webglcontextlost",L=>{L.preventDefault(),f=!1,l&&cancelAnimationFrame(l),l=0,e.onLost&&!_&&e.onLost()}),r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),r.toneMapping=WA,r.toneMappingExposure=.95,r.outputColorSpace=Ln,r.shadowMap.enabled=!0,r.shadowMap.type=zo;let o=new Bi(48,.8,.5,900);o.layers.enable(1);let a=-.35,A=!1,l=0,c=0,f=typeof IntersectionObserver!="function",h=0,d=e.onCaption||(()=>{}),p=e.onSeg||(()=>{}),x=e.onTick||(()=>{}),g={i:-1,made:null},m={pos:new E,look:new E,init:!1},y=new E,P={a:Zo(),b:Zo(),c:Zo(),d:Zo(),e:Zo()},M=1/30,C=0,b=e.quality!=null?e.quality:2,v=.5,I=0,T=0,w=0,U=0,D=!!t.reel,N=D?t.games:[t],F=Array.isArray(e.floorTex)?e.floorTex:[e.floorTex],G=[],Y=[];function V(L){if(!G[L]){let it=Y[L]||rt(N[L],F[L]||F[0]);Y[L]=null;let J;do J=it.next();while(!J.done);X(L,J.value)}return G[L]}function X(L,it){Y[L]=null,G[L]=it,it.refl.visible=b>=1,k(it)}function*$(L,it){if(!G[L]){let ut=Y[L]||(Y[L]=rt(N[L],F[L]||F[0]));for(;;){let It=ut.next();if(It.done){X(L,It.value);break}if(yield,Y[L]!==ut)return}yield}let J=G[L];if(!J.prep){let ut=new Set,It=Ft=>{Ft&&Ft.isTexture&&!Ft.isRenderTargetTexture&&Ft.image&&ut.add(Ft)};for(let Ft of[...J.scene.children]){r.setRenderTarget(ot?ot.rt:null);let yt=r.compile(Ft,o,J.scene);r.setRenderTarget(null);for(let Yt of yt){for(let Bt in Yt)It(Yt[Bt]);let Kt=r.properties.get(Yt).uniforms;for(let Bt in Kt)It(Kt[Bt]&&Kt[Bt].value)}if(yt.size>2&&(yield,G[L]!==J))return}for(let Ft of ut)if(r.initTexture(Ft),yield,G[L]!==J)return;J.prep=!0}it&&(yield,Zt(it))}function et(L){let it=G[L];if(!it)return;G[L]=null;let J=new Set;for(let Ft of G)Ft&&Ft.scene.traverse(yt=>{yt.geometry&&J.add(yt.geometry)});let ut=new Set,It=Ft=>{for(let yt in Ft){let Yt=Ft[yt];Yt&&Yt.isTexture&&!Yt.userData.shared&&!ut.has(Yt)&&(ut.add(Yt),Yt.dispose())}};it.scene.traverse(Ft=>{Ft.geometry&&!ut.has(Ft.geometry)&&!J.has(Ft.geometry)&&(ut.add(Ft.geometry),Ft.geometry.dispose());for(let yt of[].concat(Ft.material||[]))if(!ut.has(yt)){if(ut.add(yt),It(yt),yt.uniforms)for(let Yt of Object.values(yt.uniforms))Yt&&Yt.value&&Yt.value.isTexture&&!Yt.value.userData.shared&&Yt.value.dispose();yt.dispose()}Ft.isLight&&Ft.shadow&&Ft.shadow.map&&(Ft.shadow.map.dispose(),Ft.shadow.map=null)}),it.refl.getRenderTarget().dispose(),it.scene.environment&&it.scene.environment.dispose()}let ot=null,xt=!1;function Vt(){let L=window.devicePixelRatio||1;r.setPixelRatio(b>=2?Math.min(2,L):b===1?Math.min(1.5,L):1),v=b>=2?.5:.36;for(let it of G)it&&(it.refl.visible=b>=1);Ws.k.value=b>=1?.92:0,ot&&(ot.level=b)}Vt(),e.post!==!1&&(ot=Og(r)),ot&&(ot.level=b);function*rt(L,it){let J=new jr;J.background=new le("#010204"),J.fog=new IA("#010204",120,300),J.environment=lb(r,L),yield,J.add(new HA("#9aabc9","#3a2614",.34));let ut=new GA("#fff1dc",3.5,0,.64,.32,0);ut.position.set(47,95,30),ut.target.position.set(47,0,25),ut.castShadow=!0,ut.shadow.mapSize.set(2048,2048),ut.shadow.camera.near=40,ut.shadow.camera.far=140,ut.shadow.bias=-4e-4,ut.shadow.normalBias=.02,ut.shadow.radius=2.4,ut.shadow.intensity=.84,J.add(ut,ut.target);let It=new za("#c9dcff",.35);It.position.set(-40,50,-60),J.add(It);let Ft=new za("#fff4e6",.55);Ft.position.set(47,40,110),Ft.target.position.set(47,0,25),J.add(Ft,Ft.target),e.logos&&(L=Object.assign({},L),L.la||(L.la=e.logos.a),L.lh||(L.lh=e.logos.h));let yt=yield*Fg(L,it,r.capabilities.getMaxAnisotropy());J.add(yt.grp);let Yt=new sl(new si(106,60.8),{textureWidth:256,textureHeight:256,clipBias:.002,multisample:0});Yt.rotation.x=-Math.PI/2,Yt.position.set(47,0,24),Yt.renderOrder=-10,Yt.material.colorWrite=!1,Yt.material.depthWrite=!1,Yt.getReflectionCamera(o).layers.set(0),Yt.getReflectionCamera(o).layers.enable(2),J.add(Yt),Ws.tex.value=Yt.getRenderTarget().texture,Ws.mat.value=Yt.material.uniforms.textureMatrix.value;let Kt=L.c,Bt=L.jt||(lh(Kt)>.6?"#0b0d12":"#ffffff"),ie=L.co,Je=lh(ie)>.6?"#0b0d12":"#ffffff",Mn=L.ppl||{},Zn=(u,S)=>{let z=Mn[u]||{};return{sk:z.sk||S,hr:z.hr,hs:z.hs,hb:z.hb,hp:z.hp,bd:z.bd,id:u,sc:z.ht?Math.min(1.14,Math.max(.92,z.ht/76.5)):1,b:xg(z.ht,z.wt)}},bi=[["#f4f4f4","#f4f4f4"],["#151515","#151515"],["#151515","#f2f2f2"],["#f4f4f4","#151515"],[null,"#f2f2f2"],["#c8102e","#f2f2f2"],["#8f959c","#f2f2f2"],["#f4f4f4","#a8754a"],["#1d428a","#f2f2f2"],["#e8e1cf","#f2f2f2"],[null,"#151515"],["#f4f4f4","#f4f4f4"]],Oi=(u,S)=>{if(!L.reel||!u.id)return[lh(S)<.3?"#ececec":"#141414","#e9e9e9"];let z=bi[ja("but"+u.id)%bi.length];return[z[0]||S,z[1]]},ai={ATL:"Hawks",BOS:"Celtics",BKN:"Nets",CHA:"Hornets",CHI:"Bulls",CLE:"Cavaliers",DAL:"Mavericks",DEN:"Nuggets",DET:"Pistons",GSW:"Warriors",HOU:"Rockets",IND:"Pacers",LAC:"Clippers",LAL:"Lakers",MEM:"Grizzlies",MIA:"Heat",MIL:"Bucks",MIN:"Timberwolves",NOP:"Pelicans",NYK:"Knicks",OKC:"Thunder",ORL:"Magic",PHI:"76ers",PHX:"Suns",POR:"Trail Blazers",SAC:"Kings",SAS:"Spurs",TOR:"Raptors",UTA:"Jazz",WAS:"Wizards"},di=ai[L.t]||"",Fe=ai[L.t===L.home?L.away:L.home]||"",Kn=L.t||"",Vi=L.t===L.home?L.away:L.home,Dn=(u,S,z,O,q,dt)=>{let[_t,at]=Oi(q,u),bt=(dt===di?Kn:Vi)||"";return _d({club:bt,light:bt===L.home,sid:q.id?"n"+q.id:"",jersey:u,num:S,numFill:z,numEdge:lh(z)>.5?"#0b0d12":"#ffffff",trim:z,name:O,team:dt,skin:q.sk||"#8a5a3c",hair:L.reel&&q.hs==="b"?"":q.hr,hs:L.reel?q.hs:null,hb:L.reel?q.hb:null,hp:L.reel?q.hp:null,bd:L.reel?q.bd:null,scale:q.sc,build:q.b,shoe:_t,sole:at})},ve={pa:Dn(Kt,L.j||"",Bt,L.short,Zn(L.id),di),sc:null};yield,ve.ds=Dn(ie,"",Je,"",Zn(null,"#7a4e33"),Fe),yield,ve.dp=Dn(ie,"",Je,"",Zn(null,"#b07a55"),Fe),yield;for(let u of["pa","ds","dp"])J.add(ve[u].root);let ys={},_s={},Ti={},Gi=ve.pa,Xi=(u,S,z,O)=>{let q=S[2]||S[1];return u[q]||(u[q]=z?Dn(Kt,S[0]||"",Bt,S[1],Zn(S[2]),di):Dn(ie,S[0]||"",Je,S[1],Zn(S[2],O),Fe),u[q].root.visible=!1,J.add(u[q].root)),u[q]};for(let u of L.plays)u.pa&&(Xi(ys,u.pa,!0),yield),u.tr&&u.tr.o&&(Xi(_s,u.tr.o,!1,"#7a4e33"),yield),u.tr&&u.tr.x&&(Xi(Ti,u.tr.x,!0),yield);function Ms(u,S){let z=u.pa?Xi(ys,u.pa,!0):Gi,O=S.OB&&u.tr.o?Xi(_s,u.tr.o,!1,"#7a4e33"):null,q=S.XA&&u.tr.x?Xi(Ti,u.tr.x,!0):null;for(let dt of[ys,_s,Ti])for(let _t in dt){let at=dt[_t];at.root.visible=at===z||at===O||at===q}Gi.root.visible=z===Gi,S.solo&&(z.root.visible=!1),ve.pa=z,ve.ob=O,ve.xa=q}let is=[];for(let[u,S,z]of[["#c98f66","#77736e",.95],["#6e452d","#121010",.97],["#dcae88","",.93]]){let O=_d({ref:!0,jersey:"#8f949b",trim:"#202126",pants:"#141519",sock:"#101012",shoe:"#0d0d0f",sole:"#1d1d20",sleeve:!0,skin:u,hair:S,num:"",scale:z});J.add(O.root),is.push(O),yield}let Vr=(()=>{let u=document.createElement("canvas");u.width=u.height=64;let S=u.getContext("2d"),z=S.createRadialGradient(32,32,1,32,32,31);return z.addColorStop(0,"rgba(0,0,0,0.8)"),z.addColorStop(.5,"rgba(0,0,0,0.38)"),z.addColorStop(1,"rgba(0,0,0,0)"),S.fillStyle=z,S.fillRect(0,0,64,64),new hi(u)})(),Gr=Array.from({length:16},()=>{let u=new De(new No(1.2,24),new Hn({map:Vr,color:"#000000",transparent:!0,depthWrite:!1}));return u.rotation.x=-Math.PI/2,u.renderOrder=1,u.layers.set(1),J.add(u),u});for(let[u,S,z]of[[31.6,"#1b1f28","#e0b08a"],[62.4,"#23262e","#7f5036"]]){let O=Rm({jersey:S,num:"",numFill:"#ffffff",numEdge:"#000000",skin:z,shoe:"#0c0c0e",suit:!0});O.root.position.set(u,0,-3),wi(O,fn.stand,{a:0,ph:0}),J.add(cb(O)),yield}let ws={},B={},j=(u,S)=>{let z=(S?"t":"o")+(u[2]||u[1]);if(!B[z]){let O=S?Dn(Kt,u[0]||"",Bt,u[1],Zn(u[2]),di):Dn(ie,u[0]||"",Je,u[1],Zn(u[2],"#7a4e33"),Fe);O.root.visible=!1,J.add(O.root),B[z]=O}return B[z]};for(let u of L.plays){for(let S of u.tm||[])j(S,!0),yield;for(let S of u.op||[])j(S,!1),yield}let vt=[],At=[];function ht(u){let S=(u.tm||[]).map(O=>j(O,!0)),z=(u.op||[]).map(O=>j(O,!1));for(let O of[...vt,...At])!S.includes(O)&&!z.includes(O)&&(O.root.visible=!1);vt=S,At=z;for(let O of[...vt,...At])O.root.visible=!0}let ee=(()=>{let u=(S,z)=>te(an-S*Math.cos(z*Math.PI/180),Ee+S*Math.sin(z*Math.PI/180));return{c1:u(22,88),c2:u(22,-88),w1:u(23.8,52),w2:u(23.8,-52),t1:u(24.5,18),t2:u(24.5,-18),d1:u(6,72),d2:u(6,-72),e1:u(15.5,38),e2:u(15.5,-38)}})(),Me={C:["d1","d2","e1","e2","w1","w2"],F:["c1","c2","w1","w2","e1","e2"],G:["w1","w2","t1","t2","c1","c2"]};function se(u){if(u._xs)return u._xs;let S=u.p.tm||[],z=u.p.op||[],O=[],q=[],dt=[];for(let Ut=-.25;Ut<=u.tR+.01;Ut+=.2)O.push(u.PA.at(Ut),u.SC.at(Ut));let _t=S.map((Ut,zt)=>zt).sort((Ut,zt)=>"CFG".indexOf(S[Ut][3]||"F")-"CFG".indexOf(S[zt][3]||"F"));for(let Ut of _t){let zt=Me[S[Ut][3]]||Me.F,kt=null,Ot=-1e9;for(let re of zt){if(q.includes(re))continue;let Ae=ee[re],xe=99;for(let jt of O)xe=Math.min(xe,Math.hypot(Ae.x-jt.x,Ae.z-jt.z));for(let jt of q)xe=Math.min(xe,Math.hypot(Ae.x-ee[jt].x,Ae.z-ee[jt].z));let Ve=Math.min(xe,14)-zt.indexOf(re)*1.2;Ve>Ot&&(Ot=Ve,kt=re)}q.push(kt),dt[Ut]=ee[kt]}let at=S.map((Ut,zt)=>zt),bt=z.map(Ut=>{let zt=at.find(kt=>(S[kt][3]||"F")===(Ut[3]||"F"));return zt==null&&(zt=at[0]),zt!=null&&at.splice(at.indexOf(zt),1),zt==null?0:zt});return u._xs={T:dt,A:bt}}function ae(u,S){if(!u.tr)return Ue(u,S);if(!u._xt){let z=se(u),O=u.p.tm||[],q=u.p.op||[],dt=te(Go,Ee),_t=jt=>te(94-jt.x,50-jt.z),at=u.X,bt=u.t0-.1,Ut=u.dur+.4,zt=[[u.PA.at(bt),5.5],[u.SC.at(bt),5.5],[yn(u,bt),5],[mn(u,bt),5],[at.G,8]];u.OB&&zt.push([u.OB.at(bt),7]),u.XA&&zt.push([u.XA.at(bt),5.5]);let kt=Wf(q.map((jt,Te)=>_t(z.T[z.A[Te]]||z.T[0]||te(70,25))),zt,7),Ot=Wf(O.map((jt,Te)=>{let ye=z.A.indexOf(Te),Be=ye>=0?kt[ye]:_t(z.T[Te]||te(70,25));return Dt(Be,Pt(ue(Et(dt,Be)),3))}),[...zt,...kt.map(jt=>[jt,2.8])],5),re=jt=>{let Te=[u.PA.at(jt),u.SC.at(jt),yn(u,jt),mn(u,jt)];return u.OB&&Te.push(u.OB.at(jt)),u.XA&&Te.push(u.XA.at(jt)),Te},Ae=Ot.length,xe=[...Ot.map((jt,Te)=>at.react+.2+.25*Te),...kt.map((jt,Te)=>at.react+.12+.2*Te)],Ve=Tm(bt,Ut,[...Ot,...kt],jt=>{let Te=Ue(u,jt);return[...Ot,...kt].map((Be,nn)=>jt<xe[nn]?Be:(nn<Ae?Te.T[nn]:Te.O[nn-Ae])||Be)},[...Ot.map((jt,Te)=>16+Te%2),...kt.map((jt,Te)=>16.5+Te%2*.8)],22,re,3);u._xt={T:Ve.slice(0,Ae),O:Ve.slice(Ae)}}return{T:u._xt.T.map(z=>z.at(S)),O:u._xt.O.map(z=>z.at(S))}}function Ue(u,S){let z=se(u),O=te(an,Ee),q=u.PA.at(S),dt=u.SC.at(S),_t=u.p.tm||[],at=[q,dt,yn(u,S),mn(u,S)],bt=S<u.tC?q:dt,Ut=z.T.map((Ot,re)=>{if(!Ot)return null;let Ae=ue(Et(Ot,O)),xe=Mi(Ae),Ve=(_t[re][3]||"F")==="C",jt=xe.x*(Ot.x-u.O.x)+xe.z*(Ot.z-u.O.z)>=0?1:-1,Te=.5*Math.sin(S*1.2+re*2.1)+jt*2.2*$t((S-u.tD)/.8),ye=.3*Math.cos(S*1.5+re)-(Ve?4.2*$t((S-u.tR-.15)/.7):0);return Dt(Ot,Dt(Pt(xe,Te),Pt(Ae,ye)))}),zt=(u.p.op||[]).map((Ot,re)=>{let Ae=Ut[z.A[re]]||Ut[0];if(!Ae)return null;let xe=Math.max(.15,Math.min(.85,me(Et(Ae,bt))/26));return Dt(Ae,Dt(Pt(ue(Et(O,Ae)),3),Pt(ue(Et(bt,Ae)),2.6*xe)))}),kt=[...Ut,...zt];for(let Ot=0;Ot<2;Ot++)for(let re=0;re<kt.length;re++)if(kt[re])for(let Ae of[...at,...kt.filter((xe,Ve)=>Ve!==re&&xe)]){let xe=Et(kt[re],Ae),Ve=me(xe);Ve<3.2&&(kt[re]=Dt(Ae,Pt(Ve>.001?Pt(xe,1/Ve):te(0,1),3.2)))}return{T:kt.slice(0,Ut.length),O:kt.slice(Ut.length)}}let Ge=new cn({map:ab(),roughness:.62,metalness:0}),Jt=new De(new Zi(.4,28,20),Ge);Jt.castShadow=!0,J.add(Jt);let we=new De(new No(.55,24),new Hn({map:Ab(),transparent:!0,depthWrite:!1}));we.rotation.x=-Math.PI/2,J.add(we);let $e=L.plays.map((u,S)=>u.tr||u.k==="solo"||L.reel&&Vo(u.x,u.y).x<46?Pm(u,S,L.side):Zu(u,S,L.side));for(let u of $e){let S=u.B[0];S&&(S.k==="drib"||S.k==="hold")&&(S.a-=$a)}let Un=[1,2,3,2,1];for(let u of $e)for(let S of["SC","PA","OB","XA"]){let z=u[S];if(!z||!z.at||z._sm)continue;let O=z.at.bind(z);z._raw=O,z._sm=1,z.at=q=>{let dt=0,_t=0;for(let at=0;at<5;at++){let bt=O(q+(at-2)*.05);dt+=bt.x*Un[at],_t+=bt.z*Un[at]}return te(dt/9,_t/9)}}let yn=(u,S)=>u.DS?u.DS.at(S):Gf(u,S),mn=(u,S)=>u.DPt?u.DPt.at(S):Ku(u,S);function Ai(u){if(u._sim)return u._sim;let S=1/60,z=(u.t0!=null?u.t0:-.25)-$a-.1,O=u.dur+1.4,q=Math.ceil((O-z)/S)+2,dt=ae(u,z),_t=dt.T.length,at=dt.O.length,bt=2+_t+at,Ut=(Xe,bn,Wn)=>bn===0?yn(u,Wn):bn===1?u.solo?null:mn(u,Wn):bn<2+_t?Xe.T[bn-2]:Xe.O[bn-2-_t],zt=new Float32Array(q*bt*2),kt=new Uint8Array(q*bt),Ot=new Float32Array(q*(bt+1)*3),re=[],Ae=[],xe=new Array(bt).fill(0),Ve=new Array(bt).fill(0),jt=[];for(let Xe=0;Xe<bt;Xe++){let bn=Ut(dt,Xe,z);re.push(bn?bn.x:0),Ae.push(bn?bn.z:0),jt.push(!!bn)}let Te=20,ye=32,Be=1.9,nn=2,tn=Xe=>[u.SC.at(Xe),...u.solo?[]:[u.PA.at(Xe)],...u.OB?[u.OB.at(Xe)]:[],...u.XA?[u.XA.at(Xe)]:[]],Cn=[0,...u.solo?[]:[0],...u.OB?[1]:[],...u.XA?[0]:[]],Ye=Xe=>Xe>=2&&Xe<2+_t?0:1,pe=dt,Xn=dt,sn=tn(z);for(let Xe=0;Xe<q;Xe++){let bn=z+Xe*S;Xn=ae(u,bn+S);let Wn=tn(bn+S);for(let be=0;be<bt;be++){let _n=Ut(pe,be,bn),qi=Ut(Xn,be,bn+S);if(!_n){jt[be]=!1;continue}jt[be]||(re[be]=_n.x,Ae[be]=_n.z,xe[be]=Ve[be]=0,jt[be]=!0);let Yi=((qi||_n).x-_n.x)/S+(_n.x-re[be])/.16,pi=((qi||_n).z-_n.z)/S+(_n.z-Ae[be])/.16,ii=(zn,bs,ci,Qr)=>{let qr=re[be]-zn,qs=Ae[be]-bs,gr=Math.hypot(qr,qs);gr<ci&&gr>.001&&(Yi+=qr/gr*(ci-gr)*Qr,pi+=qs/gr*(ci-gr)*Qr)};sn.forEach((zn,bs)=>ii(zn.x,zn.z,be===0&&bs===0?2.3:2.9,9));for(let zn=0;zn<bt;zn++)zn!==be&&jt[zn]&&ii(re[zn],Ae[zn],2.7,6);let as=Math.hypot(Yi,pi);as>Te&&(Yi*=Te/as,pi*=Te/as);let ti=Yi-xe[be],Si=pi-Ve[be],ki=Math.hypot(ti,Si),Ri=ye*S;ki>Ri&&(ti*=Ri/ki,Si*=Ri/ki),xe[be]+=ti,Ve[be]+=Si,re[be]+=xe[be]*S,Ae[be]+=Ve[be]*S}let Qi=Xe*(bt+1)*3;for(let be=0;be<bt;be++)if(jt[be]){sn.forEach((_n,qi)=>{let Yi=re[be]-_n.x,pi=Ae[be]-_n.z,ii=Math.hypot(Yi,pi),as=Cn[qi]!==Ye(be);if(as&&ii<2.5&&ii>.001){let ti=(Wn[qi].x-_n.x)/S,Si=(Wn[qi].z-_n.z)/S,ki=Math.hypot(ti,Si);if(ki>5){let Ri=Math.min(1,(2.5-ii)/.45)*Math.min(1,ki/10),zn=Qi+be*3,bs=Yi/ii,ci=pi/ii;Ri>Ot[zn]&&(Ot[zn]=Ri,Ot[zn+1]=-bs,Ot[zn+2]=-ci),qi===0&&Ri>Ot[Qi+bt*3]&&(Ot[Qi+bt*3]=Ri,Ot[Qi+bt*3+1]=bs,Ot[Qi+bt*3+2]=ci)}}if(ii<nn){let ti=ii>.001?Yi/ii:0,Si=ii>.001?pi/ii:1,ki=nn-ii,Ri=Math.min(ki,.12+Math.max(0,ki-.35)*.6);re[be]+=ti*Ri,Ae[be]+=Si*Ri;let zn=xe[be]*ti+Ve[be]*Si;zn<0&&(xe[be]-=zn*ti,Ve[be]-=zn*Si);let bs=(Wn[qi].x-_n.x)/S,ci=(Wn[qi].z-_n.z)/S,Qr=-(bs*ti+ci*Si);if(as&&Qr>2){let qr=Math.min(1,ki/.3)*Math.min(1,Qr/8),qs=Qi+be*3;qr>Ot[qs]&&(Ot[qs]=qr,Ot[qs+1]=-ti,Ot[qs+2]=-Si),qi===0&&qr>Ot[Qi+bt*3]&&(Ot[Qi+bt*3]=qr,Ot[Qi+bt*3+1]=ti,Ot[Qi+bt*3+2]=Si)}}});for(let _n=be+1;_n<bt;_n++){if(!jt[_n])continue;let qi=re[be]-re[_n],Yi=Ae[be]-Ae[_n],pi=Math.hypot(qi,Yi);if(pi<Be){let ii=pi>.001?qi/pi:1,as=pi>.001?Yi/pi:0,ti=Math.min(.05,(Be-pi)/2);re[be]+=ii*ti,Ae[be]+=as*ti,re[_n]-=ii*ti,Ae[_n]-=as*ti}}}for(let be=0;be<bt;be++)zt[(Xe*bt+be)*2]=re[be],zt[(Xe*bt+be)*2+1]=Ae[be],kt[Xe*bt+be]=jt[be]?1:0;pe=Xn,sn=Wn}return u._sim={t0:z,dt:S,N:q,nA:bt,nT:_t,nO:at,pos:zt,vis:kt,con:Ot}}function fe(u,S,z){let O=Math.max(0,Math.min(u.N-1.001,(z-u.t0)/u.dt)),q=Math.floor(O),dt=O-q,_t=q*u.nA+S,at=(q+1)*u.nA+S;return!u.vis[_t]&&!u.vis[at]?null:te(u.pos[_t*2]+(u.pos[at*2]-u.pos[_t*2])*dt,u.pos[_t*2+1]+(u.pos[at*2+1]-u.pos[_t*2+1])*dt)}function li(u,S,z){let O=0,q=0,dt=0,_t=0;for(let bt=-.12;bt<=.1201;bt+=.04){let Ut=Math.max(0,Math.min(u.N-1,Math.round((z+bt-u.t0)/u.dt))),zt=(Ut*(u.nA+1)+S)*3;O+=u.con[zt]*(1-Math.abs(bt)/.16),q+=u.con[zt+1]*u.con[zt],dt+=u.con[zt+2]*u.con[zt],_t++}let at=Math.hypot(q,dt)||1;return{s:O/_t*1.6,x:q/at,z:dt/at}}let ze=(u,S)=>u.left?94-S:S,gn=(u,S)=>u.left?50-S:S,jn=1e9,na=null,ss=0;function hn(u,S,z,O){if(Math.hypot(S,z)<1e-4)return;let dt=Math.atan2(S,z)-u.yaw;for(;dt>Math.PI;)dt-=2*Math.PI;for(;dt<-Math.PI;)dt+=2*Math.PI;let _t=jn<1e8;_t&&Math.abs(dt)>2.3&&u._ts&&ss-u._tt<.3&&ss>=u._tt&&Math.sign(dt)!==u._ts&&(dt+=u._ts*2*Math.PI),Math.abs(dt)>.3&&(u._ts=Math.sign(dt),u._tt=ss),u.yaw+=Math.max(-jn,Math.min(jn,dt*(O==null||!_t?1:O))),u.yaw>Math.PI*2&&(u.yaw-=Math.PI*2),u.yaw<-Math.PI*2&&(u.yaw+=Math.PI*2),u.root.rotation.y=u.yaw}function un(u,S,z,O,q,dt,_t){let at=Math.atan2(q,dt),bt=O>.5?Math.atan2(S,z):at,Ut=Math.PI-(Math.PI-.6)*$t((O-.6)/1.4),zt=at-bt;for(;zt>Math.PI;)zt-=2*Math.PI;for(;zt<-Math.PI;)zt+=2*Math.PI;let kt=bt+Math.max(-Ut,Math.min(Ut,zt));hn(u,Math.sin(kt),Math.cos(kt),_t)}let En=[],Wi=null;function In(u,S){let z=M,O=1.8;En.length=0;for(let q of bo()){if(!q.root.visible||!q.nm)continue;let dt=q.mo||(q.mo={});(!u||dt.ox==null)&&(dt.ox=dt.oz=0);let _t=Math.exp(-z/.45),at=Math.cos(q.yaw),bt=Math.sin(q.yaw),Ut=q.pelvis.position,zt=q.root.scale.x;En.push({f:q,m:dt,w:S.indexOf(q)>=0?0:1,x:q.root.position.x+(Ut.x*at+Ut.z*bt)*zt,z:q.root.position.z+(Ut.z*at-Ut.x*bt)*zt,ox:dt.ox*_t,oz:dt.oz*_t,h:q.head.getWorldPosition(new E)})}for(let q=0;q<3;q++)for(let dt=0;dt<En.length;dt++)for(let _t=dt+1;_t<En.length;_t++){let at=En[dt],bt=En[_t];if(!at.w&&!bt.w)continue;let Ut=at.x+at.ox-bt.x-bt.ox,zt=at.z+at.oz-bt.z-bt.oz,kt=Math.hypot(Ut,zt);if(kt>=O)continue;kt<.05?(Ut=Math.cos(dt*2.4),zt=Math.sin(dt*2.4)):(Ut/=kt,zt/=kt);let Ot=(O-kt)/(at.w+bt.w);at.ox+=Ut*Ot*at.w,at.oz+=zt*Ot*at.w,bt.ox-=Ut*Ot*bt.w,bt.oz-=zt*Ot*bt.w}for(let q=0;q<2;q++)for(let dt=0;dt<En.length;dt++)for(let _t=dt+1;_t<En.length;_t++){let at=En[dt],bt=En[_t];if(!at.w&&!bt.w)continue;let Ut=at.h.y-bt.h.y,zt=1.44-Ut*Ut;if(zt<=0)continue;let kt=at.h.x+at.ox-bt.h.x-bt.ox,Ot=at.h.z+at.oz-bt.h.z-bt.oz,re=Math.hypot(kt,Ot),Ae=Math.sqrt(zt);if(re>=Ae)continue;if(re<.05){kt=at.x-bt.x,Ot=at.z-bt.z;let Ve=Math.hypot(kt,Ot)||1;kt/=Ve,Ot/=Ve}else kt/=re,Ot/=re;let xe=(Ae-re)/(at.w+bt.w);at.ox+=kt*xe*at.w,at.oz+=Ot*xe*at.w,bt.ox-=kt*xe*bt.w,bt.oz-=Ot*xe*bt.w}for(let q of En){let dt=u?8*z:9,_t=q.ox-q.m.ox,at=q.oz-q.m.oz,bt=Math.hypot(_t,at),Ut=bt>dt?dt/bt:1;q.m.ox+=_t*Ut,q.m.oz+=at*Ut,q.f.root.position.x+=q.m.ox,q.f.root.position.z+=q.m.oz,!q.w&&q.f===Wi&&(Jt.position.x+=q.m.ox,Jt.position.z+=q.m.oz)}}let $n=new He,rs=new He,Cl=new E(0,1,0);function Jd(u,S,z){let O=u.mo||(u.mo={}),q=O.vw,dt=0;if(!z&&q&&O.lf===C&&O.lpc){let _t=Math.sin(u.yaw),at=Math.cos(u.yaw),bt=Math.hypot(q[0],q[1]),Ut=q[0]*_t+q[1]*at,zt=q[0]*at-q[1]*_t,kt=Ut<0&&bt<9?-1:1;dt=Math.max(-.9,Math.min(.9,Math.atan2(kt*zt,kt*Ut)))*$t((bt-1)/1.5)*(1-(O.wS||0))}O.hq=S&&O.hq!=null?O.hq+Math.max(-7*M,Math.min(7*M,dt-O.hq)):dt,!(Math.abs(O.hq)<.01)&&($n.copy(u.pelvis.quaternion),u.pelvis.quaternion.premultiply(rs.setFromAxisAngle(Cl,O.hq)),u.spine.quaternion.premultiply($n).premultiply(rs.copy(u.pelvis.quaternion).invert()))}function Zd(u,S,z){let O=u.mo||(u.mo={}),q=M,dt=O.yp==null?0:u.yaw-O.yp;for(;dt>Math.PI;)dt-=2*Math.PI;for(;dt<-Math.PI;)dt+=2*Math.PI;O.yp=u.yaw;let _t=S&&Math.abs(dt)<1?Math.abs(dt)/q:0;O.yw=(O.yw||0)+(_t-(O.yw||0))*(1-Math.exp(-q/.05));let at=O.px==null?0:u.root.position.x-O.px,bt=O.px==null?0:u.root.position.z-O.pz;O.px=u.root.position.x,O.pz=u.root.position.z;let Ut=S?Math.hypot(at,bt)/q:0,zt=$t((O.yw-1.3)/2.4)*(1-$t((Ut-1.6)/2))*(u.root.position.y<.05?1:0);zt<.02||z||(O.wk=(O.wk||0)+q*Math.min(1.7,.5+.18*O.yw),Ko(P.d,Jn.walk.mean),Hr(P.d,Ds(Jn.walk,O.wk,P.e),.62),vi(u,P.d,0,0,zt*.92))}function Xr(u,S,z,O){u.root.position.set(ze(S,z.x),O||0,gn(S,z.z))}function ia(u,S){let z=u.at(S-.05),O=u.at(S+.05),q=Math.hypot(O.x-z.x,O.z-z.z)/.1;return{a:Math.min(1,q/14),v:q,dx:O.x-z.x,dz:O.z-z.z}}function Kd(u,S,z){let O=z||u;ws[O]||(ws[O]=Dn(Kt,u,Bt,S,Zn(z),di),J.add(ws[O].root));for(let q in ws)ws[q].root.visible=q===O;ve.sc=ws[O]}let sa={},ch={ds:ve.ds,dp:ve.dp};function jd(u){let S={};for(let[z,O]of[["ds",u&&u[0]],["dp",u&&u[1]]]){if(!O){ve[z]=ch[z],S["g"+z]=1;continue}let q=O[2]||O[1];sa[q]||(sa[q]=Dn(ie,O[0]||"",Je,O[1],Zn(O[2],z==="ds"?"#7a4e33":"#b07a55"),Fe),J.add(sa[q].root)),ve[z]=sa[q],S[q]=1}for(let z in sa)sa[z].root.visible=!!S[z];ch.ds.root.visible=!!S.gds,ch.dp.root.visible=!!S.gdp}let $d=[0,8,9,10,11,12,13];function tp(u,S){let z=u.mo||(u.mo={}),O=z.vw,q=M;if(z.lf===C)return z.lpc?(Ko(P.c,z.lpc),P.c):null;z.lf=C;let dt=Gg(u,S,z,O,q);return dt?Ko(z.lpc||(z.lpc=Zo()),dt):z.lpc=null,dt}let Vg=["walk","jog","run"].map(u=>{let S=Jn[u];return{c:S,v:S.speed,f:1/S.dur,l:S.speed*S.dur}});function Gg(u,S,z,O,q){let dt=O?O[0]:Math.sin(u.yaw)*S,_t=O?O[1]:Math.cos(u.yaw)*S,at=Math.hypot(dt,_t);if(z.rd0=0,at<.9)return null;let bt=Math.sin(u.yaw),Ut=Math.cos(u.yaw),zt=dt*bt+_t*Ut,kt=dt*Ut-_t*bt,Ot=zt*zt/(at*at),re=1-Ot,Ae=P.c,xe=at/u.root.scale.x,Ve=zt<0&&at<9,jt=Vg,Te=xe<jt[1].v||Ve?0:1,ye=jt[Te],Be=jt[Te+1],nn=xe<=ye.v?ye.f*Math.sqrt(xe/ye.v):xe>=Be.v?Math.max(Be.f,xe/Be.l):ye.f+(Be.f-ye.f)*(xe-ye.v)/(Be.v-ye.v),tn=xe/nn,Cn=Ve?0:Pr((tn-ye.l)/(Be.l-ye.l));z.ph=(z.ph||0)+q*(Ve?-nn:nn),z.rcyc=z.ph-Math.floor(z.ph),z.rd0=Ve?0:$t((xe-5.2)/2.6);let Ye=Math.min(1,tn/ye.l);Ye<1?Hr(Ko(Ae,ye.c.mean),Ds(ye.c,z.rcyc*ye.c.dur,P.e),Ye):Ds(ye.c,z.rcyc*ye.c.dur,Ae),Cn>0&&Hr(Ae,Ds(Be.c,z.rcyc*Be.c.dur,P.e),Cn);let pe=re>.04&&at<12&&!z.nosl?$t((re-.15)/.55):0;return z.wS=z.wS==null||jn>1e8?pe:z.wS+(pe-z.wS)*(1-Math.exp(-q/.2)),z.wS>.01&&(z.sl=(z.sl||0)+q*at*Math.sqrt(Math.max(.2,re))/6,Math.abs(kt)>.35*at&&(z.sd=kt>0),Ds(Jn.slide,z.sl,P.d),z.sd&&Nd(P.d),Hr(Ae,P.d,z.wS)),Ae}function os(u,S,z,O){let q=u.mo||(u.mo={});if(z){let dt=O?0:$t((S-7)/3);q.rd=dt;let _t=O?1:0;q.cw=q.cw==null?_t:q.cw+Math.max(-M/.25,Math.min(M/.25,_t-q.cw));let at=$t(q.cw),bt=at>=.5?Jn.cross:Jn.dribble;q.dr_cross=(q.dr_cross||0)+M,q.dr_dribble=(q.dr_dribble||0)+M*Math.max(1,Math.min(2,S/Jn.dribble.speed)),q.drn=bt.name;let Ut=(Ot,re)=>(Ds(Jn.dribble,q.dr_dribble,Ot),at>0&&Hr(Ot,Ds(Jn.cross,q.dr_cross,P.e),at),re==="L"&&Nd(Ot),Ot),zt=Ut(P.a,q.hand);q.hu!=null&&q.hu<1&&(Ut(P.b,q.hx||(q.hand==="L"?"R":"L")),Hr(P.b,zt,$t(q.hu)),Ko(zt,P.b)),Ko(P.d,Jn.dribble.mean),at>0&&Hr(P.d,Jn.cross.mean,at);for(let Ot of $d)zt.q[Ot].copy(P.d.q[Ot]);zt.p.copy(P.d.p);let kt=tp(u,S);if(kt){let Ot=$t((Math.hypot(...q.vw||[S,0])-.9)/1.2);dt>0&&Hr(zt,kt,dt);for(let re of $d)zt.q[re].slerp(kt.q[re],Ot);zt.p.lerp(kt.p,Ot)}return zt}return S<1.2?null:tp(u,S)}let hr=new E,Pi=new E,ur=new E,Xg=new E,dr=new E,ep=new E,Qs=new E,Wg=new E(0,-.32,.07),Qg=new He,qg=new E(1,0,0),np=new E,_o=new E,fh=new E,Is=(u,S,z)=>u.hand?wg(u,S,z):z.copy(Wg).applyMatrix4(u.arms[S].hd.matrixWorld),ra=u=>u.hand?.415:.42*u.root.scale.x,hA=0,Mo=new E,hh=new E,oa=new E;function wo(u,S){u.root.updateMatrixWorld(!0),Is(u,"L",hr),Is(u,"R",Pi);let z=Math.sin(u.yaw),O=Math.cos(u.yaw),q=hr.distanceTo(Pi);if(S.addVectors(hr,Pi).multiplyScalar(.5),S.x+=z*.12,S.z+=O*.12,q>1.2){u.spine.getWorldPosition(Mo);let dt=u.root.scale.x,_t=(S.x-Mo.x)*z+(S.z-Mo.z)*O,at=$t((q-1.2)/.8)*(1-$t((_t-1.2)/.5))*(1-$t((S.y-Mo.y-.7*dt)/(.8*dt)))*(u===ve.sc?1-hA:1);if(at>0){let bt=(u.mo&&u.mo.hand==="L"?.2:-.2)*dt;hh.set(Mo.x+z*1.4*dt+O*bt,Mo.y-.05*dt,Mo.z+O*1.4*dt-z*bt),S.lerp(hh,at)}}return u===ve.sc&&hA>0&&S.lerp(hh.set(Pi.x+z*.2,Pi.y+.36,Pi.z+O*.2),hA),S}function Yg(u,S,z,O){u.root.updateMatrixWorld(!0);let q=S.ev.drib,dt=S.dur,_t=(z%dt+dt)%dt,at=q.length,bt=ra(u),Ut=Math.sin(u.yaw)*.12,zt=Math.cos(u.yaw)*.12,kt=-1;for(let Ye=0;Ye<at;Ye++)_t>=q[Ye][0]&&(kt=Ye);let Ot,re,Ae,xe;if(kt<0)Ot=q[at-1][2]-dt,re=q[at-1][1],Ae=q[0][0],xe=q[0][1];else{Ot=q[kt][2],re=q[kt][1];let Ye=kt+1<at?kt+1:0;Ae=q[Ye][0]+(kt+1<at?0:dt),xe=q[Ye][1]}let Ve=u.mo&&u.mo.hand==="L"?1:0,jt=Is(u,re^Ve?"R":"L",hr);if(_t<Ot)return O.set(jt.x+Ut,jt.y-bt,jt.z+zt);let Te=Is(u,xe^Ve?"R":"L",Pi),ye=Math.min(1,(_t-Ot)/Math.max(.05,Ae-Ot)),Be=Math.max(0,jt.y-bt-.4),nn=Math.max(0,Te.y-bt-.4),tn=Be/Math.max(.01,Be+nn),Cn=ye<tn?.4+Be*(1-ye/Math.max(.01,tn)):.4+nn*((ye-tn)/Math.max(.01,1-tn));return O.set(jt.x+(Te.x-jt.x)*ye+Ut,Cn,jt.z+(Te.z-jt.z)*ye+zt)}let Tl=new He,Pl=new Ji;function Rl(u,S){let z=u.mo;if(!z||!(z.rd>0)||!(S>0))return;let O=Math.PI*((z.rcyc||0)-(z.rc0||0)),q=Math.pow(Math.sin(O),2);z.rbp=1-Math.abs(Math.cos(O));let dt=(bt,Ut)=>{if(Ut<=0)return;let zt=bt==="L"?-1:1;Pl.set(-.68+.36*q,0,-.3*zt),Tl.setFromEuler(Pl),u.arms[bt].sh.quaternion.slerp(Tl,Ut),Pl.set(-1+.62*q,0,0),Tl.setFromEuler(Pl),u.arms[bt].el.quaternion.slerp(Tl,Ut)},_t=z.hu!=null?$t(z.hu):1,at=z.hand||"R";dt(at,z.rd*S*_t),_t<1&&dt(at==="L"?"R":"L",z.rd*S*(1-_t))}function Jg(u,S){u.root.updateMatrixWorld(!0),Is(u,u.mo.hand||"R",Pi);let z=u.mo.rbp||0,O=.2+1.15*z;return S.set(Pi.x+Math.sin(u.yaw)*O,.4+Math.max(0,Pi.y-ra(u)-.4)*(1-z),Pi.z+Math.cos(u.yaw)*O)}let Zg={dribble:.2,cross:.6};function Kg(u,S,z){let O=u.mo||(u.mo={}),q=O.rd>=.5?"run":O.drn||"dribble",dt=()=>{O.ds==="run"?(O.rc0=O.rcyc||0,O.rbp=0):O["dr_"+O.ds]=Zg[O.ds]};if(O.dsg!==S||!z||!O.ds){let _t=z&&O.dsg!==S;O.dsg=S,O.ds=q,O.dw=0,_t&&dt()}else q!==O.ds?(O.dw=(O.dw||0)+M,(O.bn||O.dw>.6)&&(O.ds=q,O.dw=0,dt())):O.dw=0;return O.he&&(O.he=!1,dt()),O.ds}function jg(u,S,z){return u.root.updateMatrixWorld(!0),Is(u,u.mo&&u.mo.hand||"R",Pi),z.set(Pi.x+Math.sin(u.yaw)*.12,.4+Math.max(0,Pi.y-ra(u)-.4)*(1-S),Pi.z+Math.cos(u.yaw)*.12),z}let Bs=new E,aa=new E,Ls=new E,Wr=new E,uh=.41;function $g(u,S,z){let O=z.sg,q=Jt.position,dt=M,_t=$t;for(let at of bo()){if(!at.hand||!at.root.visible)continue;Pd(at),at.root.updateMatrixWorld(!0);let bt=at.mo||(at.mo={}),Ut=bt.vw?Math.hypot(bt.vw[0],bt.vw[1]):0,zt=Math.sin(at.yaw),kt=Math.cos(at.yaw),Ot=at===z.fsc,re=Ot&&z.dunk&&u.dkT&&S>u.tR-.45&&S<=u.tR+.06,Ae=O.k==="hold"&&z.FIG[O.w]===at||re,xe=O.k==="drib"&&z.FIG[O.w]===at,Ve=(O.pass||O.poke)&&(z.FIG[O.p.w]||ve.pa)===at,jt=(O.pass||O.poke)&&(z.FIG[O.q&&O.q.w||"S"]||z.fsc)===at&&!re;for(let Te of["L","R"]){Is(at,Te,Ls),Bs.subVectors(q,Ls);let ye=Math.max(1e-4,Bs.length());Bs.multiplyScalar(1/ye);let Be={nd:Bs,w:0,flex:0,P:Ls,T:null,wt:0,cont:z.cont,dt,fast:!1},nn=1-_t((ye-.5)/.4);Be.fast=nn>.2;let tn=.2+.34*_t((Ut-7)/7),Cn=.1,Ye=.15,pe=sn=>{aa.copy(q).addScaledVector(Bs,-uh),Be.T=aa,Be.wt=sn},Xn=(1-_t((ye-2.2)/.8))*(Ot&&Te==="L"?1-hA:1);if(Ae&&Xn>0)Be.w=Xn,pe(Xn),Be.fast=nn>.2,tn+=(.24-tn)*Xn,Cn=.9*Xn,Ye=Xn;else if(xe){let sn=(1-_t((Math.hypot(q.x-Ls.x,q.z-Ls.z)-.45)/.6))*(q.y<Ls.y+.05?1:0),Xe=z.gw*Xn,bn=Math.max(nn,sn,Xe);bn>0&&(Be.w=bn,aa.copy(q).addScaledVector(Bs,-uh).lerp(Ls,1-Math.max(nn,Xe)),Be.T=aa,Be.wt=bn,tn+=(.12+.1*Math.max(nn,Xe)-tn)*bn,Cn=.8*bn,Ye=.8*bn)}else if(Ve&&S-O.a<.4){let sn=1-_t((S-O.a-.14)/.24);ye>.6&&z.cont&&_o.lengthSq()>1e-4&&Bs.copy(_o).normalize(),Be.fast=!0,Be.w=sn,nn>0&&pe(nn*sn),tn+=(.1-tn)*sn,Cn=.7*sn,Ye=.6*sn}else if(jt&&O.b-S<.5){let sn=_t((.5-(O.b-S))/.28),Xe=oa.on?_t((.34-(O.b-S))/.24):0;if(Be.w=sn,Xe>0){Wr.subVectors(oa,Ls);let bn=Wr.length();bn>.05&&Wr.multiplyScalar(1/bn),aa.copy(oa).addScaledVector(Wr,-uh),Be.T=aa,Be.wt=Xe}else Xn>0&&pe(Xn*sn);tn+=(.1-tn)*sn,Cn=.8*sn,Ye=.8*sn}else if(Ot&&S>=u.tR-.02&&S<u.ev.make+.8)if(z.rimF||Te==="L"){let sn=(1-_t((S-u.tR-.12)/.25))*(Te==="R"||ye<1.2?1:0);Be.w=sn,nn>0&&pe(nn*sn),tn+=(.14-tn)*sn,Cn=.5*sn}else{let sn=1-_t((S-u.ev.make-.2)/.45),Xe=_t((S-u.tR)/.09);Wr.set(zt*.5,-.86,kt*.5),Bs.lerp(Wr,Xe).normalize(),Be.w=sn,Be.fast=S<u.tR+.2,tn+=(.16-tn)*sn,Cn=.35*sn}else bt.df===C?(Wr.set(zt,.12,kt),Bs.lerp(Wr,_t((ye-.8)/1)).normalize(),Be.w=.65,tn=.05,Cn=.75,Ye=.5):ye<1.4&&(Be.w=.7*(1-_t((ye-.8)/.6)),tn=.15,Cn=.5);Ot&&Te==="R"&&S<u.tR+.06||bg(at,Te,Ls,Be,{x:ze(u,an),z:gn(u,Ee)}),Ed(at,Te,Be),Cd(at,Te,tn,Cn,Ye,z.cont,dt)}Td(at),gd(at,dt,z.cont,S)}}function Dl(u,S){let O=(u.t0!=null?u.t0:-.25)-2.5,q=u.left?-1:1,dt=u.left?0:94;if(!u.rfp){let kt=jt=>{let Te=Math.max(u.B[0].a,jt),ye;if(Te>=u.tR){let Be=u.SC.at(Math.min(Te,u.tR+1)),nn=.35*$t((Te-u.tR)/.8);ye=te(Be.x+(an-Be.x)*nn,Be.z+(Ee-Be.z)*nn)}else{let Be=u.B.find(tn=>Te>=tn.a&&Te<tn.b)||u.B[u.B.length-1],nn=Be.w&&Be.k!=="air"?Dr(u,Be.w).at(Te):null;if(nn)ye=nn;else{let tn=ar(u,Te);ye=te(tn[0],tn[2])}}return[ze(u,ye.x),gn(u,ye.z)]},Ot=([jt,Te])=>[Math.min(44,Math.max(6,25+(Te-25)*.45-5)),Math.min(90,Math.max(4,jt-q*13)),Math.min(90,Math.max(4,jt-q*3))],re=Math.ceil((u.dur+5-O)/.05),Ae=[],xe=Ot(kt(O)),Ve=xe.map((jt,Te)=>({x:jt,v:0,mv:0,V:Te?17:11}));for(let jt=0;jt<=re;jt++){let Te=Ot(kt(O+jt*.05));Ae.push(Ve.map(ye=>ye.x)),Ve.forEach((ye,Be)=>{let nn=Te[Be]-ye.x;Math.abs(nn)>2.6?ye.mv=1:Math.abs(nn)<.7&&Math.abs(ye.v)<1&&(ye.mv=0);let tn=Math.max(-13,Math.min(13,ye.mv?3.4*nn-3.1*ye.v:-5*ye.v));ye.v=Math.max(-ye.V,Math.min(ye.V,ye.v+tn*.05)),ye.x+=ye.v*.05})}u.rfp=Ae}let _t=Math.max(0,Math.min(u.rfp.length-1.001,(S-O)/.05)),at=Math.floor(_t),bt=u.rfp[at],Ut=u.rfp[at+1],zt=kt=>bt[kt]+(Ut[kt]-bt[kt])*(_t-at);return[[dt+q*1.7,zt(0)],[zt(1),52.6],[zt(2),-.6]]}let ip={L:new He,R:new He},tx=new He().setFromAxisAngle(new E(1,0,0),-.14);for(let u of["L","R"])ip[u].setFromEuler(new Ji(-2.9,0,u==="L"?.2:-.2));function ex(u,S){for(let z of["L","R"])S[z]>0&&(u.arms[z].sh.quaternion.slerp(ip[z],S[z]),u.arms[z].el.quaternion.slerp(tx,S[z]));u.sg3=S}function nx(u,S,z){eh(u,S,M),Jd(u,S,!1),Zd(u,S,!1),Ld(u,S,M,!1),Pd(u),u.root.updateMatrixWorld(!0);let O=Math.hypot(u.mo.vw[0],u.mo.vw[1]);for(let q of["L","R"]){let dt=u.sg3?u.sg3[q]:0;Is(u,q,Ls),Bs.set(Math.sin(u.yaw),.05,Math.cos(u.yaw)),Ed(u,q,{nd:Bs,w:dt*.9,flex:0,P:Ls,T:null,wt:0,cont:S,dt:M}),Cd(u,q,.24+.34*$t((O-7)/7),.1,.15,S,M,dt)}Td(u),gd(u,M,S,z)}function pr(u,S,z){let O=Math.atan2(S.x-u.root.position.x,S.z-u.root.position.z)-u.yaw;for(;O>Math.PI;)O-=2*Math.PI;for(;O<-Math.PI;)O+=2*Math.PI;O=Math.max(-1.2,Math.min(1.2,O))*z,u.neck.rotation.y=O*.4,u.head.rotation.y=O*.6}let mr=(u,S,z)=>{let O=S.left?-1:1;(u.mo||(u.mo={})).vw=[O*z.dx*10,O*z.dz*10]};function dh(u,S,z,O){S.v<8&&(u.mo?u.mo.df=C:u.mo={df:C}),u.mo&&(u.mo.nosl=!1),mr(u,O,S);let q=os(u,S.v,!1);if(!q)return;let dt=$t((S.v-.9)/1.2),_t=$t((S.v-7)/3);vi(u,q,_t*(1-z),_t*(1-z),dt)}function sp(u,S,z,O){dh(u,S,z,O)}function Il(u,S){let z=u.mo||(u.mo={});if(!z.hand){let _t=0;for(let at of u.nm||"")_t=_t*31+at.charCodeAt(0)>>>0;z.hand=_t%7===3?"L":"R"}let O=null;if(S){let _t=S.x-u.root.position.x,at=S.z-u.root.position.z,bt=_t*Math.cos(u.yaw)-at*Math.sin(u.yaw);Math.hypot(_t,at)<9&&Math.abs(bt)>.6&&(O=bt>0?"R":"L")}let q=z.vw;if((q?Math.hypot(q[0],q[1]):0)>6){let _t=Math.atan2(q[0],q[1]),at=z.hd0==null?0:_t-z.hd0;at=Math.atan2(Math.sin(at),Math.cos(at)),Math.abs(at)<.5&&M>0&&(z.tr=(z.tr||0)*.85+.15*Math.max(-4,Math.min(4,at/M))),z.hd0=_t,O==null&&Math.abs(z.tr||0)>.9&&(O=z.tr>0?"L":"R")}else z.hd0=null,z.tr=0;O==null&&(O=z.hand),O!==z.hand&&!(z.hu<1)?(z.wt=(z.wt||0)+M,z.wt>.22&&(z.bn||z.wt>.9)&&(z.hx=z.hand,z.hand=O,z.hu=0,z.wt=0)):z.wt=0,z.hu!=null&&z.hu<1&&(z.hu=Math.min(1,z.hu+M/.32),z.hu>=1&&(z.he=!0))}let rp=new He,op=new Ji;function Bl(u,S){if(!S||S.s<.03)return;let z=Math.min(1,S.s),O=S.x*Math.cos(u.yaw)-S.z*Math.sin(u.yaw),q=S.x*Math.sin(u.yaw)+S.z*Math.cos(u.yaw);op.set(.16*q*z,0,-.3*O*z),rp.setFromEuler(op),u.spine.quaternion.multiply(rp)}function ph(u,S,z,O){let q=Dr(S,z),dt=q.at(O),_t=ia(q,O),at=S.X,bt=S.left?-1:1,Ut=S.H0===z,zt=Jt.position;if(Xr(u,S,dt),Ut&&O<S.tG+.02)if(at.ic&&O>S.tSt){hn(u,bt,0,.2),wi(u,fn.hold,{a:0,ph:0}),mr(u,S,_t);let kt=os(u,_t.v,!1);kt&&vi(u,kt,$t((_t.v-1.2)/1.5)*.8)}else if(at.steal){let kt=S.OB.at(O);hn(u,bt*(kt.x-dt.x),bt*(kt.z-dt.z),.35);let Ot=$t((O-(S.tSt-.24))/.14)*(1-$t((O-(S.tSt+.1))/.2));wi(u,Ot>0?co([[fn.defend,1-Ot],[fn.reach,Ot]]):fn.defend,{a:0,ph:0}),sp(u,_t,Ot,S)}else hn(u,bt,0,.12),wi(u,fn.hold,{a:0,ph:0});else if(Ut&&at.tThrow!=null&&O<at.tThrow+.35){let kt=at.tThrow,Ot=Dr(S,S.CH).at(at.tO),re=Et(Ot,dt);hn(u,bt*re.x,bt*re.z,.3);let Ae=$t((O-(kt-.5))/.16)*(1-$t((O-(kt+.3))/.25));wi(u,co([[fn.hold,1-Ae],[fn.pass,Ae*1.6]]),{a:_t.a,ph:O*2*Math.PI*1.5}),Ae>0&&vi(u,Ds(Jn.pass,O-kt+Jn.pass.ev.release,P.b),Ae,Ae,Ae*(1-$t((_t.v-2)/3)))}else if(!Ut&&O<at.react)hn(u,zt.x-u.root.position.x,zt.z-u.root.position.z,.25),wi(u,fn.defend,{a:0,ph:0}),sp(u,_t,0,S);else{_t.v>1.5?hn(u,bt*_t.dx,bt*_t.dz,.25):hn(u,zt.x-u.root.position.x,zt.z-u.root.position.z,.2),wi(u,fn.stand,{a:0,ph:0}),mr(u,S,_t);let kt=os(u,_t.v,!1);kt&&vi(u,kt,$t((_t.v-1.2)/1.5))}pr(u,zt,.9)}function ix(u,S){let z=ve.ob,O=u.OB.at(S),q=ia(u.OB,S),dt=u.left?-1:1;Xr(z,u,O);let _t=u.X,at=_t.ic?_t.tPass:null;if(at!=null&&S>at-.5&&S<at+.55){let bt=u.SC&&Dr(u,u.H0).at(u.tSt),Ut=Et(bt,O);hn(z,dt*Ut.x,dt*Ut.z,.35);let zt=$t((S-(at-.5))/.16)*(1-$t((S-(at+.3))/.25));wi(z,co([[fn.stand,1-zt],[fn.pass,zt*1.6]]),{a:0,ph:0},S<at-.05?{bp:.5}:null),mr(z,u,q);{let kt=os(z,q.v,!1);kt&&vi(z,kt,0,0,$t((q.v-1.2)/1.5))}S<at-.05&&(Il(z,null),vi(z,os(z,q.v,!0),1-zt),Rl(z,1-zt)),zt>0&&vi(z,Ds(Jn.pass,S-at+Jn.pass.ev.release,P.b),zt,zt,zt*(1-$t((q.v-2)/3)))}else if(S<(at!=null?at:u.tSt)){q.v>1.2&&hn(z,dt*q.dx,dt*q.dz,.3),wi(z,fn.stand,{a:0,ph:0},{bp:.5}),mr(z,u,q);let bt=Dr(u,u.H0);Il(z,bt?(()=>{let Ut=bt.at(S);return{x:ze(u,Ut.x),z:gn(u,Ut.z)}})():null),vi(z,os(z,q.v,!0),1),Rl(z,1)}else{q.v>2?hn(z,dt*q.dx,dt*q.dz,.25):hn(z,Jt.position.x-z.root.position.x,Jt.position.z-z.root.position.z,.3),wi(z,fn.stand,{a:0,ph:0}),mr(z,u,q);let bt=os(z,q.v,!1);bt&&vi(z,bt,$t((q.v-1.2)/1.5))}pr(z,Jt.position,.9)}function sx(u,S){let z=te(an,Ee),O=u.p,q=O.f==="d"||O.f==="l",dt=u.tr,_t=u.X,at=u._lt!=null&&S>u._lt&&S-u._lt<.25;u._lt=S,jn=at?M*9:1e9,na=u,ss=S,Kd(O.j||"",O.n,O.id),jd(O.dd),ht(O),Ms(O,u),u.solo&&(ve.dp.root.visible=!1);let bt=Math.min(1,.45+.55*((Math.min(O.q||1,5)-1)*12+12-Math.min(720,O.s||0)/60)/40);for(let Mt of bo()){let Le=Mt.mats&&Mt.mats.body&&Mt.mats.body.userData&&Mt.mats.body.userData.swt;Le&&(Le.value=bt)}for(let Mt of bo())Mt.hand&&Sd(Mt);let Ut=Ai(u),zt=u.left?-1:1,kt=Mt=>Mt&&{x:ze(u,Mt.x),z:gn(u,Mt.z)},Ot=Mt=>Mt&&{s:Mt.s,x:zt*Mt.x,z:zt*Mt.z},re=dt&&!u.solo&&S<(u.H0==="P"?u.tG+.02:u.tH),Ae=dt&&(u.H0==="S"?S<u.tG+.02||u.CH!=="S"&&S<_t.tThrow+.3:S<_t.react),xe=u.PA.at(S),Ve=ia(u.PA,S),jt=ve.pa,Te=Et(u.SC.at(u.tC),xe),ye=Math.max(0,1-Math.abs(S-u.tP)/.22),Be=S<u.tP-.05&&(!dt||S>=u.tH)&&!u.pHold,nn=Math.abs(Math.sin(Math.PI*S/.34)),tn=Be?1-$t((S-(u.tP-.32))/.26):0;if(re)ph(jt,u,"P",S);else if(!u.solo){if(Xr(jt,u,xe),S<u.tD-.05&&!dt){let Le=Et(z,xe);hn(jt,(u.left?-1:1)*Le.x,(u.left?-1:1)*Le.z,.2)}else S<u.tP-.18&&Ve.v>1.5?hn(jt,(u.left?-1:1)*Ve.dx,(u.left?-1:1)*Ve.dz,.25):hn(jt,(u.left?-1:1)*Te.x,(u.left?-1:1)*Te.z,.3);wi(jt,co([[fn.stand,1-ye],[fn.pass,ye*1.6]]),{a:0,ph:0},Be?{bp:nn}:null),mr(jt,u,Ve);{let Le=os(jt,Ve.v,!1),Pe=$t((Ve.v-1.2)/1.5),Se=tn>0?0:S>u.tP+.3?Pe:0;Le&&vi(jt,Le,Se,Se,Pe)}if(tn>0){Il(jt,u.solo?null:kt(fe(Ut,1,S)));let Le=os(jt,Ve.v,!0,S<u.tD&&!dt),Pe=$t((Ve.v-1.2)/1.5);vi(jt,Le,tn,tn,tn*(1-Pe)),Rl(jt,tn)}let Mt=$t((S-(u.tP-.5))/.16)*(1-$t((S-(u.tP+.3))/.25));Mt>0&&vi(jt,Ds(Jn.pass,S-u.tP+Jn.pass.ev.release,P.b),Mt,Mt,Mt*(1-$t((Ve.v-2)/3)))}let Cn=u.SC.at(S),Ye=ia(u.SC,S),pe=ve.sc,Xn=Rr(u.J,S),sn=O.f==="j"?Jn.jumpShot:q||O.f==="f"?Jn.layup:null,Xe=0,bn=0,Wn=O.f==="d";if(sn){let Mt=u.tR-sn.ev.release+(O.f==="j"?O.m==="step"||O.m==="pull"?.85:.55:.5);Xe=$t((S-Mt)/.25)*(1-$t((S-(u.ev.make+.45))/.4)),Wn&&(bn=$t((S-(u.tR-(u.lob&&u.dkT?.38:.22)))/.16)*(1-$t((S-(u.tR+.2))/.25)))}hA=sn&&!Wn?$t((S-(u.tR-(O.f==="j"?.1:.2)))/.1):0;let Qi=Wn?Xn*Math.max(.3,Math.min(3,(u.dkT?11:10.55)-pe.root.scale.x*(sb+(pe.hand&&pe.hand.R.s1?.17:0)))):Xn*(1-Xe);if(O.m==="step"){let Mt=(S-(u.tC+.31))/.22;Mt>0&&Mt<1&&(Qi+=.5*4*Mt*(1-Mt))}Xr(pe,u,Cn,Qi);let be=Et(z,Cn);if(!Ae)if(u.bk&&S>u.bk[0]&&S<u.bk[1])hn(pe,-(u.left?-1:1)*be.x,-(u.left?-1:1)*be.z,.3);else if(u.solo&&S<u.tC&&(u.tAt==null||S<u.tAt))hn(pe,(u.left?-1:1)*be.x,(u.left?-1:1)*be.z,.3);else if(S<u.tC-.25&&Ye.v>1.2)hn(pe,(u.left?-1:1)*Ye.dx,(u.left?-1:1)*Ye.dz,.3);else if(u.lob&&Wn&&S>u.tC-.45)hn(pe,(u.left?-1:1)*be.x,(u.left?-1:1)*be.z,.3);else if(S<u.tC&&!u.solo)hn(pe,(u.left?-1:1)*(xe.x-Cn.x),(u.left?-1:1)*(xe.z-Cn.z),.25);else if(O.m==="turn"&&S<u.tC+.56){let Mt=u.left?-1:1,Le=Math.atan2(Mt*(xe.x-Cn.x),Mt*(xe.z-Cn.z)),Se=Math.atan2(Mt*be.x,Mt*be.z)-Le;for(;Se>Math.PI;)Se-=2*Math.PI;for(;Se<-Math.PI;)Se+=2*Math.PI;pe.yaw=Le+Se*$t((S-(u.tC+.28))/.26),pe.root.rotation.y=pe.yaw}else hn(pe,(u.left?-1:1)*be.x,(u.left?-1:1)*be.z,.3);let _n;if(Wn&&u.lob&&u.dkT&&S>u.tR-.42&&S<u.tR){let Mt=$t((S-(u.tR-.42))/.2);_n=[[fn.stand,1-Mt],[fn.dunk,Mt]]}else if(S<u.tC-.15)_n=[[fn.stand,1]];else if(S<u.tR)_n=Wn&&S>u.tR-.24?[[fn.dunk,1]]:[[fn.hold,1]];else if(q){let Mt=$t((S-u.tR-.02)/.14);_n=Wn?[[fn.dunk,1-Mt],[fn.slam,Mt]]:[[fn.layup,1]]}else{let Mt=Pr((S-u.tR+.14)/.22);_n=[[fn.setShot,1-Mt],[fn.release,Mt]]}if(S>u.ev.make+.35){let Mt=Pr((S-u.ev.make-.35)/.3);_n=[[u.I>=1||O.p===3?fn.celebrate:fn.stand,Mt],..._n.map(([Pe,Se])=>[Pe,Se*(1-Mt)])]}let Yi=Qi>.15,pi=u.B.some(Mt=>Mt.k==="drib"&&Mt.w==="S"&&S>=Mt.a&&S<Mt.b);if(wi(pe,co(_n),{a:0,ph:0},pi?{bp:nn}:null),Xe<1&&!Ae){if(mr(pe,u,Ye),pi)Il(pe,kt(fe(Ut,0,S))),vi(pe,os(pe,Ye.v,!0,u.solo&&u.tAt!=null&&S<u.tAt),1-Xe),Rl(pe,1-Xe);else if(!Yi){let Mt=os(pe,Ye.v,!1);Mt&&vi(pe,Mt,(1-Xe)*$t((Ye.v-1.2)/1.5),(1-Xe)*$t((Ye.v-1.2)/1.5)*(S<u.tC-.1?1:0),(1-Xe)*$t((Ye.v-1.2)/1.5))}}if(Xe>0&&vi(pe,Ds(sn,S-u.tR+sn.ev.release,P.b),Xe,Wn?Xe*(1-bn)*(u.lob&&u.dkT?.3:1):Xe),O.f==="j"&&(O.fl||"").indexOf("f")>=0){let Mt=$t((S-(u.tR-.3))/.24)*(1-$t((S-(u.tR+.22))/.26));Mt>0&&pe.pelvis.quaternion.premultiply(Qg.setFromAxisAngle(qg,-.32*Mt))}Ae&&ph(pe,u,"S",S),u.OB&&ve.ob&&ix(u,S),u.XA&&ve.xa&&ph(ve.xa,u,"X",S);let ii=fe(Ut,0,S)||yn(u,S),as=(u.solo?null:fe(Ut,1,S))||mn(u,S),ti=Rr(u.JD,S);Xr(ve.ds,u,ii,ti),Xr(ve.dp,u,as);let Si=ia({at:Mt=>fe(Ut,0,Mt)||yn(u,Mt)},S),ki=ia({at:Mt=>(u.solo?null:fe(Ut,1,Mt))||mn(u,Mt)},S),Ri=dt&&S<_t.react+.1;if(Ri)for(let Mt of[ve.ds,ve.dp])hn(Mt,Jt.position.x-Mt.root.position.x,Jt.position.z-Mt.root.position.z,.3);else Si.v>8&&ti<.1?hn(ve.ds,(u.left?-1:1)*Si.dx,(u.left?-1:1)*Si.dz,.3):hn(ve.ds,(u.left?-1:1)*(Cn.x-ii.x),(u.left?-1:1)*(Cn.z-ii.z),.35);Ri||(ki.v>8?hn(ve.dp,(u.left?-1:1)*ki.dx,(u.left?-1:1)*ki.dz,.3):hn(ve.dp,(u.left?-1:1)*(xe.x-as.x),(u.left?-1:1)*(xe.z-as.z),.35));let zn=Math.max(ti>.1?1:0,O.f==="j"?$t((S-(u.tR-.55))/.3)*(1-$t((S-(u.ev.make+.2))/.4)):0),bs=Ri?fn.stand:fn.defend;wi(ve.ds,zn>0?co([[bs,1-zn],[fn.contest,zn]]):bs,{a:0,ph:0}),wi(ve.dp,bs,{a:0,ph:0});for(let[Mt,Le,Pe,Se]of[[ve.ds,Si,ti,zn],[ve.dp,ki,0,0]])Pe>.1||dh(Mt,Le,Se,u);Ri||(Bl(ve.ds,Ot(li(Ut,0,S))),u.solo||Bl(ve.dp,Ot(li(Ut,1,S)))),Yi||Bl(pe,Ot(li(Ut,Ut.nA,S)));for(let Mt of[jt,pe,ve.ds,ve.dp,ve.ob,ve.xa])Mt&&Mt.hand&&Mt.root.visible&&eh(Mt,at,M,Mt===pe&&Xe>.6&&S<u.ev.make+.3);let ci={P:jt,S:pe,O:ve.ob||pe,X:ve.xa||pe},Qr=u.B.find(Mt=>S>=Mt.a&&S<Mt.b)||u.B[u.B.length-1],qs=(ci[Qr.w]||pe).yaw,gr=Math.sin(qs),Ap=Math.cos(qs),cx=-Ap,fx=gr,Ll={x:(gr*.75+cx*.38)*(u.left?-1:1),z:(Ap*.75+fx*.38)*(u.left?-1:1)},uA=ar(u,S,Ll);Jt.position.set(ze(u,uA[0]),uA[1],gn(u,uA[2]));let Ze=Qr;oa.on=!1;let lp=0;if(Ze.k==="drib"){let Mt=Ze.w==="P",Le=Ze.w==="O",Pe=ci[Ze.w]||pe,Se=Mt?tn:Le?1:pi?1-Xe:0,We=Le?u.X&&u.X.ic?$t((S-(Ze.b-.32))/.22):0:Mt?$t((S-(u.tP-.3))/.18):Math.max(Xe,$t((S-(Ze.b-.25))/.2)),rn=Kg(Pe,Ze,at),xn=Pe.mo,mi=Ze.b-Ze.a;if(mi<.8?jg(Pe,1-Math.abs(Math.cos(Math.PI*Pr((S-Ze.a-.02)/Math.max(.2,mi-.12)))),Jt.position):rn==="run"?Jg(Pe,Jt.position):Yg(Pe,Jn[rn],xn["dr_"+rn]||0,Jt.position),xn.hu!=null&&xn.hu<1&&Se>.5){Pe.root.updateMatrixWorld(!0);let As=xn.hu,So=Pe.root.scale.x,Nl=.75*So+(xn.rd>.5?1:0),gh=Pe.root.position.x+Math.sin(Pe.yaw)*Nl,xh=Pe.root.position.z+Math.cos(Pe.yaw)*Nl;if(As<.5){let xr=Is(Pe,xn.hx||"R",hr),vr=1-Math.cos(Math.PI*As);Jt.position.set(xr.x+(gh-xr.x)*vr,(xr.y-ra(Pe))*(1-vr)+.4*vr,xr.z+(xh-xr.z)*vr)}else{let xr=Is(Pe,xn.hand,Pi),vr=Math.sin(Math.PI*(As-.5));Jt.position.set(gh+(xr.x-gh)*vr,.4*(1-vr)+(xr.y-ra(Pe))*vr,xh+(xr.z-xh)*vr)}}Pe.root.updateMatrixWorld(!0),Is(Pe,xn.hand||"R",hr),xn.bn=Math.hypot(Jt.position.x-hr.x,Jt.position.y-hr.y+ra(Pe),Jt.position.z-hr.z)<.5,We>0&&Jt.position.lerp(wo(Pe,ur),We),lp=We}else if(Ze.k==="hold"&&ci[Ze.w])wo(ci[Ze.w],Jt.position);else if(Ze.pass||Ze.poke){let Mt=$t((S-Ze.a)/(Ze.poke?.06:.14)),Le=$t((Ze.b-S)/Math.min(.5,(Ze.b-Ze.a)*.7)),Pe=Ze.q&&Ze.q.w||"S",Se=ci[Pe]||pe;if(Le<1&&!(Wn&&u.lob&&u.dkT&&Ze.b>u.tR-.1)){let We=ar(u,Ze.b-.001,Ll),rn=Dr(u,Pe).at(Ze.b);wo(Se,ur),oa.copy(ur),oa.on=!0,ur.x+=ze(u,rn.x)-Se.root.position.x-ze(u,We[0]),ur.y-=We[1],ur.z+=gn(u,rn.z)-Se.root.position.z-gn(u,We[2]),Jt.position.addScaledVector(ur,1-Le)}Mt<1&&Jt.position.lerpVectors(wo(ci[Ze.p.w]||jt,ur),Jt.position,Mt)}else if((Ze.k==="air"||Ze.k==="line")&&Ze.a>=u.tR-.01&&S-u.tR<.3&&!(Wn&&u.dkT)&&(Jt.position.lerpVectors(wo(pe,ur),Jt.position,Wn?$t((S-(u.tR+.03))/.09):$t((S-u.tR)/.28)),!Wn)){let Mt=Jt.position.x-ze(u,an),Le=Jt.position.z-gn(u,Ee),Pe=Math.hypot(Mt,Le)||.001,Se=Pe-.75,We=Jt.position.y-10,rn=Math.hypot(Se,We);if(rn<.43&&rn>.001){let xn=.43/rn,mi=(.75+Se*xn)/Pe;Jt.position.set(Jt.position.x+Mt*(mi-1),10+We*xn,Jt.position.z+Le*(mi-1))}}if(Wn&&u.dkT){let Mt=u.tR-.4,Le=u.tR+.05,Pe=Le+.25;if(S>Mt&&S<Pe){let Se=wo(pe,Xg);if(Re=Se.toArray(),S<=Le){let We=u.dkT,rn=an+(We[0]-an)*.33,xn=Ee+(We[2]-Ee)*.33,mi=S-u.tR;if(mi<=0)dr.copy(Se).lerp(ep.set(ze(u,We[0]),We[1],gn(u,We[2])),$t((S-Mt)/(u.tR-.08-Mt)));else{let So=Math.min(1,mi/.06);dr.set(ze(u,We[0]+(rn-We[0])*So),We[1]+(10.55-We[1])*So,gn(u,We[2]+(xn-We[2])*So))}Qs.subVectors(dr,Se);let As=Math.hypot(Qs.x,Qs.z);As>2.6&&(Qs.x*=2.6/As,Qs.z*=2.6/As),Qs.y=Math.max(-.8,Math.min(1.8,Qs.y)),(u._dk||(u._dk=new E)).copy(Qs)}else Qs.copy(u._dk||dr.set(0,0,0)).multiplyScalar(1-$t((S-Le)/(Pe-Le)));pe.root.position.add(Qs),S<=Le&&(!u.lob||S>=u.tR)&&wo(pe,Jt.position)}}let Bn=u._bs||(u._bs={o:new E,q:new E,v:new E,d:new E,u:1,T:.2,sk:1,sg:null});if(at){dr.subVectors(Jt.position,Bn.q);let Mt=Ze!==Bn.sg,Le=(Ze.k==="drib"||Ze.k==="hold"||Mt?42:95)*M+.08,Pe=Bn.sk;Bn.sk=0,(Pe?dr.length()>Le+.6:dr.length()>Le&&ep.subVectors(dr,Bn.v).length()>(Mt&&Ze.k==="hold"?75:50)*M+.1)&&(Bn.d.subVectors(Bn.o,Jt.position),!Mt&&!Pe&&Bn.d.add(Bn.v),Bn.u=0,Bn.T=Math.max(.1,Math.min(.22,Bn.d.length()/16)),Bn.sk=1),Bn.q.copy(Jt.position),Bn.sk||Bn.v.copy(dr),Bn.u<1&&(Bn.u=Math.min(1,Bn.u+M/Bn.T),Jt.position.addScaledVector(Bn.d,1-$t(Bn.u)),Jt.position.y<.4&&(Jt.position.y=.4))}else Bn.u=1,Bn.sk=1,Bn.q.copy(Jt.position);Bn.o.copy(Jt.position),Bn.sg=Ze,_o.subVectors(Jt.position,np),np.copy(Jt.position);let cp=Math.min(30,Math.hypot(_o.x,_o.z)/M);cp>.5&&Ze.k!=="hold"&&(fh.set(-_o.z,0,_o.x).normalize(),Ze.k==="drib"?Jt.rotateOnWorldAxis(fh.negate(),cp/.4*M*.5):Jt.rotateOnWorldAxis(fh,15.7*M*(Ze.k==="fall"?.35:1))),we.position.set(Jt.position.x,.02,Jt.position.z),we.material.opacity=Math.max(.15,1-uA[1]/14);let dA={x:Jt.position.x,z:Jt.position.z},hx=Dl(u,S),Aa=Dl(u,S-.1),fp=O.p===3;if(fp&&u.rs3==null){let Mt=u.SC.at(u.tR),Le=ze(u,Mt.x),Pe=gn(u,Mt.z),Se=Dl(u,u.tR);u.rs3=[0,1,2].sort((We,rn)=>Math.hypot(Se[We][0]-Le,Se[We][1]-Pe)-Math.hypot(Se[rn][0]-Le,Se[rn][1]-Pe))[0]}if(is.forEach((Mt,Le)=>{Mt.hand&&Sd(Mt);let[Pe,Se]=hx[Le],We=Math.hypot(Pe-Aa[Le][0],Se-Aa[Le][1])/.1;Mt.root.position.set(Pe,0,Se),un(Mt,Pe-Aa[Le][0],Se-Aa[Le][1],We,Jt.position.x-Pe,Jt.position.z-Se,.2),wi(Mt,fn.stand,{a:0,ph:0}),Object.assign(Mt.mo||(Mt.mo={}),{vw:[(Pe-Aa[Le][0])/.1,(Se-Aa[Le][1])/.1],nosl:!0});let rn=os(Mt,We,!1);rn&&vi(Mt,rn,$t((We-1)/1.5));let xn=fp&&Le===u.rs3?1-$t((S-u.ev.make-1.5)/.5):0;ex(Mt,{R:$t((S-u.tR+.15)/.38)*xn,L:$t((S-u.ev.make-.12)/.36)*xn}),pr(Mt,dA,.9)}),vt.length||At.length){let Mt=ae(u,S),Le=ae(u,S-.06),Pe=u.I>=1&&S>u.ev.make+.4;vt.forEach((Se,We)=>{if(!Mt.T[We]){Se.root.visible=!1;return}let rn=fe(Ut,2+We,S)||Mt.T[We],xn=fe(Ut,2+We,S-.06)||Le.T[We]||rn;Xr(Se,u,rn);let mi=Math.hypot(rn.x-xn.x,rn.z-xn.z)/.06;un(Se,zt*(rn.x-xn.x),zt*(rn.z-xn.z),mi,dA.x-Se.root.position.x,dA.z-Se.root.position.z,mi>2?.2:.12),(Se.mo||(Se.mo={})).nosl=!0,wi(Se,Pe?co([[fn.stand,.4],[fn.celebrate,.6]]):fn.stand,{a:0,ph:0}),mr(Se,u,{dx:(rn.x-xn.x)/.6,dz:(rn.z-xn.z)/.6});let As=os(Se,mi,!1);As&&vi(Se,As,$t((mi-1)/1.5)),pr(Se,dA,.9)}),At.forEach((Se,We)=>{if(!Mt.O[We]){Se.root.visible=!1;return}let rn=fe(Ut,2+Ut.nT+We,S)||Mt.O[We],xn=fe(Ut,2+Ut.nT+We,S-.06)||Le.O[We]||rn;Xr(Se,u,rn);let mi=Math.hypot(rn.x-xn.x,rn.z-xn.z)/.06,As=Mt.T[se(u).A[We]]||rn,So=(As.x+(S<u.tC?xe.x:Cn.x))/2-rn.x,Nl=(As.z+(S<u.tC?xe.z:Cn.z))/2-rn.z;mi>8?hn(Se,(u.left?-1:1)*(rn.x-xn.x),(u.left?-1:1)*(rn.z-xn.z),.2):hn(Se,(u.left?-1:1)*So,(u.left?-1:1)*Nl,.15),wi(Se,fn.defend,{a:0,ph:0}),dh(Se,{v:mi,dx:(rn.x-xn.x)/.6,dz:(rn.z-xn.z)/.6},0,u),Bl(Se,Ot(li(Ut,2+Ut.nT+We,S))),pr(Se,dA,.9)})}for(let Mt of[...vt,...At])Mt.hand&&Mt.root.visible&&eh(Mt,at,M);let hp=[jt,pe,ve.ds,ve.dp,...is,...vt,...At,ve.ob,ve.xa].filter(Boolean);hp.forEach((Mt,Le)=>{let Pe=Gr[Le];if(!Pe)return;let Se=Mt.root.position.y,We=Mt.root.scale.x*(1+Se*.12);Pe.position.set(Mt.root.position.x,.012,Mt.root.position.z),Pe.scale.set(We,We,We),Pe.material.opacity=Mt.root.visible?.62*Math.max(0,1-Se/5):0});for(let Mt=hp.length;Mt<Gr.length;Mt++)Gr[Mt].material.opacity=0;let ux={x:ze(u,an),z:gn(u,Ee)},mh={x:Jt.position.x,z:Jt.position.z};Ae||pr(pe,S<u.tC&&!u.solo?jt.root.position:ux,1),!re&&!u.solo&&pr(jt,S<u.tP?pe.root.position:mh,.8),pr(ve.ds,mh,.9),pr(ve.dp,mh,.9);let pA=(Mt,Le,Pe)=>$t((Pe-Mt)/(Le-Mt));pe.hand||(pe.arms.R.hd.rotation.x=q?.5*pA(u.tR,u.tR+.15,S)-.5*pA(u.ev.make+.2,u.ev.make+.5,S):-.75*pA(u.tC,u.tC+.25,S)+1.75*pA(u.tR-.1,u.tR+.06,S)-1*pA(u.ev.make+.25,u.ev.make+.7,S)),Wi=Ze.k==="drib"||Ze.k==="hold"?ci[Ze.w]:null,In(at,[pe,ci[Ze.w]||pe,Ze.p&&ci[Ze.p.w]||pe,Ze.q&&ci[Ze.q.w]||pe]);for(let Mt of bo())if(Mt.root.visible){let Le=Mt===pe&&(Xe>.05||S>u.tR-.3&&S<u.ev.make+.6);Jd(Mt,at,Le),Zd(Mt,at,Le)}for(let Mt of bo())Mt.root.visible&&Mt.hand&&Ld(Mt,at,M,Mt===pe&&S>u.tR-(q?.37:.3)&&S<u.ev.make+.35);$g(u,S,{sg:Ze,gw:lp,FIG:ci,fsc:pe,dunk:Wn,rimF:q,cont:at});for(let Mt of is)Mt.hand&&nx(Mt,at,S);let dx=yt.baskets[u.left?1:0].net,px=u.left?94-88.75:88.75,mA=S-u.ev.make+.12,up=0,dp=0,pp=0,mp=0;if(mA>0&&mA<2.2){let Mt=ar(u,u.ev.make-.08,Ll),Le=ar(u,u.ev.make,Ll),Pe=ze(u,Le[0])-ze(u,Mt[0]),Se=gn(u,Le[2])-gn(u,Mt[2]),We=Math.hypot(Pe,Se)||1;Pe/=We,Se/=We;let rn=.38*Math.exp(-mA*2.6)*Math.sin(mA*11.5);up=Pe*rn,dp=Se*rn;let xn=Jt.position.y,mi=Math.hypot(Jt.position.x-px,Jt.position.z-25)<.8&&xn<10.1&&xn>8.2;pp=mi?.28:0,mp=mi?.25:.12*Math.exp(-mA*4)}return Xd(dx,up,dp,pp,mp),uA}function ub(u,S,z){let O=u.PA.at(S),q=u.SC.at(S),dt=[O,q,te(z[0],z[2]),te(an,Ee)],_t=Math.atan(Math.tan(W*Math.PI/360)*o.aspect)*.86,at=.3*z[2]+.25*q.z+.2*O.z+.25*Ee,bt=Math.min(...dt.map(Ae=>Ae.x)),Ut=22,zt=0;for(let Ae=0;Ae<14;Ae++){zt=bt-Ut;let xe=0;for(let Ve of dt)xe=Math.max(xe,Math.abs(Math.atan2(Ve.z-at,Ve.x-zt)));if(xe<_t)break;Ut+=3}let kt=Math.max(...dt.map(Ae=>Ae.x))*.6+(zt+Ut)*.4,Ot=new E(zt,9+Ut*.12,at),re=new E(kt+4,7.4,.7*at+.3*Ee);return u.left&&(Ot.set(94-Ot.x,Ot.y,50-Ot.z),re.set(94-re.x,re.y,50-re.z)),{pos:Ot,look:re}}function ap(u,S,z){let O=u.left?-1:1,q=u.PA.at(S),dt=u.SC.at(S),_t=[new E(ze(u,z[0]),z[1],gn(u,z[2])),new E(ze(u,q.x),3,gn(u,q.z)),new E(ze(u,dt.x),3,gn(u,dt.z)),new E(ze(u,an),10,gn(u,Ee))],at=1-$t((S-(u.tP-.7))/.5),bt=$t((S-(u.tC-.1))/.45),Ut=Math.max(0,1-at-bt),zt=[.55*at+.45*Ut+.5*bt,.35*at+.2*Ut+.04*bt,.05*at+.3*Ut+.38*bt,.05*at+.05*Ut+.08*bt],kt=new E;zt.forEach((Ye,pe)=>kt.addScaledVector(_t[pe],Ye)),kt.y=3.4;let Ot=[_t[0],_t[1],_t[2]].filter((Ye,pe)=>pe===0||(pe===1?at+Ut>.3:bt+Ut>.3));if(u.solo&&(Ot=[_t[0],_t[2]]),u.heave&&S>u.tR+.2){let Ye=$t((S-u.tR-.2)/.6);kt.lerp(new E().addScaledVector(_t[0],.45).addScaledVector(_t[3],.55),Ye),kt.y=3.4+3.2*Ye,Ot=Ye>.5?[_t[0],_t[3]]:Ot}if(u.tr){let Ye=1-$t((S-u.tH)/.6),pe=S<u.tSt&&u.OB?u.OB.at(S):Dr(u,u.H0).at(S),Xn=new E(ze(u,pe.x),3,gn(u,pe.z)),sn=ar(u,S-.1),Xe=ar(u,S+.1),bn=Math.max(-5,Math.min(5,(Xe[0]-sn[0])/.2*.28))*O;Ye>0&&(kt.lerp(new E().addScaledVector(_t[0],.7).addScaledVector(Xn,.3),Ye),kt.y=3.4,Ot=Ye>.5?[_t[0],Xn]:Ot),S<u.tC&&(kt.x+=bn)}let re=(u.p.f==="d"||u.p.f==="l")&&!u.heave?$t((S-(u.tR-.8))/.4)*(1-$t((S-(u.ev.make+.6))/.5)):0;if(re>0){let Ye=new E(ze(u,an),u.p.f==="d"?12:10.8,gn(u,Ee)),pe=(_t[0].x+_t[2].x+Ye.x)/3,Xn=(_t[0].z+_t[2].z+Ye.z)/3;kt.y+=(u.p.f==="d"?2.4:1.4)*re,kt.x+=(pe-kt.x)*.45*re,kt.z+=(Xn-kt.z)*.45*re,re>.2&&(Ot=[...Ot.filter(sn=>sn!==_t[1]||re<.5),Ye])}let Ae=new E(-.3*O,.47,.83).normalize(),xe=W*Math.PI/360,Ve=Math.atan(Math.tan(xe)*o.aspect),jt=new E,Te=new E,ye=new E,Be=new E,nn=new E,tn=new E(0,1,0),Cn=23;for(let Ye=0;Ye<10;Ye++){jt.copy(kt).addScaledVector(Ae,Cn),Te.subVectors(kt,jt).normalize(),ye.crossVectors(Te,tn).normalize(),Be.crossVectors(ye,Te);let pe=!0;for(let Xn of Ot){nn.subVectors(Xn,jt);let sn=nn.dot(Te);if(Math.abs(nn.dot(ye)/sn)>Math.tan(Ve)*.78||Math.abs(nn.dot(Be)/sn)>Math.tan(xe)*.74){pe=!1;break}}if(pe)break;Cn+=3}return{pos:jt.clone(),look:kt.clone()}}function rx(u,S,z,O){O=O||"top";let q=O==="top"?.14:.06,dt=u.left?-1:1,_t=u.t0!=null?u.t0+.1:0;S=Math.max(0,(S-q)/(1-q));let at=S*S*S*(S*(S*6-15)+10),bt=ap(u,_t,z),Ut=ar(u,_t),zt=ze(u,Ut[0]),kt=gn(u,Ut[2]),Ot,re,Ae=1.5;O==="base"?(Ot=new E(47+dt*60,27,25+5*dt),re=new E(zt,3,kt),Ae=1):O==="side"?(Ot=new E(zt-dt*6,4.6,57),re=new E(zt+dt*4,4.2,Math.min(30,kt)),Ae=.7):O==="corner"?(Ot=new E(47+dt*55,9,54),re=new E(zt,3.5,kt),Ae=1.2):(Ot=new E(-38,55,25),re=new E(50,32,25),u.left&&(Ot.set(132,55,25),re.set(44,32,25)));let xe=new E().lerpVectors(Ot,bt.pos,at);return xe.y=Ot.y+(bt.pos.y-Ot.y)*Math.pow(at,Ae),{pos:xe,look:new E().lerpVectors(re,bt.look,at)}}let ox=kg({P:ju,F:ve,fx:ze,fz:gn,simSec:Ai,simAt:fe,refPath:Dl});function ax(u,S,z){let O=new E(ze(u,z[0]),0,gn(u,z[2]));return{pos:new E(ze(u,an+22),24,gn(u,Ee)*.65+O.z*.35),look:new E(O.x,4,O.z*.8+gn(u,Ee)*.2)}}function Ax(u){let S=$e[u].p;yt.jumbo.update(S,!1),Wd(S)}let bo=()=>[...["pa","sc","ds","dp","ob","xa"].map(u=>ve[u]),...vt,...At].filter(Boolean),lx=null;for(let u of $e){yield;let S=u.p;Kd(S.j||"",S.n,S.id),yield,jd(S.dd),yield,Ms(S,u),Ai(u),yield,ae(u,u.t0!=null?u.t0:-.25)}return{D:L,scene:J,arena:yt,refl:Yt,PL:$e,pose:sx,camTV:ap,introCam:rx,REP:ox,baseCam:ax,caption:Ax,figs:lx,figList:bo,refs:is}}function k(L){let it=i.getBoundingClientRect(),J=r.getPixelRatio(),ut=Math.max(64,Math.round(Math.max(10,it.width)*J*v)),It=Math.max(64,Math.round(Math.max(10,it.height)*J*v));L.refl.getRenderTarget().setSize(ut,It),Ws.texel.value.set(1/ut,1/It)}let W=42;function tt(){let L=i.getBoundingClientRect(),it=Math.round(L.width),J=Math.round(L.height);if(!(it<10||J<10)){if(r.setSize(it,J,!1),o.aspect=it/J,W=it/J<.7?50:42,o.fov=W,o.updateProjectionMatrix(),ot){let ut=r.getPixelRatio();ot.setSize(it*ut,J*ut)}for(let ut of G)ut&&k(ut)}}let nt=3,gt=.42,mt=["base","cut","side","corner"],ct=D?t.order:N[0].plays.map((L,it)=>[0,it]),st=[];ct.forEach(([L,it],J)=>{let ut=J?ct[J-1][0]:-1,It=D?J===0?"top":mt[(J-1)%mt.length]:"top";(D?(L!==ut||J===0)&&!Yd:J===0&&e.intro!==!1&&!Yd)&&It!=="cut"&&st.push({k:"intro",g:L,i:it,r:J,ik:It,dur:D?It==="top"?nt:2.4:ob}),st.push({k:"live",g:L,i:it,r:J}),D&&st.push({k:"replay",g:L,i:it,r:J})});let Rt=e.camera==="tv"||e.camera==="base"?e.camera:"auto",wt=0,ne=0,ce=null,ge=null,_e=null,Xt=-1,de=null,Re=null,Qt=L=>V(L.g).PL[L.i],Lt=L=>{let it=Qt(L).t0;return it!=null?it:-.25},Q=L=>L.k==="replay"?Qt(L).tR-1.15:L.k==="live"?Lt(L)-(wt>0&&st[wt-1].k==="intro"&&st[wt-1].i===L.i?.1:0):Lt(L)-.1,Zt=L=>V(L.g).REP.shots(Qt(L),L.r),oe=L=>L.k==="intro"?L.dur:L.k==="replay"?V(L.g).REP.dur(Zt(L)):(Qt(L).dur+rb-Q(L))/qd,qt=L=>L.k==="intro"?Math.max(Lt(L)-$a+.15,Lt(L)-.1-(L.dur-ne)):L.k==="replay"?V(L.g).REP.at(Zt(L),ne):Q(L)+ne*qd,Nt=L=>L.k==="replay"&&Rt!=="auto";function Ce(L){let it=st[wt];wt=(L+st.length)%st.length,ne=0;let J=st[wt],ut=0;for(;Nt(J)&&ut++<st.length;)wt=(wt+1)%st.length,J=st[wt];let It=V(J.g);if(J.k==="live"&&it&&it.k==="intro"&&it.i===J.i&&it.g===J.g||(m.init=!1),D&&J.r!==Xt){Xt=J.r;let Ft=ct[J.r][0],yt=ct[(J.r+1)%ct.length][0];for(let Yt=0;Yt<G.length;Yt++)G[Yt]&&Yt!==Ft&&Yt!==yt&&et(Yt);_e=$(yt,st.find(Yt=>Yt.k==="replay"&&Yt.r===J.r))}It.caption(J.i),d({i:J.r,n:ct.length,p:It.PL[J.i].p,D:It.D,k:J.k}),p({k:J.k,r:J.r,n:ct.length,p:It.PL[J.i].p,D:It.D,after:!!(it&&it.k==="intro"&&it.r===J.r)})}function Gt(L,it,J){let ut=L.k==="replay"?Zt(L):null,It=0;ut&&(It=ut.findIndex(Fe=>it<Fe.b-1e-6),It<0&&(It=ut.length-1),L.ri!==It&&(L.ri=It,m.init=!1)),M=J==null?1/30:Math.max(.001,Math.min(.1,J))*(ut?ut[It].vf(it):qd),C++;let Ft=V(L.g),yt=Ft.PL[L.i],Yt=L.k==="intro"?-99:(yt.t0!=null?yt.t0:-.25)-.1,Kt=Ft.pose(yt,Math.max(Yt,it)),Bt;ce?Bt={pos:new E(...ce[0]),look:new E(...ce[1])}:L.k==="intro"?Bt=Ft.introCam(yt,Math.min(1,ne/L.dur),Kt,L.ik):ut?Bt=Ft.REP.cam(yt,it,Kt,ut[It],L.r):Rt==="base"?Bt=Ft.baseCam(yt,Math.max(Yt,it),Kt):Bt=Ft.camTV(yt,Math.max(Yt,it),Kt),(ce||L.k==="intro")&&(J=null);let ie=it>yt.ev.make;if(yt.p.bz&&L.k!=="intro"){let Fe=Math.max(0,yt.p.s+(yt.tR-it)),Kn=Object.assign({},yt.p,{s:Math.round(Fe*10)/10});Ft.arena.jumbo.update(Kn,ie),Wd(Kn),de=Kn.s;for(let Vi of Ft.arena.baskets)Vi.led.visible=Fe<=0}else{Ft.arena.jumbo.update(null,ie),de=null;for(let Fe of Ft.arena.baskets)Fe.led.visible=!1}(ie!==g.made||L.r!==g.i)&&(g.made=ie,g.i=L.r,e.onScore&&e.onScore({i:L.r,p:yt.p,made:ie,side:Ft.D.side,D:Ft.D}));let Je=!m.init||J==null;if(Je)m.pos.copy(Bt.pos),m.look.copy(Bt.look),m.init=!0;else{let Fe=1-Math.exp(-J*(Bt.kl||2.6));m.pos.lerp(Bt.pos,Fe),m.look.lerp(Bt.look,Fe)}if(ut&&Bt.safe&&Bt.who){let Fe=Math.tan((Bt.fov||W)*Math.PI/360)*o.aspect,Kn=m.look,Vi=m.pos,Dn=Kn.x-Vi.x,ve=Kn.z-Vi.z,ys=Math.hypot(Dn,ve)||1;Dn/=ys,ve/=ys;let _s=0,Ti=0;for(let Xi of[Bt.who.head,Bt.who.pelvis]){Xi.getWorldPosition(y);let Ms=y.x-Vi.x,is=y.z-Vi.z,Vr=Ms*Dn+is*ve,Gr=-Ms*ve+is*Dn,ws=Bt.safe*Fe*Vr;Vr>1&&(_s=Math.min(_s,(Gr+ws)/Vr),Ti=Math.max(Ti,(Gr-ws)/Vr))}let Gi=(Ti+_s)*ys;Gi&&(Kn.x-=ve*Gi,Kn.z+=Dn*Gi)}o.position.copy(m.pos),o.lookAt(m.look);let Mn=m.dof||(m.dof={f:30,k:0,z:13,r:3.5}),Zn=Bt.dof||{f:Bt.pos.distanceTo(Bt.look),k:L.k==="intro"?0:.9,z:22,r:3.5},bi=Je?1:1-Math.exp(-J*5),Oi=Bt.fov||W;for(let Fe of["f","k","z","r"])Mn[Fe]+=(Zn[Fe]-Mn[Fe])*bi;Math.abs(o.fov-Oi)>.01&&(o.fov=Oi,o.updateProjectionMatrix()),m.rig=m.rig==null||Je?Bt.rig||0:m.rig+((Bt.rig||0)-m.rig)*(1-Math.exp(-J*4)),Zm(m.rig,Ft.D.hc);for(let Fe of Ft.refs){let Kn=Math.hypot(Fe.root.position.x-o.position.x,Fe.root.position.z-o.position.z);Fe.hid=!ce&&o.position.y<16&&Kn<(Fe.hid?15:12),Fe.root.visible=!Fe.hid}Ws.tex.value=Ft.refl.getRenderTarget().texture,Ws.mat.value=Ft.refl.material.uniforms.textureMatrix.value,Ug(Ft.arena,h);let ai=it-yt.ev.make;$o.time.value=h,$o.home.value=Ft.D.side==="h"?1:0,$o.cheer.value=ai>0?Math.min(1,.35+yt.I)*$t(ai/.25)*(1-$t((ai-1.3)/.9)):0;let di=[];if(ut&&!ce)for(let Fe of Ft.figList())Fe!==Bt.who&&Fe.root.visible&&Math.hypot(Fe.root.position.x-o.position.x,Fe.root.position.z-o.position.z)<2.6&&o.position.y<8.5&&(Fe.root.visible=!1,di.push(Fe));if(ge!=null)for(let Fe of Ft.figList())Fe.root.visible&&Fe.nm!==ge&&(Fe.root.visible=!1,di.push(Fe));ot&&(ot.render(Ft.scene,o,Mn),ot.imageOk||(ot.dispose(),ot=null,xt=!0)),ot||r.render(Ft.scene,o),m.hid=di.map(Fe=>Fe.nm);for(let Fe of di)Fe.root.visible=!0}function Wt(L){try{R(L)}catch(it){if(!e.onError)throw it;f=!1,e.onError(it)}}function R(L){l=0;let it=Math.max(0,Math.min(.05,(L-c)/1e3));if(c=L,h+=it,e.quality==null&&(w+=it,w>2&&(I++,T+=it,I>=90))){let ut=T/I;ut>.036&&b>0?(b--,Vt(),tt(),U=0):b===0&&(U=ut>.0495?U+1:0,U===2&&e.onSlow&&e.onSlow()),I=0,T=0}A||(ne+=it,ne>oe(st[wt])&&Ce(wt+1));let J=st[wt];a=qt(J),Gt(J,a,m.init?it:null),x({k:J.k,st:ne,r:J.r,clk:de}),_e&&K&&ne>.04&&_e.next().done&&(_e=null),f&&!Yd&&!A&&(l=requestAnimationFrame(Wt))}let _=!1,K=!1;function lt(){!l&&f&&K&&!_&&(c=performance.now(),l=requestAnimationFrame(Wt))}let pt=[new ResizeObserver(()=>{_||(tt(),!l&&K&&Gt(st[wt],a,null))})];if(pt[0].observe(i),tt(),typeof IntersectionObserver=="function"){let L=new IntersectionObserver(it=>{f=it[0].isIntersecting,f&&lt()},{threshold:.05});pt.push(L),L.observe(i)}document.addEventListener("visibilitychange",()=>{f=!document.hidden,f&&lt()}),wt=0,Ce(0);let Ct=V(st[0].g),St=window.MB3D_ATH;ot&&r.setRenderTarget(ot.rt);let Z=r.compileAsync&&!e.capture?r.compileAsync(Ct.scene,o).catch(()=>null):null,ft=Z&&ot?ot.compile():null;r.setRenderTarget(null);let Tt=Promise.all([Z,ft,St&&St.fold?fl(St.fold).ready:null]).then(()=>{K=!0,D&&Ce(wt),e.capture?Gt(st[wt],0,null):lt()}),Ht=L=>st.findIndex(it=>it.k==="live"&&it.r===L);return{pause(L){return A=L==null?!A:L,A||lt(),A},next(){let L=(st[wt].r+(st[wt].k==="intro"?0:1))%ct.length,it=st.findIndex(J=>J.r===L&&(J.k==="intro"||J.k==="live"));Ce(st[wt].k==="intro"?Ht(st[wt].r):it),A&&Gt(st[wt],qt(st[wt]),null)},go(L){let it=st.findIndex(J=>J.r===L&&!Nt(J));it>=0&&(Ce(it),A&&Gt(st[wt],qt(st[wt]),null))},camera(L){return L&&(Rt=L,Nt(st[wt])&&Ce(wt+1),m.init=!1,A&&Gt(st[wt],qt(st[wt]),null)),Rt},quality(L){return L!=null&&(b=L,Vt(),tt()),b},resize(){tt(),!l&&K&&Gt(st[wt],a,null)},renderer:r,ready:Tt,info(){return{q:b,dof:ot?ot.depthOk:!1,img:!!ot,bad:xt}},destroy(){_=!0,f=!1,A=!0,l&&cancelAnimationFrame(l),l=0;for(let L of pt)L.disconnect();for(let L=0;L<G.length;L++)et(L);ot&&ot.dispose(),r.dispose(),r.forceContextLoss()}}}function fb(n,t,e,i){try{if(!document.createElement("canvas").getContext("webgl2"))return Promise.resolve(null)}catch{return Promise.resolve(null)}let s=Array.isArray(e)?e:[e],r=new kA;return Promise.all(s.map(o=>new Promise((a,A)=>r.load(o,a,void 0,A)))).then(o=>{let a=null;try{a=Hg(n,t,Object.assign({},i,{floorTex:Array.isArray(e)?o:o[0]}))}catch(A){return typeof console!="undefined"&&console.error(A),i&&i.onError&&i.onError(A),null}return a.ready.then(()=>a,()=>a)},()=>null)}return yx(hb);})();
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
