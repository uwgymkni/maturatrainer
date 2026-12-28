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
 fields:[IN('Bedingung für a:','',160,'Bedingung',{text:1,ph:'z. B. m ≤ 7'})],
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
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-35.625)<0.05)return ok('Richtig: 1 140 : 3 200 = 0,35625, also 35,625 %.');if(Math.abs(v-0.35625)<0.0005)return no('Das ist der Anteil. Gefragt ist die Angabe in Prozent.');if(Math.abs(v-1140)<0.5)return no('Das ist die absolute Änderung in g. Relativ: durch 3 200.');if(Math.abs(v-135.625)<0.05)return no('Das ist der neue Wert in Prozent des alten. Um wie viel liegt er über 100 %?');return no('Noch nicht. (G(6) – G(0)) : G(0).')},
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
T1.push({nr:22,title:'Sportwettbewerb',items:[{id:'A22',type:'open',gk:'WS 2.4',rows:2,ph:'Ein ganzer Satz …',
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
/* Maturatrainer · Probematura Haupttermin 3. Mai 2022, Teil 2
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. */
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
const {cv,ARW}=PK,GRID='rgba(31,42,68,.16)';
const VL=(x,y,l,c,fs,dark)=>{fs=fs||13;const w=fs*0.62;return (dark?T(x,y,l,c,{fs}):tx(x,y,l,{it:1,fs,c}))+'<path d="M'+(x+1)+' '+(y-fs-1)+'h'+w+'m-3 -2.5l3 2.5l-3 2.5" fill="none" stroke="'+(c||INK)+'" stroke-width="1.1"/>'};
const box=(w,h,inner,lab)=>'<svg viewBox="0 0 '+w+' '+h+'" style="max-width:'+w+'px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="'+(lab||'Abbildung')+'">'+inner+'</svg>';
const ln=(x1,y1,x2,y2,c,w,da)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+(w||1.4)+'"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';
const arD=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1),L=12;return ln(x1,y1,x2-8*Math.cos(a),y2-8*Math.sin(a),c,w||3)+'<path d="M'+x2+' '+y2+'L'+(x2-L*Math.cos(a-.4))+' '+(y2-L*Math.sin(a-.4))+'L'+(x2-L*Math.cos(a+.4))+' '+(y2-L*Math.sin(a+.4))+'Z" fill="'+c+'"/>'};
const {binom}=PK;
const gdark=(W,H,o)=>P(Object.assign({W:640,H:300,l:50,r:16,t:16,b:30},o));
const sameF=(f,g,pts)=>pts.every(p=>{const a=f(p),b=g(p);return isFinite(a)&&Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b))});
const RP='<button class="btn sec sm" data-replay>Nochmal</button>';
const vF=s=>{let v=numP(String(s||'').replace(/\s(?=\d{3})/g,''));if(isNaN(v)){const f=Ex(s,[]);v=f?f({}):NaN}return v};
const nPl=s=>{const t=String(s||'').replace(/\s/g,'').replace(',','.').replace(/%$/,'');return t===''?NaN:+t};
const v25=t=>-0.08*t*t+16,p25=x=>19.1*Math.exp(-0.0376*x),g27=t=>3.7*Math.exp(-0.0001*t*t+0.02*t);

