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
