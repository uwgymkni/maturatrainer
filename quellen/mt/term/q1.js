/* Maturatrainer · Probematura Nebentermin 10. Jänner 2024, Teil 1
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
function sketch(el,a,ch,lock,mk){const draw=()=>{const f=mk(a.st);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Skizze löschen</button></div>');const svg=el.querySelector('svg');
  if(!lock){svg.style.cursor='crosshair';let cur=null;
   svg.onpointerdown=e=>{e.preventDefault();svg.setPointerCapture(e.pointerId);cur=[f.toG(svgPt(svg,e))];const old=svg.querySelector('#old');if(old)old.remove();
    svg.onpointermove=ev=>{const g=f.toG(svgPt(svg,ev)),l=cur[cur.length-1];if(Math.hypot((g[0]-l[0])/f.sx,(g[1]-l[1])/f.sy)>0.012){cur.push(g);const p=svg.querySelector('#stk');if(p)p.setAttribute('d','M'+cur.map(q=>f.Xp(q[0]).toFixed(1)+' '+f.Yp(q[1]).toFixed(1)).join(' L'))}}};
   svg.onpointerup=()=>{svg.onpointermove=null;if(cur){a.st=cur.map(p=>[+p[0].toFixed(3),+p[1].toFixed(3)]);cur=null;ch();draw()}};
   svg.insertAdjacentHTML('beforeend','<path id="stk" fill="none" stroke="'+PEN+'" stroke-width="3" stroke-linecap="round"/>')}
  const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.st=null;ch();draw()}};draw()}

const nP=s=>num(String(s||'').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(/€|euro/gi,''));
const wav=(a,b)=>x=>a*Math.sin(b*x);
const PI=Math.PI;

/* 1 */
T1.push({nr:1,title:'Lineare Gleichung',items:[{id:'A1',type:'open',gk:'AG 1.2',rows:2,ph:'z. B. c = … mit …',
 q:'Gegeben ist die folgende Gleichung in der Variablen x ∈ ℤ:<div class="formula">2 · x – c = 0 mit c ∈ ℝ</div><b>Aufgabenstellung:</b><br>Geben Sie alle reellen Zahlen c an, für die diese Gleichung eine Lösung in ℤ hat.',
 rub:{min:3,need:1,crit:[{t:'Alle geraden ganzen Zahlen (c = 2 · k mit k ∈ ℤ)',any:[/gerad\w*\s*(ganz|zahl)/i,/c\s*=\s*2\s*\*?\s*·?\s*[kn]\b/i,/2\s*·?\s*\*?\s*[kn]\s*(mit|,|;)?\s*[kn]\s*(∈|aus|element)\s*(ℤ|z\b|ganz)/i,/-\s*4\s*[,;]\s*-\s*2\s*[,;]\s*0\s*[,;]\s*2\s*[,;]\s*4/,/-\s*2\s*[,;]\s*0\s*[,;]\s*2\s*[,;]\s*4/]}],
  flags:[{re:/(natürlich|ℕ)/i,msg:'Auch negative gerade Zahlen gehören dazu: c = –2 ergibt x = –1.'},{re:/ungerad/i,msg:'Bei ungeradem c wäre x = c/2 keine ganze Zahl.'},{re:/alle\s*(reellen|ganzen)\s*zahlen/i,msg:'Nicht jede ganze Zahl passt: c = 3 ergibt x = 1,5.'}]},
 hints:['Lösen Sie nach x auf: x = '+fr('c',2)+'.','Wann ist '+fr('c',2)+' eine ganze Zahl?'],sol:'c ∈ {…, –4, –2, 0, 2, 4, …}, also alle geraden ganzen Zahlen (c = 2 · k mit k ∈ ℤ)',
 expl:'Aus 2x – c = 0 folgt x = c : 2. Das ist genau dann eine ganze Zahl, wenn c eine gerade ganze Zahl ist. Negative Werte und 0 gehören dazu.'}]});

/* 2 */
T1.push({nr:2,title:'Spenden',items:[{id:'A2',type:'input',gk:'AG 2.1*',
 q:'Anton spendet an 3 Forschungseinrichtungen jeweils einen Geldbetrag von a Euro und an 5 Tierschutzvereine jeweils einen Geldbetrag von (a + 10) Euro.<br><br><b>Aufgabenstellung:</b><br>Geben Sie den durchschnittlichen Geldbetrag G (in Euro), den Anton gespendet hat, in Abhängigkeit von a an.',
 fields:[IN('<span class="b6">G =</span>','Euro',220,'Term für G',{text:1,ph:'z. B. (3·a + …) / …'})],
 grade:a=>{const f=Ex((a.v||[])[0],['a']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie a.');const T=[{a:0},{a:7},{a:20}];if(sameF(f,V=>V.a+6.25,T))return ok('Richtig: G = (3a + 5(a + 10)) : 8 = a + 6,25.');if(sameF(f,V=>(V.a+V.a+10)/2,T))return no('Das ist der Mittelwert der beiden Beträge. Es gibt aber 3 kleine und 5 größere Spenden: gewichtet mitteln.');if(sameF(f,V=>3*V.a+5*(V.a+10),T))return no('Das ist die Summe aller Spenden. Durch die Anzahl 8 teilen.');return no('Noch nicht. Summe aller 8 Spenden durch 8.')},
 hints:['Summe: 3 · a + 5 · (a + 10).','Es sind insgesamt 8 Spenden.'],sol:'G = '+fr('3 · a + 5 · (a + 10)',8)+' = a + 6,25 Euro',
 expl:'Gewichtetes Mittel: Die 5 größeren Spenden zählen fünffach. (3a + 5a + 50) : 8 = a + 6,25. Der einfache Mittelwert a + 5 berücksichtigt die Anzahlen nicht.'}]});

/* 3 */
T1.push({nr:3,title:'Kraft und Beschleunigung',items:[{id:'A3',type:'input',gk:'AG 2.5',
 q:'Wirkt eine Kraft auf einen ruhenden Körper, so wird dieser Körper in Richtung der Kraft beschleunigt. Für den Betrag der Kraft gilt F = m · a, wobei mit m die Masse und mit a die Beschleunigung des Körpers bezeichnet wird (F in Newton (N), m in kg, a in m/s²).<br>Auf eine bestimmte ruhende Kugel wirkt eine Kraft von F<sub>1</sub> = 5 N. Dadurch wird diese Kugel mit a<sub>1</sub> = 0,625 m/s<sup>2</sup> beschleunigt. Auf eine zweite ruhende Kugel gleicher Masse soll eine Kraft F<sub>2</sub> so wirken, dass diese Kugel mit a<sub>2</sub> = 0,5 m/s<sup>2</sup> beschleunigt wird.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie F<sub>2</sub> in N.',
 fields:[IN('<span class="b6">F<sub>2</sub> =</span>','N',80,'F2')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-4)<1e-6)return ok('Richtig: m = 8 kg, F₂ = 8 · 0,5 = 4 N.');if(Math.abs(v-8)<1e-6)return no('8 ist die Masse in kg. Mit a₂ = 0,5 multiplizieren.');if(Math.abs(v-6.25)<1e-6)return no('Verhältnis umgedreht: Bei kleinerer Beschleunigung braucht man weniger Kraft.');return no('Noch nicht. Zuerst m = F₁ : a₁, dann F₂ = m · a₂.')},
 hints:['m = '+fr('F<sub>1</sub>','a<sub>1</sub>')+'.','F und a sind bei gleicher Masse direkt proportional.'],sol:'F<sub>2</sub> = 4 N',
 expl:'m = 5 : 0,625 = 8 kg. F<sub>2</sub> = 8 · 0,5 = 4 N. Kürzer: a sinkt auf 0,5 : 0,625 = 0,8, also auch F auf 0,8 · 5 = 4.'}]});

