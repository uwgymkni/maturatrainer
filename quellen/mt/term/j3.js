/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 13.01.2026 (OpenMath). Aufbau wie s3.js. */
(function(){
const {cv}=PK,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)',GRID='rgba(31,42,68,.13)';
const nf=v=>String(Math.round(v*1000)/1000).replace('.',',').replace('-','–');
const Bn=(n,k,p)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return c*p**k*(1-p)**(n-k)};
const grid=(V,c,r)=>{for(let i=0;i<=c;i++)V.line(i,0,i,r,{an:'',w:1,c:GRID});for(let j=0;j<=r;j++)V.line(0,j,c,j,{an:'',w:1,c:GRID})};
const F13=x=>-0.06*x*x*x-0.2*x*x+1.0*x+1.3,D13=x=>-0.18*x*x-0.4*x+1,XA=-0.9,XB=2.5;
const F16=x=>0.1*x*x*x+0.645*x*x+0.36*x-2.6;
const v18=t=>0.0008*t**3-0.108*t*t+2.7*t;

const E={
/* 1 Zahlenmengen */
A1:{viz:h=>B(h,{W:460,H:280,x0:0,x1:46,y0:0,y1:28,l:4,r:4,t:4,b:4,label:'Ineinander liegende Zahlenmengen',init:V=>{[[1,1,45,27,'ℂ'],[4,3,42,25,'ℝ'],[7,5,32,23,'ℚ'],[10,7,26,21,'ℤ'],[13,9,20,19,'ℕ']].forEach(q=>{V.poly([[q[0],q[1]],[q[2],q[1]],[q[2],q[3]],[q[0],q[3]]],{an:'',c:GR,fill:'rgba(255,255,255,.5)'});V.text(q[0]+0.8,q[3]-2,q[4],{fs:14,w:700,an:''})})}}),steps:[
 {t:'Erst vereinfachen',x:'Drei der Zahlen lassen sich ausrechnen.',m:fr(20,5)+' = 4, &nbsp;–√169 = –13, &nbsp;1,4̇ = '+fr(13,9)},
 {t:'ℕ',x:'4 ist eine natürliche Zahl.',m:'→ C',a:V=>{V.pt(16.5,13,{c:HI,lab:'20/5 = 4',a:'middle',dx:0,dy:-9})}},
 {t:'ℤ\\ℕ',x:'–13 ist ganz, aber nicht natürlich.',m:'→ D',a:V=>{V.pt(23,13,{c:HI,lab:'–13',a:'middle',dx:0,dy:-9})}},
 {t:'ℚ\\ℤ',x:'1,4̇ ist periodisch, also ein Bruch, aber keine ganze Zahl.',m:'→ F',a:V=>{V.pt(29,13,{c:HI,lab:'1,4̇',a:'middle',dx:0,dy:-9})}},
 {t:'ℂ\\ℝ',x:'2 · i ist komplex, aber nicht reell.',m:'→ E',a:V=>{V.pt(43.5,13,{c:HI,lab:'2i',a:'middle',dx:0,dy:-9})}},
 {t:'Übrig',x:'√7 und π/4 sind irrational. Sie liegen in ℝ\\ℚ, und diese Menge wird nicht gefragt.',a:V=>{V.pt(37,13,{c:GR,lab:'√7',a:'middle',dx:0,dy:-9});V.pt(37,8,{c:GR,lab:'π/4',a:'middle',dx:0,dy:-9,dl:.2})}}]},

/* 2 Küchenaktion */
A2:{viz:h=>B(h,{W:460,H:150,x0:0,x1:460,y0:0,y1:150,l:0,r:0,t:0,b:0,label:'Vom Nettopreis zum Verkaufspreis'}),steps:[
 {t:'Zwei Faktoren',x:'Minus 25 % heißt mal 0,75. Plus 20 % Steuer heißt mal 1,2.',a:V=>{V.box(50,90,'N',{a:'middle',wd:50,fs:15,w:700});V.arrow(78,86,168,86,{c:PEN,dl:.2});V.text(123,100,'· 0,75',{a:'middle',c:PEN,dl:.3});V.box(230,90,'0,75 · N',{a:'middle',wd:96,dl:.4});V.arrow(280,86,370,86,{c:PEN,dl:.6});V.text(325,100,'· 1,2',{a:'middle',c:PEN,dl:.7});V.box(410,90,'P',{a:'middle',wd:50,fs:15,w:700,dl:.8})}},
 {t:'Zusammenfassen',m:'P = N · 0,75 · 1,2 = 0,9 · N'},
 {t:'Nach N umformen',x:'Rückwärts: durch 0,9 dividieren.',m:'N = '+fr('P','0,9'),a:V=>{V.arrow(390,40,70,40,{c:HI});V.text(230,28,': 0,9',{a:'middle',c:HI,w:700,dl:.4})}},
 {t:'Probe',x:'N = 100 € ergibt 75 €, mit Steuer 90 €. Und 90 : 0,9 = 100.'}]},

/* 3 Lineares Gleichungssystem */
A3:{viz:h=>B(h,{W:380,H:280,x0:-2,x1:2.5,y0:-3,y1:7,l:20,r:10,t:10,b:20,label:'Zwei Gleichungen, eine Gerade',init:V=>{V.axes([-2,-1,1,2],[-2,2,4,6],'x','y')}}),steps:[
 {t:'Unendlich viele Lösungen',x:'Beide Gleichungen beschreiben dieselbe Gerade. Dann ist die eine ein Vielfaches der anderen.'},
 {t:'Den Faktor finden',x:'Bei y sind beide Koeffizienten bekannt: aus –2 · y wird 4 · y durch den Faktor –2.',m:'II · (–2): &nbsp;–14 · x + 4 · y = –2 · c'},
 {t:'Vergleichen',m:'a = –14, &nbsp;–2 · c = 8 &nbsp;⇒&nbsp; c = –4'},
 {t:'Probe im Bild',x:'Beide Gleichungen nach y umgeformt ergeben y = 3,5 · x + 2. Die Geraden liegen genau übereinander.',a:V=>{V.path(x=>3.5*x+2,-1.4,1.43,{c:PEN,w:6});V.path(x=>3.5*x+2,-1.4,1.43,{c:HI,w:2,d:'7 5',dl:.6})}}]},

/* 4 Vektoren */
A4:{viz:h=>B(h,{W:420,H:320,x0:0,x1:15,y0:0,y1:11,l:8,r:8,t:8,b:8,label:'Vektoren im Kästchengitter',init:V=>{grid(V,15,11);V.arrow(1,1,2,4,{c:INK,an:''});V.text(1.5,2.5,'u',{it:1,dx:-12,an:''});V.arrow(10,1,13,3,{c:INK,an:''});V.text(11.5,2,'v',{it:1,dy:16,an:''});V.pt(6,2,{lab:'A',dx:8,dy:14,an:''})}}),steps:[
 {t:'Kästchen zählen',m:'u = '+cv(1,3)+', &nbsp;v = '+cv(3,2)},
 {t:'3 · u',x:'Dreimal u aneinander, von A aus.',m:'3 · u = '+cv(3,9),a:V=>{for(let j=0;j<3;j++)V.arrow(6+j,2+3*j,7+j,5+3*j,{c:PEN,dl:j*.35})}},
 {t:'– 2 · v',x:'Zweimal v in die Gegenrichtung anhängen.',m:'– 2 · v = '+cv('–6','–4'),a:V=>{for(let j=0;j<2;j++)V.arrow(9-3*j,11-2*j,6-3*j,9-2*j,{c:HI,dl:j*.35})}},
 {t:'w einzeichnen',x:'Der Pfeil beginnt in A, nicht im Ursprung.',m:'w = '+cv(3,9)+' – '+cv(6,4)+' = '+cv('–3',5),a:V=>{V.arrow(6,2,3,7,{c:HI,w:3.4})}}]},

/* 5 Lagebeziehung */
A5:{viz:h=>B(h,{W:360,H:300,x0:-2.5,x1:2.5,y0:-3.5,y1:6,l:20,r:10,t:10,b:20,label:'Die Geraden g und h',init:V=>{V.axes([-2,-1,1,2],[-2,2,4],'x','y')}}),steps:[
 {t:'Richtungen vergleichen',x:'Der Richtungsvektor von h ist das Doppelte von dem von g.',m:cv('–2',6)+' = 2 · '+cv('–1',3)+' &nbsp;⇒&nbsp; parallel oder identisch',a:V=>{V.path(x=>2-3*x,-1.3,1.8,{c:PEN});V.path(x=>-2-3*x,-2.6,0.5,{c:INK,dl:.3});V.text(-1,5,'g',{c:PEN,it:1,dx:8});V.text(-1.8,3.4,'h',{it:1,dx:8})}},
 {t:'Liegt ein Punkt von g auf h?',x:'Den Aufpunkt (0|2) von g in h einsetzen.',m:cv(0,2)+' = '+cv(0,'–2')+' + s · '+cv('–2',6),a:V=>{V.pt(0,2,{c:HI,lab:'(0 | 2)',dx:8,dy:-6})}},
 {t:'Zeilen lösen',m:'I: 0 = –2s ⇒ s = 0, &nbsp;II: 2 = –2 + 6s ⇒ s = '+fr(2,3),x:'Zwei verschiedene Werte: Widerspruch. (0|2) liegt nicht auf h.'},
 {t:'Was in die Begründung muss',x:'Beide Teile. Gleiche Richtung allein zeigt nur „parallel oder identisch“. Erst der Punkt schließt „identisch“ aus.'}]},

/* 6 Sendemast */
A6:{viz:h=>B(h,{W:340,H:240,x0:0,x1:340,y0:0,y1:240,l:0,r:0,t:0,b:0,label:'Sendemast mit Seilen',init:V=>{const P={A:[48,30],B:[118,30],T:[300,30],S:[300,210]};[['A','T'],['T','S'],['A','S'],['B','S']].forEach(q=>V.line(...P[q[0]],...P[q[1]],{an:'',w:1.8}));Object.entries(P).forEach(([k,p])=>V.pt(p[0],p[1],{lab:k,it:1,dx:k==='S'?8:-4,dy:k==='S'?4:18,an:''}));V.text(84,36,'55°',{fs:11,an:''});V.text(268,160,'23°',{fs:11,an:''})}}),steps:[
 {t:'Linke Seite',x:'Im Dreieck ATS ist TS die Gegenkathete von 55°, AT die Ankathete.',m:'AT · tan(55°) = TS',a:V=>{V.poly([[48,30],[300,30],[300,210]],{fill:'rgba(31,79,191,.14)',c:'none'});V.line(300,30,300,210,{c:PEN,w:3.4,dl:.3})}},
 {t:'Rechte Seite',x:'Dort muss also auch TS herauskommen. Im Dreieck BTS liegt der Winkel 23° bei S. TS ist seine Ankathete, BS die Hypotenuse.',m:'TS = BS · cos(23°)',a:V=>{V.poly([[118,30],[300,30],[300,210]],{fill:'rgba(180,83,42,.18)',c:'none'})}},
 {t:'x markieren',m:'x = BS',a:V=>{V.line(118,30,300,210,{c:HI,w:4})}}]},

/* 7 Längenausdehnung */
A7:{viz:h=>B(h,{W:440,H:260,x0:0,x1:118,y0:0,y1:2.8,l:36,r:70,t:10,b:24,label:'Längenausdehnung in mm',init:V=>{V.axes([20,40,60,80,100],[0.5,1,1.5,2,2.5],'°C','Δl in mm');[['Aluminium',2.4],['Kupfer',1.7],['Eisen',1.2]].forEach(q=>{V.line(0,0,100,q[1],{an:'',w:1.6,c:q[0]==='Aluminium'?INK:GR});V.text(100,q[1],q[0],{dx:4,dy:4,fs:11,an:'',c:q[0]==='Aluminium'?INK:GR})})}}),steps:[
 {t:'Aluminium pro Grad',x:'2,4 mm auf 100 °C, also 0,024 mm pro Grad.',a:V=>{V.line(0,0,100,2.4,{c:HI,w:3})}},
 {t:'Von 20 °C auf 100 °C',m:'80 · 0,024 = 1,92 mm ≈ 1,9 mm &nbsp;✓',a:V=>{V.line(20,0.48,100,0.48,{c:GR,d:'4 4'});V.line(100,0.48,100,2.4,{c:PEN,w:3.4,dl:.3});V.text(100,1.44,'1,92',{c:PEN,a:'end',dx:-6,w:600,dl:.5})}},
 {t:'Um 10 °C',m:'10 · 0,024 = 0,24 mm &nbsp;✓'},
 {t:'Die anderen',x:'Eisen wird 1 m + 1,2 mm lang, nicht 1,2 m. Kupfer (1,7) dehnt sich nicht doppelt so stark wie Eisen (1,2). Und alle Stäbe bleiben knapp über 1 m lang.'}]},

/* 8 Kostenfunktion */
A8:{viz:h=>B(h,{W:300,H:360,x0:0,x1:8,y0:0,y1:10,l:30,r:8,t:8,b:22,label:'Variable Kosten und Fixkosten',init:V=>{grid(V,8,10);V.axes([6],[2],'x','',{grid:false,lab:false});V.text(6,0,'a',{it:1,a:'middle',dy:15,an:''});V.text(0,2,'F',{it:1,a:'end',dx:-5,dy:4,an:''});V.line(0,2,0.3,2,{an:'',w:2});V.path(x=>0.04*x**3-0.35*x*x+1.4*x,0,6,{an:'',w:2});V.text(6,4.44,'K<tspan font-size="9" baseline-shift="sub">v</tspan>',{it:1,dx:4,an:''})}}),steps:[
 {t:'Was heißt + F?',x:'Zu jedem x kommt derselbe Betrag F dazu, hier zwei Kästchen.',a:V=>{[0,2,4,6].forEach((x,j)=>{const y=0.04*x**3-0.35*x*x+1.4*x;V.arrow(x,y,x,y+2,{c:PEN,dl:j*.25})})}},
 {t:'Verschieben',x:'Der Graph rutscht senkrecht nach oben. Die Form bleibt gleich.',a:V=>{V.path(x=>0.04*x**3-0.35*x*x+1.4*x+2,0,6,{c:HI,w:3});V.text(6,6.44,'K',{c:HI,it:1,dx:4,dl:.6})}},
 {t:'Worauf es ankommt',x:'Start im Punkt (0 | F), gleiche Form, überall derselbe Abstand.'}]},

/* 9 Erdgas */
A9:{viz:h=>B(h,{W:440,H:280,x0:0,x1:16500,y0:0,y1:800,l:40,r:10,t:10,b:24,label:'Jährliche Kosten',init:V=>{V.axes([5000,10000,15000],[200,400,600,800],'kWh','€')}}),steps:[
 {t:'Zwei Punkte',a:V=>{V.pt(12500,598,{c:PEN,lab:'598',a:'end',dx:-8});V.pt(15000,708,{c:PEN,lab:'708',a:'end',dx:-8,dl:.3})}},
 {t:'Preis pro kWh',x:'Für 2 500 kWh mehr zahlt man 110 € mehr.',m:fr(110,2500)+' = 0,044 € = 4,4 Cent pro kWh',a:V=>{V.line(12500,598,15000,598,{c:GR,d:'4 4'});V.line(15000,598,15000,708,{c:HI,w:3,dl:.3})}},
 {t:'Grundgebühr',x:'Vom ersten Punkt zurück bis 0 kWh.',m:'598 – 12 500 · 0,044 = 598 – 550 = 48 €',a:V=>{V.line(0,48,16000,752,{c:INK,w:1.6,d:'5 4',an:'fade'});V.pt(0,48,{c:HI,lab:'48',dx:8,dy:-4,dl:.4})}}]},

/* 10 Weintank */
A10:{viz:h=>B(h,{W:400,H:270,x0:0,x1:450,y0:0,y1:22,l:30,r:10,t:10,b:24,label:'Dauer in Abhängigkeit von der Rate',init:V=>{V.axes([100,200,300,400],[5,10,15,20],'v in L/h','D in h')}}),steps:[
 {t:'Wie viel ist im Tank?',m:'200 L/h · 10 h = 2 000 L',a:V=>{V.pt(200,10,{c:PEN,lab:'(200 | 10)',dx:8})}},
 {t:'Dauer = Menge : Rate',m:'D(v) = '+fr('2 000','v'),a:V=>{V.path(v=>2000/v,92,450,{c:HI})}},
 {t:'Indirekt proportional',x:'Doppelte Rate, halbe Dauer.',a:V=>{V.pt(400,5,{c:HI,lab:'(400 | 5)',dx:-30,dy:-10})}}]},

/* 11 Wirkstoff */
A11:{viz:h=>B(h,{W:420,H:260,x0:0,x1:6,y0:0,y1:12,l:24,r:10,t:10,b:22,label:'Graph von d',init:V=>{V.axes([1,2,3,4,5],[4,8],'t','d(t)')}}),steps:[
 {t:'Was ist a?',x:'d(0) = a · e⁰ = a ist die Anfangsmenge. Eine Menge ist positiv.',m:'a > 0',a:V=>{V.pt(0,6,{c:PEN,lab:'a',dx:8,it:1})}},
 {t:'Was macht λ?',x:'Ziehen Sie λ. Nur bei negativem λ nimmt d ab.',ctl:{label:'λ',min:-1,max:0.4,step:0.1,val:0.2,fmt:v=>String(Math.round(v*10)/10).replace('.',',').replace('-','–'),on:(V,l)=>{V.path(t=>6*Math.exp(l*t),0,6,{c:l<0?HI:INK,an:''});V.box(3.2,11.2,l<0?'nimmt ab':l>0?'nimmt zu':'bleibt gleich',{a:'middle',wd:110,c:l<0?HI:INK,an:''})}}},
 {t:'Ergebnis',x:'Abbau heißt fallend. Bei λ ∈ (0; 1) würde der Wirkstoff zunehmen, nur langsam.',m:'a > 0, &nbsp;λ < 0'}]},

/* 12 Sinusfunktion */
A12:{viz:h=>B(h,{W:440,H:250,x0:0,x1:4.4,y0:-6,y1:6,l:22,r:10,t:10,b:10,label:'Eine Periode von f',init:V=>{V.axes([],[-5,5],'x','',{grid:false});V.path(x=>5*Math.sin(Math.PI*x/2),0,4.3,{an:''});V.text(4,0,'T',{it:1,a:'middle',dy:15,an:''});V.line(4,-0.2,4,0.2,{an:'',w:1.4})}}),steps:[
 {t:'Periode',x:'Nach einer Periode T ist das Argument b · x um 2π weiter.',m:'b · T = 2π'},
 {t:'Drei Viertel davon',m:'b · '+fr('3 · T',4)+' = '+fr(3,4)+' · 2π = '+fr('3π',2),a:V=>{V.line(3,0,3,-5,{c:GR,d:'4 4'});V.text(3,0,'3T/4',{a:'middle',dy:-8,fs:12,dl:.3})}},
 {t:'Wert',x:'Bei 3π/2 ist der Sinus –1, der Tiefpunkt. Das gilt für jedes b.',m:'f = 5 · sin('+fr('3π',2)+') = 5 · (–1) = –5',a:V=>{V.pt(3,-5,{c:HI,lab:'–5',dx:8,dy:4})}}]},

/* 13 Differenzen- und Differenzialquotient */
A13:{viz:h=>B(h,{W:420,H:240,x0:-1.7,x1:3.9,y0:-0.6,y1:2.7,l:10,r:10,t:10,b:12,label:'Sekante AB und parallele Tangente',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(F13,-1.6,3.8,{an:''});V.pt(XA,F13(XA),{lab:'A',dx:-14,an:''});V.pt(XB,F13(XB),{lab:'B',dx:8,an:''})}}),steps:[
 {t:'Rechte Seite',x:'Der Differenzenquotient ist die Steigung der Sekante AB.',a:V=>{const m=(F13(XB)-F13(XA))/(XB-XA);V.line(XA-0.6,F13(XA)-0.6*m,XB+0.6,F13(XB)+0.6*m,{c:PEN,w:2.4})}},
 {t:'Linke Seite',x:'f′(x<sub>P</sub>) ist die Steigung der Tangente in P. Gleiche Steigung heißt parallel. Ziehen Sie P, bis die Tangente zur Sekante parallel ist.',
  ctl:{label:'x<sub>P</sub>',min:-1.5,max:3.5,step:0.05,val:-0.5,fmt:v=>String(Math.round(v*100)/100).replace('.',',').replace('-','–'),on:(V,x)=>{const m=D13(x),ms=(F13(XB)-F13(XA))/(XB-XA),ok=Math.abs(m-ms)<0.03;V.line(x-1.1,F13(x)-1.1*m,x+1.1,F13(x)+1.1*m,{c:ok?HI:INK,w:2.4,an:''});V.pt(x,F13(x),{c:ok?HI:INK,an:''});V.box(1.1,2.45,ok?'parallel':'Steigung '+nf(m),{a:'middle',wd:130,c:ok?HI:INK,an:''})}}},
 {t:'P liegt hier',x:'Links vom Hochpunkt, etwa bei x = 1. Die Tangente berührt den Graphen dort, wo die verschobene Sekante gerade noch anliegt.',a:V=>{const x=1.037,m=D13(x);V.line(x-1.2,F13(x)-1.2*m,x+1.2,F13(x)+1.2*m,{c:HI,w:2.6});V.pt(x,F13(x),{c:HI,r:6,lab:'P',dy:-10,dl:.3})}}]},

