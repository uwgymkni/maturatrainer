/* Maturatrainer · Probematura Nebentermin 10. Jänner 2025, Teil 1
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. Abbildungen nach der Angabe neu gezeichnet. */
(function(){
const {fr,sqrt,vec,P,num,expr,fmt}=OM;
const {cv,ok,no,half,IN,ARW,svgPt,binom}=PK;
const INK='#1F2A44',PEN='#1F4FBF',GRID='rgba(31,42,68,.16)',OKC='#2E8B57';
const T1=[];
const sameF=(f,g,pts)=>pts.every(p=>{const a=f(p),b=g(p);return isFinite(a)&&Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b))});
const tx=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" font-size="'+((o&&o.fs)||11)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.it?' font-style="italic"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+' fill="'+((o&&o.c)||INK)+'">'+s+'</text>';
const numP=s=>{const t=String(s||'').replace(/\s/g,'');const v=num(t.replace('%',''));return isNaN(v)?NaN:(/%/.test(t)||Math.abs(v)>1.5?v/100:v)};
const Ex=(s,v)=>expr(String(s||'').replace(/(\d),(\d)/g,'$1.$2').replace(/√/g,'sqrt').replace(/\be\s*\^\s*\(/g,'exp(').replace(/\be\s*\^\s*([a-zA-Z0-9.]+)/g,'exp($1)').replace(/ℯ/g,'e'),v);
const grid=(pl,x0,x1,y0,y1,st)=>{let s='';for(let x=x0;x<=x1+1e-9;x+=(st||1))s+='<line x1="'+pl.sx(x)+'" y1="'+pl.sy(y0)+'" x2="'+pl.sx(x)+'" y2="'+pl.sy(y1)+'" stroke="'+GRID+'"/>';for(let y=y0;y<=y1+1e-9;y+=(st||1))s+='<line x1="'+pl.sx(x0)+'" y1="'+pl.sy(y)+'" x2="'+pl.sx(x1)+'" y2="'+pl.sy(y)+'" stroke="'+GRID+'"/>';return s};
const box=(w,h,inner,lab)=>'<svg viewBox="0 0 '+w+' '+h+'" style="max-width:'+w+'px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="'+(lab||'Abbildung')+'">'+inner+'</svg>';

/* 1 */
T1.push({nr:1,title:'Zahlenmengen',items:[{id:'A1',type:'mc',gk:'AG 1.1*',
 q:'Gegeben sind die Mengen A = {x ∈ ℝ | –1 &lt; x &lt; 0} und B = {y ∈ ℚ | –1 &lt; y &lt; 0}.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['A und B enthalten jeweils ganze Zahlen.','Die Summe zweier Elemente aus B liegt in jedem Fall in A.','Jedes Element von B ist auch Element von A.','Das Produkt zweier Elemente aus B liegt in jedem Fall in A.','A und B sind jeweils eine Teilmenge der komplexen Zahlen.'],right:[2,4],
 hints:['Die Grenzen –1 und 0 gehören nicht dazu.','Probieren Sie –0,6 und –0,7 aus.'],sol:'Jedes Element von B ist auch Element von A. A und B sind Teilmengen von ℂ.',
 expl:'B enthält nur die rationalen Zahlen zwischen –1 und 0, A alle reellen. Also B ⊂ A, und beide liegen in ℂ. Ganze Zahlen gibt es zwischen –1 und 0 nicht. –0,6 + (–0,7) = –1,3 liegt nicht in A. Das Produkt zweier negativer Zahlen ist positiv, also nicht in A.'}]});

/* 2 Kasten kippen */
function fig2(){let s='<rect x="20" y="20" width="250" height="168" fill="none" stroke="'+INK+'" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="20" y1="188" x2="290" y2="188" stroke="'+INK+'" stroke-width="2"/><line x1="20" y1="20" x2="290" y2="20" stroke="'+INK+'" stroke-width="2"/>';
 s+='<g transform="rotate(-32 120 180)"><rect x="120" y="68" width="48" height="112" fill="rgba(31,79,191,.08)" stroke="'+INK+'" stroke-width="1.8"/></g>';
 s+=tx(104,90,'50 cm',{fs:11})+tx(178,140,'h',{it:1,fs:13})+'<line x1="282" y1="20" x2="282" y2="188" stroke="'+INK+'"/>'+tx(286,108,'H',{it:1,fs:13});return box(310,200,s,'Kasten beim Hochkippen')}
T1.push({nr:2,title:'Kasten kippen',items:[{id:'A2',type:'input',gk:'AG 2.1*',
 q:'Ein Kasten mit der Höhe h (in cm) und einer Tiefe von 50 cm soll in einem Zimmer mit der Raumhöhe H (in cm) durch Hochkippen aufgestellt werden (siehe unten stehende Abbildung).<br>Beim Kippen des Kastens soll ein Abstand zur Zimmerdecke von 2 cm eingehalten werden.'+fig2()+'<b>Aufgabenstellung:</b><br>Ermitteln Sie einen Term, mit dem die maximale Höhe h des Kastens für jede Raumhöhe H mit H ≥ 52 cm berechnet werden kann.',
 fields:[IN('<span class="b6">h =</span>','',240,'Term für h',{text:1,ph:'z. B. sqrt((H – 2)^2 – …)'})],
 grade:a=>{const f=Ex((a.v||[])[0],['h']);if(!f)return no('Den Term kann ich nicht lesen. Wurzel als sqrt( … ) schreiben.');const T=[{h:100},{h:150},{h:260}];if(sameF(f,V=>Math.sqrt((V.h-2)**2-2500),T))return ok('Richtig: h = √((H – 2)² – 50²).');
   if(sameF(f,V=>Math.sqrt(V.h**2-2500),T))return no('Der Abstand von 2 cm zur Decke fehlt.');if(sameF(f,V=>V.h-2,T)||sameF(f,V=>V.h-52,T))return no('Beim Kippen zählt die Diagonale des Kastens, nicht die Höhe allein.');return no('Noch nicht. Die Diagonale √(h² + 50²) darf höchstens H – 2 sein.')},
 hints:['Beim Kippen steht kurz die Diagonale des Kastens senkrecht.','Diagonale: √(h² + 50²) = H – 2.'],sol:'h = √((H – 2)<sup>2</sup> – 50<sup>2</sup>)',
 expl:'Während des Kippens zeigt die Diagonale des Kastens nach oben. Sie darf höchstens H – 2 lang sein: h² + 50² = (H – 2)². Nach h auflösen.'}]});

/* 3 Vektoren im Drehzylinder */
function fig3(){const O=[150,190],ex=[-0.62,0.42],ey=[1,0],ez=[0,-1],S=22,p=(x,y,z)=>[O[0]+S*(x*ex[0]+y*ey[0]+z*ez[0]),O[1]+S*(x*ex[1]+y*ey[1]+z*ez[1])];
 const ell=z=>{let d='';for(let i=0;i<=60;i++){const a=2*Math.PI*i/60,q=p(2*Math.cos(a),2*Math.sin(a),z);d+=(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)}return d};
 let s='<path d="'+ell(0)+'" fill="none" stroke="'+INK+'" stroke-dasharray="4 3"/><path d="'+ell(6)+'" fill="none" stroke="'+INK+'" stroke-width="1.4"/>';
 [[0,2],[0,-2]].forEach(([x,y])=>{const a=p(x,y,0),b=p(x,y,6);s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+INK+'" stroke-width="1.4"/>'});
 const ax=(q,l)=>{const a=p(0,0,0),b=p(...q);s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+INK+'"/>'+tx(b[0]+4,b[1]+4,l,{fs:10})};ax([3.4,0,0],'x in cm');ax([0,3.2,0],'y in cm');ax([0,0,7.5],'z in cm');
 const A=p(0,2,0),B=p(2,0,6);s+=ARW(A[0],A[1],B[0],B[1],INK,2.2)+'<circle cx="'+A[0]+'" cy="'+A[1]+'" r="3" fill="'+INK+'"/><circle cx="'+B[0]+'" cy="'+B[1]+'" r="3" fill="'+INK+'"/>'+tx(A[0]+4,A[1]+14,'A',{it:1,fs:12})+tx(B[0]-12,B[1]-4,'B',{it:1,fs:12})+tx(O[0]-12,O[1]+4,'O',{fs:10});
 [[1,0,0],[0,1,0],[0,0,1]].forEach(q=>{const c=p(...q);s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="1.8" fill="'+INK+'"/>'});return box(300,240,s,'Drehzylinder mit Vektor AB')}
T1.push({nr:3,title:'Vektoren im Drehzylinder',items:[{id:'A3',type:'input',gk:'AG 3.2*',
 q:'Gegeben ist ein 6 cm hoher Drehzylinder. Der Durchmesser der Grundfläche dieses Drehzylinders beträgt 4 cm, der Mittelpunkt dieser Grundfläche liegt im Koordinatenursprung. Die Grundfläche liegt in der xy-Ebene.<br>Die nachstehende Abbildung zeigt diesen Drehzylinder und den Vektor '+vec('AB')+'. A liegt auf der y-Achse, B liegt auf der Deckfläche genau über der x-Achse.'+fig3()+'<b>Aufgabenstellung:</b><br>Tragen Sie die fehlenden Zahlen in die dafür vorgesehenen Kästchen ein.',
 fields:[IN(vec('AB')+' = ( ','',60,'x-Komponente'),IN('|','',60,'y-Komponente'),IN('|','',60,'z-Komponente',{suf:' )'})],
 grade:a=>{const v=(a.v||[]).map(num);if(v.some(isNaN))return no('Bitte alle drei Komponenten eintragen.');if(v[0]===2&&v[1]===-2&&v[2]===6)return ok('Richtig: (2 | –2 | 6).');if(v[0]===-2&&v[1]===2&&v[2]===-6)return no('Das ist '+vec('BA')+'. Spitze minus Schaft: B – A.');if(v[2]===6)return no('Die Höhe stimmt. Prüfen Sie x und y: Der Radius ist 2 cm.');return no('Noch nicht. A = (0 | 2 | 0), B = (2 | 0 | 6).')},
 hints:['Radius 2 cm: A = (0 | 2 | 0).','B liegt 6 cm hoch über (2 | 0 | 0).'],sol:vec('AB')+' = (2 | –2 | 6)',
 expl:'Radius 2: A = (0 | 2 | 0) auf der y-Achse, B = (2 | 0 | 6) auf der Deckfläche über der x-Achse. B – A = (2 | –2 | 6).'}]});

/* 4 */
T1.push({nr:4,title:'Koordinaten zweier Punkte',items:[{id:'A4',type:'input',gk:'AG 3.2*',
 q:'Gegeben sind die zwei Punkte A = (x | 3) und B = (–2 | y) mit x, y ∈ ℝ sowie der Vektor '+vec('AB')+' = '+cv(5,6)+'.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie x und y.',
 fields:[IN('<span class="b6">x =</span>','',80,'x'),IN('<span class="b6">y =</span>','',80,'y')],
 grade:a=>{const v=(a.v||[]).map(num);if(v.some(isNaN))return no('Bitte x und y eintragen.');if(v[0]===-7&&v[1]===9)return ok('Richtig: x = –7, y = 9.');if(v[0]===3&&v[1]===-3)return no('Andersherum: '+vec('AB')+' = B – A.');return no((v[0]===-7?'x stimmt. ':v[1]===9?'y stimmt. ':'')+'B – A = (–2 – x | y – 3) = (5 | 6).')},
 hints:[vec('AB')+' = B – A = (–2 – x | y – 3).'],sol:'x = –7, y = 9',expl:'–2 – x = 5 ergibt x = –7. y – 3 = 6 ergibt y = 9.'}]});

/* 5 */
T1.push({nr:5,title:'Geradengleichungen',items:[{id:'A5',type:'lueck',gk:'AG 3.4*',pm:'[0 / 1 P.]',
 q:'Gegeben sind die zwei Geraden g und h in ℝ<sup>3</sup>.<div class="formula">g: X = '+cv(2,5,1)+' + t · '+cv(6,0,'–4')+' mit t ∈ ℝ</div><div class="formula">h: X = B + u · '+vec('h')+' mit u ∈ ℝ</div><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für {1} und {2} sind g und h ident.',g1:['B = '+cv(8,6,'–3'),'B = '+cv(3,0,'–2'),'B = '+cv('–10',5,9)],g2:[vec('h')+' = '+cv('–9',0,6),vec('h')+' = '+cv(3,1,'–2'),vec('h')+' = '+cv(4,0,6)],ans:[2,0],both:true,
 hints:['B muss auf g liegen.',''+vec('h')+' muss ein Vielfaches von (6 | 0 | –4) sein.'],sol:'① B = (–10 | 5 | 9) &nbsp; ② '+vec('h')+' = (–9 | 0 | 6)',
 expl:'B = (2 | 5 | 1) + t · (6 | 0 | –4) mit t = –2 ergibt (–10 | 5 | 9). (–9 | 0 | 6) = –1,5 · (6 | 0 | –4) ist parallel. Die anderen Punkte haben nicht y = 5, die anderen Vektoren sind keine Vielfachen.'}]});

/* 6 Hochstein */
function fig6(){return box(320,150,'<path d="M20 130 L290 130 L290 30 Z" fill="rgba(31,79,191,.06)" stroke="'+INK+'" stroke-width="1.8"/><path d="M276 130 v-14 h14" fill="none" stroke="'+INK+'"/>'+tx(12,134,'T',{it:1,fs:13,a:'end'})+tx(296,134,'F',{it:1,fs:13})+tx(296,30,'H',{it:1,fs:13})+tx(140,72,'4 000 m',{fs:11}),'Skipiste als Strecke TH')}
T1.push({nr:6,title:'Hochstein',items:[{id:'A6',type:'input',gk:'AG 4.1',
 q:'Die Skipiste am Hochstein in Lienz führt von der Talstation T des Hochsteinlifts (Meereshöhe 673 m) bis zur Hochsteinhütte H (Meereshöhe 2 023 m).<br>Die 4 000 m lange, geradlinige Skipiste ist in der nachstehenden (nicht maßstabgetreuen) Abbildung modellhaft als Strecke dargestellt.'+fig6()+'<b>Aufgabenstellung:</b><br>Berechnen Sie denjenigen Steigungswinkel der Skipiste, der sich aus diesem Modell ergibt.',
 fields:[IN('<span class="b6">α ≈</span>','°',90,'Steigungswinkel')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-19.72)<=0.06)return ok('Richtig: α ≈ 19,7°.');if(Math.abs(v-19.65)<0.1||Math.abs(v-18.65)<0.1)return no('Die 4 000 m sind die Länge der Piste, also die Hypotenuse. Verwenden Sie den Sinus.');return no('Noch nicht. Höhenunterschied 1 350 m, Pistenlänge 4 000 m.')},
 hints:['Höhenunterschied: 2 023 – 673 = 1 350 m.','Die 4 000 m sind die Hypotenuse.'],sol:'α = arcsin(1 350 / 4 000) ≈ 19,7°',expl:'Die Piste ist die Hypotenuse, der Höhenunterschied FH = 1 350 m die Gegenkathete. sin(α) = 1 350 / 4 000 ergibt α ≈ 19,72°.'}]});

/* 7 Windkraft */
T1.push({nr:7,title:'Leistung von Windkraftanlagen',items:[{id:'A7',type:'mc',gk:'FA 1.8*',
 q:'Die Leistung P von Windkraftanlagen hängt von der Dichte ϱ der Luft, vom Radius r der Rotorblätter und von der Windgeschwindigkeit v ab. Es gilt:<div class="formula">P = '+fr('ϱ',2)+' · r<sup>2</sup> · π · v<sup>3</sup> mit ϱ, r, v ∈ ℝ<sup>+</sup></div><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Bei einer Zunahme der Windgeschwindigkeit von 6 m/s auf 18 m/s wird die Leistung bei gleichem Radius und gleicher Dichte 27-mal so hoch.','Bei einer Zunahme der Dichte nimmt die Leistung bei gleichem Radius und gleicher Windgeschwindigkeit ab.','Bei doppeltem Radius und doppelter Windgeschwindigkeit ist die Leistung bei gleicher Dichte 6-mal so hoch.','Bei einer um 25 % geringeren Dichte und doppelt so hoher Windgeschwindigkeit ist die Leistung bei gleichem Radius 6-mal so hoch.','Bei halb so hoher Windgeschwindigkeit und 3-fachem Radius ist die Leistung bei gleicher Dichte gleich hoch.'],right:[0,3],
 hints:['Faktor bei v: hoch 3. Faktor bei r: hoch 2.'],sol:'27-mal so hoch bei 18 statt 6 m/s; 6-mal so hoch bei 0,75-facher Dichte und doppeltem v',
 expl:'v dreifach: 3³ = 27. ϱ · 0,75 und v doppelt: 0,75 · 8 = 6. Doppelter Radius und doppeltes v: 4 · 8 = 32. Halbes v und dreifacher Radius: 9 · '+fr(1,8)+' = '+fr(9,8)+'. Mehr Dichte bedeutet mehr Leistung.'}]});

/* 8 */
T1.push({nr:8,title:'Eigenschaften von Funktionen',items:[{id:'A8',type:'zuord',gk:'FA 1.9*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind eine Zahl a &gt; 1 und vier Funktionsgleichungen.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Funktionsgleichungen jeweils die für alle x, h ∈ ℝ geltende Gleichung aus A bis F zu.',
 rows:[['f(x) = x + a','B'],['f(x) = a<sup>x</sup>','F'],['f(x) = a · x','E'],['f(x) = a','A']],
 opts:[['A','f(x + h) = f(x)'],['B','f(x + h) = f(x) + h'],['C','f(x + h) = f(x) · h'],['D','f(x + h) = f(x) + a'],['E','f(x + h) = f(x) + a · h'],['F','f(x + h) = f(x) · a<sup>h</sup>']],
 hints:['Setzen Sie x + h ein und vergleichen Sie mit f(x).'],sol:'x + a → B &nbsp; a<sup>x</sup> → F &nbsp; a · x → E &nbsp; a → A',
 expl:'(x + h) + a = f(x) + h. a<sup>x + h</sup> = a<sup>x</sup> · a<sup>h</sup>. a · (x + h) = f(x) + a · h. Die konstante Funktion ändert sich nicht.'}]});

/* 9 Graph von g zeichnen */
const f9=x=>0.5*x-1;
function fig9(pts,showOK){const pl=P({W:340,H:300,x0:-7.6,x1:7.6,y0:-5.6,y1:5.6,l:10,r:10,t:10,b:10});let s=grid(pl,-7,7,-5,5)+pl.axes([-6,-4,-2,2,4,6],[-4,-2,2,4],'x','f(x), g(x)',true);
 s+='<path d="'+pl.path(f9,-7.4,7.4)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(6),pl.sy(f9(6))-6,'f',{it:1,fs:12});
 if(showOK)s+='<path d="'+pl.path(x=>1.5*x-1,-3,4.2)+'" fill="none" stroke="'+OKC+'" stroke-width="2.4" stroke-dasharray="6 4"/>'+tx(pl.sx(4.2)+4,pl.sy(5.3)+4,'g',{it:1,fs:12,c:OKC});
 (pts||[]).forEach(p=>s+='<circle cx="'+pl.sx(p[0])+'" cy="'+pl.sy(p[1])+'" r="5" fill="'+PEN+'"/>');
 if(pts&&pts.length===2&&pts[0][0]!==pts[1][0]){const k=(pts[1][1]-pts[0][1])/(pts[1][0]-pts[0][0]),d=pts[0][1]-k*pts[0][0],a=-7.4,b=7.4;s+='<clipPath id="c9"><rect x="'+pl.sx(-7.6)+'" y="'+pl.sy(5.6)+'" width="'+(pl.sx(7.6)-pl.sx(-7.6))+'" height="'+(pl.sy(-5.6)-pl.sy(5.6))+'"/></clipPath><line clip-path="url(#c9)" x1="'+pl.sx(a)+'" y1="'+pl.sy(k*a+d)+'" x2="'+pl.sx(b)+'" y2="'+pl.sy(k*b+d)+'" stroke="'+PEN+'" stroke-width="2.6"/>'}
 return {s:box(340,300,s,'Graph von f, Graph von g einzeichnen'),pl}}
