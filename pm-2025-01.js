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
 fields:[IN('<span class="b6">h =</span>','',240,'Term für h',{text:1,ph:'mit H'})],
 grade:a=>{const f=Ex((a.v||[])[0],['h']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie H. Eine Wurzel schreiben Sie als √(…).');const T=[{h:100},{h:150},{h:260}];if(sameF(f,V=>Math.sqrt((V.h-2)**2-2500),T))return ok('Richtig: h = √((H – 2)² – 50²).');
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
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-19.72)<=0.06)return ok('Richtig: α ≈ 19,7°.');if(Math.abs(v-19.65)<0.1||Math.abs(v-18.65)<0.1)return no('Die 4 000 m sind die Länge der Piste, also die Hypotenuse. Verwenden Sie den Sinus.');return no('Noch nicht. Welche Seite des Dreiecks ist die Piste, und wie groß ist der Höhenunterschied?')},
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
T1.push({nr:23,title:'Wahrscheinlichkeitsverteilung',items:[{id:'A23',type:'open',gk:'WS 3.1',rows:2,ph:'Begründung …',
 q:'Mika behauptet, dass die nachstehende Abbildung die Wahrscheinlichkeitsverteilung einer Zufallsvariablen Y darstellt.'+fig23()+'<b>Aufgabenstellung:</b><br>Begründen Sie, warum Mikas Behauptung nicht richtig ist.',
 rub:{min:6,need:1,crit:[{t:'Die Summe aller Wahrscheinlichkeiten ist 1,1 und nicht 1.',any:[/1[,.]1/,/(summe|zusammen|addiert|insgesamt)[^.]*(nicht|≠|größer|mehr|über)[^.]*1|(nicht|≠|größer|mehr|über)[^.]*1[^,.\d][^.]*(summe|zusammen|insgesamt)/i,/(summe|zusammen|addiert|insgesamt)[^.]*(nicht|≠|größer|mehr|über)\s*(als\s*)?(1|eins|100)/i]}]},
 hints:['Addieren Sie alle Stäbe.'],sol:'Die Summe aller Wahrscheinlichkeiten ist 0,1 + 0,2 + 0,4 + 0,3 + 0,1 = 1,1 ≠ 1.',expl:'Bei einer Wahrscheinlichkeitsverteilung müssen alle Wahrscheinlichkeiten zusammen 1 ergeben. Hier ist die Summe 1,1.'}]});

/* 24 */
T1.push({nr:24,title:'Medikament',items:[{id:'A24',type:'open',gk:'WS 3.2',rows:2,ph:'Ereignis in Worten …',
 q:'Erfahrungsgemäß treten bei 75 % aller Personen, die ein bestimmtes Medikament eingenommen haben, Nebenwirkungen auf.<br>10 Personen, die dieses Medikament eingenommen haben, werden nach dem Zufallsprinzip ausgewählt.<br><br><b>Aufgabenstellung:</b><br>Beschreiben Sie ein Ereignis E im gegebenen Sachzusammenhang, für dessen Wahrscheinlichkeit gilt:<div class="formula">P(E) = 1 – (0,25 · 0,75<sup>9</sup> · 10 + 0,75<sup>10</sup>)</div>',
 rub:{min:6,need:1,crit:[{t:'Bei höchstens 8 der 10 Personen treten Nebenwirkungen auf (oder: bei mindestens 2 keine).',any:[/(höchstens|maximal|weniger\s*als\s*9|nicht\s*mehr\s*als)\s*(8|acht)/i,/(mindestens|wenigstens|zumindest)\s*(2|zwei)[^.]*(keine|ohne)/i,/(keine|ohne)[^.]*(mindestens|wenigstens)\s*(2|zwei)/i]}],
  flags:[{re:/(genau)\s*(8|acht)/i,msg:'„Genau 8“ ist zu wenig: Auch 0 bis 7 gehören dazu. Gemeint ist „höchstens 8“.'},{re:/(höchstens|maximal)\s*(9|neun)/i,msg:'Abgezogen werden 9 und 10 Personen mit Nebenwirkungen. Es bleiben höchstens 8.'}]},
 hints:['0,25 · 0,75<sup>9</sup> · 10: genau 9 mit Nebenwirkungen.','0,75<sup>10</sup>: alle 10. Das Gegenereignis davon.'],sol:'Bei höchstens 8 der 10 Personen treten Nebenwirkungen auf.',expl:'In der Klammer stehen P(X = 9) und P(X = 10), X ist die Anzahl der Personen mit Nebenwirkungen. 1 minus beides ist P(X ≤ 8): höchstens 8 Personen mit Nebenwirkungen, also mindestens 2 ohne.'}]});