/* 14 Temperaturverlauf */
A14:{viz:h=>B(h,{W:420,H:260,x0:0,x1:26,y0:-2,y1:11,l:30,r:10,t:10,b:22,label:'Temperatur relativ zu 0 Uhr',init:V=>{V.axes([6,12,18,24],[3,6,9],'t in h','T – T(0)')}}),steps:[
 {t:'Bekannt bis 12 Uhr',x:'Um 12 Uhr ist es 9 °C wärmer als um 0 Uhr.',a:V=>{V.pt(0,0,{c:INK});V.pt(12,9,{c:PEN,lab:'+9',dx:8,dl:.3});V.line(0,0,12,9,{c:GR,d:'4 4',dl:.2})}},
 {t:'Ganzer Tag',x:'Der Differenzenquotient 0,1 °C/h über 24 h ergibt die Änderung.',m:'T(24) – T(0) = 0,1 · 24 = 2,4 °C',a:V=>{V.pt(24,2.4,{c:PEN,lab:'+2,4',dx:-34,dy:-8})}},
 {t:'Von 12 bis 24 Uhr',m:'2,4 – 9 = –6,6 °C',a:V=>{V.line(12,9,24,2.4,{c:HI,w:3})}},
 {t:'Durch die Zeit',m:fr('–6,6','12')+' = –0,55 °C/h'}]},

