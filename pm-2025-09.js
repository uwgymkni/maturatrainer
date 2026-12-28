/* Maturatrainer · Probematura Nebentermin 17. September 2025, Teil 1
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. */
(function(){
const {fr,sqrt,vec,P,num,expr,fmt}=OM;
const {cv,ok,no,half,IN,ARW,svgPt,dragOn,binom}=PK;
const INK='#1F2A44',PEN='#1F4FBF',GRID='rgba(31,42,68,.16)';
const numP=s=>{const v=num(String(s||'').replace(/\.(?=\d{3}(\D|$))/g,''));return /%/.test(String(s||''))?v/100:v};
const T1=[];
const sameF=(f,g,pts)=>pts.every(p=>{const a=f(p),b=g(p);return isFinite(a)&&Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b))});

/* Zeichnen mit dem Finger: gemeinsamer Baustein für Skizzen */
function sketch(el,a,ch,lock,mk){const draw=()=>{const f=mk(a.st);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Skizze löschen</button></div>');const svg=el.querySelector('svg');
  if(!lock){svg.style.cursor='crosshair';let cur=null;
   svg.onpointerdown=e=>{e.preventDefault();svg.setPointerCapture(e.pointerId);cur=[f.toG(svgPt(svg,e))];const old=svg.querySelector('#old');if(old)old.remove();
    svg.onpointermove=ev=>{const g=f.toG(svgPt(svg,ev)),l=cur[cur.length-1];if(Math.hypot((g[0]-l[0])/f.sx,(g[1]-l[1])/f.sy)>0.012){cur.push(g);const p=svg.querySelector('#stk');if(p)p.setAttribute('d','M'+cur.map(q=>f.Xp(q[0]).toFixed(1)+' '+f.Yp(q[1]).toFixed(1)).join(' L'))}}};
   svg.onpointerup=()=>{svg.onpointermove=null;if(cur){a.st=cur.map(p=>[+p[0].toFixed(3),+p[1].toFixed(3)]);cur=null;ch();draw()}};
   svg.insertAdjacentHTML('beforeend','<path id="stk" fill="none" stroke="'+PEN+'" stroke-width="3" stroke-linecap="round"/>')}
  const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.st=null;ch();draw()}};draw()}

/* 1 */
T1.push({nr:1,title:'Definitionsmengen von Termen',items:[{id:'A1',type:'zuord',gk:'AG 1.2*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind vier Terme über der Grundmenge ℝ.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie diesen vier Termen jeweils die größtmögliche Definitionsmenge aus A bis F zu.',
 rows:[[sqrt('x')+' – 1','D'],[sqrt('x – 1'),'F'],[fr('x','x – 1'),'E'],[fr('x','–x – 1'),'A']],
 opts:[['A','ℝ\\{–1}'],['B','[–1; ∞)'],['C','ℝ\\{0}'],['D','[0; ∞)'],['E','ℝ\\{1}'],['F','[1; ∞)']],
 hints:['Unter der Wurzel darf nichts Negatives stehen. Im Nenner darf keine 0 stehen.','Bei √x – 1 steht nur x unter der Wurzel.'],
 sol:'√x – 1 → D &nbsp; √(x – 1) → F &nbsp; x/(x – 1) → E &nbsp; x/(–x – 1) → A',
 expl:'√x verlangt x ≥ 0, das „– 1“ steht außerhalb. √(x – 1) verlangt x – 1 ≥ 0, also x ≥ 1. Bei x/(x – 1) wird der Nenner bei x = 1 null, bei x/(–x – 1) bei x = –1.'}]});

/* 2 */
T1.push({nr:2,title:'Preisreduktion',items:[{id:'A2',type:'mc',gk:'AG 2.1*',
 q:'Der Preis eines bestimmten Produkts beträgt a Euro. Dieser Preis wird 2-mal hintereinander jeweils um p % reduziert. Danach beträgt der Preis dieses Produkts b Euro.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die auf jeden Fall zutreffende Formel zur Berechnung von b an.',
 opts:['b = a · (1 – '+fr('p',100)+')<sup>2</sup>','b = a – 2 · a · '+fr('p',100),'b = a – a · (1 – '+fr('p',100)+')<sup>2</sup>','b = a – 2 · a · p','b = a · (1 – p)<sup>2</sup>','b = a – (a · '+fr('p',100)+')<sup>2</sup>'],right:[0],
 hints:['Um p % weniger heißt: mal (1 – p/100).','Zweimal hintereinander heißt: zweimal mit diesem Faktor multiplizieren.'],
 sol:'b = a · (1 – p/100)<sup>2</sup>',
 expl:'Jede Reduktion multipliziert mit 1 – p/100. Zweimal hintereinander ergibt das Quadrat. a – 2 · a · p/100 zieht beide Male p % vom ursprünglichen Preis ab, die zweite Reduktion bezieht sich aber auf den schon reduzierten Preis. Bei (1 – p)<sup>2</sup> fehlt das Teilen durch 100.'}]});

/* 3 */
T1.push({nr:3,title:'Quadratische Gleichungen',items:[{id:'A3',type:'mc',gk:'AG 2.3*',
 q:'Unten stehend sind fünf quadratische Gleichungen in der Variablen x mit a, b ∈ ℝ<sup>+</sup> gegeben.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Gleichungen an, die keine reelle Lösung haben.',
 opts:['(x + a)<sup>2</sup> = b','a · x<sup>2</sup> = b','a · x<sup>2</sup> + b = 0','x<sup>2</sup> + a · x = b','x<sup>2</sup> + a = –b'],right:[2,4],
 hints:['Ein Quadrat ist nie negativ.','Formen Sie jede Gleichung so um, dass x<sup>2</sup> oder (x + a)<sup>2</sup> allein steht.'],
 sol:'a · x<sup>2</sup> + b = 0 und x<sup>2</sup> + a = –b',
 expl:'a · x<sup>2</sup> + b = 0 ergibt x<sup>2</sup> = –b/a < 0, x<sup>2</sup> + a = –b ergibt x<sup>2</sup> = –a – b < 0. Beides ist unmöglich. Bei (x + a)<sup>2</sup> = b und a · x<sup>2</sup> = b steht rechts etwas Positives. x<sup>2</sup> + a · x – b = 0 hat die Diskriminante a<sup>2</sup> + 4b > 0.'}]});

/* 4 */
function fig4(){return '<svg viewBox="0 0 320 250" style="max-width:320px;margin:10px auto" role="img" aria-label="Quader ABCDEFGH mit Grundfläche in der xy-Ebene"><g fill="none" stroke="'+INK+'" stroke-width="1.6">'
 +'<path d="M150 30 L150 130" stroke-dasharray="4 4"/><path d="M150 130 L60 165 M150 130 L270 160" stroke-dasharray="4 4"/>'
 +'<path d="M60 165 L170 200 L270 160 L270 60 L160 95 L60 60 Z M60 60 L150 30 L270 60 M170 200 L170 95" fill="rgba(31,42,68,.08)"/><path d="M170 95 L160 95"/>'
 +'<path d="M150 30 L150 10 M60 165 L20 178 M270 160 L310 172" stroke-width="1.2"/></g>'
 +[['z',156,14],['x',20,172],['y',300,184],['H',155,26],['E',44,58],['F',176,92],['G',276,58],['A',44,170],['B',170,216],['C',276,172],['D',156,126]].map(t=>'<text x="'+t[1]+'" y="'+t[2]+'" font-size="13" font-style="italic" fill="'+INK+'">'+t[0]+'</text>').join('')+'</svg>'}
T1.push({nr:4,title:'Quader',items:[{id:'A4',type:'input',gk:'AG 3.3*',
 q:'In der unten stehenden Abbildung ist ein Quader ABCDEFGH dargestellt. Die Grundfläche dieses Quaders liegt in der xy-Ebene.'+fig4()+'Es gilt: D = (0 | 0 | 0), C = (0 | 4 | 0), E = (3 | 0 | 6)<br><br><b>Aufgabenstellung:</b><br>Tragen Sie die Komponenten des Vektors '+vec('AG')+' ein.',
 fields:[IN('<span class="b6">x</span>','',80,'erste Komponente'),IN('<span class="b6">y</span>','',80,'zweite Komponente'),IN('<span class="b6">z</span>','',80,'dritte Komponente')],
 grade:a=>{const v=(a.v||[]).map(num);if(v.some(isNaN))return no('Bitte alle drei Komponenten eintragen.');if(v[0]===-3&&v[1]===4&&v[2]===6)return ok('Richtig: '+vec('AG')+' = (–3 | 4 | 6).');if(v[0]===3&&v[1]===-4&&v[2]===-6)return no('Das ist '+vec('GA')+'. Spitze minus Schaft: G – A.');if(v[0]===3&&v[1]===4&&v[2]===6)return no('Vorzeichen der ersten Komponente prüfen: A liegt bei x = 3, G bei x = 0.');return no('Noch nicht. Lesen Sie zuerst A und G ab.')},
 hints:['A liegt unter E, G liegt über C.','Vektor von A nach G: G – A.'],sol:vec('AG')+' = '+cv('–3',4,6),
 expl:'A = (3 | 0 | 0) liegt direkt unter E, G = (0 | 4 | 6) direkt über C. '+vec('AG')+' = G – A = (0 – 3 | 4 – 0 | 6 – 0) = (–3 | 4 | 6).'}]});

/* 5 */
const G5={U:22,cols:14,rows:11,ox:20,oy:14,A0:[6,6],A1:[9,8],P:[5,4]};
function fig5(t){const {U,cols,rows,ox,oy}=G5,Xp=x=>ox+x*U,Yp=y=>oy+(rows-y)*U;let s='<svg viewBox="0 0 '+(cols*U+40)+' '+(rows*U+30)+'" style="max-width:360px;margin:10px auto;touch-action:none" role="img" aria-label="Vektor a und Punkt P im Kästchengitter">';
 for(let i=0;i<=cols;i++)s+='<line x1="'+Xp(i)+'" y1="'+Yp(0)+'" x2="'+Xp(i)+'" y2="'+Yp(rows)+'" stroke="'+GRID+'"/>';for(let j=0;j<=rows;j++)s+='<line x1="'+Xp(0)+'" y1="'+Yp(j)+'" x2="'+Xp(cols)+'" y2="'+Yp(j)+'" stroke="'+GRID+'"/>';
 s+=ARW(Xp(6),Yp(6),Xp(9),Yp(8),INK,2.2)+'<text x="'+(Xp(7.2)-14)+'" y="'+(Yp(7.4)-2)+'" font-size="13" font-style="italic" fill="'+INK+'">a</text><circle cx="'+Xp(5)+'" cy="'+Yp(4)+'" r="3.5" fill="'+INK+'"/><text x="'+(Xp(5)+6)+'" y="'+(Yp(4)-6)+'" font-size="13" font-style="italic" fill="'+INK+'">P</text>';
 if(t)s+=ARW(Xp(5),Yp(4),Xp(t[0]),Yp(t[1]),PEN,2.6);return {s:s+'</svg>',ox,oy}}
T1.push({nr:5,title:'Einzeichnen eines Vektors',items:[{id:'A5',gk:'AG 3.5*',
 q:'In der unten stehenden Abbildung sind der Vektor '+vec('a')+' sowie der Punkt P dargestellt.<br><br>Für einen Vektor '+vec('b')+' gilt:<br>• '+vec('a')+' und '+vec('b')+' haben die gleiche Länge<br>• '+vec('a')+' · '+vec('b')+' = 0<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie einen möglichen Vektor '+vec('b')+' als Pfeil ausgehend von P ein. <span style="opacity:.7">(Tippen oder ziehen: Die Pfeilspitze rastet an den Gitterpunkten ein.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const f=fig5(a.set);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Pfeil löschen</button></div>');const svg=el.querySelector('svg');
   dragOn(svg,lock,([x,y])=>{const gx=Math.round((x-f.ox)/G5.U),gy=Math.round(G5.rows-(y-f.oy)/G5.U);const t=[Math.max(0,Math.min(G5.cols,gx)),Math.max(0,Math.min(G5.rows,gy))];if(!a.set||t[0]!==a.set[0]||t[1]!==a.set[1]){a.set=t;ch();draw()}});
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.set=null;ch();draw()}};draw()},
 grade:a=>{const t=a.set;if(!t||(t[0]===5&&t[1]===4))return no('Noch kein Pfeil gezeichnet.');const b=[t[0]-5,t[1]-4],d=3*b[0]+2*b[1],l=b[0]*b[0]+b[1]*b[1];
   if(d===0&&l===13)return ok('Richtig: '+vec('b')+' = ('+String(b[0]).replace('-','–')+' | '+String(b[1]).replace('-','–')+') steht normal auf '+vec('a')+' und ist gleich lang.');
   if(d===0)return no('Die Richtung stimmt (normal auf '+vec('a')+'), die Länge nicht. '+vec('a')+' = (3 | 2), also muss '+vec('b')+' 2 und 3 Kästchen haben.');
   if(l===13)return no('Gleich lang, aber nicht normal. Tauschen Sie die Komponenten von (3 | 2) und ändern Sie ein Vorzeichen.');return no('Noch nicht. Lesen Sie zuerst '+vec('a')+' in Kästchen ab.')},
 hints:[vec('a')+' = (3 | 2) in Kästchen.','Zu (3 | 2) ist (–2 | 3) normal und gleich lang.'],sol:vec('b')+' = (–2 | 3) oder '+vec('b')+' = (2 | –3), jeweils von P aus',
 expl:'Zu einem Vektor (x | y) ist (–y | x) normal und gleich lang: Komponenten tauschen, ein Vorzeichen ändern. Aus '+vec('a')+' = (3 | 2) wird (–2 | 3) oder (2 | –3). Probe: 3 · (–2) + 2 · 3 = 0.'}]});

/* 6 */
function fig6(){return '<svg viewBox="0 0 280 210" style="max-width:280px;margin:10px auto" role="img" aria-label="Windrose mit Startpunkt, Endpunkt und Winkel beta zur Nordrichtung">'+ARW(140,110,140,22,INK,1.6)+ARW(140,110,140,198,INK,1.6)+ARW(140,110,240,110,INK,1.6)+ARW(140,110,40,110,INK,1.6)
 +'<line x1="140" y1="110" x2="210" y2="70" stroke="'+INK+'" stroke-width="1.6"/><circle cx="210" cy="70" r="3" fill="'+INK+'"/><path d="M140 86 A24 24 0 0 1 160.8 98" fill="rgba(31,42,68,.12)" stroke="'+INK+'"/>'
 +[['N',135,16],['S',135,208],['O',246,114],['W',24,114],['β',143,96],['Endpunkt',214,64],['Startpunkt',146,124]].map(t=>'<text x="'+t[1]+'" y="'+t[2]+'" font-size="11" fill="'+INK+'"'+(t[0]==='β'?' font-style="italic"':'')+'>'+t[0]+'</text>').join('')+'</svg>'}
T1.push({nr:6,title:'Bewegung eines Objekts',items:[{id:'A6',type:'input',gk:'AG 4.1*',
 q:'Ein Objekt bewegt sich von einem Startpunkt aus zuerst a Meter nach Osten (O), dann b Meter nach Norden (N) und schließlich c Meter wieder nach Osten (O) zu seinem Endpunkt mit a, b, c &gt; 0.<br>Modellhaft wird angenommen, dass die Bewegung in jede Richtung geradlinig und jede Richtungsänderung unmittelbar erfolgt.<br><br>Der Winkel zwischen der direkten Verbindung von Startpunkt und Endpunkt und der Richtung nach Norden wird mit β bezeichnet. Er ist in der nachstehenden Skizze dargestellt.'+fig6()+'<b>Aufgabenstellung:</b><br>Stellen Sie eine Gleichung zur Berechnung von β auf. Verwenden Sie dabei a, b und c.',
 fields:[IN('<span class="b6">β =</span>','',300,'Formel für beta',{text:1,ph:'z. B. arccos(p/q)'})],
 grade:a=>{const f=expr((a.v||[])[0],['a','b','c']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie a, b und c. Schreibweise wie bei arccos(p/q).');
   const T=[{a:2,b:3,c:1},{a:1,b:5,c:2},{a:3,b:2,c:2.5}],R=V=>Math.atan((V.a+V.c)/V.b);
   if(sameF(f,R,T)||sameF(f,V=>R(V)*180/Math.PI,T)||sameF(f,V=>90-Math.atan(V.b/(V.a+V.c)),T)||sameF(f,V=>Math.PI/2-Math.atan(V.b/(V.a+V.c)),T))return ok('Richtig.');
   if(sameF(f,V=>Math.atan(V.b/(V.a+V.c)),T))return no('Das ist der Winkel zur Ostrichtung. β liegt an der Nordrichtung: Gegenkathete a + c, Ankathete b.');
   if(sameF(f,V=>(V.a+V.c)/V.b,T))return no('Das ist tan(β). Für β selbst braucht man arctan.');
   if(sameF(f,V=>Math.atan(V.a/V.b),T)||sameF(f,V=>Math.atan((V.a+V.c)/(2*V.b)),T))return no('Nach Osten geht es insgesamt a + c Meter, nach Norden b Meter.');return no('Noch nicht. Zeichnen Sie das rechtwinkelige Dreieck mit den Seiten a + c und b.')},
 hints:['Insgesamt geht es a + c nach Osten und b nach Norden.','β liegt an der Nordrichtung: Die Ostseite ist seine Gegenkathete.'],
 sol:'β = arctan('+fr('a + c','b')+') &nbsp; oder &nbsp; β = 90° – arctan('+fr('b','a + c')+')',
 expl:'Start- und Endpunkt bilden mit dem Weg ein rechtwinkeliges Dreieck: a + c nach Osten, b nach Norden. β liegt an der Nordrichtung, also ist a + c die Gegenkathete und b die Ankathete: tan(β) = (a + c)/b.'}]});

/* 7 */
function fig7(){const pl=P({W:360,H:240,x0:0,x1:23,y0:0,y1:55,l:36,r:12,t:12,b:26});return '<svg viewBox="0 0 360 240" style="max-width:360px;margin:10px auto" role="img" aria-label="Temperaturverlauf, steigend von 10 auf 40 Grad in 20 Sekunden">'+pl.axes([0,10,20],[0,10,20,30,40,50],'Zeit in s','Temperatur in °C',true)
 +'<path d="'+pl.path(t=>10+2.15*t-0.0325*t*t,0,20)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/></svg>'}
T1.push({nr:7,title:'Temperaturverlauf',items:[{id:'A7',type:'open',gk:'FA 1.1*',rows:3,ph:'Begründung …',
 q:'Während eines bestimmten Experiments wird eine Flüssigkeit aufgewärmt. Der Temperaturverlauf während der ersten 20 s ist in der nachstehenden Abbildung als Graph einer stetigen Funktion dargestellt.'+fig7()+'<b>Aufgabenstellung:</b><br>Begründen Sie mithilfe des dargestellten Temperaturverlaufs, warum auch die Zeit im Intervall [0 s; 20 s] in Abhängigkeit von der Temperatur im Intervall [10 °C; 40 °C] als Funktion betrachtet werden kann.',
 rub:{min:6,need:1,crit:[{t:'Jeder Temperatur zwischen 10 °C und 40 °C ist genau ein Zeitpunkt zugeordnet (oder: Die Temperatur steigt streng monoton).',any:[/genau\s*(ein|eine|einem|1)\b/i,/eindeutig/i,/streng\w*\s*monoton|monoton\w*\s*steig|immer\s*(weiter\s*)?(steigt|zunimmt|größer)|nimmt\s*(ständig|immer)\s*zu|steigt\s*(ständig|immer|stetig)/i,/nur\s*(ein|einmal|einem)/i,/umkehrbar|umkehrfunktion|injektiv|bijektiv/i]}],
  flags:[{re:/stetig(?!\s*steig)/i,msg:'Stetigkeit allein reicht nicht. Entscheidend ist, dass jede Temperatur nur einmal vorkommt.'}]},
 hints:['Eine Funktion ordnet jedem Wert genau einen Wert zu. Hier ist die Temperatur der Ausgangswert.','Kommt eine Temperatur zweimal vor?'],
 sol:'Die Temperatur steigt im ganzen Intervall streng monoton. Daher gehört zu jeder Temperatur im Intervall [10 °C; 40 °C] genau ein Zeitpunkt im Intervall [0 s; 20 s].',
 expl:'Umgedreht gelesen ist die Temperatur die unabhängige Größe. Das geht, wenn jede Temperatur nur zu einem Zeitpunkt vorkommt. Weil der Graph immer steigt, wird keine Temperatur zweimal erreicht.',
 kontext:'„Begründen mithilfe des Temperaturverlaufs“ heißt: eine Eigenschaft des Graphen nennen (steigt durchgehend) und sagen, was sie für die Zuordnung bedeutet (zu jeder Temperatur genau ein Zeitpunkt).'}]});

/* 8 */
T1.push({nr:8,title:'Umfang eines Rechtecks',items:[{id:'A8',type:'input',gk:'FA 2.2*',
 q:'Ein Rechteck hat die Seitenlängen a und a + 5 mit a ∈ ℝ<sup>+</sup>.<br>Der Umfang u dieses Rechtecks kann in Abhängigkeit von dessen Seitenlänge a als lineare Funktion u: ℝ<sup>+</sup> → ℝ<sup>+</sup> beschrieben werden.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Funktionsgleichung von u auf.',
 fields:[IN('<span class="b6">u(a) =</span>','',220,'Term für u(a)',{text:1,ph:'mit a'})],
 grade:a=>{const f=expr((a.v||[])[0],['a']);if(!f)return no('Den Term kann ich nicht lesen.');const T=[{a:1},{a:2.5},{a:7}];if(sameF(f,V=>4*V.a+10,T))return ok('Richtig: u(a) = 4 · a + 10.');
   if(sameF(f,V=>2*V.a+5,T))return no('Das ist nur die halbe Umfangslänge. Jede Seite kommt zweimal vor.');if(sameF(f,V=>V.a*(V.a+5),T))return no('Das ist der Flächeninhalt.');return no('Noch nicht.')},
 hints:['Umfang: alle vier Seiten zusammen.'],sol:'u(a) = 4 · a + 10',expl:'u(a) = 2 · a + 2 · (a + 5) = 4 · a + 10.'}]});

/* 9 */
T1.push({nr:9,title:'Direkte Proportionalität',items:[{id:'A9',type:'input',gk:'FA 2.6*',
 q:'Gegeben ist die reelle Funktion f, die eine direkte Proportionalität beschreibt.<br><br>Es gilt:<br>• f(2) = 5<br>• f(3) = c mit c ∈ ℝ<br><br><b>Aufgabenstellung:</b><br>Geben Sie den Wert von c an.',
 fields:[IN('<span class="b6">c =</span>','',110,'c')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-7.5)<1e-9)return ok('Richtig: c = 15/2 = 7,5.');if(v===6)return no('Das wäre „plus 1“. Direkt proportional heißt f(x) = k · x.');return no('Noch nicht.')},
 hints:['Direkt proportional: f(x) = k · x, ohne d.'],sol:'c = '+fr(15,2)+' = 7,5',expl:'f(x) = k · x mit k = 5/2. Dann f(3) = 3 · 5/2 = 7,5. Oder: 3 ist das 1,5-Fache von 2, also ist f(3) das 1,5-Fache von 5.'}]});

