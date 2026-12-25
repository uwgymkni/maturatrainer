/* Maturatrainer · Probematura Haupttermin 21. Mai 2021, Teil 1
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

const PI=o=>{const pl=P(o);pl.ix=p=>o.x0+(p-o.l)/(o.W-o.l-o.r)*(o.x1-o.x0);pl.iy=p=>o.y0+(o.H-o.b-p)/(o.H-o.t-o.b)*(o.y1-o.y0);return pl};
const nP=s=>num(String(s||'').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(/€|euro|kg|%/gi,''));
const vF=s=>{let v=nP(s);if(isNaN(v)){const f=Ex(s,[]);v=f?f({}):NaN}return v};

/* 1 */
T1.push({nr:1,title:'Rationale Zahlen',items:[{id:'A1',type:'mc',gk:'AG 1.1*',
 q:'Nachstehend sind Aussagen über rationale Zahlen gegeben.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Für alle rationalen Zahlen a und b gilt: a + b ≥ 0.','Zu jeder rationalen Zahl a gibt es eine rationale Zahl b so, dass gilt: a + b = 0.','Es gibt rationale Zahlen a und b mit a · b &lt; b.','Wenn von den beiden rationalen Zahlen a und b, b ≠ 0, genau eine positiv ist, dann ist der Quotient '+fr('a','b')+' auf jeden Fall positiv.','Wenn von den beiden rationalen Zahlen a und b mindestens eine negativ ist, dann ist das Produkt a · b auf jeden Fall negativ.'],right:[1,2],
 hints:['Probieren Sie Zahlenbeispiele, auch negative und null.','Zu a passt b = –a.'],sol:'„a + b = 0 ist immer lösbar“ und „es gibt a, b mit a · b &lt; b“',
 expl:'Zu jedem a ist –a wieder rational. a = 0,5 und b = 2 ergibt a · b = 1 &lt; 2. Gegenbeispiele für den Rest: (–1) + 0 &lt; 0; bei genau einer positiven Zahl ist der Quotient null oder negativ; (–2) · (–3) = 6.'}]});

/* 2 */
T1.push({nr:2,title:'Kleidungsstück',items:[{id:'A2',type:'input',gk:'AG 2.1',
 q:'Am Ende des Jahres 2017 lag der Preis eines bestimmten Kleidungsstücks bei € 49,90. Damit war es um 17,8 % teurer als zu Beginn des Jahres 2017.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie, um welchen Geldbetrag das Kleidungsstück im Laufe des Jahres 2017 teurer geworden ist.',
 fields:[IN('Geldbetrag: €','',80,'Betrag')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-7.54)<0.006)return ok('Richtig: 49,90 – 49,90 : 1,178 ≈ € 7,54.');if(Math.abs(v-8.88)<0.01)return no('17,8 % von 49,90 bezieht sich auf den neuen Preis. Die 17,8 % gelten vom alten Preis aus.');if(Math.abs(v-42.36)<0.01)return no('Das ist der alte Preis. Gefragt ist die Differenz.');return no('Noch nicht. Alter Preis = 49,90 : 1,178.')},
 hints:['Neuer Preis = alter Preis · 1,178.','Alter Preis = 49,90 : 1,178, dann die Differenz.'],sol:'49,90 – '+fr('49,90','1,178')+' ≈ € 7,54',
 expl:'Der Preis zu Jahresbeginn war 49,90 : 1,178 ≈ € 42,36. Die Erhöhung beträgt daher rund € 7,54. Wer 17,8 % vom Endpreis rechnet (€ 8,88), nimmt den falschen Grundwert.'}]});

/* 3 */
T1.push({nr:3,title:'Schulsportwoche',items:[{id:'A3',type:'mc',gk:'AG 2.5*',
 q:'Für eine Schulsportwoche bucht eine Schule in einem Jugendgästehaus x Vierbettzimmer und y Sechsbettzimmer. Alle gebuchten Zimmer werden vollständig belegt.<br>Die Buchung kann durch das nachstehende Gleichungssystem beschrieben werden.<div class="formula">I: 4 · x + 6 · y = 56<br>II: x + y = 12</div><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Es werden genau 4 Vierbettzimmer und genau 6 Sechsbettzimmer gebucht.','Es werden weniger Vierbettzimmer als Sechsbettzimmer gebucht.','Es werden genau 12 Zimmer gebucht.','Es werden Betten für genau 56 Personen gebucht.','Es werden genau 10 Zimmer gebucht.'],right:[2,3],
 hints:['Gleichung II zählt Zimmer, Gleichung I zählt Betten.','Lösen Sie das System: x = 8, y = 4.'],sol:'genau 12 Zimmer; Betten für genau 56 Personen',
 expl:'II zählt die Zimmer (12), I die Betten (56). Die Lösung ist x = 8, y = 4: mehr Vierbett- als Sechsbettzimmer.'}]});

/* 4 */
function fig4(){const s=ln(60,10,150,190,INK,1.5)+ln(10,198,200,20,INK,1.5)+[[78,46,'A'],[108,106,'B'],[51,160,'Q'],[85,127,'C'],[143,176,'P']].map(([x,y,l])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+INK+'"/>'+tx(x+7,y+(l==='B'?12:-2),l,{it:1})).join('')
 +ARW(143,176,132,154,INK)+ARW(51,160,19,190,INK)+tx(124,150,'v',{it:1})+tx(14,178,'w',{it:1})+tx(48,24,'g',{it:1})+tx(192,40,'h',{it:1});return box(230,205,s,'Geraden g und h mit Punkten und Richtungsvektoren')}
T1.push({nr:4,title:'Parameterdarstellung von Geraden',items:[{id:'A4',type:'mc',gk:'AG 3.4*',
 q:'Die nachstehende Abbildung zeigt die beiden Geraden g und h. Auf jeder der Geraden sind drei Punkte gekennzeichnet: A, B, P ∈ g bzw. B, C, Q ∈ h.<br>Zusätzlich ist von jeder Geraden ein Richtungsvektor dargestellt.'+fig4()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, bei denen s, t ∈ ℝ mit s ≠ 0 und t ≠ 0 so gewählt werden können, dass die jeweilige Aussage wahr ist.',
 opts:['A = C + s · '+vec('v')+' + t · '+vec('w'),'B = C + s · '+vec('v'),'B = Q + t · '+vec('w'),'A = P + s · '+vec('v')+' + t · '+vec('w'),'C = P + t · '+vec('w')],right:[0,2],
 hints:[vec('v')+' zeigt entlang g, '+vec('w')+' entlang h.','Von C nach A muss man ein Stück entlang h und ein Stück entlang g gehen.'],sol:'A = C + s'+vec('v')+' + t'+vec('w')+' und B = Q + t'+vec('w'),
 expl:'Von C geht es entlang h nach B (Vielfaches von '+vec('w')+'), dann entlang g nach A (Vielfaches von '+vec('v')+'). B und Q liegen beide auf h. Von P nach A reicht '+vec('v')+' allein, t müsste 0 sein; B liegt von C aus nicht in Richtung '+vec('v')+'.'}]});

