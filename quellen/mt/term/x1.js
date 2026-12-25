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
 grade:a=>{const v=[nP((a.v||[])[0]),nP((a.v||[])[1])],A=v.includes(0),B=v.includes(16);if(A&&B)return ok('Richtig: k = 0 und k = 16.');if(A||B)return half((A?'k = 0':'k = 16')+' stimmt. Die Diskriminante k² – 16k = k(k – 16) hat zwei Nullstellen.');return no('Noch nicht. Genau eine Lösung: Diskriminante k² – 16k = 0.')},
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
T1.push({nr:10,title:'Grad einer Polynomfunktion',items:[{id:'A10',type:'open',gk:'FA 4.4',rows:2,ph:'z. B. f hat … Nullstellen, daher …',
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
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]);if(isNaN(x)||isNaN(y))return no('Geben Sie zwei ganze Zahlen an.');if(x+y!==50)return no('Damit das Mittel 25 bleibt, müssen a und b zusammen 50 ergeben.');const lo=Math.min(x,y);if(lo<=23&&Number.isInteger(x)&&Number.isInteger(y))return ok('Richtig: Summe 50, und ein Wert liegt unter 25, der andere über 27. Der Median bleibt 26.');return no('Die Summe stimmt, aber der Median ändert sich. Ein Wert muss höchstens 25, der andere mindestens 27 sein, z. B. 16 und 34.')},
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
T1.push({nr:22,title:'Sektoren eines Glücksrads',items:[{id:'A22',type:'open',gk:'WS 2.3',rows:2,ph:'z. B. Bei dreimaligem Drehen …',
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
