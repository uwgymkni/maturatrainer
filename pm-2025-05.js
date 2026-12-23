/* Maturatrainer · Probematura Haupttermin 8. Mai 2025, Teil 1
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. */
(function(){
const {fr,sqrt,vec,P,num,expr,fmt}=OM;
const {cv,ok,no,half,IN,ARW,svgPt,binom}=PK;
const INK='#1F2A44',PEN='#1F4FBF',GRID='rgba(31,42,68,.16)',OKC='#2E8B57';
const T1=[];
const sameF=(f,g,pts)=>pts.every(p=>{const a=f(p),b=g(p);return isFinite(a)&&Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b))});
const tx=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" font-size="'+((o&&o.fs)||11)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.it?' font-style="italic"':'')+' fill="'+((o&&o.c)||INK)+'">'+s+'</text>';
function sketch(el,a,ch,lock,mk){const draw=()=>{const f=mk(a.st);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Skizze löschen</button></div>');const svg=el.querySelector('svg');
  if(!lock){svg.style.cursor='crosshair';let cur=null;
   svg.onpointerdown=e=>{e.preventDefault();svg.setPointerCapture(e.pointerId);cur=[f.toG(svgPt(svg,e))];const old=svg.querySelector('#old');if(old)old.remove();
    svg.onpointermove=ev=>{const g=f.toG(svgPt(svg,ev)),l=cur[cur.length-1];if(Math.hypot((g[0]-l[0])/f.sx,(g[1]-l[1])/f.sy)>0.012){cur.push(g);const p=svg.querySelector('#stk');if(p)p.setAttribute('d','M'+cur.map(q=>f.Xp(q[0]).toFixed(1)+' '+f.Yp(q[1]).toFixed(1)).join(' L'))}}};
   svg.onpointerup=()=>{svg.onpointermove=null;if(cur){a.st=cur.map(p=>[+p[0].toFixed(3),+p[1].toFixed(3)]);cur=null;ch();draw()}};
   svg.insertAdjacentHTML('beforeend','<path id="stk" fill="none" stroke="'+PEN+'" stroke-width="3" stroke-linecap="round"/>')}
  const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.st=null;ch();draw()}};draw()}

/* 1 */
T1.push({nr:1,title:'Terme',items:[{id:'A1',type:'mc',gk:'AG 1.1*',
 q:'Für die von null verschiedenen ganzen Zahlen a und b gilt: a = –4 · b<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Terme an, die in jedem Fall eine natürliche Zahl ergeben.',
 opts:['a – b','–'+fr('a','b'),'a + b','(–a – b)<sup>2</sup>','a · b'],right:[1,3],
 hints:['Setzen Sie a = –4 · b ein und probieren Sie b = 1 und b = –1.'],sol:'–a/b und (–a – b)<sup>2</sup>',
 expl:'–a/b = 4b/b = 4 und (–a – b)<sup>2</sup> = (3b)<sup>2</sup> = 9b<sup>2</sup> sind immer natürliche Zahlen. a – b = –5b, a + b = –3b und a · b = –4b<sup>2</sup> sind für b = 1 negativ.'}]});

/* 2 */
T1.push({nr:2,title:'Definitionsmenge',items:[{id:'A2',type:'mc',gk:'AG 1.2*',
 q:'Gegeben sind sechs Terme über der Grundmenge ℝ.<br>Für einen dieser Terme ist die Menge D = ℝ\\{1} die größtmögliche Definitionsmenge.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie den zutreffenden Term an.',
 opts:[fr(1,'x + 1'),sqrt('x<sup>–1</sup>'),sqrt('x – 1'),fr(1,'x – 1'),'x – 1',fr(1,'x')],right:[3],
 hints:['Nur x = 1 darf verboten sein, sonst nichts.'],sol:fr(1,'x – 1'),
 expl:'Bei 1/(x – 1) wird der Nenner nur bei x = 1 null. 1/(x + 1) verbietet –1, 1/x verbietet 0, x – 1 verbietet nichts. Die Wurzeln verlangen zusätzlich x &gt; 0 bzw. x ≥ 1.'}]});

/* 3 */
T1.push({nr:3,title:'Gleichung mit Parameter',items:[{id:'A3',type:'lueck',gk:'AG 2.2*',
 q:'Gegeben ist die Gleichung a · x – 5 = 10 in x ∈ ℝ mit dem Parameter a ∈ ℝ.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Wenn {1} ist, dann hat die Gleichung {2}.',g1:['a &gt; 0','a = 0','a &lt; 0'],g2:['keine reelle Lösung','zwei reelle Lösungen','unendlich viele Lösungen'],ans:[1,0],
 hints:['a · x = 15. Was passiert, wenn a = 0 ist?'],sol:'① a = 0 &nbsp;&nbsp; ② keine reelle Lösung',
 expl:'Umgeformt: a · x = 15. Für a ≠ 0 gibt es genau eine Lösung x = 15/a. Für a = 0 steht 0 = 15 da, ein Widerspruch: keine Lösung. Zwei Lösungen kann eine lineare Gleichung nie haben.'}]});

/* 4 */
T1.push({nr:4,title:'Punkte auf einer Geraden',items:[{id:'A4',type:'input',gk:'AG 3.4*',
 q:'Die Gerade g in ℝ<sup>3</sup> verläuft durch die Punkte P = (–1 | 0 | 3) und Q = (3 | –1 | 2).<br>Der Punkt A ist ein von P und von Q verschiedener Punkt auf g.<br><br><b>Aufgabenstellung:</b><br>Geben Sie mögliche Koordinaten von A an.',
 fields:[IN('<span class="b6">A = (</span>','',70,'x'),IN('|','',70,'y'),IN('|','',70,'z',{suf:')'})],
 grade:a=>{const v=(a.v||[]).map(num);if(v.some(isNaN))return no('Bitte drei Koordinaten eintragen.');const d=[v[0]+1,v[1],v[2]-3];if(d.every(x=>Math.abs(x)<1e-9))return no('Das ist P selbst.');if(Math.abs(v[0]-3)<1e-9&&Math.abs(v[1]+1)<1e-9&&Math.abs(v[2]-2)<1e-9)return no('Das ist Q selbst.');
   const t=d[0]/4;if(Math.abs(d[1]+t)<1e-9&&Math.abs(d[2]+t)<1e-9)return ok('Richtig: A = P + '+String(Math.round(t*1000)/1000).replace('.',',').replace('-','–')+' · '+vec('PQ')+'.');return no('Dieser Punkt liegt nicht auf g. Rechnen Sie P + t · '+vec('PQ')+'.')},
 hints:[vec('PQ')+' = (4 | –1 | –1).','Zum Beispiel t = 2: A = P + 2 · '+vec('PQ')+'.'],sol:'z. B. A = (7 | –2 | 1); jeder Punkt P + t · '+vec('PQ')+' mit t ≠ 0 und t ≠ 1',
 expl:vec('PQ')+' = Q – P = (4 | –1 | –1). Jeder Punkt der Geraden ist P + t · '+vec('PQ')+'. t = 0 ergibt P, t = 1 ergibt Q, alles andere passt, etwa t = 2: (7 | –2 | 1) oder t = –1: (–5 | 1 | 4).'}]});

/* 5 */
function fig5(){const pl=P({W:320,H:260,x0:-3.6,x1:3.8,y0:-3.6,y1:2.6,l:14,r:12,t:10,b:14});return '<svg viewBox="0 0 320 260" style="max-width:320px;margin:10px auto" role="img" aria-label="Gerade g durch (–3|1) und (3|–3)">'+pl.axes([-3,-2,-1,1,2,3],[-3,-2,-1,1,2],'x','y',true)+'<path d="'+pl.path(x=>-1-2*x/3,-3.6,3.7)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><circle cx="'+pl.sx(-3)+'" cy="'+pl.sy(1)+'" r="4" fill="'+INK+'"/><circle cx="'+pl.sx(3)+'" cy="'+pl.sy(-3)+'" r="4" fill="'+INK+'"/>'+tx(pl.sx(1.2),pl.sy(-1.5),'g',{it:1,fs:13})+'</svg>'}
T1.push({nr:5,title:'Normalvektor einer Geraden',items:[{id:'A5',type:'input',gk:'AG 3.5*',
 q:'Die nachstehende Abbildung zeigt die Gerade g und zwei Punkte von g, die ganzzahlige Koordinaten haben.'+fig5()+'<b>Aufgabenstellung:</b><br>Geben Sie einen Normalvektor '+vec('n')+' der Geraden g an.',
 fields:[IN('<span class="b6">n = (</span>','',70,'erste Komponente'),IN('|','',70,'zweite Komponente',{suf:')'})],
 grade:a=>{const v=(a.v||[]).map(num);if(v.some(isNaN))return no('Bitte beide Komponenten eintragen.');if(v[0]===0&&v[1]===0)return no('Der Nullvektor zählt nicht.');if(Math.abs(3*v[0]-2*v[1])<1e-9)return ok('Richtig: ein Vielfaches von (2 | 3).');if(Math.abs(v[0]*2+v[1]*3)<1e-9)return no('Das ist ein Richtungsvektor von g. Gesucht ist ein Vektor, der normal darauf steht.');return no('Noch nicht. Lesen Sie zuerst einen Richtungsvektor ab.')},
 hints:['Von (–3 | 1) nach (3 | –3): Richtungsvektor (6 | –4), also (3 | –2).','Normal: Komponenten tauschen, ein Vorzeichen ändern.'],sol:vec('n')+' = '+cv(2,3)+' oder jedes Vielfache davon',
 expl:'Richtungsvektor: (3 | –3) – (–3 | 1) = (6 | –4), gekürzt (3 | –2). Ein Normalvektor dazu ist (2 | 3). Probe: 3 · 2 + (–2) · 3 = 0.'}]});

/* 6 */
function fig6(){return '<svg viewBox="0 0 300 190" style="max-width:300px;margin:10px auto" role="img" aria-label="Gang mit Ecke E und Strecke AB"><g fill="none" stroke="'+INK+'" stroke-width="1.6"><path d="M30 20 H260 V110 M30 20 V100 H180 V180 H260 V110"/></g><line x1="70" y1="20" x2="250" y2="150" stroke="'+INK+'" stroke-width="2"/><circle cx="70" cy="20" r="3" fill="'+INK+'"/><circle cx="180" cy="100" r="3" fill="'+INK+'"/><circle cx="250" cy="150" r="3" fill="'+INK+'"/><path d="M150 100 A30 30 0 0 1 156 82" stroke="'+INK+'" fill="none"/>'
 +tx(66,14,'A',{it:1,fs:12})+tx(186,96,'E',{it:1,fs:12})+tx(254,154,'B',{it:1,fs:12})+tx(140,93,'α',{it:1,fs:12})+tx(6,64,'3 m')+tx(205,190,'2 m')+'</svg>'}
T1.push({nr:6,title:'Gang',items:[{id:'A6',type:'input',gk:'AG 4.1*',
 q:'Die nachstehende (nicht maßstabgetreue) Abbildung zeigt einen Gang in einem Gebäude. Der Gang hat eine Breite von 3 m bzw. 2 m.<br>Die Strecke AB verläuft durch den Eckpunkt E.'+fig6()+'<b>Aufgabenstellung:</b><br>Stellen Sie unter Verwendung des Winkels α eine Formel zur Berechnung der Länge der Strecke AB auf.',
 fields:[IN('<span class="b6">AB =</span>','',300,'Formel für AB',{text:1,ph:'z. B. 3/sin(α) + …'})],
 grade:a=>{const f=expr((a.v||[])[0],['a'],{'α':'a','alpha':'a'});if(!f)return no('Die Formel kann ich nicht lesen. Beispiel: 3/sin(α) + 2/cos(α)');const T=[{a:0.4},{a:0.7},{a:1.1}];
   if(sameF(f,V=>3/Math.sin(V.a)+2/Math.cos(V.a),T))return ok('Richtig: AB = 3/sin(α) + 2/cos(α).');if(sameF(f,V=>3/Math.cos(V.a)+2/Math.sin(V.a),T))return no('Sinus und Cosinus vertauscht. Von α aus ist die Gangbreite 3 m die Gegenkathete.');if(sameF(f,V=>3*Math.sin(V.a)+2*Math.cos(V.a),T))return no('Die Strecke ist die Hypotenuse: 3 = AE · sin(α), also AE = 3/sin(α).');return no('Noch nicht. Teilen Sie AB bei E in zwei Stücke.')},
 hints:['AB = AE + EB. Jedes Stück ist Hypotenuse eines rechtwinkeligen Dreiecks.','Im oberen Dreieck liegt 3 m gegenüber von α, im unteren liegt 2 m an α an.'],sol:'AB = '+fr(3,'sin(α)')+' + '+fr(2,'cos(α)'),
 expl:'E teilt AB. Oben: 3 m liegt α gegenüber, AE = 3/sin(α). Unten: Der Winkel bei E zwischen EB und der Waagrechten ist wieder α, die Gangbreite 2 m liegt an ihm an, EB = 2/cos(α).'}]});

/* 7 */
const OPT7=[[[0,0],[11,0],[18,1.4],[31,4.0]],[[0,0],[11,0],[18,4.0]],[[0,0],[18,1.4],[31,5.3]],'step',[[0,0],[11,0],[18,1.4],[31,5.3]],'jump'];
function g7(o){const pl=P({W:220,H:150,x0:-1,x1:34,y0:-0.3,y1:6,l:36,r:8,t:8,b:20});let s='<svg viewBox="0 0 220 150" style="width:220px;max-width:100%" role="img" aria-label="Graph Lohnsteuer">';
 s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(33)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(5.9)+'" stroke="'+INK+'"/>';
 [11,18,31].forEach(x=>s+='<line x1="'+pl.sx(x)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(x)+'" y2="'+pl.sy(5.6)+'" stroke="'+GRID+'"/>'+tx(pl.sx(x),pl.sy(0)+11,fmt(x*1000).replace(/(\d)(\d{3})$/,'$1 $2'),{fs:7,a:'middle'}));
 [[1.4,'1 400'],[4,'4 000'],[5.3,'5 300']].forEach(q=>s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(q[0])+'" x2="'+pl.sx(32)+'" y2="'+pl.sy(q[0])+'" stroke="'+GRID+'"/>'+tx(pl.sx(0)-3,pl.sy(q[0])+3,q[1],{fs:7,a:'end'}));
 const L=pts=>'<path d="M'+pts.map(p=>pl.sx(p[0])+' '+pl.sy(p[1])).join(' L')+'" fill="none" stroke="'+INK+'" stroke-width="1.8"/>';
 if(o==='step')s+=L([[0,0],[11,0]])+L([[11,1.4],[18,1.4]])+L([[18,5.3],[31,5.3]]);else if(o==='jump')s+=L([[0,0],[11,0]])+L([[11,1.4],[18,4]])+L([[18,5.3],[31,5.3]]);else s+=L(o);
 return s+tx(pl.sx(0)+3,pl.sy(5.9)+6,'L in €',{fs:8})+tx(pl.sx(33),pl.sy(0)-4,'E in €',{fs:8,a:'end'})+'</svg>'}
T1.push({nr:7,title:'Lohnsteuer',items:[{id:'A7',type:'mc',gk:'FA 1.4*',grid:true,
 q:'Erwerbstätige Personen in Österreich müssen einen Teil ihres Jahreseinkommens E in Form einer Lohnsteuer L an den Staat zahlen (E, L in €).<br>Die nachstehende Tabelle gibt für das Jahr 2022 an, wie für jedes Jahreseinkommen E von € 0 bis € 31.000 die zugehörige Lohnsteuer L ermittelt wird.<table class="tbl"><tr><th>Jahreseinkommen E in €</th><th>Lohnsteuer L in €</th></tr><tr><td>E ≤ 11 000</td><td>0</td></tr><tr><td>11 000 &lt; E ≤ 18 000</td><td>20 % von (E – 11 000)</td></tr><tr><td>18 000 &lt; E ≤ 31 000</td><td>1 400 + [30 % von (E – 18 000)]</td></tr></table>In einer der nachstehenden Abbildungen wird jedem Jahreseinkommen E von € 0 bis € 31.000 die zugehörige Lohnsteuer L richtig zugeordnet.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die richtige Abbildung an.',
 opts:OPT7.map(g7),right:[4],
 hints:['Bis 11 000 € keine Steuer. Bei 18 000 €: 20 % von 7 000 = 1 400.','Bei 31 000 €: 1 400 + 30 % von 13 000.'],sol:'Der Graph durch (0 | 0), (11 000 | 0), (18 000 | 1 400) und (31 000 | 5 300)',
 expl:'Bis 11 000 € ist L = 0. Dann steigt L um 20 % des Mehrbetrags, bei 18 000 € sind es 1 400 €. Danach um 30 %: 1 400 + 0,3 · 13 000 = 5 300 €. Die Steuer springt nirgends, weil immer nur der Mehrbetrag zusätzlich besteuert wird.'}]});

/* 8 */
T1.push({nr:8,title:'Lineare Funktion',items:[{id:'A8',type:'input',gk:'FA 2.2*',
 q:'Von der linearen Funktion f sind folgende Eigenschaften bekannt:<br>• Die Funktion f hat an der Stelle –4 eine Nullstelle.<br>• Für alle x ∈ ℝ gilt: f(x + 2) = f(x) – 6<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Funktionsgleichung von f auf.',
 fields:[IN('<span class="b6">f(x) =</span>','',220,'Term für f(x)',{text:1,ph:'z. B. k·x + d'})],
 grade:a=>{const f=expr((a.v||[])[0],['x']);if(!f)return no('Den Term kann ich nicht lesen.');const T=[{x:0},{x:1},{x:-4}];if(sameF(f,V=>-3*V.x-12,T))return ok('Richtig: f(x) = –3 · x – 12.');if(sameF(f,V=>-6*V.x-24,T))return no('Die –6 gilt für 2 Schritte. Pro Schritt sind es –3.');if(sameF(f,V=>-3*V.x+12,T))return no('Die Steigung stimmt. Prüfen Sie f(–4) = 0.');return no('Noch nicht.')},
 hints:['2 Schritte nach rechts bringen –6, ein Schritt also –3.','f(–4) = 0: –3 · (–4) + d = 0.'],sol:'f(x) = –3 · x – 12',expl:'k = –6 : 2 = –3. Aus f(–4) = 12 + d = 0 folgt d = –12.'}]});

/* 9 */
const tb=(r)=>'<table class="tbl" style="margin:0"><tr><th>x</th><th>f(x)</th></tr>'+r.map(q=>'<tr><td>'+q[0]+'</td><td>'+q[1]+'</td></tr>').join('')+'</table>';
T1.push({nr:9,title:'Zuordnungen',items:[{id:'A9',type:'mc',gk:'FA 6.2*',grid:true,
 q:'Durch die unten stehenden Tabellen werden Zuordnungen beschrieben. Zwei dieser Tabellen beschreiben jeweils eine Zuordnung, die sich durch eine Funktion der Form f(x) = '+fr('a','x')+' darstellen lässt.<br>Dabei gilt: a, x ∈ ℝ\\{0}<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Tabellen an, die jeweils eine solche Zuordnung beschreiben.',
 opts:[tb([['–2','30'],['–4','15']]),tb([['–2','–20'],['–4','–30']]),tb([['–2','–10'],['–4','–30']]),tb([['–2','18'],['–4','–9']]),tb([['–2','–24'],['–4','–12']])],right:[0,4],
 hints:['Bei f(x) = a/x ist x · f(x) = a immer gleich.'],sol:'Erste und fünfte Tabelle',
 expl:'x · f(x): (–2) · 30 = –60 = (–4) · 15. (–2) · (–24) = 48 = (–4) · (–12). Bei den anderen Tabellen ändert sich das Produkt, z. B. 40 und 120.'}]});

/* 10 */
T1.push({nr:10,title:'Argument einer quadratischen Funktion',items:[{id:'A10',type:'input',gk:'FA 4.3',
 q:'Gegeben ist die quadratische Funktion f mit f(x) = '+fr(2,3)+' · x<sup>2</sup> + b · x + c mit b, c ∈ ℝ.<br>In der nachstehenden Tabelle sind Wertepaare von f angegeben, wobei r &gt; 0 ist.<table class="tbl"><tr><th>x</th><td>–1</td><td>0</td><td>r</td></tr><tr><th>f(x)</th><td>5</td><td>1</td><td>1</td></tr></table><b>Aufgabenstellung:</b><br>Ermitteln Sie r.',
 fields:[IN('<span class="b6">r =</span>','',100,'r')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-5)<1e-9)return ok('Richtig: r = 5.');if(v===0)return no('r = 0 ist ausgeschlossen (r > 0).');return no('Noch nicht. Bestimmen Sie zuerst c und b.')},
 hints:['f(0) = c = 1.','f(–1) = 2/3 – b + 1 = 5 liefert b.'],sol:'r = 5',
 expl:'c = f(0) = 1. f(–1) = 2/3 – b + 1 = 5 ergibt b = –10/3. f(r) = 1 heißt 2/3 · r<sup>2</sup> – 10/3 · r = 0, also r · (2r – 10)/3 = 0. Wegen r > 0 ist r = 5. Schneller über die Symmetrie: f(0) = f(r), also liegt der Scheitel bei r/2.'}]});