/* 4 */
T1.push({nr:4,title:'Position eines Schiffes',items:[{id:'A4',type:'input',gk:'AG 3.3*',
 q:'Ein Schiff fährt an einem bestimmten Tag von 8:10 Uhr bis 8:30 Uhr mit konstanter Geschwindigkeit einen geradlinigen Kurs.<br>In einem kartesischen Koordinatensystem wird die Position dieses Schiffes um 8:10 Uhr durch den Punkt A = (2 | 3) festgelegt, die Position um 8:30 Uhr durch den Punkt B = (10 | 5).<br>Der Vektor '+vec('s')+' beschreibt die Veränderung der Position dieses Schiffes in einem Zeitintervall von 5 min.<br><br><b>Aufgabenstellung:</b><br>Geben Sie die Komponenten des Vektors '+vec('s')+' an.',
 fields:[IN('<span class="b6">'+vec('s')+' = (</span>','',60,'s1'),IN('<span class="b6">|</span>','<span class="b6">)</span>',60,'s2')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]);if(isNaN(x)||isNaN(y))return no('Bitte beide Komponenten eintragen.');if(Math.abs(x-2)<1e-9&&Math.abs(y-0.5)<1e-9)return ok('Richtig: '+'s = (2 | 0,5).');if(Math.abs(x-8)<1e-9&&Math.abs(y-2)<1e-9)return no('Das ist die Verschiebung in 20 min. 5 min sind ein Viertel davon.');if(Math.abs(x+2)<1e-9&&Math.abs(y+0.5)<1e-9)return no('Richtung umgedreht: B – A, nicht A – B.');return no('Noch nicht. B – A ist die Bewegung in 20 min.')},
 hints:['B – A = (8 | 2) beschreibt 20 Minuten.','5 min sind ein Viertel von 20 min.'],sol:vec('s')+' = (2 | 0,5)',
 expl:'In 20 min bewegt sich das Schiff um B – A = (8 | 2). Bei konstanter Geschwindigkeit ist es in 5 min ein Viertel davon: (2 | 0,5).'}]});

/* 5 */
T1.push({nr:5,title:'Paralleler Vektor',items:[{id:'A5',type:'input',gk:'AG 3.3*',
 q:'Gegeben ist der Vektor '+vec('a')+' = '+cv(2,'–1',3)+'.<br>Ein Vektor '+vec('b')+' soll zum Vektor '+vec('a')+' parallel sein und eine größere Länge als '+vec('a')+' haben.<br><br><b>Aufgabenstellung:</b><br>Geben Sie die Komponenten eines möglichen Vektors '+vec('b')+' an.',
 fields:[IN('<span class="b6">'+vec('b')+' = (</span>','',56,'b1'),IN('<span class="b6">|</span>','',56,'b2'),IN('<span class="b6">|</span>','<span class="b6">)</span>',56,'b3')],
 grade:a=>{const v=(a.v||[]).map(nP);if(v.length<3||v.some(isNaN))return no('Bitte alle drei Komponenten eintragen.');const k=v[0]/2;const par=Math.abs(v[1]+k)<1e-9&&Math.abs(v[2]-3*k)<1e-9;if(!par)return no('Nicht parallel: Alle drei Komponenten müssen mit demselben Faktor aus (2 | –1 | 3) entstehen.');if(Math.abs(k)>1+1e-9)return ok('Richtig: b = '+String(k).replace('.',',')+' · a, länger als a.');if(Math.abs(Math.abs(k)-1)<1e-9)return no('Parallel ja, aber gleich lang. Der Faktor muss vom Betrag größer als 1 sein.');return no('Parallel ja, aber kürzer. Nehmen Sie einen Faktor wie 2 oder –3.')},
 hints:['Parallel heißt: '+vec('b')+' = k · '+vec('a')+'.','Länger heißt: | k | &gt; 1.'],sol:'z. B. '+vec('b')+' = (4 | –2 | 6); jedes k · (2 | –1 | 3) mit | k | &gt; 1',
 expl:'Parallele Vektoren sind Vielfache voneinander. Mit k = 2 ist '+vec('b')+' doppelt so lang. Auch k = –2 ist richtig: Gegenrichtung zählt als parallel.'}]});

/* 6 */
function fig6(sol){let s='<path d="M60 232 Q220 300 380 232 Z" fill="none" stroke="'+INK+'" stroke-width="1.6"/>'+ln(220,232,220,22,INK,3)+'<path d="M220 52 L110 210 L220 210 Z" fill="'+(sol?'rgba(46,139,87,.12)':'none')+'" stroke="'+INK+'" stroke-width="1.6"/>';
 s+='<path d="M210 210 v-10 h10" fill="none" stroke="'+INK+'"/><circle cx="214" cy="205" r="1.4" fill="'+INK+'"/>'+'<path d="M209 68 A 18 18 0 0 0 220 70" fill="none" stroke="'+INK+'"/>'+tx(204,86,'α',{it:1,fs:13});
 s+=ln(240,22,240,210,INK,1)+ln(234,22,246,22,INK,1)+ln(234,210,246,210,INK,1)+tx(248,122,'h',{it:1,fs:13})+ln(200,22,200,52,INK,1)+ln(194,22,206,22,INK,1)+ln(194,52,206,52,INK,1)+tx(186,42,'d',{it:1,fs:13,a:'end'})+tx(162,226,'b',{it:1,fs:13,a:'middle'});
 if(sol)s+=tx(110,140,'h – d',{c:OKC,fs:12,a:'end'})+ln(116,136,212,136,OKC,1,'3 3')+tx(165,198,'b',{c:OKC,fs:12,a:'middle'});
 return box(400,280,s,'Segelboot mit Mast und Segel')}