/* 15 Stammfunktion */
A15:{viz:h=>B(h,{W:380,H:260,x0:-2.6,x1:2.6,y0:-1.8,y1:3.4,l:10,r:10,t:8,b:20,label:'Graph von f mit Nullstellen –a und a',init:V=>{V.axes([],[],'x','f(x)',{grid:false,lab:false});V.path(x=>x*x-1.96,-2.4,2.4,{an:''});V.text(-1.4,0,'–a',{it:1,a:'middle',dy:15,an:''});V.text(1.4,0,'a',{it:1,a:'middle',dy:15,an:''})}}),steps:[
 {t:'Eine Stufe weiter',x:'f ist die Ableitung von F. Was bei f eine Nullstelle ist, ist bei F eine Extremstelle. Was bei f eine Extremstelle ist, ist bei F eine Wendestelle.'},
 {t:'Vorzeichen von f',x:'Links von –a positiv, zwischen –a und a negativ, rechts von a positiv.',a:V=>{V.text(-2.1,0.6,'+',{c:PEN,fs:20,w:700,a:'middle'});V.text(0,-0.8,'–',{c:HI,fs:22,w:700,a:'middle',dl:.2});V.text(2.1,0.6,'+',{c:PEN,fs:20,w:700,a:'middle',dl:.4})}},
 {t:'Maximum von F',x:'Bei –a wechselt f von + zu –. F steigt, dann fällt es.',m:'x<sub>max</sub> = –a',a:V=>{V.pt(-1.4,0,{c:HI,r:6})}},
 {t:'Wendestelle von F',x:'Der Scheitel von f liegt bei 0. Dort ist F′ = f extremal, F hat eine Wendestelle.',m:'x<sub>W</sub> = 0',a:V=>{V.pt(0,-1.96,{c:HI,r:6,lab:'Scheitel',dx:8,dy:16})}}]},

