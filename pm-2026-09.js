/* Maturatrainer · Probematura Nebentermin 22. September 2026
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. */
(function(){
const {fr,sqrt,vec,X,P,num,expr,fmt,anim,fly,RM}=OM;
const {cv,ok,no,half,inr,IN,ARW,svgPt,dragOn,binom}=PK;
const INK='#1F2A44',PEN='#1F4FBF';
const numP=s=>{const v=num(String(s||'').replace(/\.(?=\d{3}(\D|$))/g,''));return /%/.test(String(s||''))?v/100:v};
const T1=[];

/* 1 */
T1.push({nr:1,title:'Orangensaft',items:[{id:'A1',type:'lueck',gk:'AG 2.5*',pm:'[0 / ½ / 1 P.]',
 q:'Marc mischt a Liter Orangensaft mit einem Zuckergehalt von 54 g/L und b Liter Orangensaft mit einem Zuckergehalt von 136 g/L. Er erhält c Liter dieser Mischung, deren Zuckergehalt 87 g/L beträgt (a, b, c ∈ ℝ<sup>+</sup>).<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine in jedem Fall richtige Aussage entsteht.',
 sentence:'Zur Berechnung von a und b bei gegebenem c können die Gleichungen {1} und {2} verwendet werden.',
 g1:['b = 87 + a','b = c – a','b = a + c'],
 g2:[fr(1,54)+' · a + '+fr(1,136)+' · b = '+fr(1,87)+' · c','54 · a + 136 · b = c','54 · a + 136 · b = 87 · c'],ans:[1,2],
 hints:['Eine Gleichung zählt Liter, die andere zählt Gramm Zucker.'],
 sol:'① b = c – a &nbsp;&nbsp; ② 54 · a + 136 · b = 87 · c',
 expl:'Liter: a + b = c, also b = c – a. Zucker: In a Litern stecken 54 · a Gramm, in b Litern 136 · b Gramm, in der Mischung 87 · c Gramm. Die Zuckermenge bleibt beim Mischen gleich.'}]});

/* 2 */
const G2={A:[6,4],B:[10,2],C:[10,6]},refl=p=>[17-p[1],17-p[0]];
function fig2(show){const pl=P({W:440,H:310,x0:-0.6,x1:18.6,y0:-0.6,y1:12.6,l:26,r:10,t:10,b:24});const xs=[],ys=[];for(let i=0;i<=18;i++)xs.push(i);for(let i=0;i<=12;i++)ys.push(i);
  let s='<svg viewBox="0 0 440 310" style="max-width:440px;margin:10px auto" role="img" aria-label="Dreieck ABC und Gerade g im Koordinatensystem">'+pl.axes(xs,ys,'x','y',true);
  s+='<line x1="'+pl.sx(4.6)+'" y1="'+pl.sy(12.4)+'" x2="'+pl.sx(18.3)+'" y2="'+pl.sy(-1.3)+'" stroke="'+INK+'" stroke-width="1.8"/><text x="'+(pl.sx(8)+6)+'" y="'+(pl.sy(9)-2)+'" font-size="13" font-style="italic" fill="'+INK+'">g</text>';
  const tri=(ps,c,w,dash)=>'<path d="M'+ps.map(p=>pl.sx(p[0])+' '+pl.sy(p[1])).join(' L')+' Z" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="5 4"':'')+'/>'+ps.map(p=>'<circle cx="'+pl.sx(p[0])+'" cy="'+pl.sy(p[1])+'" r="3.5" fill="'+c+'"/>').join('');
  s+=tri([G2.A,G2.B,G2.C],INK,1.8);
  [['A',G2.A,-14,-4],['B',G2.B,6,-4],['C',G2.C,-12,-6]].forEach(l=>s+='<text x="'+(pl.sx(l[1][0])+l[2])+'" y="'+(pl.sy(l[1][1])+l[3])+'" font-size="13" font-style="italic" fill="'+INK+'">'+l[0]+'</text>');
  if(show){const A1=refl(G2.A),B1=refl(G2.B),C1=refl(G2.C);s+=tri([A1,B1,C1],PEN,2,true);
    [['A₁',A1,6,-4],['B₁',B1,6,4],['C₁',C1,-22,-4]].forEach(l=>s+='<text x="'+(pl.sx(l[1][0])+l[2])+'" y="'+(pl.sy(l[1][1])+l[3])+'" font-size="13" font-style="italic" fill="'+PEN+'">'+l[0]+'</text>');
    s+=ARW(pl.sx(10),pl.sy(2),pl.sx(15)-4,pl.sy(7)+4,'#B4532A',2.2)}
  return s+'</svg>'}
T1.push({nr:2,title:'Spiegeln',items:[{id:'A2',gk:'AG 3.2*',pm:'[0 / ½ / 1 P.]',
 q:'In der nachstehenden Abbildung sind ein Dreieck mit den Eckpunkten A, B und C sowie die Gerade g dargestellt. Die gekennzeichneten Punkte haben ganzzahlige Koordinaten.'+fig2(false)+'Es gilt:<br>Der Punkt A<sub>1</sub> ist symmetrisch zum Punkt A bezüglich g,<br>der Punkt B<sub>1</sub> ist symmetrisch zum Punkt B bezüglich g,<br>der Punkt C<sub>1</sub> ist symmetrisch zum Punkt C bezüglich g.<br><br><b>Aufgabenstellung:</b><br>Tragen Sie die fehlenden Koordinaten in die dafür vorgesehenen Kästchen ein.',
 widget(el,a,ch,lock){a.v=a.v||[];const box=i=>'<input class="inp" data-i="'+i+'" style="width:64px;text-align:center" inputmode="decimal" aria-label="'+['x-Koordinate von A1','y-Koordinate von A1','obere Komponente von BB1','untere Komponente von BB1'][i]+'"'+(lock?' disabled':'')+'>';
   el.innerHTML='<div class="ans" style="display:flex;flex-direction:column;gap:14px;align-items:flex-start"><span class="b6" style="display:inline-flex;align-items:center;gap:6px">A<sub>1</sub> = ( '+box(0)+' | '+box(1)+' )</span><span class="b6" style="display:inline-flex;align-items:center;gap:6px">'+vec('BB<sub>1</sub>')+' = '+cv(box(2),box(3))+'</span></div>';
   el.querySelectorAll('input').forEach(inp=>{inp.value=a.v[+inp.dataset.i]||'';inp.oninput=()=>{a.v[+inp.dataset.i]=inp.value;ch()}})},
 grade:a=>{const v=(a.v||[]).map(num);if(v.every(isNaN))return no('Noch nichts eingetragen.');const p1=v[0]===13&&v[1]===11,p2=v[2]===5&&v[3]===5;
   if(p1&&p2)return ok('Beides richtig.');if(!p2&&v[2]===15&&v[3]===7)return half('A₁ passt. Beim Vektor steht der Punkt B₁ = (15|7), gefragt ist aber der Pfeil von B nach B₁.');return [(p1?.5:0)+(p2?.5:0),p1?'A₁ richtig, der Vektor noch nicht.':p2?'Der Vektor stimmt, A₁ noch nicht.':'Noch nicht.']},
 hints:['g geht durch (5|12) und (17|0). Jeder Schritt nach rechts geht einen nach unten.','Spiegeln an x + y = 17 vertauscht die Abstände: (x|y) wird zu (17 – y | 17 – x).'],
 sol:'A<sub>1</sub> = (13 | 11) &nbsp;&nbsp; '+vec('BB<sub>1</sub>')+' = '+cv(5,5),
 expl:'g hat die Gleichung x + y = 17. Der Spiegelpunkt von (x|y) ist (17 – y | 17 – x): A = (6|4) wird zu (13|11), B = (10|2) zu (15|7). Der Vektor von B nach B<sub>1</sub> ist (15 – 10 | 7 – 2), also '+cv(5,5)+'. Er steht normal auf g, wie es beim Spiegeln sein muss.',
 solFig:el=>{el.innerHTML='<div class="paperq" style="padding:10px">'+fig2(true)+'</div>'}}]});

/* 3 */
T1.push({nr:3,title:'Vektoren im Raum',items:[{id:'A3',type:'mc',gk:'AG 3.3*',
 q:'Gegeben ist der Vektor '+vec('a')+' = '+cv(1,'–2',3)+'.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Der Vektor '+cv(2,'–4',6)+' ist parallel zum Vektor '+vec('a')+'.','Der Vektor '+cv('–2','–4','–6')+' ist parallel zum Vektor '+vec('a')+'.','Der Vektor '+cv(1,'–4',9)+' ist parallel zum Vektor '+vec('a')+'.','Der Vektor '+cv('–1','–2','–3')+' ist gleich lang wie der Vektor '+vec('a')+'.','Der Vektor '+cv(2,'–2',6)+' ist doppelt so lang wie der Vektor '+vec('a')+'.'],right:[0,3],
 hints:['Parallel heißt: ein Vielfaches. Alle drei Komponenten mit derselben Zahl.','Länge: Wurzel aus der Summe der Quadrate. Vorzeichen spielen beim Quadrieren keine Rolle.'],
 sol:cv(2,'–4',6)+' ist parallel zu '+vec('a')+'; '+cv('–1','–2','–3')+' ist gleich lang wie '+vec('a')+'.',
 expl:cv(2,'–4',6)+' = 2 · '+vec('a')+'. Bei '+cv('–2','–4','–6')+' bräuchte man –2 für die erste und 2 für die zweite Komponente, das geht nicht. |'+vec('a')+'| = '+sqrt('1 + 4 + 9')+' = '+sqrt(14)+', und '+cv('–1','–2','–3')+' hat ebenfalls '+sqrt(14)+'. '+cv(2,'–2',6)+' hat die Länge '+sqrt(44)+', doppelt so lang wäre '+sqrt(56)+'.'}]});

/* 4 */
T1.push({nr:4,title:'Normalvektor',items:[{id:'A4',type:'input',gk:'AG 3.5*',
 q:'Gegeben sind die zwei Vektoren '+vec('a')+' = '+cv(4,2)+' und '+vec('b')+' = '+cv('–4','b<sub>2</sub>')+' mit b<sub>2</sub> ∈ ℝ.<br><br>Die beiden Vektoren '+vec('a')+' und '+vec('b')+' stehen normal aufeinander.<br><br><b>Aufgabenstellung:</b><br>Geben Sie b<sub>2</sub> an.',
 fields:[IN('<span class="b6">b<sub>2</sub> =</span>','',110,'b2')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===8)return ok('Richtig: b₂ = 8.');if(v===-8)return no('Vorzeichen prüfen: 4 · (–4) + 2 · b₂ = 0.');if(v===2)return no('Das wäre parallel gedacht. Normal heißt: Skalarprodukt null.');return no('Noch nicht.')},
 hints:['Normal heißt: Skalarprodukt gleich null.'],sol:'b<sub>2</sub> = 8',
 expl:vec('a')+' · '+vec('b')+' = 4 · (–4) + 2 · b<sub>2</sub> = 0, also 2 · b<sub>2</sub> = 16 und b<sub>2</sub> = 8.'}]});

/* 5 */
function fig5(hi){const P0=[40,170],Q=[112,170],R=[112,40],S=[240,40];const L=(a,b,c,w)=>'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+(c||INK)+'" stroke-width="'+(w||1.8)+'"/>';
  let s='<svg viewBox="0 0 280 200" style="max-width:300px;margin:10px auto" role="img" aria-label="Zwei rechtwinkelige Dreiecke mit gemeinsamer Seite y">';
  if(hi==='lo')s+='<path d="M40 170 L112 170 L112 40 Z" fill="rgba(31,79,191,.14)"/>';if(hi==='up')s+='<path d="M112 170 L112 40 L240 40 Z" fill="rgba(180,83,42,.14)"/>';
  s+=L(P0,Q)+L(Q,R)+L(R,S)+L(P0,R)+L(Q,S);
  s+='<path d="M64 170 A24 24 0 0 0 52.8 149.7" fill="none" stroke="'+INK+'"/><path d="M216 40 A24 24 0 0 0 220 53.5" fill="none" stroke="'+INK+'"/><path d="M100 170 L100 158 L112 158" fill="none" stroke="'+INK+'"/><path d="M112 52 L124 52 L124 40" fill="none" stroke="'+INK+'"/>';
  s+='<g font-size="13" font-style="italic" fill="'+INK+'"><text x="68" y="162">α</text><text x="200" y="56">β</text><text x="72" y="190">x</text><text x="118" y="110">y</text><text x="172" y="32">z</text></g>';
  return s+'</svg>'}
T1.push({nr:5,title:'Dreiecke',items:[{id:'A5',type:'input',gk:'AG 4.1*',
 q:'Die nachstehende Abbildung zeigt zwei rechtwinkelige Dreiecke. Die beiden Dreiecke haben die Seite y gemeinsam.'+fig5()+'<b>Aufgabenstellung:</b><br>Stellen Sie eine Formel zur Berechnung der Seitenlänge x auf. Verwenden Sie dabei die Winkel α und β und die Seitenlänge z.',
 fields:[IN('<span class="b6">x =</span>','',260,'Formel für x',{text:1,ph:'z. B. z·tan(β)'})],
 grade:a=>{const f=expr((a.v||[])[0],['a','b','z'],{'α':'a','β':'b','alpha':'a','beta':'b'});if(!f)return no('Die Formel kann ich nicht lesen. Schreiben Sie z. B. z·tan(β)/tan(α).');
   const T=[[0.6,0.9,3],[1.1,0.4,5],[0.8,1.2,2]],good=T.every(([A,B,Z])=>Math.abs(f({a:A,b:B,z:Z})-Z*Math.tan(B)/Math.tan(A))<1e-6);if(good)return ok('Richtig: x = z · tan(β) / tan(α).');
   if(T.every(([A,B,Z])=>Math.abs(f({a:A,b:B,z:Z})-Z*Math.tan(A)/Math.tan(B))<1e-6))return no('α und β sind vertauscht. Im Dreieck mit α ist x die Ankathete.');return no('Noch nicht.')},
 hints:['Rechnen Sie zuerst y aus dem oberen Dreieck aus.','Oben: tan(β) = y / z. Unten: tan(α) = y / x.'],
 sol:'x = '+fr('z · tan(β)','tan(α)'),
 expl:'Oberes Dreieck: tan(β) = '+fr('y','z')+', also y = z · tan(β). Unteres Dreieck: tan(α) = '+fr('y','x')+', also x = '+fr('y','tan(α)')+'. Einsetzen ergibt x = '+fr('z · tan(β)','tan(α)')+'.',
 solFig:el=>{el.innerHTML='<div class="paperq" style="padding:10px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center"><div>'+fig5('up')+'</div><div>'+fig5('lo')+'</div></div>'}}]});

/* 6 */
function fig6(deg,show){const c=150,R=110,rad=d=>d*Math.PI/180,pt=(d,r)=>[c+(r||R)*Math.cos(rad(d)),c-(r||R)*Math.sin(rad(d))];const [px,py]=pt(73);
  const arc=(r,a1,a2)=>{const p1=pt(a1,r),p2=pt(a2,r);return 'M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' A'+r+' '+r+' 0 '+(a2-a1>180?1:0)+' 0 '+p2[0].toFixed(1)+' '+p2[1].toFixed(1)};
  let s='<svg viewBox="0 0 300 300" style="max-width:300px;margin:10px auto;touch-action:none" role="img" aria-label="Einheitskreis mit dem Winkel 73 Grad'+(deg!=null?' und dem eingezeichneten Winkel '+Math.round(deg)+' Grad':'')+'">';
  [-1,-0.5,0.5,1].forEach(v=>{s+='<line x1="'+(c+v*R)+'" y1="20" x2="'+(c+v*R)+'" y2="280" stroke="rgba(31,42,68,.14)"/><line x1="20" y1="'+(c-v*R)+'" x2="280" y2="'+(c-v*R)+'" stroke="rgba(31,42,68,.14)"/>'});
  s+='<circle cx="'+c+'" cy="'+c+'" r="'+R+'" fill="none" stroke="'+INK+'" stroke-width="1.8"/><line x1="20" y1="'+c+'" x2="285" y2="'+c+'" stroke="'+INK+'"/><line x1="'+c+'" y1="290" x2="'+c+'" y2="15" stroke="'+INK+'"/>';
  s+='<line x1="'+c+'" y1="'+c+'" x2="'+px+'" y2="'+py+'" stroke="'+INK+'" stroke-width="1.6"/><line x1="'+px+'" y1="'+py+'" x2="'+px+'" y2="'+c+'" stroke="'+INK+'" stroke-width="1.6"/><path d="'+arc(20,0,73)+'" fill="none" stroke="'+INK+'"/><text x="'+(c+16)+'" y="'+(c-6)+'" font-size="10" fill="'+INK+'">73°</text>';
  if(show){const [qx,qy]=pt(107);s+='<line x1="'+px+'" y1="'+py+'" x2="'+qx+'" y2="'+qy+'" stroke="#B4532A" stroke-dasharray="4 4"/>'}
  if(deg!=null){const [qx,qy]=pt(deg);s+='<path d="'+arc(34,0,deg)+'" fill="none" stroke="'+PEN+'" stroke-width="2"/><line x1="'+c+'" y1="'+c+'" x2="'+qx+'" y2="'+qy+'" stroke="'+PEN+'" stroke-width="2.6" stroke-linecap="round"/><circle cx="'+qx+'" cy="'+qy+'" r="6" fill="'+PEN+'"/>';const [lx,ly]=pt(deg/2,48);s+='<text x="'+(lx-4)+'" y="'+(ly+4)+'" font-size="14" font-style="italic" fill="'+PEN+'">α</text>'}
  s+='<g font-size="11" fill="'+INK+'"><text x="'+(c+R+4)+'" y="'+(c+14)+'">1</text><text x="'+(c-R-14)+'" y="'+(c+14)+'">–1</text><text x="'+(c+5)+'" y="'+(c-R-4)+'">1</text><text x="'+(c+5)+'" y="'+(c+R+14)+'">–1</text><text x="'+(c+R/2-8)+'" y="'+(c+14)+'">0,5</text><text x="'+(c-R/2-14)+'" y="'+(c+14)+'">–0,5</text><text x="280" y="'+(c-8)+'" font-style="italic">x</text><text x="'+(c+6)+'" y="22" font-style="italic">y</text></g>';
  return s+'</svg>'}
T1.push({nr:6,title:'Sinus im Einheitskreis',items:[{id:'A6',gk:'AG 4.2*',
 q:'Im unten stehenden Einheitskreis ist ein Winkel von 73° eingezeichnet.<br><br>Für den Winkel α mit 90° &lt; α &lt; 360° gilt: sin(α) = sin(73°)<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie im nachstehenden Einheitskreis den Winkel α ein. <span style="opacity:.7">(Auf den Kreis tippen oder ziehen.)</span>',
 widget(el,a,ch,lock){const draw=()=>{el.innerHTML=fig6(a.deg)+(lock?'':'<div class="wbtns"><button type="button" data-d="-1">− 1°</button><button type="button" data-d="1">+ 1°</button></div>');const svg=el.querySelector('svg');
   dragOn(svg,lock,([x,y])=>{let d=Math.round(Math.atan2(150-y,x-150)*180/Math.PI);if(d<0)d+=360;if(d!==a.deg){a.deg=d;ch();draw()}});
   el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{a.deg=((a.deg==null?90:a.deg)+(+b.dataset.d)+360)%360;ch();draw()})};draw()},
 grade:a=>{const d=a.deg;if(d==null)return no('Noch kein Winkel eingezeichnet.');if(inr(d,104,110))return ok('Richtig: α = 107°.');if(inr(d,70,76))return no('Das ist der gegebene Winkel. α muss größer als 90° sein.');if(d>180)return no('Unterhalb der x-Achse ist der Sinus negativ. sin(73°) ist positiv.');return no('Noch nicht. Der Punkt muss auf derselben Höhe liegen wie beim 73°-Winkel.')},
 hints:['Der Sinus ist die y-Koordinate des Punkts am Kreis.','Gleiche Höhe wie der 73°-Punkt, aber links von der y-Achse.'],
 sol:'α = 180° – 73° = 107°',
 expl:'sin(α) ist die Höhe des Punkts am Einheitskreis. Dieselbe Höhe hat genau ein zweiter Punkt: das Spiegelbild an der y-Achse. Dorthin gehört der Winkel 180° – 73° = 107°.',
 solFig:el=>{el.innerHTML='<div class="paperq" style="padding:10px">'+fig6(107,true)+'</div>'}}]});

/* 7 */
T1.push({nr:7,title:'Eigenschaften von Funktionen',items:[{id:'A7',type:'zuord',gk:'FA 1.9*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind vier Eigenschaften von Funktionstypen und Funktionsgleichungen mit Parametern der sechs Funktionen f<sub>1</sub>, f<sub>2</sub>, f<sub>3</sub>, f<sub>4</sub>, f<sub>5</sub>, f<sub>6</sub>.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Eigenschaften jeweils die zugehörige Funktionsgleichung aus A bis F zu.',
 rows:[['Alle Funktionen dieses Typs weisen bei Zunahme des Arguments um 1 jeweils eine konstante absolute Änderung der zugehörigen Funktionswerte auf.','E'],['Alle Funktionen dieses Typs weisen bei Zunahme des Arguments um 1 jeweils eine konstante relative Änderung der zugehörigen Funktionswerte auf.','D'],['Alle Funktionen dieses Typs sind periodisch.','A'],['Die Graphen aller Funktionen dieses Typs sind symmetrisch bezüglich der senkrechten Achse.','C']],
 opts:[['A','f<sub>1</sub>: ℝ → ℝ, f<sub>1</sub>(x) = a · sin(x) mit a ≠ 0'],['B','f<sub>2</sub>: ℝ → ℝ, f<sub>2</sub>(x) = a · x³ + c mit a ≠ 0 und c ∈ ℝ'],['C','f<sub>3</sub>: ℝ → ℝ, f<sub>3</sub>(x) = a · x² + c mit a ≠ 0 und c ∈ ℝ'],['D','f<sub>4</sub>: ℝ → ℝ<sup>+</sup>, f<sub>4</sub>(x) = a · b<sup>x</sup> mit a &gt; 0 und b &gt; 1'],['E','f<sub>5</sub>: ℝ → ℝ, f<sub>5</sub>(x) = k · x + d mit k ≠ 0 und d ∈ ℝ'],['F','f<sub>6</sub>: ℝ\\{0} → ℝ, f<sub>6</sub>(x) = '+fr('a','x')+' mit a ≠ 0']],
 hints:['Konstante absolute Änderung: immer dasselbe dazu. Konstante relative Änderung: immer mit demselben Faktor mal.'],
 sol:'absolut → E &nbsp; relativ → D &nbsp; periodisch → A &nbsp; symmetrisch zur senkrechten Achse → C',
 expl:'Linear (E): pro Schritt kommt k dazu. Exponentiell (D): pro Schritt wird mit b multipliziert. Sinus (A) wiederholt sich alle 2π. a · x² + c (C) hat nur gerade Potenzen, daher f(–x) = f(x). B und F sind punktsymmetrisch zum Ursprung bzw. bei B zu (0|c).'}]});

/* 8 */
T1.push({nr:8,title:'Lineare Funktion',items:[{id:'A8',type:'input',gk:'FA 2.2',
 q:'Gegeben ist eine lineare Funktion f mit f(x) = k · x + d mit k ≠ 0 und d ∈ ℝ. Der Graph von f verläuft durch den Punkt B = (b | f(b)) mit b ∈ ℝ.<br><br>Es gilt: f(b) – f(–6) = 4 · k<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie b.',
 fields:[IN('<span class="b6">b =</span>','',110,'b')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===-2)return ok('Richtig: b = –2.');if(v===-10)return no('Vorzeichen prüfen: f(b) – f(–6) = k · (b + 6).');if(v===10)return no('Noch nicht. Rechnen Sie k · b + d – (k · (–6) + d) aus.');return no('Noch nicht.')},
 hints:['Bei einer linearen Funktion wächst f um k pro Schritt nach rechts.'],sol:'b = –2',
 expl:'f(b) – f(–6) = k · b + d – (–6k + d) = k · (b + 6). Das soll 4k sein, also b + 6 = 4 und b = –2. Anschaulich: Von –6 aus vier Schritte nach rechts, jeder bringt k.'}]});

