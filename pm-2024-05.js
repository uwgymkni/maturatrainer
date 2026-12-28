/* Maturatrainer · Probematura Haupttermin 7. Mai 2024, Teil 1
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

/* 1 */
T1.push({nr:1,title:'Vergleich zweier Mengen',items:[{id:'A1',type:'mc',gk:'AG 1.1*',
 q:'Die Menge A = {x ∈ ℕ | 1 &lt; x &lt; 8} ist eine Teilmenge der natürlichen Zahlen und die Menge B = {x ∈ ℚ | 1 &lt; x &lt; 8} ist eine Teilmenge der rationalen Zahlen.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Beide Mengen A und B enthalten rationale Zahlen.','Die Menge B ist eine Teilmenge der Menge A.','Die zwei Mengen A und B enthalten gleich viele Zahlen.','Die Menge A enthält genau 6 Zahlen, die auch in der Menge B enthalten sind.','Beide Mengen A und B enthalten Zahlen, die größer als 7 sind.'],right:[0,3],
 hints:['Schreiben Sie A aufzählend an.','Natürliche Zahlen sind auch rational.'],sol:'Beide enthalten rationale Zahlen; A hat genau 6 Zahlen, die auch in B liegen.',
 expl:'A = {2, 3, 4, 5, 6, 7}. Jede dieser Zahlen ist rational und liegt zwischen 1 und 8, also auch in B. B enthält unendlich viele Zahlen, etwa 1,5, die nicht in A liegen. Größer als 7 ist nur in B etwas (z. B. 7,5).'}]});

/* 2 */
T1.push({nr:2,title:'Äpfel und Marillen',items:[{id:'A2',type:'mc',gk:'AG 2.1*',
 q:'Ein bestimmter Obsthändler verkauft Äpfel und Marillen.<br>Der Preis für 1 kg Äpfel beträgt a Euro, der Preis für 1 kg Marillen beträgt m Euro (a, m ∈ ℝ<sup>+</sup>).<br>Es gilt:<ul><li>1 kg Marillen kostet um 80 % mehr als 1 kg Äpfel.</li><li>1 kg Marillen kostet um 1,40 Euro mehr als 1 kg Äpfel.</li></ul><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Gleichungen an.',
 opts:['a · 0,8 = m','a + 1,8 = m','a = m – 1,4','a = '+fr('m','1,4'),fr('m','a')+' = 1,8'],right:[2,4],
 hints:['„um 80 % mehr“ heißt mal 1,8.','„um 1,40 Euro mehr“ heißt plus 1,4.'],sol:'a = m – 1,4 und '+fr('m','a')+' = 1,8',
 expl:'80 % mehr: m = 1,8 · a, also m : a = 1,8. 1,40 € mehr: m = a + 1,4, also a = m – 1,4. In „a + 1,8“ und „m : 1,4“ sind Faktor und Summand vertauscht.'}]});

/* 3 */
T1.push({nr:3,title:'Gleichungssystem',items:[{id:'A3',type:'input',gk:'AG 2.5*',
 q:'Gegeben ist ein Gleichungssystem in x und y mit a, c ∈ ℝ.<div class="formula">I: 2 · x – y = 3<br>II: a · x + 2 · y = c</div>Dieses Gleichungssystem hat keine Lösung.<br><br><b>Aufgabenstellung:</b><br>Geben Sie jeweils einen Wert von a und c an.',
 fields:[IN('<span class="b6">a =</span>','',80,'a'),IN('<span class="b6">c =</span>','',80,'c')],
 grade:a=>{const x=num((a.v||[])[0]),y=num((a.v||[])[1]);if(isNaN(x)||isNaN(y))return no('Bitte beide Werte eintragen.');if(x===-4&&y!==-6)return ok('Richtig: a = –4 und c ≠ –6.');if(x===-4)return no('Mit c = –6 ist II genau –2 · I. Dann gibt es unendlich viele Lösungen.');if(x===4)return no('Die Geraden müssen parallel sein: II muss ein Vielfaches von I links sein. Mit y-Koeffizient 2 statt –1 ist der Faktor –2.');return no('Noch nicht. Keine Lösung: gleiche Steigung, verschiedene Achsenabschnitte.')},
 hints:['Keine Lösung heißt: zwei parallele, verschiedene Geraden.','Multiplizieren Sie I mit –2.'],sol:'a = –4, c beliebig außer –6 (z. B. c = 0)',
 expl:'–2 · I ergibt –4x + 2y = –6. II hat links dieselbe Form, wenn a = –4. Ist c ≠ –6, widersprechen sich die Gleichungen: parallele Geraden ohne Schnittpunkt.'}]});

/* 4 */
const vfig=(A,B,o)=>{const S=22,G=o||[0,0];let s='';for(let i=0;i<=8;i++)s+=ln(6+i*S,6,6+i*S,6+6*S,GRID,1)+(i<=6?ln(6,6+i*S,6+8*S,6+i*S,GRID,1):'');const P=(x,y)=>[6+x*S,6+(6-y)*S];
 const ar=(p,q,l,dx,dy)=>{const a=P(...p),b=P(...q);return ARW(a[0],a[1],b[0],b[1],INK,2)+VL((a[0]+b[0])/2+dx,(a[1]+b[1])/2+dy,l,INK)};return sv(190,146,s+ar(A[0],A[1],'a',-14,-4)+ar(B[0],B[1],'b',-14,-4))};
const V4=[vfig([[1,3.6],[7,5.6]],[[0,0.6],[4,1.933]]),vfig([[2.5,2.4],[6.5,5]],[[0,0.6],[4,0.6]]),vfig([[0.4,2],[6.4,0]],[[3.4,4.4],[0.4,5.4]]),vfig([[4,1],[3.3,4.5]],[[2,0.2],[6,1]])];
T1.push({nr:4,title:'Vektoren',items:[{id:'A4',type:'zuord',gk:'AG 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind zwei Vektoren '+vec('a')+', '+vec('b')+' ∈ ℝ<sup>2</sup>.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Abbildungen jeweils diejenige Aussage aus A bis F zu, die auf die dargestellten Vektoren '+vec('a')+' und '+vec('b')+' zutrifft.',
 rows:[[V4[0],'F'],[V4[1],'A'],[V4[2],'D'],[V4[3],'B']],
 opts:[['A','('+vec('a')+' – '+vec('b')+') ⊥ '+vec('b')],['B',vec('a')+' · '+vec('b')+' = 0'],['C',vec('b')+' = '+fr(3,2)+' · '+vec('a')],['D',vec('a')+' = –2 · '+vec('b')],['E','('+vec('a')+' – '+vec('b')+') ⊥ '+vec('a')],['F',vec('b')+' = '+fr(2,3)+' · '+vec('a')]],
 hints:['Zählen Sie Kästchen: a = (6 | 2) in der ersten Abbildung.','Parallel: Vielfaches. Normal: Skalarprodukt 0.'],sol:'1 → F, 2 → A, 3 → D, 4 → B',
 expl:'1: '+vec('a')+' = (6 | 2), '+vec('b')+' = (4 | '+fr(4,3)+'), gleiche Richtung, '+vec('b')+' ist ⅔ so lang. 2: '+vec('a')+' – '+vec('b')+' zeigt senkrecht nach oben und steht normal auf dem waagrechten '+vec('b')+'. 3: '+vec('a')+' zeigt in die Gegenrichtung von '+vec('b')+' und ist doppelt so lang. 4: '+vec('a')+' = (–0,7 | 3,5) und '+vec('b')+' = (4 | 0,8) stehen normal aufeinander. C und E bleiben übrig.'}]});

/* 5 */
const G5=[[[-1,2],[3,1]],[[-4,1],[2,3]],[[2,3],[3,1]],[[2,-1],[4,3]],[[0,-1],[3,1]],[[0,0],[1,3]]];
const gfig=(k,sol)=>{const pl=P({W:200,H:150,x0:-5.7,x1:4.7,y0:-3.6,y1:4.6,l:4,r:4,t:4,b:4});let s=grid(pl,-5,4,-3,4)+ln(pl.sx(-5.7),pl.sy(0),pl.sx(4.7),pl.sy(0),INK,1)+ln(pl.sx(0),pl.sy(-3.6),pl.sx(0),pl.sy(4.6),INK,1);
 const [A,B]=G5[k],m=(B[1]-A[1])/(B[0]-A[0]),f=x=>A[1]+m*(x-A[0]);let x0=-5.7,x1=4.7;if(Math.abs(m)>0.8){x0=A[0]+(-3.6-A[1])/m;x1=A[0]+(4.6-A[1])/m;if(x0>x1)[x0,x1]=[x1,x0]}
 s+=ln(pl.sx(x0),pl.sy(f(x0)),pl.sx(x1),pl.sy(f(x1)),sol?OKC:INK,1.8)+[A,B].map(p=>'<circle cx="'+pl.sx(p[0])+'" cy="'+pl.sy(p[1])+'" r="2.8" fill="'+INK+'"/>').join('')+tx(pl.sx(-5.3),pl.sy(4),'g<tspan font-size="8" dy="2">'+(k+1)+'</tspan>',{it:1,fs:11});return sv(200,150,s)};
T1.push({nr:5,title:'Parameterdarstellung einer Geraden',items:[{id:'A5',type:'mc',grid:true,gk:'AG 3.4*',
 q:'Unten stehend sind die sechs Geraden g<sub>1</sub>, g<sub>2</sub>, …, g<sub>6</sub> grafisch dargestellt. Die gekennzeichneten Punkte der Geraden haben ganzzahlige Koordinaten.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die Darstellung derjenigen Geraden an, die eine Parameterdarstellung der Form X = '+cv('a<sub>1</sub>','a<sub>2</sub>')+' + t · '+cv(3,1)+' mit t ∈ ℝ und a<sub>1</sub>, a<sub>2</sub> ∈ ℤ hat.',
 opts:[0,1,2,3,4,5].map(k=>gfig(k)),right:[1],
 hints:['Richtungsvektor (3 | 1): 3 nach rechts, 1 nach oben.','Lesen Sie zwischen den markierten Punkten ab.'],sol:'g<sub>2</sub>',solFig(d){d.innerHTML=gfig(1,true)},
 expl:'g<sub>2</sub> geht von (–4 | 1) nach (2 | 3), also (6 | 2) = 2 · (3 | 1), und hat ganzzahlige Punkte. g<sub>6</sub> hat die Richtung (1 | 3): Koordinaten vertauscht. g<sub>5</sub> hat (3 | 2), g<sub>1</sub> fällt.'}]});

/* 6 */
function fig6(p,sol){const pl=P({W:280,H:280,x0:-1.35,x1:1.35,y0:-1.35,y1:1.35,l:10,r:10,t:10,b:10});let s=grid(pl,-1.25,1.25,-1.25,1.25,0.25)+pl.axes([-1,1],[-1,1],'x','y',true)+'<circle cx="'+pl.sx(0)+'" cy="'+pl.sy(0)+'" r="'+(pl.sx(1)-pl.sx(0))+'" fill="none" stroke="'+INK+'" stroke-width="1.6"/>';
 if(p)s+='<circle cx="'+pl.sx(p[0])+'" cy="'+pl.sy(p[1])+'" r="5" fill="'+PEN+'"/>'+tx(pl.sx(p[0])+7,pl.sy(p[1])-6,'P',{it:1,c:PEN});
 if(sol){const c=-Math.sqrt(3)/2;s+=ln(pl.sx(-1.3),pl.sy(-0.5),pl.sx(1.3),pl.sy(-0.5),OKC,1.2,'4 3')+'<circle cx="'+pl.sx(c)+'" cy="'+pl.sy(-0.5)+'" r="6" fill="'+OKC+'"/>'+tx(pl.sx(c)-6,pl.sy(-0.5)+18,'P',{it:1,c:OKC,a:'end'})}
 return {s:box(280,280,s,'Einheitskreis'),pl}}
T1.push({nr:6,title:'Einheitskreis',items:[{id:'A6',gk:'AG 4.2*',
 q:'Für den Winkel α ∈ [0°; 360°) gilt:<div class="formula">sin(α) = –0,5 und cos(α) &lt; 0</div>Im unten stehenden Koordinatensystem ist ein Einheitskreis dargestellt.<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie in diesem Koordinatensystem den Punkt P = (cos(α) | sin(α)) ein. <span style="opacity:.7">(Tippen Sie auf die Stelle.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig6(a.p);el.innerHTML=F.s;if(lock)return;const svg=el.querySelector('svg');svg.style.cursor='crosshair';svg.onpointerdown=e=>{const q=svgPt(svg,e),x=-1.35+(q[0]-10)/(260/2.7),y=1.35-(q[1]-10)/(260/2.7);a.p=[Math.round(x*100)/100,Math.round(y*100)/100];ch();draw()}};draw()},
 grade:a=>{const p=a.p;if(!p)return no('Tippen Sie den Punkt an.');const d=Math.hypot(p[0]+0.866,p[1]+0.5);if(d<0.09)return ok('Richtig: P liegt bei 210° am Kreis.');if(Math.hypot(p[0]-0.866,p[1]+0.5)<0.09)return no('Hier ist cos(α) positiv. Gesucht ist der Punkt links unten.');if(Math.abs(p[1]+0.5)<0.09&&p[0]<0)return no('Die Höhe stimmt, aber der Punkt muss am Kreis liegen.');return no('Noch nicht. sin(α) = –0,5 ist die y-Koordinate.')},
 hints:['sin(α) ist die y-Koordinate des Punktes am Kreis.','cos(α) &lt; 0: links von der y-Achse.'],sol:'P ≈ (–0,87 | –0,5), also α = 210°',solFig(d){d.innerHTML=fig6(null,true).s},
 expl:'Auf der Höhe y = –0,5 gibt es zwei Kreispunkte. Wegen cos(α) &lt; 0 ist es der linke, P = (–'+fr('√3',2)+' | –0,5) bei α = 210°.'}]});

/* 7 */
const g7=(kind,lab,f)=>{const pl=P({W:180,H:130,x0:-0.3,x1:5.6,y0:-1.3,y1:2.5,l:22,r:6,t:6,b:6});let s=grid(pl,0,5.5,-1,2.25,0.25).replace(/stroke="rgba\(31,42,68,.16\)"/g,'stroke="rgba(31,42,68,.1)"')+ln(pl.sx(0),pl.sy(0),pl.sx(5.6),pl.sy(0),INK,1)+ln(pl.sx(0),pl.sy(-1.25),pl.sx(0),pl.sy(2.4),INK,1);
 [1,2,3,4,5].forEach(t=>s+=tx(pl.sx(t),pl.sy(0)+10,t,{a:'middle',fs:8}));[-1,1,2].forEach(y=>s+=tx(pl.sx(0)-4,pl.sy(y)+3,String(y).replace('-','–'),{a:'end',fs:8}));
 s+='<path d="'+pl.path(f,0,5)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(0)+4,pl.sy(2.3),kind,{fs:9});return sv(180,130,s)};
