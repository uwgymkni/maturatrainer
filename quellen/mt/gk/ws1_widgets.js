/* WS 1 · interaktive Abbildungen (Glascockpit-Stil). Farbregel: Cyan = Daten, Amber = worauf man gerade schaut, Rest neutral. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',GRID='#111A2B',BG='#0A1120';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const nf=(v,d)=>fmt(Number(v.toFixed(d==null?2:d))).replace(/^-/,'−');
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
const slider=(lab,attr,min,max,step,val)=>'<label style="flex:1 1 220px"><span class="b6" style="font-size:12px;color:var(--tx3)">'+lab+' <b data-v="'+attr+'" style="color:var(--tx)"></b></span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'" data-r="'+attr+'" style="width:100%"></label>';
const tween=(ms,fn)=>{if(RM){fn(1);return}let st=null;const f=t=>{if(!st)st=t;const k=Math.min(1,(t-st)/ms);fn(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const med=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2};
/* Quartile: Bei ungerader Anzahl zählt der Median zu beiden Hälften */
const quart=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length,h=Math.ceil(n/2);return [med(s.slice(0,h)),med(s.slice(n-h))]};

/* ---------------------------------------------------------------- Boxplot lesen */
const BOX=[121,123,124,124,125,125,127,127,128,128,128,130,131,131,132,132,134,137,139,144];
function boxplot(fig,ctl){let part=null,dots=false;
  const mn=121,q1=125,md=128,q3=132,mx=144,sx=v=>50+(v-116)/(148-116)*560;
  const HELP={min:'Minimum 121 cm: Das kleinste Kind ist genau 121 cm groß. Das ist ein echter Wert.',q1:'q₁ = 125 cm: Mindestens 25 % der Kinder sind höchstens 125 cm groß, mindestens 75 % mindestens 125 cm.',
   med:'Median 128 cm: Mindestens die Hälfte ist höchstens 128 cm groß, mindestens die Hälfte mindestens 128 cm.',q3:'q₃ = 132 cm: Mindestens 75 % der Kinder sind höchstens 132 cm groß.',
   max:'Maximum 144 cm: Das größte Kind ist genau 144 cm groß.',box:'Die Box: Mindestens die Hälfte der Kinder ist zwischen 125 cm und 132 cm groß. Ihre Breite, 7 cm, heißt Quartilsabstand.',
   rng:'Spannweite: 144 cm − 121 cm = 23 cm. Sie hängt nur am kleinsten und am größten Kind.'};
  const draw=()=>{const c=k=>part===k?AM:CY,w=k=>part===k?4:2.4;
    let s='<svg viewBox="0 0 640 '+(dots?300:200)+'" role="img" aria-label="Boxplot der Körpergröße von 20 Kindern">';
    for(let v=116;v<=148;v+=2)s+='<line x1="'+sx(v)+'" y1="150" x2="'+sx(v)+'" y2="'+(v%4?156:160)+'" stroke="'+TX3+'"/>'+(v%4?'':T(sx(v),176,v,{a:'middle',c:TX3,s:11}));
    s+='<line x1="'+sx(116)+'" y1="150" x2="'+sx(148)+'" y2="150" stroke="'+TX3+'"/>'+T(sx(148),194,'cm',{a:'end',c:TX3,s:11});
    if(part==='rng')s+='<path d="M'+sx(mn)+' 34 V26 H'+sx(mx)+' V34" fill="none" stroke="'+AM+'" stroke-width="2.4"/>'+T((sx(mn)+sx(mx))/2,20,'23 cm',{a:'middle',c:AM,w:700});
    s+='<rect data-p="box" x="'+sx(q1)+'" y="56" width="'+(sx(q3)-sx(q1))+'" height="64" rx="4" fill="'+(part==='box'?'rgba(255,181,71,.18)':'rgba(92,225,230,.08)')+'" stroke="'+c('box')+'" stroke-width="'+w('box')+'" style="cursor:pointer"/>';
    s+='<line x1="'+sx(mn)+'" y1="88" x2="'+sx(q1)+'" y2="88" stroke="'+(part==='rng'?AM:CY)+'" stroke-width="2.4"/><line x1="'+sx(q3)+'" y1="88" x2="'+sx(mx)+'" y2="88" stroke="'+(part==='rng'?AM:CY)+'" stroke-width="2.4"/>';
    [['min',mn,72,104],['q1',q1,56,120],['med',md,56,120],['q3',q3,56,120],['max',mx,72,104]].forEach(q=>{s+='<line x1="'+sx(q[1])+'" y1="'+q[2]+'" x2="'+sx(q[1])+'" y2="'+q[3]+'" stroke="'+c(q[0])+'" stroke-width="'+w(q[0])+'"/><rect data-p="'+q[0]+'" x="'+(sx(q[1])-12)+'" y="'+(q[2]-6)+'" width="24" height="'+(q[3]-q[2]+12)+'" fill="transparent" style="cursor:pointer"/>';if(part===q[0])s+=T(sx(q[1]),q[2]-12,q[1],{a:'middle',c:AM,w:700})});
    if(dots){const cnt={};BOX.forEach(v=>{cnt[v]=(cnt[v]||0)+1;const k=cnt[v];const on=part==='q1'?v<=q1:part==='med'?v<=md:part==='q3'?v<=q3:part==='box'?v>=q1&&v<=q3:part==='min'?v===mn:part==='max'?v===mx:false;
      s+='<circle cx="'+sx(v)+'" cy="'+(196+k*16)+'" r="6.5" fill="'+(on?AM:'none')+'" stroke="'+(on?AM:NE)+'" stroke-width="1.6"/>'});s+=T(50,290,'20 Kinder, ein Punkt pro Kind',{c:TX3,s:11})}
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{part});fig.querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>pick(e.dataset.p));
    ctl.querySelector('.bhelp').textContent=part?HELP[part]:'Tippen Sie auf einen Teil des Boxplots oder auf einen Knopf.';ctl.querySelector('.bhelp').classList.toggle('on',!!part)};
  const pick=k=>{part=part===k?null:k;ctl.querySelectorAll('[data-bp]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.bp===part));draw()};
  ctl.innerHTML='<div class="ctl">'+seg([['min','Minimum'],['q1','q₁'],['med','Median'],['q3','q₃'],['max','Maximum'],['box','Box'],['rng','Spannweite']],'','data-bp')+'<button type="button" class="btn sec" data-dots aria-pressed="false">Werte zeigen</button></div><div class="bhelp"></div>';
  ctl.querySelectorAll('[data-bp]').forEach(b=>b.onclick=()=>pick(b.dataset.bp));
  ctl.querySelector('[data-dots]').onclick=e=>{dots=!dots;e.currentTarget.setAttribute('aria-pressed',dots);e.currentTarget.textContent=dots?'Werte ausblenden':'Werte zeigen';draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([...['min','q1','med','q3','max','box','rng'].map(k=>()=>clk('[data-bp="'+k+'"]')),()=>clk('[data-dots]'),()=>clk('[data-bp="q1"]'),()=>clk('[data-bp="box"]'),()=>{clk('[data-dots]');clk('[data-bp="box"]')}],1800,done);})}