/* 9 */
function fig9(){const pl=P({W:360,H:330,x0:-3.2,x1:3.6,y0:-2.6,y1:3.6,l:10,r:10,t:10,b:10});const f=x=>-2*x**4+1,g=x=>x**3;
  return '<svg viewBox="0 0 360 330" style="max-width:340px;margin:10px auto" role="img" aria-label="Graphen der Potenzfunktionen f und g">'+pl.axes([-3,-2,-1,1,2,3],[-2,-1,1,2,3],'x','f(x), g(x)',true).replace(/>(-?\d)<\/text>/g,(m,v)=>(v==='1'?m:'></text>'))+'<path d="'+pl.path(f,-1.15,1.15)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/><path d="'+pl.path(g,-1.35,1.52)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/><text x="'+(pl.sx(-0.85)-14)+'" y="'+pl.sy(0.55)+'" font-size="13" font-style="italic" fill="'+INK+'">f</text><text x="'+(pl.sx(1.3)+8)+'" y="'+pl.sy(2.4)+'" font-size="13" font-style="italic" fill="'+INK+'">g</text><text x="'+(pl.sx(0)-12)+'" y="'+(pl.sy(0)+14)+'" font-size="11" fill="'+INK+'">0</text></svg>'}
T1.push({nr:9,title:'Potenzfunktionen',items:[{id:'A9',type:'lueck',gk:'FA 3.2*',pm:'[0 / ½ / 1 P.]',
 q:'In der unten stehenden Abbildung sind die Graphen der Potenzfunktionen f und g dargestellt.<br><br>Es gilt:<br>f(x) = a · x<sup>4</sup> + b mit a ∈ ℤ\\{0} und b ∈ ℤ<br>g(x) = c · x<sup>3</sup> + d mit c ∈ ℤ\\{0} und d ∈ ℤ'+fig9()+'<b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für die Parameter a, b, c und d gilt: {1} und {2}.',g1:['a = –2 · c','a = 2 · c','a = –c'],g2:['b = d','b = d + 1','b = d – 1'],ans:[0,1],
 hints:['Lesen Sie b und d bei x = 0 ab.','Setzen Sie dann x = 1 ein: g(1) = c + d, f(1) = a + b.'],
 sol:'① a = –2 · c &nbsp;&nbsp; ② b = d + 1',
 expl:'Bei x = 0: f(0) = b = 1 und g(0) = d = 0, also b = d + 1. Bei x = 1: g(1) = c = 1. f geht durch (–1|–1), also a + 1 = –1 und a = –2. Damit a = –2 · c.'}]});

/* 10 */
function fig10(k){const pl=P({W:180,H:150,x0:0,x1:2.1,y0:0,y1:17.5,l:30,r:8,t:8,b:20});const ys=[];for(let i=1;i<=17;i++)ys.push(i);let s='<svg viewBox="0 0 180 150" style="width:180px;display:block" role="img" aria-label="Graph einer Exponentialfunktion">';
  ys.forEach(v=>s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(v)+'" x2="'+pl.sx(2.1)+'" y2="'+pl.sy(v)+'" stroke="rgba(31,42,68,.16)"/>');
  [0.5,1,1.5,2].forEach(v=>s+='<line x1="'+pl.sx(v)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(v)+'" y2="'+(pl.sy(0)+4)+'" stroke="'+INK+'"/><text x="'+pl.sx(v)+'" y="'+(pl.sy(0)+14)+'" font-size="9" text-anchor="middle" fill="'+INK+'">'+String(v).replace('.',',')+'</text>');
  s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(2.1)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(17.5)+'" stroke="'+INK+'"/><text x="'+(pl.sx(0)-3)+'" y="'+(pl.sy(1)+3)+'" font-size="9" text-anchor="end" fill="'+INK+'">f(0)</text><text x="'+(pl.sx(0)-3)+'" y="'+(pl.sy(0)+12)+'" font-size="9" text-anchor="end" fill="'+INK+'">0</text>';
  return s+'<path d="'+pl.path(t=>k**t,0,Math.min(2.1,Math.log(17.4)/Math.log(k)))+'" fill="none" stroke="'+INK+'" stroke-width="2"/></svg>'}
const tab10=(t,v)=>'<table style="border-collapse:collapse;font-size:14px;margin:2px 0"><tr><th style="border:1px solid #1F2A44;padding:2px 8px;font-weight:400;font-style:italic">t</th><th style="border:1px solid #1F2A44;padding:2px 8px;font-weight:400;font-style:italic">f(t)</th></tr><tr><td style="border:1px solid #1F2A44;padding:2px 8px">0</td><td style="border:1px solid #1F2A44;padding:2px 8px">f(0)</td></tr><tr><td style="border:1px solid #1F2A44;padding:2px 8px">'+t+'</td><td style="border:1px solid #1F2A44;padding:2px 8px">'+v+'</td></tr></table>';
T1.push({nr:10,title:'Bakterienkulturen',items:[{id:'A10',type:'zuord',gk:'FA 5.5*',pm:'[0 / ½ / 1 P.]',
 q:'Die Anzahl der Bakterien von Bakterienkulturen in Abhängigkeit von der Zeit t kann durch eine Exponentialfunktion f modelliert werden.<br>t … Zeit in h<br>f(t) … Anzahl der Bakterien zum Zeitpunkt t<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Aussagen jeweils die zutreffende Darstellung aus A bis F zu.',
 rows:[['Die Anzahl der Bakterien verdoppelt sich alle 20 Minuten.','B'],['Die Anzahl der Bakterien verneunfacht sich alle 2 Stunden.','D'],['Die Anzahl der Bakterien erhöht sich jede Stunde um 100 %.','A'],['Die Anzahl der Bakterien verdoppelt sich alle 0,5 Stunden.','F']],
 opts:[['A','f(t) = f(0) · 2<sup>t</sup>'],['B','f(t) = f(0) · 8<sup>t</sup>'],['C',tab10(9,'2 · f(0)')],['D',tab10(1,'3 · f(0)')],['E',fig10(6)],['F',fig10(4)]],
 hints:['Rechnen Sie jede Aussage auf eine Stunde um.','Bei den Graphen: Wo steht der Graph bei t = 1 bzw. t = 2?'],
 sol:'20 Minuten → B &nbsp; 2 Stunden → D &nbsp; 100 % pro Stunde → A &nbsp; 0,5 Stunden → F',
 expl:'Verdoppeln alle 20 min heißt dreimal pro Stunde: 2³ = 8 (B). Neunmal in 2 h ist dreimal pro Stunde, weil 3 · 3 = 9 (Tabelle D). +100 % ist der Faktor 2 pro Stunde (A). Verdoppeln alle halbe Stunde ergibt den Faktor 4 pro Stunde, also 16 · f(0) nach zwei Stunden: Graph F. E erreicht diesen Wert schon vor t = 2. C würde zu einer Verdopplung in 9 Stunden passen.'}]});

/* 11 */
T1.push({nr:11,title:'Kapital',items:[{id:'A11',type:'input',gk:'FA 5.2',
 q:'Ein bestimmtes Kapital wächst jährlich um den gleichen Prozentsatz. In der nachstehenden Tabelle ist das Kapital für ausgewählte Jahre angegeben.<table style="border-collapse:collapse;margin:12px 0;font-size:15px"><tr><th style="border:1px solid #1F2A44;padding:4px 14px;font-weight:500">Jahr</th><th style="border:1px solid #1F2A44;padding:4px 14px;font-weight:500">Kapital in Euro</th></tr>'+[['0','K<sub>0</sub>'],['2','15.125,00'],['4','18.301,25'],['6','22.144,51']].map(r=>'<tr><td style="border:1px solid #1F2A44;padding:4px 14px;text-align:center">'+r[0]+'</td><td style="border:1px solid #1F2A44;padding:4px 14px;text-align:right">'+r[1]+'</td></tr>').join('')+'</table><b>Aufgabenstellung:</b><br>Berechnen Sie K<sub>0</sub>.',
 fields:[IN('<span class="b6">K<sub>0</sub> =</span>','<span class="b6">€</span>',150,'K0')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,12499,12501))return ok('Richtig: 12 500 €.');if(inr(v,11950,11960))return no('Das ist zweimal 3 176,25 abgezogen, also linear gerechnet. Das Kapital wächst aber mit einem Faktor.');if(inr(v,13749,13751))return no('Das ist nur ein Jahr zurück. Von Jahr 0 bis 2 sind es zwei Jahre.');return no('Noch nicht.')},
 hints:['Teilen Sie zwei aufeinanderfolgende Werte der Tabelle.'],
 sol:'K<sub>0</sub> = 12 500 €',
 expl:'18 301,25 : 15 125 = 1,21 ist der Faktor für zwei Jahre, also 1,1 pro Jahr. Zwei Jahre zurück: 15 125 : 1,21 = 12 500.'}]});

/* 12 */
T1.push({nr:12,title:'Halbwertszeit',items:[{id:'A12',type:'input',gk:'FA 5.5*',
 q:'Die Menge einer radioaktiven Substanz nimmt mit der Zeit modellhaft exponentiell ab.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie den Zeitpunkt t<sub>1</sub>, an dem die Menge der radioaktiven Substanz auf 6,25 % der ursprünglichen Menge sinkt, und geben Sie diesen Zeitpunkt als Vielfaches der Halbwertszeit an.',
 fields:[IN('<span class="b6">t<sub>1</sub> =</span>','Halbwertszeiten',90,'t1')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===4)return ok('Richtig: 4 Halbwertszeiten.');if(v===16)return no('6,25 % ist ein Sechzehntel. Wie oft muss man halbieren, bis man bei 1/16 ist?');return no('Noch nicht.')},
 hints:['Halbieren Sie 100 % so lange, bis 6,25 % herauskommt.'],sol:'t<sub>1</sub> = 4 Halbwertszeiten',
 expl:'100 % → 50 % → 25 % → 12,5 % → 6,25 %: viermal halbiert. Mit Formel: 0,5<sup>n</sup> = 0,0625 ergibt n = 4.'}]});

/* 13 */
const f13=x=>2.6+1.8*Math.atan(1.3*(x-1.4))+0.03*(x-1.4)**3;
function fig13(vals,boxes){const pl=P({W:440,H:250,x0:-1.6,x1:4.6,y0:-0.8,y1:6.4,l:10,r:10,t:10,b:20});
  // Funktion so verschieben, dass f(a)=4 und f(b)=6 auf der Zeichnung passen
  const A=1.15,B=3.2,fa=f13(A),fb=f13(B),Y=x=>4+(f13(x)-fa)/(fb-fa)*2,ox=pl.sx(0);
  let s='<svg viewBox="0 0 440 250" style="display:block;width:100%" role="img" aria-label="Graph von f mit den Stellen a und b">';
  s+='<line x1="10" y1="'+pl.sy(0)+'" x2="430" y2="'+pl.sy(0)+'" stroke="'+INK+'" stroke-width="1.5"/><line x1="'+ox+'" y1="'+pl.sy(-0.6)+'" x2="'+ox+'" y2="12" stroke="'+INK+'" stroke-width="1.5"/>';
  s+='<path d="M'+(ox-6)+' '+pl.sy(1.1)+' l12 -6 l-12 -6 l12 -6" fill="none" stroke="'+INK+'"/>';
  s+='<path d="'+pl.path(Y,-1.6,4.25)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>';
  s+='<line x1="'+pl.sx(A)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(A)+'" y2="'+pl.sy(4)+'" stroke="'+INK+'" stroke-width=".8"/><line x1="'+pl.sx(B)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(B)+'" y2="'+pl.sy(6)+'" stroke="'+INK+'" stroke-width=".8"/>';
  s+='<line x1="'+ox+'" y1="'+pl.sy(4)+'" x2="'+(pl.sx(B)+22)+'" y2="'+pl.sy(4)+'" stroke="'+INK+'" stroke-width=".8"/><line x1="'+ox+'" y1="'+pl.sy(6)+'" x2="'+(pl.sx(B)+22)+'" y2="'+pl.sy(6)+'" stroke="'+INK+'" stroke-width=".8"/>';
  const ax=pl.sx(B)+14;s+=ARW(ax,pl.sy(5),ax,pl.sy(6)+2,INK,1.2)+ARW(ax,pl.sy(5),ax,pl.sy(4)-2,INK,1.2);
  s+='<g font-size="12" font-style="italic" fill="'+INK+'"><text x="'+(pl.sx(A)-3)+'" y="'+(pl.sy(0)+15)+'">a</text><text x="'+(pl.sx(B)-3)+'" y="'+(pl.sy(0)+15)+'">b</text><text x="'+(ox-14)+'" y="'+(pl.sy(0)+15)+'">O</text><text x="425" y="'+(pl.sy(0)-6)+'">x</text><text x="'+(ox+6)+'" y="22">f(x)</text><text x="'+(pl.sx(3.95)+8)+'" y="'+(pl.sy(Y(3.95))+16)+'">f</text></g>';
  if(vals)s+='<g font-family="Schibsted Grotesk" font-size="14" fill="'+PEN+'"><text x="'+(ox-12)+'" y="'+(pl.sy(6)+5)+'" text-anchor="end">6</text><text x="'+(ox-12)+'" y="'+(pl.sy(4)+5)+'" text-anchor="end">4</text><text x="'+(ax+12)+'" y="'+(pl.sy(5)+5)+'">2</text></g>';
  s+='</svg>';
  const pos={top:[(ox-60)/440*100,(pl.sy(6)-14)/250*100],low:[(ox-60)/440*100,(pl.sy(4)-14)/250*100],diff:[(ax+8)/440*100,(pl.sy(5)-14)/250*100]};
  return {s,pos}}
T1.push({nr:13,title:'Absolute und relative Änderung',items:[{id:'A13',gk:'AN 1.1*',
 q:'In der nachstehenden Abbildung ist der Graph der Funktion f: ℝ → ℝ dargestellt. Es gilt:<ul style="margin:6px 0"><li>Die absolute Änderung von f im Intervall [a; b] ist 2.</li><li>Die relative Änderung von f im Intervall [a; b] ist 0,5.</li></ul><b>Aufgabenstellung:</b><br>Tragen Sie die drei in der Abbildung fehlenden Zahlen ein.',
 widget(el,a,ch,lock){a.v=a.v||[];const f=fig13(false);const inp=(k,i,lab)=>'<input class="inp" data-i="'+i+'" aria-label="'+lab+'" inputmode="decimal" style="position:absolute;left:'+f.pos[k][0]+'%;top:'+f.pos[k][1]+'%;width:48px;height:30px;min-height:0;padding:0 4px;text-align:center"'+(lock?' disabled':'')+'>';
   el.innerHTML='<div style="position:relative;max-width:440px;margin:12px auto">'+f.s+inp('top',0,'Wert bei b')+inp('low',1,'Wert bei a')+inp('diff',2,'Differenz')+'</div>';
   el.querySelectorAll('input').forEach(i=>{i.value=a.v[+i.dataset.i]||'';i.oninput=()=>{a.v[+i.dataset.i]=i.value;ch()}})},
 grade:a=>{const v=(a.v||[]).map(num);if(v.every(isNaN))return no('Noch nichts eingetragen.');if(v[0]===6&&v[1]===4&&v[2]===2)return ok('Richtig: 6, 4 und 2.');if(v[2]===0.5)return no('Der Pfeil zeigt den Abstand der beiden Höhen, also die absolute Änderung.');if(v[0]===4&&v[1]===2)return no('Die relative Änderung bezieht sich auf den Anfangswert f(a). 2 : 2 wäre 1, nicht 0,5.');return no('Noch nicht.')},
 hints:['Der Pfeil rechts ist die absolute Änderung f(b) – f(a).','Relative Änderung: (f(b) – f(a)) : f(a) = 0,5. Daraus folgt f(a).'],
 sol:'f(b) = 6 (oben), f(a) = 4 (unten), Pfeil: 2',
 expl:'Absolute Änderung f(b) – f(a) = 2 steht beim Pfeil. Relativ: 2 : f(a) = 0,5, also f(a) = 4. Dann f(b) = 4 + 2 = 6.',
 solFig:el=>{el.innerHTML='<div class="paperq" style="padding:10px;max-width:460px">'+fig13(true).s+'</div>'}}]});

/* 14 */
T1.push({nr:14,title:'Wassertemperatur',items:[{id:'A14',type:'input',gk:'AN 1.3',
 q:'Während eines Sommertags wird die Wassertemperatur eines Sees an einer bestimmten Stelle gemessen. Die Funktion T: [0; 24] → ℝ gibt modellhaft die Wassertemperatur des Sees an dieser Stelle in Abhängigkeit von der Zeit t an (t in h mit t = 0 für 0:00 Uhr, T(t) in °C).<br><br><b>Aufgabenstellung:</b><br>Stellen Sie einen Term zur Berechnung der mittleren Änderungsrate der Wassertemperatur (in °C/h) im Zeitraum von 12:00 Uhr bis 15:30 Uhr auf.',
 fields:[IN('','',300,'Term',{text:1,ph:'z. B. (T(…) – T(…)) / …'})],
 grade:a=>{const raw=String((a.v||[])[0]||'');if(!raw.trim())return no('Noch kein Term eingetragen.');if(/\d\s*:\s*\d\d/.test(raw))return no('Uhrzeiten wie 15:30 sind keine Zahlen. In der Lösungserwartung wird das ausdrücklich nicht gewertet. 15:30 Uhr ist t = 15,5.');
   const ev=Tf=>{const s=raw.replace(/T\s*\(([^()]*)\)/g,(m,x)=>{const v=expr(x,[]);const r=v?v({}):NaN;return '('+Tf(r)+')'});const f=expr(s,[]);return f?f({}):NaN};
   const fs=[t=>0.04*t*t+0.3*t+15,t=>20+3*Math.sin(t/4)],want=fs.map(Tf=>(Tf(15.5)-Tf(12))/3.5),got=fs.map(ev);
   if(got.every(isNaN))return no('Den Term kann ich nicht lesen. Schreiben Sie z. B. (T(15,5) – T(12)) / 3,5.');if(got.every((g,i)=>Math.abs(g-want[i])<1e-9))return ok('Richtig.');
   if(got.every((g,i)=>Math.abs(g-(fs[i](15.5)-fs[i](12)))<1e-9))return no('Das ist die absolute Änderung. Für die mittlere Änderungsrate noch durch 3,5 h teilen.');
   if(got.every((g,i)=>Math.abs(g-(fs[i](15.3)-fs[i](12))/3.3)<1e-9||Math.abs(g-(fs[i](15.3)-fs[i](12))/3.5)<1e-9))return no('15:30 Uhr ist t = 15,5, nicht 15,3. Eine halbe Stunde ist 0,5 h.');return no('Noch nicht.')},
 hints:['Mittlere Änderungsrate = Differenzenquotient.','15:30 Uhr ist t = 15,5.'],
 sol:fr('T(15,5) – T(12)','3,5'),
 expl:'Differenzenquotient: Änderung der Temperatur durch die verstrichene Zeit. 12:00 Uhr ist t = 12, 15:30 Uhr ist t = 15,5, dazwischen liegen 3,5 Stunden. Achtung: Mit 15:30 im Term gibt es laut Korrekturheft keinen Punkt.'}]});

/* 15 */
T1.push({nr:15,title:'Wert einer Stammfunktion',items:[{id:'A15',type:'input',gk:'AN 4.2*',
 q:'Gegeben ist die Polynomfunktion f. Die Funktion F ist eine Stammfunktion von f.<br><br>Es gilt:<ul style="margin:6px 0"><li>∫<sub>1</sub><sup>5</sup> f(x) dx = –4</li><li>F(5) = b mit b ∈ ℝ</li></ul><b>Aufgabenstellung:</b><br>Geben Sie mithilfe von b den Wert von F(1) an.',
 fields:[IN('<span class="b6">F(1) =</span>','',160,'F(1)',{text:1,ph:'Term mit b'})],
 grade:a=>{const f=expr((a.v||[])[0],['b']);if(!f)return no('Den Term kann ich nicht lesen. Schreiben Sie z. B. b + 4.');if([1,3,-2].every(b=>Math.abs(f({b})-(b+4))<1e-9))return ok('Richtig: F(1) = b + 4.');if([1,3,-2].every(b=>Math.abs(f({b})-(b-4))<1e-9))return no('Vorzeichen: F(5) – F(1) = –4, also F(1) = F(5) + 4.');return no('Noch nicht.')},
 hints:['Hauptsatz: ∫<sub>1</sub><sup>5</sup> f(x) dx = F(5) – F(1).'],sol:'F(1) = b + 4',
 expl:'F(5) – F(1) = –4, also b – F(1) = –4 und F(1) = b + 4. Probe mit Gefühl: Das Integral ist negativ, F fällt also von 1 bis 5. Dann muss F(1) größer sein als F(5).'}]});

/* 16 */
const f16=x=>0.35*(x+0.4)*(x-2)**2;
function fig16(){const pl=P({W:360,H:220,x0:-1,x1:3.3,y0:-0.9,y1:2.6,l:10,r:10,t:10,b:14});
  return '<svg viewBox="0 0 360 220" style="max-width:340px;margin:10px auto" role="img" aria-label="Graph einer Polynomfunktion dritten Grades mit Nullstellen a und b">'+pl.axes([],[],'x','f(x)',true)+'<path d="'+pl.path(f16,-0.62,3.15)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/><g font-size="12" font-style="italic" fill="'+INK+'"><text x="'+(pl.sx(-0.4)-4)+'" y="'+(pl.sy(0)+15)+'">a</text><text x="'+(pl.sx(2)-3)+'" y="'+(pl.sy(0)+15)+'">b</text><text x="'+(pl.sx(0)+4)+'" y="'+(pl.sy(0)+15)+'">O</text><text x="'+pl.sx(2.95)+'" y="'+pl.sy(1.6)+'">f</text></g><line x1="'+pl.sx(2)+'" y1="'+(pl.sy(0)-3)+'" x2="'+pl.sx(2)+'" y2="'+(pl.sy(0)+3)+'" stroke="'+INK+'"/></svg>'}
T1.push({nr:16,title:'Zusammenhang zwischen Funktion und Ableitungsfunktion',items:[{id:'A16',type:'mc',gk:'AN 3.3*',
 q:'Gegeben ist die Polynomfunktion 3. Grades f mit den zwei Nullstellen a und b.<br><br>In der nachstehenden Abbildung ist der Graph von f dargestellt.'+fig16()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die zutreffende Aussage an.',
 opts:['f″(0) &gt; 0','f″(b) = 0','f(a) = f′(a)','f(b) = f′(b)','f′(b + 1) &lt; 0','f′'+'('+fr('a + b',2)+')'+' &gt; 0'],right:[3],
 hints:['Bei b berührt der Graph die x-Achse. Was gilt dort für f und für f′?'],sol:'f(b) = f′(b)',
 expl:'Bei b liegt eine Nullstelle, die zugleich Tiefpunkt ist: f(b) = 0 und f′(b) = 0. Die anderen: Bei 0 ist f nach unten gekrümmt, f″(0) &lt; 0. Bei b ist f nach oben gekrümmt, f″(b) &gt; 0. Bei a ist f(a) = 0, aber f′(a) &gt; 0. Rechts von b steigt f, also f′(b + 1) &gt; 0. Die Mitte von a und b liegt im fallenden Teil, dort ist f′ &lt; 0.'}]});

/* 17 */
const F17=[x=>0.7*(x-0.5)**2,x=>0.8+4.2*0.7**x,x=>14-4.5*0.7**x,x=>0.09*(x*x-9)**2-0.5,x=>11-0.6*(x+0.5)**2];
function fig17(i,w){const pl=P({W:210,H:170,x0:-4.6,x1:5.6,y0:-2.6,y1:15.4,l:8,r:8,t:8,b:8});let s='<svg viewBox="0 0 210 170" style="width:'+(w||210)+'px;max-width:100%;display:block" role="img" aria-label="Graph von f'+(i+1)+'">';
  for(let x=-4;x<=5;x++)s+='<line x1="'+pl.sx(x)+'" y1="8" x2="'+pl.sx(x)+'" y2="162" stroke="rgba(31,42,68,.13)"/>';for(let y=-2;y<=14;y+=2)s+='<line x1="8" y1="'+pl.sy(y)+'" x2="202" y2="'+pl.sy(y)+'" stroke="rgba(31,42,68,.13)"/>';
  s+='<line x1="8" y1="'+pl.sy(0)+'" x2="202" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="162" x2="'+pl.sx(0)+'" y2="8" stroke="'+INK+'"/>';
  s+='<g font-size="8" fill="'+INK+'">'+[-4,-2,2,4].map(x=>'<text x="'+pl.sx(x)+'" y="'+(pl.sy(0)+10)+'" text-anchor="middle">'+String(x).replace('-','–')+'</text>').join('')+[4,8,12].map(y=>'<text x="'+(pl.sx(0)-3)+'" y="'+(pl.sy(y)+3)+'" text-anchor="end">'+y+'</text>').join('')+'</g>';
  const f=F17[i];let d='',on=false;for(let k=0;k<=240;k++){const x=-4.6+10.2*k/240,y=f(x);if(y>15.4||y<-2.6){on=false;continue}d+=(on?'L':'M')+pl.sx(x).toFixed(1)+' '+pl.sy(y).toFixed(1);on=true}
  return s+'<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="2"/><text x="'+(pl.sx(0)+5)+'" y="18" font-size="10" font-style="italic" fill="'+INK+'">f<tspan font-size="8" dy="2">'+(i+1)+'</tspan><tspan dy="-2">(x)</tspan></text></svg>'}
T1.push({nr:17,title:'Verlauf von Graphen',items:[{id:'A17',type:'mc',gk:'AN 3.3*',
 q:'In den unten stehenden Abbildungen sind die Graphen der reellen Funktionen f<sub>1</sub>, f<sub>2</sub>, …, f<sub>5</sub> dargestellt.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Graphen an, die im gesamten dargestellten Bereich positiv gekrümmt sind.',
 opts:[0,1,2,3,4].map(i=>fig17(i,200)),right:[0,1],grid:true,
 hints:['Positiv gekrümmt heißt: Linkskurve, der Graph „lächelt“ überall.'],sol:'f<sub>1</sub> und f<sub>2</sub>',
 expl:'f<sub>1</sub> ist eine nach oben offene Parabel, f<sub>2</sub> fällt immer flacher: beide überall linksgekrümmt. f<sub>3</sub> steigt immer flacher (rechtsgekrümmt), f<sub>5</sub> ist eine nach unten offene Parabel. f<sub>4</sub> ist am Rand links-, in der Mitte rechtsgekrümmt, also nicht im gesamten Bereich.'}]});

/* 18 */
T1.push({nr:18,title:'Baumwachstum',items:[{id:'A18',gk:'AN 4.3*',
 q:'Die Funktion w gibt die Wachstumsgeschwindigkeit (= momentane Änderungsrate der Höhe) eines bestimmten Baumes in Abhängigkeit von der Zeit t an (t in Jahren, w(t) in Metern pro Jahr).<br><br><b>Aufgabenstellung:</b><br>Geben Sie unter Verwendung von w einen Ausdruck zur Berechnung der Höhenzunahme des Baumes h (in m) im Zeitintervall [10; 20] an.',
 type:'input',fields:[IN('<span class="b6">h =</span>','',320,'Ausdruck für h',{text:1,ph:'Integral: ∫ antippen, Grenzen in die Klammer'})],preview:v=>v[0]?'<span class="lb">Vorschau</span>h = '+PK.pretty(v[0]):'',
 grade:a=>{const s=String((a.v||[])[0]||'');if(!s.trim())return no('Noch nichts eingetragen.');const W=[{w:'0.3+0.01*@'},{w:'2+sin(@/3)'}],want=W.map(F=>PK.fx('∫(10;20) w(t) dt',F)),got=W.map(F=>PK.fx(s,F));
   if(/w\s*'|w′/.test(PK.norm(s)))return no('w ist bereits die Änderungsrate der Höhe. Integriert wird w selbst.');if(got.every(isNaN))return no('Den Ausdruck kann ich nicht lesen. Ein Integral schreiben Sie zum Beispiel als ∫(10;20) w(t) dt.');
   if(got.every((g,k)=>Math.abs(g-want[k])<1e-6))return ok('Richtig: h = ∫ von 10 bis 20 w(t) dt.');if(got.every((g,k)=>Math.abs(g+want[k])<1e-6))return no('Grenzen vertauscht: Unten steht der Anfang des Intervalls.');
   if(got.every((g,k)=>Math.abs(g-(PK.fx('w(20)-w(10)',W[k])))<1e-9))return no('w(20) – w(10) ist die Änderung der Wachstumsgeschwindigkeit, nicht der Höhe.');return no('Noch nicht.')},
 hints:['Aus der Änderungsrate bekommt man die Änderung durch Integrieren.'],sol:'h = ∫<sub>10</sub><sup>20</sup> w(t) dt',
 expl:'w ist die Ableitung der Höhe. Das Integral der Änderungsrate über [10; 20] liefert die gesamte Änderung, also die Höhenzunahme in Metern.'}]});

/* 19 */
const W19=[22,30,36,12],H19=[55,75,90,30];
function strip19(){let s='<svg viewBox="0 0 440 62" style="max-width:440px;display:block;margin:12px 0" role="img" aria-label="Prozentstreifen mit den Anteilen von A, B, C und D"><defs><pattern id="h19" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#1F2A44" stroke-width="1.2"/></pattern></defs>';
  const x=p=>16+p*4.08;let acc=0;const fills=['#C9CCD2','#8F95A1','#E6E7EA','url(#h19)'];W19.forEach((w,i)=>{s+='<rect x="'+x(acc)+'" y="6" width="'+w*4.08+'" height="26" fill="'+fills[i]+'" stroke="'+INK+'" stroke-width="1.4"/><text x="'+x(acc+w/2)+'" y="24" font-size="12" text-anchor="middle" fill="'+INK+'"'+(i===3?' style="paint-order:stroke;stroke:#fff;stroke-width:4px"':'')+'>'+'ABCD'[i]+'</text>';acc+=w});
  for(let p=0;p<=100;p+=10)s+='<line x1="'+x(p)+'" y1="32" x2="'+x(p)+'" y2="38" stroke="'+INK+'"/><text x="'+x(p)+'" y="52" font-size="9" text-anchor="middle" fill="'+INK+'">'+p+' %</text>';
  for(let p=0;p<=100;p+=2)s+='<line x1="'+x(p)+'" y1="32" x2="'+x(p)+'" y2="35" stroke="'+INK+'" stroke-width=".6"/>';
  return s+'</svg>'}
function fig19(h,sel){const pl=P({W:440,H:300,x0:0,x1:4,y0:0,y1:90,l:56,b:30,t:26});let s='<svg viewBox="0 0 440 300" style="max-width:440px;margin:10px auto;touch-action:none" role="img" aria-label="Säulendiagramm der Stimmen">';
  for(let v=0;v<=90;v+=10)s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(v)+'" x2="'+pl.sx(4)+'" y2="'+pl.sy(v)+'" stroke="rgba(31,42,68,'+(v?'.18':'.8')+')"/><text x="'+(pl.sx(0)-6)+'" y="'+(pl.sy(v)+4)+'" font-size="11" text-anchor="end" fill="'+INK+'">'+v+'</text>';
  for(let v=5;v<90;v+=10)s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(v)+'" x2="'+pl.sx(4)+'" y2="'+pl.sy(v)+'" stroke="rgba(31,42,68,.07)"/>';
  'ABCD'.split('').forEach((c,i)=>{const x=pl.sx(i+0.5)-20;if(h[i]!=null)s+='<rect x="'+x+'" y="'+pl.sy(h[i])+'" width="40" height="'+(pl.sy(0)-pl.sy(h[i]))+'" fill="'+(sel===i?PEN:'rgba(31,79,191,.75)')+'"/><text x="'+(x+20)+'" y="'+(pl.sy(h[i])-6)+'" font-size="11" text-anchor="middle" fill="'+PEN+'">'+h[i]+'</text>';s+='<text x="'+(x+20)+'" y="'+(pl.sy(0)+18)+'" font-size="12" text-anchor="middle" fill="'+INK+'"'+(sel===i?' font-weight="700"':'')+'>'+c+'</text>'});
  return s+'<text transform="translate(14 '+pl.sy(45)+') rotate(-90)" font-size="11" text-anchor="middle" fill="'+INK+'">Anzahl der gültigen Stimmen</text></svg>'}
T1.push({nr:19,title:'Wahl',items:[{id:'A19',gk:'WS 1.1*',
 q:'Vier Personen, A, B, C und D, sind zu einer Wahl angetreten. Insgesamt wurden bei dieser Wahl 250 gültige Stimmen abgegeben.<br><br>Der nachstehende Prozentstreifen zeigt die Anteile der gültigen Stimmen.'+strip19()+'Die Ergebnisse dieser Wahl sollen als Säulendiagramm mit den absoluten Häufigkeiten der gültigen Stimmen dargestellt werden.<br><br><b>Aufgabenstellung:</b><br>Erstellen Sie dieses Säulendiagramm in der nachstehenden Abbildung. <span style="opacity:.7">(Über der Kategorie ziehen, Feinabstimmung mit den Knöpfen.)</span>',
 widget(el,a,ch,lock){a.h=a.h||[null,null,null,null];if(a.sel==null)a.sel=0;const draw=()=>{el.innerHTML=fig19(a.h,lock?null:a.sel)+(lock?'':'<div class="wbtns">'+'ABCD'.split('').map((c,i)=>'<button type="button" data-s="'+i+'" aria-pressed="'+(a.sel===i)+'" style="'+(a.sel===i?'background:#1F2A44;color:#fff':'')+'">'+c+'</button>').join('')+'<button type="button" data-d="-1">− 1</button><button type="button" data-d="1">+ 1</button></div>');
   const svg=el.querySelector('svg');dragOn(svg,lock,([x,y])=>{const i=Math.max(0,Math.min(3,Math.floor((x-56)/((440-56-16)/4))));const v=Math.max(0,Math.min(90,Math.round((300-30-y)/(300-30-26)*90)));if(v!==a.h[i]||a.sel!==i){a.h[i]=v;a.sel=i;a.set=1;ch();draw()}});
   el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{a.sel=+b.dataset.s;draw()});el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{a.h[a.sel]=Math.max(0,Math.min(90,(a.h[a.sel]||0)+(+b.dataset.d)));a.set=1;ch();draw()})};draw()},
 grade:a=>{const h=a.h||[];if(!h.some(v=>v!=null))return no('Noch keine Säule gezeichnet.');if(h.every((v,i)=>v!=null&&Math.abs(v-H19[i])<=2))return ok('Richtig: 55, 75, 90 und 30 Stimmen.');
   if(h.every((v,i)=>v!=null&&Math.abs(v-W19[i])<=1))return no('Das sind die Prozentsätze. Die Achse zeigt die Anzahl der Stimmen: 1 % sind 2,5 Stimmen.');const n=h.filter((v,i)=>v!=null&&Math.abs(v-H19[i])<=2).length;return no(n+' von 4 Säulen passen. Es zählt nur das ganze Diagramm.')},
 hints:['Lesen Sie die Grenzen am Streifen ab: Wo endet A, wo B, wo C?','1 % von 250 Stimmen sind 2,5 Stimmen.'],
 sol:'A: 22 % → 55 &nbsp; B: 30 % → 75 &nbsp; C: 36 % → 90 &nbsp; D: 12 % → 30',
 expl:'Am Streifen liegen die Grenzen bei 22 %, 52 % und 88 %. Daraus A = 22 %, B = 30 %, C = 36 %, D = 12 %. Mal 2,5 ergibt die Stimmen. Probe: 55 + 75 + 90 + 30 = 250.',
 solFig:el=>{el.innerHTML='<div class="paperq" style="padding:10px">'+fig19(H19)+'</div>'}}]});

