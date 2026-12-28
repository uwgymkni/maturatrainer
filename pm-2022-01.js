/* Maturatrainer · Probematura Nebentermin 12. Jänner 2022, Teil 1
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

/* 1 */
T1.push({nr:1,title:'Zahlendarstellungen',items:[{id:'A1',type:'mc',gk:'AG 1.1*',
 q:'Für Zahlen gibt es verschiedene Darstellungsmöglichkeiten. So ist etwa '+fr(1,2)+' = 0,5 als endliche Dezimalzahl oder '+fr(1,6)+' = 0,1<span style="text-decoration:overline">6</span> als periodische Dezimalzahl darstellbar.<br>Unten stehend sind Aussagen zu Darstellungsmöglichkeiten verschiedener Zahlen gegeben.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Jede rationale Zahl lässt sich als endliche Dezimalzahl oder als periodische Dezimalzahl darstellen.','Jede reelle Zahl kann als Bruch zweier ganzer Zahlen dargestellt werden.','Jeder Bruch zweier ganzer Zahlen kann als endliche Dezimalzahl dargestellt werden.','Es gibt rationale Zahlen, die man nicht als Bruch zweier ganzer Zahlen darstellen kann.','Es gibt Quadratwurzeln natürlicher Zahlen, die nicht als Bruch zweier ganzer Zahlen dargestellt werden können.'],right:[0,4],
 hints:['Rational heißt: als Bruch ganzer Zahlen darstellbar.','√2 ist ein Beispiel für eine Zahl, die nicht rational ist.'],sol:'Rationale Zahlen sind endliche oder periodische Dezimalzahlen; manche Quadratwurzeln (z. B. √2) sind keine Brüche.',
 expl:'Jeder Bruch ergibt beim Dividieren eine endliche oder eine periodische Dezimalzahl. √2 ist irrational, also kein Bruch. 1/3 ist ein Bruch, aber keine endliche Dezimalzahl. Rationale Zahlen sind per Definition Brüche.'}]});

/* 2 */
T1.push({nr:2,title:'Bremsvorgang',items:[{id:'A2',type:'input',gk:'AG 2.2',
 q:'Ein PKW fährt mit einer Geschwindigkeit von 30 m/s und soll mit einer Bremsung zum Stillstand gebracht werden. Seine Geschwindigkeit nimmt dabei pro Sekunde um b m/s ab.<br>Mit t wird die Zeitdauer vom Beginn des Bremsvorgangs bis zum Stillstand des PKWs bezeichnet (t in s).<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Gleichung auf, die den Zusammenhang zwischen t und b beschreibt.',
 fields:[IN('','',200,'Gleichung',{text:1,ph:'mit t und b'})],
 grade:a=>{const p=String((a.v||[])[0]||'').replace(/([bt])(?=[bt(])/g,'$1*').split('=');if(p.length!==2)return no('Schreiben Sie eine Gleichung mit „=“.');const f=Ex('('+p[0]+')-('+p[1]+')',['t','b']);if(!f)return no('Die Gleichung kann ich nicht lesen. Verwenden Sie t und b.');const z=V=>Math.abs(f(V))<1e-9;
   if(z({t:5,b:6})&&z({t:10,b:3})&&z({t:2,b:15})&&!z({t:5,b:5})&&!z({t:2,b:3}))return ok('Richtig: 30 – b · t = 0, also b · t = 30.');return no('Noch nicht. Nach t Sekunden ist die Geschwindigkeit 30 – b · t, und die soll 0 sein.')},
 hints:['Nach t Sekunden: 30 – b · t.','Stillstand heißt Geschwindigkeit 0.'],sol:'30 – b · t = 0 (oder b · t = 30)',
 expl:'Die Geschwindigkeit nimmt jede Sekunde um b ab, nach t Sekunden also um b · t. Beim Stillstand ist nichts mehr übrig: 30 – bt = 0.'}]});

/* 3 */
T1.push({nr:3,title:'Parameter einer quadratischen Gleichung',items:[{id:'A3',type:'input',gk:'AG 2.3*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben ist die quadratische Gleichung x<sup>2</sup> + k · x + 4 · k = 0 mit dem Parameter k ∈ ℝ.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie die zwei unterschiedlichen Werte k<sub>1</sub> und k<sub>2</sub> von k, für die die gegebene Gleichung genau eine Lösung hat.',
 fields:[IN('<span class="b6">k<sub>1</sub> =</span>','',70,'k1'),IN('<span class="b6">k<sub>2</sub> =</span>','',70,'k2')],
 grade:a=>{const v=[nP((a.v||[])[0]),nP((a.v||[])[1])],A=v.includes(0),B=v.includes(16);if(A&&B)return ok('Richtig: k = 0 und k = 16.');if(A||B)return half((A?'k = 0':'k = 16')+' stimmt. Für k gibt es aber noch einen zweiten Wert. Haben Sie durch k dividiert?');return no('Noch nicht. Wovon hängt ab, ob es genau eine Lösung gibt? Von dem, was in der Formel unter der Wurzel steht.')},
 hints:['Genau eine Lösung: Diskriminante = 0.','k² – 4 · 4k = 0 ⇒ k(k – 16) = 0.'],sol:'k<sub>1</sub> = 0, k<sub>2</sub> = 16',
 expl:'Die Diskriminante ist k² – 16k. Sie ist null für k = 0 (dann x² = 0) und für k = 16 (dann (x + 8)² = 0).'}]});

/* 4 */
T1.push({nr:4,title:'Gleichungssystem',items:[{id:'A4',type:'input',gk:'AG 2.4*',
 q:'Von einem linearen Gleichungssystem mit zwei Gleichungen in den zwei Variablen x und y ist die Gleichung I gegeben.<div class="formula">I: 2 · x + y = 1</div>Die Lösungsmenge des Gleichungssystems soll leer sein.<br><br><b>Aufgabenstellung:</b><br>Geben Sie eine passende Gleichung II in x und y an.',
 fields:[IN('II:','',220,'Gleichung II',{text:1,ph:'mit x und y'})],
 grade:a=>{const L=PK.linEq(String((a.v||[])[0]||''),{},['x','y']);if(!L)return no('Die Gleichung kann ich nicht lesen. Eine lineare Gleichung in x und y, bitte.');const [ax,ay,c]=L;if(Math.abs(ax)<1e-9&&Math.abs(ay)<1e-9)return no('In der Gleichung muss x oder y vorkommen.');if(Math.abs(ax-2*ay)>1e-9)return no('Die Geraden schneiden sich, das System hat dann genau eine Lösung. Für eine leere Lösungsmenge: gleiche linke Seite (Vielfaches von 2x + y), andere rechte Seite.');if(PK.sameEq(L,PK.linEq('2x+y=1',{},['x','y'])))return no('Das ist dieselbe Gerade, das System hat unendlich viele Lösungen.');return ok('Richtig: parallele Gerade, keine gemeinsame Lösung.')},
 hints:['Leere Lösungsmenge: zwei parallele, verschiedene Geraden.','Gleiche linke Seite 2x + y, andere rechte Seite, z. B. 2x + y = 5.'],sol:'z. B. 2 · x + y = 5 (allgemein 2x + y = c mit c ≠ 1)',
 expl:'Zwei Gleichungen mit gleicher linker Seite und verschiedener rechter Seite widersprechen sich. Geometrisch sind es parallele Geraden ohne Schnittpunkt.'}]});

/* 5 */
const G5={U:16,ox:10,oy:10,nx:18,ny:9,A:[8,4],B:[12,6]};
function fig5(p,sol){const {U,ox,oy,nx,ny,A,B}=G5,X=x=>ox+x*U,Y=y=>oy+(ny-y)*U,W=ox*2+nx*U,H=oy*2+ny*U;let s='<svg viewBox="0 0 '+W+' '+H+'" style="max-width:'+W+'px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="Gitter mit Gerade g durch A und B">';
 for(let i=0;i<=nx;i++)s+='<line x1="'+X(i)+'" y1="'+Y(0)+'" x2="'+X(i)+'" y2="'+Y(ny)+'" stroke="'+GRID+'"/>';for(let j=0;j<=ny;j++)s+='<line x1="'+X(0)+'" y1="'+Y(j)+'" x2="'+X(nx)+'" y2="'+Y(j)+'" stroke="'+GRID+'"/>';
 s+='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(18)+'" y2="'+Y(9)+'" stroke="'+INK+'" stroke-width="1.8"/>'+[[A,'A'],[B,'B']].map(([q,l])=>'<circle cx="'+X(q[0])+'" cy="'+Y(q[1])+'" r="3.5" fill="'+INK+'"/>'+tx(X(q[0])-4,Y(q[1])-6,l,{it:1,a:'end'})).join('')+tx(X(1.2),Y(1.8),'g',{it:1});
 if(sol)s+='<circle cx="'+X(2)+'" cy="'+Y(1)+'" r="5" fill="'+OKC+'"/>'+tx(X(2)+6,Y(1)-6,'C',{it:1,c:OKC});if(p)s+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="5" fill="'+PEN+'"/>'+tx(X(p[0])+6,Y(p[1])-6,'C',{it:1,c:PEN});return s+'</svg>'}
T1.push({nr:5,title:'Punkt auf einer Geraden',items:[{id:'A5',gk:'AG 3.4*',
 q:'Die Gerade g verläuft durch die Punkte A und B und kann durch g: X = A + t · '+vec('AB')+' mit t ∈ ℝ beschrieben werden.<br>Für den Punkt C ∈ g gilt: t = –1,5.<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie in der nachstehenden Abbildung den Punkt C ein. <span style="opacity:.7">(Gitterpunkt antippen.)</span>',
 widget(el,a,ch,lock){const draw=()=>{el.innerHTML=fig5(a.p);if(lock)return;const svg=el.querySelector('svg');svg.style.cursor='crosshair';svg.onpointerdown=e=>{const q=svgPt(svg,e),x=Math.round((q[0]-G5.ox)/G5.U),y=Math.round(G5.ny-(q[1]-G5.oy)/G5.U);if(x<0||y<0||x>G5.nx||y>G5.ny)return;a.p=[x,y];ch();draw()}};draw()},
 grade:a=>{const p=a.p;if(!p)return no('Tippen Sie den Punkt C an.');if(p[0]===2&&p[1]===1)return ok('Richtig: C = A – 1,5 · '+vec('AB')+'.');if(p[0]===14&&p[1]===7)return no('t = +1,5 wäre in Richtung B. Negatives t heißt: von A weg in die Gegenrichtung.');if(p[0]===4&&p[1]===2)return no('Das ist t = –1. Es fehlt noch ein halber Schritt.');return no('Noch nicht. Von A aus 1,5-mal den Pfeil von A nach B rückwärts.')},
 hints:['Bestimmen Sie '+vec('AB')+' im Gitter: (4 | 2).','t = –1,5: von A aus 6 Kästchen nach links und 3 nach unten.'],sol:'C = (2 | 1) im Gitter, 1,5 · '+vec('AB')+' von A in Richtung weg von B',solFig(d){d.innerHTML=fig5(null,true)},
 expl:vec('AB')+' entspricht 4 Kästchen nach rechts und 2 nach oben. t = –1,5 heißt: von A aus 1,5-mal in die Gegenrichtung, also 6 nach links und 3 nach unten.'}]});

/* 6 */
function fig6(){let s='<path d="M20 150 H300" stroke="'+INK+'" stroke-width="1.4"/>';const x0=70,y0=150,l=44,h=30;let d='M'+x0+' '+y0;for(let i=0;i<4;i++){d+=' v'+(-h)+' h'+l}s+='<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="1.8"/>'+ln(x0,y0,x0+4*l,y0-4*h,INK,1.4)+'<path d="M'+(x0+28)+' '+y0+' A28 28 0 0 0 '+(x0+28*Math.cos(Math.atan(h/l)))+' '+(y0-28*Math.sin(Math.atan(h/l)))+'" fill="rgba(31,42,68,.18)" stroke="'+INK+'"/>'+tx(x0+34,y0-6,'φ',{it:1,fs:11})+tx(x0-4,y0-12,'h',{it:1,a:'end'})+tx(x0+l/2,y0-h-5,'l',{it:1,a:'middle'});return box(320,170,s,'Treppe mit Stufenhöhe h, Stufenlänge l und Steigungswinkel φ')}
T1.push({nr:6,title:'Treppe',items:[{id:'A6',type:'input',gk:'AG 4.1*',pm:'[0 / ½ / 1 P.]',
 q:'In der nachstehenden Abbildung ist eine Treppe mit der Stufenhöhe h (in cm), der Stufenlänge l (in cm) und dem Steigungswinkel φ dargestellt.'+fig6()+'Es sollen folgende Bedingungen erfüllt sein:<br>• 2 · h + l = 63<br>• Die Stufenlänge l liegt im Intervall [21 cm; 36,5 cm].<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie den kleinstmöglichen und den größtmöglichen Steigungswinkel φ (in °), bei dem die oben genannten Bedingungen erfüllt sind.',
 fields:[IN('kleinstmöglicher Steigungswinkel φ:','°',70,'kleinster Winkel'),IN('größtmöglicher Steigungswinkel φ:','°',70,'größter Winkel')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]),A=Math.abs(x-19.95)<0.1,B=Math.abs(y-45)<0.1;if(A&&B)return ok('Richtig: rund 19,95° und 45°.');if(A)return half('Der kleinste Winkel stimmt. Bei l = 21 ist h = 21: tan(φ) = 1.');if(B)return half('Der größte Winkel stimmt. Bei l = 36,5 ist h = 13,25: tan(φ) = 13,25/36,5.');return no('Noch nicht. tan(φ) = h/l mit h = (63 – l)/2 an den beiden Rändern.')},
 hints:['tan(φ) = '+fr('h','l')+', und h = '+fr('63 – l',2)+'.','Lange Stufe, flache Treppe: l = 36,5 gibt den kleinsten Winkel.'],sol:'kleinster: ≈ 19,95°, größter: 45°',
 expl:'Bei l = 36,5 ist h = 13,25, also φ = arctan(13,25/36,5) ≈ 19,95°. Bei l = 21 ist h = 21, also φ = 45°. Dazwischen ändert sich der Winkel monoton.'}]});

