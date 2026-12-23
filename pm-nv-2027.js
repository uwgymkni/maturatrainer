/* Maturatrainer · OpenMath-Übungsaufgaben zur Normalverteilung (WS 3.4/3.5, Stil ab Mai 2027), Teil 1. Eigene Aufgaben, keine Originalaufgaben. */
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

const nP=s=>num(String(s||'').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,''));
const npdf=(x,m,s)=>Math.exp(-0.5*Math.pow((x-m)/s,2))/(s*Math.sqrt(2*Math.PI));
const NV1=' <span class="b6" style="font-size:12px;opacity:.75">[1 aus 5]</span>',NV2=' <span class="b6" style="font-size:12px;opacity:.75">[2 aus 5]</span>';
/* Dichtekurve(n) mit x-Achse, Ticks und optionaler Fläche */
function nfig(o){const W=o.W||340,H=o.H||190,pl=P({W,H,x0:o.x0,x1:o.x1,y0:0,y1:o.y1,l:14,r:14,t:14,b:30});let s='';
  if(o.shade)o.shade.forEach(([a,b,c])=>{const m=o.curves[0];let d='M'+pl.sx(a).toFixed(1)+' '+pl.sy(0).toFixed(1);for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;d+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(npdf(x,m.m,m.s)).toFixed(1)}s+='<path d="'+d+' L'+pl.sx(b).toFixed(1)+' '+pl.sy(0).toFixed(1)+' Z" fill="'+(c||'rgba(31,42,68,.25)')+'"/>'});
  s+=ln(pl.sx(o.x0),pl.sy(0),pl.sx(o.x1),pl.sy(0),INK,1.3);(o.ticks||[]).forEach(v=>s+=ln(pl.sx(v),pl.sy(0)-3,pl.sx(v),pl.sy(0)+3,INK,1)+tx(pl.sx(v),pl.sy(0)+15,String(v).replace('.',','),{a:'middle',fs:10}));
  o.curves.forEach(c=>{s+='<path d="'+pl.path(x=>npdf(x,c.m,c.s),o.x0,o.x1,200)+'" fill="none" stroke="'+(c.c||INK)+'" stroke-width="2"'+(c.da?' stroke-dasharray="6 4"':'')+'/>';if(c.lab)s+=tx(pl.sx(c.lx),pl.sy(c.ly),c.lab,{it:1,fs:12})});
  if(o.xl)s+=tx(W-12,pl.sy(0)-6,o.xl,{a:'end',fs:10});
  return box(W,H,s,o.label||'Dichtefunktion einer Normalverteilung')}

/* 1 Glockenkurven vergleichen */
T1.push({nr:1,title:'Zwei Glockenkurven',items:[{id:'N1',type:'lueck',gk:'WS 3.4',pm:'[0 / ½ / 1 P.]',
 q:'Die Zufallsvariablen X<sub>1</sub> und X<sub>2</sub> sind normalverteilt mit den Erwartungswerten μ<sub>1</sub> und μ<sub>2</sub> und den Standardabweichungen σ<sub>1</sub> und σ<sub>2</sub>. In der nachstehenden Abbildung sind die Graphen der zugehörigen Dichtefunktionen f<sub>1</sub> und f<sub>2</sub> dargestellt.'+nfig({x0:0,x1:13,y1:0.42,ticks:[2,4,6,8,10,12],curves:[{m:4,s:1,lab:'f₁',lx:2.6,ly:0.33},{m:7,s:1.6,lab:'f₂',lx:9.2,ly:0.2}],label:'Zwei Dichtefunktionen'})+'<b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im folgenden Satz durch Ankreuzen der jeweils richtigen Satzteile so, dass eine richtige Aussage entsteht.',
 sentence:'Für die Erwartungswerte gilt {1}, für die Standardabweichungen gilt {2}.',
 g1:['μ<sub>1</sub> &lt; μ<sub>2</sub>','μ<sub>1</sub> = μ<sub>2</sub>','μ<sub>1</sub> &gt; μ<sub>2</sub>'],g2:['σ<sub>1</sub> &lt; σ<sub>2</sub>','σ<sub>1</sub> = σ<sub>2</sub>','σ<sub>1</sub> &gt; σ<sub>2</sub>'],ans:[0,0],
 hints:['Der Erwartungswert sitzt genau unter dem Gipfel.','Breitere, flachere Glocke heißt größere Standardabweichung.'],sol:'μ<sub>1</sub> &lt; μ<sub>2</sub> und σ<sub>1</sub> &lt; σ<sub>2</sub>',
 expl:'Der Gipfel von f<sub>1</sub> liegt bei 4, der von f<sub>2</sub> bei 7. f<sub>2</sub> ist breiter und dafür niedriger, weil die Fläche unter beiden Kurven 1 ist. Also streut X<sub>2</sub> stärker.'}]});