/* 5 */
const P5=s=>{const t=String(s||'').replace(/\s/g,'').replace(/[–−]/g,'-');return t===''?NaN:+t.replace(',','.')};
T1.push({nr:5,title:'Quadrat',items:[{id:'A5',type:'input',gk:'AG 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Von einem Quadrat mit den Eckpunkten A, B, C und D sind der Eckpunkt C = (5 | –3) und der Schnittpunkt der Diagonalen M = (3 | 1) gegeben. Die Eckpunkte A, B, C und D des Quadrats sind dabei gegen den Uhrzeigersinn angeordnet.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie die Koordinaten der Eckpunkte A und B.',
 fields:[IN('<span class="b6">A = (</span>','',50,'A x'),IN('|',')',50,'A y'),IN('<span class="b6">B = (</span>','',50,'B x'),IN('|',')',50,'B y')],
 grade:a=>{const v=(a.v||[]).map(P5),A=v[0]===1&&v[1]===5,B=v[2]===-1&&v[3]===-1;if(A&&B)return ok('Richtig: A = (1 | 5), B = (–1 | –1).');if(A&&v[2]===7&&v[3]===3)return half('A stimmt. (7 | 3) ist D. Gegen den Uhrzeigersinn kommt B vor C.');if(A)return half('A stimmt. B = M + Normalvektor von '+vec('MC')+', richtig gedreht.');if(B)return half('B stimmt. A liegt gegenüber von C: A = 2M – C.');return no('Noch nicht. A = M + '+vec('CM')+'; für B den Vektor '+vec('MC')+' um 90° drehen.')},
 hints:['A liegt C gegenüber: A = M + '+vec('CM')+'.',vec('MC')+' = (2 | –4); um 90° gedreht: (–4 | –2) oder (4 | 2).'],sol:'A = (1 | 5), B = (–1 | –1)',
 expl:vec('MC')+' = (2 | –4). A = M – '+vec('MC')+' = (1 | 5). Die beiden anderen Ecken sind M ± (4 | 2). Gegen den Uhrzeigersinn geht es von A nach B nach C: B = (–1 | –1), D = (7 | 3).'}]});

/* 6 */
T1.push({nr:6,title:'Rampe',items:[{id:'A6',type:'mc',gk:'AG 4.1*',
 q:'Eine Rampe mit einer (schrägen) Länge von d Metern überwindet einen Höhenunterschied von h Metern (d &gt; 0, h &gt; 0). Der Steigungswinkel der Rampe wird mit α bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Gleichungen an, die den gegebenen Sachverhalt richtig beschreiben.',
 opts:['d = '+fr('h','sin(α)'),'d = h · cos(α)','d = '+fr('h','cos(90° – α)'),'d = h · sin(90° – α)','d = h · tan(α)'],right:[0,2],
 hints:['d ist die Hypotenuse, h die Gegenkathete von α.','cos(90° – α) = sin(α).'],sol:'d = h/sin(α) und d = h/cos(90° – α)',
 expl:'sin(α) = h/d, also d = h/sin(α). Weil cos(90° – α) = sin(α) gilt, ist die dritte Gleichung dieselbe.'}]});

/* 7 */
const G7={W:280,H:220,x0:-0.6,x1:10.4,y0:-0.6,y1:8.4};
function fig7(pts,sol){const pl=PI(Object.assign({l:20,r:10,t:10,b:18},G7));let s=pl.axes([],[],'T','p(T)',true)+tx(pl.sx(0)-4,pl.sy(0)+12,'0',{a:'end',fs:9});
 if(sol)s+=ln(pl.sx(0),pl.sy(0),pl.sx(9.5),pl.sy(7.6),OKC,2.6);
 if(pts&&pts.length){pts.forEach(q=>s+='<circle cx="'+pl.sx(q[0])+'" cy="'+pl.sy(q[1])+'" r="5" fill="'+PEN+'"/>');if(pts.length===2)s+=ln(pl.sx(pts[0][0]),pl.sy(pts[0][1]),pl.sx(pts[1][0]),pl.sy(pts[1][1]),PEN,2.6)}return {pl,svg:'<svg viewBox="0 0 '+G7.W+' '+G7.H+'" style="max-width:'+G7.W+'px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="Koordinatensystem für p(T)">'+s+'</svg>'}}
T1.push({nr:7,title:'Ideales Gas',items:[{id:'A7',gk:'FA 1.2',
 q:'Die Gleichung p · V = n · R · T beschreibt modellhaft den Zusammenhang zwischen dem Druck p, dem Volumen V, der Stoffmenge n und der absoluten Temperatur T eines idealen Gases, wobei R eine Konstante ist (V, n, R ∈ ℝ<sup>+</sup> und p, T ∈ ℝ<sub>0</sub><sup>+</sup>).<br>Die Funktion p modelliert in Abhängigkeit von der Temperatur T den Druck p(T), wenn die anderen in der Gleichung vorkommenden Größen konstant bleiben.<br><br><b>Aufgabenstellung:</b><br>Skizzieren Sie im nachstehenden Koordinatensystem den Graphen einer solchen Funktion p. <span style="opacity:.7">(Anfangs- und Endpunkt antippen; der Graph wird als Strecke gezeichnet.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig7(a.p);el.innerHTML=F.svg+(lock?'':'<div style="text-align:center"><button class="btn sec sm" data-clr>Neu zeichnen</button></div>');if(lock)return;const svg=el.querySelector('svg');svg.style.cursor='crosshair';
   svg.onpointerdown=e=>{const q=svgPt(svg,e),x=Math.round(F.pl.ix(q[0])*4)/4,y=Math.round(F.pl.iy(q[1])*4)/4;if(x<0||y<0||x>10||y>8)return;a.p=(a.p&&a.p.length<2)?a.p.concat([[x,y]]):[[x,y]];ch();draw()};el.querySelector('[data-clr]').onclick=()=>{a.p=[];ch();draw()}};draw()},
 grade:a=>{const p=a.p;if(!p||p.length<2)return no('Tippen Sie zwei Punkte an: Anfang und Ende des Graphen.');let [u,w]=p[0][0]<=p[1][0]?p:[p[1],p[0]];if(w[0]-u[0]<1)return no('Die beiden Punkte liegen zu nah beieinander.');const k=(w[1]-u[1])/(w[0]-u[0]),d=u[1]-k*u[0];if(k<=0.05)return no('Bei konstantem Volumen steigt der Druck mit der Temperatur: p(T) = '+fr('n · R','V')+' · T.');if(Math.abs(d)>0.4)return no('Die Richtung stimmt, aber der Graph muss durch den Ursprung gehen: p(0) = 0.');return ok('Richtig: eine steigende Gerade durch den Ursprung, p ist direkt proportional zu T.')},
 hints:['Formen Sie nach p um: p = '+fr('n · R','V')+' · T.','Konstanter Faktor mal T: direkte Proportionalität.'],sol:'steigende Gerade (Halbgerade) durch den Ursprung',solFig(d){d.innerHTML=fig7(null,true).svg},
 expl:'p(T) = (nR/V) · T. Der Faktor nR/V ist positiv und konstant. Der Graph ist deshalb eine steigende Gerade durch den Ursprung. Wie steil sie ist, hängt von n, R und V ab und ist hier frei.'}]});

