/* Maturatrainer · Probematura Nebentermin 17. September 2021, Teil 1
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
const I=(a,b)=>'∫<sub>'+a+'</sub><sup>'+b+'</sup> f(x) dx';
const sq=x=>'√<span style="text-decoration:overline">'+x+'</span>';

/* 1 */
T1.push({nr:1,title:'Differenz zwischen zwei natürlichen Zahlen',items:[{id:'A1',type:'input',gk:'AG 1.2',
 q:'Für zwei natürliche Zahlen n und m gilt: n ≠ m.<br>Damit die Differenz n – m eine natürliche Zahl ist, muss eine bestimmte mathematische Beziehung zwischen n und m gelten.<br><br><b>Aufgabenstellung:</b><br>Geben Sie diese mathematische Beziehung an.',
 fields:[IN('Beziehung:','',180,'Beziehung',{text:1,ph:'z. B. eine Ungleichung'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/\s/g,'').toLowerCase();if(/^n>m$|^m<n$|^n-m>0$|^0<n-m$|^n>=m$|^n≥m$|^m<=n$|^m≤n$/.test(s))return ok('Richtig: n &gt; m. (Wegen n ≠ m gilt auch n ≥ m als richtig.)');if(/^n<m$|^m>n$/.test(s))return no('Umgekehrt: Der Minuend muss größer sein, sonst wird die Differenz negativ.');if(/größer|groesser/.test(s)&&/n/.test(s))return ok('Richtig: n muss größer als m sein.');return no('Noch nicht. Wann ist n – m nicht negativ?')},
 hints:['Natürliche Zahlen sind nicht negativ.','5 – 3 = 2 passt, 3 – 5 = –2 nicht.'],sol:'n &gt; m',
 expl:'Die Differenz ist nur dann eine natürliche Zahl, wenn sie nicht negativ ist. Weil n ≠ m, heißt das n &gt; m. Laut Korrekturheft zählt auch n ≥ m.'}]});

/* 2 */
T1.push({nr:2,title:'Quadratische Gleichung',items:[{id:'A2',type:'input',gk:'AG 2.3',
 q:'Gegeben ist die quadratische Gleichung x<sup>2</sup> – 6 · x + c = 0 mit c ∈ ℝ.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie alle c ∈ ℝ so, dass die Gleichung keine reelle Lösung hat.',
 fields:[IN('Bedingung für c:','',160,'Bedingung',{text:1,ph:'z. B. c > …'})],
 grade:a=>{const s=String((a.v||[])[0]||'');const R=relP(s,['c']);const T=[[8,false],[9,false],[9.5,true],[20,true],[0,false],[-3,false]];if(R&&T.every(([c,w])=>R({c})===w))return ok('Richtig: c &gt; 9.');if(/\(\s*9\s*[;,]\s*∞|\]\s*9\s*[;,]\s*∞/.test(s))return ok('Richtig: c ∈ (9; ∞).');if(R&&R({c:9}))return no('Bei c = 9 gibt es genau eine Lösung (x = 3). Gesucht ist c &gt; 9.');if(R&&R({c:5}))return no('Bei c &lt; 9 gibt es zwei Lösungen. Keine Lösung heißt: Diskriminante negativ.');return no('Noch nicht. Diskriminante 36 – 4c &lt; 0.')},
 hints:['Keine reelle Lösung: Diskriminante negativ.','Mit p-q-Formel: (p/2)² – q = 9 – c &lt; 0.'],sol:'c &gt; 9, also c ∈ (9; ∞)',
 expl:'x = 3 ± √(9 – c). Unter der Wurzel muss etwas Negatives stehen, damit es keine reelle Lösung gibt: 9 – c &lt; 0, also c &gt; 9. Bei c = 9 gibt es genau eine Lösung.'}]});

/* 3 */
T1.push({nr:3,title:'Körpergröße',items:[{id:'A3',type:'open',gk:'AG 3.1',rows:3,ph:'z. B. Der Vektor gibt für jedes Kind …',
 q:'Die Komponenten des Vektors K<sub>1</sub> geben die Körpergrößen der Kinder einer bestimmten Schulklasse (in cm) zu Beginn eines Schuljahres an.<br>Die Komponenten des Vektors K<sub>2</sub> geben die Körpergröße dieser Kinder (in cm) n Monate später an (n ∈ ℕ\\{0}). (Die Körpergrößen sind sowohl in K<sub>1</sub> als auch in K<sub>2</sub> in alphabetischer Reihenfolge der Namen der Kinder geordnet.)<br><br><b>Aufgabenstellung:</b><br>Interpretieren Sie den Vektor '+fr(1,'n')+' · (K<sub>2</sub> – K<sub>1</sub>) im gegebenen Sachzusammenhang.',
 rub:{min:8,need:3,crit:[{t:'für jedes Kind (komponentenweise)',any:[/(jedes|jeden|einzelne)\s*kind|für\s*jedes|komponent|pro\s*kind/i]},{t:'mittlere (durchschnittliche) Zunahme der Körpergröße',any:[/(mittler|durchschnittlich)\w*\s*(zunahme|wachstum|änderung|größenzunahme)|im\s*(mittel|schnitt)\s*(gewachsen|wächst)|durchschnittlich\s*(gewachsen|wächst)/i]},{t:'in cm pro Monat',any:[/cm\s*(\/|pro|je)\s*monat|pro\s*monat|je\s*monat/i]}],
  flags:[{re:/klasse\s*(insgesamt|zusammen)|durchschnitt\s*der\s*klasse|alle\s*kinder\s*zusammen/i,msg:'Der Vektor hat für jedes Kind eine eigene Komponente. Er mittelt nicht über die Klasse, sondern über die Monate.'}]},
 hints:['K<sub>2</sub> – K<sub>1</sub>: Wie viel ist jedes Kind in n Monaten gewachsen?','Durch n geteilt: pro Monat.'],sol:'Der Vektor gibt für jedes Kind der Klasse die mittlere Zunahme der Körpergröße in cm pro Monat an.',
 expl:'K<sub>2</sub> – K<sub>1</sub> enthält für jedes Kind das Wachstum in n Monaten. Geteilt durch n wird daraus das durchschnittliche Wachstum pro Monat, weiterhin für jedes Kind einzeln.'}]});

/* 4 */
function fig4(){const O=[120,150],P=(x,y,z)=>[O[0]-x*58+y*100,O[1]+x*40-z*100],L=(a,b,da)=>{const p=P(...a),q=P(...b);return ln(p[0],p[1],q[0],q[1],INK,da?1:1.8,da?'4 3':0)};
 const V={A:[1,0,0],B:[1,1,0],C:[0,1,0],D:[0,0,0],E:[1,0,1],F:[1,1,1],G:[0,1,1],H:[0,0,1]};let s=L(V.D,V.A,1)+L(V.D,V.C,1)+L(V.D,V.H,1)+L(V.A,V.B)+L(V.B,V.C)+L(V.A,V.E)+L(V.B,V.F)+L(V.C,V.G)+L(V.E,V.F)+L(V.F,V.G)+L(V.G,V.H)+L(V.H,V.E);
 const ax=P(1.45,0,0),ay=P(0,1.45,0),az=P(0,0,1.4);s+=ARW(P(1,0,0)[0],P(1,0,0)[1],ax[0],ax[1],INK,1)+ARW(P(0,1,0)[0],P(0,1,0)[1],ay[0],ay[1],INK,1)+ARW(P(0,0,1)[0],P(0,0,1)[1],az[0],az[1],INK,1)+tx(ax[0]-6,ax[1]+12,'x',{it:1})+tx(ay[0]+4,ay[1]+4,'y',{it:1})+tx(az[0]+6,az[1]+4,'z',{it:1});
 const off={A:[4,14],B:[4,14],C:[6,-4],D:[6,-6],E:[-14,-4],F:[-12,-6],G:[4,-6],H:[6,-6]};Object.keys(V).forEach(k=>{const p=P(...V[k]);s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.4" fill="'+INK+'"/>'+tx(p[0]+off[k][0],p[1]+off[k][1],k,{it:1,fs:12})});
 return box(300,230,s,'Würfel ABCDEFGH, Grundfläche in der xy-Ebene')}
T1.push({nr:4,title:'Würfel und Vektor',items:[{id:'A4',type:'mc',gk:'AG 3.3*',
 q:'Die nachstehende Abbildung zeigt einen Würfel, dessen Grundfläche ABCD in der xy-Ebene liegt.'+fig4()+'Zwei Eckpunkte dieses Würfels legen einen bestimmten Vektor fest, der in Richtung des Vektors '+vec('v')+' = '+cv(1,'–1','–1')+' verläuft.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie diesen Vektor an.',
 opts:[vec('EC'),vec('FD'),vec('GA'),vec('GD'),vec('HA'),vec('HB')],right:[2],
 hints:['Gesucht: ein Schritt in x-Richtung nach vorn, in y-Richtung zurück und nach unten.','Der Vektor endet unten (z sinkt), beginnt also bei E, F, G oder H.'],sol:vec('GA'),
 expl:'Mit D im Ursprung und Kantenlänge 1: G = (0 | 1 | 1), A = (1 | 0 | 0). A – G = (1 | –1 | –1). '+vec('EC')+' wäre (–1 | 1 | –1), '+vec('FD')+' (–1 | –1 | –1), '+vec('HB')+' (1 | 1 | –1).'}]});

/* 5 */
const G5={U:20,ox:12,oy:12};
function fig5(p,sol){const {U,ox,oy}=G5,X=x=>ox+(x+7)*U,Y=y=>oy+(7-y)*U;let s='<svg viewBox="0 0 '+(14*U+24)+' '+(14*U+24)+'" style="max-width:330px;margin:10px auto;touch-action:none;display:block" role="img" aria-label="Koordinatensystem mit Vektoren a und c">';
 for(let i=-7;i<=7;i++)s+='<line x1="'+X(i)+'" y1="'+Y(-7)+'" x2="'+X(i)+'" y2="'+Y(7)+'" stroke="'+GRID+'"/><line x1="'+X(-7)+'" y1="'+Y(i)+'" x2="'+X(7)+'" y2="'+Y(i)+'" stroke="'+GRID+'"/>';
 s+='<line x1="'+X(-7)+'" y1="'+Y(0)+'" x2="'+X(7)+'" y2="'+Y(0)+'" stroke="'+INK+'"/><line x1="'+X(0)+'" y1="'+Y(-7)+'" x2="'+X(0)+'" y2="'+Y(7)+'" stroke="'+INK+'"/>'+[-6,-4,-2,2,4,6].map(i=>tx(X(i),Y(0)+11,String(i).replace('-','–'),{a:'middle',fs:8})+tx(X(0)-3,Y(i)+3,String(i).replace('-','–'),{a:'end',fs:8})).join('')+tx(X(6.9),Y(0)-4,'x',{it:1,a:'end',fs:10})+tx(X(0)+4,Y(6.8),'y',{it:1,fs:10});
 s+=ARW(X(1),Y(2),X(3),Y(1),INK,2.2)+ARW(X(1),Y(2),X(6),Y(4),INK,2.2)+VL(X(2)-4,Y(1.2)+12,'a')+VL(X(3.4),Y(3.3)-6,'c');
 if(sol)s+=ARW(X(-3),Y(-2),X(-2),Y(2),OKC,2.6)+tx(X(-2.2)-14,Y(0),'b',{c:OKC,it:1});
 if(p&&p.length){s+='<circle cx="'+X(p[0][0])+'" cy="'+Y(p[0][1])+'" r="4" fill="'+PEN+'"/>';if(p.length===2)s+=ARW(X(p[0][0]),Y(p[0][1]),X(p[1][0]),Y(p[1][1]),PEN,2.6)}
 return {s:s+'</svg>',X,Y}}
T1.push({nr:5,title:'Vektoren',items:[{id:'A5',gk:'AG 3.3',
 q:'Im unten stehenden Koordinatensystem sind die Vektoren '+vec('a')+' und '+vec('c')+' eingezeichnet.<br>Es gilt: '+vec('c')+' = 2 · '+vec('a')+' + '+vec('b')+'.<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie den Vektor '+vec('b')+' ein. <span style="opacity:.7">(Erst den Anfangspunkt, dann die Spitze antippen. Wo der Pfeil liegt, ist egal.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig5(a.p);el.innerHTML=F.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Pfeil löschen</button></div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='crosshair';svg.onpointerdown=e=>{const q=svgPt(svg,e),x=Math.round((q[0]-G5.ox)/G5.U-7),y=Math.round(7-(q[1]-G5.oy)/G5.U);if(Math.abs(x)>7||Math.abs(y)>7)return;let p=(a.p||[]).slice();if(p.length>=2)p=[];p.push([x,y]);a.p=p;ch();draw()}}
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.p=null;ch();draw()}};draw()},
 grade:a=>{const p=a.p||[];if(p.length<2)return no('Tippen Sie Anfangspunkt und Spitze an.');const b=[p[1][0]-p[0][0],p[1][1]-p[0][1]];if(b[0]===1&&b[1]===4)return ok('Richtig: '+vec('b')+' = '+vec('c')+' – 2 · '+vec('a')+' = (1 | 4).');if(b[0]===3&&b[1]===3)return no('Das ist '+vec('c')+' – '+vec('a')+'. '+vec('a')+' kommt zweimal vor.');if(b[0]===-1&&b[1]===-4)return no('Richtung umgedreht: von 2 · '+vec('a')+' zur Spitze von '+vec('c')+'.');return no('Noch nicht. '+vec('a')+' = (2 | –1), '+vec('c')+' = (5 | 2). '+vec('b')+' = '+vec('c')+' – 2 · '+vec('a')+'.')},
 hints:['Ablesen: '+vec('a')+' = (2 | –1), '+vec('c')+' = (5 | 2).',vec('b')+' = '+vec('c')+' – 2 · '+vec('a')+' = (5 – 4 | 2 + 2).'],sol:vec('b')+' = (1 | 4), ein Kästchen nach rechts, vier nach oben',solFig(d){d.innerHTML=fig5(null,true).s},
 expl:'Aus '+vec('c')+' = 2'+vec('a')+' + '+vec('b')+' folgt '+vec('b')+' = '+vec('c')+' – 2'+vec('a')+' = (5 | 2) – (4 | –2) = (1 | 4). Wo der Pfeil im Koordinatensystem liegt, spielt keine Rolle.'}]});

