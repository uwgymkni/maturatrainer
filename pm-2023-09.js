/* Maturatrainer · Probematura Nebentermin 19. September 2023, Teil 1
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
const PI=Math.PI,rt=x=>'√<span style="text-decoration:overline">'+x+'</span>';
const I=(a,b)=>'∫<sub>'+a+'</sub><sup>'+b+'</sup> f(x) dx';

/* 1 */
T1.push({nr:1,title:'Ganze Zahlen und irrationale Zahlen',items:[{id:'A1',type:'zuord',gk:'AG 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind vier Eigenschaften von Zahlen sowie sechs Zahlen.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Eigenschaften von Zahlen jeweils die Zahl mit dieser Eigenschaft aus A bis F zu.',
 rows:[['negative ganze Zahl','C'],['negative irrationale Zahl','A'],['positive ganze Zahl','F'],['positive irrationale Zahl','E']],
 opts:[['A','2 – '+rt('10')],['B','10<sup>–2</sup>'],['C','–'+rt('10<sup>2</sup>')],['D','2 : (–10)'],['E',rt('10')+' : 2'],['F','(–'+rt('10')+')<sup>2</sup>']],
 hints:['Rechnen Sie jede Zahl aus: –√(10²) = –10, (–√10)² = 10.','√10 ≈ 3,16 ist irrational. 10<sup>–2</sup> = 0,01 und 2 : (–10) = –0,2 sind rational, aber nicht ganz.'],sol:'negativ ganz → C &nbsp; negativ irrational → A &nbsp; positiv ganz → F &nbsp; positiv irrational → E',
 expl:'–√(10²) = –√100 = –10 ist negativ und ganz. 2 – √10 ≈ –1,16 ist negativ und irrational. (–√10)² = 10 ist positiv und ganz, das Quadrat hebt die Wurzel auf. √10 : 2 ≈ 1,58 bleibt irrational. 10<sup>–2</sup> = 0,01 und –0,2 sind Dezimalzahlen mit Ende, also rational.'}]});

/* 2 */
T1.push({nr:2,title:'Taxifahrt',items:[{id:'A2',type:'input',gk:'AG 2.1*',
 q:'Bei einem bestimmten Taxiunternehmen setzt sich der Tagestarif folgendermaßen zusammen: Zusätzlich zu einer festgelegten Grundgebühr G ist pro Kilometer zurückgelegter Strecke eine Gebühr K zu bezahlen.<br>Für eine Fahrt, die nachts zwischen 20:00 Uhr und 6:00 Uhr beginnt, ist ein Aufschlag auf den Tagestarif von 30 % zu entrichten.<br>Ein Fahrgast steigt um 22:00 Uhr in ein Taxi dieses Taxiunternehmens ein und fährt damit eine Strecke von S Kilometern.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Gleichung zur Berechnung der gesamten Fahrtkosten F für diese Fahrt auf. Verwenden Sie dabei G, S und K.',
 fields:[IN('<span class="b6">F =</span>','',220,'Term für F',{text:1,ph:'mit G, S und K'})],
 grade:a=>{const f=Ex((a.v||[])[0],['g','s','k']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie G, S und K.');const T=[{g:4,s:10,k:2},{g:3,s:7,k:1.5},{g:5,s:3,k:2.2}],ch=h=>sameF(f,h,T);
   if(ch(V=>1.3*(V.g+V.s*V.k)))return ok('Richtig: F = 1,3 · (G + S · K).');if(ch(V=>V.g+1.3*V.s*V.k))return no('Der Aufschlag gilt auf den ganzen Tagestarif, auch auf die Grundgebühr.');if(ch(V=>0.3*(V.g+V.s*V.k)))return no('Das ist nur der Aufschlag. Dazu kommt der Tagestarif selbst.');if(ch(V=>V.g+V.s*V.k+0.3)||ch(V=>V.g+V.s*V.k+30))return no('30 % ist kein fixer Betrag, sondern ein Zuschlag auf den ganzen Preis.');return no('Noch nicht. Tagestarif G + S · K, dann 30 % Aufschlag.')},
 hints:['Tagestarif: G + S · K.','30 % Aufschlag heißt mal 1,3.'],sol:'F = 1,3 · (G + S · K)',
 expl:'Am Tag kostet die Fahrt G + S · K. Die Fahrt beginnt um 22:00 Uhr, also kommt der Nachtaufschlag dazu: 100 % + 30 % = 130 % des Tagestarifs.'}]});

/* 3 */
const E3=['a+b=375','0.8a+b=339'].map(e=>PK.linEq(e,{},['a','b']));
T1.push({nr:3,title:'Apfelsaft und Orangensaft',items:[{id:'A3',type:'input',gk:'AG 2.4*',pm:'[0 / ½ / 1 P.]',
 q:'Bei einer Veranstaltung werden als Getränke ausschließlich Apfelsaft und Orangensaft in Bechern zum Verkauf angeboten.<br>Insgesamt werden bei dieser Veranstaltung 375 Becher verkauft, davon a Becher Apfelsaft zu je € 0,80 und b Becher Orangensaft zu je € 1,00.<br>Der dabei erzielte Verkaufserlös beträgt € 339,00.<br><br><b>Aufgabenstellung:</b><br>Erstellen Sie ein Gleichungssystem zur Berechnung von a und b.',
 fields:[IN('<span class="b6">I:</span>','',220,'Gleichung I',{text:1,ph:'mit a und b'}),IN('<span class="b6">II:</span>','',220,'Gleichung II',{text:1,ph:'mit a und b'})],
 grade:a=>{const V=(a.v||[]).map(s=>PK.linEq(s||'',{},['a','b']));if(V.every(v=>!v))return no('Die Gleichungen kann ich nicht lesen. Je ein Gleichheitszeichen, Unbekannte a und b.');const has=e=>V.some(v=>v&&PK.sameEq(v,e)),A=has(E3[0]),B=has(E3[1]);
   if(A&&B)return ok('Richtig: a + b = 375 und 0,8a + b = 339.');if(A)return half('Die Anzahl-Gleichung stimmt. Zweite Gleichung: Wie setzt sich der Erlös zusammen?');if(B)return half('Die Erlös-Gleichung stimmt. Erste Gleichung: Wie viele Becher sind es zusammen?');if(V.some(v=>v&&PK.sameEq(v,PK.linEq('0.8a+b=375',{},['a','b']))))return no('375 ist die Anzahl der Becher, nicht der Erlös.');return no('Noch nicht. Eine Gleichung zählt die Becher, eine den Erlös.')},
 hints:['Becher: a + b = 375.','Erlös: Preis mal Anzahl, zusammen 339 €.'],sol:'I: a + b = 375 &nbsp; II: 0,80 · a + 1,00 · b = 339',
 expl:'Zwei Unbekannte brauchen zwei Gleichungen. Die erste zählt die Becher, die zweite rechnet den Erlös in Euro. Gelöst ergibt sich a = 180 und b = 195.'}]});

/* 4 */
function fig4(sol){const O=[175,200],ex=[-0.62,0.42],ey=[1,0],ez=[0,-1],U=40,P3=(x,y,z)=>[O[0]+U*(x*ex[0]+y*ey[0]+z*ez[0]),O[1]+U*(x*ex[1]+y*ey[1]+z*ez[1])];
 const A=P3(0,0,0),B=P3(2,0,0),C=P3(2,3,0),D=P3(0,3,0),E=P3(0,0,4),F=P3(2,0,4),G=P3(2,3,4),H=P3(0,3,4),L=(p,q,c,w,da)=>ln(p[0],p[1],q[0],q[1],c,w,da);
 let s=L(P3(0,0,0),P3(3.4,0,0),INK,1)+L(D,P3(0,4.3,0),INK,1)+L(E,P3(0,0,4.6),INK,1)+L(A,B,INK,1,'4 3')+L(A,D,INK,1,'4 3')+L(A,E,INK,1,'4 3');
 s+=L(B,C,INK,1.8)+L(C,D,INK,1.8)+L(B,F,INK,1.8)+L(C,G,INK,1.8)+L(D,H,INK,1.8)+L(E,F,INK,1.8)+L(F,G,INK,1.8)+L(G,H,INK,1.8)+L(H,E,INK,1.8);
 const lab=(p,t,dx,dy)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.6" fill="'+INK+'"/>'+tx(p[0]+dx,p[1]+dy,t,{it:1,fs:12});
 s+=lab(A,'A',-12,-4)+lab(B,'B',-14,2)+lab(C,'C',-4,16)+lab(D,'D',6,-4)+lab(E,'E',4,-6)+lab(F,'F',-14,-4)+lab(G,'G',4,14)+lab(H,'H',6,-4);
 const t=P3(3.4,0,0),u=P3(0,4.3,0),w=P3(0,0,4.6);s+=tx(t[0]+2,t[1]-6,'x',{it:1})+tx(u[0]+4,u[1]+4,'y',{it:1})+tx(w[0]+6,w[1]+4,'z',{it:1});
 const m1=P3(2,1.5,0),m2=P3(1,3,0),m3=P3(2,3,2);s+=tx(m1[0]-4,m1[1]+16,'3',{fs:12})+tx(m2[0]+6,m2[1]+14,'2',{fs:12})+tx(m3[0]+8,m3[1],'4',{fs:12});
 s+='<defs><marker id="ar4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+(sol?OKC:INK)+'"/></marker></defs><line x1="'+D[0]+'" y1="'+D[1]+'" x2="'+F[0]+'" y2="'+F[1]+'" stroke="'+(sol?OKC:INK)+'" stroke-width="2.2" marker-end="url(#ar4)"/>';
 return box(370,275,s,'Quader ABCDEFGH im Koordinatensystem')}
T1.push({nr:4,title:'Quader',items:[{id:'A4',type:'input',gk:'AG 3.2*',
 q:'In der nachstehenden Abbildung ist ein Quader ABCDEFGH in einem dreidimensionalen Koordinatensystem dargestellt. Die Längen der Kanten des Quaders können aus der Abbildung entnommen werden (Angaben in Zentimetern).'+fig4()+'<b>Aufgabenstellung:</b><br>Geben Sie die Koordinaten des Vektors '+vec('DF')+' an.',
 fields:[IN('<span class="b6">'+vec('DF')+' = (</span>','',56,'x'),IN('<span class="b6">|</span>','',56,'y'),IN('<span class="b6">|</span>','<span class="b6">)</span>',56,'z')],
 grade:a=>{const v=(a.v||[]).map(nP);if(v.length<3||v.some(isNaN))return no('Bitte alle drei Koordinaten eintragen.');const is=(p,q,r)=>v[0]===p&&v[1]===q&&v[2]===r;
   if(is(2,-3,4))return ok('Richtig: F – D = (2 | 0 | 4) – (0 | 3 | 0) = (2 | –3 | 4).');if(is(-2,3,-4))return no('Das ist '+vec('FD')+'. Spitze minus Schaft: F – D.');if(is(3,-2,4))return no('x und y vertauscht: Die Kante in x-Richtung ist 2 cm lang, die in y-Richtung 3 cm.');if(is(2,3,4))return no('Von D nach F geht es in y-Richtung zurück: –3.');return no('Noch nicht. Lesen Sie D = (0 | 3 | 0) und F = (2 | 0 | 4) ab.')},
 hints:['A liegt im Ursprung. B liegt auf der x-Achse, D auf der y-Achse.','D = (0 | 3 | 0), F = (2 | 0 | 4). Dann F – D.'],sol:vec('DF')+' = (2 | –3 | 4)',solFig(d){d.innerHTML=fig4(true)},
 expl:'Die Kante BC verläuft in y-Richtung und ist 3 cm lang, die Kante CD in x-Richtung 2 cm, die Höhe 4 cm. Also D = (0 | 3 | 0) und F = (2 | 0 | 4). Der Vektor von D nach F ist F – D = (2 | –3 | 4).'}]});

/* 5 */
function fig5(){const pl=P({W:300,H:300,x0:-2.6,x1:6.6,y0:-2.6,y1:6.6,l:10,r:10,t:10,b:10});let s=grid(pl,-2,6,-2,6)+pl.axes([-2,-1,1,2,3,4,5,6],[-2,-1,1,2,3,4,5,6],'x','y',true);
 s+=ln(pl.sx(-2.5),pl.sy(-2.5),pl.sx(6.4),pl.sy(6.4),INK,2)+tx(pl.sx(4.6),pl.sy(5.2),'g',{it:1,fs:13})+'<circle cx="'+pl.sx(-1)+'" cy="'+pl.sy(5)+'" r="3.5" fill="'+INK+'"/>'+tx(pl.sx(-1)-12,pl.sy(5)+4,'A',{it:1,fs:12})+'<circle cx="'+pl.sx(5)+'" cy="'+pl.sy(-1)+'" r="3.5" fill="'+INK+'"/>'+tx(pl.sx(5)+6,pl.sy(-1)+14,'B',{it:1,fs:12});
 return box(300,300,s,'Punkte A und B, Gerade g')}
T1.push({nr:5,title:'Vektor und Gerade',items:[{id:'A5',type:'open',gk:'AG 3.5',rows:4,ph:'Rechnung und Schluss …',
 q:'In der unten stehenden Abbildung sind die Punkte A und B sowie die Gerade g: y = x dargestellt.<br>Die Punkte A und B haben ganzzahlige Koordinaten.'+fig5()+'<b>Aufgabenstellung:</b><br>Weisen Sie rechnerisch nach, dass der Vektor '+vec('AB')+' normal auf die Gerade g steht.',
 rub:{min:10,need:2,crit:[{t:vec('AB')+' = (6 | –6) berechnet',any:[/6\s*[|;,]\s*[-–−]\s*6/,/[-–−]\s*6\s*[|;,]\s*6/,/steigung\s*(von\s*)?ab\D{0,12}[-–−]\s*1/i,/k\s*(_?ab)?\s*=\s*[-–−]\s*1/i]},{t:'Skalarprodukt mit dem Richtungsvektor (1 | 1) ist 0 (oder Steigungen 1 und –1)',any:[/6\s*[-–−]\s*6\s*=\s*0/,/=\s*0\b/,/[-–−]\s*1\s*[·*x]\s*1\s*=\s*[-–−]\s*1|1\s*[·*x]\s*\(?\s*[-–−]\s*1\s*\)?\s*=\s*[-–−]\s*1/]}],
  flags:[{re:/(sieht|erkennt)\s*man|abbildung|zeichnung/i,msg:'„Rechnerisch nachweisen“ verlangt eine Rechnung, ein Blick auf die Abbildung reicht nicht.'}]},
 hints:['A = (–1 | 5), B = (5 | –1), also '+vec('AB')+' = B – A.','g: y = x hat den Richtungsvektor (1 | 1). Normal heißt: Skalarprodukt 0.'],sol:vec('AB')+' = (6 | –6), Richtungsvektor von g: (1 | 1), (6 | –6) · (1 | 1) = 6 – 6 = 0',
 expl:'Abgelesen: A = (–1 | 5), B = (5 | –1). '+vec('AB')+' = (6 | –6). Die Gerade y = x steigt pro Schritt nach rechts um 1, ihr Richtungsvektor ist (1 | 1). Das Skalarprodukt 6 · 1 + (–6) · 1 = 0 beweist, dass beide normal aufeinander stehen. Auch richtig: Steigung von AB ist –1, von g ist 1, das Produkt ist –1.'}]});

/* 6 */
function fig6(){let s='<path d="M40 210 L40 30 L250 210 Z" fill="none" stroke="'+INK+'" stroke-width="1.8"/>';const F=[40+210*(180*180)/(180*180+210*210)*1,0];
 const L=Math.hypot(210,180),ux=210/L,uy=180/L,tt=((40-40)*ux+(210-30)*uy),fx=40+ux*tt,fy=30+uy*tt;
 s+=ln(40,210,fx,fy,INK,1.6)+'<path d="M40 196 h14 v14" fill="none" stroke="'+INK+'"/><circle cx="47" cy="203" r="1.3" fill="'+INK+'"/>';
 s+='<path d="M'+(fx-ux*12)+' '+(fy-uy*12)+' l'+(-uy*12)+' '+(ux*12)+' l'+(ux*12)+' '+(uy*12)+'" fill="none" stroke="'+INK+'"/>';
 s+='<path d="M215 210 A 35 35 0 0 1 '+(250-ux*35)+' '+(210-uy*35)+'" fill="none" stroke="'+INK+'"/>'+tx(212,200,'α',{it:1,fs:13});
 s+=tx(28,214,'A',{it:1})+tx(254,214,'B',{it:1})+tx(32,26,'C',{it:1})+tx(26,120,'w',{it:1,fs:13})+tx(145,226,'z',{it:1,fs:13})+tx((40+fx)/2-6,(210+fy)/2-6,'h',{it:1,fs:13});
 return box(290,235,s,'Rechtwinkeliges Dreieck ABC mit Höhe h')}
T1.push({nr:6,title:'Dreieck',items:[{id:'A6',type:'mc',gk:'AG 4.1*',
 q:'In der nachstehenden Abbildung ist ein rechtwinkeliges Dreieck ABC dargestellt.'+fig6()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die Gleichung an, die jedenfalls zutrifft.',
 opts:['h = '+fr('w','sin(α)')+' · cos(α)','h = '+fr('w','cos(α)')+' · sin(α)','h = '+fr('w','sin(α)')+' · tan(α)','h = '+fr('w','tan(α)')+' · sin(α)','h = '+fr('sin(α)','w')+' · tan(α)','h = '+fr('sin(α)','w')+' · cos(α)'],right:[3],
 hints:['Im großen Dreieck: tan(α) = w : z, also z = w : tan(α).','Im Dreieck mit Ecke B und der Höhe: sin(α) = h : z.'],sol:'h = '+fr('w','tan(α)')+' · sin(α)',
 expl:'Im Dreieck ABC liegt w gegenüber von α, z liegt an α: z = w : tan(α). Die Höhe h liegt im kleinen rechtwinkeligen Dreieck bei B gegenüber von α, dort ist z die Hypotenuse: h = z · sin(α). Eingesetzt: h = w : tan(α) · sin(α), das ist vereinfacht w · cos(α).'}]});

/* 7 */
T1.push({nr:7,title:'Exponentialfunktionen',items:[{id:'A7',type:'mc',gk:'FA 5.3*',
 q:'Gegeben ist eine Exponentialfunktion f: ℝ → ℝ der Form f(x) = a · b<sup>x</sup> mit a, b ∈ ℝ mit a, b &gt; 0 und b ≠ 1.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf jede Exponentialfunktion der oben angeführten Form zutreffen.',
 opts:['f hat keine Nullstellen.','f ist streng monoton steigend.','f hat mindestens eine lokale Extremstelle.','Der Graph von f ist positiv gekrümmt (linksgekrümmt).','Der Graph von f nähert sich für x → ∞ der positiven x-Achse.'],right:[0,3],
 hints:['Denken Sie an zwei Fälle: b &gt; 1 (Wachstum) und 0 &lt; b &lt; 1 (Abnahme).','Welche Aussage gilt nur in einem der beiden Fälle?'],sol:'keine Nullstellen; linksgekrümmt',
 expl:'Mit a &gt; 0 ist a · b<sup>x</sup> immer positiv, also keine Nullstelle. Beide Fälle (b &gt; 1 und b &lt; 1) sind nach oben gebogen. „Steigend“ gilt nur für b &gt; 1, die Annäherung an die x-Achse für x → ∞ nur für b &lt; 1. Extremstellen hat eine Exponentialfunktion nie.'}]});

/* 8 */
function fig8(pts,sol){const pl=P({W:320,H:300,x0:-0.4,x1:5.5,y0:-2,y1:42,l:34,r:10,t:10,b:22});let s='';for(let x=0;x<=5;x+=0.5)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(40),GRID,1);for(let y=0;y<=40;y+=2.5)s+=ln(pl.sx(0),pl.sy(y),pl.sx(5),pl.sy(y),GRID,1);
 s+=pl.axes([1,2,3,4,5],[5,10,15,20,25,30,35,40],'t in s','v(t) in m/s',true);
 if(sol)s+=ln(pl.sx(0),pl.sy(20),pl.sx(5),pl.sy(35),OKC,2.6);
 if(pts){pts.forEach(p=>s+='<circle cx="'+pl.sx(p[0])+'" cy="'+pl.sy(p[1])+'" r="4.5" fill="'+PEN+'"/>');if(pts.length===2&&pts[0][0]!==pts[1][0]){const k=(pts[1][1]-pts[0][1])/(pts[1][0]-pts[0][0]),d=pts[0][1]-k*pts[0][0];s+=ln(pl.sx(0),pl.sy(d),pl.sx(5),pl.sy(k*5+d),PEN,2.6)}}
 return {s:box(320,300,s,'Koordinatensystem für v'),pl}}
T1.push({nr:8,title:'Beschleunigung',items:[{id:'A8',gk:'FA 2.2*',
 q:'Ein Fahrzeug bewegt sich mit einer Geschwindigkeit von 20 m/s auf einer geradlinig verlaufenden Strecke vorwärts.<br>Ab dem Zeitpunkt t = 0 beschleunigt es 5 s lang gleichmäßig mit 3 m/s<sup>2</sup>. Die Richtung der Bewegung bleibt unverändert.<br>Die Funktion v beschreibt die Geschwindigkeit des Fahrzeugs (in m/s) nach t Sekunden im Zeitintervall [0; 5].<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie im nachstehenden Koordinatensystem den Graphen von v ein. <span style="opacity:.7">(Zwei Punkte antippen, die Gerade wird von t = 0 bis t = 5 gezeichnet.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig8(a.p);el.innerHTML=F.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Graph löschen</button></div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='crosshair';svg.onpointerdown=e=>{const p=svgPt(svg,e),pl=F.pl,x=Math.round(2*((p[0]-pl.sx(0))/(pl.sx(1)-pl.sx(0))))/2,y=Math.round((p[1]-pl.sy(0))/(pl.sy(1)-pl.sy(0)));if(x<0||x>5||y<0||y>40)return;let q=(a.p||[]).slice();if(q.length>=2)q=[];q.push([x,y]);a.p=q;ch();draw()}}
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.p=null;ch();draw()}};draw()},
 grade:a=>{const p=a.p||[];if(p.length<2)return no('Tippen Sie zwei Punkte an.');if(p[0][0]===p[1][0])return no('Die beiden Punkte brauchen verschiedene Zeitpunkte.');const k=(p[1][1]-p[0][1])/(p[1][0]-p[0][0]),d=p[0][1]-k*p[0][0];
   if(Math.abs(k-3)<0.11&&Math.abs(d-20)<0.6)return ok('Richtig: von (0 | 20) bis (5 | 35).');if(Math.abs(k-3)<0.11)return no('Die Steigung 3 stimmt. Bei t = 0 fährt das Fahrzeug aber schon 20 m/s.');if(Math.abs(d-20)<0.6&&Math.abs(k)<0.05)return no('Das Fahrzeug beschleunigt: Die Geschwindigkeit nimmt pro Sekunde um 3 m/s zu.');if(Math.abs(d)<0.6)return no('Startwert ist 20 m/s, nicht 0.');return no('Noch nicht. Start bei 20 m/s, dann pro Sekunde 3 m/s mehr.')},
 hints:['v(0) = 20 m/s.','Beschleunigung 3 m/s² heißt: pro Sekunde 3 m/s mehr. v(5) = 20 + 15.'],sol:'Gerade von (0 | 20) bis (5 | 35): v(t) = 20 + 3 · t',solFig(d){d.innerHTML=fig8(null,true).s},
 expl:'Gleichmäßige Beschleunigung bedeutet lineares Wachstum der Geschwindigkeit. Startwert 20 m/s, Steigung 3 m/s pro Sekunde. Nach 5 s sind es 35 m/s.'}]});

