/* Teil 2 · fünf Muster: interaktive Abbildungen */
(function(){
const {fmt}=GKUTIL,RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const CY='#5CE1E6',AM='#FFB547',GR='#5BD38A',CO='#FF7A59',TX='#AEB9CC',TX3='#8A97AD',LN='#2A3650',INK='#E6ECF5',GRID='#111A2B';
const T=(x,y,s,o)=>{o=o||{};return '<text x="'+x+'" y="'+y+'" fill="'+(o.c||TX)+'" font-size="'+(o.s||13)+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>'};
const nf=(v,d)=>fmt(Number(v.toFixed(d==null?2:d))).replace(/^-/,'−');
const svgPt=(svg,e)=>{const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,k=Math.min(r.width/vb.width,r.height/vb.height);return [(e.clientX-r.left-(r.width-vb.width*k)/2)/k,(e.clientY-r.top-(r.height-vb.height*k)/2)/k]};
function panel(o){const {x0,x1,y0,y1,X,Y,W,H}=o,sx=x=>X+(x-x0)/(x1-x0)*W,sy=y=>Y+H-(y-y0)/(y1-y0)*H;
  const axes=(xs,ys,nx)=>{let s='';xs.forEach(x=>{s+='<line x1="'+sx(x)+'" y1="'+Y+'" x2="'+sx(x)+'" y2="'+(Y+H)+'" stroke="'+GRID+'"/>'+(nx?'':T(sx(x),sy(y0)+15,nf(x,1),{a:'middle',c:TX3,s:11}))});
    ys.forEach(y=>{s+='<line x1="'+X+'" y1="'+sy(y)+'" x2="'+(X+W)+'" y2="'+sy(y)+'" stroke="'+GRID+'"/>'+T(X-7,sy(y)+4,nf(y,1),{a:'end',c:TX3,s:11})});
    return s+'<line x1="'+X+'" y1="'+(Y+H)+'" x2="'+(X+W)+'" y2="'+(Y+H)+'" stroke="'+TX3+'"/><line x1="'+sx(x0)+'" y1="'+Y+'" x2="'+sx(x0)+'" y2="'+(Y+H)+'" stroke="'+TX3+'"/>'};
  const path=(f,a,b)=>{let d='';for(let i=0;i<=160;i++){const x=a+(b-a)*i/160;d+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(f(x)).toFixed(1)}return d};
  const area=(f,a,b)=>'M'+sx(a)+' '+sy(0)+path(f,a,b).replace('M','L')+'L'+sx(b)+' '+sy(0)+'Z';
  return {sx,sy,axes,path,area,ix:px=>x0+(px-X)/W*(x1-x0),clip:id=>'<clipPath id="'+id+'"><rect x="'+X+'" y="'+Y+'" width="'+W+'" height="'+H+'"/></clipPath>'}}
const vl=(P,Q,x,y0,y1)=>'<line x1="'+P.sx(x)+'" y1="'+y0+'" x2="'+P.sx(x)+'" y2="'+y1+'" stroke="'+TX3+'" stroke-dasharray="3 4"/>';
const dot=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+c+'"/>';
const lab=(t,inp)=>'<label style="flex:1 1 300px"><span class="b6" style="font-size:14px;color:var(--tx3)">'+t+'</span>'+inp+'</label>';
const rng=(k,a,b,s,v,l)=>'<input type="range" data-r="'+k+'" min="'+a+'" max="'+b+'" step="'+s+'" value="'+v+'" aria-label="'+l+'">';
/* x-Wert auch direkt in der Abbildung ziehen */
function zieh(fig,P,set){const svg=fig.querySelector('svg');if(svg.__z)return;svg.__z=1;svg.style.touchAction='pan-y';svg.style.cursor='ew-resize';
  svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);const mv=v=>set(P.ix(svgPt(svg,v)[0]));mv(e);svg.onpointermove=mv};svg.onpointerup=svg.onpointercancel=()=>{svg.onpointermove=null}}
function vorf(fig,ctl,sw){GKUTIL.play(fig,ctl,(Q,done)=>{let i=0;const nx=()=>{if(i>=sw.length){done();return}const [q,a,b,ms]=sw[i++],e=ctl.querySelector('[data-r="'+q+'"]');Q.tween(ms,k=>{e.value=a+(b-a)*k;e.dispatchEvent(new Event('input'))},()=>Q.wait(350,nx))};nx()})}

/* ---------- T2.1 Bestand und Änderungsrate ---------- */
function steil(fig,ctl){let t=2;const B=x=>1000/(1+Math.exp(-0.8*(x-5))),d=x=>0.0008*B(x)*(1000-B(x));
  const P=panel({x0:0,x1:10,y0:0,y1:1080,X:58,Y:8,W:560,H:146}),Q=panel({x0:0,x1:10,y0:0,y1:285,X:58,Y:178,W:560,H:112});
  const draw=()=>{const m=d(t),y=B(t),h=1.1;let s='<svg viewBox="0 0 640 324" role="img" aria-label="Fischbestand und seine Änderungsrate nach '+nf(t,1)+' Monaten"><defs>'+P.clip('t2a')+'</defs>'+P.axes([0,2,4,6,8,10],[0,500,1000],1)+Q.axes([0,2,4,6,8,10],[0,100,200]);
    s+='<path d="'+P.path(B,0,10)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><g clip-path="url(#t2a)"><line x1="'+P.sx(t-h)+'" y1="'+P.sy(y-h*m)+'" x2="'+P.sx(t+h)+'" y2="'+P.sy(y+h*m)+'" stroke="'+AM+'" stroke-width="3"/></g>';
    s+='<path d="'+Q.path(d,0,10)+'" fill="none" stroke="'+AM+'" stroke-width="3"/>'+vl(P,Q,t,8,290)+dot(P.sx(t),P.sy(y),CY)+dot(Q.sx(t),Q.sy(m),AM);
    s+=T(72,24,'Bestand B(t): Fische',{c:CY,w:700})+T(72,194,'Änderungsrate B′(t): Fische pro Monat',{c:AM,w:700})+T(618,322,'t in Monaten',{a:'end',c:TX3,s:11});
    GKUTIL.bild(fig,s+'</svg>');GKUTIL.st(fig,{t});zieh(fig,P,v=>{t=Math.round(Math.max(0,Math.min(10,v))*10)/10;ctl.querySelector('input').value=t;draw()});
    const z=t<4.95?['wird größer','B″(t) > 0',GR]:t>5.05?['wird kleiner','B″(t) < 0',CO]:['ist am größten','B″(t) = 0',AM];
    ctl.querySelector('.ro').innerHTML='<span>t = '+nf(t,1)+'</span><span style="color:'+CY+'">'+nf(y,0)+' Fische</span><span style="color:'+AM+'">momentan +'+nf(m,0)+' pro Monat</span><span style="color:'+z[2]+'">Zunahme '+z[0]+': '+z[1]+'</span>'};
  ctl.innerHTML='<div class="ctl">'+lab('Zeit t in Monaten',rng('t',0,10,0.1,t,'Zeit t'))+'</div><div class="ro"></div>';
  ctl.querySelector('input').oninput=e=>{t=+e.target.value;draw()};draw();vorf(fig,ctl,[['t',0,10,4200],['t',10,2,1400]])}

/* ---------- T2.2 Ladeleistung und Energie ---------- */
function rate(fig,ctl){let t=2;const p=x=>3+4*x-x*x/2,I=x=>3*x+2*x*x-x*x*x/6,E=x=>12+I(x);
  const P=panel({x0:0,x1:8,y0:0,y1:12.5,X:58,Y:8,W:560,H:128}),Q=panel({x0:0,x1:8,y0:0,y1:84,X:58,Y:166,W:560,H:124});
  const draw=()=>{let s='<svg viewBox="0 0 640 324" role="img" aria-label="Ladeleistung und Energie im Akku nach '+nf(t,2)+' Stunden">'+P.axes([0,1,2,3,4,5,6,7,8],[0,5,10],1)+Q.axes([0,1,2,3,4,5,6,7,8],[0,20,40,60,80]);
    s+='<path d="'+P.area(p,0,t)+'" fill="rgba(255,181,71,.32)"/><path d="'+P.path(p,0,8)+'" fill="none" stroke="'+AM+'" stroke-width="3"/>';
    s+='<path d="'+Q.path(E,0,8)+'" fill="none" stroke="'+GR+'" stroke-width="1.5" stroke-dasharray="4 5" opacity=".6"/><path d="'+Q.path(E,0,Math.max(t,.01))+'" fill="none" stroke="'+GR+'" stroke-width="3.2"/>';
    s+='<line x1="'+Q.sx(0)+'" y1="'+Q.sy(12)+'" x2="'+Q.sx(t)+'" y2="'+Q.sy(12)+'" stroke="'+TX3+'" stroke-dasharray="2 4"/><line x1="'+Q.sx(t)+'" y1="'+Q.sy(12)+'" x2="'+Q.sx(t)+'" y2="'+Q.sy(E(t))+'" stroke="'+AM+'" stroke-width="5" opacity=".8"/>';
    s+=vl(P,Q,t,8,290)+dot(P.sx(t),P.sy(p(t)),AM)+dot(Q.sx(t),Q.sy(E(t)),GR)+T(72,24,'Leistung P(t) in kW',{c:AM,w:700})+T(72,184,'Energie im Akku in kWh',{c:GR,w:700})+T(618,322,'t in Stunden',{a:'end',c:TX3,s:11});
    GKUTIL.bild(fig,s+'</svg>');GKUTIL.st(fig,{t,I:I(t)});zieh(fig,P,v=>{t=Math.round(Math.max(0,Math.min(8,v))*20)/20;ctl.querySelector('input').value=t;draw()});
    ctl.querySelector('.ro').innerHTML='<span>t = '+nf(t,2)+' h</span><span style="color:'+AM+'">P(t) = '+nf(p(t),1)+' kW</span><span style="color:'+AM+'">dazugekommen: ∫ P = '+nf(I(t),1)+' kWh</span><span style="color:'+GR+'">im Akku: 12 + '+nf(I(t),1)+' = '+nf(E(t),1)+' kWh</span>'};
  ctl.innerHTML='<div class="ctl">'+lab('Ladezeit t in Stunden',rng('t',0,8,0.05,t,'Ladezeit t'))+'</div><div class="ro"></div>';
  ctl.querySelector('input').oninput=e=>{t=+e.target.value;draw()};draw();vorf(fig,ctl,[['t',0,8,4200],['t',8,2,1400]])}

/* ---------- T2.3 Steckbrief: Bedingungen sortieren Parabeln aus ---------- */
function steck(fig,ctl){const on={A:false,B:false,C:false},K={A:['Start bei (0 | 1)','f(0) = 1','c = 1'],B:['bei x = 4 fünf Meter hoch','f(4) = 5','16a + 4b + c = 5'],C:['höchster Punkt bei x = 4','f′(4) = 0','8a + b = 0']};
  const V={A:[0.4,1,1.8,2.6,3.4],B:[3.4,4.2,5,5.8,6.6],C:[-0.9,-0.45,0,0.45,0.9]},W={A:1,B:5,C:0};
  const P=panel({x0:0,x1:9,y0:0,y1:7.6,X:40,Y:10,W:584,H:272});
  const kurve=(A,v,m)=>{const a=(4*m-v+A)/16,b=m-8*a;return x=>a*x*x+b*x+A};
  const draw=()=>{const n=+on.A+ +on.B+ +on.C,L=k=>on[k]?[W[k]]:V[k];let s='<svg viewBox="0 0 640 316" role="img" aria-label="'+(n===3?'Genau eine Parabel erfüllt alle Bedingungen':'Viele Parabeln erfüllen die gewählten Bedingungen')+'"><defs>'+P.clip('t2s')+'</defs>'+P.axes([0,1,2,3,4,5,6,7,8,9],[0,2,4,6])+'<g clip-path="url(#t2s)" fill="none">';
    const o=n===0?.16:n===1?.3:n===2?.75:1;L('A').forEach(A=>L('B').forEach(v=>L('C').forEach(m=>{s+='<path d="'+P.path(kurve(A,v,m),0,9)+'" stroke="'+(n===3?AM:CY)+'" stroke-width="'+(n===3?4:1.6)+'" opacity="'+o+'"/>'})));
    s+='</g>';if(on.C)s+='<line x1="'+P.sx(3)+'" y1="'+P.sy(on.B?5:6.9)+'" x2="'+P.sx(5)+'" y2="'+P.sy(on.B?5:6.9)+'" stroke="'+GR+'" stroke-width="3" stroke-dasharray="6 5"/>'+(on.B?'':T(P.sx(5)+8,P.sy(6.9)+4,'bei x = 4 waagrecht',{c:GR,s:12}));
    if(on.A)s+=dot(P.sx(0),P.sy(1),INK);if(on.B)s+=dot(P.sx(4),P.sy(5),INK);s+=T(620,312,'x in m',{a:'end',c:TX3,s:11})+T(52,24,'Höhe f(x) in m',{c:TX});
    GKUTIL.bild(fig,s+'</svg>');GKUTIL.st(fig,Object.assign({n},on));
    ctl.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',on[b.dataset.k]));
    ctl.querySelector('.ro').innerHTML=Object.keys(K).filter(k=>on[k]).map(k=>'<span style="color:'+INK+'">'+K[k][1]+' <i style="font-style:normal;color:var(--tx3)">also</i> '+K[k][2]+'</span>').join('')+'<span style="color:'+(n===3?AM:TX)+'">'+(n===3?'f(x) = −0,25x² + 2x + 1':n===0?'Noch passt jede Parabel.':'Unendlich viele Parabeln passen noch.')+'</span>'};
  ctl.innerHTML='<div class="ctl bed">'+Object.keys(K).map(k=>'<button type="button" class="btn" data-k="'+k+'" aria-pressed="false">'+K[k][0]+'</button>').join('')+'</div><div class="ro"></div>';
  ctl.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{on[b.dataset.k]=!on[b.dataset.k];draw()});draw()}