T1.push({nr:9,title:'Eigenschaften linearer Funktionen',items:[{id:'A9',gk:'FA 2.4*',
 q:'Im nachstehenden Koordinatensystem ist der Graph der linearen Funktion f dargestellt.<br>Für eine lineare Funktion g soll folgender Zusammenhang mit f gelten:<div class="formula">g(x + 1) – g(x) &gt; 2 · [f(x + 1) – f(x)] für alle x ∈ ℝ</div><b>Aufgabenstellung:</b><br>Zeichnen Sie im obigen Koordinatensystem den Graphen einer solchen Funktion g ein. <span style="opacity:.7">(Zwei Gitterpunkte antippen.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig9(a.p);el.innerHTML=F.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Gerade löschen</button></div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='crosshair';svg.onpointerdown=e=>{const p=svgPt(svg,e),x=Math.round(-7.6+(p[0]-10)/(320/15.2)),y=Math.round(5.6-(p[1]-10)/(280/11.2));if(Math.abs(x)>7||Math.abs(y)>5)return;let q=(a.p||[]).slice();if(q.length>=2)q=[];q.push([x,y]);a.p=q;ch();draw()}}
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.p=null;ch();draw()}};draw()},
 grade:a=>{const p=a.p||[];if(p.length<2)return no('Tippen Sie zwei Gitterpunkte an.');if(p[0][0]===p[1][0])return no('Eine senkrechte Linie ist kein Funktionsgraph.');const k=(p[1][1]-p[0][1])/(p[1][0]-p[0][0]);if(k>1+1e-9)return ok('Richtig: Steigung '+fmt(k)+' ist größer als 1.');if(Math.abs(k-1)<1e-9)return no('Steigung genau 1 reicht nicht, es muss größer sein.');return no('Die Steigung ist '+fmt(k)+'. f hat Steigung 0,5, g braucht mehr als 2 · 0,5 = 1.')},
 hints:['f(x + 1) – f(x) ist die Steigung von f.','f steigt pro Schritt um 0,5.'],sol:'Jede Gerade mit Steigung größer als 1, zum Beispiel g(x) = 1,5x – 1.',
 solFig(d){d.innerHTML=fig9(null,true).s},
 expl:'Bei linearen Funktionen ist f(x + 1) – f(x) die Steigung. f hat die Steigung 0,5, also muss g eine Steigung größer als 1 haben. Der Achsenabschnitt ist egal.'}]});

