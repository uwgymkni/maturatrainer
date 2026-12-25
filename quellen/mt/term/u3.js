/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Haupttermin 03.05.2023 (OpenMath). Aufbau wie q3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const h12=t=>100+60*Math.sin(Math.PI*t/6),f17=x=>-0.6*x*x*(x-3),f18=x=>-x*(x*x-16)/8,M7=x=>-(x*x*x*x)/40+0.45*x*x-1;
const bin=(n,p,k)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return c*Math.pow(p,k)*Math.pow(1-p,n-k)};
const E={
A1:{steps:[{t:'Ausrechnen',m:'–√100 = –10 &nbsp; √(9/2) ≈ 2,121… &nbsp; √15 ≈ 3,873…',x:'–10 ist ganz. Die beiden anderen Wurzeln sind irrational.'},{t:'Mengen',m:'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ',x:'Jede rationale Zahl ist reell. √–4 gibt es in ℝ nicht.'}]},
A2:{steps:[{t:'Anteile',m:fr(1,5)+' zu x, &nbsp; '+fr(4,5)+' zu 0,95 · x'},{t:'Gewichtetes Mittel',m:fr(1,5)+' · x + '+fr(4,5)+' · 0,95 · x = 0,96 · x'}]},
A3:{viz:h=>B(h,{W:340,H:220,x0:0,x1:80,y0:0,y1:80,label:'Zwei Bedingungen',init:V=>V.axes([20,40,60,80],[20,40,60,80],'x (Johannisbeeren)','y (Kiwis)')}),steps:[
 {t:'Menge',m:'x + y = 75',a:V=>V.line(0,75,75,0,{c:PEN,w:3})},
 {t:'Vitamin C',m:'1,77 · x + 0,46 · y = 100',a:V=>V.line(35.7,80,56.5,0,{c:HI,w:3})},
 {t:'Schnittpunkt',m:'x = 50, y = 25',a:V=>V.pt(50,25,{c:INK,lab:'(50 | 25)'})}]},
A4:{viz:h=>B(h,{W:300,H:220,x0:-3,x1:3,y0:-4,y1:1,label:'Vektoren an P',init:V=>{V.arrow(0,0,2,0,{an:''});V.arrow(0,0,0,-3,{an:''});V.text(1,0,'a',{dy:-8,it:1,an:''});V.text(0,-1.5,'c',{dx:-12,it:1,an:''});V.pt(0,0,{lab:'P',an:''})}}),steps:[
 {t:'Umformen',m:vec('b')+' = '+vec('c')+' – '+vec('a'),x:'Von der Spitze von a zur Spitze von c.',a:V=>V.arrow(2,0,0,-3,{c:GR})},
 {t:'Verschieben',x:'Derselbe Pfeil, angesetzt in P: 2 nach links, 3 nach unten.',a:V=>V.arrow(0,0,-2,-3,{c:PEN,w:3})}]},
A5:{steps:[{t:'Richtungen parallel',m:'(a | 2) = 2 · (1 | 1) &nbsp;⇒&nbsp; a = 2'},{t:'Punkt auf g',m:'(2 | b) = (1 | 0) + 1 · (1 | 1) &nbsp;⇒&nbsp; b = 1'}]},
A6:{steps:[{t:'Seiten zu α',m:'gegenüber: 15, &nbsp; anliegend: 36, &nbsp; Hypotenuse: 39'},{t:'Prüfen',m:'sin(α) = '+fr(15,39)+' = '+fr(5,13)+', &nbsp; cos(90° – α) = sin(α) = '+fr(15,39)}]},
A7:{viz:h=>B(h,{W:300,H:260,x0:-4.4,x1:4.4,y0:-4.4,y1:4.4,label:'Symmetrische Polynomfunktion',init:V=>V.axes([-4,-3,-2,-1,1,2,3,4],[-4,-2,2,4],'x','f(x)')}),steps:[
 {t:'Spiegeln',x:'Maximum bei –3, symmetrisch zur senkrechten Achse: auch bei 3.',a:V=>{V.pt(-3,M7(-3),{c:PEN});V.pt(3,M7(3),{c:PEN})}},
 {t:'Dazwischen',x:'Zwischen zwei Hochpunkten liegt ein Tiefpunkt, hier bei 0.',a:V=>V.pt(0,M7(0),{c:HI})},
 {t:'Form „M“',a:V=>V.path(M7,-4,4,{c:PEN})}]},
A8:{viz:h=>B(h,{W:320,H:220,x0:0,x1:210,y0:0,y1:11,label:'Kerzenlänge',init:V=>V.axes([40,80,120,160,200],[2,4,6,8,10],'t in min','L(t)')}),steps:[
 {t:'Zwei Punkte',m:'(0 | 10) und (120 | 4)',a:V=>{V.pt(0,10,{c:PEN});V.pt(120,4,{c:PEN})}},
 {t:'Gerade',m:'k = '+fr('4 – 10',120)+' = –'+fr(1,20)+' &nbsp;⇒&nbsp; L(t) = 10 – '+fr(1,20)+' · t',a:V=>V.line(0,10,200,0,{c:HI,w:3})}]},
A9:{viz:h=>B(h,{W:300,H:220,x0:-2,x1:2,y0:-2.5,y1:4,label:'Parabel',init:V=>V.axes([-1,1],[-2,2,4],'x','f(x)')}),steps:[
 {t:'Scheitel',m:'f(0) = b = –2',a:V=>V.pt(0,-2,{c:PEN,lab:'S'})},
 {t:'Punkt P',m:'a · 1 – 2 = 0 &nbsp;⇒&nbsp; a = 2',a:V=>{V.pt(1,0,{c:HI,lab:'P'});V.path(x=>2*x*x-2,-1.75,1.75,{c:PEN})}}]},
A10:{steps:[{t:'Ungerader Grad',x:'Grad 3: Ein Ende oben, eines unten, also mindestens eine Nullstelle.'},{t:'Wendestellen',x:'Grad 5: f″ hat Grad 3, also mindestens eine Nullstelle mit Vorzeichenwechsel. Gegenbeispiele für den Rest: x² + 1, x⁴.'}]},
A11:{steps:[{t:'Faktor',m:'(1 + i)<sup>6</sup> = 1,0862'},{t:'Wurzel',m:'i = 1,0862<sup>1/6</sup> – 1 ≈ 0,0138 = 1,38 %'}]},
A12:{viz:h=>B(h,{W:330,H:220,x0:0,x1:13,y0:0,y1:180,label:'Höhe der Rotorspitze',init:V=>{V.axes([3,6,9,12],[40,80,120,160],'t in s','h(t)');V.path(h12,0,13,{an:''})}}),steps:[
 {t:'Durchmesser',m:'160 – 40 = 120 m',a:V=>{V.pt(3,160,{c:PEN});V.pt(9,40,{c:PEN});V.line(3,40,3,160,{c:PEN,w:2})}},
 {t:'Umdrehung',m:'eine Periode = 12 s',a:V=>V.line(0,100,12,100,{c:HI,w:3})}]},
A13:{steps:[{t:'Differenzenquotient',m:fr('f(x<sub>1</sub>) – f(5)','x<sub>1</sub> – 5')+', &nbsp; '+fr('f(5 + h) – f(5)','h'),x:'Im Nenner steht der Abstand der x-Werte.'},{t:'Grenzwert',x:'x<sub>1</sub> → 5 bzw. h → 0 lässt den Abstand gegen 0 gehen.'}]},
A14:{steps:[{t:'Bedeutung von v′',x:'v′ ist die Änderungsrate der Geschwindigkeit, also die Beschleunigung.'},{t:'v′ &gt; 0',x:'Die Radfahrerin wird in den ersten 6 Sekunden schneller.'}]},
A15:{steps:[{t:'Integrieren',m:'0,001 · x<sup>3</sup> – 3 · x<sup>2</sup> + 3 500 · x + C'},{t:'Fixkosten',m:'K(0) = C = 200 000'}]},
A16:{viz:h=>B(h,{W:320,H:240,x0:-3.5,x1:4.5,y0:-3.5,y1:3.5,label:'f′ und f',init:V=>{V.axes([-3,-2,-1,1,2,3,4],[-3,-2,-1,1,2,3],'x','');V.line(-3.4,-2,4.4,-2,{an:'',w:3})}}),steps:[
 {t:'Startpunkt',m:'f(0) = 2',a:V=>V.pt(0,2,{c:PEN})},
 {t:'Steigung –2',x:'Pro Schritt nach rechts 2 nach unten.',a:V=>V.line(-0.7,3.4,2.7,-3.4,{c:PEN,w:3})}]},
A17:{viz:h=>B(h,{W:320,H:220,x0:-0.8,x1:3.5,y0:-0.6,y1:2.8,label:'NEW am Graphen',init:V=>{V.axes([],[],'x','f(x)');V.path(f17,-0.7,3.15,{an:''})}}),steps:[
 {t:'0 und x₂',x:'Tiefpunkt bei 0 (C), Hochpunkt bei x₂ (A).',a:V=>{V.pt(0,0,{c:PEN,lab:'C'});V.pt(2,f17(2),{c:PEN,lab:'A'})}},
 {t:'x₁ und x₃',x:'Wendepunkt bei x₁, dort steigt f (F). Bei x₃ fällt f und ist rechtsgekrümmt (B).',a:V=>{V.pt(1,f17(1),{c:HI,lab:'F'});V.pt(3,0,{c:HI,lab:'B'})}}]},
A18:{viz:h=>B(h,{W:320,H:240,x0:-5.5,x1:5.5,y0:-4,y1:4,label:'Zwei gleiche Flächen',init:V=>{V.axes([-4,4],[],'x','');V.path(f18,-5,5,{an:''})}}),steps:[
 {t:'Rechts',x:'∫ von 0 bis 4 ist positiv: eine Fläche.',a:V=>V.area(f18,0,4,{fill:'rgba(31,79,191,.3)'})},
 {t:'Links',x:'∫ von –4 bis 0 ist negativ. Minus davor macht es positiv.',a:V=>V.area(f18,-4,0,{fill:'rgba(180,83,42,.3)'})},
 {t:'Ganz',x:'∫ von –4 bis 4 ist 0: Die beiden Teile heben sich auf.'}]},
A19:{steps:[{t:'Summen',m:'40 · 2 280,50 = 91 220, &nbsp; 26 · 2 200 = 57 200'},{t:'Erste Abteilung',m:'(91 220 – 57 200) : 14 = 2 430 €'}]},
A20:{steps:[{t:'Als Listen',m:'X &lt; 3 = {0, 1, 2}, &nbsp; X &gt; 3 = {4, 5, 6, 7}'},{t:'Zuordnen',m:'C, F, A, E',x:'X ≥ 3 = X &gt; 2; X ≤ 3 ist das Gegenereignis von X &gt; 3.'}]},
A21:{steps:[{t:'Gegenereignis',m:'beide „2“: '+fr(3,8)+' · '+fr(2,7)+' = '+fr(6,56)},{t:'Ergebnis',m:'1 – '+fr(6,56)+' = '+fr(25,28)+' ≈ 0,893'}]},
A22:{steps:[{t:'Wert',m:PK.binom(8,3)+' = 56',x:'Größer als 1: keine Wahrscheinlichkeit.'},{t:'Bedeutung',x:'Anzahl der Möglichkeiten, 3 der 8 Stellen mit 1 zu besetzen.'}]},
A23:{steps:[{t:'Sektoren',m:'3 × a, 3 × 0, 1 × 2a, 1 × 4a'},{t:'Erwartungswert',m:fr('9a',8)+' = 4,5 &nbsp;⇒&nbsp; a = 4'}]},
A24:{viz:h=>B(h,{W:340,H:200,x0:-0.6,x1:8.6,y0:0,y1:0.32,l:30,label:'Binomialverteilungen',init:V=>V.axes([0,1,2,3,4,5,6,7,8],[0.1,0.2,0.3],'k','')}),steps:[
 {t:'p = 0,5',x:'Symmetrisch, ein Gipfel bei 4: X₃.',a:V=>{for(let k=0;k<=8;k++)V.bar(k-0.2,0.35,bin(8,0.5,k),{c:PEN})}},
 {t:'p = 0,6',x:'Gipfel bei 5, leicht schief: X₅.',a:V=>{for(let k=0;k<=8;k++)V.bar(k+0.2,0.35,bin(8,0.6,k),{c:HI})}}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2023-05'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