/* 9 */
T1.push({nr:9,title:'Quadratische Funktion',items:[{id:'A9',type:'input',gk:'FA 3.3',
 q:'Gegeben ist eine quadratische Funktion f der Form f(x) = a · x<sup>2</sup> + b mit a, b ∈ ℝ\\{0}.<br><br><b>Aufgabenstellung:</b><br>Geben Sie eine Bedingung an, die die Parameter a und b erfüllen müssen, damit f zwei reelle Nullstellen hat.',
 fields:[IN('Bedingung:','',260,'Bedingung',{text:1,ph:'mit a und b'})],
 grade:a=>{const s=String((a.v||[])[0]||'');if(/(verschieden|unterschiedlich|entgegengesetzt|ungleich)\w*\s*vorzeichen/i.test(s))return ok('Richtig: a und b haben verschiedene Vorzeichen.');if(/\bund\b|∧|,/.test(s)&&/a\s*>\s*0/.test(s)&&/b\s*<\s*0/.test(s))return no('Das ist nur ein Fall. a &lt; 0 und b &gt; 0 liefert auch zwei Nullstellen. Gesucht ist die Bedingung, die immer gelten muss: a · b &lt; 0.');
   const R=relP(s,['a','b']);if(!R)return no('Ich kann die Bedingung nicht lesen. Verwenden Sie a und b.');const T=[[1,-2],[-1,2],[2,3],[-2,-3],[0.5,-4],[-3,0.5],[4,1],[-0.5,-0.5]];const good=T.every(([x,y])=>R({a:x,b:y})===(x*y<0));
   if(good)return ok('Richtig: a und b haben verschiedene Vorzeichen.');return no('Noch nicht. a · x² = –b braucht eine positive Zahl –b : a.')},
 hints:['Nullstellen: a · x² + b = 0, also x² = –'+fr('b','a')+'.','Zwei Lösungen gibt es, wenn –'+fr('b','a')+' positiv ist.'],sol:'a · b &lt; 0 (a und b haben verschiedene Vorzeichen)',
 expl:'x² = –b : a hat zwei Lösungen, wenn die rechte Seite positiv ist. Das passiert genau dann, wenn a und b verschiedene Vorzeichen haben. Bildlich: Eine nach oben offene Parabel (a &gt; 0) muss unterhalb der x-Achse starten (b &lt; 0), eine nach unten offene oberhalb.'}]});

/* 10 */
T1.push({nr:10,title:'Anzahl der Nullstellen einer Polynomfunktion',items:[{id:'A10',type:'lueck',gk:'FA 4.4*',
 q:'Zwischen der Anzahl der möglichen reellen Nullstellen und dem Grad einer Polynomfunktion gibt es einen Zusammenhang.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Jede Polynomfunktion {1} Grades hat {2} eine reelle Nullstelle.',g1:['zweiten','dritten','vierten'],g2:['genau','mindestens','mehr als'],ans:[1,1],
 hints:['Polynome mit ungeradem Grad gehen auf einer Seite nach +∞ und auf der anderen nach –∞.','x³ – x hat drei Nullstellen, x³ eine.'],sol:'① dritten &nbsp; ② mindestens',
 expl:'Bei Grad 3 zeigt ein Ende nach oben, das andere nach unten, dazwischen muss der Graph die x-Achse kreuzen. Es können aber auch drei Nullstellen sein, deshalb „mindestens“. Grad 2 und 4 können ganz über der Achse liegen, etwa x² + 1.'}]});

