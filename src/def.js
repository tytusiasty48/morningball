/* 🛡️ Cicha obrona (31.12): trzy widoki jednego boiska i odtwarzanie bloków oraz przechwytów.
   Z ESPN: miejsce, komu, zbiórka po bloku, punkty z następnej akcji i po ilu sekundach (data-j, liczy espn.stopper).
   Umowne: skąd nadbiega obrońca, lot piłki, odbicie i kozioł w stronę drugiego kosza. */
(function(){
var NS="http://www.w3.org/2000/svg",RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,uid=0;
function el(t,a,p){var n=document.createElementNS(NS,t);for(var k in a)n.setAttribute(k,a[k]);if(p)p.appendChild(n);return n}
function out(t){return 1-Math.pow(1-t,3)}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
document.querySelectorAll(".df[data-j]").forEach(function(B){
 var J=JSON.parse(B.getAttribute("data-j")),box=B.querySelector(".dfc"),svg=B.querySelector(".dct"),top=B.querySelector(".dtp"),dark=B.querySelector(".dfd"),fx=B.querySelector(".dfx"),go=B.querySelector(".dgo"),
  rows=[].slice.call(B.querySelectorAll(".dr")),tabs=[].slice.call(B.querySelectorAll(".dfv button")),
  cs=getComputedStyle(B),TC=cs.getPropertyValue("--tc"),TI=cs.getPropertyValue("--ti"),OC=cs.getPropertyValue("--oc"),OI=cs.getPropertyValue("--oi"),
  id="dfsp"+(uid++),raf=0,run=0,playing=false,X0=-294,Y0=-112.5,W=588,H=533;
 /* spoczynek: przygaszony parkiet z jasnymi miejscami jego akcji. W odtwarzaniu parkiet (gotowy obraz) i ciemna warstwa z otworem (.dfd) są
    tylko przesuwane i skalowane przez kartę graficzną, a rysują się na nowo wyłącznie zawodnicy, piłka i napisy */
 var defs=el("defs",{},svg),gr=el("radialGradient",{id:id+"g"},defs);
 [[0,1],[.55,.92],[1,0]].forEach(function(s){el("stop",{offset:s[0],"stop-color":"#000","stop-opacity":s[1]},gr)});
 var mk=el("mask",{id:id,maskUnits:"userSpaceOnUse",x:X0,y:Y0,width:W,height:H},defs);el("rect",{x:X0,y:Y0,width:W,height:H,fill:"#fff"},mk);
 var hole=el("g",{},mk),dim=el("rect",{x:X0,y:Y0,width:W,height:H,fill:"#04060b","class":"dim",mask:"url(#"+id+")"});
 svg.appendChild(dim);
 function holes(L){while(hole.firstChild)hole.removeChild(hole.firstChild);return L.map(function(p){return el("circle",{cx:p[0],cy:p[1],r:p[2],fill:"url(#"+id+"g)"},hole)})}
 function rest(){var v=B.classList.contains("va");dim.setAttribute("opacity",v?.6:.52);holes(v?J.a.filter(function(a){return a.p}).map(function(a){return[a.p[0],a.p[1],70]}):[])}
 /* kamera: v = [x, y, szerokość] w jednostkach boiska, c = środek i promień światła */
 function cam(v,c){var k=box.clientWidth/v[2],k0=box.clientWidth/W;svg.style.transform="translate("+(X0-v[0])*k+"px,"+(Y0-v[1])*k+"px) scale("+k/k0+")";
  top.setAttribute("viewBox",v[0]+" "+v[1]+" "+v[2]+" "+v[2]*H/W);dark.style.transform="translate("+((c[0]-v[0])*k-175)+"px,"+((c[1]-v[1])*k-175)+"px) scale("+c[2]*k/25+")"}
 function full(){svg.style.transform="";top.setAttribute("viewBox",X0+" "+Y0+" "+W+" "+H)}
 function clear(){run++;cancelAnimationFrame(raf);while(fx.firstChild)fx.removeChild(fx.firstChild)}
 function stop(){clear();playing=false;B.classList.remove("play");full();rows.forEach(function(r){r.classList.remove("on")});if(go)go.textContent="▶ Odtwórz jego akcje";rest()}
 function view(v){stop();["va","v1","v0"].forEach(function(c){B.classList.toggle(c,c==="v"+v)});tabs.forEach(function(b){b.classList.toggle("on",b.getAttribute("data-v")===v)});
  B.classList.remove("run");void B.offsetWidth;B.classList.add("run");rest()}
 tabs.forEach(function(b){b.addEventListener("click",function(){view(b.getAttribute("data-v"))})});

 function chip(num,name,bg,ink,ringc,up){var g=el("g",{},fx);el("ellipse",{cx:0,cy:19,rx:17,ry:6,fill:"#000",opacity:.4},g);el("circle",{r:19,fill:bg,stroke:ringc,"stroke-width":4},g);
  var t=el("text",{"font-size":20,fill:ink,"stroke-width":0},g);t.textContent=num;var n=el("text",{y:up?-33:35,"font-size":17,fill:"#fff","stroke-width":5},g);n.textContent=name;
  g.at=function(x,y){g.setAttribute("transform","translate("+x+","+y+")")};return g}
 function ball(){var g=el("g",{},fx),b=el("g",{},g);el("circle",{r:11,fill:"#f28a2e",stroke:"#5a2806","stroke-width":2.4},b);el("path",{d:"M-11,0H11M0,-11V11M-7,-8.5Q0,0 -7,8.5M7,-8.5Q0,0 7,8.5",fill:"none",stroke:"#5a2806","stroke-width":1.7},b);
  g.at=function(x,y,h,rot){g.setAttribute("transform","translate("+x+","+(y-(h||0))+")");b.setAttribute("transform","rotate("+(rot||0)+") scale("+(1+(h||0)/300)+")")};return g}
 function word(x,y,txt,size,col){var t=el("text",{x:clamp(x,-215,215),y:clamp(y,-90,385),"font-size":size,fill:col,"stroke-width":8},fx);t.textContent=txt;t.setAttribute("opacity",0);return t}
 function burst(x,y,col){var g=el("g",{},fx),L=[];for(var i=0;i<10;i++)L.push(el("line",{stroke:col,"stroke-width":5,"stroke-linecap":"round"},g));var c=el("circle",{cx:x,cy:y,fill:"none",stroke:col,"stroke-width":5},g);
  g.at=function(t){var r0=14+34*out(t),r1=r0+20*(1-t);L.forEach(function(l,i){var a=i*Math.PI/5+.3,k=Math.cos(a),m=Math.sin(a);l.setAttribute("x1",x+k*r0);l.setAttribute("y1",y+m*r0);l.setAttribute("x2",x+k*r1);l.setAttribute("y2",y+m*r1)});
   c.setAttribute("r",10+30*out(t));g.setAttribute("opacity",t<=0?0:1-t)};g.at(0);return g}

 function play(k,done){clear();var a=J.a[k],my=run;rows.forEach(function(r,i){r.classList.toggle("on",i===k)});full();B.classList.toggle("play",!!a.p);
  if(!a.p){setTimeout(function(){if(my===run)done()},1400);return}
  var px=a.p[0],py=a.p[1],d=Math.sqrt(px*px+py*py),side=(px>0?1:-1)*(k%2&&Math.abs(px)<60?-1:1),ux=d>14?px/d:.6*side,uy=d>14?py/d:.8,blk=a.k==="b";
  if(uy<.15&&d<90){uy=.5;var q=Math.sqrt(ux*ux+uy*uy);ux/=q;uy/=q}
  var S,D,hit,F,start,T1=blk?620:560,T2=blk?900:880;
  if(blk){var r=Math.max(d,88);S=[ux*r,uy*r];hit=[ux*(r-44),uy*(r-44)];D=[hit[0]-ux*4,hit[1]-uy*4];
   start=[clamp(hit[0]-side*150,-240,240),clamp(hit[1]+60,0,330)]}
  else if(a.how==="pass"){var ax=px>0?-1:1;S=[clamp(px+ax*105,-235,235),clamp(py+62,40,350)];hit=[px,py];D=[px,py];F=[px+(px-S[0])*.75,py+(py-S[1])*.75];start=[clamp(px-ax*70,-240,240),clamp(py-80,-20,330)]}
  else{S=[px,py];hit=[px-ux*30,py-uy*30];D=[px-ux*44,py-uy*44];if(Math.sqrt(D[0]*D[0]+D[1]*D[1])<34){D=[px+side*46,py+14];hit=[px+side*26,py+6]}start=[clamp(D[0]-side*110,-240,240),clamp(D[1]-40,-20,330)]}
  var lane=el("path",{fill:"none",stroke:"#fff","stroke-width":4,"stroke-dasharray":"10 9",opacity:0},fx),trail=el("path",{fill:"none",stroke:"#fbbf24","stroke-width":6,"stroke-dasharray":"14 11","stroke-linecap":"round",opacity:0},fx),
   A=chip(a.w,a.n,OC,OI,"#fff"),G=chip(J.n,J.s,TC,TI,"#fbbf24",1),b=ball(),bu=burst(hit[0],hit[1],"#fbbf24"),
   wd=word((S[0]+D[0])/2,Math.min(S[1],D[1],hit[1])-66,blk?"BLOK":"PRZECHWYT",blk?40:34,"#fbbf24"),
   own=a.nx&&a.nx[0],run2=own&&(a.nx[2]<=10||!blk),pt=a.nx?word(run2?hit[0]*.55:(S[0]+D[0])/2,run2?335:Math.max(S[1],D[1])+66,(own?"+":"rywale +")+a.nx[1]+(a.nx[2]?" po "+a.nx[2]+" s":""),own?42:26,own?"#fff":"#ffb3bf"):null,
   end=T2+(run2?1500:900),hold=end+900,t0=null,O=[S[0]+ux*60,S[1]+uy*60];
  var mx=(S[0]+D[0])/2,my0=(S[1]+D[1])/2,ZW=350;
  if(!blk&&a.how==="pass")lane.setAttribute("d","M"+S+"L"+F);
  function frame(ts){if(my!==run)return;if(t0===null)t0=ts;var t=RM?hold:ts-t0,m=out(clamp(t/450,0,1)),v=clamp((t-150)/(T1-100),0,1),h=clamp((t-T1)/(T2-T1),0,1),z=clamp((t-T2)/(end-T2),0,1),e=z*z*(3-2*z);
   var cx=mx+(run2?(hit[0]*.55-mx)*e:0),cy=my0+(run2?(300-my0)*e:0),zo=run2?m*(1-e):m,w=W+(ZW-W)*zo,vh=w*H/W;
   cam([clamp(cx-w/2,X0,X0+W-w),clamp(cy-15-vh/2,Y0,Y0+H-vh),w],[cx,cy,230-100*m+20*(run2?e:0)]);
   var at=blk?[O[0]+(S[0]-O[0])*m,O[1]+(S[1]-O[1])*m]:S;A.at(at[0],at[1]);A.setAttribute("opacity",run2?1-.75*e:1);
   var gx=start[0]+(D[0]-start[0])*out(v),gy=start[1]+(D[1]-start[1])*out(v);
   if(run2&&!blk){gx+=(hit[0]*.55-D[0])*e+Math.sin(Math.PI*Math.min(1,e*2.2))*(D[0]>S[0]?46:-46);gy+=(300-D[1])*e}
   G.at(gx,gy);
   lane.setAttribute("opacity",t<T2?.75*m*(1-h*.6):.3*(1-e));
   var bx,by,bh=0;
   if(h<=0){if(blk||a.how!=="pass"){bx=at[0]+15;by=at[1]-15}else{bx=S[0]+12;by=S[1]-12}}
   else if(z<=0){bx=S[0]+(hit[0]-S[0])*h;by=S[1]+(hit[1]-S[1])*h;bh=(blk?46:16)*Math.sin(Math.PI*h*.5)}
   else if(run2){var fx0=blk?hit[0]:gx+24*(1-e);bx=blk?hit[0]+(hit[0]*.55-hit[0])*e:gx+22;by=blk?hit[1]+(300-hit[1])*e:gy;bh=26*Math.abs(Math.sin(e*Math.PI*4))+(blk?30*(1-e):0)}
   else if(blk){bx=hit[0]+(ux*70+side*60)*out(z);by=hit[1]+(uy*70+30)*out(z);bh=46*(1-z)*Math.abs(Math.cos(z*7))}
   else{bx=gx+20;by=gy-6}
   b.at(clamp(bx,-270,270),clamp(by,-90,395),bh,t*.45);
   bu.at(clamp((t-T2)/420,0,1));
   var wo=clamp((t-T2)/160,0,1);wd.setAttribute("opacity",run2?wo*(1-clamp((z-.25)*4,0,1)):wo);
   if(run2){trail.setAttribute("opacity",.9*clamp(z*5,0,1));trail.setAttribute("d","M"+hit+"L"+[hit[0]+(hit[0]*.55-hit[0])*e,hit[1]+(300-hit[1])*e])}
   if(pt)pt.setAttribute("opacity",clamp((t-end+150)/200,0,1));
   if(t<hold)raf=requestAnimationFrame(frame);else done()}
  raf=requestAnimationFrame(frame)}

 function one(k){playing=false;if(go)go.textContent="▶ Odtwórz jego akcje";play(k,function(){var r0=run;setTimeout(function(){if(run===r0)stop()},RM?3000:900)});var r=box.getBoundingClientRect();if(r.top<44||r.bottom>innerHeight+120)box.scrollIntoView({behavior:RM?"auto":"smooth",block:"center"})}
 rows.forEach(function(r,k){r.addEventListener("click",function(){one(k)})});
 [].forEach.call(B.querySelectorAll(".dk"),function(g){g.addEventListener("click",function(){one(+g.getAttribute("data-k"))})});
 if(go)go.addEventListener("click",function(){if(playing){stop();return}playing=true;go.textContent="■ Zatrzymaj";var k=0;
  (function next(){if(!playing)return;if(k>=J.a.length){stop();return}play(k++,function(){setTimeout(next,RM?1500:60)})})()});
 rest()})})();