/* 16 Ableitungen */
A16:{viz:h=>B(h,{W:420,H:280,x0:-5.6,x1:3.6,y0:-3.5,y1:2.6,l:10,r:10,t:8,b:12,label:'Graph von f',init:V=>{V.axes([-5,-4,-3,-2,-1,1,2,3],[-3,-2,-1,1,2],'x','');V.path(F16,-5.5,2.4,{an:''})}}),steps:[
 {t:'Auf [–5; –3]',x:'f steigt bis zum Hochpunkt bei etwa –4 und fällt dann. f′ ist also nicht überall negativ.',a:V=>{V.poly([[-5,-3.4],[-3,-3.4],[-3,2.5],[-5,2.5]],{fill:'rgba(31,79,191,.08)',c:'none'});V.pt(-4,F16(-4),{c:PEN,lab:'H',dy:-8,dl:.3})}},
 {t:'Krümmung dort',x:'Der ganze Bogen ist rechtsgekrümmt.',m:'f″(x) < 0 auf [–5; –3] &nbsp;✓',a:V=>{V.path(F16,-5,-3,{c:HI,w:3.4})}},
 {t:'Auf [–1; 1]',x:'Der Tiefpunkt liegt bei etwa –0,3. Dort ist die Steigung 0.',m:'f′(x) = 0 für ein x ∈ [–1; 1] &nbsp;✓',a:V=>{V.poly([[-1,-3.4],[1,-3.4],[1,2.5],[-1,2.5]],{fill:'rgba(31,79,191,.08)',c:'none'});V.line(-1,F16(-0.3),0.4,F16(-0.3),{c:HI,w:2.6,dl:.2});V.pt(-0.3,F16(-0.3),{c:HI,lab:'T',dy:16,dl:.4})}},
 {t:'Die anderen',x:'Der Wendepunkt liegt bei etwa –2, also nicht in [–1; 1]. Bei x = 1 steigt f, f′(1) > 0.',a:V=>{V.pt(-2.15,F16(-2.15),{c:INK,lab:'W',dy:-8})}}]},