/* 7 */
const f7=x=>(x-4)*(x-4)+1;
function fig7(){const pl=P({W:240,H:230,x0:-0.4,x1:7.5,y0:-0.3,y1:8.5,l:22,r:8,t:8,b:16});let s=grid(pl,0,7,0,8)+pl.axes([1,2,3,4,5,6,7],[1,2,3,4,5,6,7,8],'x','f(x)',true)+'<path d="'+pl.path(f7,1.2,6.8)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+[[2,5],[3,2],[4,1],[5,2],[6,5]].map(q=>'<circle cx="'+pl.sx(q[0])+'" cy="'+pl.sy(q[1])+'" r="3" fill="'+INK+'"/>').join('')+tx(pl.sx(1.6),pl.sy(5.5),'f',{it:1});return box(240,230,s,'Parabel f mit Scheitel (4|1)')}
T1.push({nr:7,title:'Wertepaare',items:[{id:'A7',type:'lueck',gk:'FA 1.4*',pm:'[0 / ½ / 1 P.]',
 q:'Die nachstehende Abbildung zeigt den Graphen der quadratischen Funktion f. Die gekennzeichneten Punkte des Graphen haben ganzzahlige Koordinaten.'+fig7()+'<b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für {1} gilt f(x) ≤ 5; für x ∈ [3; 5] gilt {2}.',
 g1:['x ∈ [1; 5]','x ∈ [2; 6]','x ∈ [3; 7]'],g2:['f(x) ∈ [1; 2]','f(x) ∈ [0; 1]','f(x) ∈ [2; 5]'],ans:[1,0],
 hints:['f(x) = 5 bei x = 2 und x = 6.','Zwischen 3 und 5 liegt der Scheitel mit Wert 1.'],sol:'(1) x ∈ [2; 6], (2) f(x) ∈ [1; 2]',
 expl:'Die Parabel liegt zwischen x = 2 und x = 6 unter oder auf der Höhe 5. Auf [3; 5] liegen die Werte zwischen dem Scheitelwert 1 und f(3) = f(5) = 2.'}]});

/* 8 */
T1.push({nr:8,title:'Schnittpunkte einer Geraden mit der x-Achse',items:[{id:'A8',type:'input',gk:'FA 2.3*',pm:'[0 / ½ / 1 P.]',
 q:'Jede Gleichung der Form y = k · x + d mit k, d ∈ ℝ beschreibt eine Gerade in der Ebene.<br><br><b>Aufgabenstellung:</b><br>Geben Sie diejenigen Bedingungen an, die die Parameter k und d einer solchen Geraden auf jeden Fall erfüllen müssen, damit diese <u>keinen</u> Schnittpunkt mit der x-Achse hat.',
 fields:[IN('Bedingung für k:','',120,'Bedingung k',{text:1}),IN('Bedingung für d:','',120,'Bedingung d',{text:1})],
 grade:a=>{const s1=String((a.v||[])[0]||'').replace(/\s/g,''),s2=String((a.v||[])[1]||'').replace(/\s/g,''),A=/^k?=0$|^0=k$/.test(s1)||s1==='0',B=/^d?(≠|!=|<>)0$|^0(≠|!=)d$/.test(s2)||/ungleich0|nicht0|nichtnull/i.test(s2);if(A&&B)return ok('Richtig: k = 0 und d ≠ 0.');if(A)return half('k = 0 stimmt. Mit d = 0 wäre die Gerade die x-Achse selbst: d ≠ 0.');if(B)return half('d ≠ 0 stimmt. Die Gerade muss waagrecht sein: k = 0.');if(/^k?(≠|!=)0$/.test(s1))return no('Eine schräge Gerade schneidet die x-Achse immer. k = 0.');return no('Noch nicht. Welche Geraden haben keinen Punkt auf der x-Achse?')},
 hints:['Nur waagrechte Geraden können die x-Achse verfehlen.','Die x-Achse selbst (d = 0) hat unendlich viele gemeinsame Punkte.'],sol:'k = 0 und d ≠ 0',
 expl:'Jede Gerade mit k ≠ 0 trifft die x-Achse. Eine waagrechte Gerade y = d verfehlt sie nur, wenn sie nicht auf ihr liegt, also d ≠ 0.'}]});

/* 9 */
T1.push({nr:9,title:'Flächeninhalt von Rechtecken',items:[{id:'A9',type:'input',gk:'FA 3.4*',
 q:'Die Funktion f ordnet der Breite x (mit x &gt; 0) eines Rechtecks mit dem Flächeninhalt 26 cm<sup>2</sup> die Länge f(x) zu (x, f(x) in cm).<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Funktionsgleichung von f auf.',
 fields:[IN('<span class="b6">f(x) =</span>','',140,'Term',{text:1})],
 grade:a=>{const f=Ex((a.v||[])[0],['x']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie x.');const T=[{x:1},{x:2},{x:13}],ch=g=>sameF(f,g,T);if(ch(V=>26/V.x))return ok('Richtig: f(x) = 26/x.');if(ch(V=>26*V.x))return no('Länge mal Breite ist 26. Die Länge ist also 26 durch x.');if(ch(V=>26-V.x))return no('Fläche ist ein Produkt, keine Summe.');return no('Noch nicht. x · f(x) = 26.')},
 hints:['Fläche = Länge · Breite.','x · f(x) = 26.'],sol:'f(x) = '+fr(26,'x'),
 expl:'Bei fester Fläche sind Länge und Breite indirekt proportional: f(x) = 26/x.'}]});

/* 10 */
const f10=x=>(x*x-1)*(x*x-4)/2;
function fig10(){const pl=P({W:220,H:180,x0:-2.6,x1:2.6,y0:-1.8,y1:4.5,l:8,r:8,t:8,b:8});let s=ln(pl.sx(-2.5),pl.sy(0),pl.sx(2.5),pl.sy(0),INK,1.2)+ln(pl.sx(0),pl.sy(-1.7),pl.sx(0),pl.sy(4.4),INK,1.2)+'<path d="'+pl.path(f10,-2.27,2.27)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(0.15),pl.sy(4.1),'f(x)',{it:1,fs:10})+tx(pl.sx(2.45),pl.sy(0)-5,'x',{it:1,a:'end',fs:10})+tx(pl.sx(-0.1),pl.sy(0)+12,'O',{it:1,a:'end',fs:10})+tx(pl.sx(2),pl.sy(3.4),'f',{it:1,fs:10});return box(220,180,s,'W-förmiger Graph der Polynomfunktion f')}
T1.push({nr:10,title:'Grad einer Polynomfunktion',items:[{id:'A10',type:'open',gk:'FA 4.4',rows:2,ph:'Begründung …',
 q:'Nachstehend ist der Graph der Polynomfunktion f abgebildet. Außerhalb des dargestellten Bereichs hat f keine Null-, keine Extrem- und keine Wendestellen.'+fig10()+'<b>Aufgabenstellung:</b><br>Begründen Sie, warum der Grad von f mindestens 4 sein muss.',
 rub:{min:4,need:1,crit:[{t:'4 Nullstellen, 3 Extremstellen oder 2 Wendestellen',any:[/(4|vier)\s*nullstellen/i,/(3|drei)\s*(extremstellen|extrema|extrempunkte|lokale)/i,/(2|zwei)\s*wende/i]}],
  flags:[{re:/symmetr/i,msg:'Symmetrie allein sagt nichts über den Grad. Zählen Sie Null-, Extrem- oder Wendestellen.'}]},
 hints:['Eine Polynomfunktion vom Grad n hat höchstens n Nullstellen.','Zählen Sie die Nullstellen (oder die Extremstellen).'],sol:'f hat 4 Nullstellen (oder: 3 Extremstellen, oder: 2 Wendestellen); dafür braucht es mindestens Grad 4.',
 expl:'Ein Polynom vom Grad n hat höchstens n Nullstellen, n – 1 Extremstellen und n – 2 Wendestellen. Jede dieser Zählungen ergibt hier mindestens Grad 4.'}]});

/* 11 */
T1.push({nr:11,title:'Körperliche Leistungsfähigkeit',items:[{id:'A11',type:'input',gk:'FA 5.2',
 q:'Im Rahmen einer Studie wird jährlich die körperliche Leistungsfähigkeit bestimmter Personen untersucht. Das Ergebnis wird in Punkten angegeben. Modellhaft wird angenommen, dass diese Punktzahl mit zunehmendem Alter exponentiell abnimmt.<br>Lena ist eine dieser Personen. Von ihr sind folgende Daten bekannt:<table class="tbl"><tr><td>Alter in Jahren</td><td>55</td><td>60</td></tr><tr><td>Punktzahl</td><td>1 800</td><td>1 650</td></tr></table><b>Aufgabenstellung:</b><br>Ermitteln Sie unter Verwendung eines exponentiellen Modells, ab welchem Alter Lena voraussichtlich höchstens 1 200 Punkte erreichen wird.',
 fields:[IN('ab einem Alter von','Jahren',70,'Alter')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v>=78&&v<=79)return ok('Richtig: rund 78,3 Jahre.');if(Math.abs(v-23.3)<0.2)return no('23,3 Jahre ab dem Alter 55. Gefragt ist das Alter: 55 + 23,3.');if(Math.abs(v-75)<0.3)return no('Linear gerechnet (150 Punkte in 5 Jahren). Das Modell ist exponentiell.');return no('Noch nicht. Erst den Faktor a aus 1 800 · a⁵ = 1 650.')},
 hints:['Faktor pro Jahr: 1 800 · a<sup>5</sup> = 1 650.','Dann 1 800 · a<sup>t</sup> = 1 200 lösen und 55 dazuzählen.'],sol:'ab rund 78,3 Jahren (78 bzw. 79 zählt auch)',
 expl:'a = (1 650/1 800)^(1/5) ≈ 0,9827. Aus 1 800 · 0,9827^t = 1 200 folgt t ≈ 23,3 Jahre nach dem 55. Geburtstag, also ab etwa 78,3 Jahren.'}]});

/* 12 */
T1.push({nr:12,title:'Bevölkerungszahl',items:[{id:'A12',type:'mc',gk:'FA 5.6*',
 q:'Es wurde erhoben, wie sich die Bevölkerungszahl in verschiedenen Städten in den vergangenen fünf Jahren verändert hat.<br>Zwei der unten angeführten Situationen können als exponentielles Wachstum der jeweiligen Bevölkerungszahl beschrieben werden.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Situationen an, die jeweils mithilfe einer Exponentialfunktion angemessen beschrieben werden können.',
 opts:['Die Bevölkerungszahl nahm jedes Jahr um '+fr(1,10)+' der Bevölkerungszahl des jeweiligen Vorjahres zu.','Die Bevölkerungszahl hat im ersten Jahr um 10 000, im zweiten um 20 000, im dritten um 30 000, im vierten um 40 000 und im letzten Jahr um 50 000 zugenommen.','Die Bevölkerungszahl war jedes Jahr um 5 % größer als im jeweiligen Vorjahr.','Die Bevölkerungszahl war jedes Jahr um 20 000 größer als im jeweiligen Vorjahr.','Die Bevölkerungszahl war in den ersten zwei Jahren jedes Jahr um 5 % größer als im jeweiligen Vorjahr, dann jedes Jahr um 15 % größer als im jeweiligen Vorjahr.'],right:[0,2],
 hints:['Exponentiell: jedes Jahr derselbe Faktor.','Ein fester Anteil des Vorjahres ist ein fester Faktor.'],sol:'„um 1/10 des Vorjahres“ und „um 5 % größer“',
 expl:'Ein Zehntel des Vorjahres und 5 % mehr sind jeweils ein konstanter Faktor (1,1 bzw. 1,05). Feste Zuwächse in Personen sind linear, steigende feste Zuwächse quadratisch, wechselnde Prozentsätze passen zu keiner einzelnen Exponentialfunktion.'}]});

