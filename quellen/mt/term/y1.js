/* Maturatrainer · Probematura Nebentermin 20. September 2022, Teil 1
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
const AR=s=>'<span style="position:relative;display:inline-block">'+s+'<span style="position:absolute;left:0;right:0;top:-.55em;text-align:center;font-size:.8em">→</span></span>';
const N=n=>'<span class="b6">'+n+'</span>';

/* 1 */
T1.push({nr:1,title:'Zahlenmengen',items:[{id:'A1',type:'mc',gk:'AG 1.1*',
 q:'Nachstehend sind Aussagen über Zahlenmengen angeführt.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Die Menge der ganzen Zahlen ist eine Teilmenge der Menge der natürlichen Zahlen.','Die Menge der rationalen Zahlen enthält alle ganzen Zahlen.','Die Menge der rationalen Zahlen enthält alle reellen Zahlen.','Die Menge der komplexen Zahlen ist eine Teilmenge der Menge der reellen Zahlen.','Alle irrationalen Zahlen sind in der Menge der reellen Zahlen enthalten.'],right:[1,4],
 hints:['Die Mengen liegen ineinander: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ.','Irrationale Zahlen sind reelle Zahlen, die nicht rational sind.'],sol:'ℚ enthält alle ganzen Zahlen; alle irrationalen Zahlen liegen in ℝ',
 expl:'ℤ ⊂ ℚ, weil jede ganze Zahl als Bruch mit Nenner 1 geschrieben werden kann. ℝ besteht aus den rationalen und den irrationalen Zahlen. Umgekehrt ist ℤ keine Teilmenge von ℕ (–1), ℚ enthält nicht √2, und ℂ ist größer als ℝ.'}]});