/* 2 Fläche */
T1.push({nr:2,title:'Füllmenge',items:[{id:'N2',type:'mc',gk:'WS 3.4',
 q:'Die Füllmenge X (in ml) von Saftpackungen ist annähernd normalverteilt mit μ = 500 ml und σ = 5 ml. In der nachstehenden Abbildung ist der Graph der zugehörigen Dichtefunktion f dargestellt. Ein Flächenstück ist grau markiert.'+nfig({x0:482,x1:518,y1:0.085,ticks:[485,490,495,500,505,510,515],shade:[[495,510]],curves:[{m:500,s:5,lab:'f',lx:505.5,ly:0.07}],xl:'x in ml',label:'Dichte der Füllmenge mit Fläche von 495 bis 510'})+'<b>Aufgabenstellung:</b><br>Kreuzen Sie denjenigen Ausdruck an, der den Inhalt des grau markierten Flächenstücks angibt.',
 opts:['P(495 ≤ X ≤ 510)','f(510) – f(495)','P(X = 510) – P(X = 495)','P(X ≥ 495) + P(X ≤ 510)','f(495) · 15'],right:[0],
 hints:['Bei stetigen Zufallsvariablen ist eine Wahrscheinlichkeit eine Fläche unter der Dichte.','Funktionswerte von f sind Höhen, keine Wahrscheinlichkeiten.'],sol:'P(495 ≤ X ≤ 510)',
 expl:'Die Fläche zwischen 495 und 510 unter der Dichte ist die Wahrscheinlichkeit, dass die Füllmenge in diesem Bereich liegt. f(510) – f(495) ist eine Differenz zweier Höhen. Einzelne Werte haben die Wahrscheinlichkeit 0. Die Summe P(X ≥ 495) + P(X ≤ 510) ist größer als 1.'}]});

/* 3 Eigenschaften */
T1.push({nr:3,title:'Eigenschaften der Dichtefunktion',items:[{id:'N3',type:'mc',gk:'WS 3.4',
 q:'Die Zufallsvariable X ist normalverteilt mit dem Erwartungswert μ und der Standardabweichung σ. Die Funktion f ist die zugehörige Dichtefunktion.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Der Inhalt der Fläche zwischen dem Graphen von f und der x-Achse beträgt 1.','Es gilt: P(X = μ) = f(μ).','Der Graph von f hat an den Stellen μ – σ und μ + σ Wendestellen.','Wird σ größer, so wird das Maximum von f größer.','Es gilt: P(X ≤ μ) = 0,25.'],right:[0,2],
 hints:['Die Gesamtfläche steht für „irgendein Wert tritt ein“.','Wo geht die Glocke von „nach unten gekrümmt“ zu „nach oben gekrümmt“ über?'],sol:'Gesamtfläche 1; Wendestellen bei μ ± σ',
 expl:'Die ganze Fläche ist 1. Die Wendestellen liegen genau eine Standardabweichung links und rechts vom Erwartungswert. f(μ) ist die Höhe des Gipfels, keine Wahrscheinlichkeit. Größeres σ macht die Glocke breiter und niedriger. Wegen der Symmetrie ist P(X ≤ μ) = 0,5.'}]});

/* 4 Konstruktion: Fläche wählen */
const S4={B:[38.5,39,39.5,40,40.5,41,41.5],x0:37.9,x1:42.1,W:360,H:200};
function fig4(sel,sol){const {W,H}=S4,pl=P({W,H,x0:S4.x0,x1:S4.x1,y0:0,y1:0.88,l:14,r:14,t:14,b:30}),edges=[S4.x0,...S4.B,S4.x1];let s='';
  for(let k=0;k<8;k++){const a=edges[k],b=edges[k+1];let d='M'+pl.sx(a).toFixed(1)+' '+pl.sy(0).toFixed(1);for(let i=0;i<=30;i++){const x=a+(b-a)*i/30;d+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(npdf(x,40,0.5)).toFixed(1)}d+=' L'+pl.sx(b).toFixed(1)+' '+pl.sy(0).toFixed(1)+' Z';
    const on=sel&&sel.includes(k),ok=sol&&k>=5;s+='<path data-k="'+k+'" d="'+d+'" fill="'+(ok?'rgba(46,139,87,.4)':on?'rgba(31,79,191,.35)':'rgba(31,42,68,.04)')+'" stroke="'+GRID+'"/>'}
  s+=ln(pl.sx(S4.x0),pl.sy(0),pl.sx(S4.x1),pl.sy(0),INK,1.3)+S4.B.map(v=>tx(pl.sx(v),pl.sy(0)+15,String(v).replace('.',','),{a:'middle',fs:10})).join('')+'<path d="'+pl.path(x=>npdf(x,40,0.5),S4.x0,S4.x1,200)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(W-12,pl.sy(0)-6,'x in mm',{a:'end',fs:10});
  return {s:'<svg viewBox="0 0 '+W+' '+H+'" style="max-width:'+W+'px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="Dichte der Schraubenlänge, in Streifen geteilt">'+s+'</svg>',pl}}