/* ---------------------------------------------------------------- Abgeschnittene Achse */
function achse(fig,ctl){const D=[['2023',1020],['2024',1060],['2025',1110]];let base=0,cur=0;
  const draw=b=>{const top=1150,sy=v=>250-(v-b)/(top-b)*210;let s='<svg viewBox="0 0 640 290" role="img" aria-label="Säulendiagramm mit Achse ab '+Math.round(b)+'">';
    const step=b<500?200:25;for(let v=Math.ceil(b/step)*step;v<=top;v+=step)s+='<line x1="80" y1="'+sy(v)+'" x2="600" y2="'+sy(v)+'" stroke="'+GRID+'"/>'+T(72,sy(v)+4,fmt(v).replace(/(\d)(?=(\d{3})+$)/,'$1 '),{a:'end',c:TX3,s:11});
    D.forEach((d,i)=>{const x=150+i*160;s+='<rect x="'+(x-40)+'" y="'+sy(d[1])+'" width="80" height="'+(250-sy(d[1]))+'" rx="4" fill="'+CY+'" opacity=".75"/>'+T(x,272,d[0],{a:'middle',c:TX})+T(x,sy(d[1])-8,fmt(d[1]).replace(/(\d)(?=(\d{3})$)/,'$1 '),{a:'middle',c:NE,s:12})});
    s+='<line x1="80" y1="250" x2="600" y2="250" stroke="'+TX3+'"/>';
    if(b>0)s+='<path d="M70 256 l8 -6 l-8 -6" fill="none" stroke="'+AM+'" stroke-width="2"/>';
    const h0=250-sy(1020),h2=250-sy(1110);s+='<line x1="'+(470+52)+'" y1="'+sy(1110)+'" x2="'+(470+52)+'" y2="250" stroke="'+AM+'" stroke-width="2"/>'+T(470+60,(sy(1110)+250)/2,nf(h2/h0,1)+' ×',{c:AM,w:700});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{b:Math.round(b)});
    ctl.querySelector('.bhelp').innerHTML='Die Säule 2025 wirkt <b style="color:#FFB547">'+nf(h2/h0,1)+'-mal</b> so hoch wie 2023. Der Wert ist aber nur um '+nf(90/1020*100,1)+' % größer.'+(b>0?' Die Achse beginnt bei 1 000.':'')};
  ctl.innerHTML='<div class="ctl">'+seg([[0,'Achse ab 0'],[1000,'Achse ab 1 000']],0,'data-ax')+'</div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-ax]').forEach(b=>b.onclick=()=>{const to=+b.dataset.ax,from=cur;press(ctl,'data-ax',b);cur=to;tween(700,k=>draw(from+(to-from)*k))});draw(0);GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([()=>clk('[data-ax="1000"]'),()=>clk('[data-ax="0"]'),()=>clk('[data-ax="1000"]'),()=>clk('[data-ax="0"]')],2200,done);})}

/* ---------------------------------------------------------------- Kennzahlen mit ziehbaren Punkten */
function kennzahlen(fig,ctl){let V=[2,4,5,5,7,8,9,11,12,16],foc='mit';const sx=v=>40+v*18.5,vx=x=>Math.max(0,Math.min(30,Math.round((x-40)/18.5)));
  const draw=()=>{const s0=[...V].sort((a,b)=>a-b),n=V.length,mean=V.reduce((a,b)=>a+b,0)/n,m=med(V),[q1,q3]=quart(V),sd=Math.sqrt(V.reduce((a,v)=>a+(v-mean)**2,0)/n);
    let s='<svg viewBox="0 0 640 250" role="img" aria-label="Zehn Werte auf der Zahlengeraden">';
    for(let v=0;v<=30;v++)s+='<line x1="'+sx(v)+'" y1="190" x2="'+sx(v)+'" y2="'+(v%5?196:200)+'" stroke="'+TX3+'"/>'+(v%5?'':T(sx(v),216,v,{a:'middle',c:TX3,s:11}));
    s+='<line x1="'+sx(0)+'" y1="190" x2="'+sx(30)+'" y2="190" stroke="'+TX3+'"/>'+T(sx(30),240,'Schulweg in Minuten',{a:'end',c:TX3,s:12});
    if(foc==='mit')s+='<line x1="'+sx(mean)+'" y1="30" x2="'+sx(mean)+'" y2="190" stroke="'+AM+'" stroke-width="3"/>'+T(sx(mean),22,'x̄ = '+nf(mean,1),{a:'middle',c:AM,w:700});
    if(foc==='med')s+='<line x1="'+sx(m)+'" y1="30" x2="'+sx(m)+'" y2="190" stroke="'+AM+'" stroke-width="3"/>'+T(sx(m),22,'Median '+nf(m,1),{a:'middle',c:AM,w:700});
    if(foc==='qu'){s+='<rect x="'+sx(q1)+'" y="40" width="'+Math.max(2,sx(q3)-sx(q1))+'" height="150" fill="rgba(255,181,71,.14)" stroke="'+AM+'" stroke-width="2"/>'+T(sx(q1),32,'q₁ = '+nf(q1,1),{a:'end',c:AM,w:700})+T(sx(q3),32,'q₃ = '+nf(q3,1),{c:AM,w:700})}
    if(foc==='spw')s+='<path d="M'+sx(s0[0])+' 46 V38 H'+sx(s0[n-1])+' V46" fill="none" stroke="'+AM+'" stroke-width="2.4"/>'+T((sx(s0[0])+sx(s0[n-1]))/2,30,'Spannweite '+(s0[n-1]-s0[0]),{a:'middle',c:AM,w:700});
    if(foc==='sd')s+='<rect x="'+sx(mean-sd)+'" y="40" width="'+(sx(mean+sd)-sx(mean-sd))+'" height="150" fill="rgba(255,181,71,.12)"/><line x1="'+sx(mean)+'" y1="40" x2="'+sx(mean)+'" y2="190" stroke="'+NE+'" stroke-dasharray="4 4"/>'+T(sx(mean),32,'x̄ ± s = '+nf(mean,1)+' ± '+nf(sd,1),{a:'middle',c:AM,w:700});
    const cnt={};V.forEach((v,i)=>{cnt[v]=(cnt[v]||0)+1;const y=190-cnt[v]*24+2;s+='<circle data-i="'+i+'" cx="'+sx(v)+'" cy="'+y+'" r="10" fill="'+CY+'" stroke="'+BG+'" stroke-width="2" style="cursor:grab;touch-action:none"/>'});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{V:V.slice(),foc});
    const svg=fig.querySelector('svg');fig.querySelectorAll('circle[data-i]').forEach(c=>{c.onpointerdown=e=>{e.preventDefault();const i=+c.dataset.i;const pt=svg.createSVGPoint();
      const mv=ev=>{const sv=fig.querySelector('svg');pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(sv.getScreenCTM().inverse());const nv=vx(p.x);if(nv!==V[i]){V[i]=nv;draw()}};
      const up=()=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up)};window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up)}});
    const h=Math.floor(n/2),row=s0.map((v,i)=>{const hi=(foc==='med'&&(i===h-1||i===h))||(foc==='qu'&&(i===Math.floor(h/2)||i===n-1-Math.floor(h/2)))||(foc==='spw'&&(i===0||i===n-1));return '<span'+(hi?' style="color:#FFB547;font-weight:700"':'')+'>'+v+'</span>'+(i===h-1?' <span style="color:var(--tx3)">|</span>':'')}).join(' ');
    ctl.querySelector('.bhelp').innerHTML='<span class="b6">geordnet: '+row+'</span><br>'+{mit:'Summe '+V.reduce((a,b)=>a+b,0)+' durch 10 Werte.',med:'Bei 10 Werten: Mittel aus dem 5. und 6. Wert.',qu:'Median der unteren Hälfte und Median der oberen Hälfte.',spw:'Größter minus kleinster Wert.',sd:'Im Band liegen die Werte, die höchstens eine Standardabweichung vom Mittel entfernt sind.'}[foc]};
  ctl.innerHTML='<div class="ctl">'+seg([['mit','Mittel'],['med','Median'],['qu','Quartile'],['spw','Spannweite'],['sd','Standardabw.']],foc,'data-k')+'<button type="button" class="btn sec" data-reset>Zurücksetzen</button></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{foc=b.dataset.k;press(ctl,'data-k',b);draw()});
  ctl.querySelector('[data-reset]').onclick=()=>{V=[2,4,5,5,7,8,9,11,12,16];draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const V0=V.slice();clk('[data-k="mit"]');Q.tween(2200,k=>{V[9]=Math.round(16+14*k);draw()},()=>{clk('[data-k="med"]');Q.tween(2200,k=>{V[9]=Math.round(30-14*k);draw()},()=>{steps([()=>clk('[data-k="qu"]'),()=>clk('[data-k="spw"]'),()=>clk('[data-k="sd"]'),()=>{V=V0.slice();clk('[data-k="mit"]');draw()}],1800,done)})});})}

