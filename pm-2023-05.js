/* Maturatrainer · Probematura Haupttermin 3. Mai 2023, Teil 1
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
function sketch(el,a,ch,lock,mk){const draw=()=>{const f=mk(a.st);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Skizze löschen</button></div>');const svg=el.querySelector('svg');
  if(!lock){svg.style.cursor='crosshair';let cur=null;
   svg.onpointerdown=e=>{e.preventDefault();svg.setPointerCapture(e.pointerId);cur=[f.toG(svgPt(svg,e))];const old=svg.querySelector('#old');if(old)old.remove();
    svg.onpointermove=ev=>{const g=f.toG(svgPt(svg,ev)),l=cur[cur.length-1];if(Math.hypot((g[0]-l[0])/f.sx,(g[1]-l[1])/f.sy)>0.012){cur.push(g);const p=svg.querySelector('#stk');if(p)p.setAttribute('d','M'+cur.map(q=>f.Xp(q[0]).toFixed(1)+' '+f.Yp(q[1]).toFixed(1)).join(' L'))}}};
   svg.onpointerup=()=>{svg.onpointermove=null;if(cur){a.st=cur.map(p=>[+p[0].toFixed(3),+p[1].toFixed(3)]);cur=null;ch();draw()}};
   svg.insertAdjacentHTML('beforeend','<path id="stk" fill="none" stroke="'+PEN+'" stroke-width="3" stroke-linecap="round"/>')}
  const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.st=null;ch();draw()}};draw()}

const {dragOn}=PK;
const nP=s=>num(String(s||'').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(/€|euro|g$/gi,''));
const vF=s=>{let v=nP(s);if(isNaN(v)){const f=Ex(s,[]);v=f?f({}):NaN}return v};
const rt=x=>'√<span style="text-decoration:overline">'+x+'</span>';
const lim=(u,z,n)=>'lim<sub>'+u+'</sub> '+fr(z,n);

/* 1 */
T1.push({nr:1,title:'Zahlen und Zahlenmengen',items:[{id:'A1',type:'mc',gk:'AG 1.1*',
 q:'Gegeben sind fünf Aussagen zu Zahlen und Zahlenmengen.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['√('+fr(9,2)+') ist eine rationale Zahl.','–'+rt('100')+' ist eine ganze Zahl.',rt('15')+' ist eine endliche, nichtperiodische Dezimalzahl.','Jede rationale Zahl ist auch eine reelle Zahl.',rt('–4')+' ist eine reelle Zahl.'],right:[1,3],
 hints:['–√100 = –10. Was ist √4,5?','√ einer negativen Zahl gibt es in ℝ nicht.'],sol:'–√100 ist eine ganze Zahl; jede rationale Zahl ist reell.',
 expl:'√(9/2) = 3/√2 ≈ 2,12 ist irrational. –√100 = –10 ist ganz. √15 ist irrational, die Dezimalzahl endet nie und ist nicht periodisch. ℚ liegt ganz in ℝ. √–4 ist in ℝ nicht definiert.'}]});

/* 2 */
T1.push({nr:2,title:'Flugtickets',items:[{id:'A2',type:'input',gk:'AG 2.1*',
 q:'Ein Fünftel der Tickets für einen bestimmten Flug wird an Privatpersonen vergeben, der Rest an Reiseunternehmen.<br>Jedes Ticket für ein Reiseunternehmen ist um 5 % billiger als ein Ticket für eine Privatperson.<br>Die Variable x gibt den Preis pro Ticket für eine Privatperson an.<br><br><b>Aufgabenstellung:</b><br>Geben Sie einen Term zur Berechnung des durchschnittlichen Preises pro Ticket in Abhängigkeit von x an.',
 fields:[IN('durchschnittlicher Preis pro Ticket:','',200,'Term',{text:1,ph:'mit x'})],
 grade:a=>{const f=Ex((a.v||[])[0],['x']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie x.');const T=[{x:100},{x:250},{x:37}],ch=g=>sameF(f,g,T);
   if(ch(V=>0.96*V.x))return ok('Richtig: 1/5 · x + 4/5 · 0,95x = 0,96x.');if(ch(V=>(V.x+0.95*V.x)/2))return no('Das ist der einfache Mittelwert. Es gibt viermal so viele günstige Tickets: gewichten.');if(ch(V=>V.x/5+0.8*0.05*V.x))return no('0,05x ist nur der Rabatt. Ein Reiseticket kostet 0,95x.');return no('Noch nicht. Es ist ein gewichtetes Mittel: Welcher Anteil der Tickets kostet wie viel?')},
 hints:['Anteile: '+fr(1,5)+' zu x, '+fr(4,5)+' zu 0,95 · x.','Gewichtetes Mittel: Anteil mal Preis, addiert.'],sol:fr(1,5)+' · x + '+fr(4,5)+' · 0,95 · x = 0,96 · x',
 expl:'Ein Fünftel zahlt x, vier Fünftel zahlen 95 % davon. Gewichtet: 0,2x + 0,76x = 0,96x. Im Schnitt kostet ein Ticket 96 % des Privatpreises.'}]});

/* 3 */
T1.push({nr:3,title:'Smoothie',items:[{id:'A3',type:'input',gk:'AG 2.5',pm:'[0 / 1 P.]',
 q:'Der Vitamin-C-Gehalt von Schwarzen Johannisbeeren beträgt durchschnittlich 177 mg pro 100 g, der Vitamin-C-Gehalt von Kiwis beträgt durchschnittlich 46 mg pro 100 g.<br>Für einen Smoothie sollen die beiden Fruchtsorten so gemischt werden, dass man eine Mischung mit insgesamt 75 g erhält, die 100 mg Vitamin C enthält.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie die Menge an Schwarzen Johannisbeeren (in g) und die Menge an Kiwis (in g), die für diesen Smoothie gemischt werden müssen.',
 fields:[IN('Schwarze Johannisbeeren:','g',80,'Johannisbeeren'),IN('Kiwis:','g',80,'Kiwis')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]);if(Math.abs(x-50)<0.01&&Math.abs(y-25)<0.01)return ok('Richtig: 50 g Johannisbeeren und 25 g Kiwis.');if(Math.abs(x-25)<0.01&&Math.abs(y-50)<0.01)return no('Vertauscht: Die Johannisbeeren haben viel mehr Vitamin C, davon braucht es mehr.');if(Math.abs(x+y-75)<0.01)return no('Die Summe 75 g stimmt, der Vitamin-C-Gehalt nicht. Zweite Gleichung: 1,77x + 0,46y = 100.');return no('Noch nicht. I: x + y = 75, II: 1,77x + 0,46y = 100.')},
 hints:['Pro Gramm: 1,77 mg bzw. 0,46 mg Vitamin C.','I: x + y = 75, II: 1,77 · x + 0,46 · y = 100.'],sol:'50 g Schwarze Johannisbeeren, 25 g Kiwis',
 expl:'Mit x g Johannisbeeren und y g Kiwis: x + y = 75 und 1,77x + 0,46y = 100. Aus I: y = 75 – x, eingesetzt 1,31x + 34,5 = 100, x = 50. Probe: 88,5 + 11,5 = 100 mg. Gefragt sind die Mengen, nicht das Gleichungssystem.'}]});

/* 4 */
const G4={U:24,cols:12,rows:8,ox:16,oy:12,P:[6,6]};
function fig4(t,sol){const {U,cols,rows,ox,oy}=G4,Xp=x=>ox+x*U,Yp=y=>oy+(rows-y)*U;let s='<svg viewBox="0 0 '+(cols*U+32)+' '+(rows*U+24)+'" style="max-width:340px;margin:10px auto;touch-action:none;display:block" role="img" aria-label="Vektoren a und c ausgehend von P">';
 for(let i=0;i<=cols;i++)s+='<line x1="'+Xp(i)+'" y1="'+Yp(0)+'" x2="'+Xp(i)+'" y2="'+Yp(rows)+'" stroke="'+GRID+'"/>';for(let j=0;j<=rows;j++)s+='<line x1="'+Xp(0)+'" y1="'+Yp(j)+'" x2="'+Xp(cols)+'" y2="'+Yp(j)+'" stroke="'+GRID+'"/>';
 s+=ARW(Xp(6),Yp(6),Xp(8),Yp(6),INK,2.2)+ARW(Xp(6),Yp(6),Xp(6),Yp(3),INK,2.2)+'<circle cx="'+Xp(6)+'" cy="'+Yp(6)+'" r="3.5" fill="'+INK+'"/>'+tx(Xp(6)-14,Yp(6)-6,'P',{it:1,fs:13})+VL(Xp(7)-4,Yp(6)-6,'a')+VL(Xp(6)-16,Yp(4.6),'c');
 if(sol)s+=ARW(Xp(6),Yp(6),Xp(4),Yp(3),OKC,2.6)+ARW(Xp(8),Yp(6),Xp(6),Yp(3),OKC,1.4)+tx(Xp(4.6)-14,Yp(4.4),'b',{c:OKC,it:1,fs:13});
 if(t)s+=ARW(Xp(6),Yp(6),Xp(t[0]),Yp(t[1]),PEN,2.6);return {s:s+'</svg>',ox,oy}}
T1.push({nr:4,title:'Grafische Darstellung von Vektoren',items:[{id:'A4',gk:'AG 3.3*',
 q:'In der unten stehenden Abbildung sind die zwei Vektoren '+vec('a')+' und '+vec('c')+' als Pfeile ausgehend vom Punkt P dargestellt.<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie ausgehend vom Punkt P den Vektor '+vec('b')+' als Pfeil so ein, dass gilt: '+vec('a')+' + '+vec('b')+' = '+vec('c')+' <span style="opacity:.7">(Tippen oder ziehen: Die Pfeilspitze rastet an den Gitterpunkten ein.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const f=fig4(a.set);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Pfeil löschen</button></div>');const svg=el.querySelector('svg');
   dragOn(svg,lock,([x,y])=>{const gx=Math.round((x-f.ox)/G4.U),gy=Math.round(G4.rows-(y-f.oy)/G4.U);const t=[Math.max(0,Math.min(G4.cols,gx)),Math.max(0,Math.min(G4.rows,gy))];if(!a.set||t[0]!==a.set[0]||t[1]!==a.set[1]){a.set=t;ch();draw()}});
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.set=null;ch();draw()}};draw()},
 grade:a=>{const t=a.set;if(!t||(t[0]===6&&t[1]===6))return no('Noch kein Pfeil gezeichnet.');const b=[t[0]-6,t[1]-6];if(b[0]===-2&&b[1]===-3)return ok('Richtig: '+vec('b')+' = '+vec('c')+' – '+vec('a')+', zwei nach links, drei nach unten.');if(b[0]===2&&b[1]===-3)return no('Das ist '+vec('a')+' + '+vec('c')+'. Gesucht ist '+vec('c')+' – '+vec('a')+'.');if(b[0]===2&&b[1]===3)return no('Das ist '+vec('a')+' – '+vec('c')+', also genau verkehrt herum.');return no('Noch nicht. '+vec('b')+' = '+vec('c')+' – '+vec('a')+': von der Spitze von a zur Spitze von c.')},
 hints:[vec('b')+' = '+vec('c')+' – '+vec('a')+'.','Der Pfeil von der Spitze von '+vec('a')+' zur Spitze von '+vec('c')+' hat die Richtung von '+vec('b')+'. Verschieben Sie ihn nach P.'],sol:vec('b')+' = '+vec('c')+' – '+vec('a')+': 2 Kästchen nach links, 3 nach unten',solFig(d){d.innerHTML=fig4(null,true).s},
 expl:'Aus '+vec('a')+' + '+vec('b')+' = '+vec('c')+' folgt '+vec('b')+' = '+vec('c')+' – '+vec('a')+'. Geometrisch: Der Pfeil führt von der Spitze von '+vec('a')+' zur Spitze von '+vec('c')+'. Parallel nach P verschoben zeigt er zwei Kästchen nach links und drei nach unten.'}]});

/* 5 */
T1.push({nr:5,title:'Geradengleichungen',items:[{id:'A5',type:'input',gk:'AG 3.4*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind die Geraden g und h mit den Gleichungen g: X = '+cv(1,0)+' + t · '+cv(1,1)+' mit t ∈ ℝ und h: X = '+cv(2,'b')+' + s · '+cv('a',2)+' mit s ∈ ℝ.<br>Die Geraden g und h sind identisch.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie die reellen Zahlen a und b.',
 fields:[IN('<span class="b6">a =</span>','',70,'a'),IN('<span class="b6">b =</span>','',70,'b')],
 grade:a=>{const x=vF((a.v||[])[0]),y=vF((a.v||[])[1]),A=Math.abs(x-2)<1e-9,B=Math.abs(y-1)<1e-9;if(A&&B)return ok('Richtig: a = 2, b = 1.');if(A)return half('a stimmt. b: Der Punkt (2 | b) muss auf g liegen.');if(B)return half('b stimmt. a: Die Richtungsvektoren müssen parallel sein, (a | 2) = 2 · (1 | 1).');return no('Noch nicht. Identisch heißt: Richtungen parallel und der Punkt von h liegt auf g.')},
 hints:['(a | 2) muss ein Vielfaches von (1 | 1) sein.','(2 | b) liegt auf g: Welches t gibt x = 2?'],sol:'a = 2, &nbsp; b = 1',
 expl:'Parallele Richtungen: (a | 2) = 2 · (1 | 1), also a = 2. Der Punkt (2 | b) muss auf g liegen: x = 1 + t = 2 ergibt t = 1, y = 0 + 1 = 1. Also b = 1.'}]});

/* 6 */
function fig6(){let s='<path d="M60 210 L190 210 L190 20 Z" fill="none" stroke="'+INK+'" stroke-width="1.8"/><path d="M178 210 v-12 h12" fill="none" stroke="'+INK+'"/><circle cx="184" cy="204" r="1.3" fill="'+INK+'"/>';
 s+='<path d="M84 210 A 24 24 0 0 0 74 190" fill="none" stroke="'+INK+'"/>'+tx(88,202,'β',{it:1,fs:13})+'<path d="M180 36 A 18 18 0 0 0 190 38" fill="none" stroke="'+INK+'"/>'+tx(176,56,'α',{it:1,fs:13});
 s+=tx(125,228,'a = 15',{a:'middle'})+tx(198,120,'b = 36')+tx(110,110,'c = 39',{a:'end'});return box(260,240,s,'Rechtwinkeliges Dreieck mit a = 15, b = 36, c = 39')}
T1.push({nr:6,title:'Dreieck',items:[{id:'A6',type:'mc',gk:'AG 4.1*',
 q:'In der nachstehenden nicht maßstabgetreuen Abbildung ist ein rechtwinkeliges Dreieck dargestellt. Die Winkel werden in Grad gemessen, die Seitenlängen in cm.'+fig6()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['sin(α) = '+fr(5,13),'cos(β) = '+fr(5,12),'tan(α) = '+fr(12,5),'sin(90° – β) = '+fr(15,36),'cos(90° – α) = '+fr(15,39)],right:[0,4],
 hints:['α liegt oben: a = 15 liegt gegenüber, b = 36 liegt an α.','sin(α) = a : c = 15 : 39. Kürzen.'],sol:'sin(α) = 5/13 und cos(90° – α) = 15/39',
 expl:'sin(α) = 15/39 = 5/13. cos(90° – α) ist dasselbe wie sin(α), also 15/39. cos(β) = 15/39 = 5/13, nicht 5/12. tan(α) = 15/36 = 5/12. sin(90° – β) = cos(β) = 15/39.'}]});

