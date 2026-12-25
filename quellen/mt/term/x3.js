/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 12.01.2022 (OpenMath). */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const E={
A1:{steps:[{t:'Rational = Bruch',m:fr(1,3)+' = 0,333… &nbsp; '+fr(1,4)+' = 0,25',x:'Jeder Bruch wird endlich oder periodisch.'},{t:'Gegenbeispiel',m:'√2 ist kein Bruch',x:'Damit sind „jede reelle Zahl“ und „jeder Bruch endlich“ falsch.'}]},
A2:{steps:[{t:'Geschwindigkeit nach t Sekunden',m:'30 – b · t'},{t:'Stillstand',m:'30 – b · t = 0'}]},
A3:{viz:h=>B(h,{W:300,H:190,x0:-12,x1:4,y0:-4,y1:20,label:'x² + kx + 4k',init:V=>V.axes([-8,-4,2],[5,10,15],'x','')}),steps:[
 {t:'Diskriminante null',m:'k<sup>2</sup> – 16k = 0 ⇒ k(k – 16) = 0'},
 {t:'k = 0',m:'x<sup>2</sup> = 0: Scheitel auf der Achse',a:V=>{V.path(x=>x*x,-4,4,{c:PEN});V.pt(0,0,{c:PEN})}},
 {t:'k = 16',m:'(x + 8)<sup>2</sup> = 0',a:V=>{V.path(x=>(x+8)*(x+8),-12,-3.6,{c:HI});V.pt(-8,0,{c:HI})}}]},
A4:{viz:h=>B(h,{W:280,H:200,x0:-3,x1:4,y0:-5,y1:7,label:'parallele Geraden',init:V=>{V.axes([-2,2],[-4,4],'x','y');V.path(x=>1-2*x,-2.5,3.5,{an:''})}}),steps:[
 {t:'Gleiche Steigung',m:'y = –2x + c',a:V=>V.path(x=>5-2*x,-0.8,4,{c:PEN})},{t:'Andere Höhe',m:'2x + y = 5 widerspricht 2x + y = 1'}]},
A5:{viz:h=>B(h,{W:300,H:170,x0:0,x1:18,y0:0,y1:9,label:'Gerade g',init:V=>{V.line(0,0,18,9,{c:INK,an:''});V.pt(8,4,{c:INK,lab:'A'});V.pt(12,6,{c:INK,lab:'B'})}}),steps:[
 {t:vec('AB')+' ablesen',m:'(4 | 2)',a:V=>V.arrow(8,4,12,6,{c:PEN})},
 {t:'t = –1,5',m:'(–6 | –3) von A aus',a:V=>{V.arrow(8,4,2,1,{c:HI});V.pt(2,1,{c:HI,lab:'C'})}}]},
A6:{steps:[{t:'Lange Stufe, flach',m:'l = 36,5 ⇒ h = 13,25 ⇒ φ = arctan('+fr('13,25','36,5')+') ≈ 19,95°'},{t:'Kurze Stufe, steil',m:'l = 21 ⇒ h = 21 ⇒ φ = 45°'}]},
A7:{viz:h=>B(h,{W:280,H:220,x0:0,x1:7.5,y0:0,y1:8.5,label:'Parabel',init:V=>{V.axes([1,2,3,4,5,6,7],[1,2,5,8],'x','');V.path(x=>(x-4)*(x-4)+1,1.2,6.8,{an:''})}}),steps:[
 {t:'f(x) ≤ 5',m:'x ∈ [2; 6]',a:V=>{V.line(0,5,7.3,5,{c:GR});V.line(2,0,6,0,{c:PEN,w:4})}},
 {t:'x ∈ [3; 5]',m:'f(x) ∈ [1; 2]',a:V=>V.line(0,1,0,2,{c:HI,w:5})}]},
A8:{viz:h=>B(h,{W:280,H:180,x0:-3,x1:3,y0:-2,y1:3,label:'y = d',init:V=>V.axes([-2,2],[-1,2],'x','y')}),steps:[
 {t:'Waagrecht',m:'k = 0',a:V=>V.line(-2.8,2,2.8,2,{c:PEN})},{t:'Nicht die Achse selbst',m:'d ≠ 0',a:V=>V.line(-2.8,0,2.8,0,{c:HI,w:3})}]},
A9:{viz:h=>B(h,{W:300,H:190,x0:0,x1:14,y0:0,y1:14,label:'26/x',init:V=>V.axes([2,6,10],[2,6,10],'x','f(x)')}),steps:[
 {t:'Fläche fix',m:'x · f(x) = 26'},{t:'Umformen',m:'f(x) = '+fr(26,'x'),a:V=>V.path(x=>26/x,1.9,13.8,{c:PEN})}]},
A10:{steps:[{t:'Zählen',m:'4 Nullstellen, 3 Extremstellen, 2 Wendestellen'},{t:'Grad n',m:'höchstens n Nullstellen ⇒ n ≥ 4'}]},
A11:{viz:h=>B(h,{W:300,H:190,x0:50,x1:85,y0:1000,y1:1900,label:'Punktzahl',init:V=>V.axes([55,60,70,80],[1200,1500,1800],'Alter','')}),steps:[
 {t:'Faktor',m:'a = ('+fr('1 650','1 800')+')<sup>1/5</sup> ≈ 0,9827',a:V=>{V.pt(55,1800,{c:INK});V.pt(60,1650,{c:INK});V.path(x=>1800*Math.pow(0.98274,x-55),55,84,{c:PEN})}},
 {t:'1 200 erreicht',m:'t ≈ 23,3 ⇒ Alter ≈ 78,3',a:V=>{V.line(50,1200,84,1200,{c:GR});V.pt(78.3,1200,{c:HI,lab:'78,3'})}}]},
A12:{steps:[{t:'Fester Faktor?',m:'+'+fr(1,10)+' → · 1,1 &nbsp; +5 % → · 1,05'},{t:'Kein fester Faktor',m:'+20 000 linear, +10 000, +20 000, … quadratisch, 5 % dann 15 % wechselnd'}]},
A13:{viz:h=>B(h,{W:280,H:190,x0:-0.6,x1:4,y0:-0.5,y1:4.8,label:'f',init:V=>{V.axes([1,2,3],[1,2,3,4],'x','');V.path(x=>-x*x+3*x+2,-0.5,3.6,{an:''})}}),steps:[
 {t:'f(b) = f(0)',m:'–b<sup>2</sup> + 3b + 2 = 2'},{t:'Sekante waagrecht',m:'b = 3',a:V=>{V.line(0,2,3,2,{c:PEN,w:3});V.pt(0,2,{c:PEN});V.pt(3,2,{c:HI,lab:'b = 3'})}}]},
A14:{viz:h=>B(h,{W:280,H:180,x0:0,x1:10,y0:0,y1:7,label:'Füllstand',init:V=>{V.axes([2,8],[3,6],'t','f(t)');V.path(x=>6*(1-Math.exp(-x/3)),0,9.6,{an:''})}}),steps:[
 {t:'Steigt',m:'f′(t) &gt; 0',a:V=>V.pt(2,6*(1-Math.exp(-2/3)),{c:PEN,lab:'t₁'})},{t:'Immer langsamer',m:'f″(t) &lt; 0',a:V=>V.pt(8,6*(1-Math.exp(-8/3)),{c:HI,lab:'t₂'})}]},
A15:{viz:h=>B(h,{W:300,H:170,x0:0,x1:32,y0:0,y1:11.5,label:'v',init:V=>{V.axes([5,10,15,20,25,30],[5,10],'t','v');V.path(t=>10-(t-15)*(t-15)/22.5,0,30,{an:''})}}),steps:[
 {t:'Hochpunkt von v',m:'a(15) = 0',a:V=>V.pt(15,10,{c:HI})},{t:'v &gt; 0',m:'s steigt immer',a:V=>V.area(t=>10-(t-15)*(t-15)/22.5,0,30,{fill:'rgba(31,79,191,.22)'})}]},
A16:{viz:h=>B(h,{W:280,H:180,x0:-1,x1:5,y0:-2,y1:4,label:'f',init:V=>{V.axes([1,3],[2],'x','');V.path(x=>(x-2)*(x-2)-1,-0.5,4.5,{an:''})}}),steps:[
 {t:'Fällt, dann steigt',m:'f′(x₁) &lt; 0 &lt; f′(x₂)',a:V=>{V.pt(0.5,1.25,{c:PEN,lab:'x₁'});V.pt(3.5,1.25,{c:PEN,lab:'x₂'})}},{t:'Dazwischen',m:'f′(x₀) = 0, Monotoniewechsel',a:V=>V.pt(2,-1,{c:HI,lab:'x₀'})}]},
A17:{steps:[{t:'Stammfunktion von g',m:'F(x) + 2x'},{t:'Einsetzen',m:'(10 + 8) – (1 + 2) = 15'}]},
A18:{steps:[{t:'Vorzeichen von r',m:'bis 2 positiv, danach negativ ⇒ Maximum bei t = 2'},{t:'Bilanz',m:'2 + (–8) = –6 L'}]},
A19:{steps:[{t:'Ordnen',m:'3, 3, 4, 4, <b>4</b>, 5, 6, <b>6</b> | <b>6</b>, 6, 7, <b>7</b>, 7, 8, 8, 10'},{t:'Fünf Kennzahlen',m:'3 · 4 · 6 · 7 · 10'}]},
A20:{steps:[{t:'Mittel 25',m:'200 + a + b = 250 ⇒ a + b = 50'},{t:'Median 26',m:'je ein Wert links von 25 und rechts von 27, z. B. 16 und 34'}]},
A21:{steps:[{t:'Anteil',m:'h = '+fr('4 026','65 270')},{t:'Ergebnis',m:'≈ 0,0617'}]},
A22:{steps:[{t:'1 – p',m:'nicht gelb'},{t:'Hoch 3',m:'dreimal hintereinander nicht gelb'}]},
A23:{steps:[{t:'Gewichten',m:'0,01 · 10 + 0,04 · 2'},{t:'Ergebnis',m:'E(X) = € 0,18'}]},
A24:{viz:h=>B(h,{W:300,H:170,x0:-3.5,x1:3.5,y0:0,y1:0.45,label:'Glockenkurve',init:V=>{V.axes([-2,-1,1,2],[],'','');V.path(x=>Math.exp(-x*x/2)/2.5066,-3.4,3.4,{an:''})}}),steps:[
 {t:'μ ± σ',m:'≈ 68 %',a:V=>V.area(x=>Math.exp(-x*x/2)/2.5066,-1,1,{fill:'rgba(31,79,191,.3)'})},
 {t:'ab μ – 2σ',m:'≈ 98 %',a:V=>V.area(x=>Math.exp(-x*x/2)/2.5066,-2,3.4,{fill:'rgba(180,83,42,.2)'})}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2022-01'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