window.T1_2025_01=T1;
})();
/* Maturatrainer · Probematura Nebentermin 10. Jänner 2025, Teil 2
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. Abbildungen nach der Angabe neu gezeichnet. */
(function(){
const {fr,P,num,expr,fmt,anim}=OM;
const {ok,no,half,IN,svgPt,casStep,handStep,HANDBTNS,CASBTN}=PK;
const INK='#1F2A44',PEN='#1F4FBF',OKC='#2E8B57',CY='#5CE1E6',AM='var(--am)',NE='#C9D2E0',TX='#AEB9CC',WH='#E6ECF5';
const T2=[];
const numP=s=>{const t=String(s||'').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'');const v=num(t.replace(/[%€]/g,''));return /%/.test(t)?v/100:v};
const tol=(v,x,e)=>!isNaN(v)&&Math.abs(v-x)<=e;
const Ex=(s,v)=>expr(String(s||'').replace(/(\d),(\d)/g,'$1.$2').replace(/√/g,'sqrt').replace(/\be\s*\^\s*\(/g,'exp(').replace(/\be\s*\^\s*([a-zA-Z0-9.]+)/g,'exp($1)').replace(/ℯ/g,'e'),v);
const T=(x,y,s,c,o)=>'<text x="'+x+'" y="'+y+'" fill="'+(c||TX)+'" font-family="Schibsted Grotesk" font-size="'+((o&&o.fs)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const SV=(lab,inner,h)=>'<svg viewBox="0 0 640 '+(h||300)+'" role="img" aria-label="'+lab+'">'+inner+'</svg>';
const tx=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" font-size="'+((o&&o.fs)||11)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.it?' font-style="italic"':'')+' fill="'+((o&&o.c)||INK)+'">'+s+'</text>';
const I=(a,b,f)=>'∫<sub>'+a+'</sub><sup>'+b+'</sup> '+(f||'r(t)')+' dt';

/* ================= 25 Heizen mit Erdgas ================= */
const r25=t=>1225+1025*Math.cos(2*Math.PI*t/13);
function q25b(){const pl=P({W:360,H:240,x0:-0.6,x1:12.6,y0:-150,y1:2750,l:40,r:10,t:10,b:22});let s='';
 for(let t=0;t<=12;t++)s+='<line x1="'+pl.sx(t)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(t)+'" y2="'+pl.sy(2600)+'" stroke="rgba(31,42,68,.14)"/>'+tx(pl.sx(t),pl.sy(0)+13,t,{a:'middle',fs:9});
 for(let y=0;y<=2600;y+=200)s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(y)+'" x2="'+pl.sx(12)+'" y2="'+pl.sy(y)+'" stroke="rgba(31,42,68,.14)"/>'+(y%400===0?tx(pl.sx(0)-3,pl.sy(y)+3,fmt(y).replace('.',' '),{a:'end',fs:8}):'');
 s+='<path d="'+pl.path(r25,0,12)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(4.6),pl.sy(r25(4.6))-6,'r',{it:1,fs:12})+tx(pl.sx(0)+4,pl.sy(2700),'r(t) in kWh/Monat',{fs:9})+tx(pl.sx(12),pl.sy(0)-4,'t in Monaten',{fs:9,a:'end'});
 return '<svg viewBox="0 0 360 240" style="max-width:380px;margin:10px auto;display:block" role="img" aria-label="Energieverbrauchsrate r">'+s+'</svg>'}
function tree25(){const n=(x,y,l)=>tx(x,y,l,{a:'middle',fs:10});let s='<line x1="200" y1="12" x2="110" y2="56" stroke="'+INK+'"/><line x1="200" y1="12" x2="290" y2="56" stroke="'+INK+'"/>'+n(146,28,'p')+n(256,28,'1 – p');
 s+=n(110,68,'verfolgt Medienberichte')+n(290,68,'verfolgt keine')+['50','170','230','350'].map((x,i)=>'<line x1="'+(i<2?110:290)+'" y1="76" x2="'+x+'" y2="118" stroke="'+INK+'"/>').join('')+n(68,100,'22 %')+n(152,100,'78 %')+n(248,100,'64 %')+n(332,100,'36 %');
 s+=n(50,130,'Umstellung')+n(170,130,'keine')+n(230,130,'Umstellung')+n(350,130,'keine');return '<svg viewBox="0 0 400 140" style="max-width:420px;margin:10px auto;display:block" role="img" aria-label="Baumdiagramm">'+s+'</svg>'}
T2.push({nr:25,teil:2,title:'Heizen mit Erdgas',intro:'Erdgas ist ein weit verbreiteter Energieträger für Heizungen.',items:[
{id:'25a1',label:'a1',type:'input',gk:'FA 2.2*',
 q:'In der nachstehenden Tabelle sind die durchschnittlichen Erdgaspreise beim Import in Cent pro Kilowattstunde (Cent/kWh) für einige Monate aus dem Zeitraum von September 2020 bis August 2021 angeführt.<table class="tbl"><tr><th>Monat</th><th>Erdgaspreis (Cent/kWh)</th></tr><tr><td>September 2020</td><td>1,085</td></tr><tr><td>Dezember 2020</td><td>1,364</td></tr><tr><td>April 2021</td><td>1,707</td></tr><tr><td>Juni 2021</td><td>2,247</td></tr><tr><td>August 2021</td><td>3,243</td></tr></table>Für den Zeitraum von September 2020 bis April 2021 kann der Erdgaspreis in Abhängigkeit von der Zeit t durch eine lineare Funktion f: [0; 7] → ℝ<sup>+</sup> modelliert werden (t in Monaten mit t = 0 für September 2020, f(t) in Cent/kWh).<br><br><b>1)</b> Stellen Sie eine Gleichung der linearen Funktion f auf. Verwenden Sie dabei die Werte für September 2020 und April 2021.',
 fields:[IN('<span class="b6">f(t) =</span>','',240,'Term für f(t)',{text:1,ph:'z. B. 0,4·t + 12'})],
 grade:a=>{const f=Ex((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen.');const g=t=>(1.707-1.085)/7*t+1.085;if([0,3,7].every(t=>Math.abs(f({t})-g(t))<=0.004))return ok('Richtig: f(t) ≈ 0,0889 · t + 1,085.');
   const g2=t=>(1.707-1.085)/8*t+1.085;if([0,7].every(t=>Math.abs(f({t})-g2(t))<=0.004))return no('Von September bis April sind es 7 Monate, nicht 8.');if(Math.abs(f({t:0})-1.085)>0.004)return no('Bei t = 0 (September 2020) muss f den Wert 1,085 haben.');return no('Noch nicht. Die Steigung ist der Preisunterschied durch die Zahl der Monate dazwischen.')},
 hints:['September 2020: t = 0. April 2021: t = 7.','k = (1,707 – 1,085) : 7.'],sol:'f(t) = 0,0888… · t + 1,085',expl:'Die Punkte (0 | 1,085) und (7 | 1,707) liegen auf f. Steigung (1,707 – 1,085) : 7 ≈ 0,0889, Achsenabschnitt 1,085.',
 walk:()=>[{t:'Zwei Punkte',html:'<h3>t-Werte zuordnen</h3><p>September 2020 ist t = 0. Bis April 2021 sind es 7 Monate, also t = 7.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:-0.6,x1:8,y0:0.8,y1:1.9,l:50,r:16,t:16,b:30});const go=()=>anim(1500,k=>{let s=pl.axes([1,2,3,4,5,6,7],[1,1.2,1.4,1.6,1.8],'t','f(t)');s+='<circle cx="'+pl.sx(0)+'" cy="'+pl.sy(1.085)+'" r="7" fill="'+CY+'"/>'+T(pl.sx(0)+10,pl.sy(1.085)+20,'(0 | 1,085)',CY);if(k>.3)s+='<circle cx="'+pl.sx(7)+'" cy="'+pl.sy(1.707)+'" r="7" fill="'+CY+'"/>'+T(pl.sx(7)-10,pl.sy(1.707)-12,'(7 | 1,707)',CY,{a:'end'});if(k>.55){const e=Math.min(1,(k-.55)/.4);s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(1.085)+'" x2="'+pl.sx(7*e)+'" y2="'+pl.sy(1.085+0.622*e)+'" stroke="'+AM+'" stroke-width="3"/>'}el.innerHTML=SV('Gerade durch zwei Punkte',s)});go();return go}},
  {t:'Händisch',html:'<h3>k und d</h3>'+HANDBTNS,fig:handStep([['k = (1,707 – 1,085) : (7 – 0)','Steigung'],['k = 0,0888…',''],['d = f(0) = 1,085','Startwert'],['f(t) = 0,0888… · t + 1,085','']])}]},
{id:'25b1',label:'b1',type:'lueck',gk:'AN 4.3*',pm:'[0 / ½ / 1 P.]',
 q:'Die Funktion r: [0; 12] → ℝ<sub>0</sub><sup>+</sup> beschreibt modellhaft die Energieverbrauchsrate des Heizbedarfs eines bestimmten Haushalts in Abhängigkeit von der Zeit t für ein bestimmtes Kalenderjahr (siehe nachstehende Abbildung).<br>t … Zeit ab Jahresbeginn in Monaten<br>r(t) … Energieverbrauchsrate des Heizbedarfs zum Zeitpunkt t in kWh/Monat'+q25b()+'Die im Monat Mai benötigte Energie kann durch '+I(4,5)+' berechnet werden.<br><br><b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für die benötigte Energie gilt {1} und {2}.',g1:[I(4,5)+' &lt; '+I(7,8),I(4,5)+' &gt; '+I(9,10),I(4,5)+' &gt; '+I(6,7)],g2:[I(4,5)+' &gt; '+fr(I(0,12),12),I(4,5)+' &lt; '+fr(I(0,6),6),I(4,5)+' &lt; '+fr(I(4,7),3)],ans:[2,1],
 hints:['Das Integral über einen Monat ist ungefähr die Höhe des Graphen in diesem Monat.','Ein Bruch wie '+fr(I(0,6),6)+' ist der Mittelwert von r im Intervall.'],sol:'① '+I(4,5)+' &gt; '+I(6,7)+' &nbsp; ② '+I(4,5)+' &lt; '+fr(I(0,6),6),
 expl:'Im Mai (4 bis 5) liegt r höher als im Juli (6 bis 7), wo der Tiefpunkt ist. Der Mittelwert von r über die ersten sechs Monate ist größer als der Mai-Wert, weil Jänner bis März viel höher liegen.',
 walk:()=>[{t:'Integral als Fläche',html:'<h3>Ein Monat, eine Fläche</h3><p>'+I(4,5)+' ist die Fläche unter r im Mai. Vergleichen Sie die Höhe des Graphen in den genannten Monaten.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:-0.4,x1:12.4,y0:0,y1:2600,l:56,r:16,t:16,b:30});const go=()=>anim(1800,k=>{let s=pl.axes([2,4,6,8,10,12],[500,1000,1500,2000,2500],'t','r(t)')+'<path d="'+pl.path(r25,0,12)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';s+='<path d="'+pl.area(r25,4,4+Math.min(1,k*2))+'" fill="rgba(255,181,71,.45)"/>';if(k>.5)s+='<path d="'+pl.area(r25,6,6+Math.min(1,(k-.5)*2))+'" fill="rgba(201,210,224,.35)"/>';if(k>.9)s+=T(pl.sx(4.5),pl.sy(r25(4.5))-12,'Mai',AM,{a:'middle',w:700})+T(pl.sx(6.5),pl.sy(r25(6.5))-12,'Juli',NE,{a:'middle'});el.innerHTML=SV('Flächen im Mai und Juli',s)});go();return go}},
  {t:'Mittelwert',html:'<h3>Durch die Länge geteilt</h3><p>'+fr(I(0,6),6)+' ist der Mittelwert von r von Jänner bis Juni. Der Mai liegt darunter, weil die Wintermonate viel höher sind.</p>',fig:handStep([['Mai: '+I(4,5)+' ≈ 640 kWh','Höhe bei t ≈ 4,5'],['Mittel 0 bis 6 ≈ 1 300 kWh','Winter zählt mit'],['640 &lt; 1 300','② stimmt']])}]},
{id:'25c1',label:'c1',type:'input',gk:'WS 3.2*',
 q:'Ein Lieferant von Erdgas möchte bestehende Lieferverträge umstellen. Sophie führt Telefongespräche durch, um Personen mit bestehenden Lieferverträgen von der Vertragsumstellung zu überzeugen.<br>Erfahrungsgemäß gelingt ihr das bei jedem Telefongespräch unabhängig von den anderen Telefongesprächen mit einer Wahrscheinlichkeit von 35 %.<br>Sophie führt pro Woche 200 solche Telefongespräche. Sie erhält pro Vertragsumstellung eine Prämie von € 4.<br><br><b>1)</b> Berechnen Sie die pro Woche zu erwartende Prämie.',
 fields:[IN('<span class="b6">€</span>','',90,'Prämie')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,280,0.01))return ok('Richtig: € 280.');if(tol(v,70,0.01))return no('70 Umstellungen sind zu erwarten. Jede bringt € 4.');return no('Noch nicht. Erwartungswert n · p, dann mal 4.')},
 hints:['Erwartete Umstellungen: 200 · 0,35.'],sol:'€ 280',expl:'Erwartet werden 200 · 0,35 = 70 Umstellungen, das sind 70 · 4 = 280 €.',
 walk:()=>[{t:'Händisch',html:'<h3>Erwartungswert</h3>'+HANDBTNS,fig:handStep([['E(X) = n · p = 200 · 0,35','X: Anzahl der Umstellungen'],['E(X) = 70',''],['70 · 4 = 280','Prämie in €']])}]},
{id:'25c2',label:'c2',type:'input',gk:'WS 2.3*',
 q:'Erfahrungsgemäß haben Medienberichte Einfluss auf die Anzahl der bei Telefongesprächen erreichten Vertragsumstellungen.<br>Die Wahrscheinlichkeit, dass eine nach dem Zufallsprinzip ausgewählte und angerufene Person Medienberichte verfolgt, beträgt p.'+tree25()+'Insgesamt beträgt die Wahrscheinlichkeit, dass eine Vertragsumstellung erreicht wird, 35 %.<br><br><b>2)</b> Berechnen Sie p.',
 fields:[IN('<span class="b6">p ≈</span>','',90,'p')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,0.29/0.42,0.004))return ok('Richtig: p ≈ 0,69.');if(tol(v,1-0.29/0.42,0.004))return no('Das ist 1 – p. Prüfen Sie, welcher Ast zu p gehört.');return no('Noch nicht. p · 0,22 + (1 – p) · 0,64 = 0,35.')},
 hints:['Pfadregeln: zwei Pfade enden bei „Umstellung“.','p · 0,22 + (1 – p) · 0,64 = 0,35.'],sol:'p ≈ 0,69',expl:'0,22p + 0,64 – 0,64p = 0,35 ergibt 0,42p = 0,29 und p ≈ 0,69.',
 walk:()=>[{t:'Händisch',html:'<h3>Summe der Pfade</h3>'+HANDBTNS,fig:handStep([['p · 0,22 + (1 – p) · 0,64 = 0,35','Pfade zur Umstellung'],['0,22p + 0,64 – 0,64p = 0,35',''],['–0,42p = –0,29',''],['p = 0,690…','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Löse(p*0.22 + (1 - p)*0.64 = 0.35, p)','{p = 0.6905}']],['Gleichung direkt lösen lassen.'])}]}
]});

/* ================= 26 E-Bikes ================= */
const v1=t=>12*(1-Math.exp(-0.13*t)),v2=t=>6.5*(1-Math.exp(-0.09*t));
function q26b(){const pl=P({W:360,H:230,x0:-0.8,x1:21,y0:-0.6,y1:13,l:30,r:10,t:10,b:20});let s='';for(let t=0;t<=20;t+=2)s+='<line x1="'+pl.sx(t)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(t)+'" y2="'+pl.sy(12)+'" stroke="rgba(31,42,68,.14)"/>'+tx(pl.sx(t),pl.sy(0)+13,t,{a:'middle',fs:9});
 for(let y=0;y<=12;y+=2)s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(y)+'" x2="'+pl.sx(20)+'" y2="'+pl.sy(y)+'" stroke="rgba(31,42,68,.14)"/>'+tx(pl.sx(0)-3,pl.sy(y)+3,y,{a:'end',fs:9});
 s+='<path d="'+pl.path(v1,0,20)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(v2,0,20)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(17),pl.sy(v1(17))-6,'v₁',{it:1,fs:11})+tx(pl.sx(17),pl.sy(v2(17))-6,'v₂',{it:1,fs:11})+tx(pl.sx(0)+4,pl.sy(12.8),'v₁(t), v₂(t) in m/s',{fs:9})+tx(pl.sx(20),pl.sy(0)-4,'t in s',{fs:9,a:'end'});
 return '<svg viewBox="0 0 360 230" style="max-width:380px;margin:10px auto;display:block" role="img" aria-label="Geschwindigkeiten zweier E-Bikes">'+s+'</svg>'}
T2.push({nr:26,teil:2,title:'E-Bikes',intro:'Ein E-Bike ist ein Fahrrad, das mit einem elektrischen Antrieb ausgestattet ist.',items:[
{id:'26a1',label:'a1',type:'input',gk:'FA 5.1*',
 q:'Im Jahr 2018 betrug der weltweite Umsatz aus dem Verkauf von E-Bikes 7,68 Milliarden US-Dollar (USD). Es wird prognostiziert, dass dieser weltweite Umsatz im Zeitraum von 2018 bis 2026 um jährlich 24,5 % steigen wird.<br>Die Funktion u beschreibt modellhaft den jährlichen weltweiten Umsatz aus dem Verkauf von E-Bikes in Abhängigkeit von der Zeit t (t ab 2018 in Jahren, u(t) in Milliarden USD).<br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von u auf.',
 fields:[IN('<span class="b6">u(t) =</span>','mit 0 ≤ t ≤ 8',200,'Term für u(t)',{text:1,ph:'z. B. 250·1,3^t'})],
 grade:a=>{const f=Ex((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen.');if([0,3,8].every(t=>Math.abs(f({t})-7.68*1.245**t)<1e-6*7.68*1.245**t+1e-9))return ok('Richtig: u(t) = 7,68 · 1,245<sup>t</sup>.');if([0,3].every(t=>Math.abs(f({t})-7.68*0.245**t)<1e-6))return no('Plus 24,5 %: 100 % bleiben, 24,5 % kommen dazu.');if([1,3].every(t=>Math.abs(f({t})-(7.68+7.68*0.245*t))<1e-6))return no('Prozentuelles Wachstum ist exponentiell, nicht linear.');return no('Noch nicht. Der Startwert gehört zu 2018, der Faktor zu einem Jahr.')},
 hints:['Plus 24,5 % pro Jahr: Faktor 1,245.'],sol:'u(t) = 7,68 · 1,245<sup>t</sup>',expl:'Startwert 7,68 Milliarden USD, jedes Jahr mal 1,245.',
 walk:()=>[{t:'Faktor',html:'<h3>Prozent als Faktor</h3>'+HANDBTNS,fig:handStep([['+24,5 % ⇒ a = 1 + 0,245 = 1,245','Faktor pro Jahr'],['u(t) = 7,68 · 1,245<sup>t</sup>','Startwert 2018']])}]},
{id:'26a2',label:'a2',type:'input',gk:'FA 5.2*',
 q:'<b>2)</b> Ermitteln Sie mithilfe von u, wie viele Jahre nach 2018 der Umsatz doppelt so hoch wie im Jahr 2018 ist.',
 fields:[IN('<span class="b6">t ≈</span>','Jahre',90,'Jahre')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,Math.log(2)/Math.log(1.245),0.01))return ok('Richtig: rund 3,16 Jahre.');if(tol(v,2/0.245,0.05))return no('Das wäre lineares Wachstum. Lösen Sie 1,245<sup>t</sup> = 2.');return no('Noch nicht. 7,68 · 1,245<sup>t</sup> = 15,36.')},
 hints:['Doppelt so hoch: 15,36.','1,245<sup>t</sup> = 2.'],sol:'t ≈ 3,16 Jahre',expl:'1,245<sup>t</sup> = 2 ergibt t = ln 2 : ln 1,245 ≈ 3,16.',
 walk:()=>[{t:'Händisch',html:'<h3>Logarithmus</h3>'+HANDBTNS,fig:handStep([['7,68 · 1,245<sup>t</sup> = 15,36','doppelt'],['1,245<sup>t</sup> = 2',''],['t = ln 2 : ln 1,245','logarithmieren'],['t = 3,16…','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['u(t) := 7.68*1.245^t',''],['NLöse(u(t) = 2*u(0), t)','{t = 3.16}']],['Funktion definieren.','Doppelt so hoch wie u(0).'])}]},
{id:'26b1',label:'b1',type:'input',gk:'AN 4.3*',
 q:'Durch Fahrten auf einer Teststrecke werden 2 E-Bikes mit unterschiedlicher Leistung verglichen.<br>Die Funktionen v<sub>1</sub> und v<sub>2</sub> ordnen der Zeit t modellhaft die jeweilige Geschwindigkeit v<sub>1</sub>(t) bzw. v<sub>2</sub>(t) des betreffenden E-Bikes zu (t nach dem Start in s, v<sub>1</sub>(t) und v<sub>2</sub>(t) in m/s).<br>Die nachstehende Abbildung zeigt die Graphen von v<sub>1</sub> und v<sub>2</sub>.'+q26b()+'Aufgrund der unterschiedlichen Geschwindigkeiten der beiden E-Bikes in den ersten 20 s werden Strecken unterschiedlicher Länge zurückgelegt. Die Differenz der Längen dieser beiden Strecken soll ermittelt werden.<br><br><b>1)</b> Schätzen Sie diese Differenz mithilfe der obigen Abbildung ab.',
 fields:[IN('<span class="b6">Differenz ≈</span>','m',90,'Differenz')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v>=72&&v<=96)return ok('Richtig, im Toleranzbereich [72 m; 96 m]. Genauer Wert der neu gezeichneten Abbildung: rund 85 m.');if(v>=18&&v<=24)return no('Ein Kästchen ist 2 s breit und 2 m/s hoch, also 4 m. Haben Sie die Kästchen mit 4 multipliziert?');return no('Noch nicht. Zählen Sie die Kästchen zwischen den Graphen, jedes ist 4 m.')},
 hints:['Weg = Fläche unter dem Geschwindigkeitsgraphen.','Ein Kästchen: 2 s · 2 m/s = 4 m.'],sol:'rund 87 m (Toleranz 72 m bis 96 m)',expl:'Die Differenz der Wege ist die Fläche zwischen den Graphen. Ein Kästchen entspricht 2 s · 2 m/s = 4 m. Zwischen den Graphen liegen gut 21 Kästchen, also etwa 85 m.',
 walk:()=>[{t:'Fläche zwischen den Graphen',html:'<h3>Kästchen zählen</h3><p>Die Fläche zwischen v<sub>1</sub> und v<sub>2</sub> ist der Unterschied der Wege. Ein Kästchen ist 2 s · 2 m/s = 4 m.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:-0.5,x1:20.5,y0:0,y1:13,l:40,r:16,t:16,b:30});const go=()=>anim(1800,k=>{let s=pl.axes([2,4,6,8,10,12,14,16,18,20],[2,4,6,8,10,12],'t','v')+'<path d="'+pl.path(v1,0,20)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><path d="'+pl.path(v2,0,20)+'" fill="none" stroke="'+NE+'" stroke-width="2.4"/>';const e=20*Math.min(1,k*1.2);let d='M'+pl.sx(0)+' '+pl.sy(0);for(let i=0;i<=60;i++){const t=e*i/60;d+=' L'+pl.sx(t)+' '+pl.sy(v1(t))}for(let i=60;i>=0;i--){const t=e*i/60;d+=' L'+pl.sx(t)+' '+pl.sy(v2(t))}s+='<path d="'+d+' Z" fill="rgba(255,181,71,.4)"/>';if(k>.85)s+=T(pl.sx(13),pl.sy(8.2),'≈ 21 Kästchen · 4 m ≈ 85 m',AM,{w:700});el.innerHTML=SV('Fläche zwischen den Geschwindigkeiten',s)});go();return go}},
  {t:'Rechnung (Kontrolle)',html:'<h3>Mit dem Modell der Abbildung</h3>'+CASBTN,fig:casStep([['v1(t) := 12 (1 - exp(-0.13 t))',''],['v2(t) := 6.5 (1 - exp(-0.09 t))',''],['Integral(v1(t) - v2(t), 0, 20)','84.5']],['Kurve der Abbildung, neu gezeichnet.','zweites E-Bike','Bei der Matura reicht die Schätzung über Kästchen.'])}]},
{id:'26b2',label:'b2',type:'input',gk:'AN 4.2*',
 q:'Für die Funktion v<sub>1</sub>: ℝ<sub>0</sub><sup>+</sup> → ℝ gilt: v<sub>1</sub>(t) = r · (1 – e<sup>–k · t</sup>)<br>t … Zeit in s<br>v<sub>1</sub>(t) … Geschwindigkeit zur Zeit t in m/s<br>r, k … positive reelle Parameter<br>Die Funktion s<sub>1</sub> ist die zu v<sub>1</sub> zugehörige Zeit-Weg-Funktion (t in s, s<sub>1</sub>(t) in m).<br>Es gilt: s<sub>1</sub>(0) = 0<br><br><b>2)</b> Ergänzen Sie die fehlenden Ausdrücke in der nachstehenden Funktionsgleichung.',
 fields:[IN('<span class="b6">s<sub>1</sub>(t) =</span>','· t +',80,'erster Ausdruck',{text:1}),IN('','· e<sup>–k·t</sup> –',80,'zweiter Ausdruck',{text:1}),IN('','',80,'dritter Ausdruck',{text:1})],
 grade:a=>{const fs=[0,1,2].map(i=>Ex((a.v||[])[i],['r','k']));if(fs.some(f=>!f))return no('Bitte alle drei Ausdrücke mit r und k eintragen.');const T=[{r:12,k:0.13},{r:7,k:0.4}];const eq=(f,g)=>T.every(V=>Math.abs(f(V)-g(V))<1e-6*Math.max(1,Math.abs(g(V))));
   const A=eq(fs[0],V=>V.r),B=eq(fs[1],V=>V.r/V.k),C=eq(fs[2],V=>V.r/V.k);if(A&&B&&C)return ok('Richtig: s₁(t) = r · t + r/k · e<sup>–k·t</sup> – r/k.');if(A&&eq(fs[1],V=>-V.r/V.k))return no('Die Stammfunktion von –e<sup>–k·t</sup> ist +'+fr(1,'k')+' · e<sup>–k·t</sup>.');if(A&&B&&!C)return no('Das letzte Glied sorgt für s₁(0) = 0: r/k – ? = 0.');return no('Noch nicht. Integrieren Sie r – r · e<sup>–k·t</sup> gliedweise.')},
 hints:['s₁ ist eine Stammfunktion von v₁ = r – r · e<sup>–k·t</sup>.','Stammfunktion von e<sup>–k·t</sup>: –'+fr(1,'k')+' · e<sup>–k·t</sup>. Dann s₁(0) = 0 einsetzen.'],sol:'s<sub>1</sub>(t) = r · t + '+fr('r','k')+' · e<sup>–k·t</sup> – '+fr('r','k'),
 expl:'v₁(t) = r – r · e<sup>–k·t</sup>. Stammfunktion: r · t + '+fr('r','k')+' · e<sup>–k·t</sup> + C. Aus s₁(0) = 0 folgt '+fr('r','k')+' + C = 0, also C = –'+fr('r','k')+'.',
 walk:()=>[{t:'Händisch',html:'<h3>Gliedweise integrieren</h3>'+HANDBTNS,fig:handStep([['v₁(t) = r – r · e<sup>–k·t</sup>','ausmultipliziert'],['s₁(t) = r · t + r/k · e<sup>–k·t</sup> + C','f(k·x)-Regel'],['s₁(0) = r/k + C = 0','Startbedingung'],['C = –r/k','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['s(t) := Integral(r (1 - exp(-k x)), x, 0, t)','s(t) := r t + r/k exp(-k t) - r/k']],['Integral von 0 bis t erfüllt s₁(0) = 0 von selbst.'])}]}
]});

/* ================= 27 Bauernhöfe ================= */
const lam27=Math.log(389/171)/21;
function q27c(){let s='<path d="M60 170 L240 170 L150 30 L60 30 Z" fill="rgba(31,42,68,.06)" stroke="'+INK+'" stroke-width="1.8"/><path d="M60 158 h12 v12 M60 42 h12 v-12" fill="none" stroke="'+INK+'"/>'+tx(105,22,'c',{it:1,fs:13,a:'middle'})+tx(150,190,'2 · c',{it:1,fs:12,a:'middle'})+tx(50,104,'15',{fs:12,a:'end'})+'<path d="M218 170 A22 22 0 0 0 228.1 151.5" fill="none" stroke="'+INK+'"/>'+tx(210,160,'α',{it:1,fs:12,a:'end'});
 return '<svg viewBox="0 0 300 200" style="max-width:300px;margin:10px auto;display:block" role="img" aria-label="Trapezförmige Grundfläche">'+s+'</svg>'}
T2.push({nr:27,teil:2,title:'Bauernhöfe in Österreich',intro:'Auf österreichischen Bauernhöfen werden verschiedene Nutztiere gehalten.',items:[
{id:'27a1',label:'a1',type:'input',gk:'FA 5.2*',
 q:'In der nachstehenden Tabelle ist der durchschnittliche Geflügelbestand pro Bauernhof mit Geflügelhaltung für die Jahre 1999, 2010 und 2020 angegeben.<table class="tbl"><tr><th>Jahr</th><th>durchschnittlicher Geflügelbestand pro Bauernhof mit Geflügelhaltung</th></tr><tr><td>1999</td><td>171</td></tr><tr><td>2010</td><td>258</td></tr><tr><td>2020</td><td>389</td></tr></table>Der durchschnittliche Geflügelbestand pro Bauernhof mit Geflügelhaltung in Abhängigkeit von der Zeit t kann durch die Exponentialfunktion f modelliert werden.<br>Es gilt: f(t) = a · e<sup>λ · t</sup><br>t … Zeit in Jahren mit t = 0 für das Jahr 1999<br>f(t) … durchschnittlicher Geflügelbestand pro Bauernhof mit Geflügelhaltung zum Zeitpunkt t<br>a, λ … positive Parameter<br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von f auf. Verwenden Sie dabei die Werte für die Jahre 1999 und 2020.',
 fields:[IN('<span class="b6">f(t) =</span>','',220,'Term für f(t)',{text:1,ph:'z. B. 40·e^(0,12·t)'})],
 grade:a=>{const f=Ex((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. e hoch: e^( … ) oder exp( … ).');const g=t=>171*Math.exp(lam27*t);if([0,11,21].every(t=>Math.abs(f({t})-g(t))<=0.006*g(t)))return ok('Richtig: f(t) = 171 · e<sup>0,0391… · t</sup>.');
   if([0,21].every(t=>Math.abs(f({t})-171*Math.exp(Math.log(389/171)/20*t))<=0.5))return no('Von 1999 bis 2020 sind es 21 Jahre.');if(Math.abs(f({t:0})-171)>0.5)return no('a ist der Wert für 1999, also bei t = 0.');return no('Noch nicht. 171 · e<sup>21λ</sup> = 389.')},
 hints:['f(0) = a = 171.','2020: t = 21, also 171 · e<sup>21λ</sup> = 389.'],sol:'f(t) = 171 · e<sup>0,0391… · t</sup>',expl:'a = 171. Aus e<sup>21λ</sup> = 389/171 folgt λ = ln(389/171) : 21 ≈ 0,0391.',
 walk:()=>[{t:'Händisch',html:'<h3>λ aus zwei Werten</h3>'+HANDBTNS,fig:handStep([['f(0) = a = 171',''],['171 · e<sup>21λ</sup> = 389','2020: t = 21'],['λ = ln(389/171) : 21',''],['λ = 0,0391…','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Löse(171 exp(21 λ) = 389, λ)','{λ = 0.0391}']],['a = 171 ist schon bekannt.'])}]},
{id:'27a2',label:'a2',type:'open',gk:'FA 5.2*',rows:3,sym:true,ph:'Rechnung und Schluss …',
 q:'Sandra behauptet, dass der mithilfe von f errechnete Wert für das Jahr 2010 um weniger als 3 % vom in der obigen Tabelle angegebenen Wert abweicht.<br><br><b>2)</b> Weisen Sie rechnerisch nach, dass Sandras Behauptung richtig ist.',
 rub:{min:6,need:2,crit:[{t:'Modellwert für 2010: f(11) ≈ 263',any:[/f\s*\(\s*11\s*\)/i,/26[23][,.]?\d*/]},{t:'relative Abweichung ≈ 1,9 % (kleiner als 3 %)',any:[/1[,.][89]\d*\s*%|0[,.]01[89]/,/(kleiner|weniger|unter|<)\s*(als\s*)?3\s*%/i]}],
  flags:[{re:/f\s*\(\s*10\s*\)/i,msg:'2010 ist t = 11 (ab 1999 gezählt), nicht t = 10.'}]},
 hints:['2010 ist t = 11.','Relative Abweichung: (f(11) – 258) : 258.'],sol:'f(11) ≈ 263,0; (263,0 – 258) : 258 ≈ 0,019 = 1,9 % &lt; 3 %',expl:'Das Modell liefert für 2010 (t = 11) etwa 263 Tiere. Die Abweichung vom Tabellenwert 258 beträgt 5 Tiere, bezogen auf 258 sind das etwa 1,9 %, also weniger als 3 %.',
 walk:()=>[{t:'Händisch',html:'<h3>Nachweis</h3>'+HANDBTNS,fig:handStep([['f(11) = 171 · e<sup>0,0391… · 11</sup> = 263,0…','2010: t = 11'],['(263,0 – 258) : 258 = 0,019…','relative Abweichung'],['1,9 % &lt; 3 %','Behauptung stimmt']])}]},
{id:'27b1',label:'b1',type:'input',gk:'AG 2.5*',pm:'[0 / ½ / 1 P.]',
 q:'In der nachstehenden Tabelle ist der durchschnittliche Rinderbestand pro Bauernhof mit Rinderhaltung für die Jahre 1999, 2010 und 2020 angegeben.<table class="tbl"><tr><th>Jahr</th><th>durchschnittlicher Rinderbestand pro Bauernhof mit Rinderhaltung</th></tr><tr><td>1999</td><td>21</td></tr><tr><td>2010</td><td>28</td></tr><tr><td>2020</td><td>34</td></tr></table>Für den Zeitraum von 2010 bis 2020 gilt:<br>• Die Anzahl der Bauernhöfe mit Rinderhaltung hat sich in diesem Zeitraum um 17 331 vermindert.<br>• Der gesamte Rinderbestand auf Bauernhöfen mit Rinderhaltung ist in diesem Zeitraum um 7,8 % zurückgegangen.<br>Mithilfe dieser Informationen und der Daten aus der obigen Tabelle soll ein Gleichungssystem mit 2 Gleichungen in den Variablen b und r erstellt werden.<br>b … Anzahl der Bauernhöfe mit Rinderhaltung im Jahr 2010<br>r … gesamter Rinderbestand auf Bauernhöfen mit Rinderhaltung im Jahr 2010<br><br><b>1)</b> Vervollständigen Sie die nachstehenden Gleichungen durch Eintragen der fehlenden Werte in die dafür vorgesehenen Kästchen.',
 fields:[IN('<span class="b6">I: r =</span>','· b',80,'Faktor in I'),IN('<span class="b6">II: r ·</span>','= 34 · (b –',80,'Faktor in II'),IN('','<span class="b6">)</span>',90,'Zahl in II')],
 grade:a=>{const v=(a.v||[]).map(numP);const A=tol(v[0],28,1e-9),B=tol(v[1],0.922,1e-9),C=tol(v[2],17331,1e-9);if(A&&B&&C)return ok('Richtig: r = 28 · b und r · 0,922 = 34 · (b – 17 331).');if(A&&!B&&tol(v[1],0.078,1e-9))return half('I stimmt. In II: Nach einem Rückgang um 7,8 % bleiben 92,2 %, also Faktor 0,922.');if(A&&!(B&&C))return half('Gleichung I stimmt, Gleichung II noch nicht.');if(B&&C)return half('Gleichung II stimmt. I: 2010 hat jeder Hof im Schnitt 28 Rinder.');return no('Noch nicht. Schreiben Sie für jedes der zwei Jahre eine Gleichung: Bestand = Rinder pro Hof mal Zahl der Höfe.')},
 hints:['2010: durchschnittlich 28 Rinder pro Hof.','2020: Bestand r · 0,922, Höfe b – 17 331, je 34 Rinder.'],sol:'I: r = 28 · b &nbsp; II: r · 0,922 = 34 · (b – 17 331)',expl:'Gesamtbestand = Anzahl der Höfe · Rinder pro Hof. 2010: r = 28b. 2020 ist der Bestand um 7,8 % kleiner (Faktor 0,922), die Zahl der Höfe um 17 331 kleiner, mit 34 Rindern pro Hof.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Jahre, dieselbe Idee</h3>'+HANDBTNS,fig:handStep([['Bestand = Höfe · Rinder pro Hof','Grundidee'],['2010: r = 28 · b','Gleichung I'],['2020: r · 0,922 = 34 · (b – 17 331)','–7,8 %: Faktor 0,922']])}]},
{id:'27c1',label:'c1',type:'input',gk:'AG 4.1*',
 q:'In der nachstehenden nicht maßstabgetreuen Abbildung ist die trapezförmige Grundfläche des Stalles eines bestimmten Bio-Bauernhofs dargestellt (Abmessungen in m).'+q27c()+'Es gilt: tan(α) = 2,5<br><br><b>1)</b> Berechnen Sie den Inhalt der Grundfläche dieses Stalles in m<sup>2</sup>.',
 fields:[IN('<span class="b6">A =</span>','m<sup>2</sup>',90,'Flächeninhalt')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,135,0.01))return ok('Richtig: 135 m².');if(tol(v,270,0.01))return no('Trapezfläche: (a + c) : 2 · h. Haben Sie durch 2 dividiert?');if(tol(v,33.75,0.01)||tol(v,67.5,0.01))return no('Das rechtwinkelige Dreieck rechts hat die waagrechte Seite 2c – c = c, nicht 2c.');return no('Noch nicht. tan(α) = 15 : c.')},
 hints:['Das Dreieck rechts hat die Höhe 15 und die waagrechte Kathete 2c – c = c.','tan(α) = 15 : c = 2,5.'],sol:'c = 6 m, A = (6 + 12) · 15 : 2 = 135 m²',expl:'Im rechtwinkeligen Dreieck rechts gilt tan(α) = 15 : (2c – c) = 15 : c = 2,5, also c = 6. Trapez: (6 + 12) · 15 : 2 = 135 m².',
 walk:()=>[{t:'Das Dreieck finden',html:'<h3>Rechter Winkel</h3><p>Rechts entsteht ein rechtwinkeliges Dreieck mit Höhe 15 und waagrechter Seite 2c – c = c.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(1500,k=>{let s='<path d="M120 250 L480 250 L300 60 L120 60 Z" fill="none" stroke="'+NE+'" stroke-width="2.4"/>';s+='<path d="M300 60 L300 250 L480 250 Z" fill="rgba(255,181,71,'+(0.35*Math.min(1,k*1.5))+')" stroke="'+AM+'" stroke-width="'+(k>.3?3:0)+'"/>';if(k>.5)s+=T(390,272,'c',AM,{a:'middle',w:700})+T(292,160,'15',AM,{a:'end',w:700})+T(450,240,'α',AM,{w:700});s+=T(210,50,'c',NE,{a:'middle'})+T(300,290,'2c',NE,{a:'middle'});el.innerHTML=SV('Trapez mit rechtwinkeligem Dreieck',s)});go();return go}},
  {t:'Händisch',html:'<h3>Rechnen</h3>'+HANDBTNS,fig:handStep([['tan(α) = 15 : c = 2,5','Gegenkathete : Ankathete'],['c = 6',''],['A = (6 + 12) · 15 : 2','Trapez'],['A = 135 m²','']])}]}
]});

/* ================= 28 Hotel ================= */
const K28=t=>0.5*t*Math.exp(-0.8*t);
T2.push({nr:28,teil:2,title:'Hotel',intro:'In einem bestimmten Hotel gibt es insgesamt 120 Gästezimmer.',items:[
{id:'28a1',label:'a1',type:'input',gk:'WS 3.2*',
 q:'In diesem Hotel gibt es zu Silvester jedes Jahr 120 Reservierungen. Aus Erfahrung weiß die Hotelleitung, dass im langjährigen Mittel 4 % der Reservierungen storniert werden. Es wird angenommen, dass die Anzahl der stornierten Reservierungen binomialverteilt ist.<br><br><b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass zu Silvester höchstens 1 Reservierung storniert wird.',
 fields:[IN('<span class="b6">P ≈</span>','',90,'Wahrscheinlichkeit')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');const p0=0.96**120,p1=120*0.04*0.96**119;if(tol(v,p0+p1,0.0006))return ok('Richtig: P(X ≤ 1) ≈ 0,0447.');if(tol(v,p1,0.0006))return no('Höchstens 1 heißt 0 oder 1.');if(tol(v,p0,0.0006))return no('Das ist nur P(X = 0). Dazu kommt P(X = 1).');return no('Noch nicht. X ~ B(120; 0,04), P(X ≤ 1).')},
 hints:['X: Anzahl der Stornierungen, n = 120, p = 0,04.','P(X ≤ 1) = P(X = 0) + P(X = 1).'],sol:'P(X ≤ 1) ≈ 0,0447',expl:'P(X = 0) = 0,96<sup>120</sup> ≈ 0,0075 und P(X = 1) = 120 · 0,04 · 0,96<sup>119</sup> ≈ 0,0372. Zusammen etwa 0,0447.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Binomial(120, 0.04, 1, true)','0.0447']],['true: kumuliert, also P(X ≤ 1).'])},
  {t:'Händisch',html:'<h3>Zwei Summanden</h3>'+HANDBTNS,fig:handStep([['P(X = 0) = 0,96<sup>120</sup> = 0,0075…',''],['P(X = 1) = 120 · 0,04 · 0,96<sup>119</sup> = 0,0372…',''],['P(X ≤ 1) = 0,0447…','']])}]},
{id:'28b1',label:'b1',type:'input',gk:'WS 1.3*',
 q:'In einem bestimmten Jahr gab es in diesem Hotel durchschnittlich 4 100 Nächtigungen pro Monat.<br>In den ersten 6 Monaten dieses Jahres (Jänner bis Juni) gab es durchschnittlich 4 000 Nächtigungen pro Monat.<br>Die nachstehende Tabelle gibt die Anzahl der Nächtigungen für die restlichen Monate dieses Jahres an (n, d ∈ ℕ).<table class="tbl"><tr><th>Monat</th><th>Anzahl der Nächtigungen</th></tr><tr><td>Juli</td><td>4 870</td></tr><tr><td>August</td><td>4 915</td></tr><tr><td>September</td><td>3 680</td></tr><tr><td>Oktober</td><td>3 600</td></tr><tr><td>November</td><td>n</td></tr><tr><td>Dezember</td><td>d</td></tr></table><b>1)</b> Berechnen Sie n + d.',
 fields:[IN('<span class="b6">n + d =</span>','',100,'n + d')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,8135,0.01))return ok('Richtig: n + d = 8 135.');return no('Noch nicht. Jahressumme 12 · 4 100, davon 6 · 4 000 und die vier bekannten Monate abziehen.')},
 hints:['Summe aller Monate: 12 · 4 100 = 49 200.'],sol:'n + d = 8 135',expl:'49 200 – 24 000 – (4 870 + 4 915 + 3 680 + 3 600) = 49 200 – 24 000 – 17 065 = 8 135.',
 walk:()=>[{t:'Händisch',html:'<h3>Summe aus dem Mittel</h3>'+HANDBTNS,fig:handStep([['12 · 4 100 = 49 200','ganzes Jahr'],['6 · 4 000 = 24 000','Jänner bis Juni'],['4 870 + 4 915 + 3 680 + 3 600 = 17 065','Juli bis Oktober'],['n + d = 49 200 – 24 000 – 17 065 = 8 135','']])}]},
{id:'28c1',label:'c1',type:'input',gk:'FA 1.6*',
 q:'Im Wellnessbereich des Hotels befindet sich eine Sauna.<br>Bei einem sogenannten Aufguss wird Wasser mit einem bestimmten Duftöl vermischt und auf heiße Steine gegossen. Die Konzentration des Duftöls in der Luft in Abhängigkeit von der Zeit t nach dem Aufguss kann modellhaft durch die Funktion K: ℝ<sub>0</sub><sup>+</sup> → ℝ<sub>0</sub><sup>+</sup> mit K(t) = 0,5 · t · e<sup>–0,8 · t</sup> beschrieben werden (t nach dem Aufguss in min, K(t) in ml/m<sup>3</sup>).<br>Der Duft ist wahrnehmbar, wenn die Konzentration des Duftöls in der Luft mindestens 0,09 ml/m<sup>3</sup> beträgt.<br><br><b>1)</b> Berechnen Sie, wie viele Minuten lang der Duft gemäß diesem Modell wahrnehmbar ist.',
 fields:[IN('<span class="b6">rund</span>','min',90,'Minuten')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,3.605,0.02))return ok('Richtig: rund 3,6 Minuten.');if(tol(v,3.818,0.02))return no('Das ist der Zeitpunkt, ab dem man nichts mehr riecht. Am Anfang riecht man auch noch nichts: Ziehen Sie t₁ ≈ 0,21 ab.');return no('Noch nicht. K(t) = 0,09 hat zwei Lösungen.')},
 hints:['K(t) = 0,09 hat zwei Lösungen.','Dauer = t₂ – t₁.'],sol:'rund 3,6 min',expl:'K(t) = 0,09 hat die Lösungen t₁ ≈ 0,21 und t₂ ≈ 3,82. Dazwischen ist K(t) ≥ 0,09, also etwa 3,6 Minuten.',
 walk:()=>[{t:'Zwei Schnittpunkte',html:'<h3>Wann über 0,09?</h3><p>Der Graph von K steigt zuerst und fällt dann. Die waagrechte Linie bei 0,09 schneidet ihn zweimal.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:-0.3,x1:7,y0:0,y1:0.26,l:56,r:16,t:16,b:30});const go=()=>anim(1700,k=>{let s=pl.axes([1,2,3,4,5,6,7],[0.05,0.1,0.15,0.2,0.25],'t','K(t)')+'<path d="'+pl.path(K28,0,7*Math.min(1,k*1.4))+'" fill="none" stroke="'+CY+'" stroke-width="3"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0.09)+'" x2="'+pl.sx(7)+'" y2="'+pl.sy(0.09)+'" stroke="'+NE+'" stroke-dasharray="6 5"/>';if(k>.7){[0.2135,3.8182].forEach(t=>s+='<circle cx="'+pl.sx(t)+'" cy="'+pl.sy(0.09)+'" r="7" fill="'+AM+'"/>');s+='<line x1="'+pl.sx(0.2135)+'" y1="'+(pl.sy(0)-8)+'" x2="'+pl.sx(3.8182)+'" y2="'+(pl.sy(0)-8)+'" stroke="'+AM+'" stroke-width="4"/>'+T(pl.sx(2),pl.sy(0)-16,'≈ 3,6 min',AM,{a:'middle',w:700})}el.innerHTML=SV('Konzentration und Schwelle',s)});go();return go}},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['K(t) := 0.5 t exp(-0.8 t)',''],['NLöse(K(t) = 0.09, t)','{t = 0.2135, t = 3.8182}'],['3.8182 - 0.2135','3.6047']],['Funktion definieren.','Zwei Lösungen: Duft beginnt und endet.','Dauer dazwischen.'])}]},
{id:'28c2',label:'c2',type:'lueck',gk:'AN 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'Die Temperatur in der Sauna in Abhängigkeit von der Zeit t kann durch die Funktion T: [0; 15] → ℝ<sup>+</sup>, t ↦ T(t) modelliert werden (t in min, T(t) in °C).<br>Für die zwei Zeitpunkte t<sub>A</sub>, t<sub>B</sub> ∈ (0; 15) mit t<sub>A</sub> &lt; t<sub>B</sub> gilt: T(t<sub>A</sub>) &gt; T(t<sub>B</sub>)<br><br><b>2)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Der Differenzenquotient der Funktion T im Intervall [t<sub>A</sub>; t<sub>B</sub>] gibt in jedem Fall {1} in diesem Intervall an; dieser Differenzenquotient ist in jedem Fall {2}.',g1:['die mittlere Änderungsrate der Temperatur in °C/min','die momentane Änderungsrate der Temperatur in °C/min','die mittlere Temperatur in °C'],g2:['negativ','positiv','gleich null'],ans:[0,0],
 hints:['Differenzenquotient: (T(t<sub>B</sub>) – T(t<sub>A</sub>)) : (t<sub>B</sub> – t<sub>A</sub>).','Zähler negativ, Nenner positiv.'],sol:'① die mittlere Änderungsrate der Temperatur in °C/min &nbsp; ② negativ',
 expl:'Der Differenzenquotient ist die mittlere Änderungsrate. Weil T(t<sub>B</sub>) kleiner als T(t<sub>A</sub>) ist, ist der Zähler negativ, der Nenner t<sub>B</sub> – t<sub>A</sub> positiv.',
 walk:()=>[{t:'Vorzeichen',html:'<h3>Zähler und Nenner</h3>'+HANDBTNS,fig:handStep([['(T(t<sub>B</sub>) – T(t<sub>A</sub>)) : (t<sub>B</sub> – t<sub>A</sub>)','mittlere Änderungsrate'],['Zähler &lt; 0, Nenner &gt; 0','T(t<sub>A</sub>) &gt; T(t<sub>B</sub>), t<sub>A</sub> &lt; t<sub>B</sub>'],['Quotient &lt; 0','negativ']])}]}
]});