/* 11 */
function fig11(){const pl=P({W:300,H:220,x0:-0.6,x1:4.6,y0:-0.3,y1:4.2,l:16,r:10,t:10,b:18});return '<svg viewBox="0 0 300 220" style="max-width:300px;margin:10px auto" role="img" aria-label="Graph einer Exponentialfunktion durch P">'+'<line x1="'+pl.sx(-0.5)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(4.5)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-0.2)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(4.1)+'" stroke="'+INK+'"/><path d="'+pl.path(x=>0.7*Math.pow(1.6,x),-0.5,4.3)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0.7*4.096)+'" x2="'+pl.sx(3)+'" y2="'+pl.sy(0.7*4.096)+'" stroke="'+INK+'" stroke-dasharray="4 4"/><line x1="'+pl.sx(3)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(3)+'" y2="'+pl.sy(0.7*4.096)+'" stroke="'+INK+'" stroke-dasharray="4 4"/><circle cx="'+pl.sx(3)+'" cy="'+pl.sy(0.7*4.096)+'" r="3.5" fill="'+INK+'"/>'+tx(pl.sx(3)-12,pl.sy(2.87)-6,'P',{it:1,fs:12})+tx(pl.sx(0)-4,pl.sy(2.87)+4,'c',{it:1,a:'end',fs:12})+tx(pl.sx(3),pl.sy(0)+13,'3',{a:'middle'})+tx(pl.sx(4),pl.sy(3.3),'f',{it:1,fs:12})+'</svg>'}
T1.push({nr:11,title:'Exponentialfunktion',items:[{id:'A11',type:'input',gk:'FA 5.1*',
 q:'In der nachstehenden Abbildung ist der Graph einer Exponentialfunktion f mit f(x) = a · b<sup>x</sup> mit a, b ∈ ℝ<sup>+</sup> dargestellt. Der Punkt P = (3 | c) mit c ∈ ℝ<sup>+</sup> liegt auf dem Graphen von f.'+fig11()+'<b>Aufgabenstellung:</b><br>Vervollständigen Sie unter Verwendung von a und c die nachstehende Gleichung der Funktion f.<div class="formula">f(x) = a · ( ▢ )<sup>x</sup></div>',
 fields:[IN('<span class="b6">Basis b =</span>','',220,'Basis',{text:1,ph:'z. B. (c/a)^(1/3)'})],
 grade:a=>{const f=expr((a.v||[])[0],['a','c']);if(!f)return no('Den Term kann ich nicht lesen. Beispiel: (c/a)^(1/3)');const T=[{a:2,c:16},{a:0.5,c:3},{a:3,c:5}];if(sameF(f,V=>Math.cbrt(V.c/V.a),T))return ok('Richtig: b = ∛(c/a).');if(sameF(f,V=>V.c/V.a,T))return no('c/a ist b³. Ziehen Sie noch die dritte Wurzel.');if(sameF(f,V=>Math.cbrt(V.c),T))return no('Der Faktor a fehlt: a · b³ = c.');return no('Noch nicht.')},
 hints:['f(3) = a · b<sup>3</sup> = c.'],sol:'f(x) = a · ('+sqrt('<sup>3</sup>c/a')+')<sup>x</sup> = a · (c/a)<sup>x/3</sup>',
 expl:'P liegt auf dem Graphen: a · b<sup>3</sup> = c. Also b<sup>3</sup> = c/a und b = ∛(c/a).'}]});

