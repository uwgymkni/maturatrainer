/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 10.01.2025 (OpenMath). Aufbau wie m3.js. */
(function(){
const {cv}=PK,vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)',GRID='rgba(31,42,68,.13)';

const E={
A1:{viz:h=>B(h,{W:440,H:120,x0:-1.6,x1:0.6,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zahlengerade von –1 bis 0',init:V=>{V.line(-1.5,1,0.5,1,{an:'',w:1.4,c:GR});[-1,0].forEach(x=>V.text(x,1,String(x).replace('-','–'),{a:'middle',dy:16,fs:11,an:''}))}}),steps:[
 {t:'Beide Mengen',x:'A: alle reellen Zahlen zwischen –1 und 0. B: nur die rationalen. Die Grenzen gehören nicht dazu.',a:V=>{V.line(-1,1,0,1,{c:PEN,w:6});[-1,0].forEach(x=>V.add('<circle cx="'+V.sx(x)+'" cy="'+V.sy(1)+'" r="6" fill="#fff" stroke="'+PEN+'" stroke-width="2.4"/>'))}},
 {t:'B liegt in A, beide in ℂ',x:'Jede rationale Zahl ist reell. ℚ ⊂ ℝ ⊂ ℂ.'},
 {t:'Gegenbeispiele',x:'–0,6 + (–0,7) = –1,3 liegt außerhalb. (–0,5) · (–0,5) = 0,25 ist positiv.',a:V=>{V.pt(-1.3,1,{c:HI,lab:'–1,3',dy:-10});V.pt(0.25,1,{c:HI,lab:'0,25',dy:-10})}}]},
A2:{viz:h=>B(h,{W:380,H:240,x0:0,x1:300,y0:0,y1:190,l:0,r:0,t:0,b:0,label:'Kasten in Kipplage',init:V=>{V.line(10,10,290,10,{an:'',w:2});V.line(10,180,290,180,{an:'',w:2});V.poly([[150,40],[210,40],[210,180],[150,180]],{an:'',c:INK,w:1.6})}}),steps:[
 {t:'Diagonale',x:'Beim Kippen zeigt die Diagonale des Kastens kurz senkrecht nach oben.',a:V=>{V.line(150,180,210,40,{c:PEN,w:3});V.text(188,108,'d',{c:PEN,it:1,dx:6})}},
 {t:'Pythagoras',m:'d<sup>2</sup> = h<sup>2</sup> + 50<sup>2</sup>'},
 {t:'2 cm Abstand',m:'d = H – 2 &nbsp;⇒&nbsp; h = √((H – 2)<sup>2</sup> – 50<sup>2</sup>)',a:V=>{V.line(270,10,270,180,{c:HI,w:2});V.text(274,96,'H',{c:HI,it:1})}}]},
A3:{steps:[
 {t:'Koordinaten der Punkte',x:'Radius 2 cm: A liegt auf der y-Achse, B 6 cm hoch über der x-Achse.',m:'A = (0 | 2 | 0), &nbsp;B = (2 | 0 | 6)'},
 {t:'Spitze minus Schaft',m:vec('AB')+' = B – A = '+cv(2,'–2',6)}]},
A4:{steps:[
 {t:'Komponenten',m:vec('AB')+' = '+cv('–2 – x','y – 3')+' = '+cv(5,6)},
 {t:'Lösen',m:'–2 – x = 5 ⇒ x = –7, &nbsp;y – 3 = 6 ⇒ y = 9'}]},
A5:{steps:[
 {t:'Bedingungen',x:'Ident heißt: gleiche Richtung und ein gemeinsamer Punkt.'},
 {t:'Punkt prüfen',m:cv(2,5,1)+' + t · '+cv(6,0,'–4')+' = '+cv('–10',5,9)+' für t = –2',x:'Die beiden anderen Punkte haben nicht y = 5.'},
 {t:'Richtung prüfen',m:cv('–9',0,6)+' = –1,5 · '+cv(6,0,'–4')}]},
A6:{viz:h=>B(h,{W:380,H:200,x0:0,x1:320,y0:0,y1:150,l:0,r:0,t:0,b:0,label:'Steigungsdreieck der Piste',init:V=>{V.poly([[20,20],[290,20],[290,120]],{an:'',c:INK,w:1.6})}}),steps:[
 {t:'Hypotenuse',x:'Die 4 000 m lange Piste ist die schräge Seite.',a:V=>{V.line(20,20,290,120,{c:PEN,w:4});V.text(150,82,'4 000 m',{c:PEN,dy:14})}},
 {t:'Gegenkathete',m:'2 023 – 673 = 1 350 m',a:V=>{V.line(290,20,290,120,{c:HI,w:4});V.text(294,70,'1 350 m',{c:HI})}},
 {t:'Sinus',m:'sin(α) = '+fr('1 350','4 000')+' ⇒ α ≈ 19,7°'}]},
A7:{steps:[
 {t:'Faktoren',x:'P ist proportional zu ϱ, zu r<sup>2</sup> und zu v<sup>3</sup>.'},
 {t:'Prüfen',m:'v · 3: 3<sup>3</sup> = 27 ✓ &nbsp; ϱ · 0,75, v · 2: 0,75 · 8 = 6 ✓',x:'r · 2, v · 2: 4 · 8 = 32. r · 3, v : 2: 9 : 8. Mehr Dichte, mehr Leistung.'}]},
A8:{steps:[
 {t:'x + h einsetzen',m:'(x + h) + a = f(x) + h &nbsp; a · (x + h) = f(x) + a · h'},
 {t:'Exponentiell und konstant',m:'a<sup>x + h</sup> = a<sup>x</sup> · a<sup>h</sup> &nbsp; f(x + h) = a = f(x)'}]},
A9:{viz:h=>B(h,{W:360,H:300,x0:-7.6,x1:7.6,y0:-5.6,y1:5.6,l:10,r:10,t:10,b:10,label:'Graph von f und mögliche Graphen von g',init:V=>{V.axes([-6,-4,-2,2,4,6],[-4,-2,2,4],'x','y');V.path(x=>0.5*x-1,-7.4,7.4,{an:''})}}),steps:[
 {t:'Steigung von f',x:'Pro Schritt nach rechts steigt f um 0,5.',m:'f(x + 1) – f(x) = 0,5',a:V=>{V.line(2,0,4,0,{c:PEN,w:3});V.line(4,0,4,1,{c:PEN,w:3});V.text(4,0.5,'+1',{c:PEN,dx:6})}},
 {t:'Bedingung für g',m:'g(x + 1) – g(x) &gt; 2 · 0,5 = 1',x:'g braucht eine Steigung größer als 1. Der Startwert ist egal.',a:V=>{V.path(x=>1.5*x-1,-3,4.2,{c:HI,w:3})}}]},
A10:{steps:[
 {t:'Grad 3',x:'f′ ist quadratisch: 0 oder 2 Extremstellen. Mit zwei Extremstellen kann der Graph die x-Achse trotzdem nur einmal schneiden.'},
 {t:'Grad 4',x:'f′ hat Grad 3: 1 oder 3 Extremstellen. Mit genau einer, etwa x<sup>4</sup> – 1, gibt es zwei Nullstellen.'},
 {t:'Was nicht geht',x:'Grad 3 mit genau einer Extremstelle, Grad 4 mit keiner oder genau zwei Extremstellen.'}]},
A11:{steps:[
 {t:'Faktor',m:'24 : 3 = 8 = 2<sup>3</sup>'},
 {t:'Verdopplungen',x:'Drei Verdopplungen in 15 Jahren.',m:'15 : 3 = 5 Jahre'}]},
A12:{viz:h=>B(h,{W:420,H:200,x0:-4.4*Math.PI,x1:4.4*Math.PI,y0:-2.6,y1:2.8,l:10,r:10,t:10,b:10,label:'Sinusgraph',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(x=>-2*Math.sin(x/2),-4.3*Math.PI,4.3*Math.PI,{an:''})}}),steps:[
 {t:'a < 0',x:'sin(b · x) steigt bei 0. Hier fällt der Graph bei 0.',a:V=>{V.pt(0,0,{c:HI});V.arrow(0,0,1.2,-1.2,{c:HI,w:3})}},
 {t:'b < 1',x:'Eine volle Periode reicht von 0 bis 4π. Länger als 2π heißt b &lt; 1.',m:'4π = '+fr('2π','b')+' ⇒ b = '+fr(1,2),a:V=>{V.line(0,-2.3,4*Math.PI,-2.3,{c:PEN,w:3})}}]},
A13:{steps:[
 {t:'Bezugswert',x:'Alter Kontostand 187,50 €.'},
 {t:'Relative Änderung',m:fr('37,50','187,50')+' = 0,2 = 20 %'}]},
A14:{viz:h=>B(h,{W:340,H:260,x0:-0.2,x1:3.2,y0:-0.3,y1:5.8,l:24,r:10,t:10,b:20,label:'Sekante durch P',init:V=>{V.axes([1,2,3],[1,2,3,4,5],'x','f(x)');V.path(x=>1+4*x-x*x,0,3,{an:''});V.pt(0,1,{lab:'P',an:''})}}),steps:[
 {t:'Sekante mit Steigung 2',x:'Der Differenzenquotient ist die Steigung der Sekante PQ.',a:V=>{V.line(0,1,2.4,5.8,{c:PEN,w:2.4})}},
 {t:'Schnitt mit dem Graphen',m:fr('f(2) – 1',2)+' = '+fr('5 – 1',2)+' = 2',a:V=>{V.pt(2,5,{c:HI,lab:'Q = (2 | 5)'})}}]},
A15:{steps:[
 {t:'Regeln',m:'h′(x) = f′(x) + 2 · g′(x)'},
 {t:'Einsetzen',m:'h′(2) = 3 + 2 · (–2) = –1'}]},
A16:{viz:h=>B(h,{W:340,H:260,x0:-2.6,x1:2.6,y0:-2.6,y1:3,l:10,r:10,t:10,b:10,label:'F, f und f′',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(x=>0.125*x**4-0.75*x*x+0.6,-2.55,2.55,{an:''})}}),steps:[
 {t:'Extremstellen von F',x:'Wo F waagrecht ist, hat f eine Nullstelle.',a:V=>{[-1.732,0,1.732].forEach(x=>V.pt(x,0.125*x**4-0.75*x*x+0.6,{c:HI}));V.path(x=>0.5*x**3-1.5*x,-2.3,2.3,{c:PEN})}},
 {t:'NEW',x:'Die Extremstellen von f bei ±1 sind die Nullstellen von f′.',a:V=>{V.path(x=>1.5*x*x-1.5,-1.85,1.85,{c:HI})}}]},
A17:{viz:h=>B(h,{W:340,H:260,x0:-4.5,x1:4.5,y0:-5.6,y1:3.6,l:10,r:10,t:10,b:10,label:'Graph von f′',init:V=>{V.axes([-4,-2,2,4],[-4,-2,2],'x','f′(x)');V.path(x=>0.12*x*x*(x+3.9)*(x-3),-4.4,3.6,{an:''})}}),steps:[
 {t:'Monotonie',x:'Auf (–4; 0) ist f′ negativ, bei 0 berührt f′ nur die Achse. f fällt dort streng.',a:V=>{V.line(-3.9,0,0,0,{c:PEN,w:5})}},
 {t:'Wendestellen',x:'f′ hat drei Extremstellen. Das sind die Wendestellen von f.',a:V=>{[[-3.05,-5.06],[0,0],[2.03,-2.9]].forEach(p=>V.pt(p[0],p[1],{c:HI}))}},
 {t:'Bei x = 0',x:'Kein Vorzeichenwechsel von f′, also keine Extremstelle.'}]},
A18:{viz:h=>B(h,{W:340,H:300,x0:-4.6,x1:4.6,y0:-4.6,y1:4.6,l:10,r:10,t:10,b:10,label:'Abschnittsweise lineare Funktion',init:V=>{V.axes([-4,-2,2,4],[-4,-2,2,4],'x','f(x)');V.poly([[-4,-1],[-1,-1],[0,0]],{open:1,an:'',w:2.4})}}),steps:[
 {t:'Fläche links',m:'∫<sub>–4</sub><sup>0</sup> f(x) dx = –3 – 0,5 = –3,5',a:V=>{V.poly([[-4,0],[-4,-1],[-1,-1],[0,0]],{fill:'rgba(180,83,42,.25)',c:HI})}},
 {t:'Fläche rechts',m:'2,5 – (–3,5) = 6'},
 {t:'Ein möglicher Graph',x:'Trapez mit Höhe 3: 1,5 + 3 + 1,5 = 6.',a:V=>{V.poly([[0,0],[1,3],[2,3],[3,0],[4,0]],{open:1,c:PEN,w:3});V.poly([[0,0],[1,3],[2,3],[3,0]],{fill:'rgba(31,79,191,.18)',c:'none'})}}]},
A19:{steps:[
 {t:'Pro Gruppe',x:'Anteil der Gruppe an allen mal Anteil „Sehr gut“ in der Gruppe.'},
 {t:'Addieren',m:'0,26 · 0,15 + 0,27 · 0,18 + 0,25 · 0,12 + 0,22 · 0,32 = 0,188'}]},
A20:{steps:[
 {t:'Median und Modus',x:'Der 6. von 11 Werten ist b. a + 3 kommt dreimal vor.'},
 {t:'Spannweite',m:'(b + 6) – a'},
 {t:'Mittel',m:fr('2a + 3(a + 3) + 2b + (b + 1) + 2(b + 2) + (b + 6)',11)+' = '+fr('5a + 6b + 20',11)}]},
A21:{viz:h=>B(h,{W:380,H:140,x0:25,x1:95,y0:0,y1:3,l:10,r:10,t:6,b:6,label:'Boxplot',init:V=>{V.line(30,0.5,92,0.5,{an:'',w:1.4});[30,40,50,60,70,80,90].forEach(x=>V.text(x,0.5,x,{a:'middle',dy:14,fs:10,an:''}))}}),steps:[
 {t:'Quartile',x:'„Mindestens 75 % haben 50 °C oder mehr“ und „mindestens 25 % haben 50 °C oder weniger“: q₁ = 50.',a:V=>{V.line(50,1.2,50,2.6,{c:PEN,w:3})}},
 {t:'Median, Minimum',a:V=>{V.line(60,1.2,60,2.6,{c:PEN,w:3});V.line(40,1.9,50,1.9,{c:PEN,w:2});V.line(40,1.6,40,2.2,{c:PEN,w:2})}},
 {t:'q₃ = Maximum = 90',x:'Die Box endet bei 90, es gibt keinen rechten Fühler.',a:V=>{V.poly([[50,1.2],[90,1.2],[90,2.6],[50,2.6]],{c:HI,w:3})}}]},
A22:{steps:[
 {t:'Vier Fehlversuche',m:'('+fr(19,20)+')<sup>4</sup>'},
 {t:'Dann der Treffer',m:'('+fr(19,20)+')<sup>4</sup> · '+fr(1,20)+' ≈ 0,0407 ≈ 4,1 %'}]},
A23:{steps:[
 {t:'Bedingung',x:'Alle Wahrscheinlichkeiten einer Verteilung ergeben zusammen 1.'},
 {t:'Ablesen',m:'0,1 + 0,2 + 0,4 + 0,3 + 0,1 = 1,1 ≠ 1'}]},
A24:{steps:[
 {t:'Klammer entschlüsseln',m:'0,25 · 0,75<sup>9</sup> · 10 = P(X = 9), &nbsp;0,75<sup>10</sup> = P(X = 10)',x:'X: Anzahl der Personen mit Nebenwirkungen.'},
 {t:'Gegenereignis',m:'1 – P(X ≥ 9) = P(X ≤ 8)',x:'Bei höchstens 8 der 10 Personen treten Nebenwirkungen auf.'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2025-01'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