T1.push({nr:6,title:'Segelboot',items:[{id:'A6',type:'input',gk:'AG 4.1*',
 q:'In der nachstehenden Abbildung ist ein Modell eines Segelboots dargestellt.'+fig6()+'<b>Aufgabenstellung:</b><br>Stellen Sie eine Formel zur Berechnung des Winkels α auf. Verwenden Sie dabei h, d und b.',
 fields:[IN('<span class="b6">α =</span>','',220,'Formel für α',{text:1,ph:'z. B. arctan(…)'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/tan\s*\^?\s*(-|–)\s*1|tan⁻¹/gi,'arctan').replace(/sin\s*\^?\s*(-|–)\s*1|sin⁻¹/gi,'arcsin').replace(/cos\s*\^?\s*(-|–)\s*1|cos⁻¹/gi,'arccos');const f=Ex(s,['h','d','b']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie h, d, b und arctan.');const T=[{h:10,d:2,b:5},{h:7,d:1,b:3},{h:12,d:3,b:9}],ch=g=>sameF(f,g,T);
   if(ch(V=>Math.atan(V.b/(V.h-V.d))))return ok('Richtig: α = arctan(b : (h – d)).');if(ch(V=>Math.atan(V.b/V.h)))return no('Die Kathete am Mast ist nur h – d lang, nicht h.');if(ch(V=>Math.atan((V.h-V.d)/V.b)))return no('Gegen- und Ankathete vertauscht. b liegt α gegenüber.');if(ch(V=>Math.tan(V.b/(V.h-V.d))))return no('Für den Winkel braucht man die Umkehrfunktion arctan.');return no('Noch nicht. Im rechtwinkeligen Dreieck: tan(α) = b : (h – d).')},
 hints:['Die senkrechte Kathete des Segels ist h – d lang.','b liegt dem Winkel α gegenüber.'],sol:'α = arctan('+fr('b','h – d')+')',solFig(d){d.innerHTML=fig6(true)},
 expl:'Das Segel ist ein rechtwinkeliges Dreieck. Am Mast liegt die Ankathete mit Länge h – d, unten die Gegenkathete b. tan(α) = b : (h – d). Gleichwertig: α = arcsin(b : √(b² + (h – d)²)).'}]});

/* 7 */
const f7=x=>x*x*x+3*x*x;
function fig7(sol){const pl=P({W:300,H:260,x0:-3.6,x1:2.6,y0:-1.6,y1:4.8,l:10,r:10,t:10,b:10});let s=grid(pl,-3,2,-1,4)+pl.axes([-3,-2,-1,1,2],[-1,1,2,3,4],'x','f(x)',true);
 s+='<path d="'+pl.path(f7,-3.25,1.08)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(0.6),pl.sy(2.6),'f',{it:1,fs:13});
 if(sol)s+='<path d="'+pl.path(f7,-3.25,-2)+'" fill="none" stroke="'+OKC+'" stroke-width="4"/><circle cx="'+pl.sx(-1)+'" cy="'+pl.sy(2)+'" r="5" fill="'+OKC+'"/>'+tx(pl.sx(-1)+8,pl.sy(2)-6,'W',{c:OKC,fs:12});
 return box(300,260,s,'Graph von f')}
T1.push({nr:7,title:'Monotonie- und Krümmungsverhalten einer Polynomfunktion',items:[{id:'A7',type:'lueck',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Nachstehend ist der Graph der Polynomfunktion 3. Grades f dargestellt. Alle charakteristischen Punkte dieses Graphen (Schnittpunkte mit den Achsen, Extrempunkte, Wendepunkte) haben ganzzahlige Koordinaten.'+fig7()+'<b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Funktion f ist im Intervall {1} streng monoton steigend und ändert ihr Krümmungsverhalten an der Stelle {2}.',
 g1:['(–∞; –2)','(–1; 1)','(–2; 0)'],g2:['x = –2','x = –1','x = 0'],ans:[0,1],
 hints:['Steigend: von links unten nach rechts oben, bis zum Hochpunkt bei x = –2.','Krümmungswechsel: Wendestelle, genau zwischen Hoch- und Tiefpunkt.'],sol:'① (–∞; –2) &nbsp; ② x = –1',solFig(d){d.innerHTML=fig7(true)},
 expl:'Bis zum Hochpunkt (–2 | 4) steigt f, zwischen –2 und 0 fällt f, ab 0 steigt f wieder. (–1; 1) enthält fallende Teile. Bei einer Polynomfunktion 3. Grades liegt die Wendestelle genau in der Mitte zwischen den Extremstellen: x = –1.'}]});

/* 8 */
T1.push({nr:8,title:'Swimmingpool',items:[{id:'A8',type:'open',gk:'FA 2.3*',rows:3,pm:'[0 / ½ / 1 P.]',ph:'180: …   –30: …',
 q:'Aus einem Swimmingpool wird Wasser abgelassen.<br>Die Funktion h: [0; 6] → ℝ mit h(t) = 180 – 30 · t beschreibt modellhaft die Höhe der Wasseroberfläche in Abhängigkeit von der Zeit t (t in h, h(t) in cm).<br><br><b>Aufgabenstellung:</b><br>Interpretieren Sie die Koeffizienten 180 und –30 im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheiten.',
 rub:{min:12,need:3,crit:[{t:'180: Höhe zu Beginn (t = 0) in cm',all:[/180/,/(beginn|anfang|start|t\s*=\s*0|zu\s*beginn|ursprünglich|ausgangs)/i]},{t:'–30: sinkt um 30 cm pro Stunde',all:[/30/,/(pro|je|jede|in\s*einer|\/)\s*(stunde|h\b)/i]},{t:'Einheiten cm und cm/h',all:[/cm/i,/cm\s*(\/|pro|je)\s*(h|stunde)/i]}],
  flags:[{re:/30\s*(cm)?\s*(pro|je|\/)\s*(min|minute)/i,msg:'t ist in Stunden angegeben: 30 cm pro Stunde.'},{re:/(liter|m³|wassermenge)/i,msg:'h(t) ist eine Höhe in cm, keine Wassermenge.'}]},
 hints:['180 = h(0).','–30 ist die Steigung: Änderung pro Stunde.'],sol:'180: Zu Beginn (t = 0) ist die Wasseroberfläche 180 cm hoch. –30: Die Höhe der Wasseroberfläche sinkt um 30 cm pro Stunde.',
 expl:'Der Achsenabschnitt ist der Startwert in cm. Die Steigung ist die Änderung pro Stunde: –30 cm/h, also ein Sinken um 30 cm je Stunde. Pro richtig gedeuteter Zahl mit Einheit gibt es einen halben Punkt.'}]});

/* 9 */
const f9=x=>0.5*x*x+1;
function fig9(st,sol){const ox=20,oy=10,U=28,Xp=x=>ox+(x+4.5)*U,Yp=y=>oy+(7.5-y)*U;let s='<svg viewBox="0 0 292 272" style="max-width:292px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="Koordinatensystem mit dem Graphen von f">';
 for(let i=-4;i<=4;i++)s+='<line x1="'+Xp(i)+'" y1="'+Yp(-1.5)+'" x2="'+Xp(i)+'" y2="'+Yp(7.5)+'" stroke="rgba(31,42,68,.08)"/>';for(let j=-1;j<=7;j++)s+='<line x1="'+Xp(-4.5)+'" y1="'+Yp(j)+'" x2="'+Xp(4.5)+'" y2="'+Yp(j)+'" stroke="rgba(31,42,68,.08)"/>';
 s+='<line x1="'+Xp(-4.5)+'" y1="'+Yp(0)+'" x2="'+Xp(4.5)+'" y2="'+Yp(0)+'" stroke="'+INK+'" stroke-width="1.4"/><line x1="'+Xp(0)+'" y1="'+Yp(-1.5)+'" x2="'+Xp(0)+'" y2="'+Yp(7.5)+'" stroke="'+INK+'" stroke-width="1.4"/>'+tx(Xp(4.4),Yp(0)-6,'x',{it:1,a:'end',fs:12})+tx(Xp(0)+6,Yp(7.2),'f(x), g(x)',{it:1,fs:11})+tx(Xp(0)-5,Yp(0)+13,'O',{it:1,a:'end',fs:11});
 let d='';for(let i=0;i<=80;i++){const x=-3.6+7.2*i/80;d+=(d?'L':'M')+Xp(x).toFixed(1)+' '+Yp(f9(x)).toFixed(1)}s+='<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(Xp(-3.3),Yp(5.2),'f',{it:1,fs:13});
 if(sol){let e='';for(let i=0;i<=80;i++){const x=-1.85+3.7*i/80,y=3-1.2*x*x;e+=(e?'L':'M')+Xp(x).toFixed(1)+' '+Yp(y).toFixed(1)}s+='<path d="'+e+'" fill="none" stroke="'+OKC+'" stroke-width="2.6"/>'+tx(Xp(1.3),Yp(2.4),'g',{it:1,fs:13,c:OKC})}
 if(st&&st.length>1)s+='<path id="old" d="M'+st.map(p=>Xp(p[0]).toFixed(1)+' '+Yp(p[1]).toFixed(1)).join(' L')+'" fill="none" stroke="'+PEN+'" stroke-width="3" stroke-linecap="round"/>';
 return {s:s+'</svg>',Xp,Yp,toG:p=>[(p[0]-ox)/U-4.5,7.5-(p[1]-oy)/U],sx:9,sy:9}}
const fitQ=pts=>{let S=[0,0,0,0,0],R=[0,0,0];pts.forEach(([x,y])=>{let p=1;for(let k=0;k<5;k++){S[k]+=p;p*=x}R[0]+=y;R[1]+=x*y;R[2]+=x*x*y});const M=[[S[0],S[1],S[2],R[0]],[S[1],S[2],S[3],R[1]],[S[2],S[3],S[4],R[2]]];
 for(let i=0;i<3;i++){let m=i;for(let r=i+1;r<3;r++)if(Math.abs(M[r][i])>Math.abs(M[m][i]))m=r;[M[i],M[m]]=[M[m],M[i]];if(Math.abs(M[i][i])<1e-12)return null;for(let r=0;r<3;r++)if(r!==i){const q=M[r][i]/M[i][i];for(let c=i;c<4;c++)M[r][c]-=q*M[i][c]}}return [M[0][3]/M[0][0],M[1][3]/M[1][1],M[2][3]/M[2][2]]};
T1.push({nr:9,title:'Graph einer quadratischen Funktion',items:[{id:'A9',gk:'FA 3.2*',
 q:'Gegeben ist der Graph einer Funktion f: ℝ → ℝ der Form f(x) = a · x<sup>2</sup> + b mit a, b ∈ ℝ.<br>Für eine Funktion g: ℝ → ℝ der Form g(x) = c · x<sup>2</sup> + d mit c, d ∈ ℝ gilt: c &lt; –a und d &gt; b<br><br><b>Aufgabenstellung:</b><br>Skizzieren Sie in der nachstehenden Abbildung den Graphen einer solchen Funktion g. <span style="opacity:.7">(In einem Zug zeichnen.)</span>',
 widget(el,a,ch,lock){sketch(el,a,ch,lock,st=>fig9(st))},
 grade:a=>{const st=a.st;if(!st||st.length<6)return no('Noch keine Skizze.');const xs=st.map(p=>p[0]);if(Math.min(...xs)>-0.7||Math.max(...xs)<0.7)return no('Zeichnen Sie links und rechts der senkrechten Achse, damit die Form der Parabel zu sehen ist.');
   const c=fitQ(st.filter(p=>Math.abs(p[0])<=3));if(!c)return no('Die Skizze ist zu kurz.');const [d0,e,cc]=c;if(cc>=0)return no('g soll nach unten geöffnet sein: c &lt; –a ist negativ, weil a &gt; 0.');const xv=-e/(2*cc),yv=d0+e*xv+cc*xv*xv;
   if(Math.abs(xv)>0.5)return no('Der Scheitel von g liegt auf der senkrechten Achse: g(x) = c · x² + d hat keinen linearen Teil.');if(yv<=1.2)return no('Der Scheitel muss über dem Scheitel von f liegen: d &gt; b.');if(cc>-0.6)return no('g muss deutlich schmäler sein als f: | c | &gt; a.');return ok('Richtig: nach unten offen, schmäler als f, Scheitel auf der Achse über dem von f.')},
 hints:['c &lt; –a mit a &gt; 0: c ist negativ und vom Betrag größer als a.','d &gt; b: Der Scheitel von g liegt höher als der von f.'],sol:'Eine nach unten geöffnete Parabel mit Scheitel auf der senkrechten Achse über dem Scheitel von f, sichtbar schmäler als f.',solFig(d){d.innerHTML=fig9(null,true).s},
 expl:'f ist nach oben offen, also a &gt; 0. Damit ist –a negativ und c erst recht: g ist nach unten offen. | c | &gt; a heißt, g ist schmäler (steiler). d ist der Scheitelwert auf der senkrechten Achse und liegt über b.'}]});

/* 10 */
T1.push({nr:10,title:'Anzahl von Nullstellen, Extremstellen und Wendestellen',items:[{id:'A10',type:'mc',gk:'FA 4.3*',
 q:'Gegeben ist eine Polynomfunktion 4. Grades f.<br>Im Folgenden sind Aussagen über die genaue Anzahl von verschiedenen reellen Nullstellen, lokalen Extremstellen und Wendestellen angeführt.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf f zutreffen können.',
 opts:['Die Funktion f kann 0 reelle Nullstellen, 1 lokale Extremstelle und 0 Wendestellen haben.','Die Funktion f kann 1 reelle Nullstelle, 3 lokale Extremstellen und 2 Wendestellen haben.','Die Funktion f kann 2 verschiedene reelle Nullstellen, 2 lokale Extremstellen und 2 Wendestellen haben.','Die Funktion f kann 3 verschiedene reelle Nullstellen, 2 lokale Extremstellen und 0 Wendestellen haben.','Die Funktion f kann 4 verschiedene reelle Nullstellen, 3 lokale Extremstellen und 1 Wendestelle haben.'],right:[0,1],
 hints:['f′ hat Grad 3: 1 oder 3 Nullstellen, also 1 oder 3 Extremstellen.','f″ hat Grad 2: 0 oder 2 Wendestellen. Zwischen zwei Extremstellen liegt immer eine Wendestelle.'],sol:'0 Nullstellen, 1 Extremstelle, 0 Wendestellen; 1 Nullstelle, 3 Extremstellen, 2 Wendestellen',
 expl:'Grad 4: Es gibt 1 oder 3 Extremstellen, nie 2. Damit fallen die Aussagen mit 2 Extremstellen weg. 3 Extremstellen erzwingen 2 Wendestellen, also ist „4 Nullstellen, 3 Extremstellen, 1 Wendestelle“ unmöglich. f(x) = x<sup>4</sup> + 1 hat 0 Nullstellen, 1 Extremstelle, 0 Wendestellen. Ein „W“, dessen einer Tiefpunkt genau auf der x-Achse liegt und dessen anderer darüber, hat 1 Nullstelle, 3 Extremstellen und 2 Wendestellen.'}]});

/* 11 */
T1.push({nr:11,title:'Aufrufe eines Videos',items:[{id:'A11',type:'input',gk:'FA 5.2',
 q:'Ein Video wurde auf eine Internetplattform hochgeladen. Zu Beginn der Beobachtung waren 500 Aufrufe zu verzeichnen. Im Zeitintervall [0; t<sub>1</sub>] wird die Anzahl der bisher erfolgten Aufrufe durch eine Exponentialfunktion beschrieben.<br>In der nachstehenden Tabelle sind Wertepaare dieser Exponentialfunktion angegeben.<table class="tbl"><tr><th>Zeit nach Beginn der Beobachtung in h</th><th>Anzahl der Aufrufe</th></tr><tr><td>0</td><td>500</td></tr><tr><td>1</td><td>700</td></tr><tr><td>2</td><td>980</td></tr><tr><td>3</td><td>1 372</td></tr><tr><td>t<sub>1</sub></td><td>10 330</td></tr></table><b>Aufgabenstellung:</b><br>Berechnen Sie t<sub>1</sub>.',
 fields:[IN('<span class="b6">t<sub>1</sub> ≈</span>','h',90,'t1')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-9)<0.02)return ok('Richtig: 500 · 1,4^t = 10 330 ergibt t₁ ≈ 9,0 h.');if(Math.abs(v-20.66)<0.05)return no('Das ist der Wachstumsfaktor über die ganze Zeit. Gesucht ist die Hochzahl t.');if(Math.abs(v-14.76)<0.1||Math.abs(v-48.4)<0.5)return no('Hier wurde linear gerechnet. Die Werte wachsen jedes Mal mit Faktor 1,4.');return no('Noch nicht. Faktor pro Stunde: 700 : 500 = 1,4. Dann 500 · 1,4^t = 10 330.')},
 hints:['Wachstumsfaktor: 700 : 500 = 1,4 pro Stunde.','500 · 1,4<sup>t</sup> = 10 330 mit Logarithmus lösen.'],sol:'t<sub>1</sub> = 8,99… ≈ 9 h',
 expl:'N(t) = 500 · 1,4<sup>t</sup>. 1,4<sup>t</sup> = 20,66, also t = ln(20,66) : ln(1,4) ≈ 8,99. Nach rund 9 Stunden gibt es 10 330 Aufrufe.'}]});