/* ================= 25 Fahrradtour ================= */
T2.push({nr:25,teil:2,title:'Fahrradtour',intro:'',items:[
{id:'25a1',label:'a1',type:'input',gk:'AN 4.3*',
 q:'<b>a)</b> Bettina macht eine 2-stündige Fahrradtour. Ihre Geschwindigkeit kann dabei näherungsweise durch die Funktion v beschrieben werden.<div class="formula">v(t) = –0,08 · t<sup>2</sup> + 16 &nbsp; mit 0 ≤ t ≤ 2</div>t … Zeit in h mit t = 0 für den Beginn der Fahrradtour<br>v(t) … Geschwindigkeit zum Zeitpunkt t in km/h<br><br><b>1)</b> Berechnen Sie die Zeitdauer, die Bettina für die ersten 10 km dieser Fahrradtour benötigt.',
 fields:[IN('<span class="b6">t<sub>1</sub> ≈</span>','h',80,'t1')],
 grade:a=>{const v=nPl((a.v||[])[0]);if(tol(v,0.625,0.006))return ok('Richtig: ∫₀^t₁ v(t) dt = 10 ergibt t₁ ≈ 0,63 h.');if(tol(v,0.625*60,0.4))return ok('Richtig: rund 37,5 Minuten, also 0,63 h.');if(tol(v,8.94,0.05))return no('v(t) = 10 sucht eine Geschwindigkeit. Der Weg ist das Integral der Geschwindigkeit.');return no('Noch nicht. Weg = ∫ v(t) dt, gleich 10 setzen.')},
 hints:['Der zurückgelegte Weg ist das Integral der Geschwindigkeit.','∫<sub>0</sub><sup>t<sub>1</sub></sup> v(t) dt = 10 mit Technologie lösen.'],sol:'t<sub>1</sub> ≈ 0,63 h (rund 37,5 min)',expl:'16t – 0,08t³/3 = 10 hat im Intervall [0; 2] die Lösung t ≈ 0,625. Bettina braucht für die ersten 10 km also gut eine halbe Stunde.',
 walk:()=>[{t:'Grafik',html:'<h3>Fläche = Weg</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:2.1,y0:0,y1:18});const go=()=>anim(1600,k=>{const b=0.625*Math.min(1,k*1.3);let d='M'+pl.sx(0)+' '+pl.sy(0);for(let i=0;i<=40;i++){const t=b*i/40;d+=' L'+pl.sx(t).toFixed(1)+' '+pl.sy(v25(t)).toFixed(1)}let s=pl.axes([0.5,1,1.5,2],[5,10,15],'t in h','v in km/h')+'<path d="'+d+' L'+pl.sx(b)+' '+pl.sy(0)+' Z" fill="'+CY+'" opacity=".45"/><path d="'+pl.path(v25,0,2)+'" fill="none" stroke="'+WH+'" stroke-width="3"/>';if(k>.8)s+=T(pl.sx(0.31),pl.sy(7),'10 km',CY,{a:'middle',w:700})+T(pl.sx(0.625),pl.sy(-1.2)+0,'t₁ ≈ 0,63',AM,{a:'middle'});el.innerHTML=SV('Fläche unter v bis t1',s)});go();return go}},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['v(t):=-0.08t^2 + 16','→'],['NLöse(Integral(v, 0, t1) = 10, t1)','{t1 = 0.63}']],['Integral(v, 0, t1) ist der Weg bis t₁.'])}]},
{id:'25a2',label:'a2',type:'input',gk:'AN 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'<b>2)</b> Berechnen Sie die Beschleunigung zum Zeitpunkt t = 1. Geben Sie auch die zugehörige Einheit an.',
 fields:[IN('Beschleunigung:','',80,'Wert'),IN('Einheit:','',90,'Einheit',{text:1})],
 grade:a=>{const v=nPl((a.v||[])[0]),u=String((a.v||[])[1]||'').replace(/\s/g,'').toLowerCase(),A=tol(v,-0.16,0.001),B=/^km\/h(²|\^2|2)$|^km\/\(h(²|\^2|2)\)$|^km\/h\/h$/.test(u);if(A&&B)return ok('Richtig: v′(1) = –0,16 km/h².');if(A)return half('Der Wert stimmt. Einheit: km/h pro h, also km/h².');if(B&&tol(v,15.92,0.01))return half('Die Einheit stimmt. 15,92 ist v(1), die Geschwindigkeit. Beschleunigung ist v′.');if(B)return half('Die Einheit stimmt. Der Wert ist die Ableitung bei t = 1.');return no('Noch nicht. Die Beschleunigung ist die Ableitung der Geschwindigkeit.')},
 hints:['Beschleunigung ist die Ableitung der Geschwindigkeit.','Einheit: km/h pro Stunde.'],sol:'v′(1) = –0,16 km/h<sup>2</sup>',expl:'v′(t) = –0,16t, also v′(1) = –0,16. Die Geschwindigkeit sinkt um 0,16 km/h pro Stunde. Ein halber Punkt für den Wert, einer für die Einheit.',
 walk:()=>[{t:'Händisch',html:'<h3>Ableiten</h3>'+HANDBTNS,fig:handStep([['v′(t) = –0,16 · t',''],['v′(1) = –0,16',''],['Einheit: km/h pro h = km/h<sup>2</sup>','']])}]},
{id:'25b1',label:'b1',type:'input',gk:'FA 5.2*',
 q:'<b>b)</b> Der empfohlene Reifendruck eines Fahrradreifens sinkt mit zunehmender Breite des Reifens. Für einen empfohlenen Reifendruck von 2 bar bis 9 bar kann der empfohlene Reifendruck näherungsweise durch die Funktion p beschrieben werden.<div class="formula">p(x) = 19,1 · e<sup>–0,0376 · x</sup></div>x … Breite des Reifens in mm<br>p(x) … empfohlener Reifendruck bei der Breite x in bar<br><br><b>1)</b> Ermitteln Sie das größtmögliche Intervall für die Breite des Reifens, für das sich ein empfohlener Reifendruck von 2 bar bis 9 bar ergibt.',
 fields:[IN('[','mm;',80,'linke Grenze'),IN('','mm]',80,'rechte Grenze')],
 grade:a=>{const x=nPl((a.v||[])[0]),y=nPl((a.v||[])[1]);if(tol(x,20.0,0.1)&&tol(y,60.0,0.1))return ok('Richtig: [20,0 mm; 60,0 mm].');if(tol(x,60,0.1)&&tol(y,20,0.1))return no('Die Grenzen sind vertauscht. Bei 9 bar ist der Reifen schmal (20 mm).');return no('Noch nicht. p(x) = 9 und p(x) = 2 jeweils nach x lösen.')},
 hints:['p(x) = 9 und p(x) = 2 nach x lösen.','p fällt: Der höhere Druck gehört zur kleineren Breite.'],sol:'[20,0 mm; 60,0 mm]',expl:'19,1 · e^(–0,0376x) = 9 ergibt x ≈ 20,0, = 2 ergibt x ≈ 60,0. Dazwischen liegt der Druck zwischen 2 und 9 bar.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>Zwei Gleichungen</h3>'+CASBTN,fig:casStep([['p(x):=19.1 e^(-0.0376x)','→'],['NLöse(p(x) = 9, x)','{x = 20.01}'],['NLöse(p(x) = 2, x)','{x = 60.01}']],[])},
  {t:'Grafik',html:'<h3>Zwischen 9 und 2 bar</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:80,y0:0,y1:20});const go=()=>anim(1500,k=>{let s=pl.axes([20,40,60,80],[2,9,15],'x in mm','p in bar')+'<path d="'+pl.path(p25,0,80*Math.min(1,k*1.3)+0.1)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';if(k>.6)s+=ln(pl.sx(0),pl.sy(9),pl.sx(20),pl.sy(9),AM,2,'5 4')+ln(pl.sx(20),pl.sy(9),pl.sx(20),pl.sy(0),AM,2,'5 4')+ln(pl.sx(0),pl.sy(2),pl.sx(60),pl.sy(2),AM,2,'5 4')+ln(pl.sx(60),pl.sy(2),pl.sx(60),pl.sy(0),AM,2,'5 4');if(k>.85)s+=ln(pl.sx(20),pl.sy(0.6),pl.sx(60),pl.sy(0.6),AM,5);el.innerHTML=SV('Reifendruck zwischen 2 und 9 bar',s)});go();return go}}]},
{id:'25b2',label:'b2',type:'open',gk:'AN 1.1*',rows:3,ph:'Ein ganzer Satz …',
 q:'<b>2)</b> Interpretieren Sie das Ergebnis der nachstehenden Berechnung unter Angabe der zugehörigen Einheiten im gegebenen Sachzusammenhang.<div class="formula">p(30) – p(20) ≈ –2,8</div>',
 rub:{min:8,need:3,crit:[{t:'Reifendruck um rund 2,8 bar geringer (kleiner, niedriger)',any:[/2[,.]8\s*bar[^.]{0,40}(gering|klein|niedrig|weniger)|(gering|klein|niedrig|weniger|sinkt|fällt|nimmt\s*ab)[^.]{0,40}2[,.]8\s*bar|um\s*2[,.]8\s*bar/i]},{t:'30 mm breiter Reifen',any:[/30\s*mm/i]},{t:'im Vergleich zu 20 mm',any:[/20\s*mm/i]}],
  flags:[{re:/pro\s*mm|je\s*mm/i,msg:'Das ist die gesamte Änderung zwischen 20 mm und 30 mm, nicht pro Millimeter.'},{re:/prozent|%/i,msg:'Es geht um eine absolute Änderung in bar, nicht um Prozent.'}]},
 hints:['p(30) – p(20) ist eine absolute Änderung des Drucks.','Einheiten: bar für den Druck, mm für die Breite.'],sol:'Der für einen 30 mm breiten Reifen empfohlene Reifendruck ist um rund 2,8 bar geringer als der für einen 20 mm breiten Reifen.',expl:'Die Differenz vergleicht zwei Reifenbreiten. Negativ heißt: beim breiteren Reifen ist der empfohlene Druck niedriger, und zwar um 2,8 bar.',
 walk:()=>[{t:'Deuten',html:'<h3>Was wird verglichen?</h3>'+HANDBTNS,fig:handStep([['p(30): Druck bei 30 mm Breite','in bar'],['p(20): Druck bei 20 mm Breite',''],['Differenz –2,8: bei 30 mm um 2,8 bar weniger','']])}]}
]});

/* ================= 26 Biathlon ================= */
T2.push({nr:26,teil:2,title:'Biathlon',intro:'Biathlon ist eine Wintersportart, die Skilanglauf und Schießen kombiniert.<br>Bei einem bestimmten Wettbewerb müssen drei Runden zu je 2 500 m absolviert werden. Dabei gilt:<br>• Nach der ersten und nach der zweiten absolvierten Runde findet jeweils ein Schießen statt. Bei jedem Schießen werden fünf Schüsse abgegeben.<br>• Für jeden Fehlschuss muss eine 150 m lange Strafrunde absolviert werden, wodurch es zu einem Zeitverlust kommt.<br><span style="font-size:12px;opacity:.7">Quelle: sport1.de [15.04.2021].</span>',items:[
{id:'26a1',label:'a1',type:'input',gk:'AG 2.1*',
 q:'<b>a)</b> Lisa absolviert die drei Runden mit folgenden durchschnittlichen Geschwindigkeiten (v<sub>1</sub>, v<sub>2</sub>, v<sub>3</sub> in m/s):<br>• v<sub>1</sub> für die erste Runde<br>• v<sub>2</sub> für die zweite Runde<br>• v<sub>3</sub> für die dritte Runde<br>Für das Schießen benötigt Lisa jeweils die Zeitdauer t* (t* in s).<br>Nach der ersten absolvierten Runde macht sie beim Schießen keinen Fehler.<br>Nach der zweiten absolvierten Runde macht sie beim Schießen genau 2 Fehler.<br>Die 2 Strafrunden absolviert sie mit einer durchschnittlichen Geschwindigkeit von v<sub>S</sub> (v<sub>S</sub> in m/s).<br>Unter der Laufzeit b (b in s) versteht man diejenige Zeit, die Lisa insgesamt für die absolvierten Runden inklusive Strafrunden und für das Schießen benötigt.<br><br><b>1)</b> Stellen Sie mithilfe von v<sub>1</sub>, v<sub>2</sub>, v<sub>3</sub>, t* und v<sub>S</sub> eine Formel zur Berechnung von b auf.',
 fields:[IN('<span class="b6">b =</span>','',300,'Formel für b',{text:1,ph:'v1, v2, v3, t*, vS'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/v\s*_?\s*\{?\s*s\s*\}?/gi,' S ').replace(/v\s*_?\s*1/gi,' A ').replace(/v\s*_?\s*2/gi,' B ').replace(/v\s*_?\s*3/gi,' C ').replace(/t\s*(\^?\s*\*|\*(?=\s*[)+\-]|\s*$))/gi,' T ').replace(/(\d)[.\s](?=\d{3}\b)/g,'$1');const f=Ex(s,['a','b','c','s','t']);if(!f)return no('Die Formel kann ich nicht lesen. Schreiben Sie v1, v2, v3, t* und vS.');
   const T=[{a:5,b:6,c:7,s:4,t:30},{a:4,b:4.5,c:5,s:6,t:25},{a:6,b:5,c:4,s:5,t:40}],ch=g=>sameF(f,g,T);if(ch(V=>2500/V.a+2500/V.b+2500/V.c+2*V.t+300/V.s))return ok('Richtig: b = 2 500/v₁ + 2 500/v₂ + 2 500/v₃ + 2t* + 300/v<sub>S</sub>.');if(ch(V=>2500/V.a+2500/V.b+2500/V.c+2*V.t+150/V.s))return no('Zwei Strafrunden zu je 150 m: 300 m.');if(ch(V=>2500/V.a+2500/V.b+2500/V.c+V.t+300/V.s))return no('Lisa schießt zweimal, also 2 · t*.');if(ch(V=>2500*V.a+2500*V.b+2500*V.c+2*V.t+300*V.s))return no('Zeit = Weg : Geschwindigkeit, nicht Weg mal Geschwindigkeit.');return no('Noch nicht. Zählen Sie alle Zeiten zusammen: jede Runde, jedes Schießen und die Strafrunden. Fehlt eine davon?')},
 hints:['Zeit = Weg : Geschwindigkeit.','Dazu: zweimal t* und 2 · 150 m Strafrunde.'],sol:'b = '+fr('2 500','v<sub>1</sub>')+' + '+fr('2 500','v<sub>2</sub>')+' + '+fr('2 500','v<sub>3</sub>')+' + 2 · t* + '+fr(300,'v<sub>S</sub>'),expl:'Jede Runde dauert 2 500 m durch die jeweilige Geschwindigkeit. Zweimal Schießen ergibt 2t*. Zwei Strafrunden sind 300 m, gelaufen mit v<sub>S</sub>.',
 walk:()=>[{t:'Händisch',html:'<h3>Zeit = Weg : Tempo</h3>'+HANDBTNS,fig:handStep([['Runden: '+fr('2 500','v<sub>1</sub>')+' + '+fr('2 500','v<sub>2</sub>')+' + '+fr('2 500','v<sub>3</sub>'),''],['Schießen: 2 · t*','zweimal'],['Strafrunden: '+fr('2 · 150','v<sub>S</sub>')+' = '+fr(300,'v<sub>S</sub>'),'2 Fehler']])}]},
{id:'26b1',label:'b1',type:'open',gk:'AN 4.3*',rows:2,ph:'z. B. Der Ausdruck gibt … an.',
 q:'<b>b)</b> Die Geschwindigkeit von Hanna in der ersten Runde kann modellhaft durch die Funktion v: [0; 440] → ℝ, t ↦ v(t) beschrieben werden (t in s, v(t) in m/s).<br><br><b>1)</b> Interpretieren Sie '+fr(1,'T')+' · ∫<sub>0</sub><sup>T</sup> v(t) dt mit T ∈ (0 s; 440 s] im gegebenen Sachzusammenhang.',
 rub:{min:6,need:2,crit:[{t:'durchschnittliche (mittlere) Geschwindigkeit',any:[/(durchschnittlich|mittler)\w*\s*geschwindigkeit/i]},{t:'im Zeitintervall [0; T] (in den ersten T Sekunden)',any:[/\[\s*0\s*[;,]\s*t\s*\]|ersten\s*t\s*(sekunden|s\b)|bis\s*(zum\s*zeitpunkt\s*)?t\b|von\s*0\s*bis\s*t|zeitintervall|intervall/i]}],
  flags:[{re:/(zurückgelegt|strecke|weg)(?![^.]*durchschnitt)/i,msg:'Das Integral allein wäre der Weg. Geteilt durch T ist es die mittlere Geschwindigkeit.'}]},
 hints:['∫ v(t) dt ist der Weg bis T.','Weg durch Zeit ergibt …'],sol:'Der Ausdruck beschreibt Hannas durchschnittliche Geschwindigkeit (in m/s) im Zeitintervall [0; T].',expl:'Das Integral ist die zurückgelegte Strecke bis zum Zeitpunkt T. Durch T geteilt ergibt sich die mittlere Geschwindigkeit in diesem Zeitraum.',
 walk:()=>[{t:'Deuten',html:'<h3>Weg durch Zeit</h3>'+HANDBTNS,fig:handStep([['∫<sub>0</sub><sup>T</sup> v(t) dt','Weg in m'],['· '+fr(1,'T'),'durch Zeit in s'],['mittlere Geschwindigkeit in [0; T]','m/s']])}]},
{id:'26b2',label:'b2',type:'lueck',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Es gibt genau zwei Zeitpunkte t<sub>1</sub>, t<sub>2</sub> ∈ (0 s; 440 s) mit t<sub>1</sub> &lt; t<sub>2</sub>, für die gilt:<br>v′(t<sub>1</sub>) = 0 und v″(t<sub>1</sub>) &lt; 0<br>v′(t<sub>2</sub>) = 0 und v″(t<sub>2</sub>) &lt; 0<br><br><b>2)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Zeitpunkte t<sub>1</sub> und t<sub>2</sub> sind {1} der Funktion v und der Wert von '+fr('v(t<sub>2</sub>) – v(t<sub>1</sub>)','t<sub>2</sub> – t<sub>1</sub>')+' entspricht dabei der {2} im Zeitintervall [t<sub>1</sub>; t<sub>2</sub>].',
 g1:['lokale Minimumstellen','lokale Maximumstellen','Wendestellen'],g2:['durchschnittlichen Geschwindigkeit','Länge der zurückgelegten Strecke','durchschnittlichen Beschleunigung'],ans:[1,2],
 hints:['v′ = 0 und v″ &lt; 0: Was ist das nach dem NEW-Konzept?','Differenzenquotient von v: mittlere Änderung der Geschwindigkeit.'],sol:'(1) lokale Maximumstellen, (2) durchschnittlichen Beschleunigung',expl:'v′ = 0 mit v″ &lt; 0 kennzeichnet lokale Maxima. Der Differenzenquotient der Geschwindigkeit ist die mittlere Änderung der Geschwindigkeit pro Sekunde, also die durchschnittliche Beschleunigung.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Begriffe</h3>'+HANDBTNS,fig:handStep([['v′ = 0, v″ &lt; 0','Hochpunkt ⇒ lokale Maximumstellen'],['Δv : Δt','mittlere Änderung der Geschwindigkeit'],['= durchschnittliche Beschleunigung','in m/s²']])}]},
{id:'26c1',label:'c1',type:'input',gk:'WS 3.2*',
 q:'<b>c)</b> Die Zufallsvariable X gibt die Anzahl der Treffer von Daria beim Schießen an und wird als binomialverteilt angenommen. Bei jedem der 5 Schüsse ist p die Trefferwahrscheinlichkeit.<br><br><b>1)</b> Stellen Sie unter Verwendung von p eine Formel zur Berechnung der nachstehenden Wahrscheinlichkeit auf.',
 fields:[IN('<span class="b6">P(X ≥ 4) =</span>','',240,'Formel',{text:1,ph:'mit p'})],
 grade:a=>{const f=Ex((a.v||[])[0],['p']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie p.');const T=[{p:0.3},{p:0.6},{p:0.85}],ch=g=>sameF(f,g,T);if(ch(V=>5*Math.pow(V.p,4)*(1-V.p)+Math.pow(V.p,5)))return ok('Richtig: P(X ≥ 4) = 5p⁴(1 – p) + p⁵.');if(ch(V=>Math.pow(V.p,4)*(1-V.p)+Math.pow(V.p,5)))return no('Der Fehlschuss kann an 5 Stellen sein: Faktor (5 über 4) = 5.');if(ch(V=>5*Math.pow(V.p,4)*(1-V.p)))return no('Das ist genau 4. Mindestens 4 heißt: 4 oder 5 Treffer.');if(ch(V=>Math.pow(V.p,4)))return no('p⁴ allein lässt offen, was beim fünften Schuss passiert.');return no('Noch nicht. P(X = 4) + P(X = 5).')},
 hints:['Mindestens 4: genau 4 oder genau 5 Treffer.','P(X = 4) = (5 über 4) · p⁴ · (1 – p).'],sol:'P(X ≥ 4) = 5 · p<sup>4</sup> · (1 – p) + p<sup>5</sup>',expl:'Genau 4 Treffer: 5 Möglichkeiten für den einen Fehlschuss, je p⁴(1 – p). Dazu 5 Treffer: p⁵.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Fälle</h3>'+HANDBTNS,fig:handStep([['P(X = 4) = '+binom(5,4)+' · p<sup>4</sup> · (1 – p)','5 Stellen für den Fehler'],['P(X = 5) = p<sup>5</sup>',''],['Summe: 5p<sup>4</sup>(1 – p) + p<sup>5</sup>','']])}]}
]});