/* 6 */
T1.push({nr:6,title:'Winkel und Seiten von rechtwinkeligen Dreiecken',items:[{id:'A6',type:'mc',gk:'AG 4.1*',
 q:'Für bestimmte rechtwinkelige Dreiecke gilt:<br>Die Winkel α, β und γ liegen den Seiten a, b und c in dieser Reihenfolge gegenüber.<br>Die Winkel werden in Grad und die Seitenlängen in Zentimetern gemessen.<br>Weiters gilt: cos(α) = '+fr(3,5)+' und cos(γ) = 0.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf jedes dieser Dreiecke zutreffen.',
 opts:['c = 5 cm','β &lt; 90°','sin(β) = '+fr(3,5),'a &lt; b &lt; c','tan(α) = 0,75'],right:[1,2],
 hints:['cos(γ) = 0: γ = 90°, c ist die Hypotenuse.','In einem rechtwinkeligen Dreieck gilt sin(β) = cos(α), wenn α + β = 90°.'],sol:'β &lt; 90° und sin(β) = 3/5',
 expl:'γ = 90°, also sind α und β spitz und α + β = 90°. Damit sin(β) = cos(α) = 3/5. Die Seiten stehen im Verhältnis 4 : 3 : 5 (a : b : c), sind aber beliebig groß. Also weder c = 5 noch a &lt; b. tan(α) = 4/3, nicht 0,75.'}]});

