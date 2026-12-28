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
T1.push({nr:1,title:'Lineare Gleichung',items:[{id:'A1',type:'open',gk:'AG 1.2',rows:2,ph:'Beschreibung aller Zahlen …',
 q:'Gegeben ist die folgende Gleichung in der Variablen x ∈ ℤ:<div class="formula">2 · x – c = 0 mit c ∈ ℝ</div><b>Aufgabenstellung:</b><br>Geben Sie alle reellen Zahlen c an, für die diese Gleichung eine Lösung in ℤ hat.',
 rub:{min:3,need:1,crit:[{t:'Alle geraden ganzen Zahlen (c = 2 · k mit k ∈ ℤ)',any:[/gerad\w*\s*(ganz|zahl)/i,/c\s*=\s*2\s*\*?\s*·?\s*[kn]\b/i,/2\s*·?\s*\*?\s*[kn]\s*(mit|,|;)?\s*[kn]\s*(∈|aus|element)\s*(ℤ|z\b|ganz)/i,/-\s*4\s*[,;]\s*-\s*2\s*[,;]\s*0\s*[,;]\s*2\s*[,;]\s*4/,/-\s*2\s*[,;]\s*0\s*[,;]\s*2\s*[,;]\s*4/]}],
  flags:[{re:/(natürlich|ℕ)/i,msg:'Auch negative gerade Zahlen gehören dazu: c = –2 ergibt x = –1.'},{re:/ungerad/i,msg:'Bei ungeradem c wäre x = c/2 keine ganze Zahl.'},{re:/alle\s*(reellen|ganzen)\s*zahlen/i,msg:'Nicht jede ganze Zahl passt: c = 3 ergibt x = 1,5.'}]},
 hints:['Lösen Sie nach x auf: x = '+fr('c',2)+'.','Wann ist '+fr('c',2)+' eine ganze Zahl?'],sol:'c ∈ {…, –4, –2, 0, 2, 4, …}, also alle geraden ganzen Zahlen (c = 2 · k mit k ∈ ℤ)',
 expl:'Aus 2x – c = 0 folgt x = c : 2. Das ist genau dann eine ganze Zahl, wenn c eine gerade ganze Zahl ist. Negative Werte und 0 gehören dazu.'}]});