/* ================= 27 Weltbevölkerung ================= */
T2.push({nr:27,teil:2,title:'Weltbevölkerung',intro:'In der nachstehenden Tabelle ist für bestimmte Kalenderjahre die Schätzung der Weltbevölkerung (jeweils zur Jahresmitte) angegeben.<table class="tbl"><tr><th>Kalenderjahr</th><th>Weltbevölkerung in Milliarden</th></tr>'+[[1850,'1,260'],[1900,'1,650'],[1950,'2,536'],[1960,'3,030'],[1970,'3,700'],[1990,'5,327'],[2000,'6,140'],[2010,'6,957'],[2020,'7,790']].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</table><span style="font-size:12px;opacity:.7">Datenquellen: statista.com, statistik.at [17.05.2020].</span>',items:[
{id:'27a1',label:'a1',type:'input',gk:'FA 5.1*',
 q:'<b>a)</b> Im Zeitraum von 1850 bis 1950 hat sich die Weltbevölkerung annähernd verdoppelt. Nehmen Sie für diesen Zeitraum an, dass die Weltbevölkerung jährlich um den gleichen Prozentsatz gewachsen ist.<br><br><b>1)</b> Berechnen Sie diesen Prozentsatz.',
 fields:[IN('Prozentsatz:','%',80,'Prozentsatz')],
 grade:a=>{const v=nPl((a.v||[])[0]);if(v>=0.69&&v<=0.71)return ok('Richtig: rund 0,70 % pro Jahr.');if(v>=0.0069&&v<=0.0071)return ok('Richtig: Faktor-Zuwachs 0,0070, also rund 0,70 %.');if(tol(v,1,0.02))return no('Linear gerechnet (100 % in 100 Jahren). Gleicher Prozentsatz heißt exponentiell.');return no('Noch nicht. a¹⁰⁰ = 2 (oder 2,536/1,260).')},
 hints:['Von 1850 bis 1950 sind es 100 Jahre.','a<sup>100</sup> = 2,536/1,260 (oder ≈ 2).'],sol:'rund 0,70 %',expl:'Der jährliche Faktor ist die 100. Wurzel aus 2,536/1,260 ≈ 2,013, also rund 1,0070. Mit der Näherung „verdoppelt“ ergibt sich 1,00696. Beides führt auf rund 0,70 %.',
 walk:()=>[{t:'Händisch',html:'<h3>Hundertste Wurzel</h3>'+HANDBTNS,fig:handStep([['a<sup>100</sup> = '+fr('2,536','1,260'),'oder 2'],['a = ('+fr('2,536','1,260')+')<sup>1/100</sup> ≈ 1,0070',''],['Prozentsatz ≈ 0,70 %','']])}]},
{id:'27b1',label:'b1',type:'input',gk:'FA 2.2*',
 q:'<b>b)</b> Ab 1970 kann die Entwicklung der Weltbevölkerung näherungsweise durch eine lineare Funktion f beschrieben werden.<br><br><b>1)</b> Stellen Sie mithilfe der Werte für die Weltbevölkerung der Kalenderjahre 1970 und 2000 eine Funktionsgleichung von f in Abhängigkeit von der Zeit t auf (t in Jahren mit t = 0 für das Jahr 1970, f(t) in Milliarden).',
 fields:[IN('<span class="b6">f(t) =</span>','',180,'f(t)',{text:1})],
 grade:a=>{const f=Ex((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie t.');const g=V=>2.44/30*V.t+3.7,ok3=[0,30,50].every(t=>Math.abs(f({t})-g({t}))<0.006);if(ok3)return ok('Richtig: f(t) = 0,0813 · t + 3,7.');if([0,30].every(t=>Math.abs(f({t})-(2.44*t+3.7))<0.01))return no('Die Steigung ist 2,44 Milliarden in 30 Jahren. Gebraucht wird die Änderung pro Jahr.');if(Math.abs(f({t:0})-6.14)<0.01)return no('t = 0 ist das Jahr 1970. Den Wert dazu gibt die Angabe an.');return no('Noch nicht. k ist die Änderung pro Jahr, d der Wert für 1970.')},
 hints:['f(0) = 3,7 und f(30) = 6,14.','k = 2,44 : 30.'],sol:'f(t) = 0,0813 · t + 3,7',expl:'Zwei Punkte (0 | 3,7) und (30 | 6,14): Steigung 2,44/30 ≈ 0,0813 Milliarden pro Jahr, Achsenabschnitt 3,7.',
 walk:()=>[{t:'Händisch',html:'<h3>Gerade durch zwei Punkte</h3>'+HANDBTNS,fig:handStep([['k = '+fr('6,140 – 3,700',30)+' ≈ 0,0813',''],['d = f(0) = 3,7',''],['f(t) = 0,0813t + 3,7','']])}]},
{id:'27b2',label:'b2',type:'input',gk:'AN 1.1*',
 q:'<b>2)</b> Berechnen Sie, um wie viel Prozent der mithilfe von f ermittelte Wert für das Kalenderjahr 2020 vom in der obigen Tabelle angegebenen Wert abweicht.',
 fields:[IN('Abweichung:','%',80,'Abweichung')],
 grade:a=>{const v=nPl((a.v||[])[0]);if(Math.abs(Math.abs(v)-0.3)<0.05)return ok('Richtig: f(50) ≈ 7,77, Abweichung rund –0,3 %.');if(Math.abs(Math.abs(v)-0.024)<0.01)return no('Das ist die Abweichung in Milliarden. Gefragt ist der Prozentsatz bezogen auf 7,790.');return no('Noch nicht. (f(50) – 7,790) : 7,790.')},
 hints:['2020 ist t = 50.','(f(50) – 7,790) : 7,790.'],sol:'rund –0,3 %',expl:'f(50) ≈ 7,767 Milliarden, der Tabellenwert ist 7,790. Das Modell liegt rund 0,3 % darunter. Auch die Angabe 0,3 % zählt.',
 walk:()=>[{t:'Händisch',html:'<h3>Relativer Fehler</h3>'+HANDBTNS,fig:handStep([['f(50) = 0,0813 · 50 + 3,7 ≈ 7,767',''],[fr('7,767 – 7,790','7,790')+' ≈ –0,0030',''],['≈ –0,3 %','']])}]},
{id:'27c1',label:'c1',type:'input',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'<b>c)</b> In einem anderen Modell wird die Entwicklung der Weltbevölkerung ab 1970 durch die Funktion g modelliert.<div class="formula">g(t) = 3,7 · e<sup>–0,0001 · t<sup>2</sup> + 0,02 · t</sup></div>t … Zeit ab 1970 in Jahren<br>g(t) … Weltbevölkerung zur Zeit t in Milliarden<br>Gemäß diesem Modell wird die Weltbevölkerung zunächst zunehmen und in weiterer Folge abnehmen.<br><br><b>1)</b> Ermitteln Sie mithilfe der Funktion g das Maximum der Weltbevölkerung und das Kalenderjahr, in dem dies gemäß dem Modell eintreten soll.',
 fields:[IN('Maximum der Weltbevölkerung: rund','Milliarden',80,'Maximum'),IN('Kalenderjahr:','',80,'Jahr')],
 grade:a=>{const x=nPl((a.v||[])[0]),y=nPl((a.v||[])[1]),A=tol(x,10.06,0.06),B=y===2070;if(A&&B)return ok('Richtig: rund 10,1 Milliarden im Jahr 2070.');if(A)return half('Das Maximum stimmt. Beim Jahr zählt t ab 1970.');if(B)return half('Das Jahr stimmt. Das Maximum ist der Funktionswert an dieser Stelle.');if(y===100)return half('t = 100 stimmt, gefragt ist aber das Kalenderjahr.');return no('Noch nicht. g′(t) = 0 lösen.')},
 hints:['Maximum: g′(t) = 0. Der Exponent –0,0001t² + 0,02t hat bei t = 100 seinen Scheitel.','g(100) = 3,7 · e¹.'],sol:'rund 10,1 Milliarden im Jahr 2070',expl:'Weil die e-Funktion steigt, ist g dort maximal, wo der Exponent maximal ist: –0,0002t + 0,02 = 0, also t = 100. g(100) = 3,7 · e ≈ 10,06 Milliarden, im Jahr 1970 + 100 = 2070.',
 walk:()=>[{t:'Grafik',html:'<h3>Hochpunkt</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:200,y0:0,y1:11.5});const go=()=>anim(1600,k=>{let s=pl.axes([50,100,150,200],[2,4,6,8,10],'t in Jahren ab 1970','g(t)')+'<path d="'+pl.path(g27,0,200*Math.min(1,k*1.3)+0.5)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';if(k>.75)s+='<circle cx="'+pl.sx(100)+'" cy="'+pl.sy(10.06)+'" r="6" fill="'+AM+'"/>'+T(pl.sx(100),pl.sy(10.06)-14,'(100 | 10,06)',AM,{a:'middle',w:700})+ln(pl.sx(100),pl.sy(10.06),pl.sx(100),pl.sy(0),AM,2,'5 4');el.innerHTML=SV('Modell g mit Hochpunkt',s)});go();return go}},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['g(t):=3.7 e^(-0.0001t^2 + 0.02t)','→'],['Löse(g\'(t) = 0, t)','{t = 100}'],['g(100)','10.06']],['1970 + 100 = 2070.'])}]}
]});

/* ================= 28 Vitamin C ================= */
function fig28(){const X=v=>40+(v-80)*7.5,Y=h=>180-h*70;let s='';[0.5,1,1.5,2].forEach(h=>s+=ln(X(80),Y(h),X(120),Y(h),GRID,1)+tx(X(80)-4,Y(h)+3,String(h).replace('.',','),{a:'end',fs:9}));s+=ln(X(80),Y(0),X(120),Y(0),INK,1.2)+ln(X(80),Y(0),X(80),Y(2.1),INK,1.2)+tx(X(80)-4,Y(0)+3,'0',{a:'end',fs:9});
 [[80,90,0.5],[90,100,1.5],[100,120,1.5]].forEach(([a,b,h])=>s+='<rect x="'+X(a)+'" y="'+Y(h)+'" width="'+(X(b)-X(a))+'" height="'+(Y(0)-Y(h))+'" fill="rgba(31,42,68,.18)" stroke="'+INK+'" stroke-width="1.5"/>');
 s+=tx(X(85),Y(0)+13,'80 bis unter 90',{a:'middle',fs:9})+tx(X(95),Y(0)+13,'90 bis unter 100',{a:'middle',fs:9})+tx(X(110),Y(0)+13,'100 bis 120',{a:'middle',fs:9})+tx(X(100),Y(0)+27,'mg Vitamin C pro 100 g',{a:'middle',fs:9});return box(360,215,s,'Histogramm des Vitamin-C-Gehalts')}
T2.push({nr:28,teil:2,title:'Vitamin C',intro:'Vitamin C erfüllt viele wichtige Aufgaben im menschlichen Körper.',items:[
{id:'28a1',label:'a1',type:'input',gk:'WS 1.1*',
 q:'<b>a)</b> Brokkoli enthält durchschnittlich 100 mg Vitamin C pro 100 g.<br>Bei einem Gemüsegroßhändler wird eine Zufallsstichprobe von 50 Portionen frischem Brokkoli entnommen und für jede Portion der Vitamin-C-Gehalt pro 100 g gemessen.<br>Der Flächeninhalt eines Rechtecks im nachstehenden Histogramm entspricht der absoluten Häufigkeit der Portionen dieser Stichprobe im jeweiligen Bereich.'+fig28()+'<b>1)</b> Ermitteln Sie die Anzahl der Portionen in der Zufallsstichprobe, die 100 mg bis 120 mg Vitamin C pro 100 g aufweisen.',
 fields:[IN('Anzahl:','',70,'Anzahl')],
 grade:a=>{const v=nPl((a.v||[])[0]);if(v===30)return ok('Richtig: 20 · 1,5 = 30.');if(v===15)return no('Die Klasse ist 20 breit, nicht 10.');if(tol(v,1.5,0.01))return no('Die Höhe ist keine Anzahl. Fläche = Breite · Höhe.');return no('Noch nicht. Fläche des rechten Rechtecks.')},
 hints:['Fläche = Anzahl.','Breite 20, Höhe 1,5.'],sol:'30 Portionen',expl:'Das rechte Rechteck ist 20 mg breit und 1,5 hoch: 30 Portionen. Probe: 5 + 15 + 30 = 50.',
 walk:()=>[{t:'Händisch',html:'<h3>Breite mal Höhe</h3>'+HANDBTNS,fig:handStep([['Breite: 120 – 100 = 20',''],['Höhe: 1,5',''],['20 · 1,5 = 30','Probe: 5 + 15 + 30 = 50']])}]},
{id:'28a2',label:'a2',type:'input',gk:'WS 2.3*',
 q:'Von der Zufallsstichprobe werden 3 Portionen ohne Zurücklegen entnommen.<br><br><b>2)</b> Berechnen Sie die Wahrscheinlichkeit, dass höchstens 2 dieser Portionen 100 mg bis 120 mg Vitamin C pro 100 g aufweisen.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'P')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,0.7929,0.002))return ok('Richtig: 1 – (30 · 29 · 28)/(50 · 49 · 48) ≈ 0,793.');if(tol(v,0.784,0.002))return no('Mit Zurücklegen gerechnet (0,6³). Hier wird ohne Zurücklegen gezogen.');if(tol(v,0.2071,0.002))return no('Das ist „alle 3“. Gesucht ist das Gegenereignis.');return no('Noch nicht. Gegenereignis: alle drei im Bereich 100 bis 120 mg.')},
 hints:['„Höchstens 2“: Gegenereignis ist „alle 3“.','Ohne Zurücklegen: 30/50 · 29/49 · 28/48.'],sol:'P = 1 – '+fr('30 · 29 · 28','50 · 49 · 48')+' ≈ 0,793',expl:'Alle drei aus der 30er-Gruppe: 30/50 · 29/49 · 28/48 ≈ 0,207. Höchstens zwei ist der Rest, rund 79,3 %.',
 walk:()=>[{t:'Händisch',html:'<h3>Gegenereignis</h3>'+HANDBTNS,fig:handStep([['P(alle 3) = '+fr(30,50)+' · '+fr(29,49)+' · '+fr(28,48)+' ≈ 0,207','ohne Zurücklegen'],['P(höchstens 2) = 1 – 0,207',''],['≈ 0,793','']])}]},
{id:'28b1',label:'b1',type:'open',gk:'AG 2.1*',rows:3,ph:'Begründung …',
 q:'<b>b)</b> Ein Getränkehersteller möchte Fruchtsaft so in Flaschen abfüllen, dass jede Flasche 100 mg Vitamin C enthält.<br>Es stehen zur Verfügung:<br>• Birnensaft mit 20 mg Vitamin C pro 100 ml<br>• Orangensaft mit 35 mg Vitamin C pro 100 ml<br>• Mischungen aus diesen beiden Säften<br>Emine behauptet, dass der Vitamin-C-Gehalt von 100 mg bei Flaschen mit einem Fassungsvermögen von 250 ml nicht erreicht werden kann.<br><br><b>1)</b> Begründen Sie, warum Emines Behauptung richtig ist.',
 rub:{min:6,need:2,crit:[{t:'250 ml Orangensaft enthalten nur 87,5 mg',any:[/87[,.]5/,/2[,.]5\s*(·|\*|x|mal)\s*35/i]},{t:'weniger als 100 mg (selbst mit dem vitaminreichsten Saft)',any:[/(weniger|unter|kleiner|nicht)[^.]{0,30}100|100[^.]{0,30}(nicht\s*erreich|verfehlt)|höchstens\s*87/i]}],
  flags:[{re:/birnensaft[^.]{0,30}(mehr|reicht)/i,msg:'Birnensaft hat weniger Vitamin C als Orangensaft. Der beste Fall ist reiner Orangensaft.'}]},
 hints:['Welcher Saft liefert am meisten Vitamin C?','250 ml reiner Orangensaft: 2,5 · 35 mg.'],sol:'Selbst 250 ml reiner Orangensaft enthalten nur 2,5 · 35 = 87,5 mg Vitamin C, also weniger als 100 mg. Jede Mischung mit Birnensaft enthält noch weniger.',expl:'Den höchsten Gehalt hat reiner Orangensaft. Schon der reicht nicht, also auch keine Mischung.',
 walk:()=>[{t:'Händisch',html:'<h3>Bester Fall</h3>'+HANDBTNS,fig:handStep([['reiner Orangensaft: 2,5 · 35 mg','am meisten Vitamin C'],['= 87,5 mg &lt; 100 mg',''],['jede Mischung: noch weniger','']])}]},
{id:'28b2',label:'b2',type:'input',gk:'AG 2.5*',
 q:'Die zur Verfügung stehenden Fruchtsäfte werden so gemischt, dass 350 ml Saft genau 100 mg Vitamin C enthalten.<br><br><b>2)</b> Ermitteln Sie, wie viele Milliliter Birnensaft mit wie vielen Millilitern Orangensaft dafür gemischt werden müssen.',
 fields:[IN('Birnensaft:','ml',80,'Birnensaft'),IN('Orangensaft:','ml',80,'Orangensaft')],
 grade:a=>{const x=nPl((a.v||[])[0]),y=nPl((a.v||[])[1]);if(x===150&&y===200)return ok('Richtig: 150 ml Birnensaft und 200 ml Orangensaft.');if(x===200&&y===150)return no('Vertauscht. Probe: Rechnen Sie nach, wie viel Vitamin C Ihre Mischung enthält.');return no('Noch nicht. I: 0,2x + 0,35y = 100, II: x + y = 350.')},
 hints:['Pro ml: Birne 0,2 mg, Orange 0,35 mg.','x + y = 350 und 0,2x + 0,35y = 100.'],sol:'150 ml Birnensaft und 200 ml Orangensaft',expl:'Aus x + y = 350 und 0,2x + 0,35y = 100 folgt 0,15y = 30, also y = 200 und x = 150. Probe: 30 + 70 = 100 mg.',
 walk:()=>[{t:'Händisch',html:'<h3>Gleichungssystem</h3>'+HANDBTNS,fig:handStep([['I: 0,2x + 0,35y = 100','Vitamin C'],['II: x + y = 350','Menge'],['x = 150, y = 200','Probe: 30 + 70 = 100']])},{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Löse({0.2x + 0.35y = 100, x + y = 350}, {x, y})','{{x = 150, y = 200}}']],[])}]}
]});

window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2022-05']={id:'2022-05',date:'03.05.2022',kind:'Haupttermin',tasks:[].concat(window.T1_2022_05.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Haupttermin 03.05.2022 (OpenMath). */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const E={
A1:{steps:[{t:'Probe mit a = –1',m:fr('–2','–1')+' = 2, &nbsp; –(–1) = 1',x:'Beide positiv.'},{t:'Allgemein',m:'negativ : negativ = positiv',x:'a – 1 &lt; 0 und a &lt; 0.'}]},
A2:{viz:h=>B(h,{W:300,H:200,x0:-1,x1:7,y0:-6,y1:8,label:'x² – 6x + a + 4',init:V=>V.axes([1,2,3,4,5,6],[-4,4],'x','')}),steps:[
 {t:'Umformen',m:'x<sup>2</sup> – 6x + a + 4 = 0'},
 {t:'Scheitel unter der Achse',m:'9 – (a + 4) &gt; 0 ⇒ a &lt; 5',a:V=>{V.path(x=>x*x-6*x+4+4,-0.5,6.5,{c:PEN});V.pt(3,-1,{c:HI,lab:'a = 4'})}}]},
A3:{steps:[{t:'Erste Zeile',m:'1 – 3s = 10 ⇒ s = –3'},{t:'Dritte Zeile',m:'a = –5 + 2 · (–3) = –11'}]},
A4:{steps:[{t:'Skalarprodukt',m:'7 · x – 3a · y = 0'},{t:'Prüfen',m:'7 · 1,5a – 3a · 3,5 = 0 ✓; &nbsp; 7 · (–6a²) – 3a · (–14a) = 0 ✓'}]},
A5:{steps:[{t:'Linkes Dreieck',m:'b = '+fr('q','cos(α)')+', &nbsp; h = q · tan(α)'},{t:'Rechtes Dreieck',m:'a = '+fr('p','cos(β)')+', &nbsp; c = q + '+fr('h','tan(β)')}]},
A6:{viz:h=>B(h,{W:300,H:180,x0:0,x1:360,y0:-1.3,y1:1.3,label:'sin(α)',init:V=>{V.axes([90,180,270,360],[-1,1],'α','');V.path(x=>Math.sin(x*Math.PI/180),0,360,{an:''})}}),steps:[
 {t:'sin ≥ 0',m:'[0°; 180°]',a:V=>V.line(0,0,180,0,{c:PEN,w:4})},
 {t:'sin ≠ 1',m:'90° weglassen ⇒ [0°; 90°)',a:V=>V.pt(90,1,{c:HI})}]},
A7:{steps:[{t:'Symmetrie und Periode',m:'f(x) = f(–x) → B, &nbsp; f(x + m) = f(x) → E'},{t:'Monotonie und Nullstellen',m:'fallend → D, &nbsp; f(x) ≠ 0 → F'}]},
A8:{steps:[{t:'Einsetzen',m:'f(x + 2) = k(x + 2) + d'},{t:'Vergleichen',m:'= kx + d + 2k = f(x) + 2k'}]},
A9:{viz:h=>B(h,{W:300,H:190,x0:0,x1:6,y0:0,y1:6,label:'3/x',init:V=>V.axes([1,2,3,4,5],[1,3,5],'x','')}),steps:[
 {t:'Typ',m:'indirekt proportional: f(x) = '+fr('a','x')},{t:'Treffer',m:'3 · x<sup>–1</sup> = '+fr(3,'x'),a:V=>V.path(x=>3/x,0.5,6,{c:PEN})}]},
A10:{viz:h=>B(h,{W:280,H:200,x0:-3,x1:3,y0:-9,y1:9,label:'ungerade Hochzahl',init:V=>{V.axes([-2,2],[-8,8],'x','');V.path(x=>x*x*x,-2.1,2.1,{an:''})}}),steps:[
 {t:'Punktsymmetrie',m:'f(–2) = –f(2)',a:V=>{V.pt(-2,-8,{c:PEN,lab:'v'});V.pt(2,8,{c:PEN,lab:'w'})}},{t:'Gleichung',m:'v = –w'}]},
A11:{viz:h=>B(h,{W:300,H:190,x0:0,x1:5.5,y0:0,y1:1.1,label:'Halbwertszeit',init:V=>{V.axes([1,2,3,4,5],[0.5,1],'t in T','');V.path(t=>Math.pow(0.5,t),0,5.5,{an:''})}}),steps:[
 {t:'Nach T',m:'m(T) = ½ m(0)',a:V=>V.pt(1,0.5,{c:PEN})},{t:'Jede weitere Halbwertszeit',m:'m(5T) = ½ m(4T)',a:V=>{V.pt(4,1/16,{c:HI});V.pt(5,1/32,{c:HI})}}]},
A12:{viz:h=>B(h,{W:320,H:190,x0:0,x1:0.02,y0:-1.4,y1:1.4,label:'Schwingungen',init:V=>V.axes([0.01,0.02],[-1,1],'t','')}),steps:[
 {t:'Amplitude',m:'1 &lt; '+fr(6,5)+' &lt; '+fr(5,4)+' ⇒ g',a:V=>V.path(t=>1.25*Math.sin(800*t),0,0.02,{c:PEN})},
 {t:'Frequenz',m:'500 &lt; 600 &lt; 800 ⇒ h am tiefsten',a:V=>V.path(t=>1.2*Math.sin(500*t),0,0.02,{c:HI})}]},
A13:{steps:[{t:'Zunahme',m:'G(6) – G(0) = 6 · 190 = 1 140 g'},{t:'Relativ',m:fr('1 140','3 200')+' = 0,35625 = 35,625 %'}]},
A14:{viz:h=>B(h,{W:300,H:210,x0:0,x1:5.3,y0:0,y1:1.35,label:'s(t)',init:V=>{V.axes([1,2,3,4,5],[0.4,0.8,1.2],'t','s');V.path(t=>0.05*t*t,0,5.2,{an:''})}}),steps:[
 {t:'Sekante [0; 4]',m:'Steigung 0,2 m/s',a:V=>V.line(0,0,4,0.8,{c:PEN,w:2.5})},
 {t:'Parallel ab t = 1',m:'trifft s bei t<sub>1</sub> = 3',a:V=>{V.line(1,0.05,3,0.45,{c:HI,w:3});V.pt(3,0.45,{c:HI})}}]},
A15:{steps:[{t:'Konstanter Faktor',m:'(a<sup>2</sup> · (f + g))′ = a<sup>2</sup> · (f + g)′'},{t:'Summenregel',m:'= a<sup>2</sup> · f′ + a<sup>2</sup> · g′',x:'Nach x abgeleitet, a² bleibt stehen.'}]},
A16:{viz:h=>B(h,{W:300,H:220,x0:0,x1:8.5,y0:-0.5,y1:7,label:'f und F',init:V=>{V.axes([2,4,6,8],[2,4,6],'x','');V.path(x=>x<=4?1:1-(x-4)/4,0,8,{an:''})}}),steps:[
 {t:'Bis 4',m:'F(4) = 4 · 1 = 4',a:V=>{V.area(x=>x<=4?1:1-(x-4)/4,0,4,{fill:'rgba(31,79,191,.25)'});V.line(0,0,4,4,{c:PEN,w:3})}},
 {t:'Von 4 bis 8',m:'F(8) = 4 + 2 = 6, flacher werdend',a:V=>{V.area(x=>1-(x-4)/4,4,8,{fill:'rgba(180,83,42,.35)'});V.path(x=>4+(x-4)-(x-4)*(x-4)/8,4,8,{c:HI})}}]},
A17:{viz:h=>B(h,{W:300,H:200,x0:-3,x1:3,y0:0,y1:6,label:'T(–1|2), H(1|4)',init:V=>V.axes([-2,-1,1,2],[2,4],'x','')}),steps:[
 {t:'Skizze',m:'f = –x³/2 + 3x/2 + 3',a:V=>{V.path(x=>-x*x*x/2+1.5*x+3,-2.4,2.4,{c:PEN});V.pt(-1,2,{c:HI});V.pt(1,4,{c:HI})}},
 {t:'Ablesen',m:'nach 1 fallend; Wechsel in (0; 2)'}]},
A18:{steps:[{t:'Hauptsatz',m:'∫<sub>0</sub><sup>7</sup> f(t) dt = F(7) – F(0) = 4 – 6 = –2'},{t:'Deutung',m:'absolute Änderung: Wasserstand sinkt um 2 mm'}]},
A19:{steps:[{t:'Reichste 50 %',m:'96 %'},{t:'Rest',m:'ärmste 50 %: 100 % – 96 % = 4 %'}]},
A20:{steps:[{t:'Anteile',m:'40 % + 52 % + 8 %'},{t:'Gewichtetes Mittel',m:'0,4 · 26 376 + 0,52 · 28 511 + 0,08 · 23 427 ≈ 27 250'}]},
A21:{steps:[{t:'Alle',m:'5 282 + 47 152 + 32 370 = 84 804'},{t:'Anteil',m:fr('5 282','84 804')+' ≈ 0,062'}]},
A22:{steps:[{t:'Binomialkoeffizient',m:PK.binom(20,4)+' = Anzahl der 4er-Auswahlen'},{t:'Deutung',m:'4 845 Möglichkeiten für eine Vierergruppe aus 20'}]},
A23:{viz:h=>B(h,{W:280,H:200,x0:0,x1:5,y0:0,y1:0.5,label:'P(X = k)',init:V=>{V.axes([1,2,3,4],[0.2,0.4],'k','');V.line(1,0,1,0.2,{c:INK,w:5,an:''});V.line(4,0,4,0.2,{c:INK,w:5,an:''})}}),steps:[
 {t:'Doppelt so groß',m:'P(X = 2) = 2 · 0,2 = 0,4',a:V=>V.line(2,0,2,0.4,{c:PEN,w:5})},
 {t:'Summe 1',m:'P(X = 3) = 1 – 0,8 = 0,2',a:V=>V.line(3,0,3,0.2,{c:HI,w:5})}]},
A24:{steps:[{t:'p aus E(X)',m:'30p = 12 ⇒ p = 0,4'},{t:'Technologie',m:'P(X ≤ 20) – P(X ≤ 17) ≈ 0,0204'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2022-05'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
