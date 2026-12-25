/* Maturatrainer · Probematura Haupttermin 3. Mai 2022, Teil 1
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
/* Hermite-Kurve durch Knoten [x, y, Steigung] */
const HM=K=>x=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const [x0,y0,m0]=K[i],[x1,y1,m1]=K[i+1],h=x1-x0,t=(x-x0)/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*y0+(t3-2*t2+t)*h*m0+(-2*t3+3*t2)*y1+(t3-t2)*h*m1};
const relP=(s,vars)=>{const t=String(s||'').replace(/≥|>=|=>/g,'≥').replace(/≤|<=|=</g,'≤');const m=t.match(/^(.*?)(≥|≤|>|<)(.*)$/);if(!m||/[≥≤<>]/.test(m[3]))return null;const L=Ex(m[1],vars),R=Ex(m[3],vars);if(!L||!R)return null;const op=m[2];return V=>{const a=L(V),b=R(V),e=1e-9;return op==='≥'?a>=b-e:op==='≤'?a<=b+e:op==='>'?a>b+e:a<b-e}};
const sv=(w,h,inner)=>'<svg viewBox="0 0 '+w+' '+h+'" style="width:100%;max-width:'+w+'px;display:block;margin:auto">'+inner+'</svg>';
const ln=(x1,y1,x2,y2,c,w,da)=>'<line x1="'+(+x1).toFixed(1)+'" y1="'+(+y1).toFixed(1)+'" x2="'+(+x2).toFixed(1)+'" y2="'+(+y2).toFixed(1)+'" stroke="'+(c||INK)+'" stroke-width="'+(w||1.4)+'"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';
const VL=(x,y,l,c)=>tx(x,y,l,{it:1,fs:12,c})+'<path d="M'+(x+1)+' '+(y-13)+'h7m-3 -2.5l3 2.5l-3 2.5" fill="none" stroke="'+(c||INK)+'" stroke-width="1.1"/>';

const nP=s=>num(String(s||'').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(/€|euro/gi,''));
const vF=s=>{let v=nP(s);if(isNaN(v)){const f=Ex(s,[]);v=f?f({}):NaN}return v};
const AS=' <span class="b6" style="font-size:12px;opacity:.75">';

/* 1 */
T1.push({nr:1,title:'Werte von Termen',items:[{id:'A1',type:'mc',gk:'AG 2.1*',
 q:'Nachstehend sind fünf Terme mit a ∈ ℝ und a &lt; 0 gegeben.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Terme an, deren Wert auf jeden Fall positiv ist.',
 opts:[fr('a – 1','a'),fr('1 – 2 · a','a'),fr('a','1 – a'),'a<sup>2</sup> – 1','–a'],right:[0,4],
 hints:['Setzen Sie probeweise a = –1 und a = –0,5 ein.','Minus durch Minus ist Plus.'],sol:fr('a – 1','a')+' und –a',
 expl:'Für a &lt; 0 ist a – 1 negativ, durch das negative a geteilt also positiv. –a ist positiv. 1 – 2a ist positiv, durch a negativ. a/(1 – a) ist negativ durch positiv. a² – 1 hängt davon ab, ob |a| größer als 1 ist.'}]});

/* 2 */
T1.push({nr:2,title:'Quadratische Gleichung',items:[{id:'A2',type:'input',gk:'AG 2.3',
 q:'Gegeben ist die folgende quadratische Gleichung in der Variablen x:<div class="formula">3 · x<sup>2</sup> + a = 2 · x<sup>2</sup> + 6 · x – 4 &nbsp; mit a ∈ ℝ</div><b>Aufgabenstellung:</b><br>Ermitteln Sie alle Werte von a, für die die gegebene Gleichung zwei verschiedene Lösungen in ℝ hat.',
 fields:[IN('Bedingung für a:','',160,'Bedingung',{text:1,ph:'z. B. a < …'})],
 grade:a=>{const s=String((a.v||[])[0]||'');const R=relP(s,['a']);const T=[[4,true],[4.9,true],[-10,true],[5,false],[6,false]];if(R&&T.every(([x,w])=>R({a:x})===w))return ok('Richtig: a &lt; 5.');if(/\(\s*-\s*∞\s*[;,]\s*5\s*\)|\]\s*-\s*∞\s*[;,]\s*5\s*\[/.test(s))return ok('Richtig: a ∈ (–∞; 5).');if(R&&R({a:5}))return no('Bei a = 5 gibt es nur eine Lösung (x = 3). Zwei verschiedene: a &lt; 5.');if(R&&R({a:6}))return no('Umgekehrt: Für große a gibt es keine Lösung.');return no('Noch nicht. Erst auf x² – 6x + (a + 4) = 0 bringen, dann Diskriminante.')},
 hints:['Alles auf eine Seite: x² – 6x + a + 4 = 0.','Zwei Lösungen: 9 – (a + 4) &gt; 0.'],sol:'a &lt; 5',
 expl:'Umgeformt ergibt sich x² – 6x + a + 4 = 0, also x = 3 ± √(9 – a – 4). Unter der Wurzel muss eine positive Zahl stehen: 5 – a &gt; 0.'}]});

/* 3 */
T1.push({nr:3,title:'Punkt einer Geraden',items:[{id:'A3',type:'input',gk:'AG 3.4*',
 q:'Gegeben sind die Gerade g in ℝ<sup>3</sup> mit g: X = '+cv(1,2,'–5')+' + s · '+cv('–3',7,2)+', s ∈ ℝ, und der Punkt A = '+cv(10,'–19','a')+', a ∈ ℝ.<br>Der Punkt A liegt auf der Geraden g.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie a.',
 fields:[IN('<span class="b6">a =</span>','',70,'a')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v===-11)return ok('Richtig: s = –3, a = –5 + 2 · (–3) = –11.');if(v===1)return no('Mit s = 3 gerechnet. Aus 1 – 3s = 10 folgt s = –3.');if(v===-5)return no('Das ist nur die Stützpunktkoordinate. Dazu kommt s · 2.');return no('Noch nicht. s aus der ersten Zeile, dann in die dritte einsetzen.')},
 hints:['Erste Zeile: 1 – 3s = 10 ⇒ s = –3.','Dritte Zeile: a = –5 + 2s.'],sol:'a = –11',
 expl:'Aus der ersten Koordinate folgt s = –3. Die zweite Koordinate passt: 2 + 7 · (–3) = –19. In der dritten ergibt sich a = –5 – 6 = –11.'}]});

