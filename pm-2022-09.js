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
   if(ch(V=>V.e*V.x+V.s*V.x*(1-V.p/100)))return ok('Richtig: G = E · x + S · x · (1 – p/100).');if(ch(V=>V.e*V.x+V.s*V.x*(1-V.p)))return no('p % ist p/100. Die Ermäßigung lautet x · (1 – p/100).');if(ch(V=>V.e*V.x+V.s*V.x*V.p/100))return no('Studierende zahlen den Preis minus p %, nicht nur p % davon.');if(ch(V=>V.e*V.x+V.s*V.x))return no('Die Ermäßigung für Studierende fehlt.');return no('Noch nicht. Erwachsene zahlen x, Studierende um p % weniger, Kinder und Jugendliche nichts.')},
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
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]),A=x>=1.95&&x<=2.05,B=y>=1750&&y<=1850;if(A&&B)return ok('Richtig: 2 €/kg und 1 800 €.');if(A&&y>=-1850&&y<=-1750)return half('Der Preis stimmt. Fixkosten sind ein Betrag, ohne Minus.');if(A)return half('Der Preis stimmt. Fixkosten: Wie groß ist der Verlust, wenn nichts verkauft wird?');if(B&&x>=1.45&&x<=1.55)return half('Die Fixkosten stimmen. 1,5 ist die Steigung von G. Der Preis ist die Steigung von E.');if(B)return half('Die Fixkosten stimmen. Der Preis ist die Steigung von E: 2 000 € für 1 000 kg.');return no('Noch nicht. Preis = Steigung von E, Fixkosten = –G(0).')},
 hints:['E(x) = Preis · x: Lesen Sie die Steigung von E ab.','G(0) = E(0) – K(0) = –Fixkosten.'],sol:'Verkaufspreis: 2 €/kg, Fixkosten: 1 800 €',
 expl:'E geht durch (1 000 | 2 000), der Preis ist 2 €/kg. Bei x = 0 gibt es keinen Erlös, der Gewinn ist dann –1 800 €. Das sind die Fixkosten.'}]});