T1.push({nr:4,title:'Schrauben',items:[{id:'N4',gk:'WS 3.4',
 q:'Die Länge X (in mm) von Schrauben einer bestimmten Sorte ist annähernd normalverteilt mit μ = 40 mm und σ = 0,5 mm. Die nachstehende Abbildung zeigt den Graphen der zugehörigen Dichtefunktion. Die Fläche darunter ist in Streifen geteilt.<br><br><b>Aufgabenstellung:</b><br>Markieren Sie die Fläche, deren Inhalt der Wahrscheinlichkeit entspricht, dass eine zufällig ausgewählte Schraube mindestens 40,5 mm lang ist. <span style="opacity:.7">(Streifen antippen, nochmal antippen hebt die Markierung auf.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig4(a.k||[]);el.innerHTML=F.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Markierung löschen</button></div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='pointer';svg.querySelectorAll('[data-k]').forEach(p=>p.onclick=()=>{const k=+p.dataset.k;let s=(a.k||[]).slice();s=s.includes(k)?s.filter(x=>x!==k):s.concat(k);a.k=s.sort((x,y)=>x-y);ch();draw()})}
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.k=[];ch();draw()}};draw()},
 grade:a=>{const s=(a.k||[]).join();if(!s)return no('Tippen Sie die Streifen an, die zur Fläche gehören.');if(s==='5,6,7')return ok('Richtig: die ganze Fläche rechts von 40,5.');if(s==='5,6')return no('Fast. Die Kurve geht rechts von 41,5 weiter, dieser Rest gehört auch dazu.');if(s==='4,5,6,7')return no('Das ist P(X ≥ 40). Die Grenze liegt bei 40,5.');if(s==='0,1,2,3,4')return no('Das ist P(X ≤ 40,5). „Mindestens 40,5“ liegt rechts.');return no('Noch nicht. „Mindestens 40,5 mm“ heißt: alles rechts von 40,5.')},
 hints:['„Mindestens 40,5“ heißt 40,5 oder mehr.','Auch der flache Rest ganz rechts gehört dazu.'],sol:'die gesamte Fläche rechts von 40,5 (drei Streifen)',solFig(d){d.innerHTML=fig4(null,true).s},
 expl:'P(X ≥ 40,5) ist die Fläche rechts von 40,5 bis ganz nach rechts. Das ist eine Standardabweichung über μ, rund 16 % der Schrauben.'}]});

/* 5 σ-Regel */
T1.push({nr:5,title:'Äpfel',items:[{id:'N5',type:'input',gk:'WS 3.5',pm:'[0 / ½ / 1 P.]',
 q:'Die Masse X (in g) von Äpfeln einer bestimmten Sorte ist annähernd normalverteilt mit μ = 180 g und σ = 12 g.<br><br><b>Aufgabenstellung:</b><br>Geben Sie ein um μ symmetrisches Intervall an, in dem die Masse eines zufällig ausgewählten Apfels mit einer Wahrscheinlichkeit von rund 95 % liegt.',
 fields:[IN('[','g;',70,'linke Grenze'),IN('','g]',70,'rechte Grenze')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]),A=x>=155.9&&x<=156.6,B=y>=203.4&&y<=204.1;if(A&&B)return ok('Richtig: [156 g; 204 g], also μ ± 2σ (genauer [156,5; 203,5]).');if(x===168&&y===192)return no('Das ist μ ± σ, darin liegen nur rund 68 %.');if(x===144&&y===216)return no('Das ist μ ± 3σ, rund 99,7 %.');if(A)return half('Die linke Grenze stimmt. Rechts: 180 + 2 · 12.');if(B)return half('Die rechte Grenze stimmt. Links: 180 – 2 · 12.');return no('Noch nicht. σ-Regel: rund 95 % liegen in μ ± 2σ.')},
 hints:['σ-Regeln: 68 % in μ ± σ, 95 % in μ ± 2σ.','180 ± 2 · 12.'],sol:'[156 g; 204 g] (mit Technologie [156,5 g; 203,5 g])',
 expl:'In μ ± 2σ liegen rund 95 % der Werte: 180 – 24 = 156 und 180 + 24 = 204. Mit Technologie (1,96σ) ergibt sich [156,5; 203,5], das zählt ebenso.'}]});

/* 6 Wahrscheinlichkeit */
T1.push({nr:6,title:'Busfahrt',items:[{id:'N6',type:'input',gk:'WS 3.5',
 q:'Die Fahrzeit X (in min) eines Busses von der Schule zum Bahnhof ist annähernd normalverteilt mit μ = 24 min und σ = 3 min.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit, dass eine zufällig ausgewählte Fahrt länger als 28 min dauert.',
 fields:[IN('<span class="b6">P ≈</span>','',90,'P')],
 grade:a=>{const v=numP((a.v||[])[0]);if(Math.abs(v-0.0912)<0.0012)return ok('Richtig: P(X &gt; 28) ≈ 0,091.');if(Math.abs(v-0.9088)<0.0012)return no('Das ist P(X ≤ 28). Gesucht ist die Fläche rechts von 28.');if(Math.abs(v-0.16)<0.01)return no('28 liegt nicht genau eine Standardabweichung über μ, sondern 4/3 σ.');return no('Noch nicht. P(X &gt; 28) = 1 – P(X ≤ 28).')},
 hints:['Gesucht ist die Fläche rechts von 28.','GeoGebra: 1 – Normal(24, 3, 28).'],sol:'P(X &gt; 28) ≈ 0,091',
 expl:'GeoGebra liefert mit Normal(24, 3, 28) die Fläche links von 28, rund 0,909. Der Rest rechts ist 0,091. Etwa jede elfte Fahrt dauert länger als 28 min.'}]});