/* 10 */
const g10=['genau 3 verschiedene Nullstellen und 0 Extremstellen','genau 2 verschiedene Nullstellen und genau 1 Extremstelle','genau 1 Nullstelle und genau 2 Extremstellen'];
T1.push({nr:10,title:'Nullstellen und Extremstellen von Polynomfunktionen',items:[{id:'A10',type:'lueck',gk:'FA 4.4*',pm:'[0 / ½ / 1 P.]',
 q:'Die mögliche Anzahl der Nullstellen und die mögliche Anzahl der Extremstellen einer reellen Polynomfunktion hängen vom Grad dieser Polynomfunktion ab.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Eine Polynomfunktion 3. Grades kann {1} haben, eine Polynomfunktion 4. Grades kann {2} haben.',g1:g10,g2:g10,ans:[2,1],
 hints:['Grad 3: f′ ist quadratisch, also 0 oder 2 Extremstellen.','Grad 4: f′ hat Grad 3, also 1 oder 3 Extremstellen.'],sol:'① genau 1 Nullstelle und genau 2 Extremstellen &nbsp; ② genau 2 verschiedene Nullstellen und genau 1 Extremstelle',
 expl:'Grad 3 hat 0 oder 2 Extremstellen, mit zwei Extremstellen kann es trotzdem nur eine Nullstelle geben. Grad 4 hat 1 oder 3 Extremstellen, mit genau einer zum Beispiel x<sup>4</sup> – 1: zwei Nullstellen. 0 Extremstellen sind bei Grad 4 unmöglich, und genau eine Extremstelle bei Grad 3 auch.'}]});