/* 7 */
const K7=x=>6000+30*x,E7=x=>60*x;
function fig7(){const pl=P({W:330,H:230,x0:-15,x1:560,y0:-1500,y1:42000,l:44,r:10,t:10,b:20});let s='';for(let x=0;x<=500;x+=100)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(40000),GRID,1);for(let y=0;y<=40000;y+=10000)s+=ln(pl.sx(0),pl.sy(y),pl.sx(550),pl.sy(y),GRID,1);
 s+=pl.axes([100,200,300,400,500],[10000,20000,30000,40000],'x in Stück','K(x), E(x) in €',true).replace(/>(\d)0000</g,'>$10 000<').replace(/font-size="11"/g,'font-size="9"')+'<path d="'+pl.path(K7,0,550)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(E7,0,560)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(20),pl.sy(9000),'K',{it:1})+tx(pl.sx(150),pl.sy(5500),'E',{it:1});
 return box(330,230,s,'Kosten- und Erlösgerade')}
T1.push({nr:7,title:'Trikots',items:[{id:'A7',type:'mc',gk:'FA 2.3*',
 q:'Ein Unternehmen produziert und verkauft Trikots.<br>Die lineare Funktion K beschreibt die Kosten K(x) in Euro in Abhängigkeit von der produzierten Stückzahl x.<br>Die lineare Funktion E beschreibt den Erlös E(x) in Euro in Abhängigkeit von der verkauften Stückzahl x.<br>In der nachstehenden Abbildung sind der Graph der Funktion K und der Graph der Funktion E dargestellt.'+fig7()+'Der Schnittpunkt von K und E hat die Koordinaten (200 | 12 000) und es gilt: K(0) = 6 000.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Der Verkaufspreis eines Trikots beträgt € 60.','Die Produktion eines Trikots kostet € 25.','Wenn das Unternehmen 400 Trikots produziert und verkauft, wird ein Gewinn von € 6.000 erzielt.','Bei der Produktion fallen keine Fixkosten an.','Wenn das Unternehmen weniger als 200 Trikots produziert und verkauft, wird ein Gewinn erzielt.'],right:[0,2],
 hints:['E geht durch den Ursprung und (200 | 12 000).','K: von 6 000 auf 12 000 in 200 Stück.'],sol:'Verkaufspreis € 60; bei 400 Stück € 6.000 Gewinn',
 expl:'Preis: 12 000 : 200 = 60 €. Variable Kosten: (12 000 – 6 000) : 200 = 30 € pro Stück, dazu 6 000 € Fixkosten. Bei 400 Stück: Erlös 24 000, Kosten 18 000, Gewinn 6 000. Unter 200 Stück liegt K über E: Verlust.'}]});

/* 8 */
const p8=x=>3000-250*x;
function fig8(){const pl=P({W:330,H:220,x0:-0.6,x1:18.6,y0:-150,y1:3700,l:38,r:10,t:10,b:20});let s='';for(let x=0;x<=18;x+=2)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(3500),GRID,1);for(let y=0;y<=3500;y+=500)s+=ln(pl.sx(0),pl.sy(y),pl.sx(18),pl.sy(y),GRID,1);
 s+=pl.axes([2,4,6,8,10,12,14,16,18],[500,1000,1500,2000,2500,3000,3500],'x in ME','p(x) in GE/ME',true).replace(/>(\d)(\d{3})</g,'>$1 $2<').replace(/font-size="11"/g,'font-size="9"')+'<path d="'+pl.path(p8,0,12)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(6.5),pl.sy(1900),'p',{it:1,fs:13});return box(330,220,s,'Nachfragefunktion p')}