T1.push({nr:7,title:'Beschleunigung',items:[{id:'A7',type:'mc',grid:true,gk:'AN 3.3*',
 q:'Ein Körper bewegt sich im Zeitintervall [0; 5] geradlinig mit einer konstanten Beschleunigung und kommt zum Zeitpunkt t = 5 zum Stillstand.<br>Für die Beschleunigung gilt: a(t) = –0,4<br>t … Zeit in s<br>a(t) … Beschleunigung zum Zeitpunkt t in m/s<sup>2</sup><br>v(t) … Geschwindigkeit zum Zeitpunkt t in m/s<br>s(t) … zurückgelegter Weg zum Zeitpunkt t in m<br>In zwei der unten stehenden Abbildungen wird die Bewegung des Körpers richtig dargestellt.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Abbildungen an.',
 opts:[g7('v(t) in m/s','v',t=>2-0.4*t),g7('a(t) in m/s²','a',t=>-0.4),g7('s(t) in m','s',t=>0.08*t*t),g7('v(t) in m/s','v',t=>-0.4),g7('a(t) in m/s²','a',t=>2-0.4*t)],right:[0,1],
 hints:['a ist die Ableitung von v. Konstantes a heißt: v ist linear.','Stillstand bei t = 5: v(5) = 0.'],sol:'v fällt linear von 2 auf 0; a ist konstant –0,4.',
 expl:'v(t) = 2 – 0,4t hat die Steigung –0,4 = a und v(5) = 0. Der Weg s wächst, aber immer langsamer: s ist rechts gekrümmt. Die gezeigte Kurve ist links gekrümmt, die Bewegung würde schneller. Konstantes v = –0,4 und lineares a passen nicht zu a(t) = –0,4.'}]});

/* 8 */
T1.push({nr:8,title:'Rennrad',items:[{id:'A8',type:'input',gk:'FA 2.2*',
 q:'Im Handbuch zu einem Rennrad sind folgende Werte angegeben:<table class="tbl"><tr><th>Anzahl der Kurbelumdrehungen pro Minute</th><th>Geschwindigkeit in km/h</th></tr><tr><td>60</td><td>28,8</td></tr><tr><td>85</td><td>40,8</td></tr></table>Die Geschwindigkeit in Abhängigkeit von der Anzahl der Kurbelumdrehungen kann durch die lineare Funktion v modelliert werden.<br>x … Anzahl der Kurbelumdrehungen pro Minute<br>v(x) … Geschwindigkeit bei x Kurbelumdrehungen pro Minute in km/h<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Gleichung von v auf.',
 fields:[IN('<span class="b6">v(x) =</span>','',200,'Term für v(x)',{text:1,ph:'z. B. 3,5·x – 8'})],
 grade:a=>{const f=Ex((a.v||[])[0],['x']);if(!f)return no('Den Term kann ich nicht lesen.');const T=[{x:0},{x:60},{x:100}];if(sameF(f,V=>0.48*V.x,T))return ok('Richtig: v(x) = 0,48 · x.');if(sameF(f,V=>V.x/0.48,T))return no('Steigung umgedreht: Δv durch Δx, also 12 : 25.');return no('Noch nicht. k = (40,8 – 28,8) : (85 – 60).')},
 hints:['k = '+fr('40,8 – 28,8','85 – 60')+'.','d aus v(60) = 28,8.'],sol:'v(x) = 0,48 · x',
 expl:'k = 12 : 25 = 0,48. Aus 28,8 = 0,48 · 60 + d folgt d = 0. Die Geschwindigkeit ist direkt proportional zur Trittfrequenz, das passt zu einem fixen Gang.'}]});

/* 9 */
T1.push({nr:9,title:'Potenzfunktion',items:[{id:'A9',type:'input',gk:'FA 3.2*',
 q:'Gegeben ist eine Potenzfunktion f: ℝ\\{0} → ℝ mit f(x) = a · x<sup>z</sup> mit a ∈ ℝ\\{0} und z ∈ ℤ.<br>Es gilt:<ul><li>Verdoppelt man den Wert des Arguments x, so verringert sich der zugehörige Funktionswert auf ein Viertel des ursprünglichen Funktionswerts.</li><li>Der Punkt (2 | 2) liegt auf dem Graphen von f.</li></ul><b>Aufgabenstellung:</b><br>Geben Sie die Werte von a und z an.',
 fields:[IN('<span class="b6">z =</span>','',70,'z'),IN('<span class="b6">a =</span>','',70,'a')],
 grade:a=>{const z=num((a.v||[])[0]),b=num((a.v||[])[1]);if(z===-2&&b===8)return ok('Richtig: z = –2, a = 8.');if(z===-2)return no('z stimmt. a: 2 = a · 2<sup>–2</sup> = a/4.');if(z===2)return no('Mit z = 2 würde sich der Wert vervierfachen. Ein Viertel heißt 2<sup>z</sup> = 1/4.');return no('Noch nicht. (2x)<sup>z</sup> = 2<sup>z</sup> · x<sup>z</sup>, also 2<sup>z</sup> = 1/4.')},
 hints:['f(2x) = 2<sup>z</sup> · f(x).','2<sup>z</sup> = '+fr(1,4)+'.'],sol:'z = –2, a = 8',expl:'f(2x) = a · 2<sup>z</sup> · x<sup>z</sup> = 2<sup>z</sup> · f(x) = '+fr(1,4)+' · f(x), also z = –2. Dann 2 = a · '+fr(1,4)+', a = 8.'}]});

/* 10 */
function fig10(){const pl=P({W:360,H:300,x0:-0.6,x1:17.6,y0:-0.6,y1:14.8,l:26,r:8,t:8,b:20});let s=grid(pl,0,17,0,14)+pl.axes([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],[1,2,3,4,5,6,7,8,9,10,11,12,13,14],'z in m³/h','d(z) in h',true);
 s+='<path d="'+pl.path(z=>12/z,0.88,14,200)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(3.3),pl.sy(4.5),'d',{it:1,fs:12});return box(360,300,s,'Graph von d')}
T1.push({nr:10,title:'Befüllen eines Wasserbeckens',items:[{id:'A10',type:'input',gk:'FA 3.4*',
 q:'Ein leeres Wasserbecken wird vollständig mit Wasser befüllt.<br>Die Funktion d: ℝ<sup>+</sup> → ℝ<sup>+</sup> beschreibt die Dauer des Befüllens in Abhängigkeit von der Zuflussrate z (z in m<sup>3</sup>/h, d(z) in h).<br>Die nachstehende Abbildung zeigt den Graphen von d.'+fig10()+'<b>Aufgabenstellung:</b><br>Geben Sie das Volumen V des Wasserbeckens an.',
 fields:[IN('<span class="b6">V =</span>','m<sup>3</sup>',80,'V')],
 grade:a=>{const v=num((a.v||[])[0]);if(Math.abs(v-12)<1e-9)return ok('Richtig: V = 12 m³.');if(Math.abs(v-1)<1e-9||Math.abs(v-3)<1e-9||Math.abs(v-4)<1e-9)return no('Das ist ein einzelner Wert vom Graphen. Volumen = Zuflussrate mal Dauer.');return no('Noch nicht. Lesen Sie einen Punkt ab und multiplizieren Sie z mit d(z).')},
 hints:['Volumen = Zuflussrate · Dauer.','Ein gut ablesbarer Punkt: (3 | 4).'],sol:'V = 12 m<sup>3</sup>',expl:'Bei 3 m<sup>3</sup>/h dauert es 4 h, bei 4 m<sup>3</sup>/h 3 h, bei 12 m<sup>3</sup>/h 1 h. Das Produkt ist immer 12: d(z) = '+fr(12,'z')+', indirekt proportional.'}]});

/* 11 */
T1.push({nr:11,title:'Halbwertszeit',items:[{id:'A11',type:'mc',gk:'FA 5.5*',
 q:'Die Masse einer radioaktiven Substanz in Abhängigkeit von der Zeit t kann durch eine Exponentialfunktion beschrieben werden. Dabei gilt:<div class="formula">N(t) = N<sub>0</sub> · e<sup>–k · t</sup></div>N(t) … vorhandene Masse der radioaktiven Substanz zum Zeitpunkt t<br>N<sub>0</sub> … vorhandene Masse der radioaktiven Substanz zum Zeitpunkt t = 0<br>k ∈ ℝ<sup>+</sup> … Zerfallskonstante<br>Mit τ wird die Halbwertszeit der radioaktiven Substanz bezeichnet.<br>Mit t* wird ein beliebiger Zeitpunkt bezeichnet.<br>Es gilt: t* ≠ τ und t* &gt; 0<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie den zu N(t* + τ) äquivalenten Ausdruck an.',
 opts:['2 · N<sub>0</sub>','N(τ)','N('+fr(1,2)+' · t*)','2 · N(τ)','N(2 · t*)',fr(1,2)+' · N(t*)'],right:[5],
 hints:['Nach jeder Halbwertszeit ist nur mehr die Hälfte da.','Das gilt ab jedem Startzeitpunkt, auch ab t*.'],sol:fr(1,2)+' · N(t*)',
 expl:'N(t* + τ) = N<sub>0</sub> · e<sup>–kt*</sup> · e<sup>–kτ</sup> = N(t*) · '+fr(1,2)+'. N(τ) wäre die Hälfte von N<sub>0</sub>, nicht von N(t*).'}]});

/* 12 */
function fig12(sol){const pl=P({W:380,H:220,x0:-1.3,x1:3.9,y0:-3.6,y1:3.8,l:8,r:8,t:8,b:8});let s=pl.axes([],[],'x','f(x)',true)+'<path d="'+pl.path(x=>3*Math.sin(4*x),-1.25,3.85,400)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(0.42),pl.sy(2.6),'f',{it:1,fs:12});
 [[3*Math.PI/4,'P₁'],[Math.PI,'P₂']].forEach(([x,l])=>s+='<circle cx="'+pl.sx(x)+'" cy="'+pl.sy(0)+'" r="3.5" fill="'+INK+'"/>'+tx(pl.sx(x)+3,pl.sy(0)+14,l,{it:1,fs:11}));
 if(sol){const m=7*Math.PI/8;s+=ln(pl.sx(m),pl.sy(0),pl.sx(m),pl.sy(-3),OKC,2,'4 3')+'<circle cx="'+pl.sx(m)+'" cy="'+pl.sy(-3)+'" r="4" fill="'+OKC+'"/>'+tx(pl.sx(m)+6,pl.sy(-3)+4,'–3',{c:OKC})}
 return box(380,220,s,'Graph von f')}
T1.push({nr:12,title:'Sinusfunktion',items:[{id:'A12',type:'input',gk:'FA 6.2*',pm:'[0 / ½ / 1 P.]',
 q:'Die nachstehende Abbildung zeigt den Graphen der Funktion f mit f(x) = a · sin(b · x) mit a, b ∈ ℝ<sup>+</sup>.'+fig12()+'Die Punkte P<sub>1</sub> = (x<sub>1</sub> | 0) und P<sub>2</sub> = (x<sub>2</sub> | 0) mit x<sub>1</sub> = '+fr('3 · π',4)+' und x<sub>2</sub> = π liegen auf dem Graphen von f.<br>Es gilt: f('+fr('x<sub>1</sub> + x<sub>2</sub>',2)+') = –3<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie a und b.',
 fields:[IN('<span class="b6">a =</span>','',70,'a'),IN('<span class="b6">b =</span>','',70,'b')],
 grade:a=>{const x=num((a.v||[])[0]),y=num((a.v||[])[1]),A=Math.abs(x-3)<1e-9,B=Math.abs(y-4)<1e-9;if(A&&B)return ok('Richtig: a = 3, b = 4.');if(A)return half('a stimmt. b: Zwei Nullstellen liegen eine halbe Periode auseinander.');if(B)return half('b stimmt. a: In der Mitte zwischen P₁ und P₂ liegt der Tiefpunkt.');if(Math.abs(y-2)<1e-9)return no('π/4 ist eine halbe Periode, nicht eine ganze.');return no('Noch nicht. Abstand von P₁ und P₂: π/4.')},
 hints:['P<sub>1</sub> und P<sub>2</sub> sind benachbarte Nullstellen: halbe Periode = '+fr('π',4)+'.','In der Mitte zwischen ihnen liegt ein Tiefpunkt.'],sol:'a = 3, b = 4',solFig(d){d.innerHTML=fig12(true)},
 expl:'Die halbe Periode ist π – '+fr('3π',4)+' = '+fr('π',4)+', die Periode '+fr('π',2)+'. Aus '+fr('2π','b')+' = '+fr('π',2)+' folgt b = 4. Genau zwischen zwei Nullstellen liegt ein Extrempunkt, hier der Tiefpunkt mit –3, also a = 3.'}]});

/* 13 */
T1.push({nr:13,title:'CO<sub>2</sub>-Emissionen',items:[{id:'A13',type:'input',gk:'AN 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Die nachstehende Tabelle zeigt die Höhe der CO<sub>2</sub>-Emissionen in Österreich für ausgewählte Jahre.<table class="tbl"><tr><th>Jahr</th><td>1990</td><td>2005</td><td>2017</td><td>2018</td></tr><tr><th>CO<sub>2</sub>-Emissionen in Millionen Tonnen</th><td>78,5</td><td>92,5</td><td>82,0</td><td>79,0</td></tr></table><b>Aufgabenstellung:</b><br>Berechnen Sie die Werte der nachstehend angegebenen Größen.',
 fields:[IN('absolute Änderung von 2017 auf 2018:','Millionen Tonnen',80,'absolute Änderung'),IN('relative Änderung von 1990 auf 2005:','',90,'relative Änderung')],
 grade:a=>{const x=num((a.v||[])[0]),y=numP((a.v||[])[1]),A=Math.abs(x+3)<1e-9,B=Math.abs(y-0.1783)<0.0015;if(A&&B)return ok('Richtig: –3 Mio. t und rund 17,8 %.');if(Math.abs(x-3)<1e-9&&B)return half('Die relative Änderung stimmt. Die Emissionen sinken: –3, nicht 3.');if(A)return half('Die absolute Änderung stimmt. Relativ: (92,5 – 78,5) : 78,5.');if(B)return half('Die relative Änderung stimmt. Absolut: 79 – 82.');if(Math.abs(y-14/92.5)<0.002)return no('Bezugswert ist der Anfangswert 78,5.');return no('Noch nicht. Absolut: neu – alt. Relativ: (neu – alt) : alt.')},
 hints:['Absolute Änderung: neuer Wert minus alter Wert. Das Vorzeichen zählt.','Relative Änderung: absolute Änderung durch den alten Wert.'],sol:'–3 Millionen Tonnen; 0,178… (≈ 17,8 %)',
 expl:'79,0 – 82,0 = –3. Laut Lösungsschlüssel zählt „3“ ohne Minus nicht. (92,5 – 78,5) : 78,5 = 14 : 78,5 ≈ 0,178.'}]});

