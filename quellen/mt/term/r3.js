/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 19.09.2023 (OpenMath). Aufbau wie q3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const f18=x=>-0.06*x*(x-2.2)*(x-5.6)*(x-6.6);
const E={
A1:{viz:h=>B(h,{W:440,H:110,x0:-11,x1:11,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zahlengerade',init:V=>{V.line(-10.8,1,10.8,1,{an:'',c:GR});[-10,-5,0,5,10].forEach(x=>V.text(x,1,String(x).replace('-','–'),{a:'middle',dy:16,fs:11,an:''}))}}),steps:[
 {t:'Ausrechnen',m:'–√(10²) = –10, &nbsp; (–√10)² = 10',x:'Quadrat und Wurzel heben sich auf: ganze Zahlen.',a:V=>{V.pt(-10,1,{c:PEN,lab:'C',dy:-10});V.pt(10,1,{c:PEN,lab:'F',dy:-10})}},
 {t:'Irrational',m:'2 – √10 ≈ –1,16, &nbsp; √10 : 2 ≈ 1,58',x:'√10 ist irrational, damit auch diese beiden.',a:V=>{V.pt(-1.16,1,{c:HI,lab:'A',dy:-10});V.pt(1.58,1,{c:HI,lab:'E',dy:-10})}}]},
A2:{steps:[{t:'Tagestarif',m:'G + S · K'},{t:'Nachtaufschlag',m:'F = 1,3 · (G + S · K)',x:'30 % auf den ganzen Tarif.'}]},
A3:{steps:[{t:'Anzahl',m:'I: a + b = 375'},{t:'Erlös',m:'II: 0,80 · a + 1,00 · b = 339',x:'Preis mal Anzahl, beide Sorten zusammen.'}]},
A4:{steps:[{t:'Punkte ablesen',m:'D = (0 | 3 | 0), &nbsp; F = (2 | 0 | 4)',x:'A im Ursprung, Kanten 2 (x), 3 (y), 4 (z).'},{t:'Spitze minus Schaft',m:vec('DF')+' = F – D = (2 | –3 | 4)'}]},
A5:{viz:h=>B(h,{W:300,H:280,x0:-2.5,x1:6.5,y0:-2.5,y1:6.5,label:'A, B und g',init:V=>{V.axes([-2,2,4,6],[-2,2,4,6],'x','y');V.line(-2.3,-2.3,6.3,6.3,{an:''});V.pt(-1,5,{lab:'A',an:''});V.pt(5,-1,{lab:'B',an:''})}}),steps:[
 {t:vec('AB'),m:vec('AB')+' = (5 | –1) – (–1 | 5) = (6 | –6)',a:V=>V.arrow(-1,5,5,-1,{c:PEN})},
 {t:'Richtung von g',m:'(1 | 1)',a:V=>V.arrow(1,1,2,2,{c:HI})},
 {t:'Skalarprodukt',m:'(6 | –6) · (1 | 1) = 6 – 6 = 0',x:'Skalarprodukt 0: normal.'}]},
A6:{steps:[{t:'Großes Dreieck',m:'tan(α) = '+fr('w','z')+' &nbsp;⇒&nbsp; z = '+fr('w','tan(α)')},{t:'Kleines Dreieck bei B',m:'sin(α) = '+fr('h','z')+' &nbsp;⇒&nbsp; h = z · sin(α)'},{t:'Einsetzen',m:'h = '+fr('w','tan(α)')+' · sin(α)'}]},
A7:{viz:h=>B(h,{W:340,H:220,x0:-3,x1:3,y0:-0.4,y1:5,label:'a · b^x',init:V=>V.axes([-2,-1,1,2],[1,2,3,4],'x','')}),steps:[
 {t:'b > 1',x:'Steigend, nach oben gebogen, immer positiv.',a:V=>V.path(x=>Math.pow(2,x),-3,2.3,{c:PEN})},
 {t:'0 < b < 1',x:'Fallend, nach oben gebogen, immer positiv. Für x → ∞ Annäherung an die x-Achse.',a:V=>V.path(x=>Math.pow(0.5,x),-2.3,3,{c:HI})},
 {t:'Gemeinsam',x:'Beide: keine Nullstelle, linksgekrümmt.'}]},
A8:{viz:h=>B(h,{W:320,H:240,x0:0,x1:5.4,y0:0,y1:40,label:'v(t)',init:V=>V.axes([1,2,3,4,5],[10,20,30,40],'t in s','v in m/s')}),steps:[
 {t:'Start',m:'v(0) = 20',a:V=>V.pt(0,20,{c:PEN})},
 {t:'Pro Sekunde + 3',m:'v(5) = 20 + 5 · 3 = 35',a:V=>{V.line(0,20,5,35,{c:PEN,w:3});V.pt(5,35,{c:HI})}}]},
A9:{viz:h=>B(h,{W:320,H:220,x0:-3,x1:3,y0:-3,y1:3,label:'a · x² + b',init:V=>V.axes([],[],'x','')}),steps:[
 {t:'Nullstellen',m:'x² = –'+fr('b','a'),x:'Zwei Lösungen, wenn die rechte Seite positiv ist.'},
 {t:'Bild',x:'a > 0 (nach oben offen) braucht b < 0. a < 0 braucht b > 0.',a:V=>{V.path(x=>0.6*x*x-2,-2.9,2.9,{c:PEN});V.path(x=>-0.6*x*x+2,-2.9,2.9,{c:HI})}},
 {t:'Bedingung',m:'a · b < 0'}]},
A10:{viz:h=>B(h,{W:320,H:220,x0:-2.5,x1:2.5,y0:-3,y1:3,label:'Grad 3',init:V=>V.axes([],[],'x','')}),steps:[
 {t:'Enden',x:'Grad 3: ein Ende oben, eines unten. Dazwischen wird die Achse gekreuzt.',a:V=>V.path(x=>x*x*x/2,-2.3,2.3,{c:PEN})},
 {t:'Mehr möglich',x:'Es können auch 3 Nullstellen sein: „mindestens eine“.',a:V=>V.path(x=>x*x*x-2*x,-2,2,{c:HI})}]},
A11:{steps:[{t:'Faktor pro Stunde',m:'1-mal: 2, &nbsp; 2-mal: 2² = 4'},{t:'Weiter',m:'3-mal: 2³ = 8, &nbsp; 4-mal: 2⁴ = 16',x:'C, B, F, D.'}]},
A12:{steps:[{t:'Periode',m:fr('2π','π/c')+' = 2c'},{t:'Gleichsetzen',m:'2c = '+fr(3,2)+' &nbsp;⇒&nbsp; c = '+fr(3,4)}]},
A13:{viz:h=>B(h,{W:360,H:220,x0:-0.4,x1:4.4,y0:0,y1:17000,l:50,label:'Kurs in €',init:V=>V.axes([0,1,2,3,4],[5000,10000,15000],'Quartal','')}),steps:[
 {t:'Größter Sprung',x:'Dezember 2017 bis März 2018: –9 775,62 €.',a:V=>{[16198.6,6422.98,5571.62,5362.46,3145.2].forEach((y,i)=>V.pt(i,y,{c:i<2?HI:PEN}));V.line(0,16198.6,1,6422.98,{c:HI,w:3})}},
 {t:'Relativ',m:fr('6 422,98 – 16 198,60','16 198,60')+' ≈ –0,603 = –60,3 %'}]},
A14:{steps:[{t:'Differenzenquotient',m:fr('s(2) – s(0)','2 – 0')+' = '+fr('4d',2)+' = 2d'},{t:'Gleichsetzen',m:'2d = 10 &nbsp;⇒&nbsp; d = 5'}]},
A15:{steps:[{t:'Ableiten',m:'F′(x) = –1,25 · (–b) · sin(b · x) = 1,25 · b · sin(b · x)',x:'Kettenregel: innere Ableitung b.'},{t:'Vergleich mit f',m:'1,25 · b = 2 &nbsp;⇒&nbsp; b = 1,6'}]},
A16:{viz:h=>B(h,{W:320,H:240,x0:-2.5,x1:4.5,y0:-2,y1:16,label:'Stammfunktion g',init:V=>{V.axes([-2,-1,1,2,3,4],[5,10,15],'x','g(x)');[[-2,3],[-1,0],[0,-1],[1,0],[2,3],[3,8],[4,15]].forEach(p=>V.pt(p[0],p[1],{an:'',r:3}))}}),steps:[
 {t:'Hauptsatz',m:'∫<sub>0</sub><sup>3</sup> f(x) dx = g(3) – g(0)',a:V=>{V.pt(0,-1,{c:PEN,lab:'g(0) = –1'});V.pt(3,8,{c:PEN,lab:'g(3) = 8',a:'end',dx:-8})}},
 {t:'Rechnen',m:'8 – (–1) = 9',a:V=>V.line(3,-1,3,8,{c:HI,w:3})}]},
A17:{viz:h=>B(h,{W:320,H:220,x0:-2.6,x1:2.6,y0:-1.5,y1:2.5,label:'zwei Maxima',init:V=>{V.axes([],[],'x','');V.path(x=>-0.3*x*x*x*x+1.2*x*x,-2.4,2.4,{an:''})}}),steps:[
 {t:'Dazwischen ein Tal',x:'Zwischen zwei Hochpunkten liegt genau ein Tiefpunkt: f′(c) = 0.',a:V=>V.pt(0,0,{c:PEN,lab:'c'})},
 {t:'Nicht mehr',x:'f′ hat Grad 3 und nur 3 Nullstellen: a, c und b. Dazwischen liegen zwei Wendestellen, nicht eine.',a:V=>{V.pt(-1.414,1.2,{c:HI});V.pt(1.414,1.2,{c:HI});V.pt(-0.816,0.6,{c:GR});V.pt(0.816,0.6,{c:GR})}}]},
A18:{viz:h=>B(h,{W:340,H:220,x0:-0.4,x1:7,y0:-4.3,y1:2.4,label:'Flächen und Integrale',init:V=>{V.axes([],[],'x','');V.path(f18,-0.2,6.9,{an:''})}}),steps:[
 {t:'Vorzeichen',x:'Über der Achse positiv, darunter negativ: 17, –50, 2.',a:V=>{V.area(f18,0,2.2,{fill:'rgba(31,79,191,.3)'});V.area(f18,2.2,5.6,{fill:'rgba(180,83,42,.3)'});V.area(f18,5.6,6.6,{fill:'rgba(31,79,191,.3)'})}},
 {t:'Rechnen',m:'17 – 50 + 2 = –31, &nbsp; 17 – 50 = –33, &nbsp; 17 + 50 + 2 = 69, &nbsp; –48 + 100 = 52'}]},
A19:{steps:[{t:'Verschieben',x:'Alle Werte + a: Lagemaße (Mittel, Median, Modus) wandern mit.'},{t:'Abstände bleiben',x:'Spannweite, Varianz und Standardabweichung ändern sich nicht. Passend: Median und Standardabweichung.'}]},
A20:{steps:[{t:'Umformen',m:fr('S','4')+' &lt; G<sub>2019</sub> &nbsp;⇔&nbsp; S &lt; 4 · G<sub>2019</sub>'},{t:'Nicht alle höher',x:'Wären alle 4 Jahre höher als 2019, läge auch der Durchschnitt höher. Also höchstens 3.'}]},
A21:{steps:[{t:'Unabhängig',m:'p<sub>1</sub> = p · p = p²'},{t:'Zwischen 0 und 1',m:'p² ≤ p',x:'Quadrieren macht Zahlen zwischen 0 und 1 kleiner oder gleich.'}]},
A22:{steps:[{t:'Mit Reihenfolge',m:'24 · 23 · 22 = 12 144'},{t:'Ohne Reihenfolge',m:'12 144 : 3! = 2 024 = '+PK.binom(24,3)}]},
A23:{steps:[{t:'Angabe',m:'P(X ≥ 10) = 0,35'},{t:'Gegenereignis',m:'P(X ≤ 9) = 0,65 &nbsp;⇒&nbsp; P(X &lt; 9) ≤ 0,65'}]},
A24:{steps:[{t:'Gegenereignis',m:'P(keine fehlerhaft) = 0,98<sup>n</sup>'},{t:'Ergebnis',m:'P(E) = 1 – 0,98<sup>n</sup>'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2023-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