T1.push({nr:8,title:'Erlösfunktion',items:[{id:'A8',type:'input',gk:'FA 2.2*',
 q:'Für ein bestimmtes Produkt kann der Zusammenhang zwischen der nachgefragten Menge x und dem Nachfragepreis p(x) durch die nachstehend dargestellte lineare Funktion p modelliert werden.<br>x … nachgefragte Menge in Mengeneinheiten (ME), 0 ≤ x ≤ 12<br>p(x) … Nachfragepreis bei der Menge x in Geldeinheiten pro Mengeneinheit (GE/ME)'+fig8()+'Für die Erlösfunktion E gilt: E(x) = p(x) · x.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Funktionsgleichung von E auf.',
 fields:[IN('<span class="b6">E(x) =</span>','',220,'Term für E(x)',{text:1})],
 grade:a=>{const f=Ex(String((a.v||[])[0]||'').replace(/(\d)\s+(?=\d{3})/g,'$1'),['x']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie x.');const T=[{x:0},{x:3},{x:10}],ch=g=>sameF(f,g,T);if(ch(V=>p8(V.x)*V.x))return ok('Richtig: E(x) = 3 000x – 250x².');if(ch(V=>p8(V.x)))return no('Das ist p(x). E(x) = p(x) · x.');if(ch(V=>(3000-500*V.x)*V.x))return no('Die Steigung von p: Auf 12 ME fällt der Preis um 3 000, also –250 pro ME.');return no('Noch nicht. p(x) = 3 000 – 250x, dann mal x.')},
 hints:['p(0) = 3 000, p(12) = 0.','p(x) = 3 000 – 250 · x.'],sol:'E(x) = (3 000 – 250 · x) · x = 3 000 · x – 250 · x<sup>2</sup>',
 expl:'Die Gerade p beginnt bei 3 000 und erreicht bei 12 ME null: Steigung –3 000 : 12 = –250. Multipliziert mit der Menge ergibt sich der Erlös, eine nach unten offene Parabel.'}]});

/* 9 */
T1.push({nr:9,title:'Längenausdehnung einer Brücke',items:[{id:'A9',type:'input',gk:'FA 2.2*',
 q:'Die Länge einer bestimmten Brücke ist abhängig von ihrer Temperatur.<br>Bei einer Temperatur der Brücke von –14 °C ist diese 300 m lang.<br>Bei einer Erwärmung um 25 °C dehnt sie sich um 0,1 m aus.<br>Die lineare Funktion l beschreibt modellhaft die Länge dieser Brücke in Abhängigkeit von ihrer Temperatur T. Dabei wird jeder Temperatur T ∈ [–20 °C; 40 °C] die Länge der Brücke l(T) zugeordnet (T in °C, l(T) in m).<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Funktionsgleichung von l auf.',
 fields:[IN('<span class="b6">l(T) =</span>','',220,'Term für l(T)',{text:1,ph:'mit T'})],
 grade:a=>{const f=Ex((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie T.');const T=[{t:-14},{t:0},{t:30}],ch=g=>sameF(f,g,T);if(ch(V=>0.004*V.t+300.056))return ok('Richtig: l(T) = 0,004 · T + 300,056.');if(ch(V=>0.004*V.t+300))return no('Die 300 m gelten bei –14 °C, nicht bei 0 °C.');if(ch(V=>0.004*V.t+299.944))return no('Vorzeichen: Bei 0 °C ist die Brücke länger als bei –14 °C.');return no('Noch nicht. Steigung 0,1 : 25, dann l(–14) = 300 einsetzen.')},
 hints:['Steigung: 0,1 m auf 25 °C, also 0,004 m pro °C.','l(–14) = 300 ⇒ d = 300 + 14 · 0,004.'],sol:'l(T) = 0,004 · T + 300,056',
 expl:'k = 0,1 : 25 = 0,004. Aus l(–14) = 300 folgt d = 300 + 0,056 = 300,056. Bei 0 °C ist die Brücke also 300,056 m lang.'}]});

/* 10 */
function fig10(){const pl=P({W:300,H:240,x0:-4.6,x1:4.6,y0:-4.4,y1:4.4,l:10,r:10,t:10,b:10});let s=grid(pl,-4,4,-4,4)+pl.axes([-4,-3,-2,-1,1,2,3,4],[-4,-3,-2,-1,1,2,3,4],'x','f₁(x), f₂(x)',true)+'<path d="'+pl.path(x=>-x*x/16+3,-4,4)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/><path d="'+pl.path(x=>x*x/16-3,-4,4)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+ln(pl.sx(-4),pl.sy(2),pl.sx(-4),pl.sy(-2),INK,2.2)+ln(pl.sx(4),pl.sy(2),pl.sx(4),pl.sy(-2),INK,2.2)+tx(pl.sx(-3.3),pl.sy(3),'f₁',{it:1})+tx(pl.sx(-3.3),pl.sy(-3.2),'f₂',{it:1});return box(300,240,s,'Querschnittsfläche zwischen f₁ und f₂')}
T1.push({nr:10,title:'Zwei quadratische Funktionen',items:[{id:'A10',type:'input',gk:'FA 3.2*',pm:'[0 / ½ / 1 P.]',
 q:'Eine bestimmte Querschnittsfläche wird von den Graphen der quadratischen Funktionen f<sub>1</sub> und f<sub>2</sub> sowie den Geraden x = –4 und x = 4 begrenzt.<br>Es gilt:<br>f<sub>1</sub>: [–4; 4] → ℝ, x ↦ a · x<sup>2</sup> + b mit a, b ∈ ℝ<br>f<sub>2</sub>: [–4; 4] → ℝ, x ↦ c · x<sup>2</sup> + d mit c, d ∈ ℝ'+fig10()+'<b>Aufgabenstellung:</b><br>Ergänzen Sie „&lt;“, „=“ oder „&gt;“ in (1) und (2) jeweils so, dass eine richtige Aussage entsteht.',
 fields:[IN('(1) a','c',50,'Zeichen 1',{text:1,ph:'<, =, >'}),IN('(2) b','d',50,'Zeichen 2',{text:1,ph:'<, =, >'})],
 grade:a=>{const s1=String((a.v||[])[0]||'').trim(),s2=String((a.v||[])[1]||'').trim(),A=s1==='<',B=s2==='>';if(A&&B)return ok('Richtig: a &lt; c und b &gt; d.');if(A)return half('(1) stimmt. b und d sind die Schnittpunkte mit der senkrechten Achse: 3 und –3.');if(B)return half('(2) stimmt. f₁ ist nach unten offen (a &lt; 0), f₂ nach oben (c &gt; 0).');return no('Noch nicht. Öffnung bestimmt das Vorzeichen von a und c, der Achsenabschnitt b und d.')},
 hints:['f<sub>1</sub> ist nach unten geöffnet, f<sub>2</sub> nach oben.','b = f<sub>1</sub>(0) = 3, d = f<sub>2</sub>(0) = –3.'],sol:'(1) a &lt; c &nbsp; (2) b &gt; d',
 expl:'Nach unten offen heißt a &lt; 0, nach oben offen c &gt; 0, also a &lt; c. Die Scheitel liegen bei 3 und –3, also b &gt; d.'}]});

/* 11 */
T1.push({nr:11,title:'Medikament',items:[{id:'A11',type:'input',gk:'FA 5.2',
 q:'Der schmerzlindernde Wirkstoff eines Medikaments wird im Körper eines bestimmten Patienten annähernd exponentiell abgebaut. Dabei nimmt die Wirkstoffmenge pro Stunde um 8 % ab.<br>Zum Zeitpunkt t = 0 beträgt die Wirkstoffmenge 700 Mikrogramm.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie, nach welcher Zeit (in h) die Wirkstoffmenge im Körper des Patienten auf 100 Mikrogramm gesunken ist.',
 fields:[IN('<span class="b6">t ≈</span>','h',80,'t')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-23.34)<0.1)return ok('Richtig: 700 · 0,92^t = 100, t ≈ 23,3 h.');if(Math.abs(v-7.5)<0.1)return no('Linear gerechnet. Die Abnahme ist exponentiell mit Faktor 0,92.');if(Math.abs(v-0.77)<0.02)return no('Faktor 0,08 statt 0,92: Es bleiben 92 % übrig.');return no('Noch nicht. 700 · 0,92<sup>t</sup> = 100.')},
 hints:['8 % weniger heißt Faktor 0,92.','0,92<sup>t</sup> = '+fr(1,7)+'.'],sol:'t = '+fr('ln(1/7)','ln(0,92)')+' ≈ 23,3 h',
 expl:'Jede Stunde bleiben 92 %. 700 · 0,92<sup>t</sup> = 100 ergibt 0,92<sup>t</sup> = 1/7 und t = ln(1/7) : ln(0,92) ≈ 23,3.'}]});

/* 12 */
const s12=t=>100*Math.pow(0.5,t/30);
function fig12(sol){const pl=P({W:340,H:230,x0:-4,x1:124,y0:-4,y1:104,l:30,r:10,t:10,b:20});let s='';for(let x=0;x<=120;x+=10)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(100),GRID,1);for(let y=0;y<=100;y+=10)s+=ln(pl.sx(0),pl.sy(y),pl.sx(120),pl.sy(y),GRID,1);
 s+=pl.axes([20,40,60,80,100,120],[20,40,60,80,100],'Zeit in Jahren','Strahlungsintensität in %',true).replace(/font-size="11"/g,'font-size="9"')+'<path d="'+pl.path(s12,0,122)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>';
 if(sol)s+=ln(pl.sx(0),pl.sy(50),pl.sx(30),pl.sy(50),OKC,1.8,'4 3')+ln(pl.sx(30),pl.sy(50),pl.sx(30),pl.sy(0),OKC,1.8,'4 3')+'<circle cx="'+pl.sx(30)+'" cy="'+pl.sy(50)+'" r="4.5" fill="'+OKC+'"/>';
 return box(340,230,s,'Strahlungsintensität einer radioaktiven Substanz')}
T1.push({nr:12,title:'Halbwertszeit',items:[{id:'A12',type:'input',gk:'FA 5.5*',
 q:'Die nachstehende Abbildung zeigt modellhaft die Entwicklung der Strahlungsintensität einer bestimmten radioaktiven Substanz in Abhängigkeit von der Zeit.'+fig12()+'<b>Aufgabenstellung:</b><br>Geben Sie die Halbwertszeit T der Strahlungsintensität dieser radioaktiven Substanz an.',
 fields:[IN('<span class="b6">T =</span>','Jahre',70,'T')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-30)<1.5)return ok('Richtig: Von 100 % auf 50 % in 30 Jahren.');if(Math.abs(v-60)<1.5)return no('Nach 60 Jahren sind nur noch 25 % übrig, das sind zwei Halbwertszeiten.');return no('Noch nicht. Wann ist die Intensität von 100 % auf 50 % gesunken?')},
 hints:['Halbwertszeit: von 100 % auf 50 %.','Probe: 30 → 50 %, 60 → 25 %, 90 → 12,5 %.'],sol:'T = 30 Jahre',solFig(d){d.innerHTML=fig12(true)},
 expl:'Bei 50 % ist der Graph genau über 30 Jahren. Probe: Nach 60 Jahren sind es 25 %, nach 90 Jahren 12,5 %.'}]});

/* 13 */
const T13=t=>20+56*Math.exp(-0.4*t);
function fig13(){const pl=P({W:300,H:200,x0:-0.2,x1:5.8,y0:0,y1:85,l:20,r:10,t:10,b:20});let s=pl.axes([1,2,3,4,5],[],'t in h','T(t) in °C',true)+'<path d="'+pl.path(T13,0,5.7)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(2),pl.sy(T13(2))-8,'T',{it:1,fs:13});return box(300,200,s,'Abkühlungskurve T')}
T1.push({nr:13,title:'Abkühlung',items:[{id:'A13',type:'mc',gk:'AN 1.3*',
 q:'Die differenzierbare Funktion T ordnet der Zeit t ≥ 0 die Temperatur T(t) eines Körpers zu (t in h, T(t) in °C).<br>Die nachstehende Abbildung zeigt den Graphen dieser Funktion T.'+fig13()+'Es gilt: T′(1) = –15.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Zum Zeitpunkt t = 2 ist die momentane Änderungsrate der Temperatur des Körpers kleiner als –15 °C/h.','Die Temperatur des Körpers ist eine Stunde nach Beginn des Abkühlungsprozesses um 15 °C niedriger als zum Zeitpunkt t = 0.','Zum Zeitpunkt t = 1 beträgt die momentane Änderungsrate der Temperatur des Körpers –15 °C/h.','Es gilt: '+fr('T(3) – T(1)',2)+' &gt; –15.','Im Verlauf der ersten Stunde beträgt die durchschnittliche Abkühlungsgeschwindigkeit des Körpers 15 °C/h.'],right:[2,3],
 hints:['T′(1) ist eine momentane, keine durchschnittliche Änderung.','Der Graph wird flacher: später ist die Abkühlung langsamer.'],sol:'Momentane Änderungsrate bei t = 1 ist –15 °C/h; (T(3) – T(1)) : 2 &gt; –15',
 expl:'T′(1) = –15 ist genau die momentane Änderungsrate bei t = 1. Danach wird die Kurve flacher, die Steigung liegt also über –15 (näher bei 0). Deshalb ist auch die mittlere Änderungsrate von 1 bis 3 größer als –15. In der ersten Stunde war die Abkühlung stärker, im Mittel mehr als 15 °C/h.'}]});

