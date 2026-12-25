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
 fields:[IN('<span class="b6">β =</span>','',300,'Formel für beta',{text:1,ph:'z. B. arctan(…)'})],
 grade:a=>{const f=expr((a.v||[])[0],['a','b','c']);if(!f)return no('Die Formel kann ich nicht lesen. Beispiel: arctan((a + c)/b)');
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
T1.push({nr:7,title:'Temperaturverlauf',items:[{id:'A7',type:'open',gk:'FA 1.1*',rows:3,ph:'z. B. Jeder Temperatur …',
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
 fields:[IN('<span class="b6">u(a) =</span>','',220,'Term für u(a)',{text:1,ph:'z. B. 2·a + …'})],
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
 fields:[IN('<span class="b6">p =</span>','',220,'Term für p',{text:1,ph:'z. B. a/(…)'})],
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
 fields:[IN('<span class="b6">P =</span>','',140,'Wahrscheinlichkeit',{ph:'z. B. 0,95 oder 95 %'})],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-0.9491)<=0.0015)return ok('Richtig: P(X ≤ 4) ≈ 0,949.');if(Math.abs(v-0.8590)<=0.002)return no('Das ist P(X ≤ 3) oder P(X &lt; 4). „Höchstens 4“ schließt 4 mit ein.');if(Math.abs(v-0.0902)<=0.002)return no('Das ist P(X = 4). Gefragt ist P(X ≤ 4).');return no('Noch nicht.')},
 hints:['n = 100, p = 0,02, gesucht P(X ≤ 4).','GeoGebra: Binomial(100, 0.02, 4, true).'],sol:'P(X ≤ 4) ≈ 0,9491, also rund 94,9 %',
 expl:'„Höchstens 4“ heißt X = 0, 1, 2, 3 oder 4. Mit Technologie: P(X ≤ 4) = 0,9491… Ohne kumulierte Funktion summiert man die fünf Einzelwahrscheinlichkeiten.'}]});

window.T1_2025_09=T1;
})();
