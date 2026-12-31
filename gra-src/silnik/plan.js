/* Scenariusz akcji: przeniesione 1:1 z sim.js (wersja 2,5D), żeby obie animacje grały te same akcje.
   Zmiany w planowaniu rób w obu plikach. Układ: atak w prawo, x 0-94 wzdłuż boiska, z 0-50 w poprzek, stopy. */
var RX=88.75,RZ=25,RIM=[RX,10.2,RZ],GOLD="#fbbf24",SPD=1.25,NEAR=1.2,HO0={x:0.35,z:0.8};
function dtop(ud){return[RX+ud.x*0.85,11.2,RZ+ud.z*0.85]} /* wsad: piłka w dłoniach nad przednią częścią obręczy (dół piłki ok. 0,8 stopy nad obręczą) */
function V(x,z){return{x:x,z:z}}function add(a,b){return V(a.x+b.x,a.z+b.z)}function sub(a,b){return V(a.x-b.x,a.z-b.z)}
function mul(a,k){return V(a.x*k,a.z*k)}function len(a){return Math.hypot(a.x,a.z)}function nrm(a){var l=len(a);return l>1e-6?V(a.x/l,a.z/l):V(-1,0)}
function prp(a){return V(-a.z,a.x)}function rot(a,g){var c=Math.cos(g),s=Math.sin(g);return V(a.x*c-a.z*s,a.x*s+a.z*c)}
function lerp(a,b,t){return a+(b-a)*t}function cl(t){return t<0?0:(t>1?1:t)}function sm(t){t=cl(t);return t*t*(3-2*t)}
function inC(p){return V(Math.max(49,Math.min(92.6,p.x)),Math.max(1.6,Math.min(48.4,p.z)))}
function inD(p){return V(Math.max(46,Math.min(93.2,p.x)),Math.max(1,Math.min(49,p.z)))}
function W(ex,ey){return V(RX-ey,ex)}
function ease(e,u){return e==="l"?u:(e==="i"?u*u:(e==="o"?1-(1-u)*(1-u):(e==="r"?(u<0.3?u*u/0.6:u-0.15)/0.85:sm(u))))} /* r (29.12): rozpędzenie przez 30% czasu, potem stała prędkość (1,18 średniej; „i” dawało na końcu 2× średnią, czyli ponad 40 stóp/s) */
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
 if(f==="d"&&(m==="run"||m==="drive"||m==="cut"||m==="roll"))F=add(R,mul(u,6.8)); /* wsad z rozbiegu: wybicie ok. 7 stóp od obręczy, lot do kosza (29.12: z 5 stóp piłka szła w górę pod samym koszem) */
 /* strzelec: start, ruch przed podaniem (zwód / wybiegnięcie), miejsce złapania, ruch po złapaniu */
 if(m==="spot"){C=S;sS=inC(add(S,mul(nrm(add(mul(pp,sg),mul(u,-0.55))),8.5)));pre=inC(add(sS,mul(nrm(sub(R,sS)),3.8)))}
 else if(m==="pull"){C=inC(add(S,add(mul(u,6),mul(pp,3*sg))));sS=inC(add(C,mul(pp,6*sg)));pre=inC(add(sS,mul(nrm(sub(R,sS)),3)));post=[["d",S,0.42],["h",S,0.1]]}
 else if(m==="step"){C=inC(add(S,mul(u,1.0)));var C2=inC(sub(S,mul(u,1.6)));sS=inC(add(C,mul(pp,6*sg)));pre=inC(add(sS,mul(nrm(sub(R,sS)),3)));post=[["d",C2,0.3],["h",S,0.24]]} /* step-back: kozioł w stronę kosza, odskok 1,6 stopy do miejsca rzutu z ESPN */
 else if(m==="drive"||m==="float"){C=dS<14?inC(add(R,mul(u,21))):inC(add(S,mul(u,9)));sS=inC(add(C,add(mul(pp,6*sg),mul(u,2))));post=[["d",F,Math.max(0.42,len(sub(C,F))/20)]]}
 else if(m==="cut"){sS=inC(add(R,mul(rot(u,sg*1.25),17)));pre=inC(add(sS,mul(rot(nrm(sub(R,sS)),-sg*1.3),2.6)));C=inC(add(R,mul(nrm(sub(sS,R)),7.5)));post=[["h",F,Math.max(0.24,len(sub(C,F))/17)]]}
 else if(m==="roll"){sS=inC(add(R,add(mul(u,18),mul(pp,3*sg))));C=inC(add(R,mul(nrm(sub(sS,R)),8)));post=[["h",F,Math.max(0.27,len(sub(C,F))/17)]]} /* 29.12: kroki po złapaniu w tempie biegu (było do 28 stóp/s) */
 else if(m==="oop"){sS=inC(add(R,mul(rot(u,sg*1.0),18)));pre=inC(add(sS,mul(rot(nrm(sub(R,sS)),sg*1.4),2.5)));F=add(R,mul(nrm(sub(sS,R)),2.3));C=F}
 else if(m==="run"){sS=inC(add(S,mul(u,21)));C=(f==="j")?S:inC(add(F,mul(u,6.5)));if(C!==S)post=[["h",F,f==="d"?Math.max(0.3,len(sub(C,F))/15):0.24]]}
 else{C=S;sS=inC(add(S,add(mul(pp,3.5*sg),mul(u,-1))));pre=inC(add(S,mul(pp,-1.2*sg)));
  post=m==="turn"?[["h",S,0.32],["h",S,0.22]]:[["h",inC(add(S,mul(pp,0.8*sg))),0.18],["h",S,0.18]]} /* post / z obrotu (tyłem do kosza, potem obrót) / z odchylenia */
 /* podający: wjazd z obwodu (przy rzucie po podaniu pod sam kosz — drive and kick), potem podanie */
 var dO=len(sub(O,R)),aw=nrm(sub(O,R));
 var DP=kick?(dO<15?O:inC(add(R,mul(aw,8.5)))):(rimF?(dO<15?O:inC(add(R,mul(aw,13)))):(dO<15?inC(add(R,mul(aw,17))):O));
 if(len(sub(DP,C))<7){var e0=sub(DP,C);DP=inC(add(C,mul(len(e0)>0.3?nrm(e0):nrm(prp(u)),7.5)))}
 var awD=nrm(sub(DP,R)),sP=inC(add(R,mul(awD,Math.max(24,len(sub(DP,R))+4))));
 if(len(sub(sP,sS))<7){var e1=nrm(sub(sS,sP));sS=inC(add(sS,mul(len(e1)?e1:pp,7)));if(len(sub(sP,sS))<7)sS=inC(sub(sP,mul(pp,8*sg)))}
 if(pre&&len(sub(pre,DP))<4)pre=null;
 /* tempo (28.12): każda akcja ma własne (stałe przy każdym odtworzeniu) — wjazd 11–17 stóp/s, czasem zatrzymanie w połowie
    (hesitation); strzelec 11,5–16,5 stóp/s, tylko kontra i alley-oop na pełnej prędkości */
 var R_=rng(hsh("mb"+i+":"+(p.q||0)+":"+(p.c||"")+":"+p.x+":"+p.y));
 var vD=11+6*R_(),vR=(m==="run"||m==="oop")?16.5+1.5*R_():11.5+5*R_(),hesi=R_()<0.45,openK=R_(),sx=R_()<0.5?1:-1,burst=R_()<0.5;
 var pd=len(sub(DP,C)),pass=lob?Math.min(0.85,0.55+pd/100):Math.max(0.3,Math.min(0.62,0.2+pd/75));
 var fly=lob&&f==="d"?4.6:0,drive=Math.max(0.6,1.35*len(sub(sP,DP))/vD), /* 29.12: wjazd „io” ma szczyt 1,5× średniej, więc dłużej: najwyżej ok. 1,1× vD */dist=len(sub(sS,pre||C))+(pre?len(sub(pre,C)):0),run=Math.max(0.75,(dist-fly)/vR+(fly?0.38:0));
 var hz=hesi&&drive>0.75?0.16:0;
 var tC=Math.max(t0+drive+hz+pass,0.08+run),tP=tC-pass,tD=tP-drive-hz,tS=tC-run;
 /* otwarcie (28.12): nikt nie stoi w miejscu. Podający od pierwszej chwili sprawdza obrońcę: kozioł w bok i powrót na linię
    wjazdu albo zwód (krok w stronę kosza i cofnięcie); potem wjazd, czasem z zatrzymaniem w połowie */
 var dR=nrm(sub(R,sP)),sd_=prp(dR),oT=tD+0.25,PA;
 if(oT>0.35&&openK<0.5){PA=new Tr(inC(add(sP,mul(sd_,sx*Math.min(2.6,1.4+oT)))));PA.k[0].t=-0.25;PA.to(tD,sP,"io")}
 else if(oT>0.35){PA=new Tr(inC(add(sP,mul(sd_,sx*0.9))));PA.k[0].t=-0.25;PA.to(-0.25+oT*0.45,inC(add(sP,mul(dR,Math.min(1.8,0.8+oT*0.8)))),"io").to(tD,sP,"io")}
 else{PA=new Tr(sP);PA.k[0].t=-0.25;PA.to(tD,sP)}
 if(hz){var H=V(lerp(sP.x,DP.x,0.45),lerp(sP.z,DP.z,0.45));PA.to(tD+drive*0.45,H,"io").to(tD+drive*0.45+hz,H,"l").to(tP,DP,"io")}
 else PA.to(tP,DP,"io");
 var pE=inC(add(DP,mul(nrm(sub(DP,sP)),1.6))),lv=sub(R,C),ll=Math.max(0.1,len(lv)),pu=Math.max(0,Math.min(1,((pE.x-C.x)*lv.x+(pE.z-C.z)*lv.z)/(ll*ll))),pc=add(C,mul(lv,pu)),pdl=len(sub(pE,pc));
 if(pdl<4.5)pE=inC(add(pc,mul(pdl>0.05?nrm(sub(pE,pc)):prp(nrm(lv)),4.5))); /* po podaniu podający schodzi z drogi strzelca do kosza (29.12: obrońca biegnący za strzelcem wpadał na podającego) */
 PA.to(tP+0.6,pE,"o");
 /* strzelec od startu się ustawia: przesuwa się wzdłuż łuku w stronę przeciwną do późniejszego wybiegnięcia (żeby zmiana
    kierunku była ostra jak przy zwodzie), potem właściwe wybiegnięcie; ścięcia raz z przyspieszeniem, raz równym tempem */
 var first=pre||C,oS=tS+0.25,SC;
 if(oS>0.3&&m==="run"){SC=new Tr(inC(add(sS,mul(nrm(sub(sS,C)),Math.min(14,0.8*vR*oS)))));SC.k[0].t=-0.25;SC.to(tS,sS,"l")} /* kontra: biegnie od początku */
 else if(oS>0.3){var rr=prp(nrm(sub(R,sS))),fd=nrm(sub(first,sS)),dp_=rr.x*fd.x+rr.z*fd.z,ss=Math.abs(dp_)>0.2?(dp_>0?1:-1):sx;
  SC=new Tr(inC(add(sS,mul(rr,ss*Math.min(3.6,2.4*oS)))));SC.k[0].t=-0.25;SC.to(tS,sS,"io")}
 else{SC=new Tr(sS);SC.k[0].t=-0.25;SC.to(tS,sS)}
 var cutE=burst?"r":"io";
 if(fly){var Tk=add(C,mul(nrm(sub(pre||sS,C)),fly)); /* alley-oop wsadem: wybicie ok. 5 stóp przed obręczą, lot do niej 0,38 s, nie z pełnego sprintu */
  if(pre)SC.to(tS+(run-0.38)*len(sub(sS,pre))/Math.max(0.1,dist-fly),pre,"io");SC.to(tC-0.38,Tk,"l").to(tC,C,"o")}
 else if(pre){var t1=tS+run*len(sub(sS,pre))/Math.max(0.1,dist);SC.to(t1,pre,"io").to(tC,C,(m==="cut"||m==="oop")?(m==="oop"?"r":cutE):"io")}
 else SC.to(tC,C,m==="run"?"l":(m==="oop"?"r":(m==="cut"||m==="roll")?cutE:"io"));
 var J=[],JD=[],B=[],ev={},t=tC;
 B.push({a:-0.3,b:tP,k:"drib",w:"P"});
 var dkT=f==="d"&&lob?dtop(nrm(sub(C,R))):null,cp=lob?(dkT||[C.x,10.7,C.z]):{w:"S",t:tC};
 if(lob)J.push(f==="d"?{a:tC-0.38,b:tC+0.42,h:1}:{a:tC-0.3,b:tC+0.32,h:3.1}); /* wsad: wysokość 1 = skala, prawdziwą dobiera main.js do zasięgu zawodnika */
 B.push({a:tP,b:tC,k:"air",p:{w:"P",t:tP},q:cp,h:lob?15:4.8+pd*0.04,pass:1});
 post.forEach(function(s){var a=t,dv=s[0]==="d"&&f!=="d"&&(m==="drive"||m==="float")?20/(13+5*R_()):1;t+=s[2]*dv;SC.to(t,s[1],f==="d"&&!lob?"l":(s[0]==="d"?"io":"o"));B.push({a:a,b:t,k:s[0]==="d"?"drib":"hold",w:"S"})});
 var tm,rel,tR,ap=12;
 if(rimF){
  if(!lob){var lead=add(R,mul(nrm(sub(F,R)),f==="d"?1.3:2.1));if(p.fl.indexOf("r")>=0)lead=add(R,mul(rot(nrm(sub(F,R)),-sg*1.9),2.2));
   if(f==="d"){SC.to(t+0.4,lead,"l");J.push({a:t+0.02,b:t+0.82,h:1});B.push({a:t,b:t+0.4,k:"hold",w:"S"});t+=0.4} /* wsad: lot ~0,8 s jak w nagraniu (wybicie 0,38 s przed wsadem) */
   else{SC.to(t+0.26,lead,"o");J.push({a:t-0.02,b:t+0.54,h:2.4});B.push({a:t,b:t+0.24,k:"hold",w:"S"});t+=0.24}}
  else{B.push({a:tC,b:tC+0.04,k:"hold",w:"S"});if(f==="d")SC.to(tC+0.42,add(C,mul(nrm(sub(R,C)),0.7)),"o")}
  var up=SC.at(t);tR=t;
  if(f==="d"){if(!dkT)dkT=dtop(nrm(sub(up,R)));rel=dkT;var mid=[RX+(dkT[0]-RX)*0.33,10.55,RZ+(dkT[2]-RZ)*0.33]; /* wsad (29.12): piłka w dłoniach nad przednią częścią obręczy, potem w dół przez obręcz */
   B.push({a:t,b:t+0.06,k:"line",p:dkT,q:mid});B.push({a:t+0.06,b:t+0.15,k:"line",p:mid,q:[RX,9.6,RZ]});tm=t+0.15;ev.dunk=tm}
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
 var pl={p:p,i:i,left:left,cz:cz,PA:PA,SC:SC,J:J,JD:JD,B:B,ev:ev,tP:tP,tC:tC,tR:tR,tD:tD,tS:tS,O:DP,C:C,S:S,F:F,sP:sP,sS:sS,pre:pre,kick:kick,I:I,ap:ap,dur:tm+0.9,dkT:dkT,lob:lob};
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
function TK(pl,w){return w==="P"?pl.PA:(w==="S"?pl.SC:(w==="O"?pl.OB:(w==="X"?pl.XA:pl.SC)))} /* akcje nocy: O rywal z piłką, X trzeci zawodnik */
function hpos(pl,d,ho){if(Array.isArray(d))return d;var tr=TK(pl,d.w),q=tr.at(d.t),y=d.y!=null?d.y:4.9+(d.w==="S"?hop(pl.J,d.t):0);return[q.x+ho.x,y,q.z+ho.z]}
function ballAt(pl,t,ho){ho=ho||HO0;var B=pl.B,s=B[0];for(var i=0;i<B.length;i++){if(t>=B[i].a)s=B[i];else break}
 var u=cl((t-s.a)/(((s.bb||s.b)-s.a)||1));
 if(s.k==="path"){var x_=Math.max(0,(t-s.a)*120),i_=Math.min(s.pts.length-2,Math.floor(x_)),w_=Math.min(1,x_-i_),A_=s.pts[i_],B_=s.pts[i_+1];return[lerp(A_[0],B_[0],w_),lerp(A_[1],B_[1],w_),lerp(A_[2],B_[2],w_)]} /* gra: lot policzony z fizyki (gra.js) */
 if(s.k==="drib"||s.k==="hold"){var tr=TK(pl,s.w),q=tr.at(t),j=s.w==="S"?hop(pl.J,t):0;
  if(s.k==="hold")return[q.x+ho.x,4.9+j,q.z+ho.z];var ph=Math.abs(Math.sin(Math.PI*(t-s.a)/0.34));return[q.x+ho.x*1.4,0.45+3.4*ph,q.z+ho.z*1.4]}
 if(s.k==="air")return arc(hpos(pl,s.p,ho),hpos(pl,s.q,ho),s.h,u);
 if(s.k==="line"){var a=hpos(pl,s.p,ho),b=hpos(pl,s.q,ho);return[lerp(a[0],b[0],u),lerp(a[1],b[1],u),lerp(a[2],b[2],u)]}
 var tt=t-s.a,g=32,y0=s.p[1],t1=Math.sqrt(2*y0/g),y,b1=Math.sqrt(2*2.2/g)*2,b2=Math.sqrt(2*0.6/g)*2;
 if(tt<t1)y=y0-0.5*g*tt*tt;else if(tt<t1+b1){var w=tt-t1;y=Math.max(0,Math.sqrt(2*g*2.2)*w-0.5*g*w*w)}else if(tt<t1+b1+b2){var w2=tt-t1-b1;y=Math.max(0,Math.sqrt(2*g*0.6)*w2-0.5*g*w2*w2)}else y=0;
 var k=cl(tt/1.6);return[s.p[0]+s.dx*sm(k),y+0.38,s.p[2]+s.dz*sm(k)]}
/* obrońcy (umowni): przy wjeździe obrońca strzelca pomaga pod koszem, po podaniu wraca do swojego (spóźniony) */
function defS(pl,t){var R=V(RX,RZ),rim=pl.p.f==="d"||pl.p.f==="l",a=pl.SC.at(Math.max(-0.25,t-(rim?0.34:0.2))),cur=pl.SC.at(t),g=4.2,sd=(pl.i%2?1:-1)*(pl.left?-1:1);
 if(!rim&&t>pl.tC)g=lerp(4.2,2.7,sm((t-pl.tC)/Math.max(0.2,pl.tR-pl.tC)));
 var u=nrm(sub(R,a)),q=add(add(a,mul(u,g)),mul(prp(u),1.1*sd));
 if(pl.kick){var dv=pl.PA.at(t),hp=V(lerp(cur.x,dv.x,0.55)+1.5,lerp(cur.z,dv.z,0.55)),w=t<pl.tP?sm((t-(pl.tP-0.85))/0.6):1-sm((t-pl.tP)/Math.max(0.25,(pl.tR-pl.tP)*0.8));q=V(lerp(q.x,hp.x,0.85*w),lerp(q.z,hp.z,0.85*w))}
 var d=sub(q,cur);if(len(d)<2.6)q=add(cur,mul(len(d)>0.01?nrm(d):prp(nrm(sub(R,cur))),2.6));return inD(q)}
function defP(pl,t){var R=V(RX,RZ),a=pl.PA.at(Math.max(-0.25,t-0.14)),u=nrm(sub(R,a)),q=add(add(a,mul(u,3.4)),mul(prp(u),-1.0*(pl.i%2?1:-1)*(pl.left?-1:1)));
 if(t>pl.tP){var s=pl.SC.at(t),k=0.4*sm((t-pl.tP)/0.7);q=V(lerp(q.x,(a.x+s.x)/2,k),lerp(q.z,(a.z+s.z)/2,k))}
 var cur=pl.PA.at(t),d=sub(q,cur);if(len(d)<2.4)q=add(cur,mul(len(d)>0.01?nrm(d):V(1,0),2.4));
 var sc=pl.SC.at(t),f=sub(q,sc);if(len(f)<2.6)q=add(sc,mul(len(f)>0.01?nrm(f):V(0,1),2.6));
 var ds=defS(pl,t),e=sub(q,ds);if(len(e)<3)q=add(ds,mul(len(e)>0.01?nrm(e):V(0,1),3));return inD(q)}

export {dtop,RX,RZ,RIM,V,add,sub,mul,len,nrm,prp,rot,lerp,cl,sm,inC,inD,W,ease,Tr,hop,arc,qs,rng,hsh,plan,bpose,hpos,ballAt,defS,defP};