/* 14 */
T1.push({nr:14,title:'Differenzengleichung',items:[{id:'A14',type:'input',gk:'AN 1.4',
 q:'Gegeben ist für n ∈ ℕ die Differenzengleichung x<sub>n + 1</sub> = 1,2 · x<sub>n</sub> – 2 mit dem Startwert x<sub>0</sub> ∈ ℝ.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie mithilfe von x<sub>0</sub> eine Formel zur Berechnung von x<sub>2</sub> auf.',
 fields:[IN('<span class="b6">x<sub>2</sub> =</span>','',220,'Formel',{text:1,ph:'mit x0'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/x\s*_?\s*0|x₀/gi,' q ');const f=Ex(s,['q']);if(!f)return no('Die Formel kann ich nicht lesen. Schreiben Sie x0.');const T=[{q:0},{q:5},{q:-3}],ch=g=>sameF(f,g,T);if(ch(V=>1.44*V.q-4.4))return ok('Richtig: x₂ = 1,2 · (1,2 · x₀ – 2) – 2 = 1,44 · x₀ – 4,4.');if(ch(V=>1.44*V.q-4))return no('Die –2 aus dem ersten Schritt wird mit 1,2 multipliziert: –2,4 – 2 = –4,4.');if(ch(V=>1.2*V.q-2))return no('Das ist x₁. Noch einmal einsetzen.');return no('Noch nicht. Erst x₁, dann x₂ = 1,2 · x₁ – 2.')},
 hints:['x<sub>1</sub> = 1,2 · x<sub>0</sub> – 2.','x<sub>2</sub> = 1,2 · x<sub>1</sub> – 2.'],sol:'x<sub>2</sub> = 1,2 · (1,2 · x<sub>0</sub> – 2) – 2 = 1,44 · x<sub>0</sub> – 4,4',
 expl:'Die Regel zweimal anwenden. Beim Ausmultiplizieren wird auch die erste –2 mit 1,2 multipliziert.'}]});

/* 15 */
T1.push({nr:15,title:'Ableitungsfunktion und Stammfunktion',items:[{id:'A15',type:'mc',gk:'AN 3.1*',
 q:'Die Polynomfunktion f hat die Ableitungsfunktion f′ und die Stammfunktion F.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf jeden Fall zutreffen.',
 opts:['Der Ausdruck F(a) gibt die Steigung von f an der Stelle a für alle a ∈ ℝ an.','Die Stammfunktion F ist eindeutig bestimmt. Es gibt somit keine weitere Stammfunktion von f.','Die Ableitungsfunktion f′ ist eindeutig bestimmt. Es gibt somit keine weitere Ableitungsfunktion von f.','Der Ausdruck F′(0) gibt die Steigung der Funktion f an der Stelle 0 an.','Es gilt: F′(a) = f(a) für alle a ∈ ℝ.'],right:[2,4],
 hints:['Stammfunktionen unterscheiden sich durch eine Konstante.','F′ = f, und f′ gibt die Steigung von f an.'],sol:'f′ ist eindeutig; F′(a) = f(a)',
 expl:'Es gibt nur eine Ableitung, aber unendlich viele Stammfunktionen (+ C). F′ = f bedeutet: F′(0) ist der Funktionswert f(0), nicht die Steigung von f. Die Steigung von f an der Stelle a ist f′(a), nicht F(a).'}]});

/* 16 */
const f16=x=>-x*x*x+3*x*x-1;
function fig16(){const pl=P({W:300,H:230,x0:-3.4,x1:3.4,y0:-1.6,y1:4.6,l:10,r:10,t:10,b:10});let s=grid(pl,-3,3,-1,4)+pl.axes([-3,-2,-1,1,2,3],[-1,1,2,3,4],'x','f(x)',true)+'<path d="'+pl.path(f16,-0.75,2.98)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>';
 [[0,-1,'T',8,10],[1,1,'W',6,12],[2,3,'H',6,-6]].forEach(([x,y,l,dx,dy])=>s+='<circle cx="'+pl.sx(x)+'" cy="'+pl.sy(y)+'" r="3.5" fill="'+INK+'"/>'+tx(pl.sx(x)+dx,pl.sy(y)+dy,l,{it:1}));s+=tx(pl.sx(-0.55),pl.sy(2.6),'f',{it:1,fs:13});return box(300,230,s,'Graph von f mit Tiefpunkt, Wendepunkt und Hochpunkt')}
T1.push({nr:16,title:'Ableitungen',items:[{id:'A16',type:'mc',gk:'AN 3.3*',
 q:'Gegeben ist der Graph der Polynomfunktion 3. Grades f. Die Koordinaten der eingezeichneten Punkte (Tiefpunkt T, Wendepunkt W und Hochpunkt H) sind ganzzahlig.'+fig16()+'Unten stehend sind verschiedene Aussagen zur 1. bzw. 2. Ableitung von f gegeben.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['f′(0) &gt; 0','f″(0) &gt; 0','f′(1) &gt; 0','f′(2) &gt; 0','f″(2) &gt; 0'],right:[1,2],
 hints:['NEW: Bei T und H ist f′ = 0, bei W ist f″ = 0.','Links von W ist f linksgekrümmt, rechts davon rechtsgekrümmt.'],sol:'f″(0) &gt; 0 und f′(1) &gt; 0',
 expl:'Bei 0 ist ein Tiefpunkt: f′(0) = 0 und f″(0) &gt; 0. Bei 1 steigt f am stärksten: f′(1) &gt; 0. Bei 2 ist ein Hochpunkt: f′(2) = 0 und f″(2) &lt; 0.'}]});

/* 17 */
const b17=HM([[0,0.072,0.02],[1.6,0.082,0],[4.2,0.063,0],[8.6,0.136,0],[10,0.134,-0.002]]);
function fig17(){const pl=P({W:320,H:190,x0:-0.4,x1:11,y0:-0.008,y1:0.15,l:30,r:10,t:10,b:20});let s=pl.axes([5,10],[0.1],'s in km','b(s) in L/km',true)+'<path d="'+pl.path(b17,0,10)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(6.4),pl.sy(b17(6.4))+16,'b',{it:1,fs:13});return box(320,190,s,'Momentaner Benzinverbrauch b')}
T1.push({nr:17,title:'Benzinverbrauch bei der Fahrt auf einer Landstraße',items:[{id:'A17',type:'open',gk:'AN 4.1',rows:2,ph:'z. B. V gibt den … an.',
 q:'Maria fährt mit ihrem Auto auf einer Landstraße eine Strecke von 10 km.<br>Die Funktion b gibt den momentanen Benzinverbrauch b(s) (in L/km) in Abhängigkeit von der zurückgelegten Strecke s (in km) seit Beginn der Fahrt an (siehe nachstehende Abbildung).'+fig17()+'Der Ausdruck V hat die Einheit L/km und wird mithilfe der nachstehenden Formel berechnet.<div class="formula">V = '+fr(1,10)+' · ∫<sub>0</sub><sup>10</sup> b(s) ds</div><b>Aufgabenstellung:</b><br>Interpretieren Sie V im gegebenen Sachzusammenhang.',
 rub:{min:6,need:2,crit:[{t:'durchschnittlicher (mittlerer) Benzinverbrauch',any:[/(durchschnittlich|mittler)\w*\s*(benzin)?verbrauch|verbrauch\w*\s*im\s*(mittel|schnitt)/i]},{t:'auf der 10 km langen Fahrt',any:[/10\s*km|gesamte\w*\s*(fahrt|strecke)|ganze\w*\s*(fahrt|strecke)|ersten\s*10/i]}],
  flags:[{re:/(gesamt|insgesamt)\w*\s*(benzin)?verbrauch(?![^.]*durchschnitt)/i,msg:'Das Integral allein wäre der Gesamtverbrauch in Litern. Durch 10 geteilt ist es der Durchschnitt pro km.'}]},
 hints:['∫ b(s) ds ist der gesamte Verbrauch in Litern.','Durch 10 km geteilt: pro Kilometer.'],sol:'V gibt den durchschnittlichen Benzinverbrauch (in L/km) während der 10 km langen Fahrt an.',
 expl:'Das Integral summiert den Verbrauch über alle 10 km und ergibt Liter. Geteilt durch die Strecke wird daraus der mittlere Verbrauch pro Kilometer, also der Durchschnitt der Funktion b.'}]});