/* ---------------------------------------------------------------- Gewichtetes Mittel */
function gewogen(fig,ctl){let n1=18,n2=12,k=0,m=0;const m1=32,m2=27,X0=60,X1=520,Y0=250,YB=214,yv=v=>v>=20?YB-(v-20)*170/15:Y0-v*(Y0-YB)/20;
  const pp=(n,x)=>{const ex=Math.abs(x*100-Math.round(x*100))<1e-6;return n+' · '+nf(x,2)+(ex?' = ':' ≈ ')+nf(n*x,1)};
  const draw=()=>{const N=n1+n2,g=(n1*m1+n2*m2)/N,w=(X1-X0-12)/N,bw=Math.max(2,w*.74);
    let s='<svg viewBox="0 0 640 300" role="img" aria-label="Jede Säule ist eine Person. Die Punkte über dem Gesamtmittel füllen die Lücken darunter.">';
    [0,20,25,30,35].forEach(v=>{s+='<line x1="'+X0+'" y1="'+yv(v).toFixed(1)+'" x2="'+X1+'" y2="'+yv(v).toFixed(1)+'" stroke="'+(v?'rgba(201,210,224,.08)':TX3)+'"/>'+T(X0-8,(yv(v)+4).toFixed(1),v,{a:'end',c:TX3,s:11})});
    for(let i=0;i<N;i++){const gr=i<n1,v0=gr?m1:m2,h=v0+(g-v0)*m,x=(X0+i*w+(gr?0:12)+(w-bw)/2).toFixed(1),lo=Math.min(h,g);
      s+='<rect x="'+x+'" y="'+yv(lo).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+(Y0-yv(lo)).toFixed(1)+'" fill="'+CY+'" fill-opacity="'+(gr?.9:.5)+'"/>';
      if(h>g+1e-6)s+='<rect x="'+x+'" y="'+yv(h).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+(yv(g)-yv(h)).toFixed(1)+'" fill="'+AM+'"/>';
      if(h<g-1e-6)s+='<rect x="'+x+'" y="'+yv(g).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+(yv(h)-yv(g)).toFixed(1)+'" fill="rgba(255,181,71,.12)" stroke="'+AM+'" stroke-width="1.2" stroke-dasharray="3 2"/>'}
    s+='<rect x="'+(X0-14)+'" y="224" width="'+(X1-X0+14)+'" height="8" fill="'+BG+'"/><path d="M'+(X0-14)+' 226l8-5M'+(X0-14)+' 235l8-5" stroke="'+TX3+'" stroke-width="1.4"/>';
    const up=g>=29.5;
    if(Math.abs(g-29.5)>.01)s+='<line x1="'+X0+'" y1="'+yv(29.5)+'" x2="'+(X1+8)+'" y2="'+yv(29.5)+'" stroke="'+NE+'" stroke-dasharray="5 4"/>'+T(X1+14,yv(29.5)+(up?15:-6),'29,5 (falsch)',{c:TX3,s:11});
    s+='<line x1="'+X0+'" y1="'+yv(g).toFixed(1)+'" x2="'+(X1+8)+'" y2="'+yv(g).toFixed(1)+'" stroke="'+AM+'" stroke-width="2.4"/>'+T(X1+14,(yv(g)+(up?-6:15)).toFixed(1),'x̄ = '+nf(g,2),{c:AM,w:700});
    if(m<.5){s+=T(X0,26,pp(n1,m1-g)+' Punkte zu viel',{c:AM,s:12,w:700})+T(X1,26,pp(n2,g-m2)+' Punkte fehlen',{a:'end',c:AM,s:12,w:700})}
    else s+=T((X0+X1)/2,26,'Gerecht verteilt: jede Person '+nf(g,2)+' Punkte',{a:'middle',c:AM,s:12,w:700});
    s+=T(X0,276,n1+(n1===1?' Schülerin':' Schülerinnen')+', Mittel 32',{c:CY,s:12})+T(X1,276,n2+' Schüler, Mittel 27',{a:'end',c:CY,s:12});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{n1,n2,k});ctl.querySelector('[data-v="n1"]').textContent=n1;ctl.querySelector('[data-v="n2"]').textContent=n2;
    ctl.querySelector('.ex').innerHTML=tex('\\bar{x}=\\dfrac{'+n1+'\\cdot 32+'+n2+'\\cdot 27}{'+N+'}='+String(nf(g,2)).replace(',','{,}').replace('−','-'),true);
    ctl.querySelector('.bhelp').innerHTML=k?'Alle Punkte kommen in einen Topf und werden gleich auf alle '+N+' Personen verteilt. Das ist das Mittel der ganzen Klasse.':'Jede Säule ist eine Person mit dem Mittel ihrer Gruppe. Die orangen Spitzen über x̄ passen genau in die Lücken darunter.'};
  const to=b=>{const a=m;k=b;press(ctl,'data-gk',ctl.querySelector('[data-gk="'+b+'"]'));tween(900,x=>{m=a+(b-a)*x;draw()})};
  ctl.innerHTML='<div class="ctl">'+seg([[0,'Gruppen'],[1,'Gerecht verteilen']],k,'data-gk')+'</div><div class="ctl">'+slider('Schülerinnen (Mittel 32)','n1',1,30,1,n1)+slider('Schüler (Mittel 27)','n2',1,30,1,n2)+'</div><div class="ex" style="margin-top:12px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-gk]').forEach(b=>b.onclick=()=>to(+b.dataset.gk));
  ctl.querySelector('[data-r="n1"]').oninput=e=>{n1=+e.target.value;draw()};ctl.querySelector('[data-r="n2"]').oninput=e=>{n2=+e.target.value;draw()};draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const sweep=(q,a,b,ms,end)=>Q.tween(ms,x=>inp(q,Math.round(a+(b-a)*x)),end);
    clk('[data-gk="0"]');sweep('[data-r="n1"]',18,30,1600,()=>sweep('[data-r="n1"]',30,2,2400,()=>sweep('[data-r="n1"]',2,18,1400,()=>{clk('[data-gk="1"]');Q.wait(2600,()=>{clk('[data-gk="0"]');Q.wait(1000,done)})})))})}

