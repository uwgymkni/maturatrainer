/* FA 3 · interaktive Abbildungen (Glascockpit-Stil). Farbregel: Cyan = Graph, Amber = Asymptote bzw. Fokus. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',GRID='#16223A',AX='#3A4866';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
const nf=(v,d)=>fmt(Math.round(v*Math.pow(10,d==null?2:d))/Math.pow(10,d==null?2:d)),nt=v=>String(nf(v)).replace(',','{,}'),ns=v=>(v<0?'−'+nf(-v):String(nf(v)));
function potenz(fig,ctl,G,I){I=I||{};let z=I.z||'2',a=I.a!=null?I.a:1,b=I.b!=null?I.b:0;const X0=-4,X1=4,Y0=-4,Y1=4,l=24,t=12,U=44,sx=x=>l+(x-X0)*U,sy=y=>t+(Y1-y)*U;
  const Z={'2':[x=>x*x,'x^2'],'3':[x=>x*x*x,'x^3'],'4':[x=>x**4,'x^4'],'-1':[x=>1/x,'x^{-1}'],'-2':[x=>1/(x*x),'x^{-2}'],'h':[x=>x>=0?Math.sqrt(x):NaN,'\\sqrt{x}']};
  const info={'2':'Hochzahl gerade und positiv: beide Äste oben (bei a > 0), symmetrisch zur y-Achse. Beispiel: Pizza mit doppeltem Durchmesser, viermal so große Fläche.','3':'Hochzahl ungerade und positiv: von links unten nach rechts oben (bei a > 0). Beispiel: Würfel mit doppelter Kante, achtfaches Volumen.','4':'Wie x², nur flacher um 0 und steiler außen.','-1':'Hochzahl −1: Hyperbel im I. und III. Quadranten (bei a > 0). Die Achsen sind Asymptoten, mit b verschoben. Beispiel: doppeltes Tempo, halbe Fahrzeit.','-2':'Hochzahl −2 (gerade): beide Äste oben, symmetrisch zur y-Achse, Asymptoten x = 0 und y = b. Beispiel: doppelter Abstand zur Lampe, ein Viertel der Helligkeit.','h':'Wurzelfunktion: nur für x ≥ 0 definiert, steigt immer langsamer. Beispiel: Seitenlänge eines Quadrats aus seiner Fläche.'};
  const draw=()=>{const f=x=>a*Z[z][0](x)+b;let s='<svg viewBox="0 0 400 380" role="img" aria-label="Potenzfunktion">';
    for(let x=X0;x<=X1;x++)s+='<line x1="'+sx(x)+'" y1="'+sy(Y0)+'" x2="'+sx(x)+'" y2="'+sy(Y1)+'" stroke="'+(x?GRID:AX)+'" stroke-width="'+(x?1:1.6)+'"/>'+(x?T(sx(x),sy(0)+15,ns(x),{a:'middle',c:TX3,s:10}):'');
    for(let y=Y0;y<=Y1;y++)s+='<line x1="'+sx(X0)+'" y1="'+sy(y)+'" x2="'+sx(X1)+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'" stroke-width="'+(y?1:1.6)+'"/>'+(y?T(sx(0)-6,sy(y)+4,ns(y),{a:'end',c:TX3,s:10}):'');
    if(z[0]==='-')s+='<line x1="'+sx(X0)+'" y1="'+sy(b)+'" x2="'+sx(X1)+'" y2="'+sy(b)+'" stroke="'+AM+'" stroke-width="2" stroke-dasharray="6 5"/>';
    let d='',pen=false;for(let i=0;i<=600;i++){const x=X0+(X1-X0)*i/600,y=f(x);if(!isFinite(y)||Math.abs(y)>9||(z[0]==='-'&&Math.abs(x)<0.02)){pen=false;continue}d+=(pen?'L':'M')+sx(x).toFixed(1)+' '+sy(y).toFixed(1);pen=true}
    s+='<clipPath id="ptc"><rect x="'+sx(X0)+'" y="'+sy(Y1)+'" width="'+(X1-X0)*U+'" height="'+(Y1-Y0)*U+'"/></clipPath><path clip-path="url(#ptc)" d="'+d+'" fill="none" stroke="'+CY+'" stroke-width="2.8"/>';
    if(z!=='-1'&&z!=='-2')s+='<circle cx="'+sx(1)+'" cy="'+sy(f(1))+'" r="5.5" fill="'+AM+'"/>'+T(sx(1)+8,sy(f(1))-8,'f(1) = '+ns(f(1)),{c:AM,s:12,w:700});
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex('f(x)='+(a===1?'':a===-1?'-':nt(a)+'\\cdot ')+Z[z][1]+(b?(b>0?'+':'')+nt(b):''),true);ctl.querySelector('.bhelp').innerHTML=info[z]+(a<0?' Negatives a spiegelt an der x-Achse.':'');GKUTIL.st(fig,{z,a,b})};
  const rng=(k,lab,min,max,st,val)=>'<label class="b6" style="display:inline-flex;gap:8px;align-items:center;margin-right:14px">'+lab+' = <input type="range" min="'+min+'" max="'+max+'" step="'+st+'" value="'+val+'" data-r="'+k+'" style="width:140px"> <span data-rv="'+k+'">'+ns(val)+'</span></label>';
  ctl.innerHTML='<div class="ctl">'+seg([['2','x²'],['3','x³'],['4','x⁴'],['-1','x⁻¹'],['-2','x⁻²'],['h','√x']],z,'data-z')+'</div><div class="ctl">'+rng('a','a',-2,2,0.5,a)+rng('b','b',-2,2,0.5,b)+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-z]').forEach(bt=>bt.onclick=()=>{z=bt.dataset.z;press(ctl,'data-z',bt);draw()});
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const v=+r.value;if(r.dataset.r==='a')a=v;else b=v;ctl.querySelector('[data-rv="'+r.dataset.r+'"]').textContent=ns(v);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const zs=[...ctl.querySelectorAll('[data-z]')];steps([...zs.map(b=>()=>b.click()),()=>sweep('[data-r="a"]',1,-2,1400,0.5,()=>sweep('[data-r="a"]',-2,1,1000,0.5,()=>{})),()=>{},()=>zs[0].click()],1500,done);})}
const axf=(l,r,t,b,X0,X1,dx,Y0,Y1,dy,lx,ly)=>{const sx=x=>l+(x-X0)*(r-l)/(X1-X0),sy=y=>b-(y-Y0)*(b-t)/(Y1-Y0);let s='';
  for(let x=X0;x<=X1+1e-9;x+=dx)s+='<line x1="'+sx(x)+'" y1="'+t+'" x2="'+sx(x)+'" y2="'+b+'" stroke="'+(Math.abs(x)<1e-9?AX:GRID)+'" stroke-width="'+(Math.abs(x)<1e-9?1.6:1)+'"/>'+T(sx(x),b+20,ns(x),{a:'middle',c:TX3,s:13});
  for(let y=Y0;y<=Y1+1e-9;y+=dy)s+='<line x1="'+l+'" y1="'+sy(y)+'" x2="'+r+'" y2="'+sy(y)+'" stroke="'+(Math.abs(y)<1e-9?AX:GRID)+'" stroke-width="'+(Math.abs(y)<1e-9?1.6:1)+'"/>'+T(l-8,sy(y)+5,ns(y),{a:'end',c:TX3,s:13});
  return {s:s+T(r,b+36,lx,{a:'end',c:TX3,s:13,f:'Inter'})+T(l+8,t+4,ly,{c:TX3,s:13,f:'Inter'}),sx,sy}};
/* ---------------------------------------------------------------- neue Abbildungen (21.12.) */
const DEMO=(fig,ctl,acts,ms)=>GKUTIL.play(fig,ctl,(Q,done)=>{let i=0;const nx=()=>{if(i>=acts.length){done();return}acts[i++]();Q.wait(ms||1300,nx)};nx()});
const SET=(ctl,q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}},CLK=(ctl,q)=>{const e=ctl.querySelector(q);if(e)e.click()};
const hd=(name,x,y,c)=>'<circle data-h="'+name+'" cx="'+x+'" cy="'+y+'" r="14" fill="'+c+'" fill-opacity=".18" stroke="'+c+'" stroke-width="2" style="cursor:grab;touch-action:none"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="'+c+'" pointer-events="none"/>';
function drag(fig,mv){fig.style.userSelect='none';fig.onpointerdown=e=>{const h=e.target.closest&&e.target.closest('[data-h]');if(!h)return;e.preventDefault();const name=h.dataset.h;
  const m=ev=>{const sv=fig.querySelector('svg'),pt=sv.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(sv.getScreenCTM().inverse());mv(name,p.x,p.y)};
  const up=()=>{window.removeEventListener('pointermove',m);window.removeEventListener('pointerup',up)};window.addEventListener('pointermove',m);window.addEventListener('pointerup',up)}}