/* 7 */
function fig7(st,sol){const ox=20,oy=10,U=30,Xp=x=>ox+(x+4.4)*U,Yp=y=>oy+(4.4-y)*U;let s='<svg viewBox="0 0 304 284" style="max-width:304px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="Koordinatensystem von –4 bis 4">';
 for(let i=-4;i<=4;i++)s+='<line x1="'+Xp(i)+'" y1="'+Yp(-4.2)+'" x2="'+Xp(i)+'" y2="'+Yp(4.2)+'" stroke="rgba(31,42,68,.12)"/><line x1="'+Xp(-4.2)+'" y1="'+Yp(i)+'" x2="'+Xp(4.2)+'" y2="'+Yp(i)+'" stroke="rgba(31,42,68,.12)"/>';
 s+='<line x1="'+Xp(-4.4)+'" y1="'+Yp(0)+'" x2="'+Xp(4.4)+'" y2="'+Yp(0)+'" stroke="'+INK+'" stroke-width="1.3"/><line x1="'+Xp(0)+'" y1="'+Yp(-4.4)+'" x2="'+Xp(0)+'" y2="'+Yp(4.4)+'" stroke="'+INK+'" stroke-width="1.3"/>';
 for(let i=-4;i<=4;i++)if(i){s+=tx(Xp(i),Yp(0)+12,String(i).replace('-','–'),{a:'middle',fs:9})+tx(Xp(0)-4,Yp(i)+3,String(i).replace('-','–'),{a:'end',fs:9})}
 s+=tx(Xp(4.3),Yp(0)-5,'x',{it:1,a:'end'})+tx(Xp(0)+5,Yp(4.2),'f(x)',{it:1,fs:11});
 if(sol){let d='';for(let i=0;i<=120;i++){const x=-4+8*i/120,y=-(x*x*x*x)/40+0.45*x*x-1;d+=(d?'L':'M')+Xp(x).toFixed(1)+' '+Yp(y).toFixed(1)}s+='<path d="'+d+'" fill="none" stroke="'+OKC+'" stroke-width="2.6"/>'}
 if(st&&st.length>1)s+='<path id="old" d="M'+st.map(p=>Xp(p[0]).toFixed(1)+' '+Yp(p[1]).toFixed(1)).join(' L')+'" fill="none" stroke="'+PEN+'" stroke-width="3" stroke-linecap="round"/>';
 return {s:s+'</svg>',Xp,Yp,toG:p=>[(p[0]-ox)/U-4.4,4.4-(p[1]-oy)/U],sx:8.8,sy:8.8}}
const prof=st=>{const B={};st.forEach(([x,y])=>{const k=Math.round(x*4)/4;(B[k]=B[k]||[]).push(y)});const m={};Object.keys(B).forEach(k=>m[k]=B[k].reduce((p,q)=>p+q,0)/B[k].length);return m};
T1.push({nr:7,title:'Graph einer Polynomfunktion',items:[{id:'A7',gk:'FA 4.3*',
 q:'Eine Polynomfunktion 4. Grades f hat folgende Eigenschaften:<br>• f hat an der Stelle x = –3 ein lokales Maximum.<br>• Der Graph von f ist symmetrisch bezüglich der senkrechten Achse.<br><br><b>Aufgabenstellung:</b><br>Skizzieren Sie im nachstehenden Koordinatensystem im Intervall [–4; 4] den Graphen einer solchen Polynomfunktion f. <span style="opacity:.7">(In einem Zug zeichnen.)</span>',
 widget(el,a,ch,lock){sketch(el,a,ch,lock,st=>fig7(st))},
 grade:a=>{const st=a.st;if(!st||st.length<8)return no('Noch keine Skizze.');const m=prof(st),ks=Object.keys(m).map(Number).sort((p,q)=>p-q);if(ks[0]>-3.5||ks[ks.length-1]<3.5)return no('Zeichnen Sie über das ganze Intervall, mindestens von –3,5 bis 3,5.');
   const v=x=>{let b=null,d=9;ks.forEach(k=>{if(Math.abs(k-x)<d){d=Math.abs(k-x);b=k}});return d<=0.5?m[b]:NaN};
   const L=ks.filter(k=>k<-1.5),R=ks.filter(k=>k>1.5),am=arr=>arr.reduce((p,q)=>m[q]>m[p]?q:p);const xl=am(L),xr=am(R);
   if(Math.abs(xl+3)>0.6||Math.abs(xr-3)>0.6)return no('Die Hochpunkte müssen bei x = –3 und, wegen der Symmetrie, bei x = 3 liegen.');
   if(!(m[xl]-v(0)>0.4&&m[xr]-v(0)>0.4))return no('Zwischen den beiden Hochpunkten muss der Graph deutlich tiefer liegen: Bei 0 liegt ein Tiefpunkt.');
   if(!(m[xl]-v(-4)>0.15&&m[xr]-v(4)>0.15))return no('Bei –3 muss ein Hochpunkt sein: Außerhalb davon fällt der Graph wieder.');
   const sym=[1,2,3].map(x=>Math.abs(v(x)-v(-x))).filter(d=>!isNaN(d));if(sym.some(d=>d>0.7))return no('Die beiden Hälften müssen spiegelbildlich zur senkrechten Achse sein.');
   return ok('Richtig: Hochpunkte bei ±3, Tiefpunkt bei 0, symmetrisch.')},
 hints:['Symmetrisch zur senkrechten Achse: Ein zweites Maximum liegt bei x = 3.','Zwischen zwei Hochpunkten liegt ein Tiefpunkt, hier bei x = 0. Form: „M“.'],sol:'Ein „M“: Hochpunkte bei x = –3 und x = 3, Tiefpunkt bei x = 0, spiegelbildlich zur senkrechten Achse.',solFig(d){d.innerHTML=fig7(null,true).s},
 expl:'Wegen der Symmetrie gibt es zum Maximum bei –3 ein zweites bei 3. Dazwischen muss ein Tiefpunkt liegen, aus Symmetriegründen bei 0. Grad 4 mit zwei Hochpunkten hat die Form „M“, beide Enden zeigen nach unten. Wie hoch der Graph liegt, ist egal.'}]});

/* 8 */
T1.push({nr:8,title:'Länge einer Kerze',items:[{id:'A8',type:'input',gk:'FA 2.1',
 q:'Eine zylinderförmige Kerze hat zum Zeitpunkt t = 0 eine Länge von 10 cm. Nach einer Brenndauer von 120 min hat die Kerze eine Länge von 4 cm.<br>Die lineare Funktion L beschreibt modellhaft die Länge der Kerze in Abhängigkeit von der Brenndauer t mit 0 ≤ t ≤ 200 (t in min, L(t) in cm).<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Funktionsgleichung von L auf.',
 fields:[IN('<span class="b6">L(t) =</span>','',200,'Term für L(t)',{text:1,ph:'mit t'})],
 grade:a=>{const f=Ex((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie t.');const T=[{t:0},{t:60},{t:150}],ch=g=>sameF(f,g,T);if(ch(V=>10-V.t/20))return ok('Richtig: L(t) = 10 – t/20.');if(ch(V=>10+V.t/20))return no('Die Kerze wird kürzer: Die Steigung ist negativ.');if(ch(V=>10-0.5*V.t)||ch(V=>10-6*V.t))return no('Steigung pro Minute: –6 cm in 120 min, also –0,05 cm/min.');return no('Noch nicht. Startwert 10, Steigung (4 – 10) : 120.')},
 hints:['L(0) = 10.','k = '+fr('4 – 10',120)+' = –0,05.'],sol:'L(t) = 10 – '+fr(1,20)+' · t',
 expl:'Die Kerze verliert 6 cm in 120 min, also 0,05 cm pro Minute. Mit dem Startwert 10 cm: L(t) = 10 – 0,05 · t.'}]});

/* 9 */
T1.push({nr:9,title:'Parameter einer quadratischen Funktion',items:[{id:'A9',type:'input',gk:'FA 3.2*',pm:'[0 / ½ / 1 P.]',
 q:'Der Graph der quadratischen Funktion f mit der Funktionsgleichung f(x) = a · x<sup>2</sup> + b hat im Punkt S = (0 | –2) ein lokales Minimum und verläuft durch den Punkt P = (1 | 0).<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie die reellen Parameter a und b.',
 fields:[IN('<span class="b6">a =</span>','',70,'a'),IN('<span class="b6">b =</span>','',70,'b')],
 grade:a=>{const x=vF((a.v||[])[0]),y=vF((a.v||[])[1]),A=Math.abs(x-2)<1e-9,B=Math.abs(y+2)<1e-9;if(A&&B)return ok('Richtig: b = –2, a = 2.');if(B)return half('b stimmt. a aus f(1) = a – 2 = 0.');if(A)return half('a stimmt. b ist der Funktionswert im Scheitel.');return no('Noch nicht. f(0) = b, dann f(1) = 0.')},
 hints:['f(0) = b = –2.','f(1) = a · 1 + b = 0.'],sol:'a = 2, &nbsp; b = –2',
 expl:'Bei x = 0 fällt a · x² weg: b = f(0) = –2. Durch P: a – 2 = 0, also a = 2. a &gt; 0 passt zum Minimum.'}]});

/* 10 */
T1.push({nr:10,title:'Nullstellen, Extremstellen und Wendestellen',items:[{id:'A10',type:'mc',gk:'FA 4.3*',
 q:'Die Anzahl der reellen Nullstellen, der lokalen Extremstellen und der Wendestellen einer Polynomfunktion hängt unter anderem von ihrem Grad ab.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Jede Polynomfunktion vom Grad 1 hat genau 1 lokale Extremstelle.','Jede Polynomfunktion vom Grad 2 hat mindestens 1 reelle Nullstelle.','Jede Polynomfunktion vom Grad 3 hat mindestens 1 reelle Nullstelle.','Jede Polynomfunktion vom Grad 4 hat genau 3 lokale Extremstellen.','Jede Polynomfunktion vom Grad 5 hat mindestens 1 Wendestelle.'],right:[2,4],
 hints:['Ungerader Grad: Die Enden zeigen in verschiedene Richtungen.','Die 2. Ableitung von Grad 5 hat Grad 3.'],sol:'Grad 3: mindestens 1 Nullstelle; Grad 5: mindestens 1 Wendestelle',
 expl:'Grad 3: ein Ende oben, eines unten, also mindestens eine Nullstelle. Grad 5: f″ hat Grad 3 und damit mindestens eine Nullstelle mit Vorzeichenwechsel, also eine Wendestelle. Gegenbeispiele: Geraden haben keine Extremstelle, x² + 1 keine Nullstelle, x⁴ nur eine Extremstelle.'}]});

/* 11 */
T1.push({nr:11,title:'Jahreszinssatz',items:[{id:'A11',type:'input',gk:'FA 5.1',
 q:'Das Kapital K<sub>0</sub> wächst exponentiell mit dem gleichbleibenden Jahreszinssatz i.<br>Nach n Jahren erreicht das Kapital den Wert K<sub>n</sub>, der mit der nachstehenden Formel berechnet werden kann.<div class="formula">K<sub>n</sub> = K<sub>0</sub> · (1 + i)<sup>n</sup> mit n ∈ ℕ</div>Nach 6 Jahren hat das Kapital K<sub>0</sub> um insgesamt 8,62 % zugenommen.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie den Jahreszinssatz i.',
 fields:[IN('<span class="b6">i ≈</span>','',100,'i')],
 grade:a=>{const v=numP((a.v||[])[0]);if(Math.abs(v-0.0138)<0.0002)return ok('Richtig: (1 + i)⁶ = 1,0862, i ≈ 0,0138 = 1,38 %.');if(Math.abs(v-0.01437)<0.0002)return no('8,62 : 6 rechnet linear. Zinsen werden mitverzinst: sechste Wurzel aus 1,0862.');if(Math.abs(v-0.0862)<0.0005)return no('8,62 % ist die Zunahme in 6 Jahren, nicht pro Jahr.');return no('Noch nicht. (1 + i)⁶ = 1,0862.')},
 hints:['Zunahme um 8,62 % heißt Faktor 1,0862.','1 + i = 1,0862<sup>1/6</sup>.'],sol:'i = 1,0862<sup>1/6</sup> – 1 ≈ 0,0138 (1,38 %)',
 expl:'K<sub>6</sub> = 1,0862 · K<sub>0</sub>. Also (1 + i)<sup>6</sup> = 1,0862 und 1 + i = 1,0862<sup>1/6</sup> ≈ 1,0138. Linear (8,62 : 6 ≈ 1,44 %) wäre zu viel, weil Zinseszinsen fehlen.'}]});

/* 12 */
const h12=t=>100+60*Math.sin(Math.PI*t/6);
function fig12(sol){const pl=P({W:330,H:230,x0:-1,x1:13.5,y0:-8,y1:190,l:34,r:8,t:8,b:20});let s='';for(let x=0;x<=13;x++)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(180),GRID,1);for(let y=0;y<=180;y+=20)s+=ln(pl.sx(0),pl.sy(y),pl.sx(13),pl.sy(y),GRID,1);
 s+=pl.axes([3,6,9,12],[20,40,60,80,100,120,140,160,180],'t in s','h(t) in m',true)+'<path d="'+pl.path(h12,0,13)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(4.2),pl.sy(h12(4.2))-6,'h',{it:1,fs:13});
 if(sol)s+=ln(pl.sx(3),pl.sy(40),pl.sx(3),pl.sy(160),OKC,2,'4 3')+ln(pl.sx(2.2),pl.sy(40),pl.sx(9),pl.sy(40),OKC,1,'3 3')+tx(pl.sx(2.8),pl.sy(100),'120 m',{c:OKC,a:'end',fs:11})+ln(pl.sx(0),pl.sy(100),pl.sx(12),pl.sy(100),OKC,2)+'<circle cx="'+pl.sx(0)+'" cy="'+pl.sy(100)+'" r="4" fill="'+OKC+'"/><circle cx="'+pl.sx(12)+'" cy="'+pl.sy(100)+'" r="4" fill="'+OKC+'"/>'+tx(pl.sx(6),pl.sy(100)+14,'12 s',{c:OKC,a:'middle',fs:11});
 return box(330,230,s,'Höhe der Rotorspitze')}
