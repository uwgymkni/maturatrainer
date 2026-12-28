/* AN 4 · interaktive Abbildungen (Glascockpit-Stil) */
(function(){
const {tex,md,fmt,ev}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',GR='#5BD38A',CO='#FF7A59',MA='#C9D2E0',TX='#AEB9CC',TX3='#8A97AD',LN='#2A3650',INK='#E6ECF5',GRID='#111A2B';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const nf=(v,d)=>fmt(Number(v.toFixed(d==null?2:d))).replace(/^-/,'−');
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const simpson=(f,a,b,n)=>{n=n||200;if(Math.abs(b-a)<1e-12)return 0;const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3};
function panel(o){const {x0,x1,y0,y1,X,Y,W,H}=o,sx=x=>X+(x-x0)/(x1-x0)*W,sy=y=>Y+H-(y-y0)/(y1-y0)*H;
  const axes=(xs,ys,lab)=>{let s='';xs.forEach(x=>{s+='<line x1="'+sx(x)+'" y1="'+Y+'" x2="'+sx(x)+'" y2="'+(Y+H)+'" stroke="'+GRID+'"/>'});ys.forEach(y=>{s+='<line x1="'+X+'" y1="'+sy(y)+'" x2="'+(X+W)+'" y2="'+sy(y)+'" stroke="'+GRID+'"/>'+T(X-6,sy(y)+4,nf(y,1).replace(',0',''),{a:'end',c:TX3,s:10})});
    const ax=Math.min(Y+H,Math.max(Y,sy(0)));s+='<line x1="'+X+'" y1="'+ax+'" x2="'+(X+W)+'" y2="'+ax+'" stroke="'+TX3+'"/>';if(x0<=0&&x1>=0)s+='<line x1="'+sx(0)+'" y1="'+Y+'" x2="'+sx(0)+'" y2="'+(Y+H)+'" stroke="'+TX3+'"/>';
    xs.forEach(x=>{s+=T(sx(x),ax+14,nf(x,1).replace(',0',''),{a:'middle',c:TX3,s:10})});if(lab)s+=T(X+8,Y+14,lab,{c:TX,s:13,w:700});return s};
  const path=(f,a,b,n)=>{n=n||200;let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(f(x)).toFixed(1)}return d};
  const area=(f,a,b,pos)=>{if(b<=a)return '';let d='M'+sx(a)+' '+sy(0);const n=120;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,v=f(x);d+='L'+sx(x).toFixed(1)+' '+sy(pos==null?v:(pos?Math.max(0,v):Math.min(0,v))).toFixed(1)}return d+'L'+sx(b)+' '+sy(0)+'Z'};
  return {sx,sy,axes,path,area,ix:px=>x0+(px-X)/W*(x1-x0),clip:id=>'<clipPath id="'+id+'"><rect x="'+X+'" y="'+Y+'" width="'+W+'" height="'+H+'"/></clipPath>'}}

