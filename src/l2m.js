/* ⏱️ Ostatnie 2 minuty (22.12): tablica trenera na całym boisku — zaznaczanie akcji, odtwarzanie po kolei i animacje.
   Dane animacji (data-an) liczy build.py wyłącznie z play-by-play ESPN: miejsca rzutów, strat i fauli, wynik rzutu,
   kolejne rzuty wolne. Lot piłki, odbicie po pudle i kozioł po przechwycie to ilustracja (ESPN nie zapisuje ruchu piłki). */
(function(){
var NS="http://www.w3.org/2000/svg",RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function el(t,a,p){var n=document.createElementNS(NS,t);for(var k in a)n.setAttribute(k,a[k]);if(p)p.appendChild(n);return n}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
document.querySelectorAll(".l2").forEach(function(B){
 var rows=[].slice.call(B.querySelectorAll(".l2r")),dots=[].slice.call(B.querySelectorAll(".l2p")),svg=B.querySelector(".l2b svg"),
  sbT=B.querySelector(".l2sb time"),sbS=B.querySelector(".l2sb span"),go=B.querySelector(".l2go"),cap=B.querySelector(".l2cap"),
  AN={},cur=null,tm=null,raf=null,run=0,playing=false;
 try{(JSON.parse(B.getAttribute("data-an")||"[]")).forEach(function(s,k){AN[k]=s})}catch(e){}
 var fx=el("g",{"class":"l2fx"},svg),rims=[].slice.call(svg.querySelectorAll('circle[stroke="#f26b21"]'));
 function dot(k){return B.querySelector('.l2p[data-k="'+k+'"]')}
 function row(k){return B.querySelector('.l2r[data-k="'+k+'"]')}
 function prevScore(r){var i=rows.indexOf(r);return i>0?rows[i-1].getAttribute("data-s"):B.getAttribute("data-a")}
 function sel(k,pre){cur=k;var d=k===null?null:dot(k),r=k===null?null:row(k);B.classList.toggle("f",!!d&&!playing);
  rows.forEach(function(x){x.classList.toggle("on",x===r)});dots.forEach(function(x){x.classList.toggle("on",x===d)});
  sbT.textContent=r?r.getAttribute("data-c"):"2:00";sbS.textContent=r?(pre?prevScore(r):r.getAttribute("data-s")):B.getAttribute("data-a");
  cap.innerHTML=r?r.querySelector(".l2i").innerHTML+" "+r.querySelector(".l2t").innerHTML:""}
 function clear(){run++;clearTimeout(tm);cancelAnimationFrame(raf);tm=null;while(fx.firstChild)fx.removeChild(fx.firstChild);rims.forEach(function(c){c.removeAttribute("transform")})}
 /* piłka: cień na parkiecie + piłka ze szwami, wysokość = przesunięcie w górę */
 function ball(){var g=el("g",{},fx),sh=el("ellipse",{rx:13,ry:6,fill:"#000",opacity:.35},g),b=el("g",{},g);
  el("circle",{r:14,fill:"#f28a2e",stroke:"#6b3109","stroke-width":2.4},b);el("path",{d:"M-14,0H14M0,-14V14",stroke:"#6b3109","stroke-width":1.8},b);
  el("path",{d:"M-9,-10.5Q0,0 -9,10.5M9,-10.5Q0,0 9,10.5",fill:"none",stroke:"#6b3109","stroke-width":1.8},b);
  g.setAttribute("visibility","hidden");g.put=function(x,z,h,rot,sc){g.removeAttribute("visibility");sh.setAttribute("cx",x);sh.setAttribute("cy",z);sh.setAttribute("opacity",Math.max(.08,.35-h/500));
   b.setAttribute("transform","translate("+x+","+(z-h)+") rotate("+rot+") scale("+(sc||1)*(1+h/420)+")")};return g}
 function anim(ms,f,done,my){var t0=null;function fr(ts){if(my!==run)return;if(t0===null)t0=ts;var t=Math.min(1,(ts-t0)/ms);f(t);if(t<1)raf=requestAnimationFrame(fr);else done()}raf=requestAnimationFrame(fr)}
 function ring(x,z,c,r1,ms){var r=el("circle",{cx:x,cy:z,r:8,fill:"none",stroke:c,"stroke-width":5},fx),t0=performance.now();
  (function f(){var t=Math.min(1,(performance.now()-t0)/(ms||600));r.setAttribute("r",8+(r1||46)*t);r.setAttribute("opacity",1-t);if(t<1)requestAnimationFrame(f);else r.remove()})()}
 function pop(x,z,txt,c,ms,size){var t=el("text",{x:x,y:z,"text-anchor":"middle","dominant-baseline":"central","class":"l2pop",fill:c||"#fff","font-size":size||40},fx);t.textContent=txt;
  var t0=performance.now();(function f(){var u=Math.min(1,(performance.now()-t0)/(ms||900));t.setAttribute("y",z-34*u);t.setAttribute("opacity",u<.7?1:1-(u-.7)/.3);if(u<1)requestAnimationFrame(f);else t.remove()})()}
 function shake(rx,my){var rim=null;rims.forEach(function(c){if(Math.abs(+c.getAttribute("cx")-rx)<5)rim=c});if(!rim)return;
  anim(260,function(t){rim.setAttribute("transform","translate("+(Math.sin(t*40)*4*(1-t))+",0)")},function(){rim.removeAttribute("transform")},my)}
 function miss(g,rx,k,done,my){/* odbicie od obręczy w bok i zanik */
  var a=((k*137)%360)*Math.PI/180,dx=Math.cos(a)*70*(rx>470?-1:1),dz=Math.sin(a)*70;dx=rx>470?-Math.abs(dx):Math.abs(dx);
  anim(380,function(t){g.put(rx+dx*t,250+dz*t,30*Math.sin(Math.PI*t)+8*(1-t),t*300,1);g.setAttribute("opacity",1-t*.85)},function(){g.remove();done()},my)}
 function made(g,s,done,my){anim(170,function(t){g.put(s.rx,250,4*(1-t),0,1-.5*t);g.setAttribute("opacity",1-t)},function(){g.remove();
   ring(s.rx,250,s.c,46,650);if(s.v)pop(s.rx+(s.rx>470?-70:70),210,"+"+s.v,s.c,900,42);if(s.a1)pop(s.rx+(s.rx>470?-70:70),300,"AND ONE",s.c,1100,30);done()},my)}
 function shot(k,s,done,my){var g=ball(),dx=s.rx-s.x,dz=250-s.z,dist=Math.sqrt(dx*dx+dz*dz);
  if(s.blk){var H=60+dist*.3;anim(420,function(t){var u=t*.38;g.put(s.x+dx*u,s.z+dz*u,4*H*u*(1-u),t*500)},function(){var bx=s.x+dx*.38,bz=s.z+dz*.38;
    pop(bx,bz-80,"✋",null,800,52);anim(330,function(t){g.put(bx-dx*.18*t,bz-dz*.18*t,4*H*.38*.62*(1-t),500+t*200)},function(){g.remove();done()},my)},my);return}
  if(s.rim||dist<60){/* wjazd pod kosz: krótki dolot, piłka w górę i do obręczy */
   anim(460,function(t){var e=ease(t);g.put(s.x+dx*e,s.z+dz*e,52*Math.sin(Math.PI*Math.min(1,t*1.15))*(t<.87?1:.4)+(t>.87?6:0),t*400)},
    function(){if(s.m){shake(s.rx,my);made(g,s,done,my)}else miss(g,s.rx,k,done,my)},my);return}
  var H=70+dist*.34,ms=Math.min(1100,560+dist*.9);
  anim(ms,function(t){g.put(s.x+dx*t,s.z+dz*t,4*H*t*(1-t)+(t>.9?10*(t-.9)*10:0),t*720)},function(){if(s.m)made(g,s,done,my);else miss(g,s.rx,k,done,my)},my)}
 function ft(k,s,done,my){var i=0;function one(){if(my!==run)return;if(i>=s.seq.length){done();return}var m=s.seq[i++],g=ball(),dx=s.rx-s.fx;
   anim(620,function(t){g.put(s.fx+dx*t,250,4*95*t*(1-t),t*540)},function(){var ss={rx:s.rx,c:s.c,v:0};
    if(m)made(g,ss,function(){tm=setTimeout(one,260)},my);else miss(g,s.rx,k+i,function(){tm=setTimeout(one,260)},my)},my)}
  if(s.fl){whistle(s.fl,"#ffd84d");tm=setTimeout(one,750)}else one()}
 function whistle(p,c){ring(p[0],p[1],c,40,700);pop(p[0],p[1]-30,"🛑",null,900,40)}
 function tov(k,s,done,my){if(!s.xy){tm=setTimeout(done,900);return}ring(s.xy[0],s.xy[1],s.c,50,700);pop(s.xy[0],s.xy[1]-34,"🔄",null,900,40);
  if(!s.go){tm=setTimeout(done,1000);return}
  var g=ball(),x0=s.xy[0],z0=s.xy[1],dx=s.go[0]-x0,dz=s.go[1]-z0,dist=Math.sqrt(dx*dx+dz*dz),trail=el("path",{d:"M"+x0+","+z0,fill:"none",stroke:s.c,"stroke-width":5,"stroke-dasharray":"12 12",opacity:.85},fx);
  tm=setTimeout(function(){if(my!==run)return;var pts=[];anim(Math.min(1500,380+dist*1.1),function(t){var e=ease(t),x=x0+dx*e,z=z0+dz*e;pts.push(x.toFixed(1)+","+z.toFixed(1));
    trail.setAttribute("d","M"+x0+","+z0+" L"+pts.join(" L"));g.put(x,z,26*Math.abs(Math.sin(t*Math.PI*7)),t*900)},function(){g.remove();
    var t0=performance.now();(function f(){var u=Math.min(1,(performance.now()-t0)/900);trail.setAttribute("opacity",.85*(1-u));if(u<1)requestAnimationFrame(f);else trail.remove()})();done()},my)},420)}
 function banner(txt){var t=el("text",{x:470,y:250,"text-anchor":"middle","dominant-baseline":"central","class":"l2ban"},fx);t.textContent=txt;setTimeout(function(){t.remove()},780)}
 function play(k,done){var s=AN[k]||{},my=run,fin=function(){if(my!==run)return;var d=dot(k);if(d)d.classList.remove("hid");var r=row(k);if(r&&cur===String(k))sbS.textContent=r.getAttribute("data-s");done()};
  if(RM){var d0=dot(k);if(d0)d0.classList.remove("hid");tm=setTimeout(fin,s.t==="to"||s.t==="rev"?600:900);return}
  if(s.t==="fg"&&s.x!==undefined)shot(k,s,fin,my);else if(s.t==="ft")ft(k,s,fin,my);else if(s.t==="tov")tov(k,s,fin,my);
  else if(s.t==="foul"){if(s.xy)whistle(s.xy,"#ffd84d");tm=setTimeout(fin,950)}else if(s.t==="to"){banner("⏸️ czas");tm=setTimeout(fin,800)}
  else if(s.t==="rev"){banner("🎥 wideo");tm=setTimeout(fin,800)}else tm=setTimeout(fin,1000)}
 function stop(){clear();playing=false;B.classList.remove("pl");dots.forEach(function(d){d.classList.remove("hid")});go.textContent="▶ Odtwórz końcówkę"}
 rows.forEach(function(r){if(r.classList.contains("l2e"))return;r.addEventListener("click",function(){stop();var k=r.getAttribute("data-k");if(cur===k){sel(null);return}
  sel(k,true);play(+k,function(){})})});
 dots.forEach(function(d){d.addEventListener("click",function(ev){ev.stopPropagation();stop();var k=d.getAttribute("data-k");if(cur===k){sel(null);return}sel(k,true);play(+k,function(){})})});
 go.addEventListener("click",function(){if(playing){stop();sel(null);return}clear();playing=true;B.classList.add("pl");go.textContent="⏸ Pauza";
  dots.forEach(function(d){d.classList.add("hid")});var i=0,my=run;
  (function step(){if(my!==run)return;if(i>=rows.length){playing=false;B.classList.remove("pl");go.textContent="↻ Jeszcze raz";return}
   var r=rows[i++],k=r.getAttribute("data-k");sel(k,true);if(k==="-1"){sbS.textContent=r.getAttribute("data-s");tm=setTimeout(step,500);return}
   play(+k,function(){if(my!==run)return;var nx=rows[i],c=nx&&AN[+nx.getAttribute("data-k")]&&AN[+nx.getAttribute("data-k")].cont;tm=setTimeout(step,c?60:420)})})()});
});
})();