/* FA 3.3: dieselbe Abbildung wie FA 3.1, Start bei x⁻² */
const potab=(fig,ctl,G)=>potenz(fig,ctl,G,{z:'-2',a:1,b:0});

/* ---------------------------------------------------------------- FA 3.4 Indirekte Proportionalität */
function hyperbel(fig,ctl){let a=12,x=2;const l=40,t=14,U=46,V=10.5,X1=9,Y1=24,sx=v=>l+v*U,sy=v=>t+(Y1-v)*V,lo=()=>Math.max(0.5,Math.ceil(a/24*2)/2);
  const draw=()=>{const y=a/x;let s='<svg viewBox="0 0 470 300" role="img" aria-label="Hyperbel a durch x mit Rechteck">';
    for(let v=0;v<=X1;v++)s+='<line x1="'+sx(v)+'" y1="'+sy(0)+'" x2="'+sx(v)+'" y2="'+sy(Y1)+'" stroke="'+(v?GRID:AX)+'" stroke-width="'+(v?1:1.6)+'"/>'+(v?T(sx(v),sy(0)+16,v,{a:'middle',c:TX3,s:11}):'');
    for(let v=0;v<=Y1;v+=2)s+='<line x1="'+sx(0)+'" y1="'+sy(v)+'" x2="'+sx(X1)+'" y2="'+sy(v)+'" stroke="'+(v?GRID:AX)+'" stroke-width="'+(v?1:1.6)+'"/>'+(v&&v%4===0?T(sx(0)-6,sy(v)+4,v,{a:'end',c:TX3,s:11}):'');
    s+='<rect x="'+sx(0)+'" y="'+sy(y)+'" width="'+(sx(x)-sx(0))+'" height="'+(sy(0)-sy(y))+'" fill="rgba(255,181,71,.14)" stroke="'+AM+'" stroke-width="1.6"/>';
    s+=T((sx(0)+sx(x))/2,(sy(0)+sy(y))/2+5,nf(x)+' · '+nf(y)+' = '+a,{a:'middle',c:AM,s:13,w:700});
    let d='';for(let i=0;i<=300;i++){const v=a/Y1+(X1-a/Y1)*i/300;d+=(i?'L':'M')+sx(v).toFixed(1)+' '+sy(a/v).toFixed(1)}
    s+='<path d="'+d+'" fill="none" stroke="'+CY+'" stroke-width="2.8"/>'+hd('P',sx(x),sy(y),NE)+T(sx(x)+16,sy(y)-12,'('+nf(x)+' | '+nf(y)+')',{c:NE,s:13,w:700});
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex('f(x)=\\frac{'+a+'}{x}\\qquad x\\cdot f(x)='+a,true);
    ctl.querySelector('.bhelp').innerHTML='Ziehen Sie den Punkt. f('+nf(x)+') = '+nf(y)+(2*x<=X1?', f('+nf(2*x)+') = '+nf(a/(2*x))+': doppeltes x, halber Wert.':'.')+' Die Fläche des Rechtecks ist immer x · f(x) = '+a+'.';GKUTIL.st(fig,{a,x})};
  drag(fig,(n,px)=>{let v=Math.round((px-l)/U*2)/2;v=Math.max(lo(),Math.min(8,v));if(v!==x){x=v;draw()}});
  ctl.innerHTML='<div class="ctl"><span class="b6" style="margin-right:8px">a =</span>'+seg([['6','6'],['12','12'],['24','24']],a,'data-a')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-a]').forEach(bt=>bt.onclick=()=>{a=+bt.dataset.a;x=Math.max(x,lo());press(ctl,'data-a',bt);draw()});draw();
  DEMO(fig,ctl,[()=>{x=1;draw()},()=>{x=2;draw()},()=>{x=4;draw()},()=>{x=8;draw()},()=>CLK(ctl,'[data-a="24"]'),()=>{CLK(ctl,'[data-a="12"]');x=2;draw()}],1300)}