/* 18 */
const f18=HM([[0,0,0],[2.5,2.7,0],[4,0,-2.6],[5,-2.45,0],[5.65,0,7],[6,3,10]]);
function fig18(){const pl=P({W:280,H:240,x0:-0.4,x1:6.6,y0:-2.6,y1:5.4,l:10,r:10,t:10,b:10});let s=grid(pl,0,6,-2,5)+pl.axes([1,2,3,4,5,6],[-2,-1,1,2,3,4,5],'x','f(x)',true)+'<path d="'+pl.path(f18,0,6,240)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(3.3),pl.sy(2.4),'f',{it:1,fs:13});return box(280,240,s,'Graph von f auf [0; 6]')}
T1.push({nr:18,title:'Aussagen über bestimmte Integrale',items:[{id:'A18',type:'mc',gk:'AN 4.3*',
 q:'In der nachstehenden Abbildung ist der Graph der Funktion f im Intervall [0; 6] dargestellt.'+fig18()+'Unten stehend sind einige Aussagen über bestimmte Integrale der Funktion f gegeben.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:[I(0,4)+' &gt; '+I(0,5),I(3,4)+' &gt; '+I(4,5),I(0,6)+' &gt; '+I(0,4),I(0,4)+' = 0',I(4,6)+' &gt; 0'],right:[0,1],
 hints:['Von 4 bis 5 liegt der Graph unter der Achse: Das Integral ist negativ.','Vergleichen Sie die Flächen von 4 bis 5,6 (unten) und von 5,6 bis 6 (oben).'],sol:'∫<sub>0</sub><sup>4</sup> &gt; ∫<sub>0</sub><sup>5</sup> und ∫<sub>3</sub><sup>4</sup> &gt; ∫<sub>4</sub><sup>5</sup>',
 expl:'Von 4 bis 5 kommt ein negatives Stück dazu, deshalb ist ∫<sub>0</sub><sup>5</sup> kleiner. ∫<sub>3</sub><sup>4</sup> ist positiv, ∫<sub>4</sub><sup>5</sup> negativ. Von 4 bis 6 überwiegt die Fläche unter der Achse, das Integral ist negativ, also auch ∫<sub>0</sub><sup>6</sup> &lt; ∫<sub>0</sub><sup>4</sup>. ∫<sub>0</sub><sup>4</sup> ist positiv, nicht 0.'}]});