/* 2 */
T1.push({nr:2,title:'Spenden',items:[{id:'A2',type:'input',gk:'AG 2.1*',
 q:'Anton spendet an 3 Forschungseinrichtungen jeweils einen Geldbetrag von a Euro und an 5 Tierschutzvereine jeweils einen Geldbetrag von (a + 10) Euro.<br><br><b>Aufgabenstellung:</b><br>Geben Sie den durchschnittlichen Geldbetrag G (in Euro), den Anton gespendet hat, in Abhängigkeit von a an.',
 fields:[IN('<span class="b6">G =</span>','Euro',220,'Term für G',{text:1,ph:'mit a'})],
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
 fields:[IN('<span class="b6">α =</span>','',220,'Formel für α',{text:1,ph:'z. B. arccos(p/q)'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/tan\s*\^?\s*(-|–)\s*1|tan⁻¹/gi,'arctan').replace(/sin\s*\^?\s*(-|–)\s*1|sin⁻¹/gi,'arcsin').replace(/cos\s*\^?\s*(-|–)\s*1|cos⁻¹/gi,'arccos');const f=Ex(s,['h','d','b']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie h, d und b.');const T=[{h:10,d:2,b:5},{h:7,d:1,b:3},{h:12,d:3,b:9}],ch=g=>sameF(f,g,T);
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
 grade:a=>{const p=String((a.v||[])[0]||'').trim().toUpperCase().replace(/PERSON\s*/,''),v=numP((a.v||[])[1]),P1=p==='B',V1=Math.abs(v+0.09375)<0.0006;if(P1&&V1)return ok('Richtig: B, –9,375 %.');if(P1&&Math.abs(v-0.09375)<0.0006)return half('B stimmt. Das Vorzeichen: Die Laufzeit wurde kürzer.');if(P1)return half('B stimmt. Rechnen Sie (58 – 64) : 64.');if(p==='D')return no('D ändert sich um 6 min, aber von 68 min aus: –8,8 %. Bei B sind 6 min von 64 mehr.');if(V1)return half('Der Prozentsatz stimmt, die Person noch nicht.');return no('Noch nicht. Rechnen Sie alle Zeiten in Minuten um und vergleichen Sie (neu – alt) : alt.')},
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
T1.push({nr:15,title:'Luftdruck',items:[{id:'A15',type:'open',gk:'AN 1.3',rows:3,ph:'z. B. Der Ausdruck gibt … an.',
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
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-115505.23)<1)return ok('Richtig: ∫ von 100 bis 110 ergibt rund 115 505,23 €.');if(Math.abs(v-K18(110))<2||Math.abs(v-99530.4)<2)return no('Das ist nur ein Näherungswert mit einem einzelnen Grenzkostenwert. Integrieren Sie K′ von 100 bis 110.');if(Math.abs(v-12102.5)<2||Math.abs(v-9953.04)<2)return no('Grenzkosten an einer Stelle sind Euro pro Stück, nicht die Zunahme über 10 Stück.');return no('Noch nicht. K′ ist die Änderungsrate der Kosten. Wie wird daraus die Zunahme über ein ganzes Intervall?')},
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
 fields:[IN('<span class="b6">E = {</span>','<span class="b6">}</span>',240,'Ausgänge',{text:1,ph:'mit Beistrich getrennt'})],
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
 grade:a=>{const v=numP((a.v||[])[0]);if(Math.abs(v-0.4114)<0.0006)return ok('Richtig: E(X) = 27, P(X ≥ 28) ≈ 0,4114.');if(Math.abs(v-0.6474)<0.0006)return no('Das ist P(X ≥ 27). „Größer als“ schließt den Wert selbst aus.');if(Math.abs(v-0.2361)<0.0006)return no('Das ist P(X = 27).');if(Math.abs(v-0.5886)<0.0006)return no('Das ist P(X ≤ 27), das Gegenereignis.');return no('Noch nicht. Der Erwartungswert ist n · p. Danach zählen nur Werte, die größer sind.')},
 hints:['E(X) = n · p = 27.','Größer als 27: X = 28, 29 oder 30.'],sol:'E(X) = 27, P(X ≥ 28) = 0,4113…',
 expl:'X ~ B(30; 0,9). P(X ≥ 28) = P(28) + P(29) + P(30) ≈ 0,2277 + 0,1413 + 0,0424 ≈ 0,4114. Obwohl 27 der Erwartungswert ist, liegt die Wahrscheinlichkeit für „mehr als 27“ unter 0,5.'}]});

window.T1_2024_01=T1;
})();
/* Maturatrainer · Probematura Nebentermin 10. Jänner 2024, Teil 2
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
const {cv,ARW}=PK,GRID='rgba(31,42,68,.16)';
const VL=(x,y,l,c,fs,dark)=>{fs=fs||13;const w=fs*0.62;return (dark?T(x,y,l,c,{fs}):tx(x,y,l,{it:1,fs,c}))+'<path d="M'+(x+1)+' '+(y-fs-1)+'h'+w+'m-3 -2.5l3 2.5l-3 2.5" fill="none" stroke="'+(c||INK)+'" stroke-width="1.1"/>'};
const box=(w,h,inner,lab)=>'<svg viewBox="0 0 '+w+' '+h+'" style="max-width:'+w+'px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="'+(lab||'Abbildung')+'">'+inner+'</svg>';
const ln=(x1,y1,x2,y2,c,w,da)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+(w||1.4)+'"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';
const arD=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1),L=12;return ln(x1,y1,x2-8*Math.cos(a),y2-8*Math.sin(a),c,w||3)+'<path d="M'+x2+' '+y2+'L'+(x2-L*Math.cos(a-.4))+' '+(y2-L*Math.sin(a-.4))+'L'+(x2-L*Math.cos(a+.4))+' '+(y2-L*Math.sin(a+.4))+'Z" fill="'+c+'"/>'};
const {binom}=PK;
const gdark=(W,H,o)=>P(Object.assign({W:640,H:300,l:50,r:16,t:16,b:30},o));
const sameF=(f,g,pts)=>pts.every(p=>{const a=f(p),b=g(p);return isFinite(a)&&Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b))});
const RP='<button class="btn sec sm" data-replay>Nochmal</button>';
/* monotone kubische Interpolation (Fritsch-Carlson) */
const MC=pts=>{const n=pts.length,X=pts.map(p=>p[0]),Y=pts.map(p=>p[1]),d=[],m=[];for(let i=0;i<n-1;i++)d.push((Y[i+1]-Y[i])/(X[i+1]-X[i]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
 for(let i=0;i<n-1;i++){if(d[i]===0){m[i]=m[i+1]=0;continue}const a=m[i]/d[i],b=m[i+1]/d[i],h=a*a+b*b;if(h>9){const t=3/Math.sqrt(h);m[i]=t*a*d[i];m[i+1]=t*b*d[i]}}
 return x=>{let i=0;while(i<n-2&&x>X[i+1])i++;const h=X[i+1]-X[i],t=(x-X[i])/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*Y[i]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*Y[i+1]+(t3-t2)*h*m[i+1]}};

/* ================= 25 Flugreisen ================= */
const v25=t=>70*t/32;
function fig25(){const pl=P({W:400,H:280,x0:-1,x1:34,y0:-4,y1:84,l:34,r:10,t:10,b:24});let s='';for(let x=0;x<=32;x+=2)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(80),GRID,1);for(let y=0;y<=80;y+=10)s+=ln(pl.sx(0),pl.sy(y),pl.sx(32),pl.sy(y),GRID,1);
 s+=pl.axes([2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32],[10,20,30,40,50,60,70,80],'t in s','v(t) in m/s',true).replace(/font-size="11"/g,'font-size="9"')+ln(pl.sx(0),pl.sy(0),pl.sx(32),pl.sy(70),INK,2.2)+tx(pl.sx(20),pl.sy(v25(20))-8,'v',{it:1,fs:13});return box(400,280,s,'Geschwindigkeit des Flugzeugs')}
T2.push({nr:25,teil:2,title:'Flugreisen',intro:'',items:[
{id:'25a1',label:'a1',type:'input',gk:'AN 1.1*',
 q:'In Österreich waren im Jahr 2018 die Parkgebühren in der Nähe der unten angeführten Flughäfen unterschiedlich hoch.<table class="tbl"><tr><th>Flughafen</th><th>Parkgebühren pro Woche in Euro</th></tr><tr><td>Klagenfurt</td><td>K</td></tr><tr><td>Salzburg</td><td>54</td></tr><tr><td>Linz</td><td>L</td></tr><tr><td>Graz</td><td>G</td></tr><tr><td>Wien-Schwechat</td><td>W</td></tr><tr><td>Innsbruck</td><td>147</td></tr></table><b>1)</b> Berechnen Sie, um wie viel Prozent die Parkgebühren pro Woche am Flughafen Innsbruck höher als am Flughafen Salzburg waren.',
 fields:[IN('<span class="b6">um rund</span>','% höher',90,'Prozent')],
 grade:a=>{const s=String((a.v||[])[0]||''),v=numP(s);if(tol(v,1.7222,0.006)||tol(v,172.2,0.6))return ok('Richtig: (147 – 54) : 54 ≈ 1,72, also rund 172 % höher.');if(tol(v,2.7222,0.006)||tol(v,272.2,0.6))return no('147 ist das 2,72-Fache von 54. „Um wie viel höher“ ist nur der Zuwachs.');if(tol(v,0.6327,0.006)||tol(v,63.3,0.6))return no('Bezugswert ist Salzburg, also durch 54 teilen, nicht durch 147.');return no('Noch nicht. Gesucht ist eine relative Änderung. Welcher der zwei Werte ist der Vergleichswert?')},
 hints:['Vergleichswert („als am Flughafen Salzburg“) steht im Nenner.','(147 – 54) : 54.'],sol:'(147 – 54) : 54 = 1,72…, also rund 172 % höher',expl:'Innsbruck verlangt 93 € mehr als Salzburg. Bezogen auf die 54 € von Salzburg sind das rund 172 %. Das Verhältnis 147 : 54 ≈ 2,72 sagt: knapp das 2,7-Fache.',
 walk:()=>[{t:'Händisch',html:'<h3>Zuwachs durch Ausgangswert</h3>'+HANDBTNS,fig:handStep([['147 – 54 = 93 €','Zuwachs'],['93 : 54 = 1,722…','relativ zu Salzburg'],['≈ 172 % höher','']])}]},
{id:'25a2',label:'a2',type:'input',gk:'WS 1.3*',
 q:'Das arithmetische Mittel dieser 6 Parkgebühren beträgt D (in Euro).<br><br><b>2)</b> Stellen Sie eine Formel zur Berechnung der Parkgebühren G am Flughafen Graz auf. Verwenden Sie dabei D und die Einträge der obigen Tabelle.',
 fields:[IN('<span class="b6">G =</span>','',260,'Formel für G',{text:1,ph:'mit D, K, L und W'})],
 grade:a=>{const f=Ex((a.v||[])[0],['d','k','l','w']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie D, K, L und W.');const T=[{d:80,k:40,l:50,w:150},{d:100,k:60,l:70,w:200},{d:90,k:30,l:45,w:120}],g=V=>6*V.d-V.k-54-V.l-V.w-147;
   if(sameF(f,g,T))return ok('Richtig: G = 6 · D – K – 54 – L – W – 147.');if(sameF(f,V=>V.d-V.k-54-V.l-V.w-147,T))return no('D ist das Mittel. Die Summe aller 6 Gebühren ist 6 · D.');if(sameF(f,V=>(6*V.d-V.k-54-V.l-V.w-147)/6,T))return no('Nicht noch einmal durch 6 teilen: G ist ein einzelner Wert.');return no('Noch nicht. Schreiben Sie das Mittel aller sechs Gebühren an und formen Sie nach G um.')},
 hints:['Summe aller Gebühren = 6 · D.','Alle anderen Gebühren abziehen.'],sol:'G = 6 · D – K – 54 – L – W – 147',expl:'Aus D = (K + 54 + L + G + W + 147) : 6 folgt 6D = K + 54 + L + G + W + 147. Nach G umstellen.',
 walk:()=>[{t:'Händisch',html:'<h3>Mittelwert umkehren</h3>'+HANDBTNS,fig:handStep([['D = '+fr('K + 54 + L + G + W + 147',6),'Definition'],['6 · D = K + 54 + L + G + W + 147','mal 6'],['G = 6 · D – K – 54 – L – W – 147','umstellen']])}]},
{id:'25b1',label:'b1',type:'input',gk:'AN 4.3*',
 q:'Ein Flugzeug beschleunigt auf der Startbahn und hebt nach 32 s ab. Die Geschwindigkeit des Flugzeugs wird als lineare Funktion v in Abhängigkeit von der Zeit t modelliert. In der nachstehenden Abbildung ist der Graph der Funktion v dargestellt.'+fig25()+'<b>1)</b> Berechnen Sie die Länge desjenigen Weges, den das Flugzeug bis zum Abheben zurücklegt, in Metern.',
 fields:[IN('<span class="b6">s =</span>','m',100,'Weg')],
 grade:a=>{const v=numP(String((a.v||[])[0]||'').replace(/\.(?=\d{3}(\D|$))/g,''));if(tol(v,1120,1))return ok('Richtig: Dreiecksfläche 32 · 70 : 2 = 1 120 m.');if(tol(v,2240,1))return no('Das ist das Rechteck 32 · 70. Unter dem Graphen liegt ein Dreieck: halbieren.');if(tol(v,2.1875,0.01))return no('Das ist die Beschleunigung (Steigung). Der Weg ist die Fläche unter v.');return no('Noch nicht. Weg = Fläche unter dem Geschwindigkeitsgraphen.')},
 hints:['Weg = Fläche unter dem v-t-Graphen.','Die Fläche ist ein Dreieck mit Grundlinie 32 s und Höhe 70 m/s.'],sol:'s = '+fr('32 · 70',2)+' = 1 120 m',expl:'Der Weg ist das Integral der Geschwindigkeit. Unter einer Geraden durch den Ursprung ist das ein Dreieck: 32 s mal 70 m/s, halbiert.',
 walk:()=>[{t:'Grafik',html:'<h3>Fläche unter v</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:34,y0:0,y1:80});const go=()=>anim(1800,k=>{let s=pl.axes([4,8,12,16,20,24,28,32],[10,20,30,40,50,60,70],'t in s','v in m/s');const e=32*Math.min(1,k*1.3);s+='<path d="M'+pl.sx(0)+' '+pl.sy(0)+' L'+pl.sx(e)+' '+pl.sy(v25(e))+' L'+pl.sx(e)+' '+pl.sy(0)+'Z" fill="rgba(255,181,71,.28)"/>'+'<path d="'+pl.path(v25,0,32)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';if(k>.8)s+=T(pl.sx(21),pl.sy(14),'32 · 70 : 2 = 1 120 m',AM,{a:'middle'});el.innerHTML=SV('Fläche unter v',s)});go();return go}},
  {t:'Händisch',html:'<h3>Dreieck</h3>'+HANDBTNS,fig:handStep([['s = ∫<sub>0</sub><sup>32</sup> v(t) dt','Weg = Fläche'],['= '+fr('32 · 70',2),'Dreieck'],['= 1 120 m','']])}]},
{id:'25c1',label:'c1',type:'lueck',gk:'WS 3.2*',
 q:'Für einen bestimmten Flug haben 124 Personen jeweils einen Platz gebucht.<br>Modellhaft wird angenommen: Die für einen Flug gebuchten Plätze werden unabhängig voneinander jeweils mit der Wahrscheinlichkeit p in Anspruch genommen.<br>Für die Wahrscheinlichkeit des Ereignisses E gilt:<div class="formula">P(E) = 1 – '+binom(124,123)+' · p<sup>123</sup> · (1 – p) – '+binom(124,124)+' · p<sup>124</sup></div><b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass jedenfalls eine richtige Aussage entsteht.',
 sentence:'Das Ereignis E ist: „Es werden {1} {2} der gebuchten Plätze in Anspruch genommen.“',g1:['höchstens','genau','mindestens'],g2:['122','123','124'],ans:[0,0],
 hints:['Abgezogen werden P(X = 123) und P(X = 124).','1 minus „123 oder 124“ ist „0 bis 122“.'],sol:'① höchstens &nbsp; ② 122',expl:'Die beiden Summanden sind P(X = 123) und P(X = 124). Das Gegenereignis davon ist X ≤ 122: höchstens 122 Plätze werden in Anspruch genommen.',
 walk:()=>[{t:'Gegenereignis',html:'<h3>Was wird abgezogen?</h3>'+HANDBTNS,fig:handStep([[''+binom(124,123)+' · p<sup>123</sup> · (1 – p) = P(X = 123)','123 kommen, 1 nicht'],[binom(124,124)+' · p<sup>124</sup> = P(X = 124)','alle kommen'],['P(E) = 1 – P(X ≥ 123) = P(X ≤ 122)','höchstens 122']])}]}
]});

/* ================= 26 Passwörter ================= */
T2.push({nr:26,teil:2,title:'Passwörter',intro:'Passwörter bestehen aus Zeichen, die in einer festgelegten Reihenfolge angeordnet sind. Es ist erlaubt, dass in einem Passwort Zeichen mehrfach vorkommen.<br>Die Anzahl der Stellen eines Passworts wird als Passwortlänge k bezeichnet (k ∈ ℕ, k ≥ 2). Für jede dieser Stellen wird ein Zeichen aus jeweils n verschiedenen Zeichen gewählt (n ∈ ℕ, n ≥ 2).<br>Die Anzahl A aller möglichen Passwörter kann mithilfe der Formel A = n<sup>k</sup> berechnet werden.',items:[
{id:'26a1',label:'a1',type:'input',gk:'AG 2.1*',
 q:'Ein bestimmter Computer kann 1 Milliarde Passwörter pro Sekunde überprüfen.<br>Für die Überprüfung von n<sup>k</sup> Passwörtern benötigt der Computer t Stunden.<br><br><b>1)</b> Stellen Sie mithilfe von k und n eine Formel zur Berechnung von t auf.',
 fields:[IN('<span class="b6">t =</span>','',240,'Formel für t',{text:1,ph:'mit k und n'})],
 grade:a=>{const f=Ex(String((a.v||[])[0]||'').replace(/(\d)\s*[·*]?\s*10\s*\^\s*(\d+)/g,'$1*10^$2'),['n','k']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie n und k.');const T=[{n:10,k:12},{n:36,k:8},{n:26,k:10}],ch=g=>sameF(f,g,T);
   if(ch(V=>Math.pow(V.n,V.k)/3.6e12))return ok('Richtig: t = n^k : (3 600 · 10⁹).');if(ch(V=>Math.pow(V.n,V.k)/1e9))return no('Das ist die Zeit in Sekunden. Für Stunden noch durch 3 600 teilen.');if(ch(V=>Math.pow(V.n,V.k)/6e10))return no('Das sind Minuten. Eine Stunde hat 3 600 Sekunden.');if(ch(V=>Math.pow(V.k,V.n)/3.6e12))return no('Basis und Hochzahl vertauscht: A = n^k.');return no('Noch nicht. Sekunden: n^k : 10⁹. Stunden: durch 3 600.')},
 hints:['Sekunden: Anzahl durch 10<sup>9</sup>.','1 h = 3 600 s.'],sol:'t = '+fr('n<sup>k</sup>','60 · 60 · 10<sup>9</sup>')+' = '+fr('n<sup>k</sup>','3,6 · 10<sup>12</sup>'),expl:'Pro Sekunde schafft der Computer 10<sup>9</sup> Passwörter. Für n<sup>k</sup> Passwörter braucht er n<sup>k</sup> : 10<sup>9</sup> Sekunden, das sind n<sup>k</sup> : (3 600 · 10<sup>9</sup>) Stunden.',
 walk:()=>[{t:'Händisch',html:'<h3>Sekunden, dann Stunden</h3>'+HANDBTNS,fig:handStep([['Sekunden: '+fr('n<sup>k</sup>','10<sup>9</sup>'),'10⁹ pro Sekunde'],['Stunden: '+fr('n<sup>k</sup>','10<sup>9</sup> · 3 600'),'1 h = 3 600 s'],['t = '+fr('n<sup>k</sup>','3,6 · 10<sup>12</sup>'),'']])}]},
{id:'26a2',label:'a2',type:'lueck',gk:'FA 1.7*',pm:'[0 / ½ / 1 P.]',
 q:'Diese Formel zur Berechnung von t kann als Funktion in Abhängigkeit von k und n aufgefasst werden.<br><br><b>2)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Ist k konstant, so ist t in Abhängigkeit von n eine {1}; ist n konstant, so ist t in Abhängigkeit von k eine {2}.',g1:['lineare Funktion','Potenzfunktion','Exponentialfunktion'],g2:['lineare Funktion','Potenzfunktion','Exponentialfunktion'],ans:[1,2],
 hints:['Wo steht die Variable: in der Basis oder in der Hochzahl?','Variable in der Basis: Potenzfunktion. Variable in der Hochzahl: Exponentialfunktion.'],sol:'① Potenzfunktion &nbsp; ② Exponentialfunktion',expl:'Mit festem k ist t = c · n<sup>k</sup>: Variable in der Basis, also Potenzfunktion. Mit festem n ist t = c · n<sup>k</sup> = c · a<sup>k</sup>: Variable in der Hochzahl, also Exponentialfunktion.',
 walk:()=>[{t:'Basis oder Hochzahl',html:'<h3>Wo steht die Variable?</h3>'+HANDBTNS,fig:handStep([['k fest, z. B. k = 8: t = c · n<sup>8</sup>','Variable unten'],['→ Potenzfunktion',''],['n fest, z. B. n = 36: t = c · 36<sup>k</sup>','Variable oben'],['→ Exponentialfunktion','']])}]},
{id:'26b1',label:'b1',type:'input',gk:'WS 2.3*',
 q:'Das Passwort für den Zugang auf eine bestimmte Website wird automatisch von einem Zufallsgenerator erzeugt. Der Zufallsgenerator wählt jedes Zeichen unabhängig von den anderen Zeichen und mit gleicher Wahrscheinlichkeit aus 26 Buchstaben und 10 Ziffern aus (n = 36).<br>Die Passwortlänge beträgt 8 Zeichen (k = 8).<br><br><b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass das Passwort nur aus Buchstaben besteht.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'Wahrscheinlichkeit')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,0.0740,0.0006))return ok('Richtig: (26/36)⁸ ≈ 0,074.');if(tol(v,0.7222,0.002))return no('Das gilt für ein einzelnes Zeichen. Alle 8 Zeichen müssen Buchstaben sein.');if(tol(v,0.0284,0.001))return no('Das ist P für genau 1 Ziffer an einer festen Stelle.');return no('Noch nicht. Pro Zeichen 26/36, achtmal unabhängig.')},
 hints:['Ein Zeichen ist mit '+fr(26,36)+' ein Buchstabe.','Unabhängig: 8-mal multiplizieren.'],sol:'P = ('+fr(26,36)+')<sup>8</sup> ≈ 0,074 (rund 7,4 %)',expl:'Jedes der 8 Zeichen ist unabhängig mit Wahrscheinlichkeit 26/36 ein Buchstabe. Das Produkt ist (26/36)<sup>8</sup> ≈ 0,074.',
 walk:()=>[{t:'Händisch',html:'<h3>Achtmal Buchstabe</h3>'+HANDBTNS,fig:handStep([['P(Buchstabe) = '+fr(26,36),'ein Zeichen'],['P = ('+fr(26,36)+')<sup>8</sup>','unabhängig'],['≈ 0,0740','rund 7,4 %']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['(26/36)^8','0.074']],['Mit ≈ statt = rechnen, sonst kommt ein Bruch.'])}]},
{id:'26b2',label:'b2',type:'input',gk:'WS 3.2*',
 q:'<b>2)</b> Berechnen Sie die Wahrscheinlichkeit, dass das Passwort höchstens 1 Ziffer enthält.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'Wahrscheinlichkeit')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,0.3018,0.0008))return ok('Richtig: P(X ≤ 1) ≈ 0,302.');if(tol(v,0.2278,0.0008))return no('Das ist P(X = 1). „Höchstens 1“ schließt 0 Ziffern ein.');if(tol(v,0.1025,0.001))return no('Bei genau 1 Ziffer kann sie an 8 Stellen stehen: Faktor 8.');if(tol(v,0.6982,0.001))return no('Das ist das Gegenereignis, mindestens 2 Ziffern.');return no('Noch nicht. X = Anzahl der Ziffern, binomial mit n = 8 und p = 10/36. P(X ≤ 1).')},
 hints:['X ~ B(8; '+fr(10,36)+').','P(X ≤ 1) = P(X = 0) + P(X = 1).'],sol:'P = ('+fr(26,36)+')<sup>8</sup> + 8 · '+fr(10,36)+' · ('+fr(26,36)+')<sup>7</sup> ≈ 0,302',expl:'Keine Ziffer: (26/36)<sup>8</sup> ≈ 0,074. Genau eine Ziffer: Sie kann an 8 Stellen stehen, also 8 · (10/36) · (26/36)<sup>7</sup> ≈ 0,228. Zusammen ≈ 0,302.',
 walk:()=>[{t:'Händisch',html:'<h3>0 oder 1 Ziffer</h3>'+HANDBTNS,fig:handStep([['P(X = 0) = ('+fr(26,36)+')<sup>8</sup> ≈ 0,0740',''],['P(X = 1) = 8 · '+fr(10,36)+' · ('+fr(26,36)+')<sup>7</sup> ≈ 0,2278','8 Plätze für die Ziffer'],['P(X ≤ 1) ≈ 0,3018','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Binomial(8, 10/36, 1, true)','0.3018']],['true = kumuliert, also P(X ≤ 1).'])}]}
]});

/* ================= 27 Hunde in Österreich ================= */
const BL=[['Vbg.',43,'15 971'],['Tirol',53,'37 931'],['Sbg.',48,'25 813'],['OÖ',61,'87 293'],['NÖ',100,'162 937'],['Wien',35,'61 107'],['Ktn.',73,'40 696'],['Stmk.',69,'83 995'],['Bgld.',114,'32 765']];
function fig27a(){let s=tx(10,18,'Hunde in Österreich 2018 (548 508 Hunde)',{fs:13,w:600})+tx(10,36,'Balken: Hunde pro 1 000 Einwohner/innen, in Klammern: Hunde gesamt',{fs:10.5});const y0=200,S=1.3;
 BL.forEach(([n,v,g],i)=>{const x=30+i*44;s+='<rect x="'+(x-9)+'" y="'+(y0-v*S)+'" width="18" height="'+(v*S)+'" fill="'+INK+'"/>'+tx(x,y0-v*S-5,v,{a:'middle',fs:11,w:600})+tx(x,y0+14,n,{a:'middle',fs:10})+tx(x,y0+27,'('+g+')',{a:'middle',fs:8})});
 s+=ln(10,y0,410,y0,INK,1);return box(420,240,s,'Hunde pro 1 000 Einwohner/innen nach Bundesland')}
const C27=[['sehr große Hunde',MC([[0,0],[1,7],[2,17],[3,27],[4,38],[5,50],[6,60],[7,68],[8,74],[9,78],[9.5,80],[10,81.5],[11,84],[12,85.5],[13,86.7],[14,87.6],[15,88.3],[16,88.8],[17,89.2]]),'11 6'],['große Hunde',MC([[0,0],[1,6],[2,13],[3,21],[4,30],[5,38],[6,45],[7,50],[8,54],[9,56.5],[10,58],[11,59],[12,59.8],[13,60.3],[15,60.8],[17,61]]),'3 3'],['mittelgroße Hunde',MC([[0,0],[1,4],[2,8],[3,12],[4,16.5],[5,20],[6,23.5],[7,26],[8,28],[9,29.5],[10,30.5],[12,31.5],[14,32],[17,32.2]]),'12 9'],['kleine Hunde',MC([[0,0],[1,2.5],[2,4.3],[3,5.6],[4,6.6],[6,8],[8,8.9],[10,9.5],[13,9.9],[17,10.1]]),'']];
function fig27b(sol){const pl=P({W:460,H:300,x0:-0.5,x1:23.6,y0:-4,y1:104,l:34,r:6,t:8,b:24});let s='';for(let x=0;x<=17;x++)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(100),GRID,1);for(let y=0;y<=100;y+=10)s+=ln(pl.sx(0),pl.sy(y),pl.sx(17),pl.sy(y),GRID,1);
 s+=ln(pl.sx(0),pl.sy(0),pl.sx(17.3),pl.sy(0),INK,1.3)+ln(pl.sx(0),pl.sy(0),pl.sx(0),pl.sy(103),INK,1.3);for(let x=0;x<=17;x++)s+=tx(pl.sx(x),pl.sy(0)+13,x,{a:'middle',fs:9});for(let y=0;y<=100;y+=10)s+=tx(pl.sx(0)-4,pl.sy(y)+3,y,{a:'end',fs:9});
 s+=tx(pl.sx(0)+5,pl.sy(100)+4,'Masse in kg',{fs:10})+tx(pl.sx(17),pl.sy(0)-5,'Alter in Monaten',{fs:10,a:'end'});
 C27.forEach(([n,f,da])=>{s+='<path d="'+pl.path(f,0,17,170)+'" fill="none" stroke="'+INK+'" stroke-width="1.8"'+(da?' stroke-dasharray="'+da+'"':'')+'/>'+tx(pl.sx(17.2),pl.sy(f(17))+4,n,{fs:9.5})});
 if(sol){const g=C27[1][1],h=C27[0][1];s+=ln(pl.sx(4),pl.sy(0),pl.sx(4),pl.sy(g(4)),OKC,1.6,'4 3')+ln(pl.sx(0),pl.sy(g(4)),pl.sx(4),pl.sy(g(4)),OKC,1.6,'4 3')+'<circle cx="'+pl.sx(4)+'" cy="'+pl.sy(g(4))+'" r="4" fill="'+OKC+'"/>'+ln(pl.sx(0),pl.sy(80),pl.sx(9.5),pl.sy(80),OKC,1.6,'4 3')+ln(pl.sx(9.5),pl.sy(80),pl.sx(9.5),pl.sy(0),OKC,1.6,'4 3')+'<circle cx="'+pl.sx(9.5)+'" cy="'+pl.sy(80)+'" r="4" fill="'+OKC+'"/>'}
 return box(460,300,s,'Masse von Hunden in den ersten 17 Lebensmonaten')}
T2.push({nr:27,teil:2,title:'Hunde in Österreich',intro:'Hunde sind in Österreich als Haustiere sehr beliebt.',items:[
{id:'27a1',label:'a1',type:'input',gk:'WS 1.3*',
 q:'Die nachstehende Abbildung zeigt die Verteilung der Anzahl der Hunde in Österreich im Jahr 2018 nach Bundesländern.'+fig27a()+'Der Median der Anzahl der Hunde pro tausend Einwohner/innen in den 9 Bundesländern ist gleich der Anzahl der Hunde pro tausend Einwohner/innen in einem bestimmten Bundesland.<br><br><b>1)</b> Ermitteln Sie dieses Bundesland.',
 fields:[IN('Bundesland:','',180,'Bundesland',{text:1})],
 grade:a=>{const s=String((a.v||[])[0]||'').toLowerCase().replace(/\s|-|\./g,'');if(/^(oberösterreich|oberoesterreich|oö|oo|ooe)$/.test(s))return ok('Richtig: Oberösterreich mit 61.');if(/^(niederösterreich|niederoesterreich|nö|noe)$/.test(s))return no('NÖ hat die meisten Hunde insgesamt. Der Median gehört aber zu den Werten pro 1 000 Einwohner/innen.');if(/^(steiermark|stmk)$/.test(s))return no('Sortieren Sie die 9 Werte. Der 5. Wert ist 61, nicht 69.');return no('Noch nicht. Ordnen Sie die 9 Werte pro 1 000 Einwohner/innen der Größe nach. Der 5. ist der Median.')},
 hints:['Nur die Zahlen über den Balken zählen, nicht die Gesamtzahlen in Klammern.','9 Werte: Der Median ist der 5. Wert der geordneten Liste.'],sol:'Oberösterreich (61 Hunde pro 1 000 Einwohner/innen)',expl:'Geordnet: 35, 43, 48, 53, <b>61</b>, 69, 73, 100, 114. Der 5. Wert ist 61, das ist Oberösterreich.',
 walk:()=>[{t:'Sortieren',html:'<h3>Ordnen und Mitte suchen</h3>'+RP,fig:el=>{const srt=BL.map((b,i)=>[b,i]).sort((p,q)=>p[0][1]-q[0][1]);const go=()=>anim(2000,k=>{let s='';srt.forEach(([b],j)=>{const i=BL.indexOf(b),e=Math.min(1,Math.max(0,k*1.6-0.2)),x=60+(i+(j-i)*e)*62,h=b[1]*1.9,mid=j===4&&k>.8;s+='<rect x="'+(x-14)+'" y="'+(250-h)+'" width="28" height="'+h+'" fill="'+(mid?AM:CY)+'" opacity="'+(mid?1:.75)+'"/>'+T(x,244-h,b[1],mid?AM:WH,{a:'middle',fs:12})+T(x,272,b[0],TX,{a:'middle',fs:11})});if(k>.8)s+=T(320,28,'5. von 9 Werten: 61 → Oberösterreich',AM,{a:'middle'});el.innerHTML=SV('Sortierte Balken',s,290)});go();return go}}]},
{id:'27b1',label:'b1',type:'input',gk:'FA 1.4*',pm:'[0 / ½ / 1 P.]',
 q:'Die nachstehende Abbildung zeigt die Entwicklung der Masse von Hunden verschiedener Größe in den ersten 17 Lebensmonaten.'+fig27b()+'<b>1)</b> Vervollständigen Sie die zwei nachstehenden Sätze mithilfe der Daten aus der obigen Abbildung so, dass richtige Aussagen entstehen.',
 fields:[IN('„Große Hunde“ haben im Alter von 4 Monaten eine Masse von rund','kg.',70,'Masse'),IN('„Sehr große Hunde“ haben im Alter von rund','Monaten eine Masse von 80 kg.',70,'Alter')],
 grade:a=>{const x=numP((a.v||[])[0]),y=numP((a.v||[])[1]),A=x>=28&&x<=31,B=y>=9&&y<=10;if(A&&B)return ok('Richtig: rund 30 kg und rund 9,5 Monate.');if(A)return half('Der erste Wert stimmt. Zweiter: Bei 80 kg waagrecht zur Kurve „sehr große Hunde“, dann senkrecht nach unten.');if(B)return half('Der zweite Wert stimmt. Erster: bei 4 Monaten senkrecht hinauf zur Kurve „große Hunde“.');if(x>=36&&x<=40)return no('Das ist die Kurve der sehr großen Hunde. Gefragt sind die großen.');return no('Noch nicht. Lesen Sie jeweils an der richtigen Kurve ab.')},
 hints:['Vom Wert auf der Achse zur passenden Kurve gehen, dann zur anderen Achse.','Beide Kurven sind gestrichelt: Achten Sie auf die Beschriftung rechts.'],sol:'rund 30 kg (Toleranz [28; 31]); rund 9,5 Monate (Toleranz [9; 10])',solFig(d){d.innerHTML=fig27b(true)},
 expl:'Bei x = 4 liegt die Kurve der großen Hunde auf rund 30 kg. Die Kurve der sehr großen Hunde erreicht 80 kg zwischen 9 und 10 Monaten.',
 walk:()=>[{t:'Ablesen',html:'<h3>Zwei Ablesewege</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:17,y0:0,y1:100});const go=()=>anim(2000,k=>{let s=pl.axes([2,4,6,8,10,12,14,16],[20,40,60,80,100],'Monate','kg');C27.slice(0,2).forEach(([n,f])=>s+='<path d="'+pl.path(f,0,17)+'" fill="none" stroke="'+CY+'" stroke-width="2.6"/>');const g=C27[1][1];
  if(k>.2)s+=ln(pl.sx(4),pl.sy(0),pl.sx(4),pl.sy(g(4)),AM,2.5,'5 4')+ln(pl.sx(4),pl.sy(g(4)),pl.sx(0),pl.sy(g(4)),AM,2.5,'5 4')+T(pl.sx(0)+8,pl.sy(g(4))-8,'≈ 30 kg',AM);if(k>.6)s+=ln(pl.sx(0),pl.sy(80),pl.sx(9.5),pl.sy(80),AM,2.5,'5 4')+ln(pl.sx(9.5),pl.sy(80),pl.sx(9.5),pl.sy(0),AM,2.5,'5 4')+T(pl.sx(9.5)+8,pl.sy(10),'≈ 9,5',AM);el.innerHTML=SV('Ablesen',s)});go();return go}}]},
{id:'27c1',label:'c1',type:'input',gk:'FA 2.2*',
 q:'Der Labrador ist eine Hunderasse.<br>Als minimale Masse wird die Masse bezeichnet, die eine gesunde Labradorhündin abhängig von ihrem Alter mindestens haben soll.<br>Die nachstehende Tabelle zeigt die minimale Masse von Labradorhündinnen in Abhängigkeit vom Alter.<table class="tbl"><tr><th>Alter in Monaten</th><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td></tr><tr><th>minimale Masse in kg</th><td>10</td><td>13</td><td>16</td><td>18</td><td>20</td><td>22</td><td>22</td><td>23</td><td>24</td><td>24</td></tr></table>Es wird angenommen, dass sich die minimale Masse von Labradorhündinnen im Alter von 1 bis 5 Monaten linear entwickelt.<br><br><b>1)</b> Berechnen Sie, um wie viel Prozent die minimale Masse von Labradorhündinnen im Alter von 2 bis 3 Monaten zunimmt.',
 fields:[IN('<span class="b6">um rund</span>','%',90,'Prozent')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,0.4286,0.006)||tol(v,42.86,0.6))return ok('Richtig: von 7 kg auf 10 kg, also rund 43 %.');if(tol(v,0.3,0.003)||tol(v,30,0.3))return no('Bezugswert ist die Masse mit 2 Monaten (7 kg), nicht 10 kg.');if(tol(v,1.4286,0.006))return no('Das ist der Faktor 10 : 7. Die Zunahme ist, was über 1 liegt.');return no('Noch nicht. Linear: pro Monat +3 kg. Also 7 kg mit 2 Monaten.')},
 hints:['Von 3 bis 5 Monaten: +3 kg pro Monat.','Linear zurückrechnen: Masse mit 2 Monaten = 10 – 3.'],sol:'7 kg → 10 kg: '+fr(3,7)+' = 0,428… ≈ 43 %',expl:'Aus der Tabelle: 10, 13, 16 kg mit 3, 4, 5 Monaten, also +3 kg pro Monat. Mit 2 Monaten sind es 7 kg. Die Zunahme 3 kg bezogen auf 7 kg ergibt rund 43 %.',
 walk:()=>[{t:'Händisch',html:'<h3>Zurückrechnen, dann Prozent</h3>'+HANDBTNS,fig:handStep([['k = '+fr('16 – 10','5 – 3')+' = 3 kg pro Monat','linear'],['m(2) = 10 – 3 = 7 kg',''],['Zunahme: '+fr(3,7)+' ≈ 0,4286','bezogen auf 7 kg'],['≈ 43 %','']])}]},
{id:'27c2',label:'c2',type:'input',gk:'FA 5.2*',
 q:'Die minimale Masse von Labradorhündinnen kann für das Alter von 7 bis 15 Monaten durch die Funktion m: [7; 15] → ℝ<sup>+</sup> modelliert werden.<div class="formula">m(t) = 25 – 24,7 · e<sup>–k · t</sup> mit k ∈ ℝ<sup>+</sup></div>t … Alter in Monaten<br>m(t) … minimale Masse im Alter t in kg<br>Für das Alter von 7 Monaten stimmt der Wert der Funktion m mit dem entsprechenden Wert in der Tabelle überein.<br>Für das Alter von 12 Monaten weicht der Wert der Funktion m vom entsprechenden Wert in der Tabelle ab.<br><br><b>2)</b> Berechnen Sie diese Abweichung in kg.',
 fields:[IN('<span class="b6">Abweichung ≈</span>','kg',90,'Abweichung')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(Math.abs(v),0.6,0.05))return ok('Richtig: m(12) ≈ 23,40 kg, Abweichung rund 0,6 kg.');if(tol(v,23.4,0.05))return no('Das ist m(12). Gefragt ist der Unterschied zum Tabellenwert 24 kg.');if(tol(v,0.228,0.005))return no('Das ist k. Jetzt m(12) berechnen und mit 24 vergleichen.');return no('Noch nicht. k aus m(7) = 20, dann m(12) mit 24 vergleichen.')},
 hints:['Bedingung: m(7) = 20 liefert k.','Dann | 24 – m(12) |.'],sol:'k ≈ 0,228, m(12) ≈ 23,40, Abweichung ≈ 0,6 kg',expl:'20 = 25 – 24,7 · e<sup>–7k</sup> ergibt e<sup>–7k</sup> = 5 : 24,7, k ≈ 0,228. m(12) ≈ 23,40 kg. Der Tabellenwert ist 24 kg, das Modell liegt rund 0,6 kg darunter. Auch –0,6 gilt als richtig.',
 walk:()=>[{t:'Händisch',html:'<h3>k bestimmen, dann vergleichen</h3>'+HANDBTNS,fig:handStep([['25 – 24,7 · e<sup>–7k</sup> = 20','m(7) = 20'],['e<sup>–7k</sup> = '+fr(5,'24,7'),''],['k = –'+fr('ln(5 : 24,7)',7)+' ≈ 0,228',''],['m(12) = 25 – 24,7 · e<sup>–0,228 · 12</sup> ≈ 23,40',''],['24 – 23,40 ≈ 0,6 kg','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['m(t) := 25 - 24.7*exp(-k*t)',''],['NLöse(m(7) = 20, k)','{k = 0.228}'],['24 - (25 - 24.7*exp(-0.228195*12))','0.598']],['','Bedingung aus der Tabelle.','Mit genauem k weiterrechnen.'])}]}
]});

/* ================= 28 Wachstum von Tierpopulationen ================= */
const N28=t=>500/(1+4*Math.exp(-0.2*t)),f28=t=>-t*t/49+2*t/7+15;
const I=(a,b,f)=>'∫<sub>'+a+'</sub><sup>'+b+'</sup> '+f+' dt';
T2.push({nr:28,teil:2,title:'Wachstum von Tierpopulationen',intro:'',items:[
{id:'28a1',label:'a1',type:'input',gk:'FA 5.2*',
 q:'Die Populationsgröße (Anzahl der Individuen) einer bestimmten Tierart kann modellhaft durch die Funktion N: ℝ<sub>0</sub><sup>+</sup> → ℝ<sup>+</sup> in Abhängigkeit von der Zeit t beschrieben werden.<br>Dabei gilt:<div class="formula">N(t) = '+fr(500,'1 + 4 · e<sup>–0,2 · t</sup>')+'</div>t … Zeit in Wochen<br>N(t) … Populationsgröße zum Zeitpunkt t<br>Zum Zeitpunkt t<sub>v</sub> ist die Population auf das Doppelte ihrer Größe zum Zeitpunkt t = 0 angewachsen.<br><br><b>1)</b> Berechnen Sie t<sub>v</sub>.',
 fields:[IN('<span class="b6">t<sub>v</sub> ≈</span>','Wochen',90,'tv')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,4.904,0.05))return ok('Richtig: N(0) = 100, N(t) = 200 bei t ≈ 4,9 Wochen.');if(tol(v,3.466,0.05))return no('Das wäre die Verdoppelungszeit bei reinem exponentiellem Wachstum mit e^0,2t. Hier ist das Wachstum beschränkt: mit N(t) = 200 lösen.');if(tol(v,6.93,0.05))return no('Lösen Sie N(t) = 200, wobei N(0) = 500 : 5 = 100.');return no('Noch nicht. Rechnen Sie zuerst den Bestand am Anfang aus. Wann ist er doppelt so groß?')},
 hints:['N(0) = '+fr(500,5)+' = 100.','N(t) = 200 lösen: 1 + 4 · e<sup>–0,2t</sup> = 2,5.'],sol:'N(0) = 100, N(t<sub>v</sub>) = 200 ⇒ t<sub>v</sub> ≈ 4,9 Wochen',expl:'Am Anfang gibt es 100 Tiere. 500 : (1 + 4e<sup>–0,2t</sup>) = 200 ergibt e<sup>–0,2t</sup> = 0,375 und t = ln(0,375) : (–0,2) ≈ 4,90.',
 walk:()=>[{t:'Grafik',html:'<h3>Von 100 auf 200</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:30,y0:0,y1:520});const go=()=>anim(1800,k=>{let s=pl.axes([5,10,15,20,25,30],[100,200,300,400,500],'t in Wochen','N(t)')+'<path d="'+pl.path(N28,0,Math.max(0.1,30*Math.min(1,k*1.3)))+'" fill="none" stroke="'+CY+'" stroke-width="3"/>'+ln(pl.sx(0),pl.sy(500),pl.sx(30),pl.sy(500),NE,1.2,'5 4');
  if(k>.6)s+='<circle cx="'+pl.sx(0)+'" cy="'+pl.sy(100)+'" r="6" fill="'+AM+'"/>'+ln(pl.sx(0),pl.sy(200),pl.sx(4.904),pl.sy(200),AM,2.5,'5 4')+ln(pl.sx(4.904),pl.sy(200),pl.sx(4.904),pl.sy(0),AM,2.5,'5 4')+T(pl.sx(5.5),pl.sy(200)-10,'t ≈ 4,9',AM);el.innerHTML=SV('Logistisches Wachstum',s)});go();return go}},
  {t:'Händisch',html:'<h3>Gleichung lösen</h3>'+HANDBTNS,fig:handStep([['N(0) = '+fr(500,'1 + 4')+' = 100',''],[fr(500,'1 + 4 · e<sup>–0,2t</sup>')+' = 200','doppelt'],['1 + 4 · e<sup>–0,2t</sup> = 2,5',''],['e<sup>–0,2t</sup> = 0,375',''],['t = '+fr('ln(0,375)','–0,2')+' ≈ 4,90','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['N(t) := 500/(1 + 4*exp(-0.2t))',''],['N(0)','100'],['NLöse(N(t) = 2*N(0), t)','{t = 4.904}']],['','Startgröße.','Doppelte Startgröße.'])}]},
{id:'28b1',label:'b1',type:'input',gk:'AN 3.3*',
 q:'Die Wachstumsgeschwindigkeit einer anderen Tierpopulation lässt sich durch die Polynomfunktion f mit f(t) = a · t<sup>2</sup> + b · t + c mit a, b, c ∈ ℝ und a ≠ 0 modellieren. Dabei gibt f(t) die momentane Änderungsrate der Anzahl der Individuen in Abhängigkeit von der Zeit t an (t in Wochen, f(t) in Individuen pro Woche).<br>Die Wachstumsgeschwindigkeit zum Zeitpunkt t = 0 beträgt 15 Individuen pro Woche und erreicht nach 7 Wochen ihr Maximum. Nach 35 Wochen beträgt die Wachstumsgeschwindigkeit 0 Individuen pro Woche.<br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von f auf.',
 fields:[IN('<span class="b6">f(t) =</span>','',240,'Term für f(t)',{text:1,ph:'z. B. 3·t^2 – 5·t + 8'})],
 grade:a=>{const f=Ex((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie t.');const T=[{t:0},{t:7},{t:20},{t:35}];if(sameF(f,V=>f28(V.t),T))return ok('Richtig: f(t) = –1/49 · t² + 2/7 · t + 15.');if(Math.abs(f({t:0})-15)<1e-6&&Math.abs(f({t:35}))<1e-6)return no('f(0) und f(35) stimmen. Das Maximum muss bei 7 liegen: f′(7) = 0.');return no('Noch nicht. Bedingungen: f(0) = 15, f′(7) = 0, f(35) = 0.')},
 hints:['f(0) = 15 liefert c = 15.','f′(7) = 0: 14a + b = 0. f(35) = 0: 1 225a + 35b + 15 = 0.'],sol:'f(t) = –'+fr(1,49)+' · t<sup>2</sup> + '+fr(2,7)+' · t + 15',expl:'Aus c = 15, 14a + b = 0 und 1 225a + 35b + 15 = 0 folgt a = –1/49, b = 2/7. Probe: Die Nullstellen liegen bei –21 und 35, der Scheitel genau in der Mitte bei 7.',
 walk:()=>[{t:'Händisch',html:'<h3>Drei Bedingungen</h3>'+HANDBTNS,fig:handStep([['f(0) = 15 ⇒ c = 15',''],['f′(7) = 0 ⇒ 14a + b = 0','Maximum'],['f(35) = 0 ⇒ 1 225a + 35b + 15 = 0',''],['b = –14a einsetzen: 735a = –15','a = –'+fr(1,49)],['b = '+fr(2,7),'']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['f(t) := a*t^2 + b*t + c',''],['Löse({f(0) = 15, f\'(7) = 0, f(35) = 0}, {a, b, c})','{{a = -1/49, b = 2/7, c = 15}}']],['','Drei Gleichungen, drei Unbekannte.'])}]},
{id:'28b2',label:'b2',type:'open',gk:'AN 4.3*',rows:3,ph:'z. B. Der Ausdruck gibt … an.',
 q:'Es wird angenommen, dass die Tierpopulation zu Beginn der Beobachtungen aus 50 Individuen besteht.<br><br><b>2)</b> Interpretieren Sie 50 + '+I(0,7,'f(t)')+' im gegebenen Sachzusammenhang.',
 rub:{min:10,need:2,crit:[{t:'Größe der Population (Anzahl der Individuen)',any:[/(anzahl|größe|groesse|bestand)\s*(der|an)?\s*(individuen|tiere|population)|population\w*\s*(größe|groesse)|individuen/i]},{t:'nach 7 Wochen (zum Zeitpunkt t = 7)',any:[/7\s*wochen|t\s*=\s*7|siebten?\s*woche|7\.\s*woche/i]}],
  flags:[{re:/(zunahme|zuwachs|zugenommen|dazugekommen|wachstum)(?![^.]*50)/i,msg:'Das Integral allein wäre die Zunahme. Mit den 50 Tieren vom Beginn ist es die Gesamtzahl.'},{re:/pro\s*woche|geschwindigkeit/i,msg:'Das Ergebnis ist eine Anzahl, keine Rate pro Woche.'}]},
 hints:['Das Integral der Änderungsrate ist die Änderung (Zunahme) in den ersten 7 Wochen.','50 ist der Startbestand.'],sol:'Der Ausdruck gibt die Größe der Tierpopulation (Anzahl der Individuen) nach 7 Wochen an.',expl:'∫ f dt von 0 bis 7 ist die Zunahme in den ersten 7 Wochen. Zum Startbestand 50 addiert ergibt sich die Anzahl der Individuen zum Zeitpunkt t = 7.',
 walk:()=>[{t:'Bedeutung',html:'<h3>Start plus Zunahme</h3>'+HANDBTNS,fig:handStep([[''+I(0,7,'f(t)'),'Zunahme in 7 Wochen'],['50','Bestand bei t = 0'],['50 + '+I(0,7,'f(t)'),'Anzahl nach 7 Wochen']])}]},
{id:'28b3',label:'b3',type:'mc',gk:'AN 1.3*',
 q:'Einer der nachstehenden Ausdrücke beschreibt die mittlere Änderungsrate der Größe der Tierpopulation im Zeitintervall [t<sub>1</sub>; t<sub>2</sub>] mit t<sub>1</sub> &lt; t<sub>2</sub>.<br><br><b>3)</b> Kreuzen Sie den jedenfalls zutreffenden Ausdruck an.',
 opts:[fr('f(t<sub>2</sub>) – f(t<sub>1</sub>)','t<sub>2</sub> – t<sub>1</sub>'),fr(I('t<sub>1</sub>','t<sub>2</sub>','f(t)'),'t<sub>2</sub> – t<sub>1</sub>'),I(0,'t<sub>1</sub>','f(t)')+' – '+I(0,'t<sub>2</sub>','f(t)'),fr('f(t<sub>2</sub>) – f(t<sub>1</sub>)','t<sub>2</sub>'),'f(t<sub>2</sub>) – f(t<sub>1</sub>)',fr('f(t<sub>2</sub>) – f(t<sub>1</sub>)','f(t<sub>1</sub>)')],right:[1],
 hints:['f ist schon die Änderungsrate. Die Größe der Population erhält man durch Integrieren.','Mittlere Änderungsrate: Änderung durch Zeitdauer.'],sol:fr(I('t<sub>1</sub>','t<sub>2</sub>','f(t)'),'t<sub>2</sub> – t<sub>1</sub>'),expl:'Die Änderung der Populationsgröße zwischen t<sub>1</sub> und t<sub>2</sub> ist das Integral der Rate f. Durch die Dauer t<sub>2</sub> – t<sub>1</sub> geteilt ergibt das die mittlere Änderungsrate. Der Differenzenquotient von f wäre die mittlere Änderung der Wachstumsgeschwindigkeit.',
 walk:()=>[{t:'Zwei Ebenen',html:'<h3>Rate integrieren, dann mitteln</h3>'+HANDBTNS,fig:handStep([['f = Änderungsrate der Population','eine Ebene „unter“ N'],['Änderung von N: '+I('t<sub>1</sub>','t<sub>2</sub>','f(t)'),'Integral'],['mittlere Änderungsrate: '+fr(I('t<sub>1</sub>','t<sub>2</sub>','f(t)'),'t<sub>2</sub> – t<sub>1</sub>'),'durch die Dauer']])}]}
]});

window.T2_2024_01=T2;
window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2024-01']={id:'2024-01',date:'10.01.2024',kind:'Nebentermin',tasks:[].concat(window.T1_2024_01.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 10.01.2024 (OpenMath). Aufbau wie p3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const TG=(V,f,x,h,c)=>{const m=(f(x+1e-4)-f(x-1e-4))/2e-4;V.line(x-h,f(x)-m*h,x+h,f(x)+m*h,{c,w:3});V.pt(x,f(x),{c,r:3.5})};
const f7=x=>x*x*x+3*x*x,f14=x=>0.3+0.12*x+0.09*x*x+0.012*x*x*x,d16=x=>(x+3)*(x+1)*(x-3)/6;
const bin=(n,p,k)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return c*Math.pow(p,k)*Math.pow(1-p,n-k)};
const E={
A1:{viz:h=>B(h,{W:440,H:110,x0:-4.5,x1:4.5,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zahlengerade',init:V=>{V.line(-4.3,1,4.3,1,{an:'',c:GR});[-4,-3,-2,-1,0,1,2,3,4].forEach(x=>V.text(x,1,String(x).replace('-','–'),{a:'middle',dy:16,fs:11,an:''}))}}),steps:[
 {t:'Nach x auflösen',m:'x = '+fr('c',2),x:'x muss eine ganze Zahl sein.'},
 {t:'Welche c passen?',x:'c = 2x mit x ∈ ℤ: genau die geraden ganzen Zahlen, auch 0 und die negativen.',a:V=>[-4,-2,0,2,4].forEach(x=>V.pt(x,1,{c:PEN,r:5}))},
 {t:'Gegenbeispiel',x:'c = 3 ergibt x = 1,5. Das ist keine ganze Zahl.',a:V=>V.pt(3,1,{c:HI,r:5})}]},
A2:{steps:[{t:'Summe',m:'3 · a + 5 · (a + 10) = 8a + 50'},{t:'Durch die Anzahl',m:'G = '+fr('8a + 50',8)+' = a + 6,25',x:'Gewichtetes Mittel: 8 Spenden insgesamt.'}]},
A3:{steps:[{t:'Masse',m:'m = '+fr(5,'0,625')+' = 8 kg'},{t:'Neue Kraft',m:'F<sub>2</sub> = 8 · 0,5 = 4 N',x:'Gleiche Masse: F und a sind direkt proportional.'}]},
A4:{viz:h=>B(h,{W:380,H:200,x0:0,x1:11,y0:0,y1:6,label:'Kurs des Schiffs',init:V=>{V.axes([2,4,6,8,10],[1,2,3,4,5],'x','y');V.pt(2,3,{lab:'A',an:''});V.pt(10,5,{lab:'B',an:''})}}),steps:[
 {t:'20 Minuten',m:'B – A = (8 | 2)',a:V=>V.arrow(2,3,10,5,{c:GR})},
 {t:'5 Minuten',m:vec('s')+' = '+fr(1,4)+' · (8 | 2) = (2 | 0,5)',x:'Konstante Geschwindigkeit: gleich lange Teilstücke.',a:V=>{[0,1,2,3].forEach(i=>V.arrow(2+2*i,3+0.5*i,4+2*i,3.5+0.5*i,{c:i?GR:HI,dl:i*0.15}))}}]},
A5:{steps:[{t:'Parallel',m:vec('b')+' = k · '+vec('a'),x:'Jeder parallele Vektor ist ein Vielfaches.'},{t:'Länger',m:'| k | &gt; 1, z. B. k = 2: '+vec('b')+' = (4 | –2 | 6)'}]},
A6:{viz:h=>B(h,{W:300,H:240,x0:0,x1:6,y0:0,y1:5,label:'Segel als Dreieck',init:V=>{V.poly([[4.5,0.5],[1.5,0.5],[4.5,4]],{an:''});V.line(4.5,0.2,4.5,4.8,{an:'',w:3})}}),steps:[
 {t:'Katheten',x:'Senkrecht am Mast: h – d. Waagrecht unten: b.',a:V=>{V.line(4.5,0.5,4.5,4,{c:PEN,w:4});V.text(4.5,2.3,'h – d',{dx:8,c:PEN});V.line(1.5,0.5,4.5,0.5,{c:HI,w:4});V.text(3,0.5,'b',{dy:16,c:HI,a:'middle'})}},
 {t:'Tangens',m:'tan(α) = '+fr('b','h – d')+' &nbsp;⇒&nbsp; α = arctan('+fr('b','h – d')+')',x:'b liegt α gegenüber, h – d liegt an α.',a:V=>V.text(4.2,3.4,'α',{c:HI,fs:14})}]},
A7:{viz:h=>B(h,{W:320,H:260,x0:-3.6,x1:2.4,y0:-1.4,y1:4.8,label:'Graph von f',init:V=>{V.axes([-3,-2,-1,1,2],[-1,1,2,3,4],'x','f(x)');V.path(f7,-3.25,1.08,{an:''})}}),steps:[
 {t:'Steigend',x:'Bis zum Hochpunkt (–2 | 4) steigt f. Dann fällt f bis (0 | 0).',a:V=>V.path(f7,-3.25,-2,{c:PEN,w:5})},
 {t:'Wendestelle',x:'Genau in der Mitte zwischen den Extremstellen –2 und 0.',m:'x = –1',a:V=>V.pt(-1,2,{c:HI,lab:'W'})}]},
A8:{steps:[{t:'Startwert',m:'h(0) = 180',x:'Zu Beginn ist das Wasser 180 cm hoch.'},{t:'Steigung',m:'k = –30 cm/h',x:'Pro Stunde sinkt die Oberfläche um 30 cm.'}]},
A9:{viz:h=>B(h,{W:300,H:260,x0:-4,x1:4,y0:-1,y1:7,label:'f und g',init:V=>{V.axes([],[],'x','');V.path(x=>0.5*x*x+1,-3.5,3.5,{an:''});V.text(-3.2,6,'f',{it:1,an:''})}}),steps:[
 {t:'Vorzeichen',x:'f ist nach oben offen: a &gt; 0. Dann ist c &lt; –a negativ: g ist nach unten offen.'},
 {t:'Breite',x:'| c | &gt; a: g ist schmäler als f.',a:V=>V.path(x=>3-1.2*x*x,-1.85,1.85,{c:PEN})},
 {t:'Scheitel',x:'d &gt; b: Der Scheitel von g liegt auf der Achse über dem von f.',a:V=>{V.pt(0,1,{c:GR});V.pt(0,3,{c:HI,lab:'d'})}}]},
A10:{steps:[{t:'Extremstellen',x:'f′ hat Grad 3, also 1 oder 3 Nullstellen: 1 oder 3 Extremstellen.'},{t:'Wendestellen',x:'f″ hat Grad 2: 0 oder 2 Wendestellen. Bei 3 Extremstellen sind es sicher 2.'},{t:'Übrig',x:'„0 Nullstellen, 1 Extremstelle, 0 Wendestellen“ (z. B. x<sup>4</sup> + 1) und „1 Nullstelle, 3 Extremstellen, 2 Wendestellen“.'}]},
A11:{viz:h=>B(h,{W:360,H:230,x0:0,x1:10,y0:0,y1:11000,l:52,label:'Aufrufe',init:V=>V.axes([2,4,6,8,10],[2000,4000,6000,8000,10000],'t in h','')}),steps:[
 {t:'Faktor',m:'700 : 500 = 980 : 700 = 1,4',x:'Pro Stunde mal 1,4.',a:V=>[0,1,2,3].forEach(t=>V.pt(t,500*Math.pow(1.4,t),{c:PEN,r:3.5}))},
 {t:'Gleichung',m:'500 · 1,4<sup>t</sup> = 10 330 &nbsp;⇒&nbsp; t = '+fr('ln(20,66)','ln(1,4)')+' ≈ 9,0',a:V=>{V.path(t=>500*Math.pow(1.4,t),0,9,{c:PEN});V.pt(9,10330,{c:HI,lab:'t₁ ≈ 9',a:'end',dx:-8})}}]},
A12:{viz:h=>B(h,{W:380,H:200,x0:-1.8,x1:6.6,y0:-2.2,y1:2.2,label:'a · sin(b · x)',init:V=>{V.axes([],[-2,-1,1,2],'x','');V.path(Math.sin,-1.6,6.5,{c:GR,an:''})}}),steps:[
 {t:'a ablesen',x:'Höchster Wert = | a |. Fällt der Graph nach 0 zuerst, ist a negativ.',a:V=>V.path(x=>-1.5*Math.sin(2*x),-1.6,6.5,{c:PEN})},
 {t:'b ablesen',x:'Periode 2π : b. Kürzer als 2π heißt b &gt; 1, länger heißt b &lt; 1.',a:V=>V.path(x=>1.5*Math.sin(2*x/3),-1.6,6.5,{c:HI})}]},
A13:{steps:[{t:'In Minuten',m:'A: 43 → 41, B: 64 → 58, C: 41 → 42, D: 68 → 62'},{t:'Relativ',m:'B: '+fr(-6,64)+' = –9,375 %, D: '+fr(-6,68)+' ≈ –8,8 %',x:'Gleiche 6 Minuten, aber bei B ist der Ausgangswert kleiner.'}]},
A14:{viz:h=>B(h,{W:340,H:240,x0:-0.4,x1:6,y0:-0.4,y1:5,label:'Sekante wird Tangente',init:V=>{V.axes([],[],'x','f(x)');V.path(f14,0,5.6,{an:''})}}),steps:[
 {t:'Sekante',x:'Durch (a | f(a)) und (b | f(b)). Steigung: Differenzenquotient.',a:V=>{const a=1.6,b=3.6,m=(f14(b)-f14(a))/(b-a);V.line(0.6,f14(a)-m,5.2,f14(a)+m*3.6,{c:GR});V.pt(a,f14(a),{c:GR,lab:'a',dy:18});V.pt(b,f14(b),{c:INK,lab:'b',dy:18})}},
 {t:'a → b',x:'Der linke Punkt wandert nach b. Die Sekante dreht sich zur Tangente in (b | f(b)).',a:V=>TG(V,f14,3.6,1.6,HI)}]},
A15:{steps:[{t:'Zähler und Nenner',m:fr('p(500) – p(300)','500 – 300'),x:'Druckänderung in hPa durch Höhenänderung in m.'},{t:'Bedeutung',x:'Mittlere Änderung des Luftdrucks pro Meter zwischen 300 m und 500 m, in hPa/m.'}]},
A16:{viz:h=>B(h,{W:340,H:250,x0:-3.6,x1:3.6,y0:-3.2,y1:2.2,label:'Graph von f′',init:V=>{V.axes([-3,-2,-1,1,2,3],[-3,-2,-1,1,2],'x','f′(x)');V.path(d16,-3.4,3.45,{an:''})}}),steps:[
 {t:'[2; 3]',x:'f′ ist negativ (f fällt), aber f′ steigt: f ist linksgekrümmt.',a:V=>V.path(d16,2,3,{c:PEN,w:5})},
 {t:'Wendestellen',x:'Extremstellen von f′ sind Wendestellen von f: genau 2.',a:V=>{V.pt(-2.08,d16(-2.08),{c:HI});V.pt(1.41,d16(1.41),{c:HI})}},
 {t:'Maximum',x:'Nur bei x = –1 wechselt f′ von + auf –. Bei –3 und 3 sind Minima.',a:V=>V.pt(-1,0,{c:PEN,lab:'Max'})}]},
A17:{steps:[{t:'Ableitungen bei 0',m:'f′(0) = c, &nbsp; f″(0) = 2b'},{t:'b = 0, c ≠ 0',m:'f″(0) = 0 ⇒ Wendestelle'},{t:'c = 0, b ≠ 0',m:'f′(0) = 0, f″(0) ≠ 0 ⇒ Extremstelle'}]},
A18:{steps:[{t:'Kostenzuwachs',m:'K(110) – K(100) = ∫<sub>100</sub><sup>110</sup> K′(x) dx',x:'Grenzkosten integrieren ergibt die Änderung der Gesamtkosten.'},{t:'Technologie',m:'≈ 115 505,23 €'}]},
A19:{viz:h=>B(h,{W:440,H:110,x0:10,x1:51,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Daten auf der Zahlengerade',init:V=>{V.line(10,0.6,51,0.6,{an:'',c:GR});[10,20,30,40,50].forEach(x=>V.text(x,0.6,x,{a:'middle',dy:16,fs:11,an:''}));const D=[12,12,15,15,16,22,23,27,27,31,31,31,32,32,32,32,41,42,47,47,49,49],c={};D.forEach(x=>{c[x]=(c[x]||0)+1;V.pt(x,0.6+0.28*c[x],{r:3.5,an:''})})}}),steps:[
 {t:'Median',x:'22 Werte: 11. und 12. Wert sind 31.',a:V=>V.line(31,0.4,31,1.8,{c:PEN,w:3})},
 {t:'Modus und Spannweite',x:'32 kommt 4-mal vor. 49 – 12 = 37.',a:V=>{V.line(32,0.4,32,1.8,{c:HI,w:3});V.line(12,1.85,49,1.85,{c:HI,w:2})}}]},
A20:{steps:[{t:'Sicher positiv',m:'Spannweite = x<sub>n</sub> – x<sub>1</sub> &gt; 0',x:'Positiv minus negativ.'},{t:'Streuung',x:'Die Werte sind verschieden, also ist die Standardabweichung größer als 0. Mittel und Median können negativ sein.'}]},
A21:{steps:[{t:'Grundraum',m:'8 Ausgänge: KKK, KKZ, KZK, KZZ, ZKK, ZKZ, ZZK, ZZZ'},{t:'2. Wurf Z',m:'E = {KZK, KZZ, ZZK, ZZZ}'}]},
A22:{steps:[{t:'Ein Pfad',m:fr('n','n + 5')+' · '+fr('n – 1','n + 4')+' · '+fr(5,'n + 3'),x:'grün, grün, rot. Ohne Zurücklegen sinken die Nenner.'},{t:'Reihenfolgen',m:'· 3',x:'Die rote Kugel kann 1., 2. oder 3. sein. Jeder Pfad hat dasselbe Produkt.'}]},
A23:{viz:h=>B(h,{W:340,H:220,x0:-0.6,x1:5.6,y0:0,y1:0.42,l:40,label:'Verteilung von X',init:V=>V.axes([0,1,2,3,4,5],[0.1,0.2,0.3,0.4],'k','')}),steps:[
 {t:'Bekannte Werte',x:'Summe für k ≤ 3: 0,45.',a:V=>[0.001,0.008,0.131,0.31].forEach((p,k)=>V.bar(k,0.5,p,{c:'#8C97AD'}))},
 {t:'Gegenereignis',m:'P(X &gt; 3) = 1 – 0,45 = 0,55',a:V=>{V.bar(4,0.5,0.372,{c:PEN});V.bar(5,0.5,0.178,{c:PEN})}}]},
A24:{viz:h=>B(h,{W:360,H:220,x0:19.5,x1:30.5,y0:0,y1:0.26,l:40,label:'B(30; 0,9)',init:V=>V.axes([20,22,24,26,28,30],[0.1,0.2],'k','')}),steps:[
 {t:'Erwartungswert',m:'E(X) = 30 · 0,9 = 27',a:V=>{for(let k=20;k<=27;k++)V.bar(k,0.6,bin(30,0.9,k),{c:'#8C97AD'})}},
 {t:'Größer als 27',m:'P(X ≥ 28) ≈ 0,2277 + 0,1413 + 0,0424 ≈ 0,4114',a:V=>{for(let k=28;k<=30;k++)V.bar(k,0.6,bin(30,0.9,k),{c:PEN})}}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2024-01'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
