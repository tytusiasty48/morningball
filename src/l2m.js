/* ⏱️ Ostatnie 2 minuty (22.12, koszulki i zbliżenia kamery 31.12): tablica trenera na całym boisku. W spoczynku koszulki stoją w miejscach rzutów;
   w odtwarzaniu kamera zbliża się do akcji, a koszulkę ma każdy jej uczestnik (rzut, asysta, blok, zbiórka, strata, przechwyt, faul).
   Dane (data-an, data-kit) liczy build.py wyłącznie z play-by-play ESPN: kto, miejsca rzutów, strat i fauli, wynik rzutu, kolejne wolne.
   Umowne: skąd poszło podanie, skąd nadbiega obrońca, lot i odbicie piłki, miejsce zbiórki (ESPN nie zapisuje ruchu). */
(function(){
var NS="http://www.w3.org/2000/svg",RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,X0=-60,Y0=-64,W=1060,R=608/1060;
function el(t,a,p){var n=document.createElementNS(NS,t);for(var k in a)n.setAttribute(k,a[k]);if(p)p.appendChild(n);return n}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function out(t){return 1-Math.pow(1-t,3)}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
document.querySelectorAll(".l2").forEach(function(B){
 var rows=[].slice.call(B.querySelectorAll(".l2r")),dots=[].slice.call(B.querySelectorAll(".l2p")),box=B.querySelector(".l2v"),court=B.querySelector(".l2b"),top=B.querySelector(".l2tp"),
  sbT=B.querySelector(".l2sb time"),sbS=B.querySelector(".l2sb span"),go=B.querySelector(".l2go"),cap=B.querySelector(".l2cap"),
  AN=JSON.parse(B.getAttribute("data-an")||"[]"),KIT=JSON.parse(B.getAttribute("data-kit")||"[]"),cur=null,tm=null,run=0,camr=0,playing=false,V=[X0,Y0,W],SC=.86;
 var cast=el("g",{"class":"l2fx"},top),fx=el("g",{"class":"l2fx"},top),rims=[].slice.call(court.querySelectorAll('circle[stroke="#f26b21"]'));
 function dot(k){return B.querySelector('.l2p[data-k="'+k+'"]')}
 function row(k){return B.querySelector('.l2r[data-k="'+k+'"]')}
 function prevScore(r){var i=rows.indexOf(r);return i>0?rows[i-1].getAttribute("data-s"):B.getAttribute("data-a")}
 function sel(k,pre){cur=k;var d=k===null?null:dot(k),r=k===null?null:row(k);B.classList.toggle("f",!!d&&!playing);
  rows.forEach(function(x){x.classList.toggle("on",x===r)});dots.forEach(function(x){x.classList.toggle("on",x===d)});
  sbT.textContent=r?r.getAttribute("data-c"):"2:00";sbS.textContent=r?(pre?prevScore(r):r.getAttribute("data-s")):B.getAttribute("data-a");
  cap.innerHTML=r?r.querySelector(".l2i").innerHTML+" "+r.querySelector(".l2t").innerHTML:""}
 function empty(g){while(g.firstChild)g.removeChild(g.firstChild)}
 function clear(){run++;clearTimeout(tm);tm=null;empty(fx);empty(cast);rims.forEach(function(c){c.removeAttribute("transform")})}
 /* kamera: parkiet to gotowy obraz przesuwany i skalowany przez kartę graficzną, koszulki i piłka mają własny kadr */
 function cam(v){V=v;var k=box.clientWidth/v[2];court.style.transform=v[2]===W?"":"translate("+(X0-v[0])*k+"px,"+(Y0-v[1])*k+"px) scale("+W/v[2]+")";top.setAttribute("viewBox",v[0]+" "+v[1]+" "+v[2]+" "+v[2]*R)}
 function glide(v,ms){var a=V,t0=null,c=++camr;if(RM){cam(v);return}(function f(ts){if(c!==camr)return;if(ts){if(t0===null)t0=ts;var t=ease(Math.min(1,(ts-t0)/ms));cam(t>=1?v:a.map(function(x,i){return x+(v[i]-x)*t}));if(t>=1)return}requestAnimationFrame(f)})()}
 function frame(P){var x=P.map(function(p){return p[0]}),z=P.map(function(p){return p[1]}),x1=Math.min.apply(0,x)-75,x2=Math.max.apply(0,x)+75,z1=Math.min.apply(0,z)-85,z2=Math.max.apply(0,z)+70,
  w=clamp(Math.max(x2-x1,(z2-z1)/R,470),0,W);SC=.86*clamp(w/600,1,1.35);return[clamp((x1+x2-w)/2,X0,X0+W-w),clamp((z1+z2-w*R)/2,Y0,Y0+(W-w)*R),w]}
 function wide(){glide([X0,Y0,W],420)}
 /* koszulka uczestnika akcji; SC: przy szerokim kadrze większa, żeby nazwisko było czytelne */
 function fig(p,x,z,ring,now){var g=window.MBJ(cast,p,KIT[p[2]],SC,ring);g.at(x,z);if(!now){g.style.opacity=0;requestAnimationFrame(function(){g.style.opacity=1})}return g}
 function leave(g){g.style.opacity=0;setTimeout(function(){g.remove()},260)}
 function slide(g,x,z,ms,my,f){var a=g.x,b=g.y;anim(ms,function(t){var e=out(t);g.at(a+(x-a)*e,b+(z-b)*e)},f||function(){},my)}
 /* piłka: cień na parkiecie + piłka ze szwami, wysokość = przesunięcie w górę */
 function ball(){var g=el("g",{},fx),sh=el("ellipse",{rx:13,ry:6,fill:"#000",opacity:.35},g),b=el("g",{},g);
  el("circle",{r:14,fill:"#f28a2e",stroke:"#6b3109","stroke-width":2.4},b);el("path",{d:"M-14,0H14M0,-14V14",stroke:"#6b3109","stroke-width":1.8},b);
  el("path",{d:"M-9,-10.5Q0,0 -9,10.5M9,-10.5Q0,0 9,10.5",fill:"none",stroke:"#6b3109","stroke-width":1.8},b);
  g.put=function(x,z,h,rot,sc){g.X=x;g.Z=z;sh.setAttribute("cx",x);sh.setAttribute("cy",z);sh.setAttribute("opacity",Math.max(.08,.35-h/500));
   b.setAttribute("transform","translate("+x+","+(z-h)+") rotate("+rot+") scale("+(sc||1)*(1+h/420)+")")};return g}
 function anim(ms,f,done,my){var t0=null;function fr(ts){if(my!==run)return;if(t0===null)t0=ts;var t=Math.min(1,(ts-t0)/ms);f(t);if(t<1)requestAnimationFrame(fr);else done()}requestAnimationFrame(fr)}
 function wait(ms,f,my){tm=setTimeout(function(){if(my===run)f()},ms)}
 function ring(x,z,c,r1,ms){var r=el("circle",{cx:x,cy:z,r:8,fill:"none",stroke:c,"stroke-width":5},fx),t0=performance.now();
  (function f(){var t=Math.min(1,(performance.now()-t0)/(ms||600));r.setAttribute("r",8+(r1||46)*t);r.setAttribute("opacity",1-t);if(t<1)requestAnimationFrame(f);else r.remove()})()}
 function pop(x,z,txt,c,ms,size){var t=el("text",{x:clamp(x,V[0]+70,V[0]+V[2]-70),y:z,"text-anchor":"middle","dominant-baseline":"central","class":"l2pop",fill:c||"#fff","font-size":size||40},fx);t.textContent=txt;
  var t0=performance.now();(function f(){var u=Math.min(1,(performance.now()-t0)/(ms||900));t.setAttribute("y",z-26*u);t.setAttribute("opacity",u<.75?1:1-(u-.75)/.25);if(u<1)requestAnimationFrame(f);else t.remove()})()}
 function shake(rx,my){var rim=null;rims.forEach(function(c){if(Math.abs(+c.getAttribute("cx")-rx)<5)rim=c});if(!rim)return;
  anim(260,function(t){rim.setAttribute("transform","translate("+(Math.sin(t*40)*4*(1-t))+",0)")},function(){rim.removeAttribute("transform")},my)}
 /* pudło: odbicie od obręczy do zbierającego albo w bok i zanik */
 function miss(g,rx,k,reb,done,my){var a=((k*137)%360)*Math.PI/180,dx=(rx>470?-1:1)*(70+50*Math.abs(Math.cos(a))),dz=(Math.sin(a)>0?1:-1)*(60+45*Math.abs(Math.sin(a)));
  if(reb){var q=fig(reb,rx+dx*1.9,250+dz*1.25);slide(q,rx+dx,250+dz,380,my)}
  anim(420,function(t){g.put(rx+(dx+(reb?24:0))*t,250+(dz-(reb?20:0))*t,46*Math.sin(Math.PI*t)+8*(1-t),t*300,1);if(!reb)g.setAttribute("opacity",1-t*.85)},function(){if(!reb){g.remove();done()}else wait(520,done,my)},my)}
 function made(g,s,done,my){anim(170,function(t){g.put(s.rx,250,4*(1-t),0,1-.5*t);g.setAttribute("opacity",1-t)},function(){g.remove();
   ring(s.rx,250,s.c,46,650);if(s.v)pop(s.rx+(s.rx>470?-80:80),175,"+"+s.v,"#fff",1000,48);if(s.a1)pop(s.rx+(s.rx>470?-80:80),330,"AND ONE","#ffd84d",1100,30);wait(420,done,my)},my)}
 function shot(k,s,done,my){var P=s.pl||{},dx=s.rx-s.x,dz=250-s.z,d=Math.sqrt(dx*dx+dz*dz),sg=s.rx>470?1:-1,ux=d>16?dx/d:sg,uz=d>16?dz/d:0,r=Math.max(d,84);
  /* spod kosza koszulka stoi krok dalej, żeby nie zasłaniała obręczy */
  var S=[s.rx-ux*r,250-uz*r],A=null,side=S[1]>250?-1:1;
  if(P.a){var c=[1,-1].map(function(q){var a=Math.atan2(-uz,-ux)+q*1.05;return[clamp(S[0]+Math.cos(a)*175,40,900),clamp(S[1]+Math.sin(a)*175,50,450)]});
   A=c.sort(function(p,q){return Math.hypot(q[0]-S[0],q[1]-S[1])-Math.hypot(p[0]-S[0],p[1]-S[1])})[0]}
  glide(frame([S,[s.rx,190],[s.rx,P.r?345:300]].concat(A?[A]:[],P.r?[[s.rx-(s.rx>470?1:-1)*120,160]]:[])),380);
  var far=s.rim||d<84,p=P.s?fig(P.s,s.cont?s.x:S[0]-(far?ux*70:0),s.cont?s.z:S[1]-(far?uz*70:0),0,s.cont):null,b,g=ball(),wb=80;
  function carry(){if(p)g.put(p.x+26,p.y-26,0,0)}
  if(A){fig(P.a,A[0],A[1]);g.put(A[0]+26,A[1]-26,0,0)}else carry();
  if(P.b){b=fig(P.b,clamp(S[0]+ux*wb-uz*150,40,900),clamp(S[1]+uz*wb+ux*sg*side*150,50,450),"#fbbf24")}
  wait(A?520:420,function(){if(A){var x0=g.X,z0=g.Z;if(p&&far)slide(p,S[0],S[1],420,my);
    anim(360,function(t){g.put(x0+(S[0]+22-x0)*t,z0+(S[1]-22-z0)*t,26*Math.sin(Math.PI*t),t*300)},function(){wait(130,fire,my)},my)}
   else if(p&&far){var a=p.x,q=p.y;anim(380,function(t){var e=ease(t);p.at(a+(S[0]-a)*e,q+(S[1]-q)*e);g.put(p.x+26,p.y-14,16*Math.abs(Math.sin(t*9)),t*300)},fire,my)}else fire()},my);
  function fire(){var x=S[0]+(p?20:0),z=S[1]-(p?22:0),ex=s.rx-x,ez=250-z,H=(far?48:80)+r*.3;
   if(s.blk){if(b)slide(b,S[0]+ux*wb,S[1]+uz*wb,300,my);var u1=clamp(wb/r,.3,.62);
    anim(360,function(t){var u=t*u1;g.put(x+ex*u,z+ez*u,4*H*u*(1-u)+10*t,t*400)},function(){var bx=x+ex*u1,bz=z+ez*u1,h0=4*H*u1*(1-u1)+10,q=null,tx=S[0]-uz*100-ux*30,tz=clamp(S[1]+ux*100*side*sg-uz*30,50,450);
      ring(bx,bz-h0*.6,"#fbbf24",52,520);pop(S[0]+ux*wb/2,Math.min(S[1],S[1]+uz*wb)-82,"BLOK","#fbbf24",1100,46);
      if(P.r&&!(P.s&&P.r[1]===P.s[1]&&P.r[2]===P.s[2])){if(b&&P.b&&P.r[1]===P.b[1]&&P.r[2]===P.b[2])q=b;else q=fig(P.r,tx-uz*70,tz+ux*60*side)}
      var bk=P.r&&!q?p:null;if(q&&q!==b)slide(q,tx,tz,460,my);var ox=q===b?b.x+24:(bk?p.x-28:tx+22),oz=q===b?b.y-20:(bk?p.y-24:tz-20);
      anim(480,function(t){g.put(bx+(ox-bx)*t,bz+(oz-bz)*t,h0*(1-t)*Math.abs(Math.cos(t*5)),400+t*300);if(!q&&!bk)g.setAttribute("opacity",1-t*.8)},function(){if(!q&&!bk)g.remove();wait(480,done,my)},my)},my);return}
   anim(Math.min(1100,(far?430:560)+r*.9),function(t){g.put(x+ex*t,z+ez*t,4*H*t*(1-t)+(t>.9?10*(t-.9)*10:0),t*720)},function(){if(s.m){shake(s.rx,my);made(g,s,done,my)}else miss(g,s.rx,k,P.r,done,my)},my)}}
 function whistle(x,z){ring(x,z,"#ffd84d",60,700);pop(x,z-84,"🛑",null,900,42)}
 function ft(k,s,done,my){var P=s.pl||{},f=s.fp,sg=s.rx>470?1:-1,p=null,q=null,i=0,near=[[s.fx,250],[s.rx,250],[s.fx-sg*60,330]];
  function line(){glide(frame([[s.fx,190],[s.fx,300],[s.rx,250]]),360);if(p)slide(p,s.fx,250,360,my);if(q)leave(q);wait(420,one,my)}
  function one(){if(i>=s.seq.length){done();return}var m=s.seq[i++],g=ball(),x=s.fx+22,z=226,dx=s.rx-x,dz=250-z;
   anim(620,function(t){g.put(x+dx*t,z+dz*t,4*95*t*(1-t),t*540)},function(){var ss={rx:s.rx,c:s.c,v:0};if(m){ring(s.rx,250,s.c,46,600);pop(s.rx-sg*80,175,"+1","#fff",800,42);made(g,ss,function(){wait(60,one,my)},my)}
     else miss(g,s.rx,k+i,i>=s.seq.length?P.r:null,function(){wait(120,one,my)},my)},my)}
  if(s.fl){var x=s.fl[0],z=s.fl[1],x2=clamp(x+sg*(x+sg*96>900||x+sg*96<40?-96:96),40,900);glide(frame([[x,z],[x2,z]]),360);if(P.s)p=fig(P.s,x,z);if(f)q=fig(f,x2,z);wait(400,function(){whistle(q?(x+x2)/2:x,z);wait(850,line,my)},my)}
  else{if(P.s)p=fig(P.s,s.fx,250);if(f){glide(frame(near),360);q=fig(f,s.fx-sg*60,340);wait(380,function(){whistle(s.fx-sg*60,340);wait(800,line,my)},my)}else line()}}
 function tov(k,s,done,my){var P=s.pl||{};if(!s.xy){wait(900,done,my);return}var x=s.xy[0],z=s.xy[1],sg=s.rx>470?1:-1,L=P.l?fig(P.l,x,z):null,tx=clamp(x+sg*(x+sg*82>900||x+sg*82<40?-82:82),40,900),tz=clamp(z-16,50,450),T=P.t?fig(P.t,tx+sg*70,clamp(z+(z>250?-150:150),50,450),"#fbbf24"):null,g=ball();
  glide(frame([[x,z],[tx,tz]]),380);g.put(x+26,z-26,0,0);
  wait(420,function(){if(!T){ring(x,z,s.c,56,700);pop(x,z-84,"STRATA","#ffd84d",1000,40);anim(600,function(t){g.put(x+26-sg*120*t,z-26+50*t,18*Math.abs(Math.cos(t*7)),t*400);g.setAttribute("opacity",1-t)},function(){g.remove();wait(420,done,my)},my);return}
   slide(T,tx,tz,320,my,function(){ring((x+tx)/2,(z+tz)/2,"#fbbf24",56,600);pop((x+tx)/2,Math.min(z,tz)-84,"PRZECHWYT","#fbbf24",1100,40);var a=g.X,b=g.Z;
    anim(260,function(t){g.put(a+(tx+26-a)*t,b+(tz-26-b)*t,16*Math.sin(Math.PI*t),t*200)},function(){if(!s.go){wait(700,done,my);return}wait(420,run2,my)},my)})},my);
  function run2(){var gx=s.go[0],gz=s.go[1],x0=T.x,z0=T.y,dx=gx-x0,dz=gz-z0,d=Math.hypot(dx,dz),trail=el("path",{fill:"none",stroke:s.c,"stroke-width":6,"stroke-dasharray":"14 12","stroke-linecap":"round",opacity:.9},cast),f=[g.X-x0,g.Z-z0];cast.insertBefore(trail,cast.firstChild);
   glide([X0,Y0,W],500);if(L)leave(L);
   anim(Math.min(1500,420+d*1.1),function(t){var e=ease(t),x=x0+dx*e,z=z0+dz*e;trail.setAttribute("d","M"+x0+","+z0+"L"+x+","+z);if(s.same)T.at(x,z);g.put(x+f[0],z+f[1],26*Math.abs(Math.sin(t*Math.PI*7)),t*900)},done,my)}}
 function foul(k,s,done,my){var P=s.pl||{},x=s.xy[0],z=s.xy[1];glide(frame([[x,z]]),360);if(P.f)fig(P.f,x,z);wait(380,function(){whistle(x,z);wait(950,done,my)},my)}
 function banner(txt){var t=el("text",{x:V[0]+V[2]/2,y:V[1]+V[2]*R/2,"text-anchor":"middle","dominant-baseline":"central","class":"l2ban","font-size":46*Math.max(.6,V[2]/W)},fx);t.textContent=txt;setTimeout(function(){t.remove()},780)}
 function play(k,done){var s=AN[k]||{},my=run,fin=function(){if(my!==run)return;var r=row(k);if(r&&cur===String(k))sbS.textContent=r.getAttribute("data-s");done()};
  empty(cast);empty(fx);SC=.86;
  if(RM){wait(s.t==="to"||s.t==="rev"?700:1200,fin,my);return}
  var sc=s.t==="fg"&&s.x!==undefined||s.t==="ft"||(s.t==="tov"||s.t==="foul")&&s.xy;B.classList.toggle("scn",!!sc||playing);
  if(!sc)wide();
  if(s.t==="fg"&&s.x!==undefined)shot(k,s,fin,my);else if(s.t==="ft")ft(k,s,fin,my);else if(s.t==="tov"&&s.xy)tov(k,s,fin,my);else if(s.t==="foul"&&s.xy)foul(k,s,fin,my);
  else if(s.t==="to"){banner("⏸️ czas");wait(800,fin,my)}else if(s.t==="rev"){banner("🎥 wideo");wait(800,fin,my)}else wait(1000,fin,my)}
 function stop(){clear();playing=false;B.classList.remove("scn");go.textContent="▶ Odtwórz końcówkę";if(V[2]!==W)wide()}
 function one(k){var same=cur===k;stop();if(same){sel(null);return}sel(k,true);
  var r=box.getBoundingClientRect();if(r.top<44||r.bottom>innerHeight+60)box.scrollIntoView({behavior:RM?"auto":"smooth",block:"center"});
  play(+k,function(){var my=run;wait(900,function(){clear();B.classList.remove("scn");wide()},my)})}
 rows.forEach(function(r){if(!r.classList.contains("l2e"))r.addEventListener("click",function(){one(r.getAttribute("data-k"))})});
 dots.forEach(function(d){d.addEventListener("click",function(){one(d.getAttribute("data-k"))})});
 go.addEventListener("click",function(){if(playing){stop();sel(null);return}clear();playing=true;go.textContent="■ Zatrzymaj";var i=0,my=run;
  (function step(){if(my!==run)return;if(i>=rows.length){clear();playing=false;B.classList.remove("scn");wide();go.textContent="↻ Jeszcze raz";return}
   var r=rows[i++],k=r.getAttribute("data-k");sel(k,true);if(k==="-1"){sbS.textContent=r.getAttribute("data-s");wait(500,step,my);return}
   play(+k,function(){var nx=rows[i],c=nx&&AN[+nx.getAttribute("data-k")]&&AN[+nx.getAttribute("data-k")].cont;wait(c?0:300,step,my)})})()});
});
})();