/* ---------- AN 4.1 Streifen ---------- */
const FS={s:{f:x=>0.3*x*x+0.5,lab:'steigt',y1:8.5},h:{f:x=>-0.35*(x-2.6)**2+4.2,lab:'Hügel',y1:5},d:{f:x=>4.5*Math.pow(0.7,x),lab:'fällt',y1:5}};
function streifen(fig,ctl){let K='s',n=4,mode='b',an=0;
  const sums=()=>{const f=FS[K].f,dx=5/n;let U=0,O=0;const r=[];for(let i=0;i<n;i++){let lo=Infinity,hi=-Infinity;for(let j=0;j<=12;j++){const v=f(i*dx+dx*j/12);lo=Math.min(lo,v);hi=Math.max(hi,v)}U+=lo*dx;O+=hi*dx;r.push([lo,hi])}return {U,O,r,dx}};
  const draw=()=>{const F=FS[K],P=panel({x0:-0.2,x1:5.4,y0:-0.4,y1:F.y1,X:46,Y:14,W:570,H:276}),S=sums(),I=simpson(F.f,0,5);
    let s='<svg viewBox="0 0 640 320" role="img" aria-label="Unter- und Obersumme mit '+n+' Streifen">'+P.axes([1,2,3,4,5],F.y1>6?[2,4,6,8]:[1,2,3,4],'');
    S.r.forEach((r,i)=>{const x=i*S.dx;if(mode!=='u')s+='<rect x="'+P.sx(x)+'" y="'+P.sy(r[1])+'" width="'+(P.sx(x+S.dx)-P.sx(x))+'" height="'+(P.sy(0)-P.sy(r[1]))+'" fill="rgba(255,181,71,.16)" stroke="'+AM+'" stroke-width="'+(n>30?0.4:1)+'"/>';
      if(mode!=='o')s+='<rect x="'+P.sx(x)+'" y="'+P.sy(r[0])+'" width="'+(P.sx(x+S.dx)-P.sx(x))+'" height="'+(P.sy(0)-P.sy(r[0]))+'" fill="rgba(92,225,230,.30)" stroke="'+CY+'" stroke-width="'+(n>30?0.4:1)+'"/>'});
    s+='<path d="'+P.path(F.f,0,5)+'" fill="none" stroke="'+INK+'" stroke-width="2.6"/>';
    s+=T(610,30,'n = '+n,{a:'end',c:INK,s:15,w:700});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{K,n,mode,d:S.O-S.U});ctl.querySelector('.ro').innerHTML='<span style="color:'+CY+'">U = '+nf(S.U,3)+'</span><span style="color:'+AM+'">O = '+nf(S.O,3)+'</span><span>Abstand '+nf(S.O-S.U,3)+'</span><span style="color:'+AM+'">Integral ≈ '+nf(I,3)+'</span>'};
  ctl.innerHTML='<div class="ctl">'+seg([['s','steigend'],['h','Hügel'],['d','fallend']],'s','data-f')+seg([['u','Untersumme'],['o','Obersumme'],['b','beide']],'b','data-m')+'</div><div class="ctl" style="align-items:flex-end"><label style="flex:1 1 260px"><span class="b6" style="font-size:12px;color:var(--tx3)">Anzahl der Streifen</span><input type="range" min="1" max="40" step="1" value="4" aria-label="Anzahl der Streifen"></label><button class="btn pri" type="button" data-go>Streifen verfeinern</button></div><div class="ro"></div>';
  const r=ctl.querySelector('input');r.oninput=()=>{cancelAnimationFrame(an);n=+r.value;draw()};
  ctl.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{K=b.dataset.f;ctl.querySelectorAll('[data-f]').forEach(z=>z.setAttribute('aria-pressed',z===b));draw()});
  ctl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;ctl.querySelectorAll('[data-m]').forEach(z=>z.setAttribute('aria-pressed',z===b));draw()});
  ctl.querySelector('[data-go]').onclick=()=>{cancelAnimationFrame(an);const st=performance.now();const step=ts=>{const k=RM?1:Math.min(1,(ts-st)/3200);n=Math.max(1,Math.round(1+39*k*k));r.value=n;draw();if(k<1)an=requestAnimationFrame(step)};an=requestAnimationFrame(step)};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);done()},{btn:'[data-go]'})}