/* ---------- T2.4 Wachstum aus zwei Werten ---------- */
function zwei(fig,ctl){let p=0.6,t=70;const f=x=>76*Math.pow(1+p/100,x),D=[[20,106],[60,179],[80,227],[100,281]];
  const P=panel({x0:0,x1:104,y0:0,y1:320,X:50,Y:10,W:574,H:272});
  const draw=()=>{const fit=Math.abs(f(40)-132)<1.6,c=fit?GR:CY;let s='<svg viewBox="0 0 640 316" role="img" aria-label="Einwohnerzahl der USA, Zunahme '+nf(p,2)+' Prozent pro Jahr"><defs>'+P.clip('t2z')+'</defs>'+P.axes([0,20,40,60,80,100],[0,100,200,300]);
    if(fit)s+='<line x1="'+P.sx(0)+'" y1="'+P.sy(152)+'" x2="'+P.sx(104)+'" y2="'+P.sy(152)+'" stroke="'+LN+'" stroke-width="2" stroke-dasharray="5 5"/>'+T(P.sx(103),P.sy(152)+18,'doppelt: 152 Mio.',{a:'end',c:TX3,s:12})+D.map(q=>'<circle cx="'+P.sx(q[0])+'" cy="'+P.sy(q[1])+'" r="4" fill="none" stroke="'+TX3+'" stroke-width="2"/>').join('');
    s+='<g clip-path="url(#t2z)"><path d="'+P.path(f,0,104)+'" fill="none" stroke="'+c+'" stroke-width="3.4"/>'+(f(t)<320?vl(P,P,t,P.sy(f(t)),282)+dot(P.sx(t),P.sy(f(t)),c):'')+'</g>';
    s+=dot(P.sx(0),P.sy(76),AM)+dot(P.sx(40),P.sy(132),AM)+T(P.sx(0)+12,P.sy(76)+20,'1900: 76',{c:AM,w:700})+T(P.sx(40)+12,P.sy(132)+20,'1940: 132',{c:AM,w:700})+T(62,24,'Einwohner in Mio.')+T(624,312,'Jahre seit 1900',{a:'end',c:TX3,s:11});
    GKUTIL.bild(fig,s+'</svg>');GKUTIL.st(fig,{p,t,fit,v:f(t),z:f(40)});
    ctl.querySelector('.ro').innerHTML='<span style="color:'+c+'">b = '+nf(1+p/100,4)+'</span><span>nach 40 Jahren: '+nf(f(40),0)+' Mio.</span><span>nach '+t+' Jahren: '+nf(f(t),0)+' Mio.</span>'+(fit?'<span style="color:'+TX3+'">Ringe: echte Werte von 1920, 1960, 1980 und 2000</span>':'')};
  ctl.innerHTML='<div class="ctl">'+lab('Zunahme pro Jahr in %',rng('p',0.2,2.4,0.01,p,'Zunahme pro Jahr'))+lab('Zeit t in Jahren',rng('t',0,100,1,t,'Zeit t'))+'</div><div class="ro"></div>';
  ctl.querySelectorAll('input').forEach(r=>r.oninput=()=>{if(r.dataset.r==='p')p=+r.value;else t=+r.value;draw()});draw()}