/* 17 Integral abschätzen */
A17:{viz:h=>B(h,{W:420,H:280,x0:-0.3,x1:5.6,y0:0,y1:12,l:22,r:10,t:10,b:20,label:'Unter- und Obersumme aus der Wertetabelle',init:V=>{V.axes([0,1,2,3,4,5],[2,4,6,8,10],'x','');[1,3,5,8,9,11].forEach((y,x)=>V.pt(x,y,{an:'',r:3.5}))}}),steps:[
 {t:'Untersumme',x:'f steigt. Rechtecke mit dem linken Wert liegen unter dem Graphen.',m:'1 + 3 + 5 + 8 + 9 = 26',a:V=>{[1,3,5,8,9].forEach((y,x)=>V.poly([[x,0],[x+1,0],[x+1,y],[x,y]],{fill:'rgba(31,79,191,.2)',c:PEN,dl:x*.15}))}},
 {t:'Obersumme',x:'Mit dem rechten Wert liegen sie darüber.',m:'3 + 5 + 8 + 9 + 11 = 36',a:V=>{[3,5,8,9,11].forEach((y,x)=>V.poly([[x,0],[x+1,0],[x+1,y],[x,y]],{c:HI,dl:x*.15}))}},
 {t:'Eingrenzen',m:'26 < ∫<sub>0</sub><sup>5</sup> f(x) dx < 36'},
 {t:'Aussagen prüfen',x:'Kleiner als 5 · f(5) = 55: ✓. Größer als die Untersumme: ✓. 3 · f(3) + 2 · f(5) = 46 ist zu groß, die Grenzen 5 und 11 sind zu klein.'}]},

