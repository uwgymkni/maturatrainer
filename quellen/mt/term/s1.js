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
  if(vals)s+='<g font-family="B612 Mono" font-size="14" fill="'+PEN+'"><text x="'+(ox-12)+'" y="'+(pl.sy(6)+5)+'" text-anchor="end">6</text><text x="'+(ox-12)+'" y="'+(pl.sy(4)+5)+'" text-anchor="end">4</text><text x="'+(ax+12)+'" y="'+(pl.sy(5)+5)+'">2</text></g>';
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