/* ---------- T2.5 Entscheidungsbaum für das Zufallsmodell ---------- */
const SIT={hotel:['Hotel','120 Reservierungen, jede wird unabhängig mit 4 % storniert. Gesucht: höchstens 1 Stornierung.','binom','Gezählt, p bleibt 0,04: <code class="ggb">Binomial(120, 0.04, 1, true)</code>'],
 brok:['Brokkoli','30 von 50 Portionen sind vitaminreich. 3 werden ohne Zurücklegen entnommen. Gesucht: alle 3 vitaminreich.','baum','Gezählt, aber p ändert sich: 30/50 · 29/49 · 28/48'],
 flasche:['Abfüllung','Die Füllmenge ist im Mittel 500 ml, die Standardabweichung 4 ml. Gesucht: weniger als 495 ml.','normal','Gemessen, μ und σ gegeben: <code class="ggb">Normal(500, 4, 495)</code>'],
 pass:['Passwort','8 Zeichen, jedes unabhängig aus 26 Buchstaben und 10 Ziffern. Gesucht: höchstens 1 Ziffer.','binom','Gezählt, p bleibt 10/36: <code class="ggb">Binomial(8, 10/36, 1, true)</code>']};
function modell(fig,ctl){let sit='hotel',leaf=null;const L={binom:[104,'Binomialverteilung'],baum:[304,'Baumdiagramm'],normal:[526,'Normalverteilung']};
  const box=(x,y,w,h,t1,t2)=>'<rect x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="#0E1626" stroke="'+LN+'" stroke-width="1.5"/>'+T(x,y+(t2?21:h/2+5),t1,{a:'middle',c:INK,s:15,w:650})+(t2?T(x,y+40,t2,{a:'middle',c:INK,s:15,w:650}):'');
  const draw=()=>{const ok=leaf&&SIT[sit][2]===leaf,c=!leaf?LN:ok?GR:CO,u=k=>leaf===k||(k==='zaehl'&&(leaf==='binom'||leaf==='baum')),ln=(a,k)=>'<path d="'+a+'" fill="none" stroke="'+(u(k)?c:LN)+'" stroke-width="'+(u(k)?4:2)+'"/>';
    let s='<svg viewBox="0 0 640 316" role="group" aria-label="Entscheidungsbaum: gezählt oder gemessen, p gleich oder nicht">'+ln('M320 58V78H204V118','zaehl')+ln('M320 58V78H526V236','normal')+ln('M204 170V194H104V236','binom')+ln('M204 170V194H304V236','baum')+box(320,10,300,48,'Wird gezählt oder gemessen?')+box(204,118,320,52,'Bleibt die Wahrscheinlichkeit','bei jedem Versuch gleich?');
    s+=T(194,104,'gezählt',{a:'end',c:TX,s:14})+T(536,104,'gemessen',{c:TX,s:14})+T(94,220,'ja',{a:'end',c:TX,s:14})+T(314,220,'nein',{c:TX,s:14});
    Object.keys(L).forEach(k=>{const on=leaf===k;s+='<g data-l="'+k+'" role="button" tabindex="0" aria-label="'+L[k][1]+'" style="cursor:pointer"><rect x="'+(L[k][0]-87)+'" y="236" width="174" height="56" rx="14" fill="'+(on?(ok?'#12301F':'#33180F'):'#16233C')+'" stroke="'+(on?c:'#40507A')+'" stroke-width="'+(on?3:1.5)+'"/>'+T(L[k][0],269,L[k][1],{a:'middle',c:INK,s:16,w:700})+'</g>'});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{sit,leaf});fig.querySelectorAll('[data-l]').forEach(g=>{const go=()=>{leaf=g.dataset.l;draw()};g.onclick=go;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});
    ctl.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===sit));
    ctl.querySelector('.txt').innerHTML=SIT[sit][1];ctl.querySelector('.ro').innerHTML='<span style="color:'+(ok?GR:leaf?CO:TX3)+'">'+(ok?SIT[sit][3]:leaf?'Das passt nicht zu diesem Text.':'Tippen Sie auf ein Modell.')+'</span>'};
  ctl.innerHTML='<div class="ctl"><div class="seg">'+Object.keys(SIT).map(k=>'<button type="button" data-s="'+k+'">'+SIT[k][0]+'</button>').join('')+'</div></div><p class="txt" style="font-size:17px;line-height:1.4;margin:4px 0 8px"></p><div class="ro"></div>';
  ctl.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sit=b.dataset.s;leaf=null;draw()});draw()}