/* 14 */
T1.push({nr:14,title:'Bewegung eines Radfahrers',items:[{id:'A14',type:'lueck',gk:'AN 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'Die Polynomfunktion s beschreibt näherungsweise den zurückgelegten Weg eines Radfahrers in Abhängigkeit von der Zeit t (t in h, s(t) in km).<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Der Ausdruck lim<sub>t→2</sub> '+fr('s′(t) – s′(2)','t – 2')+' beschreibt {1} und der Ausdruck '+fr('s(t<sub>2</sub>) – s(t<sub>1</sub>)','t<sub>2</sub> – t<sub>1</sub>')+' beschreibt {2}.',
 g1:['die momentane Beschleunigung zum Zeitpunkt t = 2','die momentane Geschwindigkeit zum Zeitpunkt t = 2','den bis zum Zeitpunkt t = 2 zurückgelegten Weg'],g2:['die durchschnittliche Beschleunigung im Zeitintervall [t<sub>1</sub>; t<sub>2</sub>]','die durchschnittliche Geschwindigkeit im Zeitintervall [t<sub>1</sub>; t<sub>2</sub>]','den im Zeitintervall [t<sub>1</sub>; t<sub>2</sub>] zurückgelegten Weg'],ans:[0,1],
 hints:['Im ersten Ausdruck steht s′, also die Geschwindigkeit.','Der Grenzwert eines Differenzenquotienten ist eine momentane Änderungsrate.'],sol:'① die momentane Beschleunigung zum Zeitpunkt t = 2 &nbsp; ② die durchschnittliche Geschwindigkeit im Zeitintervall [t<sub>1</sub>; t<sub>2</sub>]',
 expl:'Der Grenzwert ist der Differentialquotient von s′ an der Stelle 2, also s″(2): die momentane Beschleunigung. Der zweite Ausdruck ist der Differenzenquotient von s: Weg durch Zeit, die mittlere Geschwindigkeit.'}]});

/* 15 */
const v15=t=>54.24*(1-Math.exp(-0.191*t));
function fig15(q,sol){const pl=P({W:380,H:300,x0:-0.6,x1:14.8,y0:-2,y1:53,l:26,r:10,t:8,b:20});let s=grid(pl,0,14,0,50,1).replace(/y1="[^"]*" x2="[^"]*" y2="[^"]*"/g,m=>m);
 s='';for(let x=0;x<=14;x++)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(50),GRID,1);for(let y=0;y<=50;y+=5)s+=ln(pl.sx(0),pl.sy(y),pl.sx(14),pl.sy(y),GRID,1);
 s+=pl.axes([1,2,3,4,5,6,7,8,9,10,11,12,13,14],[5,10,15,20,25,30,35,40,45,50],'t in s','v(t) in m/s',true)+'<path d="'+pl.path(v15,0,14)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(9.3),pl.sy(v15(9.3))+16,'v',{it:1,fs:12});
 if(q!=null)s+=ln(pl.sx(q),pl.sy(0),pl.sx(q),pl.sy(v15(q)),PEN,1.5,'4 3')+'<circle cx="'+pl.sx(q)+'" cy="'+pl.sy(0)+'" r="5" fill="'+PEN+'"/>'+tx(pl.sx(q),pl.sy(0)-8,'t₁',{c:PEN,a:'middle'});
 if(sol){const t=3.81,m=5;s+=ln(pl.sx(t-3),pl.sy(v15(t)-3*m),pl.sx(t+3),pl.sy(v15(t)+3*m),OKC,1.8)+'<circle cx="'+pl.sx(t)+'" cy="'+pl.sy(v15(t))+'" r="4" fill="'+OKC+'"/>'+ln(pl.sx(t),pl.sy(0),pl.sx(t),pl.sy(v15(t)),OKC,1.4,'4 3')}
 return {s:box(380,300,s,'Geschwindigkeit der Fallschirmspringerin'),pl}}
T1.push({nr:15,title:'Fallschirmsprung',items:[{id:'A15',gk:'AN 1.3*',
 q:'Die Geschwindigkeit einer Fallschirmspringerin bei einem bestimmten Fallschirmsprung in Abhängigkeit von der Zeit t lässt sich für das Intervall [0; 14] durch die differenzierbare Funktion v modellieren (t in s, v(t) in m/s). Die unten stehende Abbildung zeigt den Graphen von v.<br><br><b>Aufgabenstellung:</b><br>Kennzeichnen Sie in der Abbildung den Zeitpunkt t<sub>1</sub>, zu dem die Beschleunigung der Fallschirmspringerin 5 m/s<sup>2</sup> beträgt. <span style="opacity:.7">(Tippen Sie auf die Stelle der Zeitachse oder auf den Graphen.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig15(a.q);el.innerHTML=F.s;if(lock)return;const svg=el.querySelector('svg');svg.style.cursor='crosshair';svg.onpointerdown=e=>{const p=svgPt(svg,e),t=-0.6+(p[0]-26)/(344/15.4);if(t<0||t>14)return;a.q=Math.round(t*10)/10;ch();draw()}};draw()},
 grade:a=>{const q=a.q;if(q==null)return no('Tippen Sie den Zeitpunkt an.');if(q>=3&&q<=4.5)return ok('Richtig: Die Tangente hat dort die Steigung 5.');if(q<3)return no('Hier ist der Graph noch steiler als 5 m/s².');if(q>=9.5&&q<=10.5)return no('Bei v = 45 ist die Geschwindigkeit, nicht die Beschleunigung, abgelesen.');return no('Gesucht ist die Stelle, an der die Tangente die Steigung 5 hat: 5 m/s pro Sekunde.')},
 hints:['Beschleunigung = Steigung des Geschwindigkeitsgraphen.','Legen Sie ein Steigungsdreieck an: 1 s nach rechts, 5 m/s nach oben.'],sol:'t<sub>1</sub> ≈ 3,8 s (Toleranz [3,0; 4,5])',solFig(d){d.innerHTML=fig15(null,true).s},
 expl:'v′(t) ist die Beschleunigung. Am Anfang ist der Graph steiler (etwa 10 m/s<sup>2</sup>), dann flacht er ab. Eine Tangente mit Steigung 5 berührt ihn bei etwa 3,8 s.'}]});

/* 16 */
const f16=x=>0.08*x*(7-x),F16=x=>0.08*(3.5*x*x-x*x*x/3);
function fig16(){const pl=P({W:320,H:260,x0:-0.4,x1:8.2,y0:-0.5,y1:5.6,l:12,r:8,t:8,b:16});let s=pl.axes([],[],'x','f(x), F(x)',true);const X1=4,X2=5;
 let d='M'+pl.sx(X1)+' '+pl.sy(0);for(let i=0;i<=20;i++){const x=X1+(X2-X1)*i/20;d+='L'+pl.sx(x).toFixed(1)+' '+pl.sy(f16(x)).toFixed(1)}d+='L'+pl.sx(X2)+' '+pl.sy(0)+'Z';
 s+='<path d="'+d+'" fill="rgba(31,42,68,.3)"/><path d="'+pl.path(f16,0,7.6)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(F16,0,7.9)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>';
 s+=ln(pl.sx(X1),pl.sy(0),pl.sx(X1),pl.sy(F16(X1)),INK,0.8)+ln(pl.sx(X2),pl.sy(0),pl.sx(X2),pl.sy(F16(X2)),INK,0.8)+ln(pl.sx(X1),pl.sy(F16(X1)),pl.sx(X2),pl.sy(F16(X1)),INK,0.8)+ln(pl.sx(X2),pl.sy(F16(X1)),pl.sx(X2),pl.sy(F16(X2)),INK,3.5);
 s+=tx(pl.sx(X2)+5,pl.sy((F16(X1)+F16(X2))/2)+4,'s',{it:1})+tx(pl.sx(3.2),pl.sy(F16(3.2))-6,'F',{it:1,fs:12,a:'end'})+tx(pl.sx(2.4),pl.sy(f16(2.4))-6,'f',{it:1,fs:12})+tx(pl.sx(X1),pl.sy(0)+13,'x₁',{it:1,a:'middle'})+tx(pl.sx(X2),pl.sy(0)+13,'x₂',{it:1,a:'middle'})+tx(pl.sx(0)-4,pl.sy(0)+12,'O',{it:1,a:'end'});
 return box(320,260,s,'f und Stammfunktion F')}
const I=(a,b,f)=>'∫<sub>'+a+'</sub><sup>'+b+'</sup> '+f+' dx';
T1.push({nr:16,title:'Funktion und Stammfunktion',items:[{id:'A16',type:'mc',gk:'AN 4.3*',
 q:'In der unten stehenden Abbildung sind der Graph der Funktion f und der Graph einer ihrer Stammfunktionen F dargestellt.<br>Im Intervall [x<sub>1</sub>; x<sub>2</sub>] ist unter dem Graphen der Funktion f ein Flächenstück grau gekennzeichnet.<br>Unter dem Graphen von F ist die Strecke mit der Länge s gekennzeichnet.'+fig16()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie diejenige Gleichung an, die den Zusammenhang zwischen s und dem Inhalt des grau gekennzeichneten Flächenstücks richtig beschreibt.',
 opts:['s = F(x<sub>1</sub>) – F(x<sub>2</sub>)','s = f(x<sub>2</sub>) – f(x<sub>1</sub>)','s = '+fr('F(x<sub>1</sub>) + F(x<sub>2</sub>)',2),'s = '+I('x<sub>1</sub>','x<sub>2</sub>','f(x)'),'s = '+I('x<sub>2</sub>','x<sub>1</sub>','f(x)'),'s = '+I('x<sub>1</sub>','x<sub>2</sub>','F(x)')],right:[3],
 hints:['s ist der Höhenunterschied F(x<sub>2</sub>) – F(x<sub>1</sub>).','Hauptsatz: F(b) – F(a) = ∫<sub>a</sub><sup>b</sup> f(x) dx.'],sol:'s = '+I('x<sub>1</sub>','x<sub>2</sub>','f(x)'),
 expl:'Die Strecke s reicht von F(x<sub>1</sub>) bis F(x<sub>2</sub>). F(x<sub>2</sub>) – F(x<sub>1</sub>) ist nach dem Hauptsatz das Integral von f über [x<sub>1</sub>; x<sub>2</sub>], also der graue Flächeninhalt. Mit vertauschten Grenzen käme –s heraus.'}]});

/* 17 */
T1.push({nr:17,title:'Eigenschaften von quadratischen Funktionen',items:[{id:'A17',type:'mc',gk:'AN 3.2*',
 q:'Gegeben sind zwei quadratische Funktionen f und h.<br>Für alle x ∈ ℝ gilt: f′(x) = h′(x) und f(x), h(x) &gt; 0<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden auf jeden Fall zutreffenden Aussagen an.',
 opts:['Für alle x ∈ ℝ gilt: h″(x) &lt; 0','h′ ist streng monoton fallend.','Es gibt eine Zahl c ∈ ℝ so, dass für alle x ∈ ℝ gilt: f(x) – h(x) = c','h′ ist eine lineare Funktion, deren Graph durch den Punkt (0 | 0) verläuft.','f′ hat eine Nullstelle.'],right:[2,4],
 hints:['Gleiche Ableitung: Die Graphen sind nur nach oben oder unten verschoben.','Eine Parabel, die immer über der x-Achse liegt, ist nach oben offen.'],sol:'f – h ist konstant; f′ hat eine Nullstelle.',
 expl:'f und h unterscheiden sich nur um eine Konstante. Jede quadratische Funktion hat einen Scheitel, dort ist f′ = 0. Weil f, h &gt; 0 für alle x, sind beide Parabeln nach oben offen: h″ &gt; 0 und h′ steigend. Der Scheitel muss nicht bei x = 0 liegen.'}]});

/* 18 */
const f18=x=>(x-4)*(x-4)/4,g18=x=>4-x/2,F18=x=>Math.pow(x-4,3)/12+16/3,G18=x=>4*x-x*x/4-3;
function fig18(){const p1=P({W:360,H:180,x0:-1.3,x1:9.4,y0:-0.8,y1:6,l:8,r:8,t:8,b:16});let s=p1.axes([-1,1,2,3,4,5,6,7,8,9],[],'x','f(x), g(x)',true);
 let d='M'+p1.sx(0)+' '+p1.sy(4);for(let i=0;i<=40;i++){const x=6*i/40;d+='L'+p1.sx(x).toFixed(1)+' '+p1.sy(f18(x)).toFixed(1)}d+='L'+p1.sx(6)+' '+p1.sy(1)+'Z';
 s+='<path d="'+d+'" fill="rgba(31,42,68,.3)"/><path d="'+p1.path(f18,-0.3,9)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+p1.path(g18,-0.3,9.2)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(p1.sx(2.5),p1.sy(g18(2.5))-6,'g',{it:1,fs:12})+tx(p1.sx(1.2),p1.sy(f18(1.2))+4,'f',{it:1,fs:12,a:'end'});
 const p2=P({W:360,H:240,x0:-1.3,x1:9.4,y0:-4.6,y1:13.2,l:22,r:8,t:8,b:16});let u='';for(let y=-4;y<=12;y+=2)u+=ln(p2.sx(-1),p2.sy(y),p2.sx(9.2),p2.sy(y),GRID,1);for(let x=-1;x<=9;x++)u+=ln(p2.sx(x),p2.sy(-4.4),p2.sx(x),p2.sy(13),GRID,1);
 u+=p2.axes([-1,1,2,3,4,5,6,7,8,9],[-4,-2,2,4,6,8,10,12],'x','F(x), G(x)',true)+'<path d="'+p2.path(F18,-0.6,9)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+p2.path(G18,-0.25,9.3)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(p2.sx(4.6),p2.sy(G18(4.6))-6,'G',{it:1,fs:12})+tx(p2.sx(6.2),p2.sy(F18(6.2))+16,'F',{it:1,fs:12});
 return box(360,180,s,'Abbildung 1')+'<p style="text-align:center;font-size:12px;margin:0">Abbildung 1</p>'+box(360,240,u,'Abbildung 2')+'<p style="text-align:center;font-size:12px;margin:0">Abbildung 2</p>'}
T1.push({nr:18,title:'Flächeninhalt zwischen zwei Funktionsgraphen',items:[{id:'A18',type:'input',gk:'AN 4.3',
 q:'In Abbildung 1 sind die Graphen der quadratischen Funktion f und der linearen Funktion g dargestellt.<br>In Abbildung 2 sind die Graphen der Funktionen F und G dargestellt.<br>Es gilt:<br>F ist eine Stammfunktion von f.<br>G ist eine Stammfunktion von g.'+fig18()+'<b>Aufgabenstellung:</b><br>Ermitteln Sie mithilfe der Abbildungen den Flächeninhalt A der grau markierten Fläche.',
 fields:[IN('<span class="b6">A =</span>','',80,'A')],
 grade:a=>{const v=num((a.v||[])[0]);if(v>=8.5&&v<=9.5)return ok('Richtig: A = 9.');if(Math.abs(v-15)<0.6)return no('Das ist nur die Fläche unter g. Die Fläche unter f (F(6) – F(0) = 6) muss noch weg.');if(Math.abs(v-6)<0.6)return no('Das ist die Fläche unter f. Gesucht ist die Fläche zwischen g und f.');if(Math.abs(v-12)<0.6||Math.abs(v-3)<0.6)return no('Bei G zählt die Differenz G(6) – G(0), und G(0) = –3.');return no('Noch nicht. A = [G(6) – G(0)] – [F(6) – F(0)].')},
 hints:['Die graue Fläche liegt zwischen x = 0 und x = 6, oben g, unten f.','A = ∫<sub>0</sub><sup>6</sup> (g – f) dx = [G(6) – G(0)] – [F(6) – F(0)].'],sol:'A = 9 (Toleranz [8,5; 9,5])',
 expl:'Aus Abbildung 2: G(6) = 12, G(0) = –3, F(6) = 6, F(0) = 0. A = (12 – (–3)) – (6 – 0) = 15 – 6 = 9.'}]});