/* 7 Quantil */
T1.push({nr:7,title:'Garantiezeit',items:[{id:'N7',type:'input',gk:'WS 3.5',
 q:'Die Lebensdauer X (in h) von LED-Lampen einer bestimmten Marke ist annähernd normalverteilt mit μ = 15 000 h und σ = 1 200 h. Der Hersteller legt eine Garantiezeit t so fest, dass 5 % der Lampen vor Ablauf der Garantiezeit ausfallen.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie t.',
 fields:[IN('<span class="b6">t ≈</span>','h',110,'t')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v>=13015&&v<=13035)return ok('Richtig: t ≈ 13 026 h.');if(v>=16965&&v<=16985)return no('Das ist das 95-%-Quantil. Vor der Garantiezeit sollen nur 5 % ausfallen, also links.');if(v===12600)return no('Das ist μ – 2σ mit 2,3 %. Für genau 5 % braucht man das Quantil.');return no('Noch nicht. P(X ≤ t) = 0,05.')},
 hints:['„5 % fallen vorher aus“: P(X ≤ t) = 0,05.','GeoGebra: InversNormal(15000, 1200, 0.05).'],sol:'t ≈ 13 026 h',
 expl:'Gesucht ist das 5-%-Quantil: Links von t liegen 5 % der Fläche. InversNormal(15000, 1200, 0.05) ≈ 13 026.'}]});

/* 8 σ gesucht */
T1.push({nr:8,title:'Abfüllanlage',items:[{id:'N8',type:'input',gk:'WS 3.5',
 q:'Eine Anlage füllt Flaschen. Die Füllmenge X (in ml) ist annähernd normalverteilt mit μ = 1 000 ml. Erfahrungsgemäß enthalten 2 % der Flaschen weniger als 990 ml.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie die Standardabweichung σ.',
 fields:[IN('<span class="b6">σ ≈</span>','ml',80,'σ')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v>=4.84&&v<=4.9)return ok('Richtig: σ ≈ 4,87 ml.');if(v>=4.95&&v<=5.05)return no('Mit der σ-Regel (2σ ≈ 2,3 %) geschätzt. Für genau 2 % braucht man das Quantil.');return no('Noch nicht. 990 liegt dort, wo links 2 % der Fläche liegen.')},
 hints:['P(X &lt; 990) = 0,02.','Im CAS: Löse(Normal(1000, s, 990) = 0.02, s).'],sol:'σ ≈ 4,87 ml',
 expl:'990 ist das 2-%-Quantil. Im CAS löst man Normal(1000, s, 990) = 0,02 nach s. Alternativ: 990 liegt 2,054 Standardabweichungen unter μ, also σ = 10 : 2,054 ≈ 4,87.'}]});

/* 9 Zuordnung 2 zu 4 */
T1.push({nr:9,title:'Wahrscheinlichkeiten zuordnen',items:[{id:'N9',type:'zuord',gk:'WS 3.5',
 q:'Die Zufallsvariable X ist normalverteilt mit μ = 50 und σ = 10.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den beiden Wahrscheinlichkeiten jeweils den passenden Wert aus A bis D zu. <span class="b6" style="font-size:12px;opacity:.75">[2 zu 4]</span>',
 rows:[['P(40 ≤ X ≤ 60)','A'],['P(X ≥ 70)','C']],
 opts:[['A','≈ 0,68'],['B','≈ 0,50'],['C','≈ 0,02'],['D','≈ 0,16']],
 hints:['40 und 60 liegen je eine Standardabweichung von μ entfernt.','70 liegt 2σ über μ. Außerhalb von μ ± 2σ liegen rund 5 %, rechts davon die Hälfte.'],sol:'P(40 ≤ X ≤ 60) → A, &nbsp; P(X ≥ 70) → C',
 expl:'μ ± σ = [40; 60] enthält rund 68 %. Außerhalb von μ ± 2σ = [30; 70] liegen rund 5 %, rechts davon rund 2,3 %. 0,16 wäre P(X ≥ 60).'}]});

/* 10 Deuten */
T1.push({nr:10,title:'Körpergröße',items:[{id:'N10',type:'open',gk:'WS 3.5',rows:2,ph:'z. B. Rund … % der …',
 q:'Die Körpergröße X (in cm) 18-jähriger Männer in Österreich ist annähernd normalverteilt mit μ = 178 cm und σ = 7 cm. Es gilt: P(X ≤ 187) ≈ 0,9.<br><br><b>Aufgabenstellung:</b><br>Interpretieren Sie die Zahl 187 im gegebenen Sachzusammenhang.',
 rub:{min:5,need:2,crit:[{t:'90 % (Anteil)',any:[/90\s*%|90\s*prozent|0[,.]9/i]},{t:'höchstens / kleiner als 187 cm groß',any:[/(höchstens|maximal|nicht\s*größer|kleiner|unter|bis)\s*(als\s*)?187/i,/187\s*cm\s*(oder\s*kleiner|oder\s*weniger)/i]}],
  flags:[{re:/genau\s*187|187\s*cm\s*groß\s*sind(?!.*höchstens)/i,msg:'Es geht um „höchstens 187 cm“, nicht um genau 187 cm.'},{re:/10\s*%\s*(sind|der)[^.]*kleiner/i,msg:'Kleiner als 187 cm sind 90 %, nicht 10 %.'}]},
 hints:['P(X ≤ 187) ≈ 0,9: Wie viel Prozent sind höchstens 187 cm groß?','187 ist ein Quantil.'],sol:'Rund 90 % der 18-jährigen Männer sind höchstens 187 cm groß (187 cm ist das 90-%-Quantil).',
 expl:'Die Fläche links von 187 ist 0,9. Also sind rund 90 % höchstens 187 cm groß, nur rund 10 % größer.'}]});

