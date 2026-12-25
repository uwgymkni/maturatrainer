/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 18.09.2024 (OpenMath). Aufbau wie n3.js. */
(function(){
const {cv}=PK,vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const HM=K=>x=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const [x0,y0,m0]=K[i],[x1,y1,m1]=K[i+1],h=x1-x0,t=(x-x0)/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*y0+(t3-2*t2+t)*h*m0+(-2*t3+3*t2)*y1+(t3-t2)*h*m1};
const E7=x=>0.6777143*x-0.0007771*x*x,K7=HM([[0,20,0.45],[100,60,0.3],[250,90,0.6777143-2*0.0007771*250],[335,E7(335),1],[350,E7(335)+15,1]]);
const f14=x=>-0.13*(x+4.2)*(x+2.2)*(x-2.2),f15=x=>-0.5*x*x+2*x;
const f16=HM([[0,0.4,5],[0.8,2.25,0],[3.2,-1.5,0],[5.1,0.4,0],[7.3,-2,0],[7.6,-1.98,0.1]]),g16=HM([[0,-0.5,-0.4],[0.8,-0.62,0],[2.3,-0.05,0],[4.3,-2.6,0],[6.0,-0.75,0],[6.9,-2.2,0],[7.6,-0.6,4]]);
const TG=(V,f,x,h,c)=>{const m=(f(x+1e-4)-f(x-1e-4))/2e-4;V.line(x-h,f(x)-m*h,x+h,f(x)+m*h,{c,w:3});V.pt(x,f(x),{c,r:3.5})};
const g18=HM([[2,5.25,-0.1],[5,3.3,0],[6,5.1,3.6]]);
const E={
A1:{viz:h=>B(h,{W:440,H:110,x0:-5.5,x1:5.5,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zahlengerade',init:V=>{V.line(-5.3,1,5.3,1,{an:'',w:1.4,c:GR});[-4,-2,0,2,4].forEach(x=>V.text(x,1,String(x).replace('-','–'),{a:'middle',dy:16,fs:11,an:''}))}}),steps:[
 {t:'Beispiel',x:'a = 2, b = 5. Dann a – b = –3 und b – a = 3.',a:V=>{V.pt(-3,1,{c:HI,lab:'a – b',dy:-10,a:'middle',dx:0});V.pt(3,1,{c:PEN,lab:'b – a',dy:-10,a:'middle',dx:0})}},
 {t:'Lücke ①',x:'a – b ist immer negativ und ganz: rational, aber nicht natürlich.'},
 {t:'Lücke ②',x:'b – a ist immer positiv und ganz: eine natürliche Zahl.'}]},
A2:{steps:[{t:'Formel',m:'V = '+fr(4,3)+' · π · r<sup>3</sup>'},{t:'Doppelter Radius',m:''+fr(4,3)+' · π · (2r)<sup>3</sup> = 2<sup>3</sup> · '+fr(4,3)+' · π · r<sup>3</sup> = 8 · V',x:'Der Radius steht hoch 3, also k = 8.'}]},
A3:{steps:[{t:'Schüler/innen',m:'U + O'},{t:'mindestens das 5-Fache',m:'U + O ≥ 5 · B',x:'„Mindestens so groß wie“ schließt Gleichheit mit ein.'}]},
A4:{steps:[{t:'Normal = Skalarprodukt 0',m:vec('a')+' · '+vec('n')+' = 0, &nbsp; '+vec('b')+' · '+vec('n')+' = 0'},{t:'Ausgeschrieben',m:'a<sub>1</sub>n<sub>1</sub> + a<sub>2</sub>n<sub>2</sub> + a<sub>3</sub>n<sub>3</sub> = 0'},{t:'Summe',m:'('+vec('a')+' + '+vec('b')+') · '+vec('n')+' = 0 + 0 = 0',x:'Das Skalarprodukt verteilt sich auf die Summe.'}]},
A5:{viz:h=>B(h,{W:420,H:260,x0:-1,x1:8,y0:-1.5,y1:6.5,label:'Rechts abbiegen',init:V=>{V.axes([1,2,3,4,5,6,7],[-1,1,2,3,4],'x','y');V.arrow(1,1,4,3,{c:INK,an:''});V.pt(1,1,{lab:'A',it:1,an:''});V.text(4,3,'B',{it:1,dx:6,dy:-6,an:''})}}),steps:[
 {t:'Richtung AB',m:vec('AB')+' = (3 | 2)',a:V=>{V.line(1,1,4,1,{c:PEN,d:'4 3'});V.line(4,1,4,3,{c:PEN,d:'4 3'});V.text(2.5,1,'3',{dy:14,c:PEN});V.text(4,2,'2',{dx:6,c:PEN})}},
 {t:'Normal dazu',m:'(2 | –3) oder (–2 | 3)',x:'Koordinaten tauschen, ein Vorzeichen wechseln.',a:V=>{V.arrow(4,3,6,0,{c:HI});V.arrow(4,3,2,6,{c:GR})}},
 {t:'Nach rechts',x:'Wer in Richtung (3 | 2) geht und rechts abbiegt, geht nach rechts unten: '+vec('a')+' = (2 | –3).'}]},
A6:{viz:h=>B(h,{W:300,H:280,x0:-1.4,x1:1.4,y0:-1.3,y1:1.3,l:10,r:10,t:10,b:10,label:'Einheitskreis',init:V=>{V.axes([],[],'cos','sin');V.circ(0,0,1,{an:''})}}),steps:[
 {t:'Gerade y = x',x:'sin(α) ≥ cos(α): Der Punkt am Einheitskreis liegt auf oder über der Geraden y = x.',a:V=>V.line(-1.25,-1.25,1.25,1.25,{c:GR,d:'5 4'})},
 {t:'Schnittpunkte',x:'Die Gerade schneidet den Kreis bei 45° und 225°.',a:V=>{V.pt(Math.SQRT1_2,Math.SQRT1_2,{c:PEN,lab:'45°'});V.pt(-Math.SQRT1_2,-Math.SQRT1_2,{c:PEN,lab:'225°',dy:16})}},
 {t:'Bogen darüber',m:'α ∈ [45°; 225°]',a:V=>V.arc(0,0,1,45,225,{c:HI,w:5})}]},
A7:{viz:h=>B(h,{W:440,H:290,x0:0,x1:360,y0:0,y1:160,l:34,b:24,label:'Kosten und Erlös',init:V=>{V.axes([50,100,150,200,250,300,350],[25,50,75,100,125,150]);V.path(E7,0,350,{an:''});V.path(K7,0,350,{an:''});V.text(222,E7(222),'E',{it:1,dy:-8,an:''});V.text(290,K7(290),'K',{it:1,dy:16,an:''})}}),steps:[
 {t:'Gewinnzone',x:'Gewinn gibt es dort, wo E über K liegt. Erster Schnittpunkt: x₁ ≈ 100.',a:V=>{V.pt(100,60,{c:HI,lab:'x₁ ≈ 100',dy:18,dx:4})}},
 {t:'Größter Abstand',x:'Der Gewinn E – K ist der senkrechte Abstand. Am größten bei x₂ ≈ 250.',a:V=>{[150,200,250,300].forEach(x=>V.line(x,K7(x),x,E7(x),{c:x===250?PEN:GR,w:x===250?4:2}));V.text(250,E7(250),'x₂ ≈ 250',{c:PEN,dy:-10,a:'middle'})}}]},
A8:{steps:[{t:'Steigung',m:'k = '+fr('2a – a','3a – a')+' = '+fr(1,2)},{t:'Achsenabschnitt',m:'a = '+fr(1,2)+' · a + d &nbsp;⇒&nbsp; d = '+fr('a',2)}]},
A9:{steps:[{t:'Differenz',m:'V(t + 1) – V(t)',x:'Änderung der Wassermenge innerhalb einer Minute.'},{t:'Vorzeichen',m:'= –10 L',x:'Pro Minute verringert sich die Wassermenge um 10 L.'}]},
A10:{steps:[{t:'Faktor',m:'a<sup>20</sup> = '+fr('9,1','14,6')+' &nbsp;⇒&nbsp; a ≈ 0,97663'},{t:'Halbieren',m:'a<sup>T</sup> = 0,5 &nbsp;⇒&nbsp; T = '+fr('ln(0,5)','ln(a)')+' ≈ 29,3 °C'}]},
A11:{viz:h=>B(h,{W:420,H:240,x0:0,x1:8,y0:0,y1:45,label:'Messwerte',init:V=>{V.axes([1,2,3,4,5,6,7],[10,20,30,40],'cm','%');[[2,38.94],[5,9.46],[7,3.69]].forEach(p=>V.pt(p[0],p[1],{an:''}))}}),steps:[
 {t:'2 bis 5 cm',m:'∛(9,46 : 38,94) ≈ 0,624',a:V=>V.path(x=>38.94*Math.pow(0.6243,x-2),2,5,{c:PEN})},
 {t:'5 bis 7 cm',m:'√(3,69 : 9,46) ≈ 0,625',a:V=>V.path(x=>9.46*Math.pow(0.6246,x-5),5,7,{c:HI})},
 {t:'Gleicher Faktor',x:'Pro cm bleiben in beiden Abschnitten rund 62 % übrig. Gleicher Faktor bei gleichem Schritt: exponentiell.'}]},
A12:{steps:[{t:'Periode',m:'sin(b · x) hat die Periode '+fr('2π','b')},{t:'Für g',m:'b = '+fr(1,'a')+' &nbsp;⇒&nbsp; p<sub>g</sub> = 2πa'},{t:'Quotient',m:fr('2π / a','2πa')+' = '+fr(1,'a<sup>2</sup>')}]},
A13:{steps:[{t:'Unterschied',m:'x – y'},{t:'Bezug',m:'h = '+fr('x – y','y'),x:'Teurer als im Onlinehandel: y ist die Basis.'}]},
A14:{viz:h=>B(h,{W:420,H:260,x0:-5,x1:3,y0:-1.9,y1:3.2,label:'Polynom 3. Grades',init:V=>{V.axes([],[],'x','f(x)');V.path(f14,-4.62,2.6,{an:''});[[-3.75,'a'],[-2.2,'b'],[0.49,'c'],[2.2,'d']].forEach(([x,l])=>V.text(x,0,l,{it:1,a:'middle',dy:x<0?-8:15,an:''}))}}),steps:[
 {t:'Sekante a–b',x:'Von a nach b steigt die Sekante: Differenzenquotient positiv.',a:V=>V.line(-3.75,f14(-3.75),-2.2,0,{c:PEN,w:3})},
 {t:'Bei c und d',x:'c ist die Maximumstelle: f′(c) = 0. Bei d fällt f: f′(d) &lt; 0.',a:V=>{V.line(-0.5,f14(0.49),1.5,f14(0.49),{c:HI,w:3});{const m=(f14(2.2001)-f14(2.1999))/0.0002;V.line(1.95,-0.25*m,2.45,0.25*m,{c:HI,w:3})}}}]},
A15:{viz:h=>B(h,{W:320,H:300,x0:-0.5,x1:6.5,y0:-6.5,y1:3,label:'Fläche und Stammfunktion',init:V=>{V.axes([1,2,3,4,5,6],[-6,-4,-2,2]);V.path(f15,0,6,{an:''})}}),steps:[
 {t:'0 bis 4',m:'F(4) = F(0) + A<sub>1</sub> = '+fr(16,3),a:V=>V.area(f15,0,4,{fill:'rgba(31,79,191,.25)'})},
 {t:'4 bis 6',m:'F(6) = '+fr(16,3)+' – '+fr(16,3)+' = 0',x:'Die Fläche unter der Achse zählt negativ.',a:V=>V.area(f15,4,6,{fill:'rgba(180,83,42,.3)'})}]},
A16:{viz:h=>B(h,{W:420,H:270,x0:-0.2,x1:7.7,y0:-3.2,y1:3,label:'f und g',init:V=>{V.axes([1,2,3,4,5,6,7],[-3,-2,-1,1,2]);V.path(f16,0,7.6,{an:''});V.path(g16,0,7.6,{an:'',d:'6 4'})}}),steps:[
 {t:'Bei x = 3: Steigung',x:'f ist fast waagrecht, g fällt steil: f′(3) &gt; g′(3).',a:V=>{TG(V,f16,3,0.6,PEN);TG(V,g16,3,0.4,HI)}},
 {t:'Bei x = 3: Krümmung',x:'f ist linksgekrümmt (f″ &gt; 0), g rechtsgekrümmt (g″ &lt; 0): f″(3) &gt; g″(3).'},
 {t:'Die anderen',x:'g′(1) ist klein, bei x = 5 steigt g steiler als f, bei x = 1 ist f rechts- und g linksgekrümmt.'}]},
A17:{viz:h=>B(h,{W:420,H:220,x0:-0.5,x1:9,y0:-2.6,y1:2.6,label:'Lineare Funktion mit a = 2',init:V=>{V.axes([2,4,6,8],[-2,-1,1,2],'x','f(x)');V.path(x=>-0.5*x+2,0,8.6,{an:''})}}),steps:[
 {t:'Zwei Dreiecke',x:'Beispiel a = 2: Nullstelle bei 2a = 4. Das Dreieck darüber hebt das darunter genau bei x = 4a = 8 auf.',a:V=>{V.area(x=>-0.5*x+2,0,4,{fill:'rgba(31,79,191,.25)'});V.area(x=>-0.5*x+2,4,8,{fill:'rgba(180,83,42,.3)'})}},
 {t:'Rechnung',m:'–'+fr('x<sub>1</sub><sup>2</sup>',4)+' + a · x<sub>1</sub> = 0 &nbsp;⇒&nbsp; x<sub>1</sub> = 4 · a'}]},
A18:{viz:h=>B(h,{W:360,H:260,x0:0,x1:7,y0:0,y1:5.8,label:'Summenregel',init:V=>{V.axes([],[1,2,3,4,5]);V.line(2,0,2,g18(2),{an:'',w:1.2});V.line(6,0,6,g18(6),{an:'',w:1.2});V.path(g18,2,6,{an:''})}}),steps:[
 {t:'B: Rechteck',m:'B = ∫ 2 dx',a:V=>V.poly([[2,0],[6,0],[6,2],[2,2]],{fill:'rgba(31,42,68,.12)',c:GR})},
 {t:'A: der Rest oben',x:'Über der Höhe 2 bleibt an jeder Stelle g(x) – 2 = f(x). Das ist A.',a:V=>{const pts=[[2,2]];for(let i=0;i<=40;i++){const x=2+4*i/40;pts.push([x,g18(x)])}pts.push([6,2]);V.poly(pts,{fill:'rgba(31,79,191,.3)',c:PEN})}}]},
A19:{steps:[{t:'p',m:'p = '+fr('295 + 565','2 000')+' = 0,43'},{t:'q',m:'q = '+fr(295,500)+' = 0,59',x:'Bei q zählen nur die Jugendlichen.'}]},
A20:{steps:[{t:'Quartile',x:'25 % von 10 sind 2,5 → q₁ = x₃. 75 % sind 7,5 → q₃ = x₈.'},{t:'Mittel',m:'Summe = 10 · Mittel',x:'Der Median ist (x₅ + x₆) : 2.'}]},
A21:{viz:h=>B(h,{W:440,H:90,x0:0.5,x1:11.5,y0:0,y1:2,l:6,r:6,t:6,b:6,label:'11 Spieler',init:V=>{}}),steps:[
 {t:'Geordnet',x:'3 Spieler sind klein, 8 sind größer als 1,70 m.',a:V=>{for(let i=1;i<=11;i++)V.add('<rect x="'+(V.sx(i)-15)+'" y="'+(V.sy(1.6))+'" width="30" height="40" rx="5" fill="'+(i<=3?'rgba(180,83,42,.25)':'rgba(31,79,191,.22)')+'" stroke="'+INK+'"/>')}},
 {t:'Median',x:'Der 6. Wert gehört zu den großen. 8 von 11 ≈ 73 % &gt; 60 %.',a:V=>V.text(6,0.2,'Median',{a:'middle',c:HI})}]},
A22:{steps:[{t:'Produkt',m:fr(15,27)+' · '+fr(14,26)+' · '+fr(13,25)+' = P(dreimal weiß)'},{t:'Gegenereignis',x:'1 minus „nur weiß“ = mindestens eine rote Kugel.'}]},
A23:{steps:[{t:'Mitte',m:'E(X) = a, &nbsp; E(Y) = a + 2'},{t:'Streuung',m:'V(X) = 0,2 · 4 = 0,8, &nbsp; V(Y) = 0,8 · 4 = 3,2',x:'Y legt mehr Gewicht auf die Ränder.'}]},
A24:{steps:[{t:'Drei Fälle',x:'Höchstens 2-mal A: 0-mal, 1-mal oder 2-mal.'},{t:'Binomial',m:'b<sup>n</sup> + n · a · b<sup>n – 1</sup> + '+fr('n(n – 1)',2)+' · a<sup>2</sup> · b<sup>n – 2</sup>'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2024-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