/* 4 */
T1.push({nr:4,title:'Normalvektoren',items:[{id:'A4',type:'mc',gk:'AG 3.5*',
 q:'Gegeben ist der Vektor '+vec('v')+' = '+cv(7,'–3 · a')+' mit a &gt; 1.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Vektoren an, die normal auf '+vec('v')+' stehen.',
 opts:[cv('–3 · a',7),cv('1,5 · a','3,5'),cv('–6 · a<sup>2</sup>','–14 · a'),cv('1,5','3,5 · a'),cv('9 · a<sup>2</sup>','–21 · a')],right:[1,2],
 hints:['Normal heißt: Skalarprodukt 0.','7 · x – 3a · y = 0 prüfen.'],sol:cv('1,5 · a','3,5')+' und '+cv('–6 · a<sup>2</sup>','–14 · a'),
 expl:'7 · 1,5a – 3a · 3,5 = 0 und 7 · (–6a²) – 3a · (–14a) = 0. Bei '+cv('–3 · a',7)+' ergibt sich –42a, bei '+cv('1,5','3,5 · a')+' 10,5 – 10,5a², bei '+cv('9 · a<sup>2</sup>','–21 · a')+' 126a². Wegen a &gt; 1 ist keiner dieser Werte 0.'}]});

/* 5 */
function fig5(){let s='<path d="M20 120 L240 30 L290 120 Z" fill="none" stroke="'+INK+'" stroke-width="1.8"/>'+ln(240,30,240,120,INK,1.2)+'<path d="M232 120 v-8 h8" fill="none" stroke="'+INK+'"/><circle cx="236" cy="116" r="1.2" fill="'+INK+'"/>'+tx(120,68,'b',{it:1})+tx(272,70,'a',{it:1})+tx(232,80,'h',{it:1,a:'end'})+tx(46,116,'α',{it:1})+tx(278,116,'β',{it:1,a:'end'})+ln(20,135,240,135,INK,1)+ln(240,135,290,135,INK,1)+ln(20,150,290,150,INK,1)+tx(130,131,'q',{it:1,a:'middle'})+tx(265,131,'p',{it:1,a:'middle'})+tx(155,147,'c',{it:1,a:'middle'});return box(310,160,s,'Dreieck mit Höhe h, unterteilt in q und p')}
T1.push({nr:5,title:'Berechnungen am Dreieck',items:[{id:'A5',type:'zuord',gk:'AG 4.1*',pm:'[0 / ½ / 1 P.]',
 q:'Die nachstehende Abbildung zeigt ein Dreieck, das durch die Höhe h in zwei rechtwinkelige Dreiecke unterteilt wird.'+fig5()+'<b>Aufgabenstellung:</b><br>Ordnen Sie den vier Längen jeweils den zutreffenden Ausdruck zur Berechnung aus A bis F zu.',
 rows:[['a','B'],['b','F'],['c','E'],['h','D']],
 opts:[['A','b · cos(α)'],['B',fr('p','cos(β)')],['C',fr('h','tan(β)')],['D','q · tan(α)'],['E','q + '+fr('h','tan(β)')],['F',fr('q','cos(α)')]],
 hints:['Im linken Dreieck: Ankathete von α ist q, Hypotenuse ist b.','c = q + p, und p = h/tan(β).'],sol:'a → B, b → F, c → E, h → D',
 expl:'Rechts: cos(β) = p/a, also a = p/cos(β), und tan(β) = h/p, also p = h/tan(β). Links: cos(α) = q/b, also b = q/cos(α), und tan(α) = h/q, also h = q · tan(α). c = q + p. b · cos(α) wäre q, h/tan(β) wäre p.'}]});

/* 6 */
T1.push({nr:6,title:'Intervalle',items:[{id:'A6',type:'mc',gk:'AG 4.2*',
 q:'Gegeben sind sechs verschiedene Intervalle.<br>Für alle Winkel α aus einem dieser Intervalle gilt: sin(α) ≥ 0 und sin(α) ≠ 1.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie das zutreffende Intervall an.',
 opts:['[270°; 360°)','[90°; 180°]','(0°; 180°)','[0°; 90°)','(90°; 270°]','[180°; 270°]'],right:[3],
 hints:['sin(α) ≥ 0 im ersten und zweiten Quadranten.','sin(90°) = 1 muss ausgeschlossen sein.'],sol:'[0°; 90°)',
 expl:'Im ersten Quadranten ist der Sinus nicht negativ, und die 90° sind ausgeschlossen. [90°; 180°] und (0°; 180°) enthalten 90°, die anderen Intervalle enthalten negative Sinuswerte.'}]});

/* 7 */
T1.push({nr:7,title:'Eigenschaften reeller Funktionen',items:[{id:'A7',type:'zuord',gk:'FA 1.5*',pm:'[0 / ½ / 1 P.]',
 q:'Nachstehend sind Eigenschaften einer reellen Funktion f angegeben.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Eigenschaften jeweils die zutreffende Aussage aus A bis F zu.',
 rows:[['Für alle x ∈ ℝ gilt: f(x) = f(–x).','B'],['Für ein bestimmtes m ∈ ℝ<sup>+</sup> gilt: f(x + m) = f(x) für alle x ∈ ℝ.','E'],['Für alle x<sub>1</sub>, x<sub>2</sub> ∈ ℝ mit x<sub>1</sub> &lt; x<sub>2</sub> gilt: f(x<sub>1</sub>) &gt; f(x<sub>2</sub>).','D'],['Für alle x ∈ ℝ gilt: f(x) ≠ 0.','F']],
 opts:[['A','f ist streng monoton steigend.'],['B','Der Graph von f ist symmetrisch zur senkrechten Achse.'],['C','Der Graph von f hat eine Asymptote.'],['D','f ist streng monoton fallend.'],['E','f ist periodisch.'],['F','Der Graph von f hat keinen Schnittpunkt mit der x-Achse.']],
 hints:['f(x) = f(–x): gleicher Wert links wie rechts.','Kleineres x, größerer Wert: fallend.'],sol:'B, E, D, F',
 expl:'f(x) = f(–x) heißt symmetrisch zur senkrechten Achse. f(x + m) = f(x) beschreibt eine Periode. Größeres x, kleinerer Wert: streng monoton fallend. f(x) ≠ 0: keine Nullstelle, also kein Schnittpunkt mit der x-Achse.'}]});