/* 8 */
const T8=(xs,ys)=>'<table class="tbl" style="font-size:12px;margin:0"><tr><th>x</th>'+xs.map(x=>'<td>'+x+'</td>').join('')+'</tr><tr><th>f(x)</th>'+ys.map(y=>'<td>'+y+'</td>').join('')+'</tr></table>',X8=['–2','–1','0','1','2'];
T1.push({nr:8,title:'Funktionstypen',items:[{id:'A8',type:'zuord',gk:'FA 1.5*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind vier Funktionstypen sowie sechs Wertetabellen der Funktionen f<sub>1</sub> bis f<sub>6</sub>, die jeweils einem bestimmten Funktionstyp angehören. Die Funktionswerte von f<sub>1</sub> sind auf zwei Dezimalstellen gerundet.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie jedem der vier angegebenen Funktionstypen jeweils die entsprechende Wertetabelle (aus A bis F) zu.',
 rows:[['lineare Funktion','E'],['quadratische Funktion','B'],['Exponentialfunktion','D'],['Sinusfunktion','A']],
 opts:[['A',T8(X8,['–0,91','–0,84','0','0,84','0,91'])],['B',T8(X8,['8','2','0','2','8'])],['C',T8(X8,['–7','–1','0','1','9'])],['D',T8(X8,['0,25','0,5','1','2','4'])],['E',T8(X8,['–3','–1','1','3','5'])],['F',T8(X8,['–0,5','–1','n. def.','1','0,5'])]],
 hints:['Linear: gleiche Differenzen. Exponentiell: gleiche Quotienten.','sin(1) ≈ 0,84 und sin(2) ≈ 0,91.'],sol:'linear → E, quadratisch → B, exponentiell → D, Sinus → A',
 expl:'E wächst immer um 2 (linear), D verdoppelt sich (2<sup>x</sup>), B ist 2x² und A enthält die Werte von sin(x). C ist keine dieser Arten (eine Polynomfunktion dritten Grades), F ist 1/x.'}]});

/* 9 */
T1.push({nr:9,title:'Direkte Proportionalität',items:[{id:'A9',type:'input',gk:'FA 2.2*',
 q:'Der Funktionsgraph einer linearen Funktion f: ℝ → ℝ mit f(x) = k · x + d mit k, d ∈ ℝ verläuft durch die Punkte A = (x<sub>A</sub> | 6) und B = (12 | 16).<br><br><b>Aufgabenstellung:</b><br>Bestimmen Sie die Koordinate x<sub>A</sub> des Punktes A so, dass die Funktion f einen direkt proportionalen Zusammenhang beschreibt.',
 fields:[IN('<span class="b6">x<sub>A</sub> =</span>','',70,'xA')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-4.5)<1e-6)return ok('Richtig: '+fr(6,4.5)+' = '+fr(16,12)+'.');if(Math.abs(v-2)<1e-6)return no('Direkt proportional heißt: der Graph geht durch den Ursprung, d = 0. Steigung 16/12.');return no('Noch nicht. Direkt proportional: f(x) = k · x mit k = 16/12.')},
 hints:['Direkt proportional: d = 0.','k = '+fr(16,12)+', dann k · x<sub>A</sub> = 6.'],sol:'x<sub>A</sub> = 4,5',
 expl:'Bei direkter Proportionalität ist d = 0 und y : x konstant. Aus 16 : 12 = 6 : x<sub>A</sub> folgt x<sub>A</sub> = 4,5.'}]});

/* 10 */
function fig10(){const pl=P({W:280,H:220,x0:-4.6,x1:4.8,y0:-4.6,y1:4.6,l:12,r:10,t:8,b:8});let s=grid(pl,-4,4,-4,4)+pl.axes([-4,-3,-2,-1,1,2,3,4],[-4,-3,-2,-1,1,2,3,4],'x','f(x), g(x)',true)+'<path d="'+pl.path(x=>3-x*x/16,-4.5,4.5)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/><path d="'+pl.path(x=>x*x/16-3,-4.5,4.5)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+[[-4,2],[0,3],[4,2],[-4,-2],[0,-3],[4,-2]].map(q=>'<circle cx="'+pl.sx(q[0])+'" cy="'+pl.sy(q[1])+'" r="3" fill="'+INK+'"/>').join('')+tx(pl.sx(-4.2),pl.sy(2.6),'f',{it:1})+tx(pl.sx(-4.2),pl.sy(-2.5),'g',{it:1});return box(280,220,s,'Parabeln f und g')}
T1.push({nr:10,title:'Quadratische Funktionen',items:[{id:'A10',type:'mc',gk:'FA 3.2*',
 q:'In der nachstehenden Abbildung sind die Graphen der beiden reellen Funktionen f und g dargestellt. Es gilt:<br>f(x) = a · x<sup>2</sup> + b mit a, b ∈ ℝ<br>g(x) = c · x<sup>2</sup> + d mit c, d ∈ ℝ'+fig10()+'Die Koordinaten der gekennzeichneten Punkte sind ganzzahlig.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['d = f(0)','b = d','a = –c','–f(x) = g(x) für alle x ∈ ℝ','f(2) = g(2)'],right:[2,3],
 hints:['b = f(0) = 3 und d = g(0) = –3.','g ist f an der x-Achse gespiegelt.'],sol:'a = –c und –f(x) = g(x)',
 expl:'Aus den Punkten folgt f(x) = –x²/16 + 3 und g(x) = x²/16 – 3. Also g = –f: a = –c und d = –b. f(0) = 3 ist b, nicht d, und f(2) ≠ g(2).'}]});

/* 11 */
function fig11(){const pl=P({W:300,H:190,x0:-0.3,x1:10,y0:-0.4,y1:10.5,l:16,r:8,t:10,b:14});let s=pl.axes([],[],'t','N₁(t), N₂(t), N₃(t)',true)+tx(pl.sx(0)-4,pl.sy(0)+4,'0',{a:'end',fs:9})+tx(pl.sx(0),pl.sy(0)+14,'0',{a:'middle',fs:9});
 [[t=>9*Math.exp(-0.135*t),'N₁',2.5],[t=>6.3*Math.exp(-0.3*t),'N₃',1.5],[t=>3.1*Math.exp(-0.04*t),'N₂',0.8]].forEach(([f,l,xl])=>s+='<path d="'+pl.path(f,0,9.6)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(xl),pl.sy(f(xl))-6,l,{it:1}));return box(300,190,s,'Drei Zerfallskurven')}
