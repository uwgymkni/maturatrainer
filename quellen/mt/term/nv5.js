/* Maturatrainer · OpenMath-Übungsaufgaben zur Normalverteilung, Teil 2, zweite Serie (27–30) und Registrierung. Eigene Aufgaben. */
(function(){
const {fr,P,num,expr,fmt,anim}=OM;
const {ok,no,half,IN,svgPt,casStep,handStep,HANDBTNS,CASBTN}=PK;
const INK='#1F2A44',PEN='#1F4FBF',OKC='#2E8B57',CY='#5CE1E6',AM='#FFB547',NE='#C9D2E0',TX='#AEB9CC',WH='#E6ECF5';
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

const T2=window.T2_NV,pct=s=>{const t=String(s||'');let v=vF(t);if(!/%/.test(t)&&v>1.5)v/=100;return v};

/* ================= 27 Brot ================= */
T2.push({nr:27,teil:2,own:true,title:'Bäckerei',intro:'Eine Bäckerei verkauft Brotlaibe, die mit 500 g ausgezeichnet sind. Die Masse X (in g) eines zufällig ausgewählten Laibs ist annähernd normalverteilt mit μ = 500 g und σ = 10 g.',items:[
{id:'27a1',label:'a1',type:'input',gk:'WS 3.5',
 q:'<b>a)</b> Laibe mit weniger als 485 g werden nicht verkauft.<br><br><b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass ein zufällig ausgewählter Laib nicht verkauft wird.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'P')],
 grade:a=>{const v=pct((a.v||[])[0]);if(tol(v,0.0668,0.0012))return ok('Richtig: P(X &lt; 485) ≈ 0,067.');if(tol(v,0.9332,0.0012))return no('Das ist der Anteil, der verkauft wird.');if(tol(v,0.16,0.01))return no('485 liegt 1,5σ unter μ, nicht σ.');return no('Noch nicht. Normal(500, 10, 485).')},
 hints:['Nicht verkauft: Fläche links von 485.','GeoGebra: Normal(500, 10, 485).'],sol:'P(X &lt; 485) ≈ 0,067',expl:'485 liegt 1,5 Standardabweichungen unter μ. Links davon liegen rund 6,7 % der Laibe.',
 walk:()=>[{t:'Grafik',html:'<h3>Fläche links von 485</h3>'+RP,fig:el=>bell(el,{m:500,s:10,x0:465,x1:535,y1:0.046,ticks:[470,480,490,500,510,520,530],areas:[[465,485,CY,'≈ 0,067',478,0.006]],marks:[[485,'485']],lab:'Glocke mit Fläche links von 485'})},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Normal(500, 10, 485)','0.0668']],['Normal(μ, σ, x) gibt die Fläche links von x.'])}]},
{id:'27a2',label:'a2',type:'open',gk:'WS 3.5',rows:3,ph:'z. B. Die Bäckerei legt fest, dass …',
 q:'Die Bäckerei bestimmt die Zahl m so, dass gilt: P(X ≥ m) = 0,9.<br><br><b>2)</b> Interpretieren Sie m im gegebenen Sachzusammenhang.',
 rub:{min:6,need:2,crit:[{t:'90 % der Laibe',any:[/90\s*%|90\s*prozent|0[,.]9\b|neun\s*von\s*zehn/i]},{t:'mindestens m Gramm schwer',any:[/(mindestens|wenigstens|nicht\s*weniger\s*als|m\s*(g|gramm)?\s*oder\s*mehr|schwerer\s*als|über)\s*(als\s*)?m\b|mindestens\s*m/i,/10\s*%[^.]{0,40}leichter\s*als\s*m/i]}],
  flags:[{re:/90\s*%[^.]{0,30}(leichter|weniger)\s*als\s*m|höchstens\s*m\b/i,msg:'P(X ≥ m) ist die Fläche rechts von m: mindestens m Gramm.'},{re:/genau\s*m/i,msg:'Es geht um „mindestens m“, nicht um genau m.'}]},
 hints:['P(X ≥ m) ist die Fläche rechts von m.','0,9 = 90 %.'],sol:'90 % der Laibe wiegen mindestens m Gramm (m ist das 10-%-Quantil, m ≈ 487 g).',expl:'Rechts von m liegen 90 % der Fläche. Also sind 90 % der Laibe mindestens m schwer und nur 10 % leichter. Mit Technologie: m ≈ 487,2 g.',
 walk:()=>[{t:'Deuten',html:'<h3>Fläche rechts von m</h3>'+HANDBTNS,fig:handStep([['P(X ≥ m) = 0,9','Fläche rechts von m'],['90 % der Laibe wiegen mindestens m','Deutung'],['m ≈ 487,2 g','InversNormal(500, 10, 0.1)']])}]},
{id:'27b1',label:'b1',type:'input',gk:'WS 3.5',
 q:'<b>b)</b> Durch eine genauere Teigportionierung soll die Standardabweichung so verkleinert werden, dass nur noch 2 % der Laibe weniger als 485 g wiegen. Der Erwartungswert bleibt 500 g.<br><br><b>1)</b> Berechnen Sie die neue Standardabweichung σ<sub>neu</sub>.',
 fields:[IN('<span class="b6">σ<sub>neu</sub> ≈</span>','g',90,'sigma neu')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,7.304,0.03))return ok('Richtig: σ<sub>neu</sub> ≈ 7,30 g.');if(tol(v,7.5,0.05))return no('Mit der σ-Regel (2σ) liegen nur 2,3 % links. Für genau 2 % braucht man das Quantil.');return no('Noch nicht. P(X &lt; 485) = 0,02 mit μ = 500 nach σ lösen.')},
 hints:['Bedingung: Normal(500, σ, 485) = 0,02.','485 ist das 2-%-Quantil: 500 – z · σ = 485 mit z ≈ 2,054.'],sol:'σ<sub>neu</sub> ≈ 7,30 g',expl:'Damit nur noch 2 % unter 485 g liegen, muss 485 rund 2,054 Standardabweichungen unter μ liegen: σ = 15 : 2,054 ≈ 7,30 g.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['NLöse(Normal(500, s, 485) = 0.02, s = 8)','{s = 7.30}']],['Startwert 8 in der Nähe des alten σ.'])},
  {t:'Händisch',html:'<h3>Über das Quantil</h3>'+HANDBTNS,fig:handStep([['InversNormal(0, 1, 0.02) ≈ –2,054','2-%-Quantil der Standardglocke'],['500 – 2,054 · σ = 485',''],['σ ≈ 7,30 g','']])}]},
{id:'27b2',label:'b2',type:'input',gk:'WS 3.5',
 q:'Statt σ zu verkleinern, kann die Bäckerei auch den Erwartungswert erhöhen. Die Standardabweichung bleibt dann 10 g.<br><br><b>2)</b> Ermitteln Sie den Erwartungswert μ<sub>neu</sub>, bei dem nur 2 % der Laibe weniger als 485 g wiegen.',
 fields:[IN('<span class="b6">μ<sub>neu</sub> ≈</span>','g',90,'mu neu')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,505.54,0.1))return ok('Richtig: μ<sub>neu</sub> ≈ 505,5 g.');if(tol(v,464.46,0.1))return no('Die Glocke muss nach rechts rücken, nicht nach links.');if(tol(v,505,0.1))return no('Mit 2σ liegen nur 2,3 % links. Für genau 2 % braucht man 2,054σ.');return no('Noch nicht. μ – 2,054 · 10 = 485.')},
 hints:['485 bleibt das 2-%-Quantil.','μ = 485 + 2,054 · 10.'],sol:'μ<sub>neu</sub> ≈ 505,5 g',expl:'Die Glocke wird so weit nach rechts geschoben, dass 485 wieder 2,054 Standardabweichungen unter μ liegt: μ ≈ 485 + 20,5 = 505,5 g. Jeder Laib bekommt dafür im Mittel 5,5 g mehr Teig.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['NLöse(Normal(m, 10, 485) = 0.02, m = 500)','{m = 505.54}']],['Gesucht ist diesmal μ.'])}]}
]});