/* 10 */
const G10={x0:0,x1:3,y0:0,y1:60,ox:46,oy:14,W:240,H:300};
function fig10(st,showH){const {ox,oy,W,H}=G10,Xp=t=>ox+t/3*W,Yp=h=>oy+H-h/60*H;let s='<svg viewBox="0 0 '+(W+80)+' '+(H+46)+'" style="max-width:320px;margin:10px auto;touch-action:none" role="img" aria-label="Koordinatensystem t von 0 bis 3, h von 0 bis 60">';
 for(let t=0;t<=3.001;t+=0.5)s+='<line x1="'+Xp(t)+'" y1="'+Yp(0)+'" x2="'+Xp(t)+'" y2="'+Yp(60)+'" stroke="'+GRID+'"/>';for(let h=0;h<=60;h+=5)s+='<line x1="'+Xp(0)+'" y1="'+Yp(h)+'" x2="'+Xp(3)+'" y2="'+Yp(h)+'" stroke="'+GRID+'"/><text x="'+(Xp(0)-6)+'" y="'+(Yp(h)+4)+'" font-size="10" text-anchor="end" fill="'+INK+'">'+h+'</text>';
 [0,1,2,3].forEach(t=>s+='<text x="'+Xp(t)+'" y="'+(Yp(0)+15)+'" font-size="10" text-anchor="middle" fill="'+INK+'">'+t+'</text>');
 s+='<line x1="'+Xp(0)+'" y1="'+Yp(0)+'" x2="'+(Xp(3)+12)+'" y2="'+Yp(0)+'" stroke="'+INK+'" stroke-width="1.5"/><line x1="'+Xp(0)+'" y1="'+Yp(0)+'" x2="'+Xp(0)+'" y2="'+(Yp(60)-8)+'" stroke="'+INK+'" stroke-width="1.5"/><text x="'+(Xp(0)+5)+'" y="'+(Yp(60)-1)+'" font-size="10" fill="'+INK+'">h(t) in m</text><text x="'+(Xp(3)+10)+'" y="'+(Yp(0)+30)+'" font-size="10" text-anchor="end" fill="'+INK+'">t in s</text>';
 if(showH){let d='';for(let i=0;i<=60;i++){const t=3*i/60;d+=(i?'L':'M')+Xp(t).toFixed(1)+' '+Yp(-5*t*t+45).toFixed(1)}s+='<path d="'+d+'" fill="none" stroke="#2E8B57" stroke-width="2.6"/>'}
 if(st&&st.length>1)s+='<path id="old" d="M'+st.map(p=>Xp(p[0]).toFixed(1)+' '+Yp(p[1]).toFixed(1)).join(' L')+'" fill="none" stroke="'+PEN+'" stroke-width="3" stroke-linecap="round"/>';
 return {s:s+'</svg>',Xp,Yp,toG:p=>[(p[0]-ox)/W*3,(oy+H-p[1])/H*60],sx:3,sy:60}}
T1.push({nr:10,title:'Höhe eines Körpers über dem Boden',items:[{id:'A10',gk:'FA 3.1*',
 q:'Die Funktion h: ℝ<sub>0</sub><sup>+</sup> → ℝ<sub>0</sub><sup>+</sup> beschreibt modellhaft die Höhe eines Körpers über dem Boden in Abhängigkeit von der Zeit t.<br><br>Es gilt: h(t) = –5 · t<sup>2</sup> + h<sub>0</sub><br>t … Zeit in s<br>h(t) … Höhe des Körpers über dem Boden zum Zeitpunkt t in m<br>h<sub>0</sub> … Höhe des Körpers über dem Boden zum Zeitpunkt t = 0 in m<br><br>Zum Zeitpunkt t = 1 s befindet sich der Körper in einer Höhe von 40 m.<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie im nachstehenden Koordinatensystem den Graphen von h im Intervall [0; 3] ein. <span style="opacity:.7">(In einem Zug zeichnen. Ein neuer Strich ersetzt den alten.)</span>',
 widget(el,a,ch,lock){sketch(el,a,ch,lock,st=>fig10(st,lock&&a.showH))},
 grade:a=>{const st=a.st;if(!st||st.length<5)return no('Noch keine Skizze.');const xs=st.map(p=>p[0]);if(Math.min(...xs)>0.2||Math.max(...xs)<2.8)return no('Der Graph muss von t = 0 bis t = 3 reichen.');
   const at=t=>{let b=null,bd=9;st.forEach(p=>{const d=Math.abs(p[0]-t);if(d<bd){bd=d;b=p}});return bd<0.25?b[1]:NaN};const H=t=>-5*t*t+45;
   const y0=at(0),y1=at(1),y3=at(3);if([y0,y1,y3].some(isNaN))return no('Die Skizze hat Lücken. Zeichnen Sie in einem Zug.');
   const e=Math.max(Math.abs(y0-45),Math.abs(y1-40),Math.abs(y3-0));let n=0,good=0;for(let t=0.25;t<=2.75;t+=0.25){const y=at(t);if(isNaN(y))continue;n++;if(Math.abs(y-H(t))<=3.5)good++}
   if(e<=3&&good>=0.8*n)return ok('Richtig: durch (0 | 45), (1 | 40) und (3 | 0), nach unten gekrümmt.');
   if(Math.abs(y0-40)<=3)return no('Bei t = 1 ist die Höhe 40, nicht bei t = 0. Berechnen Sie zuerst h₀.');
   if(Math.abs(y1-40)<=3&&Math.abs(y0-45)>3)return no('(1 | 40) stimmt. Prüfen Sie den Start: h(0) = h₀ = 45.');return no('Noch nicht. Der Graph soll durch (0 | 45), (1 | 40) und (3 | 0) gehen.')},
 hints:['Setzen Sie t = 1 ein: 40 = –5 + h₀.','Mit h₀ = 45: Wertetabelle für t = 0, 1, 2, 3.'],sol:'h(t) = –5 · t<sup>2</sup> + 45: Parabel durch (0 | 45), (1 | 40), (2 | 25) und (3 | 0), nach unten gekrümmt.',
 solFig(d){d.innerHTML=fig10(null,true).s},
 expl:'Aus h(1) = –5 + h₀ = 40 folgt h₀ = 45. Wertetabelle: h(0) = 45, h(1) = 40, h(2) = 25, h(3) = 0. Der Graph ist ein Stück einer nach unten offenen Parabel mit dem Scheitel bei t = 0.'}]});

/* 11 */
T1.push({nr:11,title:'Potenzfunktion',items:[{id:'A11',type:'input',gk:'FA 3.1*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben ist eine Potenzfunktion f mit f(x) = a · x<sup>z</sup> mit a ∈ ℝ\\{0} und z ∈ ℤ.<br><br>Für f gelten die zwei nachstehenden Bedingungen.<br>• f(1) = 8<br>• f(2 · x) = '+fr(1,4)+' · f(x) für alle x ≠ 0<br><br><b>Aufgabenstellung:</b><br>Geben Sie a und z an.',
 fields:[IN('<span class="b6">a =</span>','',90,'a'),IN('<span class="b6">z =</span>','',90,'z')],
 grade:a=>{const v=(a.v||[]).map(num);const A=v[0]===8,Z=v[1]===-2;if(A&&Z)return ok('Richtig: a = 8 und z = –2.');if(A)return half('a = 8 stimmt. Für z: 2<sup>z</sup> = 1/4.');if(Z)return half('z = –2 stimmt. Für a: f(1) = a · 1<sup>z</sup> = a.');return no('Noch nicht.')},
 hints:['f(1) = a · 1<sup>z</sup> = a.','f(2x) = a · 2<sup>z</sup> · x<sup>z</sup> = 2<sup>z</sup> · f(x).'],sol:'a = 8, &nbsp;z = –2',
 expl:'1<sup>z</sup> = 1, also a = f(1) = 8. f(2x) = a · (2x)<sup>z</sup> = 2<sup>z</sup> · f(x). Damit 2<sup>z</sup> = 1/4 = 2<sup>–2</sup> und z = –2.'}]});

/* 12 */
T1.push({nr:12,title:'Polynomfunktion vom Grad n',items:[{id:'A12',type:'mc',gk:'FA 4.3*',
 q:'Gegeben ist eine Polynomfunktion f vom Grad n.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf jeden Fall zutreffen.',
 opts:['Ist n = 5, so hat f mindestens 1 Nullstelle und höchstens 3 Wendestellen.','Ist n = 4, so hat f höchstens 3 Extremstellen und mindestens 2 Nullstellen.','Ist n = 4, so hat f mindestens 1 Extremstelle und höchstens 2 Wendestellen.','Ist n = 3, so hat f genau 2 Extremstellen und mindestens 1 Nullstelle.','Ist n = 3, so hat f höchstens 1 Extremstelle und genau 1 Wendestelle.'],right:[0,2],
 hints:['Grad n: höchstens n Nullstellen, n – 1 Extremstellen, n – 2 Wendestellen.','Ungerader Grad: mindestens eine Nullstelle. Gerader Grad: mindestens eine Extremstelle.'],
 sol:'Erste und dritte Aussage',
 expl:'Grad 5 ist ungerade, also mindestens eine Nullstelle; Wendestellen höchstens 5 – 2 = 3. Grad 4 ist gerade, der Graph geht an beiden Enden in dieselbe Richtung, also gibt es mindestens eine Extremstelle; Wendestellen höchstens 2. Grad 4 muss keine Nullstelle haben (x<sup>4</sup> + 1). Grad 3 kann 0 oder 2 Extremstellen haben, aber nie genau eine.'}]});

/* 13 */
T1.push({nr:13,title:'Wassertank',items:[{id:'A13',type:'lueck',gk:'AN 1.1*',
 q:'Für einen Wassertank kann der Wasserstand an einem bestimmten Tag in Abhängigkeit von der Zeit t durch die Funktion w: [0; 24] → ℝ<sup>+</sup> modelliert werden (t in h mit t = 0 für 0 Uhr an diesem Tag, w(t) in dm).<br><br>Um 7 Uhr beträgt der Wasserstand 4 dm.<br><br>Es gilt: '+fr('w(13) – w(7)','w(7)')+' = 1,25<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Um 13 Uhr ist der Wasserstand um {1} höher als um 7 Uhr; die absolute Änderung des Wasserstands von 7 Uhr bis 13 Uhr beträgt {2}.',g1:['1,25 %','25 %','125 %'],g2:['4 dm','5 dm','9 dm'],ans:[2,1],
 hints:['Der Bruch ist die relative Änderung. 1,25 sind 125 %.','Absolute Änderung: 1,25 · w(7).'],sol:'① 125 % &nbsp;&nbsp; ② 5 dm',
 expl:'Die relative Änderung 1,25 bedeutet ein Plus von 125 %. Absolut: w(13) – w(7) = 1,25 · 4 dm = 5 dm. Um 13 Uhr steht das Wasser also 9 dm hoch.'}]});

/* 14 */
T1.push({nr:14,title:'Zurückgelegter Weg',items:[{id:'A14',type:'mc',gk:'AN 1.3*',
 q:'Die differenzierbare Funktion s gibt den zurückgelegten Weg eines bestimmten Fahrzeugs in Abhängigkeit von der Zeit t an.<br><br>Für die zwei Zeitpunkte t<sub>1</sub> und t<sub>2</sub> mit 0 &lt; t<sub>1</sub> &lt; t<sub>2</sub> gilt: '+fr('s(t<sub>2</sub>) – s(t<sub>1</sub>)','t<sub>2</sub> – t<sub>1</sub>')+' &lt; s′(t<sub>1</sub>)<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie diejenige Aussage an, die auf jeden Fall zutrifft.',
 opts:['Das Fahrzeug beginnt zum Zeitpunkt t<sub>1</sub> zu bremsen.','Das Fahrzeug fährt im Zeitintervall [t<sub>1</sub>; t<sub>2</sub>] mit konstanter Geschwindigkeit.','Die Momentangeschwindigkeit des Fahrzeugs zum Zeitpunkt t<sub>1</sub> ist größer als die mittlere Geschwindigkeit des Fahrzeugs im Zeitintervall [t<sub>1</sub>; t<sub>2</sub>].','Die Momentangeschwindigkeit des Fahrzeugs ist zum Zeitpunkt t<sub>2</sub> größer als zum Zeitpunkt t<sub>1</sub>.','Die mittlere Beschleunigung des Fahrzeugs im Zeitintervall [t<sub>1</sub>; t<sub>2</sub>] ist kleiner als die Momentanbeschleunigung zum Zeitpunkt t<sub>1</sub>.','Die Momentangeschwindigkeit des Fahrzeugs ist zum Zeitpunkt t<sub>2</sub> kleiner als zum Zeitpunkt t<sub>1</sub>.'],right:[2],
 hints:['Links steht die mittlere Geschwindigkeit, rechts die Momentangeschwindigkeit bei t<sub>1</sub>.'],sol:'Die Momentangeschwindigkeit zum Zeitpunkt t<sub>1</sub> ist größer als die mittlere Geschwindigkeit im Intervall [t<sub>1</sub>; t<sub>2</sub>].',
 expl:'Die Ungleichung sagt genau das: Differenzenquotient (mittlere Geschwindigkeit) kleiner als Differentialquotient (Momentangeschwindigkeit bei t<sub>1</sub>). Über die Geschwindigkeit bei t<sub>2</sub> verrät sie nichts sicher, auch nicht, wann gebremst wird. Die Beschleunigung kommt in der Ungleichung gar nicht vor.'}]});

/* 15 */
T1.push({nr:15,title:'Ableitungsfunktionen',items:[{id:'A15',type:'zuord',gk:'AN 2.1*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind die reellen Funktionen f, g, h mit a ∈ ℝ\\{0}.<br><br>Es gilt:<br>f(x) = a · x<sup>3</sup><br>g(x) = 3 · a · x<sup>3</sup><br>h(x) = a · x<sup>2</sup><br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier nachstehenden Ableitungen jeweils den passenden Term aus A bis F zu.',
 rows:[['f′(x)','A'],['(3 · g(x))′','F'],['(f(x) + g(x))′','D'],['(g(x) – f(x))′','B']],
 opts:[['A','3 · h(x)'],['B','6 · h(x)'],['C','9 · h(x)'],['D','12 · h(x)'],['E','18 · h(x)'],['F','27 · h(x)']],
 hints:['f′(x) = 3 · a · x<sup>2</sup> = 3 · h(x).','g ist 3 · f, also ist g′ = 9 · h.'],
 sol:'f′ → A &nbsp; (3g)′ → F &nbsp; (f + g)′ → D &nbsp; (g – f)′ → B',
 expl:'f′(x) = 3ax<sup>2</sup> = 3h(x) und g′(x) = 9ax<sup>2</sup> = 9h(x). Dann (3g)′ = 27h, (f + g)′ = 3h + 9h = 12h und (g – f)′ = 9h – 3h = 6h.'}]});

/* 16 */
T1.push({nr:16,title:'Funktion und Stammfunktion',items:[{id:'A16',type:'mc',gk:'AN 3.1*',
 q:'Gegeben ist eine Polynomfunktion f vom Grad n mit n ≥ 1.<br>Die Funktionen F<sub>1</sub> und F<sub>2</sub> sind zwei verschiedene Stammfunktionen von f.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die in jedem Fall auf alle x ∈ ℝ zutreffen.',
 opts:['f′(x) = F<sub>1</sub>′(x)','Es gibt eine Zahl c ∈ ℝ mit c ≠ 1, für die gilt: F<sub>2</sub>′(x) = c · F<sub>1</sub>′(x)','Es gibt eine Zahl c ∈ ℝ mit c ≠ 0, für die gilt: f′(x) = F<sub>2</sub>′(x) + c','f(x) = F<sub>1</sub>′(x)','F<sub>1</sub>′(x) – F<sub>2</sub>′(x) = 0'],right:[3,4],
 hints:['Stammfunktion heißt: Ihre Ableitung ist f.','Zwei Stammfunktionen unterscheiden sich nur um eine Konstante.'],sol:'f(x) = F<sub>1</sub>′(x) und F<sub>1</sub>′(x) – F<sub>2</sub>′(x) = 0',
 expl:'F<sub>1</sub>′ = f und F<sub>2</sub>′ = f. Also ist die Differenz der Ableitungen 0. Zwischen f′ und F<sub>1</sub>′ = f besteht kein allgemeiner Zusammenhang, ebenso wenig zwischen f′ und F<sub>2</sub>′ + c.'}]});