/* 11 */
T1.push({nr:11,title:'Verdoppelungszeit',items:[{id:'A11',type:'zuord',gk:'FA 5.5*',pm:'[0 / ½ / 1 P.]',
 q:'Die jeweilige Anzahl der Bakterien von sechs Bakterienkulturen wächst exponentiell. Dabei ist die jeweilige Verdoppelungszeit unterschiedlich.<br>Die Anzahl der Bakterien der jeweiligen Bakterienkultur wird in Abhängigkeit von der Zeit t durch N<sub>i</sub>: ℝ<sub>0</sub><sup>+</sup> → ℝ<sup>+</sup>, t ↦ N<sub>i</sub>(t) mit i ∈ {1, 2, …, 6} modelliert (t in Stunden).<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Aussagen über die Verdoppelungszeiten jeweils die zugehörige Funktionsgleichung aus A bis F zu.',
 rows:[['Die Anzahl der Bakterien verdoppelt sich 1-mal pro Stunde.','C'],['Die Anzahl der Bakterien verdoppelt sich 2-mal pro Stunde.','B'],['Die Anzahl der Bakterien verdoppelt sich 3-mal pro Stunde.','F'],['Die Anzahl der Bakterien verdoppelt sich 4-mal pro Stunde.','D']],
 opts:[['A','N<sub>1</sub>(t) = N<sub>1</sub>(0) · 1,5<sup>t</sup>'],['B','N<sub>2</sub>(t) = N<sub>2</sub>(0) · 4<sup>t</sup>'],['C','N<sub>3</sub>(t) = N<sub>3</sub>(0) · 2<sup>t</sup>'],['D','N<sub>4</sub>(t) = N<sub>4</sub>(0) · 16<sup>t</sup>'],['E','N<sub>5</sub>(t) = N<sub>5</sub>(0) · 3<sup>t</sup>'],['F','N<sub>6</sub>(t) = N<sub>6</sub>(0) · 8<sup>t</sup>']],
 hints:['Die Basis ist der Faktor pro Stunde.','2-mal verdoppeln heißt mal 2 · 2 = 4.'],sol:'1-mal → C &nbsp; 2-mal → B &nbsp; 3-mal → F &nbsp; 4-mal → D',
 expl:'Pro Stunde wird mit der Basis multipliziert. Einmal verdoppeln: 2. Zweimal: 2² = 4. Dreimal: 2³ = 8. Viermal: 2⁴ = 16. Die Basen 1,5 und 3 sind keine Zweierpotenzen.'}]});

/* 12 */
T1.push({nr:12,title:'Periodenlänge',items:[{id:'A12',type:'input',gk:'FA 6.4',
 q:'Gegeben ist die Funktion f: ℝ → ℝ mit f(x) = sin('+fr('π','c')+' · x) mit c ∈ ℝ<sup>+</sup>.<br>Die (kleinste) Periodenlänge von f ist '+fr(3,2)+'.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie c.',
 fields:[IN('<span class="b6">c =</span>','',90,'c',{text:1})],
 grade:a=>{const v=vF((a.v||[])[0]);if(Math.abs(v-0.75)<1e-6)return ok('Richtig: 2π : (π/c) = 2c = 3/2, also c = 3/4.');if(Math.abs(v-4/3)<1e-6)return no('Umgekehrt: Die Periode ist 2π : (π/c) = 2c. Aus 2c = 1,5 folgt c = 0,75.');if(Math.abs(v-1.5)<1e-6)return no('1,5 ist die Periode. Die Periode ist hier 2 · c.');return no('Noch nicht. Periode von sin(b · x) ist 2π : b, hier b = π/c.')},
 hints:['Periode von sin(b · x): '+fr('2π','b')+'.','Hier ist b = '+fr('π','c')+', also Periode = 2c.'],sol:'c = '+fr(3,4),
 expl:'Mit b = π/c ist die Periode 2π : (π/c) = 2c. Aus 2c = 3/2 folgt c = 3/4.'}]});

/* 13 */
T1.push({nr:13,title:'Bitcoin',items:[{id:'A13',type:'input',gk:'AN 1.1*',
 q:'Bitcoin ist eine digitale Kunstwährung. Am 17.12.2017 betrug der Wechselkurs € 16.198,60 pro Bitcoin.<br>Die nachstehende Tabelle zeigt den Wechselkurs pro Bitcoin im Laufe eines Jahres.<table class="tbl"><tr><th>Datum</th><th>Wechselkurs pro Bitcoin</th></tr><tr><td>17.12.2017</td><td>€ 16.198,60</td></tr><tr><td>17.03.2018</td><td>€ 6.422,98</td></tr><tr><td>17.06.2018</td><td>€ 5.571,62</td></tr><tr><td>17.09.2018</td><td>€ 5.362,46</td></tr><tr><td>17.12.2018</td><td>€ 3.145,20</td></tr></table>In einem der dreimonatigen Zeitintervalle ist der Betrag der absoluten Änderung des Wechselkurses am größten.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die relative Änderung des Wechselkurses von Bitcoin in diesem Zeitintervall.',
 fields:[IN('relative Änderung:','',110,'relative Änderung')],
 grade:a=>{const v=numP((a.v||[])[0]);if(Math.abs(v+0.6035)<0.0008)return ok('Richtig: (6 422,98 – 16 198,60) : 16 198,60 ≈ –0,603, also rund –60,3 %.');if(Math.abs(v-0.6035)<0.0008)return no('Der Kurs ist gefallen: Die relative Änderung ist negativ.');if(Math.abs(v+1.522)<0.002)return no('Bezugswert ist der alte Kurs vom 17.12.2017.');if(Math.abs(v+0.8058)<0.002)return no('Das ist die Änderung über das ganze Jahr. Gesucht ist das Dreimonatsintervall mit der größten absoluten Änderung.');return no('Noch nicht. Größte absolute Änderung: Dezember 2017 bis März 2018.')},
 hints:['Absolute Änderungen: –9 775,62; –851,36; –209,16; –2 217,26.','Relativ: Änderung durch den Wert am Anfang des Intervalls.'],sol:'(6 422,98 – 16 198,60) : 16 198,60 = –0,6034… ≈ –60,3 %',
 expl:'Der größte Absturz liegt zwischen 17.12.2017 und 17.03.2018: –9 775,62 €. Bezogen auf den Anfangswert 16 198,60 € sind das rund –60,3 %.'}]});

/* 14 */
T1.push({nr:14,title:'Mittlere Geschwindigkeit',items:[{id:'A14',type:'input',gk:'AN 1.3',
 q:'Die Bewegung eines bestimmten Körpers wird durch die Zeit-Weg-Funktion s mit s(t) = d · t<sup>2</sup> modelliert (t in s, s(t) in m).<br>Die mittlere Geschwindigkeit dieses Körpers im Zeitintervall [0 s; 2 s] beträgt 10 m/s.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie d.',
 fields:[IN('<span class="b6">d =</span>','',80,'d')],
 grade:a=>{const v=vF((a.v||[])[0]);if(Math.abs(v-5)<1e-6)return ok('Richtig: (4d – 0) : 2 = 10, d = 5.');if(Math.abs(v-2.5)<1e-6)return no('Durch 4 geteilt statt durch 2: Die mittlere Geschwindigkeit ist (s(2) – s(0)) : 2.');if(Math.abs(v-20)<1e-6)return no('Hier wurde mit dem Zeitintervall multipliziert. (s(2) – s(0)) : (2 – 0) = 10.');return no('Noch nicht. Differenzenquotient: (s(2) – s(0)) : (2 – 0) = 10.')},
 hints:['Mittlere Geschwindigkeit = Differenzenquotient von s.','s(2) = 4d, s(0) = 0.'],sol:'d = 5',
 expl:fr('s(2) – s(0)','2 – 0')+' = '+fr('4d',2)+' = 2d = 10, also d = 5.'}]});

/* 15 */
T1.push({nr:15,title:'Stammfunktion einer Sinusfunktion',items:[{id:'A15',type:'input',gk:'AN 2.1',
 q:'Die Funktion F: ℝ → ℝ mit F(x) = –1,25 · cos(b · x) ist eine Stammfunktion der Funktion f: ℝ → ℝ mit f(x) = 2 · sin(b · x) mit b ∈ ℝ\\{0}.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie b.',
 fields:[IN('<span class="b6">b =</span>','',80,'b',{text:1})],
 grade:a=>{const v=vF((a.v||[])[0]);if(Math.abs(v-1.6)<1e-6)return ok('Richtig: F′(x) = 1,25 · b · sin(b · x), also 1,25 · b = 2, b = 1,6.');if(Math.abs(v-0.625)<1e-6)return no('Umgekehrt geteilt: 1,25 · b = 2 ergibt b = 2 : 1,25.');if(Math.abs(v+1.6)<1e-6)return no('Vorzeichen: –cos abgeleitet gibt +sin. b ist positiv.');return no('Noch nicht. Leiten Sie F ab (Kettenregel) und vergleichen Sie mit f.')},
 hints:['F′ = f. Ableitung von cos(b · x) ist –b · sin(b · x).','F′(x) = 1,25 · b · sin(b · x).'],sol:'b = 1,6',
 expl:'F′(x) = –1,25 · (–b · sin(b · x)) = 1,25 · b · sin(b · x). Gleichsetzen mit 2 · sin(b · x): 1,25 · b = 2, b = 1,6.'}]});

/* 16 */
T1.push({nr:16,title:'Wert eines bestimmten Integrals',items:[{id:'A16',type:'input',gk:'AN 4.2*',
 q:'Die Funktion g ist eine Stammfunktion der Polynomfunktion f. Von der Funktion g sind einige Wertepaare gegeben:<table class="tbl"><tr><th>x</th><td>–2</td><td>–1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>g(x)</th><td>3</td><td>0</td><td>–1</td><td>0</td><td>3</td><td>8</td><td>15</td></tr></table><b>Aufgabenstellung:</b><br>Geben Sie den Wert des nachstehenden Integrals an.',
 fields:[IN('<span class="b6">∫<sub>0</sub><sup>3</sup> f(x) dx =</span>','',80,'Wert')],
 grade:a=>{const v=vF((a.v||[])[0]);if(Math.abs(v-9)<1e-6)return ok('Richtig: g(3) – g(0) = 8 – (–1) = 9.');if(Math.abs(v-7)<1e-6)return no('Minus mal minus: 8 – (–1) = 9.');if(Math.abs(v-8)<1e-6)return no('g(0) = –1 muss abgezogen werden.');return no('Noch nicht. Hauptsatz: ∫ von 0 bis 3 = g(3) – g(0).')},
 hints:['Hauptsatz: Integral = Stammfunktion oben minus unten.','g(3) = 8, g(0) = –1.'],sol:'g(3) – g(0) = 8 – (–1) = 9',
 expl:'Weil g eine Stammfunktion von f ist, gilt ∫<sub>0</sub><sup>3</sup> f(x) dx = g(3) – g(0) = 8 + 1 = 9. f selbst muss man dafür nicht kennen.'}]});

/* 17 */
T1.push({nr:17,title:'Eigenschaften einer Polynomfunktion',items:[{id:'A17',type:'mc',gk:'AN 3.3*',
 q:'Eine Polynomfunktion 4. Grades f hat an den Stellen a ∈ ℝ und b ∈ ℝ mit a &lt; b jeweils ein lokales Maximum. Unten stehend sind sechs Aussagen zu c ∈ ℝ mit a &lt; c &lt; b angeführt.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie diejenige Aussage an, die jedenfalls zutrifft.',
 opts:['Es gibt genau ein c, für das f′(c) = 0 gilt.','Es gibt genau ein c, für das f″(c) = 0 gilt.','Es gibt kein c, für das f(c) = 0 gilt.','Es gibt kein c, für das f′(c) = 0 gilt.','Es gibt genau ein c, für das f(c) = 0 gilt.','Es gibt kein c, für das f″(c) = 0 gilt.'],right:[0],
 hints:['Zwischen zwei Hochpunkten liegt ein Tiefpunkt.','Grad 4: f′ hat höchstens 3 Nullstellen, zwei davon sind a und b.'],sol:'Es gibt genau ein c, für das f′(c) = 0 gilt.',
 expl:'Zwischen den beiden Maxima muss ein Minimum liegen, also f′(c) = 0. Mehr als eines geht nicht, weil f′ als Polynom 3. Grades nur 3 Nullstellen hat. Wendestellen gibt es dazwischen zwei, nicht eine. Ob f dort Nullstellen hat, hängt von der Lage ab.'}]});

/* 18 */
const f18=x=>-0.06*x*(x-2.2)*(x-5.6)*(x-6.6);
function fig18(){const pl=P({W:330,H:220,x0:-0.6,x1:7.2,y0:-4.3,y1:2.4,l:10,r:10,t:10,b:10});let s='<path d="M'+pl.sx(0)+' '+pl.sy(0);for(let i=0;i<=120;i++){const x=6.6*i/120;s+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(f18(x)).toFixed(1)}s+=' Z" fill="rgba(31,42,68,.22)"/>';
 s+=pl.axes([],[],'x','f(x)',true)+'<path d="'+pl.path(f18,-0.25,6.95)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+[[0,'0'],[2.2,'a'],[5.6,'b'],[6.6,'c']].map(([x,l])=>tx(pl.sx(x)+(x?0:6),pl.sy(0)+14,l,{it:x?1:0,a:'middle'})).join('')+tx(pl.sx(1.1),pl.sy(0.6),'A₁',{it:1,a:'middle'})+tx(pl.sx(3.9),pl.sy(-1.1),'A₂',{it:1,a:'middle'})+tx(pl.sx(6.15),pl.sy(1.05),'A₃',{it:1,a:'middle'})+tx(pl.sx(1.8),pl.sy(1.6),'f',{it:1,fs:13});
 return box(330,220,s,'Graph von f mit drei Flächenstücken')}
T1.push({nr:18,title:'Integral und Flächeninhalt',items:[{id:'A18',type:'zuord',gk:'AN 4.3*',pm:'[0 / ½ / 1 P.]',
 q:'Die unten stehende Abbildung zeigt den Graphen der Funktion f, der die x-Achse an den Stellen 0, a, b und c schneidet.<br>Der Graph von f schließt mit der x-Achse drei Bereiche mit den Flächeninhalten A<sub>1</sub> = 17, A<sub>2</sub> = 50 sowie A<sub>3</sub> = 2 ein.'+fig18()+'<b>Aufgabenstellung:</b><br>Ordnen Sie den vier Ausdrücken jeweils den zugehörigen Wert aus A bis F zu.',
 rows:[[I(0,'c'),'A'],[I(0,'a')+' + '+I('a','b'),'C'],[I(0,'a')+' – '+I('a','b')+' + '+I('b','c'),'B'],[I('a','c')+' + 100','D']],
 opts:[['A','–31'],['B','69'],['C','–33'],['D','52'],['E','67'],['F','152']],
 hints:['Unter der x-Achse ist das Integral negativ: ∫<sub>a</sub><sup>b</sup> f(x) dx = –50.','Minus ein negatives Integral macht es positiv.'],sol:'∫<sub>0</sub><sup>c</sup> → A &nbsp; ∫<sub>0</sub><sup>a</sup> + ∫<sub>a</sub><sup>b</sup> → C &nbsp; ∫<sub>0</sub><sup>a</sup> – ∫<sub>a</sub><sup>b</sup> + ∫<sub>b</sub><sup>c</sup> → B &nbsp; ∫<sub>a</sub><sup>c</sup> + 100 → D',
 expl:'Die Integrale sind 17, –50 und 2. Gesamt: 17 – 50 + 2 = –31. Bis b: 17 – 50 = –33. Mit Minus vor dem mittleren: 17 + 50 + 2 = 69, das ist die Gesamtfläche. Von a bis c: –48, plus 100 ergibt 52.'}]});

