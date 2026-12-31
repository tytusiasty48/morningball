/* Koszulka zawodnika (31.12): własny, prosty rysunek #mbj (build.jersey_defs) w barwach drużyny, z numerem i nazwiskiem.
   MBJ(rodzic, [numer, nazwisko], [koszulka, napisy, lamówki, obwódka], skala, obwódka) → grupa SVG z metodą at(x, y). Środek koszulki = (x, y). */
window.MBJ=function(p,who,kit,s,ring){
 var N="http://www.w3.org/2000/svg",g=document.createElementNS(N,"g"),q=document.createElementNS(N,"g"),u=document.createElementNS(N,"use"),nm=(who[1]||"").toUpperCase();
 q.setAttribute("transform","scale("+s+")");g.setAttribute("class","mbj");g.style.cssText="--j:"+kit[0]+";--i:"+kit[1]+";--k:"+kit[2]+";--o:"+(ring||kit[3]||"#0b0d12");
 u.setAttribute("href","#mbj");q.appendChild(u);
 var two=nm.indexOf("-")>0&&nm.length>10?[nm.slice(0,nm.indexOf("-")+1),nm.slice(nm.indexOf("-")+1)]:null,L=two||[nm],z=Math.min(two?16:20.5,148/Math.max(4,Math.max.apply(0,L.map(function(t){return t.length}))));
 L.map(function(t,i){return["b",t,two?i?-5:-19:-11,z]}).concat([["n",who[0],two?27:25,46]]).forEach(function(a){var t=document.createElementNS(N,"text");t.setAttribute("class",a[0]);t.setAttribute("y",a[2]);t.setAttribute("font-size",a[3]);t.textContent=a[1];if(a[0]==="b"&&a[3]*a[1].length>138){t.setAttribute("textLength",69);t.setAttribute("lengthAdjust","spacingAndGlyphs")}q.appendChild(t)});
 g.appendChild(q);p.appendChild(g);g.at=function(x,y){g.setAttribute("transform","translate("+x+","+y+")");g.x=x;g.y=y;return g};return g};