T1.push({nr:12,title:'Windrad',items:[{id:'A12',type:'input',gk:'FA 6.2*',pm:'[0 / ½ / 1 P.]',
 q:'Die Spitzen der Rotorblätter von Windrädern bewegen sich auf einer Kreisbahn, deren Durchmesser als Rotordurchmesser bezeichnet wird.<br>Die Funktion h: ℝ → ℝ, t ↦ h(t) beschreibt modellhaft die Höhe der Spitze eines der Rotorblätter eines bestimmten Windrads über dem Boden in Abhängigkeit von der Zeit t (t in s, h(t) in m).<br>Der Funktionsgraph von h ist in der nachstehenden Abbildung dargestellt.'+fig12()+'<b>Aufgabenstellung:</b><br>Geben Sie mithilfe der obigen Abbildung den Rotordurchmesser sowie die Zeit, die ein Rotorblatt für eine volle Umdrehung benötigt, an.',
 fields:[IN('Rotordurchmesser:','m',80,'Durchmesser'),IN('Zeit für eine volle Umdrehung:','s',80,'Zeit')],
 grade:a=>{const d=nP((a.v||[])[0]),T=nP((a.v||[])[1]),A=Math.abs(d-120)<0.5,B=Math.abs(T-12)<0.1;if(A&&B)return ok('Richtig: 160 – 40 = 120 m, Periode 12 s.');if(A)return half('Der Durchmesser stimmt. Eine Umdrehung: von einem Hochpunkt zum nächsten.');if(B)return half('Die Zeit stimmt. Durchmesser: höchste minus tiefste Lage.');if(Math.abs(d-60)<0.5)return no('60 m ist der Radius. Der Durchmesser ist doppelt so groß.');if(Math.abs(T-6)<0.1)return no('Nach 6 s ist erst eine halbe Umdrehung um.');return no('Noch nicht. Größte minus kleinste Höhe, und der Abstand zweier Hochpunkte.')},
 hints:['Höchste Lage 160 m, tiefste 40 m.','Hochpunkt bei 3 s, nächster bei 15 s.'],sol:'Rotordurchmesser 120 m, eine Umdrehung 12 s',solFig(d){d.innerHTML=fig12(true)},
 expl:'Die Spitze ist ganz oben bei 160 m, ganz unten bei 40 m. Der Unterschied ist der Durchmesser: 120 m. Vom Hochpunkt bei 3 s geht es über den Tiefpunkt bei 9 s bis zum nächsten Hochpunkt bei 15 s: Periode 12 s.'}]});

/* 13 */
T1.push({nr:13,title:'Tangentensteigung',items:[{id:'A13',type:'mc',gk:'AN 1.3*',
 q:'Die Funktion f: ℝ → ℝ ist eine Polynomfunktion vom Grad n mit n ≥ 2.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Grenzwerte an, die jedenfalls gleich der Steigung der Tangente an den Graphen der Funktion f an der Stelle x = 5 sind.',
 opts:[lim('x<sub>1</sub> → 5','f(x<sub>1</sub>) – f(5)','5 – x<sub>1</sub>'),lim('h → 0','f(5 + h) – f(5)','5 + h'),lim('h → 5','f(5 + h) – f(5)','h'),lim('x<sub>1</sub> → 5','f(x<sub>1</sub>) – f(5)','x<sub>1</sub> – 5'),lim('h → 0','f(5 + h) – f(5)','h')],right:[3,4],
 hints:['Im Nenner steht der Abstand der beiden x-Werte, in derselben Reihenfolge wie im Zähler.','Die Abstände müssen gegen 0 gehen.'],sol:lim('x<sub>1</sub> → 5','f(x<sub>1</sub>) – f(5)','x<sub>1</sub> – 5')+' und '+lim('h → 0','f(5 + h) – f(5)','h'),
 expl:'Tangentensteigung = Grenzwert des Differenzenquotienten. Bei der ersten Option ist der Nenner verkehrt herum (Vorzeichen falsch). Bei 5 + h im Nenner steht kein x-Abstand. h → 5 lässt den Abstand nicht gegen 0 gehen.'}]});

/* 14 */
T1.push({nr:14,title:'Radfahrerin',items:[{id:'A14',type:'open',gk:'AN 1.3',rows:2,ph:'Ein ganzer Satz …',
 q:'Die differenzierbare Funktion v: ℝ<sub>0</sub><sup>+</sup> → ℝ<sub>0</sub><sup>+</sup>, t ↦ v(t) beschreibt modellhaft die Geschwindigkeit einer Radfahrerin auf ihrer Fahrt zur Schule in Abhängigkeit von der Zeit (t in s, v(t) in m/s).<br>Für alle t ∈ [0; 6] gilt: v′(t) &gt; 0<br><br><b>Aufgabenstellung:</b><br>Beschreiben Sie die Bedeutung der angegebenen Ungleichung im gegebenen Sachzusammenhang.',
 rub:{min:12,need:2,crit:[{t:'Geschwindigkeit nimmt zu (Beschleunigung positiv)',any:[/geschwindigkeit\w*[^.]{0,40}(nimmt\s*zu|steigt|wächst|größer|zunimmt|erhöht)/i,/geschwindigkeit\w*[^.]{0,40}nimmt[^.]{0,60}\bzu\b/i,/(beschleunig|änderungsrate\s*der\s*geschwindigkeit)[^.]{0,40}(positiv|größer\s*als\s*0|>\s*0)/i,/(wird|immer)\s*schneller|beschleunigt/i]},{t:'in den ersten 6 Sekunden',any:[/6\s*s|sechs\s*sekunden|\[0\s*;\s*6\]|0\s*(bis|und)\s*6|ersten\s*6/i]}],
  flags:[{re:/weg\b|strecke|fährt\s*(weiter|vorwärts)/i,msg:'v′ beschreibt die Änderung der Geschwindigkeit, nicht den Weg.'},{re:/konstant/i,msg:'Konstante Geschwindigkeit hieße v′ = 0.'}]},
 hints:['v′ ist die Änderungsrate der Geschwindigkeit.','v′ &gt; 0 heißt: v nimmt zu.'],sol:'Die Geschwindigkeit der Radfahrerin nimmt in den ersten 6 Sekunden (im Zeitintervall [0; 6]) zu.',
 expl:'v′ ist die Beschleunigung. Ist sie positiv, wird die Radfahrerin schneller. Das gilt hier für die ersten 6 Sekunden.'}]});

/* 15 */
T1.push({nr:15,title:'Produktionskosten',items:[{id:'A15',type:'input',gk:'AN 3.2*',
 q:'Die monatlichen Fixkosten eines Betriebs für die Produktion von Erfrischungsgetränken betragen € 200.000.<br>Die Funktion K beschreibt modellhaft die monatlichen Gesamtkosten für diese Produktion (in Euro) in Abhängigkeit von der Produktionsmenge x.<br>Die Grenzkosten für diese Produktion werden durch die Funktion K′ beschrieben.<div class="formula">K′(x) = 0,003 · x<sup>2</sup> – 6 · x + 3 500</div>x … Produktionsmenge in Mengeneinheiten<br>K′(x) … Grenzkosten bei der Produktionsmenge x in Euro pro Mengeneinheit<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Funktionsgleichung von K auf.',
 fields:[IN('<span class="b6">K(x) =</span>','',260,'Term für K(x)',{text:1,ph:'mit x'})],
 grade:a=>{const f=Ex(String((a.v||[])[0]||'').replace(/(\d)\.(?=\d{3}(\D|$))/g,'$1'),['x']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie x.');const T=[{x:0},{x:100},{x:1500}],K=V=>0.001*V.x**3-3*V.x**2+3500*V.x+200000;
   if(sameF(f,K,T))return ok('Richtig: K(x) = 0,001x³ – 3x² + 3 500x + 200 000.');if(sameF(f,V=>K(V)-200000,T))return no('Die Integrationskonstante sind die Fixkosten: + 200 000.');if(sameF(f,V=>0.006*V.x-6,T))return no('Das ist die Ableitung von K′. Gesucht ist eine Stammfunktion.');return no('Noch nicht. Stammfunktion von K′ plus Fixkosten.')},
 hints:['K ist eine Stammfunktion von K′.','K(0) = Fixkosten = 200 000.'],sol:'K(x) = 0,001 · x<sup>3</sup> – 3 · x<sup>2</sup> + 3 500 · x + 200 000',
 expl:'Gliedweise integrieren: 0,003x² wird 0,001x³, –6x wird –3x², 3 500 wird 3 500x. Die Konstante ist K(0), also die Fixkosten 200 000 €.'}]});

/* 16 */
function fig16(pts,sol){const pl=P({W:320,H:260,x0:-3.6,x1:4.6,y0:-3.5,y1:3.5,l:10,r:10,t:10,b:10});let s=grid(pl,-3,4,-3,3)+pl.axes([-3,-2,-1,1,2,3,4],[-3,-2,-1,1,2,3],'x','f(x), f′(x)',true);
 s+=ln(pl.sx(-3.5),pl.sy(-2),pl.sx(4.5),pl.sy(-2),INK,3)+tx(pl.sx(-3.4),pl.sy(-2)-6,'f′',{it:1,fs:12});
 const lineC=(k,d,c,w)=>{const a=-3.5,b=4.5;return '<clipPath id="c16'+c.length+'"><rect x="'+pl.sx(-3.6)+'" y="'+pl.sy(3.5)+'" width="'+(pl.sx(4.6)-pl.sx(-3.6))+'" height="'+(pl.sy(-3.5)-pl.sy(3.5))+'"/></clipPath><line clip-path="url(#c16'+c.length+')" x1="'+pl.sx(a)+'" y1="'+pl.sy(k*a+d)+'" x2="'+pl.sx(b)+'" y2="'+pl.sy(k*b+d)+'" stroke="'+c+'" stroke-width="'+w+'"/>'};
 if(sol)s+=lineC(-2,2,OKC,2.6);
 if(pts){pts.forEach(p=>s+='<circle cx="'+pl.sx(p[0])+'" cy="'+pl.sy(p[1])+'" r="4.5" fill="'+PEN+'"/>');if(pts.length===2&&pts[0][0]!==pts[1][0]){const k=(pts[1][1]-pts[0][1])/(pts[1][0]-pts[0][0]),d=pts[0][1]-k*pts[0][0];s+=lineC(k,d,PEN,2.6)}}
 return {s:box(320,260,s,'Graph von f′ = –2'),pl}}
T1.push({nr:16,title:'Ableitungsfunktion',items:[{id:'A16',gk:'AN 3.3*',
 q:'In der unten stehenden Abbildung ist der Graph der konstanten Ableitungsfunktion f′ einer Funktion f dargestellt. Für die Funktion f gilt: f(0) = 2<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie in der nachstehenden Abbildung den Graphen der Funktion f ein. <span style="opacity:.7">(Zwei Gitterpunkte antippen.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig16(a.p);el.innerHTML=F.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Gerade löschen</button></div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='crosshair';svg.onpointerdown=e=>{const p=svgPt(svg,e),pl=F.pl,x=Math.round((p[0]-pl.sx(0))/(pl.sx(1)-pl.sx(0))),y=Math.round((p[1]-pl.sy(0))/(pl.sy(1)-pl.sy(0)));if(x<-3||x>4||Math.abs(y)>3)return;let q=(a.p||[]).slice();if(q.length>=2)q=[];q.push([x,y]);a.p=q;ch();draw()}}
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.p=null;ch();draw()}};draw()},
 grade:a=>{const p=a.p||[];if(p.length<2)return no('Tippen Sie zwei Gitterpunkte an.');if(p[0][0]===p[1][0])return no('Eine senkrechte Linie ist kein Funktionsgraph.');const k=(p[1][1]-p[0][1])/(p[1][0]-p[0][0]),d=p[0][1]-k*p[0][0];
   if(Math.abs(k+2)<1e-9&&Math.abs(d-2)<1e-9)return ok('Richtig: f(x) = –2x + 2.');if(Math.abs(k+2)<1e-9)return no('Die Steigung –2 stimmt. Der Graph muss durch (0 | 2) gehen.');if(Math.abs(d-2)<1e-9)return no('Der Punkt (0 | 2) stimmt. Die Steigung von f ist f′ = –2.');return no('Noch nicht. f′ = –2 ist die Steigung von f, f(0) = 2 der Startwert.')},
 hints:['f′ = –2 heißt: f ist linear mit Steigung –2.','Der Graph geht durch (0 | 2), dann pro Schritt nach rechts 2 nach unten.'],sol:'Gerade durch (0 | 2) und (1 | 0): f(x) = –2 · x + 2',solFig(d){d.innerHTML=fig16(null,true).s},
 expl:'Eine konstante Ableitung –2 bedeutet überall dieselbe Steigung –2: f ist linear. Mit f(0) = 2 ist f(x) = –2x + 2. Gitterpunkte darauf: (–1 | 4) fällt aus dem Bild, (0 | 2), (1 | 0), (2 | –2).'}]});

/* 17 */
const f17=x=>-0.6*x*x*(x-3);
function fig17(){const pl=P({W:320,H:220,x0:-0.9,x1:3.6,y0:-0.6,y1:2.8,l:10,r:10,t:10,b:18});let s=pl.axes([],[],'x','f(x)',true)+'<path d="'+pl.path(f17,-0.75,3.15)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>';
 [[0,'O'],[1,'x₁'],[2,'x₂'],[3,'x₃']].forEach(([x,l])=>s+='<circle cx="'+pl.sx(x)+'" cy="'+pl.sy(f17(x))+'" r="3.5" fill="'+INK+'"/>'+(x?ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(f17(x)),GRID,1,'3 3'):'')+tx(pl.sx(x)+(x?0:-8),pl.sy(0)+15,l,{it:1,a:'middle'}));return box(320,220,s,'Graph von f mit vier Punkten')}
T1.push({nr:17,title:'Punkte auf einem Graphen',items:[{id:'A17',type:'zuord',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Nachstehend ist der Graph der Polynomfunktion 3. Grades f dargestellt. Zusätzlich sind vier Punkte mit den x-Koordinaten 0, x<sub>1</sub>, x<sub>2</sub> und x<sub>3</sub> eingezeichnet. Diese vier Punkte sind charakteristische Punkte des Graphen (Schnittpunkte mit den Achsen, Extrempunkte, Wendepunkt).'+fig17()+'<b>Aufgabenstellung:</b><br>Ordnen Sie den vier Stellen 0, x<sub>1</sub>, x<sub>2</sub> und x<sub>3</sub> jeweils die zutreffende Aussage aus A bis F zu.',
 rows:[['0','C'],['x<sub>1</sub>','F'],['x<sub>2</sub>','A'],['x<sub>3</sub>','B']],
 opts:[['A','An dieser Stelle ist die erste Ableitung gleich null und die zweite Ableitung negativ.'],['B','An dieser Stelle sind die erste und die zweite Ableitung negativ.'],['C','An dieser Stelle ist die erste Ableitung gleich null und die zweite Ableitung positiv.'],['D','An dieser Stelle sind die erste und die zweite Ableitung positiv.'],['E','An dieser Stelle sind die erste und die zweite Ableitung gleich null.'],['F','An dieser Stelle ist die erste Ableitung positiv und die zweite Ableitung gleich null.']],
 hints:['NEW: Tiefpunkt bei 0, Wendepunkt bei x₁, Hochpunkt bei x₂.','Bei x₃ fällt f und ist rechtsgekrümmt.'],sol:'0 → C &nbsp; x<sub>1</sub> → F &nbsp; x<sub>2</sub> → A &nbsp; x<sub>3</sub> → B',
 expl:'Bei 0 ist ein Tiefpunkt: f′ = 0, f″ &gt; 0. Bei x<sub>1</sub> steigt f und wechselt die Krümmung: f′ &gt; 0, f″ = 0. Bei x<sub>2</sub> ist ein Hochpunkt: f′ = 0, f″ &lt; 0. Bei x<sub>3</sub> fällt f und ist rechtsgekrümmt: beide Ableitungen negativ.'}]});

/* 18 */
const f18=x=>-x*(x*x-16)/8;
function fig18(){const pl=P({W:320,H:300,x0:-6.6,x1:6.6,y0:-6.6,y1:6.6,l:10,r:10,t:10,b:10});let s='';const sh=(a,b)=>{let d='M'+pl.sx(a)+' '+pl.sy(0);for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;d+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(f18(x)).toFixed(1)}return '<path d="'+d+' Z" fill="rgba(31,42,68,.22)"/>'};
 s+=grid(pl,-6,6,-6,6)+sh(-4,0)+sh(0,4)+pl.axes([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6],[-6,-5,-4,-3,-2,-1,1,2,3,4,5,6],'x','f(x)',true).replace(/font-size="11"/g,'font-size="9"')+'<path d="'+pl.path(f18,-5.3,5.3)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(-5),pl.sy(5),'f',{it:1,fs:13});
 return box(320,300,s,'Graph von f mit zwei grauen Flächen')}