/* 12 */
const SIN=[[1,1,1.6,1],[1.6,2,1,1],[1.6,1,1,2],[1,1,1.6,2]];
function sp(p){const pl=P({W:240,H:120,x0:0,x1:6.6,y0:-1.9,y1:1.9,l:8,r:6,t:6,b:6});const f=x=>p[0]*Math.sin(p[1]*x),g=x=>p[2]*Math.sin(p[3]*x);return '<svg viewBox="0 0 240 120" style="width:240px;max-width:100%" role="img" aria-label="Graphen von f und g"><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(6.5)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-1.8)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(1.8)+'" stroke="'+INK+'"/><path d="'+pl.path(f,0,6.4,200)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(g,0,6.4,200)+'" fill="none" stroke="'+INK+'" stroke-width="1.6" stroke-dasharray="5 4"/>'+tx(pl.sx(0.5),pl.sy(p[0]*Math.sin(p[1]*0.5))-4,'f',{it:1})+tx(pl.sx(1.3),pl.sy(p[2]*Math.sin(p[3]*1.3))+(p[2]*Math.sin(p[3]*1.3)>0?-4:12),'g',{it:1})+'</svg>'}
T1.push({nr:12,title:'Allgemeine Sinusfunktionen',items:[{id:'A12',type:'zuord',gk:'FA 6.3*',pm:'[0 / ½ / 1 P.]',
 q:'Für zwei Sinusfunktionen f und g gilt:<br>f(x) = a · sin(b · x) mit a, b ∈ ℝ<sup>+</sup><br>g(x) = c · sin(d · x) mit c, d ∈ ℝ<sup>+</sup><br><br>In den unten stehenden Abbildungen sind Graphen von f (durchgezogen) und g (strichliert) für bestimmte Werte von a, b, c und d dargestellt.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Graphenpaaren jeweils die zutreffenden Bedingungen aus A bis F zu.',
 rows:[[sp(SIN[0]),'B'],[sp(SIN[1]),'E'],[sp(SIN[2]),'A'],[sp(SIN[3]),'C']],
 opts:[['A','a &gt; c, b &lt; d'],['B','a &lt; c, b = d'],['C','a &lt; c, b &lt; d'],['D','a = c, b &gt; d'],['E','a &gt; c, b &gt; d'],['F','a &lt; c, b &gt; d']],
 hints:['a und c: Höhe der Ausschläge.','b und d: Je größer, desto mehr Schwingungen im gleichen Bereich.'],sol:'1 → B &nbsp; 2 → E &nbsp; 3 → A &nbsp; 4 → C',
 expl:'Die Amplitude zeigt, wer höher ausschlägt. Die Frequenz erkennt man an den Nullstellen: Mehr Nullstellen im gleichen Bereich bedeuten einen größeren Faktor vor x. Im ersten Bild haben beide dieselben Nullstellen, also b = d.'}]});

/* 13 */
T1.push({nr:13,title:'Regeln des Differenzierens',items:[{id:'A13',type:'mc',gk:'AN 2.1*',
 q:'Gegeben ist die Potenzfunktion f mit f(x) = a · x<sup>b</sup> mit a, b ∈ ℕ und a &gt; 1 sowie b &gt; 1.<br>Für f′ gilt: f′(x) = c · x<sup>d</sup> mit c, d ∈ ℕ<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die auf jeden Fall zutreffende Gleichung an.',
 opts:['b = c','a · b = c','a · (b – 1) = c','c – 1 = d','d – 1 = b','d – 1 = c'],right:[1],
 hints:['f′(x) = a · b · x<sup>b – 1</sup>.'],sol:'a · b = c',expl:'f′(x) = a · b · x<sup>b – 1</sup>. Also c = a · b und d = b – 1, das heißt d + 1 = b. Keine der anderen Gleichungen gilt in jedem Fall.'}]});

/* 14 */
function at(k){const pl=P({W:150,H:100,x0:-0.3,x1:5,y0:-2.2,y1:2.4,l:10,r:6,t:6,b:6});const F=[t=>0.4*t,t=>2-0.4*t,t=>-2+0.4*t,t=>-1.4][k];return '<svg viewBox="0 0 150 100" style="width:150px" role="img" aria-label="Graph einer Beschleunigung"><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(4.9)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-2.1)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(2.3)+'" stroke="'+INK+'"/><path d="'+pl.path(F,0,4.6)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(0)+3,pl.sy(2.3)+8,'a(t)',{fs:8})+tx(pl.sx(4.9),pl.sy(0)-3,'t',{fs:8,a:'end',it:1})+'</svg>'}
function vt(k){const pl=P({W:150,H:90,x0:-0.3,x1:5,y0:-0.3,y1:3,l:10,r:6,t:6,b:6});const F=[t=>2.6*(1-Math.exp(-0.7*t)),t=>2,t=>2.4*Math.exp(-0.6*t),t=>0.1*t*t,t=>0.5*t,t=>2.4-0.5*t][k];return '<svg viewBox="0 0 150 90" style="width:150px" role="img" aria-label="Graph einer Geschwindigkeit"><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(4.9)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-0.2)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(2.9)+'" stroke="'+INK+'"/><path d="'+pl.path(F,0,4.6)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(0)+3,pl.sy(2.9)+8,'v(t)',{fs:8})+'</svg>'}
T1.push({nr:14,title:'Geschwindigkeit und Beschleunigung',items:[{id:'A14',type:'zuord',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'In den unten stehenden Abbildungen sind vier Graphen von Beschleunigungsfunktionen und sechs Graphen von Geschwindigkeitsfunktionen in Abhängigkeit von der Zeit t dargestellt (jeweils im gleichen Zeitraum).<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Graphen von Beschleunigungsfunktionen jeweils den zugehörigen Graphen der Geschwindigkeitsfunktion aus A bis F zu.',
 rows:[[at(0),'D'],[at(1),'A'],[at(2),'C'],[at(3),'F']],opts:['A','B','C','D','E','F'].map((L,i)=>[L,vt(i)]),
 hints:['a ist die Steigung von v. Positives a: v steigt. Negatives a: v fällt.','Wird a größer, wird v immer steiler.'],sol:'1 → D &nbsp; 2 → A &nbsp; 3 → C &nbsp; 4 → F',
 expl:'a ist die Ableitung von v. a steigt von 0 an: v wird immer steiler (D). a fällt auf 0: v steigt immer flacher (A). a negativ und gegen 0: v fällt immer flacher (C). a konstant negativ: v fällt gleichmäßig (F).'}]});

/* 15 */
function fig15(st,showF){const ox=30,oy=10,U=24,Xp=x=>ox+(x+5)*U,Yp=y=>oy+(5-y)*U;let s='<svg viewBox="0 0 300 270" style="max-width:300px;margin:10px auto;touch-action:none" role="img" aria-label="Koordinatensystem von –5 bis 5">';
 for(let i=-5;i<=5;i++){s+='<line x1="'+Xp(i)+'" y1="'+Yp(-5)+'" x2="'+Xp(i)+'" y2="'+Yp(5)+'" stroke="'+GRID+'"/><line x1="'+Xp(-5)+'" y1="'+Yp(i)+'" x2="'+Xp(5)+'" y2="'+Yp(i)+'" stroke="'+GRID+'"/>';if(i)s+=tx(Xp(i),Yp(0)+11,String(i).replace('-','–'),{fs:8,a:'middle'})+tx(Xp(0)-3,Yp(i)+3,String(i).replace('-','–'),{fs:8,a:'end'})}
 s+='<line x1="'+Xp(-5)+'" y1="'+Yp(0)+'" x2="'+Xp(5)+'" y2="'+Yp(0)+'" stroke="'+INK+'" stroke-width="1.4"/><line x1="'+Xp(0)+'" y1="'+Yp(-5)+'" x2="'+Xp(0)+'" y2="'+Yp(5)+'" stroke="'+INK+'" stroke-width="1.4"/>';
 if(showF){let d='';for(let i=0;i<=80;i++){const x=-0.8+3.6*i/80,y=2+0.5*(x-1)**3;if(y<-5.2||y>5.2)continue;d+=(d?'L':'M')+Xp(x).toFixed(1)+' '+Yp(y).toFixed(1)}s+='<path d="'+d+'" fill="none" stroke="'+OKC+'" stroke-width="2.6"/>'}
 if(st&&st.length>1)s+='<path id="old" d="M'+st.map(p=>Xp(p[0]).toFixed(1)+' '+Yp(p[1]).toFixed(1)).join(' L')+'" fill="none" stroke="'+PEN+'" stroke-width="3" stroke-linecap="round"/>';
 return {s:s+'</svg>',Xp,Yp,toG:p=>[(p[0]-ox)/U-5,5-(p[1]-oy)/U],sx:10,sy:10}}
T1.push({nr:15,title:'Polynomfunktion dritten Grades',items:[{id:'A15',gk:'AN 3.3*',
 q:'Gegeben ist eine Polynomfunktion 3. Grades f, für die gilt:<br>• f(1) = 2<br>• f′(1) = 0<br>• f″(1) = 0<br><br><b>Aufgabenstellung:</b><br>Skizzieren Sie im nachstehenden Koordinatensystem den Funktionsgraphen einer solchen Polynomfunktion 3. Grades. <span style="opacity:.7">(In einem Zug zeichnen.)</span>',
 widget(el,a,ch,lock){sketch(el,a,ch,lock,st=>fig15(st))},
 grade:a=>{const st=a.st;if(!st||st.length<6)return no('Noch keine Skizze.');const near=st.filter(p=>Math.hypot(p[0]-1,p[1]-2)<0.6);if(!near.length)return no('Der Graph muss durch (1 | 2) gehen.');
   const xs=st.map(p=>p[0]);if(Math.min(...xs)>0||Math.max(...xs)<2)return no('Zeichnen Sie links und rechts von x = 1 weiter, damit die Form zu sehen ist.');
   const at=x=>{let b=null,bd=9;st.forEach(p=>{const d=Math.abs(p[0]-x);if(d<bd){bd=d;b=p}});return bd<0.4?b[1]:NaN};const L=at(0),R=at(2),L2=at(-0.5),R2=at(2.5);if([L,R].some(isNaN))return no('Die Skizze hat Lücken.');
   const mono=(L<2&&R>2)||(L>2&&R<2);if(!mono)return no('Bei (1 | 2) soll ein Sattelpunkt sein: Der Graph geht durch, ohne umzukehren. Links und rechts muss er auf verschiedenen Seiten von 2 liegen.');
   const flat=Math.abs(L-2)<1.6&&Math.abs(R-2)<1.6;if(!flat)return no('Bei x = 1 soll der Graph waagrecht verlaufen. Er ist dort zu steil.');return ok('Richtig: Sattelpunkt bei (1 | 2), Form einer Polynomfunktion 3. Grades.')},
 hints:['f′(1) = 0: waagrechte Tangente. f″(1) = 0: Wendestelle.','Beides zusammen ist ein Sattelpunkt.'],sol:'Ein Graph wie f(x) = 0,5 · (x – 1)<sup>3</sup> + 2 oder an der waagrechten Achse gespiegelt: Sattelpunkt bei (1 | 2).',
 solFig(d){d.innerHTML=fig15(null,true).s},
 expl:'f(1) = 2 legt den Punkt fest. f′(1) = 0 heißt waagrechte Tangente, f″(1) = 0 heißt Wendestelle. Beides zusammen ergibt einen Sattelpunkt: Der Graph wird bei (1 | 2) kurz waagrecht und läuft dann in derselben Richtung weiter.'}]});

/* 16 */
const I='∫<sub>0</sub><sup>2</sup> f(x) dx';
T1.push({nr:16,title:'Abschätzung eines bestimmten Integrals',items:[{id:'A16',type:'lueck',gk:'AN 4.3*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben ist die stetige Funktion f: [0; 2] → ℝ<sup>+</sup>.<br>Die Funktion f ist im Intervall [0; 1] streng monoton steigend und im Intervall [1; 2] streng monoton fallend.<br>Das bestimmte Integral '+I+' wird mithilfe der Funktionswerte f(0), f(1) und f(2) abgeschätzt.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Es gilt in jedem Fall {1} und {2}.',g1:[I+' ≥ 1 · f(0) + 1 · f(1)',I+' ≥ 1 · f(1) + 1 · f(2)',I+' ≥ 1 · f(0) + 1 · f(2)'],g2:[I+' ≤ 2 · f(0)',I+' ≤ 2 · f(1)',I+' ≤ 2 · f(2)'],ans:[2,1],
 hints:['f(1) ist der größte Funktionswert.','Auf [0; 1] liegt f über f(0), auf [1; 2] über f(2).'],sol:'① '+I+' ≥ 1 · f(0) + 1 · f(2) &nbsp; ② '+I+' ≤ 2 · f(1)',
 expl:'Auf [0; 1] ist f(0) der kleinste Wert, auf [1; 2] ist es f(2). Zwei Rechtecke der Breite 1 mit diesen Höhen liegen unter dem Graphen: Untersumme f(0) + f(2). Der größte Wert überhaupt ist f(1), ein Rechteck der Breite 2 mit Höhe f(1) liegt darüber.'}]});

/* 17 */
T1.push({nr:17,title:'Bestimmtes Integral',items:[{id:'A17',type:'mc',gk:'AN 4.2*',
 q:'Gegeben sind eine Polynomfunktion f und eine Stammfunktion F von f.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die auf jeden Fall zutreffende Gleichung an.',
 opts:['∫<sub>a</sub><sup>b</sup> (f(x) + x) dx = F(b) + b – (F(a) + a)','∫<sub>a</sub><sup>b</sup> f(b · x) dx = F(b · b) – F(b · a)','∫<sub>a</sub><sup>b</sup> (f(x) + b – a) dx = F(b) – F(a) + '+fr('b<sup>2</sup>',2)+' – '+fr('a<sup>2</sup>',2),'∫<sub>a</sub><sup>b</sup> b · f(x) dx = b · F(b) – b · F(a)','∫<sub>a</sub><sup>b</sup> x · f(x) dx = b · F(b) – a · F(a)','∫<sub>a</sub><sup>b</sup> '+fr(1,'f(x)')+' dx = '+fr(1,'F(b)')+' – '+fr(1,'F(a)')],right:[3],
 hints:['Ein konstanter Faktor darf vor das Integral.'],sol:'∫<sub>a</sub><sup>b</sup> b · f(x) dx = b · F(b) – b · F(a)',
 expl:'b ist eine Konstante und darf vor das Integral: b · (F(b) – F(a)). Bei f(x) + x müsste die Stammfunktion x<sup>2</sup>/2 enthalten, nicht x. Bei f(b · x) fehlt der Faktor 1/b. Produkte und Kehrwerte darf man nicht einzeln integrieren.'}]});

/* 18 */
T1.push({nr:18,title:'Beschleunigungsphase',items:[{id:'A18',type:'input',gk:'AN 4.3',
 q:'Ein fahrendes Auto hat zum Zeitpunkt t = 0 eine Geschwindigkeit von 15 m/s.<br>Für die Beschleunigung a des Autos zum Zeitpunkt t gilt: a(t) = –0,1 · t<sup>2</sup> + t (t in s, a(t) in m/s<sup>2</sup>)<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Geschwindigkeit des Autos (in m/s) zum Zeitpunkt t = 5 s.',
 fields:[IN('<span class="b6">v(5) =</span>','m/s',110,'Geschwindigkeit')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-23.333)<0.02)return ok('Richtig: v(5) ≈ 23,3 m/s.');if(Math.abs(v-8.333)<0.02)return no('Da fehlen die 15 m/s vom Anfang.');if(Math.abs(v-2.5)<0.02)return no('Das ist a(5). Gesucht ist die Geschwindigkeit.');return no('Noch nicht.')},
 hints:['Die Geschwindigkeit ist eine Stammfunktion von a.','v(5) = 15 + ∫<sub>0</sub><sup>5</sup> a(t) dt'],sol:'v(5) ≈ 23,3 m/s',
 expl:'v(t) = –0,1 · t<sup>3</sup>/3 + t<sup>2</sup>/2 + 15, weil v(0) = 15. v(5) = –4,17 + 12,5 + 15 ≈ 23,3 m/s.'}]});

/* 19 */
function fig19(){const X=v=>40+v*2.4;let s='<svg viewBox="0 0 360 120" style="max-width:360px;margin:10px auto" role="img" aria-label="Zwei Prozentstreifen der Geschwisteranzahl">';const R=[['Gruppe A',[30,60]],['Gruppe B',[20,70]]];
 R.forEach((r,i)=>{const y=14+i*38,b=[0].concat(r[1],[100]);['#D7DAE0','#9AA0AA','#5A606A'].forEach((c,k)=>{s+='<rect x="'+X(b[k])+'" y="'+y+'" width="'+(X(b[k+1])-X(b[k]))+'" height="26" fill="'+c+'" stroke="'+INK+'" stroke-width=".8"/>'+tx((X(b[k])+X(b[k+1]))/2,y+17,String(k),{a:'middle',c:k===2?'#fff':INK})});s+=tx(X(100)+6,y+17,r[0])});
 for(let p=0;p<=100;p+=10)s+='<line x1="'+X(p)+'" y1="10" x2="'+X(p)+'" y2="94" stroke="rgba(31,42,68,.35)" stroke-width=".6"/>';s+=tx(X(0),108,'0 %',{a:'middle'})+tx(X(50),108,'50 %',{a:'middle'})+tx(X(100),108,'100 %',{a:'middle'});return s+'</svg>'}
T1.push({nr:19,title:'Geschwister',items:[{id:'A19',type:'lueck',gk:'WS 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'Eine bestimmte Anzahl von Personen wird in die Gruppen A und B eingeteilt.<br>Jede Person in diesen zwei Gruppen hat jeweils 0, 1 oder 2 Geschwister.<br>Die Anzahl der Geschwister ist nachstehend in Form von zwei Prozentstreifen dargestellt (die markierten Grenzen entsprechen ganzzahligen Prozentwerten).'+fig19()+'<b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Der Modus der Anzahl der Geschwister in der Gruppe A ist {1} jener in der Gruppe B; das arithmetische Mittel der Anzahl der Geschwister in der Gruppe A ist {2} jenes in der Gruppe B.',g1:['größer als','kleiner als','gleich groß wie'],g2:['größer als','kleiner als','gleich groß wie'],ans:[0,2],
 hints:['Modus: der breiteste Abschnitt.','Mittel: 0 · Anteil + 1 · Anteil + 2 · Anteil.'],sol:'① größer als &nbsp;&nbsp; ② gleich groß wie',
 expl:'A: 30 %, 30 %, 40 %, Modus 2. B: 20 %, 50 %, 30 %, Modus 1. Mittel A: 0,3 + 2 · 0,4 = 1,1. Mittel B: 0,5 + 2 · 0,3 = 1,1. Gleich groß.'}]});

/* 20 */
const H20=[[15,25,0.03],[25,30,0.08],[30,35,0.06]];
function fig20(hs,show){const X=v=>40+(v-14)*12.5,Y=v=>200-v/0.09*180;let s='<svg viewBox="0 0 330 230" style="max-width:360px;margin:10px auto;touch-action:none" role="img" aria-label="Histogramm Tageshöchsttemperaturen">';
 for(let k=0;k<=9;k++){const v=k*0.01;s+='<line x1="'+X(14)+'" y1="'+Y(v)+'" x2="'+X(35)+'" y2="'+Y(v)+'" stroke="'+GRID+'"/>'+tx(X(14)-4,Y(v)+3,String(Math.round(v*100)/100).replace('.',','),{fs:8,a:'end'})}
 for(let t=15;t<=35;t++)s+='<line x1="'+X(t)+'" y1="'+Y(0)+'" x2="'+X(t)+'" y2="'+Y(0.09)+'" stroke="'+GRID+'"/>'+(t%5?'':tx(X(t),Y(0)+12,t,{fs:8,a:'middle'}));
 s+='<line x1="'+X(14)+'" y1="'+Y(0)+'" x2="'+X(35.5)+'" y2="'+Y(0)+'" stroke="'+INK+'"/><line x1="'+X(14)+'" y1="'+Y(0)+'" x2="'+X(14)+'" y2="'+Y(0.092)+'" stroke="'+INK+'"/>'+tx(X(35.5),Y(0)+24,'T in °C',{fs:9,a:'end'});
 H20.forEach((c,i)=>{const h=show?c[2]:(hs||[])[i];if(h)s+='<rect x="'+X(c[0])+'" y="'+Y(h)+'" width="'+(X(c[1])-X(c[0]))+'" height="'+(Y(0)-Y(h))+'" fill="'+(show?'rgba(46,139,87,.25)':'rgba(31,79,191,.2)')+'" stroke="'+(show?OKC:PEN)+'" stroke-width="2"/>'});
 return {s:s+'</svg>',X,Y}}
T1.push({nr:20,title:'Tageshöchsttemperaturen',items:[{id:'A20',gk:'WS 1.2*',
 q:'An einem bestimmten Ort wurde an 30 aufeinanderfolgenden Tagen jeweils die Tageshöchsttemperatur gemessen. In der nachstehenden Tabelle sind die Ergebnisse dieser Messungen zusammengefasst.<table class="tbl"><tr><th>Tageshöchsttemperatur T in °C</th><th>Anzahl der Tage</th></tr><tr><td>15 ≤ T &lt; 25</td><td>9</td></tr><tr><td>25 ≤ T &lt; 30</td><td>12</td></tr><tr><td>30 ≤ T &lt; 35</td><td>9</td></tr></table>Der Flächeninhalt eines Rechtecks im unten stehenden Histogramm entspricht der relativen Häufigkeit der Tageshöchsttemperaturen in der jeweiligen Klasse.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie im nachstehenden Histogramm die fehlenden Rechtecke so, dass die Daten der obigen Tabelle richtig dargestellt sind. <span style="opacity:.7">(Tippen Sie über einer Klasse auf die gewünschte Höhe.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const f=fig20(a.h);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Rechtecke löschen</button></div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='pointer';svg.onpointerdown=e=>{const p=svgPt(svg,e),t=14+(p[0]-40)/12.5,v=Math.round((200-p[1])/180*0.09/0.005)*0.005;const i=H20.findIndex(c=>t>=c[0]&&t<c[1]);if(i<0||v<=0)return;a.h=(a.h||[0,0,0]).slice();a.h[i]=+v.toFixed(3);ch();draw()}}
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.h=null;ch();draw()}};draw()},
 grade:a=>{const h=a.h||[];if(!h.some(Boolean))return no('Noch keine Rechtecke.');const okk=H20.map((c,i)=>Math.abs((h[i]||0)-c[2])<=0.0026);if(okk.every(Boolean))return ok('Richtig: Höhen 0,03, 0,08 und 0,06.');
   if(Math.abs((h[0]||0)-0.3)<0.01||Math.abs((h[1]||0)-0.4)<0.01)return no('Das wären die relativen Häufigkeiten selbst. Die Fläche soll sie ergeben: Höhe = relative Häufigkeit : Klassenbreite.');return no(okk.filter(Boolean).length+' von 3 Rechtecken stimmen. Höhe = relative Häufigkeit : Klassenbreite.')},
 hints:['Relative Häufigkeiten: 9/30, 12/30, 9/30.','Höhe = relative Häufigkeit : Klassenbreite. Die erste Klasse ist 10 °C breit.'],sol:'Höhen: 0,03 über [15; 25), 0,08 über [25; 30), 0,06 über [30; 35)',
 solFig(d){d.innerHTML=fig20(null,true).s},
 expl:'Relative Häufigkeiten 0,3, 0,4 und 0,3. Die Klassen sind 10, 5 und 5 °C breit. Höhen: 0,3 : 10 = 0,03; 0,4 : 5 = 0,08; 0,3 : 5 = 0,06.'}]});