/* 13 */
const f13=x=>-x*x+3*x+2;
T1.push({nr:13,title:'Intervallgrenze',items:[{id:'A13',type:'input',gk:'AN 1.3*',
 q:'Gegeben ist die Funktion f mit der Funktionsgleichung f(x) = –x<sup>2</sup> + 3 · x + 2.<br>Im Intervall [0; b] (mit b &gt; 0) ist die mittlere Änderungsrate von f gleich null.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie die Intervallgrenze b.',
 fields:[IN('<span class="b6">b =</span>','',70,'b')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v===3)return ok('Richtig: f(3) = f(0) = 2, also b = 3.');if(v===1.5)return no('Bei 1,5 ist die Steigung null (momentan). Gesucht: gleiche Funktionswerte an den Rändern.');return no('Noch nicht. Mittlere Änderungsrate 0 heißt f(b) = f(0).')},
 hints:['Mittlere Änderungsrate null: f(b) = f(0).','–b² + 3b + 2 = 2.'],sol:'b = 3',
 expl:'f(0) = 2. Aus –b² + 3b + 2 = 2 folgt b(3 – b) = 0, wegen b &gt; 0 also b = 3. Die Parabel ist symmetrisch zu 1,5.'}]});

/* 14 */
T1.push({nr:14,title:'Traubensaft',items:[{id:'A14',type:'mc',gk:'AN 3.3*',
 q:'Ein bestimmter Behälter wird mit Traubensaft befüllt. Die Funktion f beschreibt den Füllstand des Traubensafts im Behälter in Abhängigkeit von der Zeit t. Dabei gilt:<br>• Der Füllvorgang erfolgt ohne Unterbrechung.<br>• Die Zunahme des Füllstands nimmt laufend (d. h. streng monoton) ab.<br>t … Zeit seit Beginn des Füllvorgangs in s<br>f(t) … Füllstand des Traubensafts im Behälter zur Zeit t in cm<br>t<sub>1</sub>, t<sub>2</sub> … zwei bestimmte Zeitpunkte während des Füllvorgangs mit t<sub>1</sub> &lt; t<sub>2</sub><br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Die 1. Ableitung von f hat an der Stelle t<sub>1</sub> einen positiven Wert.','Die 1. Ableitung von f hat an der Stelle t<sub>2</sub> einen negativen Wert.','Die 1. Ableitung von f hat an der Stelle t<sub>1</sub> den gleichen Wert wie die 1. Ableitung von f an der Stelle t<sub>2</sub>.','Die 2. Ableitung von f hat an der Stelle t<sub>1</sub> einen positiven Wert.','Die 2. Ableitung von f hat an der Stelle t<sub>2</sub> einen negativen Wert.'],right:[0,4],
 hints:['Der Füllstand steigt die ganze Zeit: f′ &gt; 0.','Die Zunahme wird kleiner: f′ fällt, also f″ &lt; 0.'],sol:'f′(t₁) &gt; 0 und f″(t₂) &lt; 0',
 expl:'Während des Füllens steigt der Füllstand, f′ ist positiv. Weil die Zunahme laufend kleiner wird, fällt f′, also ist f″ überall negativ. f′ kann deshalb an zwei Stellen nicht gleich sein.'}]});

/* 15 */
const v15=t=>10-(t-15)*(t-15)/22.5;
function fig15(){const pl=P({W:300,H:170,x0:-1,x1:33,y0:-0.8,y1:12,l:24,r:8,t:8,b:18});let s='';for(let x=5;x<=30;x+=5)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(11),GRID,1);[5,10].forEach(y=>s+=ln(pl.sx(0),pl.sy(y),pl.sx(32),pl.sy(y),GRID,1));s+=pl.axes([5,10,15,20,25,30],[5,10],'t in s','v(t) in m/s',true)+'<path d="'+pl.path(v15,0,30)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(6.5),pl.sy(8.2),'v',{it:1});return box(300,170,s,'Zeit-Geschwindigkeit-Funktion v')}
T1.push({nr:15,title:'Zeit-Geschwindigkeit-Funktion',items:[{id:'A15',type:'mc',gk:'AN 3.3*',
 q:'Für die Bewegung eines bestimmten Körpers gibt v(t) die Geschwindigkeit zum Zeitpunkt t an (t in s, v(t) in m/s). Der Graph von v ist im Zeitintervall [0; 30] in der nachstehenden Abbildung dargestellt.'+fig15()+'Unten stehend sind Aussagen über die Zeit-Weg-Funktion s und die Zeit-Beschleunigung-Funktion a für diese Bewegung angeführt (t in s, s(t) in m, a(t) in m/s<sup>2</sup>).<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Es gilt: s(10) &lt; 10.','Es gibt einen Zeitpunkt t<sub>0</sub> ∈ [0; 30] mit a(t<sub>0</sub>) = 0.','Zum Zeitpunkt t = 15 ist die Beschleunigung maximal.','Es gilt: s(30) – s(0) &gt; 300.','Für alle t<sub>1</sub>, t<sub>2</sub> ∈ [0; 30] mit t<sub>2</sub> &gt; t<sub>1</sub> gilt: s(t<sub>2</sub>) &gt; s(t<sub>1</sub>).'],right:[1,4],
 hints:['a = v′: Wo ist die Tangente an v waagrecht?','v ist positiv: Der Körper bewegt sich immer vorwärts.'],sol:'a(t₀) = 0 bei t₀ = 15; s ist streng monoton steigend',
 expl:'Beim Hochpunkt von v (t = 15) ist a = 0. Weil v auf (0; 30) positiv ist, wird der Weg immer größer. Die Fläche unter v ist kleiner als das Rechteck 30 · 10 = 300, und schon bis t = 10 ist der Weg deutlich größer als 10 m.'}]});

/* 16 */
T1.push({nr:16,title:'Monotonie- und Krümmungsverhalten',items:[{id:'A16',type:'mc',gk:'AN 3.3*',
 q:'Gegeben sind eine Polynomfunktion f und zwei Stellen x<sub>1</sub> und x<sub>2</sub> mit x<sub>1</sub> &lt; x<sub>2</sub>.<br>Für die 1. Ableitung f′ von f gilt: f′(x<sub>1</sub>) &lt; 0 und f′(x<sub>2</sub>) &gt; 0<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf jeden Fall zutreffen.',
 opts:['Im Intervall (x<sub>1</sub>; x<sub>2</sub>) gibt es mindestens eine Stelle x<sub>0</sub>, für die f′(x<sub>0</sub>) = 0 gilt.','Die Funktion f hat im Intervall (x<sub>1</sub>; x<sub>2</sub>) eine lokale Maximumstelle.','Die Funktion f hat im Intervall (x<sub>1</sub>; x<sub>2</sub>) eine Wendestelle.','Im Intervall (x<sub>1</sub>; x<sub>2</sub>) schneidet der Graph von f mindestens einmal die x-Achse.','Im Intervall (x<sub>1</sub>; x<sub>2</sub>) ändert sich das Monotonieverhalten von f.'],right:[0,4],
 hints:['f′ ist stetig und wechselt von negativ zu positiv.','Erst fallend, dann steigend.'],sol:'es gibt x₀ mit f′(x₀) = 0; Monotoniewechsel',
 expl:'f′ ist eine Polynomfunktion, also stetig. Von negativ nach positiv muss sie dazwischen null werden. Dort wechselt f von fallend zu steigend, das ist eine Minimum-, keine Maximumstelle. Eine Wendestelle oder eine Nullstelle von f ist nicht gesichert.'}]});

/* 17 */
T1.push({nr:17,title:'Bestimmtes Integral',items:[{id:'A17',type:'input',gk:'AN 4.2',
 q:'Die Polynomfunktion f: ℝ → ℝ hat eine bestimmte Stammfunktion F. Von dieser Stammfunktion F sind nachstehend einige Wertepaare gegeben.<table class="tbl"><tr><th>x</th><th>F(x)</th></tr><tr><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td></tr><tr><td>2</td><td>3</td></tr><tr><td>3</td><td>6</td></tr><tr><td>4</td><td>10</td></tr><tr><td>5</td><td>15</td></tr></table>Weiters ist die Funktion g: ℝ → ℝ mit g(x) = f(x) + 2 gegeben.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie ∫<sub>1</sub><sup>4</sup> g(x) dx.',
 fields:[IN('<span class="b6">∫<sub>1</sub><sup>4</sup> g(x) dx =</span>','',70,'Wert')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v===15)return ok('Richtig: (10 – 1) + 2 · 3 = 15.');if(v===9)return no('Das ist ∫ f. Die +2 über drei Einheiten bringen noch 6 dazu.');if(v===11)return no('Die +2 gilt über die ganze Breite 3: 2 · 3 = 6.');if(v===17)return no('Die Breite ist 4 – 1 = 3, nicht 4.');return no('Noch nicht. ∫ g = ∫ f + ∫ 2.')},
 hints:['∫<sub>1</sub><sup>4</sup> f(x) dx = F(4) – F(1).','∫<sub>1</sub><sup>4</sup> 2 dx = 2 · 3.'],sol:'(10 – 1) + 2 · 3 = 15',
 expl:'Die Stammfunktion von g ist F(x) + 2x. Also (F(4) + 8) – (F(1) + 2) = 18 – 3 = 15.'}]});

/* 18 */
const r18=t=>t<=2?Math.PI/2*Math.sin(Math.PI*t/2):-Math.PI*Math.sin(Math.PI*(t-2)/4);
function fig18(){const pl=P({W:300,H:200,x0:-0.3,x1:6.6,y0:-3.5,y1:3.4,l:20,r:8,t:8,b:8});let s=grid(pl,0,6,-3,3)+pl.axes([1,2,3,4,5,6],[-3,-2,-1,1,2,3],'t in h','r(t) in L/h',true)+'<path d="'+pl.path(r18,0,6,200)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(1.5),pl.sy(1.8),'r',{it:1});return box(300,200,s,'Änderungsrate r der Flüssigkeitsmenge')}
T1.push({nr:18,title:'Zufluss und Abfluss',items:[{id:'A18',type:'mc',gk:'AN 4.3*',
 q:'Die Flüssigkeitsmenge in einem bestimmten Gefäß ändert sich durch Zufluss und Abfluss.<br>Die reelle Funktion r ordnet jedem Zeitpunkt t ∈ [0; 6] die momentane Änderungsrate r(t) der Flüssigkeitsmenge in diesem Gefäß zu (t in h, r(t) in L/h).'+fig18()+'Dabei gilt: ∫<sub>0</sub><sup>2</sup> r(t) dt = 2 und ∫<sub>2</sub><sup>6</sup> r(t) dt = –8<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Es ist möglich, dass sich zum Zeitpunkt t = 0 genau 5 L Flüssigkeit im Gefäß befinden.','Zum Zeitpunkt t = 2 befinden sich genau 2 L Flüssigkeit im Gefäß.','Zum Zeitpunkt t = 2 ist die Flüssigkeitsmenge im Gefäß am größten.','Zum Zeitpunkt t = 4 befindet sich weniger Flüssigkeit im Gefäß als zum Zeitpunkt t = 6.','Zum Zeitpunkt t = 6 befindet sich um 6 L weniger Flüssigkeit im Gefäß als zum Zeitpunkt t = 0.'],right:[2,4],
 hints:['Bis t = 2 fließt mehr zu als ab, danach mehr ab als zu.','Gesamtänderung von 0 bis 6: 2 + (–8).'],sol:'bei t = 2 am meisten; bei t = 6 um 6 L weniger als bei t = 0',
 expl:'Bis 2 ist r positiv, danach negativ: Bei t = 2 ist am meisten im Gefäß. Insgesamt ändert sich die Menge um 2 – 8 = –6 L. Mit 5 L am Anfang wären es bei t = 6 nur –1 L, das ist unmöglich. Die 2 L bei t = 2 sind eine Zunahme, kein Bestand. Zwischen 4 und 6 fließt weiter etwas ab.'}]});