const I18=(a,b)=>'∫<sub>'+a+'</sub><sup>'+b+'</sup> f(x) dx';
T1.push({nr:18,title:'Flächeninhalt',items:[{id:'A18',type:'mc',gk:'AN 4.3*',
 q:'Nachstehend ist der Graph der Funktion f: ℝ → ℝ mit ganzzahligen Nullstellen dargestellt.'+fig18()+'Die Flächeninhalte der beiden grau markierten Bereiche sind gleich groß.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Ausdrücke an, mit denen der Flächeninhalt des gesamten grau markierten Bereichs berechnet werden kann.',
 opts:['2 · '+I18(0,4),I18(0,4)+' – '+I18(-4,0),'2 · '+I18(-4,0),I18(-4,0)+' – '+I18(0,4),'| '+I18(-4,4)+' |'],right:[0,1],
 hints:['Von 0 bis 4 liegt die Fläche über der Achse, das Integral ist positiv.','Von –4 bis 0 ist das Integral negativ.'],sol:'2 · ∫<sub>0</sub><sup>4</sup> f(x) dx und ∫<sub>0</sub><sup>4</sup> f(x) dx – ∫<sub>–4</sub><sup>0</sup> f(x) dx',
 expl:'Das Integral von 0 bis 4 ist positiv und gleich einer Fläche. Doppelt genommen ergibt es beide Flächen. Das Integral von –4 bis 0 ist negativ, mit Minus davor wird es positiv. Über –4 bis 4 heben sich die beiden auf: Das Ergebnis ist 0.'}]});

/* 19 */
T1.push({nr:19,title:'Monatsgehälter',items:[{id:'A19',type:'input',gk:'WS 1.3*',
 q:'Ein bestimmtes Unternehmen hat zwei Abteilungen.<br>In der ersten Abteilung gibt es 14 Angestellte und in der zweiten Abteilung gibt es 26 Angestellte.<br>Über die Monatsgehälter der Angestellten ist Folgendes bekannt:<br>• Das arithmetische Mittel der Monatsgehälter aller 40 Angestellten beträgt € 2.280,50.<br>• Das arithmetische Mittel der Monatsgehälter der Angestellten der zweiten Abteilung beträgt € 2.200,00.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie das arithmetische Mittel x̄ der Monatsgehälter der Angestellten der ersten Abteilung.',
 fields:[IN('<span class="b6">x̄ =</span>','€',110,'Mittelwert')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-2430)<0.01)return ok('Richtig: (40 · 2 280,50 – 26 · 2 200) : 14 = 2 430 €.');if(Math.abs(v-2361)<0.01)return no('So geht es nur bei gleich großen Abteilungen. Gewichten: Summe aller Gehälter minus Summe der zweiten Abteilung.');return no('Noch nicht. Summe aller Gehälter: 40 · 2 280,50. Davon die 26 · 2 200 der zweiten Abteilung abziehen.')},
 hints:['Summe aller Gehälter: 40 · 2 280,50 = 91 220.','Zweite Abteilung: 26 · 2 200 = 57 200.'],sol:'x̄ = '+fr('40 · 2 280,50 – 26 · 2 200',14)+' = 2 430 €',
 expl:'Mittelwerte verrechnet man über Summen. Alle zusammen verdienen 91 220 €, die zweite Abteilung 57 200 €. Bleiben 34 020 € für 14 Personen: 2 430 € im Schnitt.'}]});

/* 20 */
T1.push({nr:20,title:'Zufallsversuch',items:[{id:'A20',type:'zuord',gk:'WS 3.2*',pm:'[0 / ½ / 1 P.]',
 q:'Bei einem bestimmten Zufallsversuch tritt als Ergebnis entweder „Erfolg“ oder „Misserfolg“ ein.<br>Die Zufallsvariable X gibt an, wie oft „Erfolg“ eintritt, wenn dieser Zufallsversuch 7-mal durchgeführt wird.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Wahrscheinlichkeiten jeweils die jedenfalls gleich große Wahrscheinlichkeit aus A bis F zu.',
 rows:[['P(X &lt; 3)','C'],['P(X ≤ 3)','F'],['P(X ≥ 3)','A'],['P(X &gt; 3)','E']],
 opts:[['A','P(X &gt; 2)'],['B','1 – P(X ≤ 4)'],['C','P(X ≤ 2)'],['D','P(X = 3) + P(X &gt; 4)'],['E','P(X = 4) + P(X ≥ 5)'],['F','1 – P(X &gt; 3)']],
 hints:['X nimmt nur ganze Werte an: X &lt; 3 ist dasselbe wie X ≤ 2.','Schreiben Sie jedes Ereignis als Liste: X &gt; 3 heißt 4, 5, 6 oder 7.'],sol:'P(X &lt; 3) → C &nbsp; P(X ≤ 3) → F &nbsp; P(X ≥ 3) → A &nbsp; P(X &gt; 3) → E',
 expl:'X &lt; 3 = {0, 1, 2} = X ≤ 2. X ≤ 3 ist das Gegenereignis von X &gt; 3. X ≥ 3 = X &gt; 2. X &gt; 3 = {4, 5, 6, 7} = „X = 4 oder X ≥ 5“. D lässt X = 4 aus, B ist X ≥ 5.'}]});

/* 21 */
T1.push({nr:21,title:'Kartenspiel',items:[{id:'A21',type:'input',gk:'WS 2.3',
 q:'Für die 8 Karten eines Kartenspiels gilt:<br>• 3 Karten sind mit „1“ beschriftet.<br>• 3 Karten sind mit „2“ beschriftet.<br>• 2 Karten sind mit „3“ beschriftet.<br>Diese 8 Karten werden gemischt. Anschließend werden 2 Karten aufgedeckt.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit dafür, dass mindestens 1 der 2 aufgedeckten Karten mit einer ungeraden Zahl beschriftet ist.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'Wahrscheinlichkeit',{text:1})],
 grade:a=>{const v=vF((a.v||[])[0]),w=v>1.5?v/100:v;if(Math.abs(w-25/28)<0.0006)return ok('Richtig: 1 – 3/8 · 2/7 = 25/28 ≈ 0,893.');if(Math.abs(w-55/64)<0.0006)return no('So rechnet man mit Zurücklegen. Die zweite Karte kommt aus nur noch 7 Karten.');if(Math.abs(w-5/14)<0.0006)return no('Das ist „beide ungerade“. Mindestens eine heißt auch genau eine.');return no('Noch nicht. Gegenereignis: beide Karten gerade, also beide mit „2“.')},
 hints:['Ungerade: „1“ und „3“, zusammen 5 Karten.','Gegenereignis: zwei Mal „2“: '+fr(3,8)+' · '+fr(2,7)+'.'],sol:'1 – '+fr(3,8)+' · '+fr(2,7)+' = '+fr(25,28)+' ≈ 0,893',
 expl:'Nur die Karten mit „2“ sind gerade. Keine ungerade Karte heißt: beide zeigen „2“, mit 3/8 · 2/7 = 6/56. Das Gegenereignis „mindestens eine ungerade“ hat 1 – 6/56 = 25/28.'}]});

/* 22 */
T1.push({nr:22,title:'Bit-Kombinationen',items:[{id:'A22',type:'mc',gk:'WS 2.4*',
 q:'Ein Computer rechnet mit sogenannten Bits. Ein Bit kann entweder den Wert 0 oder den Wert 1 annehmen. Eine beliebige Abfolge aus acht Bits wird Byte genannt.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie diejenige Interpretation an, die im gegebenen Sachzusammenhang für '+binom(8,3)+' zutrifft.',
 opts:[binom(8,3)+' gibt die Wahrscheinlichkeit an, dass in einem Byte die ersten drei Bit 1er sind.',binom(8,3)+' gibt die Wahrscheinlichkeit an, dass in einem Byte genau drei 1er hintereinander auftreten.',binom(8,3)+' gibt die Wahrscheinlichkeit an, dass in einem Byte genau drei 1er enthalten sind.',binom(8,3)+' gibt die Anzahl der Möglichkeiten an, dass in einem Byte genau drei 1er enthalten sind.',binom(8,3)+' gibt die Anzahl der Möglichkeiten an, dass in einem Byte genau drei 1er hintereinander auftreten.',binom(8,3)+' gibt die Anzahl der Möglichkeiten an, dass in einem Byte die ersten drei Bit 1er sind.'],right:[3],
 hints:[binom(8,3)+' = 56 ist größer als 1, also keine Wahrscheinlichkeit.','Es zählt, auf wie viele Arten man 3 der 8 Stellen auswählen kann.'],sol:binom(8,3)+' gibt die Anzahl der Möglichkeiten an, dass in einem Byte genau drei 1er enthalten sind.',
 expl:'(8 über 3) = 56 zählt die Möglichkeiten, 3 der 8 Plätze mit 1 zu belegen, ohne Rücksicht auf die Lage. Wahrscheinlichkeiten können nicht 56 sein. „Hintereinander“ gibt es nur 6 Lagen, „die ersten drei“ nur eine.'}]});

/* 23 */
function fig23(){const cx=110,cy=110,R=92,lab=['€ a','€ 0','€ a','€ 0','€ 2 · a','€ 0','€ a','€ 4 · a'],sh=['#D8DCE4','#FFFFFF','#D8DCE4','#FFFFFF','#9AA2B4','#FFFFFF','#D8DCE4','#9AA2B4'];let s='';
 lab.forEach((l,i)=>{const a0=-Math.PI/2+i*Math.PI/4,a1=a0+Math.PI/4,am=(a0+a1)/2;s+='<path d="M'+cx+' '+cy+' L'+(cx+R*Math.cos(a0)).toFixed(1)+' '+(cy+R*Math.sin(a0)).toFixed(1)+' A '+R+' '+R+' 0 0 1 '+(cx+R*Math.cos(a1)).toFixed(1)+' '+(cy+R*Math.sin(a1)).toFixed(1)+' Z" fill="'+sh[i]+'" stroke="'+INK+'" stroke-width="1.2"/>'+tx((cx+R*0.66*Math.cos(am)).toFixed(1),(cy+R*0.66*Math.sin(am)+4).toFixed(1),l,{a:'middle',fs:11})});
 s+='<path d="M'+cx+' '+cy+' L'+(cx+40)+' '+(cy-40)+'" stroke="'+INK+'" stroke-width="4" stroke-linecap="round"/><circle cx="'+cx+'" cy="'+cy+'" r="6" fill="'+INK+'"/>';return box(220,220,s,'Glücksrad mit acht gleich großen Sektoren')}
T1.push({nr:23,title:'Glücksrad',items:[{id:'A23',type:'input',gk:'WS 3.1',
 q:'In der Mitte des unten abgebildeten Glücksrads ist ein Zeiger montiert. Für jede Drehung des Zeigers gilt:<br>Der Zeiger bleibt in jedem Sektor mit der Wahrscheinlichkeit '+fr(1,8)+' stehen.<br>Die Gewinne, die ausbezahlt werden, wenn der Zeiger im entsprechenden Sektor stehen bleibt, sind auf dem nachstehend abgebildeten Glücksrad angeschrieben (a ∈ ℝ<sup>+</sup>).'+fig23()+'Der Zeiger wird 1-mal gedreht.<br>Die Zufallsvariable X gibt dabei die Höhe des ausbezahlten Gewinns an.<br>Für den Erwartungswert in Euro gilt: E(X) = 4,5<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie a.',
 fields:[IN('<span class="b6">a =</span>','',80,'a')],
 grade:a=>{const v=vF((a.v||[])[0]);if(Math.abs(v-4)<1e-9)return ok('Richtig: (3a + 2a + 4a) : 8 = 9a/8 = 4,5, a = 4.');if(Math.abs(v-4.5/7*8/1)<0.01||Math.abs(v-36/7)<0.01)return no('Zählen Sie die Sektoren mit € a genau: Es sind drei.');if(Math.abs(v-0.5)<0.01)return no('Nicht durch 9 teilen und fertig: 9a/8 = 4,5 ergibt a = 4.');return no('Noch nicht. E(X) = Summe aller Gewinne · 1/8.')},
 hints:['Sektoren: 3 × € a, 3 × € 0, 1 × € 2a, 1 × € 4a.','E(X) = '+fr('3a + 2a + 4a',8)+'.'],sol:'a = 4',
 expl:'E(X) = (3 · a + 3 · 0 + 2a + 4a) : 8 = 9a/8. Aus 9a/8 = 4,5 folgt a = 4.'}]});

/* 24 */
const D24=(()=>{const b=(n,p,k)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return c*Math.pow(p,k)*Math.pow(1-p,n-k)};const B=p=>[0,1,2,3,4,5,6,7,8].map(k=>b(8,p,k));return [Array(9).fill(1/9),[.2,.14,.1,.06,.04,.06,.1,.14,.16],B(.5),[.15,.18,.19,.16,.09,.04,.03,.04,.12],B(.6)]})();
function fig24(i){const d=D24[i],mx=0.3,X=k=>24+k*22,Y=v=>92-v/mx*78;let s=ln(14,Y(0),X(8)+16,Y(0),INK,1.2)+ln(X(0)-6,Y(0)+4,X(0)-6,6,INK,1.2)+tx(X(0)-2,14,'P(X<tspan baseline-shift="sub" font-size="7">'+(i+1)+'</tspan> = k)',{it:1,fs:9})+tx(X(8)+14,Y(0)-6,'k',{it:1,fs:9});
 d.forEach((v,k)=>s+=ln(X(k),Y(0),X(k),Y(v),INK,3)+tx(X(k),Y(0)+11,k,{a:'middle',fs:8}));return sv(230,108,s)}
T1.push({nr:24,title:'Binomialverteilung',items:[{id:'A24',type:'mc',gk:'WS 3.2*',grid:true,
 q:'Gegeben sind die fünf Zufallsvariablen X<sub>1</sub>, X<sub>2</sub>, X<sub>3</sub>, X<sub>4</sub> und X<sub>5</sub>, die nur ganzzahlige Werte von 0 bis 8 annehmen. Deren Wahrscheinlichkeitsverteilungen sind in den unten stehenden Abbildungen dargestellt.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Abbildungen an, die einer Binomialverteilung entsprechen können.',
 opts:[0,1,2,3,4].map(fig24),right:[2,4],
 hints:['Eine Binomialverteilung hat genau einen Gipfel und fällt nach beiden Seiten ab.','Gleich hohe Balken oder zwei Gipfel passen nicht.'],sol:'die Verteilungen von X<sub>3</sub> und X<sub>5</sub>',
 expl:'Binomialverteilungen steigen bis zu einem Gipfel nahe n · p und fallen dann. X<sub>3</sub> passt zu p = 0,5 (symmetrisch um 4), X<sub>5</sub> zu p ≈ 0,6. X<sub>1</sub> ist gleichverteilt, X<sub>2</sub> und X<sub>4</sub> haben zwei Gipfel.'}]});