/* 8 */
T1.push({nr:8,title:'Lineare Funktion',items:[{id:'A8',type:'lueck',both:true,gk:'FA 2.2*',
 q:'Gegeben ist die lineare Funktion f: ℝ → ℝ mit f(x) = k · x + d und k, d ∈ ℝ.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass auf jeden Fall eine richtige Aussage entsteht.',
 sentence:'Für alle x ∈ ℝ gilt: {1} = {2}.',
 g1:['f(x + 1)','f(x + 2)','f(x + 1) + f(x + 1)'],g2:['f(x) + 2 · k','f(x) + d','2 · f(x) + 2'],ans:[1,0],
 hints:['Ein Schritt nach rechts: der Funktionswert ändert sich um k.','Zwei Schritte: um 2k.'],sol:'f(x + 2) = f(x) + 2 · k',
 expl:'f(x + 2) = k(x + 2) + d = kx + d + 2k = f(x) + 2k. Die anderen Kombinationen gelten nur für spezielle k oder d.'}]});

/* 9 */
T1.push({nr:9,title:'Indirekte Proportionalität',items:[{id:'A9',type:'mc',gk:'FA 3.4*',
 q:'Gegeben sind sechs Zuordnungen mit x ∈ ℝ<sup>+</sup>.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie diejenige Zuordnung an, die eine indirekte Proportionalität beschreibt.',
 opts:['x ↦ 3 – x','x ↦ –'+fr('x',3),'x ↦ '+fr(3,'x<sup>2</sup>'),'x ↦ 3 · x<sup>–1</sup>','x ↦ 3<sup>–x</sup>','x ↦ x<sup>–3</sup>'],right:[3],
 hints:['Indirekt proportional: f(x) = a/x.','x<sup>–1</sup> = 1/x.'],sol:'x ↦ 3 · x<sup>–1</sup>',
 expl:'3 · x⁻¹ = 3/x: Verdoppelt sich x, halbiert sich der Wert. 3/x² und x⁻³ fallen schneller, 3 – x und –x/3 sind linear, 3⁻ˣ ist exponentiell.'}]});

/* 10 */
T1.push({nr:10,title:'Ungerade Funktion',items:[{id:'A10',type:'input',gk:'FA 3.2',
 q:'Für die Funktion f: ℝ → ℝ mit f(x) = a · x<sup>n</sup> (a ∈ ℝ, a ≠ 0) mit ungeradem n ∈ ℕ ist die nachstehende Wertetabelle gegeben.<table class="tbl"><tr><td>x</td><td>–2</td><td>0</td><td>2</td></tr><tr><td>f(x)</td><td>v</td><td>0</td><td>w</td></tr></table>Dabei sind v, w ∈ ℝ.<br><br><b>Aufgabenstellung:</b><br>Geben Sie den Zusammenhang zwischen v und w in Form einer Gleichung an.',
 fields:[IN('','',160,'Gleichung',{text:1,ph:'mit v und w'})],
 grade:a=>{const p=String((a.v||[])[0]||'').split('=');if(p.length!==2)return no('Schreiben Sie eine Gleichung mit „=“.');const f=Ex('('+p[0]+')-('+p[1]+')',['v','w']);if(!f)return no('Die Gleichung kann ich nicht lesen. Verwenden Sie v und w.');const z=V=>Math.abs(f(V))<1e-9;
   if(z({v:3,w:-3})&&z({v:-2,w:2})&&!z({v:1,w:1})&&!z({v:2,w:0}))return ok('Richtig: v = –w.');if(z({v:3,w:3})&&!z({v:1,w:-1}))return no('Das gilt bei geraden Hochzahlen. Bei ungeraden ist f(–2) = –f(2).');return no('Noch nicht. Was passiert mit (–2)ⁿ, wenn n ungerade ist?')},
 hints:['(–2)<sup>n</sup> = –2<sup>n</sup>, wenn n ungerade ist.','Also f(–2) = –f(2).'],sol:'v = –w',
 expl:'Bei ungeradem n ist (–2)ⁿ = –(2ⁿ). Damit ist f(–2) = –f(2), also v = –w.'}]});

/* 11 */
T1.push({nr:11,title:'Halbwertszeit',items:[{id:'A11',type:'mc',gk:'FA 5.5*',
 q:'Die Halbwertszeit einer bestimmten radioaktiven Substanz beträgt T Jahre.<br>Die nach t Jahren vorhandene Menge der radioaktiven Substanz wird mit m(t) bezeichnet.<br>Es gilt: m(0) &gt; 0.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Gleichungen an.',
 opts:['m(T) = '+fr(1,2)+' · m(0)','m(2 · T) = 0','m(3 · T) = '+fr(7,8)+' · m(0)','m(4 · T) = '+fr(1,4)+' · m(T)','m(5 · T) = '+fr(1,2)+' · m(4 · T)'],right:[0,4],
 hints:['Nach jeder Halbwertszeit halbiert sich die Menge.','Von T bis 4T sind es drei Halbwertszeiten.'],sol:'m(T) = ½ · m(0) und m(5T) = ½ · m(4T)',
 expl:'Jede Halbwertszeit halbiert die Menge. Von 4T bis 5T ist es eine Halbwertszeit. Nach 2T ist ein Viertel übrig, nicht 0. Nach 3T ist ein Achtel übrig, nicht sieben Achtel. Von T bis 4T sind es drei Halbierungen: ein Achtel.'}]});

/* 12 */
T1.push({nr:12,title:'Töne',items:[{id:'A12',type:'lueck',gk:'FA 6.2*',pm:'[0 / ½ / 1 P.]',
 q:'Die Funktionen f, g und h beschreiben jeweils in Abhängigkeit von der Zeit t (in Sekunden) Schwingungen, die Töne erzeugen.<br>Dabei gilt:<br>f(t) = sin(600 · t)<br>g(t) = '+fr(5,4)+' · sin(800 · t)<br>h(t) = '+fr(6,5)+' · sin(500 · t)<br>Die Lautstärke eines Tons ist umso höher, je größer die Amplitude (maximale Auslenkung) der zugehörigen Schwingung ist.<br>Ein Ton ist umso höher, je höher die Frequenz (Anzahl der Schwingungen pro Sekunde) der zugehörigen Schwingung ist.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Schwingung, die den Ton mit der höchsten Lautstärke erzeugt, wird durch die Funktion {1} beschrieben; die Schwingung, die den tiefsten Ton erzeugt, wird durch die Funktion {2} beschrieben.',
 g1:['f','g','h'],g2:['f','g','h'],ans:[1,2],
 hints:['Amplituden: 1, 5/4 = 1,25 und 6/5 = 1,2.','Die Zahl in der Klammer bestimmt die Frequenz: kleinste Zahl, tiefster Ton.'],sol:'(1) g, (2) h',
 expl:'Die größte Amplitude hat g mit 1,25. Die kleinste Frequenz hat h mit dem Faktor 500, also den tiefsten Ton.'}]});