const falsch={hotel:{baum:'Jede Reservierung wird mit denselben 4 % storniert. Die Wahrscheinlichkeit ändert sich nicht.',normal:'Stornierungen werden gezählt, nicht gemessen.'},brok:{binom:'Ohne Zurücklegen: Nach dem ersten Zug sind es 29 von 49, nicht mehr 30 von 50.',normal:'Portionen werden gezählt.'},flasche:{binom:'Eine Füllmenge in Milliliter wird gemessen, da gibt es keine Treffer.',baum:'Eine Füllmenge in Milliliter wird gemessen, da gibt es keine Züge.'}};
const wahl=(k,name,yes)=>({q:'Wählen Sie **'+name+'**, lesen Sie den Text und tippen Sie das passende Modell an.',ok:s=>s.sit===k&&s.leaf===SIT[k][2],no:s=>s.sit===k&&s.leaf?falsch[k][s.leaf]||'':'',yes});
const AUF={
 steil:[{q:'Ziehen Sie die Zeit dorthin, wo die Kurve **am steilsten** ist.',ok:s=>Math.abs(s.t-5)<0.06,no:s=>s.t>8?'Hier ist der Bestand groß, aber er wächst kaum mehr.':'',yes:'Nach 5 Monaten, momentan 200 Fische pro Monat. Unten hat $B^\\prime$ dort den Hochpunkt.'},
  {q:'Stellen Sie die Zeit auf **7 Monate** und vergleichen Sie beide Graphen.',ok:s=>Math.abs(s.t-7)<0.06,yes:'$B^{\\prime\\prime}$ ist negativ, $B^\\prime$ aber noch positiv: Es kommen weiter Fische dazu, nur jeden Monat weniger.'}],
 rate:[{q:'Ziehen Sie die Zeit über **4 Stunden** hinaus.',ok:s=>s.t>4.4,yes:'Solange die Leistung positiv ist, kommt Energie dazu. Sinkende Leistung heißt nur: Es geht langsamer.'},
  {q:'Nach welcher Zeit sind **30 kWh dazugekommen**?',ok:s=>Math.abs(s.I-30)<0.55,yes:'Nach rund 3,7 Stunden. Als Gleichung: $\\int_0^T P(t)\\,\\mathrm{d}t=30$.'},
  {q:'Zu Beginn waren 12 kWh im Akku. Wann sind es **48 kWh**?',ok:s=>Math.abs(s.I-36)<0.55,tip:'Es müssen $48-12=36$ kWh dazukommen.',yes:'Nach rund 4,2 Stunden: Anfangswert plus Integral ergibt den Bestand.'}],
 steck:[{q:'Schalten Sie **nur** „Start bei (0 | 1)“ ein.',ok:s=>s.A&&!s.B&&!s.C,yes:'Eine Bedingung legt nur $c=1$ fest. $a$ und $b$ sind noch frei.'},
  {q:'Schalten Sie so viele Bedingungen ein, dass nur **eine** Parabel übrig bleibt.',ok:s=>s.n===3,yes:'Drei Unbekannte brauchen drei Gleichungen: $f(x)=-0{,}25x^2+2x+1$.'}],
 zwei:[{q:'Stellen Sie die Zunahme so ein, dass die Kurve durch **beide Punkte** geht.',ok:s=>s.fit,no:s=>s.z>140&&s.p>1.6?'Zu viel: Der Zuwachs wächst selbst mit.':'',yes:'Rund 1,39 % pro Jahr. 74 : 40 = 1,85 wäre zu viel, weil jedes Jahr vom schon größeren Wert aus gewachsen wird.'},
  {q:'Nach wie vielen Jahren sind es **doppelt so viele** Einwohner wie 1900? Ziehen Sie die Zeit dorthin.',ok:s=>s.fit&&Math.abs(s.v-152)<2.6,no:s=>s.fit?'':'Zuerst muss die Kurve durch beide Punkte gehen.',yes:'Nach rund 50 Jahren. Die Verdoppelungszeit hängt nur von $b$ ab.'}],
 modell:[wahl('hotel','Hotel','Binomialverteilung mit $n=120$ und $p=0{,}04$.'),wahl('brok','Brokkoli','Baumdiagramm: Bei jedem Zug ändert sich die Wahrscheinlichkeit.'),wahl('flasche','Abfüllung','Normalverteilung mit $\\mu=500$ und $\\sigma=4$.')]
};
window.GKW=window.GKW||{};GKW.t2={steil,rate,steck,zwei,modell,rub:{},chk:{},auf:AUF};
})();