/* 21 */
T1.push({nr:21,title:'Arithmetisches Mittel',items:[{id:'A21',type:'input',gk:'WS 1.4*',
 q:'Gegeben ist eine Datenliste x<sub>1</sub>, x<sub>2</sub>, …, x<sub>6</sub> mit dem arithmetischen Mittel a.<br>Diese Datenliste wird um 4 Werte erweitert, sodass eine neue Datenliste x<sub>1</sub>, …, x<sub>10</sub> mit dem arithmetischen Mittel b entsteht.<br><br><b>Aufgabenstellung:</b><br>Geben Sie mithilfe von a und b eine in jedem Fall gültige Formel zur Berechnung der nachstehenden Summe an.',
 fields:[IN('<span class="b6">x<sub>7</sub> + x<sub>8</sub> + x<sub>9</sub> + x<sub>10</sub> =</span>','',200,'Formel',{text:1,ph:'z. B. 10·b – …'})],
 grade:a=>{const f=expr((a.v||[])[0],['a','b']);if(!f)return no('Die Formel kann ich nicht lesen.');const T=[{a:3,b:5},{a:7,b:2},{a:1.5,b:4}];if(sameF(f,V=>10*V.b-6*V.a,T))return ok('Richtig: 10 · b – 6 · a.');if(sameF(f,V=>4*(V.b-V.a),T)||sameF(f,V=>V.b-V.a,T))return no('Mittelwerte darf man nicht einfach abziehen. Rechnen Sie mit den Summen.');return no('Noch nicht.')},
 hints:['Summe = Mittel · Anzahl.'],sol:'x<sub>7</sub> + x<sub>8</sub> + x<sub>9</sub> + x<sub>10</sub> = 10 · b – 6 · a',expl:'Alle zehn Werte haben die Summe 10 · b, die ersten sechs die Summe 6 · a. Die Differenz ist die Summe der vier neuen Werte.'}]});

/* 22 */
T1.push({nr:22,title:'Würfel',items:[{id:'A22',type:'input',gk:'WS 2.2*',
 q:'Stefanie stellt einen 6-seitigen Würfel aus Holz her, dessen Seitenflächen mit den Augenzahlen 1, 2, 3, 4, 5 und 6 beschriftet sind. Nach der Fertigstellung möchte sie überprüfen, ob der Würfel fair sein kann.<br>Sie würfelt 300-mal und erhält dabei n-mal die Augenzahl 6. Anhand dieser Daten ermittelt sie einen Schätzwert p für die Wahrscheinlichkeit, dass man nach einem Wurf mit diesem Würfel die Augenzahl 6 erhält.<br>Sie ist mit ihrem Würfel zufrieden, wenn für den Schätzwert gilt: 0,12 ≤ p ≤ 0,2<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie den kleinstmöglichen und den größtmöglichen Wert von n, sodass 0,12 ≤ p ≤ 0,2 gilt.',
 fields:[IN('kleinstmöglicher Wert von n:','',80,'kleinstes n'),IN('größtmöglicher Wert von n:','',80,'größtes n')],
 grade:a=>{const v=(a.v||[]).map(num);if(v.some(isNaN))return no('Bitte beide Werte eintragen.');if(v[0]===36&&v[1]===60)return ok('Richtig: 36 und 60.');return no('Noch nicht. Der Schätzwert ist p = n/300.')},
 hints:['p = n/300.'],sol:'kleinstmöglich 36, größtmöglich 60',expl:'0,12 ≤ n/300 ≤ 0,2 ergibt 36 ≤ n ≤ 60.'}]});

