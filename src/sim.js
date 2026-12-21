/* 🎬 Asysty na boisku: animacja 2,5D najlepszego podającego nocy (canvas, bez bibliotek).
   Prawdziwe (ESPN): kto podał, kto trafił, miejsce rzutu, rodzaj akcji, czas, wynik.
   Umowne: tor ruchu i miejsce podania (ESPN tego nie zapisuje). Dane: atrybut data-j (espn.ast_sim + kolory). */
(function(){
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var RX=88.75,RZ=25,RIM=[RX,10.2,RZ],PAL=["#60a5fa","#f472b6","#34d399","#a78bfa","#22d3ee","#f87171","#a3e635","#e5e7eb"],GOLD="#fbbf24";
function V(x,z){return{x:x,z:z}}function add(a,b){return V(a.x+b.x,a.z+b.z)}function sub(a,b){return V(a.x-b.x,a.z-b.z)}
function mul(a,k){return V(a.x*k,a.z*k)}function len(a){return Math.hypot(a.x,a.z)}function nrm(a){var l=len(a);return l>1e-6?V(a.x/l,a.z/l):V(-1,0)}
function prp(a){return V(-a.z,a.x)}function rot(a,g){var c=Math.cos(g),s=Math.sin(g);return V(a.x*c-a.z*s,a.x*s+a.z*c)}
function lerp(a,b,t){return a+(b-a)*t}function cl(t){return t<0?0:(t>1?1:t)}function sm(t){t=cl(t);return t*t*(3-2*t)}
function inC(p){return V(Math.max(49,Math.min(92.6,p.x)),Math.max(1.6,Math.min(48.4,p.z)))}
function W(ex,ey){return V(RX-ey,ex)}
function ease(e,u){return e==="l"?u:(e==="i"?u*u:(e==="o"?1-(1-u)*(1-u):sm(u)))}
function Tr(p){this.k=[{t:0,p:p}]}
Tr.prototype.to=function(t,p,e){this.k.push({t:t,p:p,e:e||"io"});return this};
Tr.prototype.at=function(t){var k=this.k;if(t<=k[0].t)return k[0].p;for(var i=1;i<k.length;i++){if(t<=k[i].t){var a=k[i-1],b=k[i],u=ease(b.e,(t-a.t)/((b.t-a.t)||1));return V(lerp(a.p.x,b.p.x,u),lerp(a.p.z,b.p.z,u))}}return k[k.length-1].p};
Tr.prototype.end=function(){return this.k[this.k.length-1].t};
function hop(J,t){var y=0;J.forEach(function(j){if(t>j.a&&t<j.b){var u=(t-j.a)/(j.b-j.a);y+=j.h*4*u*(1-u)}});return y}
function arc(a,b,h,u){var y0=a[1],y1=b[1],hh=Math.max(0,h-(y0+y1)/2);return[lerp(a[0],b[0],u),lerp(y0,y1,u)+4*hh*u*(1-u),lerp(a[2],b[2],u)]}
function qs(q,s){var m=Math.floor(s/60),r=Math.floor(s%60);return(q<=4?"Q"+q:(q===5?"OT":"OT"+(q-4)))+" "+m+":"+(r<10?"0":"")+r}

/* — scenariusz jednej akcji: tory zawodników, piłki i zdarzenia (czas w sekundach) — */
function plan(p,i){
 var R=V(RX,RZ),S=W(p.x,p.y),O=W(p.ox,p.oy),dS=len(sub(S,R));
 var sg=(i*7+(p.q||0))%2?1:-1,sd=Math.abs(S.z-RZ)>0.6?(S.z>RZ?1:-1):sg,u=dS>4?nrm(sub(S,R)):nrm(V(-1,sd*0.75)),pp=prp(u),m=p.m,f=p.f;
 var away=nrm(sub(O,R)),sP=p.v==="A"?inC(add(O,mul(away,6))):inC(add(O,mul(prp(away),3*sg)));
 var C,sS,F=S,lob=m==="oop",post=[],t0=0.5;
 if(f==="d"||f==="l"){if(dS<2.6)F=add(R,mul(u,2.4))}
 if(m==="spot"){C=S;sS=inC(add(S,mul(nrm(add(mul(pp,sg),mul(u,-0.55))),7)))}
 else if(m==="pull"){C=inC(add(S,add(mul(u,6),mul(pp,3*sg))));sS=inC(add(C,mul(pp,5*sg)));post=[["d",S,0.55],["h",S,0.12]]}
 else if(m==="step"){C=inC(add(S,mul(u,2.5)));var C2=inC(sub(C,mul(u,3)));sS=inC(add(C,mul(pp,5*sg)));post=[["d",C2,0.32],["h",S,0.22]]}
 else if(m==="drive"||m==="float"){C=dS<14?inC(add(R,mul(u,21))):inC(add(S,mul(u,9)));sS=inC(add(C,add(mul(pp,5*sg),mul(u,2))));post=[["d",F,Math.max(0.5,len(sub(C,F))/17)]]}
 else if(m==="cut"){sS=inC(add(R,mul(rot(u,sg*1.25),15)));C=inC(add(R,mul(nrm(sub(sS,R)),7.5)));post=[["h",F,0.3]]}
 else if(m==="roll"){sS=inC(add(R,add(mul(u,17),mul(pp,3*sg))));C=inC(add(R,mul(nrm(sub(sS,R)),8)));post=[["h",F,0.34]]}
 else if(m==="oop"){sS=inC(add(R,mul(rot(u,sg*1.0),16)));F=add(R,mul(nrm(sub(sS,R)),2.3));C=F}
 else if(m==="run"){sS=inC(add(S,mul(u,20)));C=(f==="j")?S:inC(add(F,mul(u,6.5)));if(C!==S)post=[["h",F,0.3]]}
 else{C=S;sS=inC(add(S,add(mul(pp,3*sg),mul(u,-1))));post=[["h",inC(add(S,mul(pp,0.7*sg))),0.22],["h",S,0.22]]} /* post / turn / fade */
 if(len(sub(O,C))<5){O=inC(add(C,mul(nrm(add(away,mul(pp,0.5))),9)));sP=inC(add(O,mul(away,5)))}
 if(len(sub(sP,sS))<6){var aw2=nrm(sub(sS,sP));sS=inC(add(sS,mul(len(aw2)?aw2:pp,6)));if(len(sub(sP,sS))<6)sS=inC(sub(sP,mul(pp,7*sg)))}
 var pd=len(sub(O,C)),pass=lob?Math.min(1.1,0.75+pd/80):Math.max(0.36,Math.min(0.85,0.25+pd/60));
 var run=Math.max(0.95,len(sub(sS,C))/16),tC=t0+Math.max(run,0.75+pass),tP=tC-pass;
 var PA=new Tr(sP).to(t0,sP).to(tP,O).to(tP+0.8,inC(add(O,mul(away,1.2))),"o");
 var SC=new Tr(sS).to(tC-run,sS).to(tC,C,(m==="cut"||m==="run"||m==="oop"||m==="roll")?"i":"io");
 var J=[],B=[],ev={},t=tC,hand=function(tr,tt,jy){var q=tr.at(tt);return[q.x+0.35,4.9+(jy||0),q.z+0.8]};
 B.push({a:0,b:tP,k:"drib",w:"P"});
 var cp=lob?[C.x,10.7,C.z]:hand(SC,tC);
 if(lob)J.push({a:tC-0.32,b:tC+0.36,h:3.1});
 B.push({a:tP,b:tC,k:"air",p:hand(PA,tP),q:cp,h:lob?15:4.8+pd*0.04,pass:1});
 post.forEach(function(s){var a=t;t+=s[2];SC.to(t,s[1],s[0]==="d"?"io":"o");B.push({a:a,b:t,k:s[0]==="d"?"drib":"hold",w:"S"})});
 var tm,rel;
 if(f==="d"||f==="l"){
  if(!lob){var lead=add(R,mul(nrm(sub(F,R)),f==="d"?1.3:2.1));if(p.fl.indexOf("r")>=0)lead=add(R,mul(rot(nrm(sub(F,R)),-sg*1.9),2.2));
   SC.to(t+0.32,lead,"o");J.push({a:t-0.02,b:t+0.62,h:f==="d"?3.2:2.4});B.push({a:t,b:t+0.3,k:"hold",w:"S"});t+=0.3}
  else B.push({a:tC,b:tC+0.05,k:"hold",w:"S"});
  var up=SC.at(t);
  if(f==="d"){rel=[RX+(up.x-RX)*0.35,11.4,RZ+(up.z-RZ)*0.35];B.push({a:t,b:t+0.07,k:"line",p:lob?cp:hand(SC,t,hop(J,t)+1.5),q:rel});B.push({a:t+0.07,b:t+0.19,k:"line",p:rel,q:[RX,9.6,RZ]});tm=t+0.19;ev.dunk=tm}
  else{rel=hand(SC,t,hop(J,t)+3.9);B.push({a:t,b:t+0.34,k:"air",p:rel,q:RIM,h:12});tm=t+0.34}
  var tR=t;
 }else{
  var gat=m==="spot"?0.22:(m==="run"?0.08:0.05);B.push({a:t,b:t+gat+0.16,k:"hold",w:"S"});t+=gat;
  var jh=f==="h"?1.1:(f==="f"?1.0:1.7);J.push({a:t,b:t+0.5,h:jh});t+=0.16;
  if(p.fl.indexOf("f")>=0)SC.to(t+0.4,inC(add(SC.at(t),mul(nrm(sub(SC.at(t),R)),1.6))),"o");
  var sp=SC.at(t),dist=len(sub(sp,R)),ap=f==="f"?13.5+dist*0.1:(f==="h"?12.6+dist*0.12:11.6+dist*0.22),fd=f==="h"?0.62:(f==="f"?0.78:0.5+dist*0.02);
  rel=[sp.x,9.2+jh*0.9,sp.z];
  if(p.fl.indexOf("b")>=0){var bp=[89.85,11.3,RZ+Math.max(-1.3,Math.min(1.3,(sp.z-RZ)*0.08))];B.push({a:t,b:t+fd*0.86,k:"air",p:rel,q:bp,h:ap});B.push({a:t+fd*0.86,b:t+fd,k:"line",p:bp,q:RIM});ev.bank=t+fd*0.86}
  else B.push({a:t,b:t+fd,k:"air",p:rel,q:RIM,h:ap,shot:1});
  tm=t+fd;var tR=t;
 }
 B.push({a:tm,b:tm+2.2,k:"fall",p:[RX,9.6,RZ],dx:-(1.6+(i%3)*0.6),dz:(sg*0.7)});
 ev.make=tm;
 return{p:p,i:i,PA:PA,SC:SC,J:J,B:B,ev:ev,tP:tP,tC:tC,tR:tR,O:O,C:C,S:S,F:F,dur:tm+1.25};
}
function ballAt(pl,t){var B=pl.B,s=B[0];for(var i=0;i<B.length;i++){if(t>=B[i].a)s=B[i];else break}
 var u=cl((t-s.a)/((s.b-s.a)||1));
 if(s.k==="drib"||s.k==="hold"){var tr=s.w==="P"?pl.PA:pl.SC,q=tr.at(t),j=s.w==="S"?hop(pl.J,t):0;
  if(s.k==="hold")return[q.x+0.35,4.9+j,q.z+0.8];var ph=Math.abs(Math.sin(Math.PI*(t-s.a)/0.38));return[q.x+0.6,0.45+3.4*ph,q.z+1.05]}
 if(s.k==="air")return arc(s.p,s.q,s.h,u);
 if(s.k==="line")return[lerp(s.p[0],s.q[0],u),lerp(s.p[1],s.q[1],u),lerp(s.p[2],s.q[2],u)];
 var tt=t-s.a,g=32,y0=s.p[1],t1=Math.sqrt(2*y0/g),y,b1=Math.sqrt(2*2.2/g)*2,b2=Math.sqrt(2*0.6/g)*2;
 if(tt<t1)y=y0-0.5*g*tt*tt;else if(tt<t1+b1){var w=tt-t1;y=Math.max(0,Math.sqrt(2*g*2.2)*w-0.5*g*w*w)}else if(tt<t1+b1+b2){var w2=tt-t1-b1;y=Math.max(0,Math.sqrt(2*g*0.6)*w2-0.5*g*w2*w2)}else y=0;
 var k=cl(tt/1.6);return[s.p[0]+s.dx*sm(k),y+0.38,s.p[2]+s.dz*sm(k)]}

function init(box){
 var D=JSON.parse(box.getAttribute("data-j")),PL=D.plays.map(plan),N=PL.length;
 var wrap=box.querySelector(".asw"),cv=box.querySelector("canvas"),ctx=cv.getContext("2d");
 var capT=box.querySelector(".ast"),capW=box.querySelector(".asd"),bug=box.querySelector(".asbug"),bugA=bug.querySelector(".ba"),bugH=bug.querySelector(".bh"),bugQ=bug.querySelector(".bq"),cnt=box.querySelector(".ascn");
 var segs=box.querySelector(".asg"),ctl=box.querySelector(".asctl"),pb=box.querySelector(".asb"),skip=box.querySelector(".ask"),sum=box.querySelector(".asum"),list=box.querySelector(".asl"),chips=box.querySelector(".asf"),again=box.querySelector(".asp");
 var Wd=0,H=0,dpr=1,mode="idle",queue=[],qi=0,pt=0,paused=false,raf=0,last=0,vis=true,open=false,filt=-1,sumA=0,logo=null,single=false;
 var FULL={tx:47,tz:25,d:172,e:0.66,k:1.5,cy:0.52},PLAY={tx:70,tz:25,d:102,e:0.64,k:1.5,cy:0.55},SUMC={tx:68,tz:25,d:116,e:0.9,k:1.5,cy:0.51};
 var cam={tx:47,tz:25,d:172,e:0.66,k:1.5,cy:0.52},goal=FULL,labs=[];
 var rc=D.recv.map(function(r,k){return PAL[k%PAL.length]});
 /* logo gospodarzy na środku parkietu: obrazek z CSS strony (bez dodatkowego pobierania) */
 try{var li=document.createElement("i");li.className="lgo L"+D.home;li.style.cssText="position:absolute;width:1px;height:1px;opacity:0";document.body.appendChild(li);
  var bg=getComputedStyle(li).backgroundImage;document.body.removeChild(li);var mm=/url\(["']?(.*?)["']?\)/.exec(bg||"");if(mm){logo=new Image();logo.onload=function(){draw()};logo.src=mm[1]}}catch(e){}
 function size(){var r=wrap.getBoundingClientRect(),w=Math.round(r.width);if(!w)return;dpr=Math.min(3,window.devicePixelRatio||1);Wd=w;H=Math.round(w*0.64);
  cv.width=Math.round(Wd*dpr);cv.height=Math.round(H*dpr);cv.style.height=H+"px"}
 function P(x,y,z){var se=Math.sin(cam.e),ce=Math.cos(cam.e),dx=x-cam.tx,dy=y-cam.d*se,dz=z-(cam.tz+cam.d*ce),yp=dy*ce-dz*se,zp=-dy*se-dz*ce,F=Wd*cam.k;
  return[Wd/2+F*dx/zp,H*cam.cy-F*yp/zp,F/zp,zp]}
 function path(pts,close){ctx.beginPath();pts.forEach(function(q,k){var s=P(q[0],q[1],q[2]);if(k)ctx.lineTo(s[0],s[1]);else ctx.moveTo(s[0],s[1])});if(close)ctx.closePath()}
 function circ(cx,cz,r,a0,a1,y){var o=[],n=Math.max(8,Math.ceil(Math.abs(a1-a0)/0.12));for(var k=0;k<=n;k++){var a=lerp(a0,a1,k/n);o.push([cx+r*Math.cos(a),y||0,cz+r*Math.sin(a)])}return o}
 function line(a,b){path([a,b]);ctx.stroke()}
 function court(){
  var g=ctx.createLinearGradient(0,P(47,0,0)[1],0,P(47,0,50)[1]);g.addColorStop(0,"#161e2d");g.addColorStop(1,"#212c40");
  ctx.fillStyle=g;path([[0,0,0],[94,0,0],[94,0,50],[0,0,50]],1);ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,0.035)";ctx.lineWidth=1;for(var z=2;z<50;z+=2.2)line([0,0,z],[94,0,z]);
  ctx.fillStyle=D.c+"38";path([[75,0,17],[94,0,17],[94,0,33],[75,0,33]],1);ctx.fill();
  ctx.fillStyle=D.co+"2a";path([[0,0,17],[19,0,17],[19,0,33],[0,0,33]],1);ctx.fill();
  ctx.fillStyle=D.ch+"22";path(circ(47,25,6,0,Math.PI*2),1);ctx.fill();
  if(logo&&logo.complete&&logo.naturalWidth){var a=P(41,0,19),b=P(53,0,19),c=P(41,0,31);ctx.save();ctx.globalAlpha=0.5;
   ctx.setTransform(dpr*(b[0]-a[0])/12,dpr*(b[1]-a[1])/12,dpr*(c[0]-a[0])/12,dpr*(c[1]-a[1])/12,dpr*a[0],dpr*a[1]);
   var iw=logo.naturalWidth,ih=logo.naturalHeight,sc=9/Math.max(iw,ih);ctx.drawImage(logo,6-iw*sc/2,6-ih*sc/2,iw*sc,ih*sc);ctx.restore();ctx.setTransform(dpr,0,0,dpr,0,0)}
  ctx.strokeStyle="rgba(222,228,238,0.6)";ctx.lineWidth=Math.max(1,cam.k*Wd/cam.d*0.016);
  path([[0,0,0],[94,0,0],[94,0,50],[0,0,50]],1);ctx.stroke();line([47,0,0],[47,0,50]);
  path(circ(47,25,6,0,Math.PI*2),1);ctx.stroke();path(circ(47,25,2,0,Math.PI*2),1);ctx.stroke();
  [[RX,94,75,-1],[5.25,0,19,1]].forEach(function(b){var rx=b[0],bl=b[1],ft=b[2],dn=b[3];
   path([[bl,0,17],[ft,0,17],[ft,0,33],[bl,0,33]]);ctx.stroke();
   path(circ(ft,25,6,dn>0?-Math.PI/2:Math.PI/2,dn>0?Math.PI/2:Math.PI*1.5));ctx.stroke();
   ctx.setLineDash([3,4]);path(circ(ft,25,6,dn>0?Math.PI/2:-Math.PI/2,dn>0?Math.PI*1.5:Math.PI/2));ctx.stroke();ctx.setLineDash([]);
   var cx3=bl+dn*14,ang=Math.asin(22/23.75);
   line([bl,0,3],[cx3,0,3]);line([bl,0,47],[cx3,0,47]);
   path(dn>0?circ(rx,25,23.75,-ang,ang):circ(rx,25,23.75,Math.PI-ang,Math.PI+ang));ctx.stroke();
   path(dn>0?circ(rx,25,4,-Math.PI/2,Math.PI/2):circ(rx,25,4,Math.PI/2,Math.PI*1.5));ctx.stroke()});
 }
 function stand(xb,xs){ctx.strokeStyle="#2b3446";ctx.lineCap="round";ctx.lineWidth=Math.max(2,P(xb,0,25)[2]*0.7);line([xb,0,25],[xb,11.2,25]);
  ctx.lineWidth=Math.max(1.5,P(xb,0,25)[2]*0.45);line([xb,11.2,25],[xs,11.6,25]);ctx.lineCap="butt"}
 function board(xs){ctx.fillStyle="rgba(205,220,240,0.13)";ctx.strokeStyle="rgba(235,240,248,0.75)";ctx.lineWidth=1.2;
  path([[xs,9.5,22],[xs,13,22],[xs,13,28],[xs,9.5,28]],1);ctx.fill();ctx.stroke();ctx.lineWidth=1;path([[xs,10.2,24],[xs,11.6,24],[xs,11.6,26],[xs,10.2,26]],1);ctx.stroke()}
 function rim(rx,half,shk,sw){var y=10+shk,s=P(rx,y,RZ)[2];
  if(half!=="f"){ctx.strokeStyle="rgba(255,255,255,0.45)";ctx.lineWidth=Math.max(0.7,s*0.07);for(var k=0;k<12;k++){var a=k/12*Math.PI*2;if(Math.sin(a)>0.1)continue;var w=sw*Math.sin(k*1.7);
   line([rx+0.75*Math.cos(a),y,RZ+0.75*Math.sin(a)],[rx+0.42*Math.cos(a)+w,y-1.5,RZ+0.42*Math.sin(a)])}
   ctx.strokeStyle="#ff7a3d";ctx.lineWidth=Math.max(1.4,s*0.17);path(circ(rx,RZ,0.75,Math.PI,Math.PI*2,y));ctx.stroke()}
  if(half!=="b"){ctx.strokeStyle="rgba(255,255,255,0.6)";ctx.lineWidth=Math.max(0.7,s*0.07);for(var k2=0;k2<12;k2++){var a2=k2/12*Math.PI*2;if(Math.sin(a2)<=0.1)continue;var w2=sw*Math.sin(k2*1.7);
   line([rx+0.75*Math.cos(a2),y,RZ+0.75*Math.sin(a2)],[rx+0.42*Math.cos(a2)+w2,y-1.5,RZ+0.42*Math.sin(a2)])}
   path(circ(rx,RZ,0.42,0,Math.PI*2,y-1.5));ctx.stroke();
   ctx.strokeStyle="#ff8a4d";ctx.lineWidth=Math.max(1.4,s*0.17);path(circ(rx,RZ,0.75,0,Math.PI,y));ctx.stroke()}}
 function ell(x,z,r,fill,stroke,lw){var c=P(x,0,z),e1=P(x+r,0,z),e2=P(x,0,z+r);ctx.beginPath();ctx.ellipse(c[0],c[1],Math.abs(e1[0]-c[0]),Math.max(0.5,Math.abs(e2[1]-c[1])),0,0,Math.PI*2);
  if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1.5;ctx.stroke()}}
 function shade(hex,k){var n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;function f(v){return Math.round(k>0?v+(255-v)*k:v*(1+k))}return"rgb("+f(r)+","+f(g)+","+f(b)+")"}
 function fig(q,jy,col,ring,lab,al,mv,up){ /* zawodnik: nogi w biegu, spodenki, koszulka z lamówką, ręce, głowa (bez twarzy) */
  var K=1.25,f=P(q.x,0,q.z),s=f[2]*K,dk=shade(col,-0.42),py=function(h,dx,dz){return P(q.x+(dx||0),jy+h*K,q.z+(dz||0))};
  ctx.globalAlpha=al;ell(q.x,q.z,1.2*K,"rgba(0,0,0,"+(0.42-Math.min(0.25,jy*0.07))+")");if(ring)ell(q.x,q.z,1.75*K,null,ring,2);
  var d=mv&&mv.amp>0.05?mv.dir:V(1,0),sd=prp(d),sw=mv?mv.amp*Math.sin(mv.ph)*0.95*K:0,lw=Math.max(1.6,0.42*s);
  ctx.lineCap="round";ctx.strokeStyle=dk;ctx.lineWidth=lw;
  [1,-1].forEach(function(k){var hp=py(2.75,sd.x*0.33*k*K,sd.z*0.33*k*K),ft=P(q.x+sd.x*0.36*k*K+d.x*sw*k,jy+0.1,q.z+sd.z*0.36*k*K+d.z*sw*k);ctx.beginPath();ctx.moveTo(hp[0],hp[1]);ctx.lineTo(ft[0],ft[1]);ctx.stroke()});
  var hip=py(2.55),wst=py(3.45),sh=py(5.45),hd=py(6.2),w1=0.78*s,w0=0.62*s;
  ctx.fillStyle=dk;ctx.fillRect(wst[0]-w0*1.05,wst[1],w0*2.1,Math.max(2,hip[1]-wst[1]));
  var gr=ctx.createLinearGradient(sh[0]-w1,0,sh[0]+w1,0);gr.addColorStop(0,shade(col,0.3));gr.addColorStop(0.55,col);gr.addColorStop(1,shade(col,-0.3));
  ctx.fillStyle=gr;ctx.strokeStyle="rgba(8,10,15,0.85)";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(wst[0]-w0,wst[1]);ctx.lineTo(sh[0]-w1,sh[1]+w1*0.25);
  ctx.quadraticCurveTo(sh[0]-w1,sh[1]-w1*0.3,sh[0]-w1*0.35,sh[1]-w1*0.3);ctx.lineTo(sh[0]+w1*0.35,sh[1]-w1*0.3);ctx.quadraticCurveTo(sh[0]+w1,sh[1]-w1*0.3,sh[0]+w1,sh[1]+w1*0.25);
  ctx.lineTo(wst[0]+w0,wst[1]);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle=D.c2;ctx.lineWidth=Math.max(1,0.16*s);ctx.beginPath();ctx.moveTo(wst[0]-w0+0.5,wst[1]-0.5);ctx.lineTo(wst[0]+w0-0.5,wst[1]-0.5);ctx.stroke();
  ctx.beginPath();ctx.moveTo(sh[0]-w1*0.45,sh[1]-w1*0.28);ctx.quadraticCurveTo(sh[0],sh[1]+w1*0.45,sh[0]+w1*0.45,sh[1]-w1*0.28);ctx.stroke();
  ctx.strokeStyle="#b9c0cc";ctx.lineWidth=Math.max(1.2,0.3*s);
  [1,-1].forEach(function(k){var a0=[sh[0]+k*w1*0.92,sh[1]+w1*0.15],a1=up?[sh[0]+k*w1*0.5,hd[1]-0.95*s]:[sh[0]+k*w1*1.05+(sw*0.25*k*s),wst[1]+0.15*s];ctx.beginPath();ctx.moveTo(a0[0],a0[1]);ctx.lineTo(a1[0],a1[1]);ctx.stroke()});
  var hr=0.5*hd[2]*K,hg=ctx.createRadialGradient(hd[0]-hr*0.35,hd[1]-hr*0.4,hr*0.1,hd[0],hd[1],hr);hg.addColorStop(0,"#eef1f6");hg.addColorStop(1,"#9aa3b2");
  ctx.fillStyle=hg;ctx.strokeStyle="rgba(8,10,15,0.85)";ctx.lineWidth=1;ctx.beginPath();ctx.arc(hd[0],hd[1],hr,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.lineCap="butt";
  if(lab)labs.push([lab,hd[0],hd[1]-hr-5,ring||"#fff",al]);
  ctx.globalAlpha=1}
 function gait(tr,t){var a=tr.at(t-0.04),b=tr.at(t+0.04),v=len(sub(b,a))/0.08;return{amp:Math.min(1,v/11),ph:t*Math.PI*2*2.3,dir:nrm(sub(b,a))}}
 function labels(){var fs=Wd<380?10:11;ctx.font="800 "+fs+"px Figtree,system-ui,sans-serif";ctx.textAlign="center";ctx.textBaseline="alphabetic";ctx.lineWidth=3.2;ctx.strokeStyle="rgba(8,10,15,0.92)";
  labs.forEach(function(l){l.w=ctx.measureText(l[0]).width;l[2]=Math.max(fs+2,l[2])});labs.sort(function(a,c){return c[2]-a[2]});
  labs.forEach(function(l,k){for(var j=0;j<k;j++){var o=labs[j];if(Math.abs(o[1]-l[1])<(o.w+l.w)/2+4&&Math.abs(o[2]-l[2])<fs+2)l[2]=o[2]-fs-2}});
  labs.forEach(function(l){if(l[2]<fs+2){var o=labs.filter(function(x){return x!==l})[0];l[2]=fs+2;if(o&&Math.abs(o[1]-l[1])<(o.w+l.w)/2+4&&Math.abs(o[2]-l[2])<fs+2)l[1]+=(l[1]>o[1]?1:-1)*((o.w+l.w)/2+6-Math.abs(o[1]-l[1]))}});
  labs.forEach(function(l){ctx.globalAlpha=l[4];ctx.strokeText(l[0],l[1],l[2]);ctx.fillStyle=l[3];ctx.fillText(l[0],l[1],l[2])});ctx.globalAlpha=1;labs=[]}
 function ball(b,al){var s=P(b[0],b[1],b[2]),r=Math.max(2.2,0.78*s[2]);ctx.globalAlpha=al;
  var sh=P(b[0],0,b[2]);ctx.fillStyle="rgba(0,0,0,"+Math.max(0.08,0.4-b[1]*0.025)+")";ctx.beginPath();ctx.ellipse(sh[0],sh[1],r*Math.max(0.5,1.1-b[1]*0.03),r*0.45,0,0,Math.PI*2);ctx.fill();
  var g=ctx.createRadialGradient(s[0]-r*0.35,s[1]-r*0.35,r*0.15,s[0],s[1],r);g.addColorStop(0,"#ffb15c");g.addColorStop(1,"#d9631a");ctx.fillStyle=g;ctx.beginPath();ctx.arc(s[0],s[1],r,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle="rgba(70,28,5,0.85)";ctx.lineWidth=Math.max(0.6,r*0.18);ctx.stroke();ctx.beginPath();ctx.moveTo(s[0]-r,s[1]);ctx.lineTo(s[0]+r,s[1]);ctx.moveTo(s[0],s[1]-r);ctx.lineTo(s[0],s[1]+r);ctx.stroke();ctx.globalAlpha=1}
 function trail(pl,a,b,col,lw,dash,al){var pts=[];for(var k=0;k<=18;k++){var t=lerp(a,b,k/18);pts.push(ballAt(pl,t))}ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.setLineDash(dash||[]);path(pts);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
 function arrow(a,b,col,al,lw){var A=P(a.x,0.05,a.z),B=P(b.x,0.05,b.z),dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,hs=Math.max(5,lw*3);
  ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0]-ux*hs*0.8,B[1]-uy*hs*0.8);ctx.stroke();
  ctx.beginPath();ctx.moveTo(B[0],B[1]);ctx.lineTo(B[0]-ux*hs-uy*hs*0.5,B[1]-uy*hs+ux*hs*0.5);ctx.lineTo(B[0]-ux*hs+uy*hs*0.5,B[1]-uy*hs-ux*hs*0.5);ctx.closePath();ctx.fill();ctx.globalAlpha=1}
 function summary(al){if(al<=0.01)return;PL.forEach(function(pl){var on=filt<0||pl.p.r===filt,a=al*(on?1:0.12),col=rc[pl.p.r]||"#e5e7eb";
   arrow(pl.O,pl.C,GOLD,a*0.75,on&&filt>=0?2:1.4);if(len(sub(pl.C,pl.S))>1.5){ctx.setLineDash([2,3]);arrow(pl.C,pl.S,col,a*0.7,1.2);ctx.setLineDash([])}
   var s=P(pl.S.x,0,pl.S.z);ctx.globalAlpha=a;ctx.beginPath();ctx.arc(s[0],s[1],pl.p.p===3?4.6:3.8,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle="#0b0d12";ctx.stroke();
   if(pl.p.p===3){ctx.lineWidth=1.2;ctx.strokeStyle="#fff";ctx.beginPath();ctx.arc(s[0],s[1],6.4,0,Math.PI*2);ctx.stroke()}ctx.globalAlpha=1});
  PL.forEach(function(pl){if(filt>=0&&pl.p.r!==filt)return;var o=P(pl.O.x,0,pl.O.z);ctx.globalAlpha=al*0.9;ctx.fillStyle=GOLD;ctx.beginPath();ctx.arc(o[0],o[1],2.2,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1})}
 function bgfx(){var g=ctx.createRadialGradient(Wd*0.5,H*0.55,10,Wd*0.5,H*0.55,Wd*0.75);g.addColorStop(0,"#182236");g.addColorStop(1,"#080b11");ctx.fillStyle=g;ctx.fillRect(0,0,Wd,H);
  ctx.fillStyle="rgba(255,255,255,0.05)";for(var r=0;r<4;r++)for(var x=-6;x<=100;x+=2.6){var s=P(x+(r%2)*1.3,1.6+r*2.4,-5-r*3.2);ctx.fillRect(s[0],s[1],Math.max(1,s[2]*0.5),Math.max(1,s[2]*0.5))}
  var lg=ctx.createLinearGradient(P(0,0,-3)[0],0,P(94,0,-3)[0],0);lg.addColorStop(0,D.co+"30");lg.addColorStop(0.5,"#0d1220");lg.addColorStop(1,D.c+"30");ctx.fillStyle=lg;path([[-2,0,-3.5],[96,0,-3.5],[96,1.5,-3.5],[-2,1.5,-3.5]],1);ctx.fill()}
 function draw(pl,t){if(!Wd)return;ctx.setTransform(dpr,0,0,dpr,0,0);bgfx();court();stand(-3.2,4);board(4);rim(5.25,"a",0,0);stand(97.2,90);
  summary(sumA);
  if(!pl){board(90);rim(RX,"a",0,0);return}
  var fo=cl(t/0.45)*cl((pl.dur-t)/0.4),b=ballAt(pl,t),mk=t>=pl.ev.make;
  if(t>pl.tP)trail(pl,pl.tP,Math.min(t,pl.tC),GOLD,2,[5,4],0.85*fo);
  if(t>pl.tR)trail(pl,pl.tR,Math.min(t,pl.ev.make),"#ffffff",1.3,[],0.32*cl(1-(t-pl.ev.make)/1.2));
  board(90);
  var shk=pl.ev.dunk&&t>pl.ev.dunk?Math.sin((t-pl.ev.dunk)*42)*0.22*Math.exp(-(t-pl.ev.dunk)*5):0,sw=mk?0.35*Math.sin((t-pl.ev.make)*24)*Math.exp(-(t-pl.ev.make)*4):0;
  var sc=pl.SC.at(t),pa=pl.PA.at(t),jy=hop(pl.J,t),rz=P(RX,10,RZ)[3],items=[
   {z:P(pa.x,2,pa.z)[3],f:function(){fig(pa,0,D.c,GOLD,D.short,fo,gait(pl.PA,t),t>pl.tP-0.12&&t<pl.tP+0.12)}},
   {z:P(sc.x,2,sc.z)[3],f:function(){fig(sc,jy,D.c,rc[pl.p.r],pl.p.n,fo,jy>0.05?null:gait(pl.SC,t),t>pl.tR-0.22&&t<pl.ev.make+0.05&&jy>0.05)}},
   {z:rz+0.6,f:function(){rim(RX,"b",shk,sw)}},{z:rz-0.6,f:function(){rim(RX,"f",shk,sw)}},
   {z:P(b[0],b[1],b[2])[3]-0.05,f:function(){ball(b,fo)}}];
  items.sort(function(x,y){return y.z-x.z}).forEach(function(it){it.f()});labels();
  if(mk){var k=(t-pl.ev.make)/1.1;if(k<1){var s=P(RX-1.2,11.8+k*2.6,RZ),fs=Math.round(Math.max(13,s[2]*1.6));ctx.globalAlpha=1-k*k;ctx.font="900 "+fs+"px Figtree,system-ui,sans-serif";ctx.textAlign="center";
   ctx.lineWidth=4;ctx.strokeStyle="#0b0d12";ctx.strokeText("+"+pl.p.p,s[0],s[1]);ctx.fillStyle=pl.p.p===3?GOLD:"#fff";ctx.fillText("+"+pl.p.p,s[0],s[1]);ctx.globalAlpha=1}}}
 /* — kamera, sterowanie, napisy — */
 function camStep(dt,pl,t){var g=goal,k=1-Math.exp(-dt*(mode==="sum"?2.2:2.8)),tx=g.tx,tz=g.tz;
  if(pl){var b=ballAt(pl,t);tx=g.tx+(b[0]-70)*0.1;tz=g.tz+(b[2]-25)*0.08}
  ["d","e","k","cy"].forEach(function(n){cam[n]+=(g[n]-cam[n])*k});cam.tx+=(tx-cam.tx)*k;cam.tz+=(tz-cam.tz)*k;
  return Math.abs(cam.d-g.d)+Math.abs(cam.e-g.e)*50+Math.abs(cam.tx-tx)>0.02}
 var me=D.side==="a"?"a":"h";
 function score(p,after){var a=p.a,h=p.h;if(!after){if(me==="a")a-=p.p;else h-=p.p}return[a,h]}
 function showBug(p,after){var s=score(p,after);bugA.textContent=s[0];bugH.textContent=s[1];bugQ.textContent=qs(p.q,p.s);bug.classList.toggle("hit",!!after)}
 function caption(pl){var p=pl.p;capT.innerHTML="";var b=document.createElement("b");b.textContent=p.d;capT.appendChild(b);
  capW.textContent=p.w+(p.l?" · "+p.l:"");cnt.textContent=(queue.indexOf(pl.i)+1)+"/"+queue.length}
 function segsBuild(){segs.innerHTML="";queue.forEach(function(ix,k){var s=document.createElement("button");s.type="button";s.setAttribute("aria-label","Akcja "+(k+1));s.innerHTML="<i></i>";s.addEventListener("click",function(){jump(k)});segs.appendChild(s)})}
 function segsUpd(){var c=segs.children;for(var k=0;k<c.length;k++){var w=k<qi?100:(k>qi?0:Math.round(100*cl(pt/PL[queue[qi]].dur)));c[k].firstChild.style.width=w+"%"}}
 function jump(k){qi=k;pt=0;paused=false;setPause();var pl=PL[queue[qi]];caption(pl);showBug(pl.p,false);kick()}
 function start(ixs,one){queue=ixs;qi=0;pt=(!one&&mode==="idle"&&!RM)?-1:0;single=!!one;mode="play";paused=false;goal=PLAY;sumA=0;sum.hidden=true;ctl.hidden=false;segsBuild();setPause();
  var pl=PL[queue[0]];caption(pl);showBug(pl.p,false);box.classList.add("run");kick()}
 function toSum(){mode="sum";goal=SUMC;ctl.hidden=true;sum.hidden=false;box.classList.remove("run");
  capT.innerHTML="<b>"+D.short+": "+N+" "+D.aw+"</b>";capW.textContent="Złote strzałki: podania (umowne miejsce). Kropki: prawdziwe miejsca rzutów, z obwódką za 3"+(filt>=0?" · tylko "+D.recv[filt][0]:"")+".";
  cnt.textContent="";bugA.textContent=D.fa;bugH.textContent=D.fh;bugQ.textContent="Koniec meczu";bug.classList.remove("hit");kick()}
 function setPause(){pb.innerHTML=paused?'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>':'<svg viewBox="0 0 16 16" width="14" height="14"><rect x="3" y="2.5" width="3.4" height="11" fill="currentColor"/><rect x="9.6" y="2.5" width="3.4" height="11" fill="currentColor"/></svg>';
  pb.setAttribute("aria-label",paused?"Odtwórz":"Pauza")}
 function kick(){if(mode==="test")return;if(!raf&&vis&&open){last=performance.now();raf=requestAnimationFrame(frame)}}
 function frame(ts){raf=0;var dt=Math.min(0.05,(ts-last)/1000);last=ts;var pl=null,t=0,moving=true;
  if(mode==="play"){pl=PL[queue[qi]];goal=pt<0?FULL:PLAY;if(!paused){var was=pt;pt+=dt*1.12;if(was<pl.ev.make&&pt>=pl.ev.make)showBug(pl.p,true);
    if(pt>=pl.dur){qi++;pt=0;if(qi>=queue.length){if(single){single=false}toSum();pl=null}else{pl=PL[queue[qi]];caption(pl);showBug(pl.p,false)}}}
   t=Math.max(0,pt);segsUpd()}
  if(mode==="sum"){sumA=Math.min(1,sumA+dt*1.6)}if(pl&&pt<0)pl=PL[queue[qi]];
  moving=camStep(dt,pl,t);draw(pl,t);
  if(mode==="play"||moving||(mode==="sum"&&sumA<1))kick()}
 pb.addEventListener("click",function(){paused=!paused;setPause();kick()});
 skip.addEventListener("click",function(){toSum()});
 cv.addEventListener("click",function(ev){if(mode==="play"){paused=!paused;setPause();kick();return}
  if(mode!=="sum")return;var r=cv.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top,best=-1,bd=20;
  PL.forEach(function(pl,k){if(filt>=0&&pl.p.r!==filt)return;var s=P(pl.S.x,0,pl.S.z),d=Math.hypot(s[0]-x,s[1]-y);if(d<bd){bd=d;best=k}});if(best>=0)start([best],true)});
 /* podsumowanie: filtr po odbiorcy + lista akcji */
 function fill(){chips.innerHTML="";var all=document.createElement("button");all.type="button";all.textContent="Wszyscy · "+N;all.className=filt<0?"on":"";all.addEventListener("click",function(){filt=-1;fill();toSum()});chips.appendChild(all);
  D.recv.forEach(function(r,k){var b=document.createElement("button");b.type="button";b.className=filt===k?"on":"";b.innerHTML='<i style="background:'+rc[k]+'"></i>';b.appendChild(document.createTextNode(r[0]+" · "+r[1]));
   b.addEventListener("click",function(){filt=filt===k?-1:k;fill();toSum()});chips.appendChild(b)});
  list.innerHTML="";PL.forEach(function(pl,k){if(filt>=0&&pl.p.r!==filt)return;var b=document.createElement("button");b.type="button";
   b.innerHTML='<small>'+qs(pl.p.q,pl.p.s)+'</small><b><i style="background:'+rc[pl.p.r]+'"></i></b><em>+'+pl.p.p+'</em>';b.querySelector("b").appendChild(document.createTextNode(pl.p.n));
   b.setAttribute("aria-label","Odtwórz: "+pl.p.d+", "+pl.p.w);b.addEventListener("click",function(){start([k],true)});list.appendChild(b)});
  var sel=PL.filter(function(pl){return filt<0||pl.p.r===filt}).map(function(pl){return pl.i});
  again.textContent="▶ Odtwórz "+(filt<0?"wszystkie ("+N+")":D.recv[filt][0]+" ("+sel.length+")");again.onclick=function(){start(sel,false)}}
 function go(){if(mode!=="idle")return;fill();if(RM){toSum();return}start(PL.map(function(pl){return pl.i}),false)}
 var det=box.closest("details");open=!det||det.open;
 if(det)det.addEventListener("toggle",function(){open=det.open;if(open){size();go();draw();kick()}});
 if(window.IntersectionObserver)new IntersectionObserver(function(es){es.forEach(function(e){vis=e.isIntersecting;if(vis)kick()})},{threshold:0.15}).observe(cv);
 window.addEventListener("resize",function(){var w=Wd;size();if(Wd!==w){draw(mode==="play"?PL[queue[qi]]:null,pt)}});
 size();showBug(PL[0].p,false);bugQ.textContent=D.short+" · "+N+" "+D.aw;draw();if(open)go();
 box._sim={plan:PL,cam:cam,size:size,render:function(m,ix,t){if(m==="sum"){mode="sum";sumA=1;cam.tx=SUMC.tx;cam.tz=SUMC.tz;cam.d=SUMC.d;cam.e=SUMC.e;cam.cy=SUMC.cy;draw(null,0);return}
  var pl=PL[ix];var c=m==="full"?FULL:PLAY;var b=ballAt(pl,t);cam.d=c.d;cam.e=c.e;cam.cy=c.cy;cam.tx=c.tx+(m==="full"?0:(b[0]-70)*0.1);cam.tz=c.tz+(m==="full"?0:(b[2]-25)*0.08);sumA=0;draw(pl,t)},stop:function(){mode="test";if(raf)cancelAnimationFrame(raf);raf=0}};
}
document.querySelectorAll(".asim").forEach(function(b){try{init(b)}catch(e){if(window.console)console.error(e)}});
})();