const T11=s=>{const t=String(s||'').replace(/\s|_|\{|\}/g,'').toLowerCase();const m=t.match(/([123₁₂₃])$/);return m?'123'['123₁₂₃'.indexOf(m[1])%3]:''};
T1.push({nr:11,title:'Halbwertszeiten von Zerfallsprozessen',items:[{id:'A11',type:'input',gk:'FA 5.4*',
 q:'Die drei Exponentialfunktionen N<sub>1</sub>, N<sub>2</sub> und N<sub>3</sub> beschreiben jeweils einen Zerfallsprozess mit den zugehörigen Halbwertszeiten τ<sub>1</sub>, τ<sub>2</sub> und τ<sub>3</sub>.<br>Nachstehend sind Ausschnitte der Graphen dieser drei Funktionen abgebildet.'+fig11()+'<b>Aufgabenstellung:</b><br>Ordnen Sie die Halbwertszeiten τ<sub>1</sub>, τ<sub>2</sub> und τ<sub>3</sub> der Größe nach. Beginnen Sie mit der kürzesten Halbwertszeit.',
 fields:[IN('','',60,'kürzeste',{text:1,ph:'τ…'}),IN('&lt;','',60,'mittlere',{text:1,ph:'τ…'}),IN('&lt;','',60,'längste',{text:1,ph:'τ…'})],
 grade:a=>{const s=(a.v||[]).map(T11).join('');if(s==='312')return ok('Richtig: τ₃ &lt; τ₁ &lt; τ₂.');if(s==='213')return no('Genau umgekehrt. Kurze Halbwertszeit heißt schneller Zerfall: steilster relativer Abfall zuerst.');if(s.length<3)return no('Tragen Sie in jedes Feld τ₁, τ₂ oder τ₃ ein.');return no('Noch nicht. Schauen Sie, wie schnell jede Kurve auf die Hälfte ihres Startwerts fällt.')},
 hints:['Die Halbwertszeit hängt nicht vom Startwert ab.','Lesen Sie ab, wann jede Kurve die Hälfte ihres Startwerts erreicht.'],sol:'τ<sub>3</sub> &lt; τ<sub>1</sub> &lt; τ<sub>2</sub>',
 expl:'N₃ halbiert sich am schnellsten, N₂ verliert kaum etwas und hat die längste Halbwertszeit. Wie hoch eine Kurve beginnt, spielt keine Rolle.'}]});