/* 17 */
const B17=10,K17=(()=>{let m=0;for(let t=3.8;t<8.5;t+=0.01)m=Math.max(m,Math.pow(t,1.6)*(t-3.8)**2*(8.5-t)*(10.6-t));return 1/m})(),gd17=t=>K17*Math.pow(Math.max(t,0),1.6)*(t-3.8)**2*(8.5-t)*(10.6-t);
function fig17(mark,showT){const pl=P({W:380,H:260,x0:-0.6,x1:10.8,y0:-1.35,y1:1.25,l:16,r:16,t:12,b:14});let s='<svg viewBox="0 0 380 260" style="max-width:380px;margin:10px auto;touch-action:none" role="img" aria-label="Graph der Ableitungsfunktion g Strich auf dem Intervall von 0 bis b">';
 s+='<line x1="'+pl.sx(-0.4)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(10.7)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'" stroke-width="1.4"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-1.3)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(1.22)+'" stroke="'+INK+'" stroke-width="1.4"/>';
 s+='<path d="'+pl.path(gd17,0,B17,300)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/><line x1="'+pl.sx(B17)+'" y1="'+(pl.sy(0)-4)+'" x2="'+pl.sx(B17)+'" y2="'+(pl.sy(0)+4)+'" stroke="'+INK+'"/>';
 s+='<text x="'+(pl.sx(0)+5)+'" y="'+(pl.sy(1.22)+10)+'" font-size="12" font-style="italic" fill="'+INK+'">g′(t)</text><text x="'+(pl.sx(10.7))+'" y="'+(pl.sy(0)-6)+'" font-size="12" font-style="italic" text-anchor="end" fill="'+INK+'">t</text><text x="'+(pl.sx(0)-4)+'" y="'+(pl.sy(0)+14)+'" font-size="12" font-style="italic" text-anchor="end" fill="'+INK+'">O</text><text x="'+pl.sx(B17)+'" y="'+(pl.sy(0)+16)+'" font-size="12" font-style="italic" text-anchor="middle" fill="'+INK+'">b</text><text x="'+pl.sx(5.6)+'" y="'+pl.sy(0.9)+'" font-size="12" font-style="italic" fill="'+INK+'">g′</text>';
 if(showT)s+='<line x1="'+pl.sx(8.5)+'" y1="'+(pl.sy(0)-12)+'" x2="'+pl.sx(8.5)+'" y2="'+(pl.sy(0)+12)+'" stroke="#2E8B57" stroke-width="3"/><text x="'+(pl.sx(8.5)-6)+'" y="'+(pl.sy(0)+28)+'" font-size="12" font-style="italic" fill="#2E8B57">t₁</text>';
 if(mark!=null)s+='<line x1="'+pl.sx(mark)+'" y1="'+(pl.sy(0)-14)+'" x2="'+pl.sx(mark)+'" y2="'+(pl.sy(0)+14)+'" stroke="'+PEN+'" stroke-width="3"/><circle cx="'+pl.sx(mark)+'" cy="'+pl.sy(0)+'" r="5" fill="'+PEN+'"/>';
 return {s:s+'</svg>',pl}}
T1.push({nr:17,title:'Größter Funktionswert in einem Intervall',items:[{id:'A17',gk:'AN 3.3*',
 q:'Gegeben ist die differenzierbare Funktion g: [0; b] → ℝ, t ↦ g(t).<br>In der nachstehenden Abbildung ist der Graph der Ableitungsfunktion g′ dargestellt.<br><br>An der Stelle t<sub>1</sub> nimmt g den größten Funktionswert im Intervall [0; b] an.<br><br><b>Aufgabenstellung:</b><br>Markieren Sie in der Abbildung die Stelle t<sub>1</sub>. <span style="opacity:.7">(Tippen Sie auf die Stelle der t-Achse.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const f=fig17(a.t,lock&&a.showT);el.innerHTML=f.s;const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='pointer';svg.onpointerdown=e=>{const p=svgPt(svg,e),t=Math.round((f.pl.xv?f.pl.xv(p[0]):(-0.6+(p[0]-16)/(380-32)*11.4))*20)/20;a.t=Math.max(0,Math.min(B17,t));ch();draw()}}};draw()},
 grade:a=>{if(a.t==null)return no('Noch keine Stelle markiert.');if(Math.abs(a.t-8.5)<=0.3)return ok('Richtig: Dort wechselt g′ von + nach –.');if(Math.abs(a.t-3.8)<=0.35)return no('Dort ist g′ = 0, aber g′ wechselt das Vorzeichen nicht. g steigt danach weiter.');if(Math.abs(a.t-B17)<=0.3)return no('Am rechten Rand ist g′ negativ: g fällt dort schon eine Weile.');if(a.t<8.5)return no('Hier ist g′ positiv: g steigt noch.');return no('Hier ist g′ negativ: g fällt schon.')},
 hints:['Wo g′ positiv ist, steigt g.','Gesucht ist die Stelle, an der g′ von + nach – wechselt.'],sol:'t<sub>1</sub> ist die Nullstelle von g′, an der g′ von positiv nach negativ wechselt (rechts vom großen Bogen).',
 solFig(d){d.innerHTML=fig17(null,true).s},
 expl:'Bis t<sub>1</sub> ist g′ ≥ 0, g steigt also. Danach ist g′ negativ und g fällt bis b. Die Nullstelle in der Mitte zählt nicht: g′ berührt dort nur die Achse, g steigt danach weiter. Ein Randmaximum bei 0 oder b scheidet aus, weil g bei 0 noch steigt und bei b schon fällt.'}]});

/* 18 */
const f18=x=>0.25*x*(x*x-4),g18=x=>0.6*x,X3=Math.sqrt(6.4);
function fig18(){const pl=P({W:380,H:270,x0:-3.2,x1:3.4,y0:-2.6,y1:2.7,l:12,r:12,t:10,b:12});let s='<svg viewBox="0 0 380 270" style="max-width:380px;margin:10px auto" role="img" aria-label="Graphen der Polynomfunktion f und der Geraden g, symmetrisch zum Ursprung">';
 s+='<line x1="'+pl.sx(-3.1)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(3.35)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'" stroke-width="1.3"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-2.55)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(2.65)+'" stroke="'+INK+'" stroke-width="1.3"/>';
 s+='<path d="'+pl.path(f18,-2.95,2.95)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/><path d="'+pl.path(g18,-3.1,3.3)+'" fill="none" stroke="'+INK+'" stroke-width="1.8"/>';
 [[-X3,'a'],[-2,'x₁'],[2,'x₂'],[X3,'x₃']].forEach(q=>{s+='<line x1="'+pl.sx(q[0])+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(q[0])+'" y2="'+pl.sy(f18(q[0]))+'" stroke="'+INK+'" stroke-width=".8"/><text x="'+(pl.sx(q[0])+(q[0]<0?-4:3))+'" y="'+(pl.sy(0)+(q[0]<0?-5:14))+'" font-size="11" font-style="italic" text-anchor="'+(q[0]<0?'end':'start')+'" fill="'+INK+'">'+q[1]+'</text>'});
 s+='<text x="'+(pl.sx(0)-4)+'" y="'+(pl.sy(0)+14)+'" font-size="11" font-style="italic" text-anchor="end" fill="'+INK+'">O</text><text x="'+pl.sx(-1.25)+'" y="'+(pl.sy(f18(-1.15))-8)+'" font-size="12" font-style="italic" fill="'+INK+'">f</text><text x="'+pl.sx(-1.1)+'" y="'+(pl.sy(g18(-1.1))+18)+'" font-size="12" font-style="italic" fill="'+INK+'">g</text><text x="'+(pl.sx(0)+5)+'" y="'+(pl.sy(2.65)+10)+'" font-size="11" fill="'+INK+'">f(x), g(x)</text><text x="'+pl.sx(3.3)+'" y="'+(pl.sy(0)-5)+'" font-size="11" font-style="italic" text-anchor="end" fill="'+INK+'">x</text>';
 return s+'</svg>'}
T1.push({nr:18,title:'Bestimmtes Integral',items:[{id:'A18',type:'mc',gk:'AN 4.3*',
 q:'In der unten stehenden Abbildung sind die Graphen der Polynomfunktion 3. Grades f und der linearen Funktion g dargestellt.<br>Die Graphen von f und g sind symmetrisch zum Koordinatenursprung und schneiden einander in den Punkten (a | f(a)), (0 | 0) und (x<sub>3</sub> | f(x<sub>3</sub>)).'+fig18()+'Es gilt: I = ∫<sub>a</sub><sup>b</sup> (f(x) – g(x)) dx für b &gt; a<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Für b &lt; x<sub>1</sub> ist I &lt; 0.','Für b = 0 ist I = 0.','Für b = x<sub>2</sub> ist I &lt; 0.','Für b = x<sub>3</sub> ist I = 0.','Für b &gt; x<sub>3</sub> ist I &gt; 0.'],right:[3,4],
 hints:['Wo liegt f über g, wo darunter? Das Vorzeichen von f – g entscheidet.','f – g ist eine ungerade Funktion. Über ein symmetrisches Intervall ergibt das Integral 0.'],sol:'Für b = x<sub>3</sub> ist I = 0; für b &gt; x<sub>3</sub> ist I &gt; 0.',
 expl:'Zwischen a und 0 liegt f über g (Fläche positiv), zwischen 0 und x<sub>3</sub> darunter (gleich große Fläche, negativ). Von a bis x<sub>3</sub> heben sie sich auf. Rechts von x<sub>3</sub> liegt f wieder über g, I wird positiv. Für b &lt; x<sub>1</sub> und b = 0 ist I &gt; 0, für b = x<sub>2</sub> fehlt noch ein Teil der negativen Fläche, I ist dort noch positiv.'}]});

/* 19 */
function fig19(){const pl=P({W:420,H:260,x0:0,x1:4.4,y0:0,y1:760,l:40,r:10,t:10,b:28});const B=[100,225,450,700],A=[50,100,180,250];let s='<svg viewBox="0 0 420 300" style="max-width:420px;margin:10px auto" role="img" aria-label="Säulendiagramm 2016 bis 2019: Studienbeginn und Abbruch">';
 for(let y=0;y<=750;y+=50)s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(y)+'" x2="'+pl.sx(4.4)+'" y2="'+pl.sy(y)+'" stroke="'+GRID+'"/><text x="'+(pl.sx(0)-5)+'" y="'+(pl.sy(y)+3)+'" font-size="9" text-anchor="end" fill="'+INK+'">'+y+'</text>';
 B.forEach((v,i)=>{const x=0.6+i*1.05;s+='<rect x="'+pl.sx(x-0.38)+'" y="'+pl.sy(v)+'" width="'+(pl.sx(0.34)-pl.sx(0))+'" height="'+(pl.sy(0)-pl.sy(v))+'" fill="#3B4252"/><rect x="'+pl.sx(x+0.02)+'" y="'+pl.sy(A[i])+'" width="'+(pl.sx(0.34)-pl.sx(0))+'" height="'+(pl.sy(0)-pl.sy(A[i]))+'" fill="#B8BEC8" stroke="#3B4252" stroke-width=".6"/><text x="'+pl.sx(x)+'" y="'+(pl.sy(0)+14)+'" font-size="10" text-anchor="middle" fill="'+INK+'">'+(2016+i)+'</text>'});
 s+='<rect x="40" y="268" width="10" height="10" fill="#3B4252"/><text x="56" y="277" font-size="10" fill="'+INK+'">Anzahl der Personen, die das Studium begonnen haben</text><rect x="40" y="284" width="10" height="10" fill="#B8BEC8" stroke="#3B4252" stroke-width=".6"/><text x="56" y="293" font-size="10" fill="'+INK+'">Anzahl der Personen, die das Studium im 1. Semester abgebrochen haben</text>';return s+'</svg>'}
T1.push({nr:19,title:'Studium',items:[{id:'A19',type:'lueck',gk:'WS 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Die Anzahl der Personen, die ein bestimmtes Studium begonnen haben, und die Anzahl der Personen, die dieses Studium im ersten Semester abgebrochen haben, sind in der nachstehenden Grafik dargestellt.'+fig19()+'<b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die prozentuelle Zunahme der Anzahl der Personen, die das Studium begonnen haben, war im Zeitraum {1} am größten; der relative Anteil der Personen, die dieses Studium im ersten Semester abgebrochen haben, ist im Zeitraum von 2016 bis 2019 {2}.',
 g1:['von 2016 bis 2017','von 2017 bis 2018','von 2018 bis 2019'],g2:['gleich geblieben','gesunken','gestiegen'],ans:[0,1],
 hints:['Prozentuelle Zunahme: Zunahme geteilt durch den alten Wert.','Anteil: Abbrecher geteilt durch Studienbeginner, für jedes Jahr.'],sol:'① von 2016 bis 2017 &nbsp;&nbsp; ② gesunken',
 expl:'Zunahmen: 100 → 225 sind +125 %, 225 → 450 sind +100 %, 450 → 700 sind rund +56 %. Die größte absolute Zunahme liegt zwar am Ende, die größte prozentuelle am Anfang. Anteile der Abbrecher: 50/100 = 50 %, 100/225 ≈ 44 %, 180/450 = 40 %, 250/700 ≈ 36 %. Der Anteil sinkt.'}]});

/* 20 */
const H20=[{m:1,b:[[14,20,1],[20,30,.9],[30,40,.5]]},{m:10,b:[[14,16,5],[16,26,8],[26,40,7]]},{m:1,b:[[14,18,1],[18,28,.9],[28,40,.5]]},{m:1,b:[[14,20,.6],[20,30,.9],[30,40,.5]]},{m:10,b:[[14,20,6],[20,30,10],[30,40,5]]},{m:1,b:[[14,24,1],[24,30,.5],[30,40,.9]]}];
function hist20(h){const X=v=>28+(v-10)/34*176,Y=v=>112-v/h.m*96;let s='<svg viewBox="0 0 214 132" style="width:214px;max-width:100%" role="img" aria-label="Histogramm">';
 for(let v=14;v<=42;v+=2)s+='<line x1="'+X(v)+'" y1="'+Y(0)+'" x2="'+X(v)+'" y2="'+Y(h.m)+'" stroke="'+GRID+'"/>';for(let k=0;k<=5;k++){const v=h.m*k/5;s+='<line x1="'+X(12)+'" y1="'+Y(v)+'" x2="'+X(42)+'" y2="'+Y(v)+'" stroke="'+GRID+'"/><text x="'+(X(12)-3)+'" y="'+(Y(v)+3)+'" font-size="8" text-anchor="end" fill="'+INK+'">'+String(Math.round(v*10)/10).replace('.',',')+'</text>'}
 h.b.forEach((r,i)=>s+='<rect x="'+X(r[0])+'" y="'+Y(r[2])+'" width="'+(X(r[1])-X(r[0]))+'" height="'+(Y(0)-Y(r[2]))+'" fill="'+(i===1?'#7A808A':'#B8BEC8')+'" stroke="'+INK+'" stroke-width=".8"/>');
 [14,18,22,26,30,34,38,42].forEach(v=>s+='<text x="'+X(v)+'" y="'+(Y(0)+10)+'" font-size="8" text-anchor="middle" fill="'+INK+'">'+v+'</text>');s+='<line x1="'+X(12)+'" y1="'+Y(0)+'" x2="'+X(42)+'" y2="'+Y(0)+'" stroke="'+INK+'"/><line x1="'+X(12)+'" y1="'+Y(0)+'" x2="'+X(12)+'" y2="'+Y(h.m)+'" stroke="'+INK+'"/>';return s+'</svg>'}
T1.push({nr:20,title:'Diagramme',items:[{id:'A20',type:'mc',gk:'WS 1.2*',
 q:'Im nachstehenden Stängel-Blatt-Diagramm sind 20 Werte angegeben.<div class="formula b6" style="font-size:15px;line-height:1.7">1 | 4 4 5 5 5 7<br>2 | 1 1 1 1 1 2 2 7 7<br>3 | 1 1 1 2 9</div>Die Daten aus dem obigen Stängel-Blatt-Diagramm werden als Histogramm dargestellt.<br>Der Flächeninhalt eines Rechtecks in den unten stehenden Histogrammen entspricht der absoluten Häufigkeit der Werte in der jeweiligen Klasse.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie das zum obigen Stängel-Blatt-Diagramm passende Histogramm an.',
 opts:H20.map(hist20),right:[0],grid:true,
 hints:['Zählen Sie, wie viele Werte in jedes Rechteck fallen.','Fläche = Breite · Höhe muss diese Anzahl ergeben.'],sol:'Das Histogramm mit den Rechtecken [14; 20) Höhe 1, [20; 30) Höhe 0,9 und [30; 40) Höhe 0,5.',
 expl:'In [14; 20) liegen 6 Werte (14, 14, 15, 15, 15, 17), in [20; 30) 9 Werte, in [30; 40) 5 Werte. Breite mal Höhe: 6 · 1 = 6, 10 · 0,9 = 9 und 10 · 0,5 = 5. Bei den Histogrammen mit Höhen bis 10 ist die Höhe die Anzahl, die Fläche aber viel zu groß.'}]});

/* 21 */
T1.push({nr:21,title:'Median',items:[{id:'A21',type:'mc',gk:'WS 1.4*',
 q:'Gegeben ist eine geordnete Datenliste mit 10 Werten: x<sub>1</sub> ≤ x<sub>2</sub> ≤ … ≤ x<sub>10</sub><br><br>Die Werte x<sub>5</sub> und x<sub>6</sub> werden aus dieser Datenliste entfernt. Dadurch entsteht eine Datenliste mit 8 Werten. Der Median der neuen Datenliste entspricht dem Wert x<sub>7</sub> der ursprünglichen Datenliste.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie diejenige Gleichung an, die in jedem Fall erfüllt sein muss.',
 opts:[fr('x<sub>1</sub> + x<sub>10</sub>',2)+' = x<sub>7</sub>',fr('x<sub>3</sub> + x<sub>8</sub>',2)+' = x<sub>7</sub>','x<sub>8</sub> = x<sub>7</sub>','x<sub>4</sub> = x<sub>7</sub>','x<sub>10</sub> – x<sub>1</sub> = x<sub>7</sub>',fr('x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub> + x<sub>7</sub> + x<sub>8</sub> + x<sub>9</sub> + x<sub>10</sub>',8)+' = x<sub>7</sub>'],right:[3],
 hints:['Die neue Liste lautet x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>, x<sub>4</sub>, x<sub>7</sub>, x<sub>8</sub>, x<sub>9</sub>, x<sub>10</sub>.','Ihr Median ist das Mittel aus dem 4. und 5. Wert.'],sol:'x<sub>4</sub> = x<sub>7</sub>',
 expl:'Der Median der neuen Liste ist (x<sub>4</sub> + x<sub>7</sub>)/2. Das soll x<sub>7</sub> sein, also x<sub>4</sub> = x<sub>7</sub>. Weil die Liste geordnet ist, sind dann auch x<sub>5</sub> und x<sub>6</sub> gleich groß, aber das wird nicht gefragt.'}]});

/* 22 */
T1.push({nr:22,title:'Wahlpflichtgegenstände',items:[{id:'A22',type:'input',gk:'WS 2.2*',
 q:'In einer bestimmten Mädchenschule müssen die Schülerinnen der 10. Schulstufe genau einen von fünf Wahlpflichtgegenständen wählen.<br>Die jeweilige Anzahl der Schülerinnen, die einen bestimmten Wahlpflichtgegenstand gewählt haben, ist in der nachstehenden Tabelle angeführt.<table class="tbl" style="margin:10px 0"><tr><th>Wahlpflichtgegenstand</th><th>Anzahl Schülerinnen</th></tr><tr><td>Sportkunde</td><td>29</td></tr><tr><td>Geografie</td><td>18</td></tr><tr><td>Biologie</td><td>41</td></tr><tr><td>Physik</td><td>a</td></tr><tr><td>Englisch</td><td>24</td></tr></table>Die Wahrscheinlichkeit, dass eine nach dem Zufallsprinzip ausgewählte Schülerin der 10. Schulstufe Physik als Wahlpflichtgegenstand gewählt hat, wird mit p bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie mithilfe von a einen Term zur Berechnung von p auf.',
 fields:[IN('<span class="b6">p =</span>','',220,'Term für p',{text:1,ph:'mit a'})],
 grade:a=>{const f=expr((a.v||[])[0],['a']);if(!f)return no('Den Term kann ich nicht lesen.');const T=[{a:3},{a:10},{a:27}];if(sameF(f,V=>V.a/(V.a+112),T))return ok('Richtig: p = a/(a + 112).');
   if(sameF(f,V=>V.a/112,T))return no('Im Nenner fehlen die Physik-Schülerinnen selbst: Es sind a + 112 Schülerinnen.');if(sameF(f,V=>V.a/5,T)||sameF(f,()=>0.2,T))return no('Die fünf Fächer sind nicht gleich beliebt. Es zählen die Schülerinnen.');return no('Noch nicht.')},
 hints:['Günstig: a Schülerinnen. Möglich: alle Schülerinnen.','29 + 18 + 41 + 24 = 112.'],sol:'p = '+fr('a','a + 112'),
 expl:'Alle Schülerinnen zusammen: 29 + 18 + 41 + a + 24 = a + 112. Davon haben a Physik gewählt.'}]});