/* ================= 28 Reaktionszeit ================= */
T2.push({nr:28,teil:2,own:true,title:'Reaktionszeit',intro:'In einer Fahrschule wird die Reaktionszeit der Fahrschülerinnen und Fahrschüler gemessen. Die Reaktionszeit X (in s) ist annähernd normalverteilt mit μ = 0,9 s und σ = 0,15 s.',items:[
{id:'28a1',label:'a1',type:'input',gk:'WS 3.5',
 q:'<b>a)</b> <b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass eine zufällig ausgewählte Person eine Reaktionszeit von mehr als 1,2 s hat.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'P')],
 grade:a=>{const v=pct((a.v||[])[0]);if(tol(v,0.02275,0.0006))return ok('Richtig: P(X &gt; 1,2) ≈ 0,023.');if(tol(v,0.97725,0.0006))return no('Das ist P(X ≤ 1,2).');if(tol(v,0.05,0.003))return no('5 % liegen außerhalb von μ ± 2σ, links und rechts zusammen. Rechts davon ist es die Hälfte.');return no('Noch nicht. 1 – Normal(0.9, 0.15, 1.2).')},
 hints:['1,2 = μ + 2σ.','Rechts von μ + 2σ liegen rund 2,3 %.'],sol:'P(X &gt; 1,2) ≈ 0,023',expl:'1,2 s liegt genau zwei Standardabweichungen über μ. Außerhalb von μ ± 2σ liegen rund 4,6 %, rechts also rund 2,3 %.',
 walk:()=>[{t:'Grafik',html:'<h3>Fläche rechts von 1,2</h3>'+RP,fig:el=>bell(el,{m:0.9,s:0.15,x0:0.4,x1:1.4,y1:3,ticks:[0.5,0.6,0.7,0.8,0.9,1,1.1,1.2,1.3],areas:[[1.2,1.4,CY,'≈ 0,023',1.28,0.35]],marks:[[1.2,'1,2']],lab:'Glocke mit Fläche rechts von 1,2'})},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['1 - Normal(0.9, 0.15, 1.2)','0.0228']],['Die Fläche rechts ist 1 minus die Fläche links.'])}]},
{id:'28a2',label:'a2',type:'input',gk:'WS 3.5',
 q:'<b>2)</b> Ermitteln Sie diejenige Reaktionszeit t, die von 95 % der Personen nicht überschritten wird.',
 fields:[IN('<span class="b6">t ≈</span>','s',90,'t')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,1.1467,0.002))return ok('Richtig: t ≈ 1,15 s.');if(tol(v,0.6533,0.002))return no('Das ist das 5-%-Quantil. „Nicht überschritten“ von 95 %: links liegen 95 %.');if(tol(v,1.2,0.002))return no('μ + 2σ lässt links 97,7 %. Für genau 95 % braucht man das Quantil.');return no('Noch nicht. P(X ≤ t) = 0,95.')},
 hints:['„Von 95 % nicht überschritten“: P(X ≤ t) = 0,95.','GeoGebra: InversNormal(0.9, 0.15, 0.95).'],sol:'t ≈ 1,15 s',expl:'Gesucht ist das 95-%-Quantil: 0,9 + 1,645 · 0,15 ≈ 1,15 s.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['InversNormal(0.9, 0.15, 0.95)','1.1467']],['InversNormal liefert die Stelle zu einer Fläche links.'])}]},
{id:'28b1',label:'b1',type:'open',gk:'WS 3.4',rows:3,ph:'z. B. Die Glocke von Gruppe B ist …',
 q:'<b>b)</b> In einer zweiten Gruppe B ist die Reaktionszeit annähernd normalverteilt mit μ = 0,9 s und σ = 0,25 s.<br><br><b>1)</b> Beschreiben Sie, wie sich der Graph der Dichtefunktion von Gruppe B von dem der ersten Gruppe unterscheidet.',
 rub:{min:6,need:2,crit:[{t:'breiter',any:[/breiter|flacher\s*und\s*breiter|weiter\s*gestreut|mehr\s*gestreut|auseinander/i]},{t:'niedriger (flacher)',any:[/niedriger|flacher|tiefer|kleiner\w*\s*(hoch|maximum|gipfel)|weniger\s*hoch/i]}],
  flags:[{re:/verschoben|nach\s*rechts|nach\s*links/i,msg:'μ ist in beiden Gruppen 0,9. Der Gipfel liegt an derselben Stelle.'}]},
 hints:['Gleiches μ: Gipfel an derselben Stelle.','Größeres σ bei gleicher Fläche 1.'],sol:'Der Graph von Gruppe B hat den Hochpunkt an derselben Stelle (0,9), ist aber breiter und niedriger.',expl:'Gleicher Erwartungswert heißt: Gipfel bei 0,9. Größere Standardabweichung heißt: Die Glocke ist breiter. Weil die Fläche immer 1 ist, muss sie dafür niedriger sein.',
 walk:()=>[{t:'Grafik',html:'<h3>Zwei Glocken</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0.2,x1:1.6,y0:0,y1:2.9,l:20,b:34});const go=()=>anim(1400,k=>{let s=ln(pl.sx(0.2),pl.sy(0),pl.sx(1.6),pl.sy(0),TX,1.5)+[0.4,0.6,0.8,1,1.2,1.4].map(v=>T(pl.sx(v),pl.sy(0)+20,String(v).replace('.',','),TX,{a:'middle',fs:12})).join('');const e=0.2+1.4*Math.min(1,k*1.3);s+='<path d="'+pl.path(x=>npdf(x,0.9,0.15),0.2,e,160)+'" fill="none" stroke="'+WH+'" stroke-width="3"/>';if(k>.45)s+='<path d="'+pl.path(x=>npdf(x,0.9,0.25),0.2,0.2+1.4*Math.min(1,(k-.45)*2.4),160)+'" fill="none" stroke="'+AM+'" stroke-width="3"/>';if(k>.9)s+=T(pl.sx(1.08),pl.sy(2.5),'erste Gruppe',WH,{fs:13})+T(pl.sx(1.25),pl.sy(1.2),'Gruppe B',AM,{fs:13,w:700});el.innerHTML=SV('Zwei Glocken mit gleichem μ',s)});go();return go}}]},
{id:'28c1',label:'c1',type:'input',gk:'WS 3.2',
 q:'<b>c)</b> In der ersten Gruppe werden 10 Personen zufällig ausgewählt. Die Reaktionszeiten sind voneinander unabhängig.<br><br><b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass mindestens 1 dieser 10 Personen eine Reaktionszeit von mehr als 1,2 s hat.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'P')],
 grade:a=>{const v=pct((a.v||[])[0]);if(tol(v,0.2056,0.004))return ok('Richtig: 1 – 0,977<sup>10</sup> ≈ 0,206.');if(tol(v,0.2275,0.004))return no('10 · 0,023 ist nur eine grobe Näherung. „Mindestens 1“ rechnet man über das Gegenereignis.');if(tol(v,0.7944,0.004))return no('Das ist die Wahrscheinlichkeit, dass keine Person langsamer als 1,2 s reagiert.');return no('Noch nicht. Gegenereignis: alle 10 höchstens 1,2 s.')},
 hints:['p = P(X &gt; 1,2) ≈ 0,0228 aus a1.','P(mindestens 1) = 1 – (1 – p)<sup>10</sup>.'],sol:'1 – (1 – 0,0228)<sup>10</sup> ≈ 0,206',expl:'Die Anzahl der langsamen Personen ist binomialverteilt mit n = 10 und p ≈ 0,0228. Über das Gegenereignis „niemand ist langsamer als 1,2 s“ ergibt sich rund 20,6 %.',
 walk:()=>[{t:'Händisch',html:'<h3>Gegenereignis</h3>'+HANDBTNS,fig:handStep([['p ≈ 0,0228','aus a1'],['P(keiner) = 0,9772<sup>10</sup> ≈ 0,794',''],['P(mindestens 1) ≈ 0,206','']])}]}
]});

