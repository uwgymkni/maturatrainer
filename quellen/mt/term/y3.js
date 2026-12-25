/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 20.09.2022 (OpenMath). */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const f13=x=>3/32*x*x*(x+2)*(4-x),f16=x=>x*(x-6)*(x-6)/16,fp16=x=>(3*x*x-24*x+36)/16;
const E={
A1:{steps:[{t:'Mengen ineinander',m:'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ'},{t:'Richtige Aussagen',m:'ℤ ⊂ ℚ, &nbsp; irrational ⊂ ℝ',x:'Jede ganze Zahl ist ein Bruch mit Nenner 1.'}]},
A2:{steps:[{t:'Wer zahlt was?',m:'Erwachsene x, Studierende x · (1 – '+fr('p',100)+'), Kinder und Jugendliche 0'},{t:'Summe',m:'G = E · x + S · x · (1 – '+fr('p',100)+')'}]},
A3:{steps:[{t:'Ein Drittel',m:'m = '+fr(1,3)+' · (k + m) ⇔ k + m = 3m'},{t:'Um 47 größer',m:'k = m + 47 ⇔ m = k – 47'}]},
A4:{viz:h=>B(h,{W:340,H:230,x0:-1,x1:14,y0:-2,y1:6.5,label:'Punkte und Vektoren',init:V=>{V.axes([2,4,6,8,10,12],[-2,2,4,6],'x','y');[[1,4],[5,5],[7,1]].forEach(p=>V.pt(p[0],p[1],{c:INK,an:''}))}}),steps:[
 {t:'C – A',m:'(6 | –3) = 3 · '+vec('v'),a:V=>{V.arrow(1,4,7,1,{c:PEN,w:3})}},
 {t:'C – B',m:'(2 | –4) = –2 · '+vec('w'),a:V=>V.arrow(5,5,7,1,{c:HI,w:3})}]},
A5:{steps:[{t:'Basisvektoren',m:'a = '+vec('AB')+', d = '+vec('AD')},{t:'Prüfen',m:'½(a + d) + ½(d – a) = d',x:'Und ½ '+vec('AD')+' = –½ '+vec('CB')+', weil '+vec('CB')+' = –d.'}]},
A6:{steps:[{t:'Stützpunkt',m:'P = (2 | –4 | 9)'},{t:'Normale Richtung',m:'(4 | –4 | 2) · (1 | 1 | 0) = 0',x:'Jeder Vektor mit Skalarprodukt 0 passt.'}]},
A7:{viz:h=>B(h,{W:280,H:220,x0:0,x1:8,y0:0,y1:7,label:'F(m)',init:V=>{V.axes([2,4,6,8],[2,4,6],'m','F');V.pt(5,3,{c:INK,an:'',lab:'A'})}}),steps:[
 {t:'Typ',m:'F(m) = '+fr('v<sup>2</sup>','r')+' · m',x:'Direkt proportional.'},
 {t:'Gerade durch 0 und A',a:V=>V.line(0,0,8,4.8,{c:PEN,w:3})}]},
A8:{steps:[{t:'Gerade und Parabel',m:'linear → D, Grad 2 → B'},{t:'Exponential und Sinus',m:'Exponential → F, Sinus → C',x:'F nähert sich der x-Achse, C schwingt.'}]},
A9:{viz:h=>B(h,{W:320,H:220,x0:0,x1:2200,y0:-2200,y1:4600,label:'E und G',init:V=>{V.axes([500,1000,1500,2000],[-2000,2000,4000],'x','');V.path(x=>2*x,0,2200,{an:'',c:GR});V.path(x=>1.5*x-1800,0,2200,{an:'',c:GR})}}),steps:[
 {t:'Preis',m:'Steigung von E: 2 €/kg',a:V=>V.pt(1000,2000,{c:PEN})},
 {t:'Fixkosten',m:'G(0) = –1 800 ⇒ 1 800 €',a:V=>V.pt(0,-1800,{c:HI})}]},
A10:{steps:[{t:'Gesamtarbeit',m:'4 · 24 = 96 Maschinenminuten'},{t:'Aufteilen',m:'f(n) = '+fr(96,'n')}]},
A11:{viz:h=>B(h,{W:300,H:200,x0:0,x1:12,y0:0,y1:4300,label:'Verdopplung in 11 Tagen',init:V=>V.axes([2,4,6,8,10],[2000,4000],'Tage','')}),steps:[
 {t:'Verdopplung',m:'a<sup>11</sup> = 2',a:V=>V.path(t=>2000*Math.pow(2,t/11),0,11,{c:PEN})},
 {t:'Faktor',m:'a = 2<sup>1/11</sup> ≈ 1,065 ⇒ 6,5 %'}]},
A12:{viz:h=>B(h,{W:300,H:190,x0:0,x1:6.3,y0:-2.4,y1:2.4,label:'a · sin(b · x)',init:V=>{V.axes([1,2,3,4,5,6],[-2,-1,1,2],'x','');V.path(x=>Math.sin(x),0,6.3,{an:'',c:GR})}}),steps:[
 {t:'a größer',m:'Spanne 2a wächst',a:V=>V.path(x=>2*Math.sin(x),0,6.3,{c:PEN})},
 {t:'b größer',m:'Periode '+fr('2π','b')+' schrumpft',a:V=>V.path(x=>Math.sin(2*x),0,6.3,{c:HI})}]},
A13:{viz:h=>B(h,{W:300,H:230,x0:-3,x1:5,y0:-2,y1:5,label:'f',init:V=>{V.axes([-2,2,4],[2,4],'x','f(x)');V.path(f13,-2.5,4.25,{an:''})}}),steps:[
 {t:'Ablesen',m:'f(2) = 3, &nbsp; f(4) = 0',a:V=>{V.pt(2,3,{c:PEN});V.pt(4,0,{c:PEN})}},
 {t:'Relativ',m:fr('0 – 3',3)+' = –1'}]},
A14:{steps:[{t:'Differenzenquotient',m:fr('f(100) – f(0)',100)+' = mittlere Änderung pro Woche'},{t:'Deutung',m:'durchschnittlich 35 weniger pro Woche'}]},
A15:{steps:[{t:'Kettenregel',m:'g′(x) = a · k · f′(k · x)'},{t:'Einsetzen',m:'g′(0) = a · k · f′(0) = 2ak'}]},
A16:{viz:h=>B(h,{W:300,H:200,x0:0,x1:9,y0:-1.5,y1:4.5,label:'f und f′',init:V=>{V.axes([2,4,6,8],[1,2,3,4],'x','');V.path(f16,0,9,{an:''})}}),steps:[
 {t:'f′',m:'Parabel mit Tiefpunkt bei 4',x:'Links von 4 fällt f′.',a:V=>V.path(fp16,0,9,{c:PEN})},
 {t:'Stammfunktion',m:'f(6) = 0 ohne Vorzeichenwechsel',x:'F hat bei 6 eine Sattelstelle.',a:V=>V.pt(6,0,{c:HI})}]},
A17:{viz:h=>B(h,{W:300,H:200,x0:-4,x1:5,y0:-3,y1:5,label:'f′ zu Max bei –2 und Min bei 2',init:V=>V.axes([-2,2,4],[2,4],'x','')}),steps:[
 {t:'Nullstellen von f′',m:'f′(–2) = f′(2) = 0',a:V=>{V.path(x=>(x*x-4)/2,-3.6,4.4,{c:PEN});V.pt(-2,0,{c:HI});V.pt(2,0,{c:HI})}},
 {t:'Bei 4',m:'f′(4) &gt; 0',a:V=>V.pt(4,6,{c:HI})}]},
A18:{steps:[{t:'Integral',m:'∫<sub>0</sub><sup>3</sup> f(t) dt',x:'Zunahme der Fläche in den ersten 3 h.'},{t:'Plus Anfangsfläche',m:'5 + Zunahme',x:'Bedeckte Fläche nach 3 h in μm².'}]},
A19:{steps:[{t:'Fläche = Anzahl',m:'10 · 5 + 10 · 8 + 20 · 3'},{t:'Summe',m:'50 + 80 + 60 = 190'}]},
A20:{steps:[{t:'Gesamtpunkte',m:'16 · 38,5 + 41 + 47 = 704'},{t:'Mittel',m:fr(704,18)+' ≈ 39,1'}]},
A21:{steps:[{t:'11 Werte',m:'Median = 6. Wert = 3 200'},{t:'Folgerung',m:'eine Person genau 3 200 €, mindestens 6 höchstens 3 200 €'}]},
A22:{steps:[{t:'Anteil vom Anteil',m:'0,87 · 0,03'},{t:'Ergebnis',m:'0,0261 = 2,61 %'}]},
A23:{steps:[{t:'Symmetrie',m:binom9()},{t:'Ergebnis',m:'a = 9 – b'}]},
A24:{steps:[{t:'Mitte',m:'E(X) = 4 &lt; E(Y) = 5',x:'Beide Verteilungen sind symmetrisch.'},{t:'Streuung',m:'σ(X) &gt; σ(Y)',x:'X hat viel Gewicht am Rand.'}]}
};
function binom9(){return PK.binom(9,'k')+' = '+PK.binom(9,'9 – k')}
const TD=window.TERMDATA&&window.TERMDATA['2022-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
