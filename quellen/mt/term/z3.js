/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Haupttermin 03.05.2022 (OpenMath). */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const E={
A1:{steps:[{t:'Probe mit a = –1',m:fr('–2','–1')+' = 2, &nbsp; –(–1) = 1',x:'Beide positiv.'},{t:'Allgemein',m:'negativ : negativ = positiv',x:'a – 1 &lt; 0 und a &lt; 0.'}]},
A2:{viz:h=>B(h,{W:300,H:200,x0:-1,x1:7,y0:-6,y1:8,label:'x² – 6x + a + 4',init:V=>V.axes([1,2,3,4,5,6],[-4,4],'x','')}),steps:[
 {t:'Umformen',m:'x<sup>2</sup> – 6x + a + 4 = 0'},
 {t:'Scheitel unter der Achse',m:'9 – (a + 4) &gt; 0 ⇒ a &lt; 5',a:V=>{V.path(x=>x*x-6*x+4+4,-0.5,6.5,{c:PEN});V.pt(3,-1,{c:HI,lab:'a = 4'})}}]},
A3:{steps:[{t:'Erste Zeile',m:'1 – 3s = 10 ⇒ s = –3'},{t:'Dritte Zeile',m:'a = –5 + 2 · (–3) = –11'}]},
A4:{steps:[{t:'Skalarprodukt',m:'7 · x – 3a · y = 0'},{t:'Prüfen',m:'7 · 1,5a – 3a · 3,5 = 0 ✓; &nbsp; 7 · (–6a²) – 3a · (–14a) = 0 ✓'}]},
A5:{steps:[{t:'Linkes Dreieck',m:'b = '+fr('q','cos(α)')+', &nbsp; h = q · tan(α)'},{t:'Rechtes Dreieck',m:'a = '+fr('p','cos(β)')+', &nbsp; c = q + '+fr('h','tan(β)')}]},
A6:{viz:h=>B(h,{W:300,H:180,x0:0,x1:360,y0:-1.3,y1:1.3,label:'sin(α)',init:V=>{V.axes([90,180,270,360],[-1,1],'α','');V.path(x=>Math.sin(x*Math.PI/180),0,360,{an:''})}}),steps:[
 {t:'sin ≥ 0',m:'[0°; 180°]',a:V=>V.line(0,0,180,0,{c:PEN,w:4})},
 {t:'sin ≠ 1',m:'90° weglassen ⇒ [0°; 90°)',a:V=>V.pt(90,1,{c:HI})}]},
A7:{steps:[{t:'Symmetrie und Periode',m:'f(x) = f(–x) → B, &nbsp; f(x + m) = f(x) → E'},{t:'Monotonie und Nullstellen',m:'fallend → D, &nbsp; f(x) ≠ 0 → F'}]},
A8:{steps:[{t:'Einsetzen',m:'f(x + 2) = k(x + 2) + d'},{t:'Vergleichen',m:'= kx + d + 2k = f(x) + 2k'}]},
A9:{viz:h=>B(h,{W:300,H:190,x0:0,x1:6,y0:0,y1:6,label:'3/x',init:V=>V.axes([1,2,3,4,5],[1,3,5],'x','')}),steps:[
 {t:'Typ',m:'indirekt proportional: f(x) = '+fr('a','x')},{t:'Treffer',m:'3 · x<sup>–1</sup> = '+fr(3,'x'),a:V=>V.path(x=>3/x,0.5,6,{c:PEN})}]},
A10:{viz:h=>B(h,{W:280,H:200,x0:-3,x1:3,y0:-9,y1:9,label:'ungerade Hochzahl',init:V=>{V.axes([-2,2],[-8,8],'x','');V.path(x=>x*x*x,-2.1,2.1,{an:''})}}),steps:[
 {t:'Punktsymmetrie',m:'f(–2) = –f(2)',a:V=>{V.pt(-2,-8,{c:PEN,lab:'v'});V.pt(2,8,{c:PEN,lab:'w'})}},{t:'Gleichung',m:'v = –w'}]},
A11:{viz:h=>B(h,{W:300,H:190,x0:0,x1:5.5,y0:0,y1:1.1,label:'Halbwertszeit',init:V=>{V.axes([1,2,3,4,5],[0.5,1],'t in T','');V.path(t=>Math.pow(0.5,t),0,5.5,{an:''})}}),steps:[
 {t:'Nach T',m:'m(T) = ½ m(0)',a:V=>V.pt(1,0.5,{c:PEN})},{t:'Jede weitere Halbwertszeit',m:'m(5T) = ½ m(4T)',a:V=>{V.pt(4,1/16,{c:HI});V.pt(5,1/32,{c:HI})}}]},
A12:{viz:h=>B(h,{W:320,H:190,x0:0,x1:0.02,y0:-1.4,y1:1.4,label:'Schwingungen',init:V=>V.axes([0.01,0.02],[-1,1],'t','')}),steps:[
 {t:'Amplitude',m:'1 &lt; '+fr(6,5)+' &lt; '+fr(5,4)+' ⇒ g',a:V=>V.path(t=>1.25*Math.sin(800*t),0,0.02,{c:PEN})},
 {t:'Frequenz',m:'500 &lt; 600 &lt; 800 ⇒ h am tiefsten',a:V=>V.path(t=>1.2*Math.sin(500*t),0,0.02,{c:HI})}]},
A13:{steps:[{t:'Zunahme',m:'G(6) – G(0) = 6 · 190 = 1 140 g'},{t:'Relativ',m:fr('1 140','3 200')+' = 0,35625 = 35,625 %'}]},
A14:{viz:h=>B(h,{W:300,H:210,x0:0,x1:5.3,y0:0,y1:1.35,label:'s(t)',init:V=>{V.axes([1,2,3,4,5],[0.4,0.8,1.2],'t','s');V.path(t=>0.05*t*t,0,5.2,{an:''})}}),steps:[
 {t:'Sekante [0; 4]',m:'Steigung 0,2 m/s',a:V=>V.line(0,0,4,0.8,{c:PEN,w:2.5})},
 {t:'Parallel ab t = 1',m:'trifft s bei t<sub>1</sub> = 3',a:V=>{V.line(1,0.05,3,0.45,{c:HI,w:3});V.pt(3,0.45,{c:HI})}}]},
A15:{steps:[{t:'Konstanter Faktor',m:'(a<sup>2</sup> · (f + g))′ = a<sup>2</sup> · (f + g)′'},{t:'Summenregel',m:'= a<sup>2</sup> · f′ + a<sup>2</sup> · g′',x:'Nach x abgeleitet, a² bleibt stehen.'}]},
A16:{viz:h=>B(h,{W:300,H:220,x0:0,x1:8.5,y0:-0.5,y1:7,label:'f und F',init:V=>{V.axes([2,4,6,8],[2,4,6],'x','');V.path(x=>x<=4?1:1-(x-4)/4,0,8,{an:''})}}),steps:[
 {t:'Bis 4',m:'F(4) = 4 · 1 = 4',a:V=>{V.area(x=>x<=4?1:1-(x-4)/4,0,4,{fill:'rgba(31,79,191,.25)'});V.line(0,0,4,4,{c:PEN,w:3})}},
 {t:'Von 4 bis 8',m:'F(8) = 4 + 2 = 6, flacher werdend',a:V=>{V.area(x=>1-(x-4)/4,4,8,{fill:'rgba(180,83,42,.35)'});V.path(x=>4+(x-4)-(x-4)*(x-4)/8,4,8,{c:HI})}}]},
A17:{viz:h=>B(h,{W:300,H:200,x0:-3,x1:3,y0:0,y1:6,label:'T(–1|2), H(1|4)',init:V=>V.axes([-2,-1,1,2],[2,4],'x','')}),steps:[
 {t:'Skizze',m:'f = –x³/2 + 3x/2 + 3',a:V=>{V.path(x=>-x*x*x/2+1.5*x+3,-2.4,2.4,{c:PEN});V.pt(-1,2,{c:HI});V.pt(1,4,{c:HI})}},
 {t:'Ablesen',m:'nach 1 fallend; Wechsel in (0; 2)'}]},
A18:{steps:[{t:'Hauptsatz',m:'∫<sub>0</sub><sup>7</sup> f(t) dt = F(7) – F(0) = 4 – 6 = –2'},{t:'Deutung',m:'absolute Änderung: Wasserstand sinkt um 2 mm'}]},
A19:{steps:[{t:'Reichste 50 %',m:'96 %'},{t:'Rest',m:'ärmste 50 %: 100 % – 96 % = 4 %'}]},
A20:{steps:[{t:'Anteile',m:'40 % + 52 % + 8 %'},{t:'Gewichtetes Mittel',m:'0,4 · 26 376 + 0,52 · 28 511 + 0,08 · 23 427 ≈ 27 250'}]},
A21:{steps:[{t:'Alle',m:'5 282 + 47 152 + 32 370 = 84 804'},{t:'Anteil',m:fr('5 282','84 804')+' ≈ 0,062'}]},
A22:{steps:[{t:'Binomialkoeffizient',m:PK.binom(20,4)+' = Anzahl der 4er-Auswahlen'},{t:'Deutung',m:'4 845 Möglichkeiten für eine Vierergruppe aus 20'}]},
A23:{viz:h=>B(h,{W:280,H:200,x0:0,x1:5,y0:0,y1:0.5,label:'P(X = k)',init:V=>{V.axes([1,2,3,4],[0.2,0.4],'k','');V.line(1,0,1,0.2,{c:INK,w:5,an:''});V.line(4,0,4,0.2,{c:INK,w:5,an:''})}}),steps:[
 {t:'Doppelt so groß',m:'P(X = 2) = 2 · 0,2 = 0,4',a:V=>V.line(2,0,2,0.4,{c:PEN,w:5})},
 {t:'Summe 1',m:'P(X = 3) = 1 – 0,8 = 0,2',a:V=>V.line(3,0,3,0.2,{c:HI,w:5})}]},
A24:{steps:[{t:'p aus E(X)',m:'30p = 12 ⇒ p = 0,4'},{t:'Technologie',m:'P(X ≤ 20) – P(X ≤ 17) ≈ 0,0204'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2022-05'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