/* 10 */
T1.push({nr:10,title:'Abfüllmaschinen',items:[{id:'A10',type:'input',gk:'FA 3.4*',
 q:'Werden vier gleich schnell arbeitende Abfüllmaschinen gleichzeitig eingesetzt, so benötigen sie 24 Minuten zum Befüllen von 6 000 Flaschen Mineralwasser.<br>Die Funktion f ordnet einer Anzahl n solcher gleichzeitig arbeitender Abfüllmaschinen die Dauer f(n) zu, die für die Befüllung der 6 000 Flaschen benötigt wird (n ∈ ℕ\\{0} und f(n) in Minuten).<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Gleichung der Funktion f auf.',
 fields:[IN('<span class="b6">f(n) =</span>','',180,'Term für f(n)',{text:1})],
 grade:a=>{const f=Ex((a.v||[])[0],['n']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie n.');const T=[{n:1},{n:4},{n:6}],ch=g=>sameF(f,g,T);if(ch(V=>96/V.n))return ok('Richtig: f(n) = 96/n.');if(ch(V=>6*V.n))return no('Mehr Maschinen brauchen weniger Zeit: indirekt proportional.');if(ch(V=>24/V.n))return no('Mit n = 4 müsste 24 herauskommen. Wie lange bräuchte eine Maschine allein?');return no('Noch nicht. Rechnen Sie zuerst aus, wie lange eine Maschine allein braucht. n Maschinen brauchen den n-ten Teil.')},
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
/* Maturatrainer · Probematura Nebentermin 20. September 2022, Teil 2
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
const vF=s=>{let v=numP(String(s||'').replace(/\s(?=\d{3})/g,''));if(isNaN(v)){const f=Ex(s,[]);v=f?f({}):NaN}return v};
const nPl=s=>{const t=String(s||'').replace(/\s/g,'').replace(',','.');return t===''?NaN:+t};
/* monotone kubische Interpolation (Fritsch-Carlson) */
const MC=P=>{const n=P.length,x=P.map(p=>p[0]),y=P.map(p=>p[1]),d=[],m=[];for(let i=0;i<n-1;i++)d.push((y[i+1]-y[i])/(x[i+1]-x[i]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:3*(x[i+1]-x[i-1])/((2*x[i+1]-x[i]-x[i-1])/d[i-1]+(x[i+1]+x[i]-2*x[i-1])/d[i]);
  return t=>{if(t<=x[0])return y[0];if(t>=x[n-1])return y[n-1];let i=0;while(t>x[i+1])i++;const h=x[i+1]-x[i],s=(t-x[i])/h,s2=s*s,s3=s2*s;return (2*s3-3*s2+1)*y[i]+(s3-2*s2+s)*h*m[i]+(-2*s3+3*s2)*y[i+1]+(s3-s2)*h*m[i+1]}};
const v27=MC([[0,0],[2,50],[4,100],[6,125],[8,143],[10,156],[12,164],[16,175],[20,184],[24,190],[28,195],[32,199],[35,200]]);
const f25=x=>x*x/8-2,g25=x=>(x*x*x-16*x)/32;
const {svgPt:sP}=PK;

function fig25a(){const pl=P({W:380,H:200,x0:-5.6,x1:5.8,y0:-2.6,y1:2.6,l:8,r:8,t:8,b:8});let d='M'+pl.sx(-4)+' '+pl.sy(0);for(let i=0;i<=80;i++){const x=-4+8*i/80;d+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(g25(x)).toFixed(1)}for(let i=80;i>=0;i--){const x=-4+8*i/80;d+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(f25(x)).toFixed(1)}
 let s='<path d="'+d+' Z" fill="rgba(31,42,68,.3)"/>'+pl.axes([-5,-4,-3,-2,-1,1,2,3,4,5],[-2,-1,1,2],'x in cm','f(x), g(x) in cm',true)+'<path d="'+pl.path(f25,-4,4)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(g25,-4,4)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(f25,-5.2,-4)+'" fill="none" stroke="'+INK+'" stroke-width="1.5" stroke-dasharray="5 4"/><path d="'+pl.path(f25,4,5.6)+'" fill="none" stroke="'+INK+'" stroke-width="1.5" stroke-dasharray="5 4"/><path d="'+pl.path(g25,-5,-4)+'" fill="none" stroke="'+INK+'" stroke-width="1.5" stroke-dasharray="5 4"/><path d="'+pl.path(g25,4,5.3)+'" fill="none" stroke="'+INK+'" stroke-width="1.5" stroke-dasharray="5 4"/>'+tx(pl.sx(-3),pl.sy(1),'g',{it:1})+tx(pl.sx(-2.6),pl.sy(-1.6),'f',{it:1});
 return box(380,200,s,'Firmenlogo zwischen den Graphen von f und g')}
function fig25b(){const R=92,cx=150,cy=112,pts=[0,1,2,3,4].map(k=>{const a=-Math.PI/2+k*2*Math.PI/5;return [cx+R*Math.cos(a),cy+R*Math.sin(a)]});let s='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="'+INK+'"/><polygon points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="rgba(31,42,68,.22)" stroke="'+INK+'" stroke-width="2"/>';
 pts.forEach(p=>s+=ln(cx,cy,p[0],p[1],INK,1));const m=[(pts[2][0]+pts[3][0])/2,(pts[2][1]+pts[3][1])/2];s+=ln(cx,cy,m[0],m[1],INK,1,'4 3')+tx(cx,cy+24,'72°',{a:'middle',fs:11})+tx(cx-30,cy+38,'r',{it:1})+tx(cx+26,cy+38,'r',{it:1})+tx(cx,m[1]+14,'s',{it:1,a:'middle'})+tx((pts[0][0]+pts[1][0])/2+8,(pts[0][1]+pts[1][1])/2-4,'s',{it:1})+tx((pts[0][0]+pts[4][0])/2-14,(pts[0][1]+pts[4][1])/2-4,'s',{it:1});
 return box(300,220,s,'Regelmäßiges Fünfeck im Umkreis')}
function fig25c(){const pl=P({W:360,H:200,x0:-5,x1:5,y0:-1.2,y1:5.4,l:8,r:8,t:8,b:8}),a=0.25,b=2,fl=x=>a*x*x,gl=x=>-a*x*x+2*b;let d='M'+pl.sx(-2.83)+' '+pl.sy(b);for(let i=0;i<=60;i++){const x=-2.83+5.66*i/60;d+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(gl(x)).toFixed(1)}for(let i=60;i>=0;i--){const x=-2.83+5.66*i/60;d+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(fl(x)).toFixed(1)}
 let t='M'+pl.sx(-2.83)+' '+pl.sy(b);for(let i=0;i<=20;i++){const x=-2.83-1.17*i/20;t+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(gl(x)).toFixed(1)}t+=' L'+pl.sx(-4)+' '+pl.sy(fl(-4));for(let i=20;i>=0;i--){const x=-2.83-1.17*i/20;t+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(fl(x)).toFixed(1)}
 let s='<path d="'+d+' Z" fill="rgba(31,42,68,.25)"/><path d="'+t+' Z" fill="rgba(31,42,68,.25)"/>'+ln(pl.sx(-4.9),pl.sy(0),pl.sx(4.9),pl.sy(0),INK,1.2)+ln(pl.sx(0),pl.sy(-1),pl.sx(0),pl.sy(5.3),INK,1.2)+'<path d="'+pl.path(fl,-4.6,4.6)+'" fill="none" stroke="'+INK+'" stroke-width="1.4" stroke-dasharray="5 4"/><path d="'+pl.path(gl,-4.6,4.6)+'" fill="none" stroke="'+INK+'" stroke-width="1.4" stroke-dasharray="5 4"/><path d="'+pl.path(fl,-2.83,2.83)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(gl,-2.83,2.83)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+ln(pl.sx(-4),pl.sy(fl(-4)),pl.sx(-4),pl.sy(gl(-4)),INK,2)+ln(pl.sx(-4.9),pl.sy(b),pl.sx(4.9),pl.sy(b),INK,1.2,'8 3 2 3')+tx(pl.sx(4.6),pl.sy(b)-6,'h',{it:1,a:'end'})+tx(pl.sx(-3.4),pl.sy(4.7),'f',{it:1})+tx(pl.sx(1.4),pl.sy(4.3),'g',{it:1})+ln(pl.sx(-4.6),pl.sy(0),pl.sx(-4.6),pl.sy(b),INK,1)+tx(pl.sx(-4.8),pl.sy(b/2)+4,'b',{it:1,a:'end'})+tx(pl.sx(0)+5,pl.sy(5.2),'f(x), g(x), h(x)',{fs:10,it:1})+tx(pl.sx(4.9),pl.sy(0)-5,'x',{it:1,a:'end'});
 return box(360,200,s,'Fisch-Logo zwischen f und g, symmetrisch zu h')}

/* ================= 25 Firmenlogos ================= */
T2.push({nr:25,teil:2,title:'Firmenlogos',intro:'',items:[
{id:'25a1',label:'a1',type:'input',gk:'AN 3.3*',
 q:'<b>a)</b> In der nachstehenden Abbildung ist ein Firmenlogo grau markiert dargestellt.'+fig25a()+'Die untere Begrenzungslinie wird durch einen Teil des Graphen der Funktion f beschrieben: f(x) = '+fr(1,8)+' · x<sup>2</sup> – 2<br>Die obere Begrenzungslinie wird durch einen Teil des Graphen der Funktion g beschrieben: g(x) = a · (x<sup>3</sup> – 16 · x) mit a ∈ ℝ<br>An der Stelle x = 4 haben f und g die gleiche Steigung.<br><br><b>1)</b> Berechnen Sie den Parameter a.',
 fields:[IN('<span class="b6">a =</span>','',100,'a',{text:1})],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,1/32,0.0003))return ok('Richtig: 32a = 1, a = 1/32.');if(tol(v,1/16,0.0003))return no('g′(4) = a · (3 · 16 – 16) = 32a, nicht 16a.');if(tol(v,0,1e-9))return no('Gleiche Funktionswerte bei 4 gelten für jedes a. Gefragt ist die gleiche Steigung.');return no('Noch nicht. f′(4) = g′(4).')},
 hints:['Gleiche Steigung heißt f′(4) = g′(4).','f′(x) = x/4, g′(x) = a · (3x² – 16).'],sol:'a = '+fr(1,32),expl:'f′(4) = 1 und g′(4) = 32a. Gleichsetzen: a = 1/32.',
 walk:()=>[{t:'Händisch',html:'<h3>Ableiten und gleichsetzen</h3>'+HANDBTNS,fig:handStep([['f′(x) = '+fr('x',4)+' ⇒ f′(4) = 1',''],['g′(x) = a · (3x<sup>2</sup> – 16) ⇒ g′(4) = 32a',''],['32a = 1 ⇒ a = '+fr(1,32),'']])},{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['f(x):=1/8 x^2 - 2','→ f(x) = x²/8 – 2'],['g(x):=a (x^3 - 16x)','→ g(x) = a(x³ – 16x)'],['Löse(f\'(4) = g\'(4), a)','{a = 1/32}']],[])}]},
{id:'25a2',label:'a2',type:'open',gk:'AN 3.3*',rows:3,ph:'Begründung …',
 q:'Der Punkt (0 | 0) ist ein Wendepunkt des Graphen von g.<br><br><b>2)</b> Begründen Sie, warum der Graph der Funktion g keinen weiteren Wendepunkt haben kann.',
 rub:{min:6,need:1,crit:[{t:'Polynomfunktion 3. Grades hat genau eine Wendestelle / g″ ist linear mit nur einer Nullstelle',any:[/(3\.|dritt\w*)\s*grad\w*[^.]{0,80}(ein\w*|nur|genau)\s*(einen|eine|1)?\s*wende|grad\s*3[^.]{0,80}wende/i,/g\s*(″|''|")[^.]{0,60}(linear|gerade|grad\s*1|ersten\s*grades)/i,/(nur|genau)\s*(eine|1)\s*nullstelle[^.]{0,40}(g\s*(″|''|")|zweit\w*\s*ableitung)|(g\s*(″|''|")|zweit\w*\s*ableitung)[^.]{0,60}(nur|genau)\s*(eine|1)\s*nullstelle/i]}],
  flags:[{re:/symmetr/i,msg:'Die Symmetrie allein reicht nicht. Entscheidend ist: g″ ist linear und hat nur eine Nullstelle.'}]},
 hints:['Welchen Grad hat g?','g″ ist eine lineare Funktion. Wie viele Nullstellen kann sie haben?'],sol:'g ist eine Polynomfunktion 3. Grades. Ihre 2. Ableitung g″ ist linear und hat genau eine Nullstelle, also hat g nur eine Wendestelle.',expl:'g″(x) = a · 6x ist eine Gerade durch den Ursprung. Eine Gerade, die nicht waagrecht ist, hat genau eine Nullstelle. Deshalb gibt es nur einen Wendepunkt, und der liegt bei x = 0.',
 walk:()=>[{t:'Händisch',html:'<h3>Zweite Ableitung</h3>'+HANDBTNS,fig:handStep([['g(x) = a(x<sup>3</sup> – 16x)','Grad 3'],['g″(x) = 6a · x','linear'],['nur eine Nullstelle ⇒ nur ein Wendepunkt','']])}]},
{id:'25b1',label:'b1',type:'input',gk:'AG 4.1*',
 q:'<b>b)</b> Das Logo eines Autoherstellers hat die Form eines regelmäßigen Fünfecks (siehe nachstehende nicht maßstabgetreue Abbildung).'+fig25b()+'<b>1)</b> Berechnen Sie für r = 3 cm den Umfang u dieses regelmäßigen Fünfecks.',
 fields:[IN('<span class="b6">u ≈</span>','cm',90,'u')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,17.63,0.06))return ok('Richtig: u = 5 · 2 · 3 · sin(36°) ≈ 17,6 cm.');if(tol(v,3.53,0.03))return no('Das ist eine Seite s. Der Umfang besteht aus fünf Seiten.');if(tol(v,8.82,0.05))return no('Halbe Seite: 3 · sin(36°). Die ganze Seite ist doppelt so lang.');if(tol(v,15,0.05))return no('Die Seite ist nicht gleich r.');return no('Noch nicht. Die Höhe teilt ein Teildreieck in zwei rechtwinkelige Dreiecke. Rechnen Sie dort mit dem halben Winkel.')},
 hints:['Das Teildreieck mit 72° wird durch die Höhe in zwei rechtwinkelige Dreiecke mit 36° geteilt.','s/2 = 3 · sin(36°).'],sol:'u = 5 · 2 · 3 · sin(36°) ≈ 17,6 cm',expl:'Die halbe Seite liegt dem halben Mittelpunktswinkel 36° gegenüber: s/2 = r · sin(36°) ≈ 1,763 cm. Fünf Seiten: u ≈ 17,6 cm.',
 walk:()=>[{t:'Händisch',html:'<h3>Halbes Teildreieck</h3>'+HANDBTNS,fig:handStep([['72° : 2 = 36°',''],[fr('s',2)+' = 3 · sin(36°) ≈ 1,763','Gegenkathete'],['u = 5 · s ≈ 17,6 cm','']])}]},
{id:'25c1',label:'c1',type:'input',gk:'FA 4.3*',
 q:'<b>c)</b> Im nachstehenden Koordinatensystem ist das Logo eines Fischrestaurants grau markiert dargestellt.'+fig25c()+'Das Logo ist symmetrisch bezüglich des Graphen der konstanten Funktion h mit h(x) = b mit b ∈ ℝ<sup>+</sup>. Die Begrenzungslinien des Logos sind Teile der Graphen der Funktionen f und g (siehe obige Abbildung).<br>Für die Funktion f gilt: f(x) = a · x<sup>2</sup> mit a ∈ ℝ<sup>+</sup><br><br><b>1)</b> Stellen Sie unter Verwendung von a und b eine Funktionsgleichung von g auf.',
 fields:[IN('<span class="b6">g(x) =</span>','',200,'g(x)',{text:1,ph:'mit a, b, x'})],
 grade:a=>{const f=Ex(String((a.v||[])[0]||'').replace(/([ab])(?=[abx(])/g,'$1*'),['a','b','x']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie a, b und x.');const T=[{a:0.5,b:2,x:1},{a:1,b:3,x:-2},{a:2,b:1,x:0.5},{a:0.3,b:5,x:3}],ch=g=>sameF(f,g,T);
   if(ch(V=>-V.a*V.x*V.x+2*V.b))return ok('Richtig: g(x) = –a · x² + 2b.');if(ch(V=>-V.a*V.x*V.x+V.b))return no('Gespiegelt an y = b: Der Scheitel landet bei 2b, nicht bei b.');if(ch(V=>V.a*V.x*V.x+2*V.b))return no('Die Spiegelung dreht auch die Öffnung um: –a.');return no('Noch nicht. Spiegeln an y = b: g(x) = 2b – f(x).')},
 hints:['Spiegeln an der Geraden y = b: Der Abstand nach unten wird zum Abstand nach oben.','g(x) = 2b – f(x).'],sol:'g(x) = –a · x<sup>2</sup> + 2 · b',expl:'Ein Punkt mit Höhe f(x) liegt f(x) – b unter bzw. über h. Gespiegelt landet er bei b – (f(x) – b) = 2b – f(x). Also g(x) = 2b – ax².',
 walk:()=>[{t:'Händisch',html:'<h3>An y = b spiegeln</h3>'+HANDBTNS,fig:handStep([['Abstand zu h: f(x) – b',''],['gespiegelt: b – (f(x) – b) = 2b – f(x)',''],['g(x) = –a · x<sup>2</sup> + 2b','']])}]}
]});

/* ================= 26 Pelletsheizung ================= */
T2.push({nr:26,teil:2,title:'Pelletsheizung',intro:'In Österreichs Haushalten werden verschiedene Heizungsarten wie zum Beispiel die Ölheizung (mit Heizöl als Brennmaterial) oder die Pelletsheizung (mit Pellets – kleine gepresste Holzspäne – als Brennmaterial) eingesetzt.<br>In der nachstehenden Tabelle sind die Jahresdurchschnittspreise für das Heizen mit Heizöl bzw. mit Pellets für die Jahre 2006 und 2019 in Cent pro Kilowattstunde (Cent/kWh) angegeben.<table class="tbl"><tr><th></th><th>2006</th><th>2019</th></tr><tr><td>Heizöl</td><td>6,80</td><td>7,95</td></tr><tr><td>Pellets</td><td>4,40</td><td>4,84</td></tr></table><span style="font-size:12px;opacity:.7">Datenquelle: https://www.propellets.at/haeufige-fragen-und-antworten-zu-pellets [13.10.2021].</span>',items:[
{id:'26a1',label:'a1',type:'input',gk:'AN 1.3*',
 q:'<b>a)</b> <b>1)</b> Berechnen Sie die mittlere Änderungsrate der Jahresdurchschnittspreise für Pellets (in Cent/kWh pro Jahr) für den Zeitraum von 2006 bis 2019.',
 fields:[IN('','Cent/kWh pro Jahr',90,'Änderungsrate')],
 grade:a=>{const v=nPl((a.v||[])[0]);if(tol(v,0.0338,0.0015))return ok('Richtig: (4,84 – 4,40) : 13 ≈ 0,034 Cent/kWh pro Jahr.');if(tol(v,0.44,0.005))return no('Das ist die gesamte Änderung. Pro Jahr: durch 13 Jahre.');if(tol(v,0.1,0.001))return no('Relative Änderung (10 %). Gefragt ist die mittlere Änderungsrate in Cent/kWh pro Jahr.');if(tol(v,0.0367,0.001))return no('Von 2006 bis 2019 sind es 13 Jahre, nicht 12.');return no('Noch nicht. Änderung durch Zeitspanne.')},
 hints:['Mittlere Änderungsrate = Änderung : Zeitspanne.','(4,84 – 4,40) : (2019 – 2006).'],sol:fr('4,84 – 4,40',13)+' ≈ 0,034 Cent/kWh pro Jahr',expl:'Der Pelletspreis stieg in 13 Jahren um 0,44 Cent/kWh, im Mittel um rund 0,034 Cent/kWh pro Jahr.',
 walk:()=>[{t:'Händisch',html:'<h3>Differenzenquotient</h3>'+HANDBTNS,fig:handStep([['Δ Preis = 4,84 – 4,40 = 0,44',''],['Δ t = 2019 – 2006 = 13',''],[fr('0,44',13)+' ≈ 0,034','Cent/kWh pro Jahr']])}]},
{id:'26b1',label:'b1',type:'input',gk:'FA 2.2*',pm:'[0 / ½ / 1 P.]',
 q:'<b>b)</b> Familie Buchner lebt in einem Einfamilienhaus und heizt mit Heizöl. Die Familie überlegt, auf eine Pelletsheizung umzusteigen.<br>Für die geschätzten Gesamtkosten für das Heizen mit Heizöl oder mit Pellets ab dem Jahr 2019 trifft Familie Buchner folgende Annahmen:<br>• Familie Buchner verbraucht pro Jahr rund 15 000 kWh Energie für das Beheizen ihres Hauses.<br>• Der Jahresdurchschnittspreis für das Heizen mit Heizöl (0,0795 €/kWh) und jener für das Heizen mit Pellets (0,0484 €/kWh) bleiben ab dem Jahr 2019 gleich.<br>• Der Umstieg von der Ölheizung zu einer Pelletsheizung kostet einmalig 10.000 €.<br>t … Zeit seit Beginn des Jahres 2019 in Jahren<br>K<sub>Öl</sub>(t) … geschätzte Gesamtkosten für das Heizen mit Heizöl bis zur Zeit t in €<br>K<sub>Pellets</sub>(t) … geschätzte Gesamtkosten für das Heizen mit Pellets bis zur Zeit t in €<br><br><b>1)</b> Stellen Sie auf Basis dieser Annahmen jeweils eine Funktionsgleichung von K<sub>Öl</sub> bzw. von K<sub>Pellets</sub> auf.',
 fields:[IN('<span class="b6">K<sub>Öl</sub>(t) =</span>','',200,'K Öl',{text:1}),IN('<span class="b6">K<sub>Pellets</sub>(t) =</span>','',200,'K Pellets',{text:1})],
 grade:a=>{const T=[{t:0},{t:3},{t:10}],rd=s=>Ex(String(s||'').replace(/(\d)[.\s](?=\d{3}\b)/g,'$1'),['t']),f1=rd((a.v||[])[0]),f2=rd((a.v||[])[1]),A=f1&&sameF(f1,V=>1192.5*V.t,T),B=f2&&sameF(f2,V=>726*V.t+10000,T);
   if(A&&B)return ok('Richtig: K<sub>Öl</sub>(t) = 1 192,5 · t, K<sub>Pellets</sub>(t) = 726 · t + 10 000.');if(f2&&sameF(f2,V=>726*V.t,T))return half((A?'K<sub>Öl</sub> stimmt. ':'')+'Bei den Pellets fehlen die einmaligen 10 000 € für den Umstieg.');if(A)return half('K<sub>Öl</sub> stimmt. Pellets: 15 000 · 0,0484 pro Jahr plus 10 000 einmalig.');if(B)return half('K<sub>Pellets</sub> stimmt. Öl: 15 000 · 0,0795 pro Jahr.');return no('Noch nicht. Jahreskosten = 15 000 kWh · Preis pro kWh.')},
 hints:['Jahreskosten Öl: 15 000 · 0,0795.','Bei Pellets kommen 10 000 € einmalig dazu (Startwert).'],sol:'K<sub>Öl</sub>(t) = 1 192,5 · t, &nbsp; K<sub>Pellets</sub>(t) = 726 · t + 10 000',expl:'Pro Jahr kostet Öl 15 000 · 0,0795 = 1 192,50 €, Pellets 15 000 · 0,0484 = 726 €. Bei den Pellets kommen die Umstiegskosten als Startwert dazu.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei lineare Modelle</h3>'+HANDBTNS,fig:handStep([['Öl: 15 000 · 0,0795 = 1 192,5 €/Jahr','K<sub>Öl</sub>(t) = 1 192,5t'],['Pellets: 15 000 · 0,0484 = 726 €/Jahr',''],['K<sub>Pellets</sub>(t) = 726t + 10 000','Umstieg als Startwert']])}]},
{id:'26b2',label:'b2',type:'input',gk:'AG 2.2*',
 q:'<b>2)</b> Ermitteln Sie den Zeitpunkt t<sub>1</sub>, zu dem die geschätzten Gesamtkosten für Familie Buchner für das Heizen mit Pellets gleich groß sind wie die geschätzten Gesamtkosten für das Heizen mit Heizöl.',
 fields:[IN('<span class="b6">t<sub>1</sub> ≈</span>','Jahre',90,'t1')],
 grade:a=>{const v=nPl((a.v||[])[0]);if(tol(v,21.44,0.06))return ok('Richtig: 1 192,5 · t = 726 · t + 10 000, t₁ ≈ 21,4 Jahre.');if(tol(v,8.39,0.05))return no('Die Pelletskosten pro Jahr gehören auch in die Gleichung.');return no('Noch nicht. K<sub>Öl</sub>(t₁) = K<sub>Pellets</sub>(t₁).')},
 hints:['Gleichsetzen: 1 192,5t = 726t + 10 000.','466,5t = 10 000.'],sol:'t<sub>1</sub> ≈ 21,4 Jahre',expl:'Pellets sparen jedes Jahr 466,50 €. Bis die 10 000 € Umstiegskosten wieder hereinkommen, dauert es rund 21,4 Jahre.',
 walk:()=>[{t:'Grafik',html:'<h3>Wo sich die Geraden schneiden</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:30,y0:0,y1:36000});const go=()=>anim(1600,k=>{const tt=30*Math.min(1,k*1.2);let s=pl.axes([5,10,15,20,25,30],[10000,20000,30000],'t in Jahren','€')+'<path d="'+pl.path(t=>1192.5*t,0,tt)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><path d="'+pl.path(t=>726*t+10000,0,tt)+'" fill="none" stroke="'+WH+'" stroke-width="3"/>';if(k>.8)s+=ln(pl.sx(21.44),pl.sy(25562),pl.sx(21.44),pl.sy(0),AM,2.5,'5 4')+T(pl.sx(21.44),pl.sy(28500),'t₁ ≈ 21,4',AM,{a:'middle',w:700})+T(pl.sx(27),pl.sy(33500),'Öl',CY,{a:'middle'})+T(pl.sx(27),pl.sy(25500),'Pellets',WH,{a:'middle'});el.innerHTML=SV('Kostengeraden Öl und Pellets',s)});go();return go}},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Löse(1192.5t = 726t + 10000, t)','{t = 21.44}']],[])}]},
{id:'26c1',label:'c1',type:'input',gk:'AN 3.3*',
 q:'<b>c)</b> Die Anzahl der Pelletsheizungen in Österreich kann für den Zeitraum von 1997 bis 2019 modellhaft durch die nachstehende Gleichung beschrieben werden.<div class="formula">A(t) = '+fr('147 130','1 + 31 · e<sup>–0,28 · t</sup>')+'</div>t … Zeit seit Beginn des Jahres 1997 in Jahren<br>A(t) … Anzahl der Pelletsheizungen in Österreich zur Zeit t in 1 000 Stück<br><br><b>1)</b> Ermitteln Sie für den Zeitraum von 1997 bis 2019 dasjenige Jahr, in dem gemäß diesem Modell die momentane Änderungsrate der Anzahl der Pelletsheizungen in Österreich am größten war.',
 fields:[IN('Jahr:','',80,'Jahr')],
 grade:a=>{const v=nPl((a.v||[])[0]);if(v===2009)return ok('Richtig: A″(t) = 0 bei t ≈ 12,26, also im Jahr 2009.');if(v===2019)return no('Am Ende ist die Anzahl am größten, aber nicht ihre Änderungsrate. Gesucht ist die Wendestelle.');if(tol(v,12.26,0.05))return no('t ≈ 12,26 stimmt. Gefragt ist das Jahr: 1997 + 12,26.');if(v===2010)return no('t ≈ 12,26 liegt noch im 13. Jahr. t = 0 ist der Beginn von 1997.');return no('Noch nicht. Größte Änderungsrate: A″(t) = 0.')},
 hints:['Größte momentane Änderungsrate: Extremstelle von A′, also Wendestelle von A.','A″(t) = 0 lösen (Technologie), dann 1997 + t.'],sol:'A″(t) = 0 ⇒ t ≈ 12,26, also im Jahr 2009',expl:'Die Kurve ist ein logistisches Wachstum. Am steilsten ist sie an der Wendestelle t ≈ 12,26. Gezählt ab Beginn 1997 liegt das im Jahr 2009.',
 walk:()=>[{t:'Grafik',html:'<h3>Steilste Stelle</h3>'+RP,fig:el=>{const A=t=>147130/(1+31*Math.exp(-0.28*t)),pl=gdark(0,0,{x0:0,x1:22,y0:0,y1:160000});const go=()=>anim(1600,k=>{let s=pl.axes([5,10,15,20],[50000,100000,150000],'t','A(t)')+'<path d="'+pl.path(A,0,Math.max(.3,22*Math.min(1,k*1.3)))+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';if(k>.75){const t0=12.26,y0=A(t0),m=0.28*147130/4;s+=ln(pl.sx(t0-4),pl.sy(y0-4*m),pl.sx(t0+4),pl.sy(y0+4*m),AM,2.5)+'<circle cx="'+pl.sx(t0)+'" cy="'+pl.sy(y0)+'" r="6" fill="'+AM+'"/>'+T(pl.sx(t0)+10,pl.sy(y0)+20,'Wendestelle t ≈ 12,3',AM)}el.innerHTML=SV('Logistische Kurve mit Wendetangente',s)});go();return go}},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['A(t):=147130/(1 + 31 e^(-0.28t))','→'],['NLöse(A\'\'(t) = 0, t)','{t = 12.26}'],['1997 + 12.26','2009.26']],['Beginn 1997 plus 12,26 Jahre liegt im Jahr 2009.'])}]}
]});

/* ================= 27 Beschleunigungstest ================= */
function fig27(mark){const pl=P({W:400,H:240,x0:-1,x1:39,y0:-12,y1:225,l:36,r:10,t:10,b:22});let s='';for(let x=0;x<=38;x+=2)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(210),GRID,0.8);for(let y=0;y<=210;y+=10)s+=ln(pl.sx(0),pl.sy(y),pl.sx(38),pl.sy(y),GRID,0.8);
 s+=ln(pl.sx(0),pl.sy(0),pl.sx(38.6),pl.sy(0),INK,1.2)+ln(pl.sx(0),pl.sy(0),pl.sx(0),pl.sy(220),INK,1.2)+[0,4,8,12,16,20,24,28,32,36].map(x=>tx(pl.sx(x),pl.sy(0)+13,x,{a:'middle',fs:9})).join('')+[50,100,150,200].map(y=>tx(pl.sx(0)-4,pl.sy(y)+3,y,{a:'end',fs:9})).join('')+'<path d="'+pl.path(v27,0,35,240)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/><circle cx="'+pl.sx(2)+'" cy="'+pl.sy(50)+'" r="3.5" fill="'+INK+'"/>'+tx(pl.sx(2.4),pl.sy(42),'(2 | 50)',{fs:10})+tx(pl.sx(16),pl.sy(184),'v',{it:1})+tx(pl.sx(38.5),pl.sy(0)-5,'t in s',{a:'end',fs:9})+tx(pl.sx(0)+5,pl.sy(218),'v(t) in km/h',{fs:9});
 if(mark)s+=ln(pl.sx(0),pl.sy(118),pl.sx(5.45),pl.sy(118),OKC,1.8,'4 3')+ln(pl.sx(5.45),pl.sy(118),pl.sx(5.45),pl.sy(0),OKC,1.8,'4 3')+'<circle cx="'+pl.sx(5.45)+'" cy="'+pl.sy(118)+'" r="4.5" fill="'+OKC+'"/>';
 return box(400,240,s,'Zeit-Geschwindigkeit-Funktion v des Sportwagens')}
T2.push({nr:27,teil:2,title:'Beschleunigungstest',intro:'Bei einem Beschleunigungstest wird ein Fahrzeug aus dem Stillstand (Anfangsgeschwindigkeit = 0 km/h) beschleunigt.<br>In der nachstehenden Abbildung ist der Graph der Zeit-Geschwindigkeit-Funktion v für einen Beschleunigungstest mit einem Sportwagen dargestellt. Dabei bewegt sich der Sportwagen t Sekunden nach Beginn des Beschleunigungsvorgangs mit der Geschwindigkeit v(t) in km/h.'+fig27(),items:[
{id:'27a1',label:'a1',type:'input',gk:'FA 2.6*',
 q:'<b>a)</b> Es wird angenommen, dass die Geschwindigkeit v<sub>1</sub> des Sportwagens im Zeitintervall [0; 2] direkt proportional zur Zeit t ist (t in s, v<sub>1</sub>(t) in km/h).<br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von v<sub>1</sub> auf.',
 fields:[IN('<span class="b6">v<sub>1</sub>(t) =</span>','',160,'v1(t)',{text:1})],
 grade:a=>{const f=Ex((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie t.');const T=[{t:0.5},{t:1},{t:2}],ch=g=>sameF(f,g,T);if(ch(V=>25*V.t))return ok('Richtig: v₁(t) = 25 · t.');if(ch(V=>50*V.t))return no('Bei t = 2 muss 50 herauskommen: k = 50 : 2.');if(ch(V=>V.t/25))return no('Direkt proportional: v₁(t) = k · t mit k = 25.');return no('Noch nicht. v₁(t) = k · t durch (2 | 50).')},
 hints:['Direkt proportional: v₁(t) = k · t.','Punkt (2 | 50): k = 50 : 2.'],sol:'v<sub>1</sub>(t) = 25 · t',expl:'Eine direkt proportionale Funktion ist eine Gerade durch den Ursprung. Durch (2 | 50) ist die Steigung 25.',
 walk:()=>[{t:'Händisch',html:'<h3>Gerade durch den Ursprung</h3>'+HANDBTNS,fig:handStep([['v<sub>1</sub>(t) = k · t',''],['50 = k · 2 ⇒ k = 25',''],['v<sub>1</sub>(t) = 25t','']])}]},
{id:'27b1',label:'b1',type:'input',gk:'FA 4.3*',
 q:'<b>b)</b> Bei einer anderen Modellierung kann die Geschwindigkeit des Sportwagens im Zeitintervall [0; 20] in Abhängigkeit von der Zeit t durch die Funktion v<sub>2</sub> beschrieben werden.<div class="formula">v<sub>2</sub>(t) = –0,001 · t<sup>4</sup> + 0,078 · t<sup>3</sup> – 2,23 · t<sup>2</sup> + 32 · t</div>t … Zeit in s<br>v<sub>2</sub>(t) … Geschwindigkeit zur Zeit t in km/h<br><br><b>1)</b> Berechnen Sie mithilfe von v<sub>2</sub> den Zeitpunkt t<sub>2</sub> ∈ [0; 20], zu dem die Geschwindigkeit des Sportwagens 130 km/h beträgt.',
 fields:[IN('<span class="b6">t<sub>2</sub> ≈</span>','s',80,'t2')],
 grade:a=>{const v=nPl((a.v||[])[0]);if(tol(v,6.22,0.03))return ok('Richtig: t₂ ≈ 6,2 s.');if(tol(v,130,0.01))return no('130 ist die Geschwindigkeit. Gesucht ist die Zeit.');return no('Noch nicht. v₂(t) = 130 mit Technologie lösen, Lösung in [0; 20].')},
 hints:['Gleichung v₂(t) = 130.','GeoGebra: NLöse(v2(t) = 130, t), nur die Lösung zwischen 0 und 20.'],sol:'t<sub>2</sub> ≈ 6,2 s',expl:'Die Gleichung vierten Grades löst man mit Technologie. Im Intervall [0; 20] gibt es eine Lösung, t₂ ≈ 6,22 s.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['v2(t):=-0.001t^4 + 0.078t^3 - 2.23t^2 + 32t','→'],['NLöse(v2(t) = 130, t=5)','{t = 6.22}']],['Der Startwert 5 sorgt für die Lösung im gesuchten Bereich.'])}]},
{id:'27c1',label:'c1',type:'input',gk:'AG 2.5*',
 q:'<b>c)</b> Die Geschwindigkeit-Beschleunigung-Funktion a ordnet jeder Geschwindigkeit v ∈ [80; 160] des Sportwagens näherungsweise die entsprechende Beschleunigung a(v) zu.<div class="formula">a(v) = 0,0003 · v<sup>2</sup> + b · v + c &nbsp; mit b, c ∈ ℝ</div>v … Geschwindigkeit in km/h<br>a(v) … Beschleunigung bei der Geschwindigkeit v in m/s<sup>2</sup><br>In der nachstehenden Tabelle sind zwei Beschleunigungswerte angeführt.<table class="tbl"><tr><td>v in km/h</td><td>80</td><td>160</td></tr><tr><td>a(v) in m/s²</td><td>6,7</td><td>1,4</td></tr></table><b>1)</b> Ermitteln Sie b und c.',
 fields:[IN('<span class="b6">b =</span>','',100,'b'),IN('<span class="b6">c =</span>','',100,'c')],
 grade:a=>{const x=nPl((a.v||[])[0]),y=nPl((a.v||[])[1]);if(tol(x,-0.13825,0.0002)&&tol(y,15.84,0.01))return ok('Richtig: b = –0,13825, c = 15,84.');if(tol(x,-0.13825,0.0002))return no('b stimmt, c noch nicht. Den Punkt gibt es nur für beide Werte.');if(tol(y,15.84,0.01))return no('c stimmt, b noch nicht. Den Punkt gibt es nur für beide Werte.');return no('Noch nicht. Zwei Gleichungen: a(80) = 6,7 und a(160) = 1,4.')},
 hints:['a(80) = 6,7: 1,92 + 80b + c = 6,7.','a(160) = 1,4: 7,68 + 160b + c = 1,4.'],sol:'b = –0,13825, c = 15,84',expl:'Aus beiden Bedingungen ergibt sich das lineare Gleichungssystem 80b + c = 4,78 und 160b + c = –6,28. Subtrahieren: 80b = –11,06.',
 walk:()=>[{t:'Händisch',html:'<h3>Gleichungssystem</h3>'+HANDBTNS,fig:handStep([['I: 80b + c = 6,7 – 1,92 = 4,78',''],['II: 160b + c = 1,4 – 7,68 = –6,28',''],['II – I: 80b = –11,06 ⇒ b = –0,13825; c = 15,84','']])},{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['a(v):=0.0003v^2 + b v + c','→'],['Löse({a(80) = 6.7, a(160) = 1.4}, {b, c})','{{b = -0.13825, c = 15.84}}']],[])}]},
{id:'27c2',label:'c2',type:'input',gk:'FA 1.4*',
 q:'<b>2)</b> Ermitteln Sie mithilfe der Funktion a und der Abbildung im Einleitungstext den Zeitpunkt t<sub>3</sub>, zu dem die Beschleunigung 3,7 m/s<sup>2</sup> beträgt.',
 fields:[IN('<span class="b6">t<sub>3</sub> ≈</span>','s',80,'t3')],
 grade:a=>{const v=nPl((a.v||[])[0]);if(v>=4&&v<=6)return ok('Richtig: a(v) = 3,7 bei v ≈ 118 km/h, laut Graph bei t ≈ 5,5 s.');if(tol(v,118.05,0.5))return no('118 km/h ist die Geschwindigkeit. Lesen Sie dazu im Graphen die Zeit ab.');if(tol(v,342.8,1))return no('Diese Lösung liegt außerhalb von [80; 160].');return no('Noch nicht. Erst a(v) = 3,7 nach v lösen, dann im Graphen t zu dieser Geschwindigkeit ablesen.')},
 hints:['a(v) = 3,7 lösen, nur v ∈ [80; 160] zählt.','Bei v ≈ 118 km/h im Graphen waagrecht hinüber und senkrecht hinunter.'],sol:'v<sub>3</sub> ≈ 118,05 km/h, abgelesen t<sub>3</sub> ≈ 5,5 s',solFig(d){d.innerHTML=fig27(true)},expl:'Die Gleichung a(v) = 3,7 hat im Intervall [80; 160] die Lösung v ≈ 118 km/h. Im Graphen erreicht der Wagen diese Geschwindigkeit nach etwa 5,5 s. Toleriert wird alles von 4 bis 6 s.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>Geschwindigkeit finden</h3>'+CASBTN,fig:casStep([['Löse(0.0003v^2 - 0.13825v + 15.84 = 3.7, v)','{v = 118.05, v = 342.78}']],['Nur 118,05 liegt in [80; 160].'])},
  {t:'Grafik',html:'<h3>Im Graphen ablesen</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:38,y0:0,y1:215});const go=()=>anim(1600,k=>{let s=pl.axes([4,8,12,16,20,24,28,32,36],[50,100,150,200],'t in s','v in km/h')+'<path d="'+pl.path(v27,0,35)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';const tx1=5.45*Math.min(1,k*1.6);s+=ln(pl.sx(0),pl.sy(118),pl.sx(Math.max(0.01,tx1)),pl.sy(118),AM,2.5,'5 4');if(k>.62)s+=ln(pl.sx(5.45),pl.sy(118),pl.sx(5.45),pl.sy(118*(1-Math.min(1,(k-.62)*3))),AM,2.5,'5 4');if(k>.9)s+=T(pl.sx(5.45)+8,pl.sy(14),'t₃ ≈ 5,5 s',AM,{w:700});el.innerHTML=SV('Ablesen bei 118 km/h',s)});go();return go}}]}
]});

/* ================= 28 Würfelspiel ================= */
T2.push({nr:28,teil:2,title:'Würfelspiel',intro:'Bei einem Würfelspiel werden fünf sechsflächige Würfel gleichzeitig geworfen. Bei jedem der Würfel treten die Augenzahlen 1, 2, 3, 4, 5 und 6 mit gleicher Wahrscheinlichkeit auf. Die fünf Würfel werden unabhängig voneinander geworfen. Die Ergebnisse der Würfe sind voneinander unabhängig.<br>Nachstehend sind drei mögliche Ereignisse beschrieben.<table class="tbl"><tr><td><b>Grande</b></td><td style="text-align:left">Eine beliebige Augenzahl tritt fünfmal auf, z. B. 4, 4, 4, 4, 4.</td></tr><tr><td><b>Full House</b></td><td style="text-align:left">Eine beliebige Augenzahl tritt genau dreimal auf. Eine andere beliebige Augenzahl tritt genau zweimal auf, z. B. 1, 1, 1, 4, 4.</td></tr><tr><td><b>Straße</b></td><td style="text-align:left">Die Augenzahlen 1, 2, 3, 4, 5 oder 2, 3, 4, 5, 6 treten jeweils genau einmal auf.</td></tr></table>',items:[
{id:'28a1',label:'a1',type:'input',gk:'WS 2.3*',
 q:'<b>a)</b> <b>1)</b> Ermitteln Sie die Wahrscheinlichkeit für ein Grande, wenn die fünf Würfel einmal geworfen werden.',
 fields:[IN('<span class="b6">P ≈</span>','',110,'P',{text:1})],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,1/1296,0.00002))return ok('Richtig: (1/6)⁴ = 1/1 296 ≈ 0,00077.');if(tol(v,1/7776,0.000005))return no('Das wäre ein Grande mit einer bestimmten Augenzahl. Es darf jede der 6 Augenzahlen sein.');return no('Noch nicht. Der erste Würfel ist beliebig, die anderen vier müssen gleich sein.')},
 hints:['Der erste Würfel legt die Augenzahl fest.','Die vier anderen müssen dasselbe zeigen: (1/6)⁴.'],sol:'P = ('+fr(1,6)+')<sup>4</sup> = '+fr(1,'1 296')+' ≈ 0,00077',expl:'Egal was der erste Würfel zeigt, die übrigen vier müssen diese Zahl treffen, je mit 1/6. Alternativ: 6 · (1/6)⁵.',
 walk:()=>[{t:'Händisch',html:'<h3>Pfadregel</h3>'+HANDBTNS,fig:handStep([['1. Würfel: beliebig (Wahrscheinlichkeit 1)',''],['4 weitere gleich: ('+fr(1,6)+')<sup>4</sup>',''],['P = '+fr(1,'1 296')+' ≈ 0,00077','oder 6 · ('+fr(1,6)+')<sup>5</sup>']])}]},
{id:'28a2',label:'a2',type:'input',gk:'WS 2.3*',pm:'[0 / ½ / 1 P.]',
 q:'Es wurden die Augenzahlen 2, 2, 2, 4 und 5 geworfen. Bei einem zweiten Wurf werden nur die beiden Würfel mit den Augenzahlen 4 und 5 erneut geworfen, die anderen drei Würfel bleiben liegen.<br>Die Wahrscheinlichkeit, mit diesem zweiten Wurf ein Grande zu erhalten, beträgt p<sub>1</sub>.<br>Die Wahrscheinlichkeit, mit diesem zweiten Wurf ein Full House zu erhalten, beträgt p<sub>2</sub>.<br><br><b>2)</b> Ermitteln Sie die zwei Wahrscheinlichkeiten p<sub>1</sub> und p<sub>2</sub>.',
 fields:[IN('<span class="b6">p<sub>1</sub> =</span>','',100,'p1',{text:1}),IN('<span class="b6">p<sub>2</sub> =</span>','',100,'p2',{text:1})],
 grade:a=>{const x=vF((a.v||[])[0]),y=vF((a.v||[])[1]),A=tol(x,1/36,0.0006),B=tol(y,5/36,0.0006);if(A&&B)return ok('Richtig: p₁ = 1/36, p₂ = 5/36.');if(A&&tol(y,6/36,0.0006))return half('p₁ stimmt. Zwei Zweier wären ein Grande, kein Full House: 5 statt 6 Paare.');if(A)return half('p₁ stimmt. Full House: beide Würfel gleich, aber nicht 2.');if(B)return half('p₂ stimmt. Grande: beide Würfel zeigen 2.');return no('Noch nicht. Die drei Zweier bleiben liegen, es kommt nur auf die zwei neuen Würfel an.')},
 hints:['Grande: beide neuen Würfel zeigen 2.','Full House: beide neuen Würfel zeigen dieselbe Zahl, aber nicht 2.'],sol:'p<sub>1</sub> = '+fr(1,36)+' ≈ 0,028, &nbsp; p<sub>2</sub> = '+fr(5,36)+' ≈ 0,139',expl:'Für ein Grande müssen beide Würfel eine 2 zeigen: (1/6)². Für ein Full House müssen beide gleich sein und nicht 2: 5 von 36 gleich wahrscheinlichen Paaren.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Würfel, 36 Paare</h3>'+HANDBTNS,fig:handStep([['Grande: (2, 2) ⇒ p<sub>1</sub> = '+fr(1,36),''],['Full House: (1,1), (3,3), (4,4), (5,5), (6,6)','5 Paare'],['p<sub>2</sub> = '+fr(5,36),'']])}]},
{id:'28b1',label:'b1',type:'open',gk:'WS 2.4*',rows:2,ph:'Ereignis in Worten …',
 q:'<b>b)</b> Für die Wahrscheinlichkeit für ein Ereignis E bei einem Wurf mit fünf Würfeln gilt:<div class="formula">P(E) = 6 · ['+binom(5,4)+' · ('+fr(1,6)+')<sup>4</sup> · '+fr(5,6)+']</div><b>1)</b> Beschreiben Sie ein mögliches Ereignis E im gegebenen Sachzusammenhang.',
 rub:{min:5,need:1,crit:[{t:'eine (beliebige) Augenzahl tritt genau viermal auf',any:[/(genau|exakt)\s*(vier|4)\s*(mal|-mal|würfel)|(vier|4)[^.]{0,25}(gleich|selbe|dieselbe)[^.]{0,25}(augenzahl|zahl)[^.]{0,40}(fünft|5\.|andere)|(vierling|poker)/i,/(augenzahl|zahl)[^.]{0,40}(genau\s*)?(vier|4)\s*-?\s*mal/i]}],
  flags:[{re:/(mindestens|wenigstens)\s*(vier|4)/i,msg:'Der Faktor 5/6 heißt: Der fünfte Würfel zeigt etwas anderes, also genau viermal.'},{re:/(eine\s*bestimmte|die\s*zahl\s*\d)/i,msg:'Der Faktor 6 heißt: Es darf jede der sechs Augenzahlen sein.'}]},
 hints:['(5 über 4) · (1/6)⁴ · 5/6: genau 4 Treffer bei 5 Würfeln.','Der Faktor 6: Die Augenzahl ist beliebig.'],sol:'Eine (beliebige) Augenzahl tritt genau viermal auf.',expl:'Binomialstruktur: von 5 Würfeln genau 4 mit derselben Augenzahl, der fünfte anders. Der Faktor 6 läuft über alle möglichen Augenzahlen.',
 walk:()=>[{t:'Ausdruck lesen',html:'<h3>Baustein für Baustein</h3>'+HANDBTNS,fig:handStep([[binom(5,4)+' · ('+fr(1,6)+')<sup>4</sup> · '+fr(5,6),'genau 4 von 5 zeigen eine bestimmte Zahl'],['6 · […]','für jede der 6 Augenzahlen'],['E: eine Augenzahl genau viermal','']])}]},
{id:'28c1',label:'c1',type:'input',gk:'WS 3.1*',
 q:'<b>c)</b> Die Wahrscheinlichkeit für eine Straße liegt bei einem Wurf mit den fünf Würfeln bei rund 3,09 %. Die Wahrscheinlichkeit für ein Full House liegt bei einem Wurf mit den fünf Würfeln bei rund 3,86 %.<br>Franz würfelt einmal mit allen fünf Würfeln. Anna gibt Franz 40 Euro, wenn er eine Straße oder ein Full House erhält. In allen anderen Fällen bekommt Anna von Franz x Euro.<br><br><b>1)</b> Ermitteln Sie x so, dass die zu erwartenden Beträge, die Anna und Franz einander auszahlen, annähernd gleich sind.',
 fields:[IN('<span class="b6">x ≈</span>','Euro',90,'x')],
 grade:a=>{const v=nPl((a.v||[])[0]);if(tol(v,2.99,0.03))return ok('Richtig: 40 · 0,0695 = x · 0,9305, x ≈ 2,99 €.');if(tol(v,2.78,0.03))return no('x · 0,9305 muss gleich 40 · 0,0695 sein, nicht x = 40 · 0,0695.');if(tol(v,1.24,0.03)||tol(v,1.54,0.03))return no('Straße und Full House zählen beide.');return no('Noch nicht. Erwartungswert für Franz gleich Erwartungswert für Anna.')},
 hints:['P(Franz gewinnt) = 0,0309 + 0,0386 = 0,0695.','40 · 0,0695 = x · 0,9305.'],sol:'x ≈ 2,99 Euro',expl:'Fair heißt: Im Mittel zahlt jede Seite gleich viel. 40 € mit 6,95 % gegen x € mit 93,05 %. x ≈ 2,99 €.',
 walk:()=>[{t:'Händisch',html:'<h3>Faires Spiel</h3>'+HANDBTNS,fig:handStep([['P(Franz bekommt 40 €) = 0,0695',''],['P(Anna bekommt x €) = 0,9305',''],['40 · 0,0695 = x · 0,9305 ⇒ x ≈ 2,99 €','']])}]}
]});

window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2022-09']={id:'2022-09',date:'20.09.2022',kind:'Nebentermin',tasks:[].concat(window.T1_2022_09.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 20.09.2022 (OpenMath). */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const f13=x=>3/32*x*x*(x+2)*(4-x),f16=x=>x*(x-6)*(x-6)/16,fp16=x=>(3*x*x-24*x+36)/16;
const E={
A1:{steps:[{t:'Mengen ineinander',m:'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ'},{t:'Richtige Aussagen',m:'ℤ ⊂ ℚ, &nbsp; irrational ⊂ ℝ',x:'Jede ganze Zahl ist ein Bruch mit Nenner 1.'}]},
A2:{steps:[{t:'Wer zahlt was?',m:'Erwachsene x, Studierende x · (1 – '+fr('p',100)+'), Kinder und Jugendliche 0'},{t:'Summe',m:'G = E · x + S · x · (1 – '+fr('p',100)+')'}]},
A3:{steps:[{t:'Ein Drittel',m:'m = '+fr(1,3)+' · (k + m) ⇔ k + m = 3m'},{t:'Um 47 größer',m:'k = m + 47 ⇔ m = k – 47'}]},
A4:{viz:h=>B(h,{W:340,H:230,x0:-1,x1:14,y0:-2,y1:6.5,label:'Punkte und Vektoren',init:V=>{V.axes([2,4,6,8,10,12],[-2,2,4,6],'x','y');[[1,4],[5,5],[7,1]].forEach(p=>V.pt(p[0],p[1],{c:INK,an:''}))}}),steps:[
 {t:'C – A',m:'(6 | –3) = 3 · '+vec('v'),a:V=>{V.arrow(1,4,7,1,{c:PEN,w:3})}},
 {t:'C – B',m:'(2 | –4) = –2 · '+vec('w'),a:V=>V.arrow(5,5,7,1,{c:HI,w:3})}]},
A5:{steps:[{t:'Basisvektoren',m:'a = '+vec('AB')+', d = '+vec('AD')},{t:'Prüfen',m:'½(a + d) + ½(d – a) = d',x:'Und ½ '+vec('AD')+' = –½ '+vec('CB')+', weil '+vec('CB')+' = –d.'}]},
A6:{steps:[{t:'Stützpunkt',m:'P = (2 | –4 | 9)'},{t:'Normale Richtung',m:'(4 | –4 | 2) · (1 | 1 | 0) = 0',x:'Jeder Vektor mit Skalarprodukt 0 passt.'}]},
A7:{viz:h=>B(h,{W:280,H:220,x0:0,x1:8,y0:0,y1:7,label:'F(m)',init:V=>{V.axes([2,4,6,8],[2,4,6],'m','F');V.pt(5,3,{c:INK,an:'',lab:'A'})}}),steps:[
 {t:'Typ',m:'F(m) = '+fr('v<sup>2</sup>','r')+' · m',x:'Direkt proportional.'},
 {t:'Gerade durch 0 und A',a:V=>V.line(0,0,8,4.8,{c:PEN,w:3})}]},
A8:{steps:[{t:'Gerade und Parabel',m:'linear → D, Grad 2 → B'},{t:'Exponential und Sinus',m:'Exponential → F, Sinus → C',x:'F nähert sich der x-Achse, C schwingt.'}]},
A9:{viz:h=>B(h,{W:320,H:220,x0:0,x1:2200,y0:-2200,y1:4600,label:'E und G',init:V=>{V.axes([500,1000,1500,2000],[-2000,2000,4000],'x','');V.path(x=>2*x,0,2200,{an:'',c:GR});V.path(x=>1.5*x-1800,0,2200,{an:'',c:GR})}}),steps:[
 {t:'Preis',m:'Steigung von E: 2 €/kg',a:V=>V.pt(1000,2000,{c:PEN})},
 {t:'Fixkosten',m:'G(0) = –1 800 ⇒ 1 800 €',a:V=>V.pt(0,-1800,{c:HI})}]},
A10:{steps:[{t:'Gesamtarbeit',m:'4 · 24 = 96 Maschinenminuten'},{t:'Aufteilen',m:'f(n) = '+fr(96,'n')}]},
A11:{viz:h=>B(h,{W:300,H:200,x0:0,x1:12,y0:0,y1:4300,label:'Verdopplung in 11 Tagen',init:V=>V.axes([2,4,6,8,10],[2000,4000],'Tage','')}),steps:[
 {t:'Verdopplung',m:'a<sup>11</sup> = 2',a:V=>V.path(t=>2000*Math.pow(2,t/11),0,11,{c:PEN})},
 {t:'Faktor',m:'a = 2<sup>1/11</sup> ≈ 1,065 ⇒ 6,5 %'}]},
A12:{viz:h=>B(h,{W:300,H:190,x0:0,x1:6.3,y0:-2.4,y1:2.4,label:'a · sin(b · x)',init:V=>{V.axes([1,2,3,4,5,6],[-2,-1,1,2],'x','');V.path(x=>Math.sin(x),0,6.3,{an:'',c:GR})}}),steps:[
 {t:'a größer',m:'Spanne 2a wächst',a:V=>V.path(x=>2*Math.sin(x),0,6.3,{c:PEN})},
 {t:'b größer',m:'Periode '+fr('2π','b')+' schrumpft',a:V=>V.path(x=>Math.sin(2*x),0,6.3,{c:HI})}]},
A13:{viz:h=>B(h,{W:300,H:230,x0:-3,x1:5,y0:-2,y1:5,label:'f',init:V=>{V.axes([-2,2,4],[2,4],'x','f(x)');V.path(f13,-2.5,4.25,{an:''})}}),steps:[
 {t:'Ablesen',m:'f(2) = 3, &nbsp; f(4) = 0',a:V=>{V.pt(2,3,{c:PEN});V.pt(4,0,{c:PEN})}},
 {t:'Relativ',m:fr('0 – 3',3)+' = –1'}]},
A14:{steps:[{t:'Differenzenquotient',m:fr('f(100) – f(0)',100)+' = mittlere Änderung pro Woche'},{t:'Deutung',m:'durchschnittlich 35 weniger pro Woche'}]},
A15:{steps:[{t:'Kettenregel',m:'g′(x) = a · k · f′(k · x)'},{t:'Einsetzen',m:'g′(0) = a · k · f′(0) = 2ak'}]},
A16:{viz:h=>B(h,{W:300,H:200,x0:0,x1:9,y0:-1.5,y1:4.5,label:'f und f′',init:V=>{V.axes([2,4,6,8],[1,2,3,4],'x','');V.path(f16,0,9,{an:''})}}),steps:[
 {t:'f′',m:'Parabel mit Tiefpunkt bei 4',x:'Links von 4 fällt f′.',a:V=>V.path(fp16,0,9,{c:PEN})},
 {t:'Stammfunktion',m:'f(6) = 0 ohne Vorzeichenwechsel',x:'F hat bei 6 eine Sattelstelle.',a:V=>V.pt(6,0,{c:HI})}]},
A17:{viz:h=>B(h,{W:300,H:200,x0:-4,x1:5,y0:-3,y1:5,label:'f′ zu Max bei –2 und Min bei 2',init:V=>V.axes([-2,2,4],[2,4],'x','')}),steps:[
 {t:'Nullstellen von f′',m:'f′(–2) = f′(2) = 0',a:V=>{V.path(x=>(x*x-4)/2,-3.6,4.4,{c:PEN});V.pt(-2,0,{c:HI});V.pt(2,0,{c:HI})}},
 {t:'Bei 4',m:'f′(4) &gt; 0',a:V=>V.pt(4,6,{c:HI})}]},
A18:{steps:[{t:'Integral',m:'∫<sub>0</sub><sup>3</sup> f(t) dt',x:'Zunahme der Fläche in den ersten 3 h.'},{t:'Plus Anfangsfläche',m:'5 + Zunahme',x:'Bedeckte Fläche nach 3 h in μm².'}]},
A19:{steps:[{t:'Fläche = Anzahl',m:'10 · 5 + 10 · 8 + 20 · 3'},{t:'Summe',m:'50 + 80 + 60 = 190'}]},
A20:{steps:[{t:'Gesamtpunkte',m:'16 · 38,5 + 41 + 47 = 704'},{t:'Mittel',m:fr(704,18)+' ≈ 39,1'}]},
A21:{steps:[{t:'11 Werte',m:'Median = 6. Wert = 3 200'},{t:'Folgerung',m:'eine Person genau 3 200 €, mindestens 6 höchstens 3 200 €'}]},
A22:{steps:[{t:'Anteil vom Anteil',m:'0,87 · 0,03'},{t:'Ergebnis',m:'0,0261 = 2,61 %'}]},
A23:{steps:[{t:'Symmetrie',m:binom9()},{t:'Ergebnis',m:'a = 9 – b'}]},
A24:{steps:[{t:'Mitte',m:'E(X) = 4 &lt; E(Y) = 5',x:'Beide Verteilungen sind symmetrisch.'},{t:'Streuung',m:'σ(X) &gt; σ(Y)',x:'X hat viel Gewicht am Rand.'}]}
};
function binom9(){return PK.binom(9,'k')+' = '+PK.binom(9,'9 – k')}
const TD=window.TERMDATA&&window.TERMDATA['2022-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
