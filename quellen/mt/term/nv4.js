/* Maturatrainer · OpenMath-Übungsaufgaben zur Normalverteilung, Teil 1, zweite Serie (N13–N30). Eigene Aufgaben, keine Originalaufgaben. */
(function(){
const {fr,sqrt,vec,P,num,expr,fmt}=OM;
const {cv,ok,no,half,IN,ARW,svgPt,binom}=PK;
const INK='#1F2A44',PEN='#1F4FBF',GRID='rgba(31,42,68,.16)',OKC='#2E8B57';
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

const nP=s=>num(String(s||'').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,''));
const npdf=(x,m,s)=>Math.exp(-0.5*Math.pow((x-m)/s,2))/(s*Math.sqrt(2*Math.PI));
const NV1=' <span class="b6" style="font-size:12px;opacity:.75">[1 aus 5]</span>',NV2=' <span class="b6" style="font-size:12px;opacity:.75">[2 aus 5]</span>';
/* Dichtekurve(n) mit x-Achse, Ticks und optionaler Fläche */
function nfig(o){const W=o.W||340,H=o.H||190,pl=P({W,H,x0:o.x0,x1:o.x1,y0:0,y1:o.y1,l:14,r:14,t:14,b:30});let s='';
  if(o.shade)o.shade.forEach(([a,b,c])=>{const m=o.curves[0];let d='M'+pl.sx(a).toFixed(1)+' '+pl.sy(0).toFixed(1);for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;d+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(npdf(x,m.m,m.s)).toFixed(1)}s+='<path d="'+d+' L'+pl.sx(b).toFixed(1)+' '+pl.sy(0).toFixed(1)+' Z" fill="'+(c||'rgba(31,42,68,.25)')+'"/>'});
  s+=ln(pl.sx(o.x0),pl.sy(0),pl.sx(o.x1),pl.sy(0),INK,1.3);(o.ticks||[]).forEach(v=>s+=ln(pl.sx(v),pl.sy(0)-3,pl.sx(v),pl.sy(0)+3,INK,1)+tx(pl.sx(v),pl.sy(0)+15,String(v).replace('.',','),{a:'middle',fs:10}));
  o.curves.forEach(c=>{s+='<path d="'+pl.path(x=>npdf(x,c.m,c.s),o.x0,o.x1,200)+'" fill="none" stroke="'+(c.c||INK)+'" stroke-width="2"'+(c.da?' stroke-dasharray="6 4"':'')+'/>';if(c.lab)s+=tx(pl.sx(c.lx),pl.sy(c.ly),c.lab,{it:1,fs:12})});
  (o.dots||[]).forEach(([x])=>{const c=o.curves[0];s+='<circle cx="'+pl.sx(x).toFixed(1)+'" cy="'+pl.sy(npdf(x,c.m,c.s)).toFixed(1)+'" r="4" fill="'+INK+'"/>'});
  if(o.xl)s+=tx(W-12,pl.sy(0)-6,o.xl,{a:'end',fs:10});
  return box(W,H,s,o.label||'Dichtefunktion einer Normalverteilung')}

const T1=window.T1_NV;
const tol=(v,x,e)=>!isNaN(v)&&Math.abs(v-x)<=e;
const NO={l:14,r:14,t:14,b:30};
/* Achse antippen: Glocke mit Ticks, gesetzte Marken */
function axfig(o,marks,sol){const W=o.W||340,H=o.H||190,pl=P(Object.assign({W,H,x0:o.x0,x1:o.x1,y0:0,y1:o.y1},NO));let s='';
  (o.ticks||[]).forEach(v=>s+=ln(pl.sx(v),pl.sy(0)-3,pl.sx(v),pl.sy(0)+3,INK,1)+tx(pl.sx(v),pl.sy(0)+15,String(v).replace('.',','),{a:'middle',fs:10}));
  s+=ln(pl.sx(o.x0),pl.sy(0),pl.sx(o.x1),pl.sy(0),INK,1.3)+'<path d="'+pl.path(x=>npdf(x,o.m,o.s),o.x0,o.x1,200)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+(o.xl?tx(W-12,pl.sy(0)-6,o.xl,{a:'end',fs:10}):'');
  (sol||[]).forEach(x=>s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(npdf(x,o.m,o.s)),OKC,2.4)+'<circle cx="'+pl.sx(x)+'" cy="'+pl.sy(0)+'" r="5" fill="'+OKC+'"/>');
  (marks||[]).forEach(x=>s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(npdf(x,o.m,o.s)),PEN,2,'5 4')+'<circle cx="'+pl.sx(x)+'" cy="'+pl.sy(0)+'" r="5" fill="'+PEN+'"/>');
  return {svg:'<svg viewBox="0 0 '+W+' '+H+'" style="max-width:'+W+'px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="'+(o.label||'Dichtefunktion')+'">'+s+'</svg>',ix:px=>o.x0+(px-NO.l)/(W-NO.l-NO.r)*(o.x1-o.x0)}}