/* ---------- AN 4.2 Fläche und Stammfunktion ---------- */
function flaeche(fig,ctl){let a=1,b=4;const f=x=>0.3*x*x-1.2*x+2,F=x=>0.1*x**3-0.6*x*x+2*x;
  const draw=()=>{const A=panel({x0:-0.2,x1:5.4,y0:-0.3,y1:4.2,X:56,Y:10,W:560,H:140}),B=panel({x0:-0.2,x1:5.4,y0:-0.6,y1:8.2,X:56,Y:172,W:560,H:136});
    let s='<svg viewBox="0 0 640 320" role="img" aria-label="Fläche unter f und Stammfunktion F mit F(b) minus F(a)"><defs>'+A.clip('flA')+B.clip('flB')+'</defs>'+A.axes([1,2,3,4,5],[2,4],'f')+B.axes([1,2,3,4,5],[2,4,6,8],'F');
    s+='<g clip-path="url(#flA)"><path d="'+A.area(f,Math.min(a,b),Math.max(a,b))+'" fill="rgba(92,225,230,.28)"/><path d="'+A.path(f,0,5)+'" fill="none" stroke="'+CY+'" stroke-width="3"/></g>';
    s+='<g clip-path="url(#flB)"><path d="'+B.path(F,0,5)+'" fill="none" stroke="'+AM+'" stroke-width="3"/></g>';
    [a,b].forEach((x,i)=>{s+='<line x1="'+A.sx(x)+'" y1="'+A.sy(0)+'" x2="'+B.sx(x)+'" y2="'+B.sy(F(x))+'" stroke="'+TX3+'" stroke-dasharray="3 4"/><circle cx="'+B.sx(x)+'" cy="'+B.sy(F(x))+'" r="6" fill="'+AM+'"/>'+T(A.sx(x),A.sy(0)+28,i?'b':'a',{a:'middle',c:INK,w:700})});
    const xr=B.sx(Math.max(a,b))+18;s+='<line x1="'+(B.sx(Math.min(a,b))-4)+'" y1="'+B.sy(F(Math.min(a,b)))+'" x2="'+xr+'" y2="'+B.sy(F(Math.min(a,b)))+'" stroke="'+AM+'" stroke-dasharray="4 3"/><path d="M'+(xr-6)+' '+B.sy(F(a))+' H'+xr+' V'+B.sy(F(b))+' H'+(xr-6)+'" fill="none" stroke="'+AM+'" stroke-width="2.6"/>'+T(xr+8,(B.sy(F(a))+B.sy(F(b)))/2+4,'F(b) − F(a)',{c:AM,s:12});
    fig.innerHTML=s+'</svg>';const I=simpson(f,a,b);GKUTIL.st(fig,{a,b,D:F(b)-F(a)});ctl.querySelector('.ro').innerHTML='<span style="color:'+CY+'">'+(a<=b?'Fläche oben ≈ '+nf(I,3):'Fläche ≈ '+nf(-I,3)+', Integral von a bis b ≈ '+nf(I,3))+'</span><span style="color:'+AM+'">F('+nf(b,1)+') − F('+nf(a,1)+') = '+nf(F(b),3)+' − '+nf(F(a),3)+' = '+nf(F(b)-F(a),3)+'</span>'};
  ctl.innerHTML='<div class="ctl"><label style="flex:1 1 200px"><span class="b6" style="font-size:12px;color:var(--tx3)">untere Grenze a</span><input type="range" min="0" max="5" step="0.1" value="1" data-r="a" aria-label="untere Grenze a"></label><label style="flex:1 1 200px"><span class="b6" style="font-size:12px;color:var(--tx3)">obere Grenze b</span><input type="range" min="0" max="5" step="0.1" value="4" data-r="b" aria-label="obere Grenze b"></label></div><div class="ro"></div><p class="b6" style="font-size:12px;color:var(--tx3);margin:6px 0 0">f(x) = 0,3x² − 1,2x + 2, F(x) = 0,1x³ − 0,6x² + 2x</p>';
  ctl.querySelectorAll('input').forEach(r=>r.oninput=()=>{if(r.dataset.r==='a')a=+r.value;else b=+r.value;draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-r="b"]',4,5,900,0.1,()=>sweep('[data-r="a"]',1,0,900,0.1,()=>Q.wait(700,()=>sweep('[data-r="b"]',5,2,1200,0.1,()=>{sweep('[data-r="a"]',0,1,800,0.1,()=>{});sweep('[data-r="b"]',2,4,800,0.1,done)}))));})}

/* ---------- AN 4.3 Integral gegen Fläche ---------- */
function pendel(fig,ctl){let b=7;const f=x=>0.12*x*(x-2)*(x-5)*(x-7);
  const draw=()=>{const P=panel({x0:-0.3,x1:7.8,y0:-4.2,y1:6.8,X:46,Y:14,W:570,H:276});let s='<svg viewBox="0 0 640 320" role="img" aria-label="Integral und Flächeninhalt bis zur oberen Grenze '+nf(b,1)+'"><defs>'+P.clip('pdC')+'</defs>'+P.axes([1,2,3,4,5,6,7],[-4,-2,2,4,6],'');
    s+='<g clip-path="url(#pdC)"><path d="'+P.area(f,0,b,true)+'" fill="rgba(92,225,230,.35)"/><path d="'+P.area(f,0,b,false)+'" fill="rgba(255,122,89,.35)"/><path d="'+P.path(f,0,7.6)+'" fill="none" stroke="'+INK+'" stroke-width="2.6"/></g>';
    s+='<line x1="'+P.sx(b)+'" y1="14" x2="'+P.sx(b)+'" y2="290" stroke="'+AM+'" stroke-width="2"/>'+T(P.sx(b)+(b>5.5?-6:6),30,'b = '+nf(b,1),{c:AM,a:b>5.5?'end':'start'});
    const I=simpson(f,0,b,400),A=simpson(x=>Math.abs(f(x)),0,b,400);s+='<rect x="60" y="22" width="232" height="58" rx="10" fill="#0A1120" stroke="'+LN+'"/>'+T(74,46,'Integral '+nf(I,2),{c:AM,w:700})+T(74,68,'Flächeninhalt '+nf(A,2),{c:TX,w:700});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{b,I,A});ctl.querySelector('.ro').innerHTML='<span style="color:'+CY+'">über der Achse: +</span><span style="color:'+CO+'">unter der Achse: −</span>'+(Math.abs(I)<0.15&&A>0.5?'<span style="color:'+MA+'">Integral fast 0, Fläche nicht</span>':'')};
  ctl.innerHTML='<div class="ctl"><label style="flex:1 1 320px"><span class="b6" style="font-size:12px;color:var(--tx3)">obere Grenze b</span><input type="range" min="0" max="7.5" step="0.05" value="7" aria-label="obere Grenze b"></label></div><div class="ro"></div>';
  ctl.querySelector('input').oninput=e=>{b=+e.target.value;draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('input[type=range]',0,7.5,4000,0.05,()=>Q.wait(600,()=>sweep('input[type=range]',7.5,7,600,0.05,done)));})}