/* 12 */
T1.push({nr:12,title:'Funktionsterm',items:[{id:'A12',type:'input',gk:'FA 5.3*',
 q:'Von einer reellen Funktion f: ℝ → ℝ<sup>+</sup> ist Folgendes bekannt:<br>• f(1) = 3<br>• Für alle reellen Zahlen x gilt: f(x + 1) ist um 50 % größer als f(x).<br><br><b>Aufgabenstellung:</b><br>Geben Sie einen Funktionsterm einer solchen Funktion f an.',
 fields:[IN('<span class="b6">f(x) =</span>','',160,'Term',{text:1})],
 grade:a=>{const f=Ex((a.v||[])[0],['x']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie x.');const P0=[{x:0},{x:1},{x:2.5}],ch=g=>sameF(f,g,P0);if(ch(V=>2*Math.pow(1.5,V.x)))return ok('Richtig: f(x) = 2 · 1,5<sup>x</sup>.');if(ch(V=>3*Math.pow(1.5,V.x)))return no('Dann wäre f(1) = 4,5. Der Startwert bei x = 0 ist 3 : 1,5 = 2.');if(ch(V=>3*Math.pow(0.5,V.x))||ch(V=>2*Math.pow(0.5,V.x)))return no('50 % größer heißt Faktor 1,5, nicht 0,5.');if(ch(V=>1.5*V.x+1.5))return no('Um 50 % größer ist ein Faktor, kein fester Zuwachs. Gesucht ist eine Exponentialfunktion.');return no('Noch nicht. f(x) = c · 1,5<sup>x</sup> mit f(1) = 3.')},
 hints:['50 % größer bei jedem Schritt um 1: Faktor 1,5.','f(x) = c · 1,5<sup>x</sup>; aus f(1) = 3 folgt c = 2.'],sol:'f(x) = 2 · 1,5<sup>x</sup> (gleichwertig: 3 · 1,5<sup>x – 1</sup>)',
 expl:'Ein fester Prozentzuwachs pro Schritt ist exponentielles Wachstum mit Faktor 1,5. Damit f(1) = 3 gilt, ist c = 3 : 1,5 = 2.'}]});

/* 13 */
const D13=[88,87,87.5,85.2,86.4,83.8,83.6,84.9,82.7,83.7,81];
function fig13(){const pl=P({W:320,H:220,x0:-0.6,x1:10.8,y0:78.6,y1:93,l:30,r:8,t:10,b:18});let s='';for(let x=0;x<=10;x++)s+=ln(pl.sx(x),pl.sy(80),pl.sx(x),pl.sy(92.6),GRID,1);for(let y=80;y<=92;y+=2)s+=ln(pl.sx(0),pl.sy(y),pl.sx(10.6),pl.sy(y),GRID,1)+tx(pl.sx(0)-5,pl.sy(y)+3,y,{a:'end',fs:9});
 s+=ln(pl.sx(0),pl.sy(78.8),pl.sx(0),pl.sy(92.8),INK,1.2)+ln(pl.sx(0),pl.sy(78.8),pl.sx(10.7),pl.sy(78.8),INK,1.2)+tx(pl.sx(0)-5,pl.sy(78.8)+3,'0',{a:'end',fs:9})+'<path d="M'+(pl.sx(0)-4)+' '+(pl.sy(79.6))+'l4 -3l-4 -3l4 -3" fill="none" stroke="'+INK+'"/>';for(let x=0;x<=10;x++)s+=tx(pl.sx(x),pl.sy(78.8)+12,x,{a:'middle',fs:9});
 s+=D13.map((y,i)=>'<circle cx="'+pl.sx(i)+'" cy="'+pl.sy(y)+'" r="3" fill="'+INK+'"/>').join('')+tx(pl.sx(0.2),pl.sy(92.2),'Körpermasse in kg',{fs:10})+tx(pl.sx(10.6),pl.sy(80.5),'Zeit in Wochen',{a:'end',fs:10});return box(320,220,s,'Körpermasse über zehn Wochen')}
T1.push({nr:13,title:'Diät',items:[{id:'A13',type:'input',gk:'AN 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Hannes machte eine zehnwöchige Diät und notierte dabei am Beginn jeder Woche und am Ende der Diät seine Körpermasse (in kg). Diese Werte sind im nachstehenden Diagramm dargestellt.'+fig13()+'<b>Aufgabenstellung:</b><br>Geben Sie die absolute Änderung (in kg) und die relative Änderung (in %) der Körpermasse von Hannes vom Beginn bis zum Ende der zehnwöchigen Diät an.',
 fields:[IN('absolute Änderung:','kg',80,'absolut'),IN('relative Änderung:','%',80,'relativ')],
 grade:a=>{const x=Math.abs(nP((a.v||[])[0])),y=Math.abs(nP((a.v||[])[1])),A=x>=6.75&&x<=7.25,B=y>=7.6&&y<=8.3;if(A&&B)return ok('Richtig: –7 kg und rund –8 %.');if(A&&y>=8.4&&y<=8.8)return half('Absolut stimmt. Relativ: durch den Anfangswert 88 teilen, nicht durch 81.');if(A&&Math.abs(y-0.08)<0.004)return half('Absolut stimmt. Die relative Änderung bitte in Prozent: rund –8.');if(A)return half('Absolut stimmt. Relativ: –7 : 88.');if(B)return half('Relativ stimmt. Absolut: 81 – 88.');return no('Noch nicht. Anfang 88 kg, Ende 81 kg.')},
 hints:['Ablesen: Woche 0 und Woche 10.','Relativ: Änderung durch Anfangswert.'],sol:'absolut: –7 kg, relativ: rund –8 %',
 expl:'Von 88 kg auf 81 kg sind es –7 kg. Bezogen auf den Anfangswert 88 kg ergibt das –7/88 ≈ –8 %. Die Werte dazwischen spielen keine Rolle.'}]});

/* 14 */
const f14=x=>-(x*x-1)*(x+3.9)/3.9*3,X14A=-3.6944,X14P=1.2276;
function fig14(p,sol){const pl=PI({W:300,H:260,x0:-5,x1:3.6,y0:-6.6,y1:4.6,l:8,r:10,t:8,b:8});let s=grid(pl,-5,3,-6,4)+ln(pl.sx(-5),pl.sy(0),pl.sx(3.5),pl.sy(0),INK,1.3)+ln(pl.sx(0),pl.sy(-6.5),pl.sx(0),pl.sy(4.5),INK,1.3)+tx(pl.sx(3.4),pl.sy(0)-5,'x',{it:1,a:'end'})+tx(pl.sx(0.12),pl.sy(4.2),'f(x)',{it:1})+tx(pl.sx(0)-4,pl.sy(0)+12,'0',{a:'end',fs:9})+
 '<path d="'+pl.path(f14,-4.05,1.6,240)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(-3.85),pl.sy(2.8),'f',{it:1})+'<circle cx="'+pl.sx(X14A)+'" cy="'+pl.sy(-2)+'" r="3.5" fill="'+INK+'"/>'+tx(pl.sx(X14A)+6,pl.sy(-2)+14,'A = (x₁ | f(x₁))',{fs:10});
 if(sol)s+='<circle cx="'+pl.sx(X14P)+'" cy="'+pl.sy(-2)+'" r="6" fill="'+OKC+'"/>'+tx(pl.sx(X14P)+8,pl.sy(-2)+4,'P',{it:1,c:OKC});if(p!=null)s+='<circle cx="'+pl.sx(p)+'" cy="'+pl.sy(f14(p))+'" r="6" fill="'+PEN+'"/>'+tx(pl.sx(p)+8,pl.sy(f14(p))+4,'P',{it:1,c:PEN});
 return {pl,svg:'<svg viewBox="0 0 300 260" style="max-width:300px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="Graph der Polynomfunktion f mit Punkt A">'+s+'</svg>'}}
T1.push({nr:14,title:'Änderungsraten einer Polynomfunktion',items:[{id:'A14',gk:'AN 1.3',
 q:'In der nachstehenden Abbildung sind der Graph der Polynomfunktion f und der Punkt A = (x<sub>1</sub> | f(x<sub>1</sub>)) des Graphen von f dargestellt.<br>Für eine Stelle x<sub>2</sub> in der obigen Abbildung mit x<sub>2</sub> &gt; x<sub>1</sub> gelten folgende Bedingungen:<br>• Der Differenzialquotient von f an der Stelle x<sub>2</sub> ist negativ.<br>• Der Differenzenquotient von f im Intervall [x<sub>1</sub>; x<sub>2</sub>] ist null.<br><br><b>Aufgabenstellung:</b><br>Kennzeichnen Sie in der nachstehenden Abbildung denjenigen Punkt P = (x<sub>2</sub> | f(x<sub>2</sub>)), bei dem beide oben genannten Bedingungen erfüllt sind. <span style="opacity:.7">(Punkt auf dem Graphen antippen.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig14(a.p);el.innerHTML=F.svg;if(lock)return;const svg=el.querySelector('svg');svg.style.cursor='crosshair';svg.onpointerdown=e=>{const q=svgPt(svg,e),x=F.pl.ix(q[0]);if(x<-4.05||x>1.6)return;let best=x,bd=1e9;for(let i=-40;i<=40;i++){const t=x+i*0.01;if(t<-4.05||t>1.6)continue;const d=Math.hypot(F.pl.sx(t)-q[0],F.pl.sy(f14(t))-q[1]);if(d<bd){bd=d;best=t}}a.p=Math.round(best*100)/100;ch();draw()}};draw()},
 grade:a=>{const p=a.p;if(p==null)return no('Tippen Sie auf den Graphen, um P zu setzen.');if(Math.abs(p-X14P)<0.12)return ok('Richtig: gleiche Höhe wie A, und f fällt dort.');if(Math.abs(f14(p)+2)<0.35&&p>X14A+0.5)return no('Die Höhe stimmt, aber dort steigt f. Der Differenzialquotient muss negativ sein.');if(p<=X14A+0.05)return no('x₂ muss rechts von x₁ liegen.');return no('Noch nicht. Differenzenquotient null heißt: f(x₂) = f(x₁). Suchen Sie die gleiche Höhe wie A, wo f fällt.')},
 hints:['Differenzenquotient null: f(x<sub>2</sub>) = f(x<sub>1</sub>), gleiche Höhe wie A.','Von den Punkten auf dieser Höhe nehmen Sie den, an dem f fällt.'],sol:'P liegt auf der Höhe von A rechts auf dem fallenden Ast (x<sub>2</sub> ≈ 1,2)',solFig(d){d.innerHTML=fig14(null,true).svg},
 expl:'Die Sekante von A nach P muss waagrecht sein, also hat P dieselbe Höhe wie A. Auf dieser Höhe liegt der Graph noch zweimal rechts von A: einmal auf dem steigenden Ast und einmal rechts vom Hochpunkt, wo f fällt. Nur dort ist f′(x₂) negativ.'}]});

/* 15 */
T1.push({nr:15,title:'Karpfen',items:[{id:'A15',type:'mc',gk:'AN 1.4*',
 q:'Die Anzahl der Karpfen in einem Teich soll auf 800 Karpfen beschränkt sein. Modellhaft wird angenommen, dass der Karpfenbestand in jedem Jahr um 7 % der Differenz zum maximalen Karpfenbestand von 800 Karpfen zunimmt.<br>Die Anzahl der Karpfen nach n Jahren wird mit F(n) bezeichnet. Es gilt: F(0) = 500.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie diejenige Differenzengleichung an, die die Entwicklung des Karpfenbestands zutreffend beschreibt.',
 opts:['F(n + 1) = F(n) + 0,07 · (800 – F(n))','F(n) = F(n + 1) + 0,07 · (800 – F(n + 1))','F(n + 1) = F(n) + 1,07 · (800 – F(n))','F(n + 1) = F(n) + 0,07 · (F(n) – 800)','F(n + 1) = 800 – 0,07 · F(n)','F(n) = 800 – 0,07 · F(n + 1)'],right:[0],
 hints:['Neuer Bestand = alter Bestand + Zunahme.','Zunahme: 7 % von dem, was bis 800 noch fehlt.'],sol:'F(n + 1) = F(n) + 0,07 · (800 – F(n))',
 expl:'Was bis 800 fehlt, ist 800 – F(n). Davon kommen 7 % jedes Jahr dazu. Mit F(n) – 800 wäre die Zunahme negativ, mit 1,07 würde der Bestand über 800 springen.'}]});

/* 16 */
T1.push({nr:16,title:'Bestimmtes Integral',items:[{id:'A16',type:'mc',gk:'AN 4.2*',
 q:'Die Funktion F ist eine Stammfunktion der Polynomfunktion f.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie denjenigen Ausdruck an, der in jedem Fall mit ∫<sub>2</sub><sup>5</sup> f(x) dx übereinstimmt.',
 opts:[fr('F(5) – F(2)','5 – 2'),fr('F(5) – F(2)','F(2)'),'F(5) – F(2)','F(5) + F(2)',fr('F(2) + F(5)',2),fr('F(5)','F(2)')],right:[2],
 hints:['Hauptsatz: obere Grenze minus untere Grenze.'],sol:'F(5) – F(2)',
 expl:'Nach dem Hauptsatz ist ∫₂⁵ f(x) dx = F(5) – F(2). Teilt man noch durch 5 – 2, erhält man den Mittelwert von f, nicht das Integral.'}]});

/* 17 */
const d17=x=>2*Math.exp(-x*x/8);
function fig17(){const pl=P({W:300,H:170,x0:-3.9,x1:3.9,y0:-0.4,y1:3.6,l:10,r:10,t:8,b:16});let s=grid(pl,-3,3,0,3)+pl.axes([-3,-2,-1,1,2,3],[1,2,3],'x','f′(x)',true)+'<path d="'+pl.path(d17,-3.85,3.85)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(-2.2),pl.sy(1.4),'f′',{it:1});return box(300,170,s,'Graph der Ableitungsfunktion f′')}
T1.push({nr:17,title:'Funktionseigenschaften',items:[{id:'A17',type:'mc',gk:'AN 3.3*',
 q:'In der nachstehenden Abbildung ist der Graph der 1. Ableitungsfunktion f′ einer Polynomfunktion f dargestellt.'+fig17()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf die Funktion f auf jeden Fall zutreffen.',
 opts:['Im Intervall [–3; 3] ist die Funktion f streng monoton steigend.','Der Graph von f ist im Intervall [–3; 3] symmetrisch zur senkrechten Achse.','Die Funktion f hat im Intervall [–3; 3] mindestens eine Wendestelle.','Im Intervall [–3; 3] sind alle Funktionswerte von f positiv.','Die Funktion f hat im Intervall [–3; 3] mindestens eine lokale Extremstelle.'],right:[0,2],
 hints:['f′ &gt; 0 bedeutet: f steigt.','Extremstelle von f′ ist Wendestelle von f.'],sol:'streng monoton steigend; mindestens eine Wendestelle',
 expl:'f′ ist überall im Intervall positiv: f steigt streng, hat also keine Extremstelle. f′ hat bei 0 ein Maximum, dort hat f eine Wendestelle. Eine symmetrische Ableitung macht f punktsymmetrisch (bis auf eine Konstante), nicht achsensymmetrisch. Über die Funktionswerte von f sagt f′ nichts.'}]});