/* 11 */
T1.push({nr:11,title:'Anzahl an Brutpaaren',items:[{id:'A11',type:'input',gk:'FA 5.5',
 q:'In einem Naturschutzgebiet wird eine bestimmte Vogelart beobachtet. Im Verlauf von 15 Jahren hat sich die Anzahl an Brutpaaren dieser Vogelart von ursprünglich 3 auf 24 erhöht.<br>Es wird angenommen, dass die Anzahl an Brutpaaren mit den Jahren exponentiell zunimmt.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie die Anzahl der Jahre, in denen sich die Anzahl an Brutpaaren verdoppelt.',
 fields:[IN('<span class="b6">Verdoppelungszeit:</span>','Jahre',80,'Jahre')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-5)<0.01)return ok('Richtig: alle 5 Jahre.');if(Math.abs(v-15/7)<0.05||Math.abs(v-1.875)<0.01)return no('Exponentiell: 3 → 24 ist das 8-Fache, also drei Verdopplungen.');return no('Noch nicht. 24 : 3 = 8 = 2³.')},
 hints:['24 : 3 = 8.','8 = 2 · 2 · 2.'],sol:'5 Jahre',expl:'Das Achtfache in 15 Jahren sind drei Verdopplungen. 15 : 3 = 5.'}]});

/* 12 */
function fig12(){const pl=P({W:420,H:220,x0:-6.4*Math.PI,x1:6.4*Math.PI,y0:-2.6,y1:3,l:10,r:10,t:12,b:22});let s='<line x1="'+pl.sx(-6.4*Math.PI)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(6.4*Math.PI)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-2.6)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(3)+'" stroke="'+INK+'"/>';
 [[-5,'–5π'],[-3,'–3π'],[-1,'–π'],[1,'π'],[3,'3π'],[5,'5π']].forEach(([k,l])=>s+='<line x1="'+pl.sx(k*Math.PI)+'" y1="'+(pl.sy(0)-3)+'" x2="'+pl.sx(k*Math.PI)+'" y2="'+(pl.sy(0)+3)+'" stroke="'+INK+'"/>'+tx(pl.sx(k*Math.PI),pl.sy(0)+14,l,{a:'middle',fs:10}));
 [-2,-1,1,2].forEach(y=>s+=tx(pl.sx(0)-4,pl.sy(y)+4,String(y).replace('-','–'),{a:'end',fs:10}));
 s+='<path d="'+pl.path(x=>-2*Math.sin(x/2),-6.2*Math.PI,6.2*Math.PI,400)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(5.9*Math.PI),pl.sy(1.6),'f',{it:1,fs:12});return box(420,220,s,'Graph der Winkelfunktion f')}
T1.push({nr:12,title:'Parameter einer Winkelfunktion',items:[{id:'A12',type:'lueck',gk:'FA 6.3*',pm:'[0 / ½ / 1 P.]',
 q:'Nachstehend ist der Graph der Funktion f: ℝ → ℝ mit f(x) = a · sin(b · x) und a ∈ ℝ, b ∈ ℝ<sup>+</sup> abgebildet.'+fig12()+'<b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für den Parameter a gilt {1}; für den Parameter b gilt {2}.',g1:['a &lt; 0','a ∈ [0; 1]','a &gt; 1'],g2:['b &lt; 1','b = 1','b &gt; 1'],ans:[0,0],
 hints:['Der Graph fällt bei x = 0.','Eine Periode ist länger als 2π.'],sol:'① a &lt; 0 &nbsp; ② b &lt; 1',
 expl:'sin(b · x) steigt bei 0. Hier fällt der Graph, also ist a negativ. Eine volle Periode reicht von 0 bis 4π und ist länger als 2π, also b = '+fr(1,2)+' &lt; 1.'}]});

/* 13 */
T1.push({nr:13,title:'Kontostand',items:[{id:'A13',type:'input',gk:'AN 1.1',
 q:'Der Kontostand eines bestimmten Kontos beträgt € 187,50.<br>Von diesem Konto wird eine Rechnung in der Höhe von € 37,50 bezahlt.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie, um wie viel Prozent sich der Kontostand dieses Kontos durch Bezahlung der Rechnung vermindert.',
 fields:[IN('<span class="b6">Verminderung um</span>','%',80,'Prozent')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(Math.abs(v)-0.2)<1e-6)return ok('Richtig: um 20 %.');if(Math.abs(Math.abs(v)-0.25)<1e-6)return no('Bezugswert ist der alte Kontostand 187,50 €, nicht der neue.');if(Math.abs(v-0.8)<1e-6)return no('80 % bleiben übrig. Gefragt ist, um wie viel er sinkt.');return no('Noch nicht. 37,50 : 187,50.')},
 hints:['Relative Änderung: Änderung : alter Wert.'],sol:'um 20 %',expl:'37,50 : 187,50 = 0,2. Der Kontostand sinkt um 20 %.'}]});