/* 23 */
T1.push({nr:23,title:'Erwartungswert',items:[{id:'A23',type:'input',gk:'WS 3.1',
 q:'Die nachstehende Tabelle zeigt die Wahrscheinlichkeitsverteilung einer Zufallsvariablen X. Diese Zufallsvariable kann nur die angegebenen Werte x<sub>i</sub> annehmen.<table class="tbl" style="margin:10px 0"><tr><th>x<sub>i</sub></th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>P(X = x<sub>i</sub>)</th><td>0,2</td><td>p</td><td>0,2</td><td>0,2</td><td>0,1</td></tr></table><b>Aufgabenstellung:</b><br>Berechnen Sie den Erwartungswert E(X) der Zufallsvariablen X.',
 fields:[IN('<span class="b6">E(X) =</span>','',110,'Erwartungswert')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-2.7)<1e-9)return ok('Richtig: E(X) = 2,7.');if(Math.abs(v-2.1)<1e-9)return no('Da fehlt der Beitrag von x = 2. Bestimmen Sie zuerst p.');if(Math.abs(v-3)<1e-9)return no('Das wäre das einfache Mittel der Werte. Gewichten Sie mit den Wahrscheinlichkeiten.');return no('Noch nicht.')},
 hints:['Alle Wahrscheinlichkeiten zusammen ergeben 1.'],sol:'p = 0,3; &nbsp;E(X) = 2,7',
 expl:'0,2 + p + 0,2 + 0,2 + 0,1 = 1 ergibt p = 0,3. E(X) = 1 · 0,2 + 2 · 0,3 + 3 · 0,2 + 4 · 0,2 + 5 · 0,1 = 2,7. Die Angabe 2,1 + 2 · p zählt nicht, weil p bestimmt werden muss.'}]});

/* 24 */
T1.push({nr:24,title:'Elektrobauteile',items:[{id:'A24',type:'input',gk:'WS 3.2',
 q:'Produzierte Elektrobauteile werden regelmäßig auf ihre Funktionstüchtigkeit hin überprüft.<br>Aus Erfahrung weiß man, dass 2 % aller produzierten Elektrobauteile nicht funktionstüchtig sind.<br>Es werden 100 Stück der produzierten Elektrobauteile nach dem Zufallsprinzip entnommen.<br>Die binomialverteilte Zufallsvariable X gibt dabei die Anzahl derjenigen entnommenen Elektrobauteile an, die nicht funktionstüchtig sind.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit, dass höchstens 4 der 100 entnommenen Elektrobauteile nicht funktionstüchtig sind.',
 fields:[IN('<span class="b6">P =</span>','',140,'Wahrscheinlichkeit',{ph:'z. B. 0,27 oder 27 %'})],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-0.9491)<=0.0015)return ok('Richtig: P(X ≤ 4) ≈ 0,949.');if(Math.abs(v-0.8590)<=0.002)return no('Das ist P(X ≤ 3) oder P(X &lt; 4). „Höchstens 4“ schließt 4 mit ein.');if(Math.abs(v-0.0902)<=0.002)return no('Das ist P(X = 4). Gefragt ist P(X ≤ 4).');return no('Noch nicht.')},
 hints:['n = 100, p = 0,02, gesucht P(X ≤ 4).','GeoGebra: Binomial(100, 0.02, 4, true).'],sol:'P(X ≤ 4) ≈ 0,9491, also rund 94,9 %',
 expl:'„Höchstens 4“ heißt X = 0, 1, 2, 3 oder 4. Mit Technologie: P(X ≤ 4) = 0,9491… Ohne kumulierte Funktion summiert man die fünf Einzelwahrscheinlichkeiten.'}]});

window.T1_2025_09=T1;
})();
/* Maturatrainer · Probematura Nebentermin 17. September 2025, Teil 2
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. */
(function(){
const {fr,P,num,expr,fmt,anim}=OM;
const {ok,no,half,IN,ARW,casStep,handStep,HANDBTNS,CASBTN}=PK;
const INK='#1F2A44',CY='#5CE1E6',AM='var(--am)',NE='#C9D2E0',TX='#AEB9CC',WH='#E6ECF5';
const T2=[];
const numP=s=>{const v=num(String(s||'').replace(/\.(?=\d{3}(\D|$))/g,''));return /%/.test(String(s||''))?v/100:v};
const T=(x,y,s,c,o)=>'<text x="'+x+'" y="'+y+'" fill="'+(c||TX)+'" font-family="Schibsted Grotesk" font-size="'+((o&&o.fs)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const SV=(lab,inner,h)=>'<svg viewBox="0 0 640 '+(h||300)+'" role="img" aria-label="'+lab+'">'+inner+'</svg>';
const f2=(v,d)=>fmt(Math.round(v*10**(d==null?2:d))/10**(d==null?2:d));
const tol=(v,x,e)=>!isNaN(v)&&Math.abs(v-x)<=e;

/* ================= 25 Autokauf ================= */
const m25=t=>16000+240*t,e25=t=>18000+160*t;
function q25(){const pl=P({W:420,H:280,x0:0,x1:64,y0:12500,y1:33000,l:52,r:14,t:12,b:26});let s='<svg viewBox="0 0 420 280" style="max-width:420px;margin:10px auto" role="img" aria-label="Graph der Gesamtkosten m des Autos mit Verbrennungsmotor">';
 for(let y=14000;y<=32000;y+=2000)s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(y)+'" x2="'+pl.sx(62)+'" y2="'+pl.sy(y)+'" stroke="rgba(31,42,68,.12)"/><text x="'+(pl.sx(0)-5)+'" y="'+(pl.sy(y)+3)+'" font-size="9" text-anchor="end" fill="'+INK+'">'+fmt(y).replace(/(\d)(\d{3})$/,'$1 $2')+'</text>';
 for(let t=0;t<=60;t+=10)s+='<line x1="'+pl.sx(t)+'" y1="'+pl.sy(12500)+'" x2="'+pl.sx(t)+'" y2="'+pl.sy(32000)+'" stroke="rgba(31,42,68,.12)"/><text x="'+pl.sx(t)+'" y="'+(pl.sy(12500)+14)+'" font-size="9" text-anchor="middle" fill="'+INK+'">'+t+'</text>';
 s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(12500)+'" x2="'+pl.sx(63)+'" y2="'+pl.sy(12500)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(12500)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(33000)+'" stroke="'+INK+'"/><path d="M'+(pl.sx(0)-5)+' '+(pl.sy(13300))+' l10 -4 M'+(pl.sx(0)-5)+' '+(pl.sy(13700))+' l10 -4" stroke="'+INK+'"/>';
 s+='<text x="'+(pl.sx(0)+5)+'" y="'+(pl.sy(33000)+9)+'" font-size="9" fill="'+INK+'">e(t), m(t) in €</text><text x="'+pl.sx(63)+'" y="'+(pl.sy(12500)-5)+'" font-size="9" text-anchor="end" fill="'+INK+'">t in Monaten</text>';
 s+='<path d="'+pl.path(m25,0,60)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/><text x="'+(pl.sx(52))+'" y="'+(pl.sy(m25(52))-8)+'" font-size="12" font-style="italic" fill="'+INK+'">m</text>';return s+'</svg>'}
function wfig25(el,k0){const pl=P({W:640,H:300,x0:0,x1:62,y0:14000,y1:32000,l:64,r:16,t:16,b:30});const go=()=>anim(1600,k=>{let s=pl.axes([10,20,30,40,50,60],[16000,20000,24000,28000,32000],'t in Monaten','€');
  s+='<path d="'+pl.path(m25,0,60)+'" fill="none" stroke="'+NE+'" stroke-width="2.4"/>'+T(pl.sx(56),pl.sy(m25(56))-10,'m',NE);
  s+='<path d="'+pl.path(e25,0,60*k)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>'+(k>0.95?T(pl.sx(56),pl.sy(e25(56))+20,'e',CY):'');
  if(k>0.7)s+='<circle cx="'+pl.sx(25)+'" cy="'+pl.sy(22000)+'" r="7" fill="'+AM+'"/><line x1="'+pl.sx(25)+'" y1="'+pl.sy(22000)+'" x2="'+pl.sx(25)+'" y2="'+pl.sy(14000)+'" stroke="'+AM+'" stroke-dasharray="5 4"/>'+T(pl.sx(25)+8,pl.sy(14000)-8,'t = 25',AM,{w:700});
  el.innerHTML=SV('Gerade m und Gerade e schneiden einander bei t = 25',s)});go();return go}
T2.push({nr:25,teil:2,title:'Autokauf',intro:'',items:[
{id:'25a1',label:'a1',type:'input',gk:'FA 2.5*',
 q:'Frau Klinger vergleicht die Gesamtkosten für ein bestimmtes Elektroauto mit jenen für ein bestimmtes Auto mit Verbrennungsmotor.<br>Die Gesamtkosten in Abhängigkeit von der Zeit lassen sich näherungsweise für das Elektroauto durch die lineare Funktion e: [0; 60] → ℝ<sup>+</sup> und für das Auto mit Verbrennungsmotor durch die lineare Funktion m: [0; 60] → ℝ<sup>+</sup> beschreiben (t in Monaten mit t = 0 für den Zeitpunkt des Kaufes, e(t), m(t) in €).<br>Der Graph von m ist in der nachstehenden Abbildung dargestellt.'+q25()+'Die Kosten für den Erwerb des Elektroautos betragen € 18.000, die Ausgaben pro Monat betragen € 160.<br><br><b>1)</b> Ermitteln Sie, nach wie vielen Monaten die Gesamtkosten für beide Autos gleich hoch sind.',
 fields:[IN('','Monate',110,'Monate')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v>=23&&v<=27)return ok('Richtig: nach 25 Monaten (Toleranz 23 bis 27).');return no('Noch nicht. Lesen Sie zuerst m(0) und m(50) ab.')},
 hints:['m(0) = 16 000 und m(50) = 28 000.','e(t) = 18 000 + 160 · t. Setzen Sie m(t) = e(t).'],sol:'t = 25 Monate',
 expl:'m steigt in 50 Monaten um 12 000 €, also m(t) = 16 000 + 240 · t. Mit e(t) = 18 000 + 160 · t ergibt m(t) = e(t): 80 · t = 2 000, t = 25. Das Elektroauto kostet am Anfang 2 000 € mehr, holt aber jeden Monat 80 € auf.',
 walk:()=>[
 {t:'Zwei Geraden',html:'<h3>Wo sind beide gleich teuer?</h3><p>m ist gegeben, e kommt aus dem Text: Start bei 18 000 €, pro Monat 160 € dazu. Gesucht ist der Schnittpunkt.</p><div class="eq" style="font-size:16px">m(t) = 16 000 + 240 · t<br>e(t) = 18 000 + 160 · t</div><button class="btn sec sm" data-replay>Nochmal</button>',fig:el=>wfig25(el)},
 {t:'Händisch',html:'<h3>Gleichsetzen</h3>'+HANDBTNS,fig:handStep([['m(t) = 16 000 + 240 · t','Steigung: 12 000 € in 50 Monaten'],['16 000 + 240 · t = 18 000 + 160 · t','m(t) = e(t)'],['80 · t = 2 000','– 160 · t, – 16 000'],['t = 25','nach 25 Monaten']])},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['m(t) := 16000 + 240 t','m(t) := 240t + 16000'],['e(t) := 18000 + 160 t','e(t) := 160t + 18000'],['Löse(m(t) = e(t), t)','{t = 25}']],['Beide Kostenfunktionen definieren.','Jetzt e.','Gleichsetzen und lösen: nach 25 Monaten.'])}]},
{id:'25a2',label:'a2',type:'lueck',gk:'FA 2.3*',pm:'[0 / ½ / 1 P.]',
 q:'<b>2)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für das Auto mit Verbrennungsmotor betragen die Gesamtkosten nach 12 Monaten rund {1}; die Ausgaben pro Monat betragen {2}.',g1:['€ 19.000','€ 21.000','€ 17.000'],g2:['€ 240','€ 480','€ 120'],ans:[0,0],
 hints:['Ausgaben pro Monat sind die Steigung von m.'],sol:'① € 19.000 &nbsp;&nbsp; ② € 240',
 expl:'m(12) = 16 000 + 240 · 12 = 18 880, rund 19 000 €. Die Steigung 12 000 : 50 = 240 sind die Ausgaben pro Monat.',
 walk:()=>[{t:'Steigungsdreieck',html:'<h3>Ablesen und rechnen</h3><p>In 50 Monaten steigt m von 16 000 € auf 28 000 €. Das sind 240 € pro Monat. Nach 12 Monaten: 16 000 + 12 · 240 = 18 880 €.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:0,x1:62,y0:14000,y1:32000,l:64,r:16,t:16,b:30});const go=()=>anim(1500,k=>{let s=pl.axes([10,20,30,40,50,60],[16000,20000,24000,28000,32000],'t in Monaten','€')+'<path d="'+pl.path(m25,0,60)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';
   s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(16000)+'" x2="'+pl.sx(50*Math.min(1,k*1.6))+'" y2="'+pl.sy(16000)+'" stroke="'+NE+'" stroke-dasharray="5 4"/>';if(k>0.6)s+='<line x1="'+pl.sx(50)+'" y1="'+pl.sy(16000)+'" x2="'+pl.sx(50)+'" y2="'+pl.sy(28000)+'" stroke="'+NE+'" stroke-dasharray="5 4"/>'+T(pl.sx(50)+8,pl.sy(22000),'+12 000 €',NE)+T(pl.sx(25),pl.sy(16000)+18,'50 Monate',NE,{a:'middle'});
   if(k>0.85)s+='<circle cx="'+pl.sx(12)+'" cy="'+pl.sy(18880)+'" r="7" fill="'+AM+'"/>'+T(pl.sx(12)+10,pl.sy(18880)-10,'m(12) ≈ 18 880',AM,{w:700});el.innerHTML=SV('Steigungsdreieck von m und Punkt bei 12 Monaten',s)});go();return go}}]},
{id:'25a3',label:'a3',type:'input',gk:'FA 2.2*',
 q:'Frau Klinger entscheidet sich für das Elektroauto und plant, pro Monat 1 600 km mit diesem Elektroauto zu fahren.<br><br><b>3)</b> Berechnen Sie die zu erwartenden Kosten pro gefahrenem Kilometer nach den ersten 60 Monaten unter Berücksichtigung der Kosten für den Erwerb.',
 fields:[IN('','€/km',110,'Kosten pro km')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,0.2875,0.0006))return ok('Richtig: 0,2875 €/km.');if(tol(v,0.1,0.001))return no('Da fehlt der Kaufpreis. Gesamtkosten e(60) durch alle Kilometer.');if(tol(v,17.25,0.01))return no('Das sind Kosten pro Monat und 1 600 km nicht ganz. Teilen Sie e(60) durch 60 · 1 600 km.');return no('Noch nicht.')},
 hints:['Gesamtkosten nach 60 Monaten: e(60).','Gefahrene Kilometer: 60 · 1 600.'],sol:'0,2875 €/km',
 expl:'e(60) = 18 000 + 160 · 60 = 27 600 €. Gefahren werden 60 · 1 600 = 96 000 km. 27 600 : 96 000 = 0,2875 €/km.',
 walk:()=>[{t:'Händisch',html:'<h3>Gesamtkosten durch Kilometer</h3>'+HANDBTNS,fig:handStep([['e(60) = 18 000 + 160 · 60 = 27 600','Kosten inklusive Kauf'],['60 · 1 600 = 96 000','gefahrene km'],['27 600 : 96 000 = 0,2875','€ pro km']])}]},
{id:'25b1',label:'b1',type:'input',gk:'AN 3.3*',
 q:'Der Energieverbrauch eines bestimmten Elektroautos kann in Abhängigkeit von der Geschwindigkeit modellhaft durch die Funktion f: [8; 130] → ℝ<sup>+</sup> beschrieben werden.<div class="formula">f(v) = 0,01 · v² + '+fr(545,'v')+' + 56</div>v … Geschwindigkeit in km/h<br>f(v) … Energieverbrauch bei der Geschwindigkeit v in Wattstunden pro km<br><br><b>1)</b> Berechnen Sie die Geschwindigkeit v<sub>1</sub>, bei der der Energieverbrauch minimal ist.',
 fields:[IN('<span class="b6">v<sub>1</sub> =</span>','km/h',110,'v1')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,30.09,0.06))return ok('Richtig: v₁ ≈ 30,09 km/h.');if(tol(v,83.17,0.1))return no('Das ist der minimale Verbrauch f(v₁). Gefragt ist die Geschwindigkeit.');return no('Noch nicht. Setzen Sie f′(v) = 0.')},
 hints:['Minimum: f′(v) = 0.','f′(v) = 0,02 · v – 545/v²'],sol:'v<sub>1</sub> ≈ 30,09 km/h',
 expl:'f′(v) = 0,02 · v – 545 · v<sup>–2</sup>. Aus f′(v) = 0 folgt 0,02 · v³ = 545, also v³ = 27 250 und v ≈ 30,09. Links davon fällt f, rechts steigt es: ein Minimum.',
 walk:()=>[
 {t:'Der Graph',html:'<h3>Wo ist der Verbrauch am kleinsten?</h3><p>Bei kleinem Tempo dominiert 545/v, bei großem 0,01 · v². Dazwischen liegt der Tiefpunkt. Dort ist die Steigung 0.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const f=v=>0.01*v*v+545/v+56,pl=P({W:640,H:300,x0:0,x1:132,y0:60,y1:260,l:56,r:16,t:16,b:30});const go=()=>anim(1600,k=>{let s=pl.axes([20,40,60,80,100,120],[100,150,200,250],'v in km/h','Wh/km')+'<path d="'+pl.path(f,8,8+122*k,240)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';
   if(k>0.8)s+='<line x1="'+pl.sx(15)+'" y1="'+pl.sy(f(30.09))+'" x2="'+pl.sx(45)+'" y2="'+pl.sy(f(30.09))+'" stroke="'+AM+'" stroke-width="2.4"/><circle cx="'+pl.sx(30.09)+'" cy="'+pl.sy(f(30.09))+'" r="7" fill="'+AM+'"/>'+T(pl.sx(30.09)+10,pl.sy(f(30.09))+24,'v₁ ≈ 30,09',AM,{w:700});el.innerHTML=SV('Graph des Energieverbrauchs mit Tiefpunkt',s)});go();return go}},
 {t:'Händisch',html:'<h3>Ableitung null setzen</h3>'+HANDBTNS,fig:handStep([['f(v) = 0,01 · v² + 545 · v⁻¹ + 56','Bruch als Potenz schreiben'],['f′(v) = 0,02 · v – 545 · v⁻²',''],['0,02 · v = 545 / v²','f′(v) = 0'],['v³ = 27 250','· v², : 0,02'],['v₁ = ∛27 250 ≈ 30,09','km/h']])},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['f(v) := 0.01 v^2 + 545 / v + 56','f(v) := 0.01v² + 545/v + 56'],['NLöse(f\'(v) = 0, v)','{v = 30.09}']],['f definieren.','Nullstelle der Ableitung numerisch: v₁ ≈ 30,09 km/h.'])}]}
]});

