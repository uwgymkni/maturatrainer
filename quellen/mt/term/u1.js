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
   if(ch(V=>0.96*V.x))return ok('Richtig: 1/5 · x + 4/5 · 0,95x = 0,96x.');if(ch(V=>(V.x+0.95*V.x)/2))return no('Das ist der einfache Mittelwert. Es gibt viermal so viele günstige Tickets: gewichten.');if(ch(V=>V.x/5+0.8*0.05*V.x))return no('0,05x ist nur der Rabatt. Ein Reiseticket kostet 0,95x.');return no('Noch nicht. Gewichtetes Mittel: 1/5 der Tickets zu x, 4/5 zu 0,95x.')},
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
 grade:a=>{const x=vF((a.v||[])[0]),y=vF((a.v||[])[1]),A=Math.abs(x-2)<1e-9,B=Math.abs(y+2)<1e-9;if(A&&B)return ok('Richtig: b = –2, a = 2.');if(B)return half('b stimmt. a aus f(1) = a – 2 = 0.');if(A)return half('a stimmt. b ist der Funktionswert im Scheitel: –2.');return no('Noch nicht. f(0) = b, dann f(1) = 0.')},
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
T1.push({nr:14,title:'Radfahrerin',items:[{id:'A14',type:'open',gk:'AN 1.3',rows:2,ph:'z. B. Im Zeitintervall …',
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
