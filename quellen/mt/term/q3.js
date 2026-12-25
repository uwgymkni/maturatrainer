/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 10.01.2024 (OpenMath). Aufbau wie p3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const TG=(V,f,x,h,c)=>{const m=(f(x+1e-4)-f(x-1e-4))/2e-4;V.line(x-h,f(x)-m*h,x+h,f(x)+m*h,{c,w:3});V.pt(x,f(x),{c,r:3.5})};
const f7=x=>x*x*x+3*x*x,f14=x=>0.3+0.12*x+0.09*x*x+0.012*x*x*x,d16=x=>(x+3)*(x+1)*(x-3)/6;
const bin=(n,p,k)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return c*Math.pow(p,k)*Math.pow(1-p,n-k)};
const E={
A1:{viz:h=>B(h,{W:440,H:110,x0:-4.5,x1:4.5,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zahlengerade',init:V=>{V.line(-4.3,1,4.3,1,{an:'',c:GR});[-4,-3,-2,-1,0,1,2,3,4].forEach(x=>V.text(x,1,String(x).replace('-','–'),{a:'middle',dy:16,fs:11,an:''}))}}),steps:[
 {t:'Nach x auflösen',m:'x = '+fr('c',2),x:'x muss eine ganze Zahl sein.'},
 {t:'Welche c passen?',x:'c = 2x mit x ∈ ℤ: genau die geraden ganzen Zahlen, auch 0 und die negativen.',a:V=>[-4,-2,0,2,4].forEach(x=>V.pt(x,1,{c:PEN,r:5}))},
 {t:'Gegenbeispiel',x:'c = 3 ergibt x = 1,5. Das ist keine ganze Zahl.',a:V=>V.pt(3,1,{c:HI,r:5})}]},
A2:{steps:[{t:'Summe',m:'3 · a + 5 · (a + 10) = 8a + 50'},{t:'Durch die Anzahl',m:'G = '+fr('8a + 50',8)+' = a + 6,25',x:'Gewichtetes Mittel: 8 Spenden insgesamt.'}]},
A3:{steps:[{t:'Masse',m:'m = '+fr(5,'0,625')+' = 8 kg'},{t:'Neue Kraft',m:'F<sub>2</sub> = 8 · 0,5 = 4 N',x:'Gleiche Masse: F und a sind direkt proportional.'}]},
A4:{viz:h=>B(h,{W:380,H:200,x0:0,x1:11,y0:0,y1:6,label:'Kurs des Schiffs',init:V=>{V.axes([2,4,6,8,10],[1,2,3,4,5],'x','y');V.pt(2,3,{lab:'A',an:''});V.pt(10,5,{lab:'B',an:''})}}),steps:[
 {t:'20 Minuten',m:'B – A = (8 | 2)',a:V=>V.arrow(2,3,10,5,{c:GR})},
 {t:'5 Minuten',m:vec('s')+' = '+fr(1,4)+' · (8 | 2) = (2 | 0,5)',x:'Konstante Geschwindigkeit: gleich lange Teilstücke.',a:V=>{[0,1,2,3].forEach(i=>V.arrow(2+2*i,3+0.5*i,4+2*i,3.5+0.5*i,{c:i?GR:HI,dl:i*0.15}))}}]},
A5:{steps:[{t:'Parallel',m:vec('b')+' = k · '+vec('a'),x:'Jeder parallele Vektor ist ein Vielfaches.'},{t:'Länger',m:'| k | &gt; 1, z. B. k = 2: '+vec('b')+' = (4 | –2 | 6)'}]},
A6:{viz:h=>B(h,{W:300,H:240,x0:0,x1:6,y0:0,y1:5,label:'Segel als Dreieck',init:V=>{V.poly([[4.5,0.5],[1.5,0.5],[4.5,4]],{an:''});V.line(4.5,0.2,4.5,4.8,{an:'',w:3})}}),steps:[
 {t:'Katheten',x:'Senkrecht am Mast: h – d. Waagrecht unten: b.',a:V=>{V.line(4.5,0.5,4.5,4,{c:PEN,w:4});V.text(4.5,2.3,'h – d',{dx:8,c:PEN});V.line(1.5,0.5,4.5,0.5,{c:HI,w:4});V.text(3,0.5,'b',{dy:16,c:HI,a:'middle'})}},
 {t:'Tangens',m:'tan(α) = '+fr('b','h – d')+' &nbsp;⇒&nbsp; α = arctan('+fr('b','h – d')+')',x:'b liegt α gegenüber, h – d liegt an α.',a:V=>V.text(4.2,3.4,'α',{c:HI,fs:14})}]},
A7:{viz:h=>B(h,{W:320,H:260,x0:-3.6,x1:2.4,y0:-1.4,y1:4.8,label:'Graph von f',init:V=>{V.axes([-3,-2,-1,1,2],[-1,1,2,3,4],'x','f(x)');V.path(f7,-3.25,1.08,{an:''})}}),steps:[
 {t:'Steigend',x:'Bis zum Hochpunkt (–2 | 4) steigt f. Dann fällt f bis (0 | 0).',a:V=>V.path(f7,-3.25,-2,{c:PEN,w:5})},
 {t:'Wendestelle',x:'Genau in der Mitte zwischen den Extremstellen –2 und 0.',m:'x = –1',a:V=>V.pt(-1,2,{c:HI,lab:'W'})}]},
A8:{steps:[{t:'Startwert',m:'h(0) = 180',x:'Zu Beginn ist das Wasser 180 cm hoch.'},{t:'Steigung',m:'k = –30 cm/h',x:'Pro Stunde sinkt die Oberfläche um 30 cm.'}]},
A9:{viz:h=>B(h,{W:300,H:260,x0:-4,x1:4,y0:-1,y1:7,label:'f und g',init:V=>{V.axes([],[],'x','');V.path(x=>0.5*x*x+1,-3.5,3.5,{an:''});V.text(-3.2,6,'f',{it:1,an:''})}}),steps:[
 {t:'Vorzeichen',x:'f ist nach oben offen: a &gt; 0. Dann ist c &lt; –a negativ: g ist nach unten offen.'},
 {t:'Breite',x:'| c | &gt; a: g ist schmäler als f.',a:V=>V.path(x=>3-1.2*x*x,-1.85,1.85,{c:PEN})},
 {t:'Scheitel',x:'d &gt; b: Der Scheitel von g liegt auf der Achse über dem von f.',a:V=>{V.pt(0,1,{c:GR});V.pt(0,3,{c:HI,lab:'d'})}}]},
A10:{steps:[{t:'Extremstellen',x:'f′ hat Grad 3, also 1 oder 3 Nullstellen: 1 oder 3 Extremstellen.'},{t:'Wendestellen',x:'f″ hat Grad 2: 0 oder 2 Wendestellen. Bei 3 Extremstellen sind es sicher 2.'},{t:'Übrig',x:'„0 Nullstellen, 1 Extremstelle, 0 Wendestellen“ (z. B. x<sup>4</sup> + 1) und „1 Nullstelle, 3 Extremstellen, 2 Wendestellen“.'}]},
A11:{viz:h=>B(h,{W:360,H:230,x0:0,x1:10,y0:0,y1:11000,l:52,label:'Aufrufe',init:V=>V.axes([2,4,6,8,10],[2000,4000,6000,8000,10000],'t in h','')}),steps:[
 {t:'Faktor',m:'700 : 500 = 980 : 700 = 1,4',x:'Pro Stunde mal 1,4.',a:V=>[0,1,2,3].forEach(t=>V.pt(t,500*Math.pow(1.4,t),{c:PEN,r:3.5}))},
 {t:'Gleichung',m:'500 · 1,4<sup>t</sup> = 10 330 &nbsp;⇒&nbsp; t = '+fr('ln(20,66)','ln(1,4)')+' ≈ 9,0',a:V=>{V.path(t=>500*Math.pow(1.4,t),0,9,{c:PEN});V.pt(9,10330,{c:HI,lab:'t₁ ≈ 9',a:'end',dx:-8})}}]},
A12:{viz:h=>B(h,{W:380,H:200,x0:-1.8,x1:6.6,y0:-2.2,y1:2.2,label:'a · sin(b · x)',init:V=>{V.axes([],[-2,-1,1,2],'x','');V.path(Math.sin,-1.6,6.5,{c:GR,an:''})}}),steps:[
 {t:'a ablesen',x:'Höchster Wert = | a |. Fällt der Graph nach 0 zuerst, ist a negativ.',a:V=>V.path(x=>-1.5*Math.sin(2*x),-1.6,6.5,{c:PEN})},
 {t:'b ablesen',x:'Periode 2π : b. Kürzer als 2π heißt b &gt; 1, länger heißt b &lt; 1.',a:V=>V.path(x=>1.5*Math.sin(2*x/3),-1.6,6.5,{c:HI})}]},
A13:{steps:[{t:'In Minuten',m:'A: 43 → 41, B: 64 → 58, C: 41 → 42, D: 68 → 62'},{t:'Relativ',m:'B: '+fr(-6,64)+' = –9,375 %, D: '+fr(-6,68)+' ≈ –8,8 %',x:'Gleiche 6 Minuten, aber bei B ist der Ausgangswert kleiner.'}]},
A14:{viz:h=>B(h,{W:340,H:240,x0:-0.4,x1:6,y0:-0.4,y1:5,label:'Sekante wird Tangente',init:V=>{V.axes([],[],'x','f(x)');V.path(f14,0,5.6,{an:''})}}),steps:[
 {t:'Sekante',x:'Durch (a | f(a)) und (b | f(b)). Steigung: Differenzenquotient.',a:V=>{const a=1.6,b=3.6,m=(f14(b)-f14(a))/(b-a);V.line(0.6,f14(a)-m,5.2,f14(a)+m*3.6,{c:GR});V.pt(a,f14(a),{c:GR,lab:'a',dy:18});V.pt(b,f14(b),{c:INK,lab:'b',dy:18})}},
 {t:'a → b',x:'Der linke Punkt wandert nach b. Die Sekante dreht sich zur Tangente in (b | f(b)).',a:V=>TG(V,f14,3.6,1.6,HI)}]},
A15:{steps:[{t:'Zähler und Nenner',m:fr('p(500) – p(300)','500 – 300'),x:'Druckänderung in hPa durch Höhenänderung in m.'},{t:'Bedeutung',x:'Mittlere Änderung des Luftdrucks pro Meter zwischen 300 m und 500 m, in hPa/m.'}]},
A16:{viz:h=>B(h,{W:340,H:250,x0:-3.6,x1:3.6,y0:-3.2,y1:2.2,label:'Graph von f′',init:V=>{V.axes([-3,-2,-1,1,2,3],[-3,-2,-1,1,2],'x','f′(x)');V.path(d16,-3.4,3.45,{an:''})}}),steps:[
 {t:'[2; 3]',x:'f′ ist negativ (f fällt), aber f′ steigt: f ist linksgekrümmt.',a:V=>V.path(d16,2,3,{c:PEN,w:5})},
 {t:'Wendestellen',x:'Extremstellen von f′ sind Wendestellen von f: genau 2.',a:V=>{V.pt(-2.08,d16(-2.08),{c:HI});V.pt(1.41,d16(1.41),{c:HI})}},
 {t:'Maximum',x:'Nur bei x = –1 wechselt f′ von + auf –. Bei –3 und 3 sind Minima.',a:V=>V.pt(-1,0,{c:PEN,lab:'Max'})}]},
A17:{steps:[{t:'Ableitungen bei 0',m:'f′(0) = c, &nbsp; f″(0) = 2b'},{t:'b = 0, c ≠ 0',m:'f″(0) = 0 ⇒ Wendestelle'},{t:'c = 0, b ≠ 0',m:'f′(0) = 0, f″(0) ≠ 0 ⇒ Extremstelle'}]},
A18:{steps:[{t:'Kostenzuwachs',m:'K(110) – K(100) = ∫<sub>100</sub><sup>110</sup> K′(x) dx',x:'Grenzkosten integrieren ergibt die Änderung der Gesamtkosten.'},{t:'Technologie',m:'≈ 115 505,23 €'}]},
A19:{viz:h=>B(h,{W:440,H:110,x0:10,x1:51,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Daten auf der Zahlengerade',init:V=>{V.line(10,0.6,51,0.6,{an:'',c:GR});[10,20,30,40,50].forEach(x=>V.text(x,0.6,x,{a:'middle',dy:16,fs:11,an:''}));const D=[12,12,15,15,16,22,23,27,27,31,31,31,32,32,32,32,41,42,47,47,49,49],c={};D.forEach(x=>{c[x]=(c[x]||0)+1;V.pt(x,0.6+0.28*c[x],{r:3.5,an:''})})}}),steps:[
 {t:'Median',x:'22 Werte: 11. und 12. Wert sind 31.',a:V=>V.line(31,0.4,31,1.8,{c:PEN,w:3})},
 {t:'Modus und Spannweite',x:'32 kommt 4-mal vor. 49 – 12 = 37.',a:V=>{V.line(32,0.4,32,1.8,{c:HI,w:3});V.line(12,1.85,49,1.85,{c:HI,w:2})}}]},
A20:{steps:[{t:'Sicher positiv',m:'Spannweite = x<sub>n</sub> – x<sub>1</sub> &gt; 0',x:'Positiv minus negativ.'},{t:'Streuung',x:'Die Werte sind verschieden, also ist die Standardabweichung größer als 0. Mittel und Median können negativ sein.'}]},
A21:{steps:[{t:'Grundraum',m:'8 Ausgänge: KKK, KKZ, KZK, KZZ, ZKK, ZKZ, ZZK, ZZZ'},{t:'2. Wurf Z',m:'E = {KZK, KZZ, ZZK, ZZZ}'}]},
A22:{steps:[{t:'Ein Pfad',m:fr('n','n + 5')+' · '+fr('n – 1','n + 4')+' · '+fr(5,'n + 3'),x:'grün, grün, rot. Ohne Zurücklegen sinken die Nenner.'},{t:'Reihenfolgen',m:'· 3',x:'Die rote Kugel kann 1., 2. oder 3. sein. Jeder Pfad hat dasselbe Produkt.'}]},
A23:{viz:h=>B(h,{W:340,H:220,x0:-0.6,x1:5.6,y0:0,y1:0.42,l:40,label:'Verteilung von X',init:V=>V.axes([0,1,2,3,4,5],[0.1,0.2,0.3,0.4],'k','')}),steps:[
 {t:'Bekannte Werte',x:'Summe für k ≤ 3: 0,45.',a:V=>[0.001,0.008,0.131,0.31].forEach((p,k)=>V.bar(k,0.5,p,{c:'#8C97AD'}))},
 {t:'Gegenereignis',m:'P(X &gt; 3) = 1 – 0,45 = 0,55',a:V=>{V.bar(4,0.5,0.372,{c:PEN});V.bar(5,0.5,0.178,{c:PEN})}}]},
A24:{viz:h=>B(h,{W:360,H:220,x0:19.5,x1:30.5,y0:0,y1:0.26,l:40,label:'B(30; 0,9)',init:V=>V.axes([20,22,24,26,28,30],[0.1,0.2],'k','')}),steps:[
 {t:'Erwartungswert',m:'E(X) = 30 · 0,9 = 27',a:V=>{for(let k=20;k<=27;k++)V.bar(k,0.6,bin(30,0.9,k),{c:'#8C97AD'})}},
 {t:'Größer als 27',m:'P(X ≥ 28) ≈ 0,2277 + 0,1413 + 0,0424 ≈ 0,4114',a:V=>{for(let k=28;k<=30;k++)V.bar(k,0.6,bin(30,0.9,k),{c:PEN})}}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2024-01'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