/* ---------- AN 4.3 Zufluss und Bestand ---------- */
function teich(fig,ctl){let t=3;const r=x=>50-10*x,W=x=>200+50*x-5*x*x;
  const draw=()=>{const A=panel({x0:-0.2,x1:8.4,y0:-35,y1:60,X:56,Y:10,W:560,H:140}),B=panel({x0:-0.2,x1:8.4,y0:150,y1:340,X:56,Y:172,W:560,H:136});
    let s='<svg viewBox="0 0 640 320" role="img" aria-label="Zuflussrate und Wassermenge nach '+nf(t,1)+' Minuten"><defs>'+A.clip('tcA')+B.clip('tcB')+'</defs>'+A.axes([1,2,3,4,5,6,7,8],[-25,25,50],'')+B.axes([1,2,3,4,5,6,7,8],[200,250,300],'');
    s+='<g clip-path="url(#tcA)"><path d="'+A.area(r,0,t,true)+'" fill="rgba(92,225,230,.32)"/><path d="'+A.area(r,0,t,false)+'" fill="rgba(255,122,89,.32)"/><path d="'+A.path(r,0,8)+'" fill="none" stroke="'+CY+'" stroke-width="3"/></g>';
    s+='<g clip-path="url(#tcB)"><path d="'+B.path(W,0,8)+'" fill="none" stroke="'+AM+'" stroke-width="1.4" stroke-dasharray="4 5" opacity=".6"/><path d="'+B.path(W,0,t)+'" fill="none" stroke="'+AM+'" stroke-width="3.2"/></g><circle cx="'+B.sx(t)+'" cy="'+B.sy(W(t))+'" r="7" fill="'+AM+'"/>';
    s+=T(610,26,'Rate r in L/min',{a:'end',c:CY,s:12})+T(610,188,'Wassermenge W in L',{a:'end',c:AM,s:12});s+='<line x1="'+A.sx(t)+'" y1="10" x2="'+A.sx(t)+'" y2="308" stroke="'+TX3+'" stroke-dasharray="3 4"/>';fig.innerHTML=s+'</svg>';
    const I=W(t)-200;GKUTIL.st(fig,{t,I});ctl.querySelector('.ro').innerHTML='<span>t = '+nf(t,1)+' min</span><span style="color:'+CY+'">r(t) = '+nf(r(t),1)+' L/min</span><span style="color:'+AM+'">∫ r = '+nf(I,1)+' L '+(I>=0?'dazu':'')+'</span><span style="color:'+AM+'">W(t) = 200 + '+nf(I,1)+' = '+nf(W(t),1)+' L</span>'+(Math.abs(t-5)<0.06?'<span style="color:'+MA+'">r = 0: höchster Wasserstand</span>':'')};
  ctl.innerHTML='<div class="ctl"><label style="flex:1 1 320px"><span class="b6" style="font-size:12px;color:var(--tx3)">Zeit t in Minuten</span><input type="range" min="0" max="8" step="0.1" value="3" aria-label="Zeit t"></label></div><div class="ro"></div><p class="b6" style="font-size:12px;color:var(--tx3);margin:6px 0 0">r(t) = 50 − 10t, zu Beginn 200 L im Teich</p>';
  ctl.querySelector('input').oninput=e=>{t=+e.target.value;draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('input[type=range]',0,8,4000,0.1,()=>Q.wait(600,()=>sweep('input[type=range]',8,3,1200,0.1,done)));})}

/* ---------- Checks ---------- */
function f1(str){if(!String(str||'').trim())return [0,'Noch kein Term eingetragen.'];const g=ev(str,['b']);if(!g)return [0,'Den Term kann ich nicht lesen. Verwenden Sie b.'];
  const ok=[1,3,-2].every(b=>Math.abs(g({b})-(b+4))<1e-9);if(ok)return [1,'Richtig: F(1) = b + 4.'];
  if([1,3,-2].every(b=>Math.abs(g({b})-(b-4))<1e-9))return [0,'Vorzeichen: F(5) − F(1) = −4, also F(1) = F(5) + 4.'];return [0,'Noch nicht. Hauptsatz: ∫₁⁵ f = F(5) − F(1).']}