/* ---------------------------------------------------------------- Histogramm: jede Pizza ein gleich großer Streifen */
const HD=[14,14,15,15,15,17,21,21,21,21,21,22,22,27,27,31,31,31,32,39];
const HK=[[10,20],[20,25],[25,40]];
function histo(fig,ctl){let mode='flaeche',pick=null,k=0,m=1;const cnt=HK.map(c=>HD.filter(v=>v>=c[0]&&v<c[1]).length);
  const sx=v=>60+(v-10)/30*540,B=262,HP=170;
  const px=(i,md)=>md==='hoehe'?cnt[i]/8*HP:cnt[i]/(HK[i][1]-HK[i][0])/1.6*HP;
  const draw=()=>{const a=Math.min(1,k*1.8),b=Math.max(0,(k-0.45)/0.55),shown=m<1?mode==='hoehe'?'flaeche':'hoehe':mode;
    let s='<svg viewBox="0 0 640 300" role="img" aria-label="Lieferzeiten von 20 Pizzas als Histogramm">';
    s+=T(60,22,'Lieferzeit von 20 Pizzas in Minuten',{c:TX3,s:12});
    const ymax=mode==='hoehe'?8:1.6,step=mode==='hoehe'?2:0.4;if(b>0)for(let y=step;y<=ymax+1e-9;y+=step){const yy=B-y/ymax*HP;s+='<line x1="60" y1="'+yy+'" x2="600" y2="'+yy+'" stroke="'+GRID+'"/>'+T(52,yy+4,nf(y,1),{a:'end',c:TX3,s:11})}
    HK.forEach((c,i)=>{const x=sx(c[0]),w=sx(c[1])-sx(c[0]),hp=(m<1?px(i,shown)*(1-m)+px(i,mode)*m:px(i,mode))*b,on=pick===i,col=on?AM:CY;
      if(b>0){s+='<rect data-h="'+i+'" x="'+x+'" y="'+(B-hp)+'" width="'+w+'" height="'+hp+'" fill="'+(on?'rgba(255,181,71,.2)':'rgba(92,225,230,.1)')+'" stroke="'+col+'" stroke-width="'+(on?3:2)+'" style="cursor:pointer"/>';
        for(let j=1;j<cnt[i];j++){const xx=x+w*j/cnt[i];s+='<line x1="'+xx+'" y1="'+B+'" x2="'+xx+'" y2="'+(B-hp)+'" stroke="'+col+'" stroke-opacity=".45"/>'}}});
    const idx=HK.map(()=>0);HD.forEach(v=>{const i=HK.findIndex(c=>v>=c[0]&&v<c[1]),j=idx[i]++,x0=sx(v),y0=50,c=HK[i],w=sx(c[1])-sx(c[0]),x1=sx(c[0])+w*(j+0.5)/cnt[i],y1=B-10,e=a*a*(3-2*a);
      const op=b>0?Math.max(0,1-b*1.6):1;if(op>0)s+='<circle cx="'+(x0+(x1-x0)*e)+'" cy="'+(y0+(y1-y0)*e)+'" r="5" fill="'+CY+'" opacity="'+op+'"/>'});
    [10,15,20,25,30,35,40].forEach(v=>s+='<line x1="'+sx(v)+'" y1="'+B+'" x2="'+sx(v)+'" y2="'+(B+6)+'" stroke="'+TX3+'"/>'+T(sx(v),B+22,v,{a:'middle',c:TX3,s:11}));
    s+='<line x1="60" y1="'+B+'" x2="604" y2="'+B+'" stroke="'+TX3+'"/>';
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{mode,pick,k});fig.querySelectorAll('[data-h]').forEach(e=>e.onclick=()=>{pick=+e.dataset.h;draw()});
    const h=ctl.querySelector('.bhelp');let t;
    if(k<1)t='Jeder Punkt ist eine Pizza. Sie fallen in ihre Klasse …';
    else if(pick==null)t=mode==='flaeche'?'Jeder Streifen ist eine Pizza, und alle Streifen sind gleich groß. Darum zeigt die Fläche die Anzahl. Tippen Sie auf ein Rechteck.':'Jetzt ist die Höhe die Anzahl. Die Streifen in der breiten Klasse rechts sind riesig, die Klasse sieht nach viel mehr Pizzas aus als sie hat.';
    else{const c=HK[pick],w=c[1]-c[0],n=cnt[pick];t=n+' Pizzas zwischen '+c[0]+' und '+c[1]+' Minuten. '+(mode==='flaeche'?'Breite '+w+' · Höhe '+nf(n/w,2)+' = '+n+'.':'Breite '+w+' · Höhe '+n+' = '+(w*n)+'. Die Fläche wäre viel zu groß.')}
    h.textContent=t;h.classList.add('on')};
  const play=()=>{pick=null;tween(2600,x=>{k=x;draw()})};
  ctl.innerHTML='<div class="ctl">'+seg([['flaeche','Fläche = Anzahl'],['hoehe','Höhe = Anzahl']],mode,'data-hm')+'<button type="button" class="btn sec" data-play>Pizzas fallen lassen</button></div><div class="bhelp"></div>';
  ctl.querySelectorAll('[data-hm]').forEach(b=>b.onclick=()=>{if(b.dataset.hm===mode)return;mode=b.dataset.hm;press(ctl,'data-hm',b);k=1;tween(700,x=>{m=x;draw()})});
  ctl.querySelector('[data-play]').onclick=play;k=1;draw()}