/* ================= 29 Akkulaufzeit ================= */
T2.push({nr:29,teil:2,own:true,title:'Smartphone-Akkus',intro:'Ein Hersteller testet die Akkulaufzeit zweier Smartphone-Modelle bei Dauerbetrieb. Die Laufzeit (in h) ist bei Modell A annähernd normalverteilt mit μ<sub>A</sub> = 24 h und σ<sub>A</sub> = 2,5 h, bei Modell B mit μ<sub>B</sub> = 22 h und σ<sub>B</sub> = 1 h.',items:[
{id:'29a1',label:'a1',type:'input',gk:'WS 3.5',
 q:'<b>a)</b> <b>1)</b> Berechnen Sie die Wahrscheinlichkeit, dass die Laufzeit eines zufällig ausgewählten Smartphones von Modell A zwischen 20 h und 26 h liegt.',
 fields:[IN('<span class="b6">P ≈</span>','',100,'P')],
 grade:a=>{const v=pct((a.v||[])[0]);if(tol(v,0.7333,0.0015))return ok('Richtig: P(20 ≤ X ≤ 26) ≈ 0,733.');if(tol(v,0.7881,0.0015))return no('Das ist P(X ≤ 26). Links von 20 muss noch weg.');return no('Noch nicht. Normal(24, 2.5, 26) – Normal(24, 2.5, 20).')},
 hints:['Fläche zwischen 20 und 26.','GeoGebra: Normal(24, 2.5, 26) – Normal(24, 2.5, 20).'],sol:'P(20 ≤ X ≤ 26) ≈ 0,733',expl:'Links von 26 liegen rund 78,8 %, links von 20 rund 5,5 %. Dazwischen sind es 73,3 %.',
 walk:()=>[{t:'Grafik',html:'<h3>Fläche zwischen 20 und 26</h3>'+RP,fig:el=>bell(el,{m:24,s:2.5,x0:16,x1:32,y1:0.19,ticks:[16,18,20,22,24,26,28,30],areas:[[20,26,CY,'≈ 0,733',23,0.05]],marks:[[20,'20'],[26,'26']],lab:'Glocke mit Fläche von 20 bis 26'})},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['Normal(24, 2.5, 26) - Normal(24, 2.5, 20)','0.7333']],['Fläche bis 26 minus Fläche bis 20.'])}]},
{id:'29a2',label:'a2',type:'input',gk:'WS 3.5',
 q:'Der Hersteller will für Modell A eine Mindestlaufzeit angeben, die von 99 % der Geräte erreicht wird.<br><br><b>2)</b> Ermitteln Sie diese Mindestlaufzeit.',
 fields:[IN('','h',90,'Mindestlaufzeit')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,18.18,0.03))return ok('Richtig: rund 18,2 h.');if(tol(v,29.82,0.03))return no('Das ist das 99-%-Quantil. Die Mindestlaufzeit soll von 99 % überschritten werden: links bleibt 1 %.');if(tol(v,16.5,0.05))return no('μ – 3σ lässt links nur 0,13 %. Für genau 1 % braucht man das Quantil.');return no('Noch nicht. P(X ≤ t) = 0,01.')},
 hints:['99 % erreichen sie: links davon bleibt 1 %.','GeoGebra: InversNormal(24, 2.5, 0.01).'],sol:'rund 18,2 h',expl:'Gesucht ist das 1-%-Quantil: 24 – 2,326 · 2,5 ≈ 18,2 h.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['InversNormal(24, 2.5, 0.01)','18.18']],['1 % links, 99 % rechts.'])}]},
{id:'29b1',label:'b1',type:'input',gk:'WS 3.5',pm:'[0 / ½ / 1 P.]',
 q:'<b>b)</b> <b>1)</b> Berechnen Sie für beide Modelle die Wahrscheinlichkeit, dass die Laufzeit mindestens 21 h beträgt.',
 fields:[IN('Modell A: P ≈','',90,'P A'),IN('Modell B: P ≈','',90,'P B')],
 grade:a=>{const x=pct((a.v||[])[0]),y=pct((a.v||[])[1]),A=tol(x,0.8849,0.0015),B=tol(y,0.8413,0.0015);if(A&&B)return ok('Richtig: A ≈ 0,885, B ≈ 0,841.');if(A)return half('Modell A stimmt. Bei B: 21 = μ<sub>B</sub> – σ<sub>B</sub>, rechts davon rund 84 %.');if(B)return half('Modell B stimmt. Bei A: 1 – Normal(24, 2.5, 21).');return no('Noch nicht. Jeweils die Fläche rechts von 21.')},
 hints:['„Mindestens 21“: Fläche rechts von 21.','Modell B: 21 = 22 – 1 = μ – σ.'],sol:'Modell A: ≈ 0,885, Modell B: ≈ 0,841',expl:'Bei A liegt 21 1,2σ unter μ, rechts davon 88,5 %. Bei B liegt 21 genau σ unter μ, rechts davon 84,1 %.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['1 - Normal(24, 2.5, 21)','0.8849'],['1 - Normal(22, 1, 21)','0.8413']],['Gleiche Grenze, zwei Glocken.'])}]},
{id:'29b2',label:'b2',type:'open',gk:'WS 3.4',rows:3,ph:'z. B. Bei Modell B ist σ …',
 q:'Bei Modell A beträgt die Wahrscheinlichkeit für eine Laufzeit von mindestens 26 h rund 21 %, bei Modell B nur rund 0,003 %.<br><br><b>2)</b> Begründen Sie anhand der Parameter, warum dieser Unterschied so groß ist.',
 rub:{min:8,need:2,crit:[{t:'σ von B ist klein: Laufzeiten liegen eng um 22',any:[/(σ|sigma|standardabweichung|streuung)[^.]{0,40}(klein|gering|niedrig|nur\s*1)|(eng|knapp|nahe)\s*(um|bei|an)\s*(22|μ|dem\s*erwartungswert)|streut\s*(kaum|wenig)/i]},{t:'26 liegt bei B weit vom Erwartungswert weg (4σ), bei A nahe (0,8σ)',any:[/4\s*(σ|sigma|standardabweichung)|vier\s*standardabweichung|(26|4\s*h)[^.]{0,60}(weit|entfernt|über)|μ\s*von\s*b[^.]{0,30}(kleiner|niedriger|22)|erwartungswert[^.]{0,40}(kleiner|niedriger|22)/i]}],
  flags:[{re:/zufall|messfehler/i,msg:'Der Unterschied folgt aus μ und σ, nicht aus Zufall.'}]},
 hints:['Wie viele Standardabweichungen liegt 26 jeweils über μ?','A: (26 – 24) : 2,5 = 0,8; B: (26 – 22) : 1 = 4.'],sol:'Bei Modell B ist σ klein (1 h), die Laufzeiten liegen eng um 22 h. 26 h liegt dort 4 Standardabweichungen über μ, bei A nur 0,8.',expl:'Entscheidend ist, wie viele Standardabweichungen die Grenze vom Erwartungswert entfernt ist. Bei B liegt 26 weit draußen in der flachen Randzone der schmalen Glocke, bei A noch nah am Gipfel der breiten.',
 walk:()=>[{t:'Händisch',html:'<h3>Abstand in Standardabweichungen</h3>'+HANDBTNS,fig:handStep([['A: (26 – 24) : 2,5 = 0,8','0,8σ über μ'],['B: (26 – 22) : 1 = 4','4σ über μ'],['jenseits von 4σ fast nichts','≈ 0,003 %']])}]}
]});