function axWidget(o,n){return function(el,a,ch,lock){const draw=()=>{const F=axfig(o,a.m);el.innerHTML=F.svg+(lock?'':'<div class="wbtns"><button type="button" data-r>Markierung löschen</button></div>');if(lock)return;const svg=el.querySelector('svg');svg.style.cursor='crosshair';
  svg.onpointerdown=e=>{const q=svgPt(svg,e),x=Math.round(F.ix(q[0])/o.snap)*o.snap;if(x<o.x0||x>o.x1)return;let m=(a.m||[]).slice();if(m.length>=n)m=[];m.push(+x.toFixed(4));a.m=m.sort((u,v)=>u-v);ch();draw()};el.querySelector('[data-r]').onclick=()=>{a.m=[];ch();draw()}};draw()}}
const mini=(m,s)=>{const W=150,H=74,pl=P({W,H,x0:43,x1:57,y0:0,y1:0.42,l:6,r:6,t:6,b:16});let q=ln(pl.sx(43),pl.sy(0),pl.sx(57),pl.sy(0),INK,1)+[44,46,48,50,52,54,56].map(v=>ln(pl.sx(v),pl.sy(0)-2,pl.sx(v),pl.sy(0)+2,INK,1)+(v%4===2?'':tx(pl.sx(v),pl.sy(0)+12,v,{a:'middle',fs:8}))).join('')+'<path d="'+pl.path(x=>npdf(x,m,s),43,57,120)+'" fill="none" stroke="'+INK+'" stroke-width="1.8"/>';return sv(W,H,q)};

/* 13 */
T1.push({nr:13,title:'Breitere Glocke',items:[{id:'N13',type:'mc',gk:'WS 3.4',
 q:'Die Zufallsvariable X ist normalverteilt mit dem Erwartungswert μ und der Standardabweichung σ. Die Standardabweichung wird vergrößert, μ bleibt gleich.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf den Graphen der Dichtefunktion von X dann zutreffen.',
 opts:['Der Hochpunkt des Graphen liegt tiefer als vorher.','Der Inhalt der Fläche unter dem Graphen bleibt gleich groß.','Der Hochpunkt des Graphen verschiebt sich nach rechts.','Der Graph wird schmaler.','Die Wendestellen rücken näher an μ heran.'],right:[0,1],
 hints:['Die Gesamtfläche ist immer 1.','Breiter bei gleicher Fläche heißt: flacher.'],sol:'Der Hochpunkt liegt tiefer; die Fläche bleibt gleich.',
 expl:'Die Fläche unter jeder Dichte ist 1. Wird die Glocke breiter, muss sie deshalb niedriger werden. Der Gipfel bleibt über μ, und die Wendestellen bei μ ± σ wandern nach außen.'}]});