/* 23 */
T1.push({nr:23,title:'Wahrscheinlichkeitsverteilung einer Zufallsvariablen',items:[{id:'A23',type:'input',gk:'WS 3.1*',
 q:'In der nachstehenden Tabelle ist die Wahrscheinlichkeitsverteilung einer Zufallsvariablen X angegeben, die nur 0, 1, 2, 3 oder 4 als Wert annehmen kann.<table class="tbl"><tr><th>k</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>P(X = k)</th><td>'+fr(1,16)+'</td><td>'+fr(4,16)+'</td><td>?</td><td>'+fr(4,16)+'</td><td>'+fr(1,16)+'</td></tr></table><b>Aufgabenstellung:</b><br>Tragen Sie in der obigen Tabelle den fehlenden Wert ein.',
 fields:[IN('<span class="b6">P(X = 2) =</span>','',110,'fehlender Wert',{ph:'z. B. 6/16'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/\s/g,'');const m=s.match(/^(\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)$/);const v=m?num(m[1])/num(m[2]):num(s);if(isNaN(v))return no('Noch kein Wert eingetragen.');if(Math.abs(v-0.375)<1e-6)return ok('Richtig: 6/16.');return no('Noch nicht. Alle Wahrscheinlichkeiten zusammen ergeben 1.')},
 hints:['Summe aller Wahrscheinlichkeiten: 1 = 16/16.'],sol:'P(X = 2) = '+fr(6,16),expl:'1 – (1 + 4 + 4 + 1)/16 = 6/16. Das ist die Binomialverteilung mit n = 4 und p = 0,5.'}]});

/* 24 */
T1.push({nr:24,title:'Versuchsreihe',items:[{id:'A24',type:'input',gk:'WS 3.2',
 q:'In einer Versuchsreihe wird ein bestimmter Versuch 20-mal durchgeführt. Jeder einzelne Versuch führt dabei, unabhängig von allen anderen Versuchen, mit der gleichen Wahrscheinlichkeit p zum Erfolg.<br>Gesucht ist ein Ausdruck, mit dem die Wahrscheinlichkeit, dass genau ein Versuch in einer solchen Versuchsreihe zum Erfolg führt, berechnet werden kann.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie unter Verwendung von p einen Ausdruck auf, mit dem diese Wahrscheinlichkeit berechnet werden kann.',
 fields:[IN('<span class="b6">P =</span>','',240,'Ausdruck',{text:1,ph:'z. B. 20·p·(1 – p)^19'})],
 grade:a=>{const f=expr((a.v||[])[0],['p']);if(!f)return no('Den Ausdruck kann ich nicht lesen.');const T=[{p:0.1},{p:0.3},{p:0.55}];if(sameF(f,V=>20*V.p*Math.pow(1-V.p,19),T))return ok('Richtig: 20 · p · (1 – p)<sup>19</sup>.');if(sameF(f,V=>V.p*Math.pow(1-V.p,19),T))return no('Das ist eine einzelne Reihenfolge. Der Erfolg kann bei jedem der 20 Versuche kommen.');return no('Noch nicht.')},
 hints:['Ein Erfolg, 19 Misserfolge.','Der Erfolg kann bei jedem der 20 Versuche liegen.'],sol:'20 · p · (1 – p)<sup>19</sup>',expl:'Eine bestimmte Reihenfolge hat die Wahrscheinlichkeit p · (1 – p)<sup>19</sup>. Es gibt '+binom(20,1)+' = 20 Stellen für den Erfolg.'}]});

window.T1_2025_05=T1;
})();
/* Maturatrainer · Probematura Haupttermin 8. Mai 2025, Teil 2
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. */
(function(){
const {fr,P,num,expr,fmt,anim}=OM;
const {ok,no,half,IN,svgPt,casStep,handStep,HANDBTNS,CASBTN}=PK;
const INK='#1F2A44',PEN='#1F4FBF',OKC='#2E8B57',CY='#5CE1E6',AM='var(--am)',NE='#C9D2E0',TX='#AEB9CC',WH='#E6ECF5';
const T2=[];
const numP=s=>{const v=num(String(s||'').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,''));return /%/.test(String(s||''))?v/100:v};
const tol=(v,x,e)=>!isNaN(v)&&Math.abs(v-x)<=e;
const T=(x,y,s,c,o)=>'<text x="'+x+'" y="'+y+'" fill="'+(c||TX)+'" font-family="Schibsted Grotesk" font-size="'+((o&&o.fs)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const SV=(lab,inner,h)=>'<svg viewBox="0 0 640 '+(h||300)+'" role="img" aria-label="'+lab+'">'+inner+'</svg>';
const tx=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" font-size="'+((o&&o.fs)||11)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.it?' font-style="italic"':'')+' fill="'+((o&&o.c)||INK)+'">'+s+'</text>';

/* ================= 25 Garten ================= */
const f25=x=>-0.15*x*x+3.2;
function q25a(rect){const pl=P({W:300,H:200,x0:-3.8,x1:4,y0:-0.4,y1:3.8,l:14,r:12,t:10,b:20});let s='<svg viewBox="0 0 300 200" style="max-width:300px;margin:10px auto" role="img" aria-label="Blumenbeet unter dem Graphen von f">';
 s+='<path d="M'+pl.sx(-3)+' '+pl.sy(0)+' L'+pl.path(f25,-3,3).slice(1)+' L'+pl.sx(3)+' '+pl.sy(0)+' Z" fill="rgba(31,42,68,.15)" stroke="'+INK+'" stroke-width="1.8"/>';
 if(rect)s+='<rect x="'+pl.sx(-3)+'" y="'+pl.sy(2.3)+'" width="'+(pl.sx(3)-pl.sx(-3))+'" height="'+(pl.sy(0)-pl.sy(2.3))+'" fill="none" stroke="'+INK+'" stroke-width="1.6" stroke-dasharray="5 4"/>'+tx(pl.sx(3)+4,pl.sy(1.15),'c',{it:1,fs:12});
 s+='<line x1="'+pl.sx(-3.7)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(3.9)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-0.3)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(3.7)+'" stroke="'+INK+'"/>'+tx(pl.sx(-3),pl.sy(0)+13,'–3',{a:'middle'})+tx(pl.sx(3),pl.sy(0)+13,'3',{a:'middle'})+tx(pl.sx(0)+4,pl.sy(3.7)+8,'f(x) in m',{fs:9})+tx(pl.sx(3.9),pl.sy(0)-4,'x in m',{fs:9,a:'end'})+tx(pl.sx(1.8),pl.sy(f25(1.8))-6,'f',{it:1,fs:12});return s+'</svg>'}
/* Gartenhaus: Ecken und Hilfspunkte zum Antippen */
const GH={BL:[60,200],BR:[220,200],TL:[60,108],TR:[220,76],RL:[34,113],RR:[250,70],H:[220,108],Q:[60,76]};
function q25c(sel,showOK){let s='<svg viewBox="0 0 280 230" style="max-width:320px;margin:10px auto;touch-action:none" role="img" aria-label="Gartenhaus in der Seitenansicht">';
 s+='<path d="M60 200 H220 V76 M60 200 V108" fill="none" stroke="'+INK+'" stroke-width="1.8"/><line x1="34" y1="113" x2="250" y2="70" stroke="'+INK+'" stroke-width="1.8"/>';
 s+=tx(48,158,'h₁',{it:1,fs:12,a:'end'})+tx(228,140,'h₂',{it:1,fs:12})+tx(140,218,'ℓ',{it:1,fs:13,a:'middle'})+'<path d="M60 190 h10 v10 M220 190 h-10 v10" fill="none" stroke="'+INK+'"/>';
 if(showOK)s+='<line x1="60" y1="108" x2="220" y2="108" stroke="'+OKC+'" stroke-dasharray="5 4"/><path d="M90 108 A30 30 0 0 0 89.4 102.1" fill="none" stroke="'+OKC+'" stroke-width="3"/>'+tx(96,104,'α',{c:OKC,fs:13});
 if(sel&&sel.length){const V=GH[sel[0]];sel.slice(1).forEach(k=>{const p=GH[k];s+='<line x1="'+V[0]+'" y1="'+V[1]+'" x2="'+p[0]+'" y2="'+p[1]+'" stroke="'+PEN+'" stroke-width="2.4"/>'});if(sel.length===3){const a1=Math.atan2(GH[sel[1]][1]-V[1],GH[sel[1]][0]-V[0]),a2=Math.atan2(GH[sel[2]][1]-V[1],GH[sel[2]][0]-V[0]);let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;const r=24,p1=[V[0]+r*Math.cos(a1),V[1]+r*Math.sin(a1)],p2=[V[0]+r*Math.cos(a2),V[1]+r*Math.sin(a2)];s+='<path d="M'+p1+' A'+r+' '+r+' 0 0 '+(d>0?1:0)+' '+p2+'" fill="rgba(31,79,191,.2)" stroke="'+PEN+'" stroke-width="2"/>'}}
 Object.entries(GH).forEach(([k,p])=>{const on=sel&&sel.includes(k);s+='<circle data-k="'+k+'" cx="'+p[0]+'" cy="'+p[1]+'" r="'+(on?7:6)+'" fill="'+(on?PEN:'#fff')+'" stroke="'+PEN+'" stroke-width="1.6" style="cursor:pointer"/>'});return s+'</svg>'}
T2.push({nr:25,teil:2,title:'Garten',intro:'',items:[
{id:'25a1',label:'a1',type:'lueck',gk:'FA 3.2*',pm:'[0 / ½ / 1 P.]',
 q:'In der nebenstehenden nicht maßstabgetreuen Abbildung ist ein Blumenbeet modellhaft in der Ansicht von oben dargestellt.<br>Das Blumenbeet wird durch drei geradlinige Seiten und den Graphen der Funktion f: [–3; 3] → ℝ begrenzt.<br>Es gilt: f(x) = a · x<sup>2</sup> + b mit a, b ∈ ℝ'+q25a()+'<b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für den Parameter a gilt {1}; für den Parameter b gilt {2}.',g1:['a &lt; 0','0 &lt; a &lt; 1','a &gt; 1'],g2:['b &lt; 0','b = 0','b &gt; 0'],ans:[0,2],
 hints:['Die Parabel ist nach unten offen.','b = f(0) ist der Scheitel auf der senkrechten Achse.'],sol:'① a &lt; 0 &nbsp;&nbsp; ② b &gt; 0',
 expl:'Nach unten offen heißt a < 0. Der Scheitel liegt bei (0 | b) über der x-Achse, also b > 0.',
 walk:()=>[{t:'Ablesen',html:'<h3>Form und Scheitel</h3><p>Nach unten geöffnet: a &lt; 0. Der höchste Punkt liegt auf der senkrechten Achse bei f(0) = b, und der ist positiv.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:-4,x1:4,y0:-0.6,y1:4,l:40,r:16,t:16,b:30});const go=()=>anim(1600,k=>{let s=pl.axes([-3,-2,-1,1,2,3],[1,2,3],'x','f(x)')+'<path d="'+pl.path(f25,-3,-3+6*k)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';if(k>0.6)s+='<circle cx="'+pl.sx(0)+'" cy="'+pl.sy(3.2)+'" r="7" fill="'+AM+'"/>'+T(pl.sx(0)+12,pl.sy(3.2)-8,'(0 | b), b > 0',AM,{w:700});if(k>0.85)s+=T(pl.sx(2.2),pl.sy(2.6),'nach unten offen: a < 0',NE);el.innerHTML=SV('Parabel mit Scheitel',s)});go();return go}}]},
{id:'25a2',label:'a2',type:'open',gk:'AN 4.3*',rows:2,sym:true,ph:'z. B. c = 1/6 · ∫ …',
 q:'Dieses Blumenbeet soll so umgestaltet werden, dass es die Form eines Rechtecks mit der Länge 6 m und der Breite c (in m) hat (siehe nachstehende Abbildung). Der Flächeninhalt des Blumenbeets soll durch die Umgestaltung nicht verändert werden.'+q25a(true)+'<b>2)</b> Stellen Sie mithilfe von f eine Formel zur Berechnung von c auf.',
 rub:{min:3,need:2,crit:[{t:'Fläche als Integral von –3 bis 3',any:[/∫|integral/i]},{t:'durch die Länge 6 geteilt',any:[/\/\s*6|:\s*6|1\s*\/\s*6|⅙|\/\s*\(\s*3\s*-\s*\(?\s*-\s*3/]}],
  flags:[{re:/\/\s*3(?!\d)/,msg:'Die Länge des Rechtecks ist 6 m, nicht 3 m.'}]},
 hints:['Rechteck: Fläche = 6 · c.','Beet: Fläche = ∫<sub>–3</sub><sup>3</sup> f(x) dx.'],sol:'c = '+fr(1,6)+' · ∫<sub>–3</sub><sup>3</sup> f(x) dx',
 expl:'Beide Flächen sollen gleich sein: 6 · c = ∫<sub>–3</sub><sup>3</sup> f(x) dx. Durch 6 dividiert ergibt sich c. Das ist der Mittelwert von f auf [–3; 3].',
 walk:()=>[{t:'Gleiche Fläche',html:'<h3>Rechteck mit derselben Fläche</h3><p>Die Breite c ist genau der Mittelwert der Funktion: Was über c hinausragt, füllt die Lücken darunter.</p><div class="eq" style="font-size:16px">6 · c = ∫<sub>–3</sub><sup>3</sup> f(x) dx &nbsp;⇒&nbsp; c = '+fr(1,6)+' · ∫<sub>–3</sub><sup>3</sup> f(x) dx</div><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:-4,x1:4,y0:-0.6,y1:4,l:40,r:16,t:16,b:30});const c=(3.2*6-0.15*18)/6;const go=()=>anim(1800,k=>{let s=pl.axes([-3,-2,-1,1,2,3],[1,2,3],'x','m')+'<path d="'+pl.area(f25,-3,3)+'" fill="rgba(92,225,230,'+(0.3*(1-k)+0.08)+')"/><path d="'+pl.path(f25,-3,3)+'" fill="none" stroke="'+CY+'" stroke-width="2.6"/>';const h=c*k;s+='<rect x="'+pl.sx(-3)+'" y="'+pl.sy(h)+'" width="'+(pl.sx(3)-pl.sx(-3))+'" height="'+(pl.sy(0)-pl.sy(h))+'" fill="rgba(255,181,71,.25)" stroke="'+AM+'" stroke-width="2"/>';if(k>0.95)s+=T(pl.sx(3)+8,pl.sy(c/2),'c',AM,{fs:16,w:700});el.innerHTML=SV('Rechteck mit derselben Fläche wie das Beet',s)});go();return go}}]},
{id:'25b1',label:'b1',type:'input',gk:'FA 5.3*',
 q:'In einem Garten wurde eine Fichte gepflanzt. Die Höhe dieser Fichte in Abhängigkeit von der Zeit t kann durch die Funktion h modelliert werden.<div class="formula">h(t) = '+fr(35,'1 + 7 · e<sup>–0,06 · t</sup>')+' – 4</div>t … Zeit in Jahren mit t = 0 für den Zeitpunkt der Pflanzung<br>h(t) … Höhe der Fichte zum Zeitpunkt t in m<br><br>Die Höhe der Fichte nähert sich gemäß diesem Modell für unbeschränkt größer werdende t beliebig nahe dem Wert G an. Es gilt: G = lim<sub>t→∞</sub> h(t)<br><br><b>1)</b> Geben Sie G an.',
 fields:[IN('<span class="b6">G =</span>','m',100,'G')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,31,1e-6))return ok('Richtig: G = 31 m.');if(tol(v,35,1e-6))return no('Die – 4 am Ende gehört dazu.');return no('Noch nicht.')},
 hints:['Für große t wird e<sup>–0,06 t</sup> fast 0.'],sol:'G = 31 m',expl:'e<sup>–0,06 · t</sup> geht gegen 0, der Nenner gegen 1. Es bleibt 35 – 4 = 31.',
 walk:()=>[{t:'Langfristig',html:'<h3>Was wird aus e<sup>–0,06 · t</sup>?</h3><p>Der Term wird beliebig klein. Übrig bleibt 35 : 1 – 4 = 31.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const h=t=>35/(1+7*Math.exp(-0.06*t))-4,pl=P({W:640,H:300,x0:0,x1:150,y0:0,y1:35,l:40,r:16,t:16,b:30});const go=()=>anim(1800,k=>{let s=pl.axes([25,50,75,100,125,150],[10,20,30],'t in Jahren','m')+'<line x1="'+pl.sx(0)+'" y1="'+pl.sy(31)+'" x2="'+pl.sx(150)+'" y2="'+pl.sy(31)+'" stroke="'+AM+'" stroke-dasharray="6 5"/>'+T(pl.sx(150)-6,pl.sy(31)-8,'G = 31',AM,{a:'end',w:700})+'<path d="'+pl.path(h,0,150*k)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';el.innerHTML=SV('Höhe der Fichte nähert sich 31 m',s)});go();return go}}]},
{id:'25c1',label:'c1',gk:'AG 4.1*',
 q:'In einem Garten soll ein Gartenhaus errichtet werden. In der nachstehenden Abbildung ist ein Plan für dieses Gartenhaus in der Ansicht von der Seite dargestellt.<br><br><b>1)</b> Zeichnen Sie in der Abbildung den Winkel α ein, der mit der nachstehenden Formel berechnet werden kann.<div class="formula">α = arctan('+fr('h<sub>2</sub> – h<sub>1</sub>','ℓ')+')</div><span style="opacity:.7">(Tippen Sie zuerst den Scheitel, dann je einen Punkt auf jedem Schenkel.)</span>',
 widget(el,a,ch,lock){const draw=()=>{el.innerHTML=q25c(a.sel,lock&&false)+(lock?'':'<div class="wbtns"><button type="button" data-r>Winkel löschen</button></div>');if(!lock)el.querySelectorAll('[data-k]').forEach(c=>c.onclick=()=>{let s=(a.sel||[]).slice();if(s.length>=3)s=[];if(!s.includes(c.dataset.k))s.push(c.dataset.k);a.sel=s;ch();draw()});const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.sel=null;ch();draw()}};draw()},
 grade:a=>{const s=a.sel||[];if(s.length<3)return no('Tippen Sie drei Punkte: Scheitel und je einen Punkt pro Schenkel.');const V=s[0],A=s.slice(1).sort().join(',');
   if(V==='TL'&&(A==='H,TR'||A==='H,RR'))return ok('Richtig: zwischen dem Dach und der Waagrechten durch die linke Dachkante.');if(V==='TR'&&(A==='Q,TL'||A==='Q,RL'))return ok('Richtig: Wechselwinkel am rechten Ende.');
   if(V==='TL'&&(A==='BL,TR'||A==='BL,RR'))return no('Das ist der Winkel zwischen Dach und Wand. Gemeint ist der Winkel zur Waagrechten.');return no('Noch nicht. Gegenkathete h₂ – h₁, Ankathete ℓ: Wo liegt dieses Dreieck?')},
 hints:['tan(α) = (h₂ – h₁) : ℓ. Suchen Sie ein rechtwinkeliges Dreieck mit diesen Seiten.','Eine Waagrechte durch die obere linke Wandkante schneidet die rechte Wand.'],sol:'α liegt an der linken oberen Wandkante zwischen dem Dach und der Waagrechten (Länge ℓ).',
 solFig(d){d.innerHTML=q25c(null,true)},
 expl:'Zieht man durch die obere Kante der linken Wand eine Waagrechte bis zur rechten Wand, entsteht ein rechtwinkeliges Dreieck: waagrecht ℓ, senkrecht h₂ – h₁, schräg das Dach. Der Winkel mit Gegenkathete h₂ – h₁ und Ankathete ℓ liegt links zwischen Waagrechter und Dach.',
 walk:()=>[{t:'Das Dreieck suchen',html:'<h3>Gegenkathete h₂ – h₁, Ankathete ℓ</h3><p>Eine Waagrechte durch die linke Dachkante bis zur rechten Wand. Darüber bleibt h₂ – h₁, darunter ist sie ℓ lang.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(1800,k=>{let s='<path d="M120 260 H460 V80 M120 260 V160" fill="none" stroke="'+NE+'" stroke-width="2.4"/><line x1="70" y1="168" x2="520" y2="66" stroke="'+NE+'" stroke-width="2.4"/>';
   if(k>0.25)s+='<line x1="120" y1="160" x2="'+(120+340*Math.min(1,(k-0.25)*2.5))+'" y2="160" stroke="'+CY+'" stroke-width="3"/>'+T(290,182,'ℓ',CY,{fs:16,a:'middle'});
   if(k>0.6)s+='<line x1="460" y1="160" x2="460" y2="83" stroke="'+AM+'" stroke-width="4"/>'+T(470,125,'h₂ – h₁',AM,{w:700});
   if(k>0.85)s+='<path d="M175 160 A55 55 0 0 0 173.6 147.6" fill="none" stroke="'+AM+'" stroke-width="3"/>'+T(185,152,'α',AM,{fs:18,w:700});el.innerHTML=SV('Gartenhaus mit Hilfsdreieck',s)});go();return go}}]}
]});

/* ================= 26 Wirkstoffe ================= */
const mA=t=>t<7?0:t<13?20*Math.pow(0.5,(t-7)/2):t<19?22.5*Math.pow(0.5,(t-13)/2):22.8125*Math.pow(0.5,(t-19)/2);
function q26(){const pl=P({W:440,H:250,x0:5.5,x1:24,y0:0,y1:24.5,l:34,r:10,t:10,b:30});let s='<svg viewBox="0 0 440 250" style="max-width:440px;margin:10px auto" role="img" aria-label="Menge des Wirkstoffs A über den Tag">';
 for(let y=0;y<=24;y+=2)s+='<line x1="'+pl.sx(5.5)+'" y1="'+pl.sy(y)+'" x2="'+pl.sx(24)+'" y2="'+pl.sy(y)+'" stroke="rgba(31,42,68,.12)"/>'+tx(pl.sx(5.5)-4,pl.sy(y)+3,y,{fs:8,a:'end'});
 for(let h=7;h<=23;h+=2)s+='<line x1="'+pl.sx(h)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(h)+'" y2="'+pl.sy(24)+'" stroke="rgba(31,42,68,.12)"/>'+tx(pl.sx(h),pl.sy(0)+12,(h<10?'0':'')+h+':00',{fs:7,a:'middle'});
 for(let h=8;h<=24;h+=2)s+='<line x1="'+pl.sx(h)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(h)+'" y2="'+pl.sy(24)+'" stroke="rgba(31,42,68,.06)"/>';
 [[7,20],[13,22.5],[19,22.8125]].forEach((q,i)=>{s+='<line x1="'+pl.sx(q[0])+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(q[0])+'" y2="'+pl.sy(q[1])+'" stroke="'+INK+'" stroke-dasharray="4 3"/><path d="'+pl.path(t=>q[1]*Math.pow(0.5,(t-q[0])/2),q[0],Math.min(q[0]+6,24))+'" fill="none" stroke="'+INK+'" stroke-width="2"/><circle cx="'+pl.sx(q[0])+'" cy="'+pl.sy(q[1])+'" r="3" fill="'+INK+'"/>'+tx(pl.sx(q[0])+3,pl.sy(5.5),(i+1)+'. Verabreichung',{fs:7})});
 s+='<line x1="'+pl.sx(5.5)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(24)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'"/>'+tx(pl.sx(5.6)+4,pl.sy(24)+8,'Menge des Wirkstoffs A in mg',{fs:8})+tx(pl.sx(24),pl.sy(0)-4,'Uhrzeit',{fs:8,a:'end'});return s+'</svg>'}
T2.push({nr:26,teil:2,title:'Wirkstoffe',intro:'Wirkstoffe werden im menschlichen Körper unterschiedlich schnell abgebaut.',items:[
{id:'26a1',label:'a1',type:'lueck',gk:'FA 5.5*',pm:'[0 / ½ / 1 P.]',
 q:'Herr Winter bekommt den Wirkstoff A insgesamt 3-mal verabreicht. Um 7:00 Uhr bekommt Herr Winter den Wirkstoff A zum ersten Mal verabreicht.<br>In der nachstehenden Abbildung ist die Menge des Wirkstoffs A in Herrn Winters Körper in Abhängigkeit von der Uhrzeit modellhaft dargestellt.'+q26()+'<b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Menge des Wirkstoffs A in Herrn Winters Körper um 13:00 Uhr ist {1} die Menge des Wirkstoffs A in Herrn Winters Körper um 7:00 Uhr; in Herrn Winters Körper beträgt die Halbwertszeit des Wirkstoffs A {2}.',g1:['gleich groß wie','kleiner als','größer als'],g2:['2 h','3 h','6 h'],ans:[2,0],
 hints:['Um 13:00 Uhr kommt die zweite Dosis zum Rest dazu.','Von 20 mg auf 10 mg: wie lange?'],sol:'① größer als &nbsp;&nbsp; ② 2 h',
 expl:'Um 13:00 Uhr sind vom ersten Mal noch 2,5 mg übrig, dazu kommen 20 mg: 22,5 mg, mehr als die 20 mg um 7:00 Uhr. Von 20 mg auf 10 mg vergehen 2 Stunden (7:00 bis 9:00), dann auf 5 mg wieder 2 Stunden.',
 walk:()=>[{t:'Halbieren ablesen',html:'<h3>Von 20 auf 10 auf 5</h3><p>Alle 2 Stunden halbiert sich die Menge. Um 13:00 Uhr kommt die nächste Dosis zum Rest dazu.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:6,x1:20,y0:0,y1:25,l:44,r:16,t:16,b:30});const go=()=>anim(2200,k=>{let s=pl.axes([7,9,11,13,15,17,19],[5,10,15,20],'Uhrzeit','mg')+'<path d="'+pl.path(mA,7,7+12.9*k,400)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';
   [[9,10],[11,5],[13,2.5]].forEach((q,i)=>{if(k>0.15+i*0.15)s+='<circle cx="'+pl.sx(q[0])+'" cy="'+pl.sy(q[1])+'" r="6" fill="'+AM+'"/>'+T(pl.sx(q[0])+8,pl.sy(q[1])-8,fmt(q[1])+' mg',AM,{fs:12})});
   if(k>0.6)s+=T(pl.sx(13)+8,pl.sy(22.5)+4,'22,5 mg > 20 mg',WH,{fs:13,w:700});el.innerHTML=SV('Wirkstoffmenge halbiert sich alle 2 Stunden',s)});go();return go}}]},
{id:'26b1',label:'b1',type:'input',gk:'AN 1.3*',
 q:'Frau Egger bekommt zum Zeitpunkt t = 0 den Wirkstoff B verabreicht.<br>Die reelle Funktion m<sub>B</sub> mit m<sub>B</sub>(t) = 1,019 · t · e<sup>–0,025 · t</sup> beschreibt modellhaft die Menge des Wirkstoffs B in Frau Eggers Körper in Abhängigkeit von der Zeit (t in min, m<sub>B</sub>(t) in mg).<br>Ab dem Zeitpunkt t = 240 min kann die Menge des Wirkstoffs B in Frau Eggers Körper in Abhängigkeit von der Zeit t modellhaft durch die lineare Funktion f beschrieben werden (t in min, f(t) in mg).<br>Die Funktionen m<sub>B</sub> und f haben an der Stelle t = 240 min den gleichen Funktionswert und die gleiche Steigung.<br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von f auf.',
 fields:[IN('<span class="b6">f(t) =</span>','',240,'Term für f(t)',{text:1,ph:'z. B. -0,0126·t + …'})],
 grade:a=>{const f=expr(String((a.v||[])[0]||'').replace(/(\d),(\d)/g,'$1.$2'),['t']);if(!f)return no('Den Term kann ich nicht lesen.');const g=t=>-0.0126292*t+3.637222;const okk=[240,300,400].every(t=>Math.abs(f({t})-g(t))<=0.012);if(okk)return ok('Richtig: f(t) ≈ –0,0126 · t + 3,637.');
   if([240,300].every(t=>Math.abs(f({t})-(-0.0126292*t))<=0.01))return no('Der Achsenabschnitt fehlt. f muss bei 240 den Wert m<sub>B</sub>(240) ≈ 0,606 haben.');return no('Noch nicht. k = m<sub>B</sub>′(240), d aus f(240) = m<sub>B</sub>(240).')},
 hints:['Steigung: k = m<sub>B</sub>′(240).','Gleicher Wert: k · 240 + d = m<sub>B</sub>(240).'],sol:'f(t) ≈ –0,0126 · t + 3,6372',
 expl:'f ist die Tangente an m<sub>B</sub> bei 240. m<sub>B</sub>(240) ≈ 0,6062 und m<sub>B</sub>′(240) ≈ –0,01263. Aus –0,01263 · 240 + d = 0,6062 folgt d ≈ 3,6372.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>Tangente bei 240</h3>'+CASBTN,fig:casStep([['m(t) := 1.019 t exp(-0.025 t)',''],['m(240)','0.6062'],['m\'(240)','-0.01263'],['Tangente(240, m)','y = -0.01263t + 3.6372']],['Funktion definieren.','Gleicher Funktionswert bei 240.','Gleiche Steigung bei 240.','GeoGebra liefert die Tangente direkt: das ist f.'])}]},
{id:'26c1',label:'c1',type:'open',gk:'WS 3.2*',rows:3,ph:'z. B. Die Wahrscheinlichkeit, dass …',
 q:'Die Wahrscheinlichkeit, dass nach der Einnahme des Wirkstoffs C Übelkeit als Nebenwirkung auftritt, beträgt 14 %.<br>Es werden n Personen, die den Wirkstoff C eingenommen haben, nach dem Zufallsprinzip ausgewählt. Die Anzahl derjenigen Personen, bei denen Übelkeit als Nebenwirkung auftritt, wird als binomialverteilt angenommen.<br><br><b>1)</b> Interpretieren Sie die nachstehende Ungleichung im gegebenen Sachzusammenhang.<div class="formula">1 – 0,86<sup>n</sup> ≥ 0,90</div>',
 rub:{min:8,need:2,crit:[{t:'bei mindestens einer der n Personen tritt Übelkeit auf',any:[/mindestens\s*(einer|eine|1)\b/i,/nicht\s*bei\s*allen\s*keine/i]},{t:'Wahrscheinlichkeit mindestens 90 %',all:[/90|0[,.]9/],any:[/mindestens|zumindest|größer|≥|>=|nicht\s*weniger/i]}],
  flags:[{re:/genau\s*(einer|eine|1)\b/i,msg:'1 – 0,86ⁿ ist das Gegenereignis von „niemand“, also „mindestens eine Person“, nicht „genau eine“.'}]},
 hints:['0,86ⁿ: Bei keiner der n Personen tritt Übelkeit auf.','1 – 0,86ⁿ ist das Gegenereignis.'],sol:'Die Wahrscheinlichkeit, dass bei mindestens 1 der n ausgewählten Personen Übelkeit auftritt, beträgt mindestens 90 %.',
 expl:'0,86<sup>n</sup> ist die Wahrscheinlichkeit, dass bei keiner Person Übelkeit auftritt. 1 minus das ist „mindestens eine“. Die Ungleichung verlangt dafür mindestens 90 %.',
 walk:()=>[{t:'Gegenereignis',html:'<h3>Was ist 0,86<sup>n</sup>?</h3><div class="eq" style="font-size:16px">0,86<sup>n</sup> = P(bei niemandem Übelkeit)<br>1 – 0,86<sup>n</sup> = P(bei mindestens einer Person Übelkeit)</div><div class="key">Die Wahrscheinlichkeit, dass bei mindestens einer der n Personen Übelkeit auftritt, beträgt mindestens 90 %.</div>',fig:el=>{el.innerHTML=SV('Gegenereignis','<g font-family="Schibsted Grotesk">'+T(320,110,'0,86ⁿ  →  niemand',NE,{a:'middle',fs:20})+T(320,170,'1 − 0,86ⁿ  →  mindestens eine Person',AM,{a:'middle',fs:20,w:700})+T(320,220,'≥ 0,90  →  mindestens 90 %',NE,{a:'middle',fs:18})+'</g>')}}]},
{id:'26c2',label:'c2',type:'input',gk:'WS 2.3*',
 q:'Die Wahrscheinlichkeit, dass nach der Einnahme des Wirkstoffs C Müdigkeit als Nebenwirkung auftritt, beträgt a.<br>Die Nebenwirkungen Müdigkeit und Übelkeit treten unabhängig voneinander auf.<br>Die Wahrscheinlichkeit, dass sowohl Müdigkeit als auch Übelkeit als Nebenwirkung auftreten, beträgt 0,0126.<br><br><b>2)</b> Berechnen Sie a.',
 fields:[IN('<span class="b6">a =</span>','',110,'a')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,0.09,1e-4))return ok('Richtig: a = 0,09.');if(tol(v,0.0126-0.14,1e-3)||tol(v,0.1526,1e-3))return no('Unabhängig heißt: multiplizieren, nicht addieren.');return no('Noch nicht.')},
 hints:['Unabhängig: P(beides) = a · 0,14.'],sol:'a = 0,09',expl:'a · 0,14 = 0,0126, also a = 0,0126 : 0,14 = 0,09.',
 walk:()=>[{t:'Händisch',html:'<h3>Multiplikationsregel</h3>'+HANDBTNS,fig:handStep([['a · 0,14 = 0,0126','unabhängig: multiplizieren'],['a = 0,0126 : 0,14',''],['a = 0,09','also 9 %']])}]}
]});

