/* 🎬 Asysty na boisku: animacja 2,5D najlepszego podającego nocy (canvas, bez bibliotek).
   Prawdziwe (ESPN): kto podał, kto trafił, numery koszulek, miejsce rzutu, rodzaj akcji, czas, wynik, nazwa hali.
   Umowne: tor ruchu (wjazd i podanie, ruch strzelca), miejsce podania, obrońcy (ESPN nie zapisuje krycia),
   kibice i strona boiska w 1. połowie. Kosze jak w NBA: zmiana po przerwie, dogrywki to przedłużenie 2. połowy.
   Parkiet i trybuny: własny wzór w barwach gospodarzy. Kamera: zza pleców podającego albo z boku (przełącznik). */
(function(){
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var RX=88.75,RZ=25,RIM=[RX,10.2,RZ],GOLD="#fbbf24",SPD=1.25,NEAR=1.2,HO0={x:0.35,z:0.8};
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
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function hsh(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}

/* — scenariusz jednej akcji (układ „atak w prawo”; w 2. połowie rysowany obrócony o 180°) — */
function plan(p,i,side){
 var R=V(RX,RZ),S=W(p.x,p.y),O=W(p.ox,p.oy),dS=len(sub(S,R)),left=p.q>=3,cz=left?-1:1;
 var sg=(i*7+(p.q||0))%2?1:-1,sd=Math.abs(S.z-RZ)>0.6?(S.z>RZ?1:-1):sg,u=dS>4?nrm(sub(S,R)):nrm(V(-1,sd*0.75)),pp=prp(u),m=p.m,f=p.f;
 var kick=f==="j"&&m!=="turn"&&m!=="fade"&&m!=="post",rimF=f==="d"||f==="l";
 var C,sS,pre=null,F=S,lob=m==="oop",post=[],t0=0.25;
 if(rimF&&dS<2.6)F=add(R,mul(u,2.4));
 /* strzelec: start, ruch przed podaniem (zwód / wybiegnięcie), miejsce złapania, ruch po złapaniu */
 if(m==="spot"){C=S;sS=inC(add(S,mul(nrm(add(mul(pp,sg),mul(u,-0.55))),8.5)));pre=inC(add(sS,mul(nrm(sub(R,sS)),3.8)))}
 else if(m==="pull"){C=inC(add(S,add(mul(u,6),mul(pp,3*sg))));sS=inC(add(C,mul(pp,6*sg)));pre=inC(add(sS,mul(nrm(sub(R,sS)),3)));post=[["d",S,0.42],["h",S,0.1]]}
 else if(m==="step"){C=inC(add(S,mul(u,2.5)));var C2=inC(sub(C,mul(u,3)));sS=inC(add(C,mul(pp,6*sg)));pre=inC(add(sS,mul(nrm(sub(R,sS)),3)));post=[["d",C2,0.26],["h",S,0.18]]}
 else if(m==="drive"||m==="float"){C=dS<14?inC(add(R,mul(u,21))):inC(add(S,mul(u,9)));sS=inC(add(C,add(mul(pp,6*sg),mul(u,2))));post=[["d",F,Math.max(0.42,len(sub(C,F))/20)]]}
 else if(m==="cut"){sS=inC(add(R,mul(rot(u,sg*1.25),17)));pre=inC(add(sS,mul(rot(nrm(sub(R,sS)),-sg*1.3),2.6)));C=inC(add(R,mul(nrm(sub(sS,R)),7.5)));post=[["h",F,0.24]]}
 else if(m==="roll"){sS=inC(add(R,add(mul(u,18),mul(pp,3*sg))));C=inC(add(R,mul(nrm(sub(sS,R)),8)));post=[["h",F,0.27]]}
 else if(m==="oop"){sS=inC(add(R,mul(rot(u,sg*1.0),18)));pre=inC(add(sS,mul(rot(nrm(sub(R,sS)),sg*1.4),2.5)));F=add(R,mul(nrm(sub(sS,R)),2.3));C=F}
 else if(m==="run"){sS=inC(add(S,mul(u,21)));C=(f==="j")?S:inC(add(F,mul(u,6.5)));if(C!==S)post=[["h",F,0.24]]}
 else{C=S;sS=inC(add(S,add(mul(pp,3.5*sg),mul(u,-1))));pre=inC(add(S,mul(pp,-1.2*sg)));post=[["h",inC(add(S,mul(pp,0.8*sg))),0.18],["h",S,0.18]]} /* post / z obrotu / z odchylenia */
 /* podający: wjazd z obwodu (przy rzucie po podaniu pod sam kosz — drive and kick), potem podanie */
 var dO=len(sub(O,R)),aw=nrm(sub(O,R));
 var DP=kick?(dO<15?O:inC(add(R,mul(aw,8.5)))):(rimF?(dO<15?O:inC(add(R,mul(aw,13)))):(dO<15?inC(add(R,mul(aw,17))):O));
 if(len(sub(DP,C))<7){var e0=sub(DP,C);DP=inC(add(C,mul(len(e0)>0.3?nrm(e0):nrm(prp(u)),7.5)))}
 var awD=nrm(sub(DP,R)),sP=inC(add(R,mul(awD,Math.max(24,len(sub(DP,R))+4))));
 if(len(sub(sP,sS))<7){var e1=nrm(sub(sS,sP));sS=inC(add(sS,mul(len(e1)?e1:pp,7)));if(len(sub(sP,sS))<7)sS=inC(sub(sP,mul(pp,8*sg)))}
 if(pre&&len(sub(pre,DP))<4)pre=null;
 var pd=len(sub(DP,C)),pass=lob?Math.min(0.85,0.55+pd/100):Math.max(0.3,Math.min(0.62,0.2+pd/75));
 var drive=Math.max(0.6,len(sub(sP,DP))/17),dist=len(sub(sS,pre||C))+(pre?len(sub(pre,C)):0),run=Math.max(0.75,dist/18);
 var tC=Math.max(t0+drive+pass,0.08+run),tP=tC-pass,tD=tP-drive,tS=tC-run;
 var PA=new Tr(sP).to(tD,sP).to(tP,DP,"io").to(tP+0.6,inC(add(DP,mul(nrm(sub(DP,sP)),1.6))),"o");
 var SC=new Tr(sS).to(tS,sS);
 if(pre){var t1=tS+run*len(sub(sS,pre))/Math.max(0.1,dist);SC.to(t1,pre,"io").to(tC,C,(m==="cut"||m==="oop")?"i":"io")}
 else SC.to(tC,C,(m==="cut"||m==="run"||m==="oop"||m==="roll")?"i":"io");
 var J=[],JD=[],B=[],ev={},t=tC;
 B.push({a:0,b:tP,k:"drib",w:"P"});
 var cp=lob?[C.x,10.7,C.z]:{w:"S",t:tC};
 if(lob)J.push({a:tC-0.3,b:tC+0.32,h:3.1});
 B.push({a:tP,b:tC,k:"air",p:{w:"P",t:tP},q:cp,h:lob?15:4.8+pd*0.04,pass:1});
 post.forEach(function(s){var a=t;t+=s[2];SC.to(t,s[1],s[0]==="d"?"io":"o");B.push({a:a,b:t,k:s[0]==="d"?"drib":"hold",w:"S"})});
 var tm,rel,tR,ap=12;
 if(rimF){
  if(!lob){var lead=add(R,mul(nrm(sub(F,R)),f==="d"?1.3:2.1));if(p.fl.indexOf("r")>=0)lead=add(R,mul(rot(nrm(sub(F,R)),-sg*1.9),2.2));
   SC.to(t+0.26,lead,"o");J.push({a:t-0.02,b:t+0.54,h:f==="d"?3.2:2.4});B.push({a:t,b:t+0.24,k:"hold",w:"S"});t+=0.24}
  else B.push({a:tC,b:tC+0.04,k:"hold",w:"S"});
  var up=SC.at(t);tR=t;
  if(f==="d"){rel=[RX+(up.x-RX)*0.35,11.4,RZ+(up.z-RZ)*0.35];B.push({a:t,b:t+0.06,k:"line",p:lob?cp:{w:"S",t:t,y:4.9+hop(J,t)+1.5},q:rel});B.push({a:t+0.06,b:t+0.16,k:"line",p:rel,q:[RX,9.6,RZ]});tm=t+0.16;ev.dunk=tm}
  else{B.push({a:t,b:t+0.3,k:"air",p:{w:"S",t:t,y:4.9+hop(J,t)+3.9},q:RIM,h:12});tm=t+0.3}
  JD.push({a:tm-0.32,b:tm+0.18,h:1.5});
 }else{
  var gat=m==="spot"?0.16:(m==="run"?0.06:0.04);B.push({a:t,b:t+gat+0.14,k:"hold",w:"S"});t+=gat;
  var jh=f==="h"?1.1:(f==="f"?1.0:1.7);J.push({a:t,b:t+0.46,h:jh});t+=0.14;tR=t;
  if(p.fl.indexOf("f")>=0)SC.to(t+0.36,inC(add(SC.at(t),mul(nrm(sub(SC.at(t),R)),1.6))),"o");
  var sp=SC.at(t),dd=len(sub(sp,R)),fd=f==="h"?0.5:(f==="f"?0.62:0.42+dd*0.016);ap=f==="f"?13.5+dd*0.1:(f==="h"?12.6+dd*0.12:11.6+dd*0.22);
  rel=[sp.x,9.2+jh*0.9,sp.z];
  if(p.fl.indexOf("b")>=0){var bp=[89.85,11.3,RZ+Math.max(-1.3,Math.min(1.3,(sp.z-RZ)*0.08))];B.push({a:t,b:t+fd*0.86,k:"air",p:rel,q:bp,h:ap});B.push({a:t+fd*0.86,b:t+fd,k:"line",p:bp,q:RIM});ev.bank=t+fd*0.86}
  else B.push({a:t,b:t+fd,k:"air",p:rel,q:RIM,h:ap,shot:1});
  tm=t+fd;JD.push({a:tR+0.05,b:tR+0.5,h:1.3});
 }
 B.push({a:tm,b:tm+2.2,k:"fall",p:[RX,9.6,RZ],dx:-(1.6+(i%3)*0.6),dz:(sg*0.7)});
 ev.make=tm;
 /* kibice: efektowne = wsad, alley-oop, kosz w końcówce albo na remis/prowadzenie w 4. kwarcie; trójka = połowa reakcji */
 var mine=side==="a"?p.a:p.h,opp=side==="a"?p.h:p.a,clutch=(p.q>=4&&p.s<=120&&Math.abs(mine-opp)<=6)||p.q>=5,lead2=p.q>=4&&mine-p.p<=opp&&mine>=opp;
 var I=(f==="d"||lob||clutch||lead2)?1:(p.p===3?0.45:0.12);
 var pl={p:p,i:i,left:left,cz:cz,PA:PA,SC:SC,J:J,JD:JD,B:B,ev:ev,tP:tP,tC:tC,tR:tR,tD:tD,O:DP,C:C,S:S,F:F,sP:sP,sS:sS,pre:pre,kick:kick,I:I,ap:ap,dur:tm+0.9};
 pl.bp=bpose(pl);return pl;
}
/* kamera zza pleców: za całą akcją, patrzy wzdłuż boiska na kosz; kadr dobrany tak, żeby mieścił podającego, strzelca, tablicę i lot piłki */
function bpose(pl){var pts=[pl.sP,pl.O,pl.sS,pl.C,pl.S,pl.F];if(pl.pre)pts.push(pl.pre);
 var minX=Math.min.apply(null,pts.map(function(q){return q.x})),zs=pts.map(function(q){return q.z}).concat([RZ-5,RZ+5]);
 var zmin=Math.min.apply(null,zs),zmax=Math.max.apply(null,zs),pz=(zmin+zmax)/2,py=10.5,px,hb,back=13.5;
 for(var it=0;it<6;it++){px=Math.max(12,minX-back);hb=0;pts.concat([V(RX,RZ)]).forEach(function(q){hb=Math.max(hb,Math.abs(Math.atan2(q.z-pz,q.x-px)))});if(hb<0.72)break;back+=3.5}
 hb=hb*1.12+0.09;
 var tops=[[90.5,13.6],[(pl.S.x+RX)/2,pl.ap+0.8]],a1=Math.atan2(-py,minX-px),a2=-9;tops.forEach(function(q){a2=Math.max(a2,Math.atan2(q[1]-py,q[0]-px))});
 var vc=(a1+a2)/2,vh=(a2-a1)/2*1.1+0.03;
 var k=Math.max(0.42,Math.min(1.5,Math.min(0.32/Math.tan(vh),0.5/Math.tan(hb))));
 return{px:px,py:py,pz:pz,tx:px+30,ty:py+30*Math.tan(vc),tz:pz,k:k,cy:0.5}}
function hpos(pl,d,ho){if(Array.isArray(d))return d;var tr=d.w==="P"?pl.PA:pl.SC,q=tr.at(d.t),y=d.y!=null?d.y:4.9+(d.w==="S"?hop(pl.J,d.t):0);return[q.x+ho.x,y,q.z+ho.z]}
function ballAt(pl,t,ho){ho=ho||HO0;var B=pl.B,s=B[0];for(var i=0;i<B.length;i++){if(t>=B[i].a)s=B[i];else break}
 var u=cl((t-s.a)/((s.b-s.a)||1));
 if(s.k==="drib"||s.k==="hold"){var tr=s.w==="P"?pl.PA:pl.SC,q=tr.at(t),j=s.w==="S"?hop(pl.J,t):0;
  if(s.k==="hold")return[q.x+ho.x,4.9+j,q.z+ho.z];var ph=Math.abs(Math.sin(Math.PI*(t-s.a)/0.34));return[q.x+ho.x*1.4,0.45+3.4*ph,q.z+ho.z*1.4]}
 if(s.k==="air")return arc(hpos(pl,s.p,ho),hpos(pl,s.q,ho),s.h,u);
 if(s.k==="line"){var a=hpos(pl,s.p,ho),b=hpos(pl,s.q,ho);return[lerp(a[0],b[0],u),lerp(a[1],b[1],u),lerp(a[2],b[2],u)]}
 var tt=t-s.a,g=32,y0=s.p[1],t1=Math.sqrt(2*y0/g),y,b1=Math.sqrt(2*2.2/g)*2,b2=Math.sqrt(2*0.6/g)*2;
 if(tt<t1)y=y0-0.5*g*tt*tt;else if(tt<t1+b1){var w=tt-t1;y=Math.max(0,Math.sqrt(2*g*2.2)*w-0.5*g*w*w)}else if(tt<t1+b1+b2){var w2=tt-t1-b1;y=Math.max(0,Math.sqrt(2*g*0.6)*w2-0.5*g*w2*w2)}else y=0;
 var k=cl(tt/1.6);return[s.p[0]+s.dx*sm(k),y+0.38,s.p[2]+s.dz*sm(k)]}
/* obrońcy (umowni): przy wjeździe obrońca strzelca pomaga pod koszem, po podaniu wraca do swojego (spóźniony) */
function defS(pl,t){var R=V(RX,RZ),rim=pl.p.f==="d"||pl.p.f==="l",a=pl.SC.at(Math.max(0,t-(rim?0.34:0.2))),cur=pl.SC.at(t),g=4.2,sd=(pl.i%2?1:-1)*(pl.left?-1:1);
 if(!rim&&t>pl.tC)g=lerp(4.2,2.7,sm((t-pl.tC)/Math.max(0.2,pl.tR-pl.tC)));
 var u=nrm(sub(R,a)),q=add(add(a,mul(u,g)),mul(prp(u),1.1*sd));
 if(pl.kick){var dv=pl.PA.at(t),hp=V(lerp(cur.x,dv.x,0.55)+1.5,lerp(cur.z,dv.z,0.55)),w=t<pl.tP?sm((t-(pl.tP-0.85))/0.6):1-sm((t-pl.tP)/Math.max(0.25,(pl.tR-pl.tP)*0.8));q=V(lerp(q.x,hp.x,0.85*w),lerp(q.z,hp.z,0.85*w))}
 var d=sub(q,cur);if(len(d)<2.6)q=add(cur,mul(len(d)>0.01?nrm(d):prp(nrm(sub(R,cur))),2.6));return inD(q)}
function defP(pl,t){var R=V(RX,RZ),a=pl.PA.at(Math.max(0,t-0.14)),u=nrm(sub(R,a)),q=add(add(a,mul(u,3.4)),mul(prp(u),-1.0*(pl.i%2?1:-1)*(pl.left?-1:1)));
 if(t>pl.tP){var s=pl.SC.at(t),k=0.4*sm((t-pl.tP)/0.7);q=V(lerp(q.x,(a.x+s.x)/2,k),lerp(q.z,(a.z+s.z)/2,k))}
 var cur=pl.PA.at(t),d=sub(q,cur);if(len(d)<2.4)q=add(cur,mul(len(d)>0.01?nrm(d):V(1,0),2.4));
 var sc=pl.SC.at(t),f=sub(q,sc);if(len(f)<2.6)q=add(sc,mul(len(f)>0.01?nrm(f):V(0,1),2.6));
 var ds=defS(pl,t),e=sub(q,ds);if(len(e)<3)q=add(ds,mul(len(e)>0.01?nrm(e):V(0,1),3));return inD(q)}

function init(box){
 var D=JSON.parse(box.getAttribute("data-j")),PL=D.plays.map(function(p,i){return plan(p,i,D.side)}),N=PL.length;
 var wrap=box.querySelector(".asw"),cv=box.querySelector(".asw canvas"),ctx=cv.getContext("2d"),camBtn=box.querySelector(".ascam");
 var capT=box.querySelector(".ast"),capW=box.querySelector(".asd"),bug=box.querySelector(".asbug"),bugA=bug.querySelector(".ba"),bugH=bug.querySelector(".bh"),bugQ=bug.querySelector(".bq"),cnt=box.querySelector(".ascn");
 var segs=box.querySelector(".asg"),ctl=box.querySelector(".asctl"),pb=box.querySelector(".asb"),skip=box.querySelector(".ask"),sum=box.querySelector(".asum"),list=box.querySelector(".asl"),chips=box.querySelector(".asf"),again=box.querySelector(".asp");
 var Wd=0,H=0,dpr=1,mode="idle",queue=[],qi=0,pt=0,paused=false,raf=0,last=0,vis=true,open=false,filt=-1,sumA=0,logo=null,single=false,FL=false,labs=[],B3=null;
 var camMode="behind";try{camMode=localStorage.getItem("mbcam")==="side"?"side":"behind"}catch(e){}
 function sideP(tx,tz,d,e,k,cy){return{px:tx,py:d*Math.sin(e),pz:tz+d*Math.cos(e),tx:tx,ty:0,tz:tz,k:k,cy:cy}}
 var FULL=sideP(47,25,176,0.66,1.5,0.6);var TVH=25,TVZ=97,TVK=1.6;
 var halves={};PL.forEach(function(pl){halves[pl.left?"L":"R"]=1});
 var SUMC=(halves.L&&halves.R)?sideP(47,25,180,0.82,1.5,0.57):(halves.L?sideP(26,25,116,0.9,1.5,0.51):sideP(68,25,116,0.9,1.5,0.51));
 var cam=JSON.parse(JSON.stringify(FULL)),goal=FULL;
 var planks=[];for(var k0=0;k0<34;k0++)planks.push(((k0*7919)%13)/13-0.5);
 /* trybuny: kibice gospodarzy w ich barwach, sektor gości w barwach gości (umowne) */
 var fans=[];(function(){var r=rng(hsh(D.home+D.away)),hp=[D.hc,D.hc2,"#ffffff",D.hc,"#2b3140",D.hc2,"#9aa3b2"],vp=[D.vc,D.vc2,D.vc];
  function add1(x,y,z,blk,away){fans.push({x:x,y:y,z:z,b:blk,a:away,c:away?vp[Math.floor(r()*vp.length)]:hp[Math.floor(r()*hp.length)],d:r()*0.35,j:r()<0.55,ph:r()*6.3,k:(fans.length*2654435761>>>0)%5})}
  for(var rw=0;rw<6;rw++){var yy=1.6+rw*2.1;
   for(var z=-2;z<=52;z+=1.45){add1(101+rw*2.3+r()*0.4,yy,z+r()*0.5,"R",0);add1(-7-rw*2.3-r()*0.4,yy,z+r()*0.5,"L",0)}
   for(var x=-6;x<=100;x+=1.45){add1(x+r()*0.5,yy,-9-rw*2.3-r()*0.4,"F",x>68&&x<86&&rw>=2?1:0);add1(x+r()*0.5,yy,59+rw*2.3+r()*0.4,"N",0)}}})();
 /* logo gospodarzy na środku parkietu: obrazek już osadzony w CSS strony (bez pobierania) */
 try{var li=document.createElement("i");li.className="lgo L"+D.home;li.style.cssText="position:absolute;width:1px;height:1px;opacity:0";document.body.appendChild(li);
  var bg=getComputedStyle(li).backgroundImage;document.body.removeChild(li);var mm=/url\(["']?(.*?)["']?\)/.exec(bg||"");if(mm){logo=new Image();logo.onload=function(){draw()};logo.src=mm[1]}}catch(e){}
 /* parkiet hali gospodarzy (ten sam wzór co tablica ⏱️): gotowy obraz JPEG z build.py jako tekstura WebGL, rysowana
    w prawdziwej perspektywie na osobnym płótnie POD płótnem animacji (w nim w miejscu parkietu wycinamy dziurę) — bez
    kopiowania obrazu z karty graficznej; bez WebGL albo zanim się wczyta — prosty parkiet niżej */
 var GLF=null;
 function glOff(){if(GLF&&GLF.c.parentNode)GLF.c.parentNode.removeChild(GLF.c);GLF=null;cv.style.background="";draw()}
 function glFloor(img){try{var gc=document.createElement("canvas"),gl=gc.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:true})||gc.getContext("experimental-webgl");if(!gl)return;
  function sh(tp,src){var o=gl.createShader(tp);gl.shaderSource(o,src);gl.compileShader(o);return o}
  var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 p;uniform vec3 cp,R,U,F;uniform vec3 k;varying vec2 uv;"+
   "void main(){vec3 d=vec3(p.x,0.0,p.y)-cp;float c0=dot(d,R),c1=dot(d,U),c2=dot(d,F);gl_Position=vec4(k.x*c0,k.z*c2+k.y*c1,0.0,c2);uv=vec2((p.x+6.0)/106.0,(p.y+6.4)/60.8);}"));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,"precision mediump float;varying vec2 uv;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,uv);}"));
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
  var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);var q=[],n=16;for(var i=0;i<n;i++)for(var j=0;j<n;j++){var x0=-6+106*i/n,x1=-6+106*(i+1)/n,z0=-6.4+60.8*j/n,z1=-6.4+60.8*(j+1)/n;
   q.push(x0,z0,x1,z0,x1,z1,x0,z0,x1,z1,x0,z1)}
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(q),gl.STATIC_DRAW);var lp=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
  var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  var an=gl.getExtension("EXT_texture_filter_anisotropic")||gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
  if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  if(gl.getError()!==gl.NO_ERROR)return;
  /* płótno z parkietem pod płótnem animacji, ale nad tłem sekcji (isolation); przyciski na boisku zostają na wierzchu */
  gc.setAttribute("aria-hidden","true");gc.style.cssText="position:absolute;left:0;top:0;z-index:-1;pointer-events:none;background:#0a0d13";
  wrap.style.isolation="isolate";cv.style.background="transparent";wrap.insertBefore(gc,wrap.firstChild);
  GLF={c:gc,g:gl,n:q.length/2,u:{cp:gl.getUniformLocation(pr,"cp"),R:gl.getUniformLocation(pr,"R"),U:gl.getUniformLocation(pr,"U"),F:gl.getUniformLocation(pr,"F"),k:gl.getUniformLocation(pr,"k")}};
  gc.addEventListener("webglcontextlost",function(ev){ev.preventDefault();glOff()});draw()}catch(e){GLF=null}}
 try{var fl=box.querySelector(".asfl"),fs=fl?fl.textContent.trim():"";if(fs.indexOf("data:image/")===0){var fi=new Image();fi.onload=function(){glFloor(fi)};fi.src=fs}}catch(e){}
 function size(){var r=wrap.getBoundingClientRect(),w=Math.round(r.width);if(!w)return;dpr=Math.min(3,window.devicePixelRatio||1);Wd=w;H=Math.round(w*0.64);
  cv.width=Math.round(Wd*dpr);cv.height=Math.round(H*dpr);cv.style.height=H+"px"}
 /* — kamera dowolna: pozycja + punkt, na który patrzy; przycinanie przed kamerą — */
 function basis(){var fx=cam.tx-cam.px,fy=cam.ty-cam.py,fz=cam.tz-cam.pz,l=Math.hypot(fx,fy,fz)||1;fx/=l;fy/=l;fz/=l;var rx=-fz,rz=fx,rl=Math.hypot(rx,rz)||1;rx/=rl;rz/=rl;
  B3={rx:rx,rz:rz,ux:-rz*fy,uy:rz*fx-rx*fz,uz:rx*fy,fx:fx,fy:fy,fz:fz}}
 function cs(x,y,z){if(FL){x=94-x;z=50-z}var dx=x-cam.px,dy=y-cam.py,dz=z-cam.pz;return[dx*B3.rx+dz*B3.rz,dx*B3.ux+dy*B3.uy+dz*B3.uz,dx*B3.fx+dy*B3.fy+dz*B3.fz]}
 function pj(c){var F=Wd*cam.k,z=Math.max(c[2],NEAR);return[Wd/2+F*c[0]/z,H*cam.cy-F*c[1]/z,F/z,c[2]]}
 function P(x,y,z){return pj(cs(x,y,z))}
 function clipT(a,b){var t=(NEAR-a[2])/(b[2]-a[2]);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,NEAR]}
 function poly(pts){var C=pts.map(function(q){return cs(q[0],q[1],q[2])}),out=[];for(var i=0;i<C.length;i++){var a=C[i],b=C[(i+1)%C.length],ai=a[2]>NEAR,bi=b[2]>NEAR;if(ai)out.push(a);if(ai!==bi)out.push(clipT(a,b))}
  out.forEach(function(c,k){var s=pj(c);if(k)ctx.lineTo(s[0],s[1]);else ctx.moveTo(s[0],s[1])});if(out.length)ctx.closePath()}
 function pline(pts){var C=pts.map(function(q){return cs(q[0],q[1],q[2])}),pen=false;for(var i=0;i<C.length-1;i++){var a=C[i],b=C[i+1],ai=a[2]>NEAR,bi=b[2]>NEAR;if(!ai&&!bi){pen=false;continue}
   var A=ai?a:clipT(a,b),Bb=bi?b:clipT(a,b),sa=pj(A),sb=pj(Bb);if(!pen||!ai)ctx.moveTo(sa[0],sa[1]);ctx.lineTo(sb[0],sb[1]);pen=bi}}
 function path(pts,close){ctx.beginPath();if(close)poly(pts);else pline(pts)}
 function circ(cx,cz,r,a0,a1,y){var o=[],n=Math.max(8,Math.ceil(Math.abs(a1-a0)/0.12));for(var k=0;k<=n;k++){var a=lerp(a0,a1,k/n);o.push([cx+r*Math.cos(a),y||0,cz+r*Math.sin(a)])}return o}
 function line(a,b){path([a,b]);ctx.stroke()}
 function shade(hex,k){var n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;function f(v){return Math.round(k>0?v+(255-v)*k:v*(1+k))}return"rgb("+f(r)+","+f(g)+","+f(b)+")"}
 function rect(x0,z0,x1,z1){path([[x0,0,z0],[x1,0,z0],[x1,0,z1],[x0,0,z1]],1)}
 function pxft(){return Wd*cam.k/(Math.hypot(cam.tx-cam.px,cam.ty-cam.py,cam.tz-cam.pz)||1)}
 /* parkiet: nasz własny wzór w barwach gospodarzy (bez kopiowania prawdziwych parkietów) */
 function texFloor(){var gc=GLF.c,gl=GLF.g,gq=Math.min(dpr,2),w=Math.round(Wd*gq),h=Math.round(H*gq);
  if(gc.width!==w||gc.height!==h){gc.width=w;gc.height=h;gc.style.width=Wd+"px";gc.style.height=H+"px"}
  gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);var F=Wd*cam.k,u=GLF.u;
  gl.uniform3f(u.cp,cam.px,cam.py,cam.pz);gl.uniform3f(u.R,B3.rx,0,B3.rz);gl.uniform3f(u.U,B3.ux,B3.uy,B3.uz);gl.uniform3f(u.F,B3.fx,B3.fy,B3.fz);
  gl.uniform3f(u.k,2*F/Wd,2*F/H,1-2*cam.cy);gl.drawArrays(gl.TRIANGLES,0,GLF.n);
  ctx.save();ctx.globalCompositeOperation="destination-out";ctx.fillStyle="#000";rect(-6,-6.4,100,54.4);ctx.fill();ctx.restore();  /* dziura: tu widać parkiet z WebGL */
  var gl2=P(47,0,25),gr=ctx.createRadialGradient(gl2[0],gl2[1]-H*0.08,5,gl2[0],gl2[1],Wd*0.6);gr.addColorStop(0,"rgba(255,248,230,0.12)");gr.addColorStop(1,"rgba(255,248,230,0)");ctx.fillStyle=gr;rect(0,0,94,50);ctx.fill()}
 function court(){if(GLF){texFloor();return}var v=D.cv,hc=D.hc,h2=D.hc2;
  ctx.fillStyle=v===1?shade(h2,-0.25):shade(hc,-0.2);rect(-4,-4,98,54);ctx.fill();
  ctx.fillStyle=D.wood;rect(0,0,94,50);ctx.fill();
  [[1,"rgba(255,236,200,0.06)"],[-1,"rgba(60,30,10,0.07)"]].forEach(function(gp){ctx.beginPath();planks.forEach(function(q,k){if((q>0?1:-1)!==gp[0])return;var z0=k*50/34,z1=z0+50/34;poly([[0,0,z0],[94,0,z0],[94,0,z1],[0,0,z1]])});ctx.fillStyle=gp[1];ctx.fill()});
  ctx.strokeStyle="rgba(70,38,14,0.16)";ctx.lineWidth=0.8;ctx.beginPath();for(var x=6;x<94;x+=12){for(var k=0;k<34;k+=2){var z0=k*50/34,xx=x+(k%4)*1.5;pline([[xx,0,z0],[xx,0,z0+50/34]])}}ctx.stroke();
  if(v===1){ctx.fillStyle="rgba(70,35,10,0.14)";[[RX,1],[5.25,-1]].forEach(function(b){var ang=Math.asin(22/23.75),bl=b[1]>0?94:0,cx3=bl-b[1]*14;
   path([[bl,0,3],[cx3,0,3]].concat(b[1]>0?circ(b[0],25,23.75,-ang,ang).reverse():circ(b[0],25,23.75,Math.PI-ang,Math.PI+ang).reverse()).concat([[cx3,0,47],[bl,0,47]]),1);ctx.fill()})}
  var s0=pxft();
  [[75,94],[0,19]].forEach(function(k){if(v===2){var st=1.6;for(var z=17;z<33;z+=st){ctx.fillStyle=((z-17)/st)%2<1?hc:shade(hc,-0.22);rect(k[0],z,k[1],Math.min(33,z+st));ctx.fill()}}
   else{ctx.fillStyle=hc;rect(k[0],17,k[1],33);ctx.fill();if(v===1){ctx.strokeStyle=h2;ctx.lineWidth=Math.max(1.5,s0*0.5);path([[k[0]+0.9,0,17.9],[k[1]-0.9,0,17.9],[k[1]-0.9,0,32.1],[k[0]+0.9,0,32.1]],1);ctx.stroke()}}});
  ctx.fillStyle=hc;path(circ(47,25,6,0,Math.PI*2),1);ctx.fill();if(v===2){ctx.strokeStyle=h2;ctx.lineWidth=Math.max(1.5,s0*0.45);path(circ(47,25,5.2,0,Math.PI*2),1);ctx.stroke()}
  var la=cs(41,0,19),lb=cs(53,0,19),lc=cs(41,0,31),ld=cs(53,0,31);
  if(logo&&logo.complete&&logo.naturalWidth&&Math.min(la[2],lb[2],lc[2],ld[2])>8){var a=pj(la),b=pj(lb),c=pj(lc);ctx.save();ctx.globalAlpha=0.9;
   ctx.setTransform(dpr*(b[0]-a[0])/12,dpr*(b[1]-a[1])/12,dpr*(c[0]-a[0])/12,dpr*(c[1]-a[1])/12,dpr*a[0],dpr*a[1]);
   var iw=logo.naturalWidth,ih=logo.naturalHeight,sc=9/Math.max(iw,ih);ctx.drawImage(logo,6-iw*sc/2,6-ih*sc/2,iw*sc,ih*sc);ctx.restore();ctx.setTransform(dpr,0,0,dpr,0,0)}
  ctx.strokeStyle="rgba(255,255,255,0.92)";ctx.lineWidth=Math.max(1.1,s0*0.17);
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
  var gl=P(47,0,25),gr=ctx.createRadialGradient(gl[0],gl[1]-H*0.08,5,gl[0],gl[1],Wd*0.6);gr.addColorStop(0,"rgba(255,248,230,0.12)");gr.addColorStop(1,"rgba(255,248,230,0)");ctx.fillStyle=gr;rect(0,0,94,50);ctx.fill()}
 function stand(xb,xs){ctx.strokeStyle="#262e3d";ctx.lineCap="round";ctx.lineWidth=Math.max(2,P(xb,0,25)[2]*0.7);line([xb,0,25],[xb,11.2,25]);
  ctx.lineWidth=Math.max(1.5,P(xb,0,25)[2]*0.45);line([xb,11.2,25],[xs,11.6,25]);ctx.lineCap="butt"}
 function board(xs){ctx.fillStyle="rgba(205,220,240,0.16)";ctx.strokeStyle="rgba(235,240,248,0.85)";ctx.lineWidth=1.2;
  path([[xs,9.5,22],[xs,13,22],[xs,13,28],[xs,9.5,28]],1);ctx.fill();ctx.stroke();ctx.lineWidth=1;path([[xs,10.2,24],[xs,11.6,24],[xs,11.6,26],[xs,10.2,26]],1);ctx.stroke()}
 function rim(rx,half,shk,sw){var y=10+shk,s=P(rx,y,RZ)[2],cpx=FL?94-cam.px:cam.px,cpz=FL?50-cam.pz:cam.pz,ph=Math.atan2(cpz-RZ,cpx-rx);
  function net(front){for(var k=0;k<12;k++){var a=k/12*Math.PI*2,fr=Math.cos(a-ph)>0.1;if(fr!==front)continue;var w=sw*Math.sin(k*1.7);
   line([rx+0.75*Math.cos(a),y,RZ+0.75*Math.sin(a)],[rx+0.42*Math.cos(a)+w,y-1.5,RZ+0.42*Math.sin(a)])}}
  if(half!=="f"){ctx.strokeStyle="rgba(255,255,255,0.5)";ctx.lineWidth=Math.max(0.7,s*0.07);net(false);ctx.strokeStyle="#ff7a3d";ctx.lineWidth=Math.max(1.4,s*0.17);path(circ(rx,RZ,0.75,ph+Math.PI/2,ph+Math.PI*1.5,y));ctx.stroke()}
  if(half!=="b"){ctx.strokeStyle="rgba(255,255,255,0.68)";ctx.lineWidth=Math.max(0.7,s*0.07);net(true);path(circ(rx,RZ,0.42,0,Math.PI*2,y-1.5));ctx.stroke();
   ctx.strokeStyle="#ff8a4d";ctx.lineWidth=Math.max(1.4,s*0.17);path(circ(rx,RZ,0.75,ph-Math.PI/2,ph+Math.PI/2,y));ctx.stroke()}}
 function basket(isLeft){var f0=FL;FL=isLeft;stand(97.2,90);board(90);rim(RX,"a",0,0);FL=f0}
 function rp(){var x=B3.rx,z=B3.rz;return FL?V(-x,-z):V(x,z)}
 function hoff(left){var x=B3.rx,z=B3.rz,fx=B3.fx,fz=B3.fz,l=Math.hypot(fx,fz)||1;fx/=l;fz/=l;if(left){x=-x;z=-z;fx=-fx;fz=-fz}return{x:x*0.7-fx*0.45,z:z*0.7-fz*0.45}}
 /* zawodnik: buty, nogi w rozkroku (w biegu nożyce), krótkie spodenki, koszulka z numerem, ręce (w górze przy rzucie/bloku), głowa bez twarzy */
 function fig(q,jy,col,num,lab,al,mv,up,def){
  var c0=cs(q.x,0,q.z);if(c0[2]<NEAR+1)return;
  var K=1.25,f=pj(c0),s=f[2]*K,py=function(h,dx,dz){return P(q.x+(dx||0),jy+h*K,q.z+(dz||0))},skin="#6b4329",ink="rgba(8,10,15,0.85)",R=rp();
  ctx.globalAlpha=al;path(circ(q.x,q.z,1.15*K,0,Math.PI*2,0),1);ctx.fillStyle="rgba(0,0,0,"+(0.38-Math.min(0.22,jy*0.07))+")";ctx.fill();
  var d=mv&&mv.amp>0.05?mv.dir:V(1,0),sw=mv?mv.amp*Math.sin(mv.ph)*0.9*K:0,lw=Math.max(1.6,0.36*s);
  ctx.lineCap="round";
  [1,-1].forEach(function(k){var hp=py(2.55,R.x*0.26*k*K,R.z*0.26*k*K),ft=P(q.x+R.x*0.5*k*K+d.x*sw*k,jy+0.12,q.z+R.z*0.5*k*K+d.z*sw*k);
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
  var hr=0.5*hd[2]*K,hg=ctx.createRadialGradient(hd[0]-hr*0.35,hd[1]-hr*0.4,hr*0.1,hd[0],hd[1],hr);hg.addColorStop(0,"#a06a45");hg.addColorStop(1,"#4b2d1b");
  ctx.fillStyle=hg;ctx.strokeStyle=ink;ctx.lineWidth=1;ctx.beginPath();ctx.arc(hd[0],hd[1],hr,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#15110d";ctx.beginPath();ctx.arc(hd[0],hd[1],hr,Math.PI*1.06,Math.PI*1.94);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.arc(hd[0],hd[1],hr,0,Math.PI*2);ctx.stroke();ctx.lineCap="butt";
  if(lab)labs.push([lab,hd[0],hd[1]-hr-5,"#fff",al]);
  ctx.globalAlpha=1}
 function gait(fn,t){var a=fn(t-0.04),b=fn(t+0.04),v=len(sub(b,a))/0.08;return{amp:Math.min(1,v/11),ph:t*Math.PI*2*2.4,dir:nrm(sub(b,a))}}
 function labels(){var fs=Wd<380?10:11;ctx.font="800 "+fs+"px Figtree,system-ui,sans-serif";ctx.textAlign="center";ctx.textBaseline="alphabetic";ctx.lineWidth=3.2;ctx.strokeStyle="rgba(8,10,15,0.92)";
  labs.forEach(function(l){l.w=ctx.measureText(l[0]).width;l[2]=Math.max(fs+2,l[2])});labs.sort(function(a,c){return c[2]-a[2]});
  labs.forEach(function(l,k){for(var j=0;j<k;j++){var o=labs[j];if(Math.abs(o[1]-l[1])<(o.w+l.w)/2+4&&Math.abs(o[2]-l[2])<fs+2)l[2]=o[2]-fs-2}});
  labs.forEach(function(l){if(l[2]<fs+2){var o=labs.filter(function(x){return x!==l})[0];l[2]=fs+2;if(o&&Math.abs(o[1]-l[1])<(o.w+l.w)/2+4&&Math.abs(o[2]-l[2])<fs+2)l[1]+=(l[1]>o[1]?1:-1)*((o.w+l.w)/2+6-Math.abs(o[1]-l[1]))}});
  labs.forEach(function(l){ctx.globalAlpha=l[4];ctx.strokeText(l[0],l[1],l[2]);ctx.fillStyle=l[3];ctx.fillText(l[0],l[1],l[2])});ctx.globalAlpha=1;labs=[]}
 function ball(b,al){var c=cs(b[0],b[1],b[2]);if(c[2]<NEAR+0.5)return;var s=pj(c),r=Math.max(2.2,0.78*s[2]);ctx.globalAlpha=al;
  var sh=P(b[0],0,b[2]);ctx.fillStyle="rgba(0,0,0,"+Math.max(0.08,0.4-b[1]*0.025)+")";ctx.beginPath();ctx.ellipse(sh[0],sh[1],r*Math.max(0.5,1.1-b[1]*0.03),r*0.45,0,0,Math.PI*2);ctx.fill();
  var g=ctx.createRadialGradient(s[0]-r*0.35,s[1]-r*0.35,r*0.15,s[0],s[1],r);g.addColorStop(0,"#ffb15c");g.addColorStop(1,"#d9631a");ctx.fillStyle=g;ctx.beginPath();ctx.arc(s[0],s[1],r,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle="rgba(70,28,5,0.85)";ctx.lineWidth=Math.max(0.6,r*0.18);ctx.stroke();ctx.beginPath();ctx.moveTo(s[0]-r,s[1]);ctx.lineTo(s[0]+r,s[1]);ctx.moveTo(s[0],s[1]-r);ctx.lineTo(s[0],s[1]+r);ctx.stroke();ctx.globalAlpha=1}
 function trail(pl,a,b,col,lw,dash,al,ho){var pts=[];for(var k=0;k<=18;k++){var t=lerp(a,b,k/18);pts.push(ballAt(pl,t,ho))}ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.setLineDash(dash||[]);path(pts);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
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
 /* hala: tło, trybuny z kibicami (wstają po efektownych akcjach), tablice LED z prawdziwą nazwą hali */
 function standOk(b){return b==="R"?cam.px<96:(b==="L"?cam.px>-2:(b==="F"?cam.pz>-2:cam.pz<52))}
 function tiers(){ctx.fillStyle="#101622";[["R",[[99.5,0,-6],[99.5,0,56],[115,14,56],[115,14,-6]]],["L",[[-5.5,0,-6],[-5.5,0,56],[-21,14,56],[-21,14,-6]]],
   ["F",[[-8,0,-7.5],[102,0,-7.5],[102,14,-23],[-8,14,-23]]],["N",[[-8,0,57.5],[102,0,57.5],[102,14,73],[-8,14,73]]]].forEach(function(s){if(standOk(s[0])){path(s[1],1);ctx.fill()}})}
 function crowd(t,pl,react){var cols={},heads=[[],[],[],[],[]],fl=[],mk=pl?pl.ev.make:1e9,I=pl?pl.I:0,homeMine=D.side==="h";
  fans.forEach(function(f){if(!standOk(f.b))return;var u=t-mk-f.d,env=u<0?0:(u<0.22?u/0.22:(u<1.7?1:Math.max(0,1-(u-1.7)/0.5))),lvl=react?(f.a?(homeMine?0:I):(homeMine?I:I*0.06)):0;
   var ex=env*lvl,rise=ex*1.8+(f.j?0.35*Math.abs(Math.sin(u*9+f.ph))*ex:0),c=cs(f.x,f.y+rise,f.z);if(c[2]<NEAR+2)return;var s=pj(c);if(s[0]<-6||s[0]>Wd+6||s[1]<-6||s[1]>H+12)return;
   var w=Math.max(0.9,s[2]*0.95),h=Math.max(1.2,s[2]*(1.35+rise*0.3)),hh=Math.max(0.6,s[2]*0.32),L=cols[f.c]=cols[f.c]||[];L.push([s[0]-w/2,s[1]-h,w,h]);heads[f.k].push([s[0],s[1]-h-hh,hh]);
   if(ex>0.45&&f.j){var aw=Math.max(0.6,s[2]*0.22),ah=s[2]*(0.9+0.25*Math.sin(u*9+f.ph));L.push([s[0]-w/2-aw*0.2,s[1]-h-ah,aw,ah]);L.push([s[0]+w/2-aw*0.8,s[1]-h-ah,aw,ah])}
   if(lvl>0.8&&u>0&&u<1.3&&Math.random()<0.012)fl.push([s[0],s[1]-h-hh,hh])});
  for(var c in cols){ctx.fillStyle=c;ctx.beginPath();cols[c].forEach(function(r){ctx.rect(r[0],r[1],r[2],r[3])});ctx.fill()}
  ["#f0c8a0","#d4a077","#a8714a","#774a2f","#553420"].forEach(function(tc,k){ctx.fillStyle=tc;ctx.beginPath();heads[k].forEach(function(h){ctx.rect(h[0]-h[2],h[1]-h[2],2*h[2],2*h[2])});ctx.fill()});
  fl.forEach(function(h){var g=ctx.createRadialGradient(h[0],h[1],0,h[0],h[1],h[2]*7+3);g.addColorStop(0,"rgba(255,255,255,0.95)");g.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=g;ctx.fillRect(h[0]-h[2]*7-3,h[1]-h[2]*7-3,h[2]*14+6,h[2]*14+6)})}
 function led(pts){var C=pts.map(function(q){return cs(q[0],q[1],q[2])});if(C.some(function(c){return c[2]<NEAR+2}))return;var S=C.map(pj);
  ctx.fillStyle="#0a0e18";ctx.beginPath();S.forEach(function(s,k){if(k)ctx.lineTo(s[0],s[1]);else ctx.moveTo(s[0],s[1])});ctx.closePath();ctx.fill();ctx.strokeStyle=D.hc+"aa";ctx.lineWidth=1;ctx.stroke();
  var hL=Math.abs(S[3][1]-S[0][1]),hR=Math.abs(S[2][1]-S[1][1]),wd=S[1][0]-S[0][0];if(Math.min(hL,hR)<5||Math.abs(hL-hR)>0.35*Math.max(hL,hR)||Math.abs(wd)<40)return;
  var bh=(hL+hR)/2,fz=Math.max(5,Math.round(bh*0.58)),x0=Math.min(S[0][0],S[1][0])+4,x1=Math.max(S[0][0],S[1][0]),k=0;ctx.save();ctx.beginPath();S.forEach(function(s,i){if(i)ctx.lineTo(s[0],s[1]);else ctx.moveTo(s[0],s[1])});ctx.closePath();ctx.clip();
  ctx.font="900 "+fz+"px Figtree,system-ui,sans-serif";ctx.textBaseline="middle";ctx.textAlign="left";
  while(x0<x1&&k<40){var it=D.led[k%D.led.length],yy=lerp((S[0][1]+S[3][1])/2,(S[1][1]+S[2][1])/2,(x0-S[0][0])/(wd||1));ctx.fillStyle=it[1];ctx.fillText(it[0],x0,yy);x0+=ctx.measureText(it[0]).width+fz*1.2;k++}ctx.restore()}
 function arena(t,pl){var g=ctx.createRadialGradient(Wd*0.5,H*0.45,10,Wd*0.5,H*0.45,Wd*0.8);g.addColorStop(0,"#1a2335");g.addColorStop(1,"#080b11");ctx.fillStyle=g;ctx.fillRect(0,0,Wd,H);
  tiers();crowd(t,pl,mode==="play"&&!!pl)}
 function boards(){if(standOk("F"))led([[-2,2.8,-6.5],[96,2.8,-6.5],[96,0.2,-6.5],[-2,0.2,-6.5]]);if(standOk("R"))led([[99.5,2.8,-4],[99.5,2.8,54],[99.5,0.2,54],[99.5,0.2,-4]]);
  if(standOk("L"))led([[-5.5,2.8,54],[-5.5,2.8,-4],[-5.5,0.2,-4],[-5.5,0.2,54]]);if(standOk("N"))led([[96,2.8,56.5],[-2,2.8,56.5],[-2,0.2,56.5],[96,0.2,56.5]])}
 function draw(pl,t){if(!Wd)return;ctx.setTransform(dpr,0,0,dpr,0,0);FL=false;basis();arena(t,pl);court();boards();
  var left=pl?pl.left:false;if(!pl||left)basket(false);if(!pl||!left)basket(true);
  summary(sumA);
  if(!pl)return;
  FL=left;var ho=hoff(left);
  var fo=cl(t/0.25)*cl((pl.dur-t)/0.3),b=ballAt(pl,t,ho),mk=t>=pl.ev.make;
  if(t>pl.tP)trail(pl,pl.tP,Math.min(t,pl.tC),GOLD,2,[5,4],0.85*fo,ho);
  if(t>pl.tR)trail(pl,pl.tR,Math.min(t,pl.ev.make),"#ffffff",1.3,[],0.32*cl(1-(t-pl.ev.make)/1.0),ho);
  stand(97.2,90);board(90);
  var shk=pl.ev.dunk&&t>pl.ev.dunk?Math.sin((t-pl.ev.dunk)*42)*0.22*Math.exp(-(t-pl.ev.dunk)*5):0,sw=mk?0.35*Math.sin((t-pl.ev.make)*24)*Math.exp(-(t-pl.ev.make)*4):0;
  var sc=pl.SC.at(t),pa=pl.PA.at(t),jy=hop(pl.J,t),ds=defS(pl,t),dp=defP(pl,t),jd=hop(pl.JD,t),rz=cs(RX,10,RZ)[2],
   fS=function(tt){return defS(pl,tt)},fP=function(tt){return defP(pl,tt)},items=[
   {z:cs(pa.x,2,pa.z)[2],f:function(){fig(pa,0,D.c,D.j,(D.j?D.j+" ":"")+D.short,fo,gait(function(x){return pl.PA.at(x)},t),t>pl.tP-0.12&&t<pl.tP+0.12)}},
   {z:cs(sc.x,2,sc.z)[2],f:function(){fig(sc,jy,D.c,pl.p.j,(pl.p.j?pl.p.j+" ":"")+pl.p.n,fo,jy>0.05?null:gait(function(x){return pl.SC.at(x)},t),t>pl.tR-0.2&&t<pl.ev.make+0.05&&jy>0.05)}},
   {z:cs(ds.x,2,ds.z)[2],f:function(){fig(ds,jd,D.co,"","",fo*0.95,jd>0.05?null:gait(fS,t),jd>0.05,1)}},
   {z:cs(dp.x,2,dp.z)[2],f:function(){fig(dp,0,D.co,"","",fo*0.95,gait(fP,t),false,1)}},
   {z:rz+0.6,f:function(){rim(RX,"b",shk,sw)}},{z:rz-0.6,f:function(){rim(RX,"f",shk,sw)}},
   {z:cs(b[0],b[1],b[2])[2]-0.05,f:function(){ball(b,fo)}}];
  items.sort(function(x,y){return y.z-x.z}).forEach(function(it){it.f()});labels();
  if(mk){var k=(t-pl.ev.make)/0.9;if(k<1){var s=P(RX-1.2,11.8+k*2.6,RZ),fs=Math.round(Math.max(13,Math.min(34,s[2]*1.6)));ctx.globalAlpha=1-k*k;ctx.font="900 "+fs+"px Figtree,system-ui,sans-serif";ctx.textAlign="center";ctx.textBaseline="alphabetic";
   ctx.lineWidth=4;ctx.strokeStyle="#0b0d12";ctx.strokeText("+"+pl.p.p,s[0],s[1]);ctx.fillStyle=pl.p.p===3?GOLD:"#fff";ctx.fillText("+"+pl.p.p,s[0],s[1]);ctx.globalAlpha=1}}
  FL=false}
 /* — kamera, sterowanie, napisy — */
 function poseFor(pl,t){if(camMode==="side"){basis();var b=ballAt(pl,t,hoff(pl.left)),bx=pl.left?94-b[0]:b[0],bz=pl.left?50-b[2]:b[2];
   /* jak kamera telewizyjna: stoi na środku przy bocznej linii, na trybunie, i obraca się za piłką */
   var tx=pl.left?Math.max(9,Math.min(37,0.5*bx+0.5*25)):Math.max(57,Math.min(85,0.5*bx+0.5*69));
   return{px:47,py:TVH,pz:TVZ,tx:tx,ty:3.5,tz:21+(bz-25)*0.35,k:TVK,cy:0.5}}
  var q=pl.bp;return pl.left?{px:94-q.px,py:q.py,pz:50-q.pz,tx:94-q.tx,ty:q.ty,tz:50-q.tz,k:q.k,cy:q.cy}:q}
 var KEYS=["px","py","pz","tx","ty","tz","k","cy"];
 function camStep(dt){var g=goal,k=1-Math.exp(-dt*(mode==="sum"?2.4:3.2)),mv=0;KEYS.forEach(function(n){var d=g[n]-cam[n];cam[n]+=d*k;mv+=Math.abs(d)});return mv>0.05}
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
 function camLabel(){if(camBtn){camBtn.textContent=camMode==="side"?"🎥 Jak w TV":"🎥 Zza pleców";camBtn.setAttribute("aria-label","Kamera: "+(camMode==="side"?"jak w telewizji":"zza pleców podającego")+" (dotknij, żeby zmienić)")}}
 function kick(){if(mode==="test")return;if(!raf&&vis&&open){last=performance.now();raf=requestAnimationFrame(frame)}}
 function frame(ts){raf=0;var dt=Math.max(0,Math.min(0.05,(ts-last)/1000));last=Math.max(last,ts);var pl=null,t=0,moving=true;
  if(mode==="play"){pl=PL[queue[qi]];if(!paused){var was=pt;pt+=dt*SPD;if(was<0&&pt>=0)caption(pl);if(was<pl.ev.make&&pt>=pl.ev.make)showBug(pl.p,true);
    if(pt>=pl.dur){qi++;pt=0;if(qi>=queue.length){single=false;toSum();pl=null}else{var pv=pl;pl=PL[queue[qi]];caption(pl);showBug(pl.p,false);
     if(!single&&pv.left!==pl.left){pt=-0.9;capW.textContent="Przerwa: drużyny zmieniają kosze (jak w NBA)"}}}}
   t=Math.max(0,pt);if(pl)goal=pt<0?FULL:poseFor(pl,t);segsUpd()}
  if(mode==="sum"){sumA=Math.min(1,sumA+dt*1.6)}
  moving=camStep(dt);draw(pl,t);
  if((mode==="play"||moving||(mode==="sum"&&sumA<1))&&vis&&open&&!raf)raf=requestAnimationFrame(frame)}  /* bez kick(): kick zeruje zegar, a przy wolnych klatkach animacja stała */
 pb.addEventListener("click",function(){paused=!paused;setPause();kick()});
 skip.addEventListener("click",function(){toSum()});
 if(camBtn)camBtn.addEventListener("click",function(ev){ev.stopPropagation();camMode=camMode==="side"?"behind":"side";try{localStorage.setItem("mbcam",camMode)}catch(e){}camLabel();kick()});
 cv.addEventListener("click",function(ev){if(mode==="play"){paused=!paused;setPause();kick();return}
  if(mode!=="sum")return;var r=cv.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top,best=-1,bd=20;basis();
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
 camLabel();size();showBug(PL[0].p,false);bugQ.textContent=D.short+" · "+N+" "+D.aw;draw();if(open)go();
 box._sim={plan:PL,cam:cam,size:size,setCam:function(m){camMode=m;camLabel()},render:function(m,ix,t){
  if(m==="sum"){sumA=1;KEYS.forEach(function(n){cam[n]=SUMC[n]});draw(null,0);return}
  var pl=PL[ix];if(m==="full"){KEYS.forEach(function(n){cam[n]=FULL[n]})}else{var g=poseFor(pl,t);KEYS.forEach(function(n){cam[n]=g[n]})}
  var md=mode;mode="play";sumA=0;draw(pl,t);mode=md},stop:function(){mode="test";if(raf)cancelAnimationFrame(raf);raf=0}};
}
document.querySelectorAll(".asim").forEach(function(b){try{init(b)}catch(e){if(window.console)console.error(e)}});
})();