/* ---------------------------------------------------------------- Boxplot aus einer Liste bauen */
const BB=[12,14,15,15,20,22,25,27,27,31,40];
function boxbau(fig,ctl){let sel=[],hm='in';const sx=v=>50+(v-10)/(42-10)*560,Y=70,KEY={12:'Minimum',40:'Maximum',22:'Median',15:'q₁',27:'q₃'};
  const draw=()=>{const has=v=>sel.some(i=>BB[i]===v);let s='<svg viewBox="0 0 640 292" role="img" aria-label="Boxplot aus 11 Werten selbst bauen">';
    const hb=(a,b,y,lab)=>'<path d="M'+sx(a)+' '+(y-6)+'V'+y+'H'+sx(b)+'V'+(y-6)+'" fill="none" stroke="'+TX3+'" stroke-width="1.4"/>'+T((sx(a)+sx(b))/2,y+15,lab,{a:'middle',c:TX3,s:11});
    s+=hb(12,hm==='in'?22:20,248,(hm==='in'?'6':'5')+' Werte unten')+hb(hm==='in'?22:25,40,hm==='in'?266:248,(hm==='in'?'6':'5')+' Werte oben');
    for(let v=10;v<=42;v+=2)s+='<line x1="'+sx(v)+'" y1="208" x2="'+sx(v)+'" y2="'+(v%4?213:217)+'" stroke="'+TX3+'"/>'+(v%4?'':T(sx(v),232,v,{a:'middle',c:TX3,s:11}));
    s+='<line x1="'+sx(10)+'" y1="208" x2="'+sx(42)+'" y2="208" stroke="'+TX3+'"/>';
    const cnt={},pos=[];BB.forEach((v,i)=>{cnt[v]=(cnt[v]||0)+1;pos.push([sx(v),186-(cnt[v]-1)*18])});
    const ln=(v,hh,w)=>'<line x1="'+sx(v)+'" y1="'+(Y-hh)+'" x2="'+sx(v)+'" y2="'+(Y+hh)+'" stroke="'+CY+'" stroke-width="'+(w||2.6)+'"/>';
    if(has(12))s+=ln(12,14);if(has(40))s+=ln(40,14);if(has(22))s+=ln(22,30,3);if(has(15))s+=ln(15,30);if(has(27))s+=ln(27,30);
    if(has(15)&&has(27))s+='<rect x="'+sx(15)+'" y="'+(Y-30)+'" width="'+(sx(27)-sx(15))+'" height="60" rx="4" fill="rgba(92,225,230,.1)" stroke="'+CY+'" stroke-width="2.4"/>';
    if(has(12)&&has(15))s+='<line x1="'+sx(12)+'" y1="'+Y+'" x2="'+sx(15)+'" y2="'+Y+'" stroke="'+CY+'" stroke-width="2.4"/>';
    if(has(27)&&has(40))s+='<line x1="'+sx(27)+'" y1="'+Y+'" x2="'+sx(40)+'" y2="'+Y+'" stroke="'+CY+'" stroke-width="2.4"/>';
    BB.forEach((v,i)=>{const on=sel.includes(i),ok=on&&KEY[v];s+=(ok?'<line x1="'+pos[i][0]+'" y1="'+(pos[i][1]-9)+'" x2="'+pos[i][0]+'" y2="'+(Y+58)+'" stroke="'+AM+'" stroke-dasharray="3 4" stroke-width="1.4"/>':'')+'<circle data-h="p'+i+'" cx="'+pos[i][0]+'" cy="'+pos[i][1]+'" r="'+(on?9:7.5)+'" fill="'+(ok?AM:on?'#FF7A59':'rgba(201,210,224,.08)')+'" stroke="'+(ok?AM:on?'#FF7A59':NE)+'" stroke-width="1.6" style="cursor:pointer"/>'+(ok?T(pos[i][0],Y+50,KEY[v],{a:'middle',c:AM,s:11,w:700}):'')});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{v:sel.map(i=>BB[i])});
    fig.querySelectorAll('[data-h]').forEach(e=>e.onclick=()=>{const i=+e.dataset.h.slice(1);sel=sel.includes(i)?sel.filter(j=>j!==i):sel.concat(i);draw()});
    const has2=v=>sel.some(i=>BB[i]===v),h=ctl.querySelector('.bhelp');h.innerHTML='<span class="b6">geordnet: '+BB.map((v,i)=>'<span'+(sel.includes(i)?' style="color:'+(KEY[v]?'#FFB547':'#FF7A59')+';font-weight:700"':'')+'>'+v+'</span>').join(' ')+'</span><br>'+(sel.some(i=>!KEY[BB[i]])?'Rot: Diese Person bestimmt keinen Teil des Boxplots.':'Tippen Sie Personen an. Richtig gewählte bauen den Boxplot.')+(has2(15)&&has2(27)?'<br>'+(hm==='in'?'<b>Mit Median:</b> Er zählt zu beiden Hälften, jede hat 6 Werte. q₁ liegt zwischen dem 3. und dem 4. Wert.':'<b>Ohne Median:</b> Er wird weggelassen, jede Hälfte hat 5 Werte. q₁ ist der 3. Wert. So rechnet auch GeoGebra.')+' Beide Arten stimmen und ergeben hier dasselbe.':'');h.classList.add('on')};
  ctl.innerHTML='<div class="ctl">'+seg([['in','mit Median'],['ex','ohne Median']],hm,'data-hm')+'</div><div class="ctl"><button type="button" class="btn sec" data-sol>Fertigen Boxplot zeigen</button><button type="button" class="btn sec" data-clr>Neu anfangen</button></div><div class="bhelp"></div>';
  ctl.querySelectorAll('[data-hm]').forEach(b=>b.onclick=()=>{hm=b.dataset.hm;press(ctl,'data-hm',b);draw()});ctl.querySelector('[data-sol]').onclick=()=>{sel=[0,2,5,8,10];draw()};ctl.querySelector('[data-clr]').onclick=()=>{sel=[];draw()};draw()}