/* 18 Zurückgelegter Weg */
A18:{viz:h=>B(h,{W:440,H:270,x0:0,x1:34,y0:0,y1:20,l:30,r:10,t:10,b:24,label:'Geschwindigkeit v',init:V=>{V.axes([5,10,15,20,25,30],[5,10,15],'t in s','v in m/s');V.path(v18,0,33,{an:''})}}),steps:[
 {t:'Weg aus Geschwindigkeit',x:'Der Weg ist die Fläche unter dem Graphen von v.',m:'s = ∫<sub>0</sub><sup>15</sup> v(t) dt',a:V=>{V.area(v18,0,15,{fill:'rgba(180,83,42,.3)'});V.line(15,0,15,v18(15),{c:HI,d:'4 4',dl:.3})}},
 {t:'Stammfunktion',m:'0,0002 · t⁴ – 0,036 · t³ + 1,35 · t²'},
 {t:'Einsetzen',m:'10,125 – 121,5 + 303,75 = 192,375 ≈ 192 m',x:'Bei t = 0 ist die Stammfunktion 0. Mit Technologie geht es direkt: <span class="b6">Integral(v, 0, 15)</span>.'}]},

/* 19 Körpergröße */
A19:{viz:h=>B(h,{W:440,H:150,x0:116,x1:137,y0:0,y1:4,l:10,r:10,t:6,b:24,label:'Boxplot der Körpergrößen',init:V=>{V.line(116,0.5,137,0.5,{an:'',w:1.2});[118,120,125,127,130,135].forEach(x=>{V.line(x,0.4,x,0.6,{an:'',w:1.2});V.text(x,0.5,String(x),{a:'middle',dy:16,fs:11,an:''})});V.poly([[118,1.5],[127,1.5],[127,3],[118,3]],{an:''});V.line(120,1.5,120,3,{an:'',w:2});V.line(127,2.25,135,2.25,{an:'',w:1.6});V.line(135,1.8,135,2.7,{an:'',w:1.6})}}),steps:[
 {t:'Ablesen',m:'Min = Q₁ = 118, &nbsp;Median 120, &nbsp;Q₃ = 127, &nbsp;Max 135'},
 {t:'Genau 118 cm',x:'Zwischen Minimum und erstem Quartil liegt mindestens ein Viertel. Beide sind 118.',m:'mindestens 25 % genau 118 cm &nbsp;✓',a:V=>{V.line(118,1.3,118,3.2,{c:HI,w:4})}},
 {t:'Höchstens 127 cm',m:'mindestens 75 % bis Q₃ = 127 &nbsp;✓',a:V=>{V.poly([[118,1.4],[127,1.4],[127,3.1],[118,3.1]],{fill:'rgba(31,79,191,.18)',c:PEN})}},
 {t:'Die anderen',x:'Mindestens 120 cm haben nur mindestens 50 %. Wie viele Kinder genau 135 cm oder 125 cm haben, zeigt ein Boxplot nicht.'}]},