/* 2 */
T1.push({nr:2,title:'Museumsbesuche',items:[{id:'A2',type:'input',gk:'AG 2.1*',
 q:'Die Eintrittspreise eines bestimmten Museums sind folgendermaßen festgelegt:<br>Der Eintrittspreis für einen Erwachsenen beträgt x Euro. Für Studierende ist dieser Eintrittspreis um p % ermäßigt. Kinder und Jugendliche bezahlen nichts für den Eintritt.<br>An einem bestimmten Wochenende bezahlen E Personen den Eintrittspreis für Erwachsene und S Personen den Eintrittspreis für Studierende. Außerdem besuchen K Kinder und J Jugendliche an diesem Wochenende das Museum.<br>Die Gesamteinnahmen des Museums aus Eintritten an diesem Wochenende werden mit G bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Formel zur Berechnung von G auf.',
 fields:[IN('<span class="b6">G =</span>','',260,'Formel für G',{text:1,ph:'mit E, S, x, p'})],
 grade:a=>{const raw=String((a.v||[])[0]||'').replace(/%/g,'/100');const f=Ex(raw.replace(/([a-zA-Z])(?=[a-zA-Z(])/g,'$1*'),['e','s','x','p','k','j']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie E, S, x und p.');const T=[{e:3,s:5,x:12,p:20,k:2,j:4},{e:7,s:2,x:9,p:50,k:1,j:3},{e:1,s:4,x:20,p:10,k:5,j:0}],ch=g=>sameF(f,g,T);
   if(ch(V=>V.e*V.x+V.s*V.x*(1-V.p/100)))return ok('Richtig: G = E · x + S · x · (1 – p/100).');if(ch(V=>V.e*V.x+V.s*V.x*(1-V.p)))return no('p % ist p/100. Die Ermäßigung lautet x · (1 – p/100).');if(ch(V=>V.e*V.x+V.s*V.x*V.p/100))return no('Studierende zahlen den Preis minus p %, nicht nur p % davon.');if(ch(V=>V.e*V.x+V.s*V.x))return no('Die Ermäßigung für Studierende fehlt.');return no('Noch nicht. Erwachsene zahlen x, Studierende x · (1 – p/100), Kinder und Jugendliche nichts.')},
 hints:['Kinder und Jugendliche zahlen nichts, K und J kommen also nicht vor.','Um p % ermäßigt: x · (1 – p/100).'],sol:'G = E · x + S · x · (1 – '+fr('p',100)+')',
 expl:'Für jede erwachsene Person kommen x Euro herein, für jede studierende Person der um p % ermäßigte Preis x · (1 – p/100). Kinder und Jugendliche tragen nichts bei.'}]});

/* 3 */
T1.push({nr:3,title:'Schulwechsel',items:[{id:'A3',type:'mc',gk:'AG 2.2*',
 q:'An einer bestimmten allgemeinbildenden höheren Schule (AHS) beschließen gegen Ende der 8. Schulstufe k Schüler/innen, an dieser Schule die Oberstufe zu besuchen. Alle übrigen m Schüler/innen beschließen, an eine berufsbildende höhere Schule (BHS) zu wechseln.<br>Dabei gilt:<br>• Ein Drittel der Schüler/innen dieser 8. Schulstufe wechselt an eine BHS.<br>• Die Anzahl derjenigen Schüler/innen, die an dieser Schule die Oberstufe besuchen, ist um 47 größer als die Anzahl derer, die an eine BHS wechseln.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Gleichungen an.',
 opts:['k + m = 3 · m','k = 2 · m – 47','m = k – 47','k = 3 · m','3 · k – m = 47'],right:[0,2],
 hints:['Alle Schüler/innen zusammen: k + m. Ein Drittel davon ist m.','„Um 47 größer“: k = m + 47.'],sol:'k + m = 3 · m und m = k – 47',
 expl:'m ist ein Drittel der Gesamtzahl k + m, also k + m = 3m. Die zweite Bedingung k = m + 47 lässt sich als m = k – 47 schreiben. Aus k + m = 3m folgt k = 2m, nicht 3m.'}]});

/* 4 */
function fig4(){const pl=P({W:360,H:240,x0:-1.6,x1:14.6,y0:-2.6,y1:6.6,l:8,r:8,t:8,b:8});let s=grid(pl,-1,14,-2,6)+pl.axes([2,4,6,8,10,12,14],[-2,2,4,6],'x','y',true);
 [[1,4,'A'],[5,5,'B'],[7,1,'C']].forEach(([x,y,l])=>s+='<circle cx="'+pl.sx(x)+'" cy="'+pl.sy(y)+'" r="3.5" fill="'+INK+'"/>'+tx(pl.sx(x)+6,pl.sy(y)-6,l,{it:1}));
 s+=ARW(pl.sx(8),pl.sy(6),pl.sx(8),pl.sy(3),INK,2)+ARW(pl.sx(1),pl.sy(2),pl.sx(3),pl.sy(1),INK,2)+ARW(pl.sx(6),pl.sy(-1),pl.sx(5),pl.sy(1),INK,2)+VL(pl.sx(8.4),pl.sy(4.6),'r')+VL(pl.sx(1.2),pl.sy(1.2),'v')+VL(pl.sx(5.9),pl.sy(0.5),'w');
 return box(360,240,s,'Punkte A, B, C und Vektoren r, v, w im Koordinatensystem')}
T1.push({nr:4,title:'Punkte und Vektoren',items:[{id:'A4',type:'mc',gk:'AG 3.4*',
 q:'Im nachstehenden Koordinatensystem sind die drei Punkte A, B und C sowie die drei Vektoren '+vec('r')+', '+vec('v')+' und '+vec('w')+' eingezeichnet.<br>Die Koordinaten der Punkte und die Komponenten der Vektoren sind ganzzahlig.'+fig4()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['A = B + t · '+vec('r')+' für ein t ∈ ℝ','B = C + t · '+vec('v')+' für ein t ∈ ℝ','C = B + t · '+vec('w')+' für ein t ∈ ℝ','B = A + t · '+vec('w')+' für ein t ∈ ℝ','C = A + t · '+vec('v')+' für ein t ∈ ℝ'],right:[2,4],
 hints:['P = Q + t · '+vec('u')+' heißt: Der Pfeil von Q nach P ist ein Vielfaches von '+vec('u')+'.','Ablesen: '+vec('v')+' = (2 | –1), '+vec('w')+' = (–1 | 2), '+vec('r')+' = (0 | –3).'],sol:'C = B + t · '+vec('w')+' und C = A + t · '+vec('v'),
 expl:'C – B = (2 | –4) = –2 · '+vec('w')+'. C – A = (6 | –3) = 3 · '+vec('v')+'. A – B = (–4 | –1) ist kein Vielfaches von '+vec('r')+', B – C = (–2 | 4) keines von '+vec('v')+', B – A = (4 | 1) keines von '+vec('w')+'.'}]});

/* 5 */
function fig5(){let s='<rect x="40" y="20" width="220" height="110" fill="none" stroke="'+INK+'" stroke-width="1.6"/>'+ln(40,130,260,20,INK,1)+ln(40,20,260,130,INK,1)+'<circle cx="150" cy="75" r="3" fill="'+INK+'"/>'+tx(150,66,'M',{it:1,a:'middle'})+tx(30,142,'A',{it:1})+tx(264,142,'B',{it:1})+tx(264,16,'C',{it:1})+tx(30,16,'D',{it:1});return box(300,150,s,'Rechteck ABCD mit Diagonalenschnittpunkt M')}
T1.push({nr:5,title:'Vektoren im Rechteck',items:[{id:'A5',type:'mc',gk:'AG 3.3*',
 q:'Nachstehend ist ein Rechteck mit den Eckpunkten A, B, C und D dargestellt. Der Schnittpunkt der beiden Diagonalen ist mit M bezeichnet.'+fig5()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:[AR('AD')+' = '+fr(1,2)+' · '+AR('AC')+' + '+fr(1,2)+' · '+AR('BD'),AR('MA')+' = '+fr(1,2)+' · '+AR('CM'),fr(3,5)+' · '+AR('CD')+' = –&#8239;'+fr(2,5)+' · '+AR('AB'),AR('DC')+' = '+AR('BD')+' – '+AR('AD'),fr(1,2)+' · '+AR('AD')+' = –&#8239;'+fr(1,2)+' · '+AR('CB')],right:[0,4],
 hints:['Rechnen Sie mit '+AR('AB')+' = '+vec('a')+' und '+AR('AD')+' = '+vec('d')+': '+AR('AC')+' = '+vec('a')+' + '+vec('d')+', '+AR('BD')+' = '+vec('d')+' – '+vec('a')+'.',AR('CB')+' zeigt genau entgegengesetzt zu '+AR('AD')+'.'],sol:AR('AD')+' = ½ '+AR('AC')+' + ½ '+AR('BD')+' und ½ '+AR('AD')+' = –½ '+AR('CB'),
 expl:'Mit '+vec('a')+' = '+AR('AB')+' und '+vec('d')+' = '+AR('AD')+': ½(a + d) + ½(d – a) = d. '+AR('CB')+' = –d, also –½ '+AR('CB')+' = ½ d. '+AR('MA')+' ist gleich lang wie '+AR('CM')+', nicht halb so lang. '+AR('CD')+' = –'+AR('AB')+' gibt –⅗ '+AR('AB')+'. '+AR('BD')+' – '+AR('AD')+' = –'+vec('a')+'.'}]});

/* 6 */
T1.push({nr:6,title:'Normale Geraden',items:[{id:'A6',type:'input',gk:'AG 3.5*',
 q:'Gegeben ist die Parameterdarstellung der Geraden g:<div class="formula">g: X = '+cv('–2',0,7)+' + s · '+cv(4,'–4',2)+' &nbsp; mit s ∈ ℝ</div>Für eine Gerade n gilt:<br>• n steht normal auf g.<br>• n schneidet g im Punkt P = (2 | –4 | 9).<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Gleichung einer solchen Geraden n in Parameterdarstellung auf.',
 fields:[IN('n: X = (','|',40,'P x'),IN('','|',40,'P y'),IN('',') + t · (',40,'P z'),IN('','|',40,'Richtung x'),IN('','|',40,'Richtung y'),IN('',')',40,'Richtung z')],
 grade:a=>{const v=(a.v||[]).map(nP);if(v.length<6||v.some(isNaN))return no('Füllen Sie Punkt und Richtungsvektor aus.');const [p1,p2,p3,d1,d2,d3]=v,s=(p1+2)/4;
   const onG=Math.abs(p1-(-2+4*s))<1e-9&&Math.abs(p2-(-4*s))<1e-9&&Math.abs(p3-(7+2*s))<1e-9,isP=p1===2&&p2===-4&&p3===9,dot=4*d1-4*d2+2*d3,zero=d1===0&&d2===0&&d3===0;
   if(zero)return no('Der Richtungsvektor darf nicht der Nullvektor sein.');if(isP&&dot===0)return ok('Richtig: Die Gerade geht durch P, und der Richtungsvektor steht normal auf (4 | –4 | 2).');
   if(isP)return no('Der Punkt stimmt. Der Richtungsvektor muss mit (4 | –4 | 2) das Skalarprodukt 0 haben, z. B. (1 | 1 | 0).');if(dot===0&&onG)return no('Dieser Punkt liegt auf g, aber nicht im Punkt P. n soll g in P schneiden.');if(dot===0)return no('Die Richtung stimmt, aber n muss durch P = (2 | –4 | 9) gehen.');return no('Noch nicht. Punkt P als Stützpunkt, Richtungsvektor mit Skalarprodukt 0.')},
 hints:['Als Stützpunkt nehmen Sie P.','Normal heißt: Skalarprodukt mit (4 | –4 | 2) ist 0. Probieren Sie (1 | 1 | 0).'],sol:'z. B. n: X = '+cv(2,'–4',9)+' + t · '+cv(1,1,0),
 expl:'n muss durch P gehen, also ist P der Stützpunkt. Für die Richtung braucht man einen Vektor mit 4 · d₁ – 4 · d₂ + 2 · d₃ = 0, etwa (1 | 1 | 0) oder (1 | 0 | –2). Es gibt unendlich viele solche Geraden.'}]});

/* 7 */
const G7={U:30,ox:34,oy:14,nx:8,ny:7,A:[5,3]};
function fig7(p,sol){const {U,ox,oy,nx,ny,A}=G7,X=x=>ox+x*U,Y=y=>oy+(ny-y)*U,W=ox+nx*U+20,H=oy+ny*U+28;let s='<svg viewBox="0 0 '+W+' '+H+'" style="max-width:'+W+'px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="Koordinatensystem mit Punkt A">';
 for(let i=0;i<=nx;i++)s+='<line x1="'+X(i)+'" y1="'+Y(0)+'" x2="'+X(i)+'" y2="'+Y(ny)+'" stroke="'+GRID+'"/>';for(let j=0;j<=ny;j++)s+='<line x1="'+X(0)+'" y1="'+Y(j)+'" x2="'+X(nx)+'" y2="'+Y(j)+'" stroke="'+GRID+'"/>';
 s+='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(nx+0.4)+'" y2="'+Y(0)+'" stroke="'+INK+'" stroke-width="1.4"/><line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(ny+0.3)+'" stroke="'+INK+'" stroke-width="1.4"/>'+tx(X(0)-6,Y(0)+4,'0',{a:'end',fs:10})+tx(X(0),Y(0)+16,'0',{a:'middle',fs:10})+tx(X(nx),Y(0)-6,'m',{it:1,a:'end'})+tx(X(0)+6,Y(ny)+12,'F(m)',{it:1,fs:11});
 s+='<circle cx="'+X(A[0])+'" cy="'+Y(A[1])+'" r="4" fill="'+INK+'"/>'+tx(X(A[0])-12,Y(A[1])-6,'A',{it:1});
 const ray=(q,c)=>{const t=Math.min(nx/q[0],ny/q[1]);return '<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(q[0]*t)+'" y2="'+Y(q[1]*t)+'" stroke="'+c+'" stroke-width="2.6"/>'};
 if(sol)s+=ray(A,OKC);if(p&&p[0]>0)s+=ray(p,PEN)+'<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="5" fill="'+PEN+'"/>';return s+'</svg>'}
T1.push({nr:7,title:'Zentripetalkraft',items:[{id:'A7',gk:'FA 2.6*',
 q:'Bei der Bewegung eines Körpers auf einer Kreisbahn mit dem Radius r mit konstanter Geschwindigkeit v ist der Betrag der Zentripetalkraft F eine Funktion in Abhängigkeit von der Masse m dieses Körpers.<br>Es gilt: F(m) = '+fr('m · v<sup>2</sup>','r')+'<br><br><b>Aufgabenstellung:</b><br>Skizzieren Sie in der nachstehenden Abbildung den Graphen von F so, dass er durch den Punkt A verläuft. <span style="opacity:.7">(Tippen Sie einen Punkt an. Der Graph wird vom Ursprung aus durch diesen Punkt gezeichnet.)</span>',
 widget(el,a,ch,lock){const draw=()=>{el.innerHTML=fig7(a.p);const svg=el.querySelector('svg');if(lock)return;svg.style.cursor='crosshair';svg.onpointerdown=e=>{const q=svgPt(svg,e),x=(q[0]-G7.ox)/G7.U,y=G7.ny-(q[1]-G7.oy)/G7.U;if(x<=0.2||y<0||x>G7.nx+0.3||y>G7.ny+0.3)return;a.p=[Math.round(x*4)/4,Math.round(y*4)/4];ch();draw()}};draw()},
 grade:a=>{const p=a.p;if(!p)return no('Tippen Sie einen Punkt an, durch den der Graph gehen soll.');const ang=Math.atan2(p[1],p[0])*180/Math.PI,want=Math.atan2(3,5)*180/Math.PI;if(Math.abs(ang-want)<2.5)return ok('Richtig: F ist direkt proportional zu m, der Graph ist eine Gerade durch den Ursprung und A.');return no('Noch nicht. F(m) = (v²/r) · m ist eine Gerade durch den Ursprung, die auch durch A geht.')},
 hints:['v und r sind konstant: F(m) = k · m mit k = v²/r.','Direkt proportional: Gerade durch den Ursprung.'],sol:'eine Gerade (Halbgerade) vom Ursprung durch A',solFig(d){d.innerHTML=fig7(null,true)},
 expl:'v²/r ist eine feste Zahl. F ist also direkt proportional zu m, der Graph ist eine Gerade durch den Ursprung. Durch A ist die Steigung festgelegt.'}]});

/* 8 */
function g8(f,a,b){const pl=P({W:150,H:96,x0:-3,x1:3,y0:-2.4,y1:2.4,l:4,r:4,t:4,b:4});return sv(150,96,ln(pl.sx(-2.9),pl.sy(0),pl.sx(2.9),pl.sy(0),INK,1)+ln(pl.sx(0),pl.sy(-2.3),pl.sx(0),pl.sy(2.3),INK,1)+'<path d="'+pl.path(f,a,b,120)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>')}
T1.push({nr:8,title:'Funktionsgraphen',items:[{id:'A8',type:'zuord',gk:'FA 1.4*',pm:'[0 / ½ / 1 P.]',
 q:'Unten stehend sind vier Funktionstypen angegeben sowie charakteristische Ausschnitte von sechs Funktionsgraphen abgebildet.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Funktionstypen jeweils den zugehörigen Funktionsgraphen aus A bis F zu.',
 rows:[['Exponentialfunktion','F'],['lineare Funktion','D'],['Polynomfunktion vom Grad 2','B'],['Sinusfunktion','C']],
 opts:[['A',g8(x=>-0.35*x*x*x,-1.9,2)],['B',g8(x=>1.4-0.4*x*x,-2.9,2.9)],['C',g8(x=>2*Math.sin(1.6*x),-2.9,2.9)],['D',g8(x=>0.9-0.35*x,-2.9,2.9)],['E',g8(x=>0.35/(x*x),-2.9,-0.38)+'',0,0],['F',g8(x=>Math.pow(0.45,x+1.6),-2.9,2.9)]].map(o=>[o[0],o[0]==='E'?g8e():o[1]]),
 hints:['Eine Gerade ist linear, eine Parabel hat Grad 2.','Die Exponentialfunktion hat keine Nullstelle und nähert sich einer Seite der x-Achse an.'],sol:'Exponentialfunktion → F, lineare Funktion → D, Grad 2 → B, Sinus → C',
 expl:'F fällt und nähert sich rechts der x-Achse, ohne sie zu erreichen: Exponentialfunktion. D ist eine Gerade. B ist eine nach unten geöffnete Parabel. C schwingt periodisch. A ist eine Polynomfunktion 3. Grades, E hat einen Pol bei 0.'}]});
function g8e(){const pl=P({W:150,H:96,x0:-3,x1:3,y0:-2.4,y1:2.4,l:4,r:4,t:4,b:4});const f=x=>0.3/(x*x);return sv(150,96,ln(pl.sx(-2.9),pl.sy(0),pl.sx(2.9),pl.sy(0),INK,1)+ln(pl.sx(0),pl.sy(-2.3),pl.sx(0),pl.sy(2.3),INK,1)+'<path d="'+pl.path(f,-2.9,-0.36,80)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(f,0.36,2.9,80)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>')}

/* 9 */
function fig9(){const pl=P({W:380,H:250,x0:-80,x1:2300,y0:-4300,y1:4700,l:46,r:8,t:8,b:20});let s='';for(let x=0;x<=2200;x+=200)s+=ln(pl.sx(x),pl.sy(-4000),pl.sx(x),pl.sy(4500),GRID,0.8);for(let y=-4000;y<=4000;y+=1000)s+=ln(pl.sx(0),pl.sy(y),pl.sx(2250),pl.sy(y),GRID,0.8);
 s+=ln(pl.sx(0),pl.sy(0),pl.sx(2280),pl.sy(0),INK,1.2)+ln(pl.sx(0),pl.sy(-4200),pl.sx(0),pl.sy(4600),INK,1.2)+[400,800,1200,1600,2000].map(x=>tx(pl.sx(x),pl.sy(0)+12,String(x).replace(/(\d)(\d{3})$/,'$1 $2'),{a:'middle',fs:9})).join('')+[-4000,-2000,2000,4000].map(y=>tx(pl.sx(0)-4,pl.sy(y)+3,String(y).replace('-','–').replace(/(\d)(\d{3})$/,'$1 $2'),{a:'end',fs:9})).join('');
 s+='<path d="'+pl.path(x=>2*x,0,2250)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(x=>1.5*x-1800,0,2250)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(640),pl.sy(1800),'E',{it:1})+tx(pl.sx(480),pl.sy(-1500),'G',{it:1})+tx(pl.sx(2250),pl.sy(0)-6,'x in kg',{a:'end',fs:9})+tx(pl.sx(0)+6,pl.sy(4500),'E(x), G(x) in €',{fs:9});
 return box(380,250,s,'Erlös- und Gewinngerade')}
T1.push({nr:9,title:'Erlös und Gewinn',items:[{id:'A9',type:'input',gk:'FA 2.3*',pm:'[0 / ½ / 1 P.]',
 q:'Die nachstehende Abbildung zeigt den Graphen der linearen Erlösfunktion E: x ↦ E(x) und den Graphen der linearen Gewinnfunktion G: x ↦ G(x) (x in kg, E(x) und G(x) in €).'+fig9()+'<b>Aufgabenstellung:</b><br>Geben Sie den Verkaufspreis und die Fixkosten an.',
 fields:[IN('Verkaufspreis:','€/kg',70,'Verkaufspreis'),IN('Fixkosten:','€',90,'Fixkosten')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]),A=x>=1.95&&x<=2.05,B=y>=1750&&y<=1850;if(A&&B)return ok('Richtig: 2 €/kg und 1 800 €.');if(A&&y>=-1850&&y<=-1750)return half('Der Preis stimmt. Die Fixkosten sind ein Betrag, also 1 800 € (G(0) = –1 800).');if(A)return half('Der Preis stimmt. Fixkosten: G(0) = –1 800, also 1 800 €.');if(B&&x>=1.45&&x<=1.55)return half('Die Fixkosten stimmen. 1,5 ist die Steigung von G. Der Preis ist die Steigung von E.');if(B)return half('Die Fixkosten stimmen. Der Preis ist die Steigung von E: 2 000 € für 1 000 kg.');return no('Noch nicht. Preis = Steigung von E, Fixkosten = –G(0).')},
 hints:['E(x) = Preis · x: Lesen Sie die Steigung von E ab.','G(0) = E(0) – K(0) = –Fixkosten.'],sol:'Verkaufspreis: 2 €/kg, Fixkosten: 1 800 €',
 expl:'E geht durch (1 000 | 2 000), der Preis ist 2 €/kg. Bei x = 0 gibt es keinen Erlös, der Gewinn ist dann –1 800 €. Das sind die Fixkosten.'}]});

/* 10 */
T1.push({nr:10,title:'Abfüllmaschinen',items:[{id:'A10',type:'input',gk:'FA 3.4*',
 q:'Werden vier gleich schnell arbeitende Abfüllmaschinen gleichzeitig eingesetzt, so benötigen sie 24 Minuten zum Befüllen von 6 000 Flaschen Mineralwasser.<br>Die Funktion f ordnet einer Anzahl n solcher gleichzeitig arbeitender Abfüllmaschinen die Dauer f(n) zu, die für die Befüllung der 6 000 Flaschen benötigt wird (n ∈ ℕ\\{0} und f(n) in Minuten).<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Gleichung der Funktion f auf.',
 fields:[IN('<span class="b6">f(n) =</span>','',180,'Term für f(n)',{text:1})],
 grade:a=>{const f=Ex((a.v||[])[0],['n']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie n.');const T=[{n:1},{n:4},{n:6}],ch=g=>sameF(f,g,T);if(ch(V=>96/V.n))return ok('Richtig: f(n) = 96/n.');if(ch(V=>6*V.n))return no('Mehr Maschinen brauchen weniger Zeit: indirekt proportional.');if(ch(V=>24/V.n))return no('Mit n = 4 müsste 24 herauskommen. Eine Maschine bräuchte 4 · 24 = 96 min.');return no('Noch nicht. Eine Maschine braucht 96 min, n Maschinen den n-ten Teil.')},
 hints:['Doppelt so viele Maschinen brauchen halb so lang.','Eine Maschine allein: 4 · 24 = 96 min.'],sol:'f(n) = '+fr(96,'n'),
 expl:'Zeit und Anzahl der Maschinen sind indirekt proportional: n · f(n) bleibt gleich, nämlich 4 · 24 = 96.'}]});

/* 11 */
T1.push({nr:11,title:'Grippeerkrankungen',items:[{id:'A11',type:'input',gk:'FA 5.1',
 q:'Am Abend des 10. Februar 2019 waren in einem bestimmten Land 2 000 Personen an Grippe erkrankt, am Abend des 21. Februar 2019 waren es 4 000 Personen. Modellhaft wird angenommen, dass in diesem Land im Februar 2019 die Anzahl der an Grippe erkrankten Personen von Tag zu Tag um den gleichen Prozentsatz gestiegen ist.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie diesen Prozentsatz.',
 fields:[IN('Prozentsatz:','%',80,'Prozentsatz')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-6.5)<0.06||Math.abs(v-0.065)<0.0006)return ok('Richtig: 2^(1/11) ≈ 1,065, also rund 6,5 % pro Tag.');if(Math.abs(v-9.09)<0.05||Math.abs(v-9.1)<0.05)return no('Linear gerechnet (100 % : 11). Gleicher Prozentsatz heißt exponentiell.');if(Math.abs(v-7.18)<0.05)return no('Zwischen 10. und 21. Februar liegen 11 Tage, nicht 10.');return no('Noch nicht. a¹¹ = 2.')},
 hints:['In 11 Tagen verdoppelt sich die Anzahl: a<sup>11</sup> = 2.','a = 2<sup>1/11</sup>.'],sol:'2<sup>1/11</sup> ≈ 1,0650, Prozentsatz rund 6,5 %',
 expl:'Vom 10. bis 21. Februar sind es 11 Tage. Der tägliche Faktor a erfüllt a¹¹ = 2, also a ≈ 1,065. Das ist eine Zunahme von rund 6,5 % pro Tag.'}]});

/* 12 */
T1.push({nr:12,title:'Eigenschaften einer Sinusfunktion',items:[{id:'A12',type:'mc',gk:'FA 6.3*',
 q:'Gegeben ist eine Funktion f: ℝ → ℝ mit f(x) = a · sin(b · x) mit a, b ∈ ℝ<sup>+</sup>.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden auf die Funktion f zutreffenden Aussagen an.',
 opts:['Wenn b größer wird, dann wird die (kürzeste) Periodenlänge größer.','Wenn a kleiner wird, dann wird die (kürzeste) Periodenlänge größer.','Wenn a kleiner wird, dann wird die Anzahl der Nullstellen im Intervall [0; 2 · π] kleiner.','Wenn a größer wird, dann wird die Differenz zwischen dem größten und dem kleinsten Funktionswert größer.','Wenn b größer wird, dann wird der Abstand zwischen zwei aufeinanderfolgenden Nullstellen kleiner.'],right:[3,4],
 hints:['a streckt in y-Richtung, b staucht in x-Richtung.','Periode: 2π/b.'],sol:'a größer → Differenz max – min größer; b größer → Nullstellen rücken zusammen',
 expl:'Der größte Wert ist a, der kleinste –a, die Differenz 2a. Die Periode ist 2π/b und wird bei größerem b kleiner, damit rücken auch die Nullstellen zusammen. a hat keinen Einfluss auf Periode und Nullstellen.'}]});

/* 13 */
const f13=x=>3/32*x*x*(x+2)*(4-x);
function fig13(sol){const pl=P({W:300,H:250,x0:-4.5,x1:6.5,y0:-4.5,y1:6.5,l:8,r:8,t:8,b:8});let s=grid(pl,-4,6,-4,6)+pl.axes([-4,-2,2,4,6],[-4,-2,2,4,6],'x','f(x)',true)+'<path d="'+pl.path(f13,-2.75,4.35)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(1.3),pl.sy(3),'f',{it:1});
 if(sol)s+='<circle cx="'+pl.sx(2)+'" cy="'+pl.sy(3)+'" r="4.5" fill="'+OKC+'"/><circle cx="'+pl.sx(4)+'" cy="'+pl.sy(0)+'" r="4.5" fill="'+OKC+'"/>';return box(300,250,s,'Graph der Polynomfunktion f')}
T1.push({nr:13,title:'Relative Änderung einer Polynomfunktion',items:[{id:'A13',type:'input',gk:'AN 1.1',
 q:'Gegeben ist der Graph der Polynomfunktion f.'+fig13()+'<b>Aufgabenstellung:</b><br>Berechnen Sie die relative Änderung von f im Intervall [2; 4].',
 fields:[IN('relative Änderung:','',90,'relative Änderung')],
 grade:a=>{const v=vF(String((a.v||[])[0]||'').replace('%','/100'));if(v>=-1.1&&v<=-0.9)return ok('Richtig: (0 – 3) : 3 = –1, also –100 %.');if(v>=-3.1&&v<=-2.9)return no('Das ist die absolute Änderung. Relativ: durch den Anfangswert 3 teilen.');if(v>=-1.6&&v<=-1.4)return no('Das ist die mittlere Änderungsrate (durch 2). Relativ teilt man durch f(2).');return no('Noch nicht. (f(4) – f(2)) : f(2).')},
 hints:['Ablesen: f(2) = 3, f(4) = 0.','Relative Änderung = (Endwert – Anfangswert) : Anfangswert.'],sol:fr('0 – 3',3)+' = –1',solFig(d){d.innerHTML=fig13(true)},
 expl:'f(2) = 3 und f(4) = 0. Der Funktionswert sinkt um 3, also um den ganzen Anfangswert: relative Änderung –1, das sind –100 %.'}]});

/* 14 */
T1.push({nr:14,title:'Rückgang einer Population',items:[{id:'A14',type:'mc',gk:'AN 1.3*',
 q:'Die Anzahl f(t) der Individuen einer Population wird während eines Beobachtungszeitraums von 100 Wochen durch eine Funktion f modelliert. Die Zeit t wird dabei in Wochen angegeben.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie diejenige Aussage an, die die Beziehung '+fr('f(100) – f(0)',100)+' = –35 im gegebenen Sachzusammenhang auf jeden Fall richtig beschreibt.',
 opts:['Die Anzahl der Individuen ist im Beobachtungszeitraum pro Woche um 35 gesunken.','Zu Beginn des Beobachtungszeitraums waren um 35 % mehr Individuen als am Ende dieses Zeitraums vorhanden.','Die Anzahl der Individuen ist im Beobachtungszeitraum pro Woche um durchschnittlich 35 gesunken.','Die Anzahl der Individuen ist im Beobachtungszeitraum auf 35 % des Anfangsbestands gesunken.','Die Anzahl der Individuen ist im Beobachtungszeitraum pro Woche um 35 % gesunken.','Die Anzahl der Individuen ist im Beobachtungszeitraum um insgesamt 35 gesunken.'],right:[2],
 hints:['Der Ausdruck ist ein Differenzenquotient: mittlere Änderungsrate.','„Pro Woche um 35“ ohne „durchschnittlich“ würde heißen: jede Woche genau 35.'],sol:'pro Woche um durchschnittlich 35 gesunken',
 expl:'(f(100) – f(0)) : 100 ist die mittlere Änderung pro Woche. Sie sagt nichts darüber, ob jede einzelne Woche genau 35 wegfielen, und nichts über Prozente. Insgesamt sind es 3 500 weniger.'}]});

/* 15 */
T1.push({nr:15,title:'Erste Ableitung',items:[{id:'A15',type:'input',gk:'AN 2.1*',
 q:'Gegeben ist die differenzierbare Funktion f: ℝ → ℝ, x ↦ f(x).<br>Es gilt: f′(0) = 2<br>Für die zwei Zahlen a, k ∈ ℝ ist die Funktion g: ℝ → ℝ mit g(x) = a · f(k · x) gegeben.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie mithilfe von a und k eine Formel zur Berechnung von g′(0) auf.',
 fields:[IN('<span class="b6">g′(0) =</span>','',160,'Formel',{text:1,ph:'mit a und k'})],
 grade:a=>{const f=Ex(String((a.v||[])[0]||'').replace(/f\s*['′]\s*\(\s*0\s*\)/g,'2').replace(/([ak])(?=[ak(])/g,'$1*'),['a','k']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie a und k.');const T=[{a:2,k:3},{a:-1,k:5},{a:0.5,k:-2}],ch=g=>sameF(f,g,T);
   if(ch(V=>2*V.a*V.k))return ok('Richtig: g′(0) = 2 · a · k.');if(ch(V=>2*V.a))return no('Die innere Ableitung k fehlt (Kettenregel).');if(ch(V=>V.a*V.k))return no('f′(0) = 2 fehlt als Faktor.');return no('Noch nicht. g′(x) = a · k · f′(k · x).')},
 hints:['Kettenregel: (f(k · x))′ = k · f′(k · x).','An der Stelle 0: f′(k · 0) = f′(0) = 2.'],sol:'g′(0) = 2 · a · k',
 expl:'g′(x) = a · k · f′(k · x). Bei x = 0 steht f′(0) = 2 da, also g′(0) = 2ak.'}]});

/* 16 */
const f16=x=>x*(x-6)*(x-6)/16;
function fig16(){const pl=P({W:300,H:190,x0:-0.6,x1:9.6,y0:-1.4,y1:4.6,l:8,r:8,t:8,b:8});let s=grid(pl,0,9,-1,4)+pl.axes([1,2,3,4,5,6,7,8,9],[-1,1,2,3,4],'x','f(x)',true)+'<path d="'+pl.path(f16,-0.25,9.15)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(0.7),pl.sy(1.8),'f',{it:1});return box(300,190,s,'Graph der Polynomfunktion 3. Grades f')}
T1.push({nr:16,title:'Ableitungs- und Stammfunktion',items:[{id:'A16',type:'lueck',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'In der nachstehenden Abbildung ist der Graph der Polynomfunktion 3. Grades f dargestellt. Alle lokalen Extremstellen und die Wendestelle von f sind ganzzahlig.'+fig16()+'<b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Der Graph der 1. Ableitung von f {1} und die Graphen aller Stammfunktionen von f {2}.',
 g1:['schneidet die x-Achse an der Stelle x = 4','ist im Intervall (–∞; 4) streng monoton fallend','ist im Intervall (–∞; 4) rechtsgekrümmt (negativ gekrümmt)'],g2:['haben an der Stelle x = 6 eine Wendestelle mit waagrechter Tangente','schneiden die x-Achse an der Stelle x = 6','sind im Intervall (2; 6) streng monoton fallend'],ans:[1,0],
 hints:['NEW: Die Wendestelle von f (x = 4) ist eine Extremstelle von f′. Links davon wird f immer flacher.','Für F gilt F′ = f. Bei x = 6 ist f = 0, aber f wechselt dort nicht das Vorzeichen.'],sol:'(1) ist im Intervall (–∞; 4) streng monoton fallend; (2) haben an der Stelle x = 6 eine Wendestelle mit waagrechter Tangente',
 expl:'f′ ist eine nach oben offene Parabel mit dem Tiefpunkt bei der Wendestelle 4, also links davon fallend. Für jede Stammfunktion F gilt F′ = f. Bei x = 6 ist f(6) = 0 (waagrechte Tangente von F), f hat dort ein Minimum, also F″ = f′ wechselt das Vorzeichen: Wendestelle. Auf (2; 6) ist f positiv, F steigt dort.'}]});

/* 17 */
T1.push({nr:17,title:'Ableitungsfunktion einer Polynomfunktion dritten Grades',items:[{id:'A17',type:'mc',gk:'AN 3.3*',
 q:'Eine Polynomfunktion 3. Grades f hat an der Stelle x<sub>1</sub> = –2 ein lokales Maximum und an der Stelle x<sub>2</sub> = 2 ein lokales Minimum.<br>Die Funktion hat die 1. Ableitungsfunktion f′.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['f′ ist im gesamten Intervall (–2; 2) positiv.','f′ hat an der Stelle x<sub>1</sub> den gleichen Wert wie an der Stelle x<sub>2</sub>.','f′ ist im gesamten Intervall (–3; –2) negativ.','f′ hat an der Stelle x = 4 einen positiven Wert.','f′ hat an der Stelle x = 0 den Wert 0.'],right:[1,3],
 hints:['An beiden Extremstellen ist f′ = 0.','Nach dem Minimum steigt f wieder.'],sol:'f′(x₁) = f′(x₂); f′(4) &gt; 0',
 expl:'f′(–2) = f′(2) = 0. Zwischen Maximum und Minimum fällt f (f′ &lt; 0), vor dem Maximum steigt f (f′ &gt; 0 auf (–3; –2)), nach dem Minimum steigt f wieder (f′(4) &gt; 0). Bei 0 liegt die Wendestelle, dort ist f′ minimal und negativ.'}]});

/* 18 */
T1.push({nr:18,title:'Pilzsporen',items:[{id:'A18',type:'open',gk:'AN 4.3',rows:2,ph:'z. B. Der Ausdruck gibt … an.',
 q:'Pilze vermehren sich mithilfe von Sporen.<br>Bei einem Experiment bedecken zum Zeitpunkt t = 0 die Sporen eines bestimmten Pilzes eine Fläche mit einem Inhalt von 5 μm<sup>2</sup>.<br>Die Funktion f modelliert die Geschwindigkeit, mit der sich die bedeckte Fläche vergrößert, in Abhängigkeit von der Zeit t.<br>t … Zeit in h<br>f(t) … Geschwindigkeit, mit der sich die bedeckte Fläche vergrößert, zum Zeitpunkt t in μm<sup>2</sup>/h<br><br><b>Aufgabenstellung:</b><br>Interpretieren Sie 5 + ∫<sub>0</sub><sup>3</sup> f(t) dt im gegebenen Sachzusammenhang.',
 rub:{min:6,need:2,crit:[{t:'(Inhalt der) bedeckte(n) Fläche',any:[/bedeckt\w*\s*fläche|fläche[^.]{0,90}bedeckt|flächeninhalt/i]},{t:'nach 3 Stunden / zum Zeitpunkt t = 3',any:[/3\s*(h\b|std|stunden)|t\s*=\s*3|nach\s*drei\s*stunden/i]}],
  flags:[{re:/zunahme|zuwachs|um\s*wie\s*viel|vergrößert\s*hat/i,msg:'Mit der 5 dazu ist es nicht die Zunahme, sondern die gesamte bedeckte Fläche.'},{re:/geschwindigkeit/i,msg:'Das Integral über die Geschwindigkeit ergibt eine Fläche (μm²), keine Geschwindigkeit.'}]},
 hints:['∫ f(t) dt summiert die Zunahme der Fläche von 0 bis 3 h.','Die 5 ist die Anfangsfläche.'],sol:'Der Ausdruck gibt den Inhalt der Fläche (in μm²) an, die 3 h nach Beginn der Beobachtung von den Sporen bedeckt ist.',
 expl:'Das Integral der Wachstumsgeschwindigkeit von 0 bis 3 ist die Zunahme der bedeckten Fläche in diesen drei Stunden. Zusammen mit den anfänglichen 5 μm² ist es die gesamte bedeckte Fläche zum Zeitpunkt t = 3.'}]});

/* 19 */
function fig19(){const X=v=>44+(v-80)*5.2,Y=h=>200-h*21;let s=ln(X(80),Y(0),X(136),Y(0),INK,1.2)+ln(X(80),Y(0),X(80),Y(8.6),INK,1.2);for(let h=1;h<=8;h++)s+=ln(X(80)-3,Y(h),X(80)+3,Y(h),INK,1)+tx(X(80)-6,Y(h)+3,h,{a:'end',fs:10});
 [[90,100,5],[100,110,8],[110,130,3]].forEach(([a,b,h])=>s+='<rect x="'+X(a)+'" y="'+Y(h)+'" width="'+(X(b)-X(a))+'" height="'+(Y(0)-Y(h))+'" fill="rgba(31,42,68,.12)" stroke="'+INK+'" stroke-width="1.5"/>');
 [90,100,110,120,130].forEach(v=>s+=tx(X(v),Y(0)+14,v,{a:'middle',fs:10}));s+=tx(X(80),Y(0)+14,'0',{a:'middle',fs:10})+'<path d="M'+X(80)+' '+Y(0)+' l6 0 l3 -8 l3 16 l3 -8 l6 0" fill="none" stroke="'+INK+'"/>'+tx(X(110),Y(0)+28,'Geschwindigkeit in km/h',{a:'middle',fs:10});
 return box(380,240,s,'Histogramm der Geschwindigkeiten')}
T1.push({nr:19,title:'Geschwindigkeitskontrolle',items:[{id:'A19',type:'input',gk:'WS 1.1',
 q:'Auf einem Autobahnabschnitt wurden die Geschwindigkeiten von Fahrzeugen gemessen und anschließend wurde das nachstehende Histogramm erstellt. Der Flächeninhalt eines Rechtecks entspricht dabei der absoluten Häufigkeit der Geschwindigkeiten in der jeweiligen Klasse.'+fig19()+'<b>Aufgabenstellung:</b><br>Ermitteln Sie die Anzahl derjenigen Fahrzeuge, die für die Erstellung des Histogramms herangezogen wurden.',
 fields:[IN('Anzahl:','',80,'Anzahl')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v===190)return ok('Richtig: 50 + 80 + 60 = 190.');if(v===16)return no('Die Höhen allein zählen nicht. Die Fläche (Breite mal Höhe) ist die Anzahl.');if(v===160)return no('Die letzte Klasse ist 20 km/h breit: 20 · 3 = 60.');return no('Noch nicht. Jede Rechtecksfläche ist eine Anzahl.')},
 hints:['Anzahl = Breite · Höhe.','Die letzte Klasse reicht von 110 bis 130.'],sol:'50 + 80 + 60 = 190',
 expl:'Die ersten beiden Klassen sind 10 km/h breit: 10 · 5 = 50 und 10 · 8 = 80. Die letzte ist 20 km/h breit: 20 · 3 = 60. Zusammen 190 Fahrzeuge.'}]});

/* 20 */
T1.push({nr:20,title:'Schularbeitspunkte',items:[{id:'A20',type:'input',gk:'WS 1.3',
 q:'Sophie hat in der Unterstufe im Unterrichtsgegenstand Mathematik 16 Schularbeiten geschrieben. Bei jeder dieser Mathematik-Schularbeiten waren 48 Punkte zu erreichen. Das arithmetische Mittel der von Sophie insgesamt erreichten Punkte lag bei 38,5 Punkten.<br>Bei den ersten beiden Mathematik-Schularbeiten der Oberstufe hat Sophie einmal 41 Punkte und einmal 47 Punkte von jeweils 48 maximal erreichbaren Punkten erreicht.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie das arithmetische Mittel x̄ der von Sophie bei allen 18 Mathematik-Schularbeiten erreichten Punkte.',
 fields:[IN('<span class="b6">x̄ ≈</span>','Punkte',80,'Mittel')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-39.11)<0.02)return ok('Richtig: (16 · 38,5 + 41 + 47) : 18 ≈ 39,1.');if(Math.abs(v-41.5)<0.02||Math.abs(v-42.17)<0.02)return no('Die 38,5 stehen für 16 Arbeiten und müssen entsprechend gewichtet werden.');return no('Noch nicht. Gesamtpunkte durch 18.')},
 hints:['16 Schularbeiten mit Mittel 38,5 ergeben 16 · 38,5 Punkte.','Dazu 41 und 47, dann durch 18.'],sol:'x̄ = '+fr('38,5 · 16 + 41 + 47',18)+' ≈ 39,11',
 expl:'Insgesamt 616 + 88 = 704 Punkte in 18 Schularbeiten, im Mittel rund 39,1.'}]});

/* 21 */
T1.push({nr:21,title:'Median und arithmetisches Mittel',items:[{id:'A21',type:'mc',gk:'WS 1.3*',
 q:'Für eine bestimmte Gruppe von 11 Personen gilt: Das arithmetische Mittel ihrer Bruttoeinkommen beträgt € 5.690, der Median ihrer Bruttoeinkommen beträgt € 3.200.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden auf jeden Fall zutreffenden Aussagen an.',
 opts:['Mindestens 1 Person dieser Gruppe hat ein Bruttoeinkommen von genau € 3.200.','Mindestens 1 Person dieser Gruppe hat ein Bruttoeinkommen von genau € 5.690.','Mindestens 6 Personen dieser Gruppe haben ein Bruttoeinkommen von höchstens € 3.200.','Höchstens 1 Person dieser Gruppe hat ein Bruttoeinkommen von mehr als € 5.690.','Mindestens 5 Personen dieser Gruppe haben ein Bruttoeinkommen von mehr als € 5.690.'],right:[0,2],
 hints:['Bei 11 Werten ist der Median der 6. Wert der geordneten Liste.','Das Mittel muss kein Wert der Liste sein.'],sol:'genau € 3.200 bei mindestens 1 Person; mindestens 6 Personen höchstens € 3.200',
 expl:'Bei 11 Werten ist der Median selbst ein Wert, nämlich der 6. Also hat eine Person genau 3 200 €, und die ersten 6 Werte sind höchstens 3 200 €. Über die Einkommen oberhalb des Medians lässt sich nur wenig sagen.'}]});

/* 22 */
T1.push({nr:22,title:'Weihnachtsgeschenke',items:[{id:'A22',type:'input',gk:'WS 2.3*',
 q:'Laut einer Umfrage kaufen 87 % der österreichischen Bevölkerung Weihnachtsgeschenke.<br>In dieser Bevölkerungsgruppe sind 3 % „Last-Minute-Shopper“, die erst wenige Tage vor Weihnachten mit dem Kauf beginnen.<br><span style="font-size:12px;opacity:.7">Datenquelle: https://ooe.orf.at/stories/3020487/ [07.11.2019].</span><br><br><b>Aufgabenstellung:</b><br>Berechnen Sie mithilfe der Daten aus dieser Umfrage den Anteil p der „Last-Minute-Shopper“ an der österreichischen Bevölkerung in Prozent.',
 fields:[IN('<span class="b6">p =</span>','%',80,'p')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-2.61)<0.006)return ok('Richtig: 0,87 · 0,03 = 0,0261, also 2,61 %.');if(Math.abs(v-0.0261)<0.0001)return ok('Richtig: 0,0261, das sind 2,61 %.');if(v===3)return no('3 % gelten nur unter denen, die Geschenke kaufen.');if(Math.abs(v-90)<0.01)return no('Anteile von Anteilen werden multipliziert.');return no('Noch nicht. 3 % von 87 %.')},
 hints:['„3 % in dieser Bevölkerungsgruppe“ ist ein Anteil vom Anteil.','0,87 · 0,03.'],sol:'p = 0,87 · 0,03 · 100 % = 2,61 %',
 expl:'Die Last-Minute-Shopper sind 3 % der 87 %, also 0,87 · 0,03 = 0,0261 der Bevölkerung.'}]});

