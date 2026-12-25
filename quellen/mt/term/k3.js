/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 17.09.2025 (OpenMath). Aufbau wie s3.js. */
(function(){
const {cv}=PK,vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)',GRID='rgba(31,42,68,.13)';
const Bn=(n,k,p)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return c*p**k*(1-p)**(n-k)};
const ray=(V,y,from,open,c,dl)=>{V.line(from,y,4.6,y,{c,w:4,dl});V.add('<circle cx="'+V.sx(from)+'" cy="'+V.sy(y)+'" r="5" fill="'+(open?'#fff':c)+'" stroke="'+c+'" stroke-width="2" class="an-pop" style="animation-delay:'+(dl||0)+'s"/>')};

const E={
/* 1 */
A1:{viz:h=>B(h,{W:460,H:250,x0:-3,x1:5,y0:0,y1:5,l:96,r:12,t:6,b:6,label:'Definitionsmengen auf Zahlengeraden',init:V=>{[4,3,2,1].forEach((y,i)=>{V.line(-2.8,y,4.8,y,{an:'',w:1.2,c:GR});[-2,-1,0,1,2,3,4].forEach(x=>{V.line(x,y-0.08,x,y+0.08,{an:'',w:1,c:GR});V.text(x,y,String(x).replace('-','–'),{a:'middle',dy:15,fs:9,c:GR,an:''})});V.text(-3,y,['√x – 1','√(x – 1)','x/(x – 1)','x/(–x – 1)'][i],{a:'end',dx:-6,dy:4,fs:12,an:''})})}}),steps:[
 {t:'√x – 1',x:'Unter der Wurzel steht nur x. Das „– 1“ steht außerhalb und stört nicht.',m:'x ≥ 0 &nbsp;→ D [0; ∞)',a:V=>ray(V,4,0,false,PEN)},
 {t:'√(x – 1)',x:'Jetzt steht x – 1 unter der Wurzel.',m:'x – 1 ≥ 0 ⇒ x ≥ 1 &nbsp;→ F [1; ∞)',a:V=>ray(V,3,1,false,PEN)},
 {t:'x/(x – 1)',x:'Der Nenner wird bei x = 1 null.',m:'→ E ℝ\\{1}',a:V=>{V.line(-2.8,2,4.6,2,{c:PEN,w:4});V.add('<circle cx="'+V.sx(1)+'" cy="'+V.sy(2)+'" r="6" fill="#fff" stroke="'+HI+'" stroke-width="2.4" class="an-pop" style="animation-delay:.5s"/>')}},
 {t:'x/(–x – 1)',x:'–x – 1 = 0 bei x = –1.',m:'→ A ℝ\\{–1}',a:V=>{V.line(-2.8,1,4.6,1,{c:PEN,w:4});V.add('<circle cx="'+V.sx(-1)+'" cy="'+V.sy(1)+'" r="6" fill="#fff" stroke="'+HI+'" stroke-width="2.4" class="an-pop" style="animation-delay:.5s"/>')}}]},

/* 2 */
A2:{viz:h=>B(h,{W:440,H:250,x0:-0.6,x1:3.2,y0:0,y1:118,l:10,r:10,t:8,b:24,label:'Zweimal um 20 Prozent reduziert',init:V=>{V.line(-0.5,0,3.1,0,{an:'',w:1.2});V.bar(0,0.6,100,{an:'',op:.5});V.text(0,100,'a = 100',{a:'middle',dy:-6,fs:12,an:''})}}),steps:[
 {t:'Mit einem Beispiel',x:'a = 100 €, p = 20. Um 20 % weniger heißt mal 0,8.',a:V=>{V.bar(1,0.6,80,{});V.text(1,80,'· 0,8 → 80',{a:'middle',dy:-6,fs:12,dl:.4})}},
 {t:'Die zweite Reduktion',x:'Sie gilt für den schon reduzierten Preis, nicht für 100 €.',m:'100 · 0,8 · 0,8 = 64',a:V=>{V.bar(2,0.6,64,{c:HI,op:.85});V.text(2,64,'· 0,8 → 64',{a:'middle',dy:-6,fs:12,c:HI,w:600,dl:.4})}},
 {t:'Allgemein',m:'b = a · (1 – '+fr('p',100)+')<sup>2</sup>',a:V=>{V.line(1.5,60,2.6,60,{c:GR,d:'4 4'});V.text(2.6,60,'60 wäre falsch',{fs:11,c:GR,dy:4,dx:4})}},
 {t:'Die Fallen',x:'a – 2 · a · p/100 zieht zweimal 20 € ab: 60 €. Bei (1 – p)<sup>2</sup> fehlt das Teilen durch 100.'}]},

/* 3 */
A3:{viz:h=>B(h,{W:380,H:260,x0:-3,x1:3,y0:-2,y1:6,l:14,r:10,t:10,b:12,label:'Parabel über der x-Achse',init:V=>{V.axes([-2,-1,1,2],[2,4],'x','',{grid:false})}}),steps:[
 {t:'Ein Quadrat ist nie negativ',x:'Steht nach dem Umformen x<sup>2</sup> = (negative Zahl), gibt es keine Lösung.'},
 {t:'a · x<sup>2</sup> + b = 0',m:'x<sup>2</sup> = –'+fr('b','a')+' &lt; 0 &nbsp;✗',x:'Im Bild: a · x<sup>2</sup> + b liegt ganz über der x-Achse.',a:V=>{V.path(x=>0.6*x*x+1,-2.6,2.6,{c:HI});V.text(1.8,0.6*3.24+1,'a·x² + b',{c:HI,dx:8,fs:12})}},
 {t:'x<sup>2</sup> + a = –b',m:'x<sup>2</sup> = –a – b &lt; 0 &nbsp;✗'},
 {t:'Die anderen haben Lösungen',x:'(x + a)<sup>2</sup> = b und a · x<sup>2</sup> = b: rechts steht etwas Positives. x<sup>2</sup> + a · x – b = 0: Diskriminante a<sup>2</sup> + 4b &gt; 0.'}]},

/* 4 */
A4:{steps:[
 {t:'A und G ablesen',x:'D liegt im Ursprung. C liegt auf der y-Achse, E über A auf der x-Achse.',m:'A = (3 | 0 | 0), &nbsp;G = (0 | 4 | 6)'},
 {t:'Spitze minus Schaft',m:vec('AG')+' = G – A = '+cv('0 – 3','4 – 0','6 – 0')},
 {t:'Ergebnis',m:vec('AG')+' = '+cv('–3',4,6)}]},

/* 5 */
A5:{viz:h=>B(h,{W:360,H:290,x0:0,x1:14,y0:0,y1:11,l:8,r:8,t:8,b:8,label:'Vektor a und Punkt P',init:V=>{for(let i=0;i<=14;i++)V.line(i,0,i,11,{an:'',w:1,c:GRID});for(let j=0;j<=11;j++)V.line(0,j,14,j,{an:'',w:1,c:GRID});V.arrow(6,6,9,8,{c:INK,an:''});V.text(7.3,7.4,'a',{it:1,dx:-12,an:''});V.pt(5,4,{lab:'P',an:''})}}),steps:[
 {t:'a in Kästchen',m:vec('a')+' = '+cv(3,2),a:V=>{V.line(6,6,9,6,{c:HI,d:'4 4'});V.line(9,6,9,8,{c:HI,d:'4 4',dl:.3});V.text(7.5,6,'3',{c:HI,dy:14,a:'middle',dl:.4});V.text(9,7,'2',{c:HI,dx:6,dl:.5})}},
 {t:'Tauschen und ein Vorzeichen ändern',x:'Aus (x | y) wird (–y | x). Der neue Pfeil ist um 90° gedreht und gleich lang.',m:cv(3,2)+' → '+cv('–2',3),a:V=>{V.arrow(5,4,3,7,{c:PEN,w:3});V.text(4,5.5,'b',{it:1,c:PEN,dx:-14})}},
 {t:'Probe',m:cv(3,2)+' · '+cv('–2',3)+' = –6 + 6 = 0',x:'Auch (2 | –3) ist richtig, der Pfeil zeigt dann in die andere Richtung.',a:V=>{V.arrow(5,4,7,1,{c:GR,d:'5 4'})}}]},

/* 6 */
A6:{viz:h=>B(h,{W:380,H:280,x0:-0.6,x1:6,y0:-0.6,y1:4.4,l:10,r:10,t:10,b:10,label:'Weg des Objekts und Winkel beta',init:V=>{V.arrow(0,0,0,4.2,{c:GR,an:''});V.text(0,4.2,'N',{dx:6,fs:11,an:''});V.line(0,0,2,0,{an:'',w:2});V.line(2,0,2,3,{an:'',w:2});V.line(2,3,5,3,{an:'',w:2});V.text(1,0,'a',{it:1,dy:16,a:'middle',an:''});V.text(2,1.5,'b',{it:1,dx:6,an:''});V.text(3.5,3,'c',{it:1,dy:-6,a:'middle',an:''});V.pt(0,0,{lab:'Start',dx:-8,dy:16,a:'end',fs:11,an:''});V.pt(5,3,{lab:'Ende',fs:11,an:''})}}),steps:[
 {t:'Direkte Verbindung',x:'Insgesamt geht es a + c nach Osten und b nach Norden.',a:V=>{V.line(0,0,5,3,{c:PEN,w:2.6});V.line(0,3,5,3,{c:HI,d:'5 4',dl:.4});V.line(0,0,0,3,{c:HI,w:3,dl:.6});V.text(2.5,3,'a + c',{c:HI,dy:-18,a:'middle',fs:12,dl:.6});V.text(0,1.5,'b',{c:HI,dx:-14,it:1,dl:.7})}},
 {t:'β liegt an der Nordrichtung',x:'Im Dreieck mit den Ecken Start, (0 | b) und Ende: Gegenkathete von β ist a + c, Ankathete b.',m:'tan(β) = '+fr('a + c','b'),a:V=>{V.arc(0,0,0.7,90-Math.atan(5/3)*180/Math.PI,90,{c:HI,w:2.4});V.text(0.25,0.9,'β',{c:HI,it:1,fs:14,w:700})}},
 {t:'Ergebnis',m:'β = arctan('+fr('a + c','b')+')'}]},

/* 7 */
A7:{viz:h=>B(h,{W:400,H:260,x0:0,x1:23,y0:0,y1:55,l:32,r:10,t:10,b:22,label:'Temperaturverlauf mit waagrechter Linie',init:V=>{V.axes([10,20],[10,20,30,40,50],'t in s','°C');V.path(t=>10+2.15*t-0.0325*t*t,0,20,{an:''})}}),steps:[
 {t:'Umgekehrt lesen',x:'Jetzt ist die Temperatur der Ausgangswert. Zu jeder Temperatur muss genau ein Zeitpunkt gehören.'},
 {t:'Probieren',x:'Ziehen Sie die Temperatur. Die waagrechte Linie trifft den Graphen immer genau einmal.',ctl:{label:'Temperatur',min:10,max:40,step:1,val:25,fmt:v=>v+' °C',on:(V,T)=>{const t=(2.15-Math.sqrt(2.15*2.15-4*0.0325*(T-10)))/(2*0.0325);V.line(0,T,23,T,{c:HI,w:2,an:''});V.pt(t,T,{c:HI,an:''});V.line(t,T,t,0,{c:HI,d:'4 4',an:''});V.text(t,0,String(Math.round(t*10)/10).replace('.',',')+' s',{c:HI,dy:-6,dx:4,fs:11,an:''})}}},
 {t:'Begründung',x:'Der Graph steigt im ganzen Intervall streng monoton. Keine Temperatur kommt zweimal vor, also gehört zu jeder Temperatur genau ein Zeitpunkt.'}]},

/* 8 */
A8:{viz:h=>B(h,{W:380,H:200,x0:0,x1:12,y0:0,y1:6,l:10,r:10,t:10,b:10,label:'Rechteck mit den Seiten a und a + 5'}),steps:[
 {t:'Seiten',a:V=>{V.poly([[2,1],[10,1],[10,4.5],[2,4.5]],{c:PEN,w:2.4});V.text(6,1,'a + 5',{a:'middle',dy:16,c:PEN,dl:.3});V.text(10,2.75,'a',{dx:8,it:1,c:PEN,dl:.4})}},
 {t:'Umfang',x:'Jede Seite kommt zweimal vor.',m:'u(a) = 2 · a + 2 · (a + 5)',a:V=>{V.line(2,4.5,10,4.5,{c:HI,w:4});V.line(2,1,2,4.5,{c:HI,w:4,dl:.3})}},
 {t:'Vereinfachen',m:'u(a) = 4 · a + 10'}]},

/* 9 */
A9:{viz:h=>B(h,{W:380,H:260,x0:-0.5,x1:4.2,y0:-0.5,y1:9,l:18,r:10,t:10,b:18,label:'Gerade durch den Ursprung',init:V=>{V.axes([1,2,3,4],[2,4,6,8],'x','f(x)')}}),steps:[
 {t:'Direkt proportional',x:'Der Graph ist eine Gerade durch den Ursprung: f(x) = k · x.',a:V=>{V.path(x=>2.5*x,0,3.6,{c:PEN})}},
 {t:'k bestimmen',m:'f(2) = 2k = 5 &nbsp;⇒&nbsp; k = 2,5',a:V=>{V.pt(2,5,{c:PEN,lab:'(2 | 5)',a:'end',dx:-8})}},
 {t:'c berechnen',m:'c = f(3) = 3 · 2,5 = 7,5',a:V=>{V.pt(3,7.5,{c:HI,lab:'(3 | 7,5)',a:'end',dx:-8})}}]},

/* 10 */
A10:{viz:h=>B(h,{W:340,H:300,x0:0,x1:3.3,y0:0,y1:62,l:30,r:10,t:10,b:20,label:'Graph der Höhe h',init:V=>{V.axes([1,2,3],[10,20,30,40,50,60],'t in s','h in m')}}),steps:[
 {t:'h₀ bestimmen',x:'Bei t = 1 ist die Höhe 40 m.',m:'–5 · 1² + h₀ = 40 &nbsp;⇒&nbsp; h₀ = 45',a:V=>{V.pt(1,40,{c:PEN,lab:'(1 | 40)'})}},
 {t:'Wertetabelle',m:'h(0) = 45, h(2) = 25, h(3) = 0',a:V=>{[[0,45],[2,25],[3,0]].forEach((q,i)=>V.pt(q[0],q[1],{c:PEN,dl:i*.3}))}},
 {t:'Graph',x:'Nach unten gekrümmt, Scheitel bei t = 0.',a:V=>{V.path(t=>-5*t*t+45,0,3,{c:HI,w:3})}}]},

/* 11 */
A11:{steps:[
 {t:'a aus f(1)',m:'f(1) = a · 1<sup>z</sup> = a = 8'},
 {t:'Was macht f(2x)?',m:'f(2x) = a · (2x)<sup>z</sup> = 2<sup>z</sup> · a · x<sup>z</sup> = 2<sup>z</sup> · f(x)'},
 {t:'z bestimmen',m:'2<sup>z</sup> = '+fr(1,4)+' = 2<sup>–2</sup> &nbsp;⇒&nbsp; z = –2'},
 {t:'Probe',x:'f(x) = 8/x<sup>2</sup>: f(2x) = 8/(4x<sup>2</sup>) = f(x)/4.'}]},

/* 12 */
A12:{viz:h=>B(h,{W:400,H:240,x0:-2.4,x1:2.4,y0:-2,y1:3,l:10,r:10,t:10,b:10,label:'Beispielgraphen',init:V=>{V.axes([],[],'x','',{grid:false,lab:false})}}),steps:[
 {t:'Höchstens',x:'Grad n: höchstens n Nullstellen, n – 1 Extremstellen, n – 2 Wendestellen.'},
 {t:'Mindestens',x:'Ungerader Grad: Die Enden zeigen in verschiedene Richtungen, also mindestens 1 Nullstelle. Gerader Grad: Beide Enden zeigen gleich, also mindestens 1 Extremstelle.',a:V=>{V.path(x=>0.3*x**4-0.6*x*x+1.2,-2.1,2.1,{c:PEN});V.text(1.5,2.4,'Grad 4 ohne Nullstelle',{fs:11,c:PEN,a:'middle'})}},
 {t:'Grad 3',x:'0 oder 2 Extremstellen, nie genau 1. Und immer genau 1 Wendestelle.',a:V=>{V.path(x=>0.3*x**3+0.3*x-0.5,-2.2,2.2,{c:HI});V.text(-1.3,-1.9,'Grad 3 ohne Extremstelle',{fs:11,c:HI,a:'middle'})}},
 {t:'Ergebnis',x:'Grad 5: mindestens 1 Nullstelle, höchstens 3 Wendestellen ✓. Grad 4: mindestens 1 Extremstelle, höchstens 2 Wendestellen ✓.'}]},

/* 13 */
A13:{viz:h=>B(h,{W:360,H:230,x0:0,x1:4,y0:0,y1:10.5,l:10,r:10,t:10,b:22,label:'Wasserstand um 7 Uhr und um 13 Uhr',init:V=>{V.line(0.2,0,3.8,0,{an:'',w:1.2});V.text(1.2,0,'7 Uhr',{a:'middle',dy:15,fs:11,an:''});V.text(2.8,0,'13 Uhr',{a:'middle',dy:15,fs:11,an:''})}}),steps:[
 {t:'Relative Änderung',x:'Der Bruch ist die relative Änderung. 1,25 sind 125 %.',a:V=>{V.bar(1.2,0.9,4,{});V.text(1.2,4,'4 dm',{a:'middle',dy:-6,fs:12,dl:.3})}},
 {t:'Absolute Änderung',m:'1,25 · 4 dm = 5 dm',a:V=>{V.bar(2.8,0.9,4,{op:.5});V.bar(2.8,0.9,9,{c:HI,op:.35,dl:.3});V.text(2.8,6.5,'+5 dm',{a:'middle',c:HI,w:700,dl:.6})}},
 {t:'Ergebnis',x:'Um 125 % höher, absolute Änderung 5 dm. Der neue Stand ist 9 dm, das ist aber nicht gefragt.'}]},

/* 14 */
A14:{viz:h=>B(h,{W:400,H:260,x0:-0.3,x1:6,y0:-0.3,y1:6,l:14,r:10,t:10,b:16,label:'Weg-Zeit-Graph mit Sekante und Tangente',init:V=>{V.axes([],[],'t','s(t)',{grid:false,lab:false});V.path(t=>6*(1-Math.exp(-0.45*t)),0,5.8,{an:''});V.line(1,0,1,6*(1-Math.exp(-0.45)),{c:GR,d:'4 4',an:''});V.line(4,0,4,6*(1-Math.exp(-1.8)),{c:GR,d:'4 4',an:''});V.text(1,0,'t₁',{a:'middle',dy:14,an:''});V.text(4,0,'t₂',{a:'middle',dy:14,an:''})}}),steps:[
 {t:'Links: Sekante',x:'Der Differenzenquotient ist die mittlere Geschwindigkeit von t₁ bis t₂.',a:V=>{const s=t=>6*(1-Math.exp(-0.45*t)),m=(s(4)-s(1))/3;V.line(0.3,s(1)-0.7*m,5,s(1)+4*m,{c:PEN,w:2.4})}},
 {t:'Rechts: Tangente bei t₁',x:'s′(t₁) ist die Momentangeschwindigkeit zum Zeitpunkt t₁.',a:V=>{const s=t=>6*(1-Math.exp(-0.45*t)),d=2.7*Math.exp(-0.45);V.line(0.2,s(1)-0.8*d,2.4,s(1)+1.4*d,{c:HI,w:2.6})}},
 {t:'Die Ungleichung',x:'Mittlere Geschwindigkeit kleiner als Momentangeschwindigkeit bei t₁. Mehr sagt sie nicht.',m:'Momentangeschwindigkeit bei t₁ &gt; mittlere Geschwindigkeit in [t₁; t₂]'}]},

/* 15 */
A15:{steps:[
 {t:'Grundableitungen',m:'f′(x) = 3 · a · x<sup>2</sup> = 3 · h(x), &nbsp;g′(x) = 9 · a · x<sup>2</sup> = 9 · h(x)'},
 {t:'(3 · g)′',m:'3 · 9 · h(x) = 27 · h(x) &nbsp;→ F'},
 {t:'(f + g)′ und (g – f)′',m:'3h + 9h = 12h &nbsp;→ D, &nbsp;9h – 3h = 6h &nbsp;→ B'},
 {t:'f′',m:'3 · h(x) &nbsp;→ A'}]},

/* 16 */
A16:{viz:h=>B(h,{W:400,H:260,x0:-2.2,x1:2.4,y0:-1.5,y1:4,l:10,r:10,t:10,b:10,label:'Zwei Stammfunktionen mit parallelen Tangenten',init:V=>{V.axes([],[],'x','',{grid:false,lab:false})}}),steps:[
 {t:'Zwei Stammfunktionen',x:'F₂ ist F₁ um eine Konstante verschoben.',a:V=>{V.path(x=>x**3/3-x,-2.1,2.2,{c:PEN});V.path(x=>x**3/3-x+2,-2.1,2.2,{c:HI,dl:.4});V.text(2.1,0.98,'F₁',{c:PEN,dx:4});V.text(2.1,2.98,'F₂',{c:HI,dx:4,dl:.5})}},
 {t:'Gleiche Steigung',x:'An jeder Stelle sind die Tangenten parallel. Beide Ableitungen sind f.',m:'F₁′(x) = F₂′(x) = f(x)',a:V=>{const d=1.5*1.5-1;V.line(0.9,(1.5**3/3-1.5)-0.6*d,2.1,(1.5**3/3-1.5)+0.6*d,{c:PEN,w:2.4});V.line(0.9,(1.5**3/3-1.5)+2-0.6*d,2.1,(1.5**3/3-1.5)+2+0.6*d,{c:HI,w:2.4,dl:.3})}},
 {t:'Ergebnis',x:'f(x) = F₁′(x) ✓ und F₁′(x) – F₂′(x) = 0 ✓. Über f′ sagen die Stammfunktionen nichts.'}]},

/* 17 */
A17:{viz:h=>B(h,{W:400,H:250,x0:-0.6,x1:10.8,y0:-1.35,y1:1.25,l:12,r:12,t:10,b:12,label:'Graph von g Strich mit Vorzeichen',init:V=>{const K=(()=>{let m=0;for(let t=3.8;t<8.5;t+=0.01)m=Math.max(m,Math.pow(t,1.6)*(t-3.8)**2*(8.5-t)*(10.6-t));return 1/m})();V.line(-0.4,0,10.7,0,{an:'',w:1.4});V.path(t=>K*Math.pow(Math.max(t,0),1.6)*(t-3.8)**2*(8.5-t)*(10.6-t),0,10,{an:'',n:300});V.text(10,0,'b',{it:1,a:'middle',dy:15,an:''});V.text(5.6,0.9,'g′',{it:1,an:''})}}),steps:[
 {t:'Vorzeichen von g′',x:'Bis etwa 8,5 ist g′ ≥ 0, danach negativ. g steigt also bis dorthin und fällt danach.',a:V=>{V.text(2,0.25,'+',{c:PEN,fs:18,w:700,a:'middle'});V.text(6,0.25,'+',{c:PEN,fs:18,w:700,a:'middle',dl:.2});V.text(9.4,-0.45,'–',{c:HI,fs:20,w:700,a:'middle',dl:.4})}},
 {t:'Die Berührstelle zählt nicht',x:'Bei 3,8 berührt g′ die Achse nur. Das Vorzeichen bleibt +, g steigt weiter.',a:V=>{V.pt(3.8,0,{c:GR,r:5})}},
 {t:'t₁ markieren',x:'Wechsel von + nach –: Dort hat g sein Maximum. Die Ränder scheiden aus: Bei 0 steigt g noch, bei b fällt es schon.',a:V=>{V.line(8.5,-0.25,8.5,0.25,{c:HI,w:4});V.text(8.5,0,'t₁',{c:HI,dy:32,a:'middle',w:700})}}]},

/* 18 */
A18:{viz:h=>B(h,{W:400,H:280,x0:-3.2,x1:3.4,y0:-2.6,y1:2.7,l:10,r:10,t:10,b:10,label:'Fläche zwischen f und g',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(x=>0.25*x*(x*x-4),-2.95,2.95,{an:''});V.path(x=>0.6*x,-3.1,3.3,{an:'',w:1.6});[[-Math.sqrt(6.4),'a'],[Math.sqrt(6.4),'x₃']].forEach(q=>V.text(q[0],0,q[1],{it:1,a:'middle',dy:15,an:''}))}}),steps:[
 {t:'Von a bis 0',x:'Hier liegt f über g: Der Beitrag ist positiv.',a:V=>{const X=Math.sqrt(6.4);V.poly([[-X,0.6*-X]].concat(Array.from({length:41},(_,i)=>{const x=-X+X*i/40;return [x,0.25*x*(x*x-4)]})).concat(Array.from({length:41},(_,i)=>{const x=-X*i/40;return [x,0.6*x]}).reverse().slice(0)),{fill:'rgba(31,79,191,.25)',c:'none'})}},
 {t:'Von 0 bis x₃',x:'Hier liegt f unter g: gleich große Fläche, negativ. Symmetrie zum Ursprung.',a:V=>{const X=Math.sqrt(6.4);V.poly(Array.from({length:41},(_,i)=>{const x=X*i/40;return [x,0.25*x*(x*x-4)]}).concat(Array.from({length:41},(_,i)=>{const x=X-X*i/40;return [x,0.6*x]})),{fill:'rgba(180,83,42,.3)',c:'none'})}},
 {t:'b = x₃ und b &gt; x₃',x:'Bis x₃ heben sich beide Teile auf: I = 0. Rechts von x₃ liegt f wieder über g: I &gt; 0.'},
 {t:'Die anderen',x:'Für b &lt; x₁ und b = 0 ist I &gt; 0. Für b = x₂ fehlt noch ein Stück der negativen Fläche, I ist noch positiv.'}]},