/* 20 */
T1.push({nr:20,title:'Statistische Kennzahlen',items:[{id:'A20',type:'input',gk:'WS 1.3',
 q:'Gegeben ist eine geordnete Datenliste bestehend aus 10 Werten mit a, b ∈ ℝ.<table style="border-collapse:collapse;margin:12px 0;font-size:15px"><tr>'+['a',10,17,17,19,19,'b',25,29,33].map(v=>'<td style="border:1px solid #1F2A44;padding:4px 10px;text-align:center'+(typeof v==='string'?';font-style:italic':'')+'">'+v+'</td>').join('')+'</tr></table>Es gilt:<ul style="margin:6px 0"><li>Die Spannweite ist genauso groß wie das Maximum.</li><li>Das arithmetische Mittel ist genauso groß wie der Median.</li></ul><b>Aufgabenstellung:</b><br>Ermitteln Sie a und b.',
 fields:[IN('<span class="b6">a =</span>','',90,'a'),IN('<span class="b6">b =</span>','',90,'b')],
 grade:a=>{const v=(a.v||[]).map(num);if(v.every(isNaN))return no('Noch nichts eingetragen.');if(v[0]===0&&v[1]===21)return ok('Richtig: a = 0, b = 21.');if(v[0]===0)return no('a stimmt. Für b: Der Median ist der Mittelwert des 5. und 6. Werts.');if(v[1]===21)return no('b stimmt. Für a: Spannweite = Maximum – Minimum.');return no('Noch nicht.')},
 hints:['Spannweite = 33 – a.','Median: Mittelwert von 19 und 19.'],sol:'a = 0, b = 21',
 expl:'Spannweite 33 – a = 33 ergibt a = 0. Der Median ist (19 + 19) : 2 = 19. Das Mittel soll auch 19 sein, die Summe also 190: 0 + 10 + 17 + 17 + 19 + 19 + b + 25 + 29 + 33 = 169 + b = 190, also b = 21. Die Liste bleibt geordnet, weil 19 ≤ 21 ≤ 25.'}]});

/* 21 */
T1.push({nr:21,title:'Ereignis und Gegenereignis',items:[{id:'A21',type:'lueck',gk:'WS 2.1*',pm:'[0 / ½ / 1 P.]',
 q:'Bei einem Kartenspiel mit mehreren roten und mehreren schwarzen Karten werden nacheinander zwei Karten nach dem Zufallsprinzip gezogen.<br><br>Die Buchstaben r und s haben folgende Bedeutung:<br>r … Ziehen einer roten Karte<br>s … Ziehen einer schwarzen Karte<br><br>Die Schreibweise (r, s) bedeutet beispielsweise, dass die erste gezogene Karte rot und die zweite gezogene Karte schwarz ist.<br><br>Das Ereignis, dass höchstens 1 der beiden gezogenen Karten rot ist, wird mit E bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Das Ereignis E wird beschrieben durch {1}; das Gegenereignis von E lautet: {2} der beiden gezogenen Karten ist schwarz.',
 g1:['E = {(r, s), (s, r), (s, s)}','E = {(s, r), (r, s)}','E = {(r, s), (s, s)}'],g2:['Mindestens 1','Keine','Höchstens 1'],ans:[0,1],
 hints:['Höchstens 1 rote heißt: 0 oder 1 rote Karte.','Was bleibt von den vier Ausgängen übrig, wenn man E wegnimmt?'],
 sol:'① E = {(r, s), (s, r), (s, s)} &nbsp;&nbsp; ② Keine',
 expl:'Mögliche Ausgänge: (r, r), (r, s), (s, r), (s, s). Höchstens eine rote: alle außer (r, r). Das Gegenereignis ist (r, r), also zwei rote, also keine schwarze.'}]});

/* 22 */
T1.push({nr:22,title:'Lotterie',items:[{id:'A22',type:'input',gk:'WS 2.3',
 q:'Im Rahmen einer Lotterie werden nach dem Zufallsprinzip aus den natürlichen Zahlen 1 bis 45 nacheinander 6 verschiedene Zahlen ohne Zurücklegen gezogen. Die Reihenfolge, in der die Zahlen gezogen werden, spielt dabei keine Rolle.<br><br>Sofija wettet darauf, dass bei einer bestimmten Ziehung die Zahlen 5, 11, 16, 22, 25 und 27 gezogen werden.<br><br>Bei dieser Ziehung wurden bereits die vier Zahlen 11, 16, 22 und 25 gezogen. Die letzten beiden Zahlen wurden noch nicht gezogen.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit, dass bei dieser Ziehung noch die Zahlen 5 und 27 gezogen werden.',
 fields:[IN('<span class="b6">P =</span>','',150,'Wahrscheinlichkeit',{ph:'Bruch, Zahl oder %'})],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-1/820)<0.00003)return ok('Richtig: 1/820 ≈ 0,12 %.');if(Math.abs(v-1/1640)<0.00002)return no('Die Reihenfolge ist egal. Beim ersten Zug passt 5 oder 27, also 2 von 41.');if(Math.abs(v-1/(45*44))<0.00002)return no('Es sind schon vier Zahlen draußen. Im Topf liegen noch 41 Kugeln.');return no('Noch nicht.')},
 hints:['Im Topf liegen noch 41 Kugeln.','Beim ersten Zug sind 2 Kugeln günstig, beim zweiten nur noch 1 von 40.'],
 sol:fr(2,41)+' · '+fr(1,40)+' = '+fr(1,820)+' ≈ 0,12 %',
 expl:'Nach vier Zügen sind 41 Kugeln übrig. Der nächste Zug muss 5 oder 27 bringen: 2 von 41. Danach muss genau die andere kommen: 1 von 40. Multipliziert: 2/1640 = 1/820.'}]});

/* 23 */
T1.push({nr:23,title:'Glücksspiel',items:[{id:'A23',type:'input',gk:'WS 3.1',
 q:'Um an einem bestimmten Glücksspiel teilnehmen zu dürfen, muss ein Einsatz von a Euro bezahlt werden.<br><br>Charlie nimmt an diesem Glücksspiel teil.<br><br>Die Zufallsvariable X gibt den Auszahlungsbetrag in Euro an. Die nachstehende Tabelle zeigt die Wahrscheinlichkeitsverteilung von X.<table style="border-collapse:collapse;margin:12px 0;font-size:15px"><tr><td style="border:1px solid #1F2A44;padding:4px 12px">k in Euro</td>'+[0,5,25].map(v=>'<td style="border:1px solid #1F2A44;padding:4px 14px;text-align:center">'+v+'</td>').join('')+'</tr><tr><td style="border:1px solid #1F2A44;padding:4px 12px">P(X = k)</td>'+['0,5','0,4','0,1'].map(v=>'<td style="border:1px solid #1F2A44;padding:4px 14px;text-align:center">'+v+'</td>').join('')+'</tr></table>Zieht man vom Auszahlungsbetrag den Einsatz ab, erhält man den sogenannten Reingewinn von Charlie.<br>Der Erwartungswert für den Reingewinn von Charlie beträgt –0,5 Euro.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie den Einsatz a.',
 fields:[IN('<span class="b6">a =</span>','<span class="b6">€</span>',100,'a')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===5)return ok('Richtig: a = 5 €.');if(v===4)return no('Vorzeichen: 4,5 – a = –0,5, also a = 5.');if(v===4.5)return no('4,5 € ist die erwartete Auszahlung. Der Reingewinn soll –0,5 € sein.');return no('Noch nicht.')},
 hints:['Erwartete Auszahlung minus Einsatz = erwarteter Reingewinn.'],sol:'a = 5 €',
 expl:'E(X) = 0 · 0,5 + 5 · 0,4 + 25 · 0,1 = 4,5. Der Einsatz ist fix, also 4,5 – a = –0,5 und a = 5. Im Schnitt verliert Charlie 50 Cent pro Spiel.'}]});

/* 24 */
T1.push({nr:24,title:'Farbfehlsichtigkeit',items:[{id:'A24',type:'mc',gk:'WS 3.2*',
 q:'Rund 8 % aller Männer weisen eine angeborene Farbfehlsichtigkeit auf.<br><br>Es wird die Wahrscheinlichkeit, dass bei einer Zufallsstichprobe von 6 Männern mehr als 3 Männer eine angeborene Farbfehlsichtigkeit aufweisen, berechnet.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden richtigen Terme zur Berechnung dieser Wahrscheinlichkeit an.',
 opts:[binom(6,4)+' · 0,08<sup>4</sup> · 0,92<sup>2</sup> + '+binom(6,5)+' · 0,08<sup>5</sup> · 0,92 + 0,08<sup>6</sup>','0,08<sup>4</sup> · 0,92<sup>2</sup> + 0,08<sup>5</sup> · 0,92 + 0,08<sup>6</sup>',binom(4,6)+' · 0,08<sup>4</sup> · 0,92<sup>2</sup> + '+binom(5,6)+' · 0,08<sup>5</sup> · 0,92 + 0,08<sup>6</sup>',binom(6,4)+' · 0,08<sup>2</sup> · 0,92<sup>4</sup> + '+binom(6,5)+' · 0,08 · 0,92<sup>5</sup> + 0,92<sup>6</sup>','15 · 0,08<sup>4</sup> · 0,92<sup>2</sup> + 6 · 0,08<sup>5</sup> · 0,92 + 0,92<sup>0</sup> · 0,08<sup>6</sup>'],right:[0,4],
 hints:['Mehr als 3 heißt: 4, 5 oder 6 Männer.','('+'6 über 4) = 15 und (6 über 5) = 6.'],
 sol:'Erste und letzte Möglichkeit',
 expl:'P(X ≥ 4) = P(X = 4) + P(X = 5) + P(X = 6) mit n = 6 und p = 0,08. Die letzte Zeile ist dieselbe Rechnung mit ausgerechneten Binomialkoeffizienten, und 0,92<sup>0</sup> = 1. Ohne Koeffizienten fehlt die Zahl der Anordnungen. Die vierte Zeile vertauscht p und 1 – p.'}]});

window.T1_2026_09=T1;
})();
(function(){
const {fr,sqrt,vec,X,P,num,expr,fmt,anim,fly,RM}=OM;
const {cv,ok,no,half,inr,IN,ARW,dragOn,casStep,handStep,HANDBTNS,CASBTN,binom}=PK;
const INK='#1F2A44',CY='#5CE1E6',AM='var(--am)',GR='#5BD38A',CO='#FF7A59',MA='#C9D2E0',TX='#AEB9CC',LN='#2A3650';
const T2=[];
const range=(id,lab,min,max,step,val)=>'<label for="'+id+'" class="b6" style="font-size:13px;color:var(--tx3)">'+lab+'</label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'">';
const f2=(v,d)=>fmt(Math.round(v*10**(d==null?2:d))/10**(d==null?2:d));

/* ================= 25 Eier und Hühner ================= */
const L64=Math.log(6.4),tEgg=d=>0.0016*d*d*L64,fK=t=>0.14*t*t-1.4*t+2.4,fKd=t=>0.28*t-1.4;
function stall(hi){const A=[50,176],B=[250,176],C=[150,3.2],M=[150,176];C[1]=176-100*Math.sqrt(3);
  let s='<svg viewBox="0 0 300 210" style="max-width:300px;margin:10px auto" role="img" aria-label="Gleichschenkeliges Dreieck mit Schenkel x, Höhe h, Basis c und Basiswinkel alpha">';
  s+='<path d="M'+A+' L'+B+' L'+C+' Z" fill="none" stroke="'+INK+'" stroke-width="2.4"/><line x1="'+M[0]+'" y1="'+M[1]+'" x2="'+C[0]+'" y2="'+C[1]+'" stroke="'+INK+'" stroke-width="1.4"/><path d="M138 176 L138 164 L150 164" fill="none" stroke="'+INK+'"/><circle cx="144" cy="170" r="1.6" fill="'+INK+'"/>';
  s+='<path d="M76 176 A26 26 0 0 0 63 153.5" fill="none" stroke="'+INK+'"/><path d="M224 176 A26 26 0 0 1 237 153.5" fill="none" stroke="'+INK+'"/>';
  s+='<line x1="50" y1="182" x2="50" y2="204" stroke="'+INK+'" stroke-width=".8"/><line x1="250" y1="182" x2="250" y2="204" stroke="'+INK+'" stroke-width=".8"/>'+ARW(150,196,52,196,INK,1)+ARW(150,196,248,196,INK,1);
  s+='<g font-size="13" font-style="italic" fill="'+INK+'"><text x="38" y="180">A</text><text x="254" y="180">B</text><text x="144" y="'+(C[1]-6)+'">C</text><text x="82" y="96">x</text><text x="210" y="96">x</text><text x="156" y="122">h</text><text x="72" y="170">α</text><text x="220" y="170">α</text><text x="146" y="192">c</text></g>';
  return s+'</svg>'}
T2.push({nr:25,teil:2,title:'Eier und Hühner',intro:'',items:[
{id:'25a1',label:'a1',type:'lueck',both:true,
 q:'Ein bestimmtes Ei, das zuvor im Kühlschrank gelagert war, wird bei 100 °C gekocht. Für dieses Ei kann die Kochzeit t durch die nachstehende Formel modellhaft beschrieben werden.<div class="formula">t = 0,0016 · d² · ln('+fr(192,'100 – T')+')</div>t … Kochzeit des Eies in min<br>d … Durchmesser des Eies an dessen dickster Stelle in mm<br>T … gewünschte Innentemperatur des Eies in °C<br><br>Die gewünschte Innentemperatur des Eies beträgt 70 °C.<br><br><b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Wäre der Durchmesser dieses Eies um {1} größer, so würde sich die Kochzeit um {2} verlängern.',g1:['10 %','20 %','21 %'],g2:['10 %','20 %','21 %'],ans:[0,2],
 hints:['T ist fix. Wie hängt t dann noch von d ab?','d steht im Quadrat. Was passiert mit d², wenn d mit 1,1 multipliziert wird?'],
 sol:'① 10 % &nbsp;&nbsp; ② 21 %',expl:'Bei fixem T ist t = k · d². Mit dem Faktor 1,1 beim Durchmesser wird d² mit 1,1² = 1,21 multipliziert: 21 % mehr Kochzeit. Kein anderes Paar im Angebot passt, 20 % mehr Durchmesser ergäbe 44 % mehr Zeit.',
 walk:()=>[
 {t:'Was ändert sich?',html:'<h3>T bleibt, d wächst</h3><p>Die Innentemperatur bleibt 70 °C. Der ganze ln-Teil ist damit eine feste Zahl. Übrig bleibt:</p><div class="eq" style="font-size:17px">t = 0,0016 · ln(6,4) · d² = k · d²</div><div class="key">Die Kochzeit ist proportional zum Quadrat des Durchmessers.</div>',
  fig:el=>{el.innerHTML='<svg viewBox="0 0 640 260" role="img" aria-label="Formel mit hervorgehobenem Faktor d Quadrat"><text x="320" y="110" fill="#E6ECF5" font-family="Schibsted Grotesk" font-size="30" text-anchor="middle">t = <tspan fill="#5D6B85">0,0016 · ln(</tspan><tspan fill="#5D6B85">192</tspan><tspan fill="#5D6B85">/30)</tspan> · <tspan fill="'+AM+'">d²</tspan></text><text x="320" y="170" fill="'+TX+'" font-family="Schibsted Grotesk" font-size="15" text-anchor="middle">grau: feste Zahl k ≈ 0,00297</text><text x="320" y="200" fill="'+AM+'" font-family="Schibsted Grotesk" font-size="15" text-anchor="middle">nur d² verändert sich</text></svg>'}},
 {t:'Ausprobieren',html:'<h3>Größeres Ei, längere Zeit</h3><p>Ziehen Sie den Regler. Links wächst das Ei, rechts die Kochzeit.</p>'+range('ep','Durchmesser größer um','0','30','1','10')+'<div class="readout" id="epr"></div>',
  fig:(el,root)=>{const draw=p=>{const k=1+p/100,t0=tEgg(41.03),t1=t0*k*k;
    el.innerHTML='<svg viewBox="0 0 640 280" role="img" aria-label="Ei um '+p+' Prozent größer"><ellipse cx="110" cy="150" rx="'+38+'" ry="'+50+'" fill="none" stroke="#5D6B85" stroke-width="2" stroke-dasharray="4 4"/><ellipse cx="110" cy="150" rx="'+(38*k)+'" ry="'+(50*k)+'" fill="rgba(255,181,71,.12)" stroke="'+AM+'" stroke-width="3"/><text x="110" y="250" fill="'+TX+'" font-family="Schibsted Grotesk" font-size="13" text-anchor="middle">d × '+fmt(k.toFixed(2))+'</text>'+
    '<g font-family="Schibsted Grotesk" font-size="13"><text x="250" y="96" fill="'+TX+'">Kochzeit vorher</text><rect x="250" y="106" width="'+(t0*48)+'" height="22" rx="4" fill="#5D6B85"/><text x="'+(256+t0*48)+'" y="122" fill="'+TX+'">5 min</text><text x="250" y="170" fill="'+CY+'">Kochzeit nachher</text><rect x="250" y="180" width="'+(t1*48)+'" height="22" rx="4" fill="'+CY+'"/><text x="'+(256+t1*48)+'" y="196" fill="'+CY+'">'+fmt(t1.toFixed(2))+' min</text></g></svg>';
    root.querySelector('#epr').innerHTML='<span>d: +'+p+' %</span><span style="color:var(--cyan)">t: × '+fmt((k*k).toFixed(4))+' → +'+fmt(((k*k-1)*100).toFixed(2))+' %</span>'};const r=root.querySelector('#ep');r.oninput=()=>draw(+r.value);draw(10)}},
 {t:'Die Lücken',html:'<h3>Nur ein Paar passt</h3><div class="opt3"><div class="y">10 % → 21 % <small>1,1² = 1,21</small></div><div class="n">20 % → ? <small>1,2² = 1,44, also +44 %, nicht im Angebot</small></div><div class="n">21 % → ? <small>1,21² = 1,4641, also +46 %, nicht im Angebot</small></div></div><div class="key">Typischer Fehler: 10 % → 20 %. Das wäre „doppelt so viel Prozent“. Beim Quadrieren multiplizieren sich die Faktoren.</div>',
  fig:el=>{const pl=P({W:640,H:280,x0:0,x1:32,y0:0,y1:75});el.innerHTML='<svg viewBox="0 0 640 280" role="img" aria-label="Zunahme der Kochzeit in Prozent über Zunahme des Durchmessers">'+pl.axes([10,20,30],[20,40,60],'d größer in %','t länger in %')+'<path d="'+pl.path(p=>((1+p/100)**2-1)*100,0,32)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><path d="'+pl.path(p=>p,0,32)+'" fill="none" stroke="#5D6B85" stroke-dasharray="5 5"/><circle cx="'+pl.sx(10)+'" cy="'+pl.sy(21)+'" r="7" fill="'+GR+'"/><text x="'+(pl.sx(10)+12)+'" y="'+(pl.sy(21)-8)+'" fill="'+GR+'" font-family="Schibsted Grotesk" font-size="13">(10 | 21)</text><text x="'+pl.sx(26)+'" y="'+(pl.sy(26)+22)+'" fill="#5D6B85" font-family="Schibsted Grotesk" font-size="12">gleich viel Prozent</text></svg>'}}]},
{id:'25a2',label:'a2',type:'input',
 q:'Dieses Ei erreicht die gewünschte Innentemperatur von 70 °C nach einer Kochzeit von 5 Minuten.<br><br><b>2)</b> Berechnen Sie den Durchmesser d dieses Eies.',
 fields:[IN('<span class="b6">d ≈</span>','<span class="b6">mm</span>',120,'Durchmesser')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,40.95,41.1))return ok('Richtig: d ≈ 41,0 mm.');if(inr(v,1683,1684))return no('Das ist d². Die Wurzel fehlt noch.');if(inr(v,-41.1,-40.95))return no('Ein Durchmesser ist positiv.');return no('Noch nicht.')},
 hints:['Setzen Sie t = 5 und T = 70 ein. Dann bleibt nur d unbekannt.'],
 sol:'5 = 0,0016 · d² · ln('+fr(192,'100 – 70')+')<br>d<sub>1</sub> = 41,0… mm (d<sub>2</sub> = –41,0…)',
 walk:()=>[
 {t:'Einsetzen',html:'<h3>Zwei Zahlen sind bekannt</h3><p>t = 5 Minuten und T = 70 °C. Gesucht ist d.</p><div class="eq" style="font-size:17px">5 = 0,0016 · d² · ln('+fr(192,'100 – 70')+')</div>',fig:el=>{el.innerHTML='<svg viewBox="0 0 640 220" role="img" aria-label="Formel mit eingesetzten Werten"><text x="320" y="100" fill="#E6ECF5" font-family="Schibsted Grotesk" font-size="26" text-anchor="middle"><tspan fill="'+GR+'">5</tspan> = 0,0016 · <tspan fill="'+AM+'">d</tspan>² · ln(192 / (100 − <tspan fill="'+GR+'">70</tspan>))</text><text x="320" y="160" fill="'+TX+'" font-family="Schibsted Grotesk" font-size="14" text-anchor="middle">grün eingesetzt, bernstein gesucht</text></svg>'}},
 {t:'Händisch',html:'<h3>Schritt für Schritt</h3>'+HANDBTNS,fig:handStep([['5 = 0,0016 · d² · ln(6,4)','192 : 30 = 6,4'],['ln(6,4) = 1,8562…','Taschenrechner'],['5 = 0,0029700… · d²','0,0016 · 1,8562…'],['d² = 1683,4…','durch 0,0029700… dividiert'],['d = 41,0… mm','nur die positive Wurzel ist ein Durchmesser']])},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['NLöse(5 = 0.0016 d^2 ln(192 / (100 - 70)), d)','{d = -41.03, d = 41.03}']],['Die Gleichung so eintippen, wie sie dasteht. Dezimalpunkt statt Komma.','Zwei Lösungen. Die negative fällt weg: d ≈ 41,0 mm.'])},
 {t:'Bild dazu',html:'<h3>Kochzeit über Durchmesser</h3><p>Die Kurve zeigt t in Abhängigkeit von d bei 70 °C. Wo erreicht sie 5 Minuten?</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:0,x1:60,y0:0,y1:11});el.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Kochzeit in Abhängigkeit vom Durchmesser">'+pl.axes([10,20,30,40,50],[2,4,6,8,10],'d in mm','t in min')+'<line x1="'+pl.sx(0)+'" y1="'+pl.sy(5)+'" x2="'+pl.sx(60)+'" y2="'+pl.sy(5)+'" stroke="'+GR+'" stroke-dasharray="5 5"/><path d="'+pl.path(tEgg,0,58)+'" fill="none" stroke="#2A3650" stroke-width="2"/><path id="egt" fill="none" stroke="'+CY+'" stroke-width="3"/><circle id="eg" r="6" fill="#fff" cx="'+pl.sx(0)+'" cy="'+pl.sy(0)+'"/><line x1="'+pl.sx(41.03)+'" y1="'+pl.sy(5)+'" x2="'+pl.sx(41.03)+'" y2="'+pl.sy(0)+'" stroke="'+AM+'" stroke-dasharray="3 4"/><text x="'+pl.sx(41.03)+'" y="'+(pl.sy(0)-8)+'" fill="'+AM+'" font-family="Schibsted Grotesk" font-size="13" text-anchor="middle">41,0</text></svg>';const go=()=>fly(el.querySelector('svg'),pl,tEgg,0,41.03,1800,'eg');go();return go}}]},
{id:'25b1',label:'b1',type:'input',pm:'[0 / ½ / 1 P.]',
 q:'Ein bestimmter Stall für Hühner hat in der Ansicht von vorne modellhaft die Form eines gleichschenkeligen Dreiecks (siehe nachstehende nicht maßstabgetreue Abbildung).'+stall()+'Es gilt:<br>x = 1,2 m<br>α = 60°<br><br><b>1)</b> Ermitteln Sie h und c.',
 fields:[IN('<span class="b6">h =</span>','<span class="b6">m</span>',110,'h'),IN('<span class="b6">c =</span>','<span class="b6">m</span>',110,'c')],
 grade:a=>{const v=(a.v||[]).map(num);if(v.every(isNaN))return no('Noch nichts eingetragen.');const h=inr(v[0],1.035,1.045),c=inr(v[1],1.19,1.21);if(h&&c)return ok('Beides richtig.');
   if(!h&&inr(v[0],0.59,0.61))return [c?.5:0,'Für h braucht man den Sinus: h liegt dem Winkel α gegenüber.'];if(!c&&inr(v[1],0.59,0.61))return [h?.5:0,'0,6 m ist nur die halbe Basis.'];return [(h?.5:0)+(c?.5:0),h?'h stimmt, c noch nicht.':c?'c stimmt, h noch nicht.':'Noch nicht.']},
 hints:['Die Höhe h teilt das Dreieck in zwei rechtwinkelige Dreiecke.','sin(α) = h / x und cos(α) = (c/2) / x.'],
 sol:'h = 1,039… m<br>c = 1,2 m',
 walk:()=>{const tri=(el,alpha,split)=>{const ar=alpha*Math.PI/180,x=1.2,hm=x*Math.sin(ar),cm=2*x*Math.cos(ar),sc=205,Ay=272,Ax=320-cm*sc/2-(split||0)/2;
   const A=[Ax,Ay],M=[Ax+cm/2*sc,Ay],B=[Ax+cm*sc,Ay],C=[Ax+cm/2*sc,Ay-hm*sc],dx=split||0;
   el.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Dreieck mit Basiswinkel '+alpha+' Grad"><path d="M'+A+' L'+M+' L'+C+' Z" fill="rgba(92,225,230,.10)" stroke="'+CY+'" stroke-width="3"/><g transform="translate('+dx+' 0)"><path d="M'+M+' L'+B+' L'+C+' Z" fill="rgba(255,181,71,.10)" stroke="'+AM+'" stroke-width="3"/></g><line x1="'+M[0]+'" y1="'+M[1]+'" x2="'+C[0]+'" y2="'+C[1]+'" stroke="'+GR+'" stroke-width="3"/>'+
   '<g font-family="Schibsted Grotesk" font-size="14"><text x="'+(A[0]+(C[0]-A[0])/2-40)+'" y="'+(A[1]+(C[1]-A[1])/2)+'" fill="'+CY+'">x = 1,2</text><text x="'+(M[0]+8)+'" y="'+(M[1]+(C[1]-M[1])/2)+'" fill="'+GR+'">h = '+fmt(hm.toFixed(3))+'</text><text x="'+(A[0]+(M[0]-A[0])/2)+'" y="'+(A[1]+22)+'" fill="'+CY+'" text-anchor="middle">c/2 = '+fmt((cm/2).toFixed(3))+'</text><text x="'+(A[0]+26)+'" y="'+(A[1]-8)+'" fill="'+TX+'">'+alpha+'°</text></g></svg>'};return [
 {t:'Halbieren',html:'<h3>Zwei rechtwinkelige Dreiecke</h3><p>Die Höhe h steht normal auf c und trifft c genau in der Mitte. Links entsteht ein rechtwinkeliges Dreieck mit Hypotenuse x = 1,2 m und dem Winkel α.</p><button class="btn sec sm" data-replay>Auseinanderziehen</button>',
  fig:el=>{const go=()=>anim(1200,k=>tri(el,60,Math.round(60*Math.sin(Math.PI*Math.min(1,k*1.3)/2))));go();return go}},
 {t:'h berechnen',html:'<h3>Gegenkathete gesucht</h3><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:8px"><span>sin(α) = '+fr('h','x')+'</span><span>h = 1,2 · sin(60°) = 1,039… m</span></div>',fig:el=>tri(el,60,30)},
 {t:'c berechnen',html:'<h3>Ankathete gesucht</h3><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:8px"><span>cos(α) = '+fr('c/2','x')+'</span><span>c/2 = 1,2 · cos(60°) = 0,6</span><span>c = 1,2 m</span></div><div class="key">Abkürzung: Bei α = 60° hat auch der Winkel oben 60°. Das Dreieck ist gleichseitig, also c = x = 1,2 m.</div>',fig:el=>tri(el,60,0)},
 {t:'Winkel ändern',html:'<h3>Spielen Sie mit α</h3><p>Nur bei 60° sind alle drei Seiten gleich lang.</p>'+range('al','Basiswinkel α in °','30','75','1','60'),
  fig:(el,root)=>{const r=root.querySelector('#al');r.oninput=()=>tri(el,+r.value,0);tri(el,60,0)}}]}},
{id:'25c1',label:'c1',type:'input',
 q:'Die Funktion f: [10; 20] → ℝ<sup>+</sup> beschreibt modellhaft die Entwicklung der Masse eines bestimmten Kükens in einem Ei in Abhängigkeit von der Zeit t.<div class="formula">f(t) = 0,14 · t² – 1,4 · t + 2,4</div>t … Zeit in Tagen<br>f(t) … Masse des Kükens im Ei zum Zeitpunkt t in g<br><br>Zum Zeitpunkt t<sub>1</sub> nimmt die Masse des Kükens im Ei um 1,96 g/Tag zu.<br><br><b>1)</b> Berechnen Sie t<sub>1</sub>.',
 fields:[IN('<span class="b6">t<sub>1</sub> =</span>','<span class="b6">Tage</span>',100,'t1')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,11.99,12.01))return ok('Richtig: t₁ = 12 Tage.');if(inr(v,9.6,9.8)||inr(v,0.2,0.35))return no('Das ist der Zeitpunkt, an dem die Masse 1,96 g beträgt. Gesucht ist die Zunahme pro Tag, also f′.');return no('Noch nicht.')},
 hints:['„nimmt um 1,96 g/Tag zu“ ist eine momentane Änderungsrate.'],sol:'f′(t<sub>1</sub>) = 1,96<br>t<sub>1</sub> = 12 Tage',
 walk:()=>[
 {t:'Was ist gesucht?',html:'<h3>Gramm pro Tag ist eine Steigung</h3><p>Die Einheit verrät es: g/Tag ist Masse pro Zeit. Gesucht ist der Zeitpunkt, an dem die Tangente die Steigung 1,96 hat.</p><div class="key">f′(t<sub>1</sub>) = 1,96, nicht f(t<sub>1</sub>) = 1,96.</div>',fig:el=>{el.innerHTML='<svg viewBox="0 0 640 200" role="img" aria-label="Einheit Gramm pro Tag"><text x="320" y="96" fill="#E6ECF5" font-family="Schibsted Grotesk" font-size="34" text-anchor="middle"><tspan fill="'+AM+'">g</tspan> / <tspan fill="'+CY+'">Tag</tspan></text><text x="320" y="146" fill="'+TX+'" font-family="Schibsted Grotesk" font-size="15" text-anchor="middle">Änderung der Masse pro Zeit = f′</text></svg>'}},
 {t:'Händisch',html:'<h3>Ableiten und gleichsetzen</h3>'+HANDBTNS,fig:handStep([['f′(t) = 0,28 · t – 1,4','Potenzregel, die Konstante fällt weg'],['0,28 · t – 1,4 = 1,96',''],['0,28 · t = 3,36','+ 1,4'],['t = 12','liegt in [10; 20]']])},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['f(t):=0.14t^2-1.4t+2.4',''],["Löse(f'(t)=1.96)",'{t = 12}']],['Funktion definieren.','Der Strich für die Ableitung ist der Apostroph auf der Tastatur.','t₁ = 12 Tage.'])},
 {t:'Tangente ziehen',html:'<h3>Steigung ablesen</h3><p>Verschieben Sie den Zeitpunkt. Bei t = 12 hat die Tangente genau die Steigung 1,96.</p>'+range('kt','Zeitpunkt t in Tagen','10','20','0.5','15')+'<div class="readout" id="ktr"></div>',
  fig:(el,root)=>{const pl=P({W:640,H:300,x0:9,x1:21,y0:0,y1:35});const draw=t=>{const m=fKd(t),y=fK(t),a=t-2.5,b=t+2.5,hit=Math.abs(t-12)<0.01;el.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Tangente bei t gleich '+t+'">'+pl.axes([10,12,14,16,18,20],[10,20,30],'t in Tagen','f(t) in g')+'<path d="'+pl.path(fK,10,20)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><line x1="'+pl.sx(a)+'" y1="'+pl.sy(y+m*(a-t))+'" x2="'+pl.sx(b)+'" y2="'+pl.sy(y+m*(b-t))+'" stroke="'+(hit?GR:AM)+'" stroke-width="3"/><circle cx="'+pl.sx(t)+'" cy="'+pl.sy(y)+'" r="7" fill="#fff" stroke="'+(hit?GR:AM)+'" stroke-width="3"/></svg>';root.querySelector('#ktr').innerHTML='<span>t = '+fmt(t)+'</span><span style="color:'+(hit?'var(--green)':'var(--amber)')+'">f′('+fmt(t)+') = '+fmt(m.toFixed(2))+' g/Tag</span>'};const r=root.querySelector('#kt');r.oninput=()=>draw(+r.value);draw(15)}}]}
]});