/* 13 */
T1.push({nr:13,title:'Körpermasse eines Babys',items:[{id:'A13',type:'input',gk:'AN 1.1*',
 q:'Die Körpermasse von Babys in den ersten 6 Lebenswochen kann näherungsweise mithilfe der Funktion G: [0; 6] → ℝ mit G(t) = G<sub>0</sub> + 190 · t modelliert werden.<br>t … Zeit nach der Geburt in Wochen<br>G(t) … Körpermasse eines Babys zur Zeit t in g<br>G<sub>0</sub> … Körpermasse eines Babys bei der Geburt in g<br>Nora hat bei ihrer Geburt eine Körpermasse von 3 200 g.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie mithilfe der Funktion G die relative Änderung der Körpermasse von Nora von der Geburt bis 6 Wochen nach der Geburt in Prozent.',
 fields:[IN('','%',90,'relative Änderung')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-35.625)<0.05)return ok('Richtig: 1 140 : 3 200 = 0,35625, also 35,625 %.');if(Math.abs(v-0.35625)<0.0005)return no('Das ist der Anteil. Gefragt ist die Angabe in Prozent.');if(Math.abs(v-1140)<0.5)return no('Das ist die absolute Änderung in g. Relativ: durch 3 200.');if(Math.abs(v-135.625)<0.05)return no('Das ist der neue Wert in Prozent des alten. Die Änderung ist 35,625 %.');return no('Noch nicht. (G(6) – G(0)) : G(0).')},
 hints:['Zunahme in 6 Wochen: 6 · 190 g.','Relativ: durch die Geburtsmasse 3 200 g.'],sol:fr('6 · 190','3 200')+' = 0,35625 ⇒ 35,625 %',
 expl:'Nora nimmt in 6 Wochen 1 140 g zu. Bezogen auf 3 200 g sind das 35,625 %.'}]});

/* 14 */
const s14=t=>0.05*t*t;
function fig14(sol){const pl=P({W:300,H:220,x0:-0.3,x1:5.6,y0:-0.05,y1:1.38,l:34,r:8,t:8,b:20});let s='';for(let x=1;x<=5;x++)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(1.3),GRID,1);for(let y=0.2;y<1.3;y+=0.2)s+=ln(pl.sx(0),pl.sy(y),pl.sx(5.5),pl.sy(y),GRID,1);
 s+=pl.axes([1,2,3,4,5],[0.2,0.4,0.6,0.8,1,1.2],'t in s','s(t) in m',true).replace(/>0\.(\d)</g,'>0,$1<').replace(/>1\.2</g,'>1,2<')+'<path d="'+pl.path(s14,0,5.15)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(3.4),pl.sy(0.66),'s',{it:1});
 if(sol)s+=ln(pl.sx(0),pl.sy(0),pl.sx(4),pl.sy(0.8),OKC,2,'5 4')+ln(pl.sx(1),pl.sy(0.05),pl.sx(3),pl.sy(0.45),OKC,2.4);return box(300,220,s,'Zeit-Weg-Funktion s')}
T1.push({nr:14,title:'Mittlere Geschwindigkeit',items:[{id:'A14',type:'input',gk:'AN 1.3*',
 q:'Gegeben ist der Graph der Zeit-Weg-Funktion s eines bewegten Körpers. Die Zeit t wird in Sekunden und der Weg s(t) in Metern angegeben.'+fig14()+'<b>Aufgabenstellung:</b><br>Ermitteln Sie den Zeitpunkt t<sub>1</sub> so, dass die mittlere Geschwindigkeit des Körpers in den Intervallen [0; 4] und [1; t<sub>1</sub>] jeweils gleich hoch ist.',
 fields:[IN('<span class="b6">t<sub>1</sub> =</span>','Sekunden',70,'t1')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v>=2.8&&v<=3.2)return ok('Richtig: t₁ = 3 s. Die Sekante von 1 bis 3 ist parallel zu der von 0 bis 4.');if(v>=4.8&&v<=5.2)return no('Das wäre ein um 1 verschobenes Intervall gleicher Länge. Die Steigung muss gleich sein, nicht die Länge.');return no('Noch nicht. Mittlere Geschwindigkeit in [0; 4]: 0,8 : 4 = 0,2 m/s. Suchen Sie die Sekante ab t = 1 mit derselben Steigung.')},
 hints:['In [0; 4]: (0,8 – 0) : 4 = 0,2 m/s.','Ab (1 | 0,05) eine Gerade mit Steigung 0,2: Wo trifft sie den Graphen?'],sol:'t<sub>1</sub> = 3 s',solFig(d){d.innerHTML=fig14(true)},
 expl:'In [0; 4] legt der Körper 0,8 m zurück, im Mittel 0,2 m/s. Von t = 1 (0,05 m) bis t = 3 (0,45 m) sind es 0,4 m in 2 s, ebenfalls 0,2 m/s.'}]});

/* 15 */
T1.push({nr:15,title:'Regeln des Differenzierens',items:[{id:'A15',type:'mc',gk:'AN 2.1*',
 q:'Gegeben sind die zwei differenzierbaren Funktionen f und g und die positive reelle Zahl a.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Funktionen an, die auf jeden Fall mit (a<sup>2</sup> · (f + g))′ übereinstimmen.',
 opts:['2 · a · f′ + 2 · a · g′','a<sup>2</sup> · f′ + a<sup>2</sup> · g′','2 · a · (f + g)′','a<sup>2</sup> · (f + g)′','f′ + g′'],right:[1,3],
 hints:['a² ist eine Konstante, kein x darin.','Konstanter Faktor bleibt stehen, Summe wird gliedweise abgeleitet.'],sol:'a² · f′ + a² · g′ und a² · (f + g)′',
 expl:'Abgeleitet wird nach x, a² ist ein konstanter Faktor und bleibt. (f + g)′ = f′ + g′. Wer a² nach a ableitet, landet fälschlich bei 2a.'}]});