/* 12 */
function sinF(a,b,sol){const pl=P({W:240,H:130,x0:-2.1,x1:6.9,y0:-2.4,y1:2.5,l:6,r:8,t:6,b:6});let s='';[-PI/2,PI/2,PI,3*PI/2,2*PI].forEach(x=>s+=ln(pl.sx(x),pl.sy(-2.2),pl.sx(x),pl.sy(2.2),GRID,1));[-2,-1,1,2].forEach(y=>s+=ln(pl.sx(-2),pl.sy(y),pl.sx(6.8),pl.sy(y),GRID,1));
 s+=ln(pl.sx(-2.1),pl.sy(0),pl.sx(6.85),pl.sy(0),INK,1)+ln(pl.sx(0),pl.sy(-2.4),pl.sx(0),pl.sy(2.5),INK,1);[[-PI/2,'–π/2'],[PI/2,'π/2'],[PI,'π'],[3*PI/2,'3π/2'],[2*PI,'2π']].forEach(([x,l])=>s+=tx(pl.sx(x),pl.sy(0)+11,l,{a:'middle',fs:8}));[-2,-1,1,2].forEach(y=>s+=tx(pl.sx(0)-3,pl.sy(y)+3,String(y).replace('-','–'),{a:'end',fs:8}));
 s+='<path d="'+pl.path(wav(a,b),-2.05,6.8,240)+'" fill="none" stroke="'+(sol?OKC:INK)+'" stroke-width="2"/>'+tx(pl.sx(6.8),pl.sy(0)-4,'x',{it:1,fs:9,a:'end'})+tx(pl.sx(0)+4,pl.sy(2.3),'f(x)',{it:1,fs:9});return sv(240,130,s)}