window.T1_2023_05=T1;
})();
/* Maturatrainer · Probematura Haupttermin 3. Mai 2023, Teil 2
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
const {svgPt:sP}=PK;

/* ================= 25 Schwimmbecken ================= */
const W25=t=>-t*t*t/96+t*t/4-35*t/24,f25=x=>8/125*x*x*x-12/25*x*x+4;
function fig25(){const pl=P({W:380,H:200,x0:-0.4,x1:5.8,y0:-0.4,y1:4.8,l:10,r:10,t:10,b:10});let s=pl.axes([],[],'x in m','f(x) in m',true)+'<path d="'+pl.path(f25,0,5)+'" fill="none" stroke="'+INK+'" stroke-width="2.6"/>'+tx(pl.sx(2.9),pl.sy(f25(2.9))-10,'f',{it:1,fs:13})+tx(pl.sx(1.6),pl.sy(4.3),'Wasserrutsche',{fs:11})+tx(pl.sx(0)-6,pl.sy(0)+13,'O',{it:1,a:'end'});return box(380,200,s,'Profil der Wasserrutsche')}
T2.push({nr:25,teil:2,title:'Schwimmbecken',intro:'In einem Freibad gibt es verschiedene Schwimmbecken.',items:[
{id:'25a1',label:'a1',type:'lueck',gk:'FA 1.7*',pm:'[0 / ½ / 1 P.]',
 q:'Das Volumen eines bestimmten quaderförmigen Schwimmbeckens kann mithilfe der Gleichung V = a<sup>2</sup> · h berechnet werden.<br>a … Seitenlänge der quadratischen Grundfläche<br>h … Tiefe des Schwimmbeckens<br>Betrachtet werden die Funktion V: ℝ<sup>+</sup> → ℝ<sup>+</sup>, a ↦ V(a) bei konstantem h und die Funktion h: ℝ<sup>+</sup> → ℝ<sup>+</sup>, V ↦ h(V) bei konstantem a.<br><br><b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Funktion V ist eine {1}, die Funktion h ist eine {2}.',g1:['lineare Funktion','quadratische Funktion','Quadratwurzelfunktion'],g2:['lineare Funktion','quadratische Funktion','Quadratwurzelfunktion'],ans:[1,0],
 hints:['V(a) = h · a²: Die Variable a steht im Quadrat.','h(V) = V : a² = '+fr(1,'a<sup>2</sup>')+' · V: V steht einfach da.'],sol:'① quadratische Funktion &nbsp; ② lineare Funktion',expl:'Bei festem h ist V = h · a² eine quadratische Funktion von a. Nach h umgeformt: h = V : a². Bei festem a ist 1/a² eine Konstante, also h linear in V.',
 walk:()=>[{t:'Umformen',html:'<h3>Wo steht die Variable?</h3>'+HANDBTNS,fig:handStep([['V(a) = h · a<sup>2</sup>','h fest → quadratisch'],['h(V) = '+fr('V','a<sup>2</sup>')+' = '+fr(1,'a<sup>2</sup>')+' · V','a fest → linear']])}]},
{id:'25b1',label:'b1',type:'input',gk:'FA 1.7*',
 q:'Zum Füllen eines anderen Schwimmbeckens werden p Pumpen verwendet, die pro Stunde jeweils die gleiche Wassermenge in das Schwimmbecken pumpen. Für p = 2 beträgt die Fülldauer 19 h.<br><br><b>1)</b> Stellen Sie unter Verwendung der Anzahl p der Pumpen eine Formel zur Berechnung der Fülldauer T (in h) auf.',
 fields:[IN('<span class="b6">T =</span>','',180,'Formel für T',{text:1})],
 grade:a=>{const f=Ex((a.v||[])[0],['p']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie p.');const T=[{p:1},{p:2},{p:5}],ch=g=>sameF(f,g,T);if(ch(V=>38/V.p))return ok('Richtig: T = 38 : p.');if(ch(V=>19/V.p))return no('Bei p = 2 muss 19 herauskommen. Wie lange bräuchte eine Pumpe allein?');if(ch(V=>9.5*V.p))return no('Mehr Pumpen, kürzere Zeit: indirekt proportional.');return no('Noch nicht. p · T ist immer gleich, nämlich 2 · 19.')},
 hints:['Doppelt so viele Pumpen, halbe Zeit.','Eine Pumpe bräuchte 2 · 19 = 38 h.'],sol:'T = '+fr(38,'p'),expl:'Die Arbeit ist fix: p · T = 2 · 19 = 38 Pumpenstunden. Also T = 38 : p. Probe: p = 2 ergibt 19 h.',
 walk:()=>[{t:'Händisch',html:'<h3>Indirekt proportional</h3>'+HANDBTNS,fig:handStep([['p · T = konstant',''],['2 · 19 = 38',''],['T = '+fr(38,'p'),'']])}]},
{id:'25b2',label:'b2',type:'input',gk:'AN 4.3*',
 q:'Die Wassermenge in diesem Schwimmbecken nimmt durch Verdunstung und durch betriebsbedingte Ursachen ab. Dabei beschreibt die Funktion W: [0; 10] → ℝ mit<div class="formula">W(t) = –'+fr(1,96)+' · t<sup>3</sup> + '+fr(1,4)+' · t<sup>2</sup> – '+fr(35,24)+' · t</div>modellhaft die momentane Änderungsrate der Wassermenge zum Zeitpunkt t an einem bestimmten Tag (t in h, W(t) in m<sup>3</sup>/h).<br><br><b>2)</b> Ermitteln Sie die Abnahme der Wassermenge (in m<sup>3</sup>) im Zeitintervall [0; 6].',
 fields:[IN('<span class="b6">Abnahme =</span>','m³',100,'Abnahme')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(Math.abs(v),11.625,0.01))return ok('Richtig: ∫ von 0 bis 6 ergibt –11,625, also 11,625 m³ Abnahme.');if(tol(Math.abs(v),W25(6),0.01)||tol(Math.abs(v),1.5,0.01))return no('Das ist die Rate zum Zeitpunkt 6. Die Abnahme ist das Integral über [0; 6].');return no('Noch nicht. W ist eine Änderungsrate. Wie kommt man von der Rate zur gesamten Änderung?')},
 hints:['Rate integrieren ergibt die Änderung der Menge.','∫<sub>0</sub><sup>6</sup> W(t) dt ist negativ, die Abnahme ist der Betrag.'],sol:'| '+IS(0,6,'W(t) dt')+' | = 11,625 m³',expl:'Integriert man die Änderungsrate, erhält man die Änderung der Wassermenge: –11,625 m³. Die Abnahme ist 11,625 m³, auch die Angabe –11,625 gilt laut Korrekturheft als richtig.',
 walk:()=>[{t:'Grafik',html:'<h3>Fläche unter der Achse</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:10,y0:-3,y1:1});const go=()=>anim(1600,k=>{let s=pl.axes([2,4,6,8,10],[-3,-2,-1,1],'t in h','W(t)');const e=6*Math.min(1,k*1.3);if(e>0.05)s+='<path d="'+pl.area(W25,0,e)+'" fill="rgba(255,181,71,.3)"/>';s+='<path d="'+pl.path(W25,0,10)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';if(k>.8)s+=T(pl.sx(3),pl.sy(-2.4),'∫ = –11,625 m³',AM,{a:'middle'});el.innerHTML=SV('Änderungsrate W',s)});go();return go}},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['W(t) := -1/96 t^3 + 1/4 t^2 - 35/24 t',''],['Integral(W(t), t, 0, 6)','-93/8 = -11.625']],['','Negativ: Die Menge nimmt ab.'])}]},
{id:'25c1',label:'c1',type:'input',gk:'AN 3.3*',
 q:'In der nachstehenden Abbildung ist das seitliche Profil einer bestimmten Wasserrutsche modellhaft dargestellt.'+fig25()+'Das seitliche Profil der Wasserrutsche ist durch den Graphen der Funktion f: [0; 5] → ℝ mit f(x) = '+fr(8,125)+' · x<sup>3</sup> – '+fr(12,25)+' · x<sup>2</sup> + 4 gegeben (x in m, f(x) in m).<br><br><b>1)</b> Ermitteln Sie die Stelle x<sub>1</sub>, an der die Wasserrutsche am steilsten bergab verläuft.',
 fields:[IN('<span class="b6">x<sub>1</sub> =</span>','m',80,'x1')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,2.5,0.01))return ok('Richtig: f″(x) = 0 bei x = 2,5.');if(tol(v,0,0.01)||tol(v,5,0.01))return no('Dort ist die Rutsche waagrecht (f′ = 0). Am steilsten ist sie an der Wendestelle.');if(tol(v,-1.2,0.01))return no('Das ist die Steigung dort. Gefragt ist die Stelle.');return no('Noch nicht. Steilste Stelle = Extremstelle von f′ = Wendestelle von f.')},
 hints:['Am steilsten heißt: f′ ist dort am kleinsten.','Extremstelle von f′: f″(x) = 0.'],sol:'f″(x) = '+fr(48,125)+' · x – '+fr(24,25)+' = 0 &nbsp;⇒&nbsp; x<sub>1</sub> = 2,5',expl:'Die Steigung ist f′. Ihr kleinster Wert liegt dort, wo f′ eine Extremstelle hat, also f″ = 0. Das ist die Wendestelle von f bei x = 2,5. Dort ist f′(2,5) = –1,2.',
 walk:()=>[{t:'Grafik',html:'<h3>Wendepunkt = steilste Stelle</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:5.2,y0:-0.3,y1:4.4});const go=()=>anim(1600,k=>{let s=pl.axes([1,2,3,4,5],[1,2,3,4],'x in m','f(x)')+'<path d="'+pl.path(f25,0,5)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';const x=0.2+4.6*Math.min(1,k*1.2),m=24/125*x*x-24/25*x;s+=ln(pl.sx(x-0.6),pl.sy(f25(x)-0.6*m),pl.sx(x+0.6),pl.sy(f25(x)+0.6*m),Math.abs(x-2.5)<0.25?AM:WH,2.5)+T(pl.sx(4.2),pl.sy(3.8),'f′ = '+m.toFixed(2).replace('.',','),Math.abs(x-2.5)<0.25?AM:TX);if(k>.85)s+='<circle cx="'+pl.sx(2.5)+'" cy="'+pl.sy(2)+'" r="6" fill="'+AM+'"/>'+T(pl.sx(2.6),pl.sy(2)-12,'x = 2,5',AM);el.innerHTML=SV('Steigung entlang der Rutsche',s)});go();return go}},
  {t:'Händisch',html:'<h3>Zweite Ableitung null</h3>'+HANDBTNS,fig:handStep([['f′(x) = '+fr(24,125)+' · x<sup>2</sup> – '+fr(24,25)+' · x',''],['f″(x) = '+fr(48,125)+' · x – '+fr(24,25),''],['f″(x) = 0 ⇒ x = 2,5','']])}]}
]});

/* ================= 26 Fitnessuhren ================= */
const H26=[[0,20,0.02],[20,30,0.05],[30,50,0.005]];
function fig26c(hs,show){const X=v=>40+v*5.6,Y=v=>200-v/0.055*180;let s='<svg viewBox="0 0 340 236" style="max-width:380px;margin:10px auto;touch-action:none;display:block" role="img" aria-label="Histogramm Abweichungen">';
 for(let k=0;k<=11;k++){const v=k*0.005;s+='<line x1="'+X(0)+'" y1="'+Y(v)+'" x2="'+X(50)+'" y2="'+Y(v)+'" stroke="'+(k%2?'rgba(31,42,68,.07)':GRID)+'"/>'+(k%2?'':tx(X(0)-4,Y(v)+3,String(Math.round(v*100)/100).replace('.',','),{fs:8,a:'end'}))}
 for(let t=0;t<=50;t+=5)s+='<line x1="'+X(t)+'" y1="'+Y(0)+'" x2="'+X(t)+'" y2="'+Y(0.055)+'" stroke="'+GRID+'"/>'+tx(X(t),Y(0)+12,t,{fs:8,a:'middle'});
 s+='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(51)+'" y2="'+Y(0)+'" stroke="'+INK+'"/><line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(0.056)+'" stroke="'+INK+'"/>'+tx(X(50),Y(0)+26,'Abweichung in %',{fs:9,a:'end'});
 H26.forEach((c,i)=>{const h=show?c[2]:(hs||[])[i];if(h)s+='<rect x="'+X(c[0])+'" y="'+Y(h)+'" width="'+(X(c[1])-X(c[0]))+'" height="'+(Y(0)-Y(h))+'" fill="'+(show?'rgba(46,139,87,.25)':'rgba(31,79,191,.2)')+'" stroke="'+(show?OKC:PEN)+'" stroke-width="2"/>'});
 return {s:s+'</svg>',X,Y}}
function fig26a(){let s='<path d="M40 170 L330 170 L330 40 Z" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="M318 170 v-12 h12" fill="none" stroke="'+INK+'"/>'+tx(180,96,'3,1 km',{a:'end',fs:12})+'<circle cx="40" cy="170" r="4" fill="'+INK+'"/><circle cx="330" cy="40" r="4" fill="'+INK+'"/>'+tx(40,188,'Start (680 m)',{fs:11})+tx(330,30,'Gipfelhaus (1 820 m)',{fs:11,a:'end'});return box(360,200,s,'Skizze der Bergtour')}
T2.push({nr:26,teil:2,title:'Fitnessuhren',intro:'Fitnessuhren sind Armbanduhren, die bei sportlichen Aktivitäten verwendet werden können.',items:[
{id:'26a1',label:'a1',type:'input',gk:'AG 4.1*',
 q:'Eine 3,1 km lange Bergtour führt vom Start auf 680 m Seehöhe zu einem Gipfelhaus auf 1 820 m Seehöhe. Der dabei zurückgelegte Weg wird modellhaft als geradlinig mit konstanter Steigung angenommen und ist in der nachstehenden Skizze (nicht maßstabgetreu) dargestellt.'+fig26a()+'Der Weg der Bergtour weist eine Steigung von a % auf.<br><br><b>1)</b> Ermitteln Sie a.',
 fields:[IN('<span class="b6">a =</span>','%',90,'a')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,39.55,0.1)||tol(v,0.3955,0.001))return ok('Richtig: 1 140 : 2 882,8 ≈ 0,395, also rund 39,5 %.');if(tol(v,36.77,0.1)||tol(v,0.3677,0.001))return no('3,1 km ist der schräge Weg, nicht die waagrechte Strecke. Steigung = Höhe : waagrechte Länge.');if(tol(v,58.7,0.2))return no('1 820 ist die Seehöhe am Gipfel. Der Höhenunterschied beträgt 1 140 m.');return no('Noch nicht. Steigung ist Höhenunterschied durch waagrechte Länge. Die Streckenlänge ist aber schräg.')},
 hints:['Höhenunterschied: 1 820 – 680 = 1 140 m.','Waagrechte Strecke: √(3 100² – 1 140²) ≈ 2 882,8 m.'],sol:'a = '+fr('1 140','√(3 100² – 1 140²)')+' · 100 ≈ 39,5',expl:'Steigung in Prozent = Höhenunterschied : waagrechte Länge. Der 3,1 km lange Weg ist die Hypotenuse, die waagrechte Länge ist rund 2 882,8 m. 1 140 : 2 882,8 ≈ 0,395.',
 walk:()=>[{t:'Händisch',html:'<h3>Pythagoras, dann Steigung</h3>'+HANDBTNS,fig:handStep([['Δh = 1 820 – 680 = 1 140 m',''],['w = √(3 100<sup>2</sup> – 1 140<sup>2</sup>) ≈ 2 882,8 m','waagrecht'],['a = '+fr('1 140','2 882,8')+' ≈ 0,395 = 39,5 %','']])}]},
{id:'26b1',label:'b1',type:'lueck',gk:'WS 3.2*',pm:'[0 / ½ / 1 P.]',
 q:'Die Fitnessuhr Sporty ist besonders beliebt.<br>Die Wahrscheinlichkeit, dass eine zufällig ausgewählte Person in Österreich eine Fitnessuhr Sporty besitzt, beträgt p.<br>Im Rahmen einer Studie werden 160 zufällig ausgewählte Personen in Österreich befragt.<br>Die binomialverteilte Zufallsvariable X gibt die Anzahl derjenigen Personen unter den 160 Befragten an, die eine Fitnessuhr Sporty besitzen.<br><br><b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass jedenfalls eine richtige Aussage entsteht.',
 sentence:'Die Wahrscheinlichkeit, dass von den 160 Befragten niemand eine Fitnessuhr Sporty besitzt, beträgt {1}; mit {2} wird die Wahrscheinlichkeit berechnet, dass von den 160 Befragten mindestens 2 eine Fitnessuhr Sporty besitzen.',
 g1:['1 – p','p<sup>160</sup>','(1 – p)<sup>160</sup>'],g2:['1 – ['+binom(160,0)+' · p<sup>0</sup> · (1 – p)<sup>160</sup> + '+binom(160,1)+' · p<sup>1</sup> · (1 – p)<sup>159</sup>]',binom(160,0)+' · p<sup>0</sup> · (1 – p)<sup>160</sup> + '+binom(160,1)+' · p<sup>1</sup> · (1 – p)<sup>159</sup>',binom(160,2)+' · p<sup>2</sup> · (1 – p)<sup>158</sup>'],ans:[2,0],
 hints:['Niemand: Alle 160 haben keine, jede mit Wahrscheinlichkeit 1 – p.','Mindestens 2: Gegenereignis von 0 oder 1.'],sol:'① (1 – p)<sup>160</sup> &nbsp; ② 1 – [P(X = 0) + P(X = 1)]',expl:'„Niemand“ heißt 160-mal „keine Sporty“: (1 – p)<sup>160</sup>. „Mindestens 2“ rechnet man über das Gegenereignis „0 oder 1“. Die zweite Auswahl wäre genau dieses Gegenereignis, die dritte nur „genau 2“.',
 walk:()=>[{t:'Gegenereignis',html:'<h3>0, 1 oder mehr</h3>'+HANDBTNS,fig:handStep([['P(X = 0) = (1 – p)<sup>160</sup>','niemand'],['P(X ≥ 2) = 1 – P(X = 0) – P(X = 1)','Gegenereignis']])}]},
{id:'26c1',label:'c1',gk:'WS 1.2*',
 q:'Fitnessuhren zeigen unter anderem den Kalorienverbrauch bei einer sportlichen Aktivität an.<br>Im Rahmen einer Studie wird bei 60 Personen die prozentuelle Abweichung des tatsächlichen Kalorienverbrauchs bei einer sportlichen Aktivität vom jeweiligen Messergebnis ihrer Fitnessuhren untersucht.<br>Diese Abweichungen mit den jeweils zugehörigen absoluten Häufigkeiten sind in der nachstehenden Tabelle nach Klassen zusammengefasst.<table class="tbl"><tr><th>Abweichung in %</th><th>absolute Häufigkeit</th></tr><tr><td>[0; 20)</td><td>24</td></tr><tr><td>[20; 30)</td><td>30</td></tr><tr><td>[30; 50]</td><td>6</td></tr></table><b>1)</b> Erstellen Sie ein Histogramm, in dem für die drei oben angegebenen Klassen die relativen Häufigkeiten als Flächeninhalte von Rechtecken dargestellt sind. <span style="opacity:.7">(Tippen Sie über einer Klasse auf die gewünschte Höhe.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const f=fig26c(a.h);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Rechtecke löschen</button></div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='pointer';svg.onpointerdown=e=>{const p=sP(svg,e),t=(p[0]-40)/5.6,v=Math.round((200-p[1])/180*0.055/0.0025)*0.0025;const i=H26.findIndex(c=>t>=c[0]&&t<c[1]+(c[1]===50?0.5:0));if(i<0||v<=0)return;a.h=(a.h||[0,0,0]).slice();a.h[i]=+v.toFixed(4);ch();draw()}}
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.h=null;ch();draw()}};draw()},
 grade:a=>{const h=a.h||[];if(!h.some(Boolean))return no('Noch keine Rechtecke.');const okk=H26.map((c,i)=>Math.abs((h[i]||0)-c[2])<=0.0013);if(okk.every(Boolean))return ok('Richtig: Höhen 0,02, 0,05 und 0,005.');
   if(Math.abs((h[0]||0)-0.04)<0.0013&&Math.abs((h[1]||0)-0.05)<0.0013)return no('Die mittlere Klasse stimmt. Die erste ist 20 breit: 0,4 : 20 = 0,02.');return no(okk.filter(Boolean).length+' von 3 Rechtecken stimmen. Höhe = relative Häufigkeit : Klassenbreite.')},
 hints:['Relative Häufigkeiten: 24/60 = 0,4, 30/60 = 0,5, 6/60 = 0,1.','Höhe = relative Häufigkeit : Klassenbreite (20, 10, 20).'],sol:'Höhen 0,02 über [0; 20), 0,05 über [20; 30), 0,005 über [30; 50]',solFig(d){d.innerHTML=fig26c(null,true).s},
 expl:'Die Fläche jedes Rechtecks soll die relative Häufigkeit sein. Fläche = Breite · Höhe, also Höhe = relative Häufigkeit : Breite: 0,4 : 20 = 0,02, 0,5 : 10 = 0,05, 0,1 : 20 = 0,005. Die mittlere Klasse ist nur halb so breit, deshalb sticht sie heraus.',
 walk:()=>[{t:'Händisch',html:'<h3>Höhe = Anteil : Breite</h3>'+HANDBTNS,fig:handStep([[fr(24,60)+' = 0,4 → 0,4 : 20 = 0,02','[0; 20)'],[fr(30,60)+' = 0,5 → 0,5 : 10 = 0,05','[20; 30)'],[fr(6,60)+' = 0,1 → 0,1 : 20 = 0,005','[30; 50]']])}]},
{id:'26c2',label:'c2',type:'open',gk:'WS 1.3*',rows:3,ph:'Begründung …',
 q:'<b>2)</b> Begründen Sie, warum der Median der Datenliste (die der obigen Tabelle zugrunde liegt) im Intervall [20; 30) liegen muss.',
 rub:{min:20,need:2,crit:[{t:'Median = Mittel des 30. und 31. Werts (60 Werte)',any:[/30\.?\s*(und|&|,)\s*(dem\s*)?31\.?/i,/(mitte|hälfte|50\s*%)[^.]{0,60}(30|60)/i,/60\s*werte/i]},{t:'die ersten 24 liegen unter 20, die Werte 25 bis 54 in [20; 30)',any:[/24[^.]{0,80}(30|54)/i,/(25\.?|ab\s*dem\s*25)[^.]{0,40}54/i,/(30\.?|31\.?)[^.]{0,60}(liegen|liegt|in\s*der\s*(zweiten|mittleren)\s*klasse|\[\s*20\s*;\s*30)/i]}],
  flags:[{re:/höchste\s*(säule|balken|rechteck)|am\s*häufigsten|modus/i,msg:'Die häufigste Klasse ist kein Argument für den Median. Entscheidend ist, wo der 30. und 31. Wert liegen.'}]},
 hints:['60 Werte: Der Median ist das Mittel aus dem 30. und 31. Wert.','Die Plätze 1 bis 24 sind in der ersten Klasse, 25 bis 54 in der zweiten.'],sol:'Bei 60 Werten ist der Median das arithmetische Mittel des 30. und 31. Wertes. Die Werte 25 bis 54 liegen in [20; 30), also auch der 30. und 31. und damit ihr Mittel.',expl:'Sortiert belegen die ersten 24 Werte die Klasse [0; 20), die nächsten 30 Werte (Plätze 25 bis 54) die Klasse [20; 30). Der Median ist das Mittel aus Platz 30 und 31, beide liegen in [20; 30).',
 walk:()=>[{t:'Plätze zählen',html:'<h3>Wo liegt die Mitte?</h3>'+HANDBTNS,fig:handStep([['Plätze 1 – 24','[0; 20)'],['Plätze 25 – 54','[20; 30)'],['Median: Mittel von Platz 30 und 31','beide in [20; 30)']])}]}
]});