/* 16 Konstruktion F */
const G16={U:24,ox:30,oy:14,y1:8,y0:-8};
const F16=x=>x<=4?x:4+(x-4)-(x-4)*(x-4)/8;
const pAt=(p,x)=>{if(!p||p.length<2)return NaN;for(let i=0;i<p.length-1;i++){const [a,b]=[p[i],p[i+1]];if(x>=a[0]&&x<=b[0])return b[0]===a[0]?b[1]:a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return NaN};
function fig16(p,sol){const {U,ox,oy,y1,y0}=G16,X=x=>ox+x*U,Y=y=>oy+(y1-y)*U,W=ox+8*U+24,H=oy+(y1-y0)*U+24;let s='<svg viewBox="0 0 '+W+' '+H+'" style="max-width:'+W+'px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="Graph von f, Platz für F">';
 for(let i=0;i<=8;i++)s+='<line x1="'+X(i)+'" y1="'+Y(y0)+'" x2="'+X(i)+'" y2="'+Y(y1)+'" stroke="'+GRID+'"/>';for(let j=y0;j<=y1;j++)s+='<line x1="'+X(0)+'" y1="'+Y(j)+'" x2="'+X(8)+'" y2="'+Y(j)+'" stroke="'+GRID+'"/>';
 s+='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(8.5)+'" y2="'+Y(0)+'" stroke="'+INK+'" stroke-width="1.3"/><line x1="'+X(0)+'" y1="'+Y(y0)+'" x2="'+X(0)+'" y2="'+Y(y1+0.4)+'" stroke="'+INK+'" stroke-width="1.3"/>';for(let i=1;i<=8;i++)s+=tx(X(i),Y(0)+13,i,{a:'middle',fs:9});for(let j=y0;j<=y1;j+=2)if(j)s+=tx(X(0)-4,Y(j)+3,String(j).replace('-','–'),{a:'end',fs:9});
 s+=tx(X(0)+5,Y(y1)+4,'f(x), F(x)',{it:1,fs:10})+'<polyline points="'+X(0)+','+Y(1)+' '+X(4)+','+Y(1)+' '+X(8)+','+Y(0)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+[[0,1],[4,1],[8,0]].map(q=>'<circle cx="'+X(q[0])+'" cy="'+Y(q[1])+'" r="3" fill="'+INK+'"/>').join('')+tx(X(2.6),Y(1)-6,'f',{it:1});
 if(sol){let d='';for(let i=0;i<=80;i++){const x=8*i/80;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(F16(x)).toFixed(1)}s+='<path d="'+d+'" fill="none" stroke="'+OKC+'" stroke-width="2.6"/>'+tx(X(6),Y(5.5)-8,'F',{it:1,c:OKC})}
 if(p&&p.length){s+='<polyline points="'+p.map(q=>X(q[0])+','+Y(q[1])).join(' ')+'" fill="none" stroke="'+PEN+'" stroke-width="2.6"/>'+p.map(q=>'<circle cx="'+X(q[0])+'" cy="'+Y(q[1])+'" r="4" fill="'+PEN+'"/>').join('')}
 return s+'</svg>'}
T1.push({nr:16,title:'Stammfunktion',items:[{id:'A16',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Die nachstehende Abbildung zeigt den Graphen der reellen Funktion f: [0; 8] → ℝ, x ↦ f(x).<br>Die Funktion F mit F(0) = 0 ist eine Stammfunktion von f. Die gekennzeichneten Punkte haben ganzzahlige Koordinaten.<br><br><b>Aufgabenstellung:</b><br>Skizzieren Sie in der Abbildung den Graphen von F im Intervall [0; 8] unter Verwendung der Funktionswerte F(0), F(4) und F(8). <span style="opacity:.7">(Tippen Sie Punkte von links nach rechts an, sie werden verbunden. Der Graph beginnt in (0 | 0). Für eine Krümmung setzen Sie Zwischenpunkte.)</span>',
 widget(el,a,ch,lock){const draw=()=>{el.innerHTML=fig16(a.p)+(lock?'':'<div class="wbtns"><button type="button" data-u>Letzten Punkt entfernen</button><button type="button" data-r>Alles löschen</button></div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='crosshair';svg.onpointerdown=e=>{const q=svgPt(svg,e),x=Math.round((q[0]-G16.ox)/G16.U*2)/2,y=Math.round((G16.y1-(q[1]-G16.oy)/G16.U)*4)/4;if(x<=0||x>8||y<G16.y0||y>G16.y1)return;let p=(a.p&&a.p.length?a.p:[[0,0]]).filter(r=>r[0]!==x);p.push([x,y]);p.sort((u,v)=>u[0]-v[0]);a.p=p;ch();draw()};
    el.querySelector('[data-u]').onclick=()=>{const p=(a.p||[]).slice();if(p.length>1){let mi=1;p.splice(p.length-1,1)}a.p=p.length>1?p:null;ch();draw()};el.querySelector('[data-r]').onclick=()=>{a.p=null;ch();draw()}}};draw()},
 grade:a=>{const p=a.p;if(!p||p.length<2)return no('Tippen Sie Punkte für den Graphen von F an.');const at=x=>pAt(p,x);
   const L=[1,2,3,4].every(x=>Math.abs(at(x)-x)<=0.3),c6=at(6),R=Math.abs(at(8)-6)<=0.3&&Math.abs(at(4)-4)<=0.3&&c6>5.1&&c6<5.9&&at(5)>4.55&&at(7)>5.45;
   if(L&&R)return ok('Richtig: bis 4 eine Gerade mit Steigung 1, dann rechtsgekrümmt bis (8 | 6).');if(L&&Math.abs(at(8)-6)<=0.3)return half('[0; 4] stimmt, und F(8) = 6 auch. Zwischen 4 und 8 wird F flacher (rechtsgekrümmt), der Graph liegt über der Verbindungsstrecke.');if(L)return half('[0; 4] stimmt. Danach kommt noch die Fläche des Dreiecks dazu: F(8) = 4 + 2 = 6.');if(Math.abs(at(8)-6)<=0.3&&R)return half('[4; 8] stimmt. Bis 4 ist f = 1, also F eine Gerade bis (4 | 4).');if(Math.abs(at(4)-1)<=0.3)return no('F(4) ist die Fläche unter f von 0 bis 4: 4 · 1 = 4, nicht f(4).');return no('Noch nicht. F(4) = Fläche unter f von 0 bis 4, F(8) = F(4) + Dreiecksfläche.')},
 hints:['F(x) ist die Fläche unter f von 0 bis x.','F(4) = 4 · 1 = 4, F(8) = 4 + ½ · 4 · 1 = 6. Zwischen 4 und 8 wird f kleiner: F steigt immer langsamer.'],sol:'Gerade von (0 | 0) bis (4 | 4), danach rechtsgekrümmt bis (8 | 6) mit waagrechter Tangente bei 8',solFig(d){d.innerHTML=fig16(null,true)},
 expl:'Auf [0; 4] ist f = 1, F wächst also gleichmäßig auf 4. Danach nimmt f linear auf 0 ab: F steigt weiter, aber immer langsamer (rechtsgekrümmt), bis F(8) = 4 + 2 = 6. Für den halben Punkt reicht jeweils ein Teil.'}]});

/* 17 */
T1.push({nr:17,title:'Polynomfunktion dritten Grades',items:[{id:'A17',type:'mc',gk:'AN 3.3*',
 q:'Vom Graphen einer Polynomfunktion dritten Grades f sind der Tiefpunkt T = (–1 | 2) sowie der Hochpunkt H = (1 | 4) bekannt.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Die Funktion f ist im Intervall (1; 3) streng monoton fallend.','Die Funktion f weist im Intervall (–1; 1) einen Monotoniewechsel auf.','Die Funktion f ist im Intervall (–3; 1) streng monoton fallend.','Die Funktion f ist im Intervall (–1; 1) durchgehend rechtsgekrümmt (negativ gekrümmt).','Die Funktion f weist im Intervall (0; 2) einen Monotoniewechsel auf.'],right:[0,4],
 hints:['Skizze: Tiefpunkt links, Hochpunkt rechts, dazwischen steigend.','Nach dem Hochpunkt fällt f, die Wendestelle liegt bei 0.'],sol:'(1; 3) streng monoton fallend; Monotoniewechsel in (0; 2)',
 expl:'Zwischen –1 und 1 steigt f, danach fällt es. Im offenen Intervall (–1; 1) gibt es keinen Wechsel, in (0; 2) schon (bei 1). Die Wendestelle liegt in der Mitte bei 0: links davon linksgekrümmt, rechts rechtsgekrümmt.'}]});