/* 14 */
const O14={m:12,s:3,x0:2,x1:22,y1:0.15,ticks:[4,6,8,10,12,14,16,18,20],snap:0.5,xl:'x in min',label:'Dichte der Wartezeit'};
T1.push({nr:14,title:'Wartezeit an der Kassa',items:[{id:'N14',gk:'WS 3.4',
 q:'Die Wartezeit X (in min) an einer Supermarktkassa ist annähernd normalverteilt mit μ = 12 min und σ = 3 min. Die nachstehende Abbildung zeigt den Graphen der zugehörigen Dichtefunktion.<br><br><b>Aufgabenstellung:</b><br>Markieren Sie auf der x-Achse die rechte Wendestelle des Graphen. <span style="opacity:.7">(Stelle auf der Achse antippen.)</span>',
 widget:axWidget(O14,1),
 grade:a=>{const m=a.m||[];if(!m.length)return no('Tippen Sie auf die x-Achse.');const x=m[0];if(x===15)return ok('Richtig: Die Wendestellen liegen bei μ ± σ, rechts also bei 15.');if(x===9)return no('Das ist die linke Wendestelle.');if(x===12)return no('Bei μ liegt der Hochpunkt, keine Wendestelle.');if(x===18)return no('Das ist μ + 2σ. Die Wendestelle liegt eine Standardabweichung neben μ.');return no('Noch nicht. Die Wendestellen der Glocke liegen bei μ ± σ.')},
 hints:['Wendestellen der Glocke: μ – σ und μ + σ.','12 + 3.'],sol:'x = 15 (μ + σ)',solFig(d){d.innerHTML=axfig(O14,null,[15]).svg},
 expl:'Links und rechts vom Gipfel wechselt die Glocke an den Stellen μ ± σ von „gekrümmt wie ein Dach“ zu „gekrümmt wie eine Schüssel“. Das sind 9 und 15.'}]});

/* 15 */
T1.push({nr:15,title:'Parameter ablesen',items:[{id:'N15',type:'input',gk:'WS 3.4',pm:'[0 / ½ / 1 P.]',
 q:'Die nachstehende Abbildung zeigt den Graphen der Dichtefunktion einer normalverteilten Zufallsvariablen X. Die Wendepunkte des Graphen sind markiert.'+nfig({x0:2,x1:14,y1:0.32,ticks:[3,4,5,6,7,8,9,10,11,12,13],curves:[{m:8,s:1.5}],dots:[[6.5],[9.5]],label:'Glocke mit markierten Wendepunkten'})+'<b>Aufgabenstellung:</b><br>Geben Sie den Erwartungswert μ und die Standardabweichung σ von X an.',
 fields:[IN('<span class="b6">μ =</span>','',60,'mu'),IN('<span class="b6">σ =</span>','',60,'sigma')],
 grade:a=>{const m=nP((a.v||[])[0]),s=nP((a.v||[])[1]),A=tol(m,8,0.05),B=tol(s,1.5,0.1);if(A&&B)return ok('Richtig: μ = 8, σ = 1,5.');if(A&&tol(s,3,0.1))return half('μ stimmt. 3 ist der Abstand der beiden Wendestellen, σ ist die Hälfte davon.');if(A)return half('μ stimmt. σ ist der Abstand von μ zu einer Wendestelle.');if(B)return half('σ stimmt. μ liegt unter dem Hochpunkt.');return no('Noch nicht. μ unter dem Gipfel, σ = Abstand Gipfel – Wendestelle.')},
 hints:['μ steht unter dem Hochpunkt.','σ ist der Abstand von μ zu einer Wendestelle.'],sol:'μ = 8, σ = 1,5',
 expl:'Der Gipfel liegt über 8. Die Wendestellen bei 6,5 und 9,5 sind je 1,5 von μ entfernt, das ist σ.'}]});

/* 16 */
T1.push({nr:16,title:'Welche Glocke passt?',items:[{id:'N16',type:'mc',gk:'WS 3.4',grid:true,
 q:'Die Zufallsvariable X ist normalverteilt mit μ = 50 und σ = 2.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie denjenigen Graphen an, der die Dichtefunktion von X darstellt. Alle Graphen sind im selben Maßstab gezeichnet.',
 opts:[mini(50,4),mini(46,2),mini(50,2),mini(50,1),mini(54,2)],right:[2],
 hints:['Der Gipfel liegt bei μ = 50.','Die Wendestellen liegen bei 48 und 52.'],sol:'die Glocke mit Gipfel bei 50, die bei 48 und 52 umbiegt',
 expl:'Zwei Glocken haben den Gipfel bei 50. Die breitere hat σ = 4 (Wendestellen 46 und 54), die schmalere σ = 1. Nur bei der mittleren liegen die Wendestellen bei 48 und 52.'}]});