/* ================= 27 Sauerstoffverbrauch ================= */
const I27=m=>0.158+0.488*Math.pow(m,-0.339),mR=0.2,mK=3.4;
function fig27b(sol){const pl=P({W:380,H:270,x0:-0.4,x1:7.4,y0:-0.08,y1:1.9,l:34,r:10,t:10,b:24});let s='';for(let x=0;x<=7;x++)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(1.8),GRID,1);for(let y=0;y<=1.8+1e-9;y+=0.2)s+=ln(pl.sx(0),pl.sy(y),pl.sx(7),pl.sy(y),GRID,1);
 s+=pl.axes([1,2,3,4,5,6,7],[0.2,0.4,0.6,0.8,1,1.2,1.4,1.6,1.8].map(v=>+v.toFixed(1)),'m in kg','I(m) in L/(h · kg)',true)+'<path d="'+pl.path(I27,0.06,7.2,300)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>';
 [[mR,'Ratte','m<tspan baseline-shift="sub" font-size="7">R</tspan>'],[mK,'Katze','m<tspan baseline-shift="sub" font-size="7">K</tspan>']].forEach(([m,l,ml])=>s+=ln(pl.sx(m),pl.sy(0),pl.sx(m),pl.sy(I27(m)),INK,1,'4 3')+'<circle cx="'+pl.sx(m)+'" cy="'+pl.sy(I27(m))+'" r="3.5" fill="'+INK+'"/>'+tx(pl.sx(m)+6,pl.sy(I27(m))-8,l,{fs:10})+tx(pl.sx(m),pl.sy(0)+24,ml,{it:1,a:'middle',fs:10}));
 s+=tx(pl.sx(6.2),pl.sy(I27(6.2))-8,'I',{it:1,fs:13});
 if(sol){const k=(I27(mK)-I27(mR))/(mK-mR),m1=1.01;s+=ln(pl.sx(mR),pl.sy(I27(mR)),pl.sx(mK),pl.sy(I27(mK)),OKC,1.6,'5 3')+ln(pl.sx(m1-1.2),pl.sy(I27(m1)-1.2*k),pl.sx(m1+1.6),pl.sy(I27(m1)+1.6*k),OKC,2.2)+'<circle cx="'+pl.sx(m1)+'" cy="'+pl.sy(I27(m1))+'" r="4" fill="'+OKC+'"/>'}
 return box(380,270,s,'Stoffwechselintensität I in Abhängigkeit von der Körpermasse')}
