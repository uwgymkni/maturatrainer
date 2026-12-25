/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Haupttermin 06.05.2026 (OpenMath). Aufbau wie s3.js. */
(function(){
const {cv}=PK,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const nf=v=>String(Math.round(v*100)/100).replace('.',',').replace('-','–');
const C=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
const tank=(V,x,lab1,lab2,o)=>{o=o||{};V.poly([[x,9],[x,4],[x+2.4,4],[x+2.4,9]],{open:1,w:2,c:o.c||INK,dl:o.dl||0});V.poly([[x+.1,(o.lv||7)],[x+.1,4.1],[x+2.3,4.1],[x+2.3,(o.lv||7)]],{fill:o.fill||'rgba(31,79,191,.2)',c:'none',dl:(o.dl||0)+.2});V.text(x+1.2,2.9,lab1,{a:'middle',it:1,c:o.c||INK,dl:(o.dl||0)+.3});V.text(x+1.2,1.6,lab2,{a:'middle',fs:12,c:o.c||INK,dl:(o.dl||0)+.4})};

const E={
/* 1 Zahlen */
A1:{viz:h=>B(h,{W:460,H:170,x0:-2.4,x1:4.4,y0:0,y1:4,l:10,r:10,t:6,b:6,label:'Zahlengerade',init:V=>{V.line(-2.3,2,4.3,2,{an:'',w:1.6});for(let i=-2;i<=4;i++){V.line(i,1.8,i,2.2,{an:'',w:1.4});V.text(i,2,String(i).replace('-','–'),{a:'middle',dy:18,fs:11,an:''})}}}),steps:[
 {t:'Zuerst ausrechnen',x:'Alle vier Zahlen enthalten √1,44, und diese Wurzel geht auf.',m:'√1,44 = 1,2',a:V=>{V.pt(1.2,2,{c:HI,lab:'1,2',a:'middle',dx:0,dy:-14})}},
 {t:'√1,44 = 1,2',x:'Positiv und mit endlicher Dezimaldarstellung.',m:'→ E'},
 {t:'π · √1,44 = π · 1,2 ≈ 3,77',x:'π bleibt irrational, auch mal 1,2.',m:'→ B',a:V=>{V.pt(1.2*Math.PI,2,{c:PEN,lab:'π · 1,2',a:'middle',dx:0,dy:-14})}},
 {t:'–√1,44 = –1,2',x:'Negativ, endliche Dezimaldarstellung.',m:'→ F',a:V=>{V.pt(-1.2,2,{c:PEN,lab:'–1,2',a:'middle',dx:0,dy:-14})}},
 {t:'1 : √1,44 = 1 : 1,2',x:'Das ergibt 5/6 = 0,8333…, eine periodische Zahl ohne endliche Dezimaldarstellung.',m:'→ D',a:V=>{V.pt(5/6,2,{c:PEN,lab:'0,833…',a:'middle',dx:0,dy:30})}},
 {t:'Übrig',x:'A (keine reelle Zahl) und C (negativ, periodisch) passen zu keiner der vier Zahlen.'}]},

/* 2 Punkt auf einer Geraden */
A2:{viz:h=>B(h,{W:460,H:150,x0:-0.4,x1:2.1,y0:0,y1:3,l:10,r:10,t:6,b:6,label:'Punkte R, S und T auf der Geraden',init:V=>{V.line(-0.35,1.5,2.05,1.5,{an:'',w:1.6,c:GR})}}),steps:[
 {t:'Was macht der Parameter m?',x:'Bei m = 0 ist man in R, bei m = 1 genau in S. m zählt also in Vielfachen der Strecke RS.',a:V=>{V.pt(0,1.5,{lab:'R',a:'middle',dx:0,dy:-12,it:1});V.text(0,1.5,'m = 0',{a:'middle',dy:24,fs:12,dl:.2});V.line(0,1.5,1,1.5,{c:PEN,w:3,dl:.3});V.pt(1,1.5,{lab:'S',a:'middle',dx:0,dy:-12,it:1,dl:.8});V.text(1,1.5,'m = 1',{a:'middle',dy:24,fs:12,dl:.9})}},
 {t:'Über S hinaus verlängern',x:'Dazu kommen zwei Drittel der Länge von RS.',a:V=>{V.line(1,1.5,5/3,1.5,{c:HI,w:3.4});V.text(4/3,1.5,'+ ⅔',{a:'middle',dy:-10,c:HI,w:600,dl:.5})}},
 {t:'Parameter von T',m:'m = 1 + '+fr(2,3)+' = '+fr(5,3),a:V=>{V.pt(5/3,1.5,{c:HI,lab:'T',a:'middle',dx:0,dy:-12,it:1});V.text(5/3,1.5,'m = 5/3',{a:'middle',dy:24,fs:12,c:HI,dl:.2})}},
 {t:'Eintragen',m:'T = R + '+fr(5,3)+' · RS'}]},

/* 3 Fruchtsäfte */
A3:{viz:h=>B(h,{W:460,H:250,x0:0,x1:12,y0:0,y1:10,l:6,r:6,t:6,b:6,label:'Zwei Säfte werden zu 50 Litern gemischt'}),steps:[
 {t:'Liter verteilen',x:'Von B kommen x Liter. Für A bleibt der Rest auf 50 Liter.',a:V=>{tank(V,0.6,'50 – x Liter','a %',{});tank(V,4.2,'x Liter','b %',{fill:'rgba(31,79,191,.35)',dl:.2})}},
 {t:'Fruchtmenge',x:'Ein Prozentsatz mal Liter ergibt die Liter Frucht.',m:fr('a','100')+' · (50 – x) + '+fr('b','100')+' · x',a:V=>{V.arrow(3.1,6.5,8,6.5,{c:GR,w:2});V.arrow(6.7,6.5,8,6.5,{c:GR,w:2,dl:.2});tank(V,8.4,'50 Liter','mind. c %',{c:HI,fill:'rgba(180,83,42,.25)',lv:8.2,dl:.4})}},
 {t:'Mindestens c %',x:'„Mindestens“ wird zu ≥. Rechts steht die Fruchtmenge, die 50 Liter mit c % enthalten.',m:fr('a','100')+' · (50 – x) + '+fr('b','100')+' · x ≥ '+fr('c','100')+' · 50'},
 {t:'Typische Fallen',x:'Bei a/100 · x sind A und B vertauscht. ≤ würde „höchstens“ bedeuten.'}]},

/* 4 Addition von Vektoren */
A4:{viz:h=>B(h,{W:300,H:360,x0:0,x1:9,y0:0,y1:11,l:10,r:10,t:10,b:10,label:'Kraftpfeile im Kästchengitter',init:V=>{for(let i=0;i<=9;i++)V.line(i,0,i,11,{an:'',w:1,c:'rgba(31,42,68,.13)'});for(let j=0;j<=11;j++)V.line(0,j,9,j,{an:'',w:1,c:'rgba(31,42,68,.13)'});V.line(0.3,2.9,8.7,7.1,{an:'',w:2.2,c:GR});V.text(8.4,6.6,'Unterlage',{a:'end',fs:11,c:GR,dy:16,an:''});V.arrow(4,6,4,1,{c:INK,an:''});V.arrow(4,6,2,10,{c:INK,an:''});V.pt(4,6,{lab:'M',dx:8,dy:-4,an:''});V.text(4,1.6,'F<tspan font-size="9" baseline-shift="sub">G</tspan>',{dx:6,it:1,an:''});V.text(2,9.6,'F<tspan font-size="9" baseline-shift="sub">N</tspan>',{dx:-24,it:1,an:''})}}),steps:[
 {t:'Kästchen zählen',x:'F<sub>G</sub> geht 5 Kästchen nach unten, F<sub>N</sub> 2 nach links und 4 nach oben.',m:'F<sub>G</sub> = '+cv(0,'–5')+', &nbsp;F<sub>N</sub> = '+cv('–2',4),a:V=>{V.line(4,6,4,1,{c:HI,w:3.4});V.line(4,6,2,10,{c:HI,w:3.4,dl:.6})}},
 {t:'Aneinanderhängen',x:'Addieren heißt: Den zweiten Pfeil an die Spitze des ersten hängen.',a:V=>{V.arrow(4,1,2,5,{c:PEN,an:'fade'});V.line(4,1,2,5,{c:PEN,w:2.4,d:'5 4',dl:.1})}},
 {t:'Summe einzeichnen',x:'Der Summenpfeil geht von M zur Spitze des angehängten Pfeils.',m:cv(0,'–5')+' + '+cv('–2',4)+' = '+cv('–2','–1'),a:V=>{V.arrow(4,6,2,5,{c:HI,w:3})}},
 {t:'Probe mit Gefühl',x:'F<sub>S</sub> liegt parallel zur schrägen Unterlage. Physikalisch ist das die Kraft, die den Körper hangabwärts zieht.'}]},

/* 5 Parallele Geraden */
A5:{viz:h=>B(h,{W:380,H:320,x0:-1,x1:6,y0:-1,y1:9,l:22,r:10,t:10,b:20,label:'Richtungsvektoren',init:V=>{V.axes([0,1,2,3,4,5],[0,2,4,6,8],'x','y')}}),steps:[
 {t:'Richtung von g',x:'g hat die Steigung 2: ein Schritt nach rechts, zwei nach oben.',m:'Richtungsvektor '+cv(1,2),a:V=>{V.arrow(0,0,1,2,{c:PEN})}},
 {t:'Parallel heißt Vielfaches',x:'Der Richtungsvektor (4|b) von h muss ein Vielfaches von (1|2) sein. Die erste Komponente zeigt den Faktor: 4 = 4 · 1.',a:V=>{for(let j=1;j<4;j++)V.arrow(j,2*j,j+1,2*j+2,{c:PEN,dl:j*.35})}},
 {t:'b berechnen',m:'b = 4 · 2 = 8',a:V=>{V.arrow(0,0,4,8,{c:HI,w:3});V.text(4,8,'(4 | 8)',{c:HI,dx:8,w:600,dl:.5})}}]},

/* 6 Sinuswert */
A6:{viz:h=>B(h,{W:320,H:300,x0:-1.35,x1:1.35,y0:-1.27,y1:1.27,l:8,r:8,t:8,b:8,label:'Einheitskreis mit P und Q',init:V=>{V.line(-1.3,0,1.3,0,{an:'',w:1.2});V.line(0,-1.22,0,1.22,{an:'',w:1.2});V.circ(0,0,1,{an:''});const c=Math.cos(140*Math.PI/180),s=Math.sin(140*Math.PI/180);V.line(0,0,c,s,{an:'',w:1.6});V.line(0,0,c,-s,{an:'',w:1.6});V.pt(c,s,{lab:'P',dx:-16,an:''});V.pt(c,-s,{lab:'Q',dx:-16,dy:16,an:''})}}),steps:[
 {t:'Sinus ist die Höhe',x:'sin(α) ist die y-Koordinate von P. Sie ist positiv.',a:V=>{const c=Math.cos(140*Math.PI/180),s=Math.sin(140*Math.PI/180);V.line(c,0,c,s,{c:HI,w:3.5});V.text(c,s/2,'sin(α)',{c:HI,a:'end',dx:-8,fs:12,dl:.5})}},
 {t:'Q ist gespiegelt',x:'Q liegt an der x-Achse gespiegelt: gleiche x-Koordinate, entgegengesetzte y-Koordinate.',a:V=>{const c=Math.cos(140*Math.PI/180),s=Math.sin(140*Math.PI/180);V.line(c,0,c,-s,{c:PEN,w:3.5});V.text(c,-s/2,'sin(β)',{c:PEN,a:'end',dx:-8,fs:12,dl:.5})}},
 {t:'Ergebnis',x:'Gleich lang, aber in die andere Richtung.',m:'sin(α) = –sin(β)'}]},

/* 7 Orangensaft */
A7:{viz:h=>B(h,{W:460,H:290,x0:800,x1:1250,y0:4000,y1:18500,l:46,r:12,t:10,b:24,label:'Gewinnfunktion G',init:V=>{V.axes([900,1000,1100,1200],[6000,10000,14000,18000],'x','G(x)');V.path(x=>-0.0001*x**3+0.2*x*x-75*x-10000,800,1250,{an:''})}}),steps:[
 {t:'Ansatz',x:'„Mindestens 16 000 €“ heißt G(x) ≥ 16 000.',m:'G(x) ≥ 16 000',a:V=>{V.line(800,16000,1250,16000,{c:HI,w:2.4,d:'6 4'})}},
 {t:'Mit Technologie lösen',x:'GeoGebra: <span class="b6">NLöse(G(x) = 16000)</span> oder Graph mit y = 16 000 schneiden.',m:'x₁ ≈ 1 050,8, &nbsp;x₂ ≈ 1 162,0',a:V=>{V.pt(1050.8,16000,{c:HI,lab:'1 050,8',a:'end',dx:-6,dy:-10});V.pt(1162,16000,{c:HI,lab:'1 162,0',dx:6,dy:-10,dl:.3})}},
 {t:'Was ist überhaupt möglich?',x:'Höchstens 1 100 hl pro Woche. Rechts davon gibt es keine Werte.',a:V=>{V.line(1100,4000,1100,18500,{c:PEN,w:2.4});V.poly([[1100,4000],[1250,4000],[1250,18500],[1100,18500]],{fill:'rgba(31,42,68,.08)',c:'none'})}},
 {t:'Intervall',x:'Gewinn mindestens 16 000 € und höchstens 1 100 hl.',m:'[1 050,8…; 1 100]',a:V=>{V.line(1050.8,4300,1100,4300,{c:HI,w:6})}}]},

/* 8 Geschwindigkeit */
A8:{viz:h=>B(h,{W:460,H:300,x0:0,x1:5.2,y0:0,y1:27,l:34,r:10,t:10,b:24,label:'Geschwindigkeit v',init:V=>{V.axes([0,1,2,3,4,5],[5,10,15,20,25],'t in s','v(t) in m/s')}}),steps:[
 {t:'Zwei Punkte',x:'Nach 2 s sind es 14 m/s, nach 4 s 18 m/s.',a:V=>{V.pt(2,14,{c:PEN,lab:'(2 | 14)',a:'end',dx:-8});V.pt(4,18,{c:PEN,lab:'(4 | 18)',dx:8,dy:12,dl:.3})}},
 {t:'Steigung',x:'In 2 Sekunden nimmt v um 4 m/s zu, pro Sekunde also um 2 m/s.',m:'a = '+fr('18 – 14','4 – 2')+' = 2',a:V=>{V.line(2,14,4,14,{c:GR,d:'4 4'});V.line(4,14,4,18,{c:HI,w:3,dl:.3});V.text(4,16,'+4',{c:HI,dx:6,w:600,dl:.5})}},
 {t:'v(3,5) berechnen',x:'Von 2 s bis 3,5 s vergehen 1,5 s.',m:'v(3,5) = 14 + 1,5 · 2 = 17',a:V=>{V.path(t=>2*t+10,0,5.2,{c:INK,w:1.6,d:'5 4',an:'fade'});V.pt(3.5,17,{c:HI,r:6,lab:'P = (3,5 | 17)',a:'end',dx:-10,dy:-6,dl:.4})}}]},

/* 9 Lineare Funktion */
A9:{viz:h=>B(h,{W:440,H:260,x0:-0.5,x1:5,y0:0,y1:4.2,l:12,r:10,t:10,b:20,label:'Lineare Funktion mit Schritten',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(x=>0.6*x+0.6,-0.5,5,{an:''})}}),steps:[
 {t:'Ein Schritt nach rechts',x:'Bei einer linearen Funktion bringt jeder Schritt um 1 nach rechts genau a dazu.',m:'f(x + 1) = f(x) + a &nbsp;✓',a:V=>{V.line(2,1.8,3,1.8,{c:PEN});V.line(3,1.8,3,2.4,{c:HI,w:3,dl:.3});V.text(3,2.1,'+ a',{c:HI,dx:6,w:600,dl:.5})}},
 {t:'Ein Schritt nach links',x:'Dann geht es um a nach unten.',m:'f(x – 1) = f(x) – a &nbsp;✓',a:V=>{V.line(2,1.8,1,1.8,{c:PEN});V.line(1,1.8,1,1.2,{c:HI,w:3,dl:.3});V.text(1,1.5,'– a',{c:HI,dx:6,w:600,dl:.5})}},
 {t:'Die anderen',x:'f(0) = b, und b ≠ a. Zwei Schritte bringen 2 · a, nicht 2 · b. f(1) = a + b ist nicht a.'}]},

/* 10 Potenzfunktion */
A10:{steps:[
 {t:'Einsetzen',m:'f(1) = 1<sup>z</sup> = 1, &nbsp;f(2) = 2<sup>z</sup>'},
 {t:'Gleichung',m:'1 = 2 · 2<sup>z</sup> &nbsp;⇒&nbsp; 2<sup>z</sup> = '+fr(1,2)},
 {t:'z ablesen',x:'Ein Halb ist 2 hoch minus 1.',m:'z = –1'},
 {t:'Probe',m:'f(x) = '+fr(1,'x')+': &nbsp;f(1) = 1 = 2 · '+fr(1,2)+' = 2 · f(2)'}]},

/* 11 Indirekte Proportionalität */
A11:{viz:h=>B(h,{W:360,H:300,x0:0,x1:5.2,y0:0,y1:5.2,l:22,r:10,t:10,b:20,label:'Rechtecke mit gleichem Produkt r mal h',init:V=>{V.axes([1,2,3,4,5],[1,2,3,4,5],'r','h')}}),steps:[
 {t:'M konstant',x:'Dann ist auch r · h fix, nämlich M : (2π).',m:'r · h = '+fr('M','2π')+' = konstant'},
 {t:'Doppelt und halb',x:'Doppelter Radius, halbe Höhe. Das Produkt bleibt gleich.',a:V=>{[[1,4],[2,2],[4,1]].forEach((q,j)=>{V.poly([[0,0],[q[0],0],[q[0],q[1]],[0,q[1]]],{fill:'rgba(31,79,191,.12)',c:PEN,dl:j*.5});V.pt(q[0],q[1],{c:HI,dl:j*.5+.3})})}},
 {t:'Indirekt proportional',x:'Die Punkte liegen auf einer Hyperbel. Das gilt in beide Richtungen.',m:'h ↦ r(h) &nbsp;und&nbsp; r ↦ h(r)',a:V=>{V.path(r=>4/r,0.78,5.2,{c:HI})}},
 {t:'Die anderen',x:'Ist h fest, gilt M = 2πh · r: doppelter Radius, doppelte Mantelfläche. Das ist direkt proportional, ebenso zwischen M und h.'}]},

/* 12 Bakterien */
A12:{steps:[
 {t:'Stundenfaktor',x:'Pro Stunde wird mit 1,8 multipliziert.'},
 {t:'Minutenfaktor',x:'60 Minuten hintereinander mit demselben Faktor q ergeben 1,8.',m:'q<sup>60</sup> = 1,8 &nbsp;⇒&nbsp; q = 1,8<sup>1/60</sup> ≈ 1,0098'},
 {t:'Prozent',x:'Faktor minus 1 ergibt die Zunahme.',m:'1,0098 – 1 = 0,0098 ≈ 0,98 % pro Minute'},
 {t:'Typische Falle',x:'80 % : 60 ≈ 1,33 % ist falsch. Prozente beim exponentiellen Wachstum darf man nicht einfach aufteilen.'}]},

/* 13 Radfahren */
A13:{viz:h=>B(h,{W:360,H:220,x0:0,x1:4,y0:0,y1:2.6,l:10,r:10,t:10,b:22,label:'Anzahl 2013 und 2021',init:V=>{V.line(0.2,0,3.8,0,{an:'',w:1.4});V.text(1.2,0,'2013',{a:'middle',dy:15,fs:12,an:''});V.text(2.8,0,'2021',{a:'middle',dy:15,fs:12,an:''})}}),steps:[
 {t:'Um 100 % mehr',x:'Dazu kommt noch einmal die ganze Anzahl von 2013: doppelt so viele.',a:V=>{V.bar(1.2,0.9,1,{});V.bar(2.8,0.9,1,{dl:.3});V.bar(2.8,0.9,2,{c:HI,op:.35,dl:.7});V.text(2.8,1.5,'+100 %',{a:'middle',c:HI,w:600,dl:1})}},
 {t:'Quotient',m:fr('R<sub>2021</sub>','R<sub>2013</sub>')+' = 2'},
 {t:'Minus 1',x:'Der Term ist die relative Änderung.',m:'2 – 1 = 1, &nbsp;also 100 %'}]},

/* 14 Differenzen- und Differenzialquotient */
A14:{viz:h=>B(h,{W:420,H:260,x0:-1.2,x1:3.2,y0:-0.2,y1:5,l:16,r:10,t:10,b:20,label:'Sekante und Tangente',init:V=>{const f=x=>0.32*Math.exp(0.9*x)+0.25;V.axes([],[],'x','',{grid:false,lab:false});V.path(f,-1.2,2.75,{an:''});[[0.55,'x₁'],[1.95,'x₂']].forEach(q=>{V.line(q[0],0,q[0],f(q[0]),{c:GR,d:'4 4',an:''});V.text(q[0],0,q[1],{a:'middle',dy:15,it:1,an:''})})}}),steps:[
 {t:'a ist eine Sekantensteigung',x:'Der Differenzenquotient zwischen x₁ und x₂.',a:V=>{const f=x=>0.32*Math.exp(0.9*x)+0.25,m=(f(1.95)-f(0.55))/1.4;V.line(-0.2,f(0.55)-0.75*m,2.6,f(0.55)+2.05*m,{c:PEN,w:2.4});V.pt(0.55,f(0.55),{c:PEN,dl:.4});V.pt(1.95,f(1.95),{c:PEN,dl:.5})}},
 {t:'b und c sind dasselbe',x:'Zwei Schreibweisen für den Grenzwert bei x₂, also f′(x₂): die Tangentensteigung.',m:'b = c = f′(x₂)',a:V=>{const f=x=>0.32*Math.exp(0.9*x)+0.25,d=0.288*Math.exp(0.9*1.95);V.line(1.95-0.9,f(1.95)-0.9*d,1.95+0.45,f(1.95)+0.45*d,{c:HI,w:2.6})}},
 {t:'Vergleichen',x:'Der Graph wird immer steiler. Die Tangente bei x₂ ist steiler als die Sekante.',m:'a < b, &nbsp;b = c'}]},

/* 15 Autofahrt */
A15:{viz:h=>B(h,{W:460,H:130,x0:0,x1:460,y0:0,y1:130,l:0,r:0,t:0,b:0,label:'Weg, Geschwindigkeit, Beschleunigung'}),steps:[
 {t:'Ableitungskette',x:'Einmal ableiten ergibt die Geschwindigkeit, zweimal die Beschleunigung.',a:V=>{[['s','Weg'],['s′','Geschwindigkeit'],['s″','Beschleunigung']].forEach((q,j)=>{V.box(70+j*160,80,q[0],{a:'middle',wd:56,dl:j*.4,fs:15,w:700});V.text(70+j*160,40,q[1],{a:'middle',fs:12,dl:j*.4+.1});if(j)V.arrow(70+(j-1)*160+34,80-4,70+j*160-34,80-4,{c:GR,w:2,dl:j*.4-.15})})}},
 {t:'Momentanbeschleunigung',x:'Die Beschleunigung zum Zeitpunkt t₁.',m:'s″(t₁)',a:V=>{V.box(390,80,'s″',{a:'middle',wd:56,c:HI,fs:15,w:700})}},
 {t:'Der Bruch',x:'Ein Differenzenquotient ist eine mittlere Änderungsrate. Hier ändert sich die Geschwindigkeit s′, ihre mittlere Änderungsrate ist die mittlere Beschleunigung.',m:fr('s′(t₁) – s′(0)','t₁ – 0')+' = mittlere Beschleunigung'}]},

/* 16 Rennwagen */
A16:{viz:h=>B(h,{W:460,H:130,x0:0,x1:460,y0:0,y1:130,l:0,r:0,t:0,b:0,label:'Beschleunigung, Geschwindigkeit, Weg'}),steps:[
 {t:'Rückwärts denken',x:'a ist die Ableitung von v, v die Ableitung von s. Also zweimal integrieren.',a:V=>{[['a(t) = 6t'],['v(t) = ?'],['s(t) = ?']].forEach((q,j)=>{V.box(75+j*155,80,q[0],{a:'middle',wd:120,dl:j*.4});if(j)V.arrow(75+(j-1)*155+62,76,75+j*155-62,76,{c:GR,w:2,dl:j*.4-.15});if(j)V.text(75+(j-.5)*155,50,'∫',{a:'middle',fs:16,dl:j*.4})})}},
 {t:'Geschwindigkeit',x:'Die Konstante kommt aus der Startgeschwindigkeit v(0) = 35.',m:'v(t) = 3t² + C, &nbsp;v(0) = 35 &nbsp;⇒&nbsp; v(t) = 3t² + 35',a:V=>{V.box(230,80,'3t² + 35',{a:'middle',wd:120,c:PEN})}},
 {t:'Weg',x:'Noch einmal integrieren. s(0) = 0 macht die Konstante 0.',m:'s(t) = t³ + 35t',a:V=>{V.box(385,80,'t³ + 35t',{a:'middle',wd:120,c:HI})}}]},

/* 17 Untersummen */
A17:{viz:h=>B(h,{W:440,H:280,x0:-0.3,x1:4.4,y0:0,y1:5,l:16,r:10,t:10,b:20,label:'Untersummen mit 2 und 4 Rechtecken',init:V=>{V.axes([0,1,2,3,4],[],'x','',{grid:false});V.path(x=>0.25*x*x+0.5,-0.2,4.3,{an:''});V.text(4.1,4.6,'f',{it:1,an:''})}}),steps:[
 {t:'A₂',x:'Zwei Rechtecke der Breite 2, Höhe jeweils der linke Funktionswert. Weil f steigt, ist das der kleinste Wert.',m:'A₂ = 2 · (f(0) + f(2))',a:V=>{const f=x=>0.25*x*x+0.5;[0,2].forEach((x,j)=>V.poly([[x,0],[x+2,0],[x+2,f(x)],[x,f(x)]],{fill:'rgba(31,79,191,.18)',c:PEN,dl:j*.3}))}},
 {t:'A₄',x:'Vier schmalere Rechtecke. Jedes zweite ist höher als bei A₂.',m:'A₄ = f(0) + f(1) + f(2) + f(3)',a:V=>{const f=x=>0.25*x*x+0.5;[1,3].forEach((x,j)=>V.poly([[x,f(x-1)],[x+1,f(x-1)],[x+1,f(x)],[x,f(x)]],{fill:'rgba(180,83,42,.35)',c:HI,dl:j*.3}))}},
 {t:'Vergleich',x:'Die orangen Stücke kommen dazu.',m:'A₄ – A₂ = (f(1) – f(0)) + (f(3) – f(2)) > 0 &nbsp;⇒&nbsp; A₂ < A₄'},
 {t:'Und A?',x:'Beide Summen liegen unter dem Graphen. Die Fläche A ist größer.',m:'A > A₄',a:V=>{V.area(x=>0.25*x*x+0.5,0,4,{fill:'rgba(31,42,68,.08)'})}}]},

/* 18 Bestimmtes Integral */
A18:{viz:h=>B(h,{W:420,H:300,x0:-5.5,x1:5.6,y0:-4.6,y1:4.6,l:14,r:10,t:10,b:12,label:'Stückweise lineare Funktion f',init:V=>{V.axes([-5,-4,-3,-2,-1,0,1,2,3,4,5],[-4,-3,-2,-1,0,1,2,3,4],'x','');V.path(x=>x<=-1?-3:x>=1?3:3*x,-5.4,5.4,{an:'',n:400})}}),steps:[
 {t:'Von –3 bis –1',x:'Ein Rechteck unter der x-Achse: 2 breit, 3 hoch. Unter der Achse zählt es negativ.',m:'–6',a:V=>{V.poly([[-3,0],[-1,0],[-1,-3],[-3,-3]],{fill:'rgba(180,83,42,.3)',c:HI});V.text(-2,-1.5,'–6',{a:'middle',c:HI,w:700,dl:.4})}},
 {t:'Von –1 bis 1',x:'Zwei gleich große Dreiecke, eines unter, eines über der Achse. Sie heben sich auf.',m:'0',a:V=>{V.poly([[-1,0],[0,0],[-1,-3]],{fill:'rgba(180,83,42,.3)',c:HI});V.poly([[0,0],[1,0],[1,3]],{fill:'rgba(31,79,191,.25)',c:PEN,dl:.3})}},
 {t:'Von 1 bis 2',x:'Ein Rechteck über der Achse, 1 breit und 3 hoch.',m:'+3',a:V=>{V.poly([[1,0],[2,0],[2,3],[1,3]],{fill:'rgba(31,79,191,.25)',c:PEN});V.text(1.5,1.5,'+3',{a:'middle',c:PEN,w:700,dl:.4})}},
 {t:'Zusammen',m:'–6 + 0 + 3 = –3'}]},

/* 19 Gartenprodukte */
A19:{viz:h=>B(h,{W:440,H:280,x0:0,x1:3,y0:0,y1:60,l:40,r:10,t:10,b:30,label:'Säulendiagramm in Millionen Euro',init:V=>{V.axes([],[10,20,30,40,50,60],'','Mio. €');[['Pflanzen',48],['Geräte',12]].forEach((q,j)=>{V.bar(j+0.5,0.5,q[1],{an:'',op:.5});V.text(j+0.5,0,q[0],{a:'middle',dy:16,fs:12,an:''})});V.text(2.5,0,'sonstige',{a:'middle',dy:16,fs:12,an:''})}}),steps:[
 {t:'Bekannte Säule',x:'Gartenpflanzen sind 60 % und 48 Mio. €.',a:V=>{V.box(0.5,54,'60 % ↔ 48',{a:'middle',wd:96,c:PEN})}},
 {t:'1 % berechnen',m:'48 : 60 = 0,8 Mio. €'},
 {t:'Sonstige: 25 %',m:'25 · 0,8 = 20 Mio. €',a:V=>{V.bar(2.5,0.5,20,{c:HI,op:.85});V.text(2.5,20,'20',{a:'middle',dy:-6,c:HI,w:700,dl:.5})}},
 {t:'Probe',x:'Gartengeräte: 15 · 0,8 = 12. Passt zur zweiten Säule.'}]},

/* 20 Falsche Alarme */
A20:{viz:h=>B(h,{W:460,H:170,x0:0,x1:735,y0:0,y1:4,l:8,r:8,t:8,b:8,label:'735 Alarme aufgeteilt'}),steps:[
 {t:'Falsche Alarme',m:'735 – 165 = 570',a:V=>{V.poly([[0,2.6],[165,2.6],[165,3.4],[0,3.4]],{fill:'rgba(31,42,68,.25)',c:INK,an:'growx'});V.poly([[165,2.6],[735,2.6],[735,3.4],[165,3.4]],{fill:'rgba(31,79,191,.2)',c:PEN,an:'growx',dl:.3});V.text(82,3,'echt 165',{a:'middle',dy:4,fs:11,dl:.5});V.text(450,3,'falsch 570',{a:'middle',dy:4,fs:12,dl:.6})}},
 {t:'Kategorie B',x:'Ein Neunzehntel der falschen Alarme.',m:'570 : 19 = 30'},
 {t:'Kategorie C',m:'570 – 360 – 30 = 180',a:V=>{[[165,525,'A 360'],[525,555,''],[555,735,'C 180']].forEach((q,j)=>{V.poly([[q[0],1.0],[q[1],1.0],[q[1],1.8],[q[0],1.8]],{fill:j===2?'rgba(180,83,42,.35)':'rgba(31,79,191,.15)',c:j===2?HI:PEN,an:'growx',dl:j*.3});if(q[2])V.text((q[0]+q[1])/2,1.4,q[2],{a:'middle',dy:4,fs:12,c:j===2?HI:INK,dl:j*.3+.2})});V.text(540,1.0,'B 30',{a:'middle',dy:14,fs:10,dl:.6})}},
 {t:'Anteil an allen Alarmen',x:'Gefragt ist der Anteil an allen 735, nicht an den 570 falschen.',m:fr(180,735)+' = '+fr(12,49)+' ≈ 24,5 %'}]},

/* 21 Datenliste */
A21:{steps:[
 {t:'Summe der Werte',m:'20 · 46 = 920'},
 {t:'Änderung',x:'Aus 42 wird 48, die Summe wächst um 6.',m:'920 + 6 = 926'},
 {t:'Neues Mittel',m:'926 : 20 = 46,3'},
 {t:'Kürzer',x:'Die 6 verteilt sich auf 20 Werte: 6 : 20 = 0,3 mehr.'}]},

/* 22 Wahlumfrage */
A22:{steps:[
 {t:'Wer wurde befragt?',x:'a Personen haben geantwortet, b verweigert. Insgesamt a + b.'},
 {t:'Schätzwert',x:'Die relative Häufigkeit der Verweigerung schätzt die Wahrscheinlichkeit.',m:'p = '+fr('b','a + b')},
 {t:'Falle',x:'b/a vergleicht nur die beiden Gruppen, nicht mit allen Befragten.'}]},

/* 23 Spielwürfel */
A23:{viz:h=>B(h,{W:420,H:210,x0:0,x1:6,y0:0,y1:4,l:8,r:8,t:8,b:8,label:'Drei Reihenfolgen'}),steps:[
 {t:'Gerade Augenzahl',x:'2, 4 oder 6: drei von sechs.',m:'P(gerade) = '+fr(1,2)},
 {t:'Eine Reihenfolge',x:'Gerade, dann zweimal ungerade.',m:fr(1,2)+' · '+fr(1,2)+' · '+fr(1,2)+' = '+fr(1,8),a:V=>{['g','u','u'].forEach((t,j)=>V.box(0.8+j*0.9,3.3,t,{a:'middle',wd:30,c:t==='g'?HI:INK,dl:j*.15}))}},
 {t:'Alle Reihenfolgen',x:'Die gerade Zahl kann im 1., 2. oder 3. Wurf kommen.',a:V=>{[['u','g','u'],['u','u','g']].forEach((r,i)=>r.forEach((t,j)=>V.box(0.8+j*0.9,2.2-i*1.1,t,{a:'middle',wd:30,c:t==='g'?HI:INK,dl:i*.4+j*.12})));[3.3,2.2,1.1].forEach((y,i)=>V.text(3.6,y,'1/8',{dy:5,fs:13,dl:.8+i*.1}))}},
 {t:'Zusammen',m:'3 · '+fr(1,8)+' = '+fr(3,8)}]},

/* 24 Binomialverteilung */
A24:{viz:h=>B(h,{W:460,H:270,x0:4,x1:32,y0:0,y1:0.15,l:34,r:10,t:10,b:22,label:'Binomialverteilung mit n = 40',init:V=>{V.axes([5,10,15,20,25,30],[0.05,0.1],'k','');for(let k=5;k<=31;k++)V.bar(k,0.7,C(40,k)*0.44**k*0.56**(40-k),{an:'',op:.55})}}),steps:[
 {t:'Wo ist der Gipfel?',x:'Die höchsten Säulen liegen bei 17 und 18. Der Erwartungswert liegt also unter 20.',a:V=>{V.line(17.6,0,17.6,0.145,{c:HI,w:2.4,d:'6 4'});V.text(17.6,0.142,'E(X)',{c:HI,dx:6,fs:12,dl:.4});V.line(20,0,20,0.145,{c:GR,d:'3 4',dl:.2});V.text(20,0.12,'20',{dx:4,fs:11,dl:.4})}},
 {t:'p < 0,5',m:'E(X) = 40 · p < 20 &nbsp;⇒&nbsp; p < 0,5'},
 {t:'P(X > 40) = 0',x:'Bei 40 Versuchen gibt es höchstens 40 Erfolge.'},
 {t:'Die anderen',x:'1 – P(X ≤ 17) ist P(X ≥ 18), also die Säulen ab 18. Das ist etwas mehr als die Hälfte. P(9 ≤ X ≤ 27) ist fast 1, aber nicht genau 1.',a:V=>{for(let k=18;k<=31;k++)V.bar(k,0.7,C(40,k)*0.44**k*0.56**(40-k),{c:PEN,op:.9,dl:(k-18)*.04})}}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2026-05'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));

/* GK-Vorschläge für Teil 2 (OpenMath, mit Stern) */
const GK2={"25a1": "AN 3.3*", "25a2": "FA 4.3*", "25b1": "FA 2.2*", "25c1": "WS 1.3*", "26a1": "AG 4.1*", "26a2": "AG 2.5*", "26a3": "FA 4.3*", "26b1": "WS 1.1*", "27a1": "AG 2.1*", "27a2": "FA 6.1*", "27b1": "AG 4.1*", "27c1": "WS 2.3*", "28a1": "AN 3.3*", "28a2": "AN 3.3*", "28b1": "AN 4.3*", "28b2": "FA 2.3*"};
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(!it.gk&&GK2[it.id])it.gk=GK2[it.id]}));
})();