/* 19 */
T1.push({nr:19,title:'Datenliste',items:[{id:'A19',type:'lueck',gk:'WS 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben ist eine Datenliste mit n natürlichen Zahlen (n ∈ ℕ, n ≥ 2).<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass jedenfalls eine richtige Aussage entsteht.',
 sentence:'Wenn alle Werte der Datenliste um a (a ∈ ℝ<sup>+</sup>) erhöht werden, erhöht sich auch {1} um a, während {2} unverändert bleibt.',g1:['die Spannweite','der Median','die Varianz'],g2:['das arithmetische Mittel','der Modus','die Standardabweichung'],ans:[1,2],
 hints:['Alles rückt um a nach rechts. Was ist eine Lage, was eine Streuung?','Lagemaße wandern mit, Streumaße bleiben.'],sol:'① der Median &nbsp; ② die Standardabweichung',
 expl:'Verschiebt man alle Werte um a, wandern Mittel, Median und Modus mit. Abstände ändern sich nicht: Spannweite, Varianz und Standardabweichung bleiben gleich. In Lücke 1 passt nur der Median, in Lücke 2 nur die Standardabweichung.'}]});

/* 20 */
T1.push({nr:20,title:'Geburtenzahl',items:[{id:'A20',type:'mc',gk:'WS 1.3*',
 q:'In einer Regionalzeitung ist folgender Satz über einen bestimmten Bezirk zu lesen:<br>„Im Jahr 2019 lag die Anzahl der Geburten im Bezirk über dem durchschnittlichen Wert des 4-jährigen Zeitraums von 2015 bis 2018.“<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die unter Verwendung des obigen Satzes jedenfalls getroffen werden können.',
 opts:['Die Anzahl der Geburten war im Jahr 2019 höher als in jedem Jahr des Zeitraums von 2015 bis 2018.','Die Gesamtzahl der Geburten im Zeitraum von 2015 bis 2018 war niedriger als die vierfache Anzahl der Geburten im Jahr 2019.','Die Anzahl der Geburten war in mindestens einem Jahr des Zeitraums von 2015 bis 2018 höher als im Jahr 2019.','Die Anzahl der Geburten war in höchstens drei Jahren des Zeitraums von 2015 bis 2018 höher als im Jahr 2019.','Die Anzahl der Geburten war in mindestens zwei Jahren des Zeitraums von 2015 bis 2018 niedriger als im Jahr 2019.'],right:[1,3],
 hints:['Mittel &lt; Wert 2019 heißt: Summe der 4 Jahre &lt; 4 · Wert 2019.','Spielen Sie Beispiele durch: 100, 100, 100, 200 gegen 2019 mit 130.'],sol:'Gesamtzahl 2015–2018 niedriger als 4-fache Zahl von 2019; in höchstens drei Jahren höher als 2019',
 expl:'„Über dem Durchschnitt“ heißt Summe : 4 &lt; G<sub>2019</sub>, also Summe &lt; 4 · G<sub>2019</sub>. Wären alle vier Jahre höher als 2019, läge auch der Durchschnitt darüber. Also höchstens drei. Die anderen Aussagen können stimmen, müssen aber nicht: Beispiel 100, 100, 100, 200 mit 2019 = 130.'}]});

/* 21 */
T1.push({nr:21,title:'Glücksspiel',items:[{id:'A21',type:'mc',gk:'WS 2.3*',
 q:'Die Wahrscheinlichkeit, 1 Runde eines bestimmten Glücksspiels zu gewinnen, hat den Wert p.<br>Die Wahrscheinlichkeit, 2 aufeinanderfolgende Runden dieses Glücksspiels zu gewinnen, hat den Wert p<sub>1</sub>.<br>Aufeinanderfolgende Runden sind voneinander unabhängig.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf das oben beschriebene Glücksspiel jedenfalls zutreffen.',
 opts:['p<sub>1</sub> = 2 · p','p<sub>1</sub> = (1 – p)<sup>2</sup>','p<sub>1</sub> = p · (1 – p)','p<sub>1</sub> ≤ p','p<sub>1</sub> = p<sup>2</sup>'],right:[3,4],
 hints:['Unabhängig: Wahrscheinlichkeiten multiplizieren.','Eine Zahl zwischen 0 und 1 wird beim Quadrieren nicht größer.'],sol:'p<sub>1</sub> = p<sup>2</sup> und p<sub>1</sub> ≤ p',
 expl:'Zwei unabhängige Gewinne: p · p = p². Weil 0 ≤ p ≤ 1, ist p² ≤ p. 2 · p kann größer als 1 werden, (1 – p)² wäre zweimal verlieren, p · (1 – p) ist Gewinn und dann Verlust.'}]});

/* 22 */
T1.push({nr:22,title:'Eissalon',items:[{id:'A22',type:'input',gk:'WS 2.4',
 q:'In einem Eissalon werden 24 verschiedene Eissorten angeboten.<br><br><b>Aufgabenstellung:</b><br>Geben Sie die Anzahl der Möglichkeiten an, aus den 24 angebotenen Eissorten 3 verschiedene Eissorten auszuwählen. (Dabei spielt die Reihenfolge der Auswahl keine Rolle.)',
 fields:[IN('Anzahl:','Möglichkeiten',100,'Anzahl')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v===2024)return ok('Richtig: (24 über 3) = 2 024.');if(v===12144)return no('Das zählt die Reihenfolge mit. Jede Auswahl kommt 3! = 6-mal vor.');if(v===13824)return no('24³ erlaubt gleiche Sorten und Reihenfolge.');if(v===72)return no('24 · 3 zählt nichts Sinnvolles. Binomialkoeffizient (24 über 3).');return no('Noch nicht. Ohne Reihenfolge, ohne Wiederholung: (24 über 3).')},
 hints:['Mit Reihenfolge: 24 · 23 · 22.','Jede Dreierauswahl kommt dabei 3 · 2 · 1 = 6-mal vor.'],sol:binom(24,3)+' = 2 024',
 expl:'24 · 23 · 22 = 12 144 Möglichkeiten mit Reihenfolge. Jede Auswahl von 3 Sorten lässt sich auf 6 Arten anordnen. 12 144 : 6 = 2 024. Mit Technologie: nCr(24, 3).'}]});

/* 23 */
T1.push({nr:23,title:'Wahrscheinlichkeit eines Ereignisses',items:[{id:'A23',type:'mc',gk:'WS 3.2*',
 q:'Ein Zufallsexperiment wird n-mal durchgeführt (n ∈ ℕ mit n ≥ 12).<br>Die Zufallsvariable X gibt an, wie oft ein bestimmtes Ereignis bei diesen n Durchführungen eintritt.<br>Die Wahrscheinlichkeit, dass dieses Ereignis mindestens 10-mal eintritt, beträgt 35 %.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die jedenfalls zutreffen.',
 opts:['P(X = 0) = 0','P(X ≤ 10) = 0,35','P(X &lt; 9) ≤ 0,65','P(X ≥ 10) = 0,35','P(X &gt; 11) &gt; 0,4'],right:[2,3],
 hints:['„Mindestens 10-mal“ ist X ≥ 10.','Das Gegenereignis X ≤ 9 hat 0,65. X &lt; 9 ist ein Teil davon.'],sol:'P(X ≥ 10) = 0,35 und P(X &lt; 9) ≤ 0,65',
 expl:'P(X ≥ 10) = 0,35 ist direkt der Satz aus der Angabe. Dann gilt P(X ≤ 9) = 0,65, und X &lt; 9 ist noch weniger, also höchstens 0,65. X &gt; 11 ist ein Teil von X ≥ 10 und hat damit höchstens 0,35.'}]});