function fig27c(){let s=ln(40,180,360,180,INK,1.3)+ln(40,190,40,20,INK,1.3)+ln(40,140,330,80,INK,2.2)+ln(330,80,330,180,INK,1,'4 3')+tx(30,144,'d',{it:1,a:'end',fs:12})+tx(330,196,'t₁',{it:1,a:'middle',fs:12})+tx(40,196,'0',{a:'middle',fs:11})+tx(50,24,'u(t) in L/min',{it:1,fs:11})+tx(360,172,'t in min',{it:1,a:'end',fs:11})+tx(200,102,'u',{it:1,fs:13});return box(380,205,s,'Graph der linearen Funktion u')}
T2.push({nr:27,teil:2,title:'Sauerstoffverbrauch von Säugetieren',intro:'Bei Säugetieren gibt es einen Zusammenhang zwischen der Körpermasse und dem Sauerstoffverbrauch.',items:[
{id:'27a1',label:'a1',type:'input',gk:'FA 3.2*',
 q:'Für ein Säugetier, das sich im Beobachtungszeitraum nicht bewegt, kann der Sauerstoffverbrauch in Abhängigkeit von der Körpermasse m näherungsweise durch eine Funktion S: ℝ<sup>+</sup> → ℝ<sup>+</sup>, m ↦ S(m) beschrieben werden (m in kg, S(m) in L/h).<br>Für Katzen und Hunde mit einer Körpermasse m in kg gilt annähernd:<div class="formula">S(m) = a · m<sup>0,75</sup></div>a … positive Konstante<br>Die Körpermasse eines bestimmten Hundes ist doppelt so groß wie die einer bestimmten Katze.<br><br><b>1)</b> Berechnen Sie, um wie viel Prozent der Sauerstoffverbrauch dieses Hundes höher als der dieser Katze ist.',
 fields:[IN('<span class="b6">um rund</span>','% höher',90,'Prozent')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,68.18,0.15)||tol(v,0.6818,0.0015))return ok('Richtig: 2^0,75 ≈ 1,682, also rund 68,2 % höher.');if(tol(v,168.2,0.2)||tol(v,1.682,0.002))return no('1,682 ist der Faktor. „Um wie viel höher“ ist nur der Zuwachs.');if(tol(v,100,0.1)||tol(v,1,0.001))return no('S wächst nicht proportional mit m, sondern mit m^0,75.');if(tol(v,75,0.1))return no('0,75 ist die Hochzahl. Rechnen Sie 2^0,75.');return no('Noch nicht. S(2m) : S(m) = 2^0,75.')},
 hints:['S(2m) = a · (2m)<sup>0,75</sup> = 2<sup>0,75</sup> · a · m<sup>0,75</sup>.','Der Faktor 2<sup>0,75</sup> ≈ 1,682.'],sol:'2<sup>0,75</sup> = 1,6817…, also rund 68,2 % höher',expl:'Bei doppelter Masse wird S mit 2<sup>0,75</sup> ≈ 1,682 multipliziert. Der Hund verbraucht damit rund 68,2 % mehr Sauerstoff, nicht doppelt so viel.',
 walk:()=>[{t:'Händisch',html:'<h3>Faktor bei Potenzfunktionen</h3>'+HANDBTNS,fig:handStep([['S(2m) = a · (2m)<sup>0,75</sup>',''],['= 2<sup>0,75</sup> · S(m) ≈ 1,682 · S(m)',''],['um rund 68,2 % höher','']])}]},
{id:'27b1',label:'b1',type:'input',gk:'AN 1.3*',
 q:'Die Funktion I: ℝ<sup>+</sup> → ℝ<sup>+</sup> beschreibt die Stoffwechselintensität von Säugetieren in Abhängigkeit von ihrer Körpermasse m (m in kg, I(m) in L/(h · kg)).<br>In der nachstehenden Abbildung ist der Graph von I dargestellt.'+fig27b()+'Die Körpermasse einer Ratte wird mit m<sub>R</sub> und die einer Katze mit m<sub>K</sub> bezeichnet.<br>Für eine bestimmte Körpermasse m<sub>1</sub> ist I′(m<sub>1</sub>) gleich der mittleren Änderungsrate von I im Intervall [m<sub>R</sub>; m<sub>K</sub>].<br><br><b>1)</b> Ermitteln Sie m<sub>1</sub> mithilfe der obigen Abbildung.',
 fields:[IN('<span class="b6">m<sub>1</sub> ≈</span>','kg',80,'m1')],
 grade:a=>{const v=numP((a.v||[])[0]);if(v>=0.8&&v<=1.2)return ok('Richtig: Die Tangente parallel zur Sekante berührt bei rund 1 kg.');if(tol(v,-0.16,0.03))return no('Das ist die mittlere Änderungsrate. Gesucht ist die Stelle, an der die Tangente dieselbe Steigung hat.');if(tol(v,1.8,0.2))return no('Das ist die Mitte des Intervalls. Gesucht ist die Stelle mit Tangente parallel zur Sekante.');return no('Noch nicht. Sekante durch Ratte und Katze zeichnen, dann eine parallele Tangente.')},
 hints:['Die mittlere Änderungsrate ist die Steigung der Sekante durch die Punkte Ratte und Katze.','Verschieben Sie die Sekante parallel, bis sie den Graphen nur berührt.'],sol:'m<sub>1</sub> ≈ 1 kg (Toleranz 0,8 kg bis 1,2 kg)',solFig(d){d.innerHTML=fig27b(true)},expl:'I′(m<sub>1</sub>) ist eine Tangentensteigung, die mittlere Änderungsrate eine Sekantensteigung. Gesucht ist der Punkt, an dem die Tangente parallel zur Sekante durch Ratte und Katze verläuft. Abgelesen: rund 1 kg.',
 walk:()=>[{t:'Grafik',html:'<h3>Sekante parallel verschieben</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:7,y0:0,y1:1.6});const sk=(I27(mK)-I27(mR))/(mK-mR);const go=()=>anim(2000,k=>{let s=pl.axes([1,2,3,4,5,6,7],[0.4,0.8,1.2,1.6],'m in kg','I')+'<path d="'+pl.path(I27,0.1,7)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>'+ln(pl.sx(mR),pl.sy(I27(mR)),pl.sx(mK),pl.sy(I27(mK)),WH,2,'6 4');
  if(k>.3){const m=mK-(mK-1.01)*Math.min(1,(k-.3)*1.6),y=I27(m);s+=ln(pl.sx(m-1.5),pl.sy(y-1.5*sk),pl.sx(m+2),pl.sy(y+2*sk),AM,2.5)+'<circle cx="'+pl.sx(m)+'" cy="'+pl.sy(y)+'" r="5" fill="'+AM+'"/>'}if(k>.95)s+=T(pl.sx(1.2),pl.sy(1.2),'m₁ ≈ 1 kg',AM);el.innerHTML=SV('Sekante und parallele Tangente',s)});go();return go}}]},
{id:'27c1',label:'c1',type:'input',gk:'AN 4.3*',
 q:'Für ein Säugetier, das sich bewegt, wird die momentane Änderungsrate des Sauerstoffverbrauchs in Abhängigkeit von der Zeit t näherungsweise durch die lineare Funktion u: [0; t<sub>1</sub>] → ℝ mit t<sub>1</sub> ∈ ℝ<sup>+</sup> beschrieben (t in min, u(t) in L/min).<br>Es gilt: u(0) = d mit d ∈ ℝ<sup>+</sup><br>Der Graph von u ist in der nachstehenden Abbildung dargestellt.'+fig27c()+'<b>1)</b> Stellen Sie eine Formel zur Berechnung von '+IS(0,'t<sub>1</sub>','u(t) dt')+' auf. Verwenden Sie dabei t<sub>1</sub>, u(t<sub>1</sub>) und d.',
 fields:[IN('<span class="b6">'+IS(0,'t<sub>1</sub>','u(t) dt')+' =</span>','',240,'Formel',{text:1,ph:'mit t1, u(t1) und d'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/u\s*\(\s*t\s*_?\s*1\s*\)|u\s*\(\s*t₁\s*\)/gi,' w ').replace(/t\s*_?\s*1\b|t₁/gi,' q ');const f=Ex(s,['w','q','d']);if(!f)return no('Die Formel kann ich nicht lesen. Schreiben Sie t1, u(t1) und d.');const T=[{w:5,q:3,d:2},{w:8,q:10,d:1},{w:3,q:4,d:2.5}],ch=g=>sameF(f,g,T);
   if(ch(V=>(V.w+V.d)*V.q/2))return ok('Richtig: Trapezfläche (u(t₁) + d) · t₁ : 2.');if(ch(V=>(V.w-V.d)*V.q/2))return no('Das ist nur das Dreieck oben. Das Rechteck d · t₁ darunter gehört dazu.');if(ch(V=>(V.w+V.d)*V.q))return no('Trapez: Mittelwert der beiden Seiten, also durch 2.');return no('Noch nicht. Die Fläche unter u ist ein Trapez.')},
 hints:['Die Fläche unter einer Geraden ist ein Trapez.','Trapez: Mittelwert der parallelen Seiten mal Breite.'],sol:IS(0,'t<sub>1</sub>','u(t) dt')+' = '+fr('(u(t<sub>1</sub>) + d) · t<sub>1</sub>',2),expl:'Unter dem Graphen liegt ein Trapez mit den Seiten d und u(t<sub>1</sub>) und der Breite t<sub>1</sub>. Das Integral ist seine Fläche.',
 walk:()=>[{t:'Grafik',html:'<h3>Trapez</h3>'+RP,fig:el=>{const go=()=>anim(1400,k=>{let s=ln(60,250,600,250,NE,1.2)+ln(60,260,60,30,NE,1.2);const e=60+500*Math.min(1,k*1.3),y=x=>190-(x-60)/500*110;s+='<path d="M60 250 L60 190 L'+e+' '+y(e)+' L'+e+' 250 Z" fill="rgba(255,181,71,.3)"/>'+ln(60,190,560,80,CY,3)+T(50,194,'d',CY,{a:'end'})+T(570,84,'u(t₁)',CY);if(k>.8)s+=T(310,230,'(u(t₁) + d) · t₁ : 2',AM,{a:'middle'});el.innerHTML=SV('Trapez unter u',s)});go();return go}}]},
{id:'27c2',label:'c2',type:'open',gk:'AN 4.3*',rows:2,ph:'z. B. Der Ausdruck gibt … an.',
 q:'<b>2)</b> Interpretieren Sie '+IS(0,'t<sub>1</sub>','u(t) dt')+' im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheit.',
 rub:{min:12,need:3,crit:[{t:'Sauerstoffverbrauch (verbrauchte Menge Sauerstoff)',any:[/sauerstoff\w*\s*(verbrauch|menge)|verbraucht\w*\s*sauerstoff|menge\s*(an|des)\s*sauerstoff/i]},{t:'im Zeitraum [0; t₁] (insgesamt)',any:[/t\s*_?\s*1|t₁|zeitraum|zeitintervall|insgesamt|gesamt/i]},{t:'Einheit Liter',any:[/\bl\b|liter/i]}],
  flags:[{re:/l\s*\/\s*min|pro\s*minute|änderungsrate/i,msg:'Das Integral einer Rate in L/min ist eine Menge in L, keine Rate.'}]},
 hints:['u ist eine Rate in L/min.','Integral über die Zeit: L/min · min = L.'],sol:'Der Ausdruck gibt den Sauerstoffverbrauch in Litern im Zeitintervall [0; t<sub>1</sub>] an.',expl:'Integriert man die Verbrauchsrate über die Zeit, erhält man die verbrauchte Menge Sauerstoff im Zeitraum von 0 bis t<sub>1</sub>, gemessen in Litern.',
 walk:()=>[{t:'Einheiten',html:'<h3>Rate mal Zeit</h3>'+HANDBTNS,fig:handStep([['u(t) in L/min','Rate'],['dt in min',''],['∫ in L','verbrauchte Menge von 0 bis t₁']])}]}
]});

/* ================= 28 Flugreisen ================= */
const R28=[['Wien–London',1700,82.8],['Wien–Berlin',1360,74.8],['Wien–Moskau',755,79.0],['Wien–Rom',720,78.0],['Wien–Brüssel',695,63.5],['Wien–Madrid',650,87.3],['Wien–Kopenhagen',595,77.1],['Wien–Dubai',580,71.4]];
function fig28c(){const Y=v=>210-v/1800*190,X=i=>58+i*50;let s='';for(let v=0;v<=1800;v+=300)s+=ln(40,Y(v),460,Y(v),GRID,1)+tx(36,Y(v)+3,String(v).replace(/\B(?=(\d{3})+$)/,' '),{a:'end',fs:9});
 R28.forEach(([n,a,p],i)=>{const g=a*p/100;s+='<rect x="'+X(i)+'" y="'+Y(a)+'" width="16" height="'+(Y(0)-Y(a))+'" fill="'+INK+'"/><rect x="'+(X(i)+18)+'" y="'+Y(g)+'" width="16" height="'+(Y(0)-Y(g))+'" fill="#A9B1C2"/>'+tx(X(i)+17,Y(a)-5,p.toFixed(1).replace('.',',')+' %',{a:'middle',fs:8.5})+'<text x="'+(X(i)+30)+'" y="'+(Y(0)+10)+'" font-size="9" text-anchor="end" transform="rotate(-38 '+(X(i)+30)+' '+(Y(0)+10)+')" fill="'+INK+'">'+n+'</text>'});
 s+=ln(40,Y(0),460,Y(0),INK,1.2)+'<rect x="300" y="18" width="10" height="10" fill="'+INK+'"/>'+tx(314,27,'Angebot an Sitzplätzen',{fs:9.5})+'<rect x="300" y="34" width="10" height="10" fill="#A9B1C2"/>'+tx(314,43,'beförderte Fluggäste',{fs:9.5})+'<text x="12" y="120" font-size="9.5" transform="rotate(-90 12 120)" text-anchor="middle" fill="'+INK+'">Anzahl in 1 000</text>';
 return box(470,300,s,'Sitzplätze und Fluggäste 2019 für Flüge von und nach Wien')}
T2.push({nr:28,teil:2,title:'Flugreisen',intro:'An den österreichischen Flughäfen werden die Anzahl der Flüge, die Anzahl der Fluggäste sowie die Flugstrecken der Reisenden erfasst.',items:[
{id:'28a1',label:'a1',type:'input',gk:'FA 5.2*',
 q:'Die jährliche Anzahl aller Fluggäste in Österreich ist von 0,14 Millionen im Jahr 1955 auf 28,95 Millionen im Jahr 2017 gestiegen.<br>Diese zeitliche Entwicklung der Anzahl der Fluggäste in Österreich kann näherungsweise durch die Exponentialfunktion N: ℝ<sub>0</sub><sup>+</sup> → ℝ<sup>+</sup> mit N(t) = a · b<sup>t</sup> mit a, b ∈ ℝ<sup>+</sup> beschrieben werden (t in Jahren mit t = 0 für das Jahr 1955, N(t) in Millionen Fluggästen).<br><br><b>1)</b> Berechnen Sie a und b.',
 fields:[IN('<span class="b6">a =</span>','',90,'a'),IN('<span class="b6">b ≈</span>','',90,'b')],
 grade:a=>{const x=vF((a.v||[])[0]),y=vF((a.v||[])[1]);if(tol(x,0.14,1e-6)&&tol(y,1.0898,0.0003))return ok('Richtig: a = 0,14, b = (28,95 : 0,14)^(1/62) ≈ 1,0898.');if(tol(x,0.14,1e-6)&&tol(y,1.0883,0.0003))return no('a stimmt. 2017 ist t = 62, nicht 63.');if(tol(x,0.14,1e-6))return no('a stimmt. b aus 0,14 · b⁶² = 28,95.');return no('Noch nicht. a ist der Wert bei t = 0. b folgt aus dem zweiten Wert der Angabe.')},
 hints:['t = 0 ist 1955: a = N(0) = 0,14.','2017 ist t = 62: 0,14 · b<sup>62</sup> = 28,95.'],sol:'a = 0,14, &nbsp; b = ('+fr('28,95','0,14')+')<sup>1/62</sup> ≈ 1,0898',expl:'Der Startwert ist a = 0,14. Von 1955 bis 2017 sind es 62 Jahre: b<sup>62</sup> = 28,95 : 0,14 ≈ 206,8, also b ≈ 1,0898. Das sind rund 9 % Wachstum pro Jahr.',
 walk:()=>[{t:'Händisch',html:'<h3>Startwert, dann Faktor</h3>'+HANDBTNS,fig:handStep([['N(0) = a = 0,14','1955'],['0,14 · b<sup>62</sup> = 28,95','2017'],['b = ('+fr('28,95','0,14')+')<sup>1/62</sup> ≈ 1,0898','']])},{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['NLöse(0.14*b^62 = 28.95, b)','{b = 1.0898}']],['Positive Lösung.'])}]},
{id:'28a2',label:'a2',type:'open',gk:'FA 5.2*',rows:3,ph:'Rechnung und Schluss …',
 q:'Im Jahr 2018 gab es in Österreich 31,73 Millionen Fluggäste.<br><br><b>2)</b> Weisen Sie rechnerisch nach, dass die mit N ermittelte Anzahl der Fluggäste für das Jahr 2018 um weniger als 1 % von der tatsächlichen Anzahl der Fluggäste abweicht.',
 rub:{min:10,need:2,crit:[{t:'N(63) ≈ 31,55 Millionen berechnet',any:[/31[,.]5[45]/,/n\s*\(\s*63\s*\)/i]},{t:'Abweichung ≈ 0,56 % bzw. 0,18 Mio. &lt; 0,32 Mio.',any:[/0[,.]5[5-7]\s*%|0[,.]005[5-7]/,/0[,.]1[78]\s*(mio|millionen)?[^.]{0,40}0[,.]31/i]}],
  flags:[{re:/n\s*\(\s*62\s*\)/i,msg:'2018 ist t = 63.'}]},
 hints:['2018 ist t = 63: N(63) = 0,14 · b<sup>63</sup>.','Relative Abweichung: (31,73 – N(63)) : 31,73.'],sol:'N(63) ≈ 31,55; '+fr('31,73 – 31,55','31,73')+' ≈ 0,0057 = 0,57 % &lt; 1 %',expl:'N(63) = 28,95 · 1,0898 ≈ 31,55 Millionen. Der Unterschied zu 31,73 ist rund 0,18 Millionen, bezogen auf 31,73 also rund 0,57 %. Das ist weniger als 1 %.',
 walk:()=>[{t:'Händisch',html:'<h3>Modellwert, dann Vergleich</h3>'+HANDBTNS,fig:handStep([['N(63) = 0,14 · 1,0898<sup>63</sup> ≈ 31,55',''],[fr('31,73 – 31,55','31,73')+' ≈ 0,0057',''],['0,57 % &lt; 1 %','nachgewiesen']])}]},
{id:'28b1',label:'b1',type:'input',gk:'AN 1.1*',
 q:'Die Anzahl der Flüge bzw. Fluggäste in Österreich ist für die Jahre 2018 und 2019 in der nachstehenden Tabelle angegeben.<table class="tbl"><tr><th></th><th>Anzahl der Flüge</th><th>Anzahl der Fluggäste</th></tr><tr><th>2018</th><td>296 852</td><td>31 725 019</td></tr><tr><th>2019</th><td>319 945</td><td>36 206 642</td></tr></table>Die durchschnittliche Anzahl der Fluggäste pro Flug ist von 2018 auf 2019 um n gestiegen.<br><br><b>1)</b> Berechnen Sie n.',
 fields:[IN('<span class="b6">n ≈</span>','',90,'n')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,6.29,0.01))return ok('Richtig: 113,17 – 106,87 ≈ 6,29.');if(tol(v,194.06,0.1))return no('Das sind die zusätzlichen Fluggäste je zusätzlichem Flug. Gesucht: Durchschnitt 2019 minus Durchschnitt 2018.');if(tol(v,0.0589,0.001)||tol(v,5.89,0.02))return no('Gefragt ist die absolute Zunahme in Fluggästen pro Flug, keine Prozentzahl.');return no('Noch nicht. Fluggäste pro Flug in beiden Jahren berechnen, dann die Differenz.')},
 hints:['Durchschnitt: Fluggäste : Flüge.','2018 ≈ 106,87, 2019 ≈ 113,17.'],sol:'n = '+fr('36 206 642','319 945')+' – '+fr('31 725 019','296 852')+' ≈ 6,29',expl:'2018 waren im Schnitt rund 106,87 Personen pro Flug an Bord, 2019 rund 113,17. Die Zunahme ist rund 6,29 Fluggäste pro Flug.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Durchschnitte</h3>'+HANDBTNS,fig:handStep([[fr('31 725 019','296 852')+' ≈ 106,87','2018'],[fr('36 206 642','319 945')+' ≈ 113,17','2019'],['n ≈ 6,29','']])}]},
{id:'28c1',label:'c1',type:'zuord',gk:'WS 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Die unten stehende Abbildung zeigt für das Jahr 2019 die Anzahl der angebotenen Sitzplätze sowie die Anzahl der Fluggäste für Flüge von bzw. nach Wien. Die Prozentsätze geben jeweils den relativen Anteil der durch die Fluggäste besetzten Sitzplätze an.'+fig28c()+'<b>1)</b> Ordnen Sie den vier Aussagen für das Jahr 2019 jeweils die passende Flugstrecke aus A bis F zu.',
 rows:[['Auf dieser Flugstrecke wurden mehr als doppelt so viele Fluggäste befördert wie auf der Flugstrecke Wien – Moskau.','E'],['Auf dieser Flugstrecke war die Anzahl der unbesetzten Sitzplätze am kleinsten.','B'],['Auf dieser Flugstrecke war die Anzahl der beförderten Fluggäste größer als 650 000 und kleiner als 1,1 Millionen.','A'],['Auf dieser Flugstrecke war mehr als ein Drittel der angebotenen Sitzplätze unbesetzt.','C']],
 opts:[['A','Wien – Berlin'],['B','Wien – Madrid'],['C','Wien – Brüssel'],['D','Wien – Kopenhagen'],['E','Wien – London'],['F','Wien – Rom']],
 hints:['Unbesetzt = Abstand zwischen dunklem und hellem Balken.','Mehr als ein Drittel unbesetzt heißt: Auslastung unter 66,7 %.'],sol:'E, B, A, C',expl:'Moskau hat rund 600 000 Fluggäste, nur London hat mehr als 1,2 Millionen. Bei Madrid liegen die Balken am engsten beisammen (87,3 % besetzt bei kleinem Angebot). Zwischen 650 000 und 1,1 Millionen liegt nur Berlin. Unter 66,7 % Auslastung liegt nur Brüssel mit 63,5 %.',
 walk:()=>[{t:'Ablesen',html:'<h3>Vier Fragen an das Diagramm</h3>'+HANDBTNS,fig:handStep([['Moskau ≈ 600 000 → doppelt ≈ 1,2 Mio.','London ≈ 1,4 Mio. → E'],['kleinste Lücke zwischen den Balken','Madrid → B'],['650 000 &lt; Fluggäste &lt; 1,1 Mio.','Berlin ≈ 1 Mio. → A'],['Auslastung &lt; 66,7 %','Brüssel 63,5 % → C']])}]}
]});