window.T2_2025_01=T2;
window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2025-01']={id:'2025-01',date:'10.01.2025',kind:'Nebentermin',tasks:[].concat(window.T1_2025_01.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 10.01.2025 (OpenMath). Aufbau wie m3.js. */
(function(){
const {cv}=PK,vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)',GRID='rgba(31,42,68,.13)';

const E={
A1:{viz:h=>B(h,{W:440,H:120,x0:-1.6,x1:0.6,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zahlengerade von –1 bis 0',init:V=>{V.line(-1.5,1,0.5,1,{an:'',w:1.4,c:GR});[-1,0].forEach(x=>V.text(x,1,String(x).replace('-','–'),{a:'middle',dy:16,fs:11,an:''}))}}),steps:[
 {t:'Beide Mengen',x:'A: alle reellen Zahlen zwischen –1 und 0. B: nur die rationalen. Die Grenzen gehören nicht dazu.',a:V=>{V.line(-1,1,0,1,{c:PEN,w:6});[-1,0].forEach(x=>V.add('<circle cx="'+V.sx(x)+'" cy="'+V.sy(1)+'" r="6" fill="#fff" stroke="'+PEN+'" stroke-width="2.4"/>'))}},
 {t:'B liegt in A, beide in ℂ',x:'Jede rationale Zahl ist reell. ℚ ⊂ ℝ ⊂ ℂ.'},
 {t:'Gegenbeispiele',x:'–0,6 + (–0,7) = –1,3 liegt außerhalb. (–0,5) · (–0,5) = 0,25 ist positiv.',a:V=>{V.pt(-1.3,1,{c:HI,lab:'–1,3',dy:-10});V.pt(0.25,1,{c:HI,lab:'0,25',dy:-10})}}]},
A2:{viz:h=>B(h,{W:380,H:240,x0:0,x1:300,y0:0,y1:190,l:0,r:0,t:0,b:0,label:'Kasten in Kipplage',init:V=>{V.line(10,10,290,10,{an:'',w:2});V.line(10,180,290,180,{an:'',w:2});V.poly([[150,40],[210,40],[210,180],[150,180]],{an:'',c:INK,w:1.6})}}),steps:[
 {t:'Diagonale',x:'Beim Kippen zeigt die Diagonale des Kastens kurz senkrecht nach oben.',a:V=>{V.line(150,180,210,40,{c:PEN,w:3});V.text(188,108,'d',{c:PEN,it:1,dx:6})}},
 {t:'Pythagoras',m:'d<sup>2</sup> = h<sup>2</sup> + 50<sup>2</sup>'},
 {t:'2 cm Abstand',m:'d = H – 2 &nbsp;⇒&nbsp; h = √((H – 2)<sup>2</sup> – 50<sup>2</sup>)',a:V=>{V.line(270,10,270,180,{c:HI,w:2});V.text(274,96,'H',{c:HI,it:1})}}]},
A3:{steps:[
 {t:'Koordinaten der Punkte',x:'Radius 2 cm: A liegt auf der y-Achse, B 6 cm hoch über der x-Achse.',m:'A = (0 | 2 | 0), &nbsp;B = (2 | 0 | 6)'},
 {t:'Spitze minus Schaft',m:vec('AB')+' = B – A = '+cv(2,'–2',6)}]},
A4:{steps:[
 {t:'Komponenten',m:vec('AB')+' = '+cv('–2 – x','y – 3')+' = '+cv(5,6)},
 {t:'Lösen',m:'–2 – x = 5 ⇒ x = –7, &nbsp;y – 3 = 6 ⇒ y = 9'}]},
A5:{steps:[
 {t:'Bedingungen',x:'Ident heißt: gleiche Richtung und ein gemeinsamer Punkt.'},
 {t:'Punkt prüfen',m:cv(2,5,1)+' + t · '+cv(6,0,'–4')+' = '+cv('–10',5,9)+' für t = –2',x:'Die beiden anderen Punkte haben nicht y = 5.'},
 {t:'Richtung prüfen',m:cv('–9',0,6)+' = –1,5 · '+cv(6,0,'–4')}]},
A6:{viz:h=>B(h,{W:380,H:200,x0:0,x1:320,y0:0,y1:150,l:0,r:0,t:0,b:0,label:'Steigungsdreieck der Piste',init:V=>{V.poly([[20,20],[290,20],[290,120]],{an:'',c:INK,w:1.6})}}),steps:[
 {t:'Hypotenuse',x:'Die 4 000 m lange Piste ist die schräge Seite.',a:V=>{V.line(20,20,290,120,{c:PEN,w:4});V.text(150,82,'4 000 m',{c:PEN,dy:14})}},
 {t:'Gegenkathete',m:'2 023 – 673 = 1 350 m',a:V=>{V.line(290,20,290,120,{c:HI,w:4});V.text(294,70,'1 350 m',{c:HI})}},
 {t:'Sinus',m:'sin(α) = '+fr('1 350','4 000')+' ⇒ α ≈ 19,7°'}]},
A7:{steps:[
 {t:'Faktoren',x:'P ist proportional zu ϱ, zu r<sup>2</sup> und zu v<sup>3</sup>.'},
 {t:'Prüfen',m:'v · 3: 3<sup>3</sup> = 27 ✓ &nbsp; ϱ · 0,75, v · 2: 0,75 · 8 = 6 ✓',x:'r · 2, v · 2: 4 · 8 = 32. r · 3, v : 2: 9 : 8. Mehr Dichte, mehr Leistung.'}]},
A8:{steps:[
 {t:'x + h einsetzen',m:'(x + h) + a = f(x) + h &nbsp; a · (x + h) = f(x) + a · h'},
 {t:'Exponentiell und konstant',m:'a<sup>x + h</sup> = a<sup>x</sup> · a<sup>h</sup> &nbsp; f(x + h) = a = f(x)'}]},
A9:{viz:h=>B(h,{W:360,H:300,x0:-7.6,x1:7.6,y0:-5.6,y1:5.6,l:10,r:10,t:10,b:10,label:'Graph von f und mögliche Graphen von g',init:V=>{V.axes([-6,-4,-2,2,4,6],[-4,-2,2,4],'x','y');V.path(x=>0.5*x-1,-7.4,7.4,{an:''})}}),steps:[
 {t:'Steigung von f',x:'Pro Schritt nach rechts steigt f um 0,5.',m:'f(x + 1) – f(x) = 0,5',a:V=>{V.line(2,0,4,0,{c:PEN,w:3});V.line(4,0,4,1,{c:PEN,w:3});V.text(4,0.5,'+1',{c:PEN,dx:6})}},
 {t:'Bedingung für g',m:'g(x + 1) – g(x) &gt; 2 · 0,5 = 1',x:'g braucht eine Steigung größer als 1. Der Startwert ist egal.',a:V=>{V.path(x=>1.5*x-1,-3,4.2,{c:HI,w:3})}}]},
A10:{steps:[
 {t:'Grad 3',x:'f′ ist quadratisch: 0 oder 2 Extremstellen. Mit zwei Extremstellen kann der Graph die x-Achse trotzdem nur einmal schneiden.'},
 {t:'Grad 4',x:'f′ hat Grad 3: 1 oder 3 Extremstellen. Mit genau einer, etwa x<sup>4</sup> – 1, gibt es zwei Nullstellen.'},
 {t:'Was nicht geht',x:'Grad 3 mit genau einer Extremstelle, Grad 4 mit keiner oder genau zwei Extremstellen.'}]},
A11:{steps:[
 {t:'Faktor',m:'24 : 3 = 8 = 2<sup>3</sup>'},
 {t:'Verdopplungen',x:'Drei Verdopplungen in 15 Jahren.',m:'15 : 3 = 5 Jahre'}]},
A12:{viz:h=>B(h,{W:420,H:200,x0:-4.4*Math.PI,x1:4.4*Math.PI,y0:-2.6,y1:2.8,l:10,r:10,t:10,b:10,label:'Sinusgraph',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(x=>-2*Math.sin(x/2),-4.3*Math.PI,4.3*Math.PI,{an:''})}}),steps:[
 {t:'a < 0',x:'sin(b · x) steigt bei 0. Hier fällt der Graph bei 0.',a:V=>{V.pt(0,0,{c:HI});V.arrow(0,0,1.2,-1.2,{c:HI,w:3})}},
 {t:'b < 1',x:'Eine volle Periode reicht von 0 bis 4π. Länger als 2π heißt b &lt; 1.',m:'4π = '+fr('2π','b')+' ⇒ b = '+fr(1,2),a:V=>{V.line(0,-2.3,4*Math.PI,-2.3,{c:PEN,w:3})}}]},
A13:{steps:[
 {t:'Bezugswert',x:'Alter Kontostand 187,50 €.'},
 {t:'Relative Änderung',m:fr('37,50','187,50')+' = 0,2 = 20 %'}]},
A14:{viz:h=>B(h,{W:340,H:260,x0:-0.2,x1:3.2,y0:-0.3,y1:5.8,l:24,r:10,t:10,b:20,label:'Sekante durch P',init:V=>{V.axes([1,2,3],[1,2,3,4,5],'x','f(x)');V.path(x=>1+4*x-x*x,0,3,{an:''});V.pt(0,1,{lab:'P',an:''})}}),steps:[
 {t:'Sekante mit Steigung 2',x:'Der Differenzenquotient ist die Steigung der Sekante PQ.',a:V=>{V.line(0,1,2.4,5.8,{c:PEN,w:2.4})}},
 {t:'Schnitt mit dem Graphen',m:fr('f(2) – 1',2)+' = '+fr('5 – 1',2)+' = 2',a:V=>{V.pt(2,5,{c:HI,lab:'Q = (2 | 5)'})}}]},
A15:{steps:[
 {t:'Regeln',m:'h′(x) = f′(x) + 2 · g′(x)'},
 {t:'Einsetzen',m:'h′(2) = 3 + 2 · (–2) = –1'}]},
A16:{viz:h=>B(h,{W:340,H:260,x0:-2.6,x1:2.6,y0:-2.6,y1:3,l:10,r:10,t:10,b:10,label:'F, f und f′',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(x=>0.125*x**4-0.75*x*x+0.6,-2.55,2.55,{an:''})}}),steps:[
 {t:'Extremstellen von F',x:'Wo F waagrecht ist, hat f eine Nullstelle.',a:V=>{[-1.732,0,1.732].forEach(x=>V.pt(x,0.125*x**4-0.75*x*x+0.6,{c:HI}));V.path(x=>0.5*x**3-1.5*x,-2.3,2.3,{c:PEN})}},
 {t:'NEW',x:'Die Extremstellen von f bei ±1 sind die Nullstellen von f′.',a:V=>{V.path(x=>1.5*x*x-1.5,-1.85,1.85,{c:HI})}}]},
A17:{viz:h=>B(h,{W:340,H:260,x0:-4.5,x1:4.5,y0:-5.6,y1:3.6,l:10,r:10,t:10,b:10,label:'Graph von f′',init:V=>{V.axes([-4,-2,2,4],[-4,-2,2],'x','f′(x)');V.path(x=>0.12*x*x*(x+3.9)*(x-3),-4.4,3.6,{an:''})}}),steps:[
 {t:'Monotonie',x:'Auf (–4; 0) ist f′ negativ, bei 0 berührt f′ nur die Achse. f fällt dort streng.',a:V=>{V.line(-3.9,0,0,0,{c:PEN,w:5})}},
 {t:'Wendestellen',x:'f′ hat drei Extremstellen. Das sind die Wendestellen von f.',a:V=>{[[-3.05,-5.06],[0,0],[2.03,-2.9]].forEach(p=>V.pt(p[0],p[1],{c:HI}))}},
 {t:'Bei x = 0',x:'Kein Vorzeichenwechsel von f′, also keine Extremstelle.'}]},
A18:{viz:h=>B(h,{W:340,H:300,x0:-4.6,x1:4.6,y0:-4.6,y1:4.6,l:10,r:10,t:10,b:10,label:'Abschnittsweise lineare Funktion',init:V=>{V.axes([-4,-2,2,4],[-4,-2,2,4],'x','f(x)');V.poly([[-4,-1],[-1,-1],[0,0]],{open:1,an:'',w:2.4})}}),steps:[
 {t:'Fläche links',m:'∫<sub>–4</sub><sup>0</sup> f(x) dx = –3 – 0,5 = –3,5',a:V=>{V.poly([[-4,0],[-4,-1],[-1,-1],[0,0]],{fill:'rgba(180,83,42,.25)',c:HI})}},
 {t:'Fläche rechts',m:'2,5 – (–3,5) = 6'},
 {t:'Ein möglicher Graph',x:'Trapez mit Höhe 3: 1,5 + 3 + 1,5 = 6.',a:V=>{V.poly([[0,0],[1,3],[2,3],[3,0],[4,0]],{open:1,c:PEN,w:3});V.poly([[0,0],[1,3],[2,3],[3,0]],{fill:'rgba(31,79,191,.18)',c:'none'})}}]},
A19:{steps:[
 {t:'Pro Gruppe',x:'Anteil der Gruppe an allen mal Anteil „Sehr gut“ in der Gruppe.'},
 {t:'Addieren',m:'0,26 · 0,15 + 0,27 · 0,18 + 0,25 · 0,12 + 0,22 · 0,32 = 0,188'}]},
A20:{steps:[
 {t:'Median und Modus',x:'Der 6. von 11 Werten ist b. a + 3 kommt dreimal vor.'},
 {t:'Spannweite',m:'(b + 6) – a'},
 {t:'Mittel',m:fr('2a + 3(a + 3) + 2b + (b + 1) + 2(b + 2) + (b + 6)',11)+' = '+fr('5a + 6b + 20',11)}]},
A21:{viz:h=>B(h,{W:380,H:140,x0:25,x1:95,y0:0,y1:3,l:10,r:10,t:6,b:6,label:'Boxplot',init:V=>{V.line(30,0.5,92,0.5,{an:'',w:1.4});[30,40,50,60,70,80,90].forEach(x=>V.text(x,0.5,x,{a:'middle',dy:14,fs:10,an:''}))}}),steps:[
 {t:'Quartile',x:'„Mindestens 75 % haben 50 °C oder mehr“ und „mindestens 25 % haben 50 °C oder weniger“: q₁ = 50.',a:V=>{V.line(50,1.2,50,2.6,{c:PEN,w:3})}},
 {t:'Median, Minimum',a:V=>{V.line(60,1.2,60,2.6,{c:PEN,w:3});V.line(40,1.9,50,1.9,{c:PEN,w:2});V.line(40,1.6,40,2.2,{c:PEN,w:2})}},
 {t:'q₃ = Maximum = 90',x:'Die Box endet bei 90, es gibt keinen rechten Fühler.',a:V=>{V.poly([[50,1.2],[90,1.2],[90,2.6],[50,2.6]],{c:HI,w:3})}}]},
A22:{steps:[
 {t:'Vier Fehlversuche',m:'('+fr(19,20)+')<sup>4</sup>'},
 {t:'Dann der Treffer',m:'('+fr(19,20)+')<sup>4</sup> · '+fr(1,20)+' ≈ 0,0407 ≈ 4,1 %'}]},
A23:{steps:[
 {t:'Bedingung',x:'Alle Wahrscheinlichkeiten einer Verteilung ergeben zusammen 1.'},
 {t:'Ablesen',m:'0,1 + 0,2 + 0,4 + 0,3 + 0,1 = 1,1 ≠ 1'}]},
A24:{steps:[
 {t:'Klammer entschlüsseln',m:'0,25 · 0,75<sup>9</sup> · 10 = P(X = 9), &nbsp;0,75<sup>10</sup> = P(X = 10)',x:'X: Anzahl der Personen mit Nebenwirkungen.'},
 {t:'Gegenereignis',m:'1 – P(X ≥ 9) = P(X ≤ 8)',x:'Bei höchstens 8 der 10 Personen treten Nebenwirkungen auf.'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2025-01'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