const S12=[[-1.5,2],[1.5,2/3],[0.75,2],[1.8,2]];
T1.push({nr:12,title:'Sinusfunktionen',items:[{id:'A12',type:'zuord',gk:'FA 6.2*',pm:'[0 / ½ / 1 P.]',
 q:'Vier Graphen von Funktionen der Form f(x) = a · sin(b · x) mit a ∈ ℝ und b ∈ ℝ<sup>+</sup> sind in den unten stehenden Abbildungen dargestellt.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Graphen jeweils die passende Bedingung für a und b aus A bis F zu.',
 rows:[[sinF(...S12[0]),'B'],[sinF(...S12[1]),'E'],[sinF(...S12[2]),'D'],[sinF(...S12[3]),'F']],
 opts:[['A','a &lt; 0 und b &lt; 1'],['B','a &lt; 0 und b &gt; 1'],['C','0 &lt; a &lt; 1 und b &lt; 1'],['D','0 &lt; a &lt; 1 und b &gt; 1'],['E','a &gt; 1 und b &lt; 1'],['F','a &gt; 1 und b &gt; 1']],
 hints:['| a | ist der höchste Funktionswert. a &lt; 0: Der Graph fällt nach 0 zuerst.','b &gt; 1: Periode kürzer als 2π. b &lt; 1: Periode länger als 2π.'],sol:'1 → B &nbsp; 2 → E &nbsp; 3 → D &nbsp; 4 → F',
 expl:'Graph 1 fällt nach 0 (a &lt; 0) und hat Periode π (b = 2). Graph 2 steigt bis 1,5 (a &gt; 1), die erste Nullstelle nach 0 liegt erst bei 3π/2, die Periode ist 3π (b &lt; 1). Graph 3 erreicht nur 0,75 (0 &lt; a &lt; 1) mit Periode π. Graph 4 erreicht 1,8 mit Periode π. A und C bleiben übrig.'}]});

/* 13 */
T1.push({nr:13,title:'Staffelmarathon',items:[{id:'A13',type:'input',gk:'AN 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Alljährlich treten Teams zu je vier Personen beim Staffelmarathon in Linz an. Dabei wird auf vier aufeinanderfolgenden Streckenabschnitten insgesamt ein Marathon (ca. 42,2 km) absolviert.<br>Ein bestimmtes Team besteht aus den Personen A, B, C und D. Die nachstehende Tabelle zeigt die erreichten Laufzeiten in den Jahren 2017 und 2018 für die jeweiligen Streckenabschnitte.<table class="tbl"><tr><th></th><th>1. Abschnitt</th><th>2. Abschnitt</th><th>3. Abschnitt</th><th>4. Abschnitt</th></tr><tr><th>Jahr</th><th>Person A</th><th>Person B</th><th>Person C</th><th>Person D</th></tr><tr><th>2017</th><td>43 min</td><td>1 h 4 min</td><td>41 min</td><td>1 h 8 min</td></tr><tr><th>2018</th><td>41 min</td><td>58 min</td><td>42 min</td><td>1 h 2 min</td></tr></table><b>Aufgabenstellung:</b><br>Geben Sie diejenige Person an, deren Laufzeit sich prozentuell am meisten verändert hat, und berechnen Sie diese prozentuelle Änderung.',
 fields:[IN('Person:','',60,'Person',{text:1}),IN('prozentuelle Änderung:','%',100,'Änderung')],
 grade:a=>{const p=String((a.v||[])[0]||'').trim().toUpperCase().replace(/PERSON\s*/,''),v=numP((a.v||[])[1]),P1=p==='B',V1=Math.abs(v+0.09375)<0.0006;if(P1&&V1)return ok('Richtig: B, –9,375 %.');if(P1&&Math.abs(v-0.09375)<0.0006)return half('B stimmt. Die Laufzeit wurde kürzer: –9,375 %.');if(P1)return half('B stimmt. Rechnen Sie (58 – 64) : 64.');if(p==='D')return no('D ändert sich um 6 min, aber von 68 min aus: –8,8 %. Bei B sind 6 min von 64 mehr.');if(V1)return half('Der Prozentsatz stimmt. Er gehört zu Person B.');return no('Noch nicht. Rechnen Sie alle Zeiten in Minuten um und vergleichen Sie (neu – alt) : alt.')},
 hints:['1 h 4 min = 64 min, 1 h 8 min = 68 min.','Relative Änderung: (neu – alt) : alt.'],sol:'Person B, –9,375 %',
 expl:'A: –2 : 43 ≈ –4,7 %. B: –6 : 64 = –9,375 %. C: +1 : 41 ≈ 2,4 %. D: –6 : 68 ≈ –8,8 %. B und D verbessern sich beide um 6 min, bei B ist der Ausgangswert kleiner, also die relative Änderung größer.'}]});