/* 24 */
T1.push({nr:24,title:'Qualitätssicherung',items:[{id:'A24',type:'input',gk:'WS 3.2*',
 q:'Im Zuge der Qualitätssicherung bei der Produktion von Porzellanfiguren werden diese nach ihrer Fertigstellung auf Fehler hin überprüft. Erfahrungsgemäß weiß man, dass 2 % der Porzellanfiguren fehlerhaft sind.<br>Es wird eine Zufallsstichprobe von n Porzellanfiguren entnommen (n ∈ ℕ mit n ≥ 2). Die Anzahl an fehlerhaften Porzellanfiguren wird als binomialverteilt angenommen.<br>Das Ereignis, dass mindestens 1 der n Porzellanfiguren fehlerhaft ist, wird mit E bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie mithilfe von n eine Formel zur Berechnung der Wahrscheinlichkeit P(E) auf.',
 fields:[IN('<span class="b6">P(E) =</span>','',200,'Formel',{text:1,ph:'mit n'})],
 grade:a=>{const f=Ex((a.v||[])[0],['n']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie n.');const T=[{n:2},{n:5},{n:20}],ch=g=>sameF(f,g,T);
   if(ch(V=>1-Math.pow(0.98,V.n)))return ok('Richtig: P(E) = 1 – 0,98ⁿ.');if(ch(V=>Math.pow(0.98,V.n)))return no('Das ist P(keine fehlerhaft), das Gegenereignis.');if(ch(V=>1-Math.pow(0.02,V.n)))return no('0,02ⁿ wäre „alle fehlerhaft“. Das Gegenereignis von E ist „keine fehlerhaft“.');if(ch(V=>0.02*V.n))return no('n · 0,02 ist der Erwartungswert, keine Wahrscheinlichkeit.');return no('Noch nicht. Gegenereignis: keine Figur fehlerhaft.')},
 hints:['Gegenereignis von „mindestens 1“: „keine“.','P(keine fehlerhaft) = 0,98<sup>n</sup>.'],sol:'P(E) = 1 – 0,98<sup>n</sup>',
 expl:'„Mindestens 1“ rechnet man über das Gegenereignis. Jede Figur ist mit 0,98 fehlerfrei, n Figuren unabhängig: 0,98<sup>n</sup>. Also P(E) = 1 – 0,98<sup>n</sup>.'}]});

window.T1_2023_09=T1;
})();
/* Maturatrainer · Probematura Nebentermin 19. September 2023, Teil 2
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
const HM=K=>x=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const [x0,y0,m0]=K[i],[x1,y1,m1]=K[i+1],h=x1-x0,t=(x-x0)/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*y0+(t3-2*t2+t)*h*m0+(-2*t3+3*t2)*y1+(t3-t2)*h*m1};
const RP='<button class="btn sec sm" data-replay>Nochmal</button>';
const vF=s=>{let v=numP(s);if(isNaN(v)){const f=Ex(s,[]);v=f?f({}):NaN}return v};
const IS=(a,b,f)=>'∫<sub>'+a+'</sub><sup>'+b+'</sup> '+f;

/* ================= 25 Triathlon ================= */
const P25={S:[600,0],B1:[0,360.5],B2:[140,700],B3:[820,130],Z:[1130,40]};
function fig25(sol){const pl=P({W:420,H:280,x0:-120,x1:1300,y0:-80,y1:800,l:10,r:10,t:10,b:10});const p=k=>[pl.sx(P25[k][0]),pl.sy(P25[k][1])],G='#7B8496';
 const arr=(a,b,c,w)=>{const A=p(a),B=p(b),an=Math.atan2(B[1]-A[1],B[0]-A[0]),e=[B[0]-6*Math.cos(an),B[1]-6*Math.sin(an)];return ln(A[0],A[1],e[0],e[1],c,w)+'<path d="M'+B[0]+' '+B[1]+'L'+(B[0]-11*Math.cos(an-0.35))+' '+(B[1]-11*Math.sin(an-0.35))+'L'+(B[0]-11*Math.cos(an+0.35))+' '+(B[1]-11*Math.sin(an+0.35))+'Z" fill="'+c+'"/>'};
 let s=ln(pl.sx(-60),pl.sy(0),pl.sx(1280),pl.sy(0),INK,1.3)+ln(pl.sx(0),pl.sy(-60),pl.sx(0),pl.sy(790),INK,1.3)+tx(pl.sx(1270),pl.sy(0)-6,'x in m',{it:1,a:'end',fs:11})+tx(pl.sx(0)+6,pl.sy(770),'y in m',{it:1,fs:11})+tx(pl.sx(0)-6,pl.sy(0)+14,'O',{it:1,a:'end'});
 s+=arr('B1','B2',G,1.8)+arr('B2','B3',G,1.8)+arr('B3','S',G,1.8)+arr('B2','Z',G,1.8)+arr('S','B1',INK,2.6);
 Object.keys(P25).forEach(k=>{const q=p(k);s+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.5" fill="'+INK+'"/>'+tx(q[0]+(k==='B1'?-8:6),q[1]+(k==='S'?16:-6),k.replace(/(\d)/,'<tspan baseline-shift="sub" font-size="8">$1</tspan>'),{it:1,a:k==='B1'?'end':'start'})});
 if(sol)s+=tx((p('S')[0]+p('B1')[0])/2+8,(p('S')[1]+p('B1')[1])/2-6,'700',{c:OKC,fs:12})+tx(pl.sx(300),pl.sy(0)+14,'600',{c:OKC,fs:12,a:'middle'});
 return box(420,280,s,'Schwimmstrecke mit Kontrollpunkten')}
T2.push({nr:25,teil:2,title:'Triathlon',intro:'Triathlon ist ein Bewerb, bei dem die Sportlerinnen und Sportler einen Schwimmbewerb, einen Radbewerb und einen Laufbewerb in genau dieser Reihenfolge absolvieren.',items:[
{id:'25a1',label:'a1',type:'input',gk:'AG 4.1*',
 q:'Der Verlauf der Schwimmstrecke eines bestimmten Triathlons ist in der nachstehenden Abbildung modellhaft dargestellt. Der Schwimmbewerb startet im Punkt S und endet im Punkt Z, dazwischen müssen die Kontrollpunkte B<sub>1</sub>, B<sub>2</sub>, B<sub>3</sub>, S, B<sub>1</sub> und B<sub>2</sub> in genau dieser Reihenfolge erreicht werden.'+fig25()+'Die Entfernung vom Punkt S = (600 | 0) zum Punkt B<sub>1</sub> beträgt 700 m.<br><br><b>1)</b> Berechnen Sie die y-Koordinate von B<sub>1</sub>.',
 fields:[IN('<span class="b6">B<sub>1</sub> = (0 |</span>','<span class="b6">)</span>',90,'y-Koordinate')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,360.5,0.6))return ok('Richtig: √(700² – 600²) ≈ 360,6.');if(tol(v,921.95,1))return no('Das ist √(700² + 600²). 700 m ist die Hypotenuse, also abziehen.');if(tol(v,100,0.1))return no('Strecken im rechtwinkeligen Dreieck nicht einfach abziehen: Pythagoras.');return no('Noch nicht. Dreieck O, S, B₁ mit rechtem Winkel in O.')},
 hints:['O, S und B<sub>1</sub> bilden ein rechtwinkeliges Dreieck.','700 ist die Hypotenuse, 600 eine Kathete.'],sol:'y = √(700<sup>2</sup> – 600<sup>2</sup>) = 360,5… m',solFig(d){d.innerHTML=fig25(true)},expl:'B<sub>1</sub> liegt auf der y-Achse. Das Dreieck O S B<sub>1</sub> hat den rechten Winkel in O. Pythagoras: y² + 600² = 700², also y = √130 000 ≈ 360,6.',
 walk:()=>[{t:'Grafik',html:'<h3>Rechtwinkeliges Dreieck</h3>'+RP,fig:el=>{const go=()=>anim(1600,k=>{const X=x=>90+x*0.6,Y=y=>260-y*0.6;let s=ln(X(0),Y(0),X(700),Y(0),NE,1.2)+ln(X(0),Y(0),X(0),Y(420),NE,1.2);s+=ln(X(0),Y(0),X(600),Y(0),CY,3)+T(X(300),Y(0)+22,'600',CY,{a:'middle'});if(k>.3)s+=ln(X(600),Y(0),X(0),Y(360.5*Math.min(1,(k-.3)*2)),AM,3)+T(X(330),Y(200),'700',AM);if(k>.7)s+=ln(X(0),Y(0),X(0),Y(360.5),CY,3)+T(X(0)-10,Y(180),'y ≈ 360,6',CY,{a:'end'})+'<path d="M'+X(0)+' '+(Y(0)-14)+'h14v14" fill="none" stroke="'+NE+'"/>';el.innerHTML=SV('Pythagoras',s)});go();return go}},
  {t:'Händisch',html:'<h3>Pythagoras</h3>'+HANDBTNS,fig:handStep([['y<sup>2</sup> + 600<sup>2</sup> = 700<sup>2</sup>','rechter Winkel in O'],['y<sup>2</sup> = 130 000',''],['y ≈ 360,6 m','']])}]},
{id:'25b1',label:'b1',type:'open',gk:'AN 4.3*',rows:3,ph:'z. B. Damit wird … berechnet.',
 q:'Beim Radbewerb eines bestimmten Triathlons startet Stefanie 1,45 min vor Tanja.<br>t … Zeit in min<br>t = 0 … Zeitpunkt, zu dem Stefanie startet<br>v<sub>Stefanie</sub>(t) … Geschwindigkeit von Stefanie zum Zeitpunkt t in km/min<br>v<sub>Tanja</sub>(t) … Geschwindigkeit von Tanja zum Zeitpunkt t in km/min<br>Stefanie erreicht das Ziel des Radbewerbs nach einer Fahrzeit von 291 min. Zu dieser Zeit ist Tanja noch auf der Radstrecke.<br><br><b>1)</b> Interpretieren Sie, was mit dem nachstehenden Ausdruck im gegebenen Sachzusammenhang berechnet werden kann.<div class="formula">'+IS(0,291,'v<sub>Stefanie</sub>(t) dt')+' – '+IS('1,45',291,'v<sub>Tanja</sub>(t) dt')+'</div>',
 rub:{min:15,need:2,crit:[{t:'die Strecke, die Tanja noch bis zum Ziel fehlt',any:[/(rest|verbleib|übrig|noch\s*(zu\s*fahren|fehl|zurückzulegen)|fehlend|bis\s*(zum|ins)\s*ziel)/i,/vorsprung|abstand|entfernung\s*zwischen/i]},{t:'zum Zeitpunkt, an dem Stefanie ins Ziel kommt (Einheit km)',any:[/stefanie\s*(ins|im|das)?\s*ziel|291|(wenn|als|sobald)\s*stefanie|km\b/i]}],
  flags:[{re:/geschwindigkeit/i,msg:'Integrale von Geschwindigkeiten ergeben Strecken, keine Geschwindigkeiten.'},{re:/vorsprung|abstand/i,msg:'Rechnerisch stimmt das. Das Korrekturheft formuliert es als Reststrecke von Tanja bis zum Ziel.'}]},
 hints:['Das erste Integral ist die ganze Radstrecke, die Stefanie gefahren ist.','Das zweite ist der Weg, den Tanja bis t = 291 geschafft hat.'],sol:'Damit wird die Wegstrecke (in km) berechnet, die Tanja noch bis zum Ziel des Radbewerbs fehlt, wenn Stefanie ins Ziel kommt.',expl:'Stefanie fährt von 0 bis 291 die ganze Strecke. Tanja startet bei 1,45 und ist bis 291 ein Stück weniger weit gekommen. Ganze Strecke minus Tanjas Weg ergibt das Stück, das Tanja in diesem Moment noch fehlt.',
 walk:()=>[{t:'Bedeutung',html:'<h3>Zwei Wege</h3>'+HANDBTNS,fig:handStep([[IS(0,291,'v<sub>Stefanie</sub> dt'),'Stefanies Weg = ganze Radstrecke'],[IS('1,45',291,'v<sub>Tanja</sub> dt'),'Tanjas Weg bis zu diesem Moment'],['Differenz','Reststrecke von Tanja in km']])}]},
{id:'25c1',label:'c1',type:'input',gk:'FA 2.2*',
 q:'Michael nimmt an einem bestimmten Triathlon teil.<br>Michael startet in den abschließenden 42,195 km langen Laufbewerb mit einer bisherigen Gesamtzeit von 5 h 12 min 38 s.<br>Michael beendet den Triathlon mit einer Gesamtzeit von 7 h 36 min 56 s.<br><br><b>1)</b> Berechnen Sie Michaels Durchschnittsgeschwindigkeit im Laufbewerb in km/h.',
 fields:[IN('<span class="b6">v ≈</span>','km/h',90,'Geschwindigkeit')],
 grade:a=>{const v=numP((a.v||[])[0]);if(v>=17.5&&v<=17.6)return ok('Richtig: 42,195 km in 2,405 h, rund 17,5 km/h.');if(tol(v,5.54,0.05))return no('Das ist die Gesamtzeit. Gesucht ist nur die Zeit des Laufs.');if(tol(v,17.66,0.06)||tol(v,17.33,0.06))return no('Minuten und Sekunden genau umrechnen: 2 h 24 min 18 s = 2,405 h.');return no('Noch nicht. Laufzeit = Differenz der Gesamtzeiten, in Stunden umrechnen.')},
 hints:['Laufzeit: 7 h 36 min 56 s – 5 h 12 min 38 s = 2 h 24 min 18 s.','In Stunden: 2 + 24/60 + 18/3600 = 2,405 h.'],sol:'42,195 : 2,405 ≈ 17,5 km/h',expl:'Die Differenz der Zeiten ist die Laufzeit: 2 h 24 min 18 s = 2,405 h. Weg durch Zeit: 42,195 : 2,405 ≈ 17,54 km/h.',
 walk:()=>[{t:'Händisch',html:'<h3>Zeit, dann Tempo</h3>'+HANDBTNS,fig:handStep([['7:36:56 – 5:12:38 = 2:24:18','Laufzeit'],['2 + '+fr(24,60)+' + '+fr(18,3600)+' = 2,405 h',''],['v = '+fr('42,195','2,405')+' ≈ 17,5 km/h','']])}]},
{id:'25d1',label:'d1',type:'input',gk:'AN 1.1*',
 q:'Der wohl bekannteste Triathlon-Bewerb ist die Ironman World Championship in Hawaii.<br>Die Funktion f: ℕ → ℝ mit f(t) = 0,1275 · t<sup>3</sup> – 8,525 · t<sup>2</sup> + 198,425 · t + 15 beschreibt in Abhängigkeit von der Zeit t für den Zeitraum von 1978 bis 2018 modellhaft die Anzahl der Personen, die an diesem Bewerb teilnehmen (t in Jahren mit t = 0 für das Jahr 1978).<br>Die Anzahl der Personen, die an diesem Bewerb teilnehmen, ist im Zeitraum von 1978 bis 2018 im Mittel um n Personen pro Jahr gestiegen.<br><br><b>1)</b> Berechnen Sie n.',
 fields:[IN('<span class="b6">n ≈</span>','Personen pro Jahr',90,'n')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,61.425,0.01))return ok('Richtig: (f(40) – f(0)) : 40 = 61,425.');if(tol(v,61.8,0.01))return no('f(0) = 15 muss abgezogen werden: Gefragt ist der Anstieg.');if(tol(v,2457,1))return no('Das ist der Anstieg in 40 Jahren. Pro Jahr: durch 40.');if(tol(v,59.93,0.1))return no('2018 ist t = 40, nicht 41.');return no('Noch nicht. Gefragt ist eine mittlere Änderungsrate. Welche zwei Zeitpunkte gehören dazu, und wodurch wird geteilt?')},
 hints:['2018 entspricht t = 40.','Differenzenquotient: (f(40) – f(0)) : (40 – 0).'],sol:'n = '+fr('f(40) – f(0)',40)+' = 61,425',expl:'f(40) = 2 472, f(0) = 15. Der Anstieg 2 457 Personen in 40 Jahren ergibt im Mittel 61,425 pro Jahr.',
 walk:()=>[{t:'Händisch',html:'<h3>Differenzenquotient</h3>'+HANDBTNS,fig:handStep([['f(40) = 2 472, &nbsp; f(0) = 15',''],['n = '+fr('2 472 – 15',40),''],['n = 61,425','']])},{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['f(t) := 0.1275t^3 - 8.525t^2 + 198.425t + 15',''],['(f(40) - f(0))/40','61.425']],['','Mittlere Änderungsrate.'])}]}
]});