/* 18 */
const f18base=HM([[0,3,-14],[0.8,-0.35,0],[2,0.45,0],[3.5,-0.6,0],[4.6,0.05,0],[5.4,0.05,0],[6.6,-1.55,0],[7,0,6]]);
const N18=700;let I18=0;for(let i=0;i<N18;i++){const t=7*(i+0.5)/N18;I18+=f18base(t)*7/N18}const k18=(-2-I18)/3.5;const f18=t=>f18base(t)+k18*Math.pow(Math.sin(Math.PI*t/7),2);
const F18tab=(()=>{const T=[6];let s=6;for(let i=0;i<N18;i++){const t=7*(i+0.5)/N18;s+=f18(t)*7/N18;T.push(s)}return T})();const F18=t=>F18tab[Math.max(0,Math.min(N18,Math.round(t/7*N18)))];
function fig18(){const pl=P({W:320,H:240,x0:-0.3,x1:7.6,y0:-2.6,y1:8.6,l:22,r:8,t:8,b:8});let s=grid(pl,0,7,-2,8)+pl.axes([1,2,3,4,5,6,7],[-2,-1,1,2,3,4,5,6,7,8],'t','f(t), F(t)',true)+'<path d="'+pl.path(f18,0,7,300)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(F18,0,7,200)+'" fill="none" stroke="'+INK+'" stroke-width="2" stroke-dasharray="7 5"/>'+tx(pl.sx(3.6),pl.sy(7.1),'F',{it:1})+tx(pl.sx(4.6),pl.sy(-0.9),'f',{it:1});return box(320,240,s,'f (durchgezogen) und Stammfunktion F (strichliert)')}
T1.push({nr:18,title:'Gartenteich',items:[{id:'A18',type:'lueck',gk:'AN 4.3*',pm:'[0 / ½ / 1 P.]',
 q:'Die Funktion f beschreibt modellhaft die momentane Änderungsrate des Wasserstands eines bestimmten Gartenteichs in Abhängigkeit von der Zeit t.<br>t … Zeit in Tagen<br>f(t) … momentane Änderungsrate des Wasserstands zum Zeitpunkt t in mm/Tag<br>Die Funktion F ist eine Stammfunktion von f.'+fig18()+'<b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Das Integral ∫<sub>0</sub><sup>7</sup> f(t) dt hat den Wert {1} und beschreibt die {2} des Wasserstands im Zeitintervall [0; 7].',
 g1:['2','–2','0'],g2:['mittlere Änderungsrate','relative Änderung','absolute Änderung'],ans:[1,2],
 hints:['∫<sub>0</sub><sup>7</sup> f(t) dt = F(7) – F(0). Lesen Sie am strichlierten Graphen ab.','Integral einer Änderungsrate: Wie viel ist insgesamt dazugekommen oder weggefallen?'],sol:'(1) –2, (2) absolute Änderung',
 expl:'F(0) = 6 und F(7) = 4, also ist das Integral –2. Das Integral der Änderungsrate gibt an, um wie viel sich der Wasserstand insgesamt geändert hat: er ist um 2 mm gesunken.'}]});

/* 19 */
function fig19(){const X=i=>92+i*76,Y=p=>170-p*1.5;let s=ln(50,Y(0),370,Y(0),INK,1.2)+ln(50,Y(0),50,Y(104),INK,1.2);[20,40,60,80,100].forEach(p=>s+=ln(50,Y(p),370,Y(p),GRID,1)+tx(46,Y(p)+3,p,{a:'end',fs:9}));
 [['reichstes 1 %',23],['reichste 5 %',43],['reichste 10 %',56],['reichste 50 %',96]].forEach(([l,p],i)=>s+='<rect x="'+(X(i)-24)+'" y="'+Y(p)+'" width="48" height="'+(Y(0)-Y(p))+'" fill="'+INK+'"/>'+tx(X(i),Y(p)-4,p+' %',{a:'middle',fs:9})+tx(X(i),Y(0)+13,l,{a:'middle',fs:9}));
 s+='<text x="14" y="95" font-size="9" transform="rotate(-90 14 95)" text-anchor="middle" fill="'+INK+'">Anteil am Nettovermögen (in %)</text>';return box(380,190,s,'Anteile der Reichsten am Nettovermögen 2017')}
T1.push({nr:19,title:'Vermögensverteilung',items:[{id:'A19',type:'lueck',both:true,gk:'WS 1.1*',
 q:'Die nachstehende Abbildung zeigt, welche relativen Anteile am österreichischen Nettovermögen die reichsten Teile der Bevölkerung im Jahr 2017 besaßen.'+fig19()+'<span style="font-size:12px;opacity:.7">Datenquellen: awblog.at [04.05.2020], vienna.at [30.05.2020].</span><br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Im Jahr 2017 besaßen die {1} der Bevölkerung insgesamt {2} des österreichischen Nettovermögens.',
 g1:['ärmsten 50 %','reichsten 6 %','ärmsten 95 %'],g2:['43 %','mehr als 60 %','4 %'],ans:[0,2],
 hints:['Die reichsten 50 % besitzen 96 %. Was bleibt für die übrigen?','100 % – 96 %.'],sol:'(1) ärmsten 50 %, (2) 4 %',
 expl:'Wenn die reichere Hälfte 96 % besitzt, bleiben für die ärmere Hälfte 4 %. Über die reichsten 6 % oder die ärmsten 95 % sagt das Diagramm nichts Genaues.'}]});