/* 17 */
T1.push({nr:17,title:'Symmetrie',items:[{id:'N17',type:'lueck',gk:'WS 3.4',pm:'[0 / ½ / 1 P.]',
 q:'Die Zufallsvariable X ist normalverteilt mit dem Erwartungswert μ. Die Zahl a ist positiv.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Wahrscheinlichkeit P(X ≤ μ – a) ist {1} P(X ≥ μ + a), und P(X ≤ μ) ist gleich {2}.',
 g1:['kleiner als','gleich','größer als'],g2:['0','0,5','1'],ans:[1,1],
 hints:['Die Glocke ist symmetrisch zur Geraden x = μ.','Links von μ liegt die halbe Fläche.'],sol:'(1) gleich, (2) 0,5',
 expl:'Die Glocke ist spiegelbildlich zu x = μ. Die Fläche links von μ – a ist so groß wie die Fläche rechts von μ + a, und links von μ liegt genau die Hälfte.'}]});

/* 18 */
T1.push({nr:18,title:'Akkulaufzeit',items:[{id:'N18',type:'input',gk:'WS 3.5',
 q:'Die Laufzeit X (in min) eines Akkus für Akkuschrauber ist annähernd normalverteilt mit μ = 600 min und σ = 40 min.<br><br><b>Aufgabenstellung:</b><br>Geben Sie mithilfe der σ-Regeln näherungsweise an, wie viel Prozent der Akkus eine Laufzeit von weniger als 560 min haben.',
 fields:[IN('rund','%',70,'Prozent')],
 grade:a=>{const t=String((a.v||[])[0]||'');let v=nP(t.replace('%',''));if(v<1&&v>0)v*=100;if(v>=15.5&&v<=16.5)return ok('Richtig: rund 16 % (genau 15,9 %).');if(tol(v,68,1))return no('68 % liegen zwischen 560 und 640. Links davon bleibt die Hälfte vom Rest.');if(tol(v,32,1))return no('32 % liegen außerhalb von μ ± σ, links und rechts zusammen. Gefragt ist nur links.');if(tol(v,84,1))return no('Das sind die Akkus mit mehr als 560 min.');return no('Noch nicht. 560 = μ – σ. Außerhalb von μ ± σ liegen 32 %.')},
 hints:['560 = 600 – 40 = μ – σ.','Außerhalb von μ ± σ liegen rund 32 %, auf jeder Seite die Hälfte.'],sol:'rund 16 %',
 expl:'560 liegt genau eine Standardabweichung unter μ. In μ ± σ liegen rund 68 %, die übrigen 32 % teilen sich auf beide Seiten auf. Links von 560 liegen also rund 16 %.'}]});

/* 19 */
T1.push({nr:19,title:'Neugeborene',items:[{id:'N19',type:'input',gk:'WS 3.5',
 q:'Die Körperlänge X (in cm) von Neugeborenen ist annähernd normalverteilt mit μ = 50 cm und σ = 2 cm.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit, dass ein zufällig ausgewähltes Neugeborenes zwischen 47 cm und 52 cm lang ist.',
 fields:[IN('<span class="b6">P ≈</span>','',90,'P')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,0.7745,0.0015))return ok('Richtig: P(47 ≤ X ≤ 52) ≈ 0,775.');if(tol(v,0.8413,0.0015))return no('Das ist nur P(X ≤ 52). Die Fläche links von 47 muss noch weg.');if(tol(v,0.0668,0.0015))return no('Das ist P(X ≤ 47). Gesucht ist die Fläche zwischen 47 und 52.');if(tol(v,0.68,0.01))return no('Das Intervall ist nicht symmetrisch um μ, die σ-Regel passt hier nicht.');return no('Noch nicht. P(X ≤ 52) – P(X ≤ 47).')},
 hints:['Fläche zwischen 47 und 52.','GeoGebra: Normal(50, 2, 52) – Normal(50, 2, 47).'],sol:'P(47 ≤ X ≤ 52) ≈ 0,775',
 expl:'Die Fläche links von 52 ist rund 0,841, links von 47 rund 0,067. Dazwischen liegen 0,775. Rund drei von vier Neugeborenen sind zwischen 47 und 52 cm lang.'}]});

