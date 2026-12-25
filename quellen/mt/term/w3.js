/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 17.09.2021 (OpenMath). Aufbau wie q3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const K7=x=>6000+30*x,E7=x=>60*x,p8=x=>3000-250*x,s12=t=>100*Math.pow(0.5,t/30),T13=t=>20+56*Math.exp(-0.4*t),f16=x=>-x*x*x+3*x*x-1;
const E={
A1:{steps:[{t:'Beispiel',m:'5 – 3 = 2 ∈ ℕ, &nbsp; 3 – 5 = –2 ∉ ℕ'},{t:'Bedingung',m:'n &gt; m',x:'Die Differenz darf nicht negativ werden.'}]},
A2:{viz:h=>B(h,{W:300,H:200,x0:-1,x1:7,y0:-3,y1:12,label:'x² – 6x + c',init:V=>{V.axes([1,2,3,4,5,6],[5,10],'x','');V.path(x=>x*x-6*x+5,-0.4,6.4,{an:'',c:GR})}}),steps:[
 {t:'Scheitel',m:'x = 3, &nbsp; f(3) = c – 9',x:'Die Parabel ist nach oben offen. Keine Nullstelle, wenn der Scheitel über der x-Achse liegt.',a:V=>V.pt(3,-4,{c:GR})},
 {t:'Bedingung',m:'c – 9 &gt; 0 ⇒ c &gt; 9',a:V=>{V.path(x=>x*x-6*x+11,-0.2,6.2,{c:PEN});V.pt(3,2,{c:HI,lab:'c = 11'})}}]},
A3:{steps:[{t:'Differenz',m:'K<sub>2</sub> – K<sub>1</sub>',x:'Für jedes Kind: Zuwachs in n Monaten (cm).'},{t:'Durch n',m:fr(1,'n')+' · (K<sub>2</sub> – K<sub>1</sub>)',x:'Mittlerer Zuwachs pro Monat, für jedes Kind einzeln.'}]},
A4:{steps:[{t:'Koordinaten',m:'G = (0 | 1 | 1), &nbsp; A = (1 | 0 | 0)',x:'D ist der Ursprung, Kantenlänge 1.'},{t:'Vektor',m:vec('GA')+' = A – G = (1 | –1 | –1)'}]},
A5:{viz:h=>B(h,{W:300,H:280,x0:-1,x1:7,y0:-1,y1:6,label:'c = 2a + b',init:V=>{V.axes([1,2,3,4,5,6],[1,2,3,4,5],'x','y');V.arrow(1,2,6,4,{an:'',c:INK,w:2.5})}}),steps:[
 {t:'2 · a',m:'2 · (2 | –1) = (4 | –2)',a:V=>V.arrow(1,2,5,0,{c:PEN,w:3})},
 {t:'Rest bis c',m:vec('b')+' = (5 | 2) – (4 | –2) = (1 | 4)',a:V=>V.arrow(5,0,6,4,{c:HI,w:3})}]},
A6:{steps:[{t:'Rechter Winkel bei γ',m:'α + β = 90°',x:'Beide anderen Winkel sind spitz.'},{t:'Komplementwinkel',m:'sin(β) = cos(α) = '+fr(3,5)}]},
A7:{viz:h=>B(h,{W:320,H:220,x0:0,x1:500,y0:0,y1:36000,l:44,label:'K und E',init:V=>{V.axes([100,200,300,400],[10000,20000,30000],'x','');V.path(K7,0,480,{an:'',c:GR});V.path(E7,0,480,{an:'',c:GR})}}),steps:[
 {t:'Preis',m:'12 000 : 200 = 60 €',a:V=>V.pt(200,12000,{c:PEN})},
 {t:'Gewinn bei 400',m:'24 000 – 18 000 = 6 000 €',a:V=>{V.line(400,K7(400),400,E7(400),{c:HI,w:4});V.pt(400,E7(400),{c:HI})}}]},
A8:{viz:h=>B(h,{W:300,H:200,x0:0,x1:13,y0:0,y1:3300,l:40,label:'p(x)',init:V=>{V.axes([2,4,6,8,10,12],[1000,2000,3000],'x','');V.path(p8,0,12,{an:'',c:GR})}}),steps:[
 {t:'Gerade ablesen',m:'p(x) = 3 000 – 250 · x',a:V=>{V.pt(0,3000,{c:PEN});V.pt(12,0,{c:PEN})}},
 {t:'Mal Menge',m:'E(x) = (3 000 – 250x) · x',a:V=>V.path(x=>p8(x)*x/3,0,12,{c:HI})}]},
A9:{steps:[{t:'Steigung',m:'k = '+fr('0,1','25')+' = 0,004'},{t:'Punkt einsetzen',m:'300 = 0,004 · (–14) + d ⇒ d = 300,056'}]},
A10:{viz:h=>B(h,{W:280,H:220,x0:-4.5,x1:4.5,y0:-4,y1:4,label:'f₁ und f₂',init:V=>V.axes([-4,-2,2,4],[-3,3],'x','')}),steps:[
 {t:'Öffnung',m:'a &lt; 0 &lt; c',a:V=>{V.path(x=>-x*x/16+3,-4,4,{c:PEN});V.path(x=>x*x/16-3,-4,4,{c:PEN})}},
 {t:'Achsenabschnitt',m:'b = 3 &gt; d = –3',a:V=>{V.pt(0,3,{c:HI});V.pt(0,-3,{c:HI})}}]},
A11:{viz:h=>B(h,{W:300,H:200,x0:0,x1:30,y0:0,y1:760,l:36,label:'700 · 0,92^t',init:V=>{V.axes([10,20,30],[200,400,600],'t','');V.path(t=>700*Math.pow(0.92,t),0,30,{an:''})}}),steps:[
 {t:'Gleichung',m:'700 · 0,92<sup>t</sup> = 100',a:V=>V.line(0,100,30,100,{c:GR})},
 {t:'Logarithmieren',m:'t = '+fr('ln(1/7)','ln(0,92)')+' ≈ 23,3 h',a:V=>{V.pt(23.34,100,{c:HI});V.line(23.34,100,23.34,0,{c:HI})}}]},
A12:{viz:h=>B(h,{W:300,H:200,x0:0,x1:120,y0:0,y1:105,l:34,label:'Strahlungsintensität',init:V=>{V.axes([30,60,90],[25,50,100],'t','');V.path(s12,0,120,{an:''})}}),steps:[
 {t:'Halbe Intensität',m:'50 %',a:V=>V.line(0,50,30,50,{c:PEN,w:2})},
 {t:'Ablesen',m:'T = 30 Jahre',x:'Probe: Nach 60 Jahren 25 %.',a:V=>{V.pt(30,50,{c:HI});V.pt(60,25,{c:HI})}}]},
A13:{viz:h=>B(h,{W:300,H:200,x0:0,x1:5.5,y0:0,y1:80,label:'T(t)',init:V=>{V.axes([1,2,3,4,5],[20,40,60],'t','');V.path(T13,0,5.5,{an:''})}}),steps:[
 {t:'Tangente bei 1',m:'T′(1) = –15 °C/h',a:V=>V.line(0,T13(1)+15,3,T13(1)-30,{c:PEN,w:2})},
 {t:'Sekante 1 bis 3',m:fr('T(3) – T(1)',2)+' ≈ –10,0 &gt; –15',x:'Der Graph wird flacher, die Sekante ist weniger steil.',a:V=>V.line(1,T13(1),3,T13(3),{c:HI,w:3})}]},
A14:{steps:[{t:'Erster Schritt',m:'x<sub>1</sub> = 1,2 · x<sub>0</sub> – 2'},{t:'Zweiter Schritt',m:'x<sub>2</sub> = 1,2 · (1,2x<sub>0</sub> – 2) – 2 = 1,44 · x<sub>0</sub> – 4,4'}]},
A15:{steps:[{t:'Ableitung',x:'Zu f gibt es genau eine Ableitungsfunktion.'},{t:'Stammfunktion',m:'F′ = f',x:'F ist nur bis auf eine Konstante bestimmt. F′(a) = f(a) gilt immer.'}]},
A16:{viz:h=>B(h,{W:300,H:220,x0:-1,x1:3,y0:-1.5,y1:3.5,label:'f mit T, W, H',init:V=>{V.axes([1,2],[1,2,3],'x','');V.path(f16,-0.8,3,{an:''})}}),steps:[
 {t:'Tiefpunkt bei 0',m:'f′(0) = 0, &nbsp; f″(0) &gt; 0',a:V=>V.pt(0,-1,{c:PEN,lab:'T'})},
 {t:'Wendepunkt bei 1',m:'f′(1) = 3 &gt; 0',x:'Bei 2 ist der Hochpunkt: f′(2) = 0, f″(2) &lt; 0.',a:V=>{V.pt(1,1,{c:HI,lab:'W'});V.line(0.3,-1.1,1.7,3.1,{c:HI,w:2})}}]},
A17:{steps:[{t:'Integral',m:'∫<sub>0</sub><sup>10</sup> b(s) ds',x:'Gesamtverbrauch in Litern auf 10 km.'},{t:'Durch 10',m:'V in L/km',x:'Durchschnittlicher Verbrauch pro Kilometer.'}]},
A18:{steps:[{t:'Vorzeichen',x:'Von 0 bis 4 liegt der Graph über der Achse, von 4 bis etwa 5,6 darunter.'},{t:'Vergleich',m:'∫<sub>0</sub><sup>5</sup> = ∫<sub>0</sub><sup>4</sup> + (negativ)',x:'Und ∫<sub>3</sub><sup>4</sup> &gt; 0 &gt; ∫<sub>4</sub><sup>5</sup>.'}]},
A19:{steps:[{t:'Minimum',m:'0a = 5 ⇒ a = 5'},{t:'Median',m:fr('28 + 3b',2)+' = 30 ⇒ b = 2',x:'Bei 30 Werten: Mittel aus 15. und 16. Wert.'}]},
A20:{steps:[{t:'Mittel',m:'86 – 20 = 66',x:'Lagemaße wandern mit.'},{t:'Spannweite',m:'(103 – 20) – (29 – 20) = 74',x:'Streumaße bleiben gleich.'}]},
A21:{steps:[{t:'Gegenereignis',m:'(1 – p)<sup>2</sup> = 0,64'},{t:'Wurzel',m:'1 – p = 0,8 ⇒ p = 0,2'}]},
A22:{steps:[{t:'Ohne Reihenfolge',m:PK.binom('1 000',2)},{t:'Ausrechnen',m:fr('1 000 · 999',2)+' = 499 500'}]},
A23:{viz:h=>B(h,{W:300,H:190,x0:1850,x1:2150,y0:0,y1:1.1,l:20,label:'Dichte',init:V=>{V.axes([2000,2060],[],'x','');V.path(x=>Math.exp(-0.5*Math.pow((x-2000)/50,2)),1850,2150,{an:''})}}),steps:[
 {t:'Rechte Hälfte',m:'P(X ≥ 2 000) = 0,5',a:V=>V.area(x=>Math.exp(-0.5*Math.pow((x-2000)/50,2)),2000,2150,{fill:'rgba(31,79,191,.25)'})},
 {t:'Abziehen',m:'0,5 – 0,46 = 0,04',a:V=>V.area(x=>Math.exp(-0.5*Math.pow((x-2000)/50,2)),2060,2150,{fill:'rgba(180,83,42,.55)'})}]},
A24:{steps:[{t:'p',m:'p = '+fr(80,400)+' = 0,2'},{t:'σ',m:'σ = √(400 · 0,2 · 0,8) = √64 = 8'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2021-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