/* 14 */
const f14=x=>1+4*x-x*x;
function fig14(q,showOK){const pl=P({W:320,H:260,x0:-0.2,x1:3.2,y0:-0.3,y1:5.8,l:24,r:10,t:10,b:20});let s=grid(pl,0,3,0,5,0.5).replace(/(<line[^>]*y1="[^"]*" x2="[^"]*" y2="[^"]*")/g,'$1')+pl.axes([0.5,1,1.5,2,2.5,3],[1,2,3,4,5],'x','f(x)',true);
 s+='<path d="'+pl.path(f14,0,3)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><circle cx="'+pl.sx(0)+'" cy="'+pl.sy(1)+'" r="3.5" fill="'+INK+'"/>'+tx(pl.sx(0)+6,pl.sy(1)+12,'P',{it:1,fs:12})+tx(pl.sx(0.7),pl.sy(f14(0.7))-6,'f',{it:1,fs:12});
 if(showOK)s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(1)+'" x2="'+pl.sx(2)+'" y2="'+pl.sy(5)+'" stroke="'+OKC+'" stroke-dasharray="5 4"/><circle cx="'+pl.sx(2)+'" cy="'+pl.sy(5)+'" r="5" fill="'+OKC+'"/>'+tx(pl.sx(2)+6,pl.sy(5)-6,'Q',{it:1,fs:12,c:OKC});
 if(q!=null)s+='<circle cx="'+pl.sx(q)+'" cy="'+pl.sy(f14(q))+'" r="6" fill="'+PEN+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(1)+'" x2="'+pl.sx(q)+'" y2="'+pl.sy(f14(q))+'" stroke="'+PEN+'" stroke-dasharray="4 4"/>';return {s:box(320,260,s,'Graph von f mit Punkt P'),pl}}
T1.push({nr:14,title:'Differenzenquotient',items:[{id:'A14',gk:'AN 1.3*',
 q:'In der unten stehenden Abbildung sind der Graph der Funktion f und der Punkt P = (0 | 1) dargestellt. Für den Punkt Q = (x<sub>1</sub> | y<sub>1</sub>) auf dem Graphen von f gilt:<br>Der Differenzenquotient von f im Intervall [0; x<sub>1</sub>] hat den Wert 2.<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie auf dem Graphen von f den Punkt Q ein. <span style="opacity:.7">(Auf den Graphen tippen.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig14(a.q);el.innerHTML=F.s;const svg=el.querySelector('svg');if(!lock){svg.style.cursor='crosshair';svg.onpointerdown=e=>{const p=svgPt(svg,e),x=-0.2+(p[0]-24)/(286/3.4);if(x<0.05||x>3)return;a.q=Math.round(x*20)/20;ch();draw()}}};draw()},
 grade:a=>{if(a.q==null)return no('Noch kein Punkt gesetzt.');if(Math.abs(a.q-2)<=0.1)return ok('Richtig: Q = (2 | 5), Steigung der Sekante 2.');const m=(f14(a.q)-1)/a.q;return no('Die Sekante von P zu Ihrem Punkt hat die Steigung '+fmt(Math.round(m*100)/100)+'. Gesucht ist Steigung 2.')},
 hints:['Differenzenquotient: (f(x<sub>1</sub>) – 1) : x<sub>1</sub> = 2.','Von P aus: pro Einheit nach rechts 2 nach oben.'],sol:'Q = (2 | 5)',
 solFig(d){d.innerHTML=fig14(null,true).s},
 expl:'Der Differenzenquotient ist die Steigung der Sekante PQ. Eine Gerade durch P mit Steigung 2 trifft den Graphen bei x = 2: (5 – 1) : 2 = 2.'}]});

/* 15 */
T1.push({nr:15,title:'Differenzieren',items:[{id:'A15',type:'input',gk:'AN 2.1',
 q:'Gegeben sind die Polynomfunktionen f, g und h.<br>Es gilt für alle x ∈ ℝ: h(x) = f(x) + 2 · g(x)<br>f(2) = 1, f′(2) = 3<br>g(2) = 1, g′(2) = –2<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie h′(2).',
 fields:[IN('<span class="b6">h′(2) =</span>','',80,'h′(2)')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===-1)return ok('Richtig: h′(2) = –1.');if(v===3)return no('Das ist h(2). Gefragt ist die Ableitung.');if(v===1)return no('Der Faktor 2 gehört auch zu g′.');return no('Noch nicht. h′ = f′ + 2 · g′.')},
 hints:['Summen- und Faktorregel: h′(x) = f′(x) + 2 · g′(x).'],sol:'h′(2) = –1',expl:'h′(2) = f′(2) + 2 · g′(2) = 3 + 2 · (–2) = –1. Die Werte f(2) und g(2) braucht man nicht.'}]});

/* 16 f, f′, F zuordnen */
const F16=x=>0.125*x**4-0.75*x*x+0.6,f16=x=>0.5*x**3-1.5*x,d16=x=>1.5*x*x-1.5;
const ST16=[['F',F16,''],['f',f16,'7 5'],['d',d16,'10 4 2 4']];
const BX16=[[-2.35,2.2],[2.25,1.6],[0.9,-1.9]];
function fig16(sel,showOK){const pl=P({W:340,H:280,x0:-2.6,x1:2.6,y0:-2.6,y1:3,l:10,r:10,t:10,b:10});let s='<clipPath id="c16"><rect x="10" y="10" width="320" height="260"/></clipPath><line x1="10" y1="'+pl.sy(0)+'" x2="330" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="10" x2="'+pl.sx(0)+'" y2="270" stroke="'+INK+'"/>'+tx(pl.sx(0)-10,pl.sy(0)+13,'O',{fs:10})+tx(326,pl.sy(0)-4,'x',{it:1,fs:11,a:'end'});
 ST16.forEach((g,i)=>s+='<path clip-path="url(#c16)" d="'+pl.path(g[1],-2.6,2.6,200)+'" fill="none" stroke="'+INK+'" stroke-width="2"'+(g[2]?' stroke-dasharray="'+g[2]+'"':'')+'/>');
 const L={F:'F',f:'f',d:'f′'};BX16.forEach((b,i)=>{const v=showOK?L[ST16[i][0]]:(sel&&sel[i]?L[sel[i]]:'');s+='<rect data-b="'+i+'" x="'+(pl.sx(b[0])-14)+'" y="'+(pl.sy(b[1])-14)+'" width="28" height="28" fill="#fff" stroke="'+(showOK?OKC:PEN)+'" stroke-width="1.6" style="cursor:pointer"/>'+tx(pl.sx(b[0]),pl.sy(b[1])+5,v,{a:'middle',fs:14,it:1,c:showOK?OKC:PEN})});
 [[-1.9,F16,BX16[0]],[1.95,f16,BX16[1]],[0.75,d16,BX16[2]]].forEach(([x,g,b])=>s+='<line x1="'+pl.sx(x)+'" y1="'+pl.sy(g(x))+'" x2="'+pl.sx(b[0])+'" y2="'+pl.sy(b[1])+'" stroke="'+INK+'" stroke-width=".8"/>');return box(340,280,s,'Drei Graphen mit Kästchen')}
T1.push({nr:16,title:'Ableitungsfunktion und Stammfunktion',items:[{id:'A16',gk:'AN 3.2*',
 q:'Die nachstehende Abbildung zeigt den Graphen der differenzierbaren Funktion f: ℝ → ℝ, den Graphen ihrer Ableitungsfunktion f′ und den Graphen einer Stammfunktion F von f.<br><br><b>Aufgabenstellung:</b><br>Tragen Sie in der obigen Abbildung f, f′ und F in die dafür vorgesehenen Kästchen ein. <span style="opacity:.7">(Kästchen antippen, um die Beschriftung zu wechseln.)</span>',
 widget(el,a,ch,lock){const draw=()=>{el.innerHTML=fig16(a.s);if(lock)return;el.querySelectorAll('[data-b]').forEach(r=>r.onclick=()=>{const i=+r.dataset.b,o=['F','f','d',null];const s=(a.s||[null,null,null]).slice();s[i]=o[(o.indexOf(s[i])+1)%4];a.s=s;ch();draw()})};draw()},
 grade:a=>{const s=a.s||[];if(s.filter(Boolean).length<3)return no('Bitte alle drei Kästchen beschriften.');if(s[0]==='F'&&s[1]==='f'&&s[2]==='d')return ok('Richtig.');return no('Noch nicht. Wo ein Graph eine waagrechte Tangente hat, muss seine Ableitung eine Nullstelle haben.')},
 hints:['Extremstellen von F sind Nullstellen von f.','Extremstellen von f sind Nullstellen von f′.'],sol:'strichpunktiert: f′ &nbsp; strichliert: f &nbsp; durchgezogen: F',
 solFig(d){d.innerHTML=fig16(null,true)},
 expl:'Der durchgezogene Graph hat Extremstellen bei –√3, 0 und √3. Genau dort hat der strichlierte Graph Nullstellen, er ist also seine Ableitung f. Die Extremstellen des strichlierten Graphen bei ±1 sind die Nullstellen des strichpunktierten, das ist f′. NEW: Jede Stelle rutscht beim Ableiten einen Platz weiter.'}]});