/* 19 */
A19:{viz:h=>B(h,{W:440,H:260,x0:-0.6,x1:4.2,y0:0,y1:780,l:36,r:10,t:10,b:22,label:'Studienbeginner und Abbrecher',init:V=>{V.axes([],[200,400,600],'','',{grid:true});[100,225,450,700].forEach((v,i)=>{V.bar(i+0.3,0.35,v,{an:'',op:.75,c:INK});V.bar(i+0.68,0.35,[50,100,180,250][i],{an:'',op:.35,c:INK});V.text(i+0.5,0,String(2016+i),{a:'middle',dy:14,fs:11,an:''})})}}),steps:[
 {t:'Prozentuelle Zunahme',x:'Zunahme durch den alten Wert, für jeden Zeitraum.',m:'+125 %, &nbsp;+100 %, &nbsp;+56 %',a:V=>{[['+125 %',0.8],['+100 %',1.8],['+56 %',2.8]].forEach((q,i)=>V.text(q[1],[260,520,770][i],q[0],{a:'middle',c:i?GR:HI,fs:12,w:i?400:700,dl:i*.3}))}},
 {t:'Größte Zunahme',x:'Am Anfang, obwohl absolut am Ende am meisten dazukommt.',m:'von 2016 bis 2017'},
 {t:'Anteil der Abbrecher',m:'50 %, &nbsp;44 %, &nbsp;40 %, &nbsp;36 % &nbsp;→ gesunken',a:V=>{['50 %','44 %','40 %','36 %'].forEach((t,i)=>V.text(i+0.68,[50,100,180,250][i],t,{a:'middle',dy:-6,fs:10,c:PEN,dl:i*.2}))}}]},