/* ================= 26 Wasserflöhe ================= */
const A26=t=>50*Math.pow(2,t/3),v26=t=>-1.12*t**3+45*t*t-490*t+1450,N26=t=>2500-0.28*t**4+15*t**3-245*t*t+1450*t;
T2.push({nr:26,teil:2,title:'Wasserflöhe',intro:'Wasserflöhe werden in Gartenteichen für die natürliche Reinigung eingesetzt.',items:[
{id:'26a1',label:'a1',type:'input',gk:'FA 5.1*',
 q:'Familie Hausmann züchtet in einem Aquarium Wasserflöhe.<br>Modellhaft wird angenommen, dass sich die Wasserflöhe im Aquarium exponentiell vermehren.<br>Die Anzahl der Wasserflöhe hat sich 3 Tage nach Beginn der Zucht verdoppelt und es befinden sich nun 100 Wasserflöhe im Aquarium.<br>Die zeitliche Entwicklung der Anzahl der Wasserflöhe im Aquarium in den ersten 20 Tagen nach Beginn der Zucht kann durch die Exponentialfunktion A beschrieben werden.<br>t … Zeit in Tagen mit t = 0 für den Beginn der Zucht<br>A(t) … Anzahl der Wasserflöhe im Aquarium zum Zeitpunkt t<br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von A auf.',
 fields:[IN('<span class="b6">A(t) =</span>','',240,'Term für A(t)',{text:1,ph:'z. B. 30·1,4^t'})],
 grade:a=>{const f=expr((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. Hoch schreiben Sie mit ^, zum Beispiel 7^(t/9).');const P3=[{t:0},{t:3},{t:7.5},{t:12}];const near=(g)=>P3.every(p=>Math.abs(f(p)-g(p.t))<=0.002*Math.max(1,g(p.t)));
   if(near(A26))return ok('Richtig: A(t) = 50 · 2<sup>t/3</sup> ≈ 50 · 1,26<sup>t</sup>.');if(near(t=>100*Math.pow(2,t/3)))return no('100 Wasserflöhe gibt es erst nach 3 Tagen. Am Anfang waren es halb so viele.');if(near(t=>50*Math.pow(2,3*t)))return no('Verdoppeln in 3 Tagen heißt Exponent t/3, nicht 3t.');return no('Noch nicht. Wie viele waren es bei t = 0?')},
 hints:['Am Anfang waren es 100 : 2 = 50 Wasserflöhe.','Verdoppelung alle 3 Tage: 2<sup>t/3</sup>.'],sol:'A(t) = 50 · 2<sup>t/3</sup> = 50 · 1,2599…<sup>t</sup> &nbsp; oder &nbsp; A(t) = 50 · e<sup>0,231… · t</sup>',
 expl:'Nach 3 Tagen sind es 100, also doppelt so viele wie am Anfang: A(0) = 50. Alle 3 Tage verdoppelt sich die Anzahl, daher 2<sup>t/3</sup>. Als Tagesfaktor: 2<sup>1/3</sup> ≈ 1,2599.',
 walk:()=>[
 {t:'Verdoppeln',html:'<h3>Alle 3 Tage mal 2</h3><p>Rückwärts gedacht: Vor 3 Tagen war es die Hälfte von 100, also 50. Die Punkte liegen auf einer Exponentialkurve.</p><div class="eq" style="font-size:16px">A(t) = 50 · 2<sup>t/3</sup></div><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:0,x1:15.5,y0:0,y1:1700,l:56,r:16,t:16,b:30});const go=()=>anim(2000,k=>{let s=pl.axes([3,6,9,12,15],[400,800,1200,1600],'t in Tagen','A(t)');const n=Math.floor(k*6);
   for(let i=0;i<=Math.min(5,n);i++){const t=3*i;s+='<circle cx="'+pl.sx(t)+'" cy="'+pl.sy(A26(t))+'" r="6" fill="'+AM+'"/>'+T(pl.sx(t)+8,pl.sy(A26(t))-8,fmt(A26(t)),AM,{fs:12});if(i)s+=T(pl.sx(t-1.5),pl.sy(A26(t))+22,'·2',NE,{a:'middle',fs:12})}
   if(k>0.9)s+='<path d="'+pl.path(A26,0,15)+'" fill="none" stroke="'+CY+'" stroke-width="2.6"/>';el.innerHTML=SV('Verdopplung alle 3 Tage',s)});go();return go}},
 {t:'Mit Tagesfaktor',html:'<h3>Andere Schreibweise</h3>'+HANDBTNS,fig:handStep([['A(t) = 50 · a<sup>t</sup>','Startwert 50'],['50 · a³ = 100','nach 3 Tagen'],['a³ = 2, &nbsp;a = 2<sup>1/3</sup> ≈ 1,2599',''],['A(t) = 50 · 1,2599<sup>t</sup>','oder 50 · e<sup>0,231 · t</sup>']])}]},
{id:'26a2',label:'a2',type:'input',gk:'FA 5.2*',
 q:'<b>2)</b> Geben Sie denjenigen Zeitpunkt an, zu dem die Anzahl der Wasserflöhe im Aquarium 800 beträgt.',
 fields:[IN('<span class="b6">t =</span>','Tage',100,'t')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,12,0.05))return ok('Richtig: nach 12 Tagen.');if(tol(v,9,0.05))return no('Von 100 auf 800 sind es 9 Tage. Gezählt wird aber ab Beginn der Zucht.');return no('Noch nicht.')},
 hints:['800 : 50 = 16 = 2<sup>4</sup>.'],sol:'t = 12 Tage',expl:'800 = 50 · 2<sup>t/3</sup> ergibt 2<sup>t/3</sup> = 16 = 2<sup>4</sup>, also t/3 = 4 und t = 12. Viermal verdoppeln, jeweils 3 Tage.',
 walk:()=>[{t:'Händisch',html:'<h3>Wie oft verdoppeln?</h3>'+HANDBTNS,fig:handStep([['50 · 2<sup>t/3</sup> = 800',''],['2<sup>t/3</sup> = 16 = 2⁴',': 50'],['t/3 = 4',''],['t = 12','Tage']])}]},
{id:'26b1',label:'b1',type:'open',gk:'AN 4.3',rows:3,ph:'Ein ganzer Satz …',
 q:'In einem bestimmten Gartenteich befinden sich Wasserflöhe.<br>Die momentane Änderungsrate der Anzahl der Wasserflöhe im Gartenteich in den ersten 30 Tagen nach Beobachtungsbeginn kann durch die Funktion v beschrieben werden.<div class="formula">v(t) = –1,12 · t³ + 45 · t² – 490 · t + 1 450</div>t … Zeit in Tagen mit t = 0 für den Beobachtungsbeginn<br>v(t) … momentane Änderungsrate der Anzahl der Wasserflöhe im Gartenteich zum Zeitpunkt t in Wasserflöhen pro Tag<br><br><b>1)</b> Interpretieren Sie das Ergebnis der nachstehenden Berechnung im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheit.<div class="formula">'+fr(1,'t<sub>2</sub> – t<sub>1</sub>')+' · ∫<sub>t<sub>1</sub></sub><sup>t<sub>2</sub></sup> v(t) dt = 270</div>',
 rub:{min:8,need:3,crit:[{t:'durchschnittlich / im Mittel',any:[/durchschnitt|im\s*mittel|mittlere/i]},{t:'270 Wasserflöhe pro Tag (Einheit)',all:[/270/,/pro\s*tag|je\s*tag|\/\s*tag|täglich/i]},{t:'Zunahme im Zeitintervall [t₁; t₂]',any:[/zu(nahme|nehmen|genommen|kommen)|dazu|mehr|wächst|wachs|vermehr|steig/i]}],
  flags:[{re:/insgesamt\s*270|270\s*wasserflöhe\s*(mehr|dazu)(?!.*tag)/i,msg:'Insgesamt wären es 270 · (t₂ – t₁). Die 270 sind ein Durchschnitt pro Tag.'}]},
 hints:['Das Integral einer Rate ist die gesamte Änderung.','Durch die Länge des Zeitraums geteilt: pro Tag im Schnitt.'],sol:'Im Zeitintervall [t<sub>1</sub>; t<sub>2</sub>] kommen durchschnittlich 270 Wasserflöhe pro Tag dazu.',
 expl:'∫ v(t) dt ist die Zunahme der Anzahl von t<sub>1</sub> bis t<sub>2</sub>. Geteilt durch die Zahl der Tage ergibt das die mittlere Änderungsrate: Wasserflöhe pro Tag.',
 kontext:'Im Kontext heißt: „durchschnittlich“ (wegen des Teilens durch t<sub>2</sub> – t<sub>1</sub>), „Zunahme“ (weil die Rate integriert wird), Zeitraum [t<sub>1</sub>; t<sub>2</sub>] und die Einheit Wasserflöhe pro Tag.',
 walk:()=>[{t:'Was steht da?',html:'<h3>Integral durch Zeitspanne</h3><p>Das Integral der Rate ist die Zunahme im Zeitraum. Geteilt durch die Zahl der Tage wird daraus ein Durchschnitt pro Tag. Im Bild: Das Rechteck mit Höhe 270 hat dieselbe Fläche wie die Fläche unter v.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:0,x1:31,y0:-1000,y1:1600,l:56,r:16,t:16,b:30});const t1=12,t2=22;let I=0;for(let i=0;i<400;i++){const t=t1+(t2-t1)*(i+0.5)/400;I+=v26(t)*(t2-t1)/400}const h=I/(t2-t1);
   const go=()=>anim(2000,k=>{let s=pl.axes([5,10,15,20,25,30],[-500,0,500,1000,1500],'t in Tagen','pro Tag')+'<path d="'+pl.area(v26,t1,t2)+'" fill="rgba(92,225,230,.22)"/><path d="'+pl.path(v26,0,30)+'" fill="none" stroke="'+CY+'" stroke-width="2.6"/>';
    if(k>0.4)s+='<rect x="'+pl.sx(t1)+'" y="'+pl.sy(h)+'" width="'+(pl.sx(t2)-pl.sx(t1))+'" height="'+(pl.sy(0)-pl.sy(h))+'" fill="rgba(255,181,71,'+(0.25*Math.min(1,(k-0.4)*3))+')" stroke="'+AM+'" stroke-width="2"/>'+T(pl.sx(t2)+8,pl.sy(h)+4,'Durchschnitt '+fmt(Math.round(h)),AM,{fs:12});
    s+=T(pl.sx(t1),pl.sy(0)+18,'t₁',WH,{a:'middle'})+T(pl.sx(t2),pl.sy(0)+18,'t₂',WH,{a:'middle'});el.innerHTML=SV('Fläche unter v und Rechteck mit derselben Fläche',s)});go();return go}},
 {t:'Antwortsatz',html:'<h3>Im Kontext</h3><div class="key">Im Zeitintervall [t<sub>1</sub>; t<sub>2</sub>] kommen durchschnittlich 270 Wasserflöhe pro Tag dazu.</div><p>Ohne „durchschnittlich“ klingt es nach einem festen Wert jeden Tag. Ohne „pro Tag“ fehlt die Einheit.</p>',fig:el=>{el.innerHTML=SV('Antwortsatz','<g font-family="Schibsted Grotesk">'+T(320,110,'Mittelwert der Rate',NE,{a:'middle',fs:16})+T(320,150,'270 Wasserflöhe pro Tag',AM,{a:'middle',fs:24,w:700})+T(320,190,'im Zeitintervall [t₁; t₂]',NE,{a:'middle',fs:16})+'</g>')}}]},
{id:'26b2',label:'b2',type:'input',gk:'AN 4.3*',
 q:'Zum Zeitpunkt t = 0 sind 2 500 Wasserflöhe im Gartenteich vorhanden.<br><br><b>2)</b> Ermitteln Sie die maximale Anzahl der Wasserflöhe im Gartenteich.',
 fields:[IN('','Wasserflöhe',120,'maximale Anzahl')],
 grade:a=>{const v=num(String((a.v||[])[0]||'').replace(/\s/g,''));if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,10672,2))return ok('Richtig: rund 10 672 Wasserflöhe.');if(tol(v,8172,3))return no('Da fehlen die 2 500 vom Beginn.');if(tol(v,5326,3))return no('Das ist nur das erste lokale Maximum bei t ≈ 4,88. Später wird es höher.');if(tol(v,24.45,0.05))return no('Das ist der Zeitpunkt. Gefragt ist die Anzahl.');return no('Noch nicht.')},
 hints:['Anzahl N(t) = 2 500 + ∫<sub>0</sub><sup>t</sup> v(s) ds.','Kandidaten: Nullstellen von v mit Wechsel von + nach –, dazu die Ränder.'],sol:'rund 10 672 Wasserflöhe (bei t ≈ 24,45 Tagen)',
 expl:'N(t) = –0,28 · t⁴ + 15 · t³ – 245 · t² + 1 450 · t + 2 500. v hat die Nullstellen 4,88, 10,84 und 24,45. Bei 4,88 und 24,45 wechselt v von + nach –. N(4,88) ≈ 5 326, N(24,45) ≈ 10 672, am Rand N(0) = 2 500 und N(30) = 3 700. Das Maximum ist 10 672.',
 walk:()=>[
 {t:'Rate und Bestand',html:'<h3>Wann ist der Bestand am größten?</h3><p>Solange v positiv ist, wächst die Anzahl. Ein Maximum liegt dort, wo v von + nach – wechselt. Es gibt zwei solche Stellen, also vergleichen.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:0,x1:31,y0:0,y1:12000,l:60,r:16,t:16,b:30});const go=()=>anim(2200,k=>{let s=pl.axes([5,10,15,20,25,30],[3000,6000,9000,12000],'t in Tagen','N(t)')+'<path d="'+pl.path(N26,0,30*k)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';
   if(k>0.35)s+='<circle cx="'+pl.sx(4.88)+'" cy="'+pl.sy(N26(4.88))+'" r="6" fill="'+NE+'"/>'+T(pl.sx(4.88)+8,pl.sy(N26(4.88))-8,'5 326',NE,{fs:12});
   if(k>0.85)s+='<circle cx="'+pl.sx(24.45)+'" cy="'+pl.sy(N26(24.45))+'" r="7" fill="'+AM+'"/>'+T(pl.sx(24.45)-8,pl.sy(N26(24.45))-12,'≈ 10 672',AM,{a:'end',w:700});el.innerHTML=SV('Anzahl der Wasserflöhe mit zwei lokalen Maxima',s)});go();return go}},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['v(t) := -1.12 t^3 + 45 t^2 - 490 t + 1450',''],['N(t) := 2500 + Integral(v(s), s, 0, t)','N(t) := -0.28t⁴ + 15t³ - 245t² + 1450t + 2500'],['NLöse(v(t) = 0, t)','{t = 4.88, t = 10.85, t = 24.45}'],['N(4.88)','5325.9'],['N(24.45)','10671.9'],['N(30)','3700']],['Rate definieren.','Bestand: Startwert plus Integral der Rate.','Nullstellen von v: mögliche Extremstellen.','Erstes lokales Maximum.','Zweites lokales Maximum, das größere.','Rand zum Vergleich: Maximum rund 10 672.'])}]}
]});

/* ================= 27 Seegrundstück ================= */
const f27=x=>-0.0002*x**3+0.013*x*x+0.03*x+25;
function q27(){const pl=P({W:420,H:260,x0:-4,x1:56,y0:-6,y1:44,l:30,r:14,t:10,b:24});let s='<svg viewBox="0 0 420 260" style="max-width:420px;margin:10px auto" role="img" aria-label="Grundstück unter der Uferlinie f zwischen 0 und 50">';
 s+='<path d="'+pl.area(f27,0,50)+'" fill="rgba(31,42,68,.22)"/><path d="M'+pl.sx(-3)+' '+pl.sy(43)+' H'+pl.sx(55)+' V'+pl.sy(34)+' L'+pl.sx(50)+' '+pl.sy(34)+' '+pl.path(f27,50,0).replace(/^M/,'L')+' L'+pl.sx(-3)+' '+pl.sy(25)+' Z" fill="rgba(31,79,191,.12)"/>';
 s+='<path d="'+pl.path(f27,0,50)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(54)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(43)+'" stroke="'+INK+'"/><line x1="'+pl.sx(50)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(50)+'" y2="'+pl.sy(34)+'" stroke="'+INK+'" stroke-width="1.6"/>';
 s+='<text x="'+(pl.sx(0)-4)+'" y="'+(pl.sy(25)+4)+'" font-size="10" text-anchor="end" fill="'+INK+'">25</text><text x="'+(pl.sx(0)-4)+'" y="'+(pl.sy(0)+4)+'" font-size="10" text-anchor="end" fill="'+INK+'">0</text><text x="'+pl.sx(50)+'" y="'+(pl.sy(0)+14)+'" font-size="10" text-anchor="middle" fill="'+INK+'">50</text><text x="'+(pl.sx(50)+4)+'" y="'+pl.sy(17)+'" font-size="10" fill="'+INK+'">34 m</text><text x="'+pl.sx(25)+'" y="'+(pl.sy(0)+14)+'" font-size="10" text-anchor="middle" fill="'+INK+'">Zufahrtsstraße</text><text x="'+pl.sx(10)+'" y="'+pl.sy(37)+'" font-size="12" fill="'+INK+'">See</text><text x="'+pl.sx(40)+'" y="'+(pl.sy(f27(40))-6)+'" font-size="12" font-style="italic" fill="'+INK+'">f</text><text x="'+(pl.sx(0)+4)+'" y="'+(pl.sy(43)+8)+'" font-size="9" fill="'+INK+'">f(x) in m</text><text x="'+pl.sx(55)+'" y="'+(pl.sy(0)-4)+'" font-size="9" text-anchor="end" fill="'+INK+'">x in m</text>';return s+'</svg>'}
function q27b(){let s='<svg viewBox="0 0 420 110" style="max-width:420px;margin:10px auto" role="img" aria-label="Zaun aus Brettern der Breite b mit Abständen a">';const X=[20,48,76,104,132,160],w=16;
 X.forEach(x=>s+='<rect x="'+x+'" y="14" width="'+w+'" height="56" fill="rgba(31,42,68,.18)" stroke="'+INK+'"/>');s+='<rect x="330" y="14" width="'+w+'" height="56" fill="rgba(31,42,68,.18)" stroke="'+INK+'"/><rect x="358" y="14" width="'+w+'" height="56" fill="rgba(31,42,68,.18)" stroke="'+INK+'"/><text x="250" y="46" font-size="16" text-anchor="middle" fill="'+INK+'">…</text>';
 s+='<line x1="10" y1="30" x2="390" y2="30" stroke="'+INK+'" stroke-width=".8"/><line x1="10" y1="56" x2="390" y2="56" stroke="'+INK+'" stroke-width=".8"/>';[[28,'b'],[56,'b'],[42,'a'],[70,'a'],[338,'b'],[366,'b'],[352,'a']].forEach(q=>s+='<text x="'+q[0]+'" y="10" font-size="10" font-style="italic" text-anchor="middle" fill="'+INK+'">'+q[1]+'</text>');
 s+='<line x1="20" y1="88" x2="374" y2="88" stroke="'+INK+'"/><path d="M20 84 v8 M374 84 v8" stroke="'+INK+'"/><text x="197" y="104" font-size="11" text-anchor="middle" fill="'+INK+'">34 m</text>';return s+'</svg>'}
const S80=Math.sin(80*Math.PI/180),C80=Math.cos(80*Math.PI/180),TIP=[2*S80,2.5-2*C80];
function q27c(){const X=x=>40+x*80,Y=y=>200-y*68;let s='<svg viewBox="0 0 420 230" style="max-width:420px;margin:10px auto" role="img" aria-label="Zaun mit Plane, Sonnenstrahl und Schattenbereich, Seitenansicht">';
 s+='<line x1="20" y1="'+Y(0)+'" x2="400" y2="'+Y(0)+'" stroke="'+INK+'"/><rect x="'+(X(0)-5)+'" y="'+Y(2.5)+'" width="10" height="'+(Y(0)-Y(2.5))+'" fill="rgba(31,42,68,.25)" stroke="'+INK+'"/>';
 s+='<line x1="'+X(0)+'" y1="'+Y(2.5)+'" x2="'+X(TIP[0])+'" y2="'+Y(TIP[1])+'" stroke="'+INK+'" stroke-width="2.4"/><line x1="'+X(TIP[0]-1.2)+'" y1="'+Y(TIP[1]+1.27)+'" x2="'+X(4)+'" y2="'+Y(0)+'" stroke="'+INK+'" stroke-dasharray="5 4"/><path d="M'+X(0)+' '+Y(0)+' H'+X(4)+'" stroke="'+INK+'" stroke-width="4" opacity=".35"/>';
 s+='<text x="'+(X(0)+10)+'" y="'+Y(1.2)+'" font-size="10" fill="'+INK+'">Zaun</text><text x="'+(X(0)-10)+'" y="'+Y(1.25)+'" font-size="10" text-anchor="end" fill="'+INK+'">2,5 m</text><text x="'+X(1.1)+'" y="'+(Y(2.4)-10)+'" font-size="10" fill="'+INK+'">Plane, 2 m</text><text x="'+(X(0)+12)+'" y="'+(Y(2.5)+20)+'" font-size="10" fill="'+INK+'">80°</text><text x="'+X(2)+'" y="'+(Y(0)+16)+'" font-size="10" text-anchor="middle" fill="'+INK+'">Schattenbereich 4 m</text><text x="'+(X(4)-26)+'" y="'+(Y(0)-6)+'" font-size="11" font-style="italic" fill="'+INK+'">α</text><text x="'+X(1.2)+'" y="'+Y(3.2)+'" font-size="10" fill="'+INK+'">Sonnenstrahlen</text>';return s+'</svg>'}