/* 23 */
T1.push({nr:23,title:'Binomialkoeffizienten',items:[{id:'A23',type:'input',gk:'WS 2.4*',
 q:'Gegeben sind die zwei natürlichen Zahlen a und b mit 0 ≤ a &lt; b ≤ 9.<br>Für zwei Binomialkoeffizienten gilt: '+binom(9,'a')+' = '+binom(9,'b')+'<br><br><b>Aufgabenstellung:</b><br>Geben Sie a in Abhängigkeit von b an.',
 fields:[IN('<span class="b6">a =</span>','',120,'a',{text:1})],
 grade:a=>{const f=Ex((a.v||[])[0],['b']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie b.');if(sameF(f,V=>9-V.b,[{b:5},{b:7},{b:9}]))return ok('Richtig: a = 9 – b.');if(sameF(f,V=>V.b-9,[{b:5},{b:7},{b:9}]))return no('Vorzeichen: a = 9 – b.');return no('Noch nicht. Symmetrie: (n über k) = (n über n – k).')},
 hints:['Aus 9 Dingen 2 auswählen ist gleich viel wie 7 weglassen.','(9 über b) = (9 über 9 – b).'],sol:'a = 9 – b',
 expl:'Wer b von 9 Elementen auswählt, legt zugleich die 9 – b nicht ausgewählten fest. Deshalb gilt (9 über a) = (9 über b) für a = 9 – b (wegen a &lt; b ist a = b ausgeschlossen).'}]});

/* 24 */
const PX=[0.17,0.15,0.13,0.10,0.13,0.15,0.17],PY=[0.04,0.08,0.23,0.30,0.23,0.08,0.04];
function fig24(){const one=(ps,k0,lab)=>{const X=k=>40+(k-0.4)*34,Y=p=>110-p*230;let s=ln(X(0.6),Y(0),X(8.5),Y(0),INK,1.2)+ln(X(0.6),Y(0),X(0.6),Y(0.43),INK,1.2);[0.1,0.2,0.3,0.4].forEach(p=>s+=ln(X(0.6),Y(p),X(8.4),Y(p),GRID,1)+tx(X(0.6)-4,Y(p)+3,String(p).replace('.',','),{a:'end',fs:9}));for(let k=1;k<=8;k++)s+=tx(X(k),Y(0)+12,k,{a:'middle',fs:9});
   ps.forEach((p,i)=>s+=ln(X(k0+i),Y(0),X(k0+i),Y(p),INK,3));return sv(340,128,s+tx(X(0.6)+6,Y(0.43)+4,lab,{it:1,fs:10})+tx(X(8.4),Y(0)-4,'k',{it:1,fs:10}))};
 return '<div style="max-width:340px;margin:10px auto">'+one(PX,1,'P(X = k)')+one(PY,2,'P(Y = k)')+'</div>'}
T1.push({nr:24,title:'Erwartungswerte und Standardabweichungen',items:[{id:'A24',type:'lueck',gk:'WS 3.1*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind die zwei Zufallsvariablen X und Y, die jeweils genau 7 ganzzahlige Werte mit positiver Wahrscheinlichkeit annehmen. Nachstehend sind die Wahrscheinlichkeitsverteilungen für X und Y dargestellt.'+fig24()+'<b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für die Erwartungswerte E(X) und E(Y) gilt {1}; für die Standardabweichungen σ(X) und σ(Y) gilt {2}.',
 g1:['E(X) &lt; E(Y)','E(X) = E(Y)','E(X) &gt; E(Y)'],g2:['σ(X) &lt; σ(Y)','σ(X) = σ(Y)','σ(X) &gt; σ(Y)'],ans:[0,2],
 hints:['Beide Verteilungen sind symmetrisch. Wo liegt jeweils die Mitte?','Bei X liegt viel Wahrscheinlichkeit außen, bei Y in der Mitte.'],sol:'E(X) &lt; E(Y); σ(X) &gt; σ(Y)',
 expl:'X ist symmetrisch um 4, Y symmetrisch um 5. X verteilt die Wahrscheinlichkeit fast gleichmäßig, mit viel Gewicht an den Rändern, Y ballt sie um 5. Deshalb streut X stärker.'}]});

window.T1_2022_09=T1;
})();