/* 20 */
A20:{viz:h=>B(h,{W:440,H:250,x0:10,x1:44,y0:0,y1:1.25,l:30,r:10,t:10,b:22,label:'Histogramm mit Flächen als Anzahlen',init:V=>{V.axes([14,18,22,26,30,34,38,42],[0.2,0.4,0.6,0.8,1],'','')}}),steps:[
 {t:'Zählen',x:'Aus dem Stängel-Blatt-Diagramm: 14 bis unter 20 sind 6 Werte, 20 bis unter 30 sind 9, 30 bis 40 sind 5.'},
 {t:'Fläche = Anzahl',x:'Breite mal Höhe muss die Anzahl ergeben.',m:'6 : 6 = 1, &nbsp;9 : 10 = 0,9, &nbsp;5 : 10 = 0,5',a:V=>{[[14,20,1],[20,30,0.9],[30,40,0.5]].forEach((r,i)=>V.poly([[r[0],0],[r[1],0],[r[1],r[2]],[r[0],r[2]]],{fill:'rgba(31,79,191,.22)',c:PEN,an:'growy',dl:i*.3}))}},
 {t:'Das passende Histogramm',x:'Das erste: Höhen 1, 0,9 und 0,5. Bei den Histogrammen mit Höhen bis 10 wären die Flächen viel zu groß.',a:V=>{V.text(17,1,'6',{a:'middle',dy:-6,c:HI,w:700});V.text(25,0.9,'9',{a:'middle',dy:-6,c:HI,w:700,dl:.2});V.text(35,0.5,'5',{a:'middle',dy:-6,c:HI,w:700,dl:.4})}}]},

