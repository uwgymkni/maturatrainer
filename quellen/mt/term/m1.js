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