/* 11 Prognoseintervall */
T1.push({nr:11,title:'Kaffeepackungen',items:[{id:'N11',type:'input',gk:'WS 3.5',pm:'[0 / ½ / 1 P.]',
 q:'Die Masse X (in g) von Kaffeepackungen ist annähernd normalverteilt mit μ = 250 g und σ = 4 g.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie dasjenige um μ symmetrische Intervall, in dem die Masse einer zufällig ausgewählten Packung mit einer Wahrscheinlichkeit von 90 % liegt.',
 fields:[IN('[','g;',80,'linke Grenze'),IN('','g]',80,'rechte Grenze')],
 grade:a=>{const x=nP((a.v||[])[0]),y=nP((a.v||[])[1]),A=Math.abs(x-243.42)<0.06,B=Math.abs(y-256.58)<0.06;if(A&&B)return ok('Richtig: [243,42 g; 256,58 g].');if(Math.abs(y-255.13)<0.06||Math.abs(x-244.87)<0.06)return no('An jedem Rand bleiben 5 %, nicht 10 %. Die rechte Grenze ist das 95-%-Quantil.');if(A)return half('Die linke Grenze stimmt. Rechts symmetrisch: 250 + 6,58.');if(B)return half('Die rechte Grenze stimmt. Links symmetrisch: 250 – 6,58.');return no('Noch nicht. Links und rechts bleiben je 5 %.')},
 hints:['Symmetrisch: Außerhalb liegen 10 %, an jedem Rand 5 %.','GeoGebra: InversNormal(250, 4, 0.05) und InversNormal(250, 4, 0.95).'],sol:'[243,42 g; 256,58 g]',
 expl:'Ein 90-%-Intervall lässt an jedem Rand 5 % übrig. Die Grenzen sind das 5-%- und das 95-%-Quantil: 250 ∓ 1,645 · 4 = 250 ∓ 6,58.'}]});

/* 12 μ gesucht */
T1.push({nr:12,title:'Kaffeeautomat',items:[{id:'N12',type:'input',gk:'WS 3.5',
 q:'Ein Kaffeeautomat füllt Becher. Die Füllmenge X (in ml) ist annähernd normalverteilt mit σ = 6 ml. Der Erwartungswert μ lässt sich am Automaten einstellen. Nur 1 % der Becher soll weniger als 200 ml enthalten.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie, auf welchen Wert μ mindestens eingestellt werden muss.',
 fields:[IN('<span class="b6">μ ≈</span>','ml',90,'μ')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v>=213.9&&v<=214.05)return ok('Richtig: μ ≈ 213,96 ml.');if(v>=212&&v<=212.1)return no('Mit 2σ geschätzt. Für genau 1 % liegt 200 rund 2,33σ unter μ.');if(v>=186&&v<=186.1)return no('Vorzeichen: μ muss über 200 liegen, damit links nur 1 % bleiben.');return no('Noch nicht. P(X &lt; 200) = 0,01 nach μ lösen.')},
 hints:['P(X &lt; 200) = 0,01, gesucht ist μ.','Im CAS: Löse(Normal(m, 6, 200) = 0.01, m).'],sol:'μ ≈ 213,96 ml, also rund 214 ml',
 expl:'200 soll das 1-%-Quantil sein. Das liegt 2,326 Standardabweichungen unter μ: μ = 200 + 2,326 · 6 ≈ 213,96.'}]});