/* 18 */
function fig18(){const pl=P({W:280,H:190,x0:-0.4,x1:7.6,y0:-1.5,y1:27,l:22,r:8,t:8,b:16});let s='';for(let x=0;x<=7;x++)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(25),GRID,1);for(let y=0;y<=25;y+=5)s+=ln(pl.sx(0),pl.sy(y),pl.sx(7),pl.sy(y),GRID,1);s+=pl.axes([1,2,3,4,5,6,7],[5,10,15,20,25],'t in Minuten','Z(t) in Litern pro Minute',true)+ln(pl.sx(0),pl.sy(25),pl.sx(6),pl.sy(15),INK,2.2)+'<circle cx="'+pl.sx(0)+'" cy="'+pl.sy(25)+'" r="3" fill="'+INK+'"/><circle cx="'+pl.sx(6)+'" cy="'+pl.sy(15)+'" r="3" fill="'+INK+'"/>'+tx(pl.sx(3),pl.sy(22),'Z',{it:1});return box(280,190,s,'Zuflussrate Z')}
T1.push({nr:18,title:'Wasserzufluss',items:[{id:'A18',type:'input',gk:'AN 4.3*',
 q:'Ein Behälter wird innerhalb von 6 Minuten mit Wasser befüllt.<br>Die Zuflussrate gibt an, wie viel Liter Wasser pro Minute in den Behälter zufließen. Dabei nimmt die Zuflussrate Z(t) in Abhängigkeit von der Zeit t linear ab.<br>In der nachstehenden Abbildung ist der Graph der Funktion Z dargestellt (t in Minuten, Z(t) in Litern pro Minute). Die gekennzeichneten Punkte haben ganzzahlige Koordinaten.'+fig18()+'<b>Aufgabenstellung:</b><br>Berechnen Sie, wie viele Liter Wasser in diesen 6 Minuten in den Behälter zufließen.',
 fields:[IN('','Liter',80,'Liter')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-120)<0.5)return ok('Richtig: Trapezfläche (25 + 15) : 2 · 6 = 120 L.');if(Math.abs(v-90)<0.5)return no('Das ist nur das Rechteck unter 15. Das Dreieck darüber kommt dazu.');if(Math.abs(v-150)<0.5)return no('Die Rate sinkt, 25 L/min gilt nur am Anfang.');if(Math.abs(v-10)<0.5)return no('Das ist die Abnahme der Rate. Gefragt ist die Fläche unter Z.');return no('Noch nicht. Die Wassermenge ist die Fläche unter Z.')},
 hints:['Wassermenge = Fläche unter dem Graphen der Zuflussrate.','Trapez: '+fr('25 + 15',2)+' · 6.'],sol:'(25 + 15) : 2 · 6 = 120 Liter',
 expl:'Die Fläche unter Z ist ein Trapez mit den Seiten 25 und 15 und der Breite 6. Im Mittel fließen 20 L pro Minute, in 6 Minuten also 120 L.'}]});