/* ---------------------------------------------------------------- Parameter aus zwei Punkten (FA 3.2) */
function param(fig,ctl){const F=[['A',3,12,2,-2,14,2],['B',4,.5,-3,-2,10,2],['C',-2,-16,3,-18,4,4]],Z=[-3,-2,-1,1,2,3];let c=0,a=1,z=1;
  const draw=()=>{const [n,p,q,zz,Y0,Y1,dy]=F[c],g=axf(54,606,18,270,0,3,1,Y0,Y1,dy,'x','f(x)'),{sx,sy}=g,f=x=>a*Math.pow(x,z),h1=Math.abs(f(1)-p)<1e-9,h2=Math.abs(f(2)-q)<1e-9;
    let s='<svg viewBox="0 0 640 312" role="img" aria-label="Potenzfunktion durch zwei Punkte"><defs><clipPath id="pmc"><rect x="54" y="18" width="552" height="252"/></clipPath></defs>'+g.s,d='';
    for(let i=0;i<=300;i++){const x=.04+2.96*i/300,y=Math.max(Y0-40,Math.min(Y1+40,f(x)));d+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(y).toFixed(1)}
    s+='<path clip-path="url(#pmc)" d="'+d+'" fill="none" stroke="'+(h1&&h2?CY:NE)+'" stroke-width="3"/>';
    [[1,p,h1],[2,q,h2]].forEach(P=>s+='<circle cx="'+sx(P[0])+'" cy="'+sy(P[1])+'" r="9" fill="'+(P[2]?CY:'#0A1120')+'" stroke="'+CY+'" stroke-width="3"/>'+T(sx(P[0])+15,sy(P[1])+(P[1]<0?22:-12),'('+P[0]+' | '+ns(P[1])+')',{c:NE,s:15,w:700}));
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex('f(x)='+(a===1?'':a===-1?'-':nt(a)+'\\cdot ')+'x^{'+z+'}')+'<br>'+tex('f(1)='+nt(f(1)))+' &nbsp; '+tex('f(2)='+nt(f(2)));
    ctl.querySelector('.bhelp').innerHTML=h1&&h2?'Beide Punkte getroffen.':h1?'Der erste Punkt passt. Verdoppelt man x von 1 auf 2, soll der Wert mit '+ns(q/p)+' multipliziert werden.':'An der Stelle 1 ist f(1) = a, denn 1 hoch irgendetwas bleibt 1.';GKUTIL.st(fig,{c,a,z,h1,h2})};
  ctl.innerHTML='<div class="ctl">'+seg(F.map((f,i)=>[i,'Fall '+f[0]]),0,'data-c')+'</div><div class="ctl"><label class="b6" style="display:inline-flex;gap:8px;align-items:center">a = <input type="range" min="-4" max="6" step="1" value="1" data-a> <span data-av>1</span></label></div><div class="ctl"><span class="b6" style="color:var(--tx3);font-size:15px">Hochzahl z</span>'+Z.map(v=>'<button type="button" class="btn sec" data-z="'+v+'" aria-pressed="'+(v===z)+'">'+ns(v)+'</button>').join('')+'</div><div class="ex"></div><div class="bhelp on"></div>';
  const sa=v=>{a=v;ctl.querySelector('[data-a]').value=v;ctl.querySelector('[data-av]').textContent=ns(v);draw()},sz=v=>{z=v;press(ctl,'data-z',ctl.querySelector('[data-z="'+v+'"]'));draw()};
  ctl.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{c=+b.dataset.c;press(ctl,'data-c',b);draw()});ctl.querySelector('[data-a]').oninput=e=>sa(+e.target.value);ctl.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>sz(+b.dataset.z));draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{c=0;press(ctl,'data-c',ctl.querySelector('[data-c="0"]'));const L=[()=>sa(2),()=>sa(3),()=>sz(3),()=>sz(2)];let i=0;const nx=()=>{if(i>=L.length){Q.wait(1200,()=>{sa(1);sz(1);done()});return}L[i++]();Q.wait(1500,nx)};nx()})}