/* 14 */
const f14=x=>0.3+0.12*x+0.09*x*x+0.012*x*x*x;
function fig14(){const pl=P({W:300,H:230,x0:-0.6,x1:6.4,y0:-0.6,y1:5.2,l:10,r:10,t:10,b:10});const a=1.6,b=3.6,m=(f14(b)-f14(a))/(b-a);let s=pl.axes([],[],'x','f(x)',true);
 s+='<path d="'+pl.path(f14,0,5.6)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+ln(pl.sx(0.6),pl.sy(f14(a)-m),pl.sx(5.4),pl.sy(f14(a)+m*3.8),INK,1.3)+[a,b].map(x=>ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(f14(x)),GRID,1)+'<circle cx="'+pl.sx(x)+'" cy="'+pl.sy(f14(x))+'" r="3.5" fill="'+INK+'"/>').join('')+tx(pl.sx(a),pl.sy(0)+14,'a',{it:1,a:'middle'})+tx(pl.sx(b),pl.sy(0)+14,'b',{it:1,a:'middle'})+tx(pl.sx(5),pl.sy(f14(5))+2,'f',{it:1,fs:13,a:'end'})+tx(pl.sx(0)-4,pl.sy(0)+12,'O',{it:1,a:'end'});
 return box(300,230,s,'Graph von f mit Sekante')}
T1.push({nr:14,title:'Graph und Sekante',items:[{id:'A14',type:'lueck',gk:'AN 1.3*',
 q:'In der nachstehenden Abbildung sind der Graph der differenzierbaren Funktion f sowie die Sekante durch die Punkte (a | f(a)) und (b | f(b)) dargestellt.'+fig14()+'<b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Der Ausdruck lim<sub>a→b</sub> '+fr('f(b) – f(a)','b – a')+' ist {1} und entspricht der {2}.',
 g1:['der Differenzenquotient im Intervall [a; b]','der Differenzialquotient an der Stelle b','die mittlere Änderungsrate im Intervall [a; b]'],g2:['Sekantensteigung im Intervall [a; b]','Tangentensteigung in (a | f(a))','Tangentensteigung in (b | f(b))'],ans:[1,2],
 hints:['Der Grenzwert lässt a gegen b wandern. Welcher Punkt bleibt fix?','Wenn a an b heranrückt, wird die Sekante zur Tangente.'],sol:'① der Differenzialquotient an der Stelle b &nbsp; ② Tangentensteigung in (b | f(b))',
 expl:'Ohne lim wäre es der Differenzenquotient, die Sekantensteigung. Mit a → b rückt der linke Punkt an (b | f(b)) heran. Die Sekante dreht sich zur Tangente in diesem Punkt, ihre Steigung ist f′(b).'}]});

/* 15 */
T1.push({nr:15,title:'Luftdruck',items:[{id:'A15',type:'open',gk:'AN 1.3',rows:3,ph:'z. B. Der Ausdruck gibt an, um wie viel …',
 q:'Der Luftdruck nimmt mit zunehmender Seehöhe ab.<br>Die Funktion p: ℝ<sub>0</sub><sup>+</sup> → ℝ<sup>+</sup> beschreibt modellhaft den Luftdruck p in Abhängigkeit von der Seehöhe h (h in m, p(h) in Hektopascal (hPa)).<br>Es gilt: h<sub>1</sub> = 300 m und h<sub>2</sub> = 500 m<br><br><b>Aufgabenstellung:</b><br>Interpretieren Sie den Ausdruck '+fr('p(h<sub>2</sub>) – p(h<sub>1</sub>)','h<sub>2</sub> – h<sub>1</sub>')+' im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheit.',
 rub:{min:15,need:3,crit:[{t:'durchschnittliche (mittlere) Änderung des Luftdrucks',any:[/durchschnitt|mittler|im\s*mittel|gemittelt/i]},{t:'pro Meter Höhe zwischen 300 m und 500 m',any:[/300\D[^.]*500|zwischen\s*h\s*1|von\s*300|300\s*m\s*(auf|bis|und)/i]},{t:'Einheit hPa/m',any:[/hpa\s*(\/|pro|je)\s*m(eter)?\b/i]}],
  flags:[{re:/hpa\b(?!\s*(\/|pro|je))/i,msg:'Achten Sie auf die Einheit: Es ist eine Änderung pro Meter, also hPa/m.'},{re:/momentan/i,msg:'Ein Differenzenquotient beschreibt eine durchschnittliche, keine momentane Änderung.'}]},
 hints:['Differenzenquotient: mittlere Änderungsrate.','Einheit: Einheit von p durch Einheit von h.'],sol:'Der Ausdruck gibt die durchschnittliche Änderung des Luftdrucks pro Meter Seehöhe (in hPa/m) an, wenn die Seehöhe von 300 m auf 500 m steigt.',
 expl:'Zähler: Änderung des Luftdrucks in hPa. Nenner: Höhenunterschied 200 m. Der Quotient ist die mittlere Änderungsrate in hPa/m. Weil der Druck mit der Höhe abnimmt, ist der Wert negativ.'}]});

/* 16 */
const d16=x=>(x+3)*(x+1)*(x-3)/6;
function fig16(){const pl=P({W:320,H:240,x0:-3.6,x1:3.7,y0:-3.4,y1:2.6,l:10,r:10,t:10,b:10});let s=grid(pl,-3,3,-3,2)+pl.axes([-3,-2,-1,1,2,3],[-3,-2,-1,1,2],'x','f′(x)',true)+'<path d="'+pl.path(d16,-3.4,3.45)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(-2.2),pl.sy(1.25),'f′',{it:1,fs:13});return box(320,240,s,'Graph von f′')}
T1.push({nr:16,title:'Graph einer Ableitungsfunktion',items:[{id:'A16',type:'mc',gk:'AN 3.3*',
 q:'Nachstehend ist der Graph der Ableitungsfunktion f′ einer Polynomfunktion f dargestellt. Die Ableitungsfunktion f′ ist eine Polynomfunktion 3. Grades und hat 3 ganzzahlige Nullstellen.'+fig16()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf die Polynomfunktion f jedenfalls zutreffen.',
 opts:['f ist im Intervall [2; 3] streng monoton steigend.','f ist im Intervall [2; 3] linksgekrümmt (positiv gekrümmt).','Es gilt: f(–3) ≤ f(3)','f hat genau 2 Wendestellen.','f hat genau 2 lokale Maximumstellen.'],right:[1,3],
 hints:['f′ &lt; 0: f fällt. f′ steigt: f ist linksgekrümmt.','Wendestellen von f: Extremstellen von f′.'],sol:'f ist in [2; 3] linksgekrümmt; f hat genau 2 Wendestellen.',
 expl:'In [2; 3] ist f′ negativ (f fällt), aber f′ steigt, also f″ &gt; 0: linksgekrümmt. f′ hat 2 Extremstellen, das sind die 2 Wendestellen von f. Ein Maximum hat f nur bei –1 (f′ wechselt von + auf –). Zwischen –3 und 3 überwiegt die Fläche unter der Achse, also f(3) &lt; f(–3).'}]});