/* 20 */
T1.push({nr:20,title:'Paketdienst',items:[{id:'N20',type:'input',gk:'WS 3.5',
 q:'Die Masse X (in kg) von Paketen eines Versandhändlers ist annähernd normalverteilt mit μ = 4,2 kg und σ = 0,8 kg. Pakete mit mehr als 5,5 kg kosten einen Zuschlag.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie, wie viel Prozent der Pakete einen Zuschlag kosten.',
 fields:[IN('rund','%',70,'Prozent')],
 grade:a=>{const t=String((a.v||[])[0]||'');let v=nP(t.replace('%',''));if(v<1&&v>0)v*=100;if(tol(v,5.21,0.15))return ok('Richtig: rund 5,2 %.');if(tol(v,94.79,0.15))return no('Das ist der Anteil ohne Zuschlag.');return no('Noch nicht. Gesucht ist P(X &gt; 5,5).')},
 hints:['Zuschlag: Fläche rechts von 5,5.','GeoGebra: 1 – Normal(4.2, 0.8, 5.5).'],sol:'rund 5,2 %',
 expl:'P(X ≤ 5,5) ≈ 0,948. Rechts davon bleiben rund 0,052, also etwa jedes zwanzigste Paket.'}]});

/* 21 */
T1.push({nr:21,title:'Weitsprung',items:[{id:'N21',type:'input',gk:'WS 3.5',
 q:'Die Sprungweite X (in m) der Teilnehmer eines Weitsprungbewerbs ist annähernd normalverteilt mit μ = 4,6 m und σ = 0,3 m. Für die nächste Runde qualifizieren sich alle, die mindestens d Meter weit springen. Das sollen 90 % der Teilnehmer schaffen.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie d.',
 fields:[IN('<span class="b6">d ≈</span>','m',80,'d')],
 grade:a=>{const v=nP((a.v||[])[0]);if(tol(v,4.216,0.006))return ok('Richtig: d ≈ 4,22 m.');if(tol(v,4.984,0.006))return no('Das ist das 90-%-Quantil: Nur 10 % springen weiter. Hier sollen 90 % weiter springen, links bleiben 10 %.');if(tol(v,4.3,0.01))return no('μ – σ lässt rechts rund 84 %. Für genau 90 % braucht man das Quantil.');return no('Noch nicht. P(X ≥ d) = 0,9, also P(X &lt; d) = 0,1.')},
 hints:['90 % rechts von d heißt 10 % links.','GeoGebra: InversNormal(4.6, 0.3, 0.1).'],sol:'d ≈ 4,22 m',
 expl:'Die Grenze d ist das 10-%-Quantil: Links davon liegen 10 % der Fläche. InversNormal(4.6, 0.3, 0.1) ≈ 4,22.'}]});

/* 22 */
T1.push({nr:22,title:'Bolzen',items:[{id:'N22',type:'input',gk:'WS 3.5',
 q:'Eine Maschine stellt Bolzen her. Der Durchmesser X (in mm) ist annähernd normalverteilt mit μ = 20 mm. Rund 95 % der Bolzen haben einen Durchmesser zwischen 19,8 mm und 20,2 mm.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie die Standardabweichung σ.',
 fields:[IN('<span class="b6">σ ≈</span>','mm',80,'sigma')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v>=0.099&&v<=0.1035)return ok('Richtig: σ ≈ 0,1 mm (mit Technologie 0,102).');if(tol(v,0.2,0.005))return no('0,2 ist der Abstand zur Grenze. Der entspricht 2σ (genauer 1,96σ).');if(tol(v,0.05,0.005))return no('Die Breite des Intervalls ist 0,4 = 4σ, nicht 8σ.');return no('Noch nicht. 95 % liegen in μ ± 2σ.')},
 hints:['σ-Regel: 95 % liegen in μ ± 2σ.','2σ = 0,2.'],sol:'σ ≈ 0,1 mm (genauer 0,102 mm)',
 expl:'Die Grenzen liegen 0,2 mm von μ entfernt. Nach der σ-Regel sind das rund 2σ, also σ ≈ 0,1 mm. Mit 1,96 statt 2 kommt man auf 0,102 mm.'}]});