/* 20 Statistische Kennzahlen */
A20:{viz:h=>B(h,{W:460,H:120,x0:0,x1:6,y0:0,y1:3,l:6,r:6,t:6,b:6,label:'Geordnete Datenliste',init:V=>{['n','n + 1','n + 2','n + 3','2 · n','3 · n'].forEach((t,j)=>V.box(j+0.5,1.6,t,{a:'middle',wd:62,an:''}))}}),steps:[
 {t:'Summe',m:'n + (n + 1) + (n + 2) + (n + 3) + 2 · n + 3 · n = 9 · n + 6'},
 {t:'Arithmetisches Mittel',x:'Summe durch die Anzahl 6.',m:'x̄ = '+fr('9 · n + 6',6)},
 {t:'Spannweite',x:'Größter minus kleinster Wert. Die Liste ist geordnet, das sind die Ränder.',m:'3 · n – n = 2 · n',a:V=>{V.box(0.5,1.6,'n',{a:'middle',wd:62,c:HI});V.box(5.5,1.6,'3 · n',{a:'middle',wd:62,c:HI,dl:.2})}}]},

/* 21 Vogelzählung */
A21:{steps:[
 {t:'Alle gezählten Vögel',m:'17 427 + 9 958 + 83 580 = 110 965'},
 {t:'Relative Häufigkeit',x:'Sie ist der Schätzwert für die Wahrscheinlichkeit.',m:'p = '+fr('17 427','110 965')+' ≈ 0,157'},
 {t:'Falle',x:'Nicht nur durch die Amseln oder die sonstigen Vögel dividieren. Gezählt wird gegen alle.'}]},