/* 19 */
function fig19(){const sx=t=>20+t*6.4;let s='<line x1="'+sx(0)+'" y1="88" x2="'+sx(48)+'" y2="88" stroke="'+INK+'"/>';for(let t=0;t<=45;t+=5)s+='<line x1="'+sx(t)+'" y1="10" x2="'+sx(t)+'" y2="92" stroke="'+GRID+'"/>'+tx(sx(t),104,t,{a:'middle',fs:9});s+=tx(sx(48),118,'Punkte',{a:'end',fs:9});
 const V=[5,10,30,35,40],Y=48;s+='<line x1="'+sx(V[0])+'" y1="'+Y+'" x2="'+sx(V[1])+'" y2="'+Y+'" stroke="'+INK+'" stroke-width="1.8"/><line x1="'+sx(V[3])+'" y1="'+Y+'" x2="'+sx(V[4])+'" y2="'+Y+'" stroke="'+INK+'" stroke-width="1.8"/><rect x="'+sx(V[1])+'" y="'+(Y-18)+'" width="'+(sx(V[3])-sx(V[1]))+'" height="36" fill="rgba(31,42,68,.12)" stroke="'+INK+'" stroke-width="1.8"/><line x1="'+sx(V[2])+'" y1="'+(Y-18)+'" x2="'+sx(V[2])+'" y2="'+(Y+18)+'" stroke="'+INK+'" stroke-width="2"/>'+[0,4].map(i=>'<line x1="'+sx(V[i])+'" y1="'+(Y-9)+'" x2="'+sx(V[i])+'" y2="'+(Y+9)+'" stroke="'+INK+'" stroke-width="1.8"/>').join('');
 return box(340,124,s,'Boxplot der Schularbeitsergebnisse')+'<table class="tbl" style="margin:6px auto 12px"><tr><th>Zehnerziffer</th><th>Einerziffer</th></tr><tr><td>0</td><td style="text-align:left">a, 6, 6, 7, 7, 8, 8</td></tr><tr><td>1</td><td style="text-align:left">0, 1, 5, 5, 9</td></tr><tr><td>2</td><td style="text-align:left">1, 5, 8</td></tr><tr><td>3</td><td style="text-align:left">b, 3, 3, 3, 3, 4, 4, 5, 5, 7, 8, 8, 9</td></tr><tr><td>4</td><td style="text-align:left">0, 0</td></tr></table>'}
T1.push({nr:19,title:'Ergebnisse einer Mathematikschularbeit',items:[{id:'A19',type:'input',gk:'WS 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Bei einer bestimmten Mathematikschularbeit, bei der 30 Schüler/innen teilnahmen, konnten maximal 48 Punkte erreicht werden.<br>Die Ergebnisse dieser Mathematikschularbeit sind nachstehend in einem Boxplot und in einem Stängel-Blatt-Diagramm dargestellt.'+fig19()+'<b>Aufgabenstellung:</b><br>Geben Sie a und b an.',
 fields:[IN('<span class="b6">a =</span>','',60,'a'),IN('<span class="b6">b =</span>','',60,'b')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]),A=x===5,B=y===2;if(A&&B)return ok('Richtig: a = 5 (Minimum), b = 2 (Median 30).');if(A)return half('a stimmt. Der Median 30 ist das Mittel aus dem 15. und 16. Wert: 28 und 3b.');if(B)return half('b stimmt. a ist der kleinste Wert: das Minimum im Boxplot.');if(y===0)return no('Mit b = 0 wäre der Median (28 + 30) : 2 = 29.');return no('Noch nicht. Minimum und Median aus dem Boxplot ablesen.')},
 hints:['a gehört zum kleinsten Wert 0a, das Minimum im Boxplot ist 5.','30 Werte: Median = Mittel aus dem 15. und 16. Wert. Der 15. Wert ist 28.'],sol:'a = 5, &nbsp; b = 2',
 expl:'Der kleinste Wert ist „0a“, im Boxplot ist das Minimum 5, also a = 5. Bis zur Zeile „2“ sind es 15 Werte, der 15. ist 28. Der 16. ist „3b“. Median 30 = (28 + 3b) : 2 ergibt 3b = 32, also b = 2.'}]});

/* 20 */
T1.push({nr:20,title:'Veränderung von Zahlen',items:[{id:'A20',type:'input',gk:'WS 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'Eine bestimmte Datenliste besteht aus 100 Zahlen x<sub>1</sub>, x<sub>2</sub>, …, x<sub>100</sub>. Das arithmetische Mittel der Datenliste beträgt 86, deren Minimum 29 und deren Maximum 103.<br>Eine zweite Datenliste besteht ebenfalls aus 100 Zahlen. Sie entsteht dadurch, dass jede Zahl der ursprünglichen Datenliste um 20 verkleinert wird.<br><br><b>Aufgabenstellung:</b><br>Geben Sie für die zweite Datenliste das arithmetische Mittel und die Spannweite an.',
 fields:[IN('arithmetisches Mittel:','',70,'Mittel'),IN('Spannweite:','',70,'Spannweite')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]),A=x===66,B=y===74;if(A&&B)return ok('Richtig: Mittel 66, Spannweite 74.');if(A)return half('Das Mittel stimmt. Die Spannweite ändert sich beim Verschieben nicht: 103 – 29 = 74.');if(B)return half('Die Spannweite stimmt. Das Mittel verschiebt sich mit: 86 – 20.');if(y===54)return no('Die Spannweite bleibt gleich: Minimum und Maximum werden beide um 20 kleiner.');return no('Noch nicht. Lagemaße verschieben sich, Streumaße bleiben.')},
 hints:['Alle Zahlen – 20: das Mittel auch – 20.','Spannweite: (103 – 20) – (29 – 20).'],sol:'arithmetisches Mittel: 66, Spannweite: 74',
 expl:'Das Mittel wandert mit allen Werten mit: 86 – 20 = 66. Der Abstand zwischen größtem und kleinstem Wert bleibt: 103 – 29 = 74.'}]});

/* 21 */
T1.push({nr:21,title:'Zweistufiges Zufallsexperiment',items:[{id:'A21',type:'input',gk:'WS 2.3',
 q:'Bei einem Zufallsexperiment tritt entweder „Erfolg“ mit der Wahrscheinlichkeit p oder „Misserfolg“ mit der Wahrscheinlichkeit 1 – p ein.<br>Dieses Zufallsexperiment wird 2-mal unabhängig voneinander durchgeführt. Die Wahrscheinlichkeit, dass dabei mindestens 1-mal „Erfolg“ eintritt, beträgt 0,36.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit p.',
 fields:[IN('<span class="b6">p =</span>','',80,'p')],
 grade:a=>{const v=numP((a.v||[])[0]);if(Math.abs(v-0.2)<1e-6)return ok('Richtig: (1 – p)² = 0,64, 1 – p = 0,8, p = 0,2.');if(Math.abs(v-0.6)<1e-6)return no('√0,36 = 0,6 wäre p für „zweimal Erfolg“. Gesucht: mindestens einmal.');if(Math.abs(v-0.18)<1e-6)return no('Die Wahrscheinlichkeiten addieren sich nicht einfach.');if(Math.abs(v-1.8)<1e-6)return no('Die zweite Lösung 1,8 ist keine Wahrscheinlichkeit.');return no('Noch nicht. Gegenereignis: zweimal Misserfolg, (1 – p)² = 0,64.')},
 hints:['P(mindestens 1 Erfolg) = 1 – (1 – p)<sup>2</sup>.','(1 – p)<sup>2</sup> = 0,64.'],sol:'p = 0,2',
 expl:'1 – (1 – p)² = 0,36 ergibt (1 – p)² = 0,64 und 1 – p = 0,8. Also p = 0,2. Die zweite Lösung 1 – p = –0,8 liefert p = 1,8, das ist keine Wahrscheinlichkeit.'}]});