window.T1_NV=T1;
})();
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
/* Maturatrainer · OpenMath-Übungsaufgaben zur Normalverteilung (WS 3.4/3.5, Stil ab Mai 2027), Teil 2. Eigene Aufgaben. */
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
/* Maturatrainer · OpenMath-Übungsaufgaben zur Normalverteilung, Teil 2, zweite Serie (27–30) und Registrierung. Eigene Aufgaben. */
(function(){
const {fr,P,num,expr,fmt,anim}=OM;
const {ok,no,half,IN,svgPt,casStep,handStep,HANDBTNS,CASBTN}=PK;
const INK='#1F2A44',PEN='#1F4FBF',OKC='#2E8B57',CY='#5CE1E6',AM='var(--am)',NE='#C9D2E0',TX='#AEB9CC',WH='#E6ECF5';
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
/* Maturatrainer · Erklärungen mit animierter Abbildung zu den Normalverteilungsaufgaben (OpenMath). */
(function(){
const B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const g=(m,s)=>x=>Math.exp(-0.5*Math.pow((x-m)/s,2))/(s*Math.sqrt(2*Math.PI));
const FB='rgba(31,79,191,.28)',FH='rgba(180,83,42,.45)';
const bell=(m,s,x0,x1,xt,lab)=>h=>B(h,{W:320,H:200,x0,x1,y0:0,y1:g(m,s)(m)*1.18,label:lab||'Glockenkurve',init:V=>{V.axes(xt,[],'x','');V.path(g(m,s),x0,x1,{an:''})}});
const E={
N1:{viz:h=>B(h,{W:320,H:200,x0:0,x1:13,y0:0,y1:0.45,label:'f₁ und f₂',init:V=>V.axes([2,4,6,8,10,12],[],'x','')}),steps:[
 {t:'Gipfel suchen',m:'μ<sub>1</sub> = 4 &lt; μ<sub>2</sub> = 7',x:'Der Erwartungswert liegt unter dem Gipfel.',a:V=>{V.path(g(4,1),0,13,{c:PEN});V.path(g(7,1.6),0,13,{c:PEN});V.line(4,0,4,0.4,{c:HI});V.line(7,0,7,0.25,{c:HI})}},
 {t:'Breite vergleichen',m:'σ<sub>1</sub> &lt; σ<sub>2</sub>',x:'f<sub>2</sub> ist breiter und deshalb niedriger.',a:V=>{V.line(3,g(4,1)(3),5,g(4,1)(5),{c:HI,w:3});V.line(5.4,g(7,1.6)(5.4),8.6,g(7,1.6)(8.6),{c:HI,w:3})}}]},
N2:{viz:bell(500,5,482,518,[490,500,510],'Füllmenge'),steps:[
 {t:'Fläche heißt Wahrscheinlichkeit',m:'Fläche von 495 bis 510',a:V=>V.area(g(500,5),495,510,{fill:FB})},
 {t:'Ausdruck',m:'P(495 ≤ X ≤ 510)',x:'f(510) und f(495) sind nur Höhen.',a:V=>{V.line(510,0,510,g(500,5)(510),{c:HI,w:2.5});V.line(495,0,495,g(500,5)(495),{c:HI,w:2.5})}}]},
N3:{viz:bell(0,1,-3.5,3.5,[-2,-1,1,2],'Standardnormalverteilung'),steps:[
 {t:'Gesamtfläche',m:'= 1',a:V=>V.area(g(0,1),-3.5,3.5,{fill:FB})},
 {t:'Wendestellen',m:'μ ± σ',x:'Dort wechselt die Krümmung.',a:V=>{V.pt(-1,g(0,1)(-1),{c:HI});V.pt(1,g(0,1)(1),{c:HI})}}]},
N4:{viz:bell(40,0.5,38,42,[39,39.5,40,40.5,41,41.5],'Schraubenlänge'),steps:[
 {t:'Grenze',m:'40,5 = μ + σ',a:V=>V.line(40.5,0,40.5,g(40,0.5)(40.5),{c:HI,w:2.5})},
 {t:'„mindestens“',m:'alles rechts davon',x:'Rund 16 %.',a:V=>V.area(g(40,0.5),40.5,42,{fill:FB})}]},
N5:{viz:bell(180,12,138,222,[156,168,180,192,204],'Apfelmasse'),steps:[
 {t:'σ-Regel',m:'95 % in μ ± 2σ'},
 {t:'Grenzen',m:'180 ± 24 = [156; 204]',a:V=>V.area(g(180,12),156,204,{fill:FB})}]},
N6:{viz:bell(24,3,14,34,[18,21,24,27,30],'Fahrzeit'),steps:[
 {t:'Fläche rechts von 28',m:'P(X &gt; 28) = 1 – P(X ≤ 28)',a:V=>V.area(g(24,3),28,34,{fill:FH})},
 {t:'Technologie',m:'1 – Normal(24, 3, 28) ≈ 0,091'}]},
N7:{viz:bell(15000,1200,11000,19000,[12000,15000,18000],'Lebensdauer'),steps:[
 {t:'5 % links',m:'P(X ≤ t) = 0,05',a:V=>V.area(g(15000,1200),11000,13026,{fill:FH})},
 {t:'Quantil',m:'InversNormal(15000, 1200, 0.05) ≈ 13 026',a:V=>V.line(13026,0,13026,g(15000,1200)(13026),{c:HI,w:2.5})}]},
N8:{viz:bell(1000,4.87,984,1016,[990,1000,1010],'Füllmenge'),steps:[
 {t:'Bedingung',m:'P(X &lt; 990) = 0,02',a:V=>V.area(g(1000,4.87),984,990,{fill:FH})},
 {t:'σ lösen',m:'Löse(Normal(1000, s, 990) = 0.02, s) ⇒ σ ≈ 4,87'}]},
N9:{viz:bell(50,10,15,85,[30,40,50,60,70],'X ~ N(50; 10)'),steps:[
 {t:'μ ± σ',m:'P(40 ≤ X ≤ 60) ≈ 0,68',a:V=>V.area(g(50,10),40,60,{fill:FB})},
 {t:'über μ + 2σ',m:'P(X ≥ 70) ≈ 0,023',a:V=>V.area(g(50,10),70,85,{fill:FH})}]},
N10:{viz:bell(178,7,155,201,[164,171,178,185,192],'Körpergröße'),steps:[
 {t:'Fläche links von 187',m:'P(X ≤ 187) ≈ 0,9',a:V=>V.area(g(178,7),155,187,{fill:FB})},
 {t:'Deutung',m:'90 % sind höchstens 187 cm groß',x:'187 cm ist das 90-%-Quantil.'}]},
N11:{viz:bell(250,4,237,263,[242,246,250,254,258],'Kaffeepackungen'),steps:[
 {t:'Ränder',m:'je 5 % links und rechts',a:V=>{V.area(g(250,4),237,243.42,{fill:FH});V.area(g(250,4),256.58,263,{fill:FH})}},
 {t:'Quantile',m:'[243,42; 256,58]',a:V=>V.area(g(250,4),243.42,256.58,{fill:FB})}]},
N12:{viz:bell(213.96,6,195,233,[200,210,220,230],'Füllmenge Becher'),steps:[
 {t:'Bedingung',m:'P(X &lt; 200) = 0,01',a:V=>V.area(g(213.96,6),195,200,{fill:FH})},
 {t:'μ lösen',m:'200 = μ – 2,326 · 6 ⇒ μ ≈ 213,96',a:V=>V.line(213.96,0,213.96,g(213.96,6)(213.96),{c:PEN,w:2.5})}]}
};
const TD=window.TERMDATA&&window.TERMDATA['nv-2027'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
/* Maturatrainer · Erklärungen zu den Normalverteilungsaufgaben N13–N30 (OpenMath). */
(function(){
const B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A';
const g=(m,s)=>x=>Math.exp(-0.5*Math.pow((x-m)/s,2))/(s*Math.sqrt(2*Math.PI));
const FB='rgba(31,79,191,.28)',FH='rgba(180,83,42,.45)';
const bell=(m,s,x0,x1,xt,lab,y1)=>h=>B(h,{W:320,H:200,x0,x1,y0:0,y1:y1||g(m,s)(m)*1.18,label:lab||'Glockenkurve',init:V=>{V.axes(xt,[],'x','');V.path(g(m,s),x0,x1,{an:''})}});
const E={
N13:{viz:h=>B(h,{W:320,H:200,x0:-6,x1:6,y0:0,y1:0.45,label:'σ wird größer',init:V=>{V.axes([-4,-2,2,4],[],'x','');V.path(g(0,1),-6,6,{an:''})}}),steps:[
 {t:'σ vergrößern',m:'breiter',a:V=>V.path(g(0,2),-6,6,{c:PEN})},{t:'Fläche bleibt 1',m:'breiter ⇒ niedriger, Gipfel bleibt bei μ',a:V=>V.line(0,0,0,0.4,{c:HI})}]},
N14:{viz:bell(12,3,2,22,[6,9,12,15,18],'Wartezeit'),steps:[
 {t:'Gipfel bei μ',m:'μ = 12',a:V=>V.line(12,0,12,g(12,3)(12),{c:PEN})},{t:'Wendestellen',m:'μ ± σ = 9 und 15',a:V=>{V.pt(9,g(12,3)(9),{c:HI});V.pt(15,g(12,3)(15),{c:HI,lab:'15'})}}]},
N15:{viz:bell(8,1.5,2,14,[4,6,8,10,12],'Parameter ablesen'),steps:[
 {t:'μ unter dem Gipfel',m:'μ = 8',a:V=>V.line(8,0,8,g(8,1.5)(8),{c:PEN})},{t:'σ bis zur Wendestelle',m:'9,5 – 8 = 1,5',a:V=>{V.pt(9.5,g(8,1.5)(9.5),{c:HI});V.line(8,g(8,1.5)(9.5),9.5,g(8,1.5)(9.5),{c:HI,w:3})}}]},
N16:{viz:bell(50,2,43,57,[46,48,50,52,54],'μ = 50, σ = 2'),steps:[
 {t:'Gipfel',m:'bei 50',a:V=>V.line(50,0,50,g(50,2)(50),{c:PEN})},{t:'Wendestellen',m:'48 und 52',a:V=>{V.pt(48,g(50,2)(48),{c:HI});V.pt(52,g(50,2)(52),{c:HI})}}]},
N17:{viz:bell(0,1,-3.5,3.5,[-1,1],'Symmetrie'),steps:[
 {t:'Spiegelbild',m:'P(X ≤ μ – a) = P(X ≥ μ + a)',a:V=>{V.area(g(0,1),-3.5,-1,{fill:FB});V.area(g(0,1),1,3.5,{fill:FB})}},{t:'Hälfte',m:'P(X ≤ μ) = 0,5',a:V=>V.area(g(0,1),-3.5,0,{fill:FH})}]},
N18:{viz:bell(600,40,480,720,[520,560,600,640,680],'Akkulaufzeit'),steps:[
 {t:'560 = μ – σ',m:'in μ ± σ: 68 %',a:V=>V.area(g(600,40),560,640,{fill:FB})},{t:'links davon',m:'(100 % – 68 %) : 2 = 16 %',a:V=>V.area(g(600,40),480,560,{fill:FH})}]},
N19:{viz:bell(50,2,43,57,[46,48,50,52,54],'Körperlänge'),steps:[
 {t:'Fläche bis 52',m:'≈ 0,841',a:V=>V.area(g(50,2),43,52,{fill:FB})},{t:'minus Fläche bis 47',m:'0,841 – 0,067 ≈ 0,775',a:V=>V.area(g(50,2),43,47,{fill:FH})}]},
N20:{viz:bell(4.2,0.8,1.8,6.6,[2.6,3.4,4.2,5,5.8],'Paketmasse'),steps:[
 {t:'Zuschlag ab 5,5 kg',m:'Fläche rechts von 5,5',a:V=>V.area(g(4.2,0.8),5.5,6.6,{fill:FH})},{t:'Ergebnis',m:'1 – 0,948 ≈ 0,052'}]},
N21:{viz:bell(4.6,0.3,3.7,5.5,[4,4.3,4.6,4.9,5.2],'Sprungweite'),steps:[
 {t:'90 % rechts',m:'also 10 % links von d',a:V=>V.area(g(4.6,0.3),3.7,4.216,{fill:FH})},{t:'Quantil',m:'d = InversNormal(4.6, 0.3, 0.1) ≈ 4,22',a:V=>V.line(4.216,0,4.216,g(4.6,0.3)(4.216),{c:PEN,w:2.5})}]},
N22:{viz:bell(20,0.1,19.65,20.35,[19.8,20,20.2],'Bolzen'),steps:[
 {t:'95 % in μ ± 2σ',m:'2σ = 0,2',a:V=>V.area(g(20,0.1),19.8,20.2,{fill:FB})},{t:'σ',m:'σ ≈ 0,1 (genauer 0,2 : 1,96 ≈ 0,102)'}]},
N23:{viz:bell(30,6,12,48,[18,24,30,36,42],'Lieferzeit'),steps:[
 {t:'Fläche rechts von 40',m:'P(X &gt; 40) ≈ 0,048',a:V=>V.area(g(30,6),40,48,{fill:FH})},{t:'Deutung',m:'rund 4,8 % der Lieferungen dauern länger als 40 min'}]},
N24:{viz:bell(1,0.012,0.96,1.04,[0.98,1,1.02],'Füllmenge'),steps:[
 {t:'höchstens 0,98',m:'Fläche links: P(X ≤ 0,98)',a:V=>V.area(g(1,0.012),0.96,0.98,{fill:FB})},{t:'mehr als 1,02',m:'Fläche rechts: 1 – P(X ≤ 1,02)',a:V=>V.area(g(1,0.012),1.02,1.04,{fill:FH})}]},
N25:{viz:h=>B(h,{W:320,H:200,x0:15,x1:105,y0:0,y1:0.046,label:'Klasse A und B',init:V=>{V.axes([30,50,60,70,90],[],'x','');V.path(g(60,10),15,105,{an:''})}}),steps:[
 {t:'Klasse B breiter',m:'σ = 15 statt 10',a:V=>V.path(g(60,15),15,105,{c:PEN})},{t:'Rand dicker, Mitte dünner',m:'über 80: B größer; 50 bis 70: B kleiner',a:V=>V.area(g(60,15),80,105,{fill:FH})}]},
N26:{viz:bell(18,2.5,10,26,[13,15.5,18,20.5,23],'Temperatur'),steps:[
 {t:'68 % in μ ± σ',m:'18 ± 2,5',a:V=>V.area(g(18,2.5),15.5,20.5,{fill:FB})},{t:'Grenzen',m:'15,5 °C und 20,5 °C'}]},
N27:{viz:bell(100,15,50,150,[70,85,100,115,130],'Testergebnis'),steps:[
 {t:'80 % in der Mitte',m:'je 10 % außen',a:V=>{V.area(g(100,15),50,80.78,{fill:FH});V.area(g(100,15),119.22,150,{fill:FH})}},{t:'Quantile',m:'[80,78; 119,22]',a:V=>V.area(g(100,15),80.78,119.22,{fill:FB})}]},
N28:{viz:bell(0,1,-3.5,3.5,[-1,1],'Dichte'),steps:[
 {t:'Gipfel',m:'f(μ) ist der größte Funktionswert',a:V=>V.pt(0,g(0,1)(0),{c:HI,lab:'f(μ)'})},{t:'Höhe, keine Wahrscheinlichkeit',m:'P(X = μ) = 0'}]},
N29:{viz:bell(250,6,232,268,[238,244,250,256,262],'Füllmenge'),steps:[
 {t:'Hälfte links von μ',m:'μ = 250',a:V=>V.area(g(250,6),232,250,{fill:FB})},{t:'84 % links von μ + σ',m:'256 = μ + σ ⇒ σ ≈ 6',a:V=>V.area(g(250,6),250,256,{fill:FH})}]},
N30:{viz:bell(10,2,3,17,[4,7,10,13,16],'Randflächen'),steps:[
 {t:'Gleich weit von μ',m:'7 und 13 je 3 entfernt',a:V=>{V.area(g(10,2),3,7,{fill:FB});V.area(g(10,2),13,17,{fill:FB})}},{t:'Symmetrie',m:'P(X ≤ 7) = P(X ≥ 13) ≈ 0,067'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['nv-2027'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