/* 20 */
T1.push({nr:20,title:'Durchschnittseinkommen',items:[{id:'A20',type:'input',gk:'WS 1.3',
 q:'Von allen Beschäftigten eines bestimmten Unternehmens arbeiten 40 % im Vertrieb und 52 % in der Produktion. Die übrigen Beschäftigten arbeiten in der Verwaltung.<br>Die nachstehende Tabelle gibt Auskunft über die durchschnittlichen Nettojahreseinkommen im Jahr 2018.<table class="tbl"><tr><th></th><th>durchschnittliches Nettojahreseinkommen 2018 pro Person (in Euro)</th></tr><tr><td>Vertrieb</td><td>26 376</td></tr><tr><td>Produktion</td><td>28 511</td></tr><tr><td>Verwaltung</td><td>23 427</td></tr></table><b>Aufgabenstellung:</b><br>Berechnen Sie für dieses Unternehmen das durchschnittliche Nettojahreseinkommen pro Person im Jahr 2018.',
 fields:[IN('€','',110,'Einkommen')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-27250.28)<1)return ok('Richtig: 0,4 · 26 376 + 0,52 · 28 511 + 0,08 · 23 427 ≈ € 27.250.');if(Math.abs(v-26104.67)<1)return no('Ungewichtet gemittelt. Die Bereiche sind verschieden groß.');return no('Noch nicht. Gewichtetes Mittel mit 40 %, 52 % und 8 %.')},
 hints:['Verwaltung: 100 % – 40 % – 52 % = 8 %.','Gewichtetes Mittel: 0,4 · 26 376 + 0,52 · 28 511 + 0,08 · 23 427.'],sol:'€ 27.250,28',
 expl:'Die drei Bereiche haben verschiedene Anteile. Gewichtet ergibt sich ein Durchschnitt von rund € 27.250.'}]});

/* 21 */
T1.push({nr:21,title:'Neugeborene',items:[{id:'A21',type:'input',gk:'WS 2.2',
 q:'In der nachstehenden Tabelle ist die Anzahl der Neugeborenen in Österreich hinsichtlich ihres Geburtsgewichts (Masse unmittelbar nach der Geburt) für das Jahr 2018 angegeben.<table class="tbl"><tr><th>Geburtsgewicht</th><th>Anzahl der Neugeborenen</th></tr><tr><td>weniger als 2 500 g</td><td>5 282</td></tr><tr><td>mindestens 2 500 g und weniger als 3 500 g</td><td>47 152</td></tr><tr><td>mindestens 3 500 g</td><td>32 370</td></tr></table><span style="font-size:12px;opacity:.7">Datenquelle: statistik.at [10.04.2020].</span><br>Bei einem Geburtsgewicht von weniger als 2 500 g wird ein Neugeborenes als „untergewichtig“ eingestuft.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie für das Jahr 2018 den relativen Anteil der Neugeborenen in Österreich, die als „untergewichtig“ eingestuft worden sind.',
 fields:[IN('relativer Anteil:','',100,'Anteil')],
 grade:a=>{const v=numP((a.v||[])[0]);if(Math.abs(v-0.06228)<0.0002)return ok('Richtig: 5 282 : 84 804 ≈ 0,0623, also rund 6,2 %.');if(Math.abs(v-0.112)<0.001)return no('Durch alle Neugeborenen teilen, nicht nur durch die mittlere Gruppe.');return no('Noch nicht. Untergewichtige durch alle Neugeborenen.')},
 hints:['Alle Neugeborenen: 5 282 + 47 152 + 32 370.','Anteil = 5 282 : 84 804.'],sol:fr('5 282','84 804')+' ≈ 0,0623 (≈ 6,2 %)',
 expl:'Insgesamt gab es 84 804 Neugeborene, davon 5 282 unter 2 500 g. Das sind rund 6,2 %.'}]});

/* 22 */
T1.push({nr:22,title:'Sportwettbewerb',items:[{id:'A22',type:'open',gk:'WS 2.4',rows:2,ph:'z. B. Es gibt 4 845 Möglichkeiten, …',
 q:'An einem Sportwettbewerb nehmen 20 Personen teil. Diese werden in Gruppen eingeteilt.<br><br><b>Aufgabenstellung:</b><br>Interpretieren Sie '+binom(20,4)+' = 4 845 im gegebenen Sachzusammenhang.',
 rub:{min:6,need:2,crit:[{t:'4 845 Möglichkeiten',any:[/4\s?845\s*(möglich|arten|varianten|verschiedene|gruppen)|möglichkeiten/i]},{t:'eine Gruppe von 4 aus den 20 Personen auswählen',any:[/(4|vier)\w*\s*(personen|leute|teilnehm\w*)?[^.]{0,30}(aus|von)\s*(den\s*)?(20|zwanzig)|(vierer|4er)\s*-?\s*gruppe|gruppe\w*\s*(mit|von|aus)\s*(4|vier)/i]}],
  flags:[{re:/wahrscheinlichkeit/i,msg:'Der Binomialkoeffizient ist eine Anzahl, keine Wahrscheinlichkeit.'},{re:/reihenfolge\s*(ist\s*)?(wichtig|zählt)/i,msg:'Beim Binomialkoeffizienten spielt die Reihenfolge keine Rolle.'}]},
 hints:['(n über k) zählt Auswahlen ohne Reihenfolge.','Wie viele verschiedene Vierergruppen gibt es aus 20 Personen?'],sol:'Es gibt 4 845 Möglichkeiten, aus den 20 Personen eine Gruppe von 4 Personen auszuwählen.',
 expl:'(20 über 4) zählt, wie viele verschiedene Teilmengen mit 4 Personen sich aus 20 bilden lassen. Die Reihenfolge innerhalb der Gruppe spielt keine Rolle.'}]});