/* 22 */
T1.push({nr:22,title:'Auswahlmöglichkeiten',items:[{id:'A22',type:'input',gk:'WS 2.4*',
 q:'Bei einem bestimmten Preisausschreiben kann man Jahrestickets für den Zoo gewinnen.<br>Bei diesem Preisausschreiben haben 1 000 Personen jeweils 1-mal teilgenommen.<br>Als Gewinner/innen werden 2 Personen nach dem Zufallsprinzip ausgewählt.<br><br><b>Aufgabenstellung:</b><br>Geben Sie die Anzahl der Möglichkeiten an, diese 2 Personen aus den 1 000 Teilnehmerinnen und Teilnehmern nach dem Zufallsprinzip auszuwählen.',
 fields:[IN('Anzahl:','',120,'Anzahl')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v===499500)return ok('Richtig: (1 000 über 2) = 499 500.');if(v===999000)return no('Mit Reihenfolge gezählt. Jedes Paar kommt doppelt vor.');if(v===1000000)return no('1 000² erlaubt, dass dieselbe Person zweimal gezogen wird.');return no('Noch nicht. Binomialkoeffizient (1 000 über 2).')},
 hints:['Die Reihenfolge der beiden Gewinner/innen spielt keine Rolle.','('+'1 000 über 2) = 1 000 · 999 : 2.'],sol:binom('1 000',2)+' = 499 500',
 expl:'1 000 · 999 = 999 000 geordnete Paare. Jedes ungeordnete Paar ist darin zweimal enthalten: 499 500.'}]});

/* 23 */
function fig23(sol){const W=300,H=170,m=150,sg=50,X=x=>m+(x-2000)/30*sg*0.6,Y=y=>150-y*130,g=x=>Math.exp(-0.5*Math.pow((x-2000)/50,2));let d='',sh='M'+X(2000)+' '+Y(0);for(let i=0;i<=120;i++){const x=1840+320*i/120;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(g(x)).toFixed(1)}for(let i=0;i<=40;i++){const x=2000+60*i/40;sh+=' L'+X(x).toFixed(1)+' '+Y(g(x)).toFixed(1)}sh+=' L'+X(2060)+' '+Y(0)+' Z';
 let s='<path d="'+sh+'" fill="rgba(31,42,68,.22)"/>';if(sol){let t='M'+X(2060)+' '+Y(0);for(let i=0;i<=40;i++){const x=2060+100*i/40;t+=' L'+X(x).toFixed(1)+' '+Y(g(x)).toFixed(1)}s+='<path d="'+t+' L'+X(2160)+' '+Y(0)+' Z" fill="rgba(46,139,87,.35)"/>'}
 s+=ln(20,Y(0),285,Y(0),INK,1.2)+'<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+ln(X(2000),Y(0),X(2000),Y(1),INK,1)+tx(X(2000),Y(0)+14,'2 000',{a:'middle',fs:10})+tx(X(2060),Y(0)+14,'2 060',{a:'middle',fs:10})+tx(X(2040)+20,Y(0.8),'f',{it:1})+tx(285,Y(0)-6,'x',{it:1,a:'end'});
 return box(W,H,s,'Dichtefunktion mit grauer Fläche zwischen 2 000 und 2 060')}
T1.push({nr:23,title:'Kurzsichtigkeit',items:[{id:'A23',type:'input',gk:'WS 3.4*',
 q:'Die annähernd normalverteilte Zufallsvariable X beschreibt die Anzahl der kurzsichtigen Personen in einer Stichprobe. Die Funktion f ist die Dichtefunktion der Zufallsvariablen X und hat an der Stelle x = 2 000 ihr Maximum. Der Graph von f ist in der nachstehenden Abbildung dargestellt.'+fig23()+'Der Inhalt des grau markierten Flächenstücks beträgt 0,46.<br><br><b>Aufgabenstellung:</b><br>Geben Sie die Wahrscheinlichkeit dafür an, dass sich unter den Personen in dieser Stichprobe mindestens 2 060 kurzsichtige Personen befinden.',
 fields:[IN('<span class="b6">P =</span>','',80,'P')],
 grade:a=>{const v=numP((a.v||[])[0]);if(Math.abs(v-0.04)<1e-6)return ok('Richtig: 0,5 – 0,46 = 0,04.');if(Math.abs(v-0.54)<1e-6)return no('Rechts von 2 000 liegt nur die halbe Fläche, 0,5.');if(Math.abs(v-0.96)<1e-6)return no('Das ist P(X &lt; 2 060). Gesucht ist der rechte Rest.');return no('Noch nicht. Rechts vom Maximum liegen 50 %.')},
 hints:['Die Normalverteilung ist symmetrisch um 2 000: rechts davon liegt 0,5.','Davon sind 0,46 grau.'],sol:'P = 0,5 – 0,46 = 0,04',solFig(d){d.innerHTML=fig23(true)},
 expl:'Das Maximum liegt beim Erwartungswert 2 000, rechts davon ist genau die halbe Fläche. 0,46 liegen zwischen 2 000 und 2 060, bleiben 0,04 für „mindestens 2 060“.'}]});

/* 24 */
T1.push({nr:24,title:'Binomialverteilte Zufallsvariable',items:[{id:'A24',type:'input',gk:'WS 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Ein bestimmter Zufallsversuch mit der unbekannten Erfolgswahrscheinlichkeit p wird 400-mal durchgeführt. Die binomialverteilte Zufallsvariable X beschreibt dabei die Anzahl der Erfolge. Für den Erwartungswert gilt: μ = 80.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Erfolgswahrscheinlichkeit p sowie die Standardabweichung σ der Zufallsvariablen X.',
 fields:[IN('<span class="b6">p =</span>','',70,'p'),IN('<span class="b6">σ =</span>','',70,'σ')],
 grade:a=>{const x=numP((a.v||[])[0]),y=nP((a.v||[])[1]),A=Math.abs(x-0.2)<1e-6,B=Math.abs(y-8)<1e-6;if(A&&B)return ok('Richtig: p = 0,2, σ = √64 = 8.');if(A&&Math.abs(y-64)<1e-6)return half('p stimmt. 64 ist die Varianz, σ ist die Wurzel daraus.');if(A)return half('p stimmt. σ = √(n · p · (1 – p)).');if(B)return half('σ stimmt. p = μ : n.');return no('Noch nicht. μ = n · p, σ = √(n · p · (1 – p)).')},
 hints:['μ = n · p ⇒ p = 80 : 400.','σ = √(400 · 0,2 · 0,8).'],sol:'p = 0,2, &nbsp; σ = 8',
 expl:'Aus 400 · p = 80 folgt p = 0,2. Die Varianz ist 400 · 0,2 · 0,8 = 64, die Standardabweichung √64 = 8.'}]});

window.T1_2021_09=T1;
})();