T2.push({nr:27,teil:2,title:'Seegrundstück',intro:'An einem See liegt ein Grundstück. Dieses Grundstück ist in der nachstehenden Abbildung in der Ansicht von oben als grau markierte Fläche dargestellt.'+q27()+'Der Graph der Polynomfunktion f: [0; 50] → ℝ, x ↦ f(x) beschreibt modellhaft die Uferlinie des Grundstücks (x in m, f(x) in m).',items:[
{id:'27a1',label:'a1',type:'input',gk:'FA 1.5*',
 q:'Die Polynomfunktion f ist durch die Gleichung f(x) = –0,0002 · x³ + 0,013 · x² + c · x + d mit c, d ∈ ℝ<sup>+</sup> gegeben.<br><br><b>1)</b> Ermitteln Sie c und d.',
 fields:[IN('<span class="b6">c =</span>','',100,'c'),IN('<span class="b6">d =</span>','',100,'d')],
 grade:a=>{const v=(a.v||[]).map(num);if(v.some(isNaN))return no('Bitte c und d eintragen.');if(tol(v[0],0.03,1e-6)&&tol(v[1],25,1e-6))return ok('Richtig: c = 0,03 und d = 25.');if(tol(v[1],25,1e-6))return no('d = 25 stimmt. c folgt aus f(50) = 34.');return no('Noch nicht. Lesen Sie f(0) und f(50) aus der Abbildung ab.')},
 hints:['f(0) = 25 und f(50) = 34.'],sol:'c = 0,03, &nbsp;d = 25',expl:'f(0) = d = 25. f(50) = –25 + 32,5 + 50 · c + 25 = 32,5 + 50 · c = 34, also c = 0,03.',
 walk:()=>[{t:'Händisch',html:'<h3>Zwei Punkte, zwei Unbekannte</h3>'+HANDBTNS,fig:handStep([['f(0) = d = 25','Abbildung: Ufer beginnt bei 25 m'],['f(50) = –0,0002 · 125 000 + 0,013 · 2 500 + 50c + 25','Abbildung: 34 m'],['= –25 + 32,5 + 50c + 25 = 34',''],['50c = 1,5 &nbsp;⇒&nbsp; c = 0,03','']])}]},
{id:'27a2',label:'a2',type:'input',gk:'AN 4.3*',
 q:'Das Grundstück soll in zwei Grundstücke mit gleich großem Flächeninhalt geteilt werden. Die Teilungslinie verläuft parallel zur senkrechten Achse durch die Stelle x<sub>0</sub>.<br><br><b>2)</b> Ermitteln Sie x<sub>0</sub>.',
 fields:[IN('<span class="b6">x<sub>0</sub> =</span>','m',110,'x0')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,27.44,0.06))return ok('Richtig: x₀ ≈ 27,44 m.');if(tol(v,25,0.01))return no('Die Mitte von 0 bis 50 halbiert die Fläche nicht, weil das Ufer rechts höher liegt.');if(tol(v,1516.67,1))return no('Das ist der ganze Flächeninhalt. Gesucht ist die Stelle, an der die Hälfte erreicht ist.');return no('Noch nicht.')},
 hints:['Gesamtfläche: ∫<sub>0</sub><sup>50</sup> f(x) dx.','Gesucht: ∫<sub>0</sub><sup>x<sub>0</sub></sup> f(x) dx = halbe Gesamtfläche.'],sol:'x<sub>0</sub> ≈ 27,44 m',
 expl:'Die ganze Fläche ist ∫<sub>0</sub><sup>50</sup> f(x) dx ≈ 1 516,67 m². Die Hälfte sind 758,33 m². Aus ∫<sub>0</sub><sup>x<sub>0</sub></sup> f(x) dx = 758,33 folgt mit Technologie x<sub>0</sub> ≈ 27,44. Das liegt rechts von 25, weil das Grundstück nach rechts breiter wird.',
 walk:()=>[
 {t:'Halbieren',html:'<h3>Linie schieben, bis beide Teile gleich groß sind</h3><p>Ziehen Sie die Teilungslinie. Links steht die Fläche bis x<sub>0</sub>.</p><input type="range" id="x0r" min="10" max="45" step="0.05" value="25"><div class="readout" id="x0o"></div>',
  fig:(el,root)=>{const pl=P({W:640,H:300,x0:-2,x1:54,y0:0,y1:42,l:50,r:16,t:16,b:30});const F=x=>-0.00005*x**4+0.013/3*x**3+0.015*x*x+25*x;const draw=()=>{const x0=+root.querySelector('#x0r').value,L=F(x0),R=F(50)-L;
   let s=pl.axes([10,20,30,40,50],[10,20,30,40],'x in m','f(x) in m')+'<path d="'+pl.area(f27,0,x0)+'" fill="rgba(255,181,71,.3)"/><path d="'+pl.area(f27,x0,50)+'" fill="rgba(92,225,230,.18)"/><path d="'+pl.path(f27,0,50)+'" fill="none" stroke="'+CY+'" stroke-width="2.6"/><line x1="'+pl.sx(x0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(x0)+'" y2="'+pl.sy(f27(x0))+'" stroke="'+AM+'" stroke-width="3"/>';
   s+=T(pl.sx(x0/2),pl.sy(12),fmt(Math.round(L)),AM,{a:'middle',w:700})+T(pl.sx((x0+50)/2),pl.sy(12),fmt(Math.round(R)),CY,{a:'middle',w:700});el.innerHTML=SV('Grundstück mit verschiebbarer Teilungslinie',s);
   root.querySelector('#x0o').innerHTML='<span>x₀ = '+f2(x0)+'</span><span>links '+fmt(Math.round(L))+' m²</span><span>rechts '+fmt(Math.round(R))+' m²</span>'};root.querySelector('#x0r').oninput=draw;draw()}},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['f(x) := -0.0002 x^3 + 0.013 x^2 + 0.03 x + 25',''],['A := Integral(f(x), 0, 50)','A := 1516.67'],['NLöse(Integral(f(x), 0, z) = A / 2, z)','{z = 27.44}']],['f mit c = 0,03 und d = 25.','Ganze Fläche.','Obere Grenze z suchen, bei der die halbe Fläche erreicht ist: x₀ ≈ 27,44 m.'])}]},
{id:'27b1',label:'b1',type:'input',gk:'AG 2.1*',
 q:'An einer der Grundstücksgrenzen wird ein 34 m langer Zaun aus n Brettern errichtet. Die verwendeten Bretter sind jeweils b cm breit und werden in einem Abstand von jeweils a cm auf Querbalken befestigt. Der Zaun beginnt und endet mit einem Brett.<br>Ein Teil des Zaunes ist in der nachstehenden nicht maßstabgetreuen Abbildung dargestellt.'+q27b()+'<b>1)</b> Stellen Sie eine Gleichung auf, die den Zusammenhang zwischen a, b und n beschreibt.',
 fields:[IN('','',300,'Gleichung',{text:1,ph:'mit a, b und n'})],
 grade:a=>{const s=String((a.v||[])[0]||'');const p=s.split('=');if(p.length!==2)return no('Bitte eine Gleichung mit einem Gleichheitszeichen eingeben.');const L=expr(p[0],['a','b','n']),R=expr(p[1],['a','b','n']);if(!L||!R)return no('Die Gleichung kann ich nicht lesen.');
   const res=V=>L(V)-R(V),pts=[[12,8],[5,10],[20,14]];const on=pts.every(([A,Bb])=>Math.abs(res({a:A,b:Bb,n:(3400+A)/(A+Bb)}))<1e-6*3400),off=pts.some(([A,Bb])=>Math.abs(res({a:A,b:Bb,n:(3400+A)/(A+Bb)+1}))>1e-3);if(on&&off)return ok('Richtig: n · b + (n – 1) · a = 3 400.');
   const onM=pts.every(([A,Bb])=>Math.abs(res({a:A,b:Bb,n:(34+A)/(A+Bb)}))<1e-6*34);if(onM)return no('Die Bretter sind in cm angegeben. 34 m sind 3 400 cm.');const onN=pts.every(([A,Bb])=>Math.abs(res({a:A,b:Bb,n:3400/(A+Bb)}))<1e-6*3400);if(onN)return no('Bei n Brettern gibt es nur n – 1 Abstände.');return no('Noch nicht. Zählen Sie Bretter und Abstände.')},
 hints:['n Bretter, aber nur n – 1 Abstände dazwischen.','Alles in cm: 34 m = 3 400 cm.'],sol:'n · b + (n – 1) · a = 3 400',
 expl:'Die n Bretter sind zusammen n · b breit. Weil der Zaun mit einem Brett beginnt und endet, liegen dazwischen n – 1 Abstände. Zusammen ergeben sie 34 m = 3 400 cm.',
 walk:()=>[{t:'Zählen',html:'<h3>Bretter und Lücken</h3><p>Bei 4 Brettern gibt es 3 Lücken, bei n Brettern n – 1.</p><div class="eq" style="font-size:16px">n · b + (n – 1) · a = 3 400</div><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(2000,k=>{let s='';const n=Math.min(5,Math.floor(k*5.99)+1);for(let i=0;i<n;i++){const x=90+i*100;s+='<rect x="'+x+'" y="80" width="50" height="120" rx="3" fill="rgba(92,225,230,.25)" stroke="'+CY+'" stroke-width="2"/>'+T(x+25,225,'b',CY,{a:'middle'});if(i)s+='<line x1="'+(x-50)+'" y1="140" x2="'+x+'" y2="140" stroke="'+AM+'" stroke-width="3"/>'+T(x-25,130,'a',AM,{a:'middle'})}
   s+=T(320,270,n+' Bretter, '+(n-1)+' Abstände',WH,{a:'middle',fs:15});el.innerHTML=SV('Bretter und Abstände zählen',s)});go();return go}}]},
{id:'27b2',label:'b2',type:'input',gk:'AG 4.1*',
 q:'Als Sonnenschutz wird ausgehend von der Zaunoberkante in einer Höhe von 2,5 m eine Plane mit einer Seitenlänge von 2 m gespannt. Der Winkel zwischen Plane und Zaun beträgt 80°.<br>Der Einfallswinkel der Sonnenstrahlen zu einer bestimmten Tageszeit wird mit α bezeichnet. Zu dieser Tageszeit hat der Schattenbereich eine Länge von 4 m. (Siehe nachstehende nicht maßstabgetreue Abbildung in der Ansicht von der Seite.)'+q27c()+'<b>2)</b> Berechnen Sie α.',
 fields:[IN('<span class="b6">α =</span>','°',110,'alpha')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,46.67,0.06))return ok('Richtig: α ≈ 46,67°.');if(tol(v,32,1))return no('Die Plane hängt nicht waagrecht. Rechnen Sie die Höhe und den Abstand ihres Endes aus.');return no('Noch nicht.')},
 hints:['Das Ende der Plane liegt 2 · sin(80°) vom Zaun entfernt und 2 · cos(80°) tiefer als die Zaunoberkante.','Der Sonnenstrahl geht durch das Ende der Plane und trifft den Boden 4 m vom Zaun entfernt.'],sol:'α ≈ 46,67°',
 expl:'Das Planenende liegt 2 · sin(80°) ≈ 1,97 m vom Zaun entfernt in einer Höhe von 2,5 – 2 · cos(80°) ≈ 2,15 m. Bis zum Schattenende sind es waagrecht 4 – 1,97 ≈ 2,03 m. tan(α) = 2,15 : 2,03, also α ≈ 46,67°.',
 walk:()=>[
 {t:'Das Dreieck finden',html:'<h3>Wo ist das rechtwinkelige Dreieck?</h3><p>Der Strahl geht durch das Ende der Plane. Darunter entsteht ein rechtwinkeliges Dreieck mit dem Boden: Höhe des Planenendes und waagrechter Abstand zum Schattenende.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const X=x=>80+x*110,Y=y=>260-y*80;const go=()=>anim(2000,k=>{let s='<line x1="40" y1="'+Y(0)+'" x2="600" y2="'+Y(0)+'" stroke="'+TX+'"/><rect x="'+(X(0)-6)+'" y="'+Y(2.5)+'" width="12" height="'+(Y(0)-Y(2.5))+'" fill="#3B4252" stroke="'+NE+'"/>';
   s+='<line x1="'+X(0)+'" y1="'+Y(2.5)+'" x2="'+X(TIP[0])+'" y2="'+Y(TIP[1])+'" stroke="'+NE+'" stroke-width="3"/>'+T(X(0.6),Y(2.75),'2 m',NE)+T(X(0)+14,Y(2.5)+26,'80°',NE,{fs:12});
   if(k>0.3)s+='<line x1="'+X(TIP[0])+'" y1="'+Y(TIP[1])+'" x2="'+X(TIP[0])+'" y2="'+Y(0)+'" stroke="'+AM+'" stroke-width="2.4" stroke-dasharray="5 4"/>'+T(X(TIP[0])+8,Y(1.1),'2,5 – 2·cos 80° ≈ 2,15',AM,{fs:12});
   if(k>0.55)s+='<line x1="'+X(TIP[0])+'" y1="'+Y(0)+'" x2="'+X(4)+'" y2="'+Y(0)+'" stroke="'+AM+'" stroke-width="3"/>'+T(X((TIP[0]+4)/2),Y(0)+20,'4 – 2·sin 80° ≈ 2,03',AM,{a:'middle',fs:12});
   if(k>0.75)s+='<line x1="'+X(TIP[0])+'" y1="'+Y(TIP[1])+'" x2="'+X(4)+'" y2="'+Y(0)+'" stroke="'+CY+'" stroke-width="2.6"/>'+T(X(4)-40,Y(0)-10,'α',CY,{fs:16,w:700});el.innerHTML=SV('Seitenansicht mit dem rechtwinkeligen Dreieck unter dem Sonnenstrahl',s,300)});go();return go}},
 {t:'Händisch',html:'<h3>Mit dem Tangens</h3>'+HANDBTNS,fig:handStep([['waagrecht: 2 · sin(80°) ≈ 1,970','Abstand Planenende – Zaun'],['senkrecht: 2,5 – 2 · cos(80°) ≈ 2,153','Höhe des Planenendes'],['tan(α) = '+fr('2,5 – 2 · cos(80°)','4 – 2 · sin(80°)')+' ≈ 1,061',''],['α ≈ 46,67°','arctan']])}]}
]});