/* 17 */
const d17=x=>0.12*x*x*(x+3.9)*(x-3);
function fig17(){const pl=P({W:340,H:280,x0:-4.5,x1:4.5,y0:-5.6,y1:3.6,l:10,r:10,t:10,b:10});let s=grid(pl,-4,4,-5,3)+pl.axes([-4,-3,-2,-1,1,2,3,4],[-5,-4,-3,-2,-1,1,2,3],'x','f′(x)',true);
 s+='<clipPath id="c17"><rect x="10" y="10" width="320" height="260"/></clipPath><path clip-path="url(#c17)" d="'+pl.path(d17,-4.4,3.6,300)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(3.3),pl.sy(2.4),'f′',{it:1,fs:12});return box(340,280,s,'Graph der Ableitungsfunktion')}
T1.push({nr:17,title:'Ableitungsfunktion',items:[{id:'A17',type:'mc',gk:'AN 3.3*',
 q:'Die nachstehende Abbildung zeigt den Graphen der Ableitungsfunktion f′ einer Polynomfunktion f.'+fig17()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Die Funktion f hat im Intervall [–4; 3] mindestens 3 lokale Extremstellen.','Die Funktion f ist im Intervall (–4; 0) streng monoton fallend.','Die Funktion f hat mindestens 3 Wendestellen.','Die Funktion f hat im Intervall [–4; 3] mindestens 3 Nullstellen.','Die Funktion f hat an der Stelle x = 0 eine lokale Maximumstelle.'],right:[1,2],
 hints:['f′ &lt; 0: f fällt. Vorzeichenwechsel von f′: Extremstelle.','Extremstellen von f′ sind Wendestellen von f.'],sol:'f ist auf (–4; 0) streng monoton fallend; f hat mindestens 3 Wendestellen.',
 expl:'Auf (–4; 0) ist f′ negativ (bei 0 nur berührend), also fällt f dort streng. f′ hat drei Extremstellen, das sind die Wendestellen von f. Bei x = 0 wechselt f′ das Vorzeichen nicht: keine Extremstelle. Über Nullstellen von f sagt f′ nichts.'}]});

/* 18 */
function fig18(ys,showOK){const pl=P({W:340,H:300,x0:-4.6,x1:4.6,y0:-4.6,y1:4.6,l:10,r:10,t:10,b:10});let s=grid(pl,-4,4,-4,4,1)+pl.axes([-4,-3,-2,-1,1,2,3,4],[-4,-3,-2,-1,1,2,3,4],'x','f(x)',true);
 s+='<polyline points="'+[[-4,-1],[-1,-1],[0,0]].map(p=>pl.sx(p[0])+','+pl.sy(p[1])).join(' ')+'" fill="none" stroke="'+INK+'" stroke-width="2.4"/>'+tx(pl.sx(-3.2),pl.sy(-1.5),'f',{it:1,fs:12});
 const Y=showOK?[0,3,3,0,0]:ys;if(Y){const xs=[0,1,2,3,4];if(showOK)s+='<path d="M'+pl.sx(0)+' '+pl.sy(0)+' L'+xs.map((x,i)=>pl.sx(x)+' '+pl.sy(Y[i])).join(' L')+' L'+pl.sx(4)+' '+pl.sy(0)+' Z" fill="rgba(46,139,87,.15)"/>';
  s+='<polyline points="'+xs.map((x,i)=>pl.sx(x)+','+pl.sy(Y[i])).join(' ')+'" fill="none" stroke="'+(showOK?OKC:PEN)+'" stroke-width="2.6"/>'+xs.map((x,i)=>'<circle cx="'+pl.sx(x)+'" cy="'+pl.sy(Y[i])+'" r="4.5" fill="'+(showOK?OKC:PEN)+'"/>').join('')}
 return box(340,300,s,'Graph von f auf [–4; 0], Rest ergänzen')}
const I18=y=>[0,1,2,3].reduce((s,i)=>s+(y[i]+y[i+1])/2,0);
T1.push({nr:18,title:'Zeichnen eines Funktionsgraphen',items:[{id:'A18',gk:'AN 4.3*',
 q:'Die abschnittsweise lineare Funktion f ist auf dem Intervall [–4; 4] definiert.<br>Im unten stehenden Koordinatensystem ist im Intervall [–4; 0] der Graph von f eingezeichnet.<br>Es gilt: ∫<sub>–4</sub><sup>4</sup> f(x) dx = 2,5<br><br><b>Aufgabenstellung:</b><br>Vervollständigen Sie im Intervall [0; 4] einen möglichen Graphen von f. <span style="opacity:.7">(Über x = 1, 2, 3, 4 die Höhe antippen; der Graph startet bei (0 | 0).)</span>',
 widget(el,a,ch,lock){const draw=()=>{el.innerHTML=fig18(a.y||[0,0,0,0,0])+(lock?'':'<div class="wbtns"><button type="button" data-r>Zurücksetzen</button></div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='pointer';svg.onpointerdown=e=>{const p=svgPt(svg,e),x=Math.round(-4.6+(p[0]-10)/(320/9.2)),y=Math.round((4.6-(p[1]-10)/(280/9.2))*2)/2;if(x<1||x>4||Math.abs(y)>4)return;const Y=(a.y||[0,0,0,0,0]).slice();Y[x]=y;a.y=Y;ch();draw()}}
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.y=null;ch();draw()}};draw()},
 grade:a=>{const y=a.y;if(!y||!y.some(Boolean))return no('Noch kein Graph auf [0; 4].');const I=I18(y);if(Math.abs(I-6)<1e-9)return ok('Richtig: Die Fläche auf [0; 4] ist 6.');if(Math.abs(I-2.5)<1e-9)return no('2,5 ist das Integral über [–4; 4]. Auf [–4; 0] kommt –3,5 dazu.');return no('Ihre Fläche auf [0; 4] ist '+fmt(I)+'. Sie muss 2,5 – (–3,5) = 6 sein.')},
 hints:['Auf [–4; 0] liegt die Fläche unter der Achse: –3 – 0,5 = –3,5.','Auf [0; 4] muss das Integral 2,5 + 3,5 = 6 sein.'],sol:'Jeder abschnittsweise lineare Graph mit ∫<sub>0</sub><sup>4</sup> f(x) dx = 6, zum Beispiel Trapez über (1 | 3) und (2 | 3).',
 solFig(d){d.innerHTML=fig18(null,true)},
 expl:'Auf [–4; 0] ist f(x) ≤ 0: Rechteck 3 · (–1) und Dreieck 0,5 · 1 · (–1), zusammen –3,5. Damit das gesamte Integral 2,5 ist, muss es auf [0; 4] genau 6 sein, etwa ein Trapez mit Höhe 3 von x = 1 bis x = 2: 0,5 · 1 · 3 + 3 + 0,5 · 1 · 3 = 6.'}]});