/* 23 */
T1.push({nr:23,title:'Pizzalieferung',items:[{id:'N23',type:'open',gk:'WS 3.5',rows:2,ph:'z. B. Rund … % der Lieferungen …',
 q:'Die Lieferzeit X (in min) eines Pizzadienstes ist annähernd normalverteilt mit μ = 30 min und σ = 6 min. Es gilt: P(X &gt; 40) ≈ 0,048.<br><br><b>Aufgabenstellung:</b><br>Interpretieren Sie diese Wahrscheinlichkeit im gegebenen Sachzusammenhang.',
 rub:{min:5,need:2,crit:[{t:'rund 4,8 % (etwa jede zwanzigste)',any:[/4[,.]8\s*%|4[,.]8\s*prozent|0[,.]048|(jede|jeder)\s*(20|zwanzigste)|5\s*%/i]},{t:'Lieferung dauert länger als 40 Minuten',any:[/(länger|mehr|über)\s*(als\s*)?40|40\s*min\w*\s*(oder\s*)?(länger|überschr)/i]}],
  flags:[{re:/genau\s*40/i,msg:'Es geht um mehr als 40 Minuten, nicht um genau 40.'},{re:/(höchstens|weniger\s*als|unter)\s*40/i,msg:'0,048 ist die Fläche rechts von 40: länger als 40 Minuten.'}]},
 hints:['Fläche rechts von 40.','0,048 = 4,8 %.'],sol:'Rund 4,8 % der Lieferungen dauern länger als 40 Minuten.',
 expl:'P(X &gt; 40) ist der Anteil der Lieferungen mit mehr als 40 Minuten Lieferzeit. Etwa jede zwanzigste Pizza kommt so spät.'}]});

/* 24 */
T1.push({nr:24,title:'Abfüllung',items:[{id:'N24',type:'zuord',gk:'WS 3.5',
 q:'Die Füllmenge X (in L) von Milchpackungen ist annähernd normalverteilt.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den beiden Anteilen jeweils den passenden Ausdruck aus A bis D zu. <span class="b6" style="font-size:12px;opacity:.75">[2 zu 4]</span>',
 rows:[['Anteil der Packungen mit höchstens 0,98 L','A'],['Anteil der Packungen mit mehr als 1,02 L','C']],
 opts:[['A','P(X ≤ 0,98)'],['B','P(X ≥ 0,98)'],['C','1 – P(X ≤ 1,02)'],['D','P(X ≤ 1,02)']],
 hints:['„Höchstens“ heißt: Fläche links.','„Mehr als“ heißt: Fläche rechts, also 1 minus Fläche links.'],sol:'höchstens 0,98 L → A, &nbsp; mehr als 1,02 L → C',
 expl:'Höchstens 0,98 L ist die Fläche links von 0,98. Mehr als 1,02 L ist die Fläche rechts von 1,02, und die ist 1 minus die Fläche links davon.'}]});

/* 31 */
T1.push({nr:31,title:'Zwei Klassen',items:[{id:'N25',type:'lueck',gk:'WS 3.4',pm:'[0 / ½ / 1 P.]',
 q:'Bei einem Test sind die Punktzahlen in Klasse A annähernd normalverteilt mit μ = 60 und σ = 10, in Klasse B mit μ = 60 und σ = 15.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Der Anteil mit mehr als 80 Punkten ist in Klasse B {1} in Klasse A, der Anteil zwischen 50 und 70 Punkten ist in Klasse B {2} in Klasse A.',
 g1:['kleiner als','gleich groß wie','größer als'],g2:['kleiner als','gleich groß wie','größer als'],ans:[2,0],
 hints:['Größeres σ: breitere, flachere Glocke.','Breiter heißt: mehr am Rand, weniger in der Mitte.'],sol:'(1) größer als, (2) kleiner als',
 expl:'In Klasse B streuen die Punkte stärker. Deshalb liegen mehr Ergebnisse weit außen (über 80) und weniger in der Mitte (50 bis 70).'}]});