/* ================= 26 Gitarre ================= */
function guitarQ(){let s='<svg viewBox="0 0 560 190" style="max-width:520px;margin:12px auto" role="img" aria-label="Schema einer Gitarre mit Sattel, Bünden, Steg und Saitenlänge l0">';
  s+='<rect x="18" y="74" width="52" height="38" rx="6" fill="#E3E1DA" stroke="'+INK+'" stroke-width="1.5"/>';for(let i=0;i<3;i++)s+='<circle cx="'+(30+i*14)+'" cy="68" r="4" fill="#fff" stroke="'+INK+'"/><circle cx="'+(30+i*14)+'" cy="118" r="4" fill="#fff" stroke="'+INK+'"/>';
  s+='<path d="M300 93 C300 40 360 32 395 52 C415 64 425 60 440 48 C480 18 545 40 545 93 C545 146 480 168 440 138 C425 126 415 122 395 134 C360 154 300 146 300 93 Z" fill="#E3E1DA" stroke="'+INK+'" stroke-width="1.6"/>';
  s+='<rect x="70" y="82" width="270" height="22" fill="#CFCBC0" stroke="'+INK+'" stroke-width="1.2"/><circle cx="378" cy="93" r="18" fill="#fff" stroke="'+INK+'" stroke-width="1.5"/><circle cx="378" cy="93" r="12" fill="'+INK+'"/><rect x="455" y="78" width="9" height="30" fill="'+INK+'"/>';
  const l0=459-72;for(let x=1;x<=12;x++){const px=72+l0*(1-Math.pow(0.5,x/12));s+='<line x1="'+px+'" y1="82" x2="'+px+'" y2="104" stroke="'+INK+'" stroke-width="'+(x===1||x===12?1.8:1)+'"/>'}
  for(let i=0;i<6;i++)s+='<line x1="70" y1="'+(85+i*3.2)+'" x2="459" y2="'+(85+i*3.2)+'" stroke="#55606F" stroke-width=".7"/>';
  s+='<line x1="72" y1="78" x2="72" y2="108" stroke="'+INK+'" stroke-width="3"/>';
  const f1=72+l0*(1-Math.pow(0.5,1/12)),f12=72+l0*0.5;
  s+='<g font-size="12" fill="'+INK+'"><text x="44" y="42">Sattel</text><text x="'+(f12-28)+'" y="42">12. Bund</text><text x="440" y="42">Steg</text><text x="'+(f1+8)+'" y="138">1. Bund</text></g><line x1="66" y1="46" x2="72" y2="76" stroke="'+INK+'" stroke-width=".8"/><line x1="'+f12+'" y1="46" x2="'+f12+'" y2="80" stroke="'+INK+'" stroke-width=".8"/><line x1="458" y1="46" x2="459" y2="76" stroke="'+INK+'" stroke-width=".8"/><line x1="'+(f1+6)+'" y1="128" x2="'+(f1+1)+'" y2="106" stroke="'+INK+'" stroke-width=".8"/>';
  s+='<line x1="72" y1="150" x2="72" y2="172" stroke="'+INK+'" stroke-width=".8"/><line x1="459" y1="112" x2="459" y2="172" stroke="'+INK+'" stroke-width=".8"/>'+ARW(265,166,74,166,INK,1)+ARW(265,166,457,166,INK,1)+'<text x="265" y="184" font-size="13" font-style="italic" fill="'+INK+'" text-anchor="middle">ℓ<tspan font-size="9" dy="3">0</tspan></text>';
  return s+'</svg>'}
const aG=Math.pow(0.5,1/12);
function fretFig(el,x){const X0=40,X1=600,l0=X1-X0,pos=k=>X0+l0*(1-Math.pow(aG,k));let s='<svg viewBox="0 0 640 230" role="img" aria-label="Saite mit Bund '+x+'">';
  s+='<rect x="'+X0+'" y="80" width="'+l0+'" height="40" fill="#0E1626" stroke="'+LN+'"/>';for(let k=1;k<=18;k++)s+='<line x1="'+pos(k)+'" y1="80" x2="'+pos(k)+'" y2="120" stroke="'+(k===12?AM:'#3A4A66')+'" stroke-width="'+(k===12?2:1)+'"/>';
  s+='<line x1="'+X0+'" y1="78" x2="'+X0+'" y2="122" stroke="#E6ECF5" stroke-width="4"/><line x1="'+X1+'" y1="74" x2="'+X1+'" y2="126" stroke="#E6ECF5" stroke-width="6"/>';
  const px=pos(x);s+='<line x1="'+X0+'" y1="100" x2="'+px+'" y2="100" stroke="#5D6B85" stroke-width="2"/><path d="M'+px+' 100 Q '+((px+X1)/2)+' 86 '+X1+' 100" fill="none" stroke="'+CY+'" stroke-width="3"/><path d="M'+px+' 100 Q '+((px+X1)/2)+' 114 '+X1+' 100" fill="none" stroke="'+CY+'" stroke-width="3" opacity=".45"/>';
  if(x>0)s+='<circle cx="'+(px-8)+'" cy="100" r="9" fill="'+AM+'"/>';
  s+='<g font-family="Schibsted Grotesk" font-size="12" fill="'+TX+'"><text x="'+X0+'" y="66" text-anchor="middle">Sattel</text><text x="'+X1+'" y="66" text-anchor="middle">Steg</text><text x="'+pos(12)+'" y="140" text-anchor="middle" fill="'+AM+'">12</text></g>';
  s+=ARW((px+X1)/2,170,px+2,170,CY,1.6)+ARW((px+X1)/2,170,X1-2,170,CY,1.6)+'<text x="'+((px+X1)/2)+'" y="196" fill="'+CY+'" font-family="Schibsted Grotesk" font-size="14" text-anchor="middle">L = '+fmt((Math.pow(aG,x)).toFixed(4))+' · ℓ₀</text>';
  el.innerHTML=s+'</svg>'}
function gtr(x){const E=Math.pow(Math.max(0,1-Math.pow(Math.abs(x-4)/4,10)),0.35);return E*(1.05+0.3*Math.exp(-(((x-1.9)/1.2)**2))+0.5*Math.exp(-(((x-6)/1.4)**2)))}
function guitarTop(pl,ink,fillTop,fillBot,hole){const top=pl.path(gtr,0,8,240),bot=pl.path(x=>-gtr(x),0,8,240);let s='';
  if(fillTop)s+='<path d="'+top+' L'+pl.sx(8)+' '+pl.sy(0)+' L'+pl.sx(0)+' '+pl.sy(0)+' Z" fill="'+fillTop+'"/>';if(fillBot)s+='<path d="'+bot+' L'+pl.sx(8)+' '+pl.sy(0)+' L'+pl.sx(0)+' '+pl.sy(0)+' Z" fill="'+fillBot+'"/>';
  s+='<path d="'+top+'" fill="none" stroke="'+ink+'" stroke-width="2.2"/><path d="'+bot+'" fill="none" stroke="'+ink+'" stroke-width="2" stroke-dasharray="5 4"/>';if(hole!==false)s+='<circle cx="'+pl.sx(2.1)+'" cy="'+pl.sy(0)+'" r="'+(pl.sx(2.6)-pl.sx(2.1))+'" fill="'+(hole||'#0A0F1A')+'" stroke="'+ink+'"/>';return s}