/* 21 */
A21:{viz:h=>B(h,{W:460,H:170,x0:0,x1:10,y0:0,y1:4,l:6,r:6,t:6,b:6,label:'Liste mit 10 Werten, zwei werden entfernt',init:V=>{['x₁','x₂','x₃','x₄','x₅','x₆','x₇','x₈','x₉','x₁₀'].forEach((t,i)=>V.box(i+0.5,2.8,t,{a:'middle',wd:38,an:''}))}}),steps:[
 {t:'x₅ und x₆ fallen weg',a:V=>{[4,5].forEach((i,k)=>V.line(i+0.2,2.5,i+0.8,3.1,{c:HI,w:3,dl:k*.2}))}},
 {t:'Neue Liste',x:'8 Werte: x₁, x₂, x₃, x₄, x₇, x₈, x₉, x₁₀. Ihr Median ist das Mittel aus dem 4. und 5. Wert.',m:'Median = '+fr('x<sub>4</sub> + x<sub>7</sub>',2),a:V=>{V.box(3.5,1.2,'x₄',{a:'middle',wd:38,c:PEN});V.box(6.5,1.2,'x₇',{a:'middle',wd:38,c:PEN,dl:.2})}},
 {t:'Bedingung',m:fr('x<sub>4</sub> + x<sub>7</sub>',2)+' = x<sub>7</sub> &nbsp;⇒&nbsp; x<sub>4</sub> = x<sub>7</sub>'}]},