/* 32 */
const O32={m:18,s:2.5,x0:10,x1:26,y1:0.19,ticks:[11,12,13,14,15,16,17,18,19,20,21,22,23,24,25],snap:0.5,xl:'x in °C',label:'Dichte der Tageshöchsttemperatur'};
T1.push({nr:32,title:'Tageshöchsttemperatur',items:[{id:'N26',gk:'WS 3.5',
 q:'Die Tageshöchsttemperatur X (in °C) im April ist an einem bestimmten Ort annähernd normalverteilt mit μ = 18 °C und σ = 2,5 °C. Die nachstehende Abbildung zeigt den Graphen der zugehörigen Dichtefunktion.<br><br><b>Aufgabenstellung:</b><br>Markieren Sie auf der x-Achse die Grenzen eines um μ symmetrischen Intervalls, in dem die Tageshöchsttemperatur mit einer Wahrscheinlichkeit von rund 68 % liegt. <span style="opacity:.7">(Zwei Stellen antippen.)</span>',
 widget:axWidget(O32,2),
 grade:a=>{const m=a.m||[];if(m.length<2)return no('Tippen Sie zwei Stellen auf der x-Achse an.');if(m[0]===15.5&&m[1]===20.5)return ok('Richtig: [15,5; 20,5] = μ ± σ.');if(m[0]===13&&m[1]===23)return no('Das ist μ ± 2σ mit rund 95 %.');if(Math.abs(m[0]+m[1]-36)>0.01)return no('Das Intervall soll symmetrisch um 18 liegen.');return no('Noch nicht. Rund 68 % liegen in μ ± σ.')},
 hints:['σ-Regel: 68 % in μ ± σ.','18 ± 2,5.'],sol:'[15,5 °C; 20,5 °C]',solFig(d){d.innerHTML=axfig(O32,null,[15.5,20.5]).svg},
 expl:'In μ ± σ liegen rund 68 % der Werte, hier von 15,5 °C bis 20,5 °C. An diesen Stellen liegen auch die Wendepunkte der Glocke.'}]});

/* 33 */
T1.push({nr:33,title:'Intelligenztest',items:[{id:'N27',type:'input',gk:'WS 3.5',pm:'[0 / ½ / 1 P.]',
 q:'Die Ergebnisse X eines Intelligenztests sind annähernd normalverteilt mit μ = 100 und σ = 15.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie ein um μ symmetrisches Intervall, in dem 80 % der Ergebnisse liegen.',
 fields:[IN('[','',70,'linke Grenze'),IN(';',']',70,'rechte Grenze')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]),A=tol(x,80.78,0.1),B=tol(y,119.22,0.1);if(A&&B)return ok('Richtig: [80,78; 119,22].');if(tol(x,85,0.1)&&tol(y,115,0.1))return no('Das ist μ ± σ mit 68 %. Für 80 % braucht man das Intervall etwas breiter.');if(tol(x,80.78,0.1)||tol(y,119.22,0.1))return half('Eine Grenze stimmt. Die andere liegt gleich weit auf der anderen Seite von 100.');if(tol(x,87.36,0.15)||tol(y,112.64,0.15))return no('Das ist das 20-%- bzw. 80-%-Quantil. Für 80 % in der Mitte bleiben links und rechts je 10 %.');return no('Noch nicht. Links und rechts bleiben je 10 %.')},
 hints:['80 % in der Mitte: links und rechts je 10 %.','GeoGebra: InversNormal(100, 15, 0.1) und InversNormal(100, 15, 0.9).'],sol:'[80,78; 119,22]',
 expl:'Wenn in der Mitte 80 % liegen, bleiben außen 20 %, auf jeder Seite 10 %. Die Grenzen sind das 10-%- und das 90-%-Quantil.'}]});

