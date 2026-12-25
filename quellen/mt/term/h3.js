/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Haupttermin 21.05.2021 (OpenMath). */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const E={
A1:{steps:[{t:'Gegenzahl',m:'a + (–a) = 0, und –a ist rational'},{t:'Beispiel',m:'0,5 · 2 = 1 &lt; 2',x:'Die anderen drei kippen mit negativen Zahlen oder null.'}]},
A2:{steps:[{t:'Alter Preis',m:'49,90 : 1,178 ≈ 42,36'},{t:'Differenz',m:'49,90 – 42,36 ≈ € 7,54'}]},
A3:{steps:[{t:'II zählt Zimmer',m:'x + y = 12'},{t:'I zählt Betten',m:'4x + 6y = 56'}]},
A4:{viz:h=>B(h,{W:280,H:200,x0:-4,x1:4,y0:-4,y1:4,label:'g und h',init:V=>{V.line(-1.6,4,1.6,-4,{c:INK,an:''});V.line(-4,-3.5,3.5,3.5,{c:INK,an:''});V.pt(-1.1,2.8,{c:INK,lab:'A'});V.pt(0.19,0,{c:INK,lab:'B'});V.pt(-1.4,-1.5,{c:INK,lab:'C'})}}),steps:[
 {t:'Von C nach B',m:'t · '+vec('w'),a:V=>V.arrow(-1.4,-1.5,0.19,0,{c:PEN})},{t:'Von B nach A',m:'s · '+vec('v'),a:V=>V.arrow(0.19,0,-1.1,2.8,{c:HI})}]},
A5:{viz:h=>B(h,{W:260,H:240,x0:-2,x1:8,y0:-4,y1:6,label:'Quadrat',init:V=>{V.axes([1,3,5,7],[-3,1,5],'x','y');V.pt(5,-3,{c:INK,lab:'C'});V.pt(3,1,{c:INK,lab:'M'})}}),steps:[
 {t:'A gegenüber von C',m:'A = M – '+vec('MC')+' = (1 | 5)',a:V=>{V.arrow(3,1,1,5,{c:PEN});V.pt(1,5,{c:PEN,lab:'A'})}},
 {t:vec('MC')+' drehen',m:'(2 | –4) → (–4 | –2): B = (–1 | –1)',a:V=>{V.arrow(3,1,-1,-1,{c:HI});V.pt(-1,-1,{c:HI,lab:'B'})}}]},
A6:{steps:[{t:'Sinus',m:'sin(α) = '+fr('h','d')+' ⇒ d = '+fr('h','sin(α)')},{t:'Komplement',m:'cos(90° – α) = sin(α)'}]},
A7:{viz:h=>B(h,{W:260,H:200,x0:0,x1:10,y0:0,y1:8,label:'p(T)',init:V=>V.axes([],[],'T','p')}),steps:[
 {t:'Umformen',m:'p = '+fr('n · R','V')+' · T'},{t:'Direkt proportional',m:'Gerade durch den Ursprung',a:V=>V.line(0,0,9.5,7.6,{c:PEN,w:3})}]},
A8:{steps:[{t:'Differenzen und Quotienten',m:'E: +2 linear, D: ·2 exponentiell'},{t:'Bekannte Werte',m:'B = 2x² quadratisch, A: sin(1) ≈ 0,84'}]},
A9:{viz:h=>B(h,{W:280,H:200,x0:0,x1:13,y0:0,y1:17,label:'Ursprungsgerade',init:V=>V.axes([4,8,12],[5,10,15],'x','y')}),steps:[
 {t:'Durch den Ursprung',m:'k = '+fr(16,12),a:V=>{V.line(0,0,12.8,17.07,{c:PEN});V.pt(12,16,{c:INK,lab:'B'})}},{t:'y = 6',m:'x<sub>A</sub> = 6 : '+fr(4,3)+' = 4,5',a:V=>V.pt(4.5,6,{c:HI,lab:'A'})}]},
A10:{steps:[{t:'Gleichungen',m:'f(x) = –'+fr('x²',16)+' + 3, &nbsp; g(x) = '+fr('x²',16)+' – 3'},{t:'Spiegelbild',m:'g = –f ⇒ a = –c'}]},
A11:{steps:[{t:'Startwert egal',m:'Halbwertszeit: Zeit bis zur Hälfte'},{t:'Ordnen',m:'N₃ schnell, N₁ mittel, N₂ langsam ⇒ τ₃ &lt; τ₁ &lt; τ₂'}]},
A12:{viz:h=>B(h,{W:280,H:190,x0:-1,x1:4,y0:0,y1:8,label:'2 · 1,5^x',init:V=>V.axes([1,2,3],[2,4,6],'x','')}),steps:[
 {t:'Faktor 1,5',m:'f(x + 1) = 1,5 · f(x)'},{t:'f(1) = 3',m:'c = 2 ⇒ f(x) = 2 · 1,5<sup>x</sup>',a:V=>{V.path(x=>2*Math.pow(1.5,x),-1,4,{c:PEN});V.pt(1,3,{c:HI,lab:'(1|3)'})}}]},
A13:{steps:[{t:'Absolut',m:'81 – 88 = –7 kg'},{t:'Relativ',m:'–7 : 88 ≈ –8 %'}]},
A14:{steps:[{t:'Differenzenquotient null',m:'f(x₂) = f(x₁): gleiche Höhe'},{t:'Differenzialquotient negativ',m:'dort, wo f fällt: rechts vom Hochpunkt'}]},
A15:{steps:[{t:'Was fehlt bis 800?',m:'800 – F(n)'},{t:'7 % davon dazu',m:'F(n + 1) = F(n) + 0,07 · (800 – F(n))'}]},
A16:{steps:[{t:'Hauptsatz',m:'∫<sub>2</sub><sup>5</sup> f(x) dx = F(5) – F(2)'},{t:'Nicht verwechseln',m:fr('F(5) – F(2)','5 – 2')+' ist der Mittelwert von f'}]},
A17:{viz:h=>B(h,{W:280,H:170,x0:-3.8,x1:3.8,y0:0,y1:2.6,label:'f′',init:V=>{V.axes([-3,3],[1,2],'x','');V.path(x=>2*Math.exp(-x*x/8),-3.7,3.7,{an:''})}}),steps:[
 {t:'f′ &gt; 0',m:'f steigt streng',a:V=>V.area(x=>2*Math.exp(-x*x/8),-3,3,{fill:'rgba(31,79,191,.2)'})},{t:'Hochpunkt von f′',m:'Wendestelle von f bei 0',a:V=>V.pt(0,2,{c:HI})}]},
A18:{viz:h=>B(h,{W:280,H:180,x0:0,x1:7,y0:0,y1:27,label:'Z',init:V=>{V.axes([2,4,6],[5,15,25],'t','Z');V.line(0,25,6,15,{c:INK,an:''})}}),steps:[
 {t:'Fläche = Wassermenge',m:'Trapez',a:V=>V.area(t=>25-5*t/3,0,6,{fill:'rgba(31,79,191,.25)'})},{t:'Rechnen',m:fr('25 + 15',2)+' · 6 = 120 L'}]},
A19:{steps:[{t:'Kumulieren',m:'2, 12, <b>27</b>, 44, <b>64</b>, <b>80</b>, 92, 100'},{t:'Quartile',m:'25 % bei 5, 75 % bei 8'}]},
A20:{steps:[{t:'Ordnen',m:'1 300, 1 400, 1 500, <b>1 500</b>, 2 200, 2 300, 4 500'},{t:'Acht Werte',m:'4. und 5. Wert müssen 1 500 sein ⇒ höchstens 1 500'}]},
A21:{steps:[{t:'Fälle',m:'3-mal Kopf: 4 Möglichkeiten, 4-mal: 1'},{t:'Wahrscheinlichkeit',m:fr(5,16)+' = 0,3125'}]},
A22:{steps:[{t:'E(X) = 0',m:'–1,2 + 2b = 0 ⇒ b = 0,6'},{t:'Summe 1',m:'a = 1 – 0,3 – 0,6 = 0,1'}]},
A23:{steps:[{t:'Bauteile',m:'n = 200, k = 57, p = 0,34'},{t:'Bedeutung',m:'P(genau 57 von 200 wollen aufhören)'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2021-05'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
