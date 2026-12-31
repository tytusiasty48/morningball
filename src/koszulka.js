/* Koszulka zawodnika (31.12): własny, prosty rysunek #mbj (build.jersey_defs) w barwach drużyny, z numerem i nazwiskiem.
   MBJ(rodzic, [numer, nazwisko], [koszulka, napisy, lamówki, obwódka], skala, obwódka) → grupa SVG z metodą at(x, y). Środek koszulki = (x, y). */
window.MBJ=function(p,who,kit,s,ring){
 var N="http://www.w3.org/2000/svg",g=document.createElementNS(N,"g"),q=document.createElementNS(N,"g"),u=document.createElementNS(N,"use"),nm=(who[1]||"").toUpperCase();
 q.setAttribute("transform","scale("+s+")");g.setAttribute("class","mbj");g.style.cssText="--j:"+kit[0]+";--i:"+kit[1]+";--k:"+kit[2]+";--o:"+(ring||kit[3]||"#0b0d12");
 u.setAttribute("href","#mbj");q.appendChild(u);
 [["b",nm,-14,Math.min(18,68/(Math.max(3,nm.length)*.5))],["n",who[0],20,46]].forEach(function(a){var t=document.createElementNS(N,"text");t.setAttribute("class",a[0]);t.setAttribute("y",a[2]);t.setAttribute("font-size",a[3]);t.textContent=a[1];q.appendChild(t)});
 g.appendChild(q);p.appendChild(g);g.at=function(x,y){g.setAttribute("transform","translate("+x+","+y+")");g.x=x;g.y=y;return g};return g};