/* 19 */
const H19={3:2,4:10,5:15,6:17,7:20,8:16,9:12,10:8};
function fig19(){const X=k=>48+k*24,Y=v=>120-v*4;let s='';for(let v=0;v<=25;v+=5)s+=ln(X(-0.6),Y(v),X(10.5),Y(v),v?GRID:INK,1)+tx(X(-0.8),Y(v)+3,v,{a:'end',fs:9});for(let k=0;k<=10;k++)s+=tx(X(k),Y(0)+12,k,{a:'middle',fs:9});Object.keys(H19).forEach(k=>s+='<rect x="'+(X(+k)-5)+'" y="'+Y(H19[k])+'" width="10" height="'+(Y(0)-Y(H19[k]))+'" fill="'+INK+'"/>');
 s+=tx(X(5),Y(0)+25,'erreichte Punkte',{a:'middle',fs:9})+'<text x="12" y="'+Y(12.5)+'" font-size="9" transform="rotate(-90 12 '+Y(12.5)+')" text-anchor="middle" fill="'+INK+'">relative Häufigkeit in %</text>';
 const bx=x=>40+x*24,yb=170;s+=ln(bx(0),yb+22,bx(11),yb+22,INK,1)+ln(bx(3),yb,bx(5),yb,INK,1.4)+ln(bx(8),yb,bx(10),yb,INK,1.4)+ln(bx(3),yb-8,bx(3),yb+8,INK,1.4)+ln(bx(10),yb-8,bx(10),yb+8,INK,1.4)+'<rect x="'+bx(5)+'" y="'+(yb-12)+'" width="'+(bx(8)-bx(5))+'" height="24" fill="rgba(31,42,68,.2)" stroke="'+INK+'" stroke-width="1.4"/>'+ln(bx(7),yb-12,bx(7),yb+12,INK,2)+tx(bx(5),yb+34,'a',{it:1,a:'middle'})+tx(bx(8),yb+34,'b',{it:1,a:'middle'})+tx(bx(11),yb+48,'erreichte Punkte',{a:'end',fs:9});return box(330,226,s,'Säulendiagramm und Boxplot der Punkte')}
T1.push({nr:19,title:'Aufnahmetest',items:[{id:'A19',type:'input',gk:'WS 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Bei einem bestimmten Aufnahmetest konnten maximal 10 Punkte erreicht werden. Das nachstehende Säulendiagramm zeigt die relativen Häufigkeiten der erreichten Punkte in Prozent. Darunter sind die erreichten Punkte in einem Boxplot dargestellt.'+fig19()+'<b>Aufgabenstellung:</b><br>Bestimmen Sie a und b.',
 fields:[IN('<span class="b6">a =</span>','',60,'a'),IN('<span class="b6">b =</span>','',60,'b')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]),A=x===5,B=y===8;if(A&&B)return ok('Richtig: a = 5 (unteres Quartil), b = 8 (oberes Quartil).');if(A)return half('a stimmt. Oberes Quartil: bis 7 Punkte sind es 64 %, bis 8 Punkte 80 %.');if(B)return half('b stimmt. Unteres Quartil: bis 4 Punkte 12 %, bis 5 Punkte 27 %.');return no('Noch nicht. a und b sind die Quartile: wo werden 25 % und 75 % überschritten?')},
 hints:['a und b sind die Quartile.','Summieren Sie die Prozente von links: 2, 12, 27, …'],sol:'a = 5, b = 8',
 expl:'Bis 4 Punkte sind es 12 %, bis 5 Punkte 27 %: die 25-%-Marke liegt bei 5. Bis 7 Punkte sind es 64 %, bis 8 Punkte 80 %: die 75-%-Marke liegt bei 8.'}]});

/* 20 */
T1.push({nr:20,title:'Gehälter',items:[{id:'A20',type:'input',gk:'WS 1.4',
 q:'In einem kleinen Betrieb arbeiten sieben Personen. Nachstehend sind deren monatliche Gehälter angegeben: € 1.500, € 2.300, € 1.500, € 1.400, € 4.500, € 2.200, € 1.300.<br>Es wird eine weitere Person eingestellt, wodurch sich der Median der Gehälter nicht verändert.<br><br><b>Aufgabenstellung:</b><br>Geben Sie unter dieser Voraussetzung das höchstmögliche Gehalt dieser weiteren Person an.',
 fields:[IN('höchstmögliches Gehalt: €','',90,'Gehalt')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v===1500)return ok('Richtig: € 1.500.');if(v===2200)return no('Dann wäre der Median (1 500 + 2 200) : 2. Damit er 1 500 bleibt, muss auch der 5. Wert 1 500 sein.');if(v===4500)return no('Bei acht Werten ist der Median das Mittel aus dem 4. und 5. Wert. Beide müssen 1 500 sein.');return no('Noch nicht. Ordnen Sie: 1 300, 1 400, 1 500, 1 500, 2 200, … Median 1 500.')},
 hints:['Geordnet: 1 300, 1 400, 1 500, 1 500, 2 200, 2 300, 4 500. Median: 1 500.','Bei acht Werten: Mittel aus 4. und 5. Wert.'],sol:'€ 1.500',
 expl:'Der Median der sieben Gehälter ist 1 500. Mit acht Werten wird er zum Mittel aus dem 4. und 5. Wert. Damit das 1 500 bleibt, darf das neue Gehalt höchstens 1 500 sein.'}]});

