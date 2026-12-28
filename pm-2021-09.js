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
 fields:[IN('Beziehung:','',180,'Beziehung',{text:1,ph:'mit n und m'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/\s/g,'').toLowerCase();if(/^n>m$|^m<n$|^n-m>0$|^0<n-m$|^n>=m$|^n≥m$|^m<=n$|^m≤n$/.test(s))return ok('Richtig: n &gt; m. (Wegen n ≠ m gilt auch n ≥ m als richtig.)');if(/^n<m$|^m>n$/.test(s))return no('Umgekehrt: Der Minuend muss größer sein, sonst wird die Differenz negativ.');if(/größer|groesser/.test(s)&&/n/.test(s))return ok('Richtig: n muss größer als m sein.');return no('Noch nicht. Wann ist n – m nicht negativ?')},
 hints:['Natürliche Zahlen sind nicht negativ.','5 – 3 = 2 passt, 3 – 5 = –2 nicht.'],sol:'n &gt; m',
 expl:'Die Differenz ist nur dann eine natürliche Zahl, wenn sie nicht negativ ist. Weil n ≠ m, heißt das n &gt; m. Laut Korrekturheft zählt auch n ≥ m.'}]});

/* 2 */
T1.push({nr:2,title:'Quadratische Gleichung',items:[{id:'A2',type:'input',gk:'AG 2.3',
 q:'Gegeben ist die quadratische Gleichung x<sup>2</sup> – 6 · x + c = 0 mit c ∈ ℝ.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie alle c ∈ ℝ so, dass die Gleichung keine reelle Lösung hat.',
 fields:[IN('Bedingung für c:','',160,'Bedingung',{text:1,ph:'z. B. m ≤ 7'})],
 grade:a=>{const s=String((a.v||[])[0]||'');const R=relP(s,['c']);const T=[[8,false],[9,false],[9.5,true],[20,true],[0,false],[-3,false]];if(R&&T.every(([c,w])=>R({c})===w))return ok('Richtig: c &gt; 9.');if(/\(\s*9\s*[;,]\s*∞|\]\s*9\s*[;,]\s*∞/.test(s))return ok('Richtig: c ∈ (9; ∞).');if(R&&R({c:9}))return no('Bei c = 9 gibt es genau eine Lösung (x = 3). Gesucht ist c &gt; 9.');if(R&&R({c:5}))return no('Bei c &lt; 9 gibt es zwei Lösungen. Keine Lösung heißt: Diskriminante negativ.');return no('Noch nicht. Diskriminante 36 – 4c &lt; 0.')},
 hints:['Keine reelle Lösung: Diskriminante negativ.','Mit p-q-Formel: (p/2)² – q = 9 – c &lt; 0.'],sol:'c &gt; 9, also c ∈ (9; ∞)',
 expl:'x = 3 ± √(9 – c). Unter der Wurzel muss etwas Negatives stehen, damit es keine reelle Lösung gibt: 9 – c &lt; 0, also c &gt; 9. Bei c = 9 gibt es genau eine Lösung.'}]});