/* 19 */
const D19=[3,3,4,4,4,5,6,6,6,6,7,7,7,8,8,10];
function bp(v){const X=x=>14+x*20;let s=ln(X(0),40,X(10.5),40,INK,1)+[0,1,2,3,4,5,6,7,8,9,10].map(x=>ln(X(x),37,X(x),43,INK,1)+tx(X(x),54,x,{a:'middle',fs:8})).join('');const [mi,q1,me,q3,ma]=v;s+=ln(X(mi),20,X(q1),20,INK,1.4)+ln(X(q3),20,X(ma),20,INK,1.4)+'<rect x="'+X(q1)+'" y="10" width="'+(X(q3)-X(q1))+'" height="20" fill="rgba(31,42,68,.2)" stroke="'+INK+'" stroke-width="1.4"/>'+ln(X(me),10,X(me),30,INK,2)+ln(X(mi),14,X(mi),26,INK,1.4)+ln(X(ma),14,X(ma),26,INK,1.4);return sv(240,60,s)}
function fig19(){const X=k=>40+k*26,Y=n=>110-n*20;let s=ln(X(-0.5),Y(0),X(10.6),Y(0),INK,1.2)+ln(X(-0.5),Y(0),X(-0.5),Y(5.2),INK,1.2);for(let n=1;n<=5;n++)s+=ln(X(-0.5),Y(n),X(10.5),Y(n),GRID,1)+tx(X(-0.5)-4,Y(n)+3,n,{a:'end',fs:9});for(let k=0;k<=10;k++)s+=tx(X(k),Y(0)+12,k,{a:'middle',fs:9});const C={3:2,4:3,5:1,6:4,7:3,8:2,10:1};Object.keys(C).forEach(k=>s+='<rect x="'+(X(+k)-5)+'" y="'+Y(C[k])+'" width="10" height="'+(Y(0)-Y(C[k]))+'" fill="'+INK+'"/>');s+=tx(X(5),Y(0)+25,'Anzahl der korrekt übersetzten Vokabel',{a:'middle',fs:9})+'<text x="10" y="'+Y(2.5)+'" font-size="9" transform="rotate(-90 10 '+Y(2.5)+')" text-anchor="middle" fill="'+INK+'">Anzahl der Personen</text>';return box(330,150,s,'Säulendiagramm der Testergebnisse')}
T1.push({nr:19,title:'Vokabeltest',items:[{id:'A19',type:'mc',gk:'WS 1.1*',
 q:'Bei einem Test sollen 16 Schülerinnen und Schüler jeweils 10 Vokabel übersetzen. Das nachstehende Säulendiagramm stellt das Ergebnis dieses Tests dar.'+fig19()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie denjenigen Boxplot an, der die Daten aus dem Säulendiagramm passend wiedergibt.',
 opts:[bp([3,4,6,7,10]),bp([3,3,6,10,10]),bp([3,4,6,8,10]),bp([3,5,6,7,10]),bp([0,3,5,7,10]),bp([0,0,5,10,10])],right:[0],grid:true,
 hints:['Geordnete Liste: 3, 3, 4, 4, 4, 5, 6, 6, 6, 6, 7, 7, 7, 8, 8, 10.','Minimum 3, Maximum 10, Median zwischen 8. und 9. Wert.'],sol:'Box von 4 bis 7, Median 6, Antennen von 3 bis 10',
 expl:'Minimum 3, Maximum 10. Der Median liegt zwischen dem 8. und 9. Wert: 6. Das untere Quartil ist 4 (Mitte der unteren Hälfte), das obere 7.'}]});

/* 20 */
T1.push({nr:20,title:'Ergänzung von Werten',items:[{id:'A20',type:'input',gk:'WS 1.3*',
 q:'Eine Datenliste enthält folgende Werte:<div class="formula">17, 20, 22, 25, 27, 28, 30, 31</div><b>Aufgabenstellung:</b><br>Ergänzen Sie die Datenliste um zwei ganzzahlige Werte a und b so, dass der Median m = 26 und das arithmetische Mittel x̄ = 25 gleich bleiben.',
 fields:[IN('<span class="b6">a =</span>','',60,'a'),IN('<span class="b6">b =</span>','',60,'b')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]);if(isNaN(x)||isNaN(y))return no('Geben Sie zwei ganze Zahlen an.');if(x+y!==50)return no('Damit bleibt das Mittel nicht gleich. Welche Summe müssen a und b zusammen haben?');const lo=Math.min(x,y);if(lo<=23&&Number.isInteger(x)&&Number.isInteger(y))return ok('Richtig: Summe 50, und ein Wert liegt unter 25, der andere über 27. Der Median bleibt 26.');return no('Die Summe stimmt, aber der Median ändert sich. Ein Wert muss höchstens 25, der andere mindestens 27 sein, z. B. 16 und 34.')},
 hints:['Mittel 25 bei 10 Werten: Summe 250. Die alte Summe ist 200.','Median 26 = Mittel aus 25 und 27: ein neuer Wert links davon, einer rechts.'],sol:'z. B. a = 16, b = 34 (alle ganzzahligen Paare mit Summe 50, die mindestens 2 von 25 entfernt sind)',
 expl:'Die acht Werte haben die Summe 200. Mit zehn Werten und Mittel 25 braucht es 250, also a + b = 50. Damit der Median 26 bleibt, muss ein Wert links von 25 und einer rechts von 27 dazukommen.'}]});

/* 21 */
T1.push({nr:21,title:'Feuerwehreinsatz',items:[{id:'A21',type:'input',gk:'WS 2.2*',
 q:'Die Feuerwehren in Niederösterreich veröffentlichten im Jahr 2017 folgende Daten über die Anzahl der Einsätze:<table class="tbl"><tr><td>Gesamtzahl</td><td>65 270</td></tr><tr><td colspan="2">Davon werden besonders erwähnt:</td></tr><tr><td>Menschenrettung</td><td>2 395</td></tr><tr><td>Brandeinsatz</td><td>4 026</td></tr><tr><td>Brandsicherheitswache</td><td>12 708</td></tr><tr><td>Fehl- und Täuschungsalarm</td><td>5 283</td></tr></table><span style="font-size:12px;opacity:.7">Datenquelle: noen.at [23.09.2019].</span><br><b>Aufgabenstellung:</b><br>Geben Sie anhand der angeführten Daten die relative Häufigkeit h dafür an, dass es sich bei einem Feuerwehreinsatz um einen Brandeinsatz handelt.',
 fields:[IN('<span class="b6">h =</span>','',100,'h',{text:1})],
 grade:a=>{const v=vF(String((a.v||[])[0]||'').replace('%','/100'));if(Math.abs(v-0.06168)<0.0002)return ok('Richtig: 4 026 : 65 270 ≈ 0,0617.');if(Math.abs(v-6.168)<0.02)return ok('Richtig: rund 6,17 %.');if(Math.abs(v-4026/24412)<0.001)return no('Teilen Sie durch die Gesamtzahl aller Einsätze, nicht nur durch die erwähnten.');return no('Noch nicht. Brandeinsätze durch Gesamtzahl.')},
 hints:['Relative Häufigkeit = Anzahl : Gesamtzahl.','4 026 : 65 270.'],sol:'h = '+fr('4 026','65 270')+' ≈ 0,0617',
 expl:'Unter den 65 270 Einsätzen waren 4 026 Brandeinsätze, rund 6,2 %. Die anderen Kategorien sind nur einige besonders erwähnte, sie ergeben zusammen nicht die Gesamtzahl.'}]});

/* 22 */
T1.push({nr:22,title:'Sektoren eines Glücksrads',items:[{id:'A22',type:'open',gk:'WS 2.3',rows:2,ph:'Ereignis in Worten …',
 q:'Ein bestimmtes Glücksrad hat drei unterschiedlich große Sektoren. Einer dieser Sektoren ist grün markiert, einer ist rot markiert und einer ist gelb markiert.<br>Die Wahrscheinlichkeit, dass der Zeiger des Glücksrads nach einer Drehung auf den gelben Sektor zeigt, beträgt für jede Drehung des Glücksrads (unabhängig von den vorangegangenen Drehungen) konstant p.<br><br><b>Aufgabenstellung:</b><br>Beschreiben Sie ein mögliches Ereignis im gegebenen Sachzusammenhang, dessen Wahrscheinlichkeit durch (1 – p)<sup>3</sup> berechnet werden kann.',
 rub:{min:6,need:2,crit:[{t:'drei Drehungen',any:[/(3|drei)\s*(-?mal\w*|maligem|malige)?\s*(dreh|drehung)|(dreh\w*)[^.]{0,20}(3|drei)\s*mal|(3|drei)\s*drehungen/i]},{t:'keinmal (nie) gelb',any:[/(kein\w*|nie|nicht)[^.]{0,40}gelb|gelb[^.]{0,30}(nie|kein|nicht)|(rot|grün)[^.]{0,20}(oder|bzw)[^.]{0,20}(grün|rot)[^.]{0,40}(jedes|alle|immer)|immer\s*(rot|grün)/i]}],
  flags:[{re:/genau\s*(ein|1)\w*\s*mal\s*gelb|mindestens/i,msg:'(1 – p)³ heißt: dreimal hintereinander nicht gelb.'}]},
 hints:['1 – p: der Zeiger zeigt nicht auf Gelb.','Hoch 3: dreimal hintereinander.'],sol:'Bei 3-maligem Drehen zeigt der Zeiger kein einziges Mal auf den gelben Sektor.',
 expl:'1 – p ist die Wahrscheinlichkeit für „nicht gelb“ bei einer Drehung. Weil die Drehungen unabhängig sind, ergibt dreimal „nicht gelb“ (1 – p)³.'}]});

/* 23 */
T1.push({nr:23,title:'Gewinnspiel',items:[{id:'A23',type:'input',gk:'WS 3.1',
 q:'Auf dem Etikett einer Getränkeflasche ist ein Code für ein Gewinnspiel aufgedruckt.<br>• Die Wahrscheinlichkeit, mit diesem Code einen Gewinn von € 10 zu erzielen, beträgt 1 %.<br>• Die Wahrscheinlichkeit, mit diesem Code einen Gewinn von € 2 zu erzielen, beträgt 4 %.<br>Es gibt keine weiteren Gewinne.<br>Die Zufallsvariable X gibt den Gewinn (in €) für einen Code an.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie den Erwartungswert E(X).',
 fields:[IN('<span class="b6">E(X) =</span>','€',70,'E(X)')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-0.18)<0.001)return ok('Richtig: 0,01 · 10 + 0,04 · 2 = € 0,18.');if(Math.abs(v-18)<0.01)return no('Prozent als Zahl eingesetzt. 1 % = 0,01.');if(Math.abs(v-6)<0.01)return no('Die Wahrscheinlichkeiten fehlen als Gewichte.');return no('Noch nicht. Summe aus Gewinn mal Wahrscheinlichkeit.')},
 hints:['E(X) = Σ Wert · Wahrscheinlichkeit.','Der Fall „kein Gewinn“ trägt 0 bei.'],sol:'E(X) = 0,01 · 10 + 0,04 · 2 = € 0,18',
 expl:'Im Mittel bringt ein Code 18 Cent. Der Fall ohne Gewinn (95 %) zählt mit 0.'}]});

/* 24 */
T1.push({nr:24,title:'Approximation durch die Normalverteilung',items:[{id:'A24',type:'mc',gk:'WS 3.4*',
 q:'Gegeben ist eine binomialverteilte Zufallsvariable, die durch die normalverteilte Zufallsvariable X mit dem Erwartungswert μ und der Standardabweichung σ approximiert wird.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Ausdrücke an, deren Wert mindestens 66 % beträgt.',
 opts:['P(0 ≤ X ≤ μ)','P(μ ≤ X)','P(X ≤ μ – σ)','P(μ – σ ≤ X ≤ μ + σ)','P(μ – 2 · σ ≤ X)'],right:[3,4],
 hints:['σ-Regeln: μ ± σ enthält rund 68 %.','Links von μ – 2σ liegen nur rund 2,3 %.'],sol:'P(μ – σ ≤ X ≤ μ + σ) ≈ 0,68 und P(μ – 2σ ≤ X) ≈ 0,98',
 expl:'μ ± σ enthält rund 68 %. Rechts von μ – 2σ liegt alles bis auf rund 2,3 %. P(μ ≤ X) und P(0 ≤ X ≤ μ) sind höchstens 50 %, P(X ≤ μ – σ) rund 16 %. Hinweis: Die Approximation der Binomialverteilung gehört ab 2027 nicht mehr zum Katalog, die σ-Regeln schon.'}]});

