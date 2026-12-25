/* Maturatrainer · Erklärungen Schritt für Schritt mit animierter Abbildung, Teil 1, Nebentermin 22.09.2026 (OpenMath).
   erk = {viz: host => VZ.board(…), steps: [{t, x, m, a: V => …, ctl: {label,min,max,step,val,fmt,on:(V,v)=>…}}], merk}
   Farben: INK gegeben, PEN konstruiert, HI worauf man gerade schaut. Neue Teile erscheinen animiert (draw, pop, fade, growy). */
(function(){
const {cv}=PK,B=VZ.board,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const nf=v=>String(Math.round(v*100)/100).replace('.',',').replace('-','–');

const E={
/* 1 Orangensaft */
A1:{viz:h=>B(h,{W:440,H:250,x0:0,x1:12,y0:0,y1:10,l:6,r:6,t:6,b:6,label:'Zwei Säfte werden gemischt'}),steps:[
 {t:'Was bleibt beim Mischen gleich?',x:'Zweierlei: die Menge an Saft in Litern und die Menge an Zucker in Gramm. Daraus werden zwei Gleichungen.',
  a:V=>{[[0.6,'a Liter','54 g/L'],[4.2,'b Liter','136 g/L']].forEach((q,i)=>{V.poly([[q[0],9],[q[0],4],[q[0]+2.4,4],[q[0]+2.4,9]],{open:1,w:2,dl:i*.2});V.poly([[q[0]+.1,7],[q[0]+.1,4.1],[q[0]+2.3,4.1],[q[0]+2.3,7]],{fill:i?'rgba(31,79,191,.35)':'rgba(31,79,191,.15)',c:'none',dl:.3+i*.2});V.text(q[0]+1.2,2.9,q[1],{a:'middle',it:1,dl:.5});V.text(q[0]+1.2,1.6,q[2],{a:'middle',fs:12,dl:.6})})}},
 {t:'Liter',x:'Beide Säfte zusammen ergeben die Mischung. Daraus folgt die erste Lücke.',m:'a + b = c &nbsp;⇒&nbsp; b = c – a',
  a:V=>{V.arrow(3.1,6.5,8,6.5,{c:GR,w:2});V.arrow(6.7,6.5,8,6.5,{c:GR,w:2,dl:.2});V.poly([[8.4,9.4],[8.4,4],[11.4,4],[11.4,9.4]],{open:1,w:2,c:HI,dl:.4});V.poly([[8.5,8.2],[8.5,4.1],[11.3,4.1],[11.3,8.2]],{fill:'rgba(180,83,42,.25)',c:'none',dl:.6});V.text(9.9,2.9,'c Liter',{a:'middle',it:1,c:HI,dl:.7});V.text(9.9,1.6,'87 g/L',{a:'middle',fs:12,c:HI,dl:.8})}},
 {t:'Zucker',x:'Zuckergehalt mal Liter ergibt Gramm. Der Zucker aus beiden Säften steckt danach in der Mischung. Die zweite Lücke 54 · a + 136 · b = c wäre falsch: Links stehen Gramm, rechts Liter.',m:'54 · a + 136 · b = 87 · c',
  a:V=>{V.box(1.8,0.8,'54 · a g',{a:'middle',c:HI,wd:78});V.box(5.4,0.8,'136 · b g',{a:'middle',c:HI,wd:84,dl:.25});V.box(9.9,0.8,'87 · c g',{a:'middle',c:HI,wd:78,dl:.5})}},
 {t:'Kontrolle',x:'Eine Mischung liegt immer zwischen ihren Zutaten: 54 g/L < 87 g/L < 136 g/L. Passt.'}]},

/* 2 Spiegeln */
A2:{viz:h=>B(h,{W:440,H:310,x0:-0.6,x1:18.6,y0:-0.6,y1:12.6,l:26,r:10,t:10,b:24,label:'Spiegeln an der Geraden g',init:V=>{V.axes([...Array(19).keys()],[...Array(13).keys()],'x','y');V.line(4.4,12.6,17.6,-0.6,{w:1.8,an:''});V.text(8,9,'g',{it:1,dx:6,an:''});V.poly([[6,4],[10,2],[10,6]],{an:''});[[6,4,'A',-14,-4],[10,2,'B',6,12],[10,6,'C',-12,-6]].forEach(q=>V.pt(q[0],q[1],{lab:q[2],dx:q[3],dy:q[4],it:1,an:''}))}}),steps:[
 {t:'Gerade g ablesen',x:'g geht durch (5|12) und (17|0). Bei jedem Schritt nach rechts geht es einen nach unten, x + y ist überall 17.',m:'g: x + y = 17',
  a:V=>{V.line(4.4,12.6,17.6,-0.6,{c:HI,w:3.2});V.pt(5,12,{c:HI,lab:'(5|12)',dl:.5});V.pt(17,0,{c:HI,lab:'(17|0)',dx:-46,dy:-8,dl:.7})}},
 {t:'Was heißt spiegeln?',x:'Der Spiegelpunkt liegt auf der Normalen zu g, gleich weit auf der anderen Seite. g hat die Richtung (1|–1), die Normale die Richtung (1|1).',
  a:V=>{V.line(6,4,13,11,{c:HI,d:'5 4'})}},
 {t:'A spiegeln',x:'Von A aus 3,5 Schritte in Richtung (1|1) bis g, dann noch einmal 3,5 Schritte.',m:'A₁ = (6 + 7 | 4 + 7) = (13|11)',
  a:V=>{V.arrow(6,4,9.5,7.5,{c:PEN});V.pt(9.5,7.5,{c:HI,r:3.5,lab:'(9,5|7,5)',fs:11,a:'end',dx:-8,dy:4,dl:.5});V.arrow(9.5,7.5,13,11,{c:PEN,dl:.9});V.pt(13,11,{c:PEN,lab:'A₁ = (13|11)',dl:1.4})}},
 {t:'B spiegeln',x:'Von B sind es 2,5 Schritte bis g, insgesamt 5 Schritte.',m:'B₁ = (10 + 5 | 2 + 5) = (15|7)',
  a:V=>{V.line(10,2,15,7,{c:GR,d:'5 4'});V.pt(12.5,4.5,{c:HI,r:3.5,dl:.4});V.pt(15,7,{c:PEN,lab:'B₁ = (15|7)',dy:14,dl:.8})}},
 {t:'Pfeil von B nach B₁',x:'Gefragt ist der Vektor, nicht der Punkt: Spitze minus Schaft.',m:'B₁ – B = '+cv('15 – 10','7 – 2')+' = '+cv(5,5),
  a:V=>{V.arrow(10,2,15,7,{c:HI,w:3})}},
 {t:'Kontrolle',x:'Der Pfeil steht normal auf g, wie es beim Spiegeln sein muss. Das ganze gespiegelte Dreieck liegt gleich groß auf der anderen Seite.',m:cv(5,5)+' · '+cv(1,'–1')+' = 5 – 5 = 0',
  a:V=>{V.poly([[13,11],[15,7],[11,7]],{c:PEN,d:'5 4'});V.pt(11,7,{c:PEN,lab:'C₁',dx:-20,dl:.4})}}]},

/* 3 Vektoren im Raum */
A3:{steps:[
 {t:'Parallel heißt Vielfaches',x:'Ein Vektor ist parallel zu a, wenn er k · a ist. Bei jeder Komponente muss derselbe Faktor k herauskommen.'},
 {t:'Erster Kandidat',x:'Jede Komponente ist doppelt so groß: parallel.',m:cv(2,'–4',6)+' = 2 · '+cv(1,'–2',3)},
 {t:'Zweiter und dritter Kandidat',x:'Bei (–2|–4|–6) wäre der Faktor einmal –2 und einmal 2, bei (1|–4|9) einmal 1, dann 2, dann 3. Beide nicht parallel.'},
 {t:'Länge von a',m:'|a| = √(1² + (–2)² + 3²) = √14'},
 {t:'Gleich lang?',x:'Beim Quadrieren fallen die Vorzeichen weg. Deshalb hat (–1|–2|–3) dieselbe Länge wie a.',m:'√((–1)² + (–2)² + (–3)²) = √14'},
 {t:'Doppelt so lang?',x:'Doppelt so lang wie a wäre 2 · √14 = √56.',m:'|(2|–2|6)| = √(4 + 4 + 36) = √44 ≠ √56'}]},

/* 4 Normalvektor */
A4:{viz:h=>B(h,{W:440,H:320,x0:-6,x1:6,y0:-3,y1:10.5,l:24,r:10,t:10,b:22,label:'Zwei Vektoren und ihr Skalarprodukt',init:V=>{V.axes([-6,-4,-2,0,2,4,6],[-2,0,2,4,6,8,10],'x','y')}}),steps:[
 {t:'Normal heißt Skalarprodukt 0',x:'Zwei Vektoren stehen genau dann normal aufeinander, wenn ihr Skalarprodukt 0 ist.',
  a:V=>{V.arrow(0,0,4,2,{c:PEN});V.text(4,2,'a',{c:PEN,it:1,dx:6,dl:.4})}},
 {t:'Ausprobieren',x:'Ziehen Sie b₂. Erst bei einem Wert stehen die beiden Pfeile im rechten Winkel.',
  ctl:{label:'b₂',min:-3,max:10,step:1,val:2,on:(V,v)=>{V.arrow(0,0,-4,v,{c:HI,an:''});V.text(-4,v,'b',{c:HI,it:1,dx:-14,an:''});const s=-16+2*v;V.box(-5.6,9.6,'a · b = –16 + 2 · '+nf(v)+' = '+nf(s),{c:s===0?PEN:INK,an:'',wd:210});if(s===0){const u=[4,2],w=[-4,8],L1=Math.hypot(...u),L2=Math.hypot(...w),e=0.7;V.poly([[u[0]/L1*e,u[1]/L1*e],[u[0]/L1*e+w[0]/L2*e,u[1]/L1*e+w[1]/L2*e],[w[0]/L2*e,w[1]/L2*e]],{open:1,c:PEN,an:''})}}}},
 {t:'Rechnen statt probieren',m:'4 · (–4) + 2 · b₂ = 0 &nbsp;⇒&nbsp; 2 · b₂ = 16 &nbsp;⇒&nbsp; b₂ = 8',
  a:V=>{V.arrow(0,0,-4,8,{c:HI});V.text(-4,8,'b',{c:HI,it:1,dx:-14,dl:.4});const e=0.8,u=[4/Math.hypot(4,2),2/Math.hypot(4,2)],w=[-4/Math.hypot(4,8),8/Math.hypot(4,8)];V.poly([[u[0]*e,u[1]*e],[u[0]*e+w[0]*e,u[1]*e+w[1]*e],[w[0]*e,w[1]*e]],{open:1,c:PEN,dl:.8})}},
 {t:'Probe',m:cv(4,2)+' · '+cv('–4',8)+' = –16 + 16 = 0'}]},

/* 5 Dreiecke */
A5:{viz:h=>B(h,{W:280,H:200,x0:0,x1:280,y0:0,y1:200,l:0,r:0,t:0,b:0,label:'Zwei rechtwinkelige Dreiecke mit gemeinsamer Seite y',init:V=>{V.poly([[40,30],[112,30],[112,160],[240,160],[112,30]],{open:1,an:''});V.line(40,30,112,160,{an:'',w:1.8});V.poly([[100,30],[100,42],[112,42]],{open:1,an:'',w:1});V.poly([[112,148],[124,148],[124,160]],{open:1,an:'',w:1});[[68,38,'α'],[200,144,'β'],[72,10,'x'],[118,90,'y'],[172,168,'z']].forEach(q=>V.text(q[0],q[1],q[2],{it:1,fs:13,an:''}))}}),steps:[
 {t:'Plan',x:'x und z liegen in verschiedenen Dreiecken. Die gemeinsame Seite y verbindet sie: erst y aus z und β, dann x aus y und α.',a:V=>{V.line(112,30,112,160,{c:HI,w:3.5})}},
 {t:'Oberes Dreieck',x:'Von β aus ist y die Gegenkathete und z die Ankathete.',m:'tan(β) = '+OM.fr('y','z')+' &nbsp;⇒&nbsp; y = z · tan(β)',a:V=>{V.poly([[112,30],[112,160],[240,160]],{fill:'rgba(180,83,42,.18)',c:'none'})}},
 {t:'Unteres Dreieck',x:'Von α aus ist y die Gegenkathete und x die Ankathete.',m:'tan(α) = '+OM.fr('y','x')+' &nbsp;⇒&nbsp; x = '+OM.fr('y','tan(α)'),a:V=>{V.poly([[40,30],[112,30],[112,160]],{fill:'rgba(31,79,191,.16)',c:'none'})}},
 {t:'Einsetzen',x:'In der Formel stehen nur noch α, β und z, wie verlangt.',m:'x = '+OM.fr('z · tan(β)','tan(α)')}]},

/* 6 Einheitskreis */
A6:{viz:h=>B(h,{W:320,H:300,x0:-1.35,x1:1.35,y0:-1.27,y1:1.27,l:8,r:8,t:8,b:8,label:'Einheitskreis mit 73 Grad',init:V=>{V.line(-1.3,0,1.3,0,{an:'',w:1.2});V.line(0,-1.22,0,1.22,{an:'',w:1.2});V.circ(0,0,1,{an:''});const c=Math.cos(73*Math.PI/180),s=Math.sin(73*Math.PI/180);V.line(0,0,c,s,{an:'',w:1.6});V.arc(0,0,0.18,0,73,{an:'',w:1.2});V.text(0.2,0.08,'73°',{fs:10,an:''});V.pt(c,s,{an:'',r:4});[[1.03,-0.1,'1'],[-1.12,-0.1,'–1'],[0.04,1.06,'1']].forEach(q=>V.text(q[0],q[1],q[2],{fs:11,an:''}))}}),steps:[
 {t:'Was ist sin(α) im Einheitskreis?',x:'Der Sinus ist die y-Koordinate des Punkts am Kreis, also seine Höhe.',a:V=>{const c=Math.cos(73*Math.PI/180),s=Math.sin(73*Math.PI/180);V.line(c,0,c,s,{c:HI,w:3.5});V.text(c,s/2,'sin(73°)',{c:HI,dx:8,fs:12,dl:.5})}},
 {t:'Dieselbe Höhe suchen',x:'Eine waagrechte Linie durch den Punkt trifft den Kreis ein zweites Mal, gespiegelt an der y-Achse.',a:V=>{const c=Math.cos(73*Math.PI/180),s=Math.sin(73*Math.PI/180);V.line(c,s,-c,s,{c:HI,d:'5 4'});V.pt(-c,s,{c:HI,r:5,dl:.6});V.line(-c,0,-c,s,{c:HI,w:3.5,dl:.8})}},
 {t:'Winkel ablesen',x:'Der gespiegelte Punkt gehört zu 180° – 73°. Das liegt zwischen 90° und 360°, wie verlangt.',m:'α = 180° – 73° = 107°',a:V=>{const c=Math.cos(73*Math.PI/180),s=Math.sin(73*Math.PI/180);V.arc(0,0,0.32,0,107,{c:PEN,w:2.4});V.line(0,0,-c,s,{c:PEN,w:2.8,dl:.4});V.text(-0.25,0.4,'α = 107°',{c:PEN,fs:13,w:600,dl:.8})}},
 {t:'Merke',x:'sin(180° – α) = sin(α). Im dritten und vierten Quadranten ist der Sinus negativ, dort gibt es keine zweite Lösung.'}]},

/* 7 Eigenschaften von Funktionen */
A7:{steps:[
 {t:'Konstante absolute Änderung',x:'Wächst x um 1, kommt immer derselbe Wert dazu. Das ist die lineare Funktion.',m:'f₅(x + 1) – f₅(x) = k &nbsp;→ E'},
 {t:'Konstante relative Änderung',x:'Wächst x um 1, wird immer mit demselben Faktor multipliziert. Das ist die Exponentialfunktion.',m:'f₄(x + 1) : f₄(x) = b &nbsp;→ D'},
 {t:'Periodisch',x:'Nur der Sinus wiederholt sich.',m:'f₁(x + 2π) = f₁(x) &nbsp;→ A'},
 {t:'Symmetrisch zur senkrechten Achse',x:'Es muss f(–x) = f(x) gelten. Bei a · x² + c stimmt das, weil (–x)² = x² ist.',m:'f₃(–x) = a · (–x)² + c = f₃(x) &nbsp;→ C'},
 {t:'Übrig',x:'a · x³ + c und a/x sind punktsymmetrisch, nicht achsensymmetrisch. Sie passen zu keiner Eigenschaft.'}]},

/* 8 Lineare Funktion */
A8:{viz:h=>B(h,{W:440,H:280,x0:-8,x1:1,y0:-1,y1:6,l:24,r:10,t:10,b:22,label:'Lineare Funktion mit vier Schritten',init:V=>{V.axes([-8,-7,-6,-5,-4,-3,-2,-1,0,1],[0,1,2,3,4,5,6],'x','y');V.path(x=>0.6*x+5,-8,1,{an:'',w:2});V.text(-7.6,1.0,'f',{it:1,an:''})}}),steps:[
 {t:'Was steht da?',x:'f(b) – f(–6) ist die absolute Änderung von –6 bis b.',a:V=>{V.pt(-6,1.4,{c:HI,lab:'(–6 | f(–6))',dx:4,dy:20})}},
 {t:'Jeder Schritt bringt k',x:'Bei einer linearen Funktion wächst f bei jedem Schritt um 1 nach rechts um genau k.',m:'f(b) – f(–6) = k · (b – (–6)) = k · (b + 6)',
  a:V=>{for(let j=0;j<4;j++){const x=-6+j,y=0.6*x+5;V.line(x,y,x+1,y,{c:PEN,w:2.2,dl:j*.45});V.line(x+1,y,x+1,y+0.6,{c:HI,w:2.6,dl:j*.45+.25});V.text(x+1,y+0.3,'k',{c:HI,dx:5,it:1,fs:12,dl:j*.45+.3})}}},
 {t:'Gleichsetzen',x:'Weil k ≠ 0 ist, darf man durch k dividieren.',m:'k · (b + 6) = 4 · k &nbsp;⇒&nbsp; b + 6 = 4'},
 {t:'Ergebnis',x:'Von –6 aus vier Schritte nach rechts.',m:'b = –2',a:V=>{V.pt(-2,3.8,{c:PEN,lab:'B = (–2 | f(–2))',dx:-60,dy:-12})}}]},

/* 9 Potenzfunktionen */
A9:{viz:h=>B(h,{W:360,H:320,x0:-3.2,x1:3.6,y0:-2.6,y1:3.6,l:12,r:10,t:10,b:12,label:'Graphen von f und g',init:V=>{V.axes([-3,-2,-1,0,1,2,3],[-2,-1,0,1,2,3],'x','',{lab:true});V.path(x=>-2*x**4+1,-1.15,1.15,{an:''});V.path(x=>x**3,-1.35,1.52,{an:''});V.text(-0.95,0.6,'f',{it:1,an:'',dx:-12});V.text(1.3,2.4,'g',{it:1,an:'',dx:8})}}),steps:[
 {t:'Bei x = 0 ablesen',x:'f(0) = b und g(0) = d. Am Graphen: f(0) = 1 und g(0) = 0.',m:'b = 1, d = 0 &nbsp;⇒&nbsp; b = d + 1',a:V=>{V.pt(0,1,{c:HI,lab:'f(0) = 1'});V.pt(0,0,{c:HI,lab:'g(0) = 0',dy:16,dl:.3})}},
 {t:'g festlegen',x:'g geht durch (1|1).',m:'c · 1³ + 0 = 1 &nbsp;⇒&nbsp; c = 1',a:V=>{V.pt(1,1,{c:PEN,lab:'(1|1)'})}},
 {t:'f festlegen',x:'f geht durch (–1|–1).',m:'a · (–1)⁴ + 1 = –1 &nbsp;⇒&nbsp; a = –2',a:V=>{V.pt(-1,-1,{c:PEN,lab:'(–1|–1)',dx:-50,dy:4})}},
 {t:'Vergleichen',x:'Erste Lücke a = –2 · c, zweite Lücke b = d + 1.',m:'a = –2 = –2 · 1 = –2 · c'}]},

/* 10 Bakterienkulturen */
A10:{viz:h=>B(h,{W:440,H:250,x0:-0.25,x1:2.15,y0:0,y1:5,l:6,r:6,t:6,b:24,label:'Faktoren pro Stunde',init:V=>{V.line(0,0.5,2,0.5,{an:'',w:1.4});[0,1,2].forEach(x=>{V.line(x,0.4,x,0.6,{an:''});V.text(x,0.5,x+' h',{a:'middle',dy:16,fs:11,an:''})})}}),steps:[
 {t:'Alles auf eine Stunde umrechnen',x:'Bei einer Exponentialfunktion hilft die Frage: Mit welchem Faktor wird pro Stunde multipliziert?'},
 {t:'Alle 20 Minuten verdoppeln',x:'Das passiert dreimal pro Stunde.',m:'2 · 2 · 2 = 8 &nbsp;⇒&nbsp; f(t) = f(0) · 8ᵗ &nbsp;→ B',a:V=>{for(let j=0;j<3;j++){V.arc(j/3+1/6,4.2,1/6,0,180,{c:HI,dl:j*.35});V.text(j/3+1/6,4.45,'·2',{a:'middle',c:HI,fs:12,dl:j*.35+.2})}V.text(1.05,4.2,'= ·8 pro Stunde',{fs:12,dl:1.1})}},
 {t:'In 2 Stunden verneunfachen',x:'Pro Stunde der Faktor 3, weil 3 · 3 = 9. Nach einer Stunde ist es das Dreifache: Tabelle D.',a:V=>{for(let j=0;j<2;j++){V.arc(j+0.5,3.1,0.5,0,180,{c:PEN,dl:j*.4});V.text(j+0.5,3.6,'·3',{a:'middle',c:PEN,fs:12,dl:j*.4+.2})}}},
 {t:'Pro Stunde um 100 % mehr',x:'Plus 100 % heißt verdoppeln: Faktor 2 pro Stunde.',m:'f(t) = f(0) · 2ᵗ &nbsp;→ A',a:V=>{V.arc(0.5,2.0,0.5,0,180,{c:INK});V.text(0.5,2.5,'·2',{a:'middle',fs:12,dl:.2})}},
 {t:'Alle halbe Stunde verdoppeln',x:'Pro Stunde der Faktor 4, nach zwei Stunden also das 16-Fache. Das zeigt Graph F.',a:V=>{for(let j=0;j<4;j++){V.arc(j/2+0.25,1.1,0.25,0,180,{c:HI,dl:j*.3});V.text(j/2+0.25,1.4,'·2',{a:'middle',c:HI,fs:11,dl:j*.3+.15})}}}]},

/* 11 Kapital */
A11:{viz:h=>B(h,{W:440,H:200,x0:0,x1:440,y0:0,y1:200,l:0,r:0,t:0,b:0,label:'Kapital in den Jahren 0, 2 und 4',init:V=>{[[70,'Jahr 0','K₀ = ?'],[220,'Jahr 2','15 125,00 €'],[370,'Jahr 4','18 301,25 €']].forEach(q=>{V.text(q[0],150,q[1],{a:'middle',fs:12,an:''});V.box(q[0],120,q[2],{a:'middle',wd:110,an:''})})}}),steps:[
 {t:'Gleicher Prozentsatz',x:'Jedes Jahr wird mit demselben Faktor multipliziert. Das Kapital wächst exponentiell.'},
 {t:'Faktor für zwei Jahre',m:'18 301,25 : 15 125 = 1,21',a:V=>{V.arc(295,100,75,0,180,{c:PEN});V.text(295,62,'· 1,21',{a:'middle',c:PEN,fs:13,w:600,dl:.5})}},
 {t:'Faktor pro Jahr',x:'Zwei Jahre hintereinander mit demselben Faktor ergibt 1,21.',m:'a · a = 1,21 &nbsp;⇒&nbsp; a = √1,21 = 1,1, also 10 % pro Jahr'},
 {t:'Zurückrechnen',x:'Von Jahr 2 zwei Jahre zurück heißt durch 1,21 dividieren.',m:'K₀ = 15 125 : 1,21 = 12 500 €',a:V=>{V.arc(145,100,75,0,180,{c:HI});V.text(145,62,': 1,21',{a:'middle',c:HI,fs:13,w:600,dl:.5});V.box(70,120,'12 500,00 €',{a:'middle',wd:110,c:HI,dl:.9})}}]},

/* 12 Halbwertszeit */
A12:{viz:h=>B(h,{W:440,H:250,x0:-0.6,x1:4.6,y0:0,y1:118,l:34,r:8,t:8,b:26,label:'Halbieren bis 6,25 Prozent',init:V=>{V.line(-0.6,0,4.6,0,{an:'',w:1.3});V.bar(0,0.65,100,{an:'',op:.55});V.text(0,100,'100 %',{a:'middle',dy:-6,fs:12,an:''});V.text(0,0,'Start',{a:'middle',dy:16,fs:11,an:''})}}),steps:[
 {t:'Was ist die Halbwertszeit?',x:'Nach jeder Halbwertszeit ist genau die Hälfte übrig.'},
 {t:'Halbieren bis 6,25 %',m:'100 % → 50 % → 25 % → 12,5 % → 6,25 %',a:V=>{[50,25,12.5,6.25].forEach((v,j)=>{V.bar(j+1,0.65,v,{c:j===3?HI:PEN,op:j===3?0.9:0.55,dl:j*.45});V.text(j+1,v,nf(v)+' %',{a:'middle',dy:-6,fs:12,c:j===3?HI:INK,dl:j*.45+.3});V.text(j+1,0,(j+1)+'. HWZ',{a:'middle',dy:16,fs:11,dl:j*.45})})}},
 {t:'Zählen',x:'Viermal halbiert.',m:'t₁ = 4 Halbwertszeiten'},
 {t:'Mit einer Gleichung',x:'In GeoGebra: <span class="b6">Löse(0.5^n = 0.0625)</span>.',m:'0,5ⁿ = 0,0625 &nbsp;⇒&nbsp; n = 4'}]},

/* 13 Absolute und relative Änderung */
A13:{viz:h=>B(h,{W:440,H:270,x0:-0.6,x1:4.2,y0:0,y1:7.8,l:24,r:10,t:10,b:20,label:'Graph von f mit den Stellen a und b',init:V=>{V.axes([],[],'x','f(x)',{grid:false,lab:false});V.path(x=>4+(x-1)+0.3*(x-1)*(x-3)*(x-2),-0.4,4,{an:''});V.line(1,0,1,4,{c:GR,d:'4 4',an:''});V.line(3,0,3,6,{c:GR,d:'4 4',an:''});V.text(1,0,'a',{it:1,a:'middle',dy:14,an:''});V.text(3,0,'b',{it:1,a:'middle',dy:14,an:''})}}),steps:[
 {t:'Absolute Änderung',x:'Der Höhenunterschied zwischen den beiden Punkten. Er gehört zum Pfeil.',m:'f(b) – f(a) = 2',a:V=>{V.line(1,4,3.5,4,{c:GR,d:'4 4'});V.arrow(3.5,4,3.5,6,{c:HI,dl:.3});V.text(3.5,5,'2',{c:HI,dx:8,w:700,dl:.6})}},
 {t:'Relative Änderung',x:'Die absolute Änderung bezogen auf den Anfangswert.',m:OM.fr('f(b) – f(a)','f(a)')+' = 0,5'},
 {t:'f(a) berechnen',m:OM.fr('2','f(a)')+' = 0,5 &nbsp;⇒&nbsp; f(a) = 4',a:V=>{V.pt(1,4,{c:PEN,lab:'f(a) = 4',dx:-62,dy:-8})}},
 {t:'f(b) berechnen',m:'f(b) = 4 + 2 = 6',a:V=>{V.pt(3,6,{c:PEN,lab:'f(b) = 6',dx:-62,dy:-8})}}]},

/* 14 Wassertemperatur */
A14:{viz:h=>B(h,{W:440,H:260,x0:0,x1:24,y0:14,y1:25,l:28,r:10,t:10,b:22,label:'Temperaturverlauf über einen Tag',init:V=>{V.axes([0,3,6,9,12,15,18,21,24],[16,18,20,22,24],'t in h','T in °C');V.path(t=>19+3.5*Math.sin((t-9)*Math.PI/12),0,24,{an:''})}}),steps:[
 {t:'Mittlere Änderungsrate',x:'Das ist der Differenzenquotient: Änderung der Temperatur durch die verstrichene Zeit. Im Bild die Steigung der Sekante.'},
 {t:'Uhrzeiten in Stunden',x:'Eine halbe Stunde ist 0,5 h.',m:'12:00 Uhr → t = 12, &nbsp;15:30 Uhr → t = 15,5',a:V=>{const T=t=>19+3.5*Math.sin((t-9)*Math.PI/12);V.line(12,14,12,T(12),{c:HI,d:'4 4'});V.line(15.5,14,15.5,T(15.5),{c:HI,d:'4 4',dl:.3});V.pt(12,T(12),{c:HI,dl:.2});V.pt(15.5,T(15.5),{c:HI,dl:.5})}},
 {t:'Term aufstellen',m:OM.fr('T(15,5) – T(12)','15,5 – 12')+' = '+OM.fr('T(15,5) – T(12)','3,5'),a:V=>{const T=t=>19+3.5*Math.sin((t-9)*Math.PI/12);V.line(10.5,T(12)+(T(15.5)-T(12))/3.5*(-1.5),17,T(12)+(T(15.5)-T(12))/3.5*5,{c:PEN,w:2.6});V.line(12,T(12),15.5,T(12),{c:GR,d:'4 4',dl:.4});V.text(13.75,T(12),'3,5 h',{a:'middle',dy:14,fs:12,dl:.6})}},
 {t:'Achtung',x:'T(15,30) oder T(15:30) im Term ist falsch. Das Korrekturheft wertet das ausdrücklich nicht als richtig.'}]},

/* 15 Wert einer Stammfunktion */
A15:{viz:h=>B(h,{W:440,H:260,x0:0,x1:6,y0:0,y1:8,l:24,r:10,t:10,b:20,label:'Stammfunktion F zwischen 1 und 5',init:V=>{V.axes([0,1,2,3,4,5,6],[],'x','F(x)',{grid:false});V.path(x=>2+4/(1+Math.exp(2*(x-3))),0.3,5.8,{an:''});V.text(5.6,2.2,'F',{it:1,an:'',dy:-6})}}),steps:[
 {t:'Hauptsatz',x:'Das Integral von 1 bis 5 ist die Änderung der Stammfunktion zwischen 1 und 5.',m:'∫₁⁵ f(x) dx = F(5) – F(1)'},
 {t:'Einsetzen',m:'–4 = b – F(1)',a:V=>{const F=x=>2+4/(1+Math.exp(2*(x-3)));V.pt(5,F(5),{c:PEN,lab:'F(5) = b',dy:-10});V.line(1,F(5),5,F(5),{c:GR,d:'4 4',dl:.3})}},
 {t:'Umformen',m:'F(1) = b + 4',a:V=>{const F=x=>2+4/(1+Math.exp(2*(x-3)));V.pt(1,F(1),{c:HI,lab:'F(1) = b + 4',dl:.1});V.arrow(1,F(1),1,F(5),{c:HI,dl:.4});V.text(1,(F(1)+F(5))/2,'–4',{c:HI,dx:8,w:700,dl:.7})}},
 {t:'Plausibel?',x:'Das Integral ist negativ, also fällt F von 1 bis 5. Dann muss F(1) größer sein als F(5) = b.'}]},

/* 16 Funktion und Ableitungsfunktion */
A16:{viz:h=>B(h,{W:380,H:250,x0:-1,x1:3.3,y0:-0.9,y1:2.6,l:12,r:10,t:10,b:16,label:'Graph von f mit den Nullstellen a und b',init:V=>{V.axes([],[],'x','f(x)',{grid:false,lab:false});V.path(x=>0.35*(x+0.4)*(x-2)**2,-0.62,3.15,{an:''});V.text(-0.4,0,'a',{it:1,dy:15,dx:-4,an:''});V.text(2,0,'b',{it:1,dy:15,dx:-3,an:''});V.text(0,0,'O',{it:1,dy:15,dx:4,an:''});V.text(2.95,1.6,'f',{it:1,an:''})}}),steps:[
 {t:'Was passiert bei b?',x:'Der Graph berührt die x-Achse. Dort liegt eine Nullstelle, die zugleich Tiefpunkt ist.',a:V=>{V.line(1.45,0,2.55,0,{c:HI,w:3.2});V.pt(2,0,{c:HI,dl:.3})}},
 {t:'Die gesuchte Aussage',x:'Bei b ist der Funktionswert 0 und die Steigung 0.',m:'f(b) = 0 = f′(b)'},
 {t:'Bei a',x:'f(a) = 0, aber der Graph steigt dort steil an.',m:'f′(a) > 0 &nbsp;⇒&nbsp; f(a) ≠ f′(a)',a:V=>{const d=x=>0.35*(x-2)*(3*x-1.2);V.line(-0.65,-0.25*d(-0.4),-0.15,0.25*d(-0.4),{c:PEN,w:2.6});V.pt(-0.4,0,{c:PEN,dl:.3})}},
 {t:'Krümmung',x:'Bei 0 ist der Graph nach unten gekrümmt, bei b nach oben.',m:'f″(0) < 0, &nbsp;f″(b) > 0',a:V=>{V.text(0.4,1.0,'∩',{c:PEN,fs:20,w:700});V.text(2,0.55,'∪',{c:PEN,fs:20,w:700,dl:.3})}},
 {t:'Steigung an den übrigen Stellen',x:'Rechts von b steigt f. In der Mitte zwischen a und b fällt f.',m:'f′(b + 1) > 0, &nbsp;f′('+OM.fr('a + b',2)+') < 0',a:V=>{const f=x=>0.35*(x+0.4)*(x-2)**2,d=x=>0.35*(x-2)*(3*x-1.2);V.line(0.55,f(0.8)-0.25*d(0.8),1.05,f(0.8)+0.25*d(0.8),{c:HI,w:2.6});V.pt(0.8,f(0.8),{c:HI,dl:.3})}}]},

/* 17 Verlauf von Graphen */
A17:{viz:h=>B(h,{W:420,H:260,x0:-0.3,x1:5.2,y0:0,y1:3.8,l:20,r:10,t:10,b:16,label:'Ein fallender, positiv gekrümmter Graph mit Tangente',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(x=>3*Math.pow(0.5,x)+0.4,-0.2,5.1,{an:''})}}),steps:[
 {t:'Positiv gekrümmt',x:'Der Graph macht eine Linkskurve. Die Steigung nimmt zu, der Graph liegt über jeder Tangente.'},
 {t:'Ein Graph, der fällt',x:'Ziehen Sie den Punkt. Die Steigung bleibt negativ, wird aber immer größer, von stark fallend zu fast waagrecht. Auch so ein Graph ist positiv gekrümmt, genau wie f₂.',
  ctl:{label:'Stelle',min:0,max:4.8,step:0.2,val:0.4,on:(V,x)=>{const f=t=>3*Math.pow(0.5,t)+0.4,m=-3*Math.log(2)*Math.pow(0.5,x);V.line(x-0.9,f(x)-0.9*m,x+0.9,f(x)+0.9*m,{c:HI,w:2.6,an:''});V.pt(x,f(x),{c:HI,an:''});V.box(2.4,3.6,'Steigung '+nf(m),{c:HI,an:'',wd:130})}}},
 {t:'f₁ und f₂',x:'f₁ ist eine nach oben offene Parabel, also überall positiv gekrümmt. f₂ fällt immer flacher, wie eben gesehen.'},
 {t:'Die anderen',x:'f₃ steigt immer flacher und ist negativ gekrümmt. f₅ ist eine nach unten offene Parabel. f₄ wechselt die Krümmung.'}]},

/* 18 Baumwachstum */
A18:{viz:h=>B(h,{W:440,H:250,x0:0,x1:30,y0:0,y1:0.85,l:30,r:10,t:10,b:22,label:'Wachstumsgeschwindigkeit w',init:V=>{V.axes([0,5,10,15,20,25,30],[0.2,0.4,0.6,0.8],'t in Jahren','w in m/Jahr');V.path(t=>0.6*Math.exp(-(((t-12)/8)**2))+0.1,0,30,{an:''})}}),steps:[
 {t:'Was ist w?',x:'w ist die momentane Änderungsrate der Höhe, also die Ableitung der Höhenfunktion.'},
 {t:'Aus einer Rate die Gesamtänderung',x:'Das Integral einer Änderungsrate liefert die gesamte Änderung. Im Bild ist das die Fläche unter w.',a:V=>{V.area(t=>0.6*Math.exp(-(((t-12)/8)**2))+0.1,10,20,{fill:'rgba(180,83,42,.3)'})}},
 {t:'Grenzen',x:'Gefragt ist der Zeitraum von 10 bis 20 Jahren.',m:'h = ∫₁₀²⁰ w(t) dt',a:V=>{V.line(10,0,10,0.8,{c:HI,d:'4 4'});V.line(20,0,20,0.8,{c:HI,d:'4 4',dl:.2})}},
 {t:'Einheit',x:'Meter pro Jahr mal Jahre ergibt Meter, wie verlangt.'}]},

/* 19 Wahl */
A19:{viz:h=>B(h,{W:440,H:300,x0:0,x1:100,y0:0,y1:100,l:34,r:10,t:10,b:22,label:'Prozentstreifen und Säulen',init:V=>{V.poly([[0,92],[100,92],[100,99],[0,99]],{an:'',fill:'#fff'})}}),steps:[
 {t:'Grenzen am Streifen ablesen',m:'22 %, 52 %, 88 %',a:V=>{[22,52,88].forEach((p,j)=>{V.line(p,90,p,101,{c:HI,w:2.4,dl:j*.25});V.text(p,92,p+' %',{a:'middle',dy:16,fs:11,c:HI,dl:j*.25})})}},
 {t:'Anteile',m:'A 22 %, B 30 %, C 36 %, D 12 %',a:V=>{[[0,22,'A'],[22,52,'B'],[52,88,'C'],[88,100,'D']].forEach((q,j)=>V.text((q[0]+q[1])/2,95.5,q[2]+' '+(q[1]-q[0])+' %',{a:'middle',fs:11,w:600,dl:j*.2}))}},
 {t:'In Stimmen umrechnen',x:'1 % von 250 sind 2,5 Stimmen.',m:'A 55, &nbsp;B 75, &nbsp;C 90, &nbsp;D 30',a:V=>{V.line(4,0,96,0,{w:1.3});[[55,'A'],[75,'B'],[90,'C'],[30,'D']].forEach((q,j)=>{const x=14+j*24;V.bar(x,14,q[0]*0.8,{dl:j*.3});V.text(x,q[0]*0.8,String(q[0]),{a:'middle',dy:-6,fs:12,dl:j*.3+.3});V.text(x,0,q[1],{a:'middle',dy:14,fs:12})})}},
 {t:'Probe',m:'55 + 75 + 90 + 30 = 250'}]},

/* 20 Statistische Kennzahlen */
A20:{viz:h=>B(h,{W:440,H:170,x0:0,x1:10,y0:0,y1:5,l:6,r:6,t:6,b:6,label:'Geordnete Datenliste',init:V=>{['a','10','17','17','19','19','b','25','29','33'].forEach((v,j)=>{V.poly([[j+0.08,2.4],[j+0.92,2.4],[j+0.92,3.6],[j+0.08,3.6]],{an:'',fill:'#fff'});V.text(j+0.5,3,v,{a:'middle',dy:5,fs:14,it:v.length===1,an:''});V.text(j+0.5,1.9,(j+1)+'.',{a:'middle',fs:10,c:GR,an:''})})}}),steps:[
 {t:'Spannweite',x:'Maximum minus Minimum. Sie soll gleich dem Maximum 33 sein.',m:'33 – a = 33 &nbsp;⇒&nbsp; a = 0',a:V=>{V.poly([[0.04,2.35],[0.96,2.35],[0.96,3.65],[0.04,3.65]],{c:HI,w:2.6});V.poly([[9.04,2.35],[9.96,2.35],[9.96,3.65],[9.04,3.65]],{c:HI,w:2.6,dl:.2});V.text(0.5,4.4,'a = 0',{a:'middle',c:HI,fs:13,w:600,dl:.5})}},
 {t:'Median',x:'Bei 10 Werten das Mittel aus dem 5. und 6. Wert. b steht an 7. Stelle und ändert den Median nicht.',m:'(19 + 19) : 2 = 19',a:V=>{V.poly([[4.04,2.35],[5.96,2.35],[5.96,3.65],[4.04,3.65]],{c:PEN,w:2.6});V.text(5,4.4,'Median 19',{a:'middle',c:PEN,fs:13,w:600,dl:.4})}},
 {t:'Arithmetisches Mittel',x:'Es soll auch 19 sein. Die Summe aller 10 Werte muss also 190 sein.',m:'0 + 10 + 17 + 17 + 19 + 19 + b + 25 + 29 + 33 = 169 + b = 190'},
 {t:'b berechnen',x:'Die Liste bleibt geordnet, weil 19 ≤ 21 ≤ 25.',m:'b = 21',a:V=>{V.poly([[6.04,2.35],[6.96,2.35],[6.96,3.65],[6.04,3.65]],{c:HI,w:2.6});V.text(6.5,4.4,'b = 21',{a:'middle',c:HI,fs:13,w:600,dl:.3})}}]},

/* 21 Ereignis und Gegenereignis */
A21:{viz:h=>B(h,{W:360,H:230,x0:0,x1:3,y0:0,y1:3,l:8,r:8,t:8,b:8,label:'Alle Ausgänge beim Ziehen von zwei Karten',init:V=>{V.text(1.3,2.75,'2. Karte',{a:'middle',fs:11,an:''});V.text(0.15,1.2,'1. Karte',{fs:11,an:'',dx:-4})}}),steps:[
 {t:'Alle Ausgänge',x:'Zwei Züge, jeweils rot oder schwarz: vier Ausgänge.',a:V=>{[['r','r',0.9,1.8],['r','s',1.9,1.8],['s','r',0.9,0.8],['s','s',1.9,0.8]].forEach((q,j)=>V.box(q[2],q[3],'('+q[0]+', '+q[1]+')',{a:'middle',wd:70,dl:j*.15}))}},
 {t:'Höchstens 1 rote',x:'0 oder 1 rote Karte. Nur (r, r) gehört nicht dazu. Das ist die erste Lücke.',m:'E = {(r, s), (s, r), (s, s)}',a:V=>{[[1.9,1.8],[0.9,0.8],[1.9,0.8]].forEach((q,j)=>V.box(q[0],q[1],j===0?'(r, s)':j===1?'(s, r)':'(s, s)',{a:'middle',wd:70,c:PEN,fill:'#E3EBFF',dl:j*.15}))}},
 {t:'Gegenereignis',x:'Alles, was nicht in E liegt: (r, r). Beide Karten sind rot, keine ist schwarz. Das ist die zweite Lücke.',a:V=>{V.box(0.9,1.8,'(r, r)',{a:'middle',wd:70,c:HI,fill:'#FBE6DC'})}}]},

/* 22 Lotterie */
A22:{viz:h=>B(h,{W:440,H:220,x0:0,x1:10,y0:0,y1:5,l:6,r:6,t:6,b:6,label:'Pfad zu den Zahlen 5 und 27',init:V=>{V.box(0.9,2.5,'41 Kugeln',{a:'middle',wd:84,an:''})}}),steps:[
 {t:'Was ist noch da?',x:'Vier Zahlen sind gezogen, es bleiben 45 – 4 = 41 Kugeln. Darunter sind die 5 und die 27.'},
 {t:'Fünfte Zahl',x:'Sie muss 5 oder 27 sein: 2 günstige von 41.',a:V=>{V.line(1.8,2.5,4.4,3.6,{c:PEN});V.text(3.1,3.25,'2/41',{c:PEN,fs:13,w:600,dy:-6,dl:.4});V.box(5.3,3.6,'5 oder 27',{a:'middle',wd:84,c:PEN,dl:.6});V.line(1.8,2.5,4.4,1.4,{c:GR,d:'4 4'});V.text(5,1.4,'andere Zahl',{fs:11,c:GR,dl:.4})}},
 {t:'Sechste Zahl',x:'Jetzt muss genau die andere kommen: 1 von 40.',a:V=>{V.line(6.2,3.6,8.2,3.6,{c:HI});V.text(7.2,3.6,'1/40',{a:'middle',dy:-8,c:HI,fs:13,w:600,dl:.4});V.box(9.05,3.6,'beide',{a:'middle',wd:62,c:HI,dl:.6})}},
 {t:'Pfadregel',x:'Entlang des Pfads multiplizieren.',m:OM.fr(2,41)+' · '+OM.fr(1,40)+' = '+OM.fr(1,820)+' ≈ 0,12 %'}]},

/* 23 Glücksspiel */
A23:{viz:h=>B(h,{W:440,H:250,x0:0,x1:10,y0:0,y1:5.6,l:30,r:10,t:10,b:22,label:'Beiträge zum Erwartungswert',init:V=>{V.axes([],[1,2,3,4,5],'','Euro',{grid:true});[[2,'0 · 0,5'],[4.5,'5 · 0,4'],[7,'25 · 0,1']].forEach(q=>V.text(q[0],0,q[1],{a:'middle',dy:14,fs:11,an:''}))}}),steps:[
 {t:'Erwartete Auszahlung',x:'Jeder Betrag mal seine Wahrscheinlichkeit, dann addieren.',m:'E(X) = 0 · 0,5 + 5 · 0,4 + 25 · 0,1 = 4,5 €',a:V=>{V.bar(4.5,1.4,2,{dl:.1});V.bar(7,1.4,2.5,{dl:.4});V.text(4.5,2,'2',{a:'middle',dy:-6,dl:.3});V.text(7,2.5,'2,5',{a:'middle',dy:-6,dl:.6});V.line(1,4.5,9.5,4.5,{c:PEN,d:'5 4',dl:.8});V.text(9.5,4.5,'4,5',{c:PEN,a:'end',dy:-6,w:600,dl:1})}},
 {t:'Reingewinn',x:'Der Einsatz a wird immer bezahlt. Er zieht den Erwartungswert um a nach unten.',m:'E(Reingewinn) = 4,5 – a'},
 {t:'Gleichung',m:'4,5 – a = –0,5 &nbsp;⇒&nbsp; a = 5 €',a:V=>{V.arrow(8.8,4.5,8.8,0.1,{c:HI});V.text(8.8,2.3,'– a',{c:HI,dx:8,w:700,dl:.4})}},
 {t:'Deutung',x:'Im Schnitt verliert Charlie 50 Cent pro Spiel.'}]},

/* 24 Farbfehlsichtigkeit */
A24:{viz:h=>B(h,{W:440,H:250,x0:-0.7,x1:6.7,y0:0,y1:0.7,l:34,r:10,t:10,b:22,label:'Binomialverteilung mit n = 6 und p = 0,08',init:V=>{V.axes([0,1,2,3,4,5,6],[0.2,0.4,0.6],'k','P(X = k)');}}),steps:[
 {t:'Modell',x:'X ist die Anzahl der farbfehlsichtigen Männer unter 6. Unabhängig, jedes Mal p = 0,08: binomialverteilt.',a:V=>{const P=k=>[1,6,15,20,15,6,1][k]*0.08**k*0.92**(6-k);for(let k=0;k<=6;k++)V.bar(k,0.6,P(k),{dl:k*.12})}},
 {t:'Mehr als 3',x:'Gesucht sind die Balken bei 4, 5 und 6. Sie sind so klein, dass man sie kaum sieht.',m:'P(X ≥ 4) = P(X = 4) + P(X = 5) + P(X = 6)',a:V=>{V.poly([[3.6,0],[6.5,0],[6.5,0.12],[3.6,0.12]],{c:HI,w:2.4});V.text(5,0.12,'X ≥ 4',{a:'middle',dy:-6,c:HI,w:600,dl:.3})}},
 {t:'Jeder Summand',x:'Anzahl der Anordnungen mal Wahrscheinlichkeit einer Anordnung. Die erste Zeile ist genau das.',m:'('+cv(6,4)+') · 0,08⁴ · 0,92² + ('+cv(6,5)+') · 0,08⁵ · 0,92 + 0,08⁶'},
 {t:'Die letzte Zeile',x:'Dieselbe Rechnung, nur die Binomialkoeffizienten ausgerechnet: (6 über 4) = 15, (6 über 5) = 6, und 0,92⁰ = 1.'},
 {t:'Die anderen',x:'Ohne Binomialkoeffizienten fehlen die Anordnungen. (4 über 6) gibt es nicht. Die vierte Zeile vertauscht 0,08 und 0,92.'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2026-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));

/* GK-Vorschläge für Teil 2 (OpenMath, mit Stern) */
const GK2={"25a1": "FA 1.8*", "25a2": "AG 2.1*", "25b1": "AG 4.1*", "25c1": "AN 1.3*", "26a1": "FA 5.2*", "26a2": "AN 1.1*", "26b1": "WS 3.2*", "26c1": "AN 4.3*", "27a1": "AN 4.3*", "27a2": "WS 2.3*", "27b1": "AN 4.3*", "27c1": "AG 3.1*", "28a1": "AN 3.3*", "28a2": "FA 6.2*", "28b1": "WS 1.1*", "28b2": "FA 2.2*"};
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(!it.gk&&GK2[it.id])it.gk=GK2[it.id]}));
})();