/* 19 */
T1.push({nr:19,title:'Vergleich zweier Diagramme',items:[{id:'A19',type:'mc',gk:'WS 1.3*',
 q:'In den nachstehenden Abbildungen ist die Datenliste A in einem Stängel-Blatt-Diagramm und die Datenliste B als Boxplot dargestellt.<table class="tbl" style="margin:10px auto"><tr><td style="text-align:right;border-right:2px solid">2</td><td style="text-align:left">1 7 7 9</td></tr><tr><td style="text-align:right;border-right:2px solid">3</td><td style="text-align:left">1 3 6 6</td></tr><tr><td style="text-align:right;border-right:2px solid">4</td><td style="text-align:left">3</td></tr></table>'+(()=>{const sx=x=>20+(x-20)*12;let s=ln(sx(20),60,sx(46),60,INK,1);for(let x=20;x<=46;x+=2)s+=ln(sx(x),56,sx(x),64,INK,1)+(x%4===0?tx(sx(x),78,x,{a:'middle',fs:10}):'');s+=ln(sx(21),30,sx(27),30,INK,1.6)+ln(sx(36),30,sx(44),30,INK,1.6)+'<rect x="'+sx(27)+'" y="16" width="'+(sx(36)-sx(27))+'" height="28" fill="none" stroke="'+INK+'" stroke-width="1.6"/>'+ln(sx(33),16,sx(33),44,INK,2)+ln(sx(21),22,sx(21),38,INK,1.6)+ln(sx(44),22,sx(44),38,INK,1.6);return box(360,90,s,'Boxplot der Datenliste B')})()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden statistischen Kennzahlen an, bei denen sich die Datenlisten A und B unterscheiden.',
 opts:['1. Quartil','Spannweite','3. Quartil','Minimum','Median'],right:[1,4],
 hints:['A ausgeschrieben: 21, 27, 27, 29, 31, 33, 36, 36, 43.','B: Minimum 21, q<sub>1</sub> = 27, Median 33, q<sub>3</sub> = 36, Maximum 44.'],sol:'Spannweite und Median',
 expl:'A hat 9 Werte. Median = 5. Wert = 31 (B: 33). Spannweite 43 – 21 = 22 (B: 44 – 21 = 23). q<sub>1</sub> = 3. Wert = 27 und q<sub>3</sub> = 7. Wert = 36 stimmen mit B überein, das Minimum 21 auch.'}]});

/* 20 */
T1.push({nr:20,title:'Arithmetisches Mittel',items:[{id:'A20',type:'input',gk:'WS 1.3',
 q:'Eine bestimmte Datenliste enthält 20 Werte und hat das arithmetische Mittel x̄ = 15,5.<br>Aus dieser Datenliste werden die Werte 4, 6, 13 und 27 entfernt. Die verbleibende Datenliste mit 16 Werten hat das arithmetische Mittel x̄<sub>1</sub>.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie das arithmetische Mittel x̄<sub>1</sub>.',
 fields:[IN('<span class="b6">x̄<sub>1</sub> =</span>','',90,'Mittel')],
 grade:a=>{const v=num((a.v||[])[0]);if(Math.abs(v-16.25)<0.005)return ok('Richtig: 260 : 16 = 16,25.');if(Math.abs(v-13)<0.01)return no('Das ist (310 – 50) : 20. Es bleiben aber nur 16 Werte.');return no('Noch nicht. Summe = 20 · 15,5 = 310.')},
 hints:['Summe aller 20 Werte: 20 · 15,5.','Die vier Werte abziehen, durch 16 teilen.'],sol:'x̄<sub>1</sub> = 16,25',expl:'20 · 15,5 = 310. Ohne die vier Werte (zusammen 50) bleiben 260, verteilt auf 16 Werte: 16,25.'}]});

/* 21 */
T1.push({nr:21,title:'Lösungszeiten für Sudoku',items:[{id:'A21',type:'input',gk:'WS 1.3*',
 q:'Bei einem Online-Sudoku werden 6 Spiele durchgeführt. In der nachstehenden Tabelle sind die Lösungszeiten der ersten 5 Spiele gegeben.<table class="tbl"><tr><th>Spiel</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><th>Lösungszeit in s</th><td>356</td><td>321</td><td>378</td><td>450</td><td>298</td><td>t</td></tr></table>Der Median aller 6 Lösungszeiten beträgt 350 s.<br><br><b>Aufgabenstellung:</b><br>Geben Sie t an.',
 fields:[IN('<span class="b6">t =</span>','s',90,'t')],
 grade:a=>{const v=num((a.v||[])[0]);if(Math.abs(v-344)<1e-9)return ok('Richtig: (344 + 356) : 2 = 350.');if(Math.abs(v-350)<1e-9)return no('Bei 6 Werten wird der Median aus dem 3. und 4. Wert gemittelt. Mit t = 350 wäre er 353.');return no('Noch nicht. Ordnen Sie: 298, 321, 356, 378, 450. Wohin muss t, damit die Mitte 350 ist?')},
 hints:['Bei 6 Werten: Median = Mittel aus 3. und 4. Wert.','350 liegt zwischen 321 und 356. Also ist t der 3. Wert.'],sol:'t = 344 s',expl:'Geordnet: 298, 321, t, 356, 378, 450 mit t zwischen 321 und 356. (t + 356) : 2 = 350 ergibt t = 344.'}]});

/* 22 */
T1.push({nr:22,title:'Ziehen von Kugeln',items:[{id:'A22',type:'input',gk:'WS 2.3*',
 q:'In einer Urne befinden sich n Kugeln. Von den n Kugeln sind 6 Kugeln rot, die restlichen Kugeln sind weiß. Aus dieser Urne werden nach dem Zufallsprinzip hintereinander 2 Kugeln ohne Zurücklegen gezogen.<br>Die zugehörigen Wahrscheinlichkeiten sind im nachstehenden Baumdiagramm dargestellt.'+(()=>{let s='';const N=[[180,20],[90,80],[270,80],[45,150],[135,150],[225,150],[315,150]],L=['','rot','weiß','rot','weiß','rot','weiß'],E=[[0,1,fr(6,'n')],[0,2,fr('n – 6','n')],[1,3,fr(5,'n – 1')],[1,4,fr('n – 6','n – 1')],[2,5,fr(6,'n – 1')],[2,6,fr('n – 7','n – 1')]];
 E.forEach(([a,b])=>s+=ln(N[a][0],N[a][1]+6,N[b][0],N[b][1]-12,INK,1.2));N.forEach((p,i)=>{if(i)s+=tx(p[0],p[1],L[i],{a:'middle',fs:12})});
 let h='<div style="position:relative;max-width:360px;margin:10px auto">'+box(360,160,s,'Baumdiagramm');E.forEach(([a,b,t])=>{const x=(N[a][0]+N[b][0])/2/3.6,y=(N[a][1]+N[b][1])/2/1.6;h+='<span style="position:absolute;left:'+(x+(N[b][0]<N[a][0]?-9:2))+'%;top:'+(y-8)+'%;font-size:11px;background:#fff">'+t+'</span>'});return h+'</div>'})()+'Die Wahrscheinlichkeit, dass die beiden gezogenen Kugeln rot sind, beträgt p.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie unter Verwendung von n eine Gleichung zur Berechnung von p auf.',
 fields:[IN('<span class="b6">p =</span>','',200,'Term für p',{text:1,ph:'mit n'})],
 grade:a=>{const f=Ex((a.v||[])[0],['n']);if(!f)return no('Den Term kann ich nicht lesen.');const T=[{n:10},{n:15},{n:23}];if(sameF(f,V=>30/(V.n*(V.n-1)),T))return ok('Richtig: p = 6/n · 5/(n – 1).');if(sameF(f,V=>36/(V.n*V.n),T))return no('Das wäre mit Zurücklegen. Beim zweiten Zug sind nur mehr n – 1 Kugeln und 5 rote da.');if(sameF(f,V=>6/V.n*6/(V.n-1),T))return no('Nach einer roten Kugel sind nur mehr 5 rote da.');return no('Noch nicht. Folgen Sie dem Pfad rot – rot.')},
 hints:['Pfad rot – rot im Baum.','Produkt entlang des Pfades.'],sol:'p = '+fr(6,'n')+' · '+fr(5,'n – 1'),expl:'Erster Zug rot mit '+fr(6,'n')+', dann sind von n – 1 Kugeln noch 5 rot. Pfadregel: Produkt der Wahrscheinlichkeiten.'}]});

/* 23 */
const bars=(h,sol)=>{let s=ln(20,8,20,104,INK,1)+ln(20,104,140,104,INK,1);for(let y=1;y<=5;y++)s+=ln(20,104-y*16,138,104-y*16,GRID,1);[0,1,2].forEach((k,i)=>{s+=ln(44+i*38,104,44+i*38,104-h[i]*112,sol?OKC:INK,4)+tx(44+i*38,118,k,{a:'middle',fs:10})});s+=tx(24,14,'P(X = k)',{fs:9})+tx(140,100,'k',{it:1,fs:10,a:'end'});return sv(150,124,s)};
const H23=[[0.17,0.33,0.5],[0.69,0.28,0.03],[0.69,0.5,0.33],[0.25,0.5,0.25],[0.33,0.33,0.33],[0.69,0.17,0.69]];
T1.push({nr:23,title:'Wahrscheinlichkeitsverteilung',items:[{id:'A23',type:'mc',grid:true,gk:'WS 3.1*',
 q:'Ein fairer 6-seitiger Würfel mit den Augenzahlen 1, 2, 3, 4, 5 und 6 wird 2-mal geworfen.<br>Die Zufallsvariable X gibt an, wie oft bei diesen 2 Würfen die Augenzahl 6 auftritt.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie diejenige Abbildung an, die die Wahrscheinlichkeitsverteilung von X richtig darstellt.',
 opts:H23.map(h=>bars(h)),right:[1],
 hints:['P(X = 0) = '+fr(5,6)+' · '+fr(5,6)+', P(X = 2) = '+fr(1,6)+' · '+fr(1,6)+'.','Die Balken müssen zusammen 1 ergeben.'],sol:'P(X = 0) = '+fr(25,36)+', P(X = 1) = '+fr(10,36)+', P(X = 2) = '+fr(1,36),solFig(d){d.innerHTML=bars(H23[1],true)},
 expl:'Keine 6: '+fr(25,36)+' ≈ 0,69. Genau eine 6: 2 · '+fr(1,6)+' · '+fr(5,6)+' = '+fr(10,36)+' ≈ 0,28. Zwei 6er: '+fr(1,36)+' ≈ 0,03. Also ein hoher, ein mittlerer und ein winziger Balken. Die anderen Abbildungen sind symmetrisch, gleich hoch oder ergeben nicht 1.'}]});

/* 24 */
T1.push({nr:24,title:'Computerspiel',items:[{id:'A24',type:'input',gk:'WS 3.2',
 q:'Ein bestimmtes Computerspiel besteht aus mehreren Spielrunden.<br>Bei einer Spielrunde gibt es jeweils 5 Fragen mit jeweils 4 Antwortmöglichkeiten, von denen immer nur 1 Antwortmöglichkeit richtig ist.<br>Eine Spielrunde gilt als gewonnen, wenn mehr als die Hälfte der Fragen richtig beantwortet wird.<br>Die 4 Antwortmöglichkeiten sind bei jeder Frage nach dem Zufallsprinzip angeordnet.<br>Gerhard wählt, ohne die Fragen zu lesen, bei einer bestimmten Spielrunde jedes Mal die erste Antwortmöglichkeit aus.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit, dass Gerhard diese Spielrunde gewinnt.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'Wahrscheinlichkeit')],
 grade:a=>{const v=numP((a.v||[])[0]);if(Math.abs(v-0.10352)<0.0006)return ok('Richtig: P(X ≥ 3) ≈ 0,1035.');if(Math.abs(v-0.0879)<0.001)return no('Das ist P(X = 3). „Mehr als die Hälfte“ heißt 3, 4 oder 5 richtig.');if(Math.abs(v-0.3672)<0.001)return no('Das ist P(X ≥ 2). Mehr als die Hälfte von 5 ist mindestens 3.');return no('Noch nicht. Binomialverteilung mit n = 5, p = 0,25, gesucht P(X ≥ 3).')},
 hints:['Jede Frage: Trefferwahrscheinlichkeit '+fr(1,4)+'.','Mehr als die Hälfte von 5: mindestens 3.'],sol:'P(X ≥ 3) ≈ 0,1035 (rund 10,35 %)',
 expl:'X ~ B(5; 0,25). P(X ≥ 3) = P(3) + P(4) + P(5) = 0,0879 + 0,0146 + 0,0010 ≈ 0,1035.'}]});

window.T1_2024_05=T1;
})();
/* Maturatrainer · Probematura Haupttermin 7. Mai 2024, Teil 2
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
const vecIn=(lab,id)=>[IN('<span class="b6">'+lab+' (</span>','',56,id+'1'),IN('<span class="b6">|</span>','',56,id+'2'),IN('<span class="b6">|</span>','<span class="b6">)</span>',56,id+'3')];
const onLine=(v,P0,D)=>{const Q=v.slice(0,3),R=v.slice(3);const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const z=c=>c.every(x=>Math.abs(x)<1e-6);return {par:z(cr(R,D))&&R.some(x=>x),on:z(cr([Q[0]-P0[0],Q[1]-P0[1],Q[2]-P0[2]],D))}};
const gdark=(W,H,o)=>P(Object.assign({W:640,H:300,l:50,r:16,t:16,b:30},o));

/* ================= 25 Bogenschießen ================= */
function fig25b(){let s='<path d="M60 100 L330 30 L330 170 Z" fill="none" stroke="'+INK+'" stroke-width="1.6"/>'+ln(60,100,330,100,INK,1.2,'5 4')+ln(330,30,330,170,INK,3);
 s+='<path d="M100 89.6 A 42 42 0 0 1 100 110.4" fill="none" stroke="'+INK+'"/><path d="M150 76.7 A 92 92 0 0 1 152 100" fill="none" stroke="'+INK+'"/>'+tx(110,104,'α',{it:1,fs:12})+tx(158,92,'α/2',{it:1,fs:11})+tx(230,94,'r',{it:1,fs:12})+tx(342,104,'h',{it:1,fs:12})+tx(42,128,'Auge',{fs:10})+'<path d="M318 100 v-10 h10" fill="none" stroke="'+INK+'"/>';
 return box(380,190,s,'Sehwinkel α, Entfernung r und Größe h')}