/* 3 */
T1.push({nr:3,title:'Körpergröße',items:[{id:'A3',type:'open',gk:'AG 3.1',rows:3,ph:'Ein ganzer Satz …',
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
 grade:a=>{const f=Ex(String((a.v||[])[0]||'').replace(/(\d)\s+(?=\d{3})/g,'$1'),['x']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie x.');const T=[{x:0},{x:3},{x:10}],ch=g=>sameF(f,g,T);if(ch(V=>p8(V.x)*V.x))return ok('Richtig: E(x) = 3 000x – 250x².');if(ch(V=>p8(V.x)))return no('Das ist p(x). E(x) = p(x) · x.');if(ch(V=>(3000-500*V.x)*V.x))return no('Die Steigung von p: Auf 12 ME fällt der Preis um 3 000. Wie viel ist das pro ME?');return no('Noch nicht. Zuerst die Gerade für den Preis p(x), dann ist der Erlös Preis mal Menge.')},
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
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-23.34)<0.1)return ok('Richtig: 700 · 0,92^t = 100, t ≈ 23,3 h.');if(Math.abs(v-7.5)<0.1)return no('Linear gerechnet. Die Abnahme ist exponentiell mit Faktor 0,92.');if(Math.abs(v-0.77)<0.02)return no('Faktor 0,08 statt 0,92: Es bleiben 92 % übrig.');return no('Noch nicht. Stellen Sie zuerst die Gleichung auf: Startwert, Faktor pro Stunde, gesuchter Restwert.')},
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
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/x\s*_?\s*0|x₀/gi,' q ');const f=Ex(s,['q']);if(!f)return no('Die Formel kann ich nicht lesen. Schreiben Sie x0.');const T=[{q:0},{q:5},{q:-3}],ch=g=>sameF(f,g,T);if(ch(V=>1.44*V.q-4.4))return ok('Richtig: x₂ = 1,2 · (1,2 · x₀ – 2) – 2 = 1,44 · x₀ – 4,4.');if(ch(V=>1.44*V.q-4))return no('Die –2 aus dem ersten Schritt wird im zweiten Schritt auch mit 1,2 multipliziert.');if(ch(V=>1.2*V.q-2))return no('Das ist x₁. Noch einmal einsetzen.');return no('Noch nicht. Erst x₁, dann x₂ = 1,2 · x₁ – 2.')},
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
T1.push({nr:17,title:'Benzinverbrauch bei der Fahrt auf einer Landstraße',items:[{id:'A17',type:'open',gk:'AN 4.1',rows:2,ph:'z. B. V gibt … an.',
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
/* Maturatrainer · Probematura Nebentermin 17. September 2021, Teil 2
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
const IS=(a,b,f)=>'∫<sub>'+a+'</sub><sup>'+b+'</sup> '+f;

/* ================= 25 Maturaball ================= */
const SYS25=['20x+22y=13240','x+y=640'].map(e=>PK.linEq(e,{},['x','y']));
T2.push({nr:25,teil:2,title:'Maturaball',intro:'',items:[
{id:'25a1',label:'a1',type:'input',gk:'AG 2.5*',pm:'[0 / ½ / 1 P.]',
 q:'Für einen Maturaball werden Karten im Vorverkauf und an der Abendkassa angeboten. Im Vorverkauf kostet jede Karte € 20. An der Abendkassa kostet jede Karte um 10 % mehr.<br>Insgesamt wurden 640 Karten um einen Gesamtpreis von € 13.240 verkauft.<br>Es werden folgende Bezeichnungen gewählt:<br>x … Anzahl der im Vorverkauf verkauften Karten<br>y … Anzahl der an der Abendkassa verkauften Karten<br><br><b>1)</b> Erstellen Sie ein Gleichungssystem zur Berechnung von x und y.',
 fields:[IN('<span class="b6">I:</span>','',220,'Gleichung I',{text:1,ph:'mit x und y'}),IN('<span class="b6">II:</span>','',220,'Gleichung II',{text:1,ph:'mit x und y'})],
 grade:a=>{const V=(a.v||[]).map(s=>PK.linEq(String(s||'').replace(/(\d)[.\s](?=\d{3}\b)/g,'$1'),{},['x','y']));if(V.every(v=>!v))return no('Die Gleichungen kann ich nicht lesen. Je ein Gleichheitszeichen, Unbekannte x und y.');const has=e=>V.some(v=>v&&PK.sameEq(v,e)),A=has(SYS25[0]),B=has(SYS25[1]);
   if(A&&B)return ok('Richtig: 20x + 22y = 13 240 und x + y = 640.');if(V.some(v=>v&&PK.sameEq(v,PK.linEq('20x+30y=13240',{},['x','y']))))return no('10 % mehr als 20 € sind 22 €, nicht 30 €.');if(V.some(v=>v&&PK.sameEq(v,PK.linEq('20x+20.1y=13240',{},['x','y']))))return no('10 % von 20 € sind 2 €. Die Abendkarte kostet um so viel mehr.');if(B)return half('Die Anzahl-Gleichung stimmt. Rechnen Sie zuerst den Preis an der Abendkassa aus.');if(A)return half('Die Preis-Gleichung stimmt. Es fehlt die Gleichung für die Anzahl der Karten.');return no('Noch nicht. Eine Gleichung zählt die Karten, eine den Erlös.')},
 hints:['Abendkassa: 20 · 1,1 = 22 €.','I: Erlös, II: Anzahl.'],sol:'I: 20 · x + 22 · y = 13 240 &nbsp; II: x + y = 640',expl:'Zwei Unbekannte, zwei Bedingungen: Die Karten zusammen sind 640, der Erlös zusammen 13 240 €. Gelöst ergeben sich 420 Vorverkaufs- und 220 Abendkarten.',
 walk:()=>[{t:'Händisch',html:'<h3>Zählen und Kassieren</h3>'+HANDBTNS,fig:handStep([['Abendpreis: 20 · 1,1 = 22 €',''],['I: 20x + 22y = 13 240','Erlös'],['II: x + y = 640','Anzahl']])},{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Löse({20x + 22y = 13240, x + y = 640}, {x, y})','{{x = 420, y = 220}}']],['Probe: 8 400 + 4 840 = 13 240.'])}]},
{id:'25b1',label:'b1',type:'input',gk:'WS 3.2*',
 q:'Zur Unterhaltung wird das Spiel Glücksrad angeboten. Die Wahrscheinlichkeit, zu gewinnen, beträgt bei jedem Spiel konstant und unabhängig voneinander 25 %.<br>Katja spielt dieses Spiel 3-mal.<br><br><b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass Katja dabei genau 2-mal gewinnt.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'P')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,0.140625,0.0005))return ok('Richtig: 3 · 0,25² · 0,75 ≈ 0,141.');if(tol(v,0.046875,0.0005))return no('Das ist ein einzelner Pfad. Die Niederlage kann in einer von 3 Runden sein.');if(tol(v,0.15625,0.0005))return no('Das ist „mindestens 2-mal“. Gesucht: genau 2-mal.');return no('Noch nicht. X ~ B(3; 0,25), P(X = 2).')},
 hints:['X ~ B(3; 0,25).','P(X = 2) = '+binom(3,2)+' · 0,25<sup>2</sup> · 0,75.'],sol:'P(X = 2) = 3 · 0,25<sup>2</sup> · 0,75 = 0,140625',expl:'Zwei Gewinne und eine Niete: 0,25 · 0,25 · 0,75 pro Reihenfolge, die Niete kann an 3 Stellen stehen.',
 walk:()=>[{t:'Händisch',html:'<h3>Binomial</h3>'+HANDBTNS,fig:handStep([['ein Pfad: 0,25 · 0,25 · 0,75 = 0,046875',''],['3 Reihenfolgen','GGN, GNG, NGG'],['P = 0,140625','']])},{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Binomial(3, 0.25, 2, false)','0.1406']],['false = genau, nicht kumuliert.'])}]},
{id:'25c1',label:'c1',type:'input',gk:'WS 2.3*',
 q:'Weiters wird das Spiel Entenspiel angeboten.<br>Von insgesamt 50 Badeenten sind 5 an ihrer Unterseite markiert.<br>Bei diesem Spiel wählt eine teilnehmende Person 2 der 50 Badeenten zufällig und ohne Zurücklegen aus. Jede markierte Badeente, die dabei ausgewählt wird, führt zu einem Gewinn.<br>Die Zufallsvariable X gibt dabei an, wie viele der beiden ausgewählten Badeenten markiert sind. Die Wahrscheinlichkeit für ein in diesem Sachzusammenhang mögliches Ereignis wird mit dem nachstehenden Ausdruck berechnet.<div class="formula">P(X = ▢) = '+fr(5,50)+' · '+fr(45,49)+' + '+fr(45,50)+' · '+fr(5,49)+'</div><b>1)</b> Tragen Sie die fehlende Zahl im dafür vorgesehenen Kästchen ein.',
 fields:[IN('Zahl im Kästchen:','',60,'Zahl')],
 grade:a=>{const v=vF((a.v||[])[0]);if(v===1)return ok('Richtig: genau eine markierte Ente, in zwei Reihenfolgen.');if(v===2)return no('Für 2 markierte Enten stünde 5/50 · 4/49 da.');return no('Noch nicht. Jeder Summand enthält genau einmal 5 (markiert) und einmal 45 (unmarkiert).')},
 hints:['5 im Zähler: markiert. 45 im Zähler: nicht markiert.','Jeder Pfad hat eine markierte und eine unmarkierte Ente.'],sol:'1',expl:'Erster Summand: zuerst markiert, dann nicht markiert. Zweiter: umgekehrt. In beiden Fällen ist genau eine Ente markiert.',
 walk:()=>[{t:'Pfade lesen',html:'<h3>Was steht im Zähler?</h3>'+HANDBTNS,fig:handStep([[fr(5,50)+' · '+fr(45,49),'markiert, dann nicht'],[fr(45,50)+' · '+fr(5,49),'nicht, dann markiert'],['X = 1','']])}]},
{id:'25c2',label:'c2',type:'open',gk:'WS 3.2*',rows:3,ph:'z. B. X ist nicht binomialverteilt, weil …',
 q:'Martin behauptet: „Die Zufallsvariable X ist binomialverteilt.“<br><br><b>2)</b> Begründen Sie, warum Martins Behauptung falsch ist.',
 rub:{min:6,need:1,crit:[{t:'ohne Zurücklegen: Wahrscheinlichkeit für eine markierte Ente ändert sich',any:[/ohne\s*zurücklegen|nicht\s*(zurück|zurückgelegt)/i,/(wahrscheinlichkeit|p)[^.]{0,60}(ändert|nicht\s*(konstant|gleich)|verändert|bleibt\s*nicht)/i,/nicht\s*unabhängig|abhängig/i]}],
  flags:[{re:/nur\s*(2|zwei)\s*(enten|ziehungen|versuche)|zu\s*wenig/i,msg:'Die Anzahl der Ziehungen ist kein Grund. Entscheidend: ohne Zurücklegen, p bleibt nicht gleich.'}]},
 hints:['Binomialverteilung braucht in jedem Versuch dieselbe Erfolgswahrscheinlichkeit.','Ändert sich etwas nach der ersten Ziehung?'],sol:'Es wird ohne Zurücklegen gezogen, daher bleibt die Wahrscheinlichkeit, eine markierte Badeente auszuwählen, nicht konstant (5/50, dann 5/49 bzw. 4/49).',expl:'Nach der ersten Ziehung sind nur noch 49 Enten da, und je nach Ergebnis 5 oder 4 markierte. Die Erfolgswahrscheinlichkeit ändert sich, das widerspricht der Binomialverteilung.',
 walk:()=>[{t:'Bedingung prüfen',html:'<h3>Gleiche Chance in jedem Zug?</h3>'+HANDBTNS,fig:handStep([['1. Zug: '+fr(5,50),''],['2. Zug: '+fr(5,49)+' oder '+fr(4,49),'ohne Zurücklegen'],['p nicht konstant ⇒ nicht binomialverteilt','']])}]}
]});

/* ================= 26 Temperaturveränderungen ================= */
const g26=t=>70*Math.exp(-0.045*t)+18;
T2.push({nr:26,teil:2,title:'Temperaturveränderungen',intro:'Der Vorgang des Abkühlens bzw. Erwärmens eines Getränks kann durch Funktionen modelliert werden. Dabei wird der Zeit t in Minuten die Temperatur des Getränks in °C zugeordnet.',items:[
{id:'26a1',label:'a1',type:'input',gk:'FA 5.2*',
 q:'Das Abkühlen von Tee in einer Teekanne kann durch die Funktion g mit g(t) = 70 · e<sup>–0,045 · t</sup> + 18 beschrieben werden.<br>Zum Zeitpunkt t* ist die Temperatur des Tees auf 37 °C abgekühlt.<br><br><b>1)</b> Berechnen Sie t*.',
 fields:[IN('<span class="b6">t* ≈</span>','min',80,'t*')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,28.97,0.1))return ok('Richtig: e^(–0,045t) = 19/70, t* ≈ 29 min.');if(tol(v,13.13,0.1))return no('Die 18 °C Umgebung gehören dazu: 70 · e^(–0,045t) = 37 – 18.');return no('Noch nicht. 70 · e<sup>–0,045t</sup> + 18 = 37 nach t auflösen.')},
 hints:['70 · e<sup>–0,045t</sup> = 19.','t = ln(19/70) : (–0,045).'],sol:'t* = '+fr('ln(19/70)','–0,045')+' ≈ 28,97 min',expl:'Erst die 18 abziehen, dann durch 70 teilen: e<sup>–0,045t</sup> = 19/70. Logarithmieren: t ≈ 28,97 min.',
 walk:()=>[{t:'Grafik',html:'<h3>Bis 37 °C</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:60,y0:0,y1:95});const go=()=>anim(1600,k=>{let s=pl.axes([10,20,30,40,50,60],[20,40,60,80],'t in min','g(t) in °C')+'<path d="'+pl.path(g26,0,Math.max(0.5,60*Math.min(1,k*1.3)))+'" fill="none" stroke="'+CY+'" stroke-width="3"/>'+ln(pl.sx(0),pl.sy(18),pl.sx(60),pl.sy(18),NE,1.2,'5 4');if(k>.6)s+=ln(pl.sx(0),pl.sy(37),pl.sx(28.97),pl.sy(37),AM,2.5,'5 4')+ln(pl.sx(28.97),pl.sy(37),pl.sx(28.97),pl.sy(0),AM,2.5,'5 4')+T(pl.sx(30),pl.sy(45),'t* ≈ 29 min',AM);el.innerHTML=SV('Abkühlung des Tees',s)});go();return go}},
  {t:'Händisch',html:'<h3>Gleichung lösen</h3>'+HANDBTNS,fig:handStep([['70 · e<sup>–0,045t</sup> + 18 = 37',''],['e<sup>–0,045t</sup> = '+fr(19,70),''],['t = '+fr('ln(19/70)','–0,045')+' ≈ 28,97','']])}]},
{id:'26a2',label:'a2',type:'open',gk:'AN 1.3*',rows:3,pm:'[0 / ½ / 1 P.]',ph:'Ergebnis: … ; Bedeutung: …',
 q:'<b>2)</b> Berechnen Sie die mittlere Änderungsrate von g im Intervall [10 min; 12 min]. Interpretieren Sie das Ergebnis unter Angabe der zugehörigen Einheit im gegebenen Sachzusammenhang.',
 rub:{min:6,need:3,crit:[{t:'Ergebnis ≈ –1,92',any:[/-?\s*1[,.]9\d*/]},{t:'Temperatur sinkt durchschnittlich (im Mittel)',any:[/(sinkt|nimmt\s*ab|abnimmt|kühlt|fällt)[^.]{0,40}(durchschnittlich|im\s*(mittel|schnitt))|(durchschnittlich|im\s*(mittel|schnitt))[^.]{0,40}(sinkt|ab|kühlt|fällt)/i]},{t:'Einheit °C/min',any:[/°?\s*c\s*(\/|pro|je)\s*min/i]}],
  flags:[{re:/momentan/i,msg:'Es ist eine mittlere, keine momentane Änderungsrate.'}]},
 hints:['(g(12) – g(10)) : 2.','Negativ heißt: die Temperatur sinkt.'],sol:fr('g(12) – g(10)',2)+' ≈ –1,92. Die Temperatur des Tees sinkt im Intervall [10 min; 12 min] durchschnittlich um rund 1,9 °C/min.',expl:'g(10) ≈ 62,63 °C, g(12) ≈ 58,79 °C. Der Unterschied –3,84 °C in 2 Minuten ergibt –1,92 °C/min. Ein halber Punkt für die Rechnung, ein halber für die Deutung mit Einheit.',
 walk:()=>[{t:'Händisch',html:'<h3>Differenzenquotient</h3>'+HANDBTNS,fig:handStep([['g(10) ≈ 62,63, &nbsp; g(12) ≈ 58,79',''],[fr('58,79 – 62,63',2)+' ≈ –1,92','°C/min'],['im Mittel 1,9 °C pro Minute kühler','']])}]},
{id:'26b1',label:'b1',type:'input',gk:'AN 1.4*',
 q:'Ein bestimmter gekühlter Wein in einem Weinglas hat eine Anfangstemperatur von T<sub>0</sub> = 5 °C. Die Umgebungstemperatur beträgt konstant U = 25 °C.<br>Die Temperatur des Weines wird in regelmäßigen Abständen gemessen. Zum Zeitpunkt t hat sie den Wert T<sub>t</sub>.<br>Pro Minute nimmt die Temperatur des Weines um 8 % der Differenz zwischen der Umgebungstemperatur U und der zum Zeitpunkt t gemessenen Temperatur des Weines T<sub>t</sub> zu. Die Temperatur des Weines steigt dabei auf den Wert T<sub>t + 1</sub>.<br><br><b>1)</b> Ergänzen Sie die nachstehende Differenzengleichung für diesen Erwärmungsvorgang.',
 fields:[IN('<span class="b6">T<sub>t + 1</sub> = T<sub>t</sub> +</span>','&nbsp; mit T<sub>0</sub> = 5',200,'Ergänzung',{text:1,ph:'mit Tt'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/t\s*_?\s*t|t_t/gi,' p ').replace(/\bu\b/gi,'25');const f=Ex(s,['p']);if(!f)return no('Den Ausdruck kann ich nicht lesen. Schreiben Sie Tt für die Temperatur.');const T=[{p:5},{p:12},{p:20}],ch=g=>sameF(f,g,T);
   if(ch(V=>0.08*(25-V.p)))return ok('Richtig: T<sub>t+1</sub> = T<sub>t</sub> + 0,08 · (25 – T<sub>t</sub>).');if(ch(V=>0.08*(V.p-25)))return no('Die Differenz verkehrt herum: Der Wein wird wärmer, also 25 – T<sub>t</sub>.');if(ch(V=>0.08*V.p))return no('8 % der Differenz zur Umgebung, nicht 8 % der Weintemperatur.');return no('Noch nicht. 8 % der Differenz U – T<sub>t</sub>.')},
 hints:['Differenz: 25 – T<sub>t</sub>.','8 % davon: 0,08 · (25 – T<sub>t</sub>).'],sol:'T<sub>t + 1</sub> = T<sub>t</sub> + 0,08 · (25 – T<sub>t</sub>)',expl:'Der Zuwachs pro Minute ist 8 % des Abstands zur Umgebungstemperatur. Je wärmer der Wein schon ist, desto kleiner wird der Zuwachs.',
 walk:()=>[{t:'Händisch',html:'<h3>Zuwachs pro Minute</h3>'+HANDBTNS,fig:handStep([['Abstand: U – T<sub>t</sub> = 25 – T<sub>t</sub>',''],['Zuwachs: 0,08 · (25 – T<sub>t</sub>)',''],['T<sub>t + 1</sub> = T<sub>t</sub> + 0,08 · (25 – T<sub>t</sub>)','']])}]},
{id:'26b2',label:'b2',type:'input',gk:'AN 1.4*',
 q:'<b>2)</b> Berechnen Sie die Temperatur des Weines zum Zeitpunkt t = 3 min.',
 fields:[IN('<span class="b6">T<sub>3</sub> ≈</span>','°C',80,'T3')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,9.43,0.02))return ok('Richtig: 6,6 → 8,07 → 9,43 °C.');if(tol(v,9.8,0.02))return no('Linear gerechnet (3 · 1,6). Der Zuwachs wird jede Minute kleiner.');if(tol(v,8.07,0.02))return no('Das ist T₂. Noch ein Schritt.');return no('Noch nicht. Dreimal die Regel anwenden, beginnend mit T₀ = 5.')},
 hints:['T<sub>1</sub> = 5 + 0,08 · 20 = 6,6.','T<sub>2</sub> = 6,6 + 0,08 · 18,4 = 8,072.'],sol:'T<sub>3</sub> ≈ 9,4 °C',expl:'T₁ = 6,6; T₂ = 8,072; T₃ = 8,072 + 0,08 · 16,928 ≈ 9,43 °C.',
 walk:()=>[{t:'Grafik',html:'<h3>Schritt für Schritt</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:3.6,y0:0,y1:12});const V=[5,6.6,8.072,9.42624];const go=()=>anim(1800,k=>{let s=pl.axes([1,2,3],[2,4,6,8,10],'t in min','T in °C');V.forEach((v,i)=>{if(k>i/4)s+='<rect x="'+(pl.sx(i)-12)+'" y="'+pl.sy(v)+'" width="24" height="'+(pl.sy(0)-pl.sy(v))+'" fill="'+(i===3?AM:CY)+'" opacity="'+(i===3?1:.7)+'"/>'+T(pl.sx(i),pl.sy(v)-8,v.toFixed(2).replace('.',','),i===3?AM:WH,{a:'middle'})});el.innerHTML=SV('Temperaturen T0 bis T3',s)});go();return go}},
  {t:'Händisch',html:'<h3>Dreimal einsetzen</h3>'+HANDBTNS,fig:handStep([['T<sub>1</sub> = 5 + 0,08 · 20 = 6,6',''],['T<sub>2</sub> = 6,6 + 0,08 · 18,4 = 8,072',''],['T<sub>3</sub> = 8,072 + 0,08 · 16,928 ≈ 9,43','']])}]}
]});

/* ================= 27 Satelliten ================= */
function fig27a(){let s='<circle cx="110" cy="110" r="60" fill="#D8DCE4" stroke="'+INK+'" stroke-width="1.6"/><circle cx="110" cy="110" r="96" fill="none" stroke="'+INK+'" stroke-width="1.4" stroke-dasharray="6 4"/><circle cx="110" cy="110" r="3" fill="'+INK+'"/>'+ln(110,110,178,42,INK,1.4)+ln(110,110,62,74,INK,1.4)+'<circle cx="178" cy="42" r="6" fill="'+INK+'"/>'+tx(150,70,'r',{it:1})+tx(80,86,'R',{it:1})+tx(188,38,'Satellit',{fs:11})+tx(110,138,'Erde',{a:'middle',fs:11})+tx(210,190,'Umlaufbahn',{fs:11,a:'end'});return box(260,220,s,'Satellit auf einer kreisförmigen Bahn um die Erde')}
function fig27b(sol){const C=[80,140],R=50,a=81.32*Math.PI/180,Sx=C[0]+R/Math.cos(a)*0.62,F=[C[0]+R*Math.cos(-a)*1,C[1]-R*Math.sin(a)];const S=[420,140];let s='<circle cx="'+C[0]+'" cy="'+C[1]+'" r="'+R+'" fill="#D8DCE4" stroke="'+INK+'" stroke-width="1.6"/>'+ln(C[0],C[1],S[0],S[1],INK,1.4)+ln(C[0],C[1],F[0],F[1],INK,1.4)+ln(F[0],F[1],S[0],S[1],INK,1.4)+'<circle cx="'+F[0]+'" cy="'+F[1]+'" r="3.5" fill="'+INK+'"/><circle cx="'+S[0]+'" cy="'+S[1]+'" r="5" fill="'+INK+'"/>';
 s+='<path d="M'+(C[0]+16)+' '+C[1]+' A 16 16 0 0 0 '+(C[0]+16*Math.cos(a))+' '+(C[1]-16*Math.sin(a))+'" fill="none" stroke="'+INK+'"/>'+tx(C[0]+18,C[1]-14,'81,32°',{fs:10})+tx(C[0]-6,C[1]-24,'R',{it:1,a:'end'})+tx(250,154,'r',{it:1})+tx(F[0]-4,F[1]-10,'Forschungsstation',{fs:10,a:'middle'})+tx(S[0],S[1]-10,'Satellit',{fs:10,a:'end'})+tx(C[0],C[1]+30,'Erde',{fs:10,a:'middle'});
 const u=[(S[0]-F[0]),(S[1]-F[1])],L=Math.hypot(...u),e=[u[0]/L,u[1]/L],n=[C[0]-F[0],C[1]-F[1]],nl=Math.hypot(...n),m=[n[0]/nl,n[1]/nl];s+='<path d="M'+(F[0]+e[0]*10)+' '+(F[1]+e[1]*10)+' l'+(m[0]*10)+' '+(m[1]*10)+' l'+(-e[0]*10)+' '+(-e[1]*10)+'" fill="none" stroke="'+INK+'"/>';
 if(sol)s+=tx(250,108,'√(r² – R²)',{c:OKC,fs:11});return box(440,200,s,'Forschungsstation, Erdmittelpunkt und Satellit bilden ein rechtwinkeliges Dreieck')}
T2.push({nr:27,teil:2,title:'Satelliten und ihre Umlaufbahnen',intro:'Ein Satellit bewegt sich auf einer annähernd kreisförmigen Umlaufbahn mit dem Radius r um die Erde. Die Erde wird als kugelförmig mit dem Radius R angenommen. Dieses Modell ist in der nachstehenden Abbildung dargestellt.'+fig27a(),items:[
{id:'27a1',label:'a1',type:'input',gk:'AG 2.1*',
 q:'Ein bestimmter Satellit bewegt sich mit der Geschwindigkeit v = 7 500 m/s auf seiner Umlaufbahn. Der Zusammenhang zwischen seiner Geschwindigkeit und dem Radius seiner Umlaufbahn wird durch die nachstehende Gleichung angegeben.<div class="formula">v = √('+fr('G · M','r')+')</div>v … Geschwindigkeit des Satelliten in m/s<br>G = 6,67 · 10<sup>–11</sup> … allgemeine Gravitationskonstante in m<sup>3</sup>/(kg · s<sup>2</sup>)<br>M = 5,97 · 10<sup>24</sup> … Masse der Erde in kg<br>r … Radius der Umlaufbahn des Satelliten in m<br><br><b>1)</b> Berechnen Sie den Radius r der Umlaufbahn dieses Satelliten.',
 fields:[IN('<span class="b6">r ≈</span>','m',140,'r',{text:1})],
 grade:a=>{const v=vF(String((a.v||[])[0]||'').replace(/·|×/g,'*'));if(tol(v,7079093,200))return ok('Richtig: r = G · M : v² ≈ 7 079 093 m.');if(tol(v,53093200,5000))return no('v nicht quadriert: r = G · M : v².');return no('Noch nicht. Quadrieren: v² = G · M : r, also r = G · M : v².')},
 hints:['Quadrieren: v<sup>2</sup> = '+fr('G · M','r')+'.','r = '+fr('G · M','v<sup>2</sup>')+'.'],sol:'r = '+fr('6,67 · 10<sup>–11</sup> · 5,97 · 10<sup>24</sup>','7 500<sup>2</sup>')+' ≈ 7 079 093 m',expl:'Die Wurzel verschwindet durch Quadrieren. r ≈ 7,08 · 10⁶ m, also rund 700 km über der Erdoberfläche.',
 walk:()=>[{t:'Händisch',html:'<h3>Wurzel loswerden</h3>'+HANDBTNS,fig:handStep([['7 500<sup>2</sup> = '+fr('G · M','r'),'quadrieren'],['r = '+fr('6,67 · 10<sup>–11</sup> · 5,97 · 10<sup>24</sup>','56 250 000'),''],['r ≈ 7 079 093 m','']])}]},
{id:'27a2',label:'a2',type:'input',gk:'AG 2.1*',
 q:'<b>2)</b> Berechnen Sie die Zeit (in s), die dieser Satellit für einen Umlauf um die Erde benötigt.',
 fields:[IN('<span class="b6">t ≈</span>','s',110,'t')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,5930.5,3))return ok('Richtig: 2rπ : 7 500 ≈ 5 930,5 s.');if(tol(v,2965.3,3))return no('rπ ist nur der halbe Umfang. Ein Umlauf: 2rπ.');return no('Noch nicht. Weg = Kreisumfang 2 · r · π, Zeit = Weg : Geschwindigkeit.')},
 hints:['Ein Umlauf ist der Kreisumfang 2 · r · π.','t = Umfang : 7 500.'],sol:'t = '+fr('2 · r · π','7 500')+' ≈ 5 930,5 s',expl:'Umfang 2 · 7 079 093 · π ≈ 44,48 Millionen Meter. Bei 7 500 m/s dauert eine Runde rund 5 930 s, das sind knapp 99 Minuten.',
 walk:()=>[{t:'Händisch',html:'<h3>Umfang durch Tempo</h3>'+HANDBTNS,fig:handStep([['U = 2 · r · π ≈ 44 479 000 m',''],['t = '+fr('U','7 500')+' ≈ 5 930,5 s','rund 99 min']])}]},
{id:'27b1',label:'b1',type:'input',gk:'AG 4.1*',
 q:'Die Satellitenschüssel einer Forschungsstation wird auf einen bestimmten Satelliten ausgerichtet.<br>In der nachstehenden nicht maßstabgetreuen Abbildung ist diese Situation dargestellt.'+fig27b()+'Der Erdradius R wird mit R = 6,37 · 10<sup>6</sup> m angenommen.<br><br><b>1)</b> Berechnen Sie den Radius r der Umlaufbahn dieses Satelliten.',
 fields:[IN('<span class="b6">r ≈</span>','m',140,'r',{text:1})],
 grade:a=>{const v=vF(String((a.v||[])[0]||'').replace(/·|×/g,'*'));if(tol(v,42208977,3000))return ok('Richtig: r = R : cos(81,32°) ≈ 42 209 000 m.');if(tol(v,6443803,3000))return no('R : sin statt R : cos. Der Winkel liegt beim Erdmittelpunkt, R ist die Ankathete.');if(tol(v,960000,2000))return no('R · cos statt R : cos. r ist die Hypotenuse, also länger als R.');return no('Noch nicht. Rechter Winkel bei der Station: cos(81,32°) = R : r.')},
 hints:['Bei der Forschungsstation ist ein rechter Winkel.','cos(81,32°) = '+fr('R','r')+'.'],sol:'r = '+fr('6,37 · 10<sup>6</sup>','cos(81,32°)')+' ≈ 42 208 977 m',expl:'Erdmittelpunkt, Station und Satellit bilden ein rechtwinkeliges Dreieck mit dem rechten Winkel bei der Station. R liegt am Winkel 81,32°, r ist die Hypotenuse. Ergebnis rund 42 200 km, das ist die Bahn geostationärer Satelliten.',
 walk:()=>[{t:'Händisch',html:'<h3>Kosinus</h3>'+HANDBTNS,fig:handStep([['cos(81,32°) = '+fr('R','r'),'R Ankathete, r Hypotenuse'],['r = '+fr('6,37 · 10<sup>6</sup>','cos(81,32°)'),''],['r ≈ 42 208 977 m','']])}]},
{id:'27b2',label:'b2',type:'input',gk:'AG 4.1*',
 q:'Die Geschwindigkeit von Funksignalen wird mit 3 · 10<sup>8</sup> m/s angenommen.<br><br><b>2)</b> Berechnen Sie die Zeit (in s), die ein Funksignal für seinen Weg von der Forschungsstation zu diesem Satelliten benötigt. Geben Sie das Ergebnis mit 3 Nachkommastellen an.',
 fields:[IN('<span class="b6">t ≈</span>','s',90,'t')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,0.139,0.0006))return ok('Richtig: √(r² – R²) : 3 · 10⁸ ≈ 0,139 s.');if(tol(v,0.1407,0.0006))return no('Das ist r : c. Gesucht ist der Weg von der Station, also die Kathete √(r² – R²).');if(tol(v,0.1195,0.0006))return no('Die Station liegt auf der Erdoberfläche: Abstand √(r² – R²), nicht r – R.');return no('Noch nicht. Abstand Station – Satellit mit Pythagoras, dann durch 3 · 10⁸.')},
 hints:['Abstand Station – Satellit: √(r<sup>2</sup> – R<sup>2</sup>).','Zeit = Weg : Geschwindigkeit.'],sol:'√(r<sup>2</sup> – R<sup>2</sup>) ≈ 41 725 542 m, t ≈ 0,139 s',solFig(d){d.innerHTML=fig27b(true)},expl:'Die gesuchte Strecke ist die zweite Kathete. Mit Pythagoras rund 41,7 Millionen Meter. Bei Lichtgeschwindigkeit dauert das 0,139 s.',
 walk:()=>[{t:'Händisch',html:'<h3>Pythagoras, dann Zeit</h3>'+HANDBTNS,fig:handStep([['d = √(r<sup>2</sup> – R<sup>2</sup>) ≈ 41 725 542 m',''],['t = '+fr('d','3 · 10<sup>8</sup>')+' ≈ 0,139 s','']])}]}
]});

/* ================= 28 Speichermedien ================= */
const DVD=[[2002,20.1],[2003,16.4],[2004,14.7],[2005,13.4],[2006,12.9],[2007,12.7],[2008,12.2],[2009,11.7],[2010,11.5],[2011,11.1]];
function fig28(){const X=i=>50+i*36,Y=v=>200-v*7;let s='';[5,10,15,20,25].forEach(v=>s+=ln(40,Y(v),410,Y(v),GRID,1)+tx(36,Y(v)+3,v,{a:'end',fs:9}));s+=ln(40,Y(0),410,Y(0),INK,1.2)+tx(36,Y(0)+3,'0',{a:'end',fs:9});
 DVD.forEach(([j,p],i)=>s+='<rect x="'+(X(i)-12)+'" y="'+Y(p)+'" width="24" height="'+(Y(0)-Y(p))+'" fill="'+INK+'"/>'+tx(X(i),Y(p)-5,String(p).replace('.',','),{a:'middle',fs:9})+tx(X(i),Y(0)+13,j,{a:'middle',fs:9}));s+=tx(230,232,'Jahr',{a:'middle',fs:10})+'<text x="12" y="110" font-size="9.5" transform="rotate(-90 12 110)" text-anchor="middle" fill="'+INK+'">Preis einer Film-DVD in Euro</text>';
 return box(420,240,s,'Durchschnittlicher Preis einer Film-DVD 2002 bis 2011')}
T2.push({nr:28,teil:2,title:'Speichermedien',intro:'In den letzten Jahrzehnten wurden verschiedene Speichermedien, wie zum Beispiel Speicherkarten, USB-Sticks oder DVDs, für die Sicherung von Daten verwendet.',items:[
{id:'28a1',label:'a1',type:'input',gk:'FA 1.7*',
 q:'Die Speicherkapazität eines Speichermediums kann unter anderem in Kilobyte, Megabyte bzw. Gigabyte angegeben werden. Die Vorsilben Kilo-, Mega-, Giga- werden dabei wie folgt verwendet:<br>1 Megabyte = 1 024 Kilobyte<br>1 Gigabyte = 1 024 Megabyte<br>Eine bestimmte Speicherkarte mit einer Speicherkapazität von 16 Gigabyte wird zum Speichern von Fotos verwendet. Modellhaft wird angenommen, dass alle gespeicherten Fotos den gleichen Bedarf an Speicherplatz haben.<br>Die Funktion N: ℝ<sup>+</sup> → ℝ<sup>+</sup> ordnet dem Bedarf an Speicherplatz F für ein Foto die größtmögliche Anzahl N(F) der auf dieser Speicherkarte speicherbaren Fotos zu (F in Kilobyte).<br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von N auf.',
 fields:[IN('<span class="b6">N(F) =</span>','',220,'Term für N(F)',{text:1,ph:'mit F'})],
 grade:a=>{const f=Ex(String((a.v||[])[0]||'').replace(/(\d)\s(?=\d{3})/g,'$1'),['f']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie F.');const T=[{f:1000},{f:3000},{f:4096}],ch=g=>sameF(f,g,T);if(ch(V=>16777216/V.f))return ok('Richtig: N(F) = 16 · 1 024 · 1 024 : F = 16 777 216 : F.');if(ch(V=>16000000/V.f))return no('Hier wird mit 1 000 statt 1 024 gerechnet.');if(ch(V=>16384/V.f))return no('Das sind Megabyte. F ist in Kilobyte: noch einmal mal 1 024.');return no('Noch nicht. Kapazität in Kilobyte durch den Platz pro Foto.')},
 hints:['16 GB = 16 · 1 024 · 1 024 KB.','Anzahl = Kapazität : Platz pro Foto.'],sol:'N(F) = '+fr('16 · 1 024 · 1 024','F')+' = '+fr('16 777 216','F'),expl:'In Kilobyte hat die Karte 16 · 1 024 · 1 024 = 16 777 216 KB. Durch den Bedarf pro Foto geteilt ergibt das die Anzahl. Laut Korrekturheft darf man zusätzlich auf eine ganze Zahl abrunden.',
 walk:()=>[{t:'Händisch',html:'<h3>Umrechnen, dann teilen</h3>'+HANDBTNS,fig:handStep([['16 GB = 16 · 1 024 MB = 16 · 1 024 · 1 024 KB',''],['= 16 777 216 KB',''],['N(F) = '+fr('16 777 216','F'),'']])}]},
{id:'28b1',label:'b1',type:'input',gk:'WS 2.3*',
 q:'Michael hat 4 USB-Sticks mit den Bezeichnungen A, B, C und D.<br>• Auf USB-Stick A speichert er alle seine Fotos ab.<br>• Auf den 3 anderen USB-Sticks, B, C und D, speichert er zur Sicherung jeweils genau ein Drittel seiner Fotos so ab, dass jedes Foto zusätzlich auf genau 1 dieser 3 USB-Sticks gespeichert ist.<br>Für jeden der 4 USB-Sticks ist (jeweils unabhängig voneinander) die Wahrscheinlichkeit 75 %, dass er 5 Jahre lang funktionstüchtig bleibt.<br>Es wird vereinfacht angenommen, dass ein USB-Stick entweder vollständig funktionstüchtig ist oder gar nicht funktioniert.<br><br><b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass nach 5 Jahren noch jedes von Michaels Fotos auf mindestens 1 USB-Stick verfügbar ist.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'P')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,0.8555,0.001))return ok('Richtig: 0,75 + 0,25 · 0,75³ ≈ 0,855.');if(tol(v,0.75,0.001))return no('Auch wenn A ausfällt, können alle Fotos noch da sein, wenn B, C und D funktionieren.');if(tol(v,0.9961,0.001))return no('Das wäre „mindestens ein Stick funktioniert“. Bei Ausfall von A braucht man alle drei Sicherungssticks.');return no('Noch nicht. Entweder A funktioniert, oder A ist kaputt und B, C, D funktionieren alle.')},
 hints:['Fall 1: A funktioniert (0,75).','Fall 2: A fällt aus (0,25), dann müssen B, C und D alle funktionieren (0,75³).'],sol:'P = 0,75 + 0,25 · 0,75<sup>3</sup> ≈ 0,855',expl:'Funktioniert A, sind alle Fotos da. Ist A kaputt, braucht man jeden der drei Sicherungssticks, weil jedes Foto nur auf einem von ihnen liegt.',
 walk:()=>[{t:'Fallunterscheidung',html:'<h3>Zwei Wege zum Erfolg</h3>'+HANDBTNS,fig:handStep([['A funktioniert: 0,75',''],['A kaputt, B, C, D funktionieren: 0,25 · 0,75<sup>3</sup> ≈ 0,105',''],['P ≈ 0,855','']])}]},
{id:'28b2',label:'b2',type:'input',gk:'WS 3.2*',
 q:'Michael stellt nach 5 Jahren fest, dass USB-Stick A nicht mehr funktionstüchtig ist.<br><br><b>2)</b> Berechnen Sie die Wahrscheinlichkeit, dass zumindest 2 der 3 USB-Sticks B, C und D funktionstüchtig sind.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'P')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,0.84375,0.001))return ok('Richtig: 0,75³ + 3 · 0,25 · 0,75² ≈ 0,844.');if(tol(v,0.421875,0.001))return no('Das ist genau 2. Zumindest 2 schließt alle 3 ein.');if(tol(v,0.140625,0.001))return no('Faktor 3 und den Fall „alle drei“ nicht vergessen.');return no('Noch nicht. Binomial mit n = 3, p = 0,75: P(Y ≥ 2).')},
 hints:['Y ~ B(3; 0,75).','P(Y ≥ 2) = P(Y = 2) + P(Y = 3).'],sol:'P = 0,75<sup>3</sup> + 3 · 0,25 · 0,75<sup>2</sup> ≈ 0,844',expl:'Alle drei funktionieren: 0,4219. Genau zwei: 3 · 0,25 · 0,5625 = 0,4219. Zusammen 0,84375.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['1 - Binomial(3, 0.75, 1, true)','0.8438']],['P(Y ≥ 2) = 1 – P(Y ≤ 1).'])}]},
{id:'28c1',label:'c1',type:'input',gk:'FA 5.2*',pm:'[0 / ½ / 1 P.]',
 q:'Ein beliebtes Speichermedium für Filme ist die DVD.<br>Seit Anfang des 21. Jahrhunderts hat der durchschnittliche Preis für Film-DVDs abgenommen, wie das nachstehende Diagramm zeigt.'+fig28()+'Der durchschnittliche Preis für eine Film-DVD wird durch die Funktion P in Abhängigkeit von der Zeit t modelliert.<div class="formula">P(t) = a · b<sup>t</sup> + 11 mit a, b ∈ ℝ<sup>+</sup></div>t … Zeit in Jahren mit t = 0 für das Jahr 2002<br>P(t) … durchschnittlicher Preis für eine Film-DVD zur Zeit t in Euro<br><br><b>1)</b> Ermitteln Sie a und b so, dass P für die Jahre 2002 und 2011 den durchschnittlichen Preis für eine Film-DVD im jeweiligen Jahr laut obigem Diagramm ergibt.',
 fields:[IN('<span class="b6">a =</span>','',80,'a'),IN('<span class="b6">b ≈</span>','',90,'b')],
 grade:a=>{const x=vF((a.v||[])[0]),y=vF((a.v||[])[1]),A=tol(x,9.1,0.001),B=tol(y,0.6058,0.0006);if(A&&B)return ok('Richtig: a = 9,1, b = (0,1 : 9,1)^(1/9) ≈ 0,606.');if(A)return half('a stimmt. b aus 9,1 · b⁹ + 11 = 11,1, also b⁹ = 0,1 : 9,1.');if(B)return half('b stimmt. a = P(0) – 11 = 20,1 – 11.');if(tol(x,20.1,0.001))return no('Die + 11 gehört dazu: a + 11 = 20,1.');return no('Noch nicht. P(0) = 20,1 und P(9) = 11,1.')},
 hints:['P(0) = a + 11 = 20,1.','P(9) = 9,1 · b<sup>9</sup> + 11 = 11,1.'],sol:'a = 9,1, &nbsp; b = ('+fr('0,1','9,1')+')<sup>1/9</sup> ≈ 0,6058',expl:'Bei t = 0 ist b⁰ = 1: a = 20,1 – 11 = 9,1. 2011 ist t = 9: 9,1 · b⁹ = 0,1, also b ≈ 0,606.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Jahre einsetzen</h3>'+HANDBTNS,fig:handStep([['P(0) = a + 11 = 20,1 ⇒ a = 9,1','2002'],['P(9) = 9,1 · b<sup>9</sup> + 11 = 11,1','2011'],['b = ('+fr('0,1','9,1')+')<sup>1/9</sup> ≈ 0,6058','']])}]}
]});

window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2021-09']={id:'2021-09',date:'17.09.2021',kind:'Nebentermin',tasks:[].concat(window.T1_2021_09.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 17.09.2021 (OpenMath). Aufbau wie q3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const K7=x=>6000+30*x,E7=x=>60*x,p8=x=>3000-250*x,s12=t=>100*Math.pow(0.5,t/30),T13=t=>20+56*Math.exp(-0.4*t),f16=x=>-x*x*x+3*x*x-1;
const E={
A1:{steps:[{t:'Beispiel',m:'5 – 3 = 2 ∈ ℕ, &nbsp; 3 – 5 = –2 ∉ ℕ'},{t:'Bedingung',m:'n &gt; m',x:'Die Differenz darf nicht negativ werden.'}]},
A2:{viz:h=>B(h,{W:300,H:200,x0:-1,x1:7,y0:-3,y1:12,label:'x² – 6x + c',init:V=>{V.axes([1,2,3,4,5,6],[5,10],'x','');V.path(x=>x*x-6*x+5,-0.4,6.4,{an:'',c:GR})}}),steps:[
 {t:'Scheitel',m:'x = 3, &nbsp; f(3) = c – 9',x:'Die Parabel ist nach oben offen. Keine Nullstelle, wenn der Scheitel über der x-Achse liegt.',a:V=>V.pt(3,-4,{c:GR})},
 {t:'Bedingung',m:'c – 9 &gt; 0 ⇒ c &gt; 9',a:V=>{V.path(x=>x*x-6*x+11,-0.2,6.2,{c:PEN});V.pt(3,2,{c:HI,lab:'c = 11'})}}]},
A3:{steps:[{t:'Differenz',m:'K<sub>2</sub> – K<sub>1</sub>',x:'Für jedes Kind: Zuwachs in n Monaten (cm).'},{t:'Durch n',m:fr(1,'n')+' · (K<sub>2</sub> – K<sub>1</sub>)',x:'Mittlerer Zuwachs pro Monat, für jedes Kind einzeln.'}]},
A4:{steps:[{t:'Koordinaten',m:'G = (0 | 1 | 1), &nbsp; A = (1 | 0 | 0)',x:'D ist der Ursprung, Kantenlänge 1.'},{t:'Vektor',m:vec('GA')+' = A – G = (1 | –1 | –1)'}]},
A5:{viz:h=>B(h,{W:300,H:280,x0:-1,x1:7,y0:-1,y1:6,label:'c = 2a + b',init:V=>{V.axes([1,2,3,4,5,6],[1,2,3,4,5],'x','y');V.arrow(1,2,6,4,{an:'',c:INK,w:2.5})}}),steps:[
 {t:'2 · a',m:'2 · (2 | –1) = (4 | –2)',a:V=>V.arrow(1,2,5,0,{c:PEN,w:3})},
 {t:'Rest bis c',m:vec('b')+' = (5 | 2) – (4 | –2) = (1 | 4)',a:V=>V.arrow(5,0,6,4,{c:HI,w:3})}]},
A6:{steps:[{t:'Rechter Winkel bei γ',m:'α + β = 90°',x:'Beide anderen Winkel sind spitz.'},{t:'Komplementwinkel',m:'sin(β) = cos(α) = '+fr(3,5)}]},
A7:{viz:h=>B(h,{W:320,H:220,x0:0,x1:500,y0:0,y1:36000,l:44,label:'K und E',init:V=>{V.axes([100,200,300,400],[10000,20000,30000],'x','');V.path(K7,0,480,{an:'',c:GR});V.path(E7,0,480,{an:'',c:GR})}}),steps:[
 {t:'Preis',m:'12 000 : 200 = 60 €',a:V=>V.pt(200,12000,{c:PEN})},
 {t:'Gewinn bei 400',m:'24 000 – 18 000 = 6 000 €',a:V=>{V.line(400,K7(400),400,E7(400),{c:HI,w:4});V.pt(400,E7(400),{c:HI})}}]},
A8:{viz:h=>B(h,{W:300,H:200,x0:0,x1:13,y0:0,y1:3300,l:40,label:'p(x)',init:V=>{V.axes([2,4,6,8,10,12],[1000,2000,3000],'x','');V.path(p8,0,12,{an:'',c:GR})}}),steps:[
 {t:'Gerade ablesen',m:'p(x) = 3 000 – 250 · x',a:V=>{V.pt(0,3000,{c:PEN});V.pt(12,0,{c:PEN})}},
 {t:'Mal Menge',m:'E(x) = (3 000 – 250x) · x',a:V=>V.path(x=>p8(x)*x/3,0,12,{c:HI})}]},
A9:{steps:[{t:'Steigung',m:'k = '+fr('0,1','25')+' = 0,004'},{t:'Punkt einsetzen',m:'300 = 0,004 · (–14) + d ⇒ d = 300,056'}]},
A10:{viz:h=>B(h,{W:280,H:220,x0:-4.5,x1:4.5,y0:-4,y1:4,label:'f₁ und f₂',init:V=>V.axes([-4,-2,2,4],[-3,3],'x','')}),steps:[
 {t:'Öffnung',m:'a &lt; 0 &lt; c',a:V=>{V.path(x=>-x*x/16+3,-4,4,{c:PEN});V.path(x=>x*x/16-3,-4,4,{c:PEN})}},
 {t:'Achsenabschnitt',m:'b = 3 &gt; d = –3',a:V=>{V.pt(0,3,{c:HI});V.pt(0,-3,{c:HI})}}]},
A11:{viz:h=>B(h,{W:300,H:200,x0:0,x1:30,y0:0,y1:760,l:36,label:'700 · 0,92^t',init:V=>{V.axes([10,20,30],[200,400,600],'t','');V.path(t=>700*Math.pow(0.92,t),0,30,{an:''})}}),steps:[
 {t:'Gleichung',m:'700 · 0,92<sup>t</sup> = 100',a:V=>V.line(0,100,30,100,{c:GR})},
 {t:'Logarithmieren',m:'t = '+fr('ln(1/7)','ln(0,92)')+' ≈ 23,3 h',a:V=>{V.pt(23.34,100,{c:HI});V.line(23.34,100,23.34,0,{c:HI})}}]},
A12:{viz:h=>B(h,{W:300,H:200,x0:0,x1:120,y0:0,y1:105,l:34,label:'Strahlungsintensität',init:V=>{V.axes([30,60,90],[25,50,100],'t','');V.path(s12,0,120,{an:''})}}),steps:[
 {t:'Halbe Intensität',m:'50 %',a:V=>V.line(0,50,30,50,{c:PEN,w:2})},
 {t:'Ablesen',m:'T = 30 Jahre',x:'Probe: Nach 60 Jahren 25 %.',a:V=>{V.pt(30,50,{c:HI});V.pt(60,25,{c:HI})}}]},
A13:{viz:h=>B(h,{W:300,H:200,x0:0,x1:5.5,y0:0,y1:80,label:'T(t)',init:V=>{V.axes([1,2,3,4,5],[20,40,60],'t','');V.path(T13,0,5.5,{an:''})}}),steps:[
 {t:'Tangente bei 1',m:'T′(1) = –15 °C/h',a:V=>V.line(0,T13(1)+15,3,T13(1)-30,{c:PEN,w:2})},
 {t:'Sekante 1 bis 3',m:fr('T(3) – T(1)',2)+' ≈ –10,0 &gt; –15',x:'Der Graph wird flacher, die Sekante ist weniger steil.',a:V=>V.line(1,T13(1),3,T13(3),{c:HI,w:3})}]},
A14:{steps:[{t:'Erster Schritt',m:'x<sub>1</sub> = 1,2 · x<sub>0</sub> – 2'},{t:'Zweiter Schritt',m:'x<sub>2</sub> = 1,2 · (1,2x<sub>0</sub> – 2) – 2 = 1,44 · x<sub>0</sub> – 4,4'}]},
A15:{steps:[{t:'Ableitung',x:'Zu f gibt es genau eine Ableitungsfunktion.'},{t:'Stammfunktion',m:'F′ = f',x:'F ist nur bis auf eine Konstante bestimmt. F′(a) = f(a) gilt immer.'}]},
A16:{viz:h=>B(h,{W:300,H:220,x0:-1,x1:3,y0:-1.5,y1:3.5,label:'f mit T, W, H',init:V=>{V.axes([1,2],[1,2,3],'x','');V.path(f16,-0.8,3,{an:''})}}),steps:[
 {t:'Tiefpunkt bei 0',m:'f′(0) = 0, &nbsp; f″(0) &gt; 0',a:V=>V.pt(0,-1,{c:PEN,lab:'T'})},
 {t:'Wendepunkt bei 1',m:'f′(1) = 3 &gt; 0',x:'Bei 2 ist der Hochpunkt: f′(2) = 0, f″(2) &lt; 0.',a:V=>{V.pt(1,1,{c:HI,lab:'W'});V.line(0.3,-1.1,1.7,3.1,{c:HI,w:2})}}]},
A17:{steps:[{t:'Integral',m:'∫<sub>0</sub><sup>10</sup> b(s) ds',x:'Gesamtverbrauch in Litern auf 10 km.'},{t:'Durch 10',m:'V in L/km',x:'Durchschnittlicher Verbrauch pro Kilometer.'}]},
A18:{steps:[{t:'Vorzeichen',x:'Von 0 bis 4 liegt der Graph über der Achse, von 4 bis etwa 5,6 darunter.'},{t:'Vergleich',m:'∫<sub>0</sub><sup>5</sup> = ∫<sub>0</sub><sup>4</sup> + (negativ)',x:'Und ∫<sub>3</sub><sup>4</sup> &gt; 0 &gt; ∫<sub>4</sub><sup>5</sup>.'}]},
A19:{steps:[{t:'Minimum',m:'0a = 5 ⇒ a = 5'},{t:'Median',m:fr('28 + 3b',2)+' = 30 ⇒ b = 2',x:'Bei 30 Werten: Mittel aus 15. und 16. Wert.'}]},
A20:{steps:[{t:'Mittel',m:'86 – 20 = 66',x:'Lagemaße wandern mit.'},{t:'Spannweite',m:'(103 – 20) – (29 – 20) = 74',x:'Streumaße bleiben gleich.'}]},
A21:{steps:[{t:'Gegenereignis',m:'(1 – p)<sup>2</sup> = 0,64'},{t:'Wurzel',m:'1 – p = 0,8 ⇒ p = 0,2'}]},
A22:{steps:[{t:'Ohne Reihenfolge',m:PK.binom('1 000',2)},{t:'Ausrechnen',m:fr('1 000 · 999',2)+' = 499 500'}]},
A23:{viz:h=>B(h,{W:300,H:190,x0:1850,x1:2150,y0:0,y1:1.1,l:20,label:'Dichte',init:V=>{V.axes([2000,2060],[],'x','');V.path(x=>Math.exp(-0.5*Math.pow((x-2000)/50,2)),1850,2150,{an:''})}}),steps:[
 {t:'Rechte Hälfte',m:'P(X ≥ 2 000) = 0,5',a:V=>V.area(x=>Math.exp(-0.5*Math.pow((x-2000)/50,2)),2000,2150,{fill:'rgba(31,79,191,.25)'})},
 {t:'Abziehen',m:'0,5 – 0,46 = 0,04',a:V=>V.area(x=>Math.exp(-0.5*Math.pow((x-2000)/50,2)),2060,2150,{fill:'rgba(180,83,42,.55)'})}]},
A24:{steps:[{t:'p',m:'p = '+fr(80,400)+' = 0,2'},{t:'σ',m:'σ = √(400 · 0,2 · 0,8) = √64 = 8'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2021-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