/* ================= 26 Mensch ärgere Dich nicht ================= */
const B26=(n,k)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return c*Math.pow(.6,k)*Math.pow(.4,n-k)};
T2.push({nr:26,teil:2,title:'„Mensch ärgere Dich nicht“',intro:'„Mensch ärgere Dich nicht“ ist ein Brettspiel für mindestens zwei Personen. Ziel des Spieles ist es, die eigenen 4 gleichfarbigen Spielfiguren möglichst schnell von den Startfeldern zu den Zielfeldern zu bewegen.',items:[
{id:'26a1',label:'a1',type:'input',gk:'WS 2.3*',
 q:'In einem Stoffsäckchen befinden sich 4 rote, 4 gelbe und 4 blaue Spielfiguren eines „Mensch ärgere Dich nicht“-Spieles. Isabella zieht zufällig und ohne Zurücklegen 4 Spielfiguren.<br><br><b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass alle 4 gezogenen Spielfiguren rot sind.',
 fields:[IN('<span class="b6">P ≈</span>','',110,'Wahrscheinlichkeit')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,1/495,0.00006))return ok('Richtig: 4/12 · 3/11 · 2/10 · 1/9 = 1/495 ≈ 0,002.');if(tol(v,1/81,0.0002))return no('(1/3)⁴ gilt mit Zurücklegen. Ohne Zurücklegen werden Zähler und Nenner kleiner.');if(tol(v,0.0242,0.0006))return no('Reihenfolge spielt keine Rolle, nicht mal 4! rechnen.');return no('Noch nicht. Ohne Zurücklegen: 4/12 · 3/11 · 2/10 · 1/9.')},
 hints:['Erste Figur rot: 4 von 12.','Danach sind nur noch 3 rote unter 11 Figuren.'],sol:fr(4,12)+' · '+fr(3,11)+' · '+fr(2,10)+' · '+fr(1,9)+' = '+fr(1,495)+' ≈ 0,002',expl:'Jedes Mal fehlt eine rote Figur und eine Figur insgesamt. Das Produkt ist 24 : 11 880 = 1/495, also rund 0,2 %. Gleich: 1 : (12 über 4).',
 walk:()=>[{t:'Händisch',html:'<h3>Baum, ein Pfad</h3>'+HANDBTNS,fig:handStep([[fr(4,12)+' · '+fr(3,11)+' · '+fr(2,10)+' · '+fr(1,9),'ohne Zurücklegen'],['= '+fr(24,'11 880')+' = '+fr(1,495),''],['≈ 0,0020','rund 0,2 %']])}]},
{id:'26a2',label:'a2',type:'input',gk:'WS 3.1*',
 q:'Isabella hat alle roten Spielfiguren entnommen. Das Stoffsäckchen enthält also nur mehr die 4 gelben und die 4 blauen Spielfiguren.<br>Nun zieht Fatima so oft ohne Zurücklegen je 1 Spielfigur, bis sie alle 4 gelben Spielfiguren gezogen hat.<br>Die Zufallsvariable X beschreibt die Anzahl der Züge k, die Fatima benötigt, bis sie alle 4 gelben Spielfiguren gezogen hat. Durch die nachstehende Tabelle ist die Wahrscheinlichkeitsverteilung der Zufallsvariablen X gegeben.<table class="tbl"><tr><th>k</th><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr><tr><th>P(X = k)</th><td>'+fr(1,70)+'</td><td>u</td><td>'+fr(10,70)+'</td><td>'+fr(20,70)+'</td><td>v</td></tr></table><b>2)</b> Berechnen Sie u und v.',
 fields:[IN('<span class="b6">u =</span>','',90,'u',{text:1}),IN('<span class="b6">v =</span>','',90,'v',{text:1})],
 grade:a=>{const u=vF((a.v||[])[0]),v=vF((a.v||[])[1]);if(tol(u,4/70,1e-4)&&tol(v,0.5,1e-4))return ok('Richtig: u = 4/70, v = 35/70.');if(tol(u+v,39/70,1e-4))return no('Die Summe stimmt (39/70). Jetzt u getrennt: Unter den ersten 4 Zügen genau 3 gelbe, dann der 5. gelb.');if(tol(u,4/70,1e-4))return half('u stimmt. v folgt aus der Summe 1.');if(tol(v,0.5,1e-4))return half('v stimmt. u: genau 1 blaue unter den ersten 4, der 5. Zug gelb.');return no('Noch nicht. Erst u über einen Pfad, dann v aus „Summe = 1“.')},
 hints:['X = 5: In den ersten 4 Zügen sind 3 gelbe und 1 blaue, der 5. Zug ist gelb. Die blaue kann an 4 Stellen liegen.','Alle Wahrscheinlichkeiten zusammen ergeben 1.'],sol:'u = '+fr(4,70)+' = '+fr(2,35)+', &nbsp; v = '+fr(35,70)+' = '+fr(1,2),expl:'Ein Pfad für X = 5, etwa B G G G G: 4/8 · 4/7 · 3/6 · 2/5 · 1/4 = 1/70. Die blaue Figur kann an 4 Stellen vor dem letzten gelben Zug stehen: u = 4/70. Dann v = 1 – (1 + 4 + 10 + 20)/70 = 35/70.',
 walk:()=>[{t:'Händisch',html:'<h3>Pfad, dann Rest</h3>'+HANDBTNS,fig:handStep([['B G G G G: '+fr(4,8)+' · '+fr(4,7)+' · '+fr(3,6)+' · '+fr(2,5)+' · '+fr(1,4)+' = '+fr(1,70),'ein Pfad'],['u = 4 · '+fr(1,70)+' = '+fr(4,70),'blaue an 4 Stellen'],['v = 1 – '+fr('1 + 4 + 10 + 20',70)+' = '+fr(35,70),'Summe 1']])}]},
{id:'26b1',label:'b1',type:'zuord',gk:'WS 3.2*',pm:'[0 / ½ / 1 P.]',
 q:'Isabella gewinnt gegen ihre Freundin Fatima durchschnittlich 3 von 5 Partien „Mensch ärgere Dich nicht“. In den bevorstehenden Sommerferien werden die beiden Mädchen n Partien gegeneinander spielen (n gerade, n &gt; 2).<br>Die binomialverteilte Zufallsvariable Y gibt an, wie viele der n Partien von Isabella gewonnen werden.<br>Gegeben sind vier Wahrscheinlichkeiten und sechs Ereignisse.<br><br><b>1)</b> Ordnen Sie den vier Wahrscheinlichkeiten jeweils das mit dieser Wahrscheinlichkeit eintretende Ereignis aus A bis F zu.',
 rows:[[binom('n',fr('n',2))+' · 0,6<sup>n/2</sup> · 0,4<sup>n/2</sup>','A'],['1 – 0,4<sup>n</sup> – n · 0,6 · 0,4<sup>n–1</sup>','B'],['1 – 0,6<sup>n</sup>','E'],['n · 0,6<sup>n–1</sup> · 0,4','D']],
 opts:[['A','Isabella gewinnt genau die Hälfte der n Partien.'],['B','Isabella gewinnt mindestens 2 der n Partien.'],['C','Isabella verliert mehr als die Hälfte der n Partien.'],['D','Isabella verliert genau 1 der n Partien.'],['E','Isabella verliert mindestens 1 der n Partien.'],['F','Isabella gewinnt höchstens 1 der n Partien.']],
 hints:['0,6 gehört zu einem Gewinn, 0,4 zu einem Verlust.','0,6<sup>n</sup>: alle gewonnen. 1 minus das: mindestens einmal verloren.'],sol:'A, B, E, D',expl:'Erste Zeile: genau n/2 Gewinne. Zweite: 1 minus „keinen Gewinn“ minus „genau einen Gewinn“, also mindestens 2 Gewinne. Dritte: Gegenereignis von „alle gewonnen“, also mindestens 1 Verlust. Vierte: n – 1 Gewinne und 1 Verlust.',
 walk:()=>[{t:'Lesen',html:'<h3>Hochzahl bei 0,6 = Gewinne</h3>'+HANDBTNS,fig:handStep([['0,6<sup>n/2</sup> · 0,4<sup>n/2</sup>','n/2 Gewinne → A'],['1 – 0,4<sup>n</sup> – n · 0,6 · 0,4<sup>n–1</sup>','ohne 0 und 1 Gewinn → B'],['1 – 0,6<sup>n</sup>','nicht alles gewonnen → E'],['n · 0,6<sup>n–1</sup> · 0,4','genau 1 Verlust → D']])}]},
{id:'26b2',label:'b2',type:'input',gk:'WS 3.2*',
 q:'Der Erwartungswert von Y wird mit μ, die Standardabweichung von Y mit σ bezeichnet.<br><br><b>2)</b> Berechnen Sie die Wahrscheinlichkeit P(μ – σ &lt; Y &lt; μ + σ) für n = 14.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'Wahrscheinlichkeit')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,0.7256,0.0008))return ok('Richtig: μ = 8,4, σ ≈ 1,83, P(7 ≤ Y ≤ 10) ≈ 0,726.');if(tol(v,0.8174,0.001))return no('Das ist P(6 ≤ Y ≤ 10). μ – σ ≈ 6,57, also beginnt das Intervall bei 7.');if(tol(v,0.8101,0.001))return no('Das ist P(7 ≤ Y ≤ 11). μ + σ ≈ 10,23, also endet es bei 10.');return no('Noch nicht. μ = 14 · 0,6, σ = √(14 · 0,6 · 0,4). Dann die ganzen Zahlen im Intervall.')},
 hints:['μ = 8,4, σ = √3,36 ≈ 1,83.','Zwischen 6,57 und 10,23 liegen die ganzen Zahlen 7 bis 10.'],sol:'P(7 ≤ Y ≤ 10) = 0,7255…',expl:'μ = 8,4 und σ ≈ 1,833. Das Intervall reicht von 6,57 bis 10,23. Y nimmt nur ganze Werte an, also Y = 7, 8, 9 oder 10. Summe ≈ 0,7256.',
 walk:()=>[{t:'Grafik',html:'<h3>Balken im Intervall</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:-0.5,x1:14.5,y0:0,y1:0.24});const go=()=>anim(1600,k=>{let s=pl.axes([0,2,4,6,8,10,12,14],[0.1,0.2],'y','P');for(let j=0;j<=14;j++){const p=B26(14,j),inn=j>=7&&j<=10&&k>.5;s+='<rect x="'+(pl.sx(j-0.35))+'" y="'+pl.sy(p*Math.min(1,k*2))+'" width="'+(pl.sx(0.7)-pl.sx(0))+'" height="'+(pl.sy(0)-pl.sy(p*Math.min(1,k*2)))+'" fill="'+(inn?AM:CY)+'" opacity="'+(inn?1:.55)+'"/>'}
  if(k>.5)s+=ln(pl.sx(6.567),pl.sy(0),pl.sx(6.567),pl.sy(0.23),WH,1.5,'5 4')+ln(pl.sx(10.233),pl.sy(0),pl.sx(10.233),pl.sy(0.23),WH,1.5,'5 4')+T(pl.sx(8.4),pl.sy(0.225),'μ ± σ',WH,{a:'middle'});if(k>.85)s+=T(pl.sx(12.2),pl.sy(0.16),'≈ 0,726',AM);el.innerHTML=SV('Binomialverteilung n = 14',s)});go();return go}},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['μ := 14*0.6','8.4'],['σ := sqrt(14*0.6*0.4)','1.833'],['Binomial(14, 0.6, 10, true) - Binomial(14, 0.6, 6, true)','0.7256']],['','','P(Y ≤ 10) – P(Y ≤ 6)'])}]}
]});

/* ================= 27 Bienenhaltung ================= */
const TAB27='<table class="tbl"><tr><th>Jahr</th><th>Anzahl der Imker/innen</th><th>Anzahl der Bienenvölker</th></tr><tr><td>2015</td><td>26 063</td><td>347 128</td></tr><tr><td>2016</td><td>26 609</td><td>354 080</td></tr><tr><td>2017</td><td>27 580</td><td>353 267</td></tr><tr><td>2018</td><td>28 432</td><td>373 412</td></tr><tr><td>2019</td><td>30 237</td><td>390 607</td></tr></table>';
T2.push({nr:27,teil:2,title:'Bienenhaltung in Österreich',intro:'Die nachstehende Tabelle gibt Auskunft über die Anzahl der Imker/innen und ihrer Bienenvölker in Österreich im Zeitraum von 2015 bis 2019.'+TAB27,items:[
{id:'27a1',label:'a1',type:'open',gk:'WS 1.3*',rows:3,ph:'Ein ganzer Satz …',
 q:'Maja führt mit Werten aus der obigen Tabelle die folgende Berechnung durch:<div class="formula">'+fr('353 267','27 580')+' ≈ 13</div><b>1)</b> Interpretieren Sie das Ergebnis dieser Berechnung im gegebenen Sachzusammenhang.',
 rub:{min:15,need:3,crit:[{t:'Bienenvölker pro Imker/in',any:[/(völker|bienenvölker)[^.]{0,40}(pro|je|auf\s*(eine|einen)|für\s*(eine|einen))\s*imker/i,/imker\w*[^.]{0,30}(betreut|hat|besitzt|hält)[^.]{0,30}völker/i,/imker\w*.{0,80}völker/i]},{t:'im Durchschnitt (rund 13)',any:[/durchschnitt|im\s*mittel|mittlere|gemittelt|ungefähr|rund|etwa|ca\./i]},{t:'im Jahr 2017',any:[/2017/]}],
  flags:[{re:/prozent|%/i,msg:'Das Ergebnis ist eine Anzahl pro Person, kein Prozentsatz.'},{re:/2015|2019/,msg:'Die Werte 353 267 und 27 580 stammen aus dem Jahr 2017.'}]},
 hints:['Beide Zahlen stammen aus der Zeile 2017.','Bienenvölker durch Imker/innen: Völker pro Person.'],sol:'Im Jahr 2017 betreute eine Imkerin bzw. ein Imker in Österreich durchschnittlich rund 13 Bienenvölker.',expl:'Völker geteilt durch Personen ergibt Völker pro Person. Weil nicht jede Person gleich viele hat, ist es ein Durchschnitt. Das Jahr gehört dazu.',
 walk:()=>[{t:'Bedeutung',html:'<h3>Zähler durch Nenner</h3>'+HANDBTNS,fig:handStep([['353 267','Bienenvölker 2017'],['27 580','Imker/innen 2017'],['≈ 13','Völker pro Imker/in, im Durchschnitt']])}]},
{id:'27b1',label:'b1',type:'input',gk:'FA 3.2*',
 q:'Die Anzahl der Imker/innen in Österreich wird in Abhängigkeit von der Zeit t durch die quadratische Funktion f der Form f(t) = c · t<sup>2</sup> + d mit c, d ∈ ℝ modelliert (t in Jahren mit t = 0 für das Jahr 2015).<br>Die entsprechenden Funktionswerte von f stimmen für die Jahre 2015 und 2019 mit den Werten aus der obigen Tabelle überein.<br><br><b>1)</b> Berechnen Sie c und d.',
 fields:[IN('<span class="b6">c =</span>','',100,'c'),IN('<span class="b6">d =</span>','',100,'d')],
 grade:a=>{const c=numP((a.v||[])[0]),d=numP((a.v||[])[1]);if(tol(c,260.875,0.01)&&tol(d,26063,0.5))return ok('Richtig: d = 26 063, c = 4 174 : 16 = 260,875.');if(tol(d,26063,0.5)&&tol(c,1043.5,0.1))return no('d stimmt. 2019 ist t = 4, und es steht t², also 16 · c.');if(tol(d,26063,0.5)&&tol(c,166.96,0.1))return no('d stimmt. 2019 ist t = 4, nicht t = 5.');if(tol(d,26063,0.5))return no('d stimmt. c aus 16c + 26 063 = 30 237.');return no('Noch nicht. Setzen Sie die beiden Werte aus der Tabelle ein, zuerst den für t = 0.')},
 hints:['f(0) = d = 26 063.','f(4) = 16 · c + 26 063 = 30 237.'],sol:'d = 26 063, &nbsp; c = 260,875',expl:'Bei t = 0 fällt c · t² weg, also d = 26 063. 2019 ist t = 4: 16c = 30 237 – 26 063 = 4 174, c = 260,875.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Bedingungen</h3>'+HANDBTNS,fig:handStep([['f(0) = d = 26 063','2015'],['f(4) = 16c + 26 063 = 30 237','2019'],['c = '+fr('4 174',16)+' = 260,875','']])}]},
{id:'27c1',label:'c1',type:'input',gk:'FA 5.1*',
 q:'Niedrige Temperaturen führen zu einer Wintersterblichkeit von Bienenvölkern. Die Anzahl der Bienenvölker würde ohne eine erneute Aufzucht durch die Imker/innen jährlich um durchschnittlich 16 % abnehmen.<br>Die Anzahl der Bienenvölker in Österreich, die es ohne eine erneute Aufzucht geben würde, wird durch die Exponentialfunktion g beschrieben.<br>Es gilt:<br>t … Zeit in Jahren mit t = 0 für das Jahr 2015<br>g(t) … Anzahl der Bienenvölker in Österreich zur Zeit t<br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von g auf.',
 fields:[IN('<span class="b6">g(t) =</span>','',220,'Term für g(t)',{text:1,ph:'z. B. 250·1,3^t'})],
 grade:a=>{const f=Ex((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie t.');const T=[{t:0},{t:1},{t:3.5}],ch=g=>sameF(f,g,T);if(ch(V=>347128*Math.pow(0.84,V.t)))return ok('Richtig: g(t) = 347 128 · 0,84^t.');if(ch(V=>347128*Math.pow(0.16,V.t)))return no('0,16 ist der Anteil, der wegfällt. Der Faktor ist das, was bleibt.');if(ch(V=>347128*Math.pow(1.16,V.t)))return no('Abnahme: Faktor kleiner als 1.');if(ch(V=>347128*Math.exp(-0.16*V.t)))return no('e^(–0,16t) entspricht nicht genau 16 % pro Jahr. Welcher Anteil bleibt nach einem Jahr übrig?');return no('Noch nicht. Startwert 2015 mal Faktor pro Jahr hoch t.')},
 hints:['Startwert: Bienenvölker 2015.','16 % weniger heißt Faktor 0,84.'],sol:'g(t) = 347 128 · 0,84<sup>t</sup>',expl:'Bei t = 0 (2015) gibt es 347 128 Völker. Jedes Jahr bleiben 84 % übrig, also wird mit 0,84 multipliziert.',
 walk:()=>[{t:'Händisch',html:'<h3>c · a^t</h3>'+HANDBTNS,fig:handStep([['c = 347 128','Startwert 2015'],['a = 1 – 0,16 = 0,84','16 % Abnahme'],['g(t) = 347 128 · 0,84<sup>t</sup>','']])}]},
{id:'27c2',label:'c2',type:'input',gk:'FA 5.5*',
 q:'<b>2)</b> Berechnen Sie, nach welcher Zeitdauer sich die Anzahl der Bienenvölker in Österreich gemäß der Exponentialfunktion g halbiert.',
 fields:[IN('<span class="b6">nach rund</span>','Jahren',90,'Zeitdauer')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,3.98,0.1))return ok('Richtig: 0,84^t = 0,5 ergibt t ≈ 3,98, also rund 4 Jahre.');if(tol(v,3.125,0.05))return no('Linear gerechnet (50 : 16). Die Abnahme ist exponentiell.');if(tol(v,4.33,0.05))return no('ln(2) : 0,16 gilt für e^(–0,16t). Hier ist der Faktor 0,84.');return no('Noch nicht. Auf welchen Bruchteil des Startwerts soll der Wert sinken? Der Startwert selbst kürzt sich weg.')},
 hints:['Halbieren: 0,84<sup>t</sup> = 0,5. Der Startwert kürzt sich weg.','t = ln(0,5) : ln(0,84).'],sol:'t = '+fr('ln(0,5)','ln(0,84)')+' ≈ 3,98 ≈ 4 Jahre',expl:'Die Halbwertszeit hängt nicht vom Startwert ab. 0,84<sup>t</sup> = 0,5 gibt t ≈ 3,98 Jahre.',
 walk:()=>[{t:'Grafik',html:'<h3>Bis zur Hälfte</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:8,y0:0,y1:380000,l:70});const go=()=>anim(1600,k=>{let s=pl.axes([1,2,3,4,5,6,7,8],[100000,200000,300000],'t in Jahren','')+'<path d="'+pl.path(t=>347128*Math.pow(.84,t),0,Math.max(.05,8*Math.min(1,k*1.4)))+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';if(k>.6)s+=ln(pl.sx(0),pl.sy(173564),pl.sx(3.976),pl.sy(173564),AM,2.5,'5 4')+ln(pl.sx(3.976),pl.sy(173564),pl.sx(3.976),pl.sy(0),AM,2.5,'5 4')+T(pl.sx(4.2),pl.sy(190000),'t ≈ 3,98',AM);el.innerHTML=SV('Exponentielle Abnahme',s)});go();return go}},
  {t:'Händisch',html:'<h3>Logarithmus</h3>'+HANDBTNS,fig:handStep([['347 128 · 0,84<sup>t</sup> = '+fr('347 128',2),''],['0,84<sup>t</sup> = 0,5','kürzen'],['t = '+fr('ln(0,5)','ln(0,84)')+' ≈ 3,98','rund 4 Jahre']])}]}
]});

