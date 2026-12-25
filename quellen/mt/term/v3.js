/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 11.01.2023 (OpenMath). Aufbau wie q3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)',PI=Math.PI;
const f18=x=>x*x-x-2;
const E={
A1:{steps:[{t:'Summe',m:'a &lt; 0, b &lt; 0 ⇒ a + b &lt; 0'},{t:'Produkt',m:'a &lt; 0, b &lt; 0 ⇒ a · b &gt; 0'},{t:'Widerspruch',x:'Eine negative Zahl kann nicht gleich einer positiven sein.'}]},
A2:{steps:[{t:'In Gramm',m:'3 kg = 3 · 10<sup>3</sup> g'},{t:'Teilen',m:fr('3 · 10<sup>3</sup>','3 · 10<sup>–23</sup>')+' = 10<sup>3 – (–23)</sup> = 10<sup>26</sup>'}]},
A3:{steps:[{t:'Nettomieten',m:'B – K = (3 600 | 4 100 | 4 200 | 5 100)'},{t:'60 %',m:'G = 0,6 · (B – K) = (2 160 | 2 460 | 2 520 | 3 060)'}]},
A4:{viz:h=>B(h,{W:320,H:190,x0:-0.3,x1:4.3,y0:-0.3,y1:2.3,label:'Rechteck',init:V=>{V.poly([[0,0],[4,0],[4,2],[0,2]],{an:''});V.pt(0,0,{lab:'A',an:''});V.pt(4,0,{lab:'B',an:''});V.pt(4,2,{lab:'C',an:''});V.pt(0,2,{lab:'D',an:''});V.pt(1,2,{lab:'T',an:'',c:HI})}}),steps:[
 {t:'Nach rechts',m:'r = '+fr(1,4),x:'DT : TC = 1 : 3, T liegt ein Viertel der Breite rechts von D.',a:V=>V.arrow(0,0,1,0,{c:PEN,w:3})},
 {t:'Nach oben',m:'s = –1',x:vec('DA')+' zeigt nach unten. Hinauf geht es mit –'+vec('DA')+'.',a:V=>V.arrow(1,0,1,2,{c:HI,w:3})}]},
A5:{steps:[{t:'B ∈ g',x:'Ein gemeinsamer Punkt: identisch oder schneidend.'},{t:vec('a')+' · '+vec('b')+' = 0',x:'Die Richtungen stehen normal, also nicht parallel. Damit nicht identisch, sondern schneidend.'}]},
A6:{viz:h=>B(h,{W:300,H:190,x0:-0.3,x1:6.4,y0:-0.4,y1:3.6,label:'Viereck mit Höhe',init:V=>V.poly([[0,0],[6,0],[2.5,3],[0,3]],{an:''})}),steps:[
 {t:'Höhe einzeichnen',x:'Von der Ecke oben rechts senkrecht nach unten: Länge d.',a:V=>V.line(2.5,3,2.5,0,{c:PEN,w:3})},
 {t:'Dreieck bei β',m:'tan(β) = '+fr('d','a – c'),x:'Die Ankathete ist a minus das obere Stück c.',a:V=>V.line(2.5,0,6,0,{c:HI,w:4})}]},
A7:{viz:h=>B(h,{W:320,H:220,x0:0,x1:56,y0:0,y1:26,label:'h(G) = V₀ : G',init:V=>{V.axes([10,20,30,40,50],[5,10,15,20,25],'G','h');V.path(G=>500/G,20,55,{an:''})}}),steps:[
 {t:'Punkt ablesen',m:'(25 | 20)',a:V=>V.pt(25,20,{c:PEN})},
 {t:'Volumen',m:'V<sub>0</sub> = 25 · 20 = 500 cm³',x:'Probe mit (50 | 10): ebenfalls 500.',a:V=>V.pt(50,10,{c:HI})}]},
A8:{steps:[{t:'Gerade und Parabel',x:'a · x + b mit a &gt; 0 steigt: genau eine Nullstelle (F). a · x² + b ist achsensymmetrisch (A).'},{t:'Exponential und Sinus',x:'a · b<sup>x</sup> mit 0 &lt; b &lt; 1 fällt (C). sin ist punktsymmetrisch: f(–x) = –f(x) (B).'}]},
A9:{viz:h=>B(h,{W:300,H:220,x0:0,x1:2.8,y0:0,y1:32,label:'Fallhöhe',init:V=>{V.axes([0.5,1,1.5,2,2.5],[10,20,30],'t in s','h in m');V.path(t=>30-4.9*t*t,0,2.47,{an:''})}}),steps:[
 {t:'Gleichung',m:'30 – 4,9 · t<sup>2</sup> = 4',a:V=>V.line(0,4,2.8,4,{c:GR})},
 {t:'Lösen',m:'t = √('+fr(26,'4,9')+') ≈ 2,30 s',a:V=>V.pt(2.3035,4,{c:HI,lab:'t ≈ 2,3'})}]},
A10:{steps:[{t:'Fixkosten',m:'K(0) = 20 000'},{t:'Gleichung',m:'K(x) = 68 000 &nbsp;⇒&nbsp; x = 12',x:'Mit Technologie.'}]},
A11:{steps:[{t:'Faktor für 5 Jahre',m:fr('2,7','2,2')+' ≈ 1,227'},{t:'Zurückrechnen',m:'f(0) = 2,2 : 1,227<sup>2</sup> ≈ 1,46 m',x:'Zehn Jahre zurück: zweimal durch den Fünfjahresfaktor.'}]},
A12:{viz:h=>B(h,{W:360,H:200,x0:-0.5,x1:13.2,y0:-3.6,y1:3.6,label:'3 · sin(1,5 · x)',init:V=>{V.axes([],[-3,3],'x','');V.path(x=>3*Math.sin(1.5*x),0,13,{an:''})}}),steps:[
 {t:'a',m:'a = 3',x:'Höchster Funktionswert.',a:V=>V.pt(3*PI,3,{c:PEN,lab:'P₁'})},
 {t:'Periode',m:'drei Schwingungen bis 4π ⇒ Periode '+fr('4π',3),a:V=>{V.line(0,-3.3,4*PI/3,-3.3,{c:HI,w:3});V.pt(4*PI,0,{c:HI,lab:'P₂'})}},
 {t:'b',m:'b = 2π : '+fr('4π',3)+' = 1,5'}]},
A13:{steps:[{t:'Relative Änderung',m:fr('B(2017) – B(1960)','B(1960)'),x:'Zunahme bezogen auf den Wert von 1960.'},{t:'Bedeutung',m:'3,23 = 323 % Zunahme',x:'2017 lebten 4,23-mal so viele Menschen dort.'}]},
A14:{steps:[{t:'Verbrauch',m:'V(0) – V(180) Liter'},{t:'Pro Kilometer',m:fr('V(0) – V(180)',180)+' L/km'}]},
A15:{steps:[{t:'Gilt',m:'(g – h)′ = g′ – h′, &nbsp; (k · g)′ = k · g′'},{t:'Gilt nicht',x:'h(k · x) braucht die innere Ableitung k. Eine additive Konstante fällt weg. (g + h)′ ist g′ + h′, kein Produkt.'}]},
A16:{steps:[{t:'Integrieren',m:'v(t) = –'+fr(1,4)+' · t<sup>4</sup> + t<sup>3</sup> + C'},{t:'Startwert',m:'v(0) = C = 20'}]},
A17:{viz:h=>B(h,{W:320,H:200,x0:-2.6,x1:2.6,y0:-2,y1:2,label:'f und f″',init:V=>{V.axes([],[],'x','');V.line(-2.5,-1.3,2.5,1.3,{an:'',c:GR})}}),steps:[
 {t:'Vorzeichen von f″',x:'Links negativ (rechtsgekrümmt), rechts positiv (linksgekrümmt). Wendestelle bei 0.'},
 {t:'Passende Graphen',a:V=>{V.path(x=>0.22*x*x*x-1.1*x+0.35,-2.5,2.5,{c:PEN});V.path(x=>0.12*x*x*x+0.35*x+0.35,-2.5,2.5,{c:HI})}}]},
A18:{viz:h=>B(h,{W:320,H:220,x0:-2.6,x1:3.6,y0:-2.6,y1:4.2,label:'f(x) = x² – x – 2',init:V=>{V.axes([-2,-1,1,2,3],[-2,2,4],'x','');V.path(f18,-2.2,3.1,{an:''})}}),steps:[
 {t:'Unter der Achse',x:'Von –1 bis 2 ist das Integral negativ. Symmetrie zu 0,5: beide Hälften gleich groß.',a:V=>{V.area(f18,-1,0.5,{fill:'rgba(31,79,191,.25)'});V.area(f18,0.5,2,{fill:'rgba(31,79,191,.4)'})}},
 {t:'Über der Achse',x:'Links von –1 und rechts von 2 ist das Integral positiv.',a:V=>{V.area(f18,-2,-1,{fill:'rgba(180,83,42,.3)'});V.area(f18,2,3,{fill:'rgba(180,83,42,.3)'})}}]},
A19:{steps:[{t:'Summe',m:'6 · 12 = 72'},{t:'Rest',m:'x = 72 – (12 + 11 + 12 + 12 + 15) = 10'}]},
A20:{steps:[{t:'(1 – p)<sup>n</sup>',x:'n-mal Misserfolg.'},{t:'Gegenereignis',x:'E: mindestens einmal Erfolg.'}]},
A21:{steps:[{t:'Wann 3 Würfe?',x:'Nur wenn die ersten beiden Würfe verschieden sind: KZ oder ZK.'},{t:'Wahrscheinlichkeit',m:'0,25 + 0,25 = 0,5',x:'Der dritte Wurf beendet das Spiel sicher.'}]},
A22:{steps:[{t:'Wert',m:PK.binom(10,2)+' = 45'},{t:'Bedeutung',x:'Paare aus 10 ohne Reihenfolge: Teilmengen mit 2 Elementen, 2 Personen aus 10.'}]},
A23:{viz:h=>B(h,{W:300,H:200,x0:0,x1:5,y0:0,y1:0.55,l:36,label:'Verteilung von X',init:V=>V.axes([1,2,3,4],[0.1,0.2,0.3,0.4,0.5],'k','')}),steps:[
 {t:'Ablesen',x:'0,2 bei 1, 0,5 bei 2, 0,3 bei 4.',a:V=>{V.bar(1,0.3,0.2,{c:PEN});V.bar(2,0.3,0.5,{c:PEN});V.bar(4,0.3,0.3,{c:PEN})}},
 {t:'Gewichten',m:'E(X) = 0,2 + 1,0 + 1,2 = 2,4',a:V=>V.line(2.4,0,2.4,0.52,{c:HI,w:3})}]},
A24:{steps:[{t:'Gewinnwahrscheinlichkeit',m:'p = '+fr(2,24)+' = '+fr(1,12)},{t:'Erwartungswert',m:'E = n · '+fr(1,12)}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2023-01'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
