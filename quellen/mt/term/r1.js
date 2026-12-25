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
 fields:[IN('<span class="b6">F =</span>','',220,'Term für F',{text:1,ph:'z. B. 1,3 · (…)'})],
 grade:a=>{const f=Ex((a.v||[])[0],['g','s','k']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie G, S und K.');const T=[{g:4,s:10,k:2},{g:3,s:7,k:1.5},{g:5,s:3,k:2.2}],ch=h=>sameF(f,h,T);
   if(ch(V=>1.3*(V.g+V.s*V.k)))return ok('Richtig: F = 1,3 · (G + S · K).');if(ch(V=>V.g+1.3*V.s*V.k))return no('Der Aufschlag gilt auf den ganzen Tagestarif, auch auf die Grundgebühr.');if(ch(V=>0.3*(V.g+V.s*V.k)))return no('Das ist nur der Aufschlag. Dazu kommt der Tagestarif selbst.');if(ch(V=>V.g+V.s*V.k+0.3)||ch(V=>V.g+V.s*V.k+30))return no('30 % ist kein fixer Betrag, sondern ein Faktor 1,3.');return no('Noch nicht. Tagestarif G + S · K, dann 30 % Aufschlag.')},
 hints:['Tagestarif: G + S · K.','30 % Aufschlag heißt mal 1,3.'],sol:'F = 1,3 · (G + S · K)',
 expl:'Am Tag kostet die Fahrt G + S · K. Die Fahrt beginnt um 22:00 Uhr, also kommt der Nachtaufschlag dazu: 100 % + 30 % = 130 % des Tagestarifs.'}]});