/* 19 */
T1.push({nr:19,title:'Produktbeurteilung',items:[{id:'A19',type:'input',gk:'WS 1.1',
 q:'Im Zuge der Einführung eines neuen Produkts wurden in Wien und Linz Personen im Alter von 20 bis 60 Jahren über ihre Meinung zu diesem Produkt befragt.<br>Die Aufteilung der befragten Personen in Bezug auf Alter und Ort ist in Tabelle 1 angegeben.<table class="tbl"><tr><th></th><th>20- bis unter 40-Jährige</th><th>40- bis 60-Jährige</th></tr><tr><th>Wien</th><td>26 %</td><td>25 %</td></tr><tr><th>Linz</th><td>27 %</td><td>22 %</td></tr></table>Tabelle 1<br><br>Die Anteile derjenigen Personen, die das Produkt mit „Sehr gut“ beurteilt haben, sind in Tabelle 2 angegeben. Beispiel: Der Wert 15 % in der Tabelle 2 bedeutet, dass 15 % aller befragten 20- bis unter 40-Jährigen aus Wien das Produkt mit „Sehr gut“ beurteilt haben.<table class="tbl"><tr><th></th><th>20- bis unter 40-Jährige</th><th>40- bis 60-Jährige</th></tr><tr><th>Wien</th><td>15 %</td><td>12 %</td></tr><tr><th>Linz</th><td>18 %</td><td>32 %</td></tr></table>Tabelle 2<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie, wie viel Prozent aller befragten Personen das Produkt mit „Sehr gut“ beurteilt haben.',
 fields:[IN('','%',80,'Prozent')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-0.188)<=0.0006)return ok('Richtig: 18,8 %.');if(Math.abs(v-0.1925)<0.001)return no('Einfacher Mittelwert der vier Anteile reicht nicht. Gewichten Sie mit Tabelle 1.');return no('Noch nicht. Jede Gruppe: Anteil an allen mal Anteil „Sehr gut“.')},
 hints:['Wien, jünger: 0,26 · 0,15.','Alle vier Produkte addieren.'],sol:'18,8 %',expl:'0,26 · 0,15 + 0,27 · 0,18 + 0,25 · 0,12 + 0,22 · 0,32 = 0,039 + 0,0486 + 0,03 + 0,0704 = 0,188.'}]});

/* 20 */
T1.push({nr:20,title:'Statistische Kennzahlen',items:[{id:'A20',type:'zuord',gk:'WS 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben ist eine geordnete Datenliste mit 11 Werten mit a, b ∈ ℝ<sup>+</sup> und b &gt; a + 3.<table class="tbl"><tr><td>a</td><td>a</td><td>a + 3</td><td>a + 3</td><td>a + 3</td><td>b</td><td>b</td><td>b + 1</td><td>b + 2</td><td>b + 2</td><td>b + 6</td></tr></table><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Kennzahlen jeweils den in jedem Fall zugehörigen Term aus A bis F zu.',
 rows:[['Median','B'],['Modus','C'],['Spannweite','E'],['arithmetisches Mittel','D']],
 opts:[['A','a'],['B','b'],['C','a + 3'],['D',fr('5 · a + 6 · b + 20',11)],['E','b + 6 – a'],['F',fr('a + b + 6',2)]],
 hints:['11 Werte: Der Median ist der 6. Wert.','Am häufigsten kommt a + 3 vor.'],sol:'Median → B &nbsp; Modus → C &nbsp; Spannweite → E &nbsp; Mittel → D',
 expl:'Der 6. von 11 Werten ist b. a + 3 kommt dreimal vor, öfter als jeder andere Wert. Spannweite: größter minus kleinster Wert, (b + 6) – a. Summe: 2a + 3(a + 3) + 2b + (b + 1) + 2(b + 2) + (b + 6) = 5a + 6b + 20, durch 11.'}]});

/* 21 Boxplot */
const BP21=[40,50,60,90,90],LB21=['Minimum','q₁','Median','q₃','Maximum'];
function fig21(v,showOK){const W=360,sx=t=>30+(t-30)*300/60,Y=70;let s='<line x1="'+sx(30)+'" y1="120" x2="'+sx(92)+'" y2="120" stroke="'+INK+'"/>';for(let t=30;t<=90;t+=10)s+='<line x1="'+sx(t)+'" y1="20" x2="'+sx(t)+'" y2="124" stroke="'+GRID+'"/>'+tx(sx(t),136,t,{a:'middle',fs:10});s+=tx(sx(90),150,'Temperatur in °C',{a:'end',fs:10});
 const V=showOK?BP21:v;if(V){const c=showOK?OKC:PEN;s+='<line x1="'+sx(V[0])+'" y1="'+Y+'" x2="'+sx(V[1])+'" y2="'+Y+'" stroke="'+c+'" stroke-width="2"/><line x1="'+sx(V[3])+'" y1="'+Y+'" x2="'+sx(V[4])+'" y2="'+Y+'" stroke="'+c+'" stroke-width="2"/><rect x="'+sx(V[1])+'" y="'+(Y-20)+'" width="'+Math.max(0,sx(V[3])-sx(V[1]))+'" height="40" fill="rgba(31,79,191,.08)" stroke="'+c+'" stroke-width="2"/><line x1="'+sx(V[2])+'" y1="'+(Y-20)+'" x2="'+sx(V[2])+'" y2="'+(Y+20)+'" stroke="'+c+'" stroke-width="2.4"/>';[0,4].forEach(i=>s+='<line x1="'+sx(V[i])+'" y1="'+(Y-10)+'" x2="'+sx(V[i])+'" y2="'+(Y+10)+'" stroke="'+c+'" stroke-width="2"/>')}
 return box(W,156,s,'Boxplot')}
