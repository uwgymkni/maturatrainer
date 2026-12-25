/* Maturatrainer · OpenMath-Übungsaufgaben zur Normalverteilung (WS 3.4/3.5, Stil ab Mai 2027), Teil 2. Eigene Aufgaben. */
(function(){
const {fr,P,num,expr,fmt,anim}=OM;
const {ok,no,half,IN,svgPt,casStep,handStep,HANDBTNS,CASBTN}=PK;
const INK='#1F2A44',PEN='#1F4FBF',OKC='#2E8B57',CY='#5CE1E6',AM='#FFB547',NE='#C9D2E0',TX='#AEB9CC',WH='#E6ECF5';
const T2=[];
const numP=s=>{const t=String(s||'').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'');const v=num(t.replace(/[%€]/g,''));return /%/.test(t)?v/100:v};
const tol=(v,x,e)=>!isNaN(v)&&Math.abs(v-x)<=e;
const Ex=(s,v)=>expr(String(s||'').replace(/(\d),(\d)/g,'$1.$2').replace(/√/g,'sqrt').replace(/\be\s*\^\s*\(/g,'exp(').replace(/\be\s*\^\s*([a-zA-Z0-9.]+)/g,'exp($1)').replace(/ℯ/g,'e'),v);
const T=(x,y,s,c,o)=>'<text x="'+x+'" y="'+y+'" fill="'+(c||TX)+'" font-family="B612 Mono" font-size="'+((o&&o.fs)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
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
const npdf=(x,m,s)=>Math.exp(-0.5*Math.pow((x-m)/s,2))/(s*Math.sqrt(2*Math.PI));
const NV1=' <span class="b6" style="font-size:12px;opacity:.75">[1 aus 5]</span>';
/* dunkle animierte Glocke: Fläche von a bis b einfärben */
function bell(el,o){const pl=gdark(0,0,{x0:o.x0,x1:o.x1,y0:0,y1:o.y1,l:20,b:34});const go=()=>anim(1500,k=>{let s='';const f=x=>npdf(x,o.m,o.s);
  (o.areas||[]).forEach(([a,b,c,lab,lx,ly])=>{const bb=a+(b-a)*Math.min(1,k*1.4);let d='M'+pl.sx(a)+' '+pl.sy(0);for(let i=0;i<=60;i++){const x=a+(bb-a)*i/60;d+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(f(x)).toFixed(1)}s+='<path d="'+d+' L'+pl.sx(bb)+' '+pl.sy(0)+' Z" fill="'+c+'" opacity=".55"/>';if(k>.75&&lab)s+=T(pl.sx(lx),pl.sy(ly),lab,c===AM?AM:CY,{a:'middle',w:700})});
  s+=ln(pl.sx(o.x0),pl.sy(0),pl.sx(o.x1),pl.sy(0),TX,1.5)+(o.ticks||[]).map(v=>ln(pl.sx(v),pl.sy(0)-4,pl.sx(v),pl.sy(0)+4,TX,1.2)+T(pl.sx(v),pl.sy(0)+20,String(v).replace('.',','),TX,{a:'middle',fs:12})).join('')+'<path d="'+pl.path(f,o.x0,o.x1,200)+'" fill="none" stroke="'+WH+'" stroke-width="2.5"/>';
  (o.marks||[]).forEach(([x,lab])=>{if(k>.5)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(f(x)),AM,2,'5 4')+T(pl.sx(x),pl.sy(f(x))-10,lab,AM,{a:'middle',fs:12})});
  el.innerHTML=SV(o.lab||'Glockenkurve',s)});go();return go}

/* ================= 25 Mineralwasser ================= */
T2.push({nr:25,teil:2,own:true,title:'Mineralwasser',intro:'Ein Betrieb füllt Mineralwasser in 1,5-Liter-Flaschen ab. Die Füllmenge X (in ml) einer zufällig ausgewählten Flasche ist annähernd normalverteilt mit μ = 1 500 ml und σ = 8 ml.',items:[
{id:'25a1',label:'a1',type:'input',gk:'WS 3.5',
 q:'<b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass eine zufällig ausgewählte Flasche weniger als 1 490 ml enthält.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'P')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,0.1056,0.0012))return ok('Richtig: P(X &lt; 1 490) ≈ 0,106.');if(tol(v,0.8944,0.0012))return no('Das ist P(X ≥ 1 490). Gesucht ist die Fläche links.');return no('Noch nicht. Normal(1500, 8, 1490).')},
 hints:['„Weniger als 1 490“: Fläche links von 1 490.','GeoGebra: Normal(1500, 8, 1490).'],sol:'P(X &lt; 1 490) ≈ 0,106',expl:'1 490 liegt 1,25 Standardabweichungen unter μ. Die Fläche links davon beträgt rund 10,6 %.',
 walk:()=>[{t:'Grafik',html:'<h3>Fläche links von 1 490</h3>'+RP,fig:el=>bell(el,{m:1500,s:8,x0:1470,x1:1530,y1:0.055,ticks:[1476,1484,1492,1500,1508,1516,1524],areas:[[1470,1490,CY,'≈ 0,106',1484,0.008]],marks:[[1490,'1 490']],lab:'Glocke mit Fläche links von 1490'})},
  {t:'Mit GeoGebra',html:'<h3>CAS oder Wahrscheinlichkeitsrechner</h3>'+CASBTN,fig:casStep([['Normal(1500, 8, 1490)','0.1056']],['Normal(μ, σ, x) gibt die Fläche links von x.'])}]},
{id:'25a2',label:'a2',type:'input',gk:'WS 3.5',pm:'[0 / ½ / 1 P.]',
 q:'<b>2)</b> Ermitteln Sie dasjenige um μ symmetrische Intervall, in dem die Füllmenge einer zufällig ausgewählten Flasche mit einer Wahrscheinlichkeit von 99 % liegt.',
 fields:[IN('[','ml;',100,'linke Grenze'),IN('','ml]',100,'rechte Grenze')],
 grade:a=>{const x=vF((a.v||[])[0]),y=vF((a.v||[])[1]),A=tol(x,1479.39,0.1),B=tol(y,1520.61,0.1);if(A&&B)return ok('Richtig: [1 479,4 ml; 1 520,6 ml].');if(tol(y,1518.61,0.1)||tol(x,1481.39,0.1))return no('An jedem Rand bleibt 0,5 %. Die rechte Grenze ist das 99,5-%-Quantil.');if(tol(x,1476,0.1)&&tol(y,1524,0.1))return no('μ ± 3σ enthält 99,7 %, nicht 99 %.');if(A)return half('Links stimmt. Rechts symmetrisch: 1 500 + 20,6.');if(B)return half('Rechts stimmt. Links symmetrisch: 1 500 – 20,6.');return no('Noch nicht. Außerhalb 1 %, an jedem Rand 0,5 %.')},
 hints:['Symmetrisch heißt: links und rechts je 0,5 %.','InversNormal(1500, 8, 0.005) und InversNormal(1500, 8, 0.995).'],sol:'[1 479,4 ml; 1 520,6 ml]',expl:'Die Grenzen sind das 0,5-%- und das 99,5-%-Quantil: 1 500 ∓ 2,576 · 8 = 1 500 ∓ 20,6.',
 walk:()=>[{t:'Grafik',html:'<h3>99 % in der Mitte</h3>'+RP,fig:el=>bell(el,{m:1500,s:8,x0:1470,x1:1530,y1:0.055,ticks:[1476,1484,1492,1500,1508,1516,1524],areas:[[1479.39,1520.61,CY,'99 %',1500,0.02],[1470,1479.39,AM,'',0,0],[1520.61,1530,AM,'',0,0]],marks:[[1479.39,'0,5 %'],[1520.61,'0,5 %']],lab:'Symmetrisches 99-%-Intervall'})},
  {t:'Mit GeoGebra',html:'<h3>Zwei Quantile</h3>'+CASBTN,fig:casStep([['InversNormal(1500, 8, 0.005)','1479.39'],['InversNormal(1500, 8, 0.995)','1520.61']],['Die Grenzen liegen gleich weit von μ entfernt: ± 20,6 ml.'])}]},
{id:'25b1',label:'b1',type:'input',gk:'WS 3.5',
 q:'Nach einer Wartung der Anlage beträgt die Standardabweichung nur noch σ = 5 ml. Der Erwartungswert μ kann neu eingestellt werden.<br><br><b>1)</b> Ermitteln Sie μ so, dass nur 1 % der Flaschen weniger als 1 490 ml enthält.',
 fields:[IN('<span class="b6">μ ≈</span>','ml',100,'μ')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,1501.63,0.08))return ok('Richtig: μ ≈ 1 501,6 ml.');if(tol(v,1478.37,0.08))return no('μ muss über 1 490 liegen, sonst wären es mehr als die Hälfte.');if(tol(v,1500,0.01))return no('Mit μ = 1 500 wären es 2,3 %. Es braucht etwas mehr.');return no('Noch nicht. Normal(m, 5, 1490) = 0,01 nach m lösen.')},
 hints:['P(X &lt; 1 490) = 0,01 mit σ = 5, gesucht μ.','1 490 = μ – 2,326 · 5.'],sol:'μ ≈ 1 501,6 ml',expl:'1 490 soll das 1-%-Quantil sein, also 2,326 · 5 = 11,6 ml unter μ. Weil die Anlage jetzt weniger streut, reicht ein μ knapp über 1 500 ml.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>Gleichung im CAS</h3>'+CASBTN,fig:casStep([['Löse(Normal(m, 5, 1490) = 0.01, m)','{m = 1501.63}']],['Statt Löse geht auch: 1490 − InversNormal(0, 5, 0.01).'])},
  {t:'Grafik',html:'<h3>Die Glocke rückt nach rechts</h3>'+RP,fig:el=>bell(el,{m:1501.63,s:5,x0:1480,x1:1520,y1:0.085,ticks:[1485,1490,1495,1500,1505,1510,1515],areas:[[1480,1490,AM,'1 %',1486,0.012]],marks:[[1501.63,'μ ≈ 1 501,6']],lab:'Neue Glocke mit 1 % links von 1490'})}]},
{id:'25c1',label:'c1',type:'input',gk:'WS 3.2',
 q:'Bei einer Kontrolle werden aus der ursprünglichen Produktion (μ = 1 500 ml, σ = 8 ml) 20 Flaschen zufällig ausgewählt. Die Füllmengen der Flaschen sind voneinander unabhängig.<br><br><b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass mindestens eine dieser 20 Flaschen weniger als 1 490 ml enthält.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'P')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,0.8928,0.004))return ok('Richtig: 1 – 0,8944²⁰ ≈ 0,893.');if(tol(v,0.1072,0.004))return no('Das ist „keine einzige“. Gesucht ist das Gegenereignis.');if(tol(v,2.11,0.02))return no('Wahrscheinlichkeiten lassen sich nicht einfach mal 20 rechnen.');return no('Noch nicht. Gegenereignis: alle 20 enthalten mindestens 1 490 ml.')},
 hints:['Aus a1: p ≈ 0,1056 für eine Flasche.','P(mindestens eine) = 1 – P(keine) = 1 – (1 – p)<sup>20</sup>.'],sol:'P = 1 – (1 – 0,1056)<sup>20</sup> ≈ 0,893',expl:'Hier wechselt die Verteilung: Die Anzahl der unterfüllten Flaschen unter 20 ist binomialverteilt mit p ≈ 0,106. Über das Gegenereignis „keine“ ergibt sich rund 89 %.',
 walk:()=>[{t:'Händisch',html:'<h3>Gegenereignis</h3>'+HANDBTNS,fig:handStep([['p = P(X &lt; 1 490) ≈ 0,1056','aus a1'],['P(keine) = 0,8944<sup>20</sup> ≈ 0,107','alle 20 in Ordnung'],['P(mindestens eine) ≈ 1 – 0,107 = 0,893','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS</h3>'+CASBTN,fig:casStep([['p := Normal(1500, 8, 1490)','0.1056'],['1 - Binomial(20, p, 0, false)','0.8928']],['Binomial(n, p, 0, false) ist P(Y = 0).'])}]}
]});

/* ================= 26 Schullauf ================= */
const fig26=()=>{const pl=P({W:380,H:200,x0:14,x1:40,y0:0,y1:0.15,l:14,r:14,t:14,b:30});let s=ln(pl.sx(14),pl.sy(0),pl.sx(40),pl.sy(0),INK,1.3)+[16,20,24,28,32,36].map(v=>ln(pl.sx(v),pl.sy(0)-3,pl.sx(v),pl.sy(0)+3,INK,1)+tx(pl.sx(v),pl.sy(0)+15,v,{a:'middle',fs:10})).join('');
  s+='<path d="'+pl.path(x=>npdf(x,28,3),14,40,200)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(x=>npdf(x,26,4),14,40,200)+'" fill="none" stroke="'+INK+'" stroke-width="2" stroke-dasharray="6 4"/>'+tx(pl.sx(31.3),pl.sy(0.12),'Mädchen',{fs:11})+tx(pl.sx(15.5),pl.sy(0.06),'Burschen',{fs:11})+tx(366,pl.sy(0)-6,'Zeit in min',{a:'end',fs:10});
  return box(380,200,s,'Dichtekurven der Laufzeiten von Mädchen (durchgezogen) und Burschen (strichliert)')};
T2.push({nr:26,teil:2,own:true,title:'Schullauf',intro:'Beim Schullauf einer Schule laufen alle Schülerinnen und Schüler 5 km. Die Laufzeit X (in min) einer zufällig ausgewählten Person ist annähernd normalverteilt mit μ = 27 min und σ = 3,5 min.',items:[
{id:'26a1',label:'a1',type:'input',gk:'WS 3.5',
 q:'<b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass eine zufällig ausgewählte Person höchstens 25 min braucht.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'P')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,0.2839,0.002))return ok('Richtig: P(X ≤ 25) ≈ 0,284.');if(tol(v,0.7161,0.002))return no('Das ist P(X ≥ 25). „Höchstens 25 min“ ist die Fläche links.');return no('Noch nicht. Normal(27, 3.5, 25).')},
 hints:['„Höchstens 25 min“: Fläche links von 25.','GeoGebra: Normal(27, 3.5, 25).'],sol:'P(X ≤ 25) ≈ 0,284',expl:'25 liegt 0,57 Standardabweichungen unter μ. Links davon liegen rund 28 %.',
 walk:()=>[{t:'Grafik',html:'<h3>Fläche links von 25</h3>'+RP,fig:el=>bell(el,{m:27,s:3.5,x0:15,x1:39,y1:0.125,ticks:[17,20,23,26,29,32,35,38],areas:[[15,25,CY,'≈ 0,284',22.5,0.025]],marks:[[25,'25']],lab:'Fläche links von 25'})},
  {t:'Mit GeoGebra',html:'<h3>CAS</h3>'+CASBTN,fig:casStep([['Normal(27, 3.5, 25)','0.2839']],[])}]},
{id:'26a2',label:'a2',type:'input',gk:'WS 3.5',
 q:'Die schnellsten 10 % aller Teilnehmenden bekommen eine Urkunde.<br><br><b>2)</b> Ermitteln Sie, wie lange man höchstens brauchen darf, um eine Urkunde zu bekommen.',
 fields:[IN('<span class="b6">t ≈</span>','min',90,'t')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,22.51,0.03))return ok('Richtig: t ≈ 22,5 min.');if(tol(v,31.49,0.03))return no('Das ist das 90-%-Quantil, also die langsamsten 10 %. Schnell heißt kurze Zeit.');return no('Noch nicht. P(X ≤ t) = 0,1.')},
 hints:['Die Schnellsten haben die kürzesten Zeiten: links in der Glocke.','InversNormal(27, 3.5, 0.1).'],sol:'t ≈ 22,5 min',expl:'Die schnellsten 10 % sitzen ganz links. Gesucht ist das 10-%-Quantil: 27 – 1,2816 · 3,5 ≈ 22,5 min.',
 walk:()=>[{t:'Grafik',html:'<h3>Die schnellsten 10 %</h3>'+RP,fig:el=>bell(el,{m:27,s:3.5,x0:15,x1:39,y1:0.125,ticks:[17,20,23,26,29,32,35,38],areas:[[15,22.51,AM,'10 %',20.2,0.012]],marks:[[22.51,'t ≈ 22,5']],lab:'10-%-Quantil'})},
  {t:'Mit GeoGebra',html:'<h3>Quantil</h3>'+CASBTN,fig:casStep([['InversNormal(27, 3.5, 0.1)','22.51']],['InversNormal liefert die Stelle, links von der die angegebene Fläche liegt.'])}]},
{id:'26b1',label:'b1',type:'mc',gk:'WS 3.4',
 q:'Getrennt betrachtet sind die Laufzeiten der Mädchen annähernd normalverteilt mit μ = 28 min und σ = 3 min und die Laufzeiten der Burschen annähernd normalverteilt mit μ = 26 min und σ = 4 min. Die nachstehende Abbildung zeigt die Graphen der beiden Dichtefunktionen.'+fig26()+'<b>1)</b> Kreuzen Sie die zutreffende Aussage an.',
 opts:['Die Laufzeiten der Burschen streuen stärker als die der Mädchen.','Die Mädchen sind im Mittel schneller als die Burschen.','Der Graph der Dichtefunktion der Burschen hat ein höheres Maximum als der der Mädchen.','Der Anteil der Burschen mit mehr als 30 min Laufzeit ist größer als der Anteil der Mädchen mit mehr als 30 min.','Die Fläche unter dem Graphen der Burschen ist größer als die unter dem Graphen der Mädchen.'],right:[0],
 hints:['σ beschreibt die Streuung.','Ein höheres μ bei Laufzeiten heißt: langsamer.'],sol:'Die Laufzeiten der Burschen streuen stärker.',expl:'σ = 4 &gt; 3. Die Mädchen brauchen im Mittel länger. Die breitere Glocke der Burschen ist niedriger. Über 30 min liegen bei den Burschen rund 16 %, bei den Mädchen rund 25 %. Beide Flächen sind 1.',
 walk:()=>[{t:'Vergleichen',html:'<h3>μ und σ ablesen</h3>'+HANDBTNS,fig:handStep([['Mädchen: μ = 28, σ = 3','Gipfel weiter rechts, schmäler'],['Burschen: μ = 26, σ = 4','breiter und niedriger'],['Größeres σ ⇒ stärkere Streuung','']])}]},
{id:'26b2',label:'b2',type:'open',gk:'WS 3.4',rows:2,ph:'Mit dem Ausdruck wird … berechnet.',
 q:'Die Zufallsvariable M beschreibt die Laufzeit (in min) eines zufällig ausgewählten Mädchens.<br><br><b>2)</b> Beschreiben Sie, was mit dem Ausdruck P(M ≥ 33) im gegebenen Sachzusammenhang berechnet wird.',
 rub:{min:6,need:3,crit:[{t:'Wahrscheinlichkeit',any:[/wahrscheinlichkeit|anteil|prozentsatz/i]},{t:'zufällig ausgewähltes Mädchen',any:[/mädchen|schülerin|läuferin|teilnehmerin/i]},{t:'mindestens 33 min',any:[/(mindestens|wenigstens|33\s*min\w*\s*oder\s*länger|länger\s*als|nicht\s*weniger\s*als|mehr\s*als)\s*[^.]{0,20}33|33[^.]{0,20}(oder\s*mehr|oder\s*länger)/i]}],
  flags:[{re:/höchstens\s*33|weniger\s*als\s*33/i,msg:'≥ heißt mindestens 33 min, nicht höchstens.'},{re:/burschen|schüler(?!in)/i,msg:'M bezieht sich nur auf die Mädchen.'}]},
 hints:['Ein Ausdruck P(…) ist immer eine Wahrscheinlichkeit.','Wer ist mit M gemeint, und was heißt ≥ 33?'],sol:'Die Wahrscheinlichkeit, dass ein zufällig ausgewähltes Mädchen für die 5 km mindestens 33 min braucht (≈ 0,048).',expl:'Der Ausdruck ist die Fläche rechts von 33 unter der Glocke der Mädchen. Rund 5 % der Mädchen brauchen 33 Minuten oder länger.',
 walk:()=>[{t:'Grafik',html:'<h3>Fläche rechts von 33</h3>'+RP,fig:el=>bell(el,{m:28,s:3,x0:17,x1:39,y1:0.145,ticks:[19,22,25,28,31,34,37],areas:[[33,39,CY,'≈ 0,048',35.2,0.012]],marks:[[33,'33']],lab:'Fläche rechts von 33 bei den Mädchen'})}]}
]});

window.T2_NV=T2;
})();