T2.push({nr:25,teil:2,title:'Bogenschießen',intro:'Auf dem Gelände einer bestimmten 3-D-Bogenschießanlage wird mit Pfeil und Bogen auf Figuren geschossen.',items:[
{id:'25a1',label:'a1',type:'input',gk:'AG 3.4*',
 q:'Paul schießt einen Pfeil auf eine Figur. Die Flugbahn der Pfeilspitze vom Start im Punkt S zum Ziel im Punkt Z kann durch die Gerade g modelliert werden.<br>Es gilt: S = (0 | 0 | 1,8), Z = (–5 | 7 | 8,5)<br><br><b>1)</b> Stellen Sie eine Gleichung von g in Parameterdarstellung auf.',
 fields:[...vecIn('g: X =','p'),...vecIn('+ t ·','v')],
 grade:a=>{const v=(a.v||[]).map(numP);if(v.length<6||v.some(isNaN))return no('Bitte alle sechs Koordinaten eintragen.');const r=onLine(v,[0,0,1.8],[-5,7,6.7]);if(r.par&&r.on)return ok('Richtig: g: X = (0 | 0 | 1,8) + t · (–5 | 7 | 6,7) oder gleichwertig.');if(r.on&&v[5]===8.5)return no('Der Richtungsvektor ist Z – S, nicht Z. Die z-Koordinate: 8,5 – 1,8 = 6,7.');if(r.par)return no('Die Richtung stimmt. Als Punkt S oder Z nehmen.');if(r.on)return no('Der Punkt stimmt. Richtung: Z – S.');return no('Noch nicht. Punkt S, Richtung Z – S.')},
 hints:['Aufpunkt: S.','Richtungsvektor: '+OM.vec('SZ')+' = Z – S.'],sol:'g: X = (0 | 0 | 1,8) + t · (–5 | 7 | 6,7) mit t ∈ ℝ',expl:'Z – S = (–5 – 0 | 7 – 0 | 8,5 – 1,8) = (–5 | 7 | 6,7). Jede Darstellung mit einem Punkt von g und einem Vielfachen dieses Vektors ist richtig.',
 walk:()=>[{t:'Händisch',html:'<h3>Punkt und Richtung</h3>'+HANDBTNS,fig:handStep([['S = (0 | 0 | 1,8)','Aufpunkt'],['Z – S = (–5 | 7 | 8,5 – 1,8)','Spitze minus Schaft'],['= (–5 | 7 | 6,7)',''],['g: X = (0 | 0 | 1,8) + t · (–5 | 7 | 6,7)','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['S := (0, 0, 1.8)',''],['Z := (-5, 7, 8.5)',''],['Z - S','(-5, 7, 6.7)']],['Punkte im Raum mit drei Koordinaten.','','Richtungsvektor.'])}]},
{id:'25b1',label:'b1',type:'input',gk:'AG 4.1*',
 q:'Lara sieht eine bestimmte Figur unter dem Sehwinkel α. In der nachstehenden nicht maßstabgetreuen Abbildung ist der Zusammenhang zwischen dem Sehwinkel α, der Entfernung r und der Größe h dargestellt.'+fig25b()+'<b>1)</b> Stellen Sie unter Verwendung von α und r eine Formel zur Berechnung von h auf.',
 fields:[IN('<span class="b6">h =</span>','',220,'Formel für h',{text:1,ph:'mit α und r'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/α/g,'w').replace(/°/g,'*pi/180');const f=Ex(s,['r','w']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie r und α.');const Tt=[{r:5,w:0.3},{r:12,w:0.5},{r:20,w:0.9}],chk=g=>Tt.every(V=>Math.abs(f(V)-g(V))<1e-6*Math.max(1,g(V)));
   if(chk(V=>2*V.r*Math.tan(V.w/2)))return ok('Richtig: h = 2 · r · tan(α/2).');if(chk(V=>V.r*Math.tan(V.w/2)))return no('Das ist nur die halbe Figur. h ist doppelt so groß.');if(chk(V=>2*V.r*Math.tan(V.w))||chk(V=>V.r*Math.tan(V.w)))return no('Im rechtwinkeligen Dreieck liegt nur α/2.');if(chk(V=>2*V.r*Math.sin(V.w/2)))return no('r ist die Ankathete, nicht die Hypotenuse: tan statt sin.');return no('Noch nicht. tan(α/2) = (h/2) : r.')},
 hints:['Die gestrichelte Linie teilt das Dreieck in zwei rechtwinkelige Hälften.','tan('+fr('α',2)+') = '+fr('h/2','r')+'.'],sol:'h = 2 · r · tan('+fr('α',2)+')',expl:'Im halben Dreieck ist r die Ankathete und h/2 die Gegenkathete von α/2. Also h/2 = r · tan(α/2) und h = 2 · r · tan(α/2).',
 walk:()=>[{t:'Halbieren',html:'<h3>Rechtwinkeliges Dreieck</h3><p>Die Symmetrieachse halbiert α und h.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(1600,k=>{let s=ln(80,150,520,40,NE,2)+ln(80,150,520,260,NE,2)+ln(520,40,520,260,NE,3)+ln(80,150,520,150,NE,1.5,'5 4');if(k>.2)s+='<path d="M80 150 L520 150 L520 40 Z" fill="rgba(92,225,230,.18)" stroke="'+CY+'" stroke-width="2.4"/>'+T(300,172,'r',CY,{a:'middle'})+T(532,100,'h/2',CY);if(k>.55)s+='<path d="M150 150 A 70 70 0 0 0 148 132" fill="none" stroke="'+AM+'" stroke-width="2.4"/>'+T(160,140,'α/2',AM);el.innerHTML=SV('Halbes Dreieck',s,300)});go();return go}},
  {t:'Händisch',html:'<h3>Tangens</h3>'+HANDBTNS,fig:handStep([['tan(α/2) = (h/2) : r','Gegenkathete durch Ankathete'],['h/2 = r · tan(α/2)','mal r'],['h = 2 · r · tan(α/2)','mal 2']])}]},
{id:'25c1',label:'c1',type:'input',gk:'WS 2.3*',
 q:'Paul schießt beim Training auf die 3 Ziele A, B und C. Er trifft diese bei jedem Schuss unabhängig von jedem anderen Schuss mit den in der nachstehenden Tabelle angeführten Wahrscheinlichkeiten.<table class="tbl"><tr><th>Ziel</th><td>A</td><td>B</td><td>C</td></tr><tr><th>Wahrscheinlichkeit</th><td>'+fr(2,5)+'</td><td>'+fr(7,10)+'</td><td>'+fr(1,4)+'</td></tr></table>Paul schießt nacheinander jeweils 1-mal auf die 3 Ziele A, B und C.<br><br><b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass Paul mindestens 1 dieser 3 Ziele trifft.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'Wahrscheinlichkeit')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,0.865,0.0015))return ok('Richtig: 1 – 0,6 · 0,3 · 0,75 = 0,865.');if(tol(v,0.07,0.002))return no('Das ist „alle drei getroffen“.');if(tol(v,0.93,0.002))return no('1 – P(alle drei) ist „nicht alle drei“. Gesucht: 1 – P(keines).');if(tol(v,0.135,0.002))return no('Das ist P(kein Treffer). Davon das Gegenereignis.');return no('Noch nicht. Gegenereignis: kein Ziel getroffen.')},
 hints:['Gegenereignis: alle drei verfehlt.','P(verfehlt) = '+fr(3,5)+', '+fr(3,10)+', '+fr(3,4)+'.'],sol:'P = 1 – '+fr(3,5)+' · '+fr(3,10)+' · '+fr(3,4)+' = 0,865',expl:'Alle drei zu verfehlen hat die Wahrscheinlichkeit 0,6 · 0,3 · 0,75 = 0,135. „Mindestens einer“ ist das Gegenteil: 0,865.',
 walk:()=>[{t:'Händisch',html:'<h3>Gegenereignis</h3>'+HANDBTNS,fig:handStep([['P(kein Treffer) = 3/5 · 3/10 · 3/4','unabhängig: multiplizieren'],['= 0,135',''],['P(mind. 1 Treffer) = 1 – 0,135 = 0,865','']])}]},
{id:'25c2',label:'c2',type:'input',gk:'WS 3.2*',
 q:'Paul schießt 10-mal auf das Ziel A. Die binomialverteilte Zufallsvariable X gibt dabei die Anzahl der Treffer an.<br><br><b>2)</b> Ermitteln Sie den Erwartungswert E(X).',
 fields:[IN('<span class="b6">E(X) =</span>','',80,'E(X)')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,4,1e-9))return ok('Richtig: 10 · 0,4 = 4.');if(tol(v,0.4,1e-9))return no('Das ist die Trefferwahrscheinlichkeit pro Schuss.');return no('Noch nicht. E(X) = n · p.')},
 hints:['E(X) = n · p.'],sol:'E(X) = 10 · '+fr(2,5)+' = 4',expl:'Bei 10 Schüssen mit Trefferwahrscheinlichkeit 0,4 erwartet man im Mittel 4 Treffer.',
 walk:()=>[{t:'Händisch',html:'<h3>n · p</h3>'+HANDBTNS,fig:handStep([['n = 10, p = 2/5',''],['E(X) = 10 · 0,4 = 4','']])}]}
]});

/* ================= 26 Bungee-Jumping ================= */
const h26=t=>45*(Math.exp(-0.03*t)*Math.cos(Math.PI*t/6)+1);
const figH=(el,extra)=>{const pl=gdark(0,0,{x0:0,x1:20,y0:0,y1:95});const go=()=>anim(1800,k=>{let s=pl.axes([2,4,6,8,10,12,14,16,18,20],[10,20,30,40,50,60,70,80,90],'t in s','h(t) in m')+'<path d="'+pl.path(h26,0,Math.max(0.1,20*Math.min(1,k*1.4)),400)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';if(k>.7)s+=extra(pl);el.innerHTML=SV('Höhe h(t)',s)});go();return go};
T2.push({nr:26,teil:2,title:'Bungee-Jumping',intro:'Bungee-Jumping ist eine Extremsportart, bei der man von einer Absprungplattform in großer Höhe an einem elastischen Seil befestigt in die Tiefe springt.',items:[
{id:'26a1',label:'a1',type:'input',gk:'FA 1.4*',
 q:'Sabine unternimmt einen Bungeesprung. Dabei schwingt sie am Seil mehrmals auf und ab. Ihre Höhe über dem Boden in Abhängigkeit von der Zeit t wird modellhaft durch die Funktion h: ℝ<sub>0</sub><sup>+</sup> → ℝ<sup>+</sup> beschrieben.<div class="formula">h(t) = a · (e<sup>–0,03 · t</sup> · cos('+fr('π','6')+' · t) + 1)</div>t … Zeit nach dem Absprung in s<br>h(t) … Höhe über dem Boden zum Zeitpunkt t in m<br>a … positiver Parameter<br>Zum Zeitpunkt t = 0 springt Sabine von der Absprungplattform in 90 m Höhe über dem Boden in die Tiefe.<br><br><b>1)</b> Berechnen Sie den Parameter a.',
 fields:[IN('<span class="b6">a =</span>','',80,'a')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,45,1e-9))return ok('Richtig: h(0) = 2a = 90.');if(tol(v,90,1e-9))return no('Bei t = 0 ist die Klammer 1 + 1 = 2.');return no('Noch nicht. Setzen Sie t = 0 ein.')},
 hints:['h(0) = 90.','e<sup>0</sup> = 1 und cos(0) = 1.'],sol:'a = 45',expl:'h(0) = a · (1 · 1 + 1) = 2a = 90, also a = 45.',
 walk:()=>[{t:'Händisch',html:'<h3>t = 0 einsetzen</h3>'+HANDBTNS,fig:handStep([['h(0) = a · (e<sup>0</sup> · cos(0) + 1)',''],['= a · (1 + 1) = 2a',''],['2a = 90 ⇒ a = 45','']])}]},
{id:'26a2',label:'a2',type:'input',gk:'FA 1.6*',
 q:'Die gesamte Zeitdauer, in der sich Sabine während des Bungeesprungs in einer Höhe von mehr als 70 m über dem Boden befindet, wird mit d bezeichnet.<br><br><b>2)</b> Ermitteln Sie d in Sekunden.',
 fields:[IN('<span class="b6">d ≈</span>','s',80,'d')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,4.289,0.02))return ok('Richtig: d = 1,803 + (13,150 – 10,664) ≈ 4,29 s.');if(tol(v,1.803,0.02))return no('Nach dem ersten Abtauchen kommt Sabine noch einmal über 70 m.');if(tol(v,2.486,0.02))return no('Der Anfang [0; 1,8] gehört auch dazu.');if(tol(v,11.36,0.05))return no('Dazwischen ist sie unter 70 m. Nur die Zeiten darüber zählen.');return no('Noch nicht. h(t) = 70 hat drei Lösungen.')},
 hints:['Lösen Sie h(t) = 70 mit Technologie.','Über 70 m: von 0 bis t<sub>1</sub> und von t<sub>2</sub> bis t<sub>3</sub>.'],sol:'d = t<sub>1</sub> + (t<sub>3</sub> – t<sub>2</sub>) ≈ 1,803 + 2,486 ≈ 4,29 s',expl:'h(t) = 70 gilt bei t ≈ 1,803, 10,664 und 13,150. Danach bleibt Sabine unter 70 m, weil die Schwingung abklingt. Über 70 m ist sie am Anfang und kurz beim ersten Hochschwingen.',
 walk:()=>[{t:'Grafik',html:'<h3>Wann über 70 m?</h3><button class="btn sec sm" data-replay>Nochmal</button>',fig:el=>figH(el,pl=>'<line x1="'+pl.sx(0)+'" y1="'+pl.sy(70)+'" x2="'+pl.sx(20)+'" y2="'+pl.sy(70)+'" stroke="'+NE+'" stroke-dasharray="5 4"/>'+[[0,1.803],[10.664,13.150]].map(([a,b])=>'<line x1="'+pl.sx(a)+'" y1="'+pl.sy(70)+'" x2="'+pl.sx(b)+'" y2="'+pl.sy(70)+'" stroke="'+AM+'" stroke-width="7"/>').join('')+T(pl.sx(13.3),pl.sy(70)-10,'1,803 + 2,486',AM))},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['h(t) := 45*(exp(-0.03t)*cos(π/6*t) + 1)',''],['NLöse(h(t) = 70, t = 2)','{t = 1.803}'],['NLöse(h(t) = 70, t = 10)','{t = 10.664}'],['NLöse(h(t) = 70, t = 13)','{t = 13.150}'],['1.803 + (13.150 - 10.664)','4.289']],['','Startwerte aus dem Graphen.','','','Zeiten über 70 m addieren.'])}]},
{id:'26a3',label:'a3',type:'input',gk:'AN 3.3*',
 q:'Nach Erreichen des tiefsten Punktes wird Sabine vom Seil wieder nach oben gezogen, bevor sie erneut fällt.<br><br><b>3)</b> Berechnen Sie, wie viele Meter Sabine dabei nach oben gezogen wird.',
 fields:[IN('<span class="b6">≈</span>','m',90,'Höhenunterschied')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,69.1,0.15))return ok('Richtig: 76,45 – 7,35 ≈ 69,1 m.');if(tol(v,7.35,0.1)||tol(v,76.45,0.1))return no('Das ist nur ein Extremwert. Gesucht ist der Unterschied von Tief- und Hochpunkt.');if(tol(v,82.65,0.15))return no('Sabine kommt nicht mehr auf 90 m. Nehmen Sie den nächsten Hochpunkt.');return no('Noch nicht. h′(t) = 0: Tiefpunkt bei t ≈ 5,89, Hochpunkt bei t ≈ 11,89.')},
 hints:['Tiefster Punkt: erstes lokales Minimum von h.','Danach: nächstes lokales Maximum. Differenz der Höhen.'],sol:'76,446 – 7,351 ≈ 69,1 m',expl:'h′(t) = 0 liefert T ≈ (5,891 | 7,351) und H ≈ (11,891 | 76,446). Der Höhenunterschied ist 69,1 m.',
 walk:()=>[{t:'Grafik',html:'<h3>Tief- und Hochpunkt</h3><button class="btn sec sm" data-replay>Nochmal</button>',fig:el=>figH(el,pl=>'<circle cx="'+pl.sx(5.891)+'" cy="'+pl.sy(7.351)+'" r="6" fill="'+AM+'"/><circle cx="'+pl.sx(11.891)+'" cy="'+pl.sy(76.446)+'" r="6" fill="'+AM+'"/><line x1="'+pl.sx(11.891)+'" y1="'+pl.sy(7.351)+'" x2="'+pl.sx(11.891)+'" y2="'+pl.sy(76.446)+'" stroke="'+AM+'" stroke-width="2.5"/><line x1="'+pl.sx(5.891)+'" y1="'+pl.sy(7.351)+'" x2="'+pl.sx(11.891)+'" y2="'+pl.sy(7.351)+'" stroke="'+NE+'" stroke-dasharray="4 4"/>'+T(pl.sx(12.3),pl.sy(42),'69,1 m',AM))},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['NLöse(h\'(t) = 0, t = 6)','{t = 5.891}'],['NLöse(h\'(t) = 0, t = 12)','{t = 11.891}'],['h(11.891) - h(5.891)','69.096']],['Tiefpunkt.','Nächster Hochpunkt.','Höhenunterschied in m.'])}]},
{id:'26a4',label:'a4',type:'lueck',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Zum Zeitpunkt t<sub>1</sub> ist Sabines (vertikale) Fallgeschwindigkeit maximal.<br><br><b>4)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für den Zeitpunkt t<sub>1</sub> gilt {1}; die Fallgeschwindigkeit kann mit {2} berechnet werden.',g1:['h″(t<sub>1</sub>) &gt; 0','h″(t<sub>1</sub>) &lt; 0','h″(t<sub>1</sub>) = 0'],g2:['h(t<sub>1</sub>)','| h′(t<sub>1</sub>) |','∫<sub>0</sub><sup>t<sub>1</sub></sup> h(t) dt'],ans:[2,1],
 hints:['Geschwindigkeit = h′. Wo ist h′ extremal?','Beim Fallen ist h′ negativ, die Fallgeschwindigkeit ist der Betrag.'],sol:'① h″(t<sub>1</sub>) = 0 &nbsp; ② | h′(t<sub>1</sub>) |',
 expl:'Die Geschwindigkeit ist h′. Ihr Extremum liegt dort, wo ihre Ableitung h″ null ist: eine Wendestelle von h (NEW). Beim Fallen ist h′ negativ, deshalb der Betrag.',
 walk:()=>[{t:'NEW',html:'<h3>Eine Ebene tiefer</h3>'+HANDBTNS,fig:handStep([['v(t) = h′(t)','Geschwindigkeit'],['v extremal ⇒ v′(t<sub>1</sub>) = h″(t<sub>1</sub>) = 0','Wendestelle von h'],['Fallen: h′(t<sub>1</sub>) &lt; 0','Betrag: | h′(t<sub>1</sub>) |']])}]}
]});