const rub={teich:{min:6,need:4,crit:[
 {t:'Größe genannt: Wasser bzw. Wassermenge',any:[/wasser/i]},
 {t:'Zeitraum genannt: die ersten 10 Minuten',any:[/(10|zehn)\s*(min|minuten)/i,/zwischen\s*(0|null).{0,20}(10|zehn)/i,/t\s*=\s*0.{0,20}t\s*=\s*10/i]},
 {t:'Wert mit Einheit: 350 Liter',all:[/350\s*(l\b|liter)/i],any:[/350\s*(l\b|liter)(?!\s*(pro|je|\/|in der)\s*(min|minute))/i]},
 {t:'Richtung: fließt hinein bzw. kommt dazu',any:[/fließ|zufl|hinein|dazu|nimmt.{0,60}zu|zunimm|gelangt|kommen.{0,30}(dazu|hinzu)/i]},
 {t:'„insgesamt“',opt:true,any:[/insgesamt|gesamt|zusammen/i]}],
 flags:[{re:/350\s*(l\b|liter)\s*(pro|je|\/)\s*(min|minute)/i,msg:'Das Integral einer Rate in L/min hat die Einheit Liter, nicht Liter pro Minute.'},{re:/fläche/i,msg:'„Fläche“ ist keine Deutung im Kontext.'},{re:/im teich sind|befinden sich|enthält/i,msg:'350 L ist die Änderung. Wie viel im Teich ist, hängt noch vom Anfangswert ab.'}]}};
const AUF={
 streifen:[
  {q:'Wählen Sie die **fallende** Funktion. An welchem Rand eines Streifens liegt jetzt der kleinste Wert?',ok:s=>s.K==='d',yes:'Am rechten Rand. Wer bei fallenden Funktionen immer links nimmt, rechnet die Obersumme.'},
  {q:'Machen Sie den Abstand zwischen O und U **kleiner als 1**.',ok:s=>s.d<1,tip:'Mehr Streifen. Ziehen Sie den Regler nach rechts.',yes:'Je schmaler die Streifen, desto näher rücken U und O zusammen. Das Integral liegt immer dazwischen.'},
  {q:'Stellen Sie **genau 5 Streifen** ein. Wie breit ist jetzt jeder?',ok:s=>s.n===5,yes:'Breite 1. Dann ist U einfach die Summe der passenden Funktionswerte, wie im durchgerechneten Beispiel unten.'}],
 flaeche:[
  {q:'Machen Sie **a = b**. Was passiert mit F(b) − F(a)?',ok:s=>Math.abs(s.a-s.b)<1e-9,yes:'Null. Ohne Breite gibt es keine Fläche, und F(b) − F(a) ist ebenfalls 0.'},
  {q:'Vertauschen Sie die Grenzen: **a größer als b**. Was passiert mit dem Vorzeichen?',ok:s=>s.a>s.b+1e-9,yes:'F(b) − F(a) wird negativ, die Fläche bleibt gleich groß. Das Integral merkt sich die Richtung von a nach b.'}],
 pendel:[
  {q:'Schieben Sie b so, dass das **Integral fast 0** ist, die Fläche aber nicht.',ok:s=>Math.abs(s.I)<0.15&&s.A>0.5,tip:'Suchen Sie zwischen 2 und 5.',yes:'Die Teile über und unter der Achse heben sich auf. Der Flächeninhalt zählt beide positiv.'},
  {q:'Finden Sie ein b, bei dem das **Integral negativ** ist.',ok:s=>s.I<-0.1,yes:'Dann liegt mehr Fläche unter der Achse als darüber. Ein Flächeninhalt ist dagegen nie negativ.'}],
 teich:[
  {q:'Wann ist **am meisten Wasser** im Teich? Ziehen Sie t dorthin.',ok:s=>Math.abs(s.t-5)<0.06,no:s=>s.t>5.05?'Hier sinkt der Wasserstand schon. Die Rate ist negativ.':'',yes:'Bei t = 5 ist die Rate 0. Bis dahin fließt Wasser zu, danach fließt es ab.'},
  {q:'Ziehen Sie t so, dass **120 L dazugekommen** sind.',ok:s=>Math.abs(s.I-120)<0.6,yes:'Das passt bei t = 4 und bei t = 6. Im Teich sind dann 200 + 120 = 320 L: Das Integral ist der Zuwachs, der Bestand braucht noch den Anfangswert.'}]
};
window.GKW=window.GKW||{};GKW.an4={streifen,flaeche,pendel,teich,rub,chk:{f1},auf:AUF};
})();