/* 22 Brettspiel */
A22:{steps:[
 {t:'0,4ⁿ',x:'Jede Partie mit 0,4 verloren.',m:'→ B: Lisa verliert alle Partien'},
 {t:'1 – 0,6ⁿ',x:'Gegenteil von „alle gewonnen“ ist „mindestens eine verloren“.',m:'→ F'},
 {t:'1 – 0,4ⁿ',x:'Gegenteil von „alle verloren“ ist „mindestens eine gewonnen“.',m:'→ C'},
 {t:'n · 0,6ⁿ⁻¹ · 0,4 + 0,6ⁿ',x:'Genau eine verloren plus keine verloren.',m:'→ D: höchstens 1 Partie verloren'}]},

/* 23 Glücksrad */
A23:{steps:[
 {t:'Eine Drehung',x:'+1 € mit 5/6, –5 € mit 1/6.'},
 {t:'Zwei Drehungen',x:'Weiß und weiß: 2. Einmal grau: 1 – 5 = –4. Zweimal grau: –10.',m:'X ∈ {–10; –4; 2}'},
 {t:'Erwartungswert',x:'Pro Drehung gleichen sich Gewinn und Verlust aus. Für zwei Drehungen ebenso.',m:fr(5,6)+' · 1 + '+fr(1,6)+' · (–5) = 0 &nbsp;⇒&nbsp; E(X) = 0'},
 {t:'Falle',x:'–5 und 1 sind Werte einer einzelnen Drehung. Für X zählt die Summe aus beiden.'}]},

/* 24 Wahrscheinlichkeitsverteilungen */
A24:{viz:h=>B(h,{W:460,H:250,x0:-0.7,x1:12.7,y0:0,y1:0.3,l:30,r:10,t:10,b:22,label:'Verteilungen von X und Y',init:V=>{V.axes([0,2,4,6,8,10,12],[0.1,0.2],'k','')}}),steps:[
 {t:'X und Y',x:'Y ist X gespiegelt: P(X = k) = P(Y = 12 – k).',a:V=>{for(let k=0;k<=12;k++){V.bar(k-0.18,0.34,Bn(12,k,0.25),{c:PEN,dl:k*.04});V.bar(k+0.18,0.34,Bn(12,k,0.75),{c:HI,op:.6,dl:.5+k*.04})}V.text(1,0.26,'X',{c:PEN,w:700,dl:.3});V.text(11,0.26,'Y',{c:HI,w:700,dl:.9})}},
 {t:'Erwartungswerte',x:'X liegt um 3, Y um 9.',m:'E(X) = 3 < 9 = E(Y)',a:V=>{V.line(3,0,3,0.29,{c:PEN,d:'5 4'});V.line(9,0,9,0.29,{c:HI,d:'5 4',dl:.2})}},
 {t:'Streuung',x:'Spiegeln ändert die Breite nicht.',m:'12 · 0,25 · 0,75 = 12 · 0,75 · 0,25 &nbsp;⇒&nbsp; σ(X) = σ(Y)'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2026-01'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
