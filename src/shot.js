(function(){
var NS="http://www.w3.org/2000/svg",RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function el(t,a){var n=document.createElementNS(NS,t);for(var k in a)n.setAttribute(k,a[k]);return n}
function zone(s){if(s[8])return s[8];if(s[3]===3)return"3p";if(s[6]<=4&&/lay-up|wsad|finger roll|dobitka/.test(s[7]))return"rim";return"mid"}
function q(n){return n<=4?"Q"+n:(n===5?"OT":"OT"+(n-4))}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
document.querySelectorAll(".shot").forEach(function(box){
 var D=JSON.parse(box.getAttribute("data-shots")),cur=Object.keys(D)[0],timer=null,raf=null,run=0;
 var dots=box.querySelector(".dots"),fly=box.querySelector(".fly"),tick=box.querySelector(".tick"),FLR=!!box.querySelector(".court.fl");if(FLR)box.classList.add("flr");  /* parkiet hali: kropki z białą obwódką */
 /* mapa urwana na linii środkowej (y=417,5): rzut zza połowy dostaje znacznik na dolnej krawędzi i własną animację */
 var MID=417.5;function far(s){return FLR&&s[5]>MID}
 function pos(s){return far(s)?[Math.max(-232,Math.min(232,s[4])),MID-24]:[s[4],s[5]]}
 function zonesHTML(st){var L=[["rim","AT THE RIM"],["mid","PAINT & MID-RANGE"],["3p","3PT"]];return L.map(function(z){var a=st[z[0]],p=a[1]?a[0]/a[1]:0,cls=a[1]>=4&&p>=.5?"hot":(a[1]>=4&&p<=.25?"cold":""),tag=cls==="hot"?"<em>HOT</em>":(cls==="cold"?"<em>COLD</em>":"");
  return '<div class="zn '+cls+'"><div><span>'+z[1]+tag+'</span><span>'+a[0]+'/'+a[1]+(a[1]?' · '+Math.round(p*100)+'%':'')+'</span></div><div class="zb"><i style="width:'+Math.round(p*100)+'%"></i></div></div>'}).join("")}
 function stats(P){var st={rim:[0,0],mid:[0,0],"3p":[0,0]},fg=[0,0],tp=[0,0];P.s.forEach(function(s){var z=zone(s);st[z][1]++;fg[1]++;if(s[3]===3)tp[1]++;if(s[2]){st[z][0]++;fg[0]++;if(s[3]===3)tp[0]++}});
  box.querySelector(".v-pts").textContent=P.pts;box.querySelector(".v-fg").textContent=fg[0]+"/"+fg[1];box.querySelector(".v-3p").textContent=tp[0]+"/"+tp[1];box.querySelector(".v-ft").textContent=P.ft;box.querySelector(".zones").innerHTML=zonesHTML(st);
  box.querySelector(".leg").innerHTML='<span><i style="background:'+P.c2+'"></i>celny za 2</span><span><i style="background:'+P.c3+'"></i>celny za 3</span><span><i class="mx">×</i>pudło</span>'+(P.s.some(function(s){return s[2]&&s[9]})?'<span><i class="a1"></i>and-one</span>':'');
  box.querySelector(".v-pts").style.color=P.c3}
 function origin(s,P){/* pulsujące kółko w miejscu rzutu */
  var p0=pos(s),x=p0[0],y=p0[1],col=s[3]===3?P.c3:P.c2,g=el("g",{"class":"org"});
  var r=el("circle",{cx:x,cy:y,r:11,fill:"none",stroke:col,"stroke-width":3});
  var a=document.createElementNS("http://www.w3.org/2000/svg","animate");a.setAttribute("attributeName","r");a.setAttribute("values","9;17;9");a.setAttribute("dur","0.8s");a.setAttribute("repeatCount","indefinite");r.appendChild(a);
  g.appendChild(r);g.appendChild(el("circle",{cx:x,cy:y,r:4,fill:"#ffffff"}));
  fly.insertBefore(g,fly.firstChild);return g}
 function mark(s,P){var p0=pos(s),x=p0[0],y=p0[1],g=el("g",{"class":"d"});
  if(far(s)){/* strzałka w dół i prawdziwa odległość: rzut był dalej niż sięga mapa */
   g.appendChild(el("path",{d:"M"+(x-7)+","+(y+15)+"L"+x+","+(y+22)+"L"+(x+7)+","+(y+15),fill:"none",stroke:"#fff","stroke-width":5,"stroke-linecap":"round","stroke-linejoin":"round"}));
   g.appendChild(el("path",{d:"M"+(x-7)+","+(y+15)+"L"+x+","+(y+22)+"L"+(x+7)+","+(y+15),fill:"none",stroke:"#1b2230","stroke-width":2.4,"stroke-linecap":"round","stroke-linejoin":"round"}));
   var lb=el("text",{x:x>150?x-17:x+17,y:y+6,"text-anchor":x>150?"end":"start","class":"fdl"});lb.textContent=s[6]+" ft";g.appendChild(lb)}
  if(s[2]&&s[9])g.appendChild(el("circle",{cx:x,cy:y,r:15,fill:"none",stroke:s[3]===3?P.c3:P.c2,"stroke-width":2}));
  var xd="M"+(x-7)+","+(y-7)+"L"+(x+7)+","+(y+7)+"M"+(x+7)+","+(y-7)+"L"+(x-7)+","+(y+7);
  if(s[2]){if(FLR)g.appendChild(el("circle",{cx:x,cy:y,r:12,fill:"#fff"}));g.appendChild(el("circle",{cx:x,cy:y,r:9.5,fill:s[3]===3?P.c3:P.c2,stroke:"#0b0d12","stroke-width":2.2}))}
  else if(FLR){g.appendChild(el("path",{d:xd,stroke:"#fff","stroke-width":7,"stroke-linecap":"round"}));g.appendChild(el("path",{d:xd,stroke:"#1b2230","stroke-width":3.4,"stroke-linecap":"round"}))}
  else g.appendChild(el("path",{d:xd,stroke:"#c5ccd8","stroke-width":3,"stroke-linecap":"round"}));
  dots.appendChild(g)}
 function say(s,i,n,res){tick.innerHTML='<span class="cnt">'+i+'/'+n+'</span><b>'+q(s[0])+' '+s[1]+'</b> · '+s[6]+' ft · '+s[7]+(res?' · '+(s[2]?"<b style='color:#7cc4ff'>celny</b>"+(s[9]?" · <b>AND ONE</b>":""):"pudło"):'')}
 function ball(){var g=el("g",{});g.appendChild(el("ellipse",{"class":"sh",rx:9,ry:4,fill:"#000",opacity:.45}));
  var b=el("g",{"class":"bl"});b.appendChild(el("circle",{r:10,fill:"#f28a2e",stroke:"#7a3a0c","stroke-width":1.6}));
  b.appendChild(el("line",{x1:0,y1:-10,x2:0,y2:10,stroke:"#7a3a0c","stroke-width":1.3}));
  var s1=el("path",{stroke:"#7a3a0c","stroke-width":1.3,fill:"none"}),s2=el("path",{stroke:"#7a3a0c","stroke-width":1.3,fill:"none"});b.appendChild(s1);b.appendChild(s2);g.appendChild(b);g.seams=[s1,s2];return g}
 function spin(g,ph){/* obrót w osi poziomej: szwy przesuwają się z góry na dół */
  g.seams.forEach(function(p,k){var a=ph+k*Math.PI,y=10*Math.cos(a),w=Math.sqrt(Math.max(0,100-y*y)),bend=4*Math.sin(a);
   p.setAttribute("d","M"+(-w)+","+y.toFixed(2)+"Q0,"+(y+bend).toFixed(2)+" "+w+","+y.toFixed(2));p.setAttribute("opacity",Math.sin(a)>0?1:.35)})}
 function brick(){/* cegła z dziurkami, rzut izometryczny */
  var g=el("g",{}),r=el("g",{}),W=26,H=9,dx=8,dy=-8;
  r.appendChild(el("path",{d:"M0,0 L"+W+",0 L"+W+","+H+" L0,"+H+"Z",fill:"#bd5d3e",stroke:"#6e2c17","stroke-width":.7}));
  r.appendChild(el("path",{d:"M"+W+",0 L"+(W+dx)+","+dy+" L"+(W+dx)+","+(dy+H)+" L"+W+","+H+"Z",fill:"#9a4226",stroke:"#6e2c17","stroke-width":.7}));
  r.appendChild(el("path",{d:"M0,0 L"+W+",0 L"+(W+dx)+","+dy+" L"+dx+","+dy+"Z",fill:"#d77a54",stroke:"#6e2c17","stroke-width":.7}));
  [.3,.72].forEach(function(f){for(var c=0;c<5;c++){var u=(c+.6)/5.5*W+(f>.5?.8:0);
   r.appendChild(el("ellipse",{cx:u+f*dx,cy:f*dy,rx:1.75,ry:1.05,fill:"#6f2a14"}));
   r.appendChild(el("ellipse",{cx:u+f*dx+.35,cy:f*dy+.3,rx:1.1,ry:.55,fill:"#a8492b"}))}});
  [[3,3],[9,6.5],[15,2.5],[21,6],[24,3.5],[6,7.5],[12,4.5],[18,7.8],[27.5,-1],[30,-3.5]].forEach(function(p){r.appendChild(el("circle",{cx:p[0],cy:p[1],r:.5,fill:"#7d3520",opacity:.8}))});
  r.setAttribute("transform","translate(-17,0)");var w=el("g",{});w.appendChild(r);g.appendChild(w);g.r=w;return g}
 function dunk(s,P,done,my){/* wjazd pod kosz: krótki dolot, wsad z góry, drżąca obręcz, fala i napis */
  var x0=s[4],y0=s[5],g=ball(),sh=g.firstChild,bl=g.lastChild,t0=null,isD=/wsad|dobitka/.test(s[7]||"");
  fly.appendChild(g);var col=s[3]===3?P.c3:P.c2,hoop=box.querySelector('.court circle[stroke="#ff7a3d"]');
  function up(ts){if(my!==run){g.remove();return}if(t0===null)t0=ts;var t=Math.min(1,(ts-t0)/240),e=ease(t);
   var gx=x0*(1-e),gy=y0*(1-e),h=(isD?58:34)*e,sc=1+h/120;
   sh.setAttribute("cx",gx);sh.setAttribute("cy",gy);bl.setAttribute("transform","translate("+gx+","+(gy-h)+") scale("+sc+")");spin(g,t*Math.PI*3);
   if(t<1){raf=requestAnimationFrame(up);return}t0=null;raf=requestAnimationFrame(down)}
  function down(ts){if(my!==run){g.remove();return}if(t0===null)t0=ts;var t=Math.min(1,(ts-t0)/(isD?120:170)),e=t*t;
   var H=isD?58:34,h=H*(1-e),sc=(1+H/120)*(1-e)+0.75*e;
   bl.setAttribute("transform","translate(0,"+(-h)+") scale("+sc+")");sh.setAttribute("cx",0);sh.setAttribute("cy",0);
   if(t<1){raf=requestAnimationFrame(down);return}
   g.remove();impact()}
  function impact(){
   for(var k=0;k<(isD?3:1);k++){(function(k){var r=el("circle",{cx:0,cy:0,r:9,fill:"none",stroke:k?"#ffffff":col,"stroke-width":isD?4:3,"class":"ring"});r.style.animationDelay=(k*90)+"ms";fly.appendChild(r);setTimeout(function(){r.remove()},900)})(k)}
   var tx=el("text",{x:0,y:52,"text-anchor":"middle","class":"slam"});tx.textContent=isD?"SLAM!":"LAY-UP";tx.setAttribute("fill",col);fly.appendChild(tx);
   setTimeout(function(){tx.remove()},isD?750:520);if(s[9])andOne(col);
   var t1=null;function shake(ts){if(my!==run)return;if(t1===null)t1=ts;var u=Math.min(1,(ts-t1)/(isD?380:200));
    var a=(isD?5:2)*(1-u)*Math.sin(u*40);if(hoop)hoop.setAttribute("transform","translate(0,"+a.toFixed(2)+")");
    if(u<1){raf=requestAnimationFrame(shake);return}if(hoop)hoop.removeAttribute("transform");if(s[9])setTimeout(function(){if(my===run)done()},380);else done()}
   raf=requestAnimationFrame(shake)}
  raf=requestAnimationFrame(up)}
 var s9y=86;function andOne(col){var a=el("text",{x:0,y:s9y,"text-anchor":"middle","class":"slam a1"});a.textContent="AND ONE";a.setAttribute("fill",col);fly.appendChild(a);setTimeout(function(){a.remove()},900)}
 function buzz(){/* syrena: czerwone światło na tablicy (jak LED-y wokół szyby) i czerwony pasek z opisem */
  var g=el("g",{"class":"bz"});g.appendChild(el("rect",{x:-48,y:-30,width:96,height:34,rx:6,fill:"#ff1f3d",opacity:.28}));
  g.appendChild(el("rect",{x:-34,y:-17,width:68,height:9,rx:2,fill:"#ff1f3d",stroke:"#fff","stroke-width":1.2}));fly.appendChild(g);
  var tx=el("text",{x:0,y:-40,"text-anchor":"middle","class":"slam bzt"});tx.textContent="BUZZER!";tx.setAttribute("fill","#ff1f3d");fly.appendChild(tx);
  tick.classList.add("buzz");var k=0,iv=setInterval(function(){k++;g.setAttribute("opacity",k%2?.15:1);if(k>=9){clearInterval(iv);g.remove();tx.remove();tick.classList.remove("buzz")}},130)}
 function brickAt(done,my,x0,y0){/* cegła odbija się od obręczy */
  var g=brick(),t0=null,side=(Math.random()<.5?-1:1),dx=side*(30+Math.random()*14);fly.appendChild(g);
  function b(ts){if(my!==run){g.remove();return}if(t0===null)t0=ts;var u=Math.min(1,(ts-t0)/520);
   var x=dx*u,y=-8+36*u-46*u*(1-u)*1.6;g.r.setAttribute("transform","translate("+x+","+y+") rotate("+(side*u*260)+") scale("+(1.15-u*.25)+")");g.setAttribute("opacity",u<.75?1:(1-u)*4);
   if(u<1){raf=requestAnimationFrame(b);return}g.remove();done()}
  var shk=el("circle",{cx:0,cy:0,r:9,fill:"none",stroke:"#c5ccd8","stroke-width":3,"class":"ring"});fly.appendChild(shk);setTimeout(function(){shk.remove()},700);
  raf=requestAnimationFrame(b)}
 function half(s,P,done,my){/* rzut zza połowy: piłka wylatuje spoza mapy (zza linii środkowej) wysokim łukiem, z warkoczem */
  var p0=pos(s),x0=p0[0],y0=MID+70,made=s[2]===1,col=s[3]===3?P.c3:P.c2,dur=1500,H=170,g=ball(),sh=g.firstChild,bl=g.lastChild,t0=null,lastT=0,bz=false;
  fly.appendChild(g);
  function frame(ts){if(my!==run){g.remove();return}if(t0===null)t0=ts;var t=Math.min(1,(ts-t0)/dur),e=t<.5?t*1.15:1-(1-t)*.85,
    gx=x0*(1-e),gy=y0*(1-e),h=4*H*e*(1-e),sc=1+h/110;
   sh.setAttribute("cx",gx);sh.setAttribute("cy",gy);sh.setAttribute("opacity",.45-h/500);
   bl.setAttribute("transform","translate("+gx+","+(gy-h)+") scale("+sc+")");spin(g,t*Math.PI*8);
   if(ts-lastT>45){lastT=ts;var d=el("circle",{cx:gx,cy:gy-h,r:5*sc,fill:col,opacity:.35});fly.insertBefore(d,g);(function(d){var k=0,iv=setInterval(function(){k++;d.setAttribute("opacity",.35*(1-k/8));if(k>=8){clearInterval(iv);d.remove()}},60)})(d)}
   if(s[10]&&!bz&&t>.55){bz=true;buzz()}
   if(t<1){raf=requestAnimationFrame(frame);return}
   if(!made){g.remove();brickAt(done,my);return}
   for(var k=0;k<3;k++){(function(k){var r=el("circle",{cx:0,cy:0,r:9,fill:"none",stroke:k===1?"#ffffff":col,"stroke-width":4,"class":"ring"});r.style.animationDelay=(k*110)+"ms";fly.appendChild(r);setTimeout(function(){r.remove()},1000)})(k)}
   var tx=el("text",{x:0,y:58,"text-anchor":"middle","class":"slam"});tx.textContent="ZZA POŁOWY!";tx.setAttribute("fill",col);fly.appendChild(tx);
   var t1=null;function sink(ts2){if(my!==run){g.remove();return}if(t1===null)t1=ts2;var u=Math.min(1,(ts2-t1)/180);
    bl.setAttribute("transform","translate(0,"+(u*3)+") scale("+(1-u*.5)+")");bl.setAttribute("opacity",1-u);sh.setAttribute("opacity",0);
    if(u<1){raf=requestAnimationFrame(sink);return}g.remove();setTimeout(function(){tx.remove();if(my===run)done()},900)}
   raf=requestAnimationFrame(sink)}
  raf=requestAnimationFrame(frame)}
 function shoot(s,P,done,my){
  var made=s[2]===1;
  if(far(s)){half(s,P,done,my);return}
  if(s[10]&&made)setTimeout(function(){if(my===run)buzz()},250);  /* trafienie na syrenę */
  if(made&&zone(s)==="rim"){dunk(s,P,done,my);return}
  if(!made){brickAt(done,my);return}
  var x0=s[4],y0=s[5],dist=Math.hypot(x0,y0),H=Math.min(70,14+dist*.22),dur=Math.max(420,Math.min(620,330+dist*1.2)),g=ball(),sh=g.firstChild,bl=g.lastChild,t0=null;
  fly.appendChild(g);
  function frame(ts){if(my!==run){g.remove();return}if(t0===null)t0=ts;var t=Math.min(1,(ts-t0)/dur),e=ease(t);
   var gx=x0*(1-e),gy=y0*(1-e),h=4*H*e*(1-e),sc=1+h/150;
   sh.setAttribute("cx",gx);sh.setAttribute("cy",gy);sh.setAttribute("opacity",.45-h/300);
   bl.setAttribute("transform","translate("+gx+","+(gy-h)+") scale("+sc+")");spin(g,t*Math.PI*5);
   if(t<1){raf=requestAnimationFrame(frame);return}
   var r=el("circle",{cx:0,cy:0,r:9,fill:"none",stroke:s[3]===3?P.c3:P.c2,"stroke-width":3.5,"class":"ring"});fly.appendChild(r);setTimeout(function(){r.remove()},700);
   var t1=null;function sink(ts2){if(my!==run){g.remove();return}if(t1===null)t1=ts2;var u=Math.min(1,(ts2-t1)/160);
    bl.setAttribute("transform","translate(0,"+(u*3)+") scale("+(1-u*.5)+")");bl.setAttribute("opacity",1-u);sh.setAttribute("opacity",0);
    if(u<1){raf=requestAnimationFrame(sink);return}g.remove();if(s[9]){andOne(s[3]===3?P.c3:P.c2);setTimeout(function(){if(my===run)done()},420)}else done()}
   raf=requestAnimationFrame(sink)}
  raf=requestAnimationFrame(frame)}
 function clear(){run++;clearTimeout(timer);cancelAnimationFrame(raf);while(dots.firstChild)dots.removeChild(dots.firstChild);while(fly.firstChild)fly.removeChild(fly.firstChild)}
 function all(name){clear();var P=D[name];P.s.forEach(function(s){mark(s,P)});tick.innerHTML='Wszystkie rzuty: <b>'+P.s.length+'</b> · do tego wolne <b>'+P.ft+'</b>';box.classList.add("done")}
 function render(name){
  clear();var P=D[name],S=P.s,i=0,my=run;box.classList.remove("done");
  box.querySelector(".snm").textContent=name;
  box.querySelectorAll(".sbtn button[data-p]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-p")===name)});
  stats(P);
  if(RM){all(name);return}
  (function next(){if(my!==run)return;if(i>=S.length){tick.innerHTML='Koniec · <b>'+P.s.length+'</b> rzutów z gry · wolne <b>'+P.ft+'</b> → <b>'+P.pts+' pkt</b>';box.classList.add("done");return}
   var s=S[i++];say(s,i,S.length,false);
   var o=origin(s,P);/* kółko w miejscu rzutu pulsuje razem z lotem piłki/cegły */
   shoot(s,P,function(){o.remove();mark(s,P);say(s,i,S.length,true);timer=setTimeout(next,230)},my)})();
 }
 function show(name){/* statyczna mapa: bez animacji */
  cur=name;box.querySelector(".snm").textContent=name;
  box.querySelectorAll(".sbtn button[data-p]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-p")===name)});
  stats(D[name]);all(name)}
 box.querySelectorAll(".sbtn button[data-p]").forEach(function(b){b.addEventListener("click",function(){show(b.getAttribute("data-p"))})});
 box.querySelector(".rp").addEventListener("click",function(){render(cur)});
 show(cur);
});
})();