/* 34 */
T1.push({nr:34,title:'Was sagt f(μ)?',items:[{id:'N28',type:'mc',gk:'WS 3.4',
 q:'Die Funktion f ist die Dichtefunktion einer normalverteilten Zufallsvariablen X mit dem Erwartungswert μ.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die zutreffende Aussage an.',
 opts:['f(μ) ist der größte Funktionswert von f.','f(μ) ist die Wahrscheinlichkeit, dass X den Wert μ annimmt.','f(μ) = 0,5','Der Graph von f schneidet die x-Achse an zwei Stellen.','Der Inhalt der Fläche unter dem Graphen von f hängt von σ ab.'],right:[0],
 hints:['Wo hat die Glocke ihren Gipfel?','Funktionswerte einer Dichte sind Höhen, keine Wahrscheinlichkeiten.'],sol:'f(μ) ist der größte Funktionswert von f.',
 expl:'Die Glocke hat ihren Gipfel über μ. f(μ) ist eine Höhe, keine Wahrscheinlichkeit: Einzelne Werte haben die Wahrscheinlichkeit 0. Die Glocke berührt die x-Achse nie, und die Fläche darunter ist immer 1.'}]});

/* 35 */
T1.push({nr:35,title:'Joghurtbecher',items:[{id:'N29',type:'input',gk:'WS 3.5',pm:'[0 / ½ / 1 P.]',
 q:'Die Füllmenge X (in g) von Joghurtbechern ist annähernd normalverteilt. Es gilt:<br>• P(X ≤ 250) = 0,5<br>• P(X ≤ 256) ≈ 0,84<br><br><b>Aufgabenstellung:</b><br>Geben Sie μ und σ an.',
 fields:[IN('<span class="b6">μ =</span>','g',60,'mu'),IN('<span class="b6">σ ≈</span>','g',60,'sigma')],
 grade:a=>{const m=nP((a.v||[])[0]),s=nP((a.v||[])[1]),A=tol(m,250,0.01),B=s>=5.9&&s<=6.1;if(A&&B)return ok('Richtig: μ = 250 g, σ ≈ 6 g.');if(A&&tol(s,3,0.1))return half('μ stimmt. 256 liegt eine ganze Standardabweichung über μ, nicht eine halbe.');if(A)return half('μ stimmt. 84 % links von 256 heißt: 256 = μ + σ.');if(B)return half('σ stimmt. Links von μ liegt genau die Hälfte.');return no('Noch nicht. P(X ≤ μ) = 0,5 und P(X ≤ μ + σ) ≈ 0,84.')},
 hints:['Links von μ liegt genau die Hälfte der Fläche.','Links von μ + σ liegen rund 50 % + 34 % = 84 %.'],sol:'μ = 250 g, σ ≈ 6 g',
 expl:'Weil die Glocke symmetrisch ist, liegt links von μ genau die Hälfte: μ = 250. Links von μ + σ liegen rund 84 %, also ist 256 = μ + σ und σ ≈ 6.'}]});

/* 36 */
T1.push({nr:36,title:'Flächen vergleichen',items:[{id:'N30',type:'mc',gk:'WS 3.4',
 q:'Die Zufallsvariable X ist normalverteilt mit μ = 10 und σ = 2. In der nachstehenden Abbildung sind zwei Flächenstücke markiert.'+nfig({x0:3,x1:17,y1:0.24,ticks:[4,6,8,10,12,14,16],shade:[[3,7,'rgba(31,79,191,.35)'],[13,17,'rgba(31,79,191,.35)']],curves:[{m:10,s:2}],xl:'x',label:'Glocke mit zwei symmetrischen Randflächen'})+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Die beiden Flächenstücke haben den gleichen Inhalt.','P(X ≤ 7) = P(X ≥ 13)','P(X ≤ 7) + P(X ≥ 13) = 1','P(X ≤ 7) = 1 – P(X ≤ 13) + 0,5','Das linke Flächenstück hat einen größeren Inhalt, weil es näher am Ursprung liegt.'],right:[0,1],
 hints:['7 und 13 liegen gleich weit von μ = 10 entfernt.','Die Glocke ist symmetrisch.'],sol:'gleicher Inhalt; P(X ≤ 7) = P(X ≥ 13)',
 expl:'7 und 13 liegen je 1,5σ von μ entfernt. Wegen der Symmetrie sind die beiden Randflächen gleich groß, je rund 6,7 %. Zusammen ergeben sie bei Weitem nicht 1.'}]});
})();