T2.push({nr:26,teil:2,title:'Gitarre',intro:'Bei einer Gitarre sind Saiten zwischen dem Steg und dem Sattel gespannt. Wenn eine Saite gezupft wird, schwingt sie. Am Griffbrett einer Gitarre befinden sich Bünde aus Metall.'+guitarQ()+'<div style="font-size:12px;opacity:.7">Schema nachgezeichnet von OpenMath. Im Original steht eine Grafik von pixabay.</div>',items:[
{id:'26a1',label:'a1',type:'input',
 q:'Durch Niederdrücken einer Saite kann die Länge der schwingenden Saite verkürzt werden, wodurch beim Zupfen ein höherer Ton erklingt. Die Länge der schwingenden Saite L kann näherungsweise mithilfe der nachstehenden Formel berechnet werden.<div class="formula">L = ℓ<sub>0</sub> · a<sup>x</sup></div>x … Nummer des Bundes, wobei der Bund mit x = 0 Sattel genannt wird, mit x ∈ {0, 1, …, 18}<br>L … Länge der schwingenden Saite vom Bund mit der Nummer x bis zum Steg in mm<br>ℓ<sub>0</sub> … Länge der schwingenden Saite vom Sattel bis zum Steg in mm<br>a … positiver Parameter<br><br>Für x = 12 ist die Länge der schwingenden Saite L halb so groß wie ℓ<sub>0</sub>.<br><br><b>1)</b> Berechnen Sie den Parameter a.',
 fields:[IN('<span class="b6">a ≈</span>','',130,'a')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,0.9435,0.9442))return ok('Richtig: a ≈ 0,94387.');if(inr(v,0.04,0.045))return no('Das ist 0,5 : 12. Hier steht a hoch 12, da braucht man die 12. Wurzel.');if(inr(v,1.059,1.06))return no('Das ist der Kehrwert. L wird kürzer, also ist a kleiner als 1.');return no('Noch nicht.')},
 hints:['Setzen Sie x = 12 und L = 0,5 · ℓ<sub>0</sub> ein. ℓ<sub>0</sub> kürzt sich weg.'],sol:'0,5 = a<sup>12</sup><br>a = 0,94387…',
 walk:()=>[
 {t:'Bünde verstehen',html:'<h3>Mit jedem Bund kürzer</h3><p>Ziehen Sie den Regler. Der Finger drückt die Saite auf einen Bund, nur das Stück bis zum Steg schwingt. Pro Bund wird die schwingende Länge mit a multipliziert.</p>'+range('fx','Bund x','0','18','1','0')+'<div class="key">Beim 12. Bund ist genau die Hälfte übrig. Darum liegt der 12. Bund in der Mitte zwischen Sattel und Steg.</div>',
  fig:(el,root)=>{const r=root.querySelector('#fx');r.oninput=()=>fretFig(el,+r.value);fretFig(el,0)}},
 {t:'Händisch',html:'<h3>Zwölfte Wurzel</h3>'+HANDBTNS,fig:handStep([['ℓ<sub>0</sub> · a<sup>12</sup> = 0,5 · ℓ<sub>0</sub>','x = 12, halbe Länge'],['a<sup>12</sup> = 0,5','durch ℓ<sub>0</sub> dividiert'],['a = <sup>12</sup>√0,5','a ist positiv'],['a = 0,94387…','am Taschenrechner: 0,5^(1/12)']])},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['NLöse(0.5 = a^12, a)','{a = -0.94387, a = 0.94387}']],['ℓ₀ muss man gar nicht eintippen, es kürzt sich weg. Für fünf Nachkommastellen unter Einstellungen die Rundung erhöhen.','a ist laut Angabe positiv: a ≈ 0,94387.'])}]},
{id:'26a2',label:'a2',type:'input',
 q:'<b>2)</b> Berechnen Sie, um wie viel Prozent die Länge der schwingenden Saite für x = 4 kürzer als ℓ<sub>0</sub> ist.',
 fields:[IN('<span class="b6">um rund</span>','<span class="b6">%</span>',100,'Prozent')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,20.4,21.1))return ok('Richtig: rund 21 % kürzer (genau 20,6… %).');if(inr(v,79.2,79.5))return no('79,4 % ist die Länge, die übrig bleibt. Gefragt ist, um wie viel sie kürzer ist.');if(inr(v,0.205,0.21))return no('Als Prozentsatz angeben: 0,206 sind 20,6 %.');if(inr(v,33,33.4))return no('Vier Bünde sind nicht ein Drittel von zwölf im Sinn der Länge. Die Länge ändert sich mit Faktoren, nicht linear.');return no('Noch nicht.')},
 hints:['L(4) = ℓ<sub>0</sub> · a<sup>4</sup>. Welcher Anteil von ℓ<sub>0</sub> ist das?'],sol:'ℓ<sub>0</sub> · a<sup>4</sup> = ℓ<sub>0</sub> · 0,793…<br>Die Länge der schwingenden Saite ist für x = 4 um rund 21 % kürzer als ℓ<sub>0</sub>.',
 walk:()=>[
 {t:'Länge bei Bund 4',html:'<h3>Einsetzen</h3><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:8px"><span>L = ℓ<sub>0</sub> · 0,94387…<sup>4</sup></span><span>L = 0,7937… · ℓ<sub>0</sub></span></div><p>Bei Bund 4 schwingen also noch 79,4 % der ganzen Saite.</p>',fig:el=>fretFig(el,4)},
 {t:'Kürzer um …',html:'<h3>Die Differenz zählt</h3><div class="eq" style="font-size:16px">1 – 0,7937… = 0,2063… ≈ 21 %</div><div class="key">„um wie viel Prozent kürzer“ fragt nach dem Stück, das fehlt, nicht nach dem Stück, das übrig bleibt.</div>'+range('fb','Bund x','0','18','1','4')+'<div class="readout" id="fbr"></div>',
  fig:(el,root)=>{const draw=x=>{const q=Math.pow(aG,x);el.innerHTML='<svg viewBox="0 0 640 220" role="img" aria-label="Balken für ℓ0 und L bei Bund '+x+'"><g font-family="Schibsted Grotesk" font-size="13"><text x="40" y="60" fill="'+TX+'">ℓ₀</text><rect x="40" y="70" width="560" height="28" rx="4" fill="#5D6B85"/><text x="40" y="136" fill="'+CY+'">L bei Bund '+x+'</text><rect x="'+(40+560*(1-q))+'" y="146" width="'+(560*q)+'" height="28" rx="4" fill="'+CY+'"/><rect x="40" y="146" width="'+(560*(1-q))+'" height="28" rx="4" fill="rgba(255,122,89,.25)" stroke="'+CO+'" stroke-dasharray="4 3"/><text x="'+(44+280*(1-q))+'" y="200" fill="'+CO+'" text-anchor="middle">'+(x?fmt(((1-q)*100).toFixed(1))+' % kürzer':'')+'</text></g></svg>';root.querySelector('#fbr').innerHTML='<span>L = '+fmt(q.toFixed(4))+' · ℓ₀</span><span style="color:var(--coral,#FF7A59)">kürzer um '+fmt(((1-q)*100).toFixed(1))+' %</span>'};const r=root.querySelector('#fb');r.oninput=()=>draw(+r.value);draw(4)}}]},
{id:'26b1',label:'b1',
 q:'Ein Unternehmen produziert Saiten für Gitarren. Aus Erfahrung weiß man, dass eine nach dem Zufallsprinzip ausgewählte Saite mit einer Wahrscheinlichkeit von 3 % fehlerhaft ist.<br><br>Im Rahmen der Qualitätssicherung wird bei einer bestimmten Überprüfung eine Zufallsstichprobe von n Saiten (n &gt; 2) untersucht.<br><br><b>1)</b> Vervollständigen Sie die nachstehende Formel zur Berechnung der gesuchten Wahrscheinlichkeit.',
 widget(el,a,ch,lock){a.v=a.v||[];const box=(i,w,lab,sup)=>'<input class="inp" data-i="'+i+'" aria-label="'+lab+'" style="width:'+w+'px;height:'+(sup?28:34)+'px;min-height:0;padding:0 4px;text-align:center;'+(sup?'font-size:13px;vertical-align:super':'')+'"'+(lock?' disabled':'')+'>';
   el.innerHTML='<div class="ans b6" style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:16px;margin-top:12px">P(„genau 2 Saiten sind fehlerhaft“) = <span class="cv" style="border-radius:12px;gap:4px;padding:4px 8px"><span>n</span><span>'+box(0,44,'untere Zahl im Binomialkoeffizienten')+'</span></span> · 0,03'+box(1,40,'Hochzahl bei 0,03',1)+' · '+box(2,64,'Basis')+box(3,64,'Hochzahl bei der Basis',1)+'</div>';
   el.querySelectorAll('input').forEach(i=>{i.value=a.v[+i.dataset.i]||'';i.oninput=()=>{a.v[+i.dataset.i]=i.value;ch()}})},
 grade:a=>{const v=a.v||[];if(!v.some(Boolean))return no('Noch nichts eingetragen.');const k=num(v[0]),e1=num(v[1]),b=num(v[2]),f=expr(v[3],['n']);const e2=f&&[5,9,20].every(n=>Math.abs(f({n})-(n-2))<1e-9);
   if(k===2&&e1===2&&inr(b,0.97,0.97)&&e2)return ok('Richtig.');const miss=[];if(k!==2)miss.push('Binomialkoeffizient');if(e1!==2)miss.push('Hochzahl bei 0,03');if(!inr(b,0.97,0.97))miss.push('Basis');if(!e2)miss.push('letzte Hochzahl');return no('Noch nicht: '+miss.join(', ')+'. Der Punkt gibt es nur für die ganze Formel.')},
 hints:['Genau 2 fehlerhaft heißt: 2 Saiten mit 0,03, die übrigen mit 0,97.','Wie viele Saiten sind nicht fehlerhaft?'],
 sol:'P(„genau 2 Saiten sind fehlerhaft“) = '+binom('n',2)+' · 0,03<sup>2</sup> · 0,97<sup>n – 2</sup>',
 walk:()=>[
 {t:'Modell',html:'<h3>n Saiten, jede für sich</h3><p>Jede Saite ist mit 3 % fehlerhaft, unabhängig von den anderen. Das ist eine Binomialverteilung mit p = 0,03.</p>'+range('bn','Stichprobe n','3','12','1','6')+'<button class="btn sec sm" id="bnx" style="margin-top:10px">Andere Anordnung</button><div class="readout" id="bnr"></div>',
  fig:(el,root)=>{let n=6,seed=0;const pairs=n=>{const r=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)r.push([i,j]);return r};const C=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
   const draw=()=>{const ps=pairs(n),p=ps[seed%ps.length];let s='<svg viewBox="0 0 640 220" role="img" aria-label="'+n+' Saiten, zwei davon fehlerhaft">';const w=Math.min(48,520/n);for(let i=0;i<n;i++){const x=60+i*(520/n)+(520/n-w)/2,bad=p.includes(i);s+='<rect x="'+x+'" y="50" width="'+w+'" height="110" rx="8" fill="'+(bad?'rgba(255,122,89,.18)':'rgba(91,211,138,.10)')+'" stroke="'+(bad?CO:GR)+'" stroke-width="2"/><path d="M'+(x+w/2)+' 60 Q '+(x+w/2+(bad?8:4))+' 105 '+(x+w/2)+' 150" fill="none" stroke="'+(bad?CO:GR)+'" stroke-width="2.5"/><text x="'+(x+w/2)+'" y="186" fill="'+(bad?CO:GR)+'" font-family="Schibsted Grotesk" font-size="12" text-anchor="middle">'+(bad?'0,03':'0,97')+'</text>'}el.innerHTML=s+'</svg>';
    root.querySelector('#bnr').innerHTML='<span>diese Anordnung: 0,03² · 0,97<sup>'+(n-2)+'</sup></span><span style="color:var(--amber)">Anordnungen: ('+n+' über 2) = '+C(n,2)+'</span>'};
   const r=root.querySelector('#bn');r.oninput=()=>{n=+r.value;seed=0;draw()};root.querySelector('#bnx').onclick=()=>{seed++;draw()};draw()}},
 {t:'Formel bauen',html:'<h3>Drei Bausteine</h3>'+HANDBTNS,fig:handStep([['0,03 · 0,03 · 0,97 · … · 0,97','eine bestimmte Anordnung'],['= 0,03<sup>2</sup> · 0,97<sup>n – 2</sup>','2 fehlerhaft, n – 2 in Ordnung'],[binom('n',2)+' Anordnungen','welche 2 der n Saiten fehlerhaft sind'],['P = '+binom('n',2)+' · 0,03<sup>2</sup> · 0,97<sup>n – 2</sup>','Bernoulli-Formel']])}]},
{id:'26c1',label:'c1',type:'mc',
 q:'In der nachstehenden Abbildung ist ein Teil einer Gitarre modellhaft in der Ansicht von oben in einem Koordinatensystem dargestellt.'+(()=>{const pl=P({W:420,H:230,x0:-1,x1:9.6,y0:-2.1,y1:2.5,l:10,r:10,t:10,b:10});return '<svg viewBox="0 0 420 230" style="max-width:400px;margin:10px auto" role="img" aria-label="Gitarrenkorpus zwischen den Graphen von g und h mit Schallloch">'+'<path d="'+pl.path(gtr,0,8,240)+' L'+pl.sx(8)+' '+pl.sy(0)+' L'+pl.sx(0)+' '+pl.sy(0)+' Z" fill="#B9BCC3"/><path d="'+pl.path(x=>-gtr(x),0,8,240)+' L'+pl.sx(8)+' '+pl.sy(0)+' L'+pl.sx(0)+' '+pl.sy(0)+' Z" fill="#B9BCC3"/>'+guitarTop(pl,INK,null,null,INK)+'<line x1="'+pl.sx(-0.8)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(9.4)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'" stroke-width="1.3"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-2)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(2.4)+'" stroke="'+INK+'" stroke-width="1.3"/><g font-size="12" font-style="italic" fill="'+INK+'"><text x="'+(pl.sx(0)-14)+'" y="'+(pl.sy(0)+14)+'">O</text><text x="'+(pl.sx(8)+4)+'" y="'+(pl.sy(0)+14)+'">a</text><text x="'+pl.sx(9.2)+'" y="'+(pl.sy(0)-6)+'">x</text><text x="'+(pl.sx(0)+6)+'" y="'+(pl.sy(2.4)+10)+'">g(x), h(x)</text><text x="'+pl.sx(4.2)+'" y="'+(pl.sy(1.25)-6)+'">g</text><text x="'+pl.sx(4.2)+'" y="'+(pl.sy(-1.25)+16)+'">h</text></g></svg>'})()+'Die obere Begrenzungslinie im Intervall [0; a] wird durch den Graphen der integrierbaren Funktion g modelliert.<br>Die untere Begrenzungslinie im Intervall [0; a] wird durch den Graphen der integrierbaren Funktion h modelliert.<br><br>Es gilt: h(x) = –g(x)<br><br>Die schwarz markierte kreisförmige Fläche hat den Radius r und wird als Schallloch bezeichnet. Es soll der Flächeninhalt A der grau markierten Fläche berechnet werden.<br><br><b>1)</b> Kreuzen Sie die beiden zutreffenden Formeln an.',
 opts:['A = ∫<sub>0</sub><sup>a</sup> (g(x) – h(x)) dx – π · r²','A = 2 · ∫<sub>0</sub><sup>a</sup> g(x) dx – π · r²','A = ∫<sub>0</sub><sup>a</sup> (g(x) + h(x)) dx – π · r²','A = 2 · ∫<sub>0</sub><sup>a</sup> h(x) dx – π · r²','A = 2 · (∫<sub>0</sub><sup>a</sup> g(x) dx – π · r²)'],right:[0,1],
 hints:['Fläche zwischen zwei Graphen: obere minus untere Funktion.','Wegen h = –g ist g – h = 2g.'],
 sol:'A = ∫<sub>0</sub><sup>a</sup> (g(x) – h(x)) dx – π · r² &nbsp;und&nbsp; A = 2 · ∫<sub>0</sub><sup>a</sup> g(x) dx – π · r²',
 walk:()=>[
 {t:'Symmetrie',html:'<h3>Oben und unten gleich groß</h3><p>Zuerst die Fläche zwischen g und der x-Achse, dann dasselbe Stück gespiegelt nach unten. Zum Schluss fällt das Schallloch weg.</p><div class="key">∫<sub>0</sub><sup>a</sup> (g(x) – h(x)) dx = ∫<sub>0</sub><sup>a</sup> (g(x) + g(x)) dx = 2 · ∫<sub>0</sub><sup>a</sup> g(x) dx</div><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:-0.6,x1:8.8,y0:-2.1,y1:2.3,l:20,r:20,t:14,b:14});const draw=k=>{const k1=Math.min(1,k*2.2),k2=Math.max(0,Math.min(1,k*2.2-1)),k3=Math.max(0,k*2.2-2);const xe=8*k1;
    let s='<svg viewBox="0 0 640 300" role="img" aria-label="Fläche oberhalb und unterhalb der x-Achse"><line x1="20" y1="'+pl.sy(0)+'" x2="620" y2="'+pl.sy(0)+'" stroke="'+TX+'" stroke-width="1.2"/>';
    if(xe>0)s+='<path d="'+pl.path(gtr,0,xe,160)+' L'+pl.sx(xe)+' '+pl.sy(0)+' L'+pl.sx(0)+' '+pl.sy(0)+' Z" fill="rgba(92,225,230,.28)"/>';
    if(k2>0)s+='<g transform="translate(0 '+pl.sy(0)+') scale(1 '+(-k2)+') translate(0 '+(-pl.sy(0))+')"><path d="'+pl.path(gtr,0,8,160)+' L'+pl.sx(8)+' '+pl.sy(0)+' L'+pl.sx(0)+' '+pl.sy(0)+' Z" fill="rgba(255,181,71,.28)"/></g>';
    s+=guitarTop(pl,'#E6ECF5',null,null,false)+'<circle cx="'+pl.sx(2.1)+'" cy="'+pl.sy(0)+'" r="'+(pl.sx(2.6)-pl.sx(2.1))+'" fill="'+(k3>0?'#03060B':'none')+'" stroke="'+(k3>0?CO:'#5D6B85')+'" stroke-width="2"/>';
    s+='<g font-family="Schibsted Grotesk" font-size="13"><text x="'+pl.sx(5)+'" y="'+pl.sy(0.5)+'" fill="'+CY+'">∫ g</text>'+(k2>0?'<text x="'+pl.sx(5)+'" y="'+pl.sy(-0.6)+'" fill="'+AM+'">∫ g gespiegelt</text>':'')+(k3>0?'<text x="'+pl.sx(1.3)+'" y="'+pl.sy(1.6)+'" fill="'+CO+'">− π · r²</text>':'')+'</g>';el.innerHTML=s+'</svg>'};const go=()=>anim(3200,draw);go();return go}},
 {t:'Die fünf Formeln',html:'<h3>Was stimmt, was nicht</h3><div class="opt3"><div class="y">∫ (g – h) dx – πr² <small>obere minus untere Begrenzung</small></div><div class="y">2 · ∫ g dx – πr² <small>wegen h = –g dasselbe</small></div><div class="n">∫ (g + h) dx – πr² <small>g + h = 0, das Integral ist 0</small></div><div class="n">2 · ∫ h dx – πr² <small>∫ h ist negativ, das Ergebnis auch</small></div><div class="n">2 · (∫ g dx – πr²) <small>zieht das Schallloch zweimal ab</small></div></div>',
  fig:el=>{const pl=P({W:640,H:300,x0:-0.6,x1:8.8,y0:-2.1,y1:2.3,l:20,r:20,t:14,b:14});el.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Graue Fläche des Gitarrenkorpus ohne Schallloch"><line x1="20" y1="'+pl.sy(0)+'" x2="620" y2="'+pl.sy(0)+'" stroke="'+TX+'" stroke-width="1.2"/>'+guitarTop(pl,'#E6ECF5','rgba(92,225,230,.25)','rgba(92,225,230,.25)','#03060B')+'</svg>'}}]}
]});

/* ================= 27 Zielscheibe ================= */
const rZ=x=>-0.25*(x-3)**2+4.25;
function target(pl,ink,grey,a,extra){a=a||0;let s='<rect x="'+pl.sx(0)+'" y="'+pl.sy(6)+'" width="'+(pl.sx(6)-pl.sx(0))+'" height="'+(pl.sy(0)-pl.sy(6))+'" fill="'+(grey==null?'#fff':'none')+'"/>';
  s+='<path d="M'+pl.sx(0)+' '+pl.sy(6)+' L'+pl.sx(6)+' '+pl.sy(6)+' L'+pl.sx(6)+' '+pl.sy(rZ(6)+a)+' '+pl.path(x=>rZ(x)+a,6,0).replace('M','L')+' Z" fill="'+(grey||'#B9BCC3')+'"/>';
  s+='<path d="'+pl.path(x=>rZ(x)+a,0,6)+'" fill="none" stroke="'+ink+'" stroke-width="2.2"/><rect x="'+pl.sx(0)+'" y="'+pl.sy(6)+'" width="'+(pl.sx(6)-pl.sx(0))+'" height="'+(pl.sy(0)-pl.sy(6))+'" fill="none" stroke="'+ink+'" stroke-width="1.6"/>';return s+(extra||'')}
function targetQ(){const pl=P({W:360,H:330,x0:-0.3,x1:7.4,y0:-0.3,y1:6.9,l:34,r:10,t:10,b:30});return '<svg viewBox="0 0 360 330" style="max-width:340px;margin:10px auto" role="img" aria-label="Quadratische Zielscheibe, durch den Graphen von r in eine graue und eine weiße Fläche geteilt">'+pl.axes([1,2,3,4,5,6,7],[1,2,3,4,5,6],'x in dm','y in dm',true).replace(/stroke="rgba\(31,42,68,.12\)"/g,'stroke="none"')+target(pl,INK)+'<text x="'+pl.sx(4.9)+'" y="'+pl.sy(3.7)+'" font-size="13" font-style="italic" fill="'+INK+'">r</text></svg>'}
T2.push({nr:27,teil:2,title:'Zielscheibe',intro:'Ein Glücksspielunternehmen entwirft ein neues Spiel, bei dem durch einen Wurfmechanismus Pfeile nach dem Zufallsprinzip auf eine Zielscheibe geworfen werden. Dabei trifft jeder Pfeil die Zielscheibe.<br><br>Die Zielscheibe ist ein Quadrat mit der Seitenlänge 6 dm, das durch den Graphen der Polynomfunktion 2. Grades r in eine graue Fläche (oben) und eine weiße Fläche (unten) unterteilt wird (siehe unten stehende Abbildung).<br><br>Der Graph von r schneidet die senkrechte Achse im Punkt (0 | 2).'+targetQ(),items:[
{id:'27a1',label:'a1',type:'input',fields:[IN('<span class="b6">A =</span>','',320,'Formel für A',{text:1,ph:'Formel mit r, Integral mit ∫'})],preview:v=>v[0]?'<span class="lb">Vorschau</span>A = '+PK.pretty(v[0]):'',
 grade:a=>{const s=String((a.v||[])[0]||'');if(!s.trim())return no('Noch keine Formel eingetragen.');if(!/r/.test(s.replace(/[A-Za-z]{2,}/g,'')))return no('Gefragt ist eine Formel mit r. Eine Zahl allein reicht nicht.');const R=[{r:'-0.25*(@-3)^2+4.25'},{r:'0.1*@^2-0.3*@+2'}],want=R.map(F=>PK.fx('36-∫(0;6) r(x) dx',F)),got=R.map(F=>PK.fx(s,F));
   if(got.every(isNaN))return no('Die Formel kann ich nicht lesen. Ein Integral schreiben Sie zum Beispiel als ∫(0;6) r(x) dx.');if(got.every((g,k)=>Math.abs(g-want[k])<1e-6))return ok('Richtig.');
   if(got.every((g,k)=>Math.abs(g-(36-want[k]))<1e-6))return no('Das ist die weiße Fläche unter r. Grau ist der Rest des Quadrats.');if(got.every((g,k)=>Math.abs(g-(6-want[k]))<1e-6||Math.abs(g-(want[k]-30))<1e-6))return no('Das Quadrat hat 6 · 6 = 36 dm², nicht 6.');return no('Noch nicht.')},
 q:'Mit A wird der Inhalt der grauen Fläche in der obigen Abbildung bezeichnet.<br><br><b>1)</b> Stellen Sie mithilfe von r eine Formel zur Berechnung von A auf.',
 hints:['Grau ist das Quadrat ohne den weißen Teil.','Der weiße Teil ist die Fläche unter r von 0 bis 6.'],
 sol:'A = 6 · 6 – ∫<sub>0</sub><sup>6</sup> r(x) dx<br>gleichwertig: A = ∫<sub>0</sub><sup>6</sup> (6 – r(x)) dx',
 expl:'Wer r(x) erst ausrechnet und eine Zahl hinschreibt, hat keine Formel „mithilfe von r“ aufgestellt. Die Grenzen 0 und 6 müssen dastehen.',
 walk:()=>{const pl=P({W:640,H:320,x0:-0.4,x1:7,y0:-0.3,y1:6.6,l:40,r:20,t:10,b:30});return [
 {t:'Quadrat minus weiß',html:'<h3>Quadrat minus Weiß</h3><p>Das Quadrat hat 36 dm². Unter dem Graphen von r liegt der weiße Teil, das ist ∫<sub>0</sub><sup>6</sup> r(x) dx. Was übrig bleibt, ist grau.</p><div class="key">A = 36 – ∫<sub>0</sub><sup>6</sup> r(x) dx</div><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const draw=k=>{const xe=6*Math.min(1,k*1.4);let s='<svg viewBox="0 0 640 320" role="img" aria-label="Quadrat, davon wird die Fläche unter r abgezogen">'+pl.axes([1,2,3,4,5,6],[1,2,3,4,5,6],'x','y')+'<rect x="'+pl.sx(0)+'" y="'+pl.sy(6)+'" width="'+(pl.sx(6)-pl.sx(0))+'" height="'+(pl.sy(0)-pl.sy(6))+'" fill="rgba(92,225,230,.22)" stroke="'+CY+'" stroke-width="2"/>';
    if(xe>0)s+='<path d="'+pl.path(rZ,0,xe,120)+' L'+pl.sx(xe)+' '+pl.sy(0)+' L'+pl.sx(0)+' '+pl.sy(0)+' Z" fill="#03060B" stroke="'+AM+'" stroke-width="1.5" stroke-dasharray="4 3"/>';
    s+='<path d="'+pl.path(rZ,0,6)+'" fill="none" stroke="'+AM+'" stroke-width="3"/><g font-family="Schibsted Grotesk" font-size="14"><text x="'+pl.sx(3)+'" y="'+pl.sy(5.2)+'" fill="'+CY+'" text-anchor="middle">A</text><text x="'+pl.sx(3)+'" y="'+pl.sy(1.6)+'" fill="'+AM+'" text-anchor="middle">∫ r(x) dx</text></g></svg>';el.innerHTML=s};const go=()=>anim(1800,draw);go();return go}},
 {t:'Andere Schreibweise',html:'<h3>Streifen für Streifen</h3><p>Über jeder Stelle x ist der graue Streifen 6 – r(x) hoch. Ziehen Sie den Regler.</p>'+range('zx','Stelle x','0','6','0.1','1.5')+'<div class="readout" id="zxr"></div><div class="key">A = ∫<sub>0</sub><sup>6</sup> (6 – r(x)) dx ist dieselbe Formel.</div>',
  fig:(el,root)=>{const draw=x=>{el.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="Grauer Streifen an der Stelle '+x+'">'+pl.axes([1,2,3,4,5,6],[1,2,3,4,5,6],'x','y')+'<rect x="'+pl.sx(0)+'" y="'+pl.sy(6)+'" width="'+(pl.sx(6)-pl.sx(0))+'" height="'+(pl.sy(0)-pl.sy(6))+'" fill="none" stroke="'+CY+'" stroke-width="2"/><path d="'+pl.path(rZ,0,6)+'" fill="none" stroke="'+AM+'" stroke-width="3"/><rect x="'+(pl.sx(x)-6)+'" y="'+pl.sy(6)+'" width="12" height="'+(pl.sy(rZ(x))-pl.sy(6))+'" fill="rgba(92,225,230,.45)" stroke="'+CY+'"/></svg>';root.querySelector('#zxr').innerHTML='<span>r('+fmt(x)+') = '+fmt(rZ(x).toFixed(2))+'</span><span style="color:var(--cyan)">Streifen: 6 – r(x) = '+fmt((6-rZ(x)).toFixed(2))+'</span>'};const r=root.querySelector('#zx');r.oninput=()=>draw(+r.value);draw(1.5)}}]}},
{id:'27a2',label:'a2',type:'open',rows:3,sym:true,ph:'Rechnung und Vergleich, z. B. P(E₁) = …',
 q:'Die Wahrscheinlichkeit, einen Bereich mit dem Flächeninhalt F zu treffen, entspricht dem Verhältnis von F zum Flächeninhalt der gesamten quadratischen Zielscheibe. Der Inhalt der grauen Fläche beträgt 15 dm².<br><br>Es wird 2-mal geworfen, wobei das Ergebnis des 2. Wurfes unabhängig vom Ergebnis des 1. Wurfes ist.<br>E<sub>1</sub> bezeichnet das Ereignis, dass 2-mal die weiße Fläche getroffen wird.<br>E<sub>2</sub> bezeichnet das Ereignis, dass beim 1. Wurf die graue Fläche getroffen wird.<br><br><b>2)</b> Zeigen Sie, dass P(E<sub>1</sub>) &lt; P(E<sub>2</sub>) gilt.',
 rub:{min:1,need:2,crit:[{t:'P(E₁) = (21/36)² ≈ 0,34 berechnet',any:[/0[.,]34/,/441\s*\/\s*1296/,/49\s*\/\s*144/,/\(\s*21\s*\/\s*36\s*\)\s*(\^\s*2|²)/,/\(\s*7\s*\/\s*12\s*\)\s*(\^\s*2|²)/,/\(\s*1\s*-\s*15\s*\/\s*36\s*\)\s*(\^\s*2|²)/,/34[.,]\d*\s*%/]},{t:'P(E₂) = 15/36 ≈ 0,417 berechnet',any:[/0[.,]41[67]?/,/(^|[^\d(])15\s*\/\s*36(?!\s*\)\s*(\^|²))/,/(^|[^\d])5\s*\/\s*12/,/41[.,]\d*\s*%/]},{t:'Die beiden Werte verglichen',opt:true,any:[/<|>|kleiner|größer|geringer|weniger|höher/i]}],flags:[{re:/\(\s*15\s*\/\s*36\s*\)\s*(\^\s*2|²)|0[.,]17/,msg:'(15/36)² wäre zweimal grau. E₁ heißt zweimal weiß.'}]},
 hints:['Weiß hat 36 – 15 = 21 dm².','Bei E₂ ist der zweite Wurf egal.'],
 sol:'P(E<sub>1</sub>) = (1 – '+fr(15,36)+')² = 0,3402…<br>P(E<sub>2</sub>) = '+fr(15,36)+' = 0,4166…<br>(Also ist P(E<sub>1</sub>) &lt; P(E<sub>2</sub>).)',
 walk:()=>{const pl=P({W:640,H:320,x0:-0.4,x1:7,y0:-0.3,y1:6.6,l:40,r:20,t:10,b:30});return [
 {t:'Flächen als Wahrscheinlichkeit',html:'<h3>Anteil an 36 dm²</h3><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:8px"><span>P(grau) = '+fr(15,36)+' ≈ 0,417</span><span>P(weiß) = '+fr(21,36)+' ≈ 0,583</span></div>',fig:el=>{el.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="Zielscheibe mit 15 und 21 Quadratdezimetern">'+pl.axes([1,2,3,4,5,6],[1,2,3,4,5,6],'x','y')+target(pl,'#E6ECF5','rgba(92,225,230,.35)')+'<g font-family="Schibsted Grotesk" font-size="15"><text x="'+pl.sx(3)+'" y="'+pl.sy(5.1)+'" fill="'+CY+'" text-anchor="middle">grau 15 dm²</text><text x="'+pl.sx(3)+'" y="'+pl.sy(1.8)+'" fill="#E6ECF5" text-anchor="middle">weiß 21 dm²</text></g></svg>'.replace('fill="#fff"','fill="rgba(230,236,245,.10)"')}},
 {t:'E₁: zweimal weiß',html:'<h3>Unabhängig heißt multiplizieren</h3><p>Das große Quadrat steht für alle Wurfpaare: waagrecht der 1. Wurf, senkrecht der 2. Wurf. Beide weiß ist das Teilquadrat links unten.</p><div class="eq" style="font-size:16px">P(E<sub>1</sub>) = '+fr(21,36)+' · '+fr(21,36)+' = 0,3402…</div>',
  fig:el=>{const S=250,X0=60,Y0=30,w=21/36*S;el.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="Flächenmodell für zwei Würfe"><rect x="'+X0+'" y="'+Y0+'" width="'+S+'" height="'+S+'" fill="none" stroke="'+TX+'"/><rect x="'+X0+'" y="'+(Y0+S-w)+'" width="'+w+'" height="'+w+'" fill="rgba(255,181,71,.35)" stroke="'+AM+'" stroke-width="2"/><line x1="'+(X0+w)+'" y1="'+Y0+'" x2="'+(X0+w)+'" y2="'+(Y0+S)+'" stroke="'+TX+'" stroke-dasharray="4 4"/><line x1="'+X0+'" y1="'+(Y0+S-w)+'" x2="'+(X0+S)+'" y2="'+(Y0+S-w)+'" stroke="'+TX+'" stroke-dasharray="4 4"/><g font-family="Schibsted Grotesk" font-size="12" fill="'+TX+'"><text x="'+(X0+w/2)+'" y="'+(Y0+S+18)+'" text-anchor="middle">weiß 21/36</text><text x="'+(X0+w+(S-w)/2)+'" y="'+(Y0+S+18)+'" text-anchor="middle">grau</text><text x="'+(X0+S/2)+'" y="'+(Y0+S+36)+'" text-anchor="middle">1. Wurf</text><text x="'+(X0-8)+'" y="'+(Y0+S-w/2)+'" text-anchor="end">weiß</text><text x="'+(X0-8)+'" y="'+(Y0+(S-w)/2)+'" text-anchor="end">grau</text></g><text x="'+(X0+w/2)+'" y="'+(Y0+S-w/2+5)+'" fill="'+AM+'" font-family="Schibsted Grotesk" font-size="16" text-anchor="middle">E₁</text><text x="420" y="130" fill="'+AM+'" font-family="Schibsted Grotesk" font-size="16">(21/36)²</text><text x="420" y="160" fill="'+AM+'" font-family="Schibsted Grotesk" font-size="16">≈ 0,340</text></svg>'}},
 {t:'E₂: erster Wurf grau',html:'<h3>Der zweite Wurf ist egal</h3><p>E<sub>2</sub> sagt nichts über den 2. Wurf. Im Flächenmodell ist das der ganze rechte Streifen.</p><div class="eq" style="font-size:16px">P(E<sub>2</sub>) = '+fr(15,36)+' = 0,4166…</div><div class="key">0,340 &lt; 0,417, also P(E<sub>1</sub>) &lt; P(E<sub>2</sub>).</div>',
  fig:el=>{const S=250,X0=60,Y0=30,w=21/36*S;el.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="Flächenmodell, rechter Streifen markiert"><rect x="'+X0+'" y="'+Y0+'" width="'+S+'" height="'+S+'" fill="none" stroke="'+TX+'"/><rect x="'+X0+'" y="'+(Y0+S-w)+'" width="'+w+'" height="'+w+'" fill="rgba(255,181,71,.18)" stroke="'+AM+'"/><rect x="'+(X0+w)+'" y="'+Y0+'" width="'+(S-w)+'" height="'+S+'" fill="rgba(92,225,230,.35)" stroke="'+CY+'" stroke-width="2"/><text x="'+(X0+w+(S-w)/2)+'" y="'+(Y0+S/2)+'" fill="'+CY+'" font-family="Schibsted Grotesk" font-size="16" text-anchor="middle">E₂</text><g font-family="Schibsted Grotesk" font-size="16"><text x="400" y="120" fill="'+AM+'">P(E₁) ≈ 0,340</text><text x="400" y="160" fill="'+CY+'">P(E₂) ≈ 0,417</text></g></svg>'}},
 {t:'Werfen lassen',html:'<h3>Simulation</h3><p>Lassen Sie den Automaten werfen. Die relativen Häufigkeiten nähern sich den berechneten Werten.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri sm" id="zw1">100 Doppelwürfe</button><button class="btn sec sm" id="zw0">Zurücksetzen</button></div><div class="readout" id="zwr"></div>',
  fig:(el,root)=>{let n=0,e1=0,e2=0,pts=[];const draw=()=>{let s='<svg viewBox="0 0 640 320" role="img" aria-label="Zielscheibe mit Treffern">'+target(pl,'#E6ECF5','rgba(92,225,230,.22)').replace('fill="#fff"','fill="rgba(230,236,245,.06)"');pts.slice(-400).forEach(p=>s+='<circle cx="'+pl.sx(p[0])+'" cy="'+pl.sy(p[1])+'" r="2.6" fill="'+(p[1]>rZ(p[0])?CY:AM)+'"/>');el.innerHTML=s+'</svg>';root.querySelector('#zwr').innerHTML='<span>'+n+' Doppelwürfe</span><span style="color:var(--amber)">E₁: '+(n?fmt((e1/n).toFixed(3)):'–')+'</span><span style="color:var(--cyan)">E₂: '+(n?fmt((e2/n).toFixed(3)):'–')+'</span>'};
   root.querySelector('#zw1').onclick=()=>{for(let i=0;i<100;i++){const a=[Math.random()*6,Math.random()*6],b=[Math.random()*6,Math.random()*6],ga=a[1]>rZ(a[0]),gb=b[1]>rZ(b[0]);n++;if(!ga&&!gb)e1++;if(ga)e2++;pts.push(a,b)}draw()};root.querySelector('#zw0').onclick=()=>{n=e1=e2=0;pts=[];draw()};draw()}}]}},
{id:'27b1',label:'b1',type:'lueck',both:true,
 q:'Die Unterteilung der Zielscheibe wird derart verändert, dass sie nun durch den Graphen der Funktion r<sub>1</sub> in eine graue Fläche (oben) und eine weiße Fläche (unten) unterteilt ist.<br><br>Es gilt: r<sub>1</sub>(x) = r(x) + a mit a ∈ ℝ<br><br><b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für alle {1} ist der Inhalt der weißen Fläche der Zielscheibe, die durch den Graphen der Funktion r<sub>1</sub> unterteilt ist, {2} der Inhalt der weißen Fläche der Zielscheibe, die durch den Graphen der Funktion r unterteilt ist.',
 g1:['a ∈ (–2; 0)','a ∈ (0; 0,5)','a ∈ (0,5; 1)'],g2:['kleiner als','gleich groß wie','mehr als doppelt so groß wie'],ans:[0,0],
 hints:['+ a verschiebt den Graphen um a nach oben oder unten.','Die weiße Fläche ändert sich um 6 · a.'],
 sol:'① a ∈ (–2; 0) &nbsp;&nbsp; ② kleiner als',
 walk:()=>{const pl=P({W:640,H:320,x0:-0.4,x1:7,y0:-0.3,y1:6.6,l:40,r:20,t:10,b:30});return [
 {t:'Verschieben',html:'<h3>Ziehen Sie a</h3><p>Der Graph rutscht um a nach oben oder unten. Die weiße Fläche wächst oder schrumpft um ein Rechteck 6 · a.</p>'+range('za','a','-2','1','0.1','-1')+'<div class="readout" id="zar"></div>',
  fig:(el,root)=>{const draw=a=>{const W0=21,W1=21+6*a;el.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="Zielscheibe mit verschobenem Graphen, a gleich '+a+'">'+pl.axes([1,2,3,4,5,6],[1,2,3,4,5,6],'x','y')+target(pl,'#E6ECF5','rgba(92,225,230,.22)',a).replace('fill="#fff"','fill="rgba(230,236,245,.06)"')+'<path d="'+pl.path(rZ,0,6)+'" fill="none" stroke="#5D6B85" stroke-width="2" stroke-dasharray="5 5"/></svg>';
    root.querySelector('#zar').innerHTML='<span>weiß vorher: 21 dm²</span><span style="color:'+(W1<W0?'var(--amber)':'var(--cyan)')+'">weiß jetzt: '+fmt(W1.toFixed(1))+' dm²</span><span>'+(W1<W0?'kleiner':W1===W0?'gleich':W1>2*W0?'mehr als doppelt':'größer, aber nicht doppelt')+'</span>'};const r=root.querySelector('#za');r.oninput=()=>draw(+r.value);draw(-1)}},
 {t:'Die Lücken',html:'<h3>Weiß: 21 + 6a</h3><div class="opt3"><div class="y">a ∈ (–2; 0) → kleiner als <small>6a ist negativ</small></div><div class="n">a ∈ (0; 0,5) → gleich groß <small>bei a &gt; 0 wird Weiß größer</small></div><div class="n">a ∈ (0,5; 1) → mehr als doppelt <small>höchstens 21 + 6 = 27, doppelt wäre 42</small></div></div><div class="key">Gleich groß wäre nur bei a = 0, und doppelt so groß bräuchte a = 3,5. Da läge der Graph aber schon über dem Quadrat.</div>',fig:el=>{el.innerHTML='<svg viewBox="0 0 640 220" role="img" aria-label="Weiße Fläche in Abhängigkeit von a"><text x="320" y="100" fill="#E6ECF5" font-family="Schibsted Grotesk" font-size="28" text-anchor="middle">weiß = 21 + 6 · a</text><text x="320" y="150" fill="'+AM+'" font-family="Schibsted Grotesk" font-size="15" text-anchor="middle">a &lt; 0 → weniger als 21 dm²</text></svg>'}}]}},
{id:'27c1',label:'c1',type:'input',
 q:'Für die Produktion von blauen und grünen Pfeilen werden verschiedene Bauteile benötigt.<br><br>Der Materialbedarf und die Kosten für einen blauen bzw. grünen Pfeil sind in der unten stehenden Tabelle angegeben. Dabei entsprechen den Spalten der Tabelle jeweils Vektoren in ℝ³.<ul style="margin:6px 0"><li>Der Vektor A<sub>1</sub> gibt die Anzahlen der Bauteile für die Produktion eines blauen Pfeiles an.</li><li>Der Vektor A<sub>2</sub> gibt die Anzahlen der Bauteile für die Produktion eines grünen Pfeiles an.</li><li>Der Vektor K gibt die jeweiligen Kosten eines Bauteils an.</li></ul><table style="border-collapse:collapse;margin:12px 0;font-size:14px"><tr><td></td>'+['Anzahl der Bauteile für einen blauen Pfeil','Anzahl der Bauteile für einen grünen Pfeil','Kosten eines Bauteils in €'].map(h=>'<th style="border:1px solid #1F2A44;padding:4px 10px;font-weight:500;max-width:140px">'+h+'</th>').join('')+'</tr>'+[['Bauteil X',3,4,'0,50'],['Bauteil Y',1,1,'2,20'],['Bauteil Z',0,2,'a']].map(r=>'<tr><td style="border:1px solid #1F2A44;padding:4px 10px">'+r[0]+'</td>'+r.slice(1).map(c=>'<td style="border:1px solid #1F2A44;padding:4px 10px;text-align:center'+(c==='a'?';font-style:italic':'')+'">'+c+'</td>').join('')+'</tr>').join('')+'</table>Es gilt: (A<sub>1</sub> + A<sub>2</sub>) · K = 8,70<br><br><b>1)</b> Ermitteln Sie a.',
 fields:[IN('<span class="b6">a =</span>','<span class="b6">€</span>',100,'a')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,0.3999,0.4001))return ok('Richtig: a = 0,40 €.');if(inr(v,0.7999,0.8001))return no('Bei Bauteil Z stehen 0 + 2 = 2 Stück. 0,8 wäre a für nur ein Stück.');return no('Noch nicht.')},
 hints:['Zuerst die Spalten addieren: A₁ + A₂.','Dann das Skalarprodukt mit K: Komponente mal Komponente, alles addieren.'],
 sol:'7 · 0,5 + 2 · 2,2 + 2 · a = 8,70<br>a = 0,4',
 walk:()=>[
 {t:'Vektoren ablesen',html:'<h3>Spalten werden Vektoren</h3><div class="eq" style="font-size:16px;display:flex;flex-wrap:wrap;gap:12px;align-items:center"><span>A<sub>1</sub> = '+cv(3,1,0)+'</span><span>A<sub>2</sub> = '+cv(4,1,2)+'</span><span>K = '+cv('0,5','2,2','a')+'</span></div><p>A<sub>1</sub> + A<sub>2</sub> = '+cv(7,2,2)+': die Bauteile für einen blauen und einen grünen Pfeil zusammen.</p>',
  fig:el=>{el.innerHTML='<svg viewBox="0 0 640 240" role="img" aria-label="Zwei Spalten werden addiert"><g font-family="Schibsted Grotesk" font-size="22" text-anchor="middle">'+[3,1,0].map((v,i)=>'<text x="120" y="'+(80+i*44)+'" fill="'+CY+'">'+v+'</text>').join('')+'<text x="190" y="124" fill="'+TX+'">+</text>'+[4,1,2].map((v,i)=>'<text x="260" y="'+(80+i*44)+'" fill="'+GR+'">'+v+'</text>').join('')+'<text x="330" y="124" fill="'+TX+'">=</text>'+[7,2,2].map((v,i)=>'<text x="400" y="'+(80+i*44)+'" fill="'+AM+'">'+v+'</text>').join('')+'</g><g font-family="Schibsted Grotesk" font-size="12" fill="'+TX+'" text-anchor="middle"><text x="120" y="200">blau</text><text x="260" y="200">grün</text><text x="400" y="200">zusammen</text></g></svg>'}},
 {t:'Skalarprodukt',html:'<h3>Stück mal Preis</h3>'+HANDBTNS,fig:handStep([['(A<sub>1</sub> + A<sub>2</sub>) · K = 7 · 0,5 + 2 · 2,2 + 2 · a','Komponente mal Komponente'],['3,5 + 4,4 + 2a = 8,70',''],['2a = 0,80','– 7,9'],['a = 0,40','ein Bauteil Z kostet 40 Cent']])},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Löse(((3,1,0)+(4,1,2))*(0.5,2.2,a)=8.7, a)','{a = 2 / 5}']],['Vektoren in runden Klammern. Der Stern zwischen zwei Vektoren ist das Skalarprodukt.','2/5 = 0,4.'])}]}
]});

/* ================= 28 Neusiedler See ================= */
const hN=t=>115.5+0.096*Math.sin(0.0172*t-0.17),hNd=t=>0.096*0.0172*Math.cos(0.0172*t-0.17),T_W=(Math.PI+0.17)/0.0172;
function pieQ(){const cl=[['diesjährig: 8 %',8,'#3A3F48'],['1 – 4 Jahre: 19 %',19,'#A6AAB3'],['5 – 9 Jahre: 8 %',8,'#55606F'],['10 – 14 Jahre: 20 %',20,'#7C8290'],['mindestens 15 Jahre',45,'#CFD1D6']];const cx=200,cy=110,R=80;let s='<svg viewBox="0 0 440 230" style="max-width:420px;margin:10px auto" role="img" aria-label="Kreisdiagramm der Altersklassen des Schilfs">',acc=0;
  cl.forEach((c,i)=>{const a0=acc/100*2*Math.PI,a1=(acc+c[1])/100*2*Math.PI,p0=[cx+R*Math.sin(a0),cy-R*Math.cos(a0)],p1=[cx+R*Math.sin(a1),cy-R*Math.cos(a1)];s+='<path d="M'+cx+' '+cy+' L'+p0[0].toFixed(1)+' '+p0[1].toFixed(1)+' A'+R+' '+R+' 0 '+(c[1]>50?1:0)+' 1 '+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' Z" fill="'+c[2]+'" stroke="#fff" stroke-width="1"/>';
   const am=(acc+c[1]/2)/100*2*Math.PI,lx=cx+(R+14)*Math.sin(am),ly=cy-(R+14)*Math.cos(am);s+='<text x="'+lx.toFixed(1)+'" y="'+(ly+4).toFixed(1)+'" font-size="11" fill="'+INK+'" text-anchor="'+(Math.sin(am)>0.2?'start':Math.sin(am)<-0.2?'end':'middle')+'">'+c[0]+'</text>';acc+=c[1]});return s+'</svg>'}
T2.push({nr:28,teil:2,title:'Neusiedler See',intro:'',items:[
{id:'28a1',label:'a1',type:'input',
 q:'Der Wasserstand des Neusiedler Sees wird seit vielen Jahren täglich aufgezeichnet. Aus diesen Daten wird für jeden einzelnen Tag der Wasserstand im sogenannten langjährigen Mittel berechnet.<br><br>Gemessen wird der Wasserstand in der Einheit Meter über Adria (müA).<br><br>Die Funktion h: [0; 365) → ℝ beschreibt modellhaft den Wasserstand im langjährigen Mittel in Abhängigkeit von der Zeit t.<div class="formula">h(t) = 115,5 + 0,096 · sin(0,0172 · t – 0,17)</div>t … Zeit in Tagen mit t = 0 für den 1. Jänner<br>h(t) … Wasserstand im langjährigen Mittel zur Zeit t in müA<br><br><b>1)</b> Berechnen Sie denjenigen Zeitpunkt, zu dem der Wasserstand im langjährigen Mittel am stärksten sinkt.',
 fields:[IN('<span class="b6">t ≈</span>','',120,'Zeitpunkt t')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,192,193.1))return ok('Richtig: t ≈ 192,5.');if(inr(v,9.6,10.1))return no('Bei t ≈ 9,9 ist h′ maximal: Dort steigt der Wasserstand am stärksten.');if(inr(v,282,284)||inr(v,100,102))return no('Dort ist h′ = 0, also ein Hoch- oder Tiefpunkt. Gesucht ist die Stelle mit der stärksten Änderung.');return no('Noch nicht.')},
 hints:['Am stärksten sinken heißt: h′ ist dort am kleinsten.','h′ minimal → h″ = 0 und h′ &lt; 0.'],
 sol:'h″(t) = 0<br>t<sub>1</sub> = 192,5… mit h′(192,5…) &lt; 0<br>(t<sub>2</sub> = 9,8… mit h′(9,8…) &gt; 0)<br>Zum Zeitpunkt 192,5… sinkt der Wasserstand im langjährigen Mittel am stärksten.',
 walk:()=>[
 {t:'Was heißt am stärksten?',html:'<h3>Steilste Abwärtsstelle</h3><p>Ziehen Sie den Regler durchs Jahr. Oben der Wasserstand, unten seine Änderungsrate h′. Am stärksten sinkt er dort, wo h′ ganz unten ist.</p>'+range('nt','Tag t','0','364','1','120')+'<div class="readout" id="ntr"></div><div class="key">Tiefpunkt von h′ heißt Wendestelle von h: h″(t) = 0 mit h′(t) &lt; 0.</div>',
  fig:(el,root)=>{const p1=P({W:640,H:170,x0:0,x1:365,y0:115.38,y1:115.62,l:62,t:12,b:24}),p2=P({W:640,H:150,x0:0,x1:365,y0:-0.002,y1:0.002,l:62,t:8,b:24});const draw=t=>{const m=hNd(t),y=hN(t),a=Math.max(0,t-40),b=Math.min(365,t+40),hit=Math.abs(t-T_W)<1;
    el.innerHTML='<svg viewBox="0 0 640 170" role="img" aria-label="Wasserstand übers Jahr">'+p1.axes([60,120,180,240,300,360],[115.4,115.5,115.6],'t','h(t)')+'<path d="'+p1.path(hN,0,365)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><line x1="'+p1.sx(a)+'" y1="'+p1.sy(y+m*(a-t))+'" x2="'+p1.sx(b)+'" y2="'+p1.sy(y+m*(b-t))+'" stroke="'+(hit?GR:AM)+'" stroke-width="3"/><circle cx="'+p1.sx(t)+'" cy="'+p1.sy(y)+'" r="6" fill="#fff" stroke="'+(hit?GR:AM)+'" stroke-width="3"/></svg><svg viewBox="0 0 640 150" role="img" aria-label="Änderungsrate h Strich">'+p2.axes([60,120,180,240,300,360],[],'t','h′(t)')+'<path d="'+p2.path(hNd,0,365)+'" fill="none" stroke="'+MA+'" stroke-width="3"/><line x1="'+p2.sx(T_W)+'" y1="'+p2.sy(0.002)+'" x2="'+p2.sx(T_W)+'" y2="'+p2.sy(-0.002)+'" stroke="'+GR+'" stroke-dasharray="4 4"/><circle cx="'+p2.sx(t)+'" cy="'+p2.sy(m)+'" r="6" fill="#fff" stroke="'+MA+'" stroke-width="3"/></svg>';
    root.querySelector('#ntr').innerHTML='<span>t = '+t+'</span><span style="color:var(--amber)">h′ = '+fmt((m*1000).toFixed(2))+' mm/Tag</span>'+(hit?'<span style="color:var(--green)">tiefster Wert</span>':'')};const r=root.querySelector('#nt');r.oninput=()=>draw(+r.value);draw(120)}},
 {t:'Händisch',html:'<h3>Zweite Ableitung null setzen</h3>'+HANDBTNS,fig:handStep([['h′(t) = 0,096 · 0,0172 · cos(0,0172t – 0,17)','Kettenregel'],['h″(t) = –0,096 · 0,0172² · sin(0,0172t – 0,17)','nochmal ableiten'],['sin(0,0172t – 0,17) = 0','h″ = 0, der Vorfaktor ist nicht null'],['0,0172t – 0,17 = 0 oder π','2π ergäbe t ≈ 375, außerhalb'],['t ≈ 9,88 oder t ≈ 192,53',''],['h′(192,53) = 0,0016512 · cos(π) &lt; 0','hier sinkt er, bei 9,88 steigt er']])},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['h(t):=115.5+0.096 sin(0.0172t-0.17)',''],["NLöse(h''(t)=0, t=190)",'{t = 192.53}'],["h'(192.53)",'-0.0017']],['Funktion definieren.','NLöse mit Startwert: t = 190 sucht in der Nähe von 190. Ohne Startwert liefert GeoGebra unter Umständen nur eine der Lösungen.','Probe: h′ ist negativ, der Wasserstand sinkt. Fertig: t ≈ 192,5.'])}]},
{id:'28a2',label:'a2',type:'input',
 q:'Gemäß der langjährigen Aufzeichnung wurde am 18. Juli 2022 der niedrigste jemals gemessene Wasserstand mit 115,04 müA festgestellt.<br><br>Der 18. Juli entspricht t = 198 im obigen Modell.<br><br><b>2)</b> Berechnen Sie, um wie viel cm der Wasserstand im langjährigen Mittel für den 18. Juli von diesem Wert abweicht.',
 fields:[IN('','<span class="b6">cm</span>',120,'Abweichung in cm')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(Math.abs(v),44.9,45.2))return ok('Richtig: rund 45,1 cm.');if(inr(Math.abs(v),0.449,0.452))return no('Das sind Meter. Laut Korrekturheft gibt 0,4509… keinen Punkt, gefragt sind cm.');if(inr(Math.abs(v),45.9,46.1))return no('Das ist 115,5 – 115,04. Der Modellwert für t = 198 ist aber nicht 115,5.');return no('Noch nicht.')},
 hints:['Rechnen Sie h(198) aus und ziehen Sie 115,04 ab.','1 m = 100 cm.'],
 sol:'h(198) – 115,04 = 0,4509…<br>45,09… cm<br>Auch die Angabe von rund –45,1 cm ist als richtig zu werten. Die Angabe von 0,4509… ist nicht als richtig zu werten.',
 walk:()=>[
 {t:'Modellwert',html:'<h3>h(198) ausrechnen</h3><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:8px"><span>h(198) = 115,5 + 0,096 · sin(0,0172 · 198 – 0,17)</span><span>= 115,5 + 0,096 · sin(3,2356)</span><span>= 115,4909… müA</span></div><p>Taschenrechner im Bogenmaß (RAD)! In Grad käme fast 115,55 heraus.</p>',
  fig:el=>{const pl=P({W:640,H:300,x0:0,x1:365,y0:114.95,y1:115.65,l:66});el.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Modellkurve und Rekordtiefststand">'+pl.axes([60,120,180,240,300,360],[115,115.2,115.4,115.6],'t','müA')+'<path d="'+pl.path(hN,0,365)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(115.04)+'" x2="'+pl.sx(365)+'" y2="'+pl.sy(115.04)+'" stroke="'+CO+'" stroke-dasharray="5 5"/><text x="'+pl.sx(250)+'" y="'+(pl.sy(115.04)-8)+'" fill="'+CO+'" font-family="Schibsted Grotesk" font-size="12">Tiefststand 115,04</text><circle cx="'+pl.sx(198)+'" cy="'+pl.sy(hN(198))+'" r="7" fill="'+AM+'"/><text x="'+(pl.sx(198)+12)+'" y="'+(pl.sy(hN(198))-8)+'" fill="'+AM+'" font-family="Schibsted Grotesk" font-size="13">h(198) ≈ 115,49</text></svg>'}},
 {t:'Abweichung in cm',html:'<h3>Differenz, dann Einheit</h3><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:8px"><span>115,4909… – 115,04 = 0,4509… m</span><span>= 45,09… cm</span></div><div class="key">Die Einheit verlangt cm. 0,45 ohne Umrechnung gibt keinen Punkt.</div><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:150,x1:250,y0:114.95,y1:115.65,l:66});const draw=k=>{const y=115.04+(hN(198)-115.04)*k;el.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Abstand zwischen Modellwert und Tiefststand">'+pl.axes([160,180,200,220,240],[115,115.2,115.4,115.6],'t','müA')+'<path d="'+pl.path(hN,150,250)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><line x1="'+pl.sx(150)+'" y1="'+pl.sy(115.04)+'" x2="'+pl.sx(250)+'" y2="'+pl.sy(115.04)+'" stroke="'+CO+'" stroke-dasharray="5 5"/>'+(k>0.05?ARW(pl.sx(198),pl.sy(115.04),pl.sx(198),pl.sy(y),AM,3):'')+'<text x="'+(pl.sx(198)+14)+'" y="'+pl.sy(115.27)+'" fill="'+AM+'" font-family="Schibsted Grotesk" font-size="16">'+fmt((k*45.09).toFixed(1))+' cm</text></svg>'};const go=()=>anim(1400,draw);go();return go}}]},
{id:'28b1',label:'b1',type:'input',
 q:'Ein bestimmtes 75 km² großes Gebiet des Neusiedler Sees ist mit Schilf bewachsen. Das Alter des Schilfs wird in Klassen eingeteilt. Die nachstehende Abbildung zeigt den relativen Anteil der jeweiligen Altersklasse in % an der Gesamtfläche von 75 km².'+pieQ()+'Das sogenannte <i>Bruchschilf</i> kommt nur in der Altersklasse „mindestens 15 Jahre“ vor. Das Gebiet, das mit mindestens 15 Jahre altem Schilf bewachsen ist, wird zu 50 % von Bruchschilf bedeckt.<br><br><b>1)</b> Berechnen Sie den Flächeninhalt desjenigen Gebiets, das von Bruchschilf bedeckt ist.',
 fields:[IN('<span class="b6">A ≈</span>','<span class="b6">km²</span>',120,'Flächeninhalt')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,16.8,16.95))return ok('Richtig: rund 16,9 km².');if(inr(v,33.7,33.8))return no('Das ist das ganze Gebiet mit mindestens 15 Jahre altem Schilf. Bruchschilf ist nur die Hälfte davon.');if(inr(v,20.6,20.7))return no('55 % ist die Summe der angegebenen Klassen. Die fehlende Klasse hat 100 % – 55 % = 45 %.');return no('Noch nicht.')},
 hints:['Die Klasse „mindestens 15 Jahre“ hat keine Prozentangabe. Die Teile ergeben zusammen 100 %.'],
 sol:'1 – (0,08 + 0,19 + 0,08 + 0,2) = 0,45<br>75 · 0,45 · 0,5 = 16,875<br>Der Flächeninhalt desjenigen Gebiets, das von Bruchschilf bedeckt ist, beträgt rund 16,9 km².',
 walk:()=>[
 {t:'Fehlende Klasse',html:'<h3>Der Rest auf 100 %</h3><div class="eq" style="font-size:16px">100 % – (8 + 19 + 8 + 20) % = 45 %</div><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const cl=[[8,'#5D6B85'],[19,'#7C8AA5'],[8,'#5D6B85'],[20,'#7C8AA5'],[45,AM]];const cx=320,cy=150,R=120;const draw=k=>{let s='<svg viewBox="0 0 640 300" role="img" aria-label="Kreisdiagramm baut sich auf">',acc=0,tot=100*k;cl.forEach((c,i)=>{const v=Math.max(0,Math.min(c[0],tot-acc));if(v>0){const a0=acc/100*2*Math.PI,a1=(acc+v)/100*2*Math.PI,p0=[cx+R*Math.sin(a0),cy-R*Math.cos(a0)],p1=[cx+R*Math.sin(a1),cy-R*Math.cos(a1)];s+='<path d="M'+cx+' '+cy+' L'+p0[0].toFixed(1)+' '+p0[1].toFixed(1)+' A'+R+' '+R+' 0 '+(v>50?1:0)+' 1 '+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' Z" fill="'+c[1]+'" stroke="#03060B" stroke-width="2"/>'}acc+=c[0]});
    if(k>=1)s+='<text x="'+(cx-70)+'" y="'+(cy+10)+'" fill="#1A1205" font-family="Schibsted Grotesk" font-size="20" font-weight="700" text-anchor="middle">45 %</text>';el.innerHTML=s+'</svg>'};const go=()=>anim(1800,draw);go();return go}},
 {t:'Rechnen',html:'<h3>Zwei Anteile hintereinander</h3>'+HANDBTNS,fig:handStep([['75 · 0,45 = 33,75 km²','mindestens 15 Jahre altes Schilf'],['33,75 · 0,5 = 16,875 km²','davon die Hälfte Bruchschilf'],['A ≈ 16,9 km²','']])}]},
{id:'28b2',label:'b2',type:'input',pm:'[0 / ½ / 1 P.]',
 q:'Ein Teil des Schilfs wird jährlich im Winter geschnitten.<br>In der nachstehenden Tabelle ist für zwei Winter der Flächeninhalt desjenigen Gebiets, in dem das Schilf geschnitten worden ist, angegeben.<table style="border-collapse:collapse;margin:12px 0;font-size:15px"><tr><th style="border:1px solid #1F2A44;padding:4px 14px;font-weight:500">Winter</th><th style="border:1px solid #1F2A44;padding:4px 14px;font-weight:500">Flächeninhalt in km²</th></tr><tr><td style="border:1px solid #1F2A44;padding:4px 14px">2006/07</td><td style="border:1px solid #1F2A44;padding:4px 14px;text-align:center">14,9</td></tr><tr><td style="border:1px solid #1F2A44;padding:4px 14px">2013/14</td><td style="border:1px solid #1F2A44;padding:4px 14px;text-align:center">11,1</td></tr></table>Für den Zeitraum vom Winter 2006/07 bis zum Winter 2013/14 wird der Flächeninhalt desjenigen Gebiets, in dem das Schilf geschnitten worden ist, in Abhängigkeit von der Zeit j durch die lineare Funktion A modelliert.<div class="formula">A(j) = k · j + d</div>j … Zeit in Jahren mit j = 0 für den Winter 2006/07<br>A(j) … Flächeninhalt desjenigen Gebiets, in dem das Schilf geschnitten worden ist, zum Zeitpunkt j in km²<br><br><b>2)</b> Ermitteln Sie k und d mithilfe der Daten aus der obigen Tabelle.',
 fields:[IN('<span class="b6">k =</span>','',120,'k'),IN('<span class="b6">d =</span>','',120,'d')],
 grade:a=>{const v=(a.v||[]).map(num);if(v.every(isNaN))return no('Noch nichts eingetragen.');const k=inr(v[0],-0.545,-0.54),d=inr(v[1],14.9,14.9);if(k&&d)return ok('Beides richtig.');
   if(!k&&inr(v[0],-0.476,-0.474))return [d?.5:0,'Von 2006/07 bis 2013/14 sind es 7 Jahre, nicht 8.'];if(!k&&inr(v[0],0.54,0.545))return [d?.5:0,'Die Fläche nimmt ab, k ist negativ.'];return [(k?.5:0)+(d?.5:0),k?'k stimmt, d noch nicht.':d?'d stimmt, k noch nicht.':'Noch nicht.']},
 hints:['Welches j gehört zum Winter 2013/14?','d ist der Wert bei j = 0.'],
 sol:'k = '+fr('–3,8',7)+' = –0,542…<br>d = 14,9',
 walk:()=>[
 {t:'j zählen',html:'<h3>Von 2006/07 bis 2013/14</h3><p>Jeder Winter ist ein Schritt. 2006/07 ist j = 0, also ist 2013/14 j = 7.</p><div class="key">Punkte: (0 | 14,9) und (7 | 11,1)</div>',
  fig:el=>{let s='<svg viewBox="0 0 640 160" role="img" aria-label="Zeitstrahl der Winter"><line x1="50" y1="70" x2="582" y2="70" stroke="#3A4A66" stroke-width="2"/>';for(let j=0;j<=7;j++){const x=50+j*76;s+='<circle cx="'+x+'" cy="70" r="'+(j===0||j===7?9:5)+'" fill="'+(j===0||j===7?AM:'#5D6B85')+'"/><text x="'+x+'" y="44" fill="'+TX+'" font-family="Schibsted Grotesk" font-size="11" text-anchor="middle">'+(2006+j)+'/'+String(7+j).padStart(2,'0')+'</text><text x="'+x+'" y="104" fill="'+(j===0||j===7?AM:TX)+'" font-family="Schibsted Grotesk" font-size="13" text-anchor="middle">j = '+j+'</text>'}el.innerHTML=s+'</svg>'}},
 {t:'k und d',html:'<h3>Steigungsdreieck</h3><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:8px"><span>k = '+fr('11,1 – 14,9','7 – 0')+' = '+fr('–3,8',7)+' = –0,542…</span><span>d = A(0) = 14,9</span></div><p>Pro Jahr wird um gut einen halben km² weniger Schilf geschnitten.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:-0.5,x1:8,y0:9,y1:16});const A=j=>14.9-3.8/7*j;const draw=k=>{let s='<svg viewBox="0 0 640 300" role="img" aria-label="Gerade durch zwei Punkte mit Steigungsdreieck">'+pl.axes([1,2,3,4,5,6,7],[10,12,14,16],'j','A(j)')+'<path d="'+pl.path(A,0,7*Math.min(1,k*1.5))+'" fill="none" stroke="'+CY+'" stroke-width="3"/><circle cx="'+pl.sx(0)+'" cy="'+pl.sy(14.9)+'" r="7" fill="'+AM+'"/><circle cx="'+pl.sx(7)+'" cy="'+pl.sy(11.1)+'" r="7" fill="'+AM+'"/>';
    if(k>0.6){s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(14.9)+'" x2="'+pl.sx(7)+'" y2="'+pl.sy(14.9)+'" stroke="'+GR+'" stroke-dasharray="5 4"/><line x1="'+pl.sx(7)+'" y1="'+pl.sy(14.9)+'" x2="'+pl.sx(7)+'" y2="'+pl.sy(11.1)+'" stroke="'+CO+'" stroke-dasharray="5 4"/><text x="'+pl.sx(3.5)+'" y="'+(pl.sy(14.9)-10)+'" fill="'+GR+'" font-family="Schibsted Grotesk" font-size="13" text-anchor="middle">7 Jahre</text><text x="'+(pl.sx(7)+10)+'" y="'+pl.sy(13)+'" fill="'+CO+'" font-family="Schibsted Grotesk" font-size="13">–3,8</text>'}
    s+='<text x="'+(pl.sx(0)+12)+'" y="'+(pl.sy(14.9)-10)+'" fill="'+AM+'" font-family="Schibsted Grotesk" font-size="13">d = 14,9</text>';el.innerHTML=s+'</svg>'};const go=()=>anim(1800,draw);go();return go}}]}
]});

window.T2_2026_09=T2;
window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2026-09']={id:'2026-09',date:'22.09.2026',kind:'Nebentermin',tasks:[].concat(window.T1_2026_09.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen Schritt für Schritt mit animierter Abbildung, Teil 1, Nebentermin 22.09.2026 (OpenMath).
   erk = {viz: host => VZ.board(…), steps: [{t, x, m, a: V => …, ctl: {label,min,max,step,val,fmt,on:(V,v)=>…}}], merk}
   Farben: INK gegeben, PEN konstruiert, HI worauf man gerade schaut. Neue Teile erscheinen animiert (draw, pop, fade, growy). */
(function(){
const {cv}=PK,B=VZ.board,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const nf=v=>String(Math.round(v*100)/100).replace('.',',').replace('-','–');

const E={
/* 1 Orangensaft */
A1:{viz:h=>B(h,{W:440,H:250,x0:0,x1:12,y0:0,y1:10,l:6,r:6,t:6,b:6,label:'Zwei Säfte werden gemischt'}),steps:[
 {t:'Was bleibt beim Mischen gleich?',x:'Zweierlei: die Menge an Saft in Litern und die Menge an Zucker in Gramm. Daraus werden zwei Gleichungen.',
  a:V=>{[[0.6,'a Liter','54 g/L'],[4.2,'b Liter','136 g/L']].forEach((q,i)=>{V.poly([[q[0],9],[q[0],4],[q[0]+2.4,4],[q[0]+2.4,9]],{open:1,w:2,dl:i*.2});V.poly([[q[0]+.1,7],[q[0]+.1,4.1],[q[0]+2.3,4.1],[q[0]+2.3,7]],{fill:i?'rgba(31,79,191,.35)':'rgba(31,79,191,.15)',c:'none',dl:.3+i*.2});V.text(q[0]+1.2,2.9,q[1],{a:'middle',it:1,dl:.5});V.text(q[0]+1.2,1.6,q[2],{a:'middle',fs:12,dl:.6})})}},
 {t:'Liter',x:'Beide Säfte zusammen ergeben die Mischung. Daraus folgt die erste Lücke.',m:'a + b = c &nbsp;⇒&nbsp; b = c – a',
  a:V=>{V.arrow(3.1,6.5,8,6.5,{c:GR,w:2});V.arrow(6.7,6.5,8,6.5,{c:GR,w:2,dl:.2});V.poly([[8.4,9.4],[8.4,4],[11.4,4],[11.4,9.4]],{open:1,w:2,c:HI,dl:.4});V.poly([[8.5,8.2],[8.5,4.1],[11.3,4.1],[11.3,8.2]],{fill:'rgba(180,83,42,.25)',c:'none',dl:.6});V.text(9.9,2.9,'c Liter',{a:'middle',it:1,c:HI,dl:.7});V.text(9.9,1.6,'87 g/L',{a:'middle',fs:12,c:HI,dl:.8})}},
 {t:'Zucker',x:'Zuckergehalt mal Liter ergibt Gramm. Der Zucker aus beiden Säften steckt danach in der Mischung. Die zweite Lücke 54 · a + 136 · b = c wäre falsch: Links stehen Gramm, rechts Liter.',m:'54 · a + 136 · b = 87 · c',
  a:V=>{V.box(1.8,0.8,'54 · a g',{a:'middle',c:HI,wd:78});V.box(5.4,0.8,'136 · b g',{a:'middle',c:HI,wd:84,dl:.25});V.box(9.9,0.8,'87 · c g',{a:'middle',c:HI,wd:78,dl:.5})}},
 {t:'Kontrolle',x:'Eine Mischung liegt immer zwischen ihren Zutaten: 54 g/L < 87 g/L < 136 g/L. Passt.'}]},

/* 2 Spiegeln */
A2:{viz:h=>B(h,{W:440,H:310,x0:-0.6,x1:18.6,y0:-0.6,y1:12.6,l:26,r:10,t:10,b:24,label:'Spiegeln an der Geraden g',init:V=>{V.axes([...Array(19).keys()],[...Array(13).keys()],'x','y');V.line(4.4,12.6,17.6,-0.6,{w:1.8,an:''});V.text(8,9,'g',{it:1,dx:6,an:''});V.poly([[6,4],[10,2],[10,6]],{an:''});[[6,4,'A',-14,-4],[10,2,'B',6,12],[10,6,'C',-12,-6]].forEach(q=>V.pt(q[0],q[1],{lab:q[2],dx:q[3],dy:q[4],it:1,an:''}))}}),steps:[
 {t:'Gerade g ablesen',x:'g geht durch (5|12) und (17|0). Bei jedem Schritt nach rechts geht es einen nach unten, x + y ist überall 17.',m:'g: x + y = 17',
  a:V=>{V.line(4.4,12.6,17.6,-0.6,{c:HI,w:3.2});V.pt(5,12,{c:HI,lab:'(5|12)',dl:.5});V.pt(17,0,{c:HI,lab:'(17|0)',dx:-46,dy:-8,dl:.7})}},
 {t:'Was heißt spiegeln?',x:'Der Spiegelpunkt liegt auf der Normalen zu g, gleich weit auf der anderen Seite. g hat die Richtung (1|–1), die Normale die Richtung (1|1).',
  a:V=>{V.line(6,4,13,11,{c:HI,d:'5 4'})}},
 {t:'A spiegeln',x:'Von A aus 3,5 Schritte in Richtung (1|1) bis g, dann noch einmal 3,5 Schritte.',m:'A₁ = (6 + 7 | 4 + 7) = (13|11)',
  a:V=>{V.arrow(6,4,9.5,7.5,{c:PEN});V.pt(9.5,7.5,{c:HI,r:3.5,lab:'(9,5|7,5)',fs:11,a:'end',dx:-8,dy:4,dl:.5});V.arrow(9.5,7.5,13,11,{c:PEN,dl:.9});V.pt(13,11,{c:PEN,lab:'A₁ = (13|11)',dl:1.4})}},
 {t:'B spiegeln',x:'Von B sind es 2,5 Schritte bis g, insgesamt 5 Schritte.',m:'B₁ = (10 + 5 | 2 + 5) = (15|7)',
  a:V=>{V.line(10,2,15,7,{c:GR,d:'5 4'});V.pt(12.5,4.5,{c:HI,r:3.5,dl:.4});V.pt(15,7,{c:PEN,lab:'B₁ = (15|7)',dy:14,dl:.8})}},
 {t:'Pfeil von B nach B₁',x:'Gefragt ist der Vektor, nicht der Punkt: Spitze minus Schaft.',m:'B₁ – B = '+cv('15 – 10','7 – 2')+' = '+cv(5,5),
  a:V=>{V.arrow(10,2,15,7,{c:HI,w:3})}},
 {t:'Kontrolle',x:'Der Pfeil steht normal auf g, wie es beim Spiegeln sein muss. Das ganze gespiegelte Dreieck liegt gleich groß auf der anderen Seite.',m:cv(5,5)+' · '+cv(1,'–1')+' = 5 – 5 = 0',
  a:V=>{V.poly([[13,11],[15,7],[11,7]],{c:PEN,d:'5 4'});V.pt(11,7,{c:PEN,lab:'C₁',dx:-20,dl:.4})}}]},

/* 3 Vektoren im Raum */
A3:{steps:[
 {t:'Parallel heißt Vielfaches',x:'Ein Vektor ist parallel zu a, wenn er k · a ist. Bei jeder Komponente muss derselbe Faktor k herauskommen.'},
 {t:'Erster Kandidat',x:'Jede Komponente ist doppelt so groß: parallel.',m:cv(2,'–4',6)+' = 2 · '+cv(1,'–2',3)},
 {t:'Zweiter und dritter Kandidat',x:'Bei (–2|–4|–6) wäre der Faktor einmal –2 und einmal 2, bei (1|–4|9) einmal 1, dann 2, dann 3. Beide nicht parallel.'},
 {t:'Länge von a',m:'|a| = √(1² + (–2)² + 3²) = √14'},
 {t:'Gleich lang?',x:'Beim Quadrieren fallen die Vorzeichen weg. Deshalb hat (–1|–2|–3) dieselbe Länge wie a.',m:'√((–1)² + (–2)² + (–3)²) = √14'},
 {t:'Doppelt so lang?',x:'Doppelt so lang wie a wäre 2 · √14 = √56.',m:'|(2|–2|6)| = √(4 + 4 + 36) = √44 ≠ √56'}]},

/* 4 Normalvektor */
A4:{viz:h=>B(h,{W:440,H:320,x0:-6,x1:6,y0:-3,y1:10.5,l:24,r:10,t:10,b:22,label:'Zwei Vektoren und ihr Skalarprodukt',init:V=>{V.axes([-6,-4,-2,0,2,4,6],[-2,0,2,4,6,8,10],'x','y')}}),steps:[
 {t:'Normal heißt Skalarprodukt 0',x:'Zwei Vektoren stehen genau dann normal aufeinander, wenn ihr Skalarprodukt 0 ist.',
  a:V=>{V.arrow(0,0,4,2,{c:PEN});V.text(4,2,'a',{c:PEN,it:1,dx:6,dl:.4})}},
 {t:'Ausprobieren',x:'Ziehen Sie b₂. Erst bei einem Wert stehen die beiden Pfeile im rechten Winkel.',
  ctl:{label:'b₂',min:-3,max:10,step:1,val:2,on:(V,v)=>{V.arrow(0,0,-4,v,{c:HI,an:''});V.text(-4,v,'b',{c:HI,it:1,dx:-14,an:''});const s=-16+2*v;V.box(-5.6,9.6,'a · b = –16 + 2 · '+nf(v)+' = '+nf(s),{c:s===0?PEN:INK,an:'',wd:210});if(s===0){const u=[4,2],w=[-4,8],L1=Math.hypot(...u),L2=Math.hypot(...w),e=0.7;V.poly([[u[0]/L1*e,u[1]/L1*e],[u[0]/L1*e+w[0]/L2*e,u[1]/L1*e+w[1]/L2*e],[w[0]/L2*e,w[1]/L2*e]],{open:1,c:PEN,an:''})}}}},
 {t:'Rechnen statt probieren',m:'4 · (–4) + 2 · b₂ = 0 &nbsp;⇒&nbsp; 2 · b₂ = 16 &nbsp;⇒&nbsp; b₂ = 8',
  a:V=>{V.arrow(0,0,-4,8,{c:HI});V.text(-4,8,'b',{c:HI,it:1,dx:-14,dl:.4});const e=0.8,u=[4/Math.hypot(4,2),2/Math.hypot(4,2)],w=[-4/Math.hypot(4,8),8/Math.hypot(4,8)];V.poly([[u[0]*e,u[1]*e],[u[0]*e+w[0]*e,u[1]*e+w[1]*e],[w[0]*e,w[1]*e]],{open:1,c:PEN,dl:.8})}},
 {t:'Probe',m:cv(4,2)+' · '+cv('–4',8)+' = –16 + 16 = 0'}]},

/* 5 Dreiecke */
A5:{viz:h=>B(h,{W:280,H:200,x0:0,x1:280,y0:0,y1:200,l:0,r:0,t:0,b:0,label:'Zwei rechtwinkelige Dreiecke mit gemeinsamer Seite y',init:V=>{V.poly([[40,30],[112,30],[112,160],[240,160],[112,30]],{open:1,an:''});V.line(40,30,112,160,{an:'',w:1.8});V.poly([[100,30],[100,42],[112,42]],{open:1,an:'',w:1});V.poly([[112,148],[124,148],[124,160]],{open:1,an:'',w:1});[[68,38,'α'],[200,144,'β'],[72,10,'x'],[118,90,'y'],[172,168,'z']].forEach(q=>V.text(q[0],q[1],q[2],{it:1,fs:13,an:''}))}}),steps:[
 {t:'Plan',x:'x und z liegen in verschiedenen Dreiecken. Die gemeinsame Seite y verbindet sie: erst y aus z und β, dann x aus y und α.',a:V=>{V.line(112,30,112,160,{c:HI,w:3.5})}},
 {t:'Oberes Dreieck',x:'Von β aus ist y die Gegenkathete und z die Ankathete.',m:'tan(β) = '+OM.fr('y','z')+' &nbsp;⇒&nbsp; y = z · tan(β)',a:V=>{V.poly([[112,30],[112,160],[240,160]],{fill:'rgba(180,83,42,.18)',c:'none'})}},
 {t:'Unteres Dreieck',x:'Von α aus ist y die Gegenkathete und x die Ankathete.',m:'tan(α) = '+OM.fr('y','x')+' &nbsp;⇒&nbsp; x = '+OM.fr('y','tan(α)'),a:V=>{V.poly([[40,30],[112,30],[112,160]],{fill:'rgba(31,79,191,.16)',c:'none'})}},
 {t:'Einsetzen',x:'In der Formel stehen nur noch α, β und z, wie verlangt.',m:'x = '+OM.fr('z · tan(β)','tan(α)')}]},

/* 6 Einheitskreis */
A6:{viz:h=>B(h,{W:320,H:300,x0:-1.35,x1:1.35,y0:-1.27,y1:1.27,l:8,r:8,t:8,b:8,label:'Einheitskreis mit 73 Grad',init:V=>{V.line(-1.3,0,1.3,0,{an:'',w:1.2});V.line(0,-1.22,0,1.22,{an:'',w:1.2});V.circ(0,0,1,{an:''});const c=Math.cos(73*Math.PI/180),s=Math.sin(73*Math.PI/180);V.line(0,0,c,s,{an:'',w:1.6});V.arc(0,0,0.18,0,73,{an:'',w:1.2});V.text(0.2,0.08,'73°',{fs:10,an:''});V.pt(c,s,{an:'',r:4});[[1.03,-0.1,'1'],[-1.12,-0.1,'–1'],[0.04,1.06,'1']].forEach(q=>V.text(q[0],q[1],q[2],{fs:11,an:''}))}}),steps:[
 {t:'Was ist sin(α) im Einheitskreis?',x:'Der Sinus ist die y-Koordinate des Punkts am Kreis, also seine Höhe.',a:V=>{const c=Math.cos(73*Math.PI/180),s=Math.sin(73*Math.PI/180);V.line(c,0,c,s,{c:HI,w:3.5});V.text(c,s/2,'sin(73°)',{c:HI,dx:8,fs:12,dl:.5})}},
 {t:'Dieselbe Höhe suchen',x:'Eine waagrechte Linie durch den Punkt trifft den Kreis ein zweites Mal, gespiegelt an der y-Achse.',a:V=>{const c=Math.cos(73*Math.PI/180),s=Math.sin(73*Math.PI/180);V.line(c,s,-c,s,{c:HI,d:'5 4'});V.pt(-c,s,{c:HI,r:5,dl:.6});V.line(-c,0,-c,s,{c:HI,w:3.5,dl:.8})}},
 {t:'Winkel ablesen',x:'Der gespiegelte Punkt gehört zu 180° – 73°. Das liegt zwischen 90° und 360°, wie verlangt.',m:'α = 180° – 73° = 107°',a:V=>{const c=Math.cos(73*Math.PI/180),s=Math.sin(73*Math.PI/180);V.arc(0,0,0.32,0,107,{c:PEN,w:2.4});V.line(0,0,-c,s,{c:PEN,w:2.8,dl:.4});V.text(-0.25,0.4,'α = 107°',{c:PEN,fs:13,w:600,dl:.8})}},
 {t:'Merke',x:'sin(180° – α) = sin(α). Im dritten und vierten Quadranten ist der Sinus negativ, dort gibt es keine zweite Lösung.'}]},

/* 7 Eigenschaften von Funktionen */
A7:{steps:[
 {t:'Konstante absolute Änderung',x:'Wächst x um 1, kommt immer derselbe Wert dazu. Das ist die lineare Funktion.',m:'f₅(x + 1) – f₅(x) = k &nbsp;→ E'},
 {t:'Konstante relative Änderung',x:'Wächst x um 1, wird immer mit demselben Faktor multipliziert. Das ist die Exponentialfunktion.',m:'f₄(x + 1) : f₄(x) = b &nbsp;→ D'},
 {t:'Periodisch',x:'Nur der Sinus wiederholt sich.',m:'f₁(x + 2π) = f₁(x) &nbsp;→ A'},
 {t:'Symmetrisch zur senkrechten Achse',x:'Es muss f(–x) = f(x) gelten. Bei a · x² + c stimmt das, weil (–x)² = x² ist.',m:'f₃(–x) = a · (–x)² + c = f₃(x) &nbsp;→ C'},
 {t:'Übrig',x:'a · x³ + c und a/x sind punktsymmetrisch, nicht achsensymmetrisch. Sie passen zu keiner Eigenschaft.'}]},

/* 8 Lineare Funktion */
A8:{viz:h=>B(h,{W:440,H:280,x0:-8,x1:1,y0:-1,y1:6,l:24,r:10,t:10,b:22,label:'Lineare Funktion mit vier Schritten',init:V=>{V.axes([-8,-7,-6,-5,-4,-3,-2,-1,0,1],[0,1,2,3,4,5,6],'x','y');V.path(x=>0.6*x+5,-8,1,{an:'',w:2});V.text(-7.6,1.0,'f',{it:1,an:''})}}),steps:[
 {t:'Was steht da?',x:'f(b) – f(–6) ist die absolute Änderung von –6 bis b.',a:V=>{V.pt(-6,1.4,{c:HI,lab:'(–6 | f(–6))',dx:4,dy:20})}},
 {t:'Jeder Schritt bringt k',x:'Bei einer linearen Funktion wächst f bei jedem Schritt um 1 nach rechts um genau k.',m:'f(b) – f(–6) = k · (b – (–6)) = k · (b + 6)',
  a:V=>{for(let j=0;j<4;j++){const x=-6+j,y=0.6*x+5;V.line(x,y,x+1,y,{c:PEN,w:2.2,dl:j*.45});V.line(x+1,y,x+1,y+0.6,{c:HI,w:2.6,dl:j*.45+.25});V.text(x+1,y+0.3,'k',{c:HI,dx:5,it:1,fs:12,dl:j*.45+.3})}}},
 {t:'Gleichsetzen',x:'Weil k ≠ 0 ist, darf man durch k dividieren.',m:'k · (b + 6) = 4 · k &nbsp;⇒&nbsp; b + 6 = 4'},
 {t:'Ergebnis',x:'Von –6 aus vier Schritte nach rechts.',m:'b = –2',a:V=>{V.pt(-2,3.8,{c:PEN,lab:'B = (–2 | f(–2))',dx:-60,dy:-12})}}]},

/* 9 Potenzfunktionen */
A9:{viz:h=>B(h,{W:360,H:320,x0:-3.2,x1:3.6,y0:-2.6,y1:3.6,l:12,r:10,t:10,b:12,label:'Graphen von f und g',init:V=>{V.axes([-3,-2,-1,0,1,2,3],[-2,-1,0,1,2,3],'x','',{lab:true});V.path(x=>-2*x**4+1,-1.15,1.15,{an:''});V.path(x=>x**3,-1.35,1.52,{an:''});V.text(-0.95,0.6,'f',{it:1,an:'',dx:-12});V.text(1.3,2.4,'g',{it:1,an:'',dx:8})}}),steps:[
 {t:'Bei x = 0 ablesen',x:'f(0) = b und g(0) = d. Am Graphen: f(0) = 1 und g(0) = 0.',m:'b = 1, d = 0 &nbsp;⇒&nbsp; b = d + 1',a:V=>{V.pt(0,1,{c:HI,lab:'f(0) = 1'});V.pt(0,0,{c:HI,lab:'g(0) = 0',dy:16,dl:.3})}},
 {t:'g festlegen',x:'g geht durch (1|1).',m:'c · 1³ + 0 = 1 &nbsp;⇒&nbsp; c = 1',a:V=>{V.pt(1,1,{c:PEN,lab:'(1|1)'})}},
 {t:'f festlegen',x:'f geht durch (–1|–1).',m:'a · (–1)⁴ + 1 = –1 &nbsp;⇒&nbsp; a = –2',a:V=>{V.pt(-1,-1,{c:PEN,lab:'(–1|–1)',dx:-50,dy:4})}},
 {t:'Vergleichen',x:'Erste Lücke a = –2 · c, zweite Lücke b = d + 1.',m:'a = –2 = –2 · 1 = –2 · c'}]},

/* 10 Bakterienkulturen */
A10:{viz:h=>B(h,{W:440,H:250,x0:-0.25,x1:2.15,y0:0,y1:5,l:6,r:6,t:6,b:24,label:'Faktoren pro Stunde',init:V=>{V.line(0,0.5,2,0.5,{an:'',w:1.4});[0,1,2].forEach(x=>{V.line(x,0.4,x,0.6,{an:''});V.text(x,0.5,x+' h',{a:'middle',dy:16,fs:11,an:''})})}}),steps:[
 {t:'Alles auf eine Stunde umrechnen',x:'Bei einer Exponentialfunktion hilft die Frage: Mit welchem Faktor wird pro Stunde multipliziert?'},
 {t:'Alle 20 Minuten verdoppeln',x:'Das passiert dreimal pro Stunde.',m:'2 · 2 · 2 = 8 &nbsp;⇒&nbsp; f(t) = f(0) · 8ᵗ &nbsp;→ B',a:V=>{for(let j=0;j<3;j++){V.arc(j/3+1/6,4.2,1/6,0,180,{c:HI,dl:j*.35});V.text(j/3+1/6,4.45,'·2',{a:'middle',c:HI,fs:12,dl:j*.35+.2})}V.text(1.05,4.2,'= ·8 pro Stunde',{fs:12,dl:1.1})}},
 {t:'In 2 Stunden verneunfachen',x:'Pro Stunde der Faktor 3, weil 3 · 3 = 9. Nach einer Stunde ist es das Dreifache: Tabelle D.',a:V=>{for(let j=0;j<2;j++){V.arc(j+0.5,3.1,0.5,0,180,{c:PEN,dl:j*.4});V.text(j+0.5,3.6,'·3',{a:'middle',c:PEN,fs:12,dl:j*.4+.2})}}},
 {t:'Pro Stunde um 100 % mehr',x:'Plus 100 % heißt verdoppeln: Faktor 2 pro Stunde.',m:'f(t) = f(0) · 2ᵗ &nbsp;→ A',a:V=>{V.arc(0.5,2.0,0.5,0,180,{c:INK});V.text(0.5,2.5,'·2',{a:'middle',fs:12,dl:.2})}},
 {t:'Alle halbe Stunde verdoppeln',x:'Pro Stunde der Faktor 4, nach zwei Stunden also das 16-Fache. Das zeigt Graph F.',a:V=>{for(let j=0;j<4;j++){V.arc(j/2+0.25,1.1,0.25,0,180,{c:HI,dl:j*.3});V.text(j/2+0.25,1.4,'·2',{a:'middle',c:HI,fs:11,dl:j*.3+.15})}}}]},

/* 11 Kapital */
A11:{viz:h=>B(h,{W:440,H:200,x0:0,x1:440,y0:0,y1:200,l:0,r:0,t:0,b:0,label:'Kapital in den Jahren 0, 2 und 4',init:V=>{[[70,'Jahr 0','K₀ = ?'],[220,'Jahr 2','15 125,00 €'],[370,'Jahr 4','18 301,25 €']].forEach(q=>{V.text(q[0],150,q[1],{a:'middle',fs:12,an:''});V.box(q[0],120,q[2],{a:'middle',wd:110,an:''})})}}),steps:[
 {t:'Gleicher Prozentsatz',x:'Jedes Jahr wird mit demselben Faktor multipliziert. Das Kapital wächst exponentiell.'},
 {t:'Faktor für zwei Jahre',m:'18 301,25 : 15 125 = 1,21',a:V=>{V.arc(295,100,75,0,180,{c:PEN});V.text(295,62,'· 1,21',{a:'middle',c:PEN,fs:13,w:600,dl:.5})}},
 {t:'Faktor pro Jahr',x:'Zwei Jahre hintereinander mit demselben Faktor ergibt 1,21.',m:'a · a = 1,21 &nbsp;⇒&nbsp; a = √1,21 = 1,1, also 10 % pro Jahr'},
 {t:'Zurückrechnen',x:'Von Jahr 2 zwei Jahre zurück heißt durch 1,21 dividieren.',m:'K₀ = 15 125 : 1,21 = 12 500 €',a:V=>{V.arc(145,100,75,0,180,{c:HI});V.text(145,62,': 1,21',{a:'middle',c:HI,fs:13,w:600,dl:.5});V.box(70,120,'12 500,00 €',{a:'middle',wd:110,c:HI,dl:.9})}}]},

/* 12 Halbwertszeit */
A12:{viz:h=>B(h,{W:440,H:250,x0:-0.6,x1:4.6,y0:0,y1:118,l:34,r:8,t:8,b:26,label:'Halbieren bis 6,25 Prozent',init:V=>{V.line(-0.6,0,4.6,0,{an:'',w:1.3});V.bar(0,0.65,100,{an:'',op:.55});V.text(0,100,'100 %',{a:'middle',dy:-6,fs:12,an:''});V.text(0,0,'Start',{a:'middle',dy:16,fs:11,an:''})}}),steps:[
 {t:'Was ist die Halbwertszeit?',x:'Nach jeder Halbwertszeit ist genau die Hälfte übrig.'},
 {t:'Halbieren bis 6,25 %',m:'100 % → 50 % → 25 % → 12,5 % → 6,25 %',a:V=>{[50,25,12.5,6.25].forEach((v,j)=>{V.bar(j+1,0.65,v,{c:j===3?HI:PEN,op:j===3?0.9:0.55,dl:j*.45});V.text(j+1,v,nf(v)+' %',{a:'middle',dy:-6,fs:12,c:j===3?HI:INK,dl:j*.45+.3});V.text(j+1,0,(j+1)+'. HWZ',{a:'middle',dy:16,fs:11,dl:j*.45})})}},
 {t:'Zählen',x:'Viermal halbiert.',m:'t₁ = 4 Halbwertszeiten'},
 {t:'Mit einer Gleichung',x:'In GeoGebra: <span class="b6">Löse(0.5^n = 0.0625)</span>.',m:'0,5ⁿ = 0,0625 &nbsp;⇒&nbsp; n = 4'}]},

/* 13 Absolute und relative Änderung */
A13:{viz:h=>B(h,{W:440,H:270,x0:-0.6,x1:4.2,y0:0,y1:7.8,l:24,r:10,t:10,b:20,label:'Graph von f mit den Stellen a und b',init:V=>{V.axes([],[],'x','f(x)',{grid:false,lab:false});V.path(x=>4+(x-1)+0.3*(x-1)*(x-3)*(x-2),-0.4,4,{an:''});V.line(1,0,1,4,{c:GR,d:'4 4',an:''});V.line(3,0,3,6,{c:GR,d:'4 4',an:''});V.text(1,0,'a',{it:1,a:'middle',dy:14,an:''});V.text(3,0,'b',{it:1,a:'middle',dy:14,an:''})}}),steps:[
 {t:'Absolute Änderung',x:'Der Höhenunterschied zwischen den beiden Punkten. Er gehört zum Pfeil.',m:'f(b) – f(a) = 2',a:V=>{V.line(1,4,3.5,4,{c:GR,d:'4 4'});V.arrow(3.5,4,3.5,6,{c:HI,dl:.3});V.text(3.5,5,'2',{c:HI,dx:8,w:700,dl:.6})}},
 {t:'Relative Änderung',x:'Die absolute Änderung bezogen auf den Anfangswert.',m:OM.fr('f(b) – f(a)','f(a)')+' = 0,5'},
 {t:'f(a) berechnen',m:OM.fr('2','f(a)')+' = 0,5 &nbsp;⇒&nbsp; f(a) = 4',a:V=>{V.pt(1,4,{c:PEN,lab:'f(a) = 4',dx:-62,dy:-8})}},
 {t:'f(b) berechnen',m:'f(b) = 4 + 2 = 6',a:V=>{V.pt(3,6,{c:PEN,lab:'f(b) = 6',dx:-62,dy:-8})}}]},

/* 14 Wassertemperatur */
A14:{viz:h=>B(h,{W:440,H:260,x0:0,x1:24,y0:14,y1:25,l:28,r:10,t:10,b:22,label:'Temperaturverlauf über einen Tag',init:V=>{V.axes([0,3,6,9,12,15,18,21,24],[16,18,20,22,24],'t in h','T in °C');V.path(t=>19+3.5*Math.sin((t-9)*Math.PI/12),0,24,{an:''})}}),steps:[
 {t:'Mittlere Änderungsrate',x:'Das ist der Differenzenquotient: Änderung der Temperatur durch die verstrichene Zeit. Im Bild die Steigung der Sekante.'},
 {t:'Uhrzeiten in Stunden',x:'Eine halbe Stunde ist 0,5 h.',m:'12:00 Uhr → t = 12, &nbsp;15:30 Uhr → t = 15,5',a:V=>{const T=t=>19+3.5*Math.sin((t-9)*Math.PI/12);V.line(12,14,12,T(12),{c:HI,d:'4 4'});V.line(15.5,14,15.5,T(15.5),{c:HI,d:'4 4',dl:.3});V.pt(12,T(12),{c:HI,dl:.2});V.pt(15.5,T(15.5),{c:HI,dl:.5})}},
 {t:'Term aufstellen',m:OM.fr('T(15,5) – T(12)','15,5 – 12')+' = '+OM.fr('T(15,5) – T(12)','3,5'),a:V=>{const T=t=>19+3.5*Math.sin((t-9)*Math.PI/12);V.line(10.5,T(12)+(T(15.5)-T(12))/3.5*(-1.5),17,T(12)+(T(15.5)-T(12))/3.5*5,{c:PEN,w:2.6});V.line(12,T(12),15.5,T(12),{c:GR,d:'4 4',dl:.4});V.text(13.75,T(12),'3,5 h',{a:'middle',dy:14,fs:12,dl:.6})}},
 {t:'Achtung',x:'T(15,30) oder T(15:30) im Term ist falsch. Das Korrekturheft wertet das ausdrücklich nicht als richtig.'}]},

/* 15 Wert einer Stammfunktion */
A15:{viz:h=>B(h,{W:440,H:260,x0:0,x1:6,y0:0,y1:8,l:24,r:10,t:10,b:20,label:'Stammfunktion F zwischen 1 und 5',init:V=>{V.axes([0,1,2,3,4,5,6],[],'x','F(x)',{grid:false});V.path(x=>2+4/(1+Math.exp(2*(x-3))),0.3,5.8,{an:''});V.text(5.6,2.2,'F',{it:1,an:'',dy:-6})}}),steps:[
 {t:'Hauptsatz',x:'Das Integral von 1 bis 5 ist die Änderung der Stammfunktion zwischen 1 und 5.',m:'∫₁⁵ f(x) dx = F(5) – F(1)'},
 {t:'Einsetzen',m:'–4 = b – F(1)',a:V=>{const F=x=>2+4/(1+Math.exp(2*(x-3)));V.pt(5,F(5),{c:PEN,lab:'F(5) = b',dy:-10});V.line(1,F(5),5,F(5),{c:GR,d:'4 4',dl:.3})}},
 {t:'Umformen',m:'F(1) = b + 4',a:V=>{const F=x=>2+4/(1+Math.exp(2*(x-3)));V.pt(1,F(1),{c:HI,lab:'F(1) = b + 4',dl:.1});V.arrow(1,F(1),1,F(5),{c:HI,dl:.4});V.text(1,(F(1)+F(5))/2,'–4',{c:HI,dx:8,w:700,dl:.7})}},
 {t:'Plausibel?',x:'Das Integral ist negativ, also fällt F von 1 bis 5. Dann muss F(1) größer sein als F(5) = b.'}]},

/* 16 Funktion und Ableitungsfunktion */
A16:{viz:h=>B(h,{W:380,H:250,x0:-1,x1:3.3,y0:-0.9,y1:2.6,l:12,r:10,t:10,b:16,label:'Graph von f mit den Nullstellen a und b',init:V=>{V.axes([],[],'x','f(x)',{grid:false,lab:false});V.path(x=>0.35*(x+0.4)*(x-2)**2,-0.62,3.15,{an:''});V.text(-0.4,0,'a',{it:1,dy:15,dx:-4,an:''});V.text(2,0,'b',{it:1,dy:15,dx:-3,an:''});V.text(0,0,'O',{it:1,dy:15,dx:4,an:''});V.text(2.95,1.6,'f',{it:1,an:''})}}),steps:[
 {t:'Was passiert bei b?',x:'Der Graph berührt die x-Achse. Dort liegt eine Nullstelle, die zugleich Tiefpunkt ist.',a:V=>{V.line(1.45,0,2.55,0,{c:HI,w:3.2});V.pt(2,0,{c:HI,dl:.3})}},
 {t:'Die gesuchte Aussage',x:'Bei b ist der Funktionswert 0 und die Steigung 0.',m:'f(b) = 0 = f′(b)'},
 {t:'Bei a',x:'f(a) = 0, aber der Graph steigt dort steil an.',m:'f′(a) > 0 &nbsp;⇒&nbsp; f(a) ≠ f′(a)',a:V=>{const d=x=>0.35*(x-2)*(3*x-1.2);V.line(-0.65,-0.25*d(-0.4),-0.15,0.25*d(-0.4),{c:PEN,w:2.6});V.pt(-0.4,0,{c:PEN,dl:.3})}},
 {t:'Krümmung',x:'Bei 0 ist der Graph nach unten gekrümmt, bei b nach oben.',m:'f″(0) < 0, &nbsp;f″(b) > 0',a:V=>{V.text(0.4,1.0,'∩',{c:PEN,fs:20,w:700});V.text(2,0.55,'∪',{c:PEN,fs:20,w:700,dl:.3})}},
 {t:'Steigung an den übrigen Stellen',x:'Rechts von b steigt f. In der Mitte zwischen a und b fällt f.',m:'f′(b + 1) > 0, &nbsp;f′('+OM.fr('a + b',2)+') < 0',a:V=>{const f=x=>0.35*(x+0.4)*(x-2)**2,d=x=>0.35*(x-2)*(3*x-1.2);V.line(0.55,f(0.8)-0.25*d(0.8),1.05,f(0.8)+0.25*d(0.8),{c:HI,w:2.6});V.pt(0.8,f(0.8),{c:HI,dl:.3})}}]},

/* 17 Verlauf von Graphen */
A17:{viz:h=>B(h,{W:420,H:260,x0:-0.3,x1:5.2,y0:0,y1:3.8,l:20,r:10,t:10,b:16,label:'Ein fallender, positiv gekrümmter Graph mit Tangente',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(x=>3*Math.pow(0.5,x)+0.4,-0.2,5.1,{an:''})}}),steps:[
 {t:'Positiv gekrümmt',x:'Der Graph macht eine Linkskurve. Die Steigung nimmt zu, der Graph liegt über jeder Tangente.'},
 {t:'Ein Graph, der fällt',x:'Ziehen Sie den Punkt. Die Steigung bleibt negativ, wird aber immer größer, von stark fallend zu fast waagrecht. Auch so ein Graph ist positiv gekrümmt, genau wie f₂.',
  ctl:{label:'Stelle',min:0,max:4.8,step:0.2,val:0.4,on:(V,x)=>{const f=t=>3*Math.pow(0.5,t)+0.4,m=-3*Math.log(2)*Math.pow(0.5,x);V.line(x-0.9,f(x)-0.9*m,x+0.9,f(x)+0.9*m,{c:HI,w:2.6,an:''});V.pt(x,f(x),{c:HI,an:''});V.box(2.4,3.6,'Steigung '+nf(m),{c:HI,an:'',wd:130})}}},
 {t:'f₁ und f₂',x:'f₁ ist eine nach oben offene Parabel, also überall positiv gekrümmt. f₂ fällt immer flacher, wie eben gesehen.'},
 {t:'Die anderen',x:'f₃ steigt immer flacher und ist negativ gekrümmt. f₅ ist eine nach unten offene Parabel. f₄ wechselt die Krümmung.'}]},

/* 18 Baumwachstum */
A18:{viz:h=>B(h,{W:440,H:250,x0:0,x1:30,y0:0,y1:0.85,l:30,r:10,t:10,b:22,label:'Wachstumsgeschwindigkeit w',init:V=>{V.axes([0,5,10,15,20,25,30],[0.2,0.4,0.6,0.8],'t in Jahren','w in m/Jahr');V.path(t=>0.6*Math.exp(-(((t-12)/8)**2))+0.1,0,30,{an:''})}}),steps:[
 {t:'Was ist w?',x:'w ist die momentane Änderungsrate der Höhe, also die Ableitung der Höhenfunktion.'},
 {t:'Aus einer Rate die Gesamtänderung',x:'Das Integral einer Änderungsrate liefert die gesamte Änderung. Im Bild ist das die Fläche unter w.',a:V=>{V.area(t=>0.6*Math.exp(-(((t-12)/8)**2))+0.1,10,20,{fill:'rgba(180,83,42,.3)'})}},
 {t:'Grenzen',x:'Gefragt ist der Zeitraum von 10 bis 20 Jahren.',m:'h = ∫₁₀²⁰ w(t) dt',a:V=>{V.line(10,0,10,0.8,{c:HI,d:'4 4'});V.line(20,0,20,0.8,{c:HI,d:'4 4',dl:.2})}},
 {t:'Einheit',x:'Meter pro Jahr mal Jahre ergibt Meter, wie verlangt.'}]},

/* 19 Wahl */
A19:{viz:h=>B(h,{W:440,H:300,x0:0,x1:100,y0:0,y1:100,l:34,r:10,t:10,b:22,label:'Prozentstreifen und Säulen',init:V=>{V.poly([[0,92],[100,92],[100,99],[0,99]],{an:'',fill:'#fff'})}}),steps:[
 {t:'Grenzen am Streifen ablesen',m:'22 %, 52 %, 88 %',a:V=>{[22,52,88].forEach((p,j)=>{V.line(p,90,p,101,{c:HI,w:2.4,dl:j*.25});V.text(p,92,p+' %',{a:'middle',dy:16,fs:11,c:HI,dl:j*.25})})}},
 {t:'Anteile',m:'A 22 %, B 30 %, C 36 %, D 12 %',a:V=>{[[0,22,'A'],[22,52,'B'],[52,88,'C'],[88,100,'D']].forEach((q,j)=>V.text((q[0]+q[1])/2,95.5,q[2]+' '+(q[1]-q[0])+' %',{a:'middle',fs:11,w:600,dl:j*.2}))}},
 {t:'In Stimmen umrechnen',x:'1 % von 250 sind 2,5 Stimmen.',m:'A 55, &nbsp;B 75, &nbsp;C 90, &nbsp;D 30',a:V=>{V.line(4,0,96,0,{w:1.3});[[55,'A'],[75,'B'],[90,'C'],[30,'D']].forEach((q,j)=>{const x=14+j*24;V.bar(x,14,q[0]*0.8,{dl:j*.3});V.text(x,q[0]*0.8,String(q[0]),{a:'middle',dy:-6,fs:12,dl:j*.3+.3});V.text(x,0,q[1],{a:'middle',dy:14,fs:12})})}},
 {t:'Probe',m:'55 + 75 + 90 + 30 = 250'}]},

/* 20 Statistische Kennzahlen */
A20:{viz:h=>B(h,{W:440,H:170,x0:0,x1:10,y0:0,y1:5,l:6,r:6,t:6,b:6,label:'Geordnete Datenliste',init:V=>{['a','10','17','17','19','19','b','25','29','33'].forEach((v,j)=>{V.poly([[j+0.08,2.4],[j+0.92,2.4],[j+0.92,3.6],[j+0.08,3.6]],{an:'',fill:'#fff'});V.text(j+0.5,3,v,{a:'middle',dy:5,fs:14,it:v.length===1,an:''});V.text(j+0.5,1.9,(j+1)+'.',{a:'middle',fs:10,c:GR,an:''})})}}),steps:[
 {t:'Spannweite',x:'Maximum minus Minimum. Sie soll gleich dem Maximum 33 sein.',m:'33 – a = 33 &nbsp;⇒&nbsp; a = 0',a:V=>{V.poly([[0.04,2.35],[0.96,2.35],[0.96,3.65],[0.04,3.65]],{c:HI,w:2.6});V.poly([[9.04,2.35],[9.96,2.35],[9.96,3.65],[9.04,3.65]],{c:HI,w:2.6,dl:.2});V.text(0.5,4.4,'a = 0',{a:'middle',c:HI,fs:13,w:600,dl:.5})}},
 {t:'Median',x:'Bei 10 Werten das Mittel aus dem 5. und 6. Wert. b steht an 7. Stelle und ändert den Median nicht.',m:'(19 + 19) : 2 = 19',a:V=>{V.poly([[4.04,2.35],[5.96,2.35],[5.96,3.65],[4.04,3.65]],{c:PEN,w:2.6});V.text(5,4.4,'Median 19',{a:'middle',c:PEN,fs:13,w:600,dl:.4})}},
 {t:'Arithmetisches Mittel',x:'Es soll auch 19 sein. Die Summe aller 10 Werte muss also 190 sein.',m:'0 + 10 + 17 + 17 + 19 + 19 + b + 25 + 29 + 33 = 169 + b = 190'},
 {t:'b berechnen',x:'Die Liste bleibt geordnet, weil 19 ≤ 21 ≤ 25.',m:'b = 21',a:V=>{V.poly([[6.04,2.35],[6.96,2.35],[6.96,3.65],[6.04,3.65]],{c:HI,w:2.6});V.text(6.5,4.4,'b = 21',{a:'middle',c:HI,fs:13,w:600,dl:.3})}}]},

/* 21 Ereignis und Gegenereignis */
A21:{viz:h=>B(h,{W:360,H:230,x0:0,x1:3,y0:0,y1:3,l:8,r:8,t:8,b:8,label:'Alle Ausgänge beim Ziehen von zwei Karten',init:V=>{V.text(1.3,2.75,'2. Karte',{a:'middle',fs:11,an:''});V.text(0.15,1.2,'1. Karte',{fs:11,an:'',dx:-4})}}),steps:[
 {t:'Alle Ausgänge',x:'Zwei Züge, jeweils rot oder schwarz: vier Ausgänge.',a:V=>{[['r','r',0.9,1.8],['r','s',1.9,1.8],['s','r',0.9,0.8],['s','s',1.9,0.8]].forEach((q,j)=>V.box(q[2],q[3],'('+q[0]+', '+q[1]+')',{a:'middle',wd:70,dl:j*.15}))}},
 {t:'Höchstens 1 rote',x:'0 oder 1 rote Karte. Nur (r, r) gehört nicht dazu. Das ist die erste Lücke.',m:'E = {(r, s), (s, r), (s, s)}',a:V=>{[[1.9,1.8],[0.9,0.8],[1.9,0.8]].forEach((q,j)=>V.box(q[0],q[1],j===0?'(r, s)':j===1?'(s, r)':'(s, s)',{a:'middle',wd:70,c:PEN,fill:'#E3EBFF',dl:j*.15}))}},
 {t:'Gegenereignis',x:'Alles, was nicht in E liegt: (r, r). Beide Karten sind rot, keine ist schwarz. Das ist die zweite Lücke.',a:V=>{V.box(0.9,1.8,'(r, r)',{a:'middle',wd:70,c:HI,fill:'#FBE6DC'})}}]},

/* 22 Lotterie */
A22:{viz:h=>B(h,{W:440,H:220,x0:0,x1:10,y0:0,y1:5,l:6,r:6,t:6,b:6,label:'Pfad zu den Zahlen 5 und 27',init:V=>{V.box(0.9,2.5,'41 Kugeln',{a:'middle',wd:84,an:''})}}),steps:[
 {t:'Was ist noch da?',x:'Vier Zahlen sind gezogen, es bleiben 45 – 4 = 41 Kugeln. Darunter sind die 5 und die 27.'},
 {t:'Fünfte Zahl',x:'Sie muss 5 oder 27 sein: 2 günstige von 41.',a:V=>{V.line(1.8,2.5,4.4,3.6,{c:PEN});V.text(3.1,3.25,'2/41',{c:PEN,fs:13,w:600,dy:-6,dl:.4});V.box(5.3,3.6,'5 oder 27',{a:'middle',wd:84,c:PEN,dl:.6});V.line(1.8,2.5,4.4,1.4,{c:GR,d:'4 4'});V.text(5,1.4,'andere Zahl',{fs:11,c:GR,dl:.4})}},
 {t:'Sechste Zahl',x:'Jetzt muss genau die andere kommen: 1 von 40.',a:V=>{V.line(6.2,3.6,8.2,3.6,{c:HI});V.text(7.2,3.6,'1/40',{a:'middle',dy:-8,c:HI,fs:13,w:600,dl:.4});V.box(9.05,3.6,'beide',{a:'middle',wd:62,c:HI,dl:.6})}},
 {t:'Pfadregel',x:'Entlang des Pfads multiplizieren.',m:OM.fr(2,41)+' · '+OM.fr(1,40)+' = '+OM.fr(1,820)+' ≈ 0,12 %'}]},

/* 23 Glücksspiel */
A23:{viz:h=>B(h,{W:440,H:250,x0:0,x1:10,y0:0,y1:5.6,l:30,r:10,t:10,b:22,label:'Beiträge zum Erwartungswert',init:V=>{V.axes([],[1,2,3,4,5],'','Euro',{grid:true});[[2,'0 · 0,5'],[4.5,'5 · 0,4'],[7,'25 · 0,1']].forEach(q=>V.text(q[0],0,q[1],{a:'middle',dy:14,fs:11,an:''}))}}),steps:[
 {t:'Erwartete Auszahlung',x:'Jeder Betrag mal seine Wahrscheinlichkeit, dann addieren.',m:'E(X) = 0 · 0,5 + 5 · 0,4 + 25 · 0,1 = 4,5 €',a:V=>{V.bar(4.5,1.4,2,{dl:.1});V.bar(7,1.4,2.5,{dl:.4});V.text(4.5,2,'2',{a:'middle',dy:-6,dl:.3});V.text(7,2.5,'2,5',{a:'middle',dy:-6,dl:.6});V.line(1,4.5,9.5,4.5,{c:PEN,d:'5 4',dl:.8});V.text(9.5,4.5,'4,5',{c:PEN,a:'end',dy:-6,w:600,dl:1})}},
 {t:'Reingewinn',x:'Der Einsatz a wird immer bezahlt. Er zieht den Erwartungswert um a nach unten.',m:'E(Reingewinn) = 4,5 – a'},
 {t:'Gleichung',m:'4,5 – a = –0,5 &nbsp;⇒&nbsp; a = 5 €',a:V=>{V.arrow(8.8,4.5,8.8,0.1,{c:HI});V.text(8.8,2.3,'– a',{c:HI,dx:8,w:700,dl:.4})}},
 {t:'Deutung',x:'Im Schnitt verliert Charlie 50 Cent pro Spiel.'}]},

/* 24 Farbfehlsichtigkeit */
A24:{viz:h=>B(h,{W:440,H:250,x0:-0.7,x1:6.7,y0:0,y1:0.7,l:34,r:10,t:10,b:22,label:'Binomialverteilung mit n = 6 und p = 0,08',init:V=>{V.axes([0,1,2,3,4,5,6],[0.2,0.4,0.6],'k','P(X = k)');}}),steps:[
 {t:'Modell',x:'X ist die Anzahl der farbfehlsichtigen Männer unter 6. Unabhängig, jedes Mal p = 0,08: binomialverteilt.',a:V=>{const P=k=>[1,6,15,20,15,6,1][k]*0.08**k*0.92**(6-k);for(let k=0;k<=6;k++)V.bar(k,0.6,P(k),{dl:k*.12})}},
 {t:'Mehr als 3',x:'Gesucht sind die Balken bei 4, 5 und 6. Sie sind so klein, dass man sie kaum sieht.',m:'P(X ≥ 4) = P(X = 4) + P(X = 5) + P(X = 6)',a:V=>{V.poly([[3.6,0],[6.5,0],[6.5,0.12],[3.6,0.12]],{c:HI,w:2.4});V.text(5,0.12,'X ≥ 4',{a:'middle',dy:-6,c:HI,w:600,dl:.3})}},
 {t:'Jeder Summand',x:'Anzahl der Anordnungen mal Wahrscheinlichkeit einer Anordnung. Die erste Zeile ist genau das.',m:'('+cv(6,4)+') · 0,08⁴ · 0,92² + ('+cv(6,5)+') · 0,08⁵ · 0,92 + 0,08⁶'},
 {t:'Die letzte Zeile',x:'Dieselbe Rechnung, nur die Binomialkoeffizienten ausgerechnet: (6 über 4) = 15, (6 über 5) = 6, und 0,92⁰ = 1.'},
 {t:'Die anderen',x:'Ohne Binomialkoeffizienten fehlen die Anordnungen. (4 über 6) gibt es nicht. Die vierte Zeile vertauscht 0,08 und 0,92.'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2026-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));

/* GK-Vorschläge für Teil 2 (OpenMath, mit Stern) */
const GK2={"25a1": "FA 1.8*", "25a2": "AG 2.1*", "25b1": "AG 4.1*", "25c1": "AN 1.3*", "26a1": "FA 5.2*", "26a2": "AN 1.1*", "26b1": "WS 3.2*", "26c1": "AN 4.3*", "27a1": "AN 4.3*", "27a2": "WS 2.3*", "27b1": "AN 4.3*", "27c1": "AG 3.1*", "28a1": "AN 3.3*", "28a2": "FA 6.2*", "28b1": "WS 1.1*", "28b2": "FA 2.2*"};
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(!it.gk&&GK2[it.id])it.gk=GK2[it.id]}));
})();