/* 3 */
const E3=['a+b=375','0.8a+b=339'].map(e=>PK.linEq(e,{},['a','b']));
T1.push({nr:3,title:'Apfelsaft und Orangensaft',items:[{id:'A3',type:'input',gk:'AG 2.4*',pm:'[0 / ½ / 1 P.]',
 q:'Bei einer Veranstaltung werden als Getränke ausschließlich Apfelsaft und Orangensaft in Bechern zum Verkauf angeboten.<br>Insgesamt werden bei dieser Veranstaltung 375 Becher verkauft, davon a Becher Apfelsaft zu je € 0,80 und b Becher Orangensaft zu je € 1,00.<br>Der dabei erzielte Verkaufserlös beträgt € 339,00.<br><br><b>Aufgabenstellung:</b><br>Erstellen Sie ein Gleichungssystem zur Berechnung von a und b.',
 fields:[IN('<span class="b6">I:</span>','',220,'Gleichung I',{text:1,ph:'mit a und b'}),IN('<span class="b6">II:</span>','',220,'Gleichung II',{text:1,ph:'mit a und b'})],
 grade:a=>{const V=(a.v||[]).map(s=>PK.linEq(s||'',{},['a','b']));if(V.every(v=>!v))return no('Die Gleichungen kann ich nicht lesen. Je ein Gleichheitszeichen, Unbekannte a und b.');const has=e=>V.some(v=>v&&PK.sameEq(v,e)),A=has(E3[0]),B=has(E3[1]);
   if(A&&B)return ok('Richtig: a + b = 375 und 0,8a + b = 339.');if(A)return half('Die Anzahl-Gleichung stimmt. Zweite Gleichung: Erlös 0,80 · a + 1,00 · b = 339.');if(B)return half('Die Erlös-Gleichung stimmt. Erste Gleichung: Becher zusammen a + b = 375.');if(V.some(v=>v&&PK.sameEq(v,PK.linEq('0.8a+b=375',{},['a','b']))))return no('375 ist die Anzahl der Becher, nicht der Erlös.');return no('Noch nicht. Eine Gleichung zählt die Becher, eine den Erlös.')},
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
T1.push({nr:5,title:'Vektor und Gerade',items:[{id:'A5',type:'open',gk:'AG 3.5',rows:4,ph:'z. B. AB = … , Richtungsvektor von g = … , …',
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
   if(Math.abs(k-3)<0.11&&Math.abs(d-20)<0.6)return ok('Richtig: von (0 | 20) bis (5 | 35).');if(Math.abs(k-3)<0.11)return no('Die Steigung 3 stimmt. Bei t = 0 fährt das Fahrzeug aber schon 20 m/s.');if(Math.abs(d-20)<0.6&&Math.abs(k)<0.05)return no('Das Fahrzeug beschleunigt: Die Geschwindigkeit nimmt pro Sekunde um 3 m/s zu.');if(Math.abs(d)<0.6)return no('Startwert ist 20 m/s, nicht 0.');return no('Noch nicht. Start bei 20 m/s, dann pro Sekunde 3 m/s mehr: v(5) = 35.')},
 hints:['v(0) = 20 m/s.','Beschleunigung 3 m/s² heißt: pro Sekunde 3 m/s mehr. v(5) = 20 + 15.'],sol:'Gerade von (0 | 20) bis (5 | 35): v(t) = 20 + 3 · t',solFig(d){d.innerHTML=fig8(null,true).s},
 expl:'Gleichmäßige Beschleunigung bedeutet lineares Wachstum der Geschwindigkeit. Startwert 20 m/s, Steigung 3 m/s pro Sekunde. Nach 5 s sind es 35 m/s.'}]});

/* 9 */
T1.push({nr:9,title:'Quadratische Funktion',items:[{id:'A9',type:'input',gk:'FA 3.3',
 q:'Gegeben ist eine quadratische Funktion f der Form f(x) = a · x<sup>2</sup> + b mit a, b ∈ ℝ\\{0}.<br><br><b>Aufgabenstellung:</b><br>Geben Sie eine Bedingung an, die die Parameter a und b erfüllen müssen, damit f zwei reelle Nullstellen hat.',
 fields:[IN('Bedingung:','',260,'Bedingung',{text:1,ph:'z. B. eine Ungleichung mit a und b'})],
 grade:a=>{const s=String((a.v||[])[0]||'');if(/(verschieden|unterschiedlich|entgegengesetzt|ungleich)\w*\s*vorzeichen/i.test(s))return ok('Richtig: a und b haben verschiedene Vorzeichen.');if(/\bund\b|∧|,/.test(s)&&/a\s*>\s*0/.test(s)&&/b\s*<\s*0/.test(s))return no('Das ist nur ein Fall. a &lt; 0 und b &gt; 0 liefert auch zwei Nullstellen. Gesucht ist die Bedingung, die immer gelten muss: a · b &lt; 0.');
   const R=relP(s,['a','b']);if(!R)return no('Ich kann die Bedingung nicht lesen. Schreiben Sie eine Ungleichung mit a und b, etwa a · b &lt; 0.');const T=[[1,-2],[-1,2],[2,3],[-2,-3],[0.5,-4],[-3,0.5],[4,1],[-0.5,-0.5]];const good=T.every(([x,y])=>R({a:x,b:y})===(x*y<0));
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
 fields:[IN('<span class="b6">P(E) =</span>','',200,'Formel',{text:1,ph:'z. B. 1 – …'})],
 grade:a=>{const f=Ex((a.v||[])[0],['n']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie n.');const T=[{n:2},{n:5},{n:20}],ch=g=>sameF(f,g,T);
   if(ch(V=>1-Math.pow(0.98,V.n)))return ok('Richtig: P(E) = 1 – 0,98ⁿ.');if(ch(V=>Math.pow(0.98,V.n)))return no('Das ist P(keine fehlerhaft), das Gegenereignis.');if(ch(V=>1-Math.pow(0.02,V.n)))return no('0,02ⁿ wäre „alle fehlerhaft“. Gegenereignis von E ist „keine fehlerhaft“: 0,98ⁿ.');if(ch(V=>0.02*V.n))return no('n · 0,02 ist der Erwartungswert, keine Wahrscheinlichkeit.');return no('Noch nicht. Gegenereignis: keine Figur fehlerhaft.')},
 hints:['Gegenereignis von „mindestens 1“: „keine“.','P(keine fehlerhaft) = 0,98<sup>n</sup>.'],sol:'P(E) = 1 – 0,98<sup>n</sup>',
 expl:'„Mindestens 1“ rechnet man über das Gegenereignis. Jede Figur ist mit 0,98 fehlerfrei, n Figuren unabhängig: 0,98<sup>n</sup>. Also P(E) = 1 – 0,98<sup>n</sup>.'}]});

window.T1_2023_09=T1;
})();