window.T1_2022_01=T1;
})();
/* Maturatrainer · Probematura Nebentermin 12. Jänner 2022, Teil 2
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
const V27=s=>4+(s/128000-0.25)*(s/1000)*Math.exp(-s/4000),f28=t=>0.5*Math.sin(1.25*t);

/* ================= 25 Krankenstände ================= */
T2.push({nr:25,teil:2,title:'Krankenstände',intro:'Die durchschnittliche Dauer der Krankenstände von Angestellten in einem bestimmten Betrieb ist in den letzten Jahren gesunken.',items:[
{id:'25a1',label:'a1',type:'input',gk:'FA 2.2*',
 q:'<b>a)</b> In der nachstehenden Tabelle ist für das Jahr 2000 und für das Jahr 2015 jeweils die durchschnittliche Dauer der Krankenstände in Tagen angegeben.<table class="tbl"><tr><th>Jahr</th><th>durchschnittliche Dauer der Krankenstände in Tagen</th></tr><tr><td>2000</td><td>12,6</td></tr><tr><td>2015</td><td>9,9</td></tr></table>Mithilfe dieser Daten soll eine lineare Funktion K erstellt werden, die die durchschnittliche Dauer der Krankenstände in Abhängigkeit von der Zeit t ab dem Jahr 2000 beschreibt.<br>t … Zeit in Jahren mit t = 0 für das Jahr 2000<br>K(t) … durchschnittliche Dauer der Krankenstände zur Zeit t in Tagen<br><br><b>1)</b> Stellen Sie eine Gleichung der linearen Funktion K auf.',
 fields:[IN('<span class="b6">K(t) =</span>','',180,'Term',{text:1})],
 grade:a=>{const f=Ex((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie t.');const P0=[{t:0},{t:5},{t:15}],ch=g=>sameF(f,g,P0);if(ch(V=>12.6-0.18*V.t))return ok('Richtig: K(t) = –0,18 · t + 12,6.');if(ch(V=>12.6-2.7*V.t))return no('–2,7 ist die Änderung über 15 Jahre. Gefragt ist die Änderung pro Jahr.');if(ch(V=>9.9-0.18*V.t))return no('t = 0 ist das Jahr 2000, dort liest man den Startwert aus der Angabe ab.');if(ch(V=>12.6+0.18*V.t))return no('Die Dauer sinkt, die Steigung ist negativ.');return no('Noch nicht. Die Steigung ist die Änderung pro Jahr, der Startwert gehört zu t = 0.')},
 hints:['K(0) = 12,6 und K(15) = 9,9.','Steigung k = '+fr('9,9 – 12,6',15)+'.'],sol:'K(t) = –0,18 · t + 12,6',expl:'In 15 Jahren sinkt die Dauer um 2,7 Tage, pro Jahr also um 0,18 Tage. Der Startwert im Jahr 2000 ist 12,6.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Punkte, eine Gerade</h3>'+HANDBTNS,fig:handStep([['Punkte: (0 | 12,6) und (15 | 9,9)',''],['k = (9,9 – 12,6) : 15 = –0,18','Tage pro Jahr'],['d = 12,6','Wert bei t = 0'],['K(t) = –0,18 · t + 12,6','']])}]},
{id:'25a2',label:'a2',type:'open',gk:'FA 2.2*',rows:3,ph:'Ein ganzer Satz …',
 q:'Es wird folgende Berechnung durchgeführt:<div class="formula">'+fr('9,9 – 12,6','12,6')+' ≈ –0,214</div><b>2)</b> Interpretieren Sie das Ergebnis dieser Berechnung im gegebenen Sachzusammenhang.',
 rub:{min:8,need:3,crit:[{t:'Dauer der Krankenstände',any:[/krankenst|dauer/i]},{t:'um rund 21,4 % gesunken (abgenommen)',any:[/21[,.]4\s*(%|prozent)[^.]{0,50}(ab|gesunken|gering|weniger|kürzer|gefallen|verringert|reduziert)|(ab\w*|gesunken|gering\w*|weniger|kürzer|gefallen|verringert|reduziert|sinkt)[^.]{0,50}21[,.]4\s*(%|prozent)/i]},{t:'von 2000 bis 2015',any:[/2000[^.]{0,40}2015|2015[^.]{0,40}2000|15\s*jahr/i]}],
  flags:[{re:/pro\s*jahr|jährlich|jedes\s*jahr/i,msg:'Die 21,4 % sind die Abnahme über alle 15 Jahre zusammen, nicht pro Jahr.'},{re:/0[,.]214\s*tag/i,msg:'Das Ergebnis ist eine relative Änderung (Prozent), keine Anzahl von Tagen.'}]},
 hints:['Differenz durch Ausgangswert: das ist eine relative Änderung.','–0,214 entspricht –21,4 %.'],sol:'Die durchschnittliche Dauer der Krankenstände hat von 2000 bis 2015 um rund 21,4 % abgenommen.',expl:'Die Differenz wird durch den Wert von 2000 geteilt. Das ist die relative Änderung über den ganzen Zeitraum: ein Minus von rund 21,4 %.',
 walk:()=>[{t:'Deuten',html:'<h3>Relative Änderung lesen</h3>'+HANDBTNS,fig:handStep([['Zähler: Änderung in Tagen, –2,7',''],['Nenner: Wert von 2000','Bezugsgröße'],['–0,214 = –21,4 %','über 15 Jahre']])}]},
{id:'25b1',label:'b1',type:'open',gk:'WS 2.3*',rows:2,ph:'Ereignis in Worten …',
 q:'<b>b)</b> Aus langjähriger Erfahrung ist bekannt, dass im Winter der Angestellte A mit einer Wahrscheinlichkeit von 20 % und der Angestellte B mit einer Wahrscheinlichkeit von 30 % erkrankt.<br>Dabei wird modellhaft angenommen, dass alle Erkrankungen unabhängig voneinander erfolgen.<br><br><b>1)</b> Beschreiben Sie ein im gegebenen Sachzusammenhang mögliches Ereignis E, dessen Wahrscheinlichkeit mit dem nachstehenden Ausdruck berechnet wird.<div class="formula">P(E) = 1 – 0,8 · 0,7</div>',
 rub:{min:5,need:1,crit:[{t:'mindestens einer der beiden erkrankt',any:[/(mindestens|wenigstens)\s*(ein|1)\w*[^.]{0,40}(erkrank|krank)|(nicht\s*beide|nicht\s*(alle\s*)?zwei)[^.]{0,30}gesund|(a|b)\s*oder\s*(b|a)[^.]{0,30}(erkrank|krank)/i]}],
  flags:[{re:/genau\s*(ein|1)/i,msg:'1 – 0,8 · 0,7 ist das Gegenereignis zu „beide bleiben gesund“, also mindestens einer erkrankt, nicht genau einer.'},{re:/beide\s*(erkrank|krank)/i,msg:'Beide erkrankt hätte 0,2 · 0,3. Hier ist das Gegenereignis von „beide gesund“ gemeint.'}]},
 hints:['0,8 · 0,7: beide bleiben gesund.','1 minus: Gegenereignis.'],sol:'E … mindestens einer der beiden Angestellten erkrankt in einem Winter.',expl:'0,8 und 0,7 sind die Wahrscheinlichkeiten, gesund zu bleiben. Ihr Produkt gehört zu „beide gesund“. 1 minus das ist „mindestens einer erkrankt“.',
 walk:()=>[{t:'Deuten',html:'<h3>Gegenereignis erkennen</h3>'+HANDBTNS,fig:handStep([['0,8 = P(A bleibt gesund)','0,7 = P(B bleibt gesund)'],['0,8 · 0,7 = P(beide gesund)','unabhängig'],['1 – 0,8 · 0,7 = P(mindestens einer erkrankt)','= 0,44']])}]},
{id:'25b2',label:'b2',type:'input',gk:'WS 3.2*',
 q:'<b>2)</b> Berechnen Sie die Wahrscheinlichkeit, dass der Angestellte A in höchstens 1 von 5 Wintern erkrankt.',
 fields:[IN('Wahrscheinlichkeit:','',90,'P')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,0.73728,0.0006)||tol(v,73.728,0.06))return ok('Richtig: P(X ≤ 1) ≈ 0,737.');if(tol(v,0.4096,0.0006))return no('Das ist nur P(X = 1). „Höchstens 1“ schließt X = 0 ein.');if(tol(v,0.32768,0.0006))return no('Das ist nur P(X = 0). Dazu kommt noch P(X = 1).');if(tol(v,0.26272,0.0006))return no('Das ist P(X ≥ 2), das Gegenereignis.');return no('Noch nicht. X ist binomialverteilt. Welche Werte von X gehören zu „höchstens“?')},
 hints:['X … Anzahl der Winter mit Erkrankung, n = 5, p = 0,2.','P(X ≤ 1) = P(X = 0) + P(X = 1).'],sol:'P(X ≤ 1) = 0,8<sup>5</sup> + 5 · 0,8<sup>4</sup> · 0,2 ≈ 0,737',expl:'Kein Winter krank: 0,8⁵ ≈ 0,328. Genau ein Winter: 5 · 0,8⁴ · 0,2 ≈ 0,410. Zusammen rund 73,7 %.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Fälle addieren</h3>'+HANDBTNS,fig:handStep([['X ~ B(5; 0,2)',''],['P(X = 0) = 0,8<sup>5</sup> ≈ 0,328',''],['P(X = 1) = 5 · 0,8<sup>4</sup> · 0,2 ≈ 0,410',''],['P(X ≤ 1) ≈ 0,737','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['BinomialVerteilung(5, 0.2, 1, true)','0.74']],['true heißt: kumuliert, also P(X ≤ 1).'])}]}
]});

/* ================= 26 Hurrikans ================= */
const HUR=[[1,1],[2,10],[3,50],[4,250],[5,500]];
T2.push({nr:26,teil:2,title:'Hurrikans – tropische Wirbelstürme',intro:'Die <i>Saffir-Simpson-Hurrikan-Skala</i> teilt Hurrikans anhand ihrer Windgeschwindigkeit in fünf Kategorien – von Kategorie 1 (schwach) bis Kategorie 5 (verwüstend) – ein.',items:[
{id:'26a1',label:'a1',type:'open',gk:'FA 2.1*',rows:4,pm:'[0 / ½ / 1 P.]',ph:'Rechnung und Schluss …',
 q:'<b>a)</b> Den einzelnen Hurrikan-Kategorien dieser Skala sind unterschiedliche Schadenspotenziale zugeordnet, die den verursachten Schaden beschreiben:<table class="tbl"><tr><td>Hurrikan-Kategorie</td>'+HUR.map(r=>'<td>'+r[0]+'</td>').join('')+'</tr><tr><td>Schadenspotenzial</td>'+HUR.map(r=>'<td>'+r[1]+'</td>').join('')+'</tr></table><span style="font-size:12px;opacity:.7">Datenquelle: Pielke Jr. / Landsea (1998).</span><br><b>1)</b> Weisen Sie unter Verwendung der Werte aus der Tabelle nach, dass der Zusammenhang zwischen der Hurrikan-Kategorie und dem Schadenspotenzial <u>nicht</u> linear und auch <u>nicht</u> exponentiell ist.',
 rub:{min:10,need:2,crit:[{t:'nicht linear: Differenzen nicht konstant (z. B. +9, +40)',any:[/(differenz|zunahme|änderung|abstand|unterschied|absolut)[^.]{0,80}(nicht|keine?)[^.]{0,30}(konstant|gleich)|(9|40|200|250)[^.]{0,60}(9|40|200|250)[^.]{0,80}(nicht|keine?|ungleich|verschieden)/i,/\+\s*9[^.]{0,40}\+\s*40|9\s*(≠|!=|ungleich)\s*40/i]},{t:'nicht exponentiell: Quotienten nicht konstant (z. B. ·10, ·5)',any:[/(quotient|faktor|verhältnis|relativ|prozent)[^.]{0,80}(nicht|keine?)[^.]{0,30}(konstant|gleich)|(10|5|2)[^.]{0,40}(10|5|2)[^.]{0,80}(nicht|keine?|ungleich|verschieden)[^.]{0,30}(faktor|quotient|exponent)/i,/(·|\*|mal)\s*10[^.]{0,40}(·|\*|mal)\s*5|10\s*(≠|!=|ungleich)\s*5/i]}],
  flags:[{re:/schneller|stark\s*an/i,msg:'„Wächst stark“ reicht nicht. Zeigen Sie mit zwei Differenzen (linear) und zwei Quotienten (exponentiell), dass sie nicht gleich sind.'}]},
 hints:['Linear: gleiche Differenzen. Prüfen Sie 10 – 1 und 50 – 10.','Exponentiell: gleiche Quotienten. Prüfen Sie 10 : 1 und 50 : 10.'],sol:'Differenzen: 10 – 1 = 9, 50 – 10 = 40, nicht konstant, also nicht linear. Quotienten: 10 : 1 = 10, 50 : 10 = 5, nicht konstant, also nicht exponentiell.',expl:'Bei einem linearen Zusammenhang wächst der Wert pro Kategorie um denselben Betrag, bei einem exponentiellen um denselben Faktor. Schon die ersten drei Werte widerlegen beides. Ein halber Punkt gibt es, wenn nur einer der beiden Nachweise stimmt.',
 walk:()=>[{t:'Händisch',html:'<h3>Differenzen und Quotienten</h3>'+HANDBTNS,fig:handStep([['Differenzen: +9, +40, +200, +250','nicht konstant ⇒ nicht linear'],['Quotienten: ·10, ·5, ·5, ·2','nicht konstant ⇒ nicht exponentiell']])}]},
{id:'26b1',label:'b1',type:'input',gk:'WS 1.3*',
 q:'<b>b)</b> Im 45-jährigen Zeitraum von 1972 bis 2016 traten 110 <i>Große Hurrikans</i> auf (das sind Hurrikans, die auf der Saffir-Simpson-Hurrikan-Skala in eine der Kategorien 3, 4 und 5 fallen).<br>Für den Zeitraum von 1972 bis 2016 wird die Anzahl aller Hurrikans pro Jahr untersucht.<br>x̄ … arithmetisches Mittel der Anzahl aller Hurrikans pro Jahr<br>h … relativer Anteil der Großen Hurrikans an der Gesamtzahl aller Hurrikans von 1972 bis 2016<br><br><b>1)</b> Stellen Sie unter Verwendung von x̄ eine Formel zur Berechnung von h auf.',
 fields:[IN('<span class="b6">h =</span>','',200,'Formel',{text:1,ph:'mit x̄ (Eingabe: x)'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/x̄|x̄|xquer|x_?quer/gi,'x');const f=Ex(s,['x']);if(!f)return no('Die Formel kann ich nicht lesen. Schreiben Sie x̄ als x.');const P0=[{x:5},{x:6.2},{x:9}],ch=g=>sameF(f,g,P0);if(ch(V=>110/(45*V.x)))return ok('Richtig: h = 110 / (45 · x̄).');if(ch(V=>110/V.x))return no('x̄ ist der Mittelwert pro Jahr. Die Gesamtzahl über 45 Jahre ist 45 · x̄.');if(ch(V=>45*V.x/110))return no('Bruch umgedreht. Anteil = Große Hurrikans durch alle Hurrikans.');return no('Noch nicht. Gesamtzahl aller Hurrikans = 45 · x̄.')},
 hints:['Anteil = '+fr('Große Hurrikans','alle Hurrikans')+'.','Alle Hurrikans in 45 Jahren: 45 · x̄.'],sol:'h = '+fr(110,'45 · x̄'),expl:'Im Mittel gibt es x̄ Hurrikans pro Jahr, in 45 Jahren also 45 · x̄. Davon sind 110 Große Hurrikans.',
 walk:()=>[{t:'Händisch',html:'<h3>Anteil aufstellen</h3>'+HANDBTNS,fig:handStep([['Gesamtzahl: 45 · x̄','45 Jahre'],['Teil: 110',''],['h = 110 : (45 · x̄)','']])}]},
{id:'26b2',label:'b2',type:'input',gk:'WS 1.3*',
 q:'Die nachstehende Tabelle gibt einen Überblick über die Anzahl aller Hurrikans pro Jahr für den Zeitraum von 1972 bis 2016.<table class="tbl"><tr><th>Anzahl aller Hurrikans pro Jahr</th><th>Anzahl der Jahre</th></tr>'+[['0 bis 2',2],['3 bis 5',20],['6 bis 8',14],['9 bis 11',7],['12 bis 14',1],['15 bis 17',1]].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</table><span style="font-size:12px;opacity:.7">Datenquelle: Landsea et al. (2010).</span><br>Eine exakte Berechnung des arithmetischen Mittels x̄ der Anzahl aller Hurrikans pro Jahr ist anhand der in der obigen Tabelle zusammengefassten Daten nicht möglich. Mithilfe der Klassenmitten aus der linken Spalte kann jedoch ein Näherungswert für x̄ berechnet werden. Dabei wird z. B. für „9 bis 11“ als Klassenmitte der Wert 10 verwendet.<br><br><b>2)</b> Berechnen Sie diesen Näherungswert für x̄.',
 fields:[IN('Näherungswert für x̄:','',80,'x quer')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,6.2,0.01))return ok('Richtig: 279 : 45 = 6,2.');if(tol(v,46.5,0.1))return no('Durch die Anzahl der Jahre (45) teilen, nicht durch die Anzahl der Klassen.');if(tol(v,279,0.5))return no('Das ist die Summe. Noch durch 45 Jahre teilen.');return no('Noch nicht. Jede Klasse wird durch ihre Mitte vertreten und zählt so oft, wie sie vorkommt.')},
 hints:['Klassenmitten: 1, 4, 7, 10, 13, 16.','x̄ ≈ '+fr('1 · 2 + 4 · 20 + … + 16 · 1',45)+'.'],sol:'x̄ ≈ (1 · 2 + 4 · 20 + 7 · 14 + 10 · 7 + 13 · 1 + 16 · 1) : 45 = 6,2',expl:'Jede Klasse wird durch ihre Mitte vertreten und mit der Anzahl der Jahre gewichtet. Die Summe ist 279, durch 45 Jahre ergibt das 6,2 Hurrikans pro Jahr.',
 walk:()=>[{t:'Händisch',html:'<h3>Gewichtetes Mittel</h3>'+HANDBTNS,fig:handStep([['Mitten: 1, 4, 7, 10, 13, 16',''],['2 + 80 + 98 + 70 + 13 + 16 = 279','Mitte · Jahre'],['279 : 45 = 6,2','']])}]},
{id:'26c1',label:'c1',type:'input',gk:'FA 2.2*',
 q:'<b>c)</b> Windgeschwindigkeiten werden oft in Kilometern pro Stunde (km/h) oder Knoten (kn) angegeben.<br>Es gilt: 1 kn = 1,852 km/h<br>Zwischen der Windgeschwindigkeit v (in km/h) und der Windgeschwindigkeit v<sub>k</sub> (in kn) besteht ein direkt proportionaler Zusammenhang.<br><br><b>1)</b> Stellen Sie eine Gleichung auf, die diesen Zusammenhang beschreibt.',
 fields:[IN('Gleichung:','',220,'Gleichung',{text:1,ph:'mit v und vk'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/v\s*_?\s*\{?\s*k\s*\}?/gi,' K ').replace(/(\d)\s+(?=[a-zK])/g,'$1*');const L=PK.linEq(s,{},['v','k']);if(!L)return no('Die Gleichung kann ich nicht lesen. Schreiben Sie v und vk.');if(PK.sameEq(L,PK.linEq('v=1.852k',{},['v','k'])))return ok('Richtig: v = 1,852 · v<sub>k</sub>.');if(PK.sameEq(L,PK.linEq('k=1.852v',{},['v','k'])))return no('Umgekehrt: 1 Knoten sind 1,852 km/h, also ist der km/h-Wert größer.');return no('Noch nicht. Eine Geschwindigkeit in Knoten mal 1,852 ergibt km/h.')},
 hints:['Direkt proportional: v = c · v<sub>k</sub>.','1 kn entspricht 1,852 km/h, also c = 1,852.'],sol:'v = 1,852 · v<sub>k</sub> (oder v<sub>k</sub> ≈ 0,54 · v)',expl:'Jeder Knoten entspricht 1,852 km/h. Der Wert in km/h ist also 1,852-mal so groß wie der Wert in Knoten.',
 walk:()=>[{t:'Händisch',html:'<h3>Umrechnungsfaktor</h3>'+HANDBTNS,fig:handStep([['1 kn ↔ 1,852 km/h',''],['v<sub>k</sub> kn ↔ 1,852 · v<sub>k</sub> km/h',''],['v = 1,852 · v<sub>k</sub>','']])}]}
]});

/* ================= 27 Auslastung von Flügen ================= */
T2.push({nr:27,teil:2,title:'Auslastung von Flügen',intro:'Für Fluggesellschaften ist eine hohe Auslastung ihrer Flüge wichtig.',items:[
{id:'27a1',label:'a1',type:'input',gk:'WS 3.2*',
 q:'<b>a)</b> Häufig werden bei Flügen nicht alle verkauften Tickets in Anspruch genommen. Daher werden üblicherweise mehr Tickets verkauft, als Plätze zur Verfügung stehen.<br>Die Wahrscheinlichkeit, dass eine Person (unabhängig von den anderen Personen) ihr Ticket in Anspruch nimmt, beträgt 90 %.<br>Für einen bestimmten Flug werden 6 % mehr Tickets verkauft, als Plätze zur Verfügung stehen.<br>Es stehen m Plätze zur Verfügung.<br>Es werden n Tickets verkauft.<br>Bei n verkauften Tickets beträgt der Erwartungswert für die in Anspruch genommenen Tickets 477.<br><br><b>1)</b> Berechnen Sie n und m.',
 fields:[IN('<span class="b6">n =</span>','',80,'n'),IN('<span class="b6">m =</span>','',80,'m')],
 grade:a=>{const n=numP((a.v||[])[0]),m=numP((a.v||[])[1]);if(n===530&&m===500)return ok('Richtig: n = 530, m = 500.');if(n===530)return no('n stimmt. 530 Tickets sind 6 % mehr als m Plätze: m = 530 : 1,06.');if(Math.abs(n-477)<1)return no('477 ist der Erwartungswert n · 0,9. Also n = 477 : 0,9.');if(m===530&&n===500)return no('Vertauscht: n sind die Tickets (mehr), m die Plätze (weniger).');return no('Noch nicht. Aus dem Erwartungswert folgt zuerst n. Dann: Um 6 % mehr als m, was heißt das als Faktor?')},
 hints:['E(X) = n · p: 477 = n · 0,9.','6 % mehr Tickets als Plätze: n = 1,06 · m.'],sol:'n = 477 : 0,9 = 530, m = 530 : 1,06 = 500',expl:'Der Erwartungswert ist n · 0,9 = 477, also n = 530. Weil 6 % mehr Tickets verkauft werden als Plätze da sind, gilt m = 530 : 1,06 = 500.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Schritte</h3>'+HANDBTNS,fig:handStep([['n · 0,9 = 477','Erwartungswert'],['n = 530',''],['1,06 · m = 530','6 % mehr Tickets'],['m = 500','']])}]},
{id:'27a2',label:'a2',type:'input',gk:'WS 3.2*',
 q:'Folgendes Ereignis E wird betrachtet:<br>E … „für mindestens 1 Person, die ihr Ticket in Anspruch nehmen möchte, steht kein Platz zur Verfügung“<br><br><b>2)</b> Berechnen Sie die Wahrscheinlichkeit P(E).',
 fields:[IN('<span class="b6">P(E) ≈</span>','',100,'P(E)')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,0.000125,0.000008)||tol(v,0.0125,0.0008))return ok('Richtig: P(X ≥ 501) ≈ 0,000125.');if(tol(v,0.00025,0.00004))return no('Das ist P(X ≥ 500). Kein Platz für jemanden heißt: mehr als 500, also X ≥ 501.');return no('Noch nicht. X ist binomialverteilt. Ab welchem Wert von X sind es zu wenig Plätze?')},
 hints:['X … Anzahl der Personen, die ihr Ticket nutzen: X ~ B(530; 0,9).','Zu wenig Plätze heißt X &gt; 500, also X ≥ 501.'],sol:'P(X ≥ 501) ≈ 0,000125 (rund 0,0125 %)',expl:'Bei 500 Plätzen fehlt erst dann ein Platz, wenn mindestens 501 Personen kommen. Das ist bei B(530; 0,9) sehr unwahrscheinlich, weil im Mittel nur 477 kommen.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['1 - BinomialVerteilung(530, 0.9, 500, true)','0.000125']],['1 – P(X ≤ 500) = P(X ≥ 501)'])}]},
{id:'27b1',label:'b1',type:'input',gk:'AN 3.3*',
 q:'<b>b)</b> Für einen bestimmten Flug eines voll besetzten Flugzeugs kann der Zusammenhang zwischen der Flugdistanz s und dem Treibstoffverbrauch V(s) näherungsweise durch die Funktion V: [2 000; 10 000] → ℝ<sup>+</sup> beschrieben werden.<div class="formula">V(s) = 4 + ('+fr('s','128 000')+' – '+fr(1,4)+') · '+fr('s','1 000')+' · e<sup>–s/4 000</sup> &nbsp; mit 2 000 ≤ s ≤ 10 000</div>s … Flugdistanz in km<br>V(s) … Treibstoffverbrauch bei der Flugdistanz s in Litern pro Fluggast pro 100 km<br><br><b>1)</b> Ermitteln Sie die Flugdistanz d (in km), bei der der Treibstoffverbrauch am geringsten ist.',
 fields:[IN('<span class="b6">d ≈</span>','km',100,'d')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,3507.6,3))return ok('Richtig: d ≈ 3 508 km.');if(tol(v,3.6751,0.01))return no('Das ist der kleinste Verbrauch V(d). Gesucht ist die Distanz d.');if(tol(v,2000,1)||tol(v,10000,1))return no('Am Rand ist V nicht minimal. Lösen Sie V′(s) = 0.');return no('Noch nicht. V′(s) = 0 im Intervall [2 000; 10 000] lösen.')},
 hints:['Minimum: V′(s) = 0.','Mit Technologie lösen und prüfen, dass es ein Minimum ist.'],sol:'d ≈ 3 507,6 km',expl:'V′ hat im Intervall genau eine Nullstelle bei rund 3 508 km. Dort wechselt V von fallend zu steigend, das ist das Minimum.',
 walk:()=>[{t:'Grafik',html:'<h3>Tiefpunkt suchen</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:1800,x1:10300,y0:3.4,y1:4.25});const go=()=>anim(1600,k=>{const e=2000+8000*Math.min(1,k*1.15);let s=pl.axes([2000,4000,6000,8000,10000],[3.5,3.75,4],'s in km','V(s)')+'<path d="'+pl.path(V27,2000,e,200)+'" fill="none" stroke="'+WH+'" stroke-width="3"/>';if(k>.85)s+='<circle cx="'+pl.sx(3507.6)+'" cy="'+pl.sy(3.675)+'" r="7" fill="'+AM+'"/>'+T(pl.sx(3507.6),pl.sy(3.675)+28,'d ≈ 3 508 km',AM,{a:'middle',w:700});el.innerHTML=SV('Graph von V mit Tiefpunkt',s)});go();return go}},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['V(s):=4 + (s/128000 - 1/4)*s/1000*exp(-s/4000)','→'],['NLöse(V\'(s) = 0, s = 3000)','{s = 3507.58}']],['Startwert 3000 im Definitionsbereich.'])}]},
{id:'27b2',label:'b2',type:'input',gk:'AN 1.3*',
 q:'<b>2)</b> Berechnen Sie die Menge an Treibstoff (in L), die dieses Flugzeug für die Flugdistanz d benötigt, wenn es mit 271 Fluggästen voll besetzt ist.',
 fields:[IN('Treibstoff:','L',110,'Liter')],
 grade:a=>{const v=numP(String((a.v||[])[0]||'').replace(/\s/g,''));if(tol(v,34934,40))return ok('Richtig: rund 34 934 L.');if(tol(v,996,3))return no('Das ist der Verbrauch pro 100 km für alle Gäste. Die Strecke ist 3 508 km, also 35,08 Hunderter.');if(tol(v,128.9,0.5))return no('Das ist der Verbrauch eines einzelnen Gastes. Mal 271.');if(tol(v,3493417,4000))return no('V gilt pro 100 km. Die Distanz geht also durch 100 ein.');return no('Noch nicht. V(d) · 271 · d/100.')},
 hints:['V(d) ist der Verbrauch pro Gast und pro 100 km.','Gesamt: V(d) · 271 · '+fr('d',100)+'.'],sol:'V(d) · 271 · 35,076 ≈ 34 934 L',expl:'Ein Gast braucht V(d) ≈ 3,675 L pro 100 km. Für 3 508 km sind das gut 35 Hunderter, und das 271-mal.',
 walk:()=>[{t:'Händisch',html:'<h3>Einheiten zusammenbauen</h3>'+HANDBTNS,fig:handStep([['V(d) ≈ 3,675','L pro Gast pro 100 km'],['d : 100 ≈ 35,08','Hunderter'],['3,675 · 271 · 35,08 ≈ 34 934 L','']])}]}
]});