window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2023-05']={id:'2023-05',date:'03.05.2023',kind:'Haupttermin',tasks:[].concat(window.T1_2023_05.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Haupttermin 03.05.2023 (OpenMath). Aufbau wie q3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const h12=t=>100+60*Math.sin(Math.PI*t/6),f17=x=>-0.6*x*x*(x-3),f18=x=>-x*(x*x-16)/8,M7=x=>-(x*x*x*x)/40+0.45*x*x-1;
const bin=(n,p,k)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return c*Math.pow(p,k)*Math.pow(1-p,n-k)};
const E={
A1:{steps:[{t:'Ausrechnen',m:'–√100 = –10 &nbsp; √(9/2) ≈ 2,121… &nbsp; √15 ≈ 3,873…',x:'–10 ist ganz. Die beiden anderen Wurzeln sind irrational.'},{t:'Mengen',m:'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ',x:'Jede rationale Zahl ist reell. √–4 gibt es in ℝ nicht.'}]},
A2:{steps:[{t:'Anteile',m:fr(1,5)+' zu x, &nbsp; '+fr(4,5)+' zu 0,95 · x'},{t:'Gewichtetes Mittel',m:fr(1,5)+' · x + '+fr(4,5)+' · 0,95 · x = 0,96 · x'}]},
A3:{viz:h=>B(h,{W:340,H:220,x0:0,x1:80,y0:0,y1:80,label:'Zwei Bedingungen',init:V=>V.axes([20,40,60,80],[20,40,60,80],'x (Johannisbeeren)','y (Kiwis)')}),steps:[
 {t:'Menge',m:'x + y = 75',a:V=>V.line(0,75,75,0,{c:PEN,w:3})},
 {t:'Vitamin C',m:'1,77 · x + 0,46 · y = 100',a:V=>V.line(35.7,80,56.5,0,{c:HI,w:3})},
 {t:'Schnittpunkt',m:'x = 50, y = 25',a:V=>V.pt(50,25,{c:INK,lab:'(50 | 25)'})}]},
A4:{viz:h=>B(h,{W:300,H:220,x0:-3,x1:3,y0:-4,y1:1,label:'Vektoren an P',init:V=>{V.arrow(0,0,2,0,{an:''});V.arrow(0,0,0,-3,{an:''});V.text(1,0,'a',{dy:-8,it:1,an:''});V.text(0,-1.5,'c',{dx:-12,it:1,an:''});V.pt(0,0,{lab:'P',an:''})}}),steps:[
 {t:'Umformen',m:vec('b')+' = '+vec('c')+' – '+vec('a'),x:'Von der Spitze von a zur Spitze von c.',a:V=>V.arrow(2,0,0,-3,{c:GR})},
 {t:'Verschieben',x:'Derselbe Pfeil, angesetzt in P: 2 nach links, 3 nach unten.',a:V=>V.arrow(0,0,-2,-3,{c:PEN,w:3})}]},
A5:{steps:[{t:'Richtungen parallel',m:'(a | 2) = 2 · (1 | 1) &nbsp;⇒&nbsp; a = 2'},{t:'Punkt auf g',m:'(2 | b) = (1 | 0) + 1 · (1 | 1) &nbsp;⇒&nbsp; b = 1'}]},
A6:{steps:[{t:'Seiten zu α',m:'gegenüber: 15, &nbsp; anliegend: 36, &nbsp; Hypotenuse: 39'},{t:'Prüfen',m:'sin(α) = '+fr(15,39)+' = '+fr(5,13)+', &nbsp; cos(90° – α) = sin(α) = '+fr(15,39)}]},
A7:{viz:h=>B(h,{W:300,H:260,x0:-4.4,x1:4.4,y0:-4.4,y1:4.4,label:'Symmetrische Polynomfunktion',init:V=>V.axes([-4,-3,-2,-1,1,2,3,4],[-4,-2,2,4],'x','f(x)')}),steps:[
 {t:'Spiegeln',x:'Maximum bei –3, symmetrisch zur senkrechten Achse: auch bei 3.',a:V=>{V.pt(-3,M7(-3),{c:PEN});V.pt(3,M7(3),{c:PEN})}},
 {t:'Dazwischen',x:'Zwischen zwei Hochpunkten liegt ein Tiefpunkt, hier bei 0.',a:V=>V.pt(0,M7(0),{c:HI})},
 {t:'Form „M“',a:V=>V.path(M7,-4,4,{c:PEN})}]},
A8:{viz:h=>B(h,{W:320,H:220,x0:0,x1:210,y0:0,y1:11,label:'Kerzenlänge',init:V=>V.axes([40,80,120,160,200],[2,4,6,8,10],'t in min','L(t)')}),steps:[
 {t:'Zwei Punkte',m:'(0 | 10) und (120 | 4)',a:V=>{V.pt(0,10,{c:PEN});V.pt(120,4,{c:PEN})}},
 {t:'Gerade',m:'k = '+fr('4 – 10',120)+' = –'+fr(1,20)+' &nbsp;⇒&nbsp; L(t) = 10 – '+fr(1,20)+' · t',a:V=>V.line(0,10,200,0,{c:HI,w:3})}]},
A9:{viz:h=>B(h,{W:300,H:220,x0:-2,x1:2,y0:-2.5,y1:4,label:'Parabel',init:V=>V.axes([-1,1],[-2,2,4],'x','f(x)')}),steps:[
 {t:'Scheitel',m:'f(0) = b = –2',a:V=>V.pt(0,-2,{c:PEN,lab:'S'})},
 {t:'Punkt P',m:'a · 1 – 2 = 0 &nbsp;⇒&nbsp; a = 2',a:V=>{V.pt(1,0,{c:HI,lab:'P'});V.path(x=>2*x*x-2,-1.75,1.75,{c:PEN})}}]},
A10:{steps:[{t:'Ungerader Grad',x:'Grad 3: Ein Ende oben, eines unten, also mindestens eine Nullstelle.'},{t:'Wendestellen',x:'Grad 5: f″ hat Grad 3, also mindestens eine Nullstelle mit Vorzeichenwechsel. Gegenbeispiele für den Rest: x² + 1, x⁴.'}]},
A11:{steps:[{t:'Faktor',m:'(1 + i)<sup>6</sup> = 1,0862'},{t:'Wurzel',m:'i = 1,0862<sup>1/6</sup> – 1 ≈ 0,0138 = 1,38 %'}]},
A12:{viz:h=>B(h,{W:330,H:220,x0:0,x1:13,y0:0,y1:180,label:'Höhe der Rotorspitze',init:V=>{V.axes([3,6,9,12],[40,80,120,160],'t in s','h(t)');V.path(h12,0,13,{an:''})}}),steps:[
 {t:'Durchmesser',m:'160 – 40 = 120 m',a:V=>{V.pt(3,160,{c:PEN});V.pt(9,40,{c:PEN});V.line(3,40,3,160,{c:PEN,w:2})}},
 {t:'Umdrehung',m:'eine Periode = 12 s',a:V=>V.line(0,100,12,100,{c:HI,w:3})}]},
A13:{steps:[{t:'Differenzenquotient',m:fr('f(x<sub>1</sub>) – f(5)','x<sub>1</sub> – 5')+', &nbsp; '+fr('f(5 + h) – f(5)','h'),x:'Im Nenner steht der Abstand der x-Werte.'},{t:'Grenzwert',x:'x<sub>1</sub> → 5 bzw. h → 0 lässt den Abstand gegen 0 gehen.'}]},
A14:{steps:[{t:'Bedeutung von v′',x:'v′ ist die Änderungsrate der Geschwindigkeit, also die Beschleunigung.'},{t:'v′ &gt; 0',x:'Die Radfahrerin wird in den ersten 6 Sekunden schneller.'}]},
A15:{steps:[{t:'Integrieren',m:'0,001 · x<sup>3</sup> – 3 · x<sup>2</sup> + 3 500 · x + C'},{t:'Fixkosten',m:'K(0) = C = 200 000'}]},
A16:{viz:h=>B(h,{W:320,H:240,x0:-3.5,x1:4.5,y0:-3.5,y1:3.5,label:'f′ und f',init:V=>{V.axes([-3,-2,-1,1,2,3,4],[-3,-2,-1,1,2,3],'x','');V.line(-3.4,-2,4.4,-2,{an:'',w:3})}}),steps:[
 {t:'Startpunkt',m:'f(0) = 2',a:V=>V.pt(0,2,{c:PEN})},
 {t:'Steigung –2',x:'Pro Schritt nach rechts 2 nach unten.',a:V=>V.line(-0.7,3.4,2.7,-3.4,{c:PEN,w:3})}]},
A17:{viz:h=>B(h,{W:320,H:220,x0:-0.8,x1:3.5,y0:-0.6,y1:2.8,label:'NEW am Graphen',init:V=>{V.axes([],[],'x','f(x)');V.path(f17,-0.7,3.15,{an:''})}}),steps:[
 {t:'0 und x₂',x:'Tiefpunkt bei 0 (C), Hochpunkt bei x₂ (A).',a:V=>{V.pt(0,0,{c:PEN,lab:'C'});V.pt(2,f17(2),{c:PEN,lab:'A'})}},
 {t:'x₁ und x₃',x:'Wendepunkt bei x₁, dort steigt f (F). Bei x₃ fällt f und ist rechtsgekrümmt (B).',a:V=>{V.pt(1,f17(1),{c:HI,lab:'F'});V.pt(3,0,{c:HI,lab:'B'})}}]},
A18:{viz:h=>B(h,{W:320,H:240,x0:-5.5,x1:5.5,y0:-4,y1:4,label:'Zwei gleiche Flächen',init:V=>{V.axes([-4,4],[],'x','');V.path(f18,-5,5,{an:''})}}),steps:[
 {t:'Rechts',x:'∫ von 0 bis 4 ist positiv: eine Fläche.',a:V=>V.area(f18,0,4,{fill:'rgba(31,79,191,.3)'})},
 {t:'Links',x:'∫ von –4 bis 0 ist negativ. Minus davor macht es positiv.',a:V=>V.area(f18,-4,0,{fill:'rgba(180,83,42,.3)'})},
 {t:'Ganz',x:'∫ von –4 bis 4 ist 0: Die beiden Teile heben sich auf.'}]},
A19:{steps:[{t:'Summen',m:'40 · 2 280,50 = 91 220, &nbsp; 26 · 2 200 = 57 200'},{t:'Erste Abteilung',m:'(91 220 – 57 200) : 14 = 2 430 €'}]},
A20:{steps:[{t:'Als Listen',m:'X &lt; 3 = {0, 1, 2}, &nbsp; X &gt; 3 = {4, 5, 6, 7}'},{t:'Zuordnen',m:'C, F, A, E',x:'X ≥ 3 = X &gt; 2; X ≤ 3 ist das Gegenereignis von X &gt; 3.'}]},
A21:{steps:[{t:'Gegenereignis',m:'beide „2“: '+fr(3,8)+' · '+fr(2,7)+' = '+fr(6,56)},{t:'Ergebnis',m:'1 – '+fr(6,56)+' = '+fr(25,28)+' ≈ 0,893'}]},
A22:{steps:[{t:'Wert',m:PK.binom(8,3)+' = 56',x:'Größer als 1: keine Wahrscheinlichkeit.'},{t:'Bedeutung',x:'Anzahl der Möglichkeiten, 3 der 8 Stellen mit 1 zu besetzen.'}]},
A23:{steps:[{t:'Sektoren',m:'3 × a, 3 × 0, 1 × 2a, 1 × 4a'},{t:'Erwartungswert',m:fr('9a',8)+' = 4,5 &nbsp;⇒&nbsp; a = 4'}]},
A24:{viz:h=>B(h,{W:340,H:200,x0:-0.6,x1:8.6,y0:0,y1:0.32,l:30,label:'Binomialverteilungen',init:V=>V.axes([0,1,2,3,4,5,6,7,8],[0.1,0.2,0.3],'k','')}),steps:[
 {t:'p = 0,5',x:'Symmetrisch, ein Gipfel bei 4: X₃.',a:V=>{for(let k=0;k<=8;k++)V.bar(k-0.2,0.35,bin(8,0.5,k),{c:PEN})}},
 {t:'p = 0,6',x:'Gipfel bei 5, leicht schief: X₅.',a:V=>{for(let k=0;k<=8;k++)V.bar(k+0.2,0.35,bin(8,0.6,k),{c:HI})}}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2023-05'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