/* ================= 27 Mount-Everest-Marathon ================= */
T2.push({nr:27,teil:2,title:'Mount-Everest-Marathon',intro:'Der 42,195 km lange Mount-Everest-Marathon zählt zu den anstrengendsten Marathons der Welt. Dessen Startpunkt ist das Basislager des Mount Everest.',items:[
{id:'27a1',label:'a1',type:'input',gk:'AG 4.1*',
 q:'Der Weg zum Basislager beginnt beim Flughafen Lukla in Nepal.<br>Modellhaft wird angenommen, dass die Landebahn des Flughafens Lukla eine konstante Steigung von 11,7 % hat. Die Landebahn überwindet einen Höhenunterschied von 61 m.<svg viewBox="0 0 300 120" style="max-width:300px;margin:10px auto" role="img" aria-label="Schräge Landebahn mit Höhenunterschied 61 m"><path d="M20 100 L270 40 L270 100 Z" fill="rgba(31,42,68,.08)" stroke="'+INK+'" stroke-width="1.6"/><path d="M258 100 v-12 h12" fill="none" stroke="'+INK+'"/>'+tx(120,62,'Länge der Landebahn',{fs:10})+tx(276,74,'61 m',{fs:10})+'</svg><b>1)</b> Berechnen Sie die Länge der Landebahn.',
 fields:[IN('','m',110,'Länge')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,524.9,1))return ok('Richtig: rund 525 m.');if(tol(v,521.4,1))return no('Das ist die waagrechte Entfernung. Die Landebahn ist die schräge Seite.');return no('Noch nicht. Steigung 11,7 % heißt tan(α) = 0,117.')},
 hints:['Steigung = Höhe : waagrechte Länge = 0,117.','Die Landebahn ist die Hypotenuse.'],sol:'rund 525 m',expl:'Waagrecht: 61 : 0,117 ≈ 521,4 m. Schräg: √(521,4² + 61²) ≈ 524,9 m. Oder: α = arctan(0,117) ≈ 6,67°, Länge = 61 : sin(α).',
 walk:()=>[{t:'Händisch',html:'<h3>Steigung, dann Pythagoras</h3>'+HANDBTNS,fig:handStep([['waagrecht: 61 : 0,117 = 521,37','Steigung = Höhe : waagrecht'],['Länge = √(521,37² + 61²)','Hypotenuse'],['≈ 524,9 m','rund 525 m']])}]},
{id:'27a2',label:'a2',type:'input',gk:'FA 5.2*',
 q:'Der sogenannte Mount Everest Trek führt vom Flughafen Lukla zum Basislager und wird zu Fuß zurückgelegt.<br>Der Flughafen Lukla liegt 2 860 m über dem Meeresspiegel. Das Basislager liegt 5 364 m über dem Meeresspiegel.<br>Es wird angenommen, dass der Luftdruck mit zunehmender Höhe über dem Meeresspiegel exponentiell abnimmt. Es gilt: Bei einer Zunahme der Höhe über dem Meeresspiegel um 80 m nimmt der Luftdruck um 1 % ab.<br>An einem bestimmten Tag beträgt der Luftdruck am Flughafen Lukla 708 Hektopascal (hPa).<br><br><b>2)</b> Berechnen Sie unter dieser Annahme den Luftdruck im Basislager an diesem Tag.',
 fields:[IN('','hPa',110,'Luftdruck')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,516.9,1))return ok('Richtig: rund 517 hPa.');if(tol(v,708-0.01*708*31.3,2))return no('Das ist lineare Abnahme. Exponentiell heißt: 31,3-mal mit 0,99 multiplizieren.');return no('Noch nicht.')},
 hints:['Höhenunterschied: 2 504 m, das sind 31,3 Stufen zu je 80 m.','Pro Stufe mal 0,99.'],sol:'rund 517 hPa',expl:'(5 364 – 2 860) : 80 = 31,3. 708 · 0,99<sup>31,3</sup> ≈ 516,9 hPa.',
 walk:()=>[{t:'Händisch',html:'<h3>Wie viele 80-m-Stufen?</h3>'+HANDBTNS,fig:handStep([['5 364 – 2 860 = 2 504 m',''],['2 504 : 80 = 31,3','Stufen'],['708 · 0,99<sup>31,3</sup>','pro Stufe 1 % weniger'],['≈ 516,9 hPa','']])}]},
{id:'27b1',label:'b1',type:'input',gk:'FA 1.4*',
 q:'Die Marathonstrecke führt vom Startpunkt im Basislager bis zum Endpunkt in Namche. An bestimmten Streckenpunkten werden die bis dahin benötigten Laufzeiten einer bestimmten Läuferin ermittelt.<table class="tbl"><tr><th>Streckenpunkt</th><th>Strecke in km</th><th>Laufzeit in h</th></tr><tr><td>Basislager</td><td>0</td><td>0</td></tr><tr><td>Dingboche</td><td>17,3</td><td>t<sub>1</sub></td></tr><tr><td>Tengboche</td><td>32,6</td><td>t<sub>2</sub></td></tr><tr><td>Namche</td><td>42,195</td><td>t<sub>3</sub></td></tr></table>Mithilfe der Zeit t<sub>1</sub> kann die zu erwartende Laufzeit t<sub>3</sub> näherungsweise berechnet werden:<div class="formula">t<sub>3</sub> = t<sub>1</sub> · ('+fr('42,195','17,3')+')<sup>k</sup></div>k &gt; 0 … Ermüdungsfaktor, für diese Läuferin gilt k = 1,073.<br>Die Läuferin startet um 7 Uhr (07:00:00) im Basislager. Um 8:30 Uhr (08:30:00) erreicht sie den Streckenpunkt Dingboche.<br><br><b>1)</b> Tragen Sie für die Uhrzeit, zu der sie laut Modell in Namche ankommt, die Stunden und Minuten ein. (Die Sekunden sind 16.)',
 fields:[IN('Uhrzeit','',60,'Stunden'),IN(':','',60,'Minuten',{suf:': 16'})],
 grade:a=>{const v=(a.v||[]).map(num);if(v.some(isNaN))return no('Bitte Stunden und Minuten eintragen.');if(v[0]===10&&v[1]===54)return ok('Richtig: 10:54:16.');if(v[0]===3&&v[1]===54)return no('Das ist die Laufzeit. Gefragt ist die Uhrzeit, Start war um 7 Uhr.');if(v[0]===10&&v[1]===90)return no('0,904 h sind nicht 90 Minuten: 0,904 · 60 ≈ 54.');return no('Noch nicht. t₁ = 1,5 h.')},
 hints:['t₁ = 1,5 h (7:00 bis 8:30).','t₃ ≈ 3,9046 h. Die Nachkommastellen mal 60 ergeben Minuten.'],sol:'10 : 54 : 16',expl:'t₃ = 1,5 · (42,195/17,3)<sup>1,073</sup> ≈ 3,9046 h, das sind 3 h und 0,9046 · 60 ≈ 54,27 min. 7:00 Uhr plus 3:54:16 ergibt 10:54:16.',
 walk:()=>[{t:'Händisch',html:'<h3>Laufzeit, dann Uhrzeit</h3>'+HANDBTNS,fig:handStep([['t₁ = 1,5 h','7:00 bis 8:30'],['t₃ = 1,5 · (42,195 : 17,3)<sup>1,073</sup> ≈ 3,9046 h',''],['0,9046 · 60 ≈ 54,27 min','0,27 min ≈ 16 s'],['7:00 + 3:54:16 = 10:54:16','']])}]},
{id:'27c1',label:'c1',type:'lueck',gk:'FA 2.6*',pm:'[0 / ½ / 1 P.]',
 q:'Nach Absolvierung des Marathons werden zur Analyse für alle Läuferinnen und Läufer jeweils folgende zwei Größen berechnet:<br>• die Durchschnittsgeschwindigkeit v (in km/h)<br>• die sogenannte Pace c (in min/km)<br>Die Pace gibt an, wie viele Minuten im Durchschnitt pro gelaufenem Kilometer benötigt worden sind.<br><br><b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Pace c kann mithilfe der Gleichung {1} berechnet werden und wird bei doppelter Durchschnittsgeschwindigkeit v {2}.',g1:['c = '+fr(60,'v'),'c = '+fr(1,'v'),'c = '+fr('3,6','v')],g2:['halbiert','verdoppelt','vervierfacht'],ans:[0,0],
 hints:['v = 10 km/h: Wie viele Minuten für 1 km?'],sol:'① c = 60/v &nbsp;&nbsp; ② halbiert',expl:'Mit v km/h braucht man für 1 km 1/v Stunden, das sind 60/v Minuten. c ist indirekt proportional zu v: doppelte Geschwindigkeit, halbe Pace.',
 walk:()=>[{t:'Mit einem Beispiel',html:'<h3>10 km/h</h3><p>10 km in 60 min, also 6 min pro km: c = 60/10. Mit 20 km/h sind es 3 min pro km, die Hälfte.</p>',fig:el=>{el.innerHTML=SV('Pace und Geschwindigkeit','<g font-family="Schibsted Grotesk">'+T(320,110,'v = 10 km/h  →  c = 60/10 = 6 min/km',NE,{a:'middle',fs:18})+T(320,170,'v = 20 km/h  →  c = 60/20 = 3 min/km',AM,{a:'middle',fs:18,w:700})+'</g>')}}]}
]});

/* ================= 28 Schokolade ================= */
const T28=t=>-304/27*t**5+392/27*t**4+1100/27*t**3-62*t*t+45;
function bars28(){const A=[4,2,15,12,5],B=[3,6,10,16,5];const one=(d,lab,y0)=>{let s=tx(4,y0+12,lab,{fs:10});for(let v=0;v<=18;v+=6)s+='<line x1="70" y1="'+(y0+90-v*4.6)+'" x2="300" y2="'+(y0+90-v*4.6)+'" stroke="rgba(31,42,68,.15)"/>'+tx(66,y0+93-v*4.6,v,{fs:8,a:'end'});d.forEach((n,i)=>s+='<rect x="'+(90+i*44)+'" y="'+(y0+90-n*4.6)+'" width="20" height="'+(n*4.6)+'" fill="#3B4252"/>'+tx(100+i*44,y0+102,i,{fs:8,a:'middle'}));return s};
 return '<svg viewBox="0 0 310 230" style="max-width:340px;margin:10px auto" role="img" aria-label="Säulendiagramme der Bewertungen in Gruppe A und B">'+one(A,'Gruppe A',4)+one(B,'Gruppe B',118)+tx(190,228,'Punkte',{fs:9,a:'middle'})+'</svg>'}