/* ================= 28 Spielwürfel ================= */
T2.push({nr:28,teil:2,title:'Spielwürfel',intro:'Bei den folgenden Spielen werden ein oder mehrere faire Würfel mit den Augenzahlen 1, 2, 3, 4, 5 und 6 geworfen.<br>Das Würfelergebnis entscheidet über den weiteren Spielverlauf.',items:[
{id:'28a1',label:'a1',type:'input',gk:'WS 2.3*',
 q:'Beim Spiel <i>Monopoly</i> werden zwei Würfel geworfen. Bei einem Pasch zeigen beide Würfel nach dem Werfen die gleiche Augenzahl.<br>Wird ein Pasch geworfen, dann wird ein weiteres Mal gewürfelt. Erzielt man 3 Pasch-Würfe in Folge, dann muss man seine Spielfigur auf das sogenannte Gefängnisfeld setzen.<br>Leo wirft die beiden Würfel.<br><br><b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass Leo 3 Pasch-Würfe in Folge erzielt.',
 fields:[IN('<span class="b6">P =</span>','',140,'Wahrscheinlichkeit',{ph:'z. B. 0,027'})],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,1/216,0.00006))return ok('Richtig: (1/6)³ ≈ 0,0046.');if(tol(v,1/46656,1e-6))return no('Ein Pasch hat die Wahrscheinlichkeit 1/6, nicht 1/36: Der erste Würfel darf beliebig fallen.');if(tol(v,0.5,0.01))return no('Das wäre 3 · 1/6. Bei „und dann“ wird multipliziert.');return no('Noch nicht.')},
 hints:['Pasch: Der zweite Würfel muss dieselbe Zahl zeigen wie der erste.','Drei unabhängige Würfe hintereinander: multiplizieren.'],sol:'P = (1/6)³ = 1/216 ≈ 0,0046',
 expl:'Von 36 gleich wahrscheinlichen Ausgängen sind 6 ein Pasch: 1/6. Dreimal hintereinander: (1/6)³ = 1/216 ≈ 0,46 %.',
 walk:()=>[{t:'Pasch zählen',html:'<h3>6 von 36</h3><p>Auf der Diagonale stehen die 6 Paschs. Dann dreimal hintereinander.</p>'+HANDBTNS,fig:handStep([['P(Pasch) = '+fr(6,36)+' = '+fr(1,6),''],['P(3 Pasch in Folge) = '+fr(1,6)+' · '+fr(1,6)+' · '+fr(1,6),'unabhängig'],['= '+fr(1,216)+' ≈ 0,0046','rund 0,46 %']])}]},
{id:'28b1',label:'b1',type:'input',gk:'WS 2.3*',
 q:'Beim Spiel <i>Die Legenden von Andor</i> wird je nach Spielfigur nach unterschiedlichen Regeln gewürfelt.<br>Für eine bestimmte Runde dieses Spieles gilt:<br>Patrick spielt die Figur Bogenschütze und darf mit einem Würfel bis zu 2-mal würfeln.<br>Ist die geworfene Augenzahl beim ersten Wurf 5 oder 6, dann ist die jeweilige Augenzahl Patricks Würfelergebnis in dieser Runde.<br>Ist die geworfene Augenzahl beim ersten Wurf unter 5, dann würfelt er genau ein weiteres Mal, und die zweite geworfene Augenzahl ist Patricks Würfelergebnis in dieser Runde.<br>Die Zufallsvariable X gibt Patricks Würfelergebnis in dieser Runde an.<br><br><b>1)</b> Berechnen Sie die Wahrscheinlichkeit P(X ≥ 5).',
 fields:[IN('<span class="b6">P(X ≥ 5) =</span>','',120,'Wahrscheinlichkeit')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,5/9,0.002))return ok('Richtig: 5/9 ≈ 0,556.');if(tol(v,1/3,0.002))return no('Das ist nur der erste Wurf. Mit 4/6 kommt ein zweiter Wurf dazu.');if(tol(v,2/9,0.002))return no('Das ist nur der Weg über den zweiten Wurf.');return no('Noch nicht.')},
 hints:['Zwei Wege: sofort 5 oder 6, oder zuerst unter 5 und dann 5 oder 6.'],sol:'P(X ≥ 5) = '+fr(5,9)+' ≈ 0,556',
 expl:'Erster Wurf 5 oder 6: 2/6 = 1/3. Erster Wurf unter 5 (4/6), dann 5 oder 6 (2/6): 4/6 · 2/6 = 2/9. Zusammen 1/3 + 2/9 = 5/9.',
 walk:()=>[{t:'Baumdiagramm',html:'<h3>Zwei Pfade führen zu X ≥ 5</h3><p>Pfadregel: entlang multiplizieren. Summenregel: Pfade addieren.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(2000,k=>{let s='<g font-family="Schibsted Grotesk">'+'<circle cx="70" cy="150" r="6" fill="'+NE+'"/>';
   s+='<line x1="70" y1="150" x2="250" y2="70" stroke="'+(k>0.2?AM:NE)+'" stroke-width="2.6"/>'+T(150,95,'2/6',AM,{a:'middle'})+T(262,74,'5 oder 6',AM);
   s+='<line x1="70" y1="150" x2="250" y2="220" stroke="'+NE+'" stroke-width="2"/>'+T(150,205,'4/6',NE,{a:'middle'})+T(262,224,'unter 5',NE);
   if(k>0.45)s+='<line x1="350" y1="220" x2="500" y2="170" stroke="'+AM+'" stroke-width="2.6"/>'+T(420,185,'2/6',AM,{a:'middle'})+T(510,174,'5 oder 6',AM)+'<line x1="350" y1="220" x2="500" y2="265" stroke="'+NE+'"/>'+T(510,270,'1 bis 4',NE);
   if(k>0.75)s+=T(320,40,'1/3 + 4/6 · 2/6 = 5/9',WH,{a:'middle',fs:17,w:700});el.innerHTML=SV('Baumdiagramm mit zwei Pfaden zu X größer gleich 5',s+'</g>')});go();return go}},
 {t:'Händisch',html:'<h3>Rechnen</h3>'+HANDBTNS,fig:handStep([['P(sofort 5 oder 6) = '+fr(2,6)+' = '+fr(1,3),''],['P(erst unter 5, dann 5 oder 6) = '+fr(4,6)+' · '+fr(2,6)+' = '+fr(2,9),''],['P(X ≥ 5) = '+fr(1,3)+' + '+fr(2,9)+' = '+fr(5,9)+' ≈ 0,556','']])}]},
{id:'28b2',label:'b2',type:'input',gk:'WS 3.1*',
 q:'<b>2)</b> Berechnen Sie den Erwartungswert E(X).',
 fields:[IN('<span class="b6">E(X) =</span>','',110,'Erwartungswert')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(tol(v,25/6,0.006))return ok('Richtig: E(X) = 25/6 ≈ 4,17.');if(tol(v,3.5,0.01))return no('3,5 gilt für einen einzelnen Wurf. Hier sind 5 und 6 wahrscheinlicher.');return no('Noch nicht. Stellen Sie zuerst die Verteilung von X auf.')},
 hints:['P(X = 1) = … = P(X = 4) = 4/6 · 1/6 = 1/9.','P(X = 5) = P(X = 6) = 1/6 + 4/6 · 1/6 = 5/18.'],sol:'E(X) = '+fr(25,6)+' ≈ 4,17',
 expl:'Die Werte 1 bis 4 kommen nur über den zweiten Wurf: je 1/9. 5 und 6 je 5/18. E(X) = (1 + 2 + 3 + 4) · 1/9 + (5 + 6) · 5/18 = 10/9 + 55/18 = 75/18 = 25/6 ≈ 4,17.',
 walk:()=>[{t:'Verteilung',html:'<h3>Erst die Tabelle, dann der Erwartungswert</h3><p>Die Summe der Wahrscheinlichkeiten ist 4 · 1/9 + 2 · 5/18 = 1.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const p=[1/9,1/9,1/9,1/9,5/18,5/18];const go=()=>anim(1600,k=>{let s='<line x1="60" y1="250" x2="600" y2="250" stroke="'+TX+'"/>';p.forEach((q,i)=>{const x=110+i*85,h=q*560*Math.min(1,k*1.4);s+='<rect x="'+(x-25)+'" y="'+(250-h)+'" width="50" height="'+h+'" rx="4" fill="'+(i>3?AM:CY)+'" opacity=".8"/>'+T(x,272,i+1,WH,{a:'middle'})+T(x,240-h,i>3?'5/18':'1/9',i>3?AM:CY,{a:'middle',fs:12})});
   if(k>0.8)s+='<line x1="'+(110+(25/6-1)*85)+'" y1="40" x2="'+(110+(25/6-1)*85)+'" y2="250" stroke="'+WH+'" stroke-dasharray="5 4"/>'+T(110+(25/6-1)*85-8,36,'E(X) ≈ 4,17',WH,{a:'end'});el.innerHTML=SV('Verteilung von X mit Erwartungswert',s)});go();return go}},
 {t:'Händisch',html:'<h3>Summe der Produkte</h3>'+HANDBTNS,fig:handStep([['E(X) = 1 · '+fr(1,9)+' + 2 · '+fr(1,9)+' + 3 · '+fr(1,9)+' + 4 · '+fr(1,9)+' + 5 · '+fr(5,18)+' + 6 · '+fr(5,18),''],['= '+fr(10,9)+' + '+fr(55,18)+' = '+fr(75,18),''],['= '+fr(25,6)+' ≈ 4,17','']])}]},
{id:'28c1',label:'c1',type:'input',gk:'WS 2.2*',pm:'[0 / ½ / 1 P.]',
 q:'Bei einer Variante des Spieles <i>Kniffel</i> wird mit 5 verschiedenfärbigen Würfeln gewürfelt. Dabei werden die auftretenden Augenzahlen zu unterschiedlichen Kategorien zusammengefasst.<br>Werden alle 5 Würfel auf einmal geworfen, können insgesamt 7 776 mögliche Ausgänge auftreten.<br>Paul wirft alle 5 Würfel auf einmal. Für zwei ausgewählte Kategorien sind in der nachstehenden Tabelle jeweils die Anzahl der dafür günstigen Ausgänge sowie die gerundete Wahrscheinlichkeit des Eintretens angeführt.<table class="tbl" style="margin:10px 0"><tr><th>Kategorie</th><th>Beschreibung</th><th>Anzahl der günstigen Ausgänge</th><th>Wahrscheinlichkeit</th></tr><tr><td>Kniffel</td><td>5 gleiche Augenzahlen</td><td>6</td><td>a</td></tr><tr><td>Full House</td><td>3 gleiche Augenzahlen und 2 gleiche andere Augenzahlen</td><td>b</td><td>3,8580 %</td></tr></table><b>1)</b> Ermitteln Sie die Wahrscheinlichkeit a und die Anzahl der günstigen Ausgänge b.',
 fields:[IN('<span class="b6">a =</span>','%',120,'a in Prozent'),IN('<span class="b6">b =</span>','',100,'b')],
 grade:a=>{const A=num((a.v||[])[0]),Bv=num((a.v||[])[1]);const okA=tol(A,0.0772,0.0006),okB=tol(Bv,300,0.5);if(okA&&okB)return ok('Richtig: a ≈ 0,0772 % und b = 300.');if(okB)return half('b = 300 stimmt. a in Prozent: 6/7 776 ≈ 0,000772, das sind 0,0772 %.'+(tol(A,0.000772,0.00001)?' Sie haben die Dezimalzahl eingetragen, gefragt ist Prozent.':''));if(okA)return half('a stimmt. b: 3,858 % von 7 776.');return no('Noch nicht.')},
 hints:['a = günstige durch mögliche Ausgänge, in Prozent.','b = 0,03858 · 7 776.'],sol:'a ≈ 0,0772 %, &nbsp;b = 300',
 expl:'a = 6 / 7 776 ≈ 0,000772 = 0,0772 %. b = 0,038580 · 7 776 = 299,99… ≈ 300, die Anzahl der Ausgänge ist ganzzahlig.',
 walk:()=>[{t:'Händisch',html:'<h3>Laplace in beide Richtungen</h3>'+HANDBTNS,fig:handStep([['a = '+fr(6,'7 776')+' ≈ 0,000772','günstig durch möglich'],['a ≈ 0,0772 %','mal 100 %'],['b = 0,03858 · 7 776 = 299,99…','Anteil mal möglich'],['b = 300','Anzahl ist ganzzahlig']])}]}
]});

window.T2_2025_09=T2;
window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2025-09']={id:'2025-09',date:'17.09.2025',kind:'Nebentermin',tasks:[].concat(window.T1_2025_09.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 17.09.2025 (OpenMath). Aufbau wie s3.js. */
(function(){
const {cv}=PK,vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)',GRID='rgba(31,42,68,.13)';
const Bn=(n,k,p)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return c*p**k*(1-p)**(n-k)};
const ray=(V,y,from,open,c,dl)=>{V.line(from,y,4.6,y,{c,w:4,dl});V.add('<circle cx="'+V.sx(from)+'" cy="'+V.sy(y)+'" r="5" fill="'+(open?'#fff':c)+'" stroke="'+c+'" stroke-width="2" class="an-pop" style="animation-delay:'+(dl||0)+'s"/>')};