/* 21 */
T1.push({nr:21,title:'Münzwurf',items:[{id:'A21',type:'input',gk:'WS 2.3',
 q:'Eine Münze zeigt nach einem Wurf entweder „Kopf“ oder „Zahl“. Die Wahrscheinlichkeit, dass die Münze „Kopf“ zeigt, ist bei jedem Wurf genauso hoch wie die Wahrscheinlichkeit, dass sie „Zahl“ zeigt. Die Ergebnisse der Würfe sind voneinander unabhängig.<br>Bei einem Zufallsversuch wird die Münze 4-mal geworfen.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit, dass bei diesem Zufallsversuch „Kopf“ häufiger als „Zahl“ auftritt.',
 fields:[IN('Wahrscheinlichkeit:','',90,'P',{text:1})],
 grade:a=>{const v=vF(String((a.v||[])[0]||'').replace('%','/100'));if(Math.abs(v-0.3125)<0.0006||Math.abs(v-31.25)<0.06)return ok('Richtig: '+fr(5,16)+' = 0,3125.');if(Math.abs(v-0.6875)<0.001)return no('Das ist „mindestens so oft Kopf wie Zahl“. Gleichstand (2 : 2) zählt nicht.');if(Math.abs(v-0.25)<0.001)return no('Das ist nur genau 3-mal Kopf. 4-mal Kopf gehört auch dazu.');if(Math.abs(v-0.5)<0.001)return no('Auch 2 : 2 ist möglich, deshalb nicht 50 %.');return no('Noch nicht. Häufiger Kopf: 3-mal oder 4-mal.')},
 hints:['Häufiger Kopf als Zahl: 3 oder 4 Köpfe.','P = 4 · '+fr(1,16)+' + '+fr(1,16)+'.'],sol:'P = '+fr(5,16)+' = 0,3125',
 expl:'Von den 16 gleich wahrscheinlichen Ausgängen haben 4 genau dreimal Kopf und 1 viermal Kopf. Das ergibt 5/16.'}]});

/* 22 */
T1.push({nr:22,title:'Wahrscheinlichkeiten einer Zufallsvariablen',items:[{id:'A22',type:'input',gk:'WS 3.1*',pm:'[0 / ½ / 1 P.]',
 q:'Eine bestimmte Zufallsvariable X kann nur den Wert –4, den Wert 0 oder den Wert 2 annehmen.<br>Für die Wahrscheinlichkeiten gilt:<br>P(X = –4) = 0,3<br>P(X = 0) = a<br>P(X = 2) = b<br>Dabei sind a und b positive reelle Zahlen.<br>Der Erwartungswert von X ist null, also E(X) = 0.<br><br><b>Aufgabenstellung:</b><br>Geben Sie a und b an.',
 fields:[IN('<span class="b6">a =</span>','',70,'a'),IN('<span class="b6">b =</span>','',70,'b')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]),A=Math.abs(x-0.1)<1e-6,B=Math.abs(y-0.6)<1e-6;if(A&&B)return ok('Richtig: a = 0,1, b = 0,6.');if(B)return half('b stimmt. a ergänzt auf 1: 1 – 0,3 – 0,6.');if(A)return half('a stimmt. b aus E(X) = –1,2 + 2b = 0.');return no('Noch nicht. Erst b aus E(X) = 0, dann a aus der Summe 1.')},
 hints:['E(X) = –4 · 0,3 + 0 · a + 2 · b = 0.','Summe aller Wahrscheinlichkeiten ist 1.'],sol:'a = 0,1, b = 0,6',
 expl:'Der Wert 0 trägt zum Erwartungswert nichts bei. Aus –1,2 + 2b = 0 folgt b = 0,6. Der Rest auf 1 ist a = 0,1.'}]});

/* 23 */
T1.push({nr:23,title:'Rauchverhalten',items:[{id:'A23',type:'open',gk:'WS 3.2',rows:3,ph:'z. B. Der Ausdruck gibt die Wahrscheinlichkeit an, dass …',
 q:'Laut einer Studie wollen 34 % aller Raucher/innen mit dem Rauchen aufhören.<br><br><b>Aufgabenstellung:</b><br>Interpretieren Sie den nachstehenden Ausdruck im gegebenen Sachzusammenhang.<div class="formula">'+binom(200,57)+' · 0,34<sup>57</sup> · 0,66<sup>143</sup></div>',
 rub:{min:8,need:3,crit:[{t:'Wahrscheinlichkeit',any:[/wahrscheinlich/i]},{t:'unter 200 (zufällig ausgewählten) Raucher/innen',any:[/200/]},{t:'genau 57 wollen aufhören',any:[/(genau\s*)?57[^.]{0,60}(aufhör|aufgeb|nicht\s*mehr\s*rauch)/i]}],
  flags:[{re:/mindestens\s*57|höchstens\s*57/i,msg:'Ein einzelner Binomialterm gehört zu genau 57, nicht zu mindestens oder höchstens.'},{re:/143[^.]{0,40}aufhör/i,msg:'0,66 gehört zu denen, die nicht aufhören wollen.'}]},
 hints:['Binomialkoeffizient mal p<sup>k</sup> mal (1 – p)<sup>n – k</sup>: P(X = k).','n = 200, k = 57, p = 0,34 (aufhören wollen).'],sol:'Der Ausdruck gibt die Wahrscheinlichkeit dafür an, dass unter 200 zufällig ausgewählten Raucherinnen und Rauchern genau 57 mit dem Rauchen aufhören wollen.',
 expl:'Das ist P(X = 57) für X ~ B(200; 0,34), wobei X zählt, wie viele aufhören wollen. Die übrigen 143 wollen es nicht (je 0,66).'}]});

/* 24 */
T1.push({nr:24,title:'Korkender Wein',items:[{id:'A24',entf:true,gk:'',
 q:'<b>Diese Aufgabe fällt weg.</b> Im Original ging es um ein Konfidenzintervall. Konfidenzintervalle kommen bei Ihrer Matura nicht mehr vor.',
 widget(el){el.innerHTML='<div class="key" style="margin-top:10px">Der Punkt wird automatisch gutgeschrieben, damit Gesamtpunkte und Notenschlüssel stimmen. Im Üben und im Mix 2027 taucht die Aufgabe nicht auf.</div>'},
 grade:()=>ok('Gutgeschrieben: kein Maturastoff mehr.'),
 sol:'Entfällt (Konfidenzintervall, kein Maturastoff mehr).',expl:'Konfidenzintervalle gehören nicht mehr zum Stoff der schriftlichen Matura.'}]});

window.T1_2021_05=T1;
})();