/* 23 Konstruktion Stäbe */
function fig23(h,sol){const X=k=>48+k*56,Y=p=>180-p*150;let s='<svg viewBox="0 0 330 205" style="max-width:330px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="Wahrscheinlichkeitsverteilung mit fehlenden Stäben bei 2 und 3">';
 for(let p=0.2;p<=1.001;p+=0.2)s+='<line x1="48" y1="'+Y(p)+'" x2="300" y2="'+Y(p)+'" stroke="'+GRID+'"/>'+tx(42,Y(p)+3,p.toFixed(1).replace('.',','),{a:'end',fs:9});
 s+='<line x1="48" y1="'+Y(0)+'" x2="310" y2="'+Y(0)+'" stroke="'+INK+'" stroke-width="1.3"/><line x1="48" y1="'+Y(0)+'" x2="48" y2="'+Y(1.07)+'" stroke="'+INK+'" stroke-width="1.3"/>'+tx(42,Y(0)+3,'0',{a:'end',fs:9})+tx(54,Y(1.05),'P(X = k)',{it:1,fs:10})+tx(310,Y(0)-6,'k',{it:1,a:'end'});
 [1,2,3,4].forEach(k=>s+=tx(X(k),Y(0)+14,k,{a:'middle',fs:10})+'<rect data-k="'+k+'" x="'+(X(k)-22)+'" y="'+Y(1.05)+'" width="44" height="'+(Y(0)-Y(1.05))+'" fill="transparent"/>');
 s+='<line x1="'+X(1)+'" y1="'+Y(0)+'" x2="'+X(1)+'" y2="'+Y(0.2)+'" stroke="'+INK+'" stroke-width="5"/><line x1="'+X(4)+'" y1="'+Y(0)+'" x2="'+X(4)+'" y2="'+Y(0.2)+'" stroke="'+INK+'" stroke-width="5"/>';
 const V=sol?{2:0.4,3:0.2}:(h||{});[2,3].forEach(k=>{if(V[k]!=null)s+='<line x1="'+X(k)+'" y1="'+Y(0)+'" x2="'+X(k)+'" y2="'+Y(V[k])+'" stroke="'+(sol?OKC:PEN)+'" stroke-width="5" pointer-events="none"/>'+tx(X(k)+8,Y(V[k])+4,String(V[k]).replace('.',','),{fs:9,c:sol?OKC:PEN})});
 return s+'</svg>'}
T1.push({nr:23,title:'Wahrscheinlichkeitsverteilung einer Zufallsvariablen',items:[{id:'A23',gk:'WS 3.1*',
 q:'Gegeben ist die Zufallsvariable X, die nur 1, 2, 3 oder 4 als Wert annehmen kann.<br>Es gilt: P(X = 2) ist doppelt so groß wie P(X = 1).<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie in der nachstehenden Abbildung der Wahrscheinlichkeitsverteilung von X die fehlenden Werte P(X = 2) und P(X = 3) ein. <span style="opacity:.7">(Über k = 2 und k = 3 auf die gewünschte Höhe tippen.)</span>',
 widget(el,a,ch,lock){const draw=()=>{el.innerHTML=fig23(a.h);if(lock)return;const svg=el.querySelector('svg');svg.querySelectorAll('[data-k]').forEach(r=>{const k=+r.dataset.k;if(k!==2&&k!==3)return;r.style.cursor='pointer';r.onpointerdown=e=>{const q=svgPt(svg,e),p=Math.max(0,Math.min(1,Math.round((180-q[1])/150*20)/20));a.h=Object.assign({},a.h||{},{[k]:p});ch();draw()}})};draw()},
 grade:a=>{const h=a.h||{};if(h[2]==null||h[3]==null)return no('Setzen Sie beide Stäbe, bei k = 2 und bei k = 3.');const A=Math.abs(h[2]-0.4)<0.03,B=Math.abs(h[3]-0.2)<0.03;if(A&&B)return ok('Richtig: P(X = 2) = 0,4 und P(X = 3) = 0,2.');if(A)return no('P(X = 2) stimmt. Alle vier Stäbe zusammen müssen 1 ergeben: 1 – 0,2 – 0,4 – 0,2.');if(Math.abs(h[2]-0.1)<0.03)return no('Umgekehrt: P(X = 2) ist doppelt so groß wie P(X = 1) = 0,2.');return no('Noch nicht. P(X = 2) = 2 · 0,2, dann muss die Summe 1 sein.')},
 hints:['Ablesen: P(X = 1) = P(X = 4) = 0,2.','P(X = 2) = 0,4, Rest für P(X = 3).'],sol:'P(X = 2) = 0,4 und P(X = 3) = 0,2',solFig(d){d.innerHTML=fig23(null,true)},
 expl:'P(X = 2) ist doppelt so groß wie 0,2, also 0,4. Weil die Summe aller Wahrscheinlichkeiten 1 ist, bleibt für P(X = 3) genau 1 – 0,2 – 0,4 – 0,2 = 0,2.'}]});

/* 24 */
T1.push({nr:24,title:'Binomialverteilte Zufallsvariable',items:[{id:'A24',type:'input',gk:'WS 3.2*',
 q:'Bei einem bestimmten Zufallsversuch tritt entweder „Erfolg“ oder „Misserfolg“ ein. Dieser Zufallsversuch wird 30-mal durchgeführt. Die binomialverteilte Zufallsvariable X gibt an, wie oft dabei „Erfolg“ eintritt. Für den Erwartungswert gilt: E(X) = 12.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit P(18 ≤ X ≤ 20).',
 fields:[IN('<span class="b6">P(18 ≤ X ≤ 20) ≈</span>','',100,'P')],
 grade:a=>{const v=numP((a.v||[])[0]);if(Math.abs(v-0.0204)<0.0006)return ok('Richtig: p = 0,4, P(18 ≤ X ≤ 20) ≈ 0,020.');if(Math.abs(v-0.0258)<0.001)return no('Das ist P(17 ≤ X ≤ 20). Die 18 ist die untere Grenze.');if(Math.abs(v-0.0076)<0.001)return no('Das ist P(19 ≤ X ≤ 20) oder nur ein Teil. 18 gehört dazu.');return no('Noch nicht. Erst p = 12 : 30, dann mit Technologie.')},
 hints:['E(X) = n · p ⇒ p = 12 : 30 = 0,4.','GeoGebra: Binomial(30, 0.4, 20, true) – Binomial(30, 0.4, 17, true).'],sol:'P(18 ≤ X ≤ 20) ≈ 0,0204',
 expl:'Aus E(X) = 30p = 12 folgt p = 0,4. Mit Technologie: P(X ≤ 20) – P(X ≤ 17) ≈ 0,0204.'}]});

window.T1_2022_05=T1;
})();