const E={
/* 1 */
A1:{viz:h=>B(h,{W:460,H:250,x0:-3,x1:5,y0:0,y1:5,l:96,r:12,t:6,b:6,label:'Definitionsmengen auf Zahlengeraden',init:V=>{[4,3,2,1].forEach((y,i)=>{V.line(-2.8,y,4.8,y,{an:'',w:1.2,c:GR});[-2,-1,0,1,2,3,4].forEach(x=>{V.line(x,y-0.08,x,y+0.08,{an:'',w:1,c:GR});V.text(x,y,String(x).replace('-','–'),{a:'middle',dy:15,fs:9,c:GR,an:''})});V.text(-3,y,['√x – 1','√(x – 1)','x/(x – 1)','x/(–x – 1)'][i],{a:'end',dx:-6,dy:4,fs:12,an:''})})}}),steps:[
 {t:'√x – 1',x:'Unter der Wurzel steht nur x. Das „– 1“ steht außerhalb und stört nicht.',m:'x ≥ 0 &nbsp;→ D [0; ∞)',a:V=>ray(V,4,0,false,PEN)},
 {t:'√(x – 1)',x:'Jetzt steht x – 1 unter der Wurzel.',m:'x – 1 ≥ 0 ⇒ x ≥ 1 &nbsp;→ F [1; ∞)',a:V=>ray(V,3,1,false,PEN)},
 {t:'x/(x – 1)',x:'Der Nenner wird bei x = 1 null.',m:'→ E ℝ\\{1}',a:V=>{V.line(-2.8,2,4.6,2,{c:PEN,w:4});V.add('<circle cx="'+V.sx(1)+'" cy="'+V.sy(2)+'" r="6" fill="#fff" stroke="'+HI+'" stroke-width="2.4" class="an-pop" style="animation-delay:.5s"/>')}},
 {t:'x/(–x – 1)',x:'–x – 1 = 0 bei x = –1.',m:'→ A ℝ\\{–1}',a:V=>{V.line(-2.8,1,4.6,1,{c:PEN,w:4});V.add('<circle cx="'+V.sx(-1)+'" cy="'+V.sy(1)+'" r="6" fill="#fff" stroke="'+HI+'" stroke-width="2.4" class="an-pop" style="animation-delay:.5s"/>')}}]},

/* 2 */
A2:{viz:h=>B(h,{W:440,H:250,x0:-0.6,x1:3.2,y0:0,y1:118,l:10,r:10,t:8,b:24,label:'Zweimal um 20 Prozent reduziert',init:V=>{V.line(-0.5,0,3.1,0,{an:'',w:1.2});V.bar(0,0.6,100,{an:'',op:.5});V.text(0,100,'a = 100',{a:'middle',dy:-6,fs:12,an:''})}}),steps:[
 {t:'Mit einem Beispiel',x:'a = 100 €, p = 20. Um 20 % weniger heißt mal 0,8.',a:V=>{V.bar(1,0.6,80,{});V.text(1,80,'· 0,8 → 80',{a:'middle',dy:-6,fs:12,dl:.4})}},
 {t:'Die zweite Reduktion',x:'Sie gilt für den schon reduzierten Preis, nicht für 100 €.',m:'100 · 0,8 · 0,8 = 64',a:V=>{V.bar(2,0.6,64,{c:HI,op:.85});V.text(2,64,'· 0,8 → 64',{a:'middle',dy:-6,fs:12,c:HI,w:600,dl:.4})}},
 {t:'Allgemein',m:'b = a · (1 – '+fr('p',100)+')<sup>2</sup>',a:V=>{V.line(1.5,60,2.6,60,{c:GR,d:'4 4'});V.text(2.6,60,'60 wäre falsch',{fs:11,c:GR,dy:4,dx:4})}},
 {t:'Die Fallen',x:'a – 2 · a · p/100 zieht zweimal 20 € ab: 60 €. Bei (1 – p)<sup>2</sup> fehlt das Teilen durch 100.'}]},

/* 3 */
A3:{viz:h=>B(h,{W:380,H:260,x0:-3,x1:3,y0:-2,y1:6,l:14,r:10,t:10,b:12,label:'Parabel über der x-Achse',init:V=>{V.axes([-2,-1,1,2],[2,4],'x','',{grid:false})}}),steps:[
 {t:'Ein Quadrat ist nie negativ',x:'Steht nach dem Umformen x<sup>2</sup> = (negative Zahl), gibt es keine Lösung.'},
 {t:'a · x<sup>2</sup> + b = 0',m:'x<sup>2</sup> = –'+fr('b','a')+' &lt; 0 &nbsp;✗',x:'Im Bild: a · x<sup>2</sup> + b liegt ganz über der x-Achse.',a:V=>{V.path(x=>0.6*x*x+1,-2.6,2.6,{c:HI});V.text(1.8,0.6*3.24+1,'a·x² + b',{c:HI,dx:8,fs:12})}},
 {t:'x<sup>2</sup> + a = –b',m:'x<sup>2</sup> = –a – b &lt; 0 &nbsp;✗'},
 {t:'Die anderen haben Lösungen',x:'(x + a)<sup>2</sup> = b und a · x<sup>2</sup> = b: rechts steht etwas Positives. x<sup>2</sup> + a · x – b = 0: Diskriminante a<sup>2</sup> + 4b &gt; 0.'}]},

/* 4 */
A4:{steps:[
 {t:'A und G ablesen',x:'D liegt im Ursprung. C liegt auf der y-Achse, E über A auf der x-Achse.',m:'A = (3 | 0 | 0), &nbsp;G = (0 | 4 | 6)'},
 {t:'Spitze minus Schaft',m:vec('AG')+' = G – A = '+cv('0 – 3','4 – 0','6 – 0')},
 {t:'Ergebnis',m:vec('AG')+' = '+cv('–3',4,6)}]},

/* 5 */
A5:{viz:h=>B(h,{W:360,H:290,x0:0,x1:14,y0:0,y1:11,l:8,r:8,t:8,b:8,label:'Vektor a und Punkt P',init:V=>{for(let i=0;i<=14;i++)V.line(i,0,i,11,{an:'',w:1,c:GRID});for(let j=0;j<=11;j++)V.line(0,j,14,j,{an:'',w:1,c:GRID});V.arrow(6,6,9,8,{c:INK,an:''});V.text(7.3,7.4,'a',{it:1,dx:-12,an:''});V.pt(5,4,{lab:'P',an:''})}}),steps:[
 {t:'a in Kästchen',m:vec('a')+' = '+cv(3,2),a:V=>{V.line(6,6,9,6,{c:HI,d:'4 4'});V.line(9,6,9,8,{c:HI,d:'4 4',dl:.3});V.text(7.5,6,'3',{c:HI,dy:14,a:'middle',dl:.4});V.text(9,7,'2',{c:HI,dx:6,dl:.5})}},
 {t:'Tauschen und ein Vorzeichen ändern',x:'Aus (x | y) wird (–y | x). Der neue Pfeil ist um 90° gedreht und gleich lang.',m:cv(3,2)+' → '+cv('–2',3),a:V=>{V.arrow(5,4,3,7,{c:PEN,w:3});V.text(4,5.5,'b',{it:1,c:PEN,dx:-14})}},
 {t:'Probe',m:cv(3,2)+' · '+cv('–2',3)+' = –6 + 6 = 0',x:'Auch (2 | –3) ist richtig, der Pfeil zeigt dann in die andere Richtung.',a:V=>{V.arrow(5,4,7,1,{c:GR,d:'5 4'})}}]},

/* 6 */
A6:{viz:h=>B(h,{W:380,H:280,x0:-0.6,x1:6,y0:-0.6,y1:4.4,l:10,r:10,t:10,b:10,label:'Weg des Objekts und Winkel beta',init:V=>{V.arrow(0,0,0,4.2,{c:GR,an:''});V.text(0,4.2,'N',{dx:6,fs:11,an:''});V.line(0,0,2,0,{an:'',w:2});V.line(2,0,2,3,{an:'',w:2});V.line(2,3,5,3,{an:'',w:2});V.text(1,0,'a',{it:1,dy:16,a:'middle',an:''});V.text(2,1.5,'b',{it:1,dx:6,an:''});V.text(3.5,3,'c',{it:1,dy:-6,a:'middle',an:''});V.pt(0,0,{lab:'Start',dx:-8,dy:16,a:'end',fs:11,an:''});V.pt(5,3,{lab:'Ende',fs:11,an:''})}}),steps:[
 {t:'Direkte Verbindung',x:'Insgesamt geht es a + c nach Osten und b nach Norden.',a:V=>{V.line(0,0,5,3,{c:PEN,w:2.6});V.line(0,3,5,3,{c:HI,d:'5 4',dl:.4});V.line(0,0,0,3,{c:HI,w:3,dl:.6});V.text(2.5,3,'a + c',{c:HI,dy:-18,a:'middle',fs:12,dl:.6});V.text(0,1.5,'b',{c:HI,dx:-14,it:1,dl:.7})}},
 {t:'β liegt an der Nordrichtung',x:'Im Dreieck mit den Ecken Start, (0 | b) und Ende: Gegenkathete von β ist a + c, Ankathete b.',m:'tan(β) = '+fr('a + c','b'),a:V=>{V.arc(0,0,0.7,90-Math.atan(5/3)*180/Math.PI,90,{c:HI,w:2.4});V.text(0.25,0.9,'β',{c:HI,it:1,fs:14,w:700})}},
 {t:'Ergebnis',m:'β = arctan('+fr('a + c','b')+')'}]},

/* 7 */
A7:{viz:h=>B(h,{W:400,H:260,x0:0,x1:23,y0:0,y1:55,l:32,r:10,t:10,b:22,label:'Temperaturverlauf mit waagrechter Linie',init:V=>{V.axes([10,20],[10,20,30,40,50],'t in s','°C');V.path(t=>10+2.15*t-0.0325*t*t,0,20,{an:''})}}),steps:[
 {t:'Umgekehrt lesen',x:'Jetzt ist die Temperatur der Ausgangswert. Zu jeder Temperatur muss genau ein Zeitpunkt gehören.'},
 {t:'Probieren',x:'Ziehen Sie die Temperatur. Die waagrechte Linie trifft den Graphen immer genau einmal.',ctl:{label:'Temperatur',min:10,max:40,step:1,val:25,fmt:v=>v+' °C',on:(V,T)=>{const t=(2.15-Math.sqrt(2.15*2.15-4*0.0325*(T-10)))/(2*0.0325);V.line(0,T,23,T,{c:HI,w:2,an:''});V.pt(t,T,{c:HI,an:''});V.line(t,T,t,0,{c:HI,d:'4 4',an:''});V.text(t,0,String(Math.round(t*10)/10).replace('.',',')+' s',{c:HI,dy:-6,dx:4,fs:11,an:''})}}},
 {t:'Begründung',x:'Der Graph steigt im ganzen Intervall streng monoton. Keine Temperatur kommt zweimal vor, also gehört zu jeder Temperatur genau ein Zeitpunkt.'}]},

/* 8 */
A8:{viz:h=>B(h,{W:380,H:200,x0:0,x1:12,y0:0,y1:6,l:10,r:10,t:10,b:10,label:'Rechteck mit den Seiten a und a + 5'}),steps:[
 {t:'Seiten',a:V=>{V.poly([[2,1],[10,1],[10,4.5],[2,4.5]],{c:PEN,w:2.4});V.text(6,1,'a + 5',{a:'middle',dy:16,c:PEN,dl:.3});V.text(10,2.75,'a',{dx:8,it:1,c:PEN,dl:.4})}},
 {t:'Umfang',x:'Jede Seite kommt zweimal vor.',m:'u(a) = 2 · a + 2 · (a + 5)',a:V=>{V.line(2,4.5,10,4.5,{c:HI,w:4});V.line(2,1,2,4.5,{c:HI,w:4,dl:.3})}},
 {t:'Vereinfachen',m:'u(a) = 4 · a + 10'}]},

/* 9 */
A9:{viz:h=>B(h,{W:380,H:260,x0:-0.5,x1:4.2,y0:-0.5,y1:9,l:18,r:10,t:10,b:18,label:'Gerade durch den Ursprung',init:V=>{V.axes([1,2,3,4],[2,4,6,8],'x','f(x)')}}),steps:[
 {t:'Direkt proportional',x:'Der Graph ist eine Gerade durch den Ursprung: f(x) = k · x.',a:V=>{V.path(x=>2.5*x,0,3.6,{c:PEN})}},
 {t:'k bestimmen',m:'f(2) = 2k = 5 &nbsp;⇒&nbsp; k = 2,5',a:V=>{V.pt(2,5,{c:PEN,lab:'(2 | 5)',a:'end',dx:-8})}},
 {t:'c berechnen',m:'c = f(3) = 3 · 2,5 = 7,5',a:V=>{V.pt(3,7.5,{c:HI,lab:'(3 | 7,5)',a:'end',dx:-8})}}]},

/* 10 */
A10:{viz:h=>B(h,{W:340,H:300,x0:0,x1:3.3,y0:0,y1:62,l:30,r:10,t:10,b:20,label:'Graph der Höhe h',init:V=>{V.axes([1,2,3],[10,20,30,40,50,60],'t in s','h in m')}}),steps:[
 {t:'h₀ bestimmen',x:'Bei t = 1 ist die Höhe 40 m.',m:'–5 · 1² + h₀ = 40 &nbsp;⇒&nbsp; h₀ = 45',a:V=>{V.pt(1,40,{c:PEN,lab:'(1 | 40)'})}},
 {t:'Wertetabelle',m:'h(0) = 45, h(2) = 25, h(3) = 0',a:V=>{[[0,45],[2,25],[3,0]].forEach((q,i)=>V.pt(q[0],q[1],{c:PEN,dl:i*.3}))}},
 {t:'Graph',x:'Nach unten gekrümmt, Scheitel bei t = 0.',a:V=>{V.path(t=>-5*t*t+45,0,3,{c:HI,w:3})}}]},

/* 11 */
A11:{steps:[
 {t:'a aus f(1)',m:'f(1) = a · 1<sup>z</sup> = a = 8'},
 {t:'Was macht f(2x)?',m:'f(2x) = a · (2x)<sup>z</sup> = 2<sup>z</sup> · a · x<sup>z</sup> = 2<sup>z</sup> · f(x)'},
 {t:'z bestimmen',m:'2<sup>z</sup> = '+fr(1,4)+' = 2<sup>–2</sup> &nbsp;⇒&nbsp; z = –2'},
 {t:'Probe',x:'f(x) = 8/x<sup>2</sup>: f(2x) = 8/(4x<sup>2</sup>) = f(x)/4.'}]},

/* 12 */
A12:{viz:h=>B(h,{W:400,H:240,x0:-2.4,x1:2.4,y0:-2,y1:3,l:10,r:10,t:10,b:10,label:'Beispielgraphen',init:V=>{V.axes([],[],'x','',{grid:false,lab:false})}}),steps:[
 {t:'Höchstens',x:'Grad n: höchstens n Nullstellen, n – 1 Extremstellen, n – 2 Wendestellen.'},
 {t:'Mindestens',x:'Ungerader Grad: Die Enden zeigen in verschiedene Richtungen, also mindestens 1 Nullstelle. Gerader Grad: Beide Enden zeigen gleich, also mindestens 1 Extremstelle.',a:V=>{V.path(x=>0.3*x**4-0.6*x*x+1.2,-2.1,2.1,{c:PEN});V.text(1.5,2.4,'Grad 4 ohne Nullstelle',{fs:11,c:PEN,a:'middle'})}},
 {t:'Grad 3',x:'0 oder 2 Extremstellen, nie genau 1. Und immer genau 1 Wendestelle.',a:V=>{V.path(x=>0.3*x**3+0.3*x-0.5,-2.2,2.2,{c:HI});V.text(-1.3,-1.9,'Grad 3 ohne Extremstelle',{fs:11,c:HI,a:'middle'})}},
 {t:'Ergebnis',x:'Grad 5: mindestens 1 Nullstelle, höchstens 3 Wendestellen ✓. Grad 4: mindestens 1 Extremstelle, höchstens 2 Wendestellen ✓.'}]},

/* 13 */
A13:{viz:h=>B(h,{W:360,H:230,x0:0,x1:4,y0:0,y1:10.5,l:10,r:10,t:10,b:22,label:'Wasserstand um 7 Uhr und um 13 Uhr',init:V=>{V.line(0.2,0,3.8,0,{an:'',w:1.2});V.text(1.2,0,'7 Uhr',{a:'middle',dy:15,fs:11,an:''});V.text(2.8,0,'13 Uhr',{a:'middle',dy:15,fs:11,an:''})}}),steps:[
 {t:'Relative Änderung',x:'Der Bruch ist die relative Änderung. 1,25 sind 125 %.',a:V=>{V.bar(1.2,0.9,4,{});V.text(1.2,4,'4 dm',{a:'middle',dy:-6,fs:12,dl:.3})}},
 {t:'Absolute Änderung',m:'1,25 · 4 dm = 5 dm',a:V=>{V.bar(2.8,0.9,4,{op:.5});V.bar(2.8,0.9,9,{c:HI,op:.35,dl:.3});V.text(2.8,6.5,'+5 dm',{a:'middle',c:HI,w:700,dl:.6})}},
 {t:'Ergebnis',x:'Um 125 % höher, absolute Änderung 5 dm. Der neue Stand ist 9 dm, das ist aber nicht gefragt.'}]},

/* 14 */
A14:{viz:h=>B(h,{W:400,H:260,x0:-0.3,x1:6,y0:-0.3,y1:6,l:14,r:10,t:10,b:16,label:'Weg-Zeit-Graph mit Sekante und Tangente',init:V=>{V.axes([],[],'t','s(t)',{grid:false,lab:false});V.path(t=>6*(1-Math.exp(-0.45*t)),0,5.8,{an:''});V.line(1,0,1,6*(1-Math.exp(-0.45)),{c:GR,d:'4 4',an:''});V.line(4,0,4,6*(1-Math.exp(-1.8)),{c:GR,d:'4 4',an:''});V.text(1,0,'t₁',{a:'middle',dy:14,an:''});V.text(4,0,'t₂',{a:'middle',dy:14,an:''})}}),steps:[
 {t:'Links: Sekante',x:'Der Differenzenquotient ist die mittlere Geschwindigkeit von t₁ bis t₂.',a:V=>{const s=t=>6*(1-Math.exp(-0.45*t)),m=(s(4)-s(1))/3;V.line(0.3,s(1)-0.7*m,5,s(1)+4*m,{c:PEN,w:2.4})}},
 {t:'Rechts: Tangente bei t₁',x:'s′(t₁) ist die Momentangeschwindigkeit zum Zeitpunkt t₁.',a:V=>{const s=t=>6*(1-Math.exp(-0.45*t)),d=2.7*Math.exp(-0.45);V.line(0.2,s(1)-0.8*d,2.4,s(1)+1.4*d,{c:HI,w:2.6})}},
 {t:'Die Ungleichung',x:'Mittlere Geschwindigkeit kleiner als Momentangeschwindigkeit bei t₁. Mehr sagt sie nicht.',m:'Momentangeschwindigkeit bei t₁ &gt; mittlere Geschwindigkeit in [t₁; t₂]'}]},

/* 15 */
A15:{steps:[
 {t:'Grundableitungen',m:'f′(x) = 3 · a · x<sup>2</sup> = 3 · h(x), &nbsp;g′(x) = 9 · a · x<sup>2</sup> = 9 · h(x)'},
 {t:'(3 · g)′',m:'3 · 9 · h(x) = 27 · h(x) &nbsp;→ F'},
 {t:'(f + g)′ und (g – f)′',m:'3h + 9h = 12h &nbsp;→ D, &nbsp;9h – 3h = 6h &nbsp;→ B'},
 {t:'f′',m:'3 · h(x) &nbsp;→ A'}]},

/* 16 */
A16:{viz:h=>B(h,{W:400,H:260,x0:-2.2,x1:2.4,y0:-1.5,y1:4,l:10,r:10,t:10,b:10,label:'Zwei Stammfunktionen mit parallelen Tangenten',init:V=>{V.axes([],[],'x','',{grid:false,lab:false})}}),steps:[
 {t:'Zwei Stammfunktionen',x:'F₂ ist F₁ um eine Konstante verschoben.',a:V=>{V.path(x=>x**3/3-x,-2.1,2.2,{c:PEN});V.path(x=>x**3/3-x+2,-2.1,2.2,{c:HI,dl:.4});V.text(2.1,0.98,'F₁',{c:PEN,dx:4});V.text(2.1,2.98,'F₂',{c:HI,dx:4,dl:.5})}},
 {t:'Gleiche Steigung',x:'An jeder Stelle sind die Tangenten parallel. Beide Ableitungen sind f.',m:'F₁′(x) = F₂′(x) = f(x)',a:V=>{const d=1.5*1.5-1;V.line(0.9,(1.5**3/3-1.5)-0.6*d,2.1,(1.5**3/3-1.5)+0.6*d,{c:PEN,w:2.4});V.line(0.9,(1.5**3/3-1.5)+2-0.6*d,2.1,(1.5**3/3-1.5)+2+0.6*d,{c:HI,w:2.4,dl:.3})}},
 {t:'Ergebnis',x:'f(x) = F₁′(x) ✓ und F₁′(x) – F₂′(x) = 0 ✓. Über f′ sagen die Stammfunktionen nichts.'}]},

/* 17 */
A17:{viz:h=>B(h,{W:400,H:250,x0:-0.6,x1:10.8,y0:-1.35,y1:1.25,l:12,r:12,t:10,b:12,label:'Graph von g Strich mit Vorzeichen',init:V=>{const K=(()=>{let m=0;for(let t=3.8;t<8.5;t+=0.01)m=Math.max(m,Math.pow(t,1.6)*(t-3.8)**2*(8.5-t)*(10.6-t));return 1/m})();V.line(-0.4,0,10.7,0,{an:'',w:1.4});V.path(t=>K*Math.pow(Math.max(t,0),1.6)*(t-3.8)**2*(8.5-t)*(10.6-t),0,10,{an:'',n:300});V.text(10,0,'b',{it:1,a:'middle',dy:15,an:''});V.text(5.6,0.9,'g′',{it:1,an:''})}}),steps:[
 {t:'Vorzeichen von g′',x:'Bis etwa 8,5 ist g′ ≥ 0, danach negativ. g steigt also bis dorthin und fällt danach.',a:V=>{V.text(2,0.25,'+',{c:PEN,fs:18,w:700,a:'middle'});V.text(6,0.25,'+',{c:PEN,fs:18,w:700,a:'middle',dl:.2});V.text(9.4,-0.45,'–',{c:HI,fs:20,w:700,a:'middle',dl:.4})}},
 {t:'Die Berührstelle zählt nicht',x:'Bei 3,8 berührt g′ die Achse nur. Das Vorzeichen bleibt +, g steigt weiter.',a:V=>{V.pt(3.8,0,{c:GR,r:5})}},
 {t:'t₁ markieren',x:'Wechsel von + nach –: Dort hat g sein Maximum. Die Ränder scheiden aus: Bei 0 steigt g noch, bei b fällt es schon.',a:V=>{V.line(8.5,-0.25,8.5,0.25,{c:HI,w:4});V.text(8.5,0,'t₁',{c:HI,dy:32,a:'middle',w:700})}}]},

/* 18 */
A18:{viz:h=>B(h,{W:400,H:280,x0:-3.2,x1:3.4,y0:-2.6,y1:2.7,l:10,r:10,t:10,b:10,label:'Fläche zwischen f und g',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(x=>0.25*x*(x*x-4),-2.95,2.95,{an:''});V.path(x=>0.6*x,-3.1,3.3,{an:'',w:1.6});[[-Math.sqrt(6.4),'a'],[Math.sqrt(6.4),'x₃']].forEach(q=>V.text(q[0],0,q[1],{it:1,a:'middle',dy:15,an:''}))}}),steps:[
 {t:'Von a bis 0',x:'Hier liegt f über g: Der Beitrag ist positiv.',a:V=>{const X=Math.sqrt(6.4);V.poly([[-X,0.6*-X]].concat(Array.from({length:41},(_,i)=>{const x=-X+X*i/40;return [x,0.25*x*(x*x-4)]})).concat(Array.from({length:41},(_,i)=>{const x=-X*i/40;return [x,0.6*x]}).reverse().slice(0)),{fill:'rgba(31,79,191,.25)',c:'none'})}},
 {t:'Von 0 bis x₃',x:'Hier liegt f unter g: gleich große Fläche, negativ. Symmetrie zum Ursprung.',a:V=>{const X=Math.sqrt(6.4);V.poly(Array.from({length:41},(_,i)=>{const x=X*i/40;return [x,0.25*x*(x*x-4)]}).concat(Array.from({length:41},(_,i)=>{const x=X-X*i/40;return [x,0.6*x]})),{fill:'rgba(180,83,42,.3)',c:'none'})}},
 {t:'b = x₃ und b &gt; x₃',x:'Bis x₃ heben sich beide Teile auf: I = 0. Rechts von x₃ liegt f wieder über g: I &gt; 0.'},
 {t:'Die anderen',x:'Für b &lt; x₁ und b = 0 ist I &gt; 0. Für b = x₂ fehlt noch ein Stück der negativen Fläche, I ist noch positiv.'}]},

/* 19 */
A19:{viz:h=>B(h,{W:440,H:260,x0:-0.6,x1:4.2,y0:0,y1:780,l:36,r:10,t:10,b:22,label:'Studienbeginner und Abbrecher',init:V=>{V.axes([],[200,400,600],'','',{grid:true});[100,225,450,700].forEach((v,i)=>{V.bar(i+0.3,0.35,v,{an:'',op:.75,c:INK});V.bar(i+0.68,0.35,[50,100,180,250][i],{an:'',op:.35,c:INK});V.text(i+0.5,0,String(2016+i),{a:'middle',dy:14,fs:11,an:''})})}}),steps:[
 {t:'Prozentuelle Zunahme',x:'Zunahme durch den alten Wert, für jeden Zeitraum.',m:'+125 %, &nbsp;+100 %, &nbsp;+56 %',a:V=>{[['+125 %',0.8],['+100 %',1.8],['+56 %',2.8]].forEach((q,i)=>V.text(q[1],[260,520,770][i],q[0],{a:'middle',c:i?GR:HI,fs:12,w:i?400:700,dl:i*.3}))}},
 {t:'Größte Zunahme',x:'Am Anfang, obwohl absolut am Ende am meisten dazukommt.',m:'von 2016 bis 2017'},
 {t:'Anteil der Abbrecher',m:'50 %, &nbsp;44 %, &nbsp;40 %, &nbsp;36 % &nbsp;→ gesunken',a:V=>{['50 %','44 %','40 %','36 %'].forEach((t,i)=>V.text(i+0.68,[50,100,180,250][i],t,{a:'middle',dy:-6,fs:10,c:PEN,dl:i*.2}))}}]},

/* 20 */
A20:{viz:h=>B(h,{W:440,H:250,x0:10,x1:44,y0:0,y1:1.25,l:30,r:10,t:10,b:22,label:'Histogramm mit Flächen als Anzahlen',init:V=>{V.axes([14,18,22,26,30,34,38,42],[0.2,0.4,0.6,0.8,1],'','')}}),steps:[
 {t:'Zählen',x:'Aus dem Stängel-Blatt-Diagramm: 14 bis unter 20 sind 6 Werte, 20 bis unter 30 sind 9, 30 bis 40 sind 5.'},
 {t:'Fläche = Anzahl',x:'Breite mal Höhe muss die Anzahl ergeben.',m:'6 : 6 = 1, &nbsp;9 : 10 = 0,9, &nbsp;5 : 10 = 0,5',a:V=>{[[14,20,1],[20,30,0.9],[30,40,0.5]].forEach((r,i)=>V.poly([[r[0],0],[r[1],0],[r[1],r[2]],[r[0],r[2]]],{fill:'rgba(31,79,191,.22)',c:PEN,an:'growy',dl:i*.3}))}},
 {t:'Das passende Histogramm',x:'Das erste: Höhen 1, 0,9 und 0,5. Bei den Histogrammen mit Höhen bis 10 wären die Flächen viel zu groß.',a:V=>{V.text(17,1,'6',{a:'middle',dy:-6,c:HI,w:700});V.text(25,0.9,'9',{a:'middle',dy:-6,c:HI,w:700,dl:.2});V.text(35,0.5,'5',{a:'middle',dy:-6,c:HI,w:700,dl:.4})}}]},

/* 21 */
A21:{viz:h=>B(h,{W:460,H:170,x0:0,x1:10,y0:0,y1:4,l:6,r:6,t:6,b:6,label:'Liste mit 10 Werten, zwei werden entfernt',init:V=>{['x₁','x₂','x₃','x₄','x₅','x₆','x₇','x₈','x₉','x₁₀'].forEach((t,i)=>V.box(i+0.5,2.8,t,{a:'middle',wd:38,an:''}))}}),steps:[
 {t:'x₅ und x₆ fallen weg',a:V=>{[4,5].forEach((i,k)=>V.line(i+0.2,2.5,i+0.8,3.1,{c:HI,w:3,dl:k*.2}))}},
 {t:'Neue Liste',x:'8 Werte: x₁, x₂, x₃, x₄, x₇, x₈, x₉, x₁₀. Ihr Median ist das Mittel aus dem 4. und 5. Wert.',m:'Median = '+fr('x<sub>4</sub> + x<sub>7</sub>',2),a:V=>{V.box(3.5,1.2,'x₄',{a:'middle',wd:38,c:PEN});V.box(6.5,1.2,'x₇',{a:'middle',wd:38,c:PEN,dl:.2})}},
 {t:'Bedingung',m:fr('x<sub>4</sub> + x<sub>7</sub>',2)+' = x<sub>7</sub> &nbsp;⇒&nbsp; x<sub>4</sub> = x<sub>7</sub>'}]},

/* 22 */
A22:{steps:[
 {t:'Alle Schülerinnen',m:'29 + 18 + 41 + a + 24 = a + 112'},
 {t:'Günstig',x:'a Schülerinnen haben Physik gewählt.'},
 {t:'Laplace',m:'p = '+fr('a','a + 112')}]},

/* 23 */
A23:{viz:h=>B(h,{W:400,H:240,x0:0.3,x1:5.7,y0:0,y1:0.4,l:30,r:10,t:10,b:22,label:'Verteilung von X',init:V=>{V.axes([1,2,3,4,5],[0.1,0.2,0.3],'x','')}}),steps:[
 {t:'p bestimmen',m:'0,2 + p + 0,2 + 0,2 + 0,1 = 1 &nbsp;⇒&nbsp; p = 0,3',a:V=>{[0.2,0.3,0.2,0.2,0.1].forEach((q,i)=>V.bar(i+1,0.5,q,{c:i===1?HI:PEN,dl:i*.12}))}},
 {t:'Erwartungswert',m:'1 · 0,2 + 2 · 0,3 + 3 · 0,2 + 4 · 0,2 + 5 · 0,1 = 2,7',a:V=>{V.line(2.7,0,2.7,0.38,{c:HI,w:2.4,d:'6 4'});V.text(2.7,0.36,'E(X) = 2,7',{c:HI,dx:6,fs:12,w:600})}},
 {t:'Falle',x:'2,1 + 2 · p zählt nicht: p muss ausgerechnet werden.'}]},

/* 24 */
A24:{viz:h=>B(h,{W:420,H:250,x0:-0.7,x1:9.7,y0:0,y1:0.32,l:30,r:10,t:10,b:22,label:'Binomialverteilung mit n = 100 und p = 0,02',init:V=>{V.axes([0,1,2,3,4,5,6,7,8,9],[0.1,0.2,0.3],'k','');for(let k=0;k<=9;k++)V.bar(k,0.6,Bn(100,k,0.02),{an:'',op:.4})}}),steps:[
 {t:'Modell',x:'n = 100, p = 0,02. X zählt die defekten Bauteile.'},
 {t:'Höchstens 4',x:'X = 0, 1, 2, 3 oder 4.',a:V=>{for(let k=0;k<=4;k++)V.bar(k,0.6,Bn(100,k,0.02),{c:PEN,op:.9,dl:k*.12})}},
 {t:'Mit Technologie',x:'GeoGebra: <span class="b6">Binomial(100, 0.02, 4, true)</span>.',m:'P(X ≤ 4) ≈ 0,9491 ≈ 94,9 %'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2025-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