/* ================= 27 Taschenlampen ================= */
function fig27(){const pl=P({W:420,H:260,x0:-1.2,x1:22,y0:-6.2,y1:6.5,l:8,r:8,t:8,b:8});let s=pl.axes([20],[],'x in cm','y in cm',true);
 let d='';for(let y=-5.6;y<=5.61;y+=0.2)d+=(d?'L':'M')+pl.sx(y*y/10).toFixed(1)+' '+pl.sy(y).toFixed(1);s+='<path d="'+d+'" fill="none" stroke="#666" stroke-width="3"/>'+ln(pl.sx(2.5),pl.sy(-5.6),pl.sx(2.5),pl.sy(5.6),INK,1,'4 3')+ln(pl.sx(20),pl.sy(-6),pl.sx(20),pl.sy(6.3),INK,2);
 const yP=Math.sqrt(5),Pp=[0.5,yP],Q=[1.6,4];s+=ln(pl.sx(2.5),pl.sy(0),pl.sx(Pp[0]),pl.sy(Pp[1]),INK,1.6)+ln(pl.sx(2.5),pl.sy(0),pl.sx(Q[0]),pl.sy(Q[1]),INK,1.6)+ln(pl.sx(Pp[0]),pl.sy(Pp[1]),pl.sx(20),pl.sy(Pp[1]),INK,1.6)+ln(pl.sx(Q[0]),pl.sy(Q[1]),pl.sx(20),pl.sy(Q[1]),INK,1.6);
 s+=[['L',2.5,0,4,14],['P',Pp[0],Pp[1],-12,-4],['Q',Q[0],Q[1],-12,-4],['A',20,yP,6,4],['B',20,Q[1],6,4]].map(([l,x,y,dx,dy])=>'<circle cx="'+pl.sx(x)+'" cy="'+pl.sy(y)+'" r="3" fill="'+INK+'"/>'+tx(pl.sx(x)+dx,pl.sy(y)+dy,l,{it:1,fs:12})).join('')+tx(pl.sx(10),pl.sy(yP)-4,'m',{it:1})+tx(pl.sx(10),pl.sy(4)-4,'n',{it:1})+tx(pl.sx(3.4),pl.sy(5.9),'Reflektor',{fs:10})+tx(pl.sx(20)+6,pl.sy(-5),'Wand',{fs:10});
 return box(420,260,s,'Querschnitt der Taschenlampe')}
T2.push({nr:27,teil:2,title:'Taschenlampen',intro:'Ein Betrieb produziert und verkauft Taschenlampen.',items:[
{id:'27a1',label:'a1',type:'input',gk:'AG 4.1*',
 q:'Der vordere Teil einer bestimmten Taschenlampe besteht aus der punktförmigen Lichtquelle L und einem Reflektor, der die Lichtquelle umgibt.<br>Der Querschnitt des vorderen Teiles dieser Taschenlampe ist in der nachstehenden nicht maßstabgetreuen Abbildung in einem Koordinatensystem modellhaft dargestellt.'+fig27()+'Zwei geradlinige Lichtstrahlen gehen von der Lichtquelle L aus und werden in den Punkten P und Q vom Reflektor parallel zur x-Achse auf eine Wand umgelenkt. Dort treffen sie in den Punkten A und B auf.<br>L = (2,5 | 0)<br>'+'<span style="text-decoration:overline">LP</span> = 3 cm und <span style="text-decoration:overline">LQ</span> = 4,1 cm<br>A = (20 | y<sub>A</sub>) und B = (20 | y<sub>B</sub>)<br>m = 19,5 cm<br>Es gilt: <span style="text-decoration:overline">LP</span> + m = <span style="text-decoration:overline">LQ</span> + n<br><br><b>1)</b> Berechnen Sie y<sub>B</sub>.',
 fields:[IN('<span class="b6">y<sub>B</sub> =</span>','cm',80,'yB')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,4,0.01))return ok('Richtig: y_B = 4 cm.');if(tol(v,18.4,0.01))return no('Das ist n. Damit kennen Sie die x-Koordinate von Q: 20 – 18,4 = 1,6.');if(tol(v,4.1,0.01))return no('LQ ist schräg. y_B ist nur der senkrechte Anteil.');return no('Noch nicht. Zuerst n, dann Pythagoras im Dreieck mit LQ.')},
 hints:['Aus 3 + 19,5 = 4,1 + n folgt n = 18,4.','Q hat die x-Koordinate 20 – 18,4 = 1,6. Waagrechter Abstand zu L: 0,9.'],sol:'y<sub>B</sub> = √(4,1<sup>2</sup> – 0,9<sup>2</sup>) = 4 cm',
 expl:'n = 18,4 cm, also liegt Q bei x = 1,6, 0,9 cm links von L. LQ ist die Hypotenuse: y<sub>B</sub> = √(16,81 – 0,81) = 4. (Der Reflektor ist eine Parabel mit Brennpunkt L. Darum sind alle Lichtwege gleich lang.)',
 walk:()=>[{t:'n',html:'<h3>Gleich lange Wege</h3>'+HANDBTNS,fig:handStep([['3 + 19,5 = 4,1 + n','Angabe'],['n = 18,4','']])},
  {t:'Pythagoras',html:'<h3>Rechtwinkeliges Dreieck bei L</h3><button class="btn sec sm" data-replay>Nochmal</button>',fig:el=>{const go=()=>anim(1600,k=>{const X=x=>120+x*120,Y=y=>250-y*50;let s=ln(X(-0.5),Y(0),X(3.5),Y(0),NE,1.2)+'<circle cx="'+X(2.5)+'" cy="'+Y(0)+'" r="5" fill="'+NE+'"/>'+T(X(2.5)+8,Y(0)+18,'L',TX)+'<circle cx="'+X(1.6)+'" cy="'+Y(4)+'" r="5" fill="'+NE+'"/>'+T(X(1.6)-20,Y(4),'Q',TX);
   if(k>.15)s+='<path d="M'+X(2.5)+' '+Y(0)+' L'+X(1.6)+' '+Y(4)+' L'+X(1.6)+' '+Y(0)+' Z" fill="rgba(92,225,230,.15)" stroke="'+CY+'" stroke-width="2.4"/>'+T(X(2.2),Y(2.2),'4,1',CY)+T(X(2.05),Y(0)+20,'0,9',CY,{a:'middle'});if(k>.55)s+=T(X(1.6)-12,Y(2),'y_B = √(4,1² – 0,9²) = 4',AM,{a:'end'});el.innerHTML=SV('Pythagoras',s,290)});go();return go}},
  {t:'Händisch',html:'<h3>Rechnen</h3>'+HANDBTNS,fig:handStep([['x<sub>Q</sub> = 20 – 18,4 = 1,6','Q liegt links von L'],['Δx = 2,5 – 1,6 = 0,9',''],['y<sub>B</sub> = √(4,1² – 0,9²) = √16 = 4','B hat dieselbe Höhe wie Q']])}]},
{id:'27b1',label:'b1',type:'zuord',gk:'WS 2.3*',pm:'[0 / ½ / 1 P.]',
 q:'Bei der Kontrolle einer Lieferung werden Taschenlampen auf die Fehler F<sub>1</sub>, F<sub>2</sub> und F<sub>3</sub> hin überprüft. Diese 3 Fehler treten unabhängig voneinander auf.<table class="tbl"><tr><th>Fehler</th><th>Beschreibung</th><th>Wahrscheinlichkeit</th></tr><tr><td>F<sub>1</sub></td><td>Die Taschenlampe ist defekt.</td><td>p<sub>1</sub></td></tr><tr><td>F<sub>2</sub></td><td>Die Taschenlampe hat die falsche Farbe.</td><td>0,02</td></tr><tr><td>F<sub>3</sub></td><td>Die Taschenlampe hat keine Aufbewahrungstasche.</td><td>0,01</td></tr></table>Eine Taschenlampe wird nach dem Zufallsprinzip ausgewählt und überprüft.<br><br><b>1)</b> Ordnen Sie den vier Ereignissen jeweils die auf jeden Fall zutreffende Wahrscheinlichkeit aus A bis F zu.',
 rows:[['Die Taschenlampe ist defekt und hat die falsche Farbe.','C'],['Die Taschenlampe hat die richtige Farbe.','A'],['Die Taschenlampe ist nicht defekt, sie hat die richtige Farbe und sie hat keine Aufbewahrungstasche.','F'],['Die Taschenlampe weist mindestens 1 dieser 3 Fehler auf.','B']],
 opts:[['A','0,98'],['B','1 – (1 – p<sub>1</sub>) · 0,98 · 0,99'],['C','p<sub>1</sub> · 0,02'],['D','1 – p<sub>1</sub> · 0,02 · 0,01'],['E','p<sub>1</sub> · 0,02 · 0,01'],['F','(1 – p<sub>1</sub>) · 0,98 · 0,01']],
 hints:['„nicht defekt“: 1 – p<sub>1</sub>; „richtige Farbe“: 0,98; „keine Tasche“: 0,01.','„mindestens 1 Fehler“: 1 minus „kein Fehler“.'],sol:'C, A, F, B',
 expl:'Unabhängige Ereignisse werden multipliziert. Bei „keine Aufbewahrungstasche“ ist der Fehler eingetreten, also 0,01. „Mindestens ein Fehler“ ist das Gegenereignis von „fehlerfrei“: (1 – p<sub>1</sub>) · 0,98 · 0,99. D und E bleiben übrig.',
 walk:()=>[{t:'Bausteine',html:'<h3>Eintreten oder nicht</h3>'+HANDBTNS,fig:handStep([['defekt: p<sub>1</sub>, nicht defekt: 1 – p<sub>1</sub>',''],['falsche Farbe: 0,02, richtige: 0,98',''],['keine Tasche (Fehler): 0,01, mit Tasche: 0,99',''],['mind. 1 Fehler = 1 – P(fehlerfrei)','B']])}]},
{id:'27c1',label:'c1',type:'input',gk:'AN 3.1*',
 q:'Die Gesamtkosten für die Herstellung der Taschenlampen in Abhängigkeit von der Produktionsmenge x können durch die differenzierbare Kostenfunktion K modelliert werden.<br>x … Produktionsmenge in Mengeneinheiten (ME)<br>K(x) … Gesamtkosten bei der Produktionsmenge x in Geldeinheiten (GE)<br>Die zugehörige Grenzkostenfunktion K′ hat die Funktionsgleichung K′(x) = 0,33 · x<sup>2</sup> – 1,8 · x + 3.<br>Es gilt: K(1) = 44,21<br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von K auf.',
 fields:[IN('<span class="b6">K(x) =</span>','',260,'Term für K(x)',{text:1,ph:'z. B. 2·x^3 – 5·x + 9'})],
 grade:a=>{const f=Ex((a.v||[])[0],['x']);if(!f)return no('Den Term kann ich nicht lesen.');const K=x=>0.11*x*x*x-0.9*x*x+3*x,Tt=[0,1,2.5,6];if(Tt.every(x=>Math.abs(f({x})-(K(x)+42))<1e-6))return ok('Richtig: K(x) = 0,11x³ – 0,9x² + 3x + 42.');if(Tt.every(x=>Math.abs(f({x})-f({x:0})-K(x))<1e-6))return no('Die Stammfunktion stimmt. Die Konstante folgt aus K(1) = 44,21.');if(Tt.every(x=>Math.abs(f({x})-(0.66*x-1.8))<1e-6))return no('Das ist die Ableitung von K′. Gesucht ist eine Stammfunktion.');return no('Noch nicht. K ist eine Stammfunktion von K′.')},
 hints:['K(x) = 0,11x<sup>3</sup> – 0,9x<sup>2</sup> + 3x + C.','C aus K(1) = 44,21.'],sol:'K(x) = 0,11 · x<sup>3</sup> – 0,9 · x<sup>2</sup> + 3 · x + 42',expl:'Integrieren gibt 0,11x<sup>3</sup> – 0,9x<sup>2</sup> + 3x + C. K(1) = 0,11 – 0,9 + 3 + C = 2,21 + C = 44,21, also C = 42 (Fixkosten).',
 walk:()=>[{t:'Händisch',html:'<h3>Integrieren, dann C</h3>'+HANDBTNS,fig:handStep([['K(x) = 0,33 · x³/3 – 1,8 · x²/2 + 3x + C','Stammfunktion'],['= 0,11x³ – 0,9x² + 3x + C',''],['K(1) = 2,21 + C = 44,21','C = 42']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Integral(0.33x^2 - 1.8x + 3)','0.11x³ - 0.9x² + 3x + c₁'],['Löse(0.11 - 0.9 + 3 + c = 44.21, c)','{c = 42}']],['GeoGebra hängt die Konstante c₁ an.','Bedingung K(1) = 44,21.'])}]},
{id:'27c2',label:'c2',type:'input',gk:'AN 1.3*',
 q:'Im Folgenden wird angenommen, dass jede produzierte Taschenlampe auch verkauft wird.<br>Der Erlös aus dem Verkauf dieser Taschenlampen in Abhängigkeit von der Produktionsmenge x kann durch die Funktion E modelliert werden.<div class="formula">E(x) = a · x</div>x … Produktionsmenge in ME<br>E(x) … Erlös bei der Produktionsmenge x in GE<br>a … Preis in GE/ME<br>Der Gewinn wird durch die Gewinnfunktion G modelliert (x in ME, G(x) in GE).<br>Das Betriebsziel ist, bei einer Produktion und einem Verkauf von 5 ME Taschenlampen einen Gewinn von mindestens 100 GE zu erzielen.<br><br><b>2)</b> Berechnen Sie den kleinstmöglichen Preis, mit dem dieses Betriebsziel erreicht wird.',
 fields:[IN('<span class="b6">a ≈</span>','GE/ME',90,'Preis')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,29.65,0.006))return ok('Richtig: 5a – 48,25 = 100, a = 29,65.');if(tol(v,20,1e-6))return no('Die Kosten fehlen: Gewinn = Erlös – Kosten.');if(tol(v,148.25,0.01))return no('Das ist der nötige Erlös für 5 ME. Pro ME: durch 5.');return no('Noch nicht. G(5) = 5a – K(5) ≥ 100 mit K(5) = 48,25.')},
 hints:['G(x) = a · x – K(x).','K(5) = 48,25.'],sol:'a = 29,65 GE/ME',expl:'K(5) = 13,75 – 22,5 + 15 + 42 = 48,25. Aus 5a – 48,25 ≥ 100 folgt a ≥ 29,65.',
 walk:()=>[{t:'Händisch',html:'<h3>Ungleichung</h3>'+HANDBTNS,fig:handStep([['G(5) = 5a – K(5) ≥ 100',''],['K(5) = 0,11 · 125 – 0,9 · 25 + 15 + 42 = 48,25',''],['5a ≥ 148,25 ⇒ a ≥ 29,65','']])}]}
]});

/* ================= 28 Belastungstests ================= */
const P28=t=>t<=0?100:100+20*(Math.ceil(t/3)-1);
function fig28(){const pl=P({W:420,H:300,x0:-1.5,x1:45,y0:-10,y1:410,l:30,r:8,t:8,b:20});let s='';for(let x=0;x<=42;x+=3)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(400),GRID,1);for(let y=100;y<=400;y+=20)s+=ln(pl.sx(0),pl.sy(y),pl.sx(43),pl.sy(y),GRID,1);
 s+=pl.axes([3,6,9,12,15,18,21,24,27,30,33,36,39,42],[100,140,180,220,260,300,340,380],'t in min','P(t) in Watt',true);
 for(let k=0;k<15;k++){const a=3*k,b=Math.min(43,3*k+3),y=100+20*k;s+=ln(pl.sx(a),pl.sy(y),pl.sx(b),pl.sy(y),INK,2)+(k?'<circle cx="'+pl.sx(a)+'" cy="'+pl.sy(y)+'" r="3" fill="#fff" stroke="'+INK+'"/>':'')+'<circle cx="'+pl.sx(b)+'" cy="'+pl.sy(y)+'" r="3" fill="'+INK+'"/>'}
 return box(420,300,s+tx(pl.sx(25),pl.sy(285),'P',{it:1,fs:12}),'Leistung P als Treppenfunktion')}
