/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Haupttermin 07.05.2024 (OpenMath). Aufbau wie o3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const TG=(V,f,x,h,c)=>{const m=(f(x+1e-4)-f(x-1e-4))/2e-4;V.line(x-h,f(x)-m*h,x+h,f(x)+m*h,{c,w:3});V.pt(x,f(x),{c,r:3.5})};
const v15=t=>54.24*(1-Math.exp(-0.191*t)),f16=x=>0.08*x*(7-x),F16=x=>0.08*(3.5*x*x-x*x*x/3),f18=x=>(x-4)*(x-4)/4,g18=x=>4-x/2;
const E={
A1:{viz:h=>B(h,{W:440,H:110,x0:0,x1:9,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zahlengerade',init:V=>{V.line(0.3,1,8.7,1,{an:'',c:GR});[1,2,3,4,5,6,7,8].forEach(x=>V.text(x,1,x,{a:'middle',dy:16,fs:11,an:''}))}}),steps:[
 {t:'A aufzählen',m:'A = {2, 3, 4, 5, 6, 7}',a:V=>[2,3,4,5,6,7].forEach(x=>V.pt(x,1,{c:PEN,r:5}))},
 {t:'B',x:'B enthält alle Bruchzahlen zwischen 1 und 8, z. B. 1,5 oder 7,9. Unendlich viele.',a:V=>V.line(1,1,8,1,{c:HI,w:4})},
 {t:'Vergleich',x:'Alle 6 Zahlen von A liegen auch in B. Natürliche Zahlen sind rational.'}]},
A2:{steps:[{t:'80 % mehr',m:'m = 1,8 · a &nbsp;⇒&nbsp; '+fr('m','a')+' = 1,8'},{t:'1,40 € mehr',m:'m = a + 1,4 &nbsp;⇒&nbsp; a = m – 1,4'}]},
A3:{viz:h=>B(h,{W:360,H:260,x0:-2,x1:4,y0:-4,y1:4,label:'Zwei Geraden',init:V=>{V.axes([-1,1,2,3],[-3,-2,-1,1,2,3],'x','y');V.path(x=>2*x-3,-0.5,3.5,{an:''});V.text(3,3,'I',{dx:6,an:''})}}),steps:[
 {t:'I umformen',m:'y = 2x – 3',x:'Steigung 2.'},
 {t:'II parallel',m:'a = –4: y = 2x + '+fr('c',2),x:'Gleiche Steigung, anderer Achsenabschnitt: keine Lösung.',a:V=>V.path(x=>2*x,-1,2,{c:PEN,d:'6 4'})},
 {t:'Ausnahme',x:'Mit c = –6 wäre II dieselbe Gerade wie I. Darum c ≠ –6.'}]},
A4:{steps:[{t:'Kästchen zählen',x:'Lesen Sie beide Vektoren als Zahlenpaare ab.'},{t:'Parallel',m:vec('b')+' = k · '+vec('a'),x:'Abbildung 1: k = ⅔. Abbildung 3: '+vec('a')+' = –2 · '+vec('b')+'.'},{t:'Normal',m:vec('u')+' · '+vec('v')+' = 0',x:'Abbildung 4: '+vec('a')+' · '+vec('b')+' = 0. Abbildung 2: '+vec('a')+' – '+vec('b')+' zeigt senkrecht nach oben, '+vec('b')+' waagrecht.'}]},
A5:{viz:h=>B(h,{W:380,H:240,x0:-5.5,x1:4.5,y0:-3.5,y1:4.5,label:'g2',init:V=>{V.axes([-5,-4,-3,-2,-1,1,2,3,4],[-3,-2,-1,1,2,3,4],'x','y');V.path(x=>1+(x+4)/3,-5.5,4.5,{an:''});V.pt(-4,1,{an:''});V.pt(2,3,{an:''})}}),steps:[
 {t:'Steigungsdreieck',x:'Von (–4 | 1) nach (2 | 3): 6 nach rechts, 2 nach oben.',a:V=>{V.line(-4,1,2,1,{c:PEN,d:'4 3'});V.line(2,1,2,3,{c:PEN,d:'4 3'})}},
 {t:'Richtung',m:'(6 | 2) = 2 · (3 | 1)',a:V=>V.arrow(-4,1,-1,2,{c:HI})},
 {t:'Falle g₆',x:'g₆ hat (1 | 3): Koordinaten vertauscht.'}]},
A6:{viz:h=>B(h,{W:300,H:280,x0:-1.4,x1:1.4,y0:-1.3,y1:1.3,l:10,r:10,t:10,b:10,label:'Einheitskreis',init:V=>{V.axes([],[],'x','y');V.circ(0,0,1,{an:''})}}),steps:[
 {t:'sin = –0,5',x:'Waagrechte Linie auf Höhe –0,5.',a:V=>V.line(-1.3,-0.5,1.3,-0.5,{c:GR,d:'5 4'})},
 {t:'cos &lt; 0',x:'Links von der y-Achse: α = 210°.',a:V=>V.pt(-Math.sqrt(3)/2,-0.5,{c:HI,lab:'P',dy:16})}]},
A7:{steps:[{t:'a konstant',m:'a(t) = –0,4',x:'Ein waagrechter Graph auf Höhe –0,4.'},{t:'v linear',m:'v(t) = –0,4 · t + 2',x:'v(5) = 0 heißt Start bei 2 m/s.'},{t:'s',x:'s steigt, wird aber flacher (rechtsgekrümmt). Der gezeigte s-Graph wird steiler.'}]},
A8:{steps:[{t:'Steigung',m:'k = '+fr('40,8 – 28,8','85 – 60')+' = 0,48'},{t:'Achsenabschnitt',m:'28,8 = 0,48 · 60 + d &nbsp;⇒&nbsp; d = 0'}]},
A9:{steps:[{t:'Verdoppeln',m:'f(2x) = 2<sup>z</sup> · f(x) = '+fr(1,4)+' · f(x)',x:'2<sup>z</sup> = 1/4 ⇒ z = –2.'},{t:'Punkt',m:'2 = a · 2<sup>–2</sup> = '+fr('a',4)+' ⇒ a = 8'}]},
A10:{viz:h=>B(h,{W:380,H:280,x0:0,x1:17,y0:0,y1:14,label:'d(z) = 12/z',init:V=>{V.axes([2,4,6,8,10,12,14,16],[2,4,6,8,10,12,14]);V.path(z=>12/z,0.88,14,{an:''})}}),steps:[
 {t:'Punkte ablesen',x:'(3 | 4), (4 | 3), (12 | 1).',a:V=>{[[3,4],[4,3],[12,1]].forEach(p=>V.pt(p[0],p[1],{c:HI}))}},
 {t:'Rechteck',m:'V = z · d(z) = 3 · 4 = 12 m<sup>3</sup>',a:V=>V.poly([[0,0],[3,0],[3,4],[0,4]],{fill:'rgba(31,79,191,.2)',c:PEN})}]},
A11:{steps:[{t:'Halbwertszeit',x:'In jeder Zeitspanne τ halbiert sich die Masse, egal wann man startet.'},{t:'Ergebnis',m:'N(t* + τ) = '+fr(1,2)+' · N(t*)'}]},
A12:{viz:h=>B(h,{W:420,H:220,x0:-0.3,x1:3.6,y0:-3.6,y1:3.6,label:'3 sin(4x)',init:V=>{V.axes([],[-3,3],'x','f(x)');V.path(x=>3*Math.sin(4*x),-0.25,3.55,{an:''})}}),steps:[
 {t:'Halbe Periode',m:'π – '+fr('3π',4)+' = '+fr('π',4),a:V=>{V.pt(3*Math.PI/4,0,{c:PEN});V.pt(Math.PI,0,{c:PEN})}},
 {t:'b',m:fr('2π','b')+' = '+fr('π',2)+' ⇒ b = 4'},
 {t:'a',x:'In der Mitte liegt der Tiefpunkt mit –3, also a = 3.',a:V=>V.pt(7*Math.PI/8,-3,{c:HI,lab:'–3',dy:16})}]},
A13:{steps:[{t:'Absolut',m:'79,0 – 82,0 = –3'},{t:'Relativ',m:fr('92,5 – 78,5','78,5')+' ≈ 0,178'}]},
A14:{steps:[{t:'Erster Ausdruck',x:'Grenzwert des Differenzenquotienten von s′: momentane Änderung der Geschwindigkeit, also Beschleunigung bei t = 2.'},{t:'Zweiter Ausdruck',x:'Weg durch Zeit im Intervall: mittlere Geschwindigkeit.'}]},
A15:{viz:h=>B(h,{W:400,H:280,x0:0,x1:14,y0:0,y1:55,label:'v(t)',init:V=>{V.axes([2,4,6,8,10,12,14],[10,20,30,40,50]);V.path(v15,0,14,{an:''})}}),steps:[
 {t:'Steigung 5',x:'Beschleunigung = Steigung von v. Gesucht: Tangente mit 5 m/s pro s.',a:V=>TG(V,v15,3.81,2.5,HI)},
 {t:'Ablesen',m:'t<sub>1</sub> ≈ 3,8 s',a:V=>V.line(3.81,0,3.81,v15(3.81),{c:PEN,d:'4 3'})}]},
A16:{viz:h=>B(h,{W:360,H:260,x0:0,x1:8,y0:0,y1:5.5,label:'f und F',init:V=>{V.axes([],[]);V.path(f16,0,7.5,{an:''});V.path(F16,0,7.8,{an:''})}}),steps:[
 {t:'Fläche',x:'Grau: ∫ f(x) dx von x₁ bis x₂.',a:V=>V.area(f16,4,5,{fill:'rgba(31,79,191,.3)'})},
 {t:'Höhenunterschied',m:'s = F(x<sub>2</sub>) – F(x<sub>1</sub>) = ∫<sub>x<sub>1</sub></sub><sup>x<sub>2</sub></sup> f(x) dx',a:V=>V.line(5,F16(4),5,F16(5),{c:HI,w:5})}]},
A17:{steps:[{t:'Gleiche Ableitung',m:'f(x) = h(x) + c'},{t:'Scheitel',x:'Jede Parabel hat einen Scheitel mit f′ = 0. f, h &gt; 0 heißt: nach oben offen, h″ &gt; 0.'}]},
A18:{viz:h=>B(h,{W:380,H:220,x0:-0.5,x1:9,y0:-0.5,y1:5,label:'f und g',init:V=>{V.axes([1,2,3,4,5,6,7,8],[1,2,3,4]);V.path(f18,-0.3,8.4,{an:''});V.path(g18,-0.3,8.5,{an:''})}}),steps:[
 {t:'Fläche zwischen',m:'A = ∫<sub>0</sub><sup>6</sup> (g – f) dx',a:V=>{const pts=[];for(let i=0;i<=30;i++){const x=6*i/30;pts.push([x,g18(x)])}for(let i=30;i>=0;i--){const x=6*i/30;pts.push([x,f18(x)])}V.poly(pts,{fill:'rgba(31,79,191,.28)',c:PEN})}},
 {t:'Ablesen',m:'[G(6) – G(0)] – [F(6) – F(0)] = [12 – (–3)] – [6 – 0] = 9'}]},
A19:{steps:[{t:'Liste A',m:'21, 27, 27, 29, <b>31</b>, 33, 36, 36, 43'},{t:'Vergleich mit B',x:'Median 31 gegen 33, Spannweite 22 gegen 23. q₁ = 27 und q₃ = 36 und das Minimum 21 sind gleich.'}]},
A20:{steps:[{t:'Summe',m:'20 · 15,5 = 310'},{t:'Neue Summe',m:'310 – 50 = 260, &nbsp; 260 : 16 = 16,25'}]},
A21:{viz:h=>B(h,{W:440,H:110,x0:280,x1:470,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zeiten',init:V=>{V.line(285,1,465,1,{an:'',c:GR});[298,321,356,378,450].forEach(x=>{V.pt(x,1,{an:''});V.text(x,1,x,{a:'middle',dy:16,fs:10,an:''})})}}),steps:[
 {t:'Mitte',x:'Bei 6 Werten: Mittel aus 3. und 4. Wert. 350 liegt zwischen 321 und 356.',a:V=>V.pt(350,1,{c:PEN,lab:'350',dy:-10})},
 {t:'t',m:'(t + 356) : 2 = 350 ⇒ t = 344',a:V=>V.pt(344,1,{c:HI,lab:'t',dy:-10})}]},
A22:{steps:[{t:'Erster Zug',m:'P(rot) = '+fr(6,'n')},{t:'Zweiter Zug',m:'p = '+fr(6,'n')+' · '+fr(5,'n – 1'),x:'Ohne Zurücklegen: eine Kugel weniger, eine rote weniger.'}]},
A23:{viz:h=>B(h,{W:300,H:200,x0:-0.6,x1:2.6,y0:0,y1:0.8,label:'Verteilung',init:V=>V.axes([0,1,2],[0.2,0.4,0.6],'k','P')}),steps:[
 {t:'P(X = 0)',m:fr(25,36)+' ≈ 0,69',a:V=>V.bar(0,0.2,25/36,{c:PEN})},{t:'P(X = 1)',m:'2 · '+fr(1,6)+' · '+fr(5,6)+' = '+fr(10,36),a:V=>V.bar(1,0.2,10/36,{c:PEN})},{t:'P(X = 2)',m:fr(1,36),a:V=>V.bar(2,0.2,1/36,{c:HI})}]},
A24:{steps:[{t:'Modell',m:'X ~ B(5; 0,25)'},{t:'Gewinnen',m:'P(X ≥ 3) = 1 – P(X ≤ 2) ≈ 0,1035'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2024-05'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