/* ---------------------------------------------------------------- Streuung: zwei Haltestellen, gleiches Mittel */
const SA=[7,8,9,10,10,11,12,13];
function streuung(fig,ctl){let k=1;const sx=v=>50+v/20*560;
  const draw=()=>{const Bv=SA.map(v=>10+(v-10)*k),sd=a=>Math.sqrt(a.reduce((u,v)=>u+(v-10)*(v-10),0)/a.length);
    let s='<svg viewBox="0 0 640 250" role="img" aria-label="Wartezeiten an zwei Haltestellen">';
    for(let v=0;v<=20;v+=2)s+='<line x1="'+sx(v)+'" y1="218" x2="'+sx(v)+'" y2="224" stroke="'+TX3+'"/>'+T(sx(v),240,v,{a:'middle',c:TX3,s:11});
    s+='<line x1="'+sx(0)+'" y1="218" x2="'+sx(20)+'" y2="218" stroke="'+TX3+'"/>'+T(sx(20),210,'Minuten',{a:'end',c:TX3,s:11})+'<line x1="'+sx(10)+'" y1="24" x2="'+sx(10)+'" y2="218" stroke="'+NE+'" stroke-dasharray="5 4"/>'+T(sx(10)+6,34,'Mittel 10 min',{c:TX3,s:11});
    const row=(a,y,lab,hot)=>{let r=T(sx(0),y-26,lab+':  s ≈ '+nf(sd(a),1)+' min',{c:hot?AM:TX,s:12});a.forEach((v,i)=>{const yy=y+(i%2?7:-7);r+='<line x1="'+sx(10)+'" y1="'+yy+'" x2="'+sx(v)+'" y2="'+yy+'" stroke="'+(hot?AM:CY)+'" stroke-width="2" opacity=".5"/><circle cx="'+sx(v)+'" cy="'+yy+'" r="6" fill="none" stroke="'+(hot?AM:CY)+'" stroke-width="1.8"/>'});return r};
    s+=row(SA,92,'Haltestelle A',false)+row(Bv,172,'Haltestelle B',true);fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{k});
    ctl.querySelector('[data-v="k"]').textContent=nf(k,1)+'-fach';const mx=Math.max(...Bv);
    ctl.querySelector('.bhelp').textContent=k>1.2?'Beide Haltestellen: im Mittel 10 Minuten. Bei B wartet man aber manchmal '+nf(mx,0)+' Minuten. Die Standardabweichung s misst genau diese Unzuverlässigkeit.':k<0.8?'B ist zuverlässiger als A: kleine Abstände zum Mittel, kleines s.':'Gleich zuverlässig: gleiche Abstände, gleiches s.';ctl.querySelector('.bhelp').classList.add('on')};
  const play=()=>tween(2400,x=>{k=x<.5?1+3*x:2.5-3*(x-.5);k=Math.round(k*10)/10;ctl.querySelector('[data-r="k"]').value=k;draw()});
  ctl.innerHTML='<div class="ctl">'+slider('Abstände bei B','k',0,2.5,0.1,k)+'<button type="button" class="btn sec" data-play>Abspielen</button></div><div class="bhelp"></div>';
  ctl.querySelector('[data-r="k"]').oninput=e=>{k=+e.target.value;draw()};ctl.querySelector('[data-play]').onclick=play;draw()}