window.GKW=window.GKW||{};const AUF={
 param:[
  {q:'Fall A: Treffen Sie zuerst den **linken Punkt**.',ok:s=>s.c===0&&s.a===3,yes:'$f(1)=a\\cdot 1^z=a$, also $a=3$. Die Hochzahl spielt an der Stelle 1 keine Rolle.'},
  {q:'Treffen Sie auch den **rechten Punkt**.',ok:s=>s.c===0&&s.h1&&s.h2,tip:'Von 3 auf 12: mal 4. Welche Hochzahl macht aus 2 die 4?',yes:'$2^z=4$, also $z=2$. Der Faktor beim Verdoppeln verrät die Hochzahl.'},
  {q:'**Fall B**: Treffen Sie beide Punkte.',ok:s=>s.c===1&&s.h1&&s.h2,no:s=>s.c===1&&s.h1&&s.z>0?'Der Wert wird beim Verdoppeln kleiner. Also ist die Hochzahl negativ.':'',tip:'Von 4 auf 0,5 ist mal $\\frac{1}{8}$, und $\\frac{1}{8}=2^{-3}$.',yes:'$a=4$ und $2^z=\\frac{1}{8}$, also $z=-3$.'},
  {q:'**Fall C**: Und jetzt mit negativen Werten.',ok:s=>s.c===2&&s.h1&&s.h2,tip:'Von −2 auf −16 ist mal 8.',yes:'$a=-2$ und $2^z=8$, also $z=3$.'}],
 potab:[
  {q:'Verschieben Sie den Graphen **um 1 nach unten**. Wo liegt jetzt die waagrechte Asymptote?',ok:s=>s.z==='-2'&&s.b===-1,yes:'Bei $y=-1$: Für große $|x|$ nähert sich $\\frac{1}{x^2}-1$ dem Wert $-1$.'},
  {q:'Stellen Sie **a = 2** ein. Was passiert mit dem Graphen?',ok:s=>s.a===2,yes:'Er wird in $y$-Richtung gestreckt: Jeder Abstand zur Asymptote verdoppelt sich.'},
  {q:'Spiegeln Sie den Graphen an der $x$-Achse.',ok:s=>s.a<0,yes:'Ein negatives $a$ spiegelt an der $x$-Achse: Die Äste zeigen nach unten.'}],
 hyperbel:[
  {q:'Ziehen Sie den Punkt auf **x = 3**.',ok:s=>s.x===3,yes:'$f(3)=\\frac{12}{3}=4$. Das Rechteck hat die Fläche $3\\cdot 4=12$.'},
  {q:'Jetzt **doppelt so weit**: x = 6.',ok:s=>s.x===6,yes:'$f(6)=2$, halb so viel wie bei 3. Die Fläche bleibt $6\\cdot 2=12$.'},
  {q:'Wählen Sie **a = 24**. Was zeigt jetzt die Fläche des Rechtecks?',ok:s=>s.a===24,yes:'Immer 24: Bei indirekter Proportionalität ist das Produkt $x\\cdot f(x)$ fest.'}],
 potenz:[
  {q:'Welche Hochzahl ergibt einen Graphen **von links unten nach rechts oben**? Wählen Sie sie.',ok:s=>s.z==='3',yes:'Ungerade positive Hochzahl: $x^3$ geht von links unten nach rechts oben.'},
  {q:'Wählen Sie $x^{-1}$ und verschieben Sie den Graphen **um 1 nach oben**. Wo liegt jetzt die waagrechte Asymptote?',ok:s=>s.z==='-1'&&s.b===1,yes:'Bei $y=1$: Für große $|x|$ nähert sich der Graph dem Wert $b$.'},
  {q:'Spiegeln Sie $x^2$ an der $x$-Achse.',ok:s=>s.z==='2'&&s.a<0,yes:'Ein negatives $a$ spiegelt an der $x$-Achse: Beide Äste zeigen nach unten.'}]};
GKW.fa3={potenz,param,potab,hyperbel,chk:{},auf:AUF};
})();
