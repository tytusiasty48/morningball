/* 🎬 Asysty na boisku: animacja 2,5D najlepszego podającego nocy (canvas, bez bibliotek).
   Prawdziwe (ESPN): kto podał, kto trafił, numery koszulek, miejsce rzutu, rodzaj akcji, czas, wynik, nazwa hali.
   Umowne: tor ruchu, miejsce podania, obrońcy (ESPN nie zapisuje krycia), strona boiska w 1. połowie.
   Kosze jak w NBA: zmiana po przerwie, dogrywki to przedłużenie 2. połowy. Parkiet: własny wzór w barwach gospodarzy. */
(function(){
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var RX=88.75,RZ=25,RIM=[RX,10.2,RZ],GOLD="#fbbf24",SPD=1.25;
function V(x,z){return{x:x,z:z}}function add(a,b){return V(a.x+b.x,a.z+b.z)}function sub(a,b){return V(a.x-b.x,a.z-b.z)}
function mul(a,k){return V(a.x*k,a.z*k)}function len(a){return Math.hypot(a.x,a.z)}function nrm(a){var l=len(a);return l>1e-6?V(a.x/l,a.z/l):V(-1,0)}
function prp(a){return V(-a.z,a.x)}function rot(a,g){var c=Math.cos(g),s=Math.sin(g);return V(a.x*c-a.z*s,a.x*s+a.z*c)}
function lerp(a,b,t){return a+(b-a)*t}function cl(t){return t<0?0:(t>1?1:t)}function sm(t){t=cl(t);return t*t*(3-2*t)}
function inC(p){return V(Math.max(49,Math.min(92.6,p.x)),Math.max(1.6,Math.min(48.4,p.z)))}
function inD(p){return V(Math.max(46,Math.min(93.2,p.x)),Math.max(1,Math.min(49,p.z)))}
function W(ex,ey){return V(RX-ey,ex)}
function ease(e,u){return e==="l"?u:(e==="i"?u*u:(e==="o"?1-(1-u)*(1-u):sm(u)))}
function Tr(p){this.k=[{t:0,p:p}]}
Tr.prototype.to=function(t,p,e){this.k.push({t:t,p:p,e:e||"io"});return this};
Tr.prototype.at=function(t){var k=this.k;if(t<=k[0].t)return k[0].p;for(var i=1;i<k.length;i++){if(t<=k[i].t){var a=k[i-1],b=k[i],u=ease(b.e,(t-a.t)/((b.t-a.t)||1));return V(lerp(a.p.x,b.p.x,u),lerp(a.p.z,b.p.z,u))}}return k[k.length-1].p};
function hop(J,t){var y=0;J.forEach(function(j){if(t>j.a&&t<j.b){var u=(t-j.a)/(j.b-j.a);y+=j.h*4*u*(1-u)}});return y}
function arc(a,b,h,u){var y0=a[1],y1=b[1],hh=Math.max(0,h-(y0+y1)/2);return[lerp(a[0],b[0],u),lerp(y0,y1,u)+4*hh*u*(1-u),lerp(a[2],b[2],u)]}
function qs(q,s){var m=Math.floor(s/60),r=Math.floor(s%60);return(q<=4?"Q"+q:(q===5?"OT":"OT"+(q-4)))+" "+m+":"+(r<10?"0":"")+r}

/* — scenariusz jednej akcji (układ „atak w prawo”; w 2. połowie rysowany obrócony o 180°) — */
function plan(p,i){
 var R=V(RX,RZ),S=W(p.x,p.y),O=W(p.ox,p.oy),dS=len(sub(S,R)),left=p.q>=3,cz=left?-1:1;
 var sg=(i*7+(p.q||0))%2?1:-1,sd=Math.abs(S.z-RZ)>0.6?(S.z>RZ?1:-1):sg,u=dS>4?nrm(sub(S,R)):nrm(V(-1,sd*0.75)),pp=prp(u),m=p.m,f=p.f;
 var away=nrm(sub(O,R)),sP=p.v==="A"?inC(add(O,mul(away,6))):inC(add(O,mul(prp(away),3*sg)));
 var C,sS,F=S,lob=m==="oop",post=[],t0=0.3;
 if((f==="d"||f==="l")&&dS<2.6)F=add(R,mul(u,2.4));
 if(m==="spot"){C=S;sS=inC(add(S,mul(nrm(add(mul(pp,sg),mul(u,-0.55))),7)))}
 else if(m==="pull"){C=inC(add(S,add(mul(u,6),mul(pp,3*sg))));sS=inC(add(C,mul(pp,5*sg)));post=[["d",S,0.45],["h",S,0.1]]}
 else if(m==="step"){C=inC(add(S,mul(u,2.5)));var C2=inC(sub(C,mul(u,3)));sS=inC(add(C,mul(pp,5*sg)));post=[["d",C2,0.26],["h",S,0.18]]}
 else if(m==="drive"||m==="float"){C=dS<14?inC(add(R,mul(u,21))):inC(add(S,mul(u,9)));sS=inC(add(C,add(mul(pp,5*sg),mul(u,2))));post=[["d",F,Math.max(0.4,len(sub(C,F))/20)]]}
 else if(m==="cut"){sS=inC(add(R,mul(rot(u,sg*1.25),15)));C=inC(add(R,mul(nrm(sub(sS,R)),7.5)));post=[["h",F,0.24]]}
 else if(m==="roll"){sS=inC(add(R,add(mul(u,17),mul(pp,3*sg))));C=inC(add(R,mul(nrm(sub(sS,R)),8)));post=[["h",F,0.27]]}
 else if(m==="oop"){sS=inC(add(R,mul(rot(u,sg*1.0),16)));F=add(R,mul(nrm(sub(sS,R)),2.3));C=F}
 else if(m==="run"){sS=inC(add(S,mul(u,20)));C=(f==="j")?S:inC(add(F,mul(u,6.5)));if(C!==S)post=[["h",F,0.24]]}
 else{C=S;sS=inC(add(S,add(mul(pp,3*sg),mul(u,-1))));post=[["h",inC(add(S,mul(pp,0.7*sg))),0.18],["h",S,0.18]]} /* post / z obrotu / z odchylenia */
 if(len(sub(O,C))<5){O=inC(add(C,mul(nrm(add(away,mul(pp,0.5))),9)));sP=inC(add(O,mul(away,5)))}
 if(len(sub(sP,sS))<6){var aw2=nrm(sub(sS,sP));sS=inC(add(sS,mul(aw2,6)));if(len(sub(sP,sS))<6)sS=inC(sub(sP,mul(pp,7*sg)))}
 var pd=len(sub(O,C)),pass=lob?Math.min(0.85,0.55+pd/100):Math.max(0.3,Math.min(0.65,0.2+pd/75));
 var run=Math.max(0.7,len(sub(sS,C))/19),tC=t0+Math.max(run,0.55+pass),tP=tC-pass;
 var PA=new Tr(sP).to(t0,sP).to(tP,O).to(tP+0.7,inC(add(O,mul(away,1.2))),"o");
 var SC=new Tr(sS).to(tC-run,sS).to(tC,C,(m==="cut"||m==="run"||m==="oop"||m==="roll")?"i":"io");
 var J=[],JD=[],B=[],ev={},t=tC,hand=function(tr,tt,jy){var q=tr.at(tt);return[q.x+0.35,4.9+(jy||0),q.z+0.8*cz]};
 B.push({a:0,b:tP,k:"drib",w:"P"});
 var cp=lob?[C.x,10.7,C.z]:hand(SC,tC);
 if(lob)J.push({a:tC-0.3,b:tC+0.32,h:3.1});
 B.push({a:tP,b:tC,k:"air",p:hand(PA,tP),q:cp,h:lob?15:4.8+pd*0.04,pass:1});
 post.forEach(function(s){var a=t;t+=s[2];SC.to(t,s[1],s[0]==="d"?"io":"o");B.push({a:a,b:t,k:s[0]==="d"?"drib":"hold",w:"S"})});
 var tm,rel,tR;
 if(f==="d"||f==="l"){
  if(!lob){var lead=add(R,mul(nrm(sub(F,R)),f==="d"?1.3:2.1));if(p.fl.indexOf("r")>=0)lead=add(R,mul(rot(nrm(sub(F,R)),-sg*1.9),2.2));
   SC.to(t+0.26,lead,"o");J.push({a:t-0.02,b:t+0.54,h:f==="d"?3.2:2.4});B.push({a:t,b:t+0.24,k:"hold",w:"S"});t+=0.24}
  else B.push({a:tC,b:tC+0.04,k:"hold",w:"S"});
  var up=SC.at(t);tR=t;
  if(f==="d"){rel=[RX+(up.x-RX)*0.35,11.4,RZ+(up.z-RZ)*0.35];B.push({a:t,b:t+0.06,k:"line",p:lob?cp:hand(SC,t,hop(J,t)+1.5),q:rel});B.push({a:t+0.06,b:t+0.16,k:"line",p:rel,q:[RX,9.6,RZ]});tm=t+0.16;ev.dunk=tm}
  else{rel=hand(SC,t,hop(J,t)+3.9);B.push({a:t,b:t+0.3,k:"air",p:rel,q:RIM,h:12});tm=t+0.3}
  JD.push({a:tm-0.32,b:tm+0.18,h:1.5});
 }else{
  var gat=m==="spot"?0.16:(m==="run"?0.06:0.04);B.push({a:t,b:t+gat+0.14,k:"hold",w:"S"});t+=gat;
  var jh=f==="h"?1.1:(f==="f"?1.0:1.7);J.push({a:t,b:t+0.46,h:jh});t+=0.14;tR=t;
  if(p.fl.indexOf("f")>=0)SC.to(t+0.36,inC(add(SC.at(t),mul(nrm(sub(SC.at(t),R)),1.6))),"o");
  var sp=SC.at(t),dist=len(sub(sp,R)),ap=f==="f"?13.5+dist*0.1:(f==="h"?12.6+dist*0.12:11.6+dist*0.22),fd=f==="h"?0.5:(f==="f"?0.62:0.42+dist*0.016);
  rel=[sp.x,9.2+jh*0.9,sp.z];
  if(p.fl.indexOf("b")>=0){var bp=[89.85,11.3,RZ+Math.max(-1.3,Math.min(1.3,(sp.z-RZ)*0.08))];B.push({a:t,b:t+fd*0.86,k:"air",p:rel,q:bp,h:ap});B.push({a:t+fd*0.86,b:t+fd,k:"line",p:bp,q:RIM});ev.bank=t+fd*0.86}
  else B.push({a:t,b:t+fd,k:"air",p:rel,q:RIM,h:ap,shot:1});
  tm=t+fd;JD.push({a:tR+0.05,b:tR+0.5,h:1.3});
 }
 B.push({a:tm,b:tm+2.2,k:"fall",p:[RX,9.6,RZ],dx:-(1.6+(i%3)*0.6),dz:(sg*0.7)});
 ev.make=tm;
 return{p:p,i:i,left:left,cz:cz,PA:PA,SC:SC,J:J,JD:JD,B:B,ev:ev,tP:tP,tC:tC,tR:tR,O:O,C:C,S:S,F:F,dur:tm+0.85};
}
function ballAt(pl,t){var B=pl.B,s=B[0];for(var i=0;i<B.length;i++){if(t>=B[i].a)s=B[i];else break}
 var u=cl((t-s.a)/((s.b-s.a)||1)),cz=pl.cz;
 if(s.k==="drib"||s.k==="hold"){var tr=s.w==="P"?pl.PA:pl.SC,q=tr.at(t),j=s.w==="S"?hop(pl.J,t):0;
  if(s.k==="hold")return[q.x+0.35,4.9+j,q.z+0.8*cz];var ph=Math.abs(Math.sin(Math.PI*(t-s.a)/0.34));return[q.x+0.6,0.45+3.4*ph,q.z+1.05*cz]}
 if(s.k==="air")return arc(s.p,s.q,s.h,u);
 if(s.k==="line")return[lerp(s.p[0],s.q[0],u),lerp(s.p[1],s.q[1],u),lerp(s.p[2],s.q[2],u)];
 var tt=t-s.a,g=32,y0=s.p[1],t1=Math.sqrt(2*y0/g),y,b1=Math.sqrt(2*2.2/g)*2,b2=Math.sqrt(2*0.6/g)*2;
 if(tt<t1)y=y0-0.5*g*tt*tt;else if(tt<t1+b1){var w=tt-t1;y=Math.max(0,Math.sqrt(2*g*2.2)*w-0.5*g*w*w)}else if(tt<t1+b1+b2){var w2=tt-t1-b1;y=Math.max(0,Math.sqrt(2*g*0.6)*w2-0.5*g*w2*w2)}else y=0;
 var k=cl(tt/1.6);return[s.p[0]+s.dx*sm(k),y+0.38,s.p[2]+s.dz*sm(k)]}
/* obrońcy (umowni): jeden przy strzelcu, jeden przy podającym; spóźniają się o ułamek sekundy */
function defS(pl,t){var R=V(RX,RZ),rim=pl.p.f==="d"||pl.p.f==="l",a=pl.SC.at(Math.max(0,t-(rim?0.34:0.2))),cur=pl.SC.at(t),g=4.2,sd=(pl.i%2?1:-1)*(pl.left?-1:1);
 if(!rim&&t>pl.tC)g=lerp(4.2,2.7,sm((t-pl.tC)/Math.max(0.2,pl.tR-pl.tC)));
 var u=nrm(sub(R,a)),q=add(add(a,mul(u,g)),mul(prp(u),1.1*sd)),d=sub(q,cur);if(len(d)<2.6)q=add(cur,mul(len(d)>0.01?nrm(d):prp(nrm(sub(R,cur))),2.6));return inD(q)}
function defP(pl,t){var R=V(RX,RZ),a=pl.PA.at(Math.max(0,t-0.2)),u=nrm(sub(R,a)),q=add(add(a,mul(u,4.6)),mul(prp(u),-1.2*(pl.i%2?1:-1)*(pl.left?-1:1)));
 if(t>pl.tP){var s=pl.SC.at(t),k=0.4*sm((t-pl.tP)/0.7);q=V(lerp(q.x,(a.x+s.x)/2,k),lerp(q.z,(a.z+s.z)/2,k))}
 var cur=pl.PA.at(t),d=sub(q,cur);if(len(d)<2.6)q=add(cur,mul(len(d)>0.01?nrm(d):V(1,0),2.6));
 var sc=pl.SC.at(t),f=sub(q,sc);if(len(f)<2.6)q=add(sc,mul(len(f)>0.01?nrm(f):V(0,1),2.6));
 var ds=defS(pl,t),e=sub(q,ds);if(len(e)<3)q=add(ds,mul(len(e)>0.01?nrm(e):V(0,1),3));return inD(q)}

function init(box){
 var D=JSON.parse(box.getAttribute("data-j")),PL=D.plays.map(plan),N=PL.length;
 var wrap=box.querySelector(".asw"),cv=box.querySelector("canvas"),ctx=cv.getContext("2d");
 var capT=box.querySelector(".ast"),capW=box.querySelector(".asd"),bug=box.querySelector(".asbug"),bugA=bug.querySelector(".ba"),bugH=bug.querySelector(".bh"),bugQ=bug.querySelector(".bq"),cnt=box.querySelector(".ascn");
 var segs=box.querySelector(".asg"),ctl=box.querySelector(".asctl"),pb=box.querySelector(".asb"),skip=box.querySelector(".ask"),sum=box.querySelector(".asum"),list=box.querySelector(".asl"),chips=box.querySelector(".asf"),again=box.querySelector(".asp");
 var Wd=0,H=0,dpr=1,mode="idle",queue=[],qi=0,pt=0,paused=false,raf=0,last=0,vis=true,open=false,filt=-1,sumA=0,logo=null,single=false,FL=false,labs=[];
 var FULL={tx:47,tz:25,d:176,e:0.66,k:1.5,cy:0.6},PLAYR={tx:70,tz:25,d:102,e:0.64,k:1.5,cy:0.55},PLAYL={tx:24,tz:25,d:102,e:0.64,k:1.5,cy:0.55};
 var halves={};PL.forEach(function(pl){halves[pl.left?"L":"R"]=1});
 var SUMC=(halves.L&&halves.R)?{tx:47,tz:25,d:180,e:0.82,k:1.5,cy:0.57}:(halves.L?{tx:26,tz:25,d:116,e:0.9,k:1.5,cy:0.51}:{tx:68,tz:25,d:116,e:0.9,k:1.5,cy:0.51});
 var cam={tx:47,tz:25,d:176,e:0.66,k:1.5,cy:0.6},goal=FULL;
 var planks=[];for(var k0=0;k0<34;k0++)planks.push(((k0*7919)%13)/13-0.5);
 /* logo gospodarzy na środku parkietu: obrazek już osadzony w CSS strony (bez pobierania) */
 try{var li=document.createElement("i");li.className="lgo L"+D.home;li.style.cssText="position:absolute;width:1px;height:1px;opacity:0";document.body.appendChild(li);
  var bg=getComputedStyle(li).backgroundImage;document.body.removeChild(li);var mm=/url\(["']?(.*?)["']?\)/.exec(bg||"");if(mm){logo=new Image();logo.onload=function(){draw()};logo.src=mm[1]}}catch(e){}
 function size(){var r=wrap.getBoundingClientRect(),w=Math.round(r.width);if(!w)return;dpr=Math.min(3,window.devicePixelRatio||1);Wd=w;H=Math.round(w*0.64);
  cv.width=Math.round(Wd*dpr);cv.height=Math.round(H*dpr);cv.style.height=H+"px"}
 function P(x,y,z){if(FL){x=94-x;z=50-z}var se=Math.sin(cam.e),ce=Math.cos(cam.e),dx=x-cam.tx,dy=y-cam.d*se,dz=z-(cam.tz+cam.d*ce),yp=dy*ce-dz*se,zp=-dy*se-dz*ce,F=Wd*cam.k;
  return[Wd/2+F*dx/zp,H*cam.cy-F*yp/zp,F/zp,zp]}
 function path(pts,close){ctx.beginPath();pts.forEach(function(q,k){var s=P(q[0],q[1],q[2]);if(k)ctx.lineTo(s[0],s[1]);else ctx.moveTo(s[0],s[1])});if(close)ctx.closePath()}
 function circ(cx,cz,r,a0,a1,y){var o=[],n=Math.max(8,Math.ceil(Math.abs(a1-a0)/0.12));for(var k=0;k<=n;k++){var a=lerp(a0,a1,k/n);o.push([cx+r*Math.cos(a),y||0,cz+r*Math.sin(a)])}return o}
 function line(a,b){path([a,b]);ctx.stroke()}
 function shade(hex,k){var n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;function f(v){return Math.round(k>0?v+(255-v)*k:v*(1+k))}return"rgb("+f(r)+","+f(g)+","+f(b)+")"}
 function rect(x0,z0,x1,z1){path([[x0,0,z0],[x1,0,z0],[x1,0,z1],[x0,0,z1]],1)}
 /* parkiet: nasz własny wzór w barwach gospodarzy (bez kopiowania prawdziwych parkietów) */
 function court(){var v=D.cv,hc=D.hc,h2=D.hc2;
  ctx.fillStyle=v===1?shade(h2,-0.25):shade(hc,-0.2);rect(-4,-4,98,54);ctx.fill();
  var g=ctx.createLinearGradient(0,P(47,0,0)[1],0,P(47,0,50)[1]);g.addColorStop(0,shade(D.wood,-0.14));g.addColorStop(1,shade(D.wood,0.06));
  ctx.fillStyle=g;rect(0,0,94,50);ctx.fill();
  [[1,"rgba(255,236,200,0.05)"],[-1,"rgba(60,30,10,0.06)"]].forEach(function(gp){ctx.beginPath();planks.forEach(function(q,k){if((q>0?1:-1)!==gp[0])return;var z0=k*50/34,z1=z0+50/34,a=P(0,0,z0),b2=P(94,0,z0),c=P(94,0,z1),d=P(0,0,z1);
   ctx.moveTo(a[0],a[1]);ctx.lineTo(b2[0],b2[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath()});ctx.fillStyle=gp[1];ctx.fill()});
  ctx.strokeStyle="rgba(70,38,14,0.16)";ctx.lineWidth=0.8;ctx.beginPath();for(var x=6;x<94;x+=12){for(var k=0;k<34;k+=2){var z0=k*50/34,xx=x+(k%4)*1.5,a1=P(xx,0,z0),a2=P(xx,0,z0+50/34);ctx.moveTo(a1[0],a1[1]);ctx.lineTo(a2[0],a2[1])}}ctx.stroke();
  if(v===1){ctx.fillStyle="rgba(70,35,10,0.14)";[[RX,1],[5.25,-1]].forEach(function(b){var ang=Math.asin(22/23.75),bl=b[1]>0?94:0,cx3=bl-b[1]*14;
   path([[bl,0,3],[cx3,0,3]].concat(b[1]>0?circ(b[0],25,23.75,-ang,ang).reverse():circ(b[0],25,23.75,Math.PI-ang,Math.PI+ang).reverse()).concat([[cx3,0,47],[bl,0,47]]),1);ctx.fill()})}
  [[75,94],[0,19]].forEach(function(k){if(v===2){var st=1.6;for(var z=17;z<33;z+=st){ctx.fillStyle=((z-17)/st)%2<1?hc:shade(hc,-0.22);rect(k[0],z,k[1],Math.min(33,z+st));ctx.fill()}}
   else{ctx.fillStyle=hc;rect(k[0],17,k[1],33);ctx.fill();if(v===1){ctx.strokeStyle=h2;ctx.lineWidth=Math.max(1.5,P(47,0,25)[2]*0.5);path([[k[0]+0.9,0,17.9],[k[1]-0.9,0,17.9],[k[1]-0.9,0,32.1],[k[0]+0.9,0,32.1]],1);ctx.stroke()}}});
  ctx.fillStyle=hc;path(circ(47,25,6,0,Math.PI*2),1);ctx.fill();if(v===2){ctx.strokeStyle=h2;ctx.lineWidth=Math.max(1.5,P(47,0,25)[2]*0.45);path(circ(47,25,5.2,0,Math.PI*2),1);ctx.stroke()}
  if(logo&&logo.complete&&logo.naturalWidth){var a=P(41,0,19),b=P(53,0,19),c=P(41,0,31);ctx.save();ctx.globalAlpha=0.9;
   ctx.setTransform(dpr*(b[0]-a[0])/12,dpr*(b[1]-a[1])/12,dpr*(c[0]-a[0])/12,dpr*(c[1]-a[1])/12,dpr*a[0],dpr*a[1]);
   var iw=logo.naturalWidth,ih=logo.naturalHeight,sc=9/Math.max(iw,ih);ctx.drawImage(logo,6-iw*sc/2,6-ih*sc/2,iw*sc,ih*sc);ctx.restore();ctx.setTransform(dpr,0,0,dpr,0,0)}
  ctx.strokeStyle="rgba(255,255,255,0.92)";ctx.lineWidth=Math.max(1.1,cam.k*Wd/cam.d*0.018);
  rect(0,0,94,50);ctx.stroke();line([47,0,0],[47,0,50]);
  path(circ(47,25,6,0,Math.PI*2),1);ctx.stroke();path(circ(47,25,2,0,Math.PI*2),1);ctx.stroke();
  [[RX,94,75,-1],[5.25,0,19,1]].forEach(function(b){var rx=b[0],bl=b[1],ft=b[2],dn=b[3];
   path([[bl,0,17],[ft,0,17],[ft,0,33],[bl,0,33]]);ctx.stroke();
   path(circ(ft,25,6,dn>0?-Math.PI/2:Math.PI/2,dn>0?Math.PI/2:Math.PI*1.5));ctx.stroke();
   ctx.setLineDash([3,4]);path(circ(ft,25,6,dn>0?Math.PI/2:-Math.PI/2,dn>0?Math.PI*1.5:Math.PI/2));ctx.stroke();ctx.setLineDash([]);
   var cx3=bl+dn*14,ang=Math.asin(22/23.75);
   line([bl,0,3],[cx3,0,3]);line([bl,0,47],[cx3,0,47]);
   path(dn>0?circ(rx,25,23.75,-ang,ang):circ(rx,25,23.75,Math.PI-ang,Math.PI+ang));ctx.stroke();
   path(dn>0?circ(rx,25,4,-Math.PI/2,Math.PI/2):circ(rx,25,4,Math.PI/2,Math.PI*1.5));ctx.stroke()});
  var gl=P(47,0,25),gr=ctx.createRadialGradient(gl[0],gl[1]-H*0.08,5,gl[0],gl[1],Wd*0.55);gr.addColorStop(0,"rgba(255,248,230,0.13)");gr.addColorStop(1,"rgba(255,248,230,0)");ctx.fillStyle=gr;rect(0,0,94,50);ctx.fill()}
 function stand(xb,xs){ctx.strokeStyle="#262e3d";ctx.lineCap="round";ctx.lineWidth=Math.max(2,P(xb,0,25)[2]*0.7);line([xb,0,25],[xb,11.2,25]);
  ctx.lineWidth=Math.max(1.5,P(xb,0,25)[2]*0.45);line([xb,11.2,25],[xs,11.6,25]);ctx.lineCap="butt"}
 function board(xs){ctx.fillStyle="rgba(205,220,240,0.16)";ctx.strokeStyle="rgba(235,240,248,0.8)";ctx.lineWidth=1.2;
  path([[xs,9.5,22],[xs,13,22],[xs,13,28],[xs,9.5,28]],1);ctx.fill();ctx.stroke();ctx.lineWidth=1;path([[xs,10.2,24],[xs,11.6,24],[xs,11.6,26],[xs,10.2,26]],1);ctx.stroke()}
 function rim(rx,half,shk,sw){var y=10+shk,s=P(rx,y,RZ)[2],fs=FL?-1:1;
  function net(front){for(var k=0;k<12;k++){var a=k/12*Math.PI*2,fr=fs*Math.sin(a)>0.1;if(fr!==front)continue;var w=sw*Math.sin(k*1.7);
   line([rx+0.75*Math.cos(a),y,RZ+0.75*Math.sin(a)],[rx+0.42*Math.cos(a)+w,y-1.5,RZ+0.42*Math.sin(a)])}}
  var back=fs>0?[Math.PI,Math.PI*2]:[0,Math.PI],front=fs>0?[0,Math.PI]:[Math.PI,Math.PI*2];
  if(half!=="f"){ctx.strokeStyle="rgba(255,255,255,0.5)";ctx.lineWidth=Math.max(0.7,s*0.07);net(false);ctx.strokeStyle="#ff7a3d";ctx.lineWidth=Math.max(1.4,s*0.17);path(circ(rx,RZ,0.75,back[0],back[1],y));ctx.stroke()}
  if(half!=="b"){ctx.strokeStyle="rgba(255,255,255,0.65)";ctx.lineWidth=Math.max(0.7,s*0.07);net(true);path(circ(rx,RZ,0.42,0,Math.PI*2,y-1.5));ctx.stroke();
   ctx.strokeStyle="#ff8a4d";ctx.lineWidth=Math.max(1.4,s*0.17);path(circ(rx,RZ,0.75,front[0],front[1],y));ctx.stroke()}}
 function basket(isLeft){var f0=FL;FL=isLeft;stand(97.2,90);board(90);rim(RX,"a",0,0);FL=f0}
 function ell(x,z,r,fill,stroke,lw){var c=P(x,0,z),e1=P(x+r,0,z),e2=P(x,0,z+r);ctx.beginPath();ctx.ellipse(c[0],c[1],Math.max(0.5,Math.abs(e1[0]-c[0])),Math.max(0.5,Math.abs(e2[1]-c[1])),0,0,Math.PI*2);
  if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1.5;ctx.stroke()}}
 /* zawodnik: buty, nogi w rozkroku (w biegu nożyce), krótkie spodenki, koszulka z numerem, ręce (w górze przy rzucie/bloku), głowa bez twarzy */
 function fig(q,jy,col,num,lab,al,mv,up,def){
  var K=1.25,f=P(q.x,0,q.z),s=f[2]*K,py=function(h,dx,dz){return P(q.x+(dx||0),jy+h*K,q.z+(dz||0))},skin="#b8bfcb",ink="rgba(8,10,15,0.85)";
  ctx.globalAlpha=al;ell(q.x,q.z,1.15*K,"rgba(0,0,0,"+(0.38-Math.min(0.22,jy*0.07))+")");
  var d=mv&&mv.amp>0.05?mv.dir:V(1,0),sw=mv?mv.amp*Math.sin(mv.ph)*0.9*K:0,lw=Math.max(1.6,0.36*s);
  ctx.lineCap="round";
  [1,-1].forEach(function(k){var hp=py(2.55,0.26*k*K,0),ft=P(q.x+0.5*k*K+d.x*sw*k,jy+0.12,q.z+d.z*sw*k);
   ctx.strokeStyle=ink;ctx.lineWidth=lw+1.4;ctx.beginPath();ctx.moveTo(hp[0],hp[1]);ctx.lineTo(ft[0],ft[1]);ctx.stroke();
   ctx.strokeStyle=skin;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(hp[0],hp[1]);ctx.lineTo(ft[0],ft[1]);ctx.stroke();
   ctx.fillStyle="#161a21";ctx.beginPath();ctx.ellipse(ft[0],ft[1]+0.4,Math.max(1.8,0.36*s),Math.max(1.1,0.2*s),0,0,Math.PI*2);ctx.fill()});
  var wst=py(3.4),hb=py(2.5),sh=py(5.45),hd=py(6.15),w1=0.82*s,w0=0.64*s,wb=0.76*s;
  ctx.fillStyle=shade(col,-0.2);ctx.strokeStyle=ink;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(wst[0]-w0,wst[1]);ctx.lineTo(wst[0]+w0,wst[1]);ctx.lineTo(hb[0]+wb,hb[1]);
  ctx.lineTo(hb[0]+0.1*s,hb[1]);ctx.lineTo(hb[0],hb[1]-0.25*s);ctx.lineTo(hb[0]-0.1*s,hb[1]);ctx.lineTo(hb[0]-wb,hb[1]);ctx.closePath();ctx.fill();ctx.stroke();
  var gr=ctx.createLinearGradient(sh[0]-w1,0,sh[0]+w1,0);gr.addColorStop(0,shade(col,0.3));gr.addColorStop(0.55,col);gr.addColorStop(1,shade(col,-0.3));
  ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(wst[0]-w0,wst[1]);ctx.lineTo(sh[0]-w1,sh[1]+w1*0.25);
  ctx.quadraticCurveTo(sh[0]-w1,sh[1]-w1*0.3,sh[0]-w1*0.35,sh[1]-w1*0.3);ctx.lineTo(sh[0]+w1*0.35,sh[1]-w1*0.3);ctx.quadraticCurveTo(sh[0]+w1,sh[1]-w1*0.3,sh[0]+w1,sh[1]+w1*0.25);
  ctx.lineTo(wst[0]+w0,wst[1]);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle=def?D.co2:D.c2;ctx.lineWidth=Math.max(1,0.14*s);ctx.beginPath();ctx.moveTo(sh[0]-w1*0.45,sh[1]-w1*0.28);ctx.quadraticCurveTo(sh[0],sh[1]+w1*0.45,sh[0]+w1*0.45,sh[1]-w1*0.28);ctx.stroke();
  if(num){var fz=Math.max(7,Math.round(0.95*s));ctx.font="900 "+fz+"px Figtree,system-ui,sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";var ny=lerp(wst[1],sh[1],0.5);
   ctx.lineWidth=Math.max(1.5,fz*0.22);ctx.strokeStyle=D.jt==="#ffffff"?"rgba(0,0,0,0.35)":"rgba(255,255,255,0.35)";ctx.strokeText(num,sh[0],ny);ctx.fillStyle=D.jt;ctx.fillText(num,sh[0],ny)}
  [1,-1].forEach(function(k){var a0=[sh[0]+k*w1*0.92,sh[1]+w1*0.15],a1=up?[sh[0]+k*w1*0.55,hd[1]-0.95*s]:[sh[0]+k*w1*1.08+(sw*0.25*k*s),wst[1]+0.1*s];
   ctx.strokeStyle=ink;ctx.lineWidth=Math.max(1.2,0.3*s)+1.2;ctx.beginPath();ctx.moveTo(a0[0],a0[1]);ctx.lineTo(a1[0],a1[1]);ctx.stroke();
   ctx.strokeStyle=skin;ctx.lineWidth=Math.max(1.2,0.3*s);ctx.beginPath();ctx.moveTo(a0[0],a0[1]);ctx.lineTo(a1[0],a1[1]);ctx.stroke()});
  var hr=0.5*hd[2]*K,hg=ctx.createRadialGradient(hd[0]-hr*0.35,hd[1]-hr*0.4,hr*0.1,hd[0],hd[1],hr);hg.addColorStop(0,"#eef1f6");hg.addColorStop(1,"#9aa3b2");
  ctx.fillStyle=hg;ctx.strokeStyle=ink;ctx.lineWidth=1;ctx.beginPath();ctx.arc(hd[0],hd[1],hr,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.lineCap="butt";
  if(lab)labs.push([lab,hd[0],hd[1]-hr-5,"#fff",al]);
  ctx.globalAlpha=1}
 function gait(fn,t){var a=fn(t-0.04),b=fn(t+0.04),v=len(sub(b,a))/0.08;return{amp:Math.min(1,v/11),ph:t*Math.PI*2*2.4,dir:nrm(sub(b,a))}}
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
 function marker(pl,al){var s=P(pl.S.x,0,pl.S.z),r=Math.max(6.5,Math.min(9,s[2]*1.5)),n=pl.p.j||"";ctx.globalAlpha=al;
  if(pl.p.p===3){ctx.lineWidth=1.6;ctx.strokeStyle="#fff";ctx.beginPath();ctx.arc(s[0],s[1],r+2.6,0,Math.PI*2);ctx.stroke()}
  ctx.beginPath();ctx.arc(s[0],s[1],r,0,Math.PI*2);ctx.fillStyle=D.c;ctx.fill();ctx.lineWidth=1.4;ctx.strokeStyle="#0b0d12";ctx.stroke();
  ctx.font="900 "+Math.round(r*(n.length>1?1.05:1.25))+"px Figtree,system-ui,sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=D.jt;ctx.fillText(n,s[0],s[1]+0.5);ctx.globalAlpha=1}
 function summary(al){if(al<=0.01)return;
  PL.forEach(function(pl){var on=filt<0||pl.p.r===filt,a=al*(on?1:0.12);FL=pl.left;
   arrow(pl.O,pl.C,GOLD,a*0.7,on&&filt>=0?2:1.3);if(len(sub(pl.C,pl.S))>1.5){ctx.setLineDash([2,3]);arrow(pl.C,pl.S,"#ffffff",a*0.55,1.1);ctx.setLineDash([])}
   var o=P(pl.O.x,0,pl.O.z);ctx.globalAlpha=a*0.9;ctx.fillStyle=GOLD;ctx.beginPath();ctx.arc(o[0],o[1],2.2,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;FL=false});
  PL.forEach(function(pl){if(filt<0||pl.p.r===filt){FL=pl.left;marker(pl,al);FL=false}});
  if(halves.L&&halves.R){ctx.font="800 11px Figtree,system-ui,sans-serif";ctx.textAlign="center";ctx.textBaseline="alphabetic";ctx.lineWidth=3;ctx.strokeStyle="rgba(8,10,15,0.85)";ctx.fillStyle="#fff";ctx.globalAlpha=al;
   [[70.5,"1. połowa →"],[23.5,"← 2. połowa"]].forEach(function(h){var s=P(h[0],0,-1.6);ctx.strokeText(h[1],s[0],s[1]);ctx.fillText(h[1],s[0],s[1])});ctx.globalAlpha=1}}
 function bgfx(){var g=ctx.createRadialGradient(Wd*0.5,H*0.55,10,Wd*0.5,H*0.55,Wd*0.75);g.addColorStop(0,"#182236");g.addColorStop(1,"#080b11");ctx.fillStyle=g;ctx.fillRect(0,0,Wd,H);
  for(var r=0;r<5;r++){ctx.fillStyle=r%2?"rgba(255,255,255,0.05)":D.hc+"40";for(var x=-8;x<=102;x+=2.4){var s=P(x+(r%2)*1.2,2.2+r*2.2,-9-r*2.8);ctx.fillRect(s[0],s[1],Math.max(1,s[2]*0.55),Math.max(1,s[2]*0.55))}}
  var a=P(-2,2.8,-6.5),b=P(96,0.2,-6.5);ctx.fillStyle="#0a0e18";ctx.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);ctx.strokeStyle=D.hc+"aa";ctx.lineWidth=1;ctx.strokeRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);
  var bh=b[1]-a[1];if(bh>5){var fz=Math.max(5,Math.round(bh*0.58));ctx.font="900 "+fz+"px Figtree,system-ui,sans-serif";ctx.textBaseline="middle";ctx.textAlign="left";
   var items=D.led,x0=a[0]+4,y0=(a[1]+b[1])/2,k=0;ctx.save();ctx.beginPath();ctx.rect(a[0],a[1],b[0]-a[0],bh);ctx.clip();
   while(x0<b[0]&&k<40){var it=items[k%items.length];ctx.fillStyle=it[1];ctx.fillText(it[0],x0,y0);x0+=ctx.measureText(it[0]).width+fz*1.2;k++}ctx.restore()}}
 function draw(pl,t){if(!Wd)return;ctx.setTransform(dpr,0,0,dpr,0,0);FL=false;bgfx();court();
  var left=pl?pl.left:false;if(!pl||left)basket(false);if(!pl||!left)basket(true);
  summary(sumA);
  if(!pl)return;
  FL=left;
  var fo=cl(t/0.25)*cl((pl.dur-t)/0.3),b=ballAt(pl,t),mk=t>=pl.ev.make;
  if(t>pl.tP)trail(pl,pl.tP,Math.min(t,pl.tC),GOLD,2,[5,4],0.85*fo);
  if(t>pl.tR)trail(pl,pl.tR,Math.min(t,pl.ev.make),"#ffffff",1.3,[],0.32*cl(1-(t-pl.ev.make)/1.0));
  stand(97.2,90);board(90);
  var shk=pl.ev.dunk&&t>pl.ev.dunk?Math.sin((t-pl.ev.dunk)*42)*0.22*Math.exp(-(t-pl.ev.dunk)*5):0,sw=mk?0.35*Math.sin((t-pl.ev.make)*24)*Math.exp(-(t-pl.ev.make)*4):0;
  var sc=pl.SC.at(t),pa=pl.PA.at(t),jy=hop(pl.J,t),ds=defS(pl,t),dp=defP(pl,t),jd=hop(pl.JD,t),rz=P(RX,10,RZ)[3],
   fS=function(tt){return defS(pl,tt)},fP=function(tt){return defP(pl,tt)},items=[
   {z:P(pa.x,2,pa.z)[3],f:function(){fig(pa,0,D.c,D.j,(D.j?D.j+" ":"")+D.short,fo,gait(function(x){return pl.PA.at(x)},t),t>pl.tP-0.12&&t<pl.tP+0.12)}},
   {z:P(sc.x,2,sc.z)[3],f:function(){fig(sc,jy,D.c,pl.p.j,(pl.p.j?pl.p.j+" ":"")+pl.p.n,fo,jy>0.05?null:gait(function(x){return pl.SC.at(x)},t),t>pl.tR-0.2&&t<pl.ev.make+0.05&&jy>0.05)}},
   {z:P(ds.x,2,ds.z)[3],f:function(){fig(ds,jd,D.co,"","",fo*0.95,jd>0.05?null:gait(fS,t),jd>0.05,1)}},
   {z:P(dp.x,2,dp.z)[3],f:function(){fig(dp,0,D.co,"","",fo*0.95,gait(fP,t),false,1)}},
   {z:rz+0.6,f:function(){rim(RX,"b",shk,sw)}},{z:rz-0.6,f:function(){rim(RX,"f",shk,sw)}},
   {z:P(b[0],b[1],b[2])[3]-0.05,f:function(){ball(b,fo)}}];
  items.sort(function(x,y){return y.z-x.z}).forEach(function(it){it.f()});labels();
  if(mk){var k=(t-pl.ev.make)/0.9;if(k<1){var s=P(RX-1.2,11.8+k*2.6,RZ),fs=Math.round(Math.max(13,s[2]*1.6));ctx.globalAlpha=1-k*k;ctx.font="900 "+fs+"px Figtree,system-ui,sans-serif";ctx.textAlign="center";ctx.textBaseline="alphabetic";
   ctx.lineWidth=4;ctx.strokeStyle="#0b0d12";ctx.strokeText("+"+pl.p.p,s[0],s[1]);ctx.fillStyle=pl.p.p===3?GOLD:"#fff";ctx.fillText("+"+pl.p.p,s[0],s[1]);ctx.globalAlpha=1}}
  FL=false}
 /* — kamera, sterowanie, napisy — */
 function camStep(dt,pl,t){var g=goal,k=1-Math.exp(-dt*(mode==="sum"?2.4:3.6)),tx=g.tx,tz=g.tz;
  if(pl&&g!==FULL){var b=ballAt(pl,t),bx=pl.left?94-b[0]:b[0],bz=pl.left?50-b[2]:b[2];tx=g.tx+(bx-g.tx)*0.1;tz=g.tz+(bz-25)*0.08}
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
 function start(ixs,one){queue=ixs;qi=0;pt=(!one&&mode==="idle"&&!RM)?-0.9:0;single=!!one;mode="play";paused=false;sumA=0;sum.hidden=true;ctl.hidden=false;segsBuild();setPause();
  var pl=PL[queue[0]];caption(pl);showBug(pl.p,false);box.classList.add("run");kick()}
 function toSum(){mode="sum";goal=SUMC;ctl.hidden=true;sum.hidden=false;box.classList.remove("run");
  capT.innerHTML="";var b=document.createElement("b");b.textContent=(D.j?D.j+" ":"")+D.short+": "+N+" "+D.aw;capT.appendChild(b);
  capW.textContent="Złote strzałki: podania (umowne miejsce). Kółka: prawdziwe miejsca rzutów z numerem strzelca, z obwódką za 3"+(filt>=0?" · tylko "+D.recv[filt][0]:"")+".";
  cnt.textContent="";bugA.textContent=D.fa;bugH.textContent=D.fh;bugQ.textContent="Koniec meczu";bug.classList.remove("hit");kick()}
 function setPause(){pb.innerHTML=paused?'<svg viewBox="0 0 16 16" width="14" height="14"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>':'<svg viewBox="0 0 16 16" width="14" height="14"><rect x="3" y="2.5" width="3.4" height="11" fill="currentColor"/><rect x="9.6" y="2.5" width="3.4" height="11" fill="currentColor"/></svg>';
  pb.setAttribute("aria-label",paused?"Odtwórz":"Pauza")}
 function kick(){if(mode==="test")return;if(!raf&&vis&&open){last=performance.now();raf=requestAnimationFrame(frame)}}
 function frame(ts){raf=0;var dt=Math.min(0.05,(ts-last)/1000);last=ts;var pl=null,t=0,moving=true;
  if(mode==="play"){pl=PL[queue[qi]];goal=pt<0?FULL:(pl.left?PLAYL:PLAYR);if(!paused){var was=pt;pt+=dt*SPD;if(was<0&&pt>=0)caption(pl);if(was<pl.ev.make&&pt>=pl.ev.make)showBug(pl.p,true);
    if(pt>=pl.dur){qi++;pt=0;if(qi>=queue.length){single=false;toSum();pl=null}else{var pv=pl;pl=PL[queue[qi]];caption(pl);showBug(pl.p,false);
     if(!single&&pv.left!==pl.left){pt=-0.9;capW.textContent="Przerwa: drużyny zmieniają kosze (jak w NBA)"}}}}
   t=Math.max(0,pt);segsUpd()}
  if(mode==="sum"){sumA=Math.min(1,sumA+dt*1.6)}
  moving=camStep(dt,pl,t);draw(pl,t);
  if(mode==="play"||moving||(mode==="sum"&&sumA<1))kick()}
 pb.addEventListener("click",function(){paused=!paused;setPause();kick()});
 skip.addEventListener("click",function(){toSum()});
 cv.addEventListener("click",function(ev){if(mode==="play"){paused=!paused;setPause();kick();return}
  if(mode!=="sum")return;var r=cv.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top,best=-1,bd=20;
  PL.forEach(function(pl,k){if(filt>=0&&pl.p.r!==filt)return;FL=pl.left;var s=P(pl.S.x,0,pl.S.z);FL=false;var d=Math.hypot(s[0]-x,s[1]-y);if(d<bd){bd=d;best=k}});if(best>=0)start([best],true)});
 /* podsumowanie: filtr po odbiorcy (numer + nazwisko) + lista akcji */
 function nb(j){var i=document.createElement("i");i.className="nb";i.textContent=j||"–";return i}
 function fill(){chips.innerHTML="";var all=document.createElement("button");all.type="button";all.textContent="Wszyscy · "+N;all.className=filt<0?"on":"";all.addEventListener("click",function(){filt=-1;fill();toSum()});chips.appendChild(all);
  D.recv.forEach(function(r,k){var b=document.createElement("button");b.type="button";b.className=filt===k?"on":"";b.appendChild(nb(r[2]));b.appendChild(document.createTextNode(r[0]+" · "+r[1]));
   b.addEventListener("click",function(){filt=filt===k?-1:k;fill();toSum()});chips.appendChild(b)});
  list.innerHTML="";PL.forEach(function(pl,k){if(filt>=0&&pl.p.r!==filt)return;var b=document.createElement("button");b.type="button";
   b.innerHTML='<small>'+qs(pl.p.q,pl.p.s)+'</small><b></b><em>+'+pl.p.p+'</em>';var bb=b.querySelector("b");bb.appendChild(nb(pl.p.j));bb.appendChild(document.createTextNode(pl.p.n));
   b.setAttribute("aria-label","Odtwórz: "+pl.p.d+", "+pl.p.w);b.addEventListener("click",function(){start([k],true)});list.appendChild(b)});
  var sel=PL.filter(function(pl){return filt<0||pl.p.r===filt}).map(function(pl){return pl.i});
  again.textContent="▶ Odtwórz "+(filt<0?"wszystkie ("+N+")":D.recv[filt][0]+" ("+sel.length+")");again.onclick=function(){start(sel,false)}}
 function go(){if(mode!=="idle")return;fill();if(RM){toSum();return}start(PL.map(function(pl){return pl.i}),false)}
 var det=box.closest("details");open=!det||det.open;
 if(det)det.addEventListener("toggle",function(){open=det.open;if(open){size();go();draw();kick()}});
 if(window.IntersectionObserver)new IntersectionObserver(function(es){es.forEach(function(e){vis=e.isIntersecting;if(vis)kick()})},{threshold:0.15}).observe(cv);
 window.addEventListener("resize",function(){var w=Wd;size();if(Wd!==w){draw(mode==="play"?PL[queue[qi]]:null,Math.max(0,pt))}});
 size();showBug(PL[0].p,false);bugQ.textContent=D.short+" · "+N+" "+D.aw;draw();if(open)go();
 box._sim={plan:PL,cam:cam,size:size,render:function(m,ix,t){if(m==="sum"){sumA=1;["tx","tz","d","e","cy"].forEach(function(n){cam[n]=SUMC[n]});draw(null,0);return}
  var pl=PL[ix],c=m==="full"?FULL:(pl.left?PLAYL:PLAYR),b=ballAt(pl,t),bx=pl.left?94-b[0]:b[0],bz=pl.left?50-b[2]:b[2];cam.d=c.d;cam.e=c.e;cam.cy=c.cy;
  cam.tx=c.tx+(m==="full"?0:(bx-c.tx)*0.1);cam.tz=c.tz+(m==="full"?0:(bz-25)*0.08);sumA=0;draw(pl,t)},stop:function(){mode="test";if(raf)cancelAnimationFrame(raf);raf=0}};
}
document.querySelectorAll(".asim").forEach(function(b){try{init(b)}catch(e){if(window.console)console.error(e)}});
})();