T2.push({nr:28,teil:2,title:'Belastungstests',intro:'Laktat ist ein Stoffwechselprodukt. Bei zunehmender körperlicher Belastung wird mehr Laktat im Körper produziert.<br>Bei Belastungstests werden unter anderem die Herzfrequenz und die Laktatkonzentration im Blut (in mmol/L) gemessen.',items:[
{id:'28a1',label:'a1',type:'input',gk:'AN 4.3*',
 q:'Katharina unterzieht sich einem Belastungstest. Die Belastung wird bei diesem Test schrittweise erhöht, bis Katharina den Test nach 43 min abbricht.<br>Die Funktion P: [0; 43] → ℝ<sup>+</sup>, t ↦ P(t) beschreibt modellhaft die von Katharina erbrachte Leistung in Abhängigkeit von der Zeit t ab Beginn des Belastungstests (t in min, P(t) in Watt).<br>Der Graph von P ist in der nachstehenden Abbildung dargestellt.'+fig28()+'Für die im Zeitintervall [t<sub>A</sub>; t<sub>B</sub>] (in min) verrichtete Arbeit W (in Joule) gilt:<div class="formula">W = 60 · ∫<sub>t<sub>A</sub></sub><sup>t<sub>B</sub></sup> P(t) dt</div><b>1)</b> Berechnen Sie die von Katharina im Zeitintervall [30; 43] verrichtete Arbeit in Joule.',
 fields:[IN('<span class="b6">W =</span>','J',120,'W')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,260400,1))return ok('Richtig: 60 · 4 340 = 260 400 J.');if(tol(v,4340,1))return no('Das Integral stimmt. Mal 60 (Minuten in Sekunden).');if(tol(v,266400,1)||tol(v,4440,1))return no('Auf [42; 43] ist es nur 1 Minute mit 380 W.');return no('Noch nicht. Das Integral ist die Fläche unter der Treppe. Achten Sie auf die Breite jeder Stufe, auch der letzten.')},
 hints:['Das Integral ist die Fläche unter der Treppe von 30 bis 43.','Achtung: P(30) = 280 (Punkt rechts gefüllt), ab 30 gilt 300.'],sol:'W = 60 · [3 · (300 + 320 + 340 + 360) + 380] = 260 400 J',expl:'Von 30 bis 42 sind es vier Stufen zu je 3 Minuten, dann eine Minute mit 380 W. Zusammen 4 340 W · min, mal 60 ergibt Joule.',
 walk:()=>[{t:'Rechtecke',html:'<h3>Fläche unter der Treppe</h3><button class="btn sec sm" data-replay>Nochmal</button>',fig:el=>{const pl=gdark(0,0,{x0:27,x1:44,y0:0,y1:400});const go=()=>anim(2000,k=>{let s=pl.axes([30,33,36,39,42],[100,200,300,400],'t in min','P in W');const R=[[30,33,300],[33,36,320],[36,39,340],[39,42,360],[42,43,380]];R.forEach((r,i)=>{if(k>i*0.18)s+='<rect x="'+pl.sx(r[0])+'" y="'+pl.sy(r[2])+'" width="'+(pl.sx(r[1])-pl.sx(r[0]))+'" height="'+(pl.sy(0)-pl.sy(r[2]))+'" fill="rgba(255,181,71,.3)" stroke="'+AM+'"/>'+T((pl.sx(r[0])+pl.sx(r[1]))/2,pl.sy(r[2]/2),(r[1]-r[0])+'·'+r[2],WH,{a:'middle',fs:11})});el.innerHTML=SV('Rechtecke',s)});go();return go}},
  {t:'Händisch',html:'<h3>Summe mal 60</h3>'+HANDBTNS,fig:handStep([['∫<sub>30</sub><sup>43</sup> P(t) dt = 3 · (300 + 320 + 340 + 360) + 1 · 380','Rechtecke'],['= 3 960 + 380 = 4 340','in W · min'],['W = 60 · 4 340 = 260 400 J','']])}]},
{id:'28a2',label:'a2',type:'input',gk:'FA 1.4*',
 q:'Im Rahmen dieses Belastungstests wird die Laktatkonzentration in Katharinas Blut gemessen.<br>Die Funktion c<sub>1</sub>: [0; 43] → ℝ<sup>+</sup> mit c<sub>1</sub>(t) = 1,13 + 4 · 10<sup>–8</sup> · t<sup>5</sup> beschreibt modellhaft die Laktatkonzentration in Abhängigkeit von der Zeit t ab Beginn des Belastungstests (t in min, c<sub>1</sub>(t) in mmol/L).<br><br><b>2)</b> Ermitteln Sie diejenige Leistung (in Watt) während dieses Belastungstests, bei der eine Laktatkonzentration von 1,95 mmol/L erreicht wird.',
 fields:[IN('<span class="b6">P =</span>','Watt',90,'Leistung')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,280,1e-6))return ok('Richtig: bei t ≈ 28,9 min, also 280 W.');if(tol(v,29,0.2))return no('Das ist der Zeitpunkt. Gesucht ist die Leistung P(28,9…).');if(tol(v,300,1e-6))return no('28,9 liegt noch in der Stufe (27; 30]. Welche Leistung gehört dazu?');return no('Noch nicht. Zuerst c₁(t) = 1,95 lösen, dann P an dieser Stelle ablesen.')},
 hints:['c<sub>1</sub>(t) = 1,95 nach t lösen.','Dann im Graphen von P ablesen.'],sol:'t ≈ 28,9 min, P = 280 W',expl:'4 · 10<sup>–8</sup> · t<sup>5</sup> = 0,82 ⇒ t<sup>5</sup> = 20 500 000 ⇒ t ≈ 28,997. Auf (27; 30] leistet Katharina 280 W.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Schritte</h3>'+HANDBTNS,fig:handStep([['1,13 + 4·10<sup>–8</sup> · t<sup>5</sup> = 1,95',''],['t<sup>5</sup> = 0,82 : (4·10<sup>–8</sup>) = 20 500 000',''],['t = 20 500 000<sup>1/5</sup> ≈ 29,0 min',''],['P(29,0) = 280 W','aus dem Graphen']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['NLöse(1.13 + 4*10^(-8)*t^5 = 1.95, t)','{t = 28.997}']],['Danach P im Graphen ablesen.'])}]},
{id:'28a3',label:'a3',type:'open',gk:'FA 2.3*',rows:3,ph:'Bedeutung der Zahl 2: …  Bedeutung der Zahl 85: …',pm:'[0 / ½ / 1 P.]',
 q:'Bei diesem Belastungstest wird auch Katharinas Herzfrequenz gemessen.<br>Die Funktion H: [0; 43] → ℝ<sup>+</sup> mit H(t) = 2 · t + 85 beschreibt modellhaft die Herzfrequenz in Abhängigkeit von der Zeit t ab Beginn des Belastungstests (t in min, H(t) in Schlägen/min).<br><br><b>3)</b> Beschreiben Sie die Bedeutung der Zahlen 2 und 85 im gegebenen Sachzusammenhang. Geben Sie dabei jeweils die zugehörigen Einheiten an.',
 rub:{min:12,need:3,crit:[{t:'2: Zunahme pro Minute',any:[/(pro|je|jede|in\s*einer)\s*minute[^.]*(zu|steigt|mehr|erhöht|höher|zunimmt)|(steigt|nimmt|erhöht|zunahme)[^.]*(pro|je|jede)\s*minute/i]},{t:'85: zu Beginn',any:[/(beginn|anfang|start|t\s*=\s*0|ruhe|ausgangs)/i]},{t:'Einheit Schläge/min',any:[/schläge?\s*(\/|pro|je)\s*min/i]}],
  flags:[{re:/85\s*(schläge|minuten)?[^.]*(pro\s*minute\s*zu|steigt)/i,msg:'85 ist kein Zuwachs, sondern der Startwert.'}]},
 hints:['Steigung einer linearen Funktion: Änderung pro Einheit von t.','Achsenabschnitt: Wert bei t = 0.'],sol:'2: Die Herzfrequenz nimmt pro Minute um 2 Schläge/min zu. 85: Zu Beginn des Tests beträgt die Herzfrequenz 85 Schläge/min.',expl:'k = 2 ist die Zunahme pro Minute, Einheit (Schläge/min) pro min. d = 85 ist H(0), die Herzfrequenz beim Start. Für jeden richtig beschriebenen Wert mit Einheit gibt es einen halben Punkt.',
 walk:()=>[{t:'k und d',html:'<h3>Deutung</h3>'+HANDBTNS,fig:handStep([['H(t) = 2 · t + 85',''],['k = 2: pro Minute +2 Schläge/min','Steigung'],['d = 85: H(0) = 85 Schläge/min','Startwert']])}]},
{id:'28b1',label:'b1',type:'input',gk:'AN 3.3*',
 q:'Katharina unterzieht sich einem anderen Belastungstest. Dabei wird die Laktatkonzentration in ihrem Blut zu Beginn, während und nach einer intensiven Belastung gemessen.<br>Die Funktion c<sub>2</sub>: [0; 30] → ℝ<sup>+</sup> mit c<sub>2</sub>(t) = 31,2 · (e<sup>–0,066 · t</sup> – e<sup>–0,325 · t</sup>) + 1,13 beschreibt modellhaft die Laktatkonzentration in Abhängigkeit von der Zeit t ab Beginn des Belastungstests (t in min, c<sub>2</sub>(t) in mmol/L).<br>Zum Zeitpunkt t<sub>1</sub> ist die Laktatkonzentration wieder auf die Hälfte des maximal erreichten Wertes abgesunken.<br><br><b>1)</b> Ermitteln Sie t<sub>1</sub>.',
 fields:[IN('<span class="b6">t<sub>1</sub> ≈</span>','min',90,'t1')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,21.1,0.12))return ok('Richtig: t₁ ≈ 21,1 min.');if(tol(v,6.155,0.05))return no('Das ist der Zeitpunkt des Maximums. Gesucht ist der spätere Zeitpunkt mit halbem Wert.');if(tol(v,1.16,0.05))return no('Vor dem Maximum gibt es auch eine Stelle mit halbem Wert. Gemeint ist „wieder abgesunken“, also danach.');return no('Noch nicht. Maximum suchen, dann c₂(t) = Maximum/2 nach dem Maximum lösen.')},
 hints:['Maximum: c<sub>2</sub>′(t) = 0.','Dann c<sub>2</sub>(t) = '+fr('c<sub>max</sub>',2)+' mit t &gt; t<sub>max</sub>.'],sol:'t<sub>max</sub> ≈ 6,155, c<sub>max</sub> ≈ 17,69, t<sub>1</sub> ≈ 21,1 min',expl:'Das Maximum liegt bei t ≈ 6,155 mit c ≈ 17,69 mmol/L. Die Hälfte ist 8,85. Nach dem Maximum wird dieser Wert bei t ≈ 21,1 min erreicht.',
 walk:()=>[{t:'Grafik',html:'<h3>Maximum und Hälfte</h3><button class="btn sec sm" data-replay>Nochmal</button>',fig:el=>{const c=t=>31.2*(Math.exp(-0.066*t)-Math.exp(-0.325*t))+1.13,pl=gdark(0,0,{x0:0,x1:30,y0:0,y1:20});const go=()=>anim(1800,k=>{let s=pl.axes([5,10,15,20,25,30],[5,10,15,20],'t in min','c₂ in mmol/L')+'<path d="'+pl.path(c,0,30*Math.min(1,k*1.5),300)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';if(k>.6)s+='<circle cx="'+pl.sx(6.155)+'" cy="'+pl.sy(17.69)+'" r="6" fill="'+AM+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(8.85)+'" x2="'+pl.sx(30)+'" y2="'+pl.sy(8.85)+'" stroke="'+NE+'" stroke-dasharray="5 4"/><circle cx="'+pl.sx(21.1)+'" cy="'+pl.sy(8.85)+'" r="6" fill="'+AM+'"/>'+T(pl.sx(21.1)+8,pl.sy(8.85)-10,'t₁ ≈ 21,1',AM);el.innerHTML=SV('Laktat',s)});go();return go}},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['c(t) := 31.2*(exp(-0.066t) - exp(-0.325t)) + 1.13',''],['NLöse(c\'(t) = 0, t)','{t = 6.155}'],['NLöse(c(t) = c(6.155)/2, t = 20)','{t = 21.103}']],['','Maximumstelle.','Startwert rechts vom Maximum.'])}]}
]});