T2.push({nr:28,teil:2,title:'Schokolade',intro:'Ein Betrieb stellt verschiedene Schokoladesorten her.',items:[
{id:'28a1',label:'a1',type:'input',gk:'AG 2.5*',
 q:'Eine neue Schokoladesorte besteht aus Vollmilchschokolade und weißer Schokolade. Die Zutaten von je 100 g sind in der nachstehenden Tabelle angegeben.<table class="tbl"><tr><th></th><th>Zucker</th><th>Kakao</th><th>Milchpulver</th><th>Sonstiges</th></tr><tr><th>Vollmilchschokolade</th><td>35 g</td><td>42 g</td><td>21 g</td><td>2 g</td></tr><tr><th>weiße Schokolade</th><td>38 g</td><td>30 g</td><td>30 g</td><td>2 g</td></tr></table>Der Anteil an Kakao in der neuen Schokoladesorte beträgt 35 %.<br>Für die Herstellung einer 300-g-Tafel der neuen Schokoladesorte benötigt man v Gramm Vollmilchschokolade und w Gramm weiße Schokolade.<br><br><b>1)</b> Berechnen Sie v und w.',
 fields:[IN('<span class="b6">v =</span>','g',90,'v'),IN('<span class="b6">w =</span>','g',90,'w')],
 grade:a=>{const v=(a.v||[]).map(num);if(v.some(isNaN))return no('Bitte v und w eintragen.');if(tol(v[0],125,0.01)&&tol(v[1],175,0.01))return ok('Richtig: v = 125 g, w = 175 g.');if(tol(v[0],175,0.01)&&tol(v[1],125,0.01))return no('Vertauscht. Die Vollmilchschokolade hat mehr Kakao, braucht also weniger Anteil.');return no('Noch nicht.')},
 hints:['v + w = 300.','Kakao: 0,42 · v + 0,30 · w = 0,35 · 300.'],sol:'v = 125 g, &nbsp;w = 175 g',expl:'v + w = 300 und 0,42 · v + 0,3 · w = 105. Mit w = 300 – v: 0,12 · v + 90 = 105, also v = 125 und w = 175.',
 walk:()=>[{t:'Händisch',html:'<h3>Gleichungssystem</h3>'+HANDBTNS,fig:handStep([['v + w = 300','Masse'],['0,42 · v + 0,30 · w = 105','Kakao: 35 % von 300 g'],['0,42 · v + 0,30 · (300 – v) = 105','einsetzen'],['0,12 · v = 15 ⇒ v = 125, w = 175','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Löse({v + w = 300, 0.42 v + 0.3 w = 105}, {v, w})','{{v = 125, w = 175}}']],['Beide Gleichungen in geschwungenen Klammern, dann die Variablen.'])}]},
{id:'28a2',label:'a2',type:'input',gk:'AG 2.1*',
 q:'Für die Herstellung von 1 kg Milchpulver werden 7 Liter Milch benötigt.<br><br><b>2)</b> Berechnen Sie, wie viele Liter Milch für die Herstellung des Milchpulvers für eine 300-g-Tafel der neuen Schokoladesorte benötigt werden.',
 fields:[IN('','Liter',110,'Liter Milch')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,0.55125,0.006))return ok('Richtig: rund 0,55 Liter.');if(tol(v,551.25,1))return no('Das sind Milliliter oder Gramm-Rechnung ohne Umrechnung. 1 kg = 1 000 g.');return no('Noch nicht.')},
 hints:['Milchpulver: 21 % von 125 g und 30 % von 175 g.','7 Liter pro 1 000 g.'],sol:'≈ 0,55 Liter',expl:'Milchpulver: 0,21 · 125 + 0,3 · 175 = 26,25 + 52,5 = 78,75 g. 78,75 · 7 : 1 000 ≈ 0,551 Liter.',
 walk:()=>[{t:'Händisch',html:'<h3>Gramm Milchpulver, dann Liter</h3>'+HANDBTNS,fig:handStep([['0,21 · 125 + 0,30 · 175 = 78,75 g','Milchpulver in der Tafel'],['78,75 : 1 000 · 7','7 L pro kg'],['≈ 0,55 L','']])}]},
{id:'28b1',label:'b1',type:'input',gk:'AN 1.3*',
 q:'Geschmolzene Schokolade wird in einer Maschine für die Weiterverarbeitung auf die richtige Temperatur gebracht.<br>Die Funktion T: [0; 1,5] → ℝ<sup>+</sup> beschreibt dabei modellhaft die Temperatur der Schokolade in Abhängigkeit von der Zeit.<div class="formula">T(t) = –'+fr(304,27)+' · t<sup>5</sup> + '+fr(392,27)+' · t<sup>4</sup> + '+fr('1 100',27)+' · t<sup>3</sup> – 62 · t<sup>2</sup> + 45</div>t … Zeit in h, T(t) … Temperatur der Schokolade zum Zeitpunkt t in °C<br>Bis zum Zeitpunkt t<sub>1</sub> nimmt die Temperatur der Schokolade in der Maschine ab. Ab diesem Zeitpunkt nimmt die Temperatur wieder zu.<br><br><b>1)</b> Berechnen Sie die mittlere Änderungsrate der Temperatur der Schokolade im Zeitintervall [0; t<sub>1</sub>]. Geben Sie das Ergebnis in °C/min an.',
 fields:[IN('','°C/min',110,'mittlere Änderungsrate')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,-0.3,0.001))return ok('Richtig: –0,3 °C/min.');if(tol(v,-18,0.01))return no('Das sind °C pro Stunde. Gefragt ist °C pro Minute.');if(tol(v,0.3,0.001))return no('Die Temperatur nimmt ab: Das Vorzeichen ist negativ.');return no('Noch nicht. t₁ ist die Stelle mit T′(t) = 0.')},
 hints:['t₁: Tiefpunkt, T′(t₁) = 0. Mit Technologie: t₁ = 1.','(T(1) – T(0)) : 1 h, dann durch 60.'],sol:'–0,3 °C/min',expl:'T′(t) = 0 ergibt im Inneren t₁ = 1. T(1) – T(0) = –18 °C in 1 h, also –18 °C/h = –0,3 °C/min.',
 walk:()=>[{t:'Tiefpunkt',html:'<h3>Wo wechselt die Temperatur die Richtung?</h3><p>Erst fällt sie, dann steigt sie. Der Tiefpunkt ist t₁.</p><button class="btn sec sm" data-replay>Nochmal</button>',fig:el=>{const pl=P({W:640,H:300,x0:0,x1:1.55,y0:15,y1:60,l:44,r:16,t:16,b:30});const go=()=>anim(1700,k=>{let s=pl.axes([0.5,1,1.5],[20,30,40,50],'t in h','°C')+'<path d="'+pl.path(T28,0,1.5*k)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';if(k>0.7)s+='<circle cx="'+pl.sx(1)+'" cy="'+pl.sy(T28(1))+'" r="7" fill="'+AM+'"/>'+T(pl.sx(1)+10,pl.sy(T28(1))+22,'t₁ = 1, T = 27',AM,{w:700})+'<line x1="'+pl.sx(0)+'" y1="'+pl.sy(45)+'" x2="'+pl.sx(1)+'" y2="'+pl.sy(27)+'" stroke="'+AM+'" stroke-dasharray="6 5"/>';el.innerHTML=SV('Temperaturverlauf mit Tiefpunkt bei t = 1',s)});go();return go}},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['T(t) := -304/27 t^5 + 392/27 t^4 + 1100/27 t^3 - 62 t^2 + 45',''],['NLöse(T\'(t) = 0, t)','{t = -1.47, t = 0, t = 1, t = 1.5}'],['(T(1) - T(0)) / 1','-18'],['-18 / 60','-0.3']],['Funktion definieren.','Im Inneren von [0; 1,5] ist t₁ = 1 der Tiefpunkt.','Mittlere Änderungsrate in °C pro Stunde.','Umrechnen auf °C pro Minute.'])}]},
{id:'28c1',label:'c1',type:'lueck',gk:'WS 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'Vor der Markteinführung wird die neue Schokoladesorte von Testpersonen verkostet. Die Testpersonen werden in die zwei unterschiedlich großen Gruppen A und B eingeteilt. Jede Testperson bewertet die neue Schokoladesorte mit 0 bis 4 Punkten.<br>Die absoluten Häufigkeiten der Ergebnisse sind in den nachstehenden Abbildungen dargestellt.'+bars28()+'<b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die relative Häufigkeit der Bewertung mit 4 Punkten ist in der Gruppe A {1} in der Gruppe B; der Median der Ergebnisse ist in der Gruppe A {2} in der Gruppe B.',g1:['größer als','kleiner als','gleich groß wie'],g2:['größer als','kleiner als','gleich groß wie'],ans:[0,1],
 hints:['Gruppe A hat 38 Personen, Gruppe B 40.','Median: der mittlere Wert, wenn alle Bewertungen der Reihe nach aufgeschrieben werden.'],sol:'① größer als &nbsp;&nbsp; ② kleiner als',
 expl:'Je 5 Personen geben 4 Punkte, aber A ist kleiner: 5/38 ≈ 13,2 % gegen 5/40 = 12,5 %. Median A: 38 Werte, der 19. und 20. liegen bei 2. Median B: 40 Werte, der 20. und 21. liegen bei 3.',
 walk:()=>[{t:'Händisch',html:'<h3>Zählen</h3>'+HANDBTNS,fig:handStep([['A: 4 + 2 + 15 + 12 + 5 = 38, &nbsp;B: 3 + 6 + 10 + 16 + 5 = 40','Gruppengrößen'],['5/38 ≈ 13,2 % &gt; 5/40 = 12,5 %','relative Häufigkeit von 4 Punkten'],['A kumuliert: 4, 6, 21 → Median 2','19. und 20. Wert'],['B kumuliert: 3, 9, 19, 35 → Median 3','20. und 21. Wert']])}]}
]});