/* ---------------------------------------------------------------- Von der Urliste zu den fünf Kennzahlen (dieselben 20 Kinder wie beim Boxplot) */
const UR=[128,144,124,131,121,127,132,125,139,128,123,134,125,130,127,132,124,137,131,128];
function urliste(fig,ctl){let k=0,m=0,sel=[];const hit={med:false,q1:false,q3:false};
  const used=[],slot=BOX.map(v=>{const j=UR.findIndex((u,x)=>u===v&&!used[x]);used[j]=1;return j});
  const P=30.6,X0=14,CW=27,cx=j=>X0+j*P+CW/2,sx=v=>50+(v-116)/(148-116)*540,YR=44,YB=214,YA=284;
  const CUT=[[2,9,128,'Median'],[3,4,125,'q₁'],[4,14,132,'q₃']];
  const HELP=['Die <b>Urliste</b>: 20 Körpergrößen in cm, so wie gemessen wurde. Ungeordnet erkennt man wenig.',
   'Die <b>geordnete Liste</b>: vom kleinsten zum größten Wert. Unter jedem Wert steht sein Platz. Erst jetzt kann man abzählen.',
   '<b>Median:</b> Bei 20 Werten liegt die Mitte zwischen dem 10. und dem 11. Wert: (128 + 128) : 2 = 128 cm. <b>Mindestens 50 % der Werte sind kleiner oder gleich 128 cm</b> (hier 11 von 20) und mindestens 50 % größer oder gleich 128 cm (hier 12 von 20).',
   '<b>q₁</b> ist der Median der unteren Hälfte: zwischen dem 5. und dem 6. Wert, also 125 cm. <b>Mindestens 25 % der Werte sind kleiner oder gleich 125 cm</b> (hier 6 von 20) und mindestens 75 % größer oder gleich 125 cm (hier 16 von 20).',
   '<b>q₃</b> ist der Median der oberen Hälfte: zwischen dem 15. und dem 16. Wert, also 132 cm. <b>Mindestens 75 % der Werte sind kleiner oder gleich 132 cm</b> (hier 16 von 20) und mindestens 25 % größer oder gleich 132 cm (hier 6 von 20).',
   '<b>Minimum</b> 121 cm und <b>Maximum</b> 144 cm sind der erste und der letzte Wert der geordneten Liste. Mit diesen fünf Zahlen ist der Boxplot fertig.',
   'Die fünf Zahlen teilen die Liste in vier Teile. <b>In jedem Teil liegt mindestens ein Viertel der Werte</b>, hier genau fünf Kinder. Wo die Werte innerhalb eines Teils liegen, zeigt der Boxplot nicht mehr.'];
  const NEXT=['Ordnen','Median suchen','q₁ suchen','q₃ suchen','Minimum und Maximum','Was bedeuten die fünf Zahlen?'];
  const br=(a,b,lab,c)=>{const x1=cx(a)-CW/2,x2=cx(b)+CW/2,y=YR+62;return '<path d="M'+x1.toFixed(1)+' '+(y-5)+'V'+y+'H'+x2.toFixed(1)+'V'+(y-5)+'" fill="none" stroke="'+c+'" stroke-width="1.6"/>'+T(((x1+x2)/2).toFixed(1),y+17,lab,{a:'middle',c:c,s:11.5})};
  const sync=()=>{ctl.querySelectorAll('[data-uk]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.uk===k));const nb=ctl.querySelector('[data-next]'),pb=ctl.querySelector('[data-prev]');
    nb.textContent=NEXT[k]||'';nb.hidden=k>=6;pb.disabled=k<=0;const h=ctl.querySelector('.bhelp');h.innerHTML=HELP[k];h.classList.add('on')};
  const draw=()=>{const done=m>.999;let s='<svg viewBox="0 0 640 320" role="img" aria-label="Von der Urliste über die geordnete Liste zu Median, Quartilen und Boxplot">';
    for(let v=116;v<=148;v+=2)s+='<line x1="'+sx(v)+'" y1="'+YA+'" x2="'+sx(v)+'" y2="'+(YA+(v%4?5:9))+'" stroke="'+TX3+'"/>'+(v%4?'':T(sx(v),YA+24,v,{a:'middle',c:TX3,s:11}));
    s+='<line x1="'+sx(116)+'" y1="'+YA+'" x2="'+sx(148)+'" y2="'+YA+'" stroke="'+TX3+'"/>'+T(sx(148)+34,YA+24,'cm',{a:'end',c:TX3,s:11});
    BOX.forEach((v,i)=>{const x=cx(slot[i])+(cx(i)-cx(slot[i]))*m-CW/2,cur=done&&((k===2&&(i===9||i===10))||(k===3&&(i===4||i===5))||(k===4&&(i===14||i===15))||(k===5&&(i===0||i===19))),on=sel.includes(i),dim=done&&((k===3&&i>9)||(k===4&&i<10));
      s+='<g data-c="'+i+'" opacity="'+(dim?.32:1)+'"'+(k?' style="cursor:pointer"':'')+'><rect x="'+x.toFixed(1)+'" y="'+YR+'" width="'+CW+'" height="34" rx="5" fill="'+(cur?'rgba(255,181,71,.16)':'rgba(201,210,224,.08)')+'" stroke="'+(cur||on?AM:NE)+'" stroke-width="'+(on?2.6:cur?2:1)+'"'+(cur||on?'':' stroke-opacity=".45"')+'/>'+T((x+CW/2).toFixed(1),YR+22,v,{a:'middle',c:cur?AM:NE,s:12,w:600})+'</g>'});
    if(k>=1&&done){for(let i=0;i<20;i++)s+=T(cx(i).toFixed(1),YR+50,i+1,{a:'middle',c:TX3,s:9.5});
      CUT.forEach(q=>{if(k<q[0])return;const x=(cx(q[1])+P/2).toFixed(1),c=k===q[0]?AM:CY;s+='<line x1="'+x+'" y1="'+(YR-7)+'" x2="'+x+'" y2="'+(YR+41)+'" stroke="'+c+'" stroke-width="2.4"/>'+T(x,YR-13,q[3]+' '+q[2],{a:'middle',c:c,s:12,w:700})});
      if(k>=5){const c=k===5?AM:CY;s+=T(X0,YR-13,'Min 121',{c:c,s:12,w:700})+T((cx(19)+CW/2).toFixed(1),YR-13,'Max 144',{a:'end',c:c,s:12,w:700})}
      if(k===2)s+=br(0,9,'10 Werte',TX3)+br(10,19,'10 Werte',TX3);
      if(k===3)s+=br(0,9,'untere Hälfte: 10 Werte',AM);
      if(k===4)s+=br(10,19,'obere Hälfte: 10 Werte',AM);
      if(k===6)[0,5,10,15].forEach(a=>{s+=br(a,a+4,'5 Werte = 25 %',TX3)});
      const mk=(v,hh,c,w)=>'<line x1="'+sx(v)+'" y1="'+(YB-hh)+'" x2="'+sx(v)+'" y2="'+(YB+hh)+'" stroke="'+c+'" stroke-width="'+(w||2.6)+'"/>',lab=(v,name,c)=>T(sx(v),YB-38,name,{a:'middle',c:c,s:11.5,w:700})+T(sx(v),YB+47,v,{a:'middle',c:c,s:11.5});
      if(k>=4)s+='<rect x="'+sx(125)+'" y="'+(YB-30)+'" width="'+(sx(132)-sx(125))+'" height="60" rx="4" fill="rgba(92,225,230,.08)" stroke="'+CY+'" stroke-width="2.4"/>';
      if(k>=5){const c=k===5?AM:CY;s+='<line x1="'+sx(121)+'" y1="'+YB+'" x2="'+sx(125)+'" y2="'+YB+'" stroke="'+CY+'" stroke-width="2.4"/><line x1="'+sx(132)+'" y1="'+YB+'" x2="'+sx(144)+'" y2="'+YB+'" stroke="'+CY+'" stroke-width="2.4"/>'+mk(121,14,c)+mk(144,14,c)+lab(121,'Min',c)+lab(144,'Max',c)}
      if(k>=3)s+=mk(125,30,k===3?AM:CY)+lab(125,'q₁',k===3?AM:CY);
      if(k>=4)s+=mk(132,30,k===4?AM:CY)+lab(132,'q₃',k===4?AM:CY);
      if(k>=2)s+=mk(128,30,k===2?AM:CY,3)+lab(128,'Median',k===2?AM:CY);
      if(k===6)[[121,125],[125,128],[128,132],[132,144]].forEach(q=>{s+=T((sx(q[0])+sx(q[1]))/2,YB-56,'25 %',{a:'middle',c:TX3,s:11.5})})}
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{k,hit,sel});
    fig.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{if(!k||!done)return;const i=+e.dataset.c;sel=sel.includes(i)?sel.filter(j=>j!==i):sel.concat(i).slice(-2);
      const a=[...sel].sort((x,y)=>x-y).join();let n=k;if(a==='9,10'){hit.med=true;n=Math.max(k,2)}else if(a==='4,5'){hit.q1=true;n=Math.max(k,3)}else if(a==='14,15'){hit.q3=true;n=Math.max(k,4)}
      if(n!==k){k=n;sync()}draw()})};
  const go=n=>{n=Math.max(0,Math.min(6,n));const a=k?1:0,b=n?1:0;k=n;sel=[];sync();if(a!==b)tween(800,x=>{m=a+(b-a)*x;draw()});else draw()};
  ctl.innerHTML='<div class="ctl">'+seg([[0,'Urliste'],[1,'Geordnet'],[2,'Median'],[3,'q₁'],[4,'q₃'],[5,'Min, Max'],[6,'Bedeutung']],k,'data-uk')+'</div><div class="ctl"><button type="button" class="btn sec" data-prev>Zurück</button><button type="button" class="btn pri" data-next></button></div><div class="bhelp"></div>';
  ctl.querySelectorAll('[data-uk]').forEach(b=>b.onclick=()=>go(+b.dataset.uk));ctl.querySelector('[data-next]').onclick=()=>go(k+1);ctl.querySelector('[data-prev]').onclick=()=>go(k-1);sync();draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{let i=0;const nx=()=>{if(i>6){done();return}go(i++);Q.wait(i===1?1400:i===2?1900:3400,nx)};nx()})}