/* 22 */
A22:{steps:[
 {t:'Alle Schülerinnen',m:'29 + 18 + 41 + a + 24 = a + 112'},
 {t:'Günstig',x:'a Schülerinnen haben Physik gewählt.'},
 {t:'Laplace',m:'p = '+fr('a','a + 112')}]},

/* 23 */
A23:{viz:h=>B(h,{W:400,H:240,x0:0.3,x1:5.7,y0:0,y1:0.4,l:30,r:10,t:10,b:22,label:'Verteilung von X',init:V=>{V.axes([1,2,3,4,5],[0.1,0.2,0.3],'x','')}}),steps:[
 {t:'p bestimmen',m:'0,2 + p + 0,2 + 0,2 + 0,1 = 1 &nbsp;⇒&nbsp; p = 0,3',a:V=>{[0.2,0.3,0.2,0.2,0.1].forEach((q,i)=>V.bar(i+1,0.5,q,{c:i===1?HI:PEN,dl:i*.12}))}},
 {t:'Erwartungswert',m:'1 · 0,2 + 2 · 0,3 + 3 · 0,2 + 4 · 0,2 + 5 · 0,1 = 2,7',a:V=>{V.line(2.7,0,2.7,0.38,{c:HI,w:2.4,d:'6 4'});V.text(2.7,0.36,'E(X) = 2,7',{c:HI,dx:6,fs:12,w:600})}},
 {t:'Falle',x:'2,1 + 2 · p zählt nicht: p muss ausgerechnet werden.'}]},

/* 24 */
A24:{viz:h=>B(h,{W:420,H:250,x0:-0.7,x1:9.7,y0:0,y1:0.32,l:30,r:10,t:10,b:22,label:'Binomialverteilung mit n = 100 und p = 0,02',init:V=>{V.axes([0,1,2,3,4,5,6,7,8,9],[0.1,0.2,0.3],'k','');for(let k=0;k<=9;k++)V.bar(k,0.6,Bn(100,k,0.02),{an:'',op:.4})}}),steps:[
 {t:'Modell',x:'n = 100, p = 0,02. X zählt die defekten Bauteile.'},
 {t:'Höchstens 4',x:'X = 0, 1, 2, 3 oder 4.',a:V=>{for(let k=0;k<=4;k++)V.bar(k,0.6,Bn(100,k,0.02),{c:PEN,op:.9,dl:k*.12})}},
 {t:'Mit Technologie',x:'GeoGebra: <span class="b6">Binomial(100, 0.02, 4, true)</span>.',m:'P(X ≤ 4) ≈ 0,9491 ≈ 94,9 %'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2025-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