/* ================= 30 Mathematiktest ================= */
T2.push({nr:30,teil:2,own:true,title:'Mathematiktest',intro:'An einem österreichweiten Mathematiktest nehmen sehr viele Schülerinnen und Schüler teil. Die erreichte Punktzahl X ist annähernd normalverteilt mit μ = 62 und σ = 12. Modellhaft werden die Punktzahlen als stetig angenommen.',items:[
{id:'30a1',label:'a1',type:'input',gk:'WS 3.5',
 q:'<b>a)</b> <b>1)</b> Berechnen Sie, wie viel Prozent der Teilnehmenden mindestens 80 Punkte erreichen.',
 fields:[IN('rund','%',80,'Prozent')],
 grade:a=>{const t=String((a.v||[])[0]||'');let v=vF(t.replace('%',''));if(v<1&&v>0)v*=100;if(tol(v,6.68,0.15))return ok('Richtig: rund 6,7 %.');if(tol(v,93.32,0.15))return no('Das sind die Teilnehmenden unter 80 Punkten.');return no('Noch nicht. 1 – Normal(62, 12, 80).')},
 hints:['Fläche rechts von 80.','80 = μ + 1,5σ.'],sol:'rund 6,7 %',expl:'80 liegt 1,5 Standardabweichungen über μ. Rechts davon liegen rund 6,7 %.',
 walk:()=>[{t:'Grafik',html:'<h3>Fläche rechts von 80</h3>'+RP,fig:el=>bell(el,{m:62,s:12,x0:20,x1:104,y1:0.038,ticks:[26,38,50,62,74,86,98],areas:[[80,104,CY,'≈ 6,7 %',90,0.006]],marks:[[80,'80']],lab:'Glocke mit Fläche rechts von 80'})},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['1 - Normal(62, 12, 80)','0.0668']],['Rund 6,7 %.'])}]},
{id:'30a2',label:'a2',type:'input',gk:'WS 3.5',
 q:'Die Grenze g für „bestanden“ wird so festgelegt, dass 85 % der Teilnehmenden bestehen.<br><br><b>2)</b> Ermitteln Sie g.',
 fields:[IN('<span class="b6">g ≈</span>','Punkte',80,'g')],
 grade:a=>{const v=vF((a.v||[])[0]);if(tol(v,49.56,0.1))return ok('Richtig: g ≈ 49,6 Punkte.');if(tol(v,74.44,0.1))return no('Das ist das 85-%-Quantil: Nur 15 % liegen darüber. Bestehen sollen 85 %, links bleiben 15 %.');if(tol(v,50,0.1))return no('μ – σ lässt rechts rund 84 %. Für genau 85 % braucht man das Quantil.');return no('Noch nicht. P(X ≥ g) = 0,85, also P(X &lt; g) = 0,15.')},
 hints:['85 % rechts von g, 15 % links.','GeoGebra: InversNormal(62, 12, 0.15).'],sol:'g ≈ 49,6 Punkte',expl:'Gesucht ist das 15-%-Quantil: 62 – 1,036 · 12 ≈ 49,6.',
 walk:()=>[{t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['InversNormal(62, 12, 0.15)','49.56']],['15 % links von g.'])}]},
{id:'30b1',label:'b1',type:'open',gk:'WS 3.4',rows:3,ph:'z. B. In Gruppe … ist der Anteil größer, weil …',
 q:'<b>b)</b> In einer Teilgruppe G ist die Punktzahl annähernd normalverteilt mit μ = 58 und σ = 6.<br><br><b>1)</b> Begründen Sie ohne Rechnung, ob der Anteil mit mindestens 80 Punkten in der Gesamtgruppe oder in der Teilgruppe G größer ist.',
 rub:{min:8,need:2,crit:[{t:'in der Gesamtgruppe größer',any:[/gesamt\w*[^.]{0,60}(größer|mehr|höher)|(größer|mehr|höher)[^.]{0,60}gesamt|in\s*g\s*(ist\s*er\s*)?(kleiner|geringer)|teilgruppe[^.]{0,40}(kleiner|geringer|weniger)/i]},{t:'Gesamtgruppe hat größeres μ und größeres σ (80 liegt bei G viel weiter draußen)',any:[/(μ|mittel|erwartungswert)[^.]{0,60}(größer|höher|62)|(σ|sigma|standardabweichung|streu)[^.]{0,60}(größer|höher|breiter|12)|(3[,.]6|3[,.]67|1[,.]5)\s*(σ|sigma|standardabweichung)/i,/(mittel\w*|erwartungswert|μ)[^.]{0,30}(58|kleiner|niedriger)|(streu\w*|σ|sigma|standardabweichung)[^.]{0,25}(nur\s*6|kleiner|geringer)/i]}],
  flags:[]},
 hints:['Wo liegt der Gipfel, wie breit ist die Glocke?','Abstand von 80 zu μ in Standardabweichungen.'],sol:'In der Gesamtgruppe, denn dort ist μ größer und die Streuung größer. 80 liegt dort 1,5σ über μ, in G fast 3,7σ.',expl:'Die Gesamtgruppe hat den Gipfel weiter rechts und eine breitere Glocke. Beides macht den rechten Rand ab 80 dicker. In G ist der Anteil verschwindend klein (rund 0,01 %).',
 walk:()=>[{t:'Händisch',html:'<h3>Abstand in Standardabweichungen</h3>'+HANDBTNS,fig:handStep([['Gesamt: (80 – 62) : 12 = 1,5',''],['G: (80 – 58) : 6 ≈ 3,7',''],['Gesamtgruppe: größerer Anteil','≈ 6,7 % gegen ≈ 0,01 %']])}]},
{id:'30b2',label:'b2',type:'lueck',gk:'WS 3.4',pm:'[0 / ½ / 1 P.]',
 q:'Die Dichtefunktion der Gesamtgruppe heißt f, die der Teilgruppe G heißt g.<br><br><b>2)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Der Hochpunkt des Graphen von g liegt {1} der Hochpunkt des Graphen von f, und die Wendestellen von g liegen bei {2}.',
 g1:['links von und höher als','links von und tiefer als','rechts von und höher als'],g2:['52 und 64','46 und 70','56 und 60'],ans:[0,0],
 hints:['μ<sub>G</sub> = 58 &lt; 62, σ<sub>G</sub> = 6 &lt; 12.','Wendestellen bei μ ± σ.'],sol:'(1) links von und höher als, (2) 52 und 64',expl:'g hat den Gipfel bei 58, also links von 62. Weil g nur halb so breit ist, ist der Gipfel doppelt so hoch. Die Wendestellen liegen bei 58 ± 6.',
 walk:()=>[{t:'Händisch',html:'<h3>Parameter vergleichen</h3>'+HANDBTNS,fig:handStep([['Gipfel: 58 &lt; 62','links'],['σ = 6 &lt; 12','schmaler, also höher'],['Wendestellen 58 ± 6','52 und 64']])}]}
]});

window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['nv-2027']={id:'nv-2027',date:'ab Mai 2027',kind:'OpenMath-Übungsaufgaben',own:true,tasks:[].concat(window.T1_NV.map(t=>Object.assign(t,{teil:1})),T2)};
})();