/* ---------------------------------------------------------------- Aufträge */
const mean=a=>a.reduce((u,v)=>u+v,0)/a.length;
const AUF={
 urliste:[
  {q:'**Ordnen** Sie die Urliste der Größe nach.',ok:s=>s.k>=1,yes:'Erst in der geordneten Liste kann man abzählen.'},
  {q:'Tippen Sie die **zwei Werte** an, zwischen denen der **Median** liegt.',ok:s=>s.hit.med,no:s=>s.sel.length===2?'Links und rechts von der Mitte müssen gleich viele Werte stehen.':'',tip:'20 Werte: Die Mitte liegt zwischen Platz 10 und Platz 11.',yes:'Zwischen Platz 10 und 11: Der Median ist 128 cm.'},
  {q:'Jetzt **q₁**: Tippen Sie die zwei Werte an, zwischen denen die Mitte der **unteren Hälfte** liegt.',ok:s=>s.hit.q1,no:s=>s.sel.length===2?'Die untere Hälfte sind die Plätze 1 bis 10. Gesucht ist deren Mitte.':'',tip:'Zehn Werte: Die Mitte liegt zwischen Platz 5 und Platz 6.',yes:'q₁ = 125 cm. Mindestens 25 % der Werte sind kleiner oder gleich 125 cm.'},
  {q:'Und **q₃** in der oberen Hälfte.',ok:s=>s.hit.q3,no:s=>s.sel.length===2?'Die obere Hälfte sind die Plätze 11 bis 20.':'',tip:'Die Mitte der oberen Hälfte liegt zwischen Platz 15 und Platz 16.',yes:'q₃ = 132 cm. Mindestens 75 % der Werte sind kleiner oder gleich 132 cm.'}],
 boxplot:[
  {q:'Welcher Teil zeigt: **Mindestens die Hälfte** der Kinder ist zwischen 125 cm und 132 cm groß? Tippen Sie ihn an.',ok:s=>s.part==='box',no:s=>s.part==='med'?'Der Median teilt nur in zwei Hälften.':'',yes:'Die Box: Darin steckt mindestens die mittlere Hälfte.'},
  {q:'Wo liest man ab: **Mindestens 75 %** sind höchstens 132 cm groß?',ok:s=>s.part==='q3',no:s=>s.part==='q1'?'q₁ gehört zu 25 %. Gesucht ist die Marke für 75 %.':'',yes:'q₃: Bis dorthin reichen mindestens drei Viertel.'},
  {q:'Was hängt **nur** vom kleinsten und vom größten Kind ab?',ok:s=>s.part==='rng',no:s=>s.part==='box'?'Die Box hängt an den Quartilen.':'',yes:'Die Spannweite. Ein einziger Ausreißer verändert sie stark.'}],
 achse:[
  {q:'Sie sollen der Chefin eine **große Steigerung** zeigen. Welche Achse wählen Sie?',ok:s=>s.b===1000,yes:'Mit abgeschnittener Achse wirkt die Säule fast fünfmal so hoch, obwohl der Wert nur um knapp 9 % wächst.'},
  {q:'Jetzt ehrlich: Stellen Sie die Achse so ein, dass die **Höhen stimmen**.',ok:s=>s.b===0,yes:'Ab 0 entsprechen die Höhen den Werten. Bei der Matura fällt genau dieser Trick auf.'}],
 kennzahlen:[
  {q:'Ziehen Sie **einen** Punkt so, dass das Mittel größer wird, der Median aber gleich bleibt.',ok:s=>mean(s.V)>7.95&&med(s.V)===7.5,no:s=>med(s.V)!==7.5?'Jetzt hat sich der Median verschoben. Ziehen Sie lieber einen Punkt am Rand weiter nach außen.':'',tip:'Den größten Wert weit nach rechts ziehen: Der Median merkt davon nichts.',yes:'Ausreißer ziehen das Mittel mit, den Median nicht.'},
  {q:'Machen Sie die **Spannweite genau 20**.',ok:s=>Math.max(...s.V)-Math.min(...s.V)===20,yes:'Größter minus kleinster Wert: 20.'},
  {q:'Schieben Sie die Punkte so, dass **Mittel und Median gleich** sind.',ok:s=>Math.abs(mean(s.V)-med(s.V))<1e-9,tip:'Am einfachsten: die Werte symmetrisch um eine Mitte legen.',yes:'Bei symmetrischen Daten fallen Mittel und Median zusammen.'}],
 gewogen:[
  {q:'Stellen Sie die Gruppen so ein, dass das Gesamtmittel **genau 29,5** ist.',ok:s=>s.n1===s.n2,tip:'29,5 liegt genau in der Mitte zwischen 27 und 32.',yes:'Nur bei gleich großen Gruppen ist das Gesamtmittel die Mitte der beiden Mittel.'},
  {q:'Bringen Sie das Gesamtmittel **über 31**.',ok:s=>(32*s.n1+27*s.n2)/(s.n1+s.n2)>31,tip:'Die größere Gruppe zieht stärker. Machen Sie die Gruppe mit Mittel 32 viel größer.',yes:'Wer mehr Personen hat, hat mehr Gewicht.'}],
 histo:[
  {q:'Schalten Sie auf „Höhe = Anzahl“ und tippen Sie die Klasse an, die jetzt **zu groß wirkt**.',ok:s=>s.mode==='hoehe'&&s.pick===2,no:s=>s.mode==='hoehe'&&s.pick!=null&&s.pick!==2?'Diese Klasse ist schmal. Gesucht ist die breiteste.':'',yes:'Die breite Klasse von 25 bis 40 Minuten: Ihre Fläche ist viel zu groß.'},
  {q:'Zurück zu „Fläche = Anzahl“: Tippen Sie die Klasse mit den **meisten Pizzas pro Minute** an.',ok:s=>s.mode==='flaeche'&&s.pick===1,tip:'Pro Minute heißt: Anzahl durch Breite. Das ist die Höhe.',yes:'20 bis 25 Minuten: 7 Pizzas in 5 Minuten, das höchste Rechteck.'}],
 boxbau:[
  {q:'Tippen Sie die **zwei Personen** an, bei denen die Antennen enden.',ok:s=>s.v.includes(12)&&s.v.includes(40),yes:'Minimum 12 und Maximum 40.'},
  {q:'Tippen Sie die Person an, die den **Median** bildet.',ok:s=>s.v.includes(22),no:s=>s.v.includes(20)||s.v.includes(25)?'Fast. Bei 11 Personen ist der Median die 6., mit fünf links und fünf rechts.':'',yes:'Die 6. von 11: 22 Liegestütze.'},
  {q:'Jetzt **q₁ und q₃**: je ein Viertel von unten und von oben.',ok:s=>s.v.includes(15)&&s.v.includes(27),tip:'Die untere Hälfte reicht bis zum Median. q₁ liegt in ihrer Mitte, q₃ in der Mitte der oberen Hälfte.',yes:'15 und 27. Die Box ist fertig. Schalten Sie oben um: Mit oder ohne Median, hier ergibt beides dasselbe.'}],
 streuung:[
  {q:'Machen Sie Haltestelle B **doppelt so unzuverlässig** wie A.',ok:s=>Math.abs(s.k-2)<1e-9,yes:'Doppelte Abstände zum Mittel, doppeltes s. Das Mittel bleibt 10 Minuten.'},
  {q:'Bei welcher Einstellung warten an B **alle genau 10 Minuten**?',ok:s=>s.k===0,yes:'Keine Abstände, s = 0. Perfekt zuverlässig.'}]
};
window.GKW=window.GKW||{};GKW.ws1={urliste,boxplot,achse,kennzahlen,gewogen,histo,boxbau,streuung,chk:{},auf:AUF};
})();