window.T2_2025_05=T2;
window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2025-05']={id:'2025-05',date:'08.05.2025',kind:'Haupttermin',tasks:[].concat(window.T1_2025_05.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Haupttermin 08.05.2025 (OpenMath). Aufbau wie s3.js. */
(function(){
const {cv}=PK,vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)',GRID='rgba(31,42,68,.13)';

const E={
A1:{steps:[
 {t:'Einsetzen',x:'Mit a = –4 · b wird jeder Term zu einem Term in b.',m:'a – b = –5b, &nbsp;–a/b = 4, &nbsp;a + b = –3b, &nbsp;(–a – b)<sup>2</sup> = 9b<sup>2</sup>, &nbsp;a · b = –4b<sup>2</sup>'},
 {t:'Immer natürlich?',x:'4 ist immer natürlich. 9b<sup>2</sup> ist positiv und ganz, weil b ≠ 0 ganz ist.'},
 {t:'Gegenbeispiel',x:'b = 1: –5, –3 und –4 sind negativ, also keine natürlichen Zahlen.'}]},
A2:{viz:h=>B(h,{W:460,H:240,x0:-2.6,x1:3,y0:0,y1:6,l:84,r:10,t:6,b:6,label:'Definitionsmengen auf Zahlengeraden',init:V=>{['1/(x + 1)','√(x⁻¹)','√(x – 1)','1/(x – 1)','x – 1','1/x'].forEach((t,i)=>{const y=5.4-i*0.95;V.line(-2.4,y,2.9,y,{an:'',w:1.2,c:GR});[-2,-1,0,1,2].forEach(x=>V.text(x,y,String(x).replace('-','–'),{a:'middle',dy:13,fs:8,c:GR,an:''}));V.text(-2.6,y,t,{a:'end',dx:-6,dy:4,fs:11,an:''})})}}),steps:[
 {t:'Gesucht: nur 1 verboten',x:'Ein Nenner, der genau bei x = 1 null wird, und sonst keine Einschränkung.',a:V=>{const y=5.4-3*0.95;V.line(-2.4,y,2.9,y,{c:HI,w:4});V.add('<circle cx="'+V.sx(1)+'" cy="'+V.sy(y)+'" r="6" fill="#fff" stroke="'+HI+'" stroke-width="2.4" class="an-pop" style="animation-delay:.5s"/>')}},
 {t:'Die anderen',x:'1/(x + 1) verbietet –1, 1/x verbietet 0, x – 1 verbietet nichts. Die Wurzeln verlangen x &gt; 0 bzw. x ≥ 1.',a:V=>{[[0,-1],[5,0]].forEach(q=>{const y=5.4-q[0]*0.95;V.add('<circle cx="'+V.sx(q[1])+'" cy="'+V.sy(y)+'" r="5" fill="#fff" stroke="'+PEN+'" stroke-width="2"/>')})}}]},
A3:{steps:[
 {t:'Umformen',m:'a · x = 15'},
 {t:'Fall a ≠ 0',x:'Dividieren geht: genau eine Lösung x = 15/a.'},
 {t:'Fall a = 0',x:'Links steht 0 · x = 0, rechts 15. Die Gleichung 0 = 15 ist nie erfüllt.',m:'a = 0 &nbsp;⇒&nbsp; keine reelle Lösung'}]},
A4:{steps:[
 {t:'Richtungsvektor',m:vec('PQ')+' = Q – P = '+cv(4,'–1','–1')},
 {t:'Jeder Punkt der Geraden',m:'A = P + t · '+vec('PQ')+', &nbsp;t ≠ 0 und t ≠ 1',x:'t = 0 ergibt P, t = 1 ergibt Q.'},
 {t:'Zum Beispiel t = 2',m:'A = '+cv('–1',0,3)+' + 2 · '+cv(4,'–1','–1')+' = '+cv(7,'–2',1)}]},
A5:{viz:h=>B(h,{W:360,H:280,x0:-3.6,x1:3.8,y0:-3.6,y1:3.4,l:14,r:10,t:10,b:14,label:'Gerade g mit Normalvektor',init:V=>{V.axes([-3,-2,-1,1,2,3],[-3,-2,-1,1,2,3],'x','y');V.path(x=>-1-2*x/3,-3.6,3.7,{an:''});V.pt(-3,1,{an:''});V.pt(3,-3,{an:''})}}),steps:[
 {t:'Richtung ablesen',m:cv(3,'–3')+' – '+cv('–3',1)+' = '+cv(6,'–4')+' → '+cv(3,'–2'),a:V=>{V.arrow(-3,1,0,-1,{c:PEN,w:3})}},
 {t:'Normal dazu',x:'Komponenten tauschen, ein Vorzeichen ändern.',m:vec('n')+' = '+cv(2,3),a:V=>{V.arrow(0,-1,2,2,{c:HI,w:3});V.text(2,2,'n',{c:HI,it:1,dx:6})}},
 {t:'Probe',m:'3 · 2 + (–2) · 3 = 0'}]},
A6:{viz:h=>B(h,{W:380,H:240,x0:0,x1:300,y0:0,y1:190,l:0,r:0,t:0,b:0,label:'Gang mit zwei rechtwinkeligen Dreiecken',init:V=>{[[30,170,260,170],[260,170,260,10],[30,90,180,90],[180,90,180,10]].forEach(q=>V.line(q[0],q[1],q[2],q[3],{an:'',w:1.4,c:GR}));V.line(70,170,260,31.8,{an:'',w:2});V.pt(70,170,{lab:'A',dy:-8,an:''});V.pt(180,90,{lab:'E',dx:-14,dy:16,an:''});V.pt(260,31.8,{lab:'B',dx:6,an:''});V.arc(180,90,22,180,216,{an:'',c:INK,w:1.4});V.text(150,82,'α',{it:1,fs:12,an:''})}}),steps:[
 {t:'AB in zwei Stücke',x:'E teilt AB in AE und EB. Jedes Stück ist Hypotenuse eines rechtwinkeligen Dreiecks.'},
 {t:'Oben: AE',x:'Die Gangbreite 3 m liegt dem Winkel α gegenüber.',m:'AE = '+fr(3,'sin(α)'),a:V=>{V.poly([[70,170],[70,90],[180,90]],{fill:'rgba(31,79,191,.16)',c:'none'});V.line(70,170,70,90,{c:PEN,w:3,dl:.3});V.text(74,130,'3 m',{c:PEN,fs:11,dl:.4})}},
 {t:'Unten: EB',x:'Bei E liegt derselbe Winkel α zwischen EB und der Waagrechten (Scheitelwinkel). Die Gangbreite 2 m liegt an α an.',m:'EB = '+fr(2,'cos(α)'),a:V=>{V.poly([[180,90],[260,90],[260,31.8]],{fill:'rgba(180,83,42,.18)',c:'none'});V.line(180,90,260,90,{c:HI,w:3,dl:.3});V.text(220,90,'2 m',{c:HI,fs:11,dy:-6,a:'middle',dl:.4})}},
 {t:'Zusammen',m:'AB = '+fr(3,'sin(α)')+' + '+fr(2,'cos(α)')}]},
A7:{viz:h=>B(h,{W:420,H:250,x0:-1,x1:34,y0:-0.3,y1:6,l:40,r:10,t:10,b:22,label:'Lohnsteuer in Abhängigkeit vom Einkommen',init:V=>{V.axes([11,18,31],[1.4,5.3],'E in 1 000 €','L in 1 000 €')}}),steps:[
 {t:'Bis 11 000 €',x:'Keine Lohnsteuer.',a:V=>{V.line(0,0,11,0,{c:PEN,w:3.4})}},
 {t:'11 000 € bis 18 000 €',x:'20 % vom Teil über 11 000 €. Bei 18 000 € sind das 20 % von 7 000 € = 1 400 €.',a:V=>{V.line(11,0,18,1.4,{c:PEN,w:3.4});V.pt(18,1.4,{c:PEN,lab:'1 400',dx:-40,dy:-6,dl:.6})}},
 {t:'Bis 31 000 €',x:'Dazu 30 % von 13 000 € = 3 900 €.',m:'1 400 + 3 900 = 5 300',a:V=>{V.line(18,1.4,31,5.3,{c:HI,w:3.4});V.pt(31,5.3,{c:HI,lab:'5 300',dx:-46,dy:-6,dl:.6})}},
 {t:'Kein Sprung',x:'Besteuert wird immer nur der Mehrbetrag. Der Graph ist durchgehend und knickt bei 11 000 € und 18 000 €.'}]},
A8:{viz:h=>B(h,{W:400,H:260,x0:-6,x1:2,y0:-18,y1:8,l:30,r:10,t:10,b:20,label:'Gerade mit Nullstelle bei –4',init:V=>{V.axes([-6,-4,-2,0,2],[-15,-10,-5,5],'x','f(x)')}}),steps:[
 {t:'Zwei Schritte, minus 6',x:'f(x + 2) = f(x) – 6: zwei Schritte nach rechts, 6 nach unten.',m:'k = '+fr('–6',2)+' = –3',a:V=>{V.line(-4,0,-2,0,{c:GR,d:'4 4'});V.line(-2,0,-2,-6,{c:HI,w:3,dl:.3});V.text(-2,-3,'–6',{c:HI,dx:6,w:700,dl:.5})}},
 {t:'Nullstelle',m:'f(–4) = –3 · (–4) + d = 0 &nbsp;⇒&nbsp; d = –12',a:V=>{V.pt(-4,0,{c:PEN,lab:'(–4 | 0)',dy:-8});V.path(x=>-3*x-12,-6,1.5,{c:PEN})}},
 {t:'Ergebnis',m:'f(x) = –3 · x – 12'}]},
A9:{viz:h=>B(h,{W:380,H:260,x0:-5,x1:0.5,y0:-32,y1:32,l:30,r:10,t:10,b:12,label:'Punkte der Tabellen',init:V=>{V.axes([-4,-2],[-30,-15,15,30],'x','f(x)')}}),steps:[
 {t:'Test: x · f(x)',x:'Bei f(x) = a/x ist x · f(x) = a, also für beide Zeilen gleich.'},
 {t:'Erste Tabelle',m:'(–2) · 30 = –60 = (–4) · 15 &nbsp;✓',a:V=>{V.path(x=>-60/x,-4.8,-1.9,{c:PEN});V.pt(-2,30,{c:PEN});V.pt(-4,15,{c:PEN})}},
 {t:'Fünfte Tabelle',m:'(–2) · (–24) = 48 = (–4) · (–12) &nbsp;✓',a:V=>{V.path(x=>48/x,-4.8,-1.6,{c:HI});V.pt(-2,-24,{c:HI});V.pt(-4,-12,{c:HI})}},
 {t:'Die anderen',x:'Zum Beispiel (–2) · (–20) = 40, aber (–4) · (–30) = 120.'}]},
A10:{viz:h=>B(h,{W:380,H:260,x0:-1.5,x1:6,y0:-4,y1:6,l:20,r:10,t:10,b:16,label:'Parabel mit f(0) = f(r)',init:V=>{V.axes([-1,1,2,3,4,5],[-2,2,4],'x','')}}),steps:[
 {t:'c und b',m:'f(0) = c = 1, &nbsp;f(–1) = '+fr(2,3)+' – b + 1 = 5 &nbsp;⇒&nbsp; b = –'+fr(10,3),a:V=>{V.pt(0,1,{c:PEN,lab:'(0 | 1)'});V.pt(-1,5,{c:PEN,lab:'(–1 | 5)'})}},
 {t:'f(r) = 1',x:'Gleich wie bei 0. Auf einer Parabel liegen gleiche Funktionswerte symmetrisch zum Scheitel.',a:V=>{V.path(x=>2/3*x*x-10/3*x+1,-1.3,5.9,{c:PEN});V.line(-1,1,5.6,1,{c:HI,d:'5 4',dl:.4})}},
 {t:'Rechnen',m:fr(2,3)+' · r<sup>2</sup> – '+fr(10,3)+' · r = 0 &nbsp;⇒&nbsp; r = 5',a:V=>{V.pt(5,1,{c:HI,lab:'r = 5',dy:-8})}}]},
A11:{viz:h=>B(h,{W:380,H:250,x0:-0.6,x1:4.6,y0:-0.3,y1:4.4,l:14,r:10,t:10,b:16,label:'Exponentialfunktion durch P',init:V=>{V.axes([],[],'x','f(x)',{grid:false,lab:false});V.path(x=>0.7*Math.pow(1.6,x),-0.5,4.3,{an:''})}}),steps:[
 {t:'P einsetzen',m:'f(3) = a · b<sup>3</sup> = c',a:V=>{V.pt(3,2.867,{c:PEN,lab:'P = (3 | c)',a:'end',dx:-8})}},
 {t:'Nach b auflösen',m:'b<sup>3</sup> = '+fr('c','a')+' &nbsp;⇒&nbsp; b = ∛('+fr('c','a')+')',a:V=>{V.pt(0,0.7,{c:HI,lab:'a',dx:8})}},
 {t:'Ergebnis',m:'f(x) = a · (∛('+fr('c','a')+'))<sup>x</sup>'}]},
A12:{viz:h=>B(h,{W:420,H:220,x0:0,x1:6.6,y0:-1.9,y1:1.9,l:10,r:10,t:10,b:10,label:'Zwei Sinusfunktionen',init:V=>{V.axes([],[],'x','',{grid:false,lab:false})}}),steps:[
 {t:'Amplitude',x:'a und c sind die Höhen der Ausschläge.',a:V=>{V.path(x=>Math.sin(x),0,6.4,{c:PEN});V.path(x=>1.6*Math.sin(x),0,6.4,{c:HI,dl:.4});V.text(1.57,1,'a',{c:PEN,dx:6,dy:14});V.text(1.57,1.6,'c',{c:HI,dx:6,dl:.5})}},
 {t:'Frequenz',x:'b und d: Je größer, desto mehr Schwingungen im selben Bereich. Gleiche Nullstellen heißen b = d.',a:V=>{V.path(x=>1.6*Math.sin(2*x),0,6.4,{c:HI,d:'5 4'})}},
 {t:'Zuordnen',x:'Paar 1: gleiche Nullstellen, g höher → B. Paar 2: f höher und häufiger → E. Paar 3: f höher, g häufiger → A. Paar 4: g höher und häufiger → C.'}]},
A13:{steps:[
 {t:'Ableiten',m:'f(x) = a · x<sup>b</sup> &nbsp;⇒&nbsp; f′(x) = a · b · x<sup>b – 1</sup>'},
 {t:'Vergleichen',m:'c = a · b, &nbsp;d = b – 1'},
 {t:'Ergebnis',x:'a · b = c gilt immer. Die anderen stimmen nur in Sonderfällen.'}]},
A14:{viz:h=>B(h,{W:420,H:240,x0:-0.3,x1:5,y0:-2.4,y1:3,l:12,r:10,t:10,b:10,label:'Beschleunigung und Geschwindigkeit',init:V=>{V.axes([],[],'t','',{grid:false,lab:false})}}),steps:[
 {t:'a ist die Steigung von v',x:'a &gt; 0: v steigt. a &lt; 0: v fällt. Je größer |a|, desto steiler.'},
 {t:'Beispiel 2',x:'a fällt von 2 auf 0: v steigt, aber immer flacher.',a:V=>{V.path(t=>2-0.4*t,0,4.6,{c:GR});V.text(0.2,2,'a',{c:GR,dx:6});V.path(t=>2.6*(1-Math.exp(-0.7*t)),0,4.6,{c:PEN,dl:.4});V.text(4.4,2.5,'v',{c:PEN,dy:-6,dl:.6})}},
 {t:'Zuordnung',x:'a wächst von 0 → D. a fällt auf 0 → A. a negativ, gegen 0 → C. a konstant negativ → F.'}]},
A15:{viz:h=>B(h,{W:360,H:300,x0:-5,x1:5,y0:-5,y1:5,l:10,r:10,t:10,b:10,label:'Sattelpunkt bei (1 | 2)',init:V=>{V.axes([-4,-2,2,4],[-4,-2,2,4],'x','f(x)')}}),steps:[
 {t:'Was die Bedingungen sagen',x:'f(1) = 2: der Punkt. f′(1) = 0: waagrechte Tangente. f″(1) = 0: Wendestelle.',a:V=>{V.pt(1,2,{c:PEN,lab:'(1 | 2)'});V.line(0,2,2,2,{c:PEN,w:2.4,dl:.3})}},
 {t:'Sattelpunkt',x:'Der Graph wird bei (1 | 2) kurz waagrecht und läuft weiter in dieselbe Richtung.',a:V=>{V.path(x=>2+0.5*(x-1)**3,-1.2,3.6,{c:HI,w:3})}},
 {t:'Auch richtig',x:'Gespiegelt, also von links oben nach rechts unten.',a:V=>{V.path(x=>2-0.5*(x-1)**3,-1.2,3.6,{c:GR,d:'5 4'})}}]},
A16:{viz:h=>B(h,{W:380,H:250,x0:-0.2,x1:2.3,y0:0,y1:4,l:16,r:10,t:10,b:16,label:'Ober- und Untersumme',init:V=>{V.axes([1,2],[],'x','',{grid:false});V.path(x=>1+2.6*Math.sin(Math.PI*x/2)**1.4,0,2,{an:''})}}),steps:[
 {t:'Untersumme',x:'Auf [0; 1] ist f(0) der kleinste Wert, auf [1; 2] ist es f(2).',m:I2('≥')+' 1 · f(0) + 1 · f(2)',a:V=>{V.poly([[0,0],[1,0],[1,1],[0,1]],{fill:'rgba(31,79,191,.25)',c:PEN});V.poly([[1,0],[2,0],[2,1],[1,1]],{fill:'rgba(31,79,191,.25)',c:PEN,dl:.3})}},
 {t:'Obersumme',x:'Der größte Wert überhaupt ist f(1).',m:I2('≤')+' 2 · f(1)',a:V=>{V.poly([[0,0],[2,0],[2,3.6],[0,3.6]],{c:HI,w:2.4})}}]},
A17:{steps:[
 {t:'Konstanter Faktor',x:'b ist eine Zahl. Sie darf vor das Integral.',m:'∫<sub>a</sub><sup>b</sup> b · f(x) dx = b · (F(b) – F(a))'},
 {t:'Die Fallen',x:'∫ x dx ist x<sup>2</sup>/2, nicht x. Bei f(b · x) fehlt der Faktor 1/b. Produkte und Kehrwerte darf man nicht einzeln integrieren.'}]},
A18:{viz:h=>B(h,{W:400,H:250,x0:0,x1:6,y0:0,y1:3,l:24,r:10,t:10,b:20,label:'Fläche unter der Beschleunigung',init:V=>{V.axes([1,2,3,4,5],[1,2],'t in s','a(t)');V.path(t=>-0.1*t*t+t,0,6,{an:''})}}),steps:[
 {t:'Zuwachs der Geschwindigkeit',x:'Die Fläche unter a von 0 bis 5 ist der Zuwachs der Geschwindigkeit.',m:'∫<sub>0</sub><sup>5</sup> a(t) dt ≈ 8,33',a:V=>{V.area(t=>-0.1*t*t+t,0,5,{fill:'rgba(180,83,42,.3)'})}},
 {t:'Startwert dazu',m:'v(5) = 15 + 8,33 ≈ 23,3 m/s'}]},
A19:{viz:h=>B(h,{W:420,H:150,x0:0,x1:100,y0:0,y1:4,l:60,r:10,t:6,b:16,label:'Prozentstreifen der Gruppen',init:V=>{[['A',[30,60],3],['B',[20,70],1.4]].forEach(r=>{const b=[0].concat(r[1],[100]);[0,1,2].forEach(k=>V.poly([[b[k],r[2]-0.5],[b[k+1],r[2]-0.5],[b[k+1],r[2]+0.5],[b[k],r[2]+0.5]],{an:'',fill:['#D7DAE0','#9AA0AA','#5A606A'][k],c:INK,w:.8}));V.text(0,r[2],'Gruppe '+r[0],{dx:-6,a:'end',dy:4,fs:11,an:''})})}}),steps:[
 {t:'Anteile',m:'A: 30 %, 30 %, 40 % &nbsp; B: 20 %, 50 %, 30 %'},
 {t:'Modus',x:'Der breiteste Abschnitt: A bei 2, B bei 1.',m:'Modus A &gt; Modus B',a:V=>{V.poly([[60,2.5],[100,2.5],[100,3.5],[60,3.5]],{c:HI,w:3});V.poly([[20,0.9],[70,0.9],[70,1.9],[20,1.9]],{c:HI,w:3,dl:.3})}},
 {t:'Mittel',m:'A: 0,3 + 2 · 0,4 = 1,1 &nbsp; B: 0,5 + 2 · 0,3 = 1,1',x:'Gleich groß.'}]},
A20:{viz:h=>B(h,{W:420,H:250,x0:14,x1:36,y0:0,y1:0.095,l:36,r:10,t:10,b:22,label:'Histogramm der Temperaturen',init:V=>{V.axes([15,20,25,30,35],[0.02,0.04,0.06,0.08],'T in °C','')}}),steps:[
 {t:'Relative Häufigkeiten',m:'9/30 = 0,3, &nbsp;12/30 = 0,4, &nbsp;9/30 = 0,3'},
 {t:'Höhe = Anteil : Breite',m:'0,3 : 10 = 0,03, &nbsp;0,4 : 5 = 0,08, &nbsp;0,3 : 5 = 0,06',a:V=>{[[15,25,0.03],[25,30,0.08],[30,35,0.06]].forEach((r,i)=>V.poly([[r[0],0],[r[1],0],[r[1],r[2]],[r[0],r[2]]],{fill:'rgba(31,79,191,.22)',c:PEN,an:'growy',dl:i*.3}))}},
 {t:'Falle',x:'Die erste Klasse ist doppelt so breit. Mit Höhe 0,3 wäre ihre Fläche zehnmal zu groß.'}]},
A21:{steps:[
 {t:'Summe aus Mittel',x:'Mittel mal Anzahl ergibt die Summe.',m:'x<sub>1</sub> + … + x<sub>6</sub> = 6 · a, &nbsp;x<sub>1</sub> + … + x<sub>10</sub> = 10 · b'},
 {t:'Differenz',m:'x<sub>7</sub> + x<sub>8</sub> + x<sub>9</sub> + x<sub>10</sub> = 10 · b – 6 · a'}]},
A22:{viz:h=>B(h,{W:420,H:130,x0:0,x1:80,y0:0,y1:3,l:10,r:10,t:6,b:6,label:'Mögliche Anzahlen n',init:V=>{V.line(0,1.5,80,1.5,{an:'',w:1.4});[0,20,40,60,80].forEach(x=>V.text(x,1.5,String(x),{a:'middle',dy:16,fs:10,an:''}))}}),steps:[
 {t:'Schätzwert',m:'p = '+fr('n',300)},
 {t:'Grenzen',m:'0,12 · 300 = 36, &nbsp;0,2 · 300 = 60',a:V=>{V.line(36,1.5,60,1.5,{c:HI,w:6});V.pt(36,1.5,{c:HI,lab:'36',a:'middle',dx:0,dy:-10});V.pt(60,1.5,{c:HI,lab:'60',a:'middle',dx:0,dy:-10,dl:.3})}}]},
A23:{viz:h=>B(h,{W:380,H:230,x0:-0.6,x1:4.6,y0:0,y1:0.42,l:30,r:10,t:10,b:20,label:'Verteilung von X',init:V=>{V.axes([0,1,2,3,4],[0.1,0.2,0.3,0.4],'k','');[1,4,0,4,1].forEach((n,k)=>{if(n)V.bar(k,0.6,n/16,{an:'',op:.55})})}}),steps:[
 {t:'Summe 1',m:'1 – '+fr('1 + 4 + 4 + 1',16)+' = '+fr(6,16),a:V=>{V.bar(2,0.6,6/16,{c:HI,op:.9});V.text(2,6/16,'6/16',{a:'middle',dy:-6,c:HI,w:600,dl:.4})}},
 {t:'Bekannte Form',x:'Das ist die Binomialverteilung mit n = 4 und p = 0,5: (4 über 2) = 6.'}]},
A24:{steps:[
 {t:'Ein Pfad',x:'Ein Erfolg, 19 Misserfolge in einer bestimmten Reihenfolge.',m:'p · (1 – p)<sup>19</sup>'},
 {t:'Alle Pfade',x:'Der Erfolg kann bei jedem der 20 Versuche liegen.',m:'20 · p · (1 – p)<sup>19</sup>'}]}
};
function I2(r){return '∫<sub>0</sub><sup>2</sup> f(x) dx '+r}
const TD=window.TERMDATA&&window.TERMDATA['2025-05'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
