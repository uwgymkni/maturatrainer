/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Haupttermin 08.05.2025 (OpenMath). Aufbau wie s3.js. */
(function(){
const {cv}=PK,vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)',GRID='rgba(31,42,68,.13)';

const E={
A1:{steps:[
 {t:'Einsetzen',x:'Mit a = –4 · b wird jeder Term zu einem Term in b.',m:'a – b = –5b, &nbsp;–a/b = 4, &nbsp;a + b = –3b, &nbsp;(–a – b)<sup>2</sup> = 9b<sup>2</sup>, &nbsp;a · b = –4b<sup>2</sup>'},
 {t:'Immer natürlich?',x:'4 ist immer natürlich. 9b<sup>2</sup> ist positiv und ganz, weil b ≠ 0 ganz ist.'},
 {t:'Gegenbeispiel',x:'b = 1: –5, –3 und –4 sind negativ, also keine natürlichen Zahlen.'}]},
A2:{viz:h=>B(h,{W:460,H:240,x0:-2.6,x1:3,y0:0,y1:6,l:84,r:10,t:6,b:6,label:'Definitionsmengen auf Zahlengeraden',init:V=>{['1/(x + 1)','√(x⁻¹)','√(x – 1)','1/(x – 1)','x – 1','1/x'].forEach((t,i)=>{const y=5.4-i*0.95;V.line(-2.4,y,2.9,y,{an:'',w:1.2,c:GR});[-2,-1,0,1,2].forEach(x=>V.text(x,y,String(x).replace('-','–'),{a:'middle',dy:13,fs:8,c:GR,an:''}));V.text(-2.6,y,t,{a:'end',dx:-6,dy:4,fs:11,an:''})})}}),steps:[
 {t:'Gesucht: nur 1 verboten',x:'Ein Nenner, der genau bei x = 1 null wird, und sonst keine Einschränkung.',a:V=>{const y=5.4-3*0.95;V.line(-2.4,y,2.9,y,{c:HI,w:4});V.add('<circle cx="'+V.sx(1)+'" cy="'+V.sy(y)+'" r="6" fill="#fff" stroke="'+HI+'" stroke-width="2.4" class="an-pop" style="animation-delay:.5s"/>')}},
 {t:'Die anderen',x:'1/(x + 1) verbietet –1, 1/x verbietet 0, x – 1 verbietet nichts. Die Wurzeln verlangen x &gt; 0 bzw. x ≥ 1.',a:V=>{[[0,-1],[5,0]].forEach(q=>{const y=5.4-q[0]*0.95;V.add('<circle cx="'+V.sx(q[1])+'" cy="'+V.sy(y)+'" r="5" fill="#fff" stroke="'+PEN+'" stroke-width="2"/>')})}}]},
A3:{steps:[
 {t:'Umformen',m:'a · x = 15'},
 {t:'Fall a ≠ 0',x:'Dividieren geht: genau eine Lösung x = 15/a.'},
 {t:'Fall a = 0',x:'Links steht 0 · x = 0, rechts 15. Die Gleichung 0 = 15 ist nie erfüllt.',m:'a = 0 &nbsp;⇒&nbsp; keine reelle Lösung'}]},
A4:{steps:[
 {t:'Richtungsvektor',m:vec('PQ')+' = Q – P = '+cv(4,'–1','–1')},
 {t:'Jeder Punkt der Geraden',m:'A = P + t · '+vec('PQ')+', &nbsp;t ≠ 0 und t ≠ 1',x:'t = 0 ergibt P, t = 1 ergibt Q.'},
 {t:'Zum Beispiel t = 2',m:'A = '+cv('–1',0,3)+' + 2 · '+cv(4,'–1','–1')+' = '+cv(7,'–2',1)}]},
A5:{viz:h=>B(h,{W:360,H:280,x0:-3.6,x1:3.8,y0:-3.6,y1:3.4,l:14,r:10,t:10,b:14,label:'Gerade g mit Normalvektor',init:V=>{V.axes([-3,-2,-1,1,2,3],[-3,-2,-1,1,2,3],'x','y');V.path(x=>-1-2*x/3,-3.6,3.7,{an:''});V.pt(-3,1,{an:''});V.pt(3,-3,{an:''})}}),steps:[
 {t:'Richtung ablesen',m:cv(3,'–3')+' – '+cv('–3',1)+' = '+cv(6,'–4')+' → '+cv(3,'–2'),a:V=>{V.arrow(-3,1,0,-1,{c:PEN,w:3})}},
 {t:'Normal dazu',x:'Komponenten tauschen, ein Vorzeichen ändern.',m:vec('n')+' = '+cv(2,3),a:V=>{V.arrow(0,-1,2,2,{c:HI,w:3});V.text(2,2,'n',{c:HI,it:1,dx:6})}},
 {t:'Probe',m:'3 · 2 + (–2) · 3 = 0'}]},
A6:{viz:h=>B(h,{W:380,H:240,x0:0,x1:300,y0:0,y1:190,l:0,r:0,t:0,b:0,label:'Gang mit zwei rechtwinkeligen Dreiecken',init:V=>{[[30,170,260,170],[260,170,260,10],[30,90,180,90],[180,90,180,10]].forEach(q=>V.line(q[0],q[1],q[2],q[3],{an:'',w:1.4,c:GR}));V.line(70,170,260,31.8,{an:'',w:2});V.pt(70,170,{lab:'A',dy:-8,an:''});V.pt(180,90,{lab:'E',dx:-14,dy:16,an:''});V.pt(260,31.8,{lab:'B',dx:6,an:''});V.arc(180,90,22,180,216,{an:'',c:INK,w:1.4});V.text(150,82,'α',{it:1,fs:12,an:''})}}),steps:[
 {t:'AB in zwei Stücke',x:'E teilt AB in AE und EB. Jedes Stück ist Hypotenuse eines rechtwinkeligen Dreiecks.'},
 {t:'Oben: AE',x:'Die Gangbreite 3 m liegt dem Winkel α gegenüber.',m:'AE = '+fr(3,'sin(α)'),a:V=>{V.poly([[70,170],[70,90],[180,90]],{fill:'rgba(31,79,191,.16)',c:'none'});V.line(70,170,70,90,{c:PEN,w:3,dl:.3});V.text(74,130,'3 m',{c:PEN,fs:11,dl:.4})}},
 {t:'Unten: EB',x:'Bei E liegt derselbe Winkel α zwischen EB und der Waagrechten (Scheitelwinkel). Die Gangbreite 2 m liegt an α an.',m:'EB = '+fr(2,'cos(α)'),a:V=>{V.poly([[180,90],[260,90],[260,31.8]],{fill:'rgba(180,83,42,.18)',c:'none'});V.line(180,90,260,90,{c:HI,w:3,dl:.3});V.text(220,90,'2 m',{c:HI,fs:11,dy:-6,a:'middle',dl:.4})}},
 {t:'Zusammen',m:'AB = '+fr(3,'sin(α)')+' + '+fr(2,'cos(α)')}]},
A7:{viz:h=>B(h,{W:420,H:250,x0:-1,x1:34,y0:-0.3,y1:6,l:40,r:10,t:10,b:22,label:'Lohnsteuer in Abhängigkeit vom Einkommen',init:V=>{V.axes([11,18,31],[1.4,5.3],'E in 1 000 €','L in 1 000 €')}}),steps:[
 {t:'Bis 11 000 €',x:'Keine Lohnsteuer.',a:V=>{V.line(0,0,11,0,{c:PEN,w:3.4})}},
 {t:'11 000 € bis 18 000 €',x:'20 % vom Teil über 11 000 €. Bei 18 000 € sind das 20 % von 7 000 € = 1 400 €.',a:V=>{V.line(11,0,18,1.4,{c:PEN,w:3.4});V.pt(18,1.4,{c:PEN,lab:'1 400',dx:-40,dy:-6,dl:.6})}},
 {t:'Bis 31 000 €',x:'Dazu 30 % von 13 000 € = 3 900 €.',m:'1 400 + 3 900 = 5 300',a:V=>{V.line(18,1.4,31,5.3,{c:HI,w:3.4});V.pt(31,5.3,{c:HI,lab:'5 300',dx:-46,dy:-6,dl:.6})}},
 {t:'Kein Sprung',x:'Besteuert wird immer nur der Mehrbetrag. Der Graph ist durchgehend und knickt bei 11 000 € und 18 000 €.'}]},
A8:{viz:h=>B(h,{W:400,H:260,x0:-6,x1:2,y0:-18,y1:8,l:30,r:10,t:10,b:20,label:'Gerade mit Nullstelle bei –4',init:V=>{V.axes([-6,-4,-2,0,2],[-15,-10,-5,5],'x','f(x)')}}),steps:[
 {t:'Zwei Schritte, minus 6',x:'f(x + 2) = f(x) – 6: zwei Schritte nach rechts, 6 nach unten.',m:'k = '+fr('–6',2)+' = –3',a:V=>{V.line(-4,0,-2,0,{c:GR,d:'4 4'});V.line(-2,0,-2,-6,{c:HI,w:3,dl:.3});V.text(-2,-3,'–6',{c:HI,dx:6,w:700,dl:.5})}},
 {t:'Nullstelle',m:'f(–4) = –3 · (–4) + d = 0 &nbsp;⇒&nbsp; d = –12',a:V=>{V.pt(-4,0,{c:PEN,lab:'(–4 | 0)',dy:-8});V.path(x=>-3*x-12,-6,1.5,{c:PEN})}},
 {t:'Ergebnis',m:'f(x) = –3 · x – 12'}]},
A9:{viz:h=>B(h,{W:380,H:260,x0:-5,x1:0.5,y0:-32,y1:32,l:30,r:10,t:10,b:12,label:'Punkte der Tabellen',init:V=>{V.axes([-4,-2],[-30,-15,15,30],'x','f(x)')}}),steps:[
 {t:'Test: x · f(x)',x:'Bei f(x) = a/x ist x · f(x) = a, also für beide Zeilen gleich.'},
 {t:'Erste Tabelle',m:'(–2) · 30 = –60 = (–4) · 15 &nbsp;✓',a:V=>{V.path(x=>-60/x,-4.8,-1.9,{c:PEN});V.pt(-2,30,{c:PEN});V.pt(-4,15,{c:PEN})}},
 {t:'Fünfte Tabelle',m:'(–2) · (–24) = 48 = (–4) · (–12) &nbsp;✓',a:V=>{V.path(x=>48/x,-4.8,-1.6,{c:HI});V.pt(-2,-24,{c:HI});V.pt(-4,-12,{c:HI})}},
 {t:'Die anderen',x:'Zum Beispiel (–2) · (–20) = 40, aber (–4) · (–30) = 120.'}]},
A10:{viz:h=>B(h,{W:380,H:260,x0:-1.5,x1:6,y0:-4,y1:6,l:20,r:10,t:10,b:16,label:'Parabel mit f(0) = f(r)',init:V=>{V.axes([-1,1,2,3,4,5],[-2,2,4],'x','')}}),steps:[
 {t:'c und b',m:'f(0) = c = 1, &nbsp;f(–1) = '+fr(2,3)+' – b + 1 = 5 &nbsp;⇒&nbsp; b = –'+fr(10,3),a:V=>{V.pt(0,1,{c:PEN,lab:'(0 | 1)'});V.pt(-1,5,{c:PEN,lab:'(–1 | 5)'})}},
 {t:'f(r) = 1',x:'Gleich wie bei 0. Auf einer Parabel liegen gleiche Funktionswerte symmetrisch zum Scheitel.',a:V=>{V.path(x=>2/3*x*x-10/3*x+1,-1.3,5.9,{c:PEN});V.line(-1,1,5.6,1,{c:HI,d:'5 4',dl:.4})}},
 {t:'Rechnen',m:fr(2,3)+' · r<sup>2</sup> – '+fr(10,3)+' · r = 0 &nbsp;⇒&nbsp; r = 5',a:V=>{V.pt(5,1,{c:HI,lab:'r = 5',dy:-8})}}]},
A11:{viz:h=>B(h,{W:380,H:250,x0:-0.6,x1:4.6,y0:-0.3,y1:4.4,l:14,r:10,t:10,b:16,label:'Exponentialfunktion durch P',init:V=>{V.axes([],[],'x','f(x)',{grid:false,lab:false});V.path(x=>0.7*Math.pow(1.6,x),-0.5,4.3,{an:''})}}),steps:[
 {t:'P einsetzen',m:'f(3) = a · b<sup>3</sup> = c',a:V=>{V.pt(3,2.867,{c:PEN,lab:'P = (3 | c)',a:'end',dx:-8})}},
 {t:'Nach b auflösen',m:'b<sup>3</sup> = '+fr('c','a')+' &nbsp;⇒&nbsp; b = ∛('+fr('c','a')+')',a:V=>{V.pt(0,0.7,{c:HI,lab:'a',dx:8})}},
 {t:'Ergebnis',m:'f(x) = a · (∛('+fr('c','a')+'))<sup>x</sup>'}]},
A12:{viz:h=>B(h,{W:420,H:220,x0:0,x1:6.6,y0:-1.9,y1:1.9,l:10,r:10,t:10,b:10,label:'Zwei Sinusfunktionen',init:V=>{V.axes([],[],'x','',{grid:false,lab:false})}}),steps:[
 {t:'Amplitude',x:'a und c sind die Höhen der Ausschläge.',a:V=>{V.path(x=>Math.sin(x),0,6.4,{c:PEN});V.path(x=>1.6*Math.sin(x),0,6.4,{c:HI,dl:.4});V.text(1.57,1,'a',{c:PEN,dx:6,dy:14});V.text(1.57,1.6,'c',{c:HI,dx:6,dl:.5})}},
 {t:'Frequenz',x:'b und d: Je größer, desto mehr Schwingungen im selben Bereich. Gleiche Nullstellen heißen b = d.',a:V=>{V.path(x=>1.6*Math.sin(2*x),0,6.4,{c:HI,d:'5 4'})}},
 {t:'Zuordnen',x:'Paar 1: gleiche Nullstellen, g höher → B. Paar 2: f höher und häufiger → E. Paar 3: f höher, g häufiger → A. Paar 4: g höher und häufiger → C.'}]},
A13:{steps:[
 {t:'Ableiten',m:'f(x) = a · x<sup>b</sup> &nbsp;⇒&nbsp; f′(x) = a · b · x<sup>b – 1</sup>'},
 {t:'Vergleichen',m:'c = a · b, &nbsp;d = b – 1'},
 {t:'Ergebnis',x:'a · b = c gilt immer. Die anderen stimmen nur in Sonderfällen.'}]},
A14:{viz:h=>B(h,{W:420,H:240,x0:-0.3,x1:5,y0:-2.4,y1:3,l:12,r:10,t:10,b:10,label:'Beschleunigung und Geschwindigkeit',init:V=>{V.axes([],[],'t','',{grid:false,lab:false})}}),steps:[
 {t:'a ist die Steigung von v',x:'a &gt; 0: v steigt. a &lt; 0: v fällt. Je größer |a|, desto steiler.'},
 {t:'Beispiel 2',x:'a fällt von 2 auf 0: v steigt, aber immer flacher.',a:V=>{V.path(t=>2-0.4*t,0,4.6,{c:GR});V.text(0.2,2,'a',{c:GR,dx:6});V.path(t=>2.6*(1-Math.exp(-0.7*t)),0,4.6,{c:PEN,dl:.4});V.text(4.4,2.5,'v',{c:PEN,dy:-6,dl:.6})}},
 {t:'Zuordnung',x:'a wächst von 0 → D. a fällt auf 0 → A. a negativ, gegen 0 → C. a konstant negativ → F.'}]},
A15:{viz:h=>B(h,{W:360,H:300,x0:-5,x1:5,y0:-5,y1:5,l:10,r:10,t:10,b:10,label:'Sattelpunkt bei (1 | 2)',init:V=>{V.axes([-4,-2,2,4],[-4,-2,2,4],'x','f(x)')}}),steps:[
 {t:'Was die Bedingungen sagen',x:'f(1) = 2: der Punkt. f′(1) = 0: waagrechte Tangente. f″(1) = 0: Wendestelle.',a:V=>{V.pt(1,2,{c:PEN,lab:'(1 | 2)'});V.line(0,2,2,2,{c:PEN,w:2.4,dl:.3})}},
 {t:'Sattelpunkt',x:'Der Graph wird bei (1 | 2) kurz waagrecht und läuft weiter in dieselbe Richtung.',a:V=>{V.path(x=>2+0.5*(x-1)**3,-1.2,3.6,{c:HI,w:3})}},
 {t:'Auch richtig',x:'Gespiegelt, also von links oben nach rechts unten.',a:V=>{V.path(x=>2-0.5*(x-1)**3,-1.2,3.6,{c:GR,d:'5 4'})}}]},
A16:{viz:h=>B(h,{W:380,H:250,x0:-0.2,x1:2.3,y0:0,y1:4,l:16,r:10,t:10,b:16,label:'Ober- und Untersumme',init:V=>{V.axes([1,2],[],'x','',{grid:false});V.path(x=>1+2.6*Math.sin(Math.PI*x/2)**1.4,0,2,{an:''})}}),steps:[
 {t:'Untersumme',x:'Auf [0; 1] ist f(0) der kleinste Wert, auf [1; 2] ist es f(2).',m:I2('≥')+' 1 · f(0) + 1 · f(2)',a:V=>{V.poly([[0,0],[1,0],[1,1],[0,1]],{fill:'rgba(31,79,191,.25)',c:PEN});V.poly([[1,0],[2,0],[2,1],[1,1]],{fill:'rgba(31,79,191,.25)',c:PEN,dl:.3})}},
 {t:'Obersumme',x:'Der größte Wert überhaupt ist f(1).',m:I2('≤')+' 2 · f(1)',a:V=>{V.poly([[0,0],[2,0],[2,3.6],[0,3.6]],{c:HI,w:2.4})}}]},
A17:{steps:[
 {t:'Konstanter Faktor',x:'b ist eine Zahl. Sie darf vor das Integral.',m:'∫<sub>a</sub><sup>b</sup> b · f(x) dx = b · (F(b) – F(a))'},
 {t:'Die Fallen',x:'∫ x dx ist x<sup>2</sup>/2, nicht x. Bei f(b · x) fehlt der Faktor 1/b. Produkte und Kehrwerte darf man nicht einzeln integrieren.'}]},
A18:{viz:h=>B(h,{W:400,H:250,x0:0,x1:6,y0:0,y1:3,l:24,r:10,t:10,b:20,label:'Fläche unter der Beschleunigung',init:V=>{V.axes([1,2,3,4,5],[1,2],'t in s','a(t)');V.path(t=>-0.1*t*t+t,0,6,{an:''})}}),steps:[
 {t:'Zuwachs der Geschwindigkeit',x:'Die Fläche unter a von 0 bis 5 ist der Zuwachs der Geschwindigkeit.',m:'∫<sub>0</sub><sup>5</sup> a(t) dt ≈ 8,33',a:V=>{V.area(t=>-0.1*t*t+t,0,5,{fill:'rgba(180,83,42,.3)'})}},
 {t:'Startwert dazu',m:'v(5) = 15 + 8,33 ≈ 23,3 m/s'}]},
A19:{viz:h=>B(h,{W:420,H:150,x0:0,x1:100,y0:0,y1:4,l:60,r:10,t:6,b:16,label:'Prozentstreifen der Gruppen',init:V=>{[['A',[30,60],3],['B',[20,70],1.4]].forEach(r=>{const b=[0].concat(r[1],[100]);[0,1,2].forEach(k=>V.poly([[b[k],r[2]-0.5],[b[k+1],r[2]-0.5],[b[k+1],r[2]+0.5],[b[k],r[2]+0.5]],{an:'',fill:['#D7DAE0','#9AA0AA','#5A606A'][k],c:INK,w:.8}));V.text(0,r[2],'Gruppe '+r[0],{dx:-6,a:'end',dy:4,fs:11,an:''})})}}),steps:[
 {t:'Anteile',m:'A: 30 %, 30 %, 40 % &nbsp; B: 20 %, 50 %, 30 %'},
 {t:'Modus',x:'Der breiteste Abschnitt: A bei 2, B bei 1.',m:'Modus A &gt; Modus B',a:V=>{V.poly([[60,2.5],[100,2.5],[100,3.5],[60,3.5]],{c:HI,w:3});V.poly([[20,0.9],[70,0.9],[70,1.9],[20,1.9]],{c:HI,w:3,dl:.3})}},
 {t:'Mittel',m:'A: 0,3 + 2 · 0,4 = 1,1 &nbsp; B: 0,5 + 2 · 0,3 = 1,1',x:'Gleich groß.'}]},
A20:{viz:h=>B(h,{W:420,H:250,x0:14,x1:36,y0:0,y1:0.095,l:36,r:10,t:10,b:22,label:'Histogramm der Temperaturen',init:V=>{V.axes([15,20,25,30,35],[0.02,0.04,0.06,0.08],'T in °C','')}}),steps:[
 {t:'Relative Häufigkeiten',m:'9/30 = 0,3, &nbsp;12/30 = 0,4, &nbsp;9/30 = 0,3'},
 {t:'Höhe = Anteil : Breite',m:'0,3 : 10 = 0,03, &nbsp;0,4 : 5 = 0,08, &nbsp;0,3 : 5 = 0,06',a:V=>{[[15,25,0.03],[25,30,0.08],[30,35,0.06]].forEach((r,i)=>V.poly([[r[0],0],[r[1],0],[r[1],r[2]],[r[0],r[2]]],{fill:'rgba(31,79,191,.22)',c:PEN,an:'growy',dl:i*.3}))}},
 {t:'Falle',x:'Die erste Klasse ist doppelt so breit. Mit Höhe 0,3 wäre ihre Fläche zehnmal zu groß.'}]},
A21:{steps:[
 {t:'Summe aus Mittel',x:'Mittel mal Anzahl ergibt die Summe.',m:'x<sub>1</sub> + … + x<sub>6</sub> = 6 · a, &nbsp;x<sub>1</sub> + … + x<sub>10</sub> = 10 · b'},
 {t:'Differenz',m:'x<sub>7</sub> + x<sub>8</sub> + x<sub>9</sub> + x<sub>10</sub> = 10 · b – 6 · a'}]},
A22:{viz:h=>B(h,{W:420,H:130,x0:0,x1:80,y0:0,y1:3,l:10,r:10,t:6,b:6,label:'Mögliche Anzahlen n',init:V=>{V.line(0,1.5,80,1.5,{an:'',w:1.4});[0,20,40,60,80].forEach(x=>V.text(x,1.5,String(x),{a:'middle',dy:16,fs:10,an:''}))}}),steps:[
 {t:'Schätzwert',m:'p = '+fr('n',300)},
 {t:'Grenzen',m:'0,12 · 300 = 36, &nbsp;0,2 · 300 = 60',a:V=>{V.line(36,1.5,60,1.5,{c:HI,w:6});V.pt(36,1.5,{c:HI,lab:'36',a:'middle',dx:0,dy:-10});V.pt(60,1.5,{c:HI,lab:'60',a:'middle',dx:0,dy:-10,dl:.3})}}]},
A23:{viz:h=>B(h,{W:380,H:230,x0:-0.6,x1:4.6,y0:0,y1:0.42,l:30,r:10,t:10,b:20,label:'Verteilung von X',init:V=>{V.axes([0,1,2,3,4],[0.1,0.2,0.3,0.4],'k','');[1,4,0,4,1].forEach((n,k)=>{if(n)V.bar(k,0.6,n/16,{an:'',op:.55})})}}),steps:[
 {t:'Summe 1',m:'1 – '+fr('1 + 4 + 4 + 1',16)+' = '+fr(6,16),a:V=>{V.bar(2,0.6,6/16,{c:HI,op:.9});V.text(2,6/16,'6/16',{a:'middle',dy:-6,c:HI,w:600,dl:.4})}},
 {t:'Bekannte Form',x:'Das ist die Binomialverteilung mit n = 4 und p = 0,5: (4 über 2) = 6.'}]},
A24:{steps:[
 {t:'Ein Pfad',x:'Ein Erfolg, 19 Misserfolge in einer bestimmten Reihenfolge.',m:'p · (1 – p)<sup>19</sup>'},
 {t:'Alle Pfade',x:'Der Erfolg kann bei jedem der 20 Versuche liegen.',m:'20 · p · (1 – p)<sup>19</sup>'}]}
};
function I2(r){return '∫<sub>0</sub><sup>2</sup> f(x) dx '+r}
const TD=window.TERMDATA&&window.TERMDATA['2025-05'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