/* ================= 28 Teich ================= */
const w28=HM([[0,0,75],[3,120,0],[8,0,-28],[10,-30,0],[12,0,4]]);
const hP=t=>15/Math.sqrt(2738*Math.PI*t);
function fig28(){const pl=P({W:430,H:330,x0:-1.2,x1:12.8,y0:-55,y1:135,l:34,r:10,t:8,b:10});let s='';for(let x=0;x<=12;x++)s+=ln(pl.sx(x),pl.sy(-50),pl.sx(x),pl.sy(130),GRID,1);for(let y=-50;y<=130;y+=10)s+=ln(pl.sx(0),pl.sy(y),pl.sx(12),pl.sy(y),GRID,1);
 s+=ln(pl.sx(-0.3),pl.sy(0),pl.sx(12.5),pl.sy(0),INK,1.3)+ln(pl.sx(0),pl.sy(-52),pl.sx(0),pl.sy(134),INK,1.3);for(let x=1;x<=12;x++)s+=tx(pl.sx(x),pl.sy(0)+12,x,{a:'middle',fs:9});for(let y=-50;y<=130;y+=10)if(y)s+=tx(pl.sx(0)-4,pl.sy(y)+3,String(y).replace('-','–'),{a:'end',fs:8.5});
 s+=tx(pl.sx(0)+5,pl.sy(130)+4,'w(t) in L/h',{fs:10,it:1})+tx(pl.sx(12.4),pl.sy(0)-6,'t in h',{fs:10,a:'end',it:1})+'<path d="'+pl.path(w28,0,12,240)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(6.6),pl.sy(w28(6.6))-6,'w',{it:1,fs:13});
 return box(430,330,s,'Graph der Änderungsrate w')}
T2.push({nr:28,teil:2,title:'Teich',intro:'In einem künstlich angelegten Teich befinden sich 129 m<sup>3</sup> Wasser.',items:[
{id:'28a1',label:'a1',type:'input',gk:'AG 2.1*',
 q:'Der Teich kann über zwei Abflüsse vollständig entleert werden.<br>Wird nur der eine Abfluss geöffnet, so dauert die vollständige Entleerung 10 h.<br>Wird nur der andere Abfluss geöffnet, so dauert die vollständige Entleerung 6 h.<br>Die jeweilige Abflussgeschwindigkeit ist dabei im gesamten Zeitraum konstant.<br>Die Zeitdauer, die zur vollständigen Entleerung benötigt wird, wenn beide Abflüsse gleichzeitig geöffnet sind, wird mit T bezeichnet.<br><br><b>1)</b> Berechnen Sie T.',
 fields:[IN('<span class="b6">T =</span>','h',80,'T')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,3.75,0.005))return ok('Richtig: 12,9 + 21,5 = 34,4 m³/h, 129 : 34,4 = 3,75 h.');if(tol(v,8,0.01))return no('Mittelwert der Zeiten passt nicht: Mit zwei Abflüssen geht es schneller als mit jedem einzelnen.');if(tol(v,16,0.01)||tol(v,4,0.01))return no('Addieren Sie die Abflussmengen pro Stunde, nicht die Zeiten.');return no('Noch nicht. Pro Stunde: 129/10 + 129/6 m³. Dann 129 durch diese Summe.')},
 hints:['Abfluss pro Stunde: 129 : 10 und 129 : 6 m³.','Beide zusammen: (129/10 + 129/6) · T = 129.'],sol:'('+fr(129,10)+' + '+fr(129,6)+') · T = 129 &nbsp;⇒&nbsp; T = 3,75 h',expl:'Abfluss 1 schafft 12,9 m³/h, Abfluss 2 schafft 21,5 m³/h. Zusammen 34,4 m³/h. 129 : 34,4 = 3,75 h. Die 129 kürzt sich übrigens weg: 1/10 + 1/6 = 1/T.',
 walk:()=>[{t:'Händisch',html:'<h3>Mengen pro Stunde addieren</h3>'+HANDBTNS,fig:handStep([[fr(129,10)+' = 12,9 m³/h, &nbsp; '+fr(129,6)+' = 21,5 m³/h',''],['zusammen 34,4 m³/h',''],['T = '+fr(129,'34,4')+' = 3,75 h','']])}]},
{id:'28b1',label:'b1',type:'input',gk:'FA 1.7*',
 q:'Der vollständig entleerte Teich wird wieder mit 129 m<sup>3</sup> Wasser befüllt.<br>Die Funktion d: ℝ<sup>+</sup> → ℝ<sup>+</sup> gibt die Fülldauer d(z) in Abhängigkeit von der konstanten Zuflussgeschwindigkeit z an (z in m<sup>3</sup>/h, d(z) in h).<br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von d auf.',
 fields:[IN('<span class="b6">d(z) =</span>','',180,'Term für d(z)',{text:1})],
 grade:a=>{const f=Ex((a.v||[])[0],['z']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie z.');const T=[{z:2},{z:6},{z:15}],ch=g=>sameF(f,g,T);if(ch(V=>129/V.z))return ok('Richtig: d(z) = 129 : z.');if(ch(V=>129*V.z))return no('Mehr Zufluss heißt kürzere Dauer: indirekt proportional, also durch z.');if(ch(V=>V.z/129))return no('Umgekehrt: Menge durch Zufluss pro Stunde.');return no('Noch nicht. Dauer = Menge : Zufluss pro Stunde.')},
 hints:['Doppelter Zufluss, halbe Dauer.','Dauer = Menge : Geschwindigkeit.'],sol:'d(z) = '+fr(129,'z'),expl:'129 m³ bei z m³ pro Stunde brauchen 129 : z Stunden. d ist indirekt proportional zu z.',
 walk:()=>[{t:'Händisch',html:'<h3>Indirekt proportional</h3>'+HANDBTNS,fig:handStep([['Menge = z · d','m³ = m³/h · h'],['d(z) = '+fr(129,'z'),'']])}]},
{id:'28b2',label:'b2',type:'input',gk:'AN 4.3*',
 q:'Die Funktion h beschreibt in Abhängigkeit von der Zeit t die Höhe der Wasseroberfläche über dem tiefsten Punkt des Teiches bei der konstanten Zuflussgeschwindigkeit z = 6 m<sup>3</sup>/h (t in h, h(t) in m).<br>Für die momentane Änderungsrate der Höhe der Wasseroberfläche gilt:<div class="formula">h′(t) = '+fr(15,'√<span style="text-decoration:overline">2 738 · π · t</span>')+' &nbsp; mit t &gt; 0</div><b>2)</b> Ermitteln Sie, um wie viele Meter die Höhe der Wasseroberfläche in den letzten 10 h der Befüllung ansteigt.',
 fields:[IN('<span class="b6">um rund</span>','m',90,'Anstieg')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,0.403,0.006))return ok('Richtig: d(6) = 21,5 h, ∫ von 11,5 bis 21,5 von h′ ≈ 0,40 m.');if(tol(v,1.023,0.01))return no('Das sind die ersten 10 Stunden. Die Befüllung dauert 21,5 h, die letzten 10 h beginnen bei 11,5.');if(tol(v,1.5,0.01))return no('Das ist die ganze Befüllung. Nur die letzten 10 h: von 11,5 bis 21,5.');return no('Noch nicht. Füllzeit d(6) = 21,5 h, dann h′ von 11,5 bis 21,5 integrieren.')},
 hints:['Zuerst die Füllzeit: d(6) = 129 : 6 = 21,5 h.','Anstieg = ∫<sub>11,5</sub><sup>21,5</sup> h′(t) dt.'],sol:'∫<sub>11,5</sub><sup>21,5</sup> h′(t) dt = 0,40… m',expl:'Bei 6 m³/h dauert das Füllen 21,5 h. Die letzten 10 h laufen von 11,5 bis 21,5. Das Integral der Änderungsrate ergibt die Höhenänderung: rund 0,4 m. Am Anfang steigt das Wasser schneller, weil der Teich unten schmäler ist.',
 walk:()=>[{t:'Grafik',html:'<h3>Fläche unter h′</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:22,y0:0,y1:0.15});const go=()=>anim(1600,k=>{let s=pl.axes([5,10,15,20],[0.05,0.1],'t in h','h′(t)');const e=11.5+10*Math.min(1,Math.max(0,k*1.4-0.2));if(k>.15)s+='<path d="'+pl.area(hP,11.5,e)+'" fill="rgba(255,181,71,.3)"/>';s+='<path d="'+pl.path(hP,0.35,21.5)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>'+ln(pl.sx(21.5),pl.sy(0),pl.sx(21.5),pl.sy(0.14),NE,1.2,'5 4')+T(pl.sx(21.5),pl.sy(0.145),'voll',NE,{a:'middle'});if(k>.85)s+=T(pl.sx(16.5),pl.sy(0.06),'≈ 0,40 m',AM,{a:'middle'});el.innerHTML=SV('Änderungsrate der Höhe',s)});go();return go}},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['129/6','21.5'],['Integral(15/sqrt(2738*π*t), t, 11.5, 21.5)','0.403']],['Füllzeit in Stunden.','Die letzten 10 Stunden.'])}]},
{id:'28c1',label:'c1',type:'zuord',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Durch Regen und Verdunstung ändert sich die Wassermenge im Teich.<br>Die Funktion w: [0; 12] → ℝ beschreibt näherungsweise die momentane Änderungsrate der Wassermenge im Teich in Abhängigkeit von der Zeit t (t in h, w(t) in L/h).<br>In der nachstehenden Abbildung ist der Graph von w dargestellt.'+fig28()+'<b>1)</b> Ordnen Sie den vier Aussagen jeweils das passende größtmögliche Zeitintervall aus A bis F zu.',
 rows:[['Die Wassermenge im Teich nimmt ab.','C'],['Die Wassermenge im Teich nimmt immer schneller zu.','A'],['Die momentane Änderungsrate der Wassermenge im Teich nimmt ab.','B'],['Die Wassermenge im Teich nimmt zu.','F']],
 opts:[['A','(0; 3)'],['B','(3; 10)'],['C','(8; 12)'],['D','(3; 12)'],['E','(8; 10)'],['F','(0; 8)']],
 hints:['w ist die Änderungsrate. w &gt; 0: Menge nimmt zu. w &lt; 0: Menge nimmt ab.','„Immer schneller zu“: w positiv und steigend. „Änderungsrate nimmt ab“: w fällt.'],sol:'ab → C &nbsp; immer schneller zu → A &nbsp; Rate nimmt ab → B &nbsp; zu → F',
 expl:'Die Menge nimmt zu, solange w über der Achse liegt: (0; 8). Sie nimmt ab, wo w unter der Achse liegt: (8; 12). Immer schneller zu heißt w positiv und steigend: (0; 3). Die Rate selbst fällt vom Hochpunkt bei 3 bis zum Tiefpunkt bei 10: (3; 10).',
 walk:()=>[{t:'Zwei Ebenen',html:'<h3>Vorzeichen und Monotonie von w</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:12,y0:-50,y1:130});const go=()=>anim(2200,k=>{let s=pl.axes([2,4,6,8,10,12],[-40,40,80,120],'t in h','w(t)');if(k>.2)s+='<path d="'+pl.area(w28,0,8)+'" fill="rgba(92,225,230,.18)"/>';if(k>.45)s+='<path d="'+pl.area(w28,8,12)+'" fill="rgba(255,181,71,.25)"/>';s+='<path d="'+pl.path(w28,0,12)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';
  if(k>.2)s+=T(pl.sx(4),pl.sy(30),'w > 0: Menge steigt',CY,{a:'middle'});if(k>.45)s+=T(pl.sx(10),pl.sy(-45),'w < 0',AM,{a:'middle'});if(k>.7)s+='<circle cx="'+pl.sx(3)+'" cy="'+pl.sy(120)+'" r="6" fill="'+AM+'"/><circle cx="'+pl.sx(10)+'" cy="'+pl.sy(-30)+'" r="6" fill="'+AM+'"/>'+T(pl.sx(6.5),pl.sy(115),'w fällt von 3 bis 10',AM,{a:'middle'});el.innerHTML=SV('Graph von w',s)});go();return go}}]}
]});