window.T2_2024_05=T2;
window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2024-05']={id:'2024-05',date:'07.05.2024',kind:'Haupttermin',tasks:[].concat(window.T1_2024_05.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Haupttermin 07.05.2024 (OpenMath). Aufbau wie o3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const TG=(V,f,x,h,c)=>{const m=(f(x+1e-4)-f(x-1e-4))/2e-4;V.line(x-h,f(x)-m*h,x+h,f(x)+m*h,{c,w:3});V.pt(x,f(x),{c,r:3.5})};
const v15=t=>54.24*(1-Math.exp(-0.191*t)),f16=x=>0.08*x*(7-x),F16=x=>0.08*(3.5*x*x-x*x*x/3),f18=x=>(x-4)*(x-4)/4,g18=x=>4-x/2;
const E={
A1:{viz:h=>B(h,{W:440,H:110,x0:0,x1:9,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zahlengerade',init:V=>{V.line(0.3,1,8.7,1,{an:'',c:GR});[1,2,3,4,5,6,7,8].forEach(x=>V.text(x,1,x,{a:'middle',dy:16,fs:11,an:''}))}}),steps:[
 {t:'A aufzählen',m:'A = {2, 3, 4, 5, 6, 7}',a:V=>[2,3,4,5,6,7].forEach(x=>V.pt(x,1,{c:PEN,r:5}))},
 {t:'B',x:'B enthält alle Bruchzahlen zwischen 1 und 8, z. B. 1,5 oder 7,9. Unendlich viele.',a:V=>V.line(1,1,8,1,{c:HI,w:4})},
 {t:'Vergleich',x:'Alle 6 Zahlen von A liegen auch in B. Natürliche Zahlen sind rational.'}]},
A2:{steps:[{t:'80 % mehr',m:'m = 1,8 · a &nbsp;⇒&nbsp; '+fr('m','a')+' = 1,8'},{t:'1,40 € mehr',m:'m = a + 1,4 &nbsp;⇒&nbsp; a = m – 1,4'}]},
A3:{viz:h=>B(h,{W:360,H:260,x0:-2,x1:4,y0:-4,y1:4,label:'Zwei Geraden',init:V=>{V.axes([-1,1,2,3],[-3,-2,-1,1,2,3],'x','y');V.path(x=>2*x-3,-0.5,3.5,{an:''});V.text(3,3,'I',{dx:6,an:''})}}),steps:[
 {t:'I umformen',m:'y = 2x – 3',x:'Steigung 2.'},
 {t:'II parallel',m:'a = –4: y = 2x + '+fr('c',2),x:'Gleiche Steigung, anderer Achsenabschnitt: keine Lösung.',a:V=>V.path(x=>2*x,-1,2,{c:PEN,d:'6 4'})},
 {t:'Ausnahme',x:'Mit c = –6 wäre II dieselbe Gerade wie I. Darum c ≠ –6.'}]},
A4:{steps:[{t:'Kästchen zählen',x:'Lesen Sie beide Vektoren als Zahlenpaare ab.'},{t:'Parallel',m:vec('b')+' = k · '+vec('a'),x:'Abbildung 1: k = ⅔. Abbildung 3: '+vec('a')+' = –2 · '+vec('b')+'.'},{t:'Normal',m:vec('u')+' · '+vec('v')+' = 0',x:'Abbildung 4: '+vec('a')+' · '+vec('b')+' = 0. Abbildung 2: '+vec('a')+' – '+vec('b')+' zeigt senkrecht nach oben, '+vec('b')+' waagrecht.'}]},
A5:{viz:h=>B(h,{W:380,H:240,x0:-5.5,x1:4.5,y0:-3.5,y1:4.5,label:'g2',init:V=>{V.axes([-5,-4,-3,-2,-1,1,2,3,4],[-3,-2,-1,1,2,3,4],'x','y');V.path(x=>1+(x+4)/3,-5.5,4.5,{an:''});V.pt(-4,1,{an:''});V.pt(2,3,{an:''})}}),steps:[
 {t:'Steigungsdreieck',x:'Von (–4 | 1) nach (2 | 3): 6 nach rechts, 2 nach oben.',a:V=>{V.line(-4,1,2,1,{c:PEN,d:'4 3'});V.line(2,1,2,3,{c:PEN,d:'4 3'})}},
 {t:'Richtung',m:'(6 | 2) = 2 · (3 | 1)',a:V=>V.arrow(-4,1,-1,2,{c:HI})},
 {t:'Falle g₆',x:'g₆ hat (1 | 3): Koordinaten vertauscht.'}]},
A6:{viz:h=>B(h,{W:300,H:280,x0:-1.4,x1:1.4,y0:-1.3,y1:1.3,l:10,r:10,t:10,b:10,label:'Einheitskreis',init:V=>{V.axes([],[],'x','y');V.circ(0,0,1,{an:''})}}),steps:[
 {t:'sin = –0,5',x:'Waagrechte Linie auf Höhe –0,5.',a:V=>V.line(-1.3,-0.5,1.3,-0.5,{c:GR,d:'5 4'})},
 {t:'cos &lt; 0',x:'Links von der y-Achse: α = 210°.',a:V=>V.pt(-Math.sqrt(3)/2,-0.5,{c:HI,lab:'P',dy:16})}]},
A7:{steps:[{t:'a konstant',m:'a(t) = –0,4',x:'Ein waagrechter Graph auf Höhe –0,4.'},{t:'v linear',m:'v(t) = –0,4 · t + 2',x:'v(5) = 0 heißt Start bei 2 m/s.'},{t:'s',x:'s steigt, wird aber flacher (rechtsgekrümmt). Der gezeigte s-Graph wird steiler.'}]},
A8:{steps:[{t:'Steigung',m:'k = '+fr('40,8 – 28,8','85 – 60')+' = 0,48'},{t:'Achsenabschnitt',m:'28,8 = 0,48 · 60 + d &nbsp;⇒&nbsp; d = 0'}]},
A9:{steps:[{t:'Verdoppeln',m:'f(2x) = 2<sup>z</sup> · f(x) = '+fr(1,4)+' · f(x)',x:'2<sup>z</sup> = 1/4 ⇒ z = –2.'},{t:'Punkt',m:'2 = a · 2<sup>–2</sup> = '+fr('a',4)+' ⇒ a = 8'}]},
A10:{viz:h=>B(h,{W:380,H:280,x0:0,x1:17,y0:0,y1:14,label:'d(z) = 12/z',init:V=>{V.axes([2,4,6,8,10,12,14,16],[2,4,6,8,10,12,14]);V.path(z=>12/z,0.88,14,{an:''})}}),steps:[
 {t:'Punkte ablesen',x:'(3 | 4), (4 | 3), (12 | 1).',a:V=>{[[3,4],[4,3],[12,1]].forEach(p=>V.pt(p[0],p[1],{c:HI}))}},
 {t:'Rechteck',m:'V = z · d(z) = 3 · 4 = 12 m<sup>3</sup>',a:V=>V.poly([[0,0],[3,0],[3,4],[0,4]],{fill:'rgba(31,79,191,.2)',c:PEN})}]},
A11:{steps:[{t:'Halbwertszeit',x:'In jeder Zeitspanne τ halbiert sich die Masse, egal wann man startet.'},{t:'Ergebnis',m:'N(t* + τ) = '+fr(1,2)+' · N(t*)'}]},
A12:{viz:h=>B(h,{W:420,H:220,x0:-0.3,x1:3.6,y0:-3.6,y1:3.6,label:'3 sin(4x)',init:V=>{V.axes([],[-3,3],'x','f(x)');V.path(x=>3*Math.sin(4*x),-0.25,3.55,{an:''})}}),steps:[
 {t:'Halbe Periode',m:'π – '+fr('3π',4)+' = '+fr('π',4),a:V=>{V.pt(3*Math.PI/4,0,{c:PEN});V.pt(Math.PI,0,{c:PEN})}},
 {t:'b',m:fr('2π','b')+' = '+fr('π',2)+' ⇒ b = 4'},
 {t:'a',x:'In der Mitte liegt der Tiefpunkt mit –3, also a = 3.',a:V=>V.pt(7*Math.PI/8,-3,{c:HI,lab:'–3',dy:16})}]},
A13:{steps:[{t:'Absolut',m:'79,0 – 82,0 = –3'},{t:'Relativ',m:fr('92,5 – 78,5','78,5')+' ≈ 0,178'}]},
A14:{steps:[{t:'Erster Ausdruck',x:'Grenzwert des Differenzenquotienten von s′: momentane Änderung der Geschwindigkeit, also Beschleunigung bei t = 2.'},{t:'Zweiter Ausdruck',x:'Weg durch Zeit im Intervall: mittlere Geschwindigkeit.'}]},
A15:{viz:h=>B(h,{W:400,H:280,x0:0,x1:14,y0:0,y1:55,label:'v(t)',init:V=>{V.axes([2,4,6,8,10,12,14],[10,20,30,40,50]);V.path(v15,0,14,{an:''})}}),steps:[
 {t:'Steigung 5',x:'Beschleunigung = Steigung von v. Gesucht: Tangente mit 5 m/s pro s.',a:V=>TG(V,v15,3.81,2.5,HI)},
 {t:'Ablesen',m:'t<sub>1</sub> ≈ 3,8 s',a:V=>V.line(3.81,0,3.81,v15(3.81),{c:PEN,d:'4 3'})}]},
A16:{viz:h=>B(h,{W:360,H:260,x0:0,x1:8,y0:0,y1:5.5,label:'f und F',init:V=>{V.axes([],[]);V.path(f16,0,7.5,{an:''});V.path(F16,0,7.8,{an:''})}}),steps:[
 {t:'Fläche',x:'Grau: ∫ f(x) dx von x₁ bis x₂.',a:V=>V.area(f16,4,5,{fill:'rgba(31,79,191,.3)'})},
 {t:'Höhenunterschied',m:'s = F(x<sub>2</sub>) – F(x<sub>1</sub>) = ∫<sub>x<sub>1</sub></sub><sup>x<sub>2</sub></sup> f(x) dx',a:V=>V.line(5,F16(4),5,F16(5),{c:HI,w:5})}]},
A17:{steps:[{t:'Gleiche Ableitung',m:'f(x) = h(x) + c'},{t:'Scheitel',x:'Jede Parabel hat einen Scheitel mit f′ = 0. f, h &gt; 0 heißt: nach oben offen, h″ &gt; 0.'}]},
A18:{viz:h=>B(h,{W:380,H:220,x0:-0.5,x1:9,y0:-0.5,y1:5,label:'f und g',init:V=>{V.axes([1,2,3,4,5,6,7,8],[1,2,3,4]);V.path(f18,-0.3,8.4,{an:''});V.path(g18,-0.3,8.5,{an:''})}}),steps:[
 {t:'Fläche zwischen',m:'A = ∫<sub>0</sub><sup>6</sup> (g – f) dx',a:V=>{const pts=[];for(let i=0;i<=30;i++){const x=6*i/30;pts.push([x,g18(x)])}for(let i=30;i>=0;i--){const x=6*i/30;pts.push([x,f18(x)])}V.poly(pts,{fill:'rgba(31,79,191,.28)',c:PEN})}},
 {t:'Ablesen',m:'[G(6) – G(0)] – [F(6) – F(0)] = [12 – (–3)] – [6 – 0] = 9'}]},
A19:{steps:[{t:'Liste A',m:'21, 27, 27, 29, <b>31</b>, 33, 36, 36, 43'},{t:'Vergleich mit B',x:'Median 31 gegen 33, Spannweite 22 gegen 23. q₁ = 27 und q₃ = 36 und das Minimum 21 sind gleich.'}]},
A20:{steps:[{t:'Summe',m:'20 · 15,5 = 310'},{t:'Neue Summe',m:'310 – 50 = 260, &nbsp; 260 : 16 = 16,25'}]},
A21:{viz:h=>B(h,{W:440,H:110,x0:280,x1:470,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zeiten',init:V=>{V.line(285,1,465,1,{an:'',c:GR});[298,321,356,378,450].forEach(x=>{V.pt(x,1,{an:''});V.text(x,1,x,{a:'middle',dy:16,fs:10,an:''})})}}),steps:[
 {t:'Mitte',x:'Bei 6 Werten: Mittel aus 3. und 4. Wert. 350 liegt zwischen 321 und 356.',a:V=>V.pt(350,1,{c:PEN,lab:'350',dy:-10})},
 {t:'t',m:'(t + 356) : 2 = 350 ⇒ t = 344',a:V=>V.pt(344,1,{c:HI,lab:'t',dy:-10})}]},
A22:{steps:[{t:'Erster Zug',m:'P(rot) = '+fr(6,'n')},{t:'Zweiter Zug',m:'p = '+fr(6,'n')+' · '+fr(5,'n – 1'),x:'Ohne Zurücklegen: eine Kugel weniger, eine rote weniger.'}]},
A23:{viz:h=>B(h,{W:300,H:200,x0:-0.6,x1:2.6,y0:0,y1:0.8,label:'Verteilung',init:V=>V.axes([0,1,2],[0.2,0.4,0.6],'k','P')}),steps:[
 {t:'P(X = 0)',m:fr(25,36)+' ≈ 0,69',a:V=>V.bar(0,0.2,25/36,{c:PEN})},{t:'P(X = 1)',m:'2 · '+fr(1,6)+' · '+fr(5,6)+' = '+fr(10,36),a:V=>V.bar(1,0.2,10/36,{c:PEN})},{t:'P(X = 2)',m:fr(1,36),a:V=>V.bar(2,0.2,1/36,{c:HI})}]},
A24:{steps:[{t:'Modell',m:'X ~ B(5; 0,25)'},{t:'Gewinnen',m:'P(X ≥ 3) = 1 – P(X ≤ 2) ≈ 0,1035'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2024-05'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