/* 17 */
T1.push({nr:17,title:'Polynomfunktion dritten Grades',items:[{id:'A17',type:'lueck',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben ist eine Polynomfunktion 3. Grades f mit f(x) = a · x<sup>3</sup> + b · x<sup>2</sup> + c · x + d mit a, b, c, d ∈ ℝ, a ≠ 0 und d ≠ 0.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Stelle x = 0 ist für b = 0 und c ≠ 0 jedenfalls eine {1} und für c = 0 und b ≠ 0 jedenfalls eine {2}.',
 g1:['Nullstelle','Extremstelle','Wendestelle'],g2:['Nullstelle','Extremstelle','Wendestelle'],ans:[2,1],
 hints:['f′(0) = c und f″(0) = 2b.','d ≠ 0 heißt f(0) ≠ 0: Nullstelle scheidet aus.'],sol:'① Wendestelle &nbsp; ② Extremstelle',
 expl:'f′(x) = 3ax² + 2bx + c, f″(x) = 6ax + 2b. Mit b = 0 ist f″(0) = 0 und f‴(0) = 6a ≠ 0: Wendestelle. Mit c = 0 ist f′(0) = 0 und f″(0) = 2b ≠ 0: Extremstelle. Wegen d ≠ 0 ist x = 0 nie eine Nullstelle.'}]});

/* 18 */
T1.push({nr:18,title:'Grenzkosten und Gesamtkosten',items:[{id:'A18',type:'input',gk:'AN 4.3',
 q:'Die Grenzkosten für die Produktion eines bestimmten Produkts werden durch die Funktion K′ modelliert. Es gilt:<div class="formula">K′(x) = '+fr(1,100)+' · (x<sup>3</sup> – '+fr('x<sup>2</sup>',2)+' + 3 · x + 4)</div>x … Produktionsmenge in Stück<br>K′(x) … Grenzkosten bei der Produktionsmenge x in Euro pro Stück<br>Die Gesamtkosten werden in Euro angegeben.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie denjenigen Betrag, um den die Gesamtkosten steigen, wenn man von diesem Produkt 110 Stück statt 100 Stück produziert.',
 fields:[IN('<span class="b6">Zunahme ≈</span>','Euro',120,'Betrag')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-115505.23)<1)return ok('Richtig: ∫ von 100 bis 110 ergibt rund 115 505,23 €.');if(Math.abs(v-K18(110))<2||Math.abs(v-99530.4)<2)return no('Das ist nur ein Näherungswert mit einem einzelnen Grenzkostenwert. Integrieren Sie K′ von 100 bis 110.');if(Math.abs(v-12102.5)<2||Math.abs(v-9953.04)<2)return no('Grenzkosten an einer Stelle sind Euro pro Stück, nicht die Zunahme über 10 Stück.');return no('Noch nicht. Zunahme = K(110) – K(100) = ∫<sub>100</sub><sup>110</sup> K′(x) dx.')},
 hints:['Die Zunahme der Gesamtkosten ist K(110) – K(100).','Hauptsatz: Das ist das Integral von K′ von 100 bis 110.'],sol:'K(110) – K(100) = ∫<sub>100</sub><sup>110</sup> K′(x) dx = 115 505,23… €',
 expl:'K′ ist die Ableitung der Kostenfunktion. Die Änderung von K über [100; 110] ist das bestimmte Integral von K′. Mit Technologie: ≈ 115 505,23 €.'}]});
const K18=x=>(x*x*x-x*x/2+3*x+4)/100*10;

/* 19 */
const stem19='<table class="tbl" style="margin:10px auto"><tr><td style="text-align:right;border-right:2px solid">1</td><td style="text-align:left;letter-spacing:.35em">2 2 5 5 6</td></tr><tr><td style="text-align:right;border-right:2px solid">2</td><td style="text-align:left;letter-spacing:.35em">2 3 7 7</td></tr><tr><td style="text-align:right;border-right:2px solid">3</td><td style="text-align:left;letter-spacing:.35em">1 1 1 2 2 2 2</td></tr><tr><td style="text-align:right;border-right:2px solid">4</td><td style="text-align:left;letter-spacing:.35em">1 2 7 7 9 9</td></tr></table>';
T1.push({nr:19,title:'Stängel-Blatt-Diagramm',items:[{id:'A19',type:'zuord',gk:'WS 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'Nachstehend sind Daten in einem Stängel-Blatt-Diagramm dargestellt.'+stem19+'<b>Aufgabenstellung:</b><br>Ordnen Sie den vier angegebenen Werten jeweils die entsprechende statistische Kennzahl aus A bis F zu.',
 rows:[['31','A'],['32','B'],['37','D'],['49','F']],
 opts:[['A','Median'],['B','Modus'],['C','arithmetisches Mittel'],['D','Spannweite'],['E','Standardabweichung'],['F','Maximum']],
 hints:['Ausgeschrieben: 12, 12, 15, 15, 16, 22, 23, 27, 27, 31, 31, 31, 32, 32, 32, 32, 41, 42, 47, 47, 49, 49.','22 Werte: Der Median ist das Mittel aus dem 11. und 12. Wert.'],sol:'31 → A &nbsp; 32 → B &nbsp; 37 → D &nbsp; 49 → F',
 expl:'22 Werte, der 11. und 12. Wert sind beide 31: Median 31. Am häufigsten kommt 32 vor (4-mal): Modus. Spannweite 49 – 12 = 37. Größter Wert 49. Das Mittel ist rund 29,9, die Standardabweichung rund 11,9.'}]});

/* 20 */
T1.push({nr:20,title:'Vorzeichen statistischer Kennzahlen',items:[{id:'A20',type:'mc',gk:'WS 1.3*',
 q:'Gegeben ist eine Datenliste mit den Werten x<sub>1</sub> &lt; … &lt; x<sub>n</sub> mit x<sub>1</sub> &lt; 0 und x<sub>n</sub> &gt; 0.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden statistischen Kennzahlen an, die bei der oben beschriebenen Datenliste jedenfalls positiv sind.',
 opts:['Spannweite','arithmetisches Mittel','Standardabweichung','Minimum','Median'],right:[0,2],
 hints:['Spannweite: x<sub>n</sub> – x<sub>1</sub>, größte minus kleinste Zahl.','Die Werte sind verschieden. Streuen sie dann?'],sol:'Spannweite und Standardabweichung',
 expl:'x<sub>n</sub> – x<sub>1</sub> ist positiv minus negativ, also positiv. Da nicht alle Werte gleich sind, ist die Standardabweichung größer als 0. Mittel und Median hängen von der Lage der Werte ab und können negativ sein. Das Minimum x<sub>1</sub> ist sogar sicher negativ.'}]});