T1.push({nr:21,title:'Pizzatemperatur',items:[{id:'A21',gk:'WS 1.3*',
 q:'Ein Pizzalieferant hat die Temperaturen seiner zugestellten Pizzen gemessen.<br>• Mindestens 75 % der zugestellten Pizzen hatten eine Temperatur von 50 °C oder mehr.<br>• Mindestens 25 % der zugestellten Pizzen hatten eine Temperatur von 50 °C oder weniger.<br>• Der Median liegt bei 60 °C.<br>• Das Temperaturminimum beträgt 40 °C.<br>• Das Temperaturmaximum beträgt 90 °C und ist gleich dem 3. Quartil q<sub>3</sub>.<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie in der nachstehenden Abbildung den zugehörigen Boxplot ein. <span style="opacity:.7">(Kennzahl wählen, dann auf die Achse tippen.)</span>',
 widget(el,a,ch,lock){let k=a.k||0;const draw=()=>{el.innerHTML=fig21(a.b||[35,45,55,65,75])+(lock?'':'<div class="wbtns">'+LB21.map((l,i)=>'<button type="button" data-k="'+i+'" aria-pressed="'+(i===k)+'">'+l+'</button>').join('')+'</div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='pointer';el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{k=+b.dataset.k;draw()});svg.onpointerdown=e=>{const p=svgPt(svg,e),t=Math.round((30+(p[0]-30)*60/300)/5)*5;if(t<30||t>90)return;const B=(a.b||[35,45,55,65,75]).slice();B[k]=t;a.b=B;ch();draw()}}};draw()},
 grade:a=>{const b=a.b;if(!b)return no('Noch kein Boxplot.');if(b.every((v,i)=>v===BP21[i]))return ok('Richtig: 40 | 50 | 60 | 90 | 90.');const w=LB21.filter((l,i)=>b[i]!==BP21[i]);return no('Noch nicht richtig: '+w.join(', ')+'.')},
 hints:['„Mindestens 75 % haben 50 °C oder mehr“: q₁ = 50 °C.','Maximum und q₃ fallen zusammen: rechter Fühler fehlt.'],sol:'Minimum 40, q₁ 50, Median 60, q₃ = Maximum = 90',
 solFig(d){d.innerHTML=fig21(null,true)},
 expl:'Die ersten beiden Aussagen bedeuten zusammen q₁ = 50 °C. Median 60, Minimum 40. q₃ und Maximum sind beide 90, daher endet die Box bei 90 ohne rechten Fühler.'}]});

/* 22 */
T1.push({nr:22,title:'Lieblingslied',items:[{id:'A22',type:'input',gk:'WS 2.3',
 q:'Taylor hat 20 verschiedene Lieder auf ihrem Smartphone gespeichert. Eines dieser Lieder ist ihr Lieblingslied.<br>Aus allen 20 Liedern wird 1 Lied nach dem Zufallsprinzip ausgewählt und abgespielt. Wenn ein Lied endet, wird mit jeweils gleicher Wahrscheinlichkeit von diesen 20 Liedern wieder 1 Lied nach dem Zufallsprinzip ausgewählt und abgespielt.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit, dass Taylors Lieblingslied genau als 5. Lied erstmals abgespielt wird.',
 fields:[IN('<span class="b6">P ≈</span>','',90,'Wahrscheinlichkeit')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-0.04073)<=0.0006)return ok('Richtig: rund 4,1 %.');if(Math.abs(v-0.05)<1e-6)return no('Es soll erstmals beim 5. Lied kommen: Vorher viermal ein anderes Lied.');if(Math.abs(v-0.0407*5)<0.01)return no('Die Reihenfolge ist fest: Das Lieblingslied kommt genau an 5. Stelle. Kein Binomialkoeffizient.');return no('Noch nicht. Viermal nicht, dann einmal schon.')},
 hints:['Viermal ein anderes Lied: (19/20)<sup>4</sup>.','Dann das Lieblingslied: 1/20.'],sol:'(19/20)<sup>4</sup> · 1/20 ≈ 0,0407',expl:'Die ersten vier Lieder sind jeweils mit Wahrscheinlichkeit '+fr(19,20)+' nicht das Lieblingslied, das fünfte mit '+fr(1,20)+' schon: ('+fr(19,20)+')<sup>4</sup> · '+fr(1,20)+' ≈ 4,1 %.'}]});

/* 23 */
function fig23(){const H=[0.1,0.2,0.4,0.3,0.1];let s='<line x1="40" y1="150" x2="250" y2="150" stroke="'+INK+'"/><line x1="40" y1="150" x2="40" y2="14" stroke="'+INK+'"/>';[0.1,0.2,0.3,0.4,0.5].forEach(v=>s+='<line x1="36" y1="'+(150-v*250)+'" x2="250" y2="'+(150-v*250)+'" stroke="'+GRID+'"/>'+tx(32,154-v*250,fmt(v),{a:'end',fs:10}));
 H.forEach((h,i)=>s+='<line x1="'+(70+i*36)+'" y1="150" x2="'+(70+i*36)+'" y2="'+(150-h*250)+'" stroke="'+INK+'" stroke-width="4"/>'+tx(70+i*36,166,'y<tspan font-size="8" dy="2">'+(i+1)+'</tspan>',{a:'middle',it:1,fs:11}));s+=tx(46,12,'P(Y = y<tspan font-size="8" dy="2">i</tspan>)',{it:1,fs:10});return box(270,176,s,'Stabdiagramm')}
T1.push({nr:23,title:'Wahrscheinlichkeitsverteilung',items:[{id:'A23',type:'open',gk:'WS 3.1',rows:2,ph:'z. B. Die Summe …',
 q:'Mika behauptet, dass die nachstehende Abbildung die Wahrscheinlichkeitsverteilung einer Zufallsvariablen Y darstellt.'+fig23()+'<b>Aufgabenstellung:</b><br>Begründen Sie, warum Mikas Behauptung nicht richtig ist.',
 rub:{min:6,need:1,crit:[{t:'Die Summe aller Wahrscheinlichkeiten ist 1,1 und nicht 1.',any:[/1[,.]1/,/(summe|zusammen|addiert|insgesamt)[^.]*(nicht|≠|größer|mehr|über)[^.]*1|(nicht|≠|größer|mehr|über)[^.]*1[^,.\d][^.]*(summe|zusammen|insgesamt)/i,/(summe|zusammen|addiert|insgesamt)[^.]*(nicht|≠|größer|mehr|über)\s*(als\s*)?(1|eins|100)/i]}]},
 hints:['Addieren Sie alle Stäbe.'],sol:'Die Summe aller Wahrscheinlichkeiten ist 0,1 + 0,2 + 0,4 + 0,3 + 0,1 = 1,1 ≠ 1.',expl:'Bei einer Wahrscheinlichkeitsverteilung müssen alle Wahrscheinlichkeiten zusammen 1 ergeben. Hier ist die Summe 1,1.'}]});

/* 24 */
T1.push({nr:24,title:'Medikament',items:[{id:'A24',type:'open',gk:'WS 3.2',rows:2,ph:'z. B. Bei höchstens …',
 q:'Erfahrungsgemäß treten bei 75 % aller Personen, die ein bestimmtes Medikament eingenommen haben, Nebenwirkungen auf.<br>10 Personen, die dieses Medikament eingenommen haben, werden nach dem Zufallsprinzip ausgewählt.<br><br><b>Aufgabenstellung:</b><br>Beschreiben Sie ein Ereignis E im gegebenen Sachzusammenhang, für dessen Wahrscheinlichkeit gilt:<div class="formula">P(E) = 1 – (0,25 · 0,75<sup>9</sup> · 10 + 0,75<sup>10</sup>)</div>',
 rub:{min:6,need:1,crit:[{t:'Bei höchstens 8 der 10 Personen treten Nebenwirkungen auf (oder: bei mindestens 2 keine).',any:[/(höchstens|maximal|weniger\s*als\s*9|nicht\s*mehr\s*als)\s*(8|acht)/i,/(mindestens|wenigstens|zumindest)\s*(2|zwei)[^.]*(keine|ohne)/i,/(keine|ohne)[^.]*(mindestens|wenigstens)\s*(2|zwei)/i]}],
  flags:[{re:/(genau)\s*(8|acht)/i,msg:'„Genau 8“ ist zu wenig: Auch 0 bis 7 gehören dazu. Gemeint ist „höchstens 8“.'},{re:/(höchstens|maximal)\s*(9|neun)/i,msg:'Abgezogen werden 9 und 10 Personen mit Nebenwirkungen. Es bleiben höchstens 8.'}]},
 hints:['0,25 · 0,75<sup>9</sup> · 10: genau 9 mit Nebenwirkungen.','0,75<sup>10</sup>: alle 10. Das Gegenereignis davon.'],sol:'Bei höchstens 8 der 10 Personen treten Nebenwirkungen auf.',expl:'In der Klammer stehen P(X = 9) und P(X = 10), X ist die Anzahl der Personen mit Nebenwirkungen. 1 minus beides ist P(X ≤ 8): höchstens 8 Personen mit Nebenwirkungen, also mindestens 2 ohne.'}]});

window.T1_2025_01=T1;
})();