window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2023-09']={id:'2023-09',date:'19.09.2023',kind:'Nebentermin',tasks:[].concat(window.T1_2023_09.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 19.09.2023 (OpenMath). Aufbau wie q3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const f18=x=>-0.06*x*(x-2.2)*(x-5.6)*(x-6.6);
const E={
A1:{viz:h=>B(h,{W:440,H:110,x0:-11,x1:11,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zahlengerade',init:V=>{V.line(-10.8,1,10.8,1,{an:'',c:GR});[-10,-5,0,5,10].forEach(x=>V.text(x,1,String(x).replace('-','–'),{a:'middle',dy:16,fs:11,an:''}))}}),steps:[
 {t:'Ausrechnen',m:'–√(10²) = –10, &nbsp; (–√10)² = 10',x:'Quadrat und Wurzel heben sich auf: ganze Zahlen.',a:V=>{V.pt(-10,1,{c:PEN,lab:'C',dy:-10});V.pt(10,1,{c:PEN,lab:'F',dy:-10})}},
 {t:'Irrational',m:'2 – √10 ≈ –1,16, &nbsp; √10 : 2 ≈ 1,58',x:'√10 ist irrational, damit auch diese beiden.',a:V=>{V.pt(-1.16,1,{c:HI,lab:'A',dy:-10});V.pt(1.58,1,{c:HI,lab:'E',dy:-10})}}]},
A2:{steps:[{t:'Tagestarif',m:'G + S · K'},{t:'Nachtaufschlag',m:'F = 1,3 · (G + S · K)',x:'30 % auf den ganzen Tarif.'}]},
A3:{steps:[{t:'Anzahl',m:'I: a + b = 375'},{t:'Erlös',m:'II: 0,80 · a + 1,00 · b = 339',x:'Preis mal Anzahl, beide Sorten zusammen.'}]},
A4:{steps:[{t:'Punkte ablesen',m:'D = (0 | 3 | 0), &nbsp; F = (2 | 0 | 4)',x:'A im Ursprung, Kanten 2 (x), 3 (y), 4 (z).'},{t:'Spitze minus Schaft',m:vec('DF')+' = F – D = (2 | –3 | 4)'}]},
A5:{viz:h=>B(h,{W:300,H:280,x0:-2.5,x1:6.5,y0:-2.5,y1:6.5,label:'A, B und g',init:V=>{V.axes([-2,2,4,6],[-2,2,4,6],'x','y');V.line(-2.3,-2.3,6.3,6.3,{an:''});V.pt(-1,5,{lab:'A',an:''});V.pt(5,-1,{lab:'B',an:''})}}),steps:[
 {t:vec('AB'),m:vec('AB')+' = (5 | –1) – (–1 | 5) = (6 | –6)',a:V=>V.arrow(-1,5,5,-1,{c:PEN})},
 {t:'Richtung von g',m:'(1 | 1)',a:V=>V.arrow(1,1,2,2,{c:HI})},
 {t:'Skalarprodukt',m:'(6 | –6) · (1 | 1) = 6 – 6 = 0',x:'Skalarprodukt 0: normal.'}]},
A6:{steps:[{t:'Großes Dreieck',m:'tan(α) = '+fr('w','z')+' &nbsp;⇒&nbsp; z = '+fr('w','tan(α)')},{t:'Kleines Dreieck bei B',m:'sin(α) = '+fr('h','z')+' &nbsp;⇒&nbsp; h = z · sin(α)'},{t:'Einsetzen',m:'h = '+fr('w','tan(α)')+' · sin(α)'}]},
A7:{viz:h=>B(h,{W:340,H:220,x0:-3,x1:3,y0:-0.4,y1:5,label:'a · b^x',init:V=>V.axes([-2,-1,1,2],[1,2,3,4],'x','')}),steps:[
 {t:'b > 1',x:'Steigend, nach oben gebogen, immer positiv.',a:V=>V.path(x=>Math.pow(2,x),-3,2.3,{c:PEN})},
 {t:'0 < b < 1',x:'Fallend, nach oben gebogen, immer positiv. Für x → ∞ Annäherung an die x-Achse.',a:V=>V.path(x=>Math.pow(0.5,x),-2.3,3,{c:HI})},
 {t:'Gemeinsam',x:'Beide: keine Nullstelle, linksgekrümmt.'}]},
A8:{viz:h=>B(h,{W:320,H:240,x0:0,x1:5.4,y0:0,y1:40,label:'v(t)',init:V=>V.axes([1,2,3,4,5],[10,20,30,40],'t in s','v in m/s')}),steps:[
 {t:'Start',m:'v(0) = 20',a:V=>V.pt(0,20,{c:PEN})},
 {t:'Pro Sekunde + 3',m:'v(5) = 20 + 5 · 3 = 35',a:V=>{V.line(0,20,5,35,{c:PEN,w:3});V.pt(5,35,{c:HI})}}]},
A9:{viz:h=>B(h,{W:320,H:220,x0:-3,x1:3,y0:-3,y1:3,label:'a · x² + b',init:V=>V.axes([],[],'x','')}),steps:[
 {t:'Nullstellen',m:'x² = –'+fr('b','a'),x:'Zwei Lösungen, wenn die rechte Seite positiv ist.'},
 {t:'Bild',x:'a > 0 (nach oben offen) braucht b < 0. a < 0 braucht b > 0.',a:V=>{V.path(x=>0.6*x*x-2,-2.9,2.9,{c:PEN});V.path(x=>-0.6*x*x+2,-2.9,2.9,{c:HI})}},
 {t:'Bedingung',m:'a · b < 0'}]},
A10:{viz:h=>B(h,{W:320,H:220,x0:-2.5,x1:2.5,y0:-3,y1:3,label:'Grad 3',init:V=>V.axes([],[],'x','')}),steps:[
 {t:'Enden',x:'Grad 3: ein Ende oben, eines unten. Dazwischen wird die Achse gekreuzt.',a:V=>V.path(x=>x*x*x/2,-2.3,2.3,{c:PEN})},
 {t:'Mehr möglich',x:'Es können auch 3 Nullstellen sein: „mindestens eine“.',a:V=>V.path(x=>x*x*x-2*x,-2,2,{c:HI})}]},
A11:{steps:[{t:'Faktor pro Stunde',m:'1-mal: 2, &nbsp; 2-mal: 2² = 4'},{t:'Weiter',m:'3-mal: 2³ = 8, &nbsp; 4-mal: 2⁴ = 16',x:'C, B, F, D.'}]},
A12:{steps:[{t:'Periode',m:fr('2π','π/c')+' = 2c'},{t:'Gleichsetzen',m:'2c = '+fr(3,2)+' &nbsp;⇒&nbsp; c = '+fr(3,4)}]},
A13:{viz:h=>B(h,{W:360,H:220,x0:-0.4,x1:4.4,y0:0,y1:17000,l:50,label:'Kurs in €',init:V=>V.axes([0,1,2,3,4],[5000,10000,15000],'Quartal','')}),steps:[
 {t:'Größter Sprung',x:'Dezember 2017 bis März 2018: –9 775,62 €.',a:V=>{[16198.6,6422.98,5571.62,5362.46,3145.2].forEach((y,i)=>V.pt(i,y,{c:i<2?HI:PEN}));V.line(0,16198.6,1,6422.98,{c:HI,w:3})}},
 {t:'Relativ',m:fr('6 422,98 – 16 198,60','16 198,60')+' ≈ –0,603 = –60,3 %'}]},
A14:{steps:[{t:'Differenzenquotient',m:fr('s(2) – s(0)','2 – 0')+' = '+fr('4d',2)+' = 2d'},{t:'Gleichsetzen',m:'2d = 10 &nbsp;⇒&nbsp; d = 5'}]},
A15:{steps:[{t:'Ableiten',m:'F′(x) = –1,25 · (–b) · sin(b · x) = 1,25 · b · sin(b · x)',x:'Kettenregel: innere Ableitung b.'},{t:'Vergleich mit f',m:'1,25 · b = 2 &nbsp;⇒&nbsp; b = 1,6'}]},
A16:{viz:h=>B(h,{W:320,H:240,x0:-2.5,x1:4.5,y0:-2,y1:16,label:'Stammfunktion g',init:V=>{V.axes([-2,-1,1,2,3,4],[5,10,15],'x','g(x)');[[-2,3],[-1,0],[0,-1],[1,0],[2,3],[3,8],[4,15]].forEach(p=>V.pt(p[0],p[1],{an:'',r:3}))}}),steps:[
 {t:'Hauptsatz',m:'∫<sub>0</sub><sup>3</sup> f(x) dx = g(3) – g(0)',a:V=>{V.pt(0,-1,{c:PEN,lab:'g(0) = –1'});V.pt(3,8,{c:PEN,lab:'g(3) = 8',a:'end',dx:-8})}},
 {t:'Rechnen',m:'8 – (–1) = 9',a:V=>V.line(3,-1,3,8,{c:HI,w:3})}]},
A17:{viz:h=>B(h,{W:320,H:220,x0:-2.6,x1:2.6,y0:-1.5,y1:2.5,label:'zwei Maxima',init:V=>{V.axes([],[],'x','');V.path(x=>-0.3*x*x*x*x+1.2*x*x,-2.4,2.4,{an:''})}}),steps:[
 {t:'Dazwischen ein Tal',x:'Zwischen zwei Hochpunkten liegt genau ein Tiefpunkt: f′(c) = 0.',a:V=>V.pt(0,0,{c:PEN,lab:'c'})},
 {t:'Nicht mehr',x:'f′ hat Grad 3 und nur 3 Nullstellen: a, c und b. Dazwischen liegen zwei Wendestellen, nicht eine.',a:V=>{V.pt(-1.414,1.2,{c:HI});V.pt(1.414,1.2,{c:HI});V.pt(-0.816,0.6,{c:GR});V.pt(0.816,0.6,{c:GR})}}]},
A18:{viz:h=>B(h,{W:340,H:220,x0:-0.4,x1:7,y0:-4.3,y1:2.4,label:'Flächen und Integrale',init:V=>{V.axes([],[],'x','');V.path(f18,-0.2,6.9,{an:''})}}),steps:[
 {t:'Vorzeichen',x:'Über der Achse positiv, darunter negativ: 17, –50, 2.',a:V=>{V.area(f18,0,2.2,{fill:'rgba(31,79,191,.3)'});V.area(f18,2.2,5.6,{fill:'rgba(180,83,42,.3)'});V.area(f18,5.6,6.6,{fill:'rgba(31,79,191,.3)'})}},
 {t:'Rechnen',m:'17 – 50 + 2 = –31, &nbsp; 17 – 50 = –33, &nbsp; 17 + 50 + 2 = 69, &nbsp; –48 + 100 = 52'}]},
A19:{steps:[{t:'Verschieben',x:'Alle Werte + a: Lagemaße (Mittel, Median, Modus) wandern mit.'},{t:'Abstände bleiben',x:'Spannweite, Varianz und Standardabweichung ändern sich nicht. Passend: Median und Standardabweichung.'}]},
A20:{steps:[{t:'Umformen',m:fr('S','4')+' &lt; G<sub>2019</sub> &nbsp;⇔&nbsp; S &lt; 4 · G<sub>2019</sub>'},{t:'Nicht alle höher',x:'Wären alle 4 Jahre höher als 2019, läge auch der Durchschnitt höher. Also höchstens 3.'}]},
A21:{steps:[{t:'Unabhängig',m:'p<sub>1</sub> = p · p = p²'},{t:'Zwischen 0 und 1',m:'p² ≤ p',x:'Quadrieren macht Zahlen zwischen 0 und 1 kleiner oder gleich.'}]},
A22:{steps:[{t:'Mit Reihenfolge',m:'24 · 23 · 22 = 12 144'},{t:'Ohne Reihenfolge',m:'12 144 : 3! = 2 024 = '+PK.binom(24,3)}]},
A23:{steps:[{t:'Angabe',m:'P(X ≥ 10) = 0,35'},{t:'Gegenereignis',m:'P(X ≤ 9) = 0,65 &nbsp;⇒&nbsp; P(X &lt; 9) ≤ 0,65'}]},
A24:{steps:[{t:'Gegenereignis',m:'P(keine fehlerhaft) = 0,98<sup>n</sup>'},{t:'Ergebnis',m:'P(E) = 1 – 0,98<sup>n</sup>'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2023-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