/* 21 */
T1.push({nr:21,title:'Kopf oder Zahl',items:[{id:'A21',type:'input',gk:'WS 2.1*',
 q:'Eine Münze hat eine Kopfseite K und eine Zahlseite Z.<br>Diese Münze wird 3-mal geworfen. Dabei ist zum Beispiel ZKK ein möglicher Ausgang dieses Zufallsversuchs.<br>Dabei bedeutet der 1. Buchstabe das Ergebnis des 1. Wurfes, der 2. Buchstabe das Ergebnis des 2. Wurfes und der 3. Buchstabe das Ergebnis des 3. Wurfes.<br>Mit E wird das Ereignis bezeichnet, dass der 2. Wurf das Ergebnis Z hat.<br><br><b>Aufgabenstellung:</b><br>Geben Sie das Ereignis E als Teilmenge des zugehörigen Grundraums dieses Zufallsversuchs an.',
 fields:[IN('<span class="b6">E = {</span>','<span class="b6">}</span>',240,'Ausgänge',{text:1,ph:'z. B. KZK, …'})],
 grade:a=>{const w=(String((a.v||[])[0]||'').toUpperCase().match(/[KZ]+/g)||[]);if(!w.length)return no('Tragen Sie die Ausgänge als Buchstabenfolgen ein, etwa KZK.');if(w.some(x=>x.length!==3))return no('Jeder Ausgang hat genau 3 Buchstaben.');const S=new Set(w),R=['KZK','KZZ','ZZK','ZZZ'];const miss=R.filter(x=>!S.has(x)),bad=[...S].filter(x=>x[1]!=='Z');
   if(!miss.length&&!bad.length)return ok('Richtig: E = {KZK, KZZ, ZZK, ZZZ}.');if(bad.length)return no('In '+bad.join(', ')+' ist der 2. Wurf nicht Z.');return no('Es fehlt noch: '+miss.length+' Ausgang/Ausgänge. Der 1. und 3. Wurf sind beliebig.')},
 hints:['Der mittlere Buchstabe ist immer Z.','Erster und dritter Buchstabe: je K oder Z, also 2 · 2 = 4 Ausgänge.'],sol:'E = {KZK, KZZ, ZZK, ZZZ}',
 expl:'Der Grundraum hat 8 Ausgänge. Für E ist der 2. Buchstabe Z fest, die anderen beiden sind frei: K?K, K?Z, Z?K, Z?Z mit Z in der Mitte.'}]});

/* 22 */
T1.push({nr:22,title:'Kugeln',items:[{id:'A22',type:'mc',gk:'WS 2.3*',
 q:'In einem Gefäß befinden sich 5 rote und n grüne Kugeln (n ≥ 2).<br>Es werden 3 Kugeln ohne Zurücklegen aus dem Gefäß gezogen.<br>Die Wahrscheinlichkeit, dass genau 2 grüne Kugeln gezogen werden, wird mit p bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die zutreffende Aussage an.',
 opts:['p = '+fr('n','n + 5')+' · '+fr('n – 1','n + 5')+' · '+fr(5,'n + 5')+' · 3','p = ('+fr('n','n + 5')+')<sup>2</sup> · '+fr(5,'n + 5'),'p = '+fr('n','n + 5')+' · '+fr('n – 1','n + 4')+' · '+fr(5,'n + 3')+' · 3','p = '+fr(5,'n + 5')+' · ('+fr('n','n + 5')+')<sup>2</sup> · 3','p = '+fr(5,'n + 5')+' · '+fr('n','n + 4')+' · '+fr('n – 1','n + 3'),'p = '+fr(5,'n + 5')+' · '+fr('n','n + 5')+' · '+fr('n – 1','n + 5')],right:[2],
 hints:['Ohne Zurücklegen: Die Nenner werden kleiner: n + 5, n + 4, n + 3.','Die rote Kugel kann an 3 Stellen gezogen werden.'],sol:'p = '+fr('n','n + 5')+' · '+fr('n – 1','n + 4')+' · '+fr(5,'n + 3')+' · 3',
 expl:'Pfad grün – grün – rot: '+fr('n','n + 5')+' · '+fr('n – 1','n + 4')+' · '+fr(5,'n + 3')+'. Die Pfade grün – rot – grün und rot – grün – grün haben dasselbe Produkt, nur in anderer Reihenfolge. Also mal 3. Gleiche Nenner würden Zurücklegen bedeuten, ohne Faktor 3 fehlt die Reihenfolge.'}]});

/* 23 */
T1.push({nr:23,title:'Elfmetertraining',items:[{id:'A23',type:'input',gk:'WS 3.1*',
 q:'Johanna trainiert regelmäßig mit ihrer Fußballmannschaft Elfmeterschießen.<br>Sie hat 5 Versuche. Die Zufallsvariable X gibt die Anzahl der dabei erzielten Tore k an.<br>In der nachstehenden Tabelle ist die auf Erfahrungswerten basierende Wahrscheinlichkeitsverteilung von X dargestellt.<table class="tbl"><tr><th>k</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>P(X = k)</th><td>0,001</td><td>0,008</td><td>0,131</td><td>0,310</td><td>0,372</td><td>P(X = 5)</td></tr></table><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit, dass Johanna bei 5 Versuchen mehr als 3 Tore erzielt.',
 fields:[IN('<span class="b6">P(X &gt; 3) =</span>','',90,'Wahrscheinlichkeit')],
 grade:a=>{const v=numP((a.v||[])[0]);if(Math.abs(v-0.55)<0.0005)return ok('Richtig: 1 – 0,45 = 0,55.');if(Math.abs(v-0.372)<0.0005)return no('Das ist nur P(X = 4). P(X = 5) gehört auch dazu.');if(Math.abs(v-0.86)<0.0005)return no('Mehr als 3 heißt 4 oder 5, ohne die 3.');if(Math.abs(v-0.178)<0.0005)return no('Das ist P(X = 5). Dazu kommt noch P(X = 4).');return no('Noch nicht. P(X = 5) fehlt in der Tabelle: über die Summe 1 bestimmen.')},
 hints:['Alle Wahrscheinlichkeiten zusammen ergeben 1.','P(X &gt; 3) = 1 – P(X ≤ 3).'],sol:'P(X &gt; 3) = 1 – (0,001 + 0,008 + 0,131 + 0,310) = 0,55',
 expl:'Die unbekannte Wahrscheinlichkeit P(X = 5) braucht man gar nicht einzeln: Das Gegenereignis „höchstens 3 Tore“ hat 0,45. Also P(X &gt; 3) = 0,55.'}]});

/* 24 */
T1.push({nr:24,title:'Therapie',items:[{id:'A24',type:'input',gk:'WS 3.2',
 q:'Die Anwendung einer bestimmten Therapie ist bei 90 % der Personen erfolgreich.<br>Ein Facharzt wendet diese Therapie bei 30 Personen an.<br>Die als binomialverteilt angenommene Zufallsvariable X gibt die Anzahl derjenigen Personen an, bei denen die Therapie erfolgreich ist.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit, dass die Anzahl derjenigen Personen, bei denen die Therapie erfolgreich ist, größer als der Erwartungswert E(X) ist.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'Wahrscheinlichkeit')],
 grade:a=>{const v=numP((a.v||[])[0]);if(Math.abs(v-0.4114)<0.0006)return ok('Richtig: E(X) = 27, P(X ≥ 28) ≈ 0,4114.');if(Math.abs(v-0.6474)<0.0006)return no('Das ist P(X ≥ 27). „Größer als 27“ heißt ab 28.');if(Math.abs(v-0.2361)<0.0006)return no('Das ist P(X = 27).');if(Math.abs(v-0.5886)<0.0006)return no('Das ist P(X ≤ 27), das Gegenereignis.');return no('Noch nicht. E(X) = 30 · 0,9 = 27. Gesucht P(X ≥ 28).')},
 hints:['E(X) = n · p = 27.','Größer als 27: X = 28, 29 oder 30.'],sol:'E(X) = 27, P(X ≥ 28) = 0,4113…',
 expl:'X ~ B(30; 0,9). P(X ≥ 28) = P(28) + P(29) + P(30) ≈ 0,2277 + 0,1413 + 0,0424 ≈ 0,4114. Obwohl 27 der Erwartungswert ist, liegt die Wahrscheinlichkeit für „mehr als 27“ unter 0,5.'}]});

window.T1_2024_01=T1;
})();