/* ================= 28 Atemstromstärke ================= */
T2.push({nr:28,teil:2,title:'Atemstromstärke',intro:'Unter <i>Atemstromstärke</i> versteht man die pro Zeiteinheit ein- bzw. ausgeatmete Luftmenge. Sie wird modellhaft durch die Funktion f in Abhängigkeit von der Zeit t beschrieben (t in s, f(t) in L/s).<br>Für die Atemstromstärke von Mathias gilt modellhaft:<div class="formula">f(t) = 0,5 · sin(1,25 · t)</div>Ein Atemzyklus besteht aus einer vollständigen Einatmungsphase und einer vollständigen Ausatmungsphase. Die Beobachtung beginnt bei t = 0.',items:[
{id:'28a1',label:'a1',type:'input',gk:'AN 3.3*',
 q:'<b>a)</b> In der Ausatmungsphase des betrachteten Atemzyklus von Mathias hat die Funktion f an der Stelle t<sub>1</sub> eine Extremstelle.<br><br><b>1)</b> Ermitteln Sie t<sub>1</sub> (in s).',
 fields:[IN('<span class="b6">t<sub>1</sub> =</span>','s',80,'t1',{text:1})],
 grade:a=>{const v=vF(String((a.v||[])[0]||'').replace(/π|pi/gi,'*3.14159265').replace(/^\*/,''));if(tol(v,3.77,0.01))return ok('Richtig: t₁ = 6π/5 ≈ 3,77 s.');if(tol(v,1.257,0.01))return no('Das ist das Maximum in der Einatmungsphase. In der Ausatmungsphase ist f negativ.');if(tol(v,2.513,0.01))return no('Das ist die Nullstelle zwischen den Phasen.');return no('Noch nicht. sin(1,25t) = –1 heißt 1,25t = 3π/2.')},
 hints:['Ausatmen: f(t) &lt; 0, Extremstelle ist ein Tiefpunkt.','1,25 · t = '+fr('3π',2)+'.'],sol:'t<sub>1</sub> = '+fr('6π',5)+' ≈ 3,77 s',expl:'Die Ausatmungsphase liegt zwischen 2π/5 · 2 und 4π/2,5. Dort ist der Sinus bei 3π/2 am kleinsten: 1,25t = 3π/2 ⇒ t ≈ 3,77 s.',
 walk:()=>[{t:'Grafik',html:'<h3>Ein Atemzyklus</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:-0.2,x1:5.4,y0:-0.62,y1:0.62});const go=()=>anim(1600,k=>{const e=5.0265*Math.min(1,k*1.15);let s=pl.axes([1,2,3,4,5],[-0.5,0.5],'t in s','f(t) in L/s')+'<path d="'+pl.path(f28,0,e,200)+'" fill="none" stroke="'+WH+'" stroke-width="3"/>';if(k>.85)s+='<circle cx="'+pl.sx(3.77)+'" cy="'+pl.sy(-0.5)+'" r="7" fill="'+AM+'"/>'+T(pl.sx(3.77),pl.sy(-0.5)+26,'t₁ ≈ 3,77',AM,{a:'middle',w:700})+T(pl.sx(1.26),pl.sy(0.2),'Einatmen',CY,{a:'middle'})+T(pl.sx(3.77),pl.sy(-0.2),'Ausatmen',CY,{a:'middle'});el.innerHTML=SV('Graph von f über einen Atemzyklus',s)});go();return go}},
  {t:'Händisch',html:'<h3>Sinus am Tiefpunkt</h3>'+HANDBTNS,fig:handStep([['sin(1,25t) = –1',''],['1,25t = 3π/2',''],['t = 6π/5 ≈ 3,77 s','']])}]},
{id:'28a2',label:'a2',type:'input',gk:'AN 4.3*',
 q:'Im betrachteten Atemzyklus gibt t<sub>2</sub> mit t<sub>2</sub> &gt; 0 denjenigen Zeitpunkt an, zu dem das Luftvolumen in der Lunge von Mathias erstmals nach Beginn des Atemzyklus minimal ist.<br><br><b>2)</b> Ermitteln Sie t<sub>2</sub> (in s).',
 fields:[IN('<span class="b6">t<sub>2</sub> =</span>','s',80,'t2',{text:1})],
 grade:a=>{const v=vF(String((a.v||[])[0]||'').replace(/π|pi/gi,'*3.14159265').replace(/^\*/,''));if(tol(v,5.027,0.012))return ok('Richtig: t₂ = 8π/5 ≈ 5,03 s, am Ende der Ausatmungsphase.');if(tol(v,3.77,0.01))return no('Bei 3,77 s strömt die Luft am schnellsten aus, aber es strömt danach noch Luft hinaus.');if(tol(v,2.513,0.01))return no('Bei 2,51 s ist die Lunge am vollsten (Ende des Einatmens).');return no('Noch nicht. Das Volumen sinkt, solange f &lt; 0. Wann endet das Ausatmen?')},
 hints:['f ist die Änderungsrate des Volumens.','Das Volumen ist minimal, wenn das Ausatmen endet: zweite positive Nullstelle von f.'],sol:'t<sub>2</sub> = '+fr('8π',5)+' ≈ 5,03 s',expl:'Solange f negativ ist, nimmt das Volumen ab. Am Ende der Ausatmungsphase, bei 1,25t = 2π, ist am wenigsten Luft in der Lunge.',
 walk:()=>[{t:'Händisch',html:'<h3>Änderungsrate deuten</h3>'+HANDBTNS,fig:handStep([['f &lt; 0: Volumen nimmt ab','Ausatmen'],['Ende des Ausatmens: 1,25t = 2π',''],['t = 8π/5 ≈ 5,03 s','']])}]},
{id:'28b1',label:'b1',type:'open',gk:'AN 4.3*',rows:3,ph:'Ein ganzer Satz …',
 q:'<b>b)</b> Zu Beginn einer Einatmungsphase befinden sich 3,5 Liter Luft in der Lunge von Mathias.<br><br><b>1)</b> Interpretieren Sie die nachstehende Berechnung im gegebenen Sachzusammenhang.<div class="formula">∫<sub>0</sub><sup>2,5</sup> f(t) dt + 3,5 ≈ 4,29</div>',
 rub:{min:8,need:3,crit:[{t:'2,5 s nach Beginn (der Einatmungsphase)',any:[/2[,.]5\s*(s|sek)/i]},{t:'rund 4,29 Liter',any:[/4[,.]29?\s*(l\b|liter)/i]},{t:'Luft in der Lunge',any:[/lunge/i]}],
  flags:[{re:/eingeatmet\w*\s*(luft|menge)?[^.]{0,20}4[,.]29|4[,.]29[^.]{0,30}eingeatmet/i,msg:'4,29 L ist der Inhalt der Lunge (3,5 L plus Zuwachs), nicht die eingeatmete Menge allein.'},{re:/pro\s*sekunde|l\/s/i,msg:'Das Integral der Atemstromstärke ist eine Luftmenge in Litern, keine Rate.'}]},
 hints:['∫ f dt: eingeatmete Luftmenge bis 2,5 s.','Plus 3,5: was schon in der Lunge war.'],sol:'2,5 s nach Beginn der Einatmungsphase befinden sich rund 4,29 Liter Luft in der Lunge von Mathias.',expl:'Das Integral der Atemstromstärke von 0 bis 2,5 ist die in dieser Zeit eingeatmete Luftmenge (rund 0,79 L). Mit den 3,5 L zu Beginn ergibt das den Lungeninhalt zum Zeitpunkt 2,5 s.',
 walk:()=>[{t:'Deuten',html:'<h3>Bestand = Anfang + Zuwachs</h3>'+HANDBTNS,fig:handStep([['∫₀^2,5 f dt ≈ 0,79 L','eingeatmet bis 2,5 s'],['+ 3,5 L','Anfangsbestand'],['≈ 4,29 L in der Lunge nach 2,5 s','']])}]},
{id:'28b2',label:'b2',type:'input',gk:'AN 4.2*',pm:'[0 / ½ / 1 P.]',
 q:'Die Funktion V beschreibt das Volumen V(t) der eingeatmeten Luft von Mathias während einer Einatmungsphase in Abhängigkeit von der Zeit t (Beginn der Einatmungsphase bei t = 0 und V(0) = 0, t in s, V(t) in L).<br><br><b>2)</b> Ergänzen Sie die beiden fehlenden Zahlen in der nachstehenden Funktionsgleichung von V.<div class="formula">V(t) = –0,4 · cos( ▢ · t) + ▢</div>',
 fields:[IN('erste Zahl:','',70,'Faktor im Kosinus'),IN('zweite Zahl:','',70,'Summand')],
 grade:a=>{const x=numP((a.v||[])[0]),y=numP((a.v||[])[1]),A=tol(x,1.25,1e-6),B=tol(y,0.4,1e-6);if(A&&B)return ok('Richtig: V(t) = –0,4 · cos(1,25 · t) + 0,4.');if(A)return half('1,25 stimmt. Wegen V(0) = 0 muss die zweite Zahl 0,4 sein.');if(B)return half('0,4 stimmt. Beim Ableiten muss wieder sin(1,25t) entstehen: Faktor 1,25.');return no('Noch nicht. V′ = f und V(0) = 0.')},
 hints:['V′(t) = f(t) = 0,5 · sin(1,25t).','Ableitung von –0,4 · cos(1,25t) ist 0,4 · 1,25 · sin(1,25t) = 0,5 · sin(1,25t).'],sol:'V(t) = –0,4 · cos(1,25 · t) + 0,4',expl:'V ist eine Stammfunktion von f: Die Ableitung von –0,4 cos(1,25t) ergibt 0,5 sin(1,25t). Die Konstante 0,4 sorgt für V(0) = –0,4 + 0,4 = 0.',
 walk:()=>[{t:'Händisch',html:'<h3>Stammfunktion prüfen</h3>'+HANDBTNS,fig:handStep([['(–0,4 · cos(1,25t))′ = 0,4 · 1,25 · sin(1,25t)','Kettenregel'],['= 0,5 · sin(1,25t) = f(t)','✓ Faktor 1,25'],['V(0) = –0,4 + c = 0','c = 0,4']])}]}
]});

window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2022-01']={id:'2022-01',date:'12.01.2022',kind:'Nebentermin',tasks:[].concat(window.T1_2022_01.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 12.01.2022 (OpenMath). */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const E={
A1:{steps:[{t:'Rational = Bruch',m:fr(1,3)+' = 0,333… &nbsp; '+fr(1,4)+' = 0,25',x:'Jeder Bruch wird endlich oder periodisch.'},{t:'Gegenbeispiel',m:'√2 ist kein Bruch',x:'Damit sind „jede reelle Zahl“ und „jeder Bruch endlich“ falsch.'}]},
A2:{steps:[{t:'Geschwindigkeit nach t Sekunden',m:'30 – b · t'},{t:'Stillstand',m:'30 – b · t = 0'}]},
A3:{viz:h=>B(h,{W:300,H:190,x0:-12,x1:4,y0:-4,y1:20,label:'x² + kx + 4k',init:V=>V.axes([-8,-4,2],[5,10,15],'x','')}),steps:[
 {t:'Diskriminante null',m:'k<sup>2</sup> – 16k = 0 ⇒ k(k – 16) = 0'},
 {t:'k = 0',m:'x<sup>2</sup> = 0: Scheitel auf der Achse',a:V=>{V.path(x=>x*x,-4,4,{c:PEN});V.pt(0,0,{c:PEN})}},
 {t:'k = 16',m:'(x + 8)<sup>2</sup> = 0',a:V=>{V.path(x=>(x+8)*(x+8),-12,-3.6,{c:HI});V.pt(-8,0,{c:HI})}}]},
A4:{viz:h=>B(h,{W:280,H:200,x0:-3,x1:4,y0:-5,y1:7,label:'parallele Geraden',init:V=>{V.axes([-2,2],[-4,4],'x','y');V.path(x=>1-2*x,-2.5,3.5,{an:''})}}),steps:[
 {t:'Gleiche Steigung',m:'y = –2x + c',a:V=>V.path(x=>5-2*x,-0.8,4,{c:PEN})},{t:'Andere Höhe',m:'2x + y = 5 widerspricht 2x + y = 1'}]},
A5:{viz:h=>B(h,{W:300,H:170,x0:0,x1:18,y0:0,y1:9,label:'Gerade g',init:V=>{V.line(0,0,18,9,{c:INK,an:''});V.pt(8,4,{c:INK,lab:'A'});V.pt(12,6,{c:INK,lab:'B'})}}),steps:[
 {t:vec('AB')+' ablesen',m:'(4 | 2)',a:V=>V.arrow(8,4,12,6,{c:PEN})},
 {t:'t = –1,5',m:'(–6 | –3) von A aus',a:V=>{V.arrow(8,4,2,1,{c:HI});V.pt(2,1,{c:HI,lab:'C'})}}]},
A6:{steps:[{t:'Lange Stufe, flach',m:'l = 36,5 ⇒ h = 13,25 ⇒ φ = arctan('+fr('13,25','36,5')+') ≈ 19,95°'},{t:'Kurze Stufe, steil',m:'l = 21 ⇒ h = 21 ⇒ φ = 45°'}]},
A7:{viz:h=>B(h,{W:280,H:220,x0:0,x1:7.5,y0:0,y1:8.5,label:'Parabel',init:V=>{V.axes([1,2,3,4,5,6,7],[1,2,5,8],'x','');V.path(x=>(x-4)*(x-4)+1,1.2,6.8,{an:''})}}),steps:[
 {t:'f(x) ≤ 5',m:'x ∈ [2; 6]',a:V=>{V.line(0,5,7.3,5,{c:GR});V.line(2,0,6,0,{c:PEN,w:4})}},
 {t:'x ∈ [3; 5]',m:'f(x) ∈ [1; 2]',a:V=>V.line(0,1,0,2,{c:HI,w:5})}]},
A8:{viz:h=>B(h,{W:280,H:180,x0:-3,x1:3,y0:-2,y1:3,label:'y = d',init:V=>V.axes([-2,2],[-1,2],'x','y')}),steps:[
 {t:'Waagrecht',m:'k = 0',a:V=>V.line(-2.8,2,2.8,2,{c:PEN})},{t:'Nicht die Achse selbst',m:'d ≠ 0',a:V=>V.line(-2.8,0,2.8,0,{c:HI,w:3})}]},
A9:{viz:h=>B(h,{W:300,H:190,x0:0,x1:14,y0:0,y1:14,label:'26/x',init:V=>V.axes([2,6,10],[2,6,10],'x','f(x)')}),steps:[
 {t:'Fläche fix',m:'x · f(x) = 26'},{t:'Umformen',m:'f(x) = '+fr(26,'x'),a:V=>V.path(x=>26/x,1.9,13.8,{c:PEN})}]},
A10:{steps:[{t:'Zählen',m:'4 Nullstellen, 3 Extremstellen, 2 Wendestellen'},{t:'Grad n',m:'höchstens n Nullstellen ⇒ n ≥ 4'}]},
A11:{viz:h=>B(h,{W:300,H:190,x0:50,x1:85,y0:1000,y1:1900,label:'Punktzahl',init:V=>V.axes([55,60,70,80],[1200,1500,1800],'Alter','')}),steps:[
 {t:'Faktor',m:'a = ('+fr('1 650','1 800')+')<sup>1/5</sup> ≈ 0,9827',a:V=>{V.pt(55,1800,{c:INK});V.pt(60,1650,{c:INK});V.path(x=>1800*Math.pow(0.98274,x-55),55,84,{c:PEN})}},
 {t:'1 200 erreicht',m:'t ≈ 23,3 ⇒ Alter ≈ 78,3',a:V=>{V.line(50,1200,84,1200,{c:GR});V.pt(78.3,1200,{c:HI,lab:'78,3'})}}]},
A12:{steps:[{t:'Fester Faktor?',m:'+'+fr(1,10)+' → · 1,1 &nbsp; +5 % → · 1,05'},{t:'Kein fester Faktor',m:'+20 000 linear, +10 000, +20 000, … quadratisch, 5 % dann 15 % wechselnd'}]},
A13:{viz:h=>B(h,{W:280,H:190,x0:-0.6,x1:4,y0:-0.5,y1:4.8,label:'f',init:V=>{V.axes([1,2,3],[1,2,3,4],'x','');V.path(x=>-x*x+3*x+2,-0.5,3.6,{an:''})}}),steps:[
 {t:'f(b) = f(0)',m:'–b<sup>2</sup> + 3b + 2 = 2'},{t:'Sekante waagrecht',m:'b = 3',a:V=>{V.line(0,2,3,2,{c:PEN,w:3});V.pt(0,2,{c:PEN});V.pt(3,2,{c:HI,lab:'b = 3'})}}]},
A14:{viz:h=>B(h,{W:280,H:180,x0:0,x1:10,y0:0,y1:7,label:'Füllstand',init:V=>{V.axes([2,8],[3,6],'t','f(t)');V.path(x=>6*(1-Math.exp(-x/3)),0,9.6,{an:''})}}),steps:[
 {t:'Steigt',m:'f′(t) &gt; 0',a:V=>V.pt(2,6*(1-Math.exp(-2/3)),{c:PEN,lab:'t₁'})},{t:'Immer langsamer',m:'f″(t) &lt; 0',a:V=>V.pt(8,6*(1-Math.exp(-8/3)),{c:HI,lab:'t₂'})}]},
A15:{viz:h=>B(h,{W:300,H:170,x0:0,x1:32,y0:0,y1:11.5,label:'v',init:V=>{V.axes([5,10,15,20,25,30],[5,10],'t','v');V.path(t=>10-(t-15)*(t-15)/22.5,0,30,{an:''})}}),steps:[
 {t:'Hochpunkt von v',m:'a(15) = 0',a:V=>V.pt(15,10,{c:HI})},{t:'v &gt; 0',m:'s steigt immer',a:V=>V.area(t=>10-(t-15)*(t-15)/22.5,0,30,{fill:'rgba(31,79,191,.22)'})}]},
A16:{viz:h=>B(h,{W:280,H:180,x0:-1,x1:5,y0:-2,y1:4,label:'f',init:V=>{V.axes([1,3],[2],'x','');V.path(x=>(x-2)*(x-2)-1,-0.5,4.5,{an:''})}}),steps:[
 {t:'Fällt, dann steigt',m:'f′(x₁) &lt; 0 &lt; f′(x₂)',a:V=>{V.pt(0.5,1.25,{c:PEN,lab:'x₁'});V.pt(3.5,1.25,{c:PEN,lab:'x₂'})}},{t:'Dazwischen',m:'f′(x₀) = 0, Monotoniewechsel',a:V=>V.pt(2,-1,{c:HI,lab:'x₀'})}]},
A17:{steps:[{t:'Stammfunktion von g',m:'F(x) + 2x'},{t:'Einsetzen',m:'(10 + 8) – (1 + 2) = 15'}]},
A18:{steps:[{t:'Vorzeichen von r',m:'bis 2 positiv, danach negativ ⇒ Maximum bei t = 2'},{t:'Bilanz',m:'2 + (–8) = –6 L'}]},
A19:{steps:[{t:'Ordnen',m:'3, 3, 4, 4, <b>4</b>, 5, 6, <b>6</b> | <b>6</b>, 6, 7, <b>7</b>, 7, 8, 8, 10'},{t:'Fünf Kennzahlen',m:'3 · 4 · 6 · 7 · 10'}]},
A20:{steps:[{t:'Mittel 25',m:'200 + a + b = 250 ⇒ a + b = 50'},{t:'Median 26',m:'je ein Wert links von 25 und rechts von 27, z. B. 16 und 34'}]},
A21:{steps:[{t:'Anteil',m:'h = '+fr('4 026','65 270')},{t:'Ergebnis',m:'≈ 0,0617'}]},
A22:{steps:[{t:'1 – p',m:'nicht gelb'},{t:'Hoch 3',m:'dreimal hintereinander nicht gelb'}]},
A23:{steps:[{t:'Gewichten',m:'0,01 · 10 + 0,04 · 2'},{t:'Ergebnis',m:'E(X) = € 0,18'}]},
A24:{viz:h=>B(h,{W:300,H:170,x0:-3.5,x1:3.5,y0:0,y1:0.45,label:'Glockenkurve',init:V=>{V.axes([-2,-1,1,2],[],'','');V.path(x=>Math.exp(-x*x/2)/2.5066,-3.4,3.4,{an:''})}}),steps:[
 {t:'μ ± σ',m:'≈ 68 %',a:V=>V.area(x=>Math.exp(-x*x/2)/2.5066,-1,1,{fill:'rgba(31,79,191,.3)'})},
 {t:'ab μ – 2σ',m:'≈ 98 %',a:V=>V.area(x=>Math.exp(-x*x/2)/2.5066,-2,3.4,{fill:'rgba(180,83,42,.2)'})}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2022-01'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
