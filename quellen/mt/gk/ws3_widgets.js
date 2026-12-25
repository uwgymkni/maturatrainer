/* WS 3 · interaktive Abbildungen (Glascockpit-Stil) */
(function(){
const {tex,md,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',GR='#5BD38A',CO='#FF7A59',MA='#C9D2E0',TX='#AEB9CC',TX3='#8A97AD',LN='#2A3650',INK='#E6ECF5',GRID='#111A2B',BG='#0A1120';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const nf=(v,d)=>fmt(Number(v.toFixed(d==null?2:d))).replace(/^-/,'−');
const pc=(v,d)=>nf(100*v,d==null?1:d)+' %';
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const slider=(lab,attr,min,max,step,val,w)=>'<label style="flex:1 1 '+(w||200)+'px"><span class="b6" style="font-size:12px;color:var(--tx3)">'+lab+' <b data-v="'+attr+'" style="color:var(--tx)"></b></span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'" data-r="'+attr+'" aria-label="'+lab+'"></label>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
/* Stochastik */
const LF=[0];for(let i=1;i<=420;i++)LF[i]=LF[i-1]+Math.log(i);
const bpmf=(n,p,k)=>k<0||k>n?0:p<=0?(k===0?1:0):p>=1?(k===n?1:0):Math.exp(LF[n]-LF[k]-LF[n-k]+k*Math.log(p)+(n-k)*Math.log(1-p));
const bcdf=(n,p,k)=>{let s=0;for(let i=0;i<=Math.min(k,n);i++)s+=bpmf(n,p,i);return Math.min(1,s)};
const phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
const Phi=z=>{if(z<-9)return 0;if(z>9)return 1;const n=400,a=0,b=Math.abs(z),h=(b-a)/n;let s=phi(a)+phi(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*phi(a+i*h);const I=s*h/3;return z<0?0.5-I:0.5+I};
const invPhi=q=>{let lo=-9,hi=9;for(let i=0;i<70;i++){const m=(lo+hi)/2;if(Phi(m)<q)lo=m;else hi=m}return (lo+hi)/2};
const npdf=(x,mu,s)=>phi((x-mu)/s)/s,ncdf=(x,mu,s)=>Phi((x-mu)/s);
function panel(o){const {x0,x1,y0,y1,X,Y,W,H}=o,sx=x=>X+(x-x0)/(x1-x0)*W,sy=y=>Y+H-(y-y0)/(y1-y0)*H;
  const path=(f,a,b,n)=>{n=n||200;let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(f(x)).toFixed(1)}return d};
  const area=(f,a,b)=>{if(b<=a)return '';let d='M'+sx(a).toFixed(1)+' '+sy(0).toFixed(1);const n=120;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+='L'+sx(x).toFixed(1)+' '+sy(f(x)).toFixed(1)}return d+'L'+sx(b).toFixed(1)+' '+sy(0).toFixed(1)+'Z'};
  return {sx,sy,path,area,ix:px=>x0+(px-X)/W*(x1-x0)}}
const svgX=(svg,e)=>{const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;return (e.clientX-r.left)/r.width*vb.width};
/* Ziehen an der Grafik: nächste Grenze folgt dem Finger, rastet ein */
function dragBounds(fig,toVal,get,set){let on=false,which=null;
  fig.addEventListener('pointerdown',e=>{const svg=fig.querySelector('svg');if(!svg)return;const v=toVal(svgX(svg,e)),B=get();which=B.length>1&&Math.abs(v-B[1])<Math.abs(v-B[0])?1:0;on=true;fig.setPointerCapture&&fig.setPointerCapture(e.pointerId);set(which,v);e.preventDefault()});
  fig.addEventListener('pointermove',e=>{if(!on)return;const svg=fig.querySelector('svg');if(svg)set(which,toVal(svgX(svg,e)))});
  const up=()=>{on=false};fig.addEventListener('pointerup',up);fig.addEventListener('pointercancel',up);fig.style.touchAction='pan-y';fig.style.cursor='ew-resize'}

/* ---------- WS 3.1 Glücksrad ---------- */
function rad(fig,ctl){let v=-5,n=0,nw=0,sum=0,hist=[],rot=0,busy=false;
  const E=()=>(5*1+v)/6;
  const wheel=()=>{const cx=150,cy=168,R=116;let s='<g transform="rotate('+rot.toFixed(2)+' '+cx+' '+cy+')">';
    for(let i=0;i<6;i++){const a0=(i*60-90)*Math.PI/180,a1=((i+1)*60-90)*Math.PI/180,g=i===5;
      s+='<path d="M'+cx+' '+cy+' L'+(cx+R*Math.cos(a0)).toFixed(1)+' '+(cy+R*Math.sin(a0)).toFixed(1)+' A'+R+' '+R+' 0 0 1 '+(cx+R*Math.cos(a1)).toFixed(1)+' '+(cy+R*Math.sin(a1)).toFixed(1)+'Z" fill="'+(g?'#3A4660':'#16213A')+'" stroke="'+LN+'" stroke-width="2"/>';
      const am=(i*60+30-90)*Math.PI/180;s+=T((cx+R*0.64*Math.cos(am)).toFixed(1),(cy+R*0.64*Math.sin(am)+5).toFixed(1),g?nf(v,0)+' €':'+1 €',{a:'middle',c:g?CO:CY,s:15,w:700})}
    s+='</g><circle cx="'+cx+'" cy="'+cy+'" r="10" fill="'+LN+'"/><path d="M'+(cx-11)+' '+(cy-R-16)+' L'+(cx+11)+' '+(cy-R-16)+' L'+cx+' '+(cy-R+6)+'Z" fill="'+AM+'"/>';return s};
  const draw=()=>{const P=panel({x0:0,x1:Math.max(10,n),y0:v-0.4,y1:1.4,X:330,Y:34,W:286,H:244});
    let s='<svg viewBox="0 0 640 320" role="img" aria-label="Glücksrad und durchschnittlicher Gewinn nach '+n+' Drehungen">'+wheel();
    for(let y=Math.ceil(v);y<=1;y++){s+='<line x1="330" y1="'+P.sy(y).toFixed(1)+'" x2="616" y2="'+P.sy(y).toFixed(1)+'" stroke="'+(y===0?TX3:GRID)+'"/>'+T(324,P.sy(y)+4,nf(y,0),{a:'end',c:TX3,s:10})}
    s+=T(330,20,'Durchschnitt pro Drehung in €',{c:TX,s:12});
    s+='<line x1="330" y1="'+P.sy(E()).toFixed(1)+'" x2="616" y2="'+P.sy(E()).toFixed(1)+'" stroke="'+MA+'" stroke-width="2" stroke-dasharray="6 5"/>'+T(612,P.sy(E())-6,'E(X) = '+nf(E(),2),{a:'end',c:MA,s:12});
    if(hist.length>1){const st=Math.max(1,Math.floor(hist.length/400));let d='';for(let i=0;i<hist.length;i+=st)d+=(i?'L':'M')+P.sx(i+1).toFixed(1)+' '+P.sy(hist[i]).toFixed(1);d+='L'+P.sx(hist.length).toFixed(1)+' '+P.sy(hist[hist.length-1]).toFixed(1);s+='<path d="'+d+'" fill="none" stroke="'+AM+'" stroke-width="2.2"/>'}
    s+=T(616,300,'n = '+n,{a:'end',c:TX3,s:11});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{v,n,E:E()});
    ctl.querySelector('[data-v="v"]').textContent=nf(v,0)+' €';
    ctl.querySelector('.ro').innerHTML='<span>n = '+n+'</span><span style="color:'+AM+'">Durchschnitt '+(n?nf(sum/n,3):'–')+' €</span><span style="color:'+MA+'">E(X) = 5/6 · 1 + 1/6 · ('+nf(v,0)+') = '+nf(E(),3)+' €</span>'+(Math.abs(E())<1e-9?'<span style="color:'+MA+'">fair: E(X) = 0</span>':'')};
  const spin1=()=>Math.random()<5/6?1:v;
  const add=g=>{n++;sum+=g;if(g===1)nw++;hist.push(sum/n);if(hist.length>5000)hist=hist.filter((_,i)=>i%2===0)};
  const showOutcome=g=>{const k=g===1?Math.floor(Math.random()*5):5,c=k*60+30+(Math.random()*36-18);return rot+(((-c-rot)%360)+360)%360};
  const many=m=>{if(busy)return;let g;for(let i=0;i<m;i++){g=spin1();add(g)}rot=showOutcome(g)%360;draw()};
  const one=()=>{if(busy)return;const g=spin1(),to=showOutcome(g)+(RM?0:720),from=rot,st=performance.now(),D=RM?0:1100;busy=true;
    const step=ts=>{const k=D?Math.min(1,(ts-st)/D):1,e=1-Math.pow(1-k,3);rot=from+(to-from)*e;draw();if(k<1)requestAnimationFrame(step);else{rot=to%360;busy=false;add(g);draw()}};requestAnimationFrame(step)};
  ctl.innerHTML='<div class="ctl"><button class="btn pri" type="button" data-s="1">Drehen</button><button class="btn sec" type="button" data-s="100">100-mal</button><button class="btn sec" type="button" data-s="1000">1000-mal</button><button class="btn sec" type="button" data-s="0">Neu beginnen</button></div><div class="ctl">'+slider('Wert des grauen Felds','v',-8,-2,1,-5,260)+'</div><div class="ro"></div>';
  ctl.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const m=+b.dataset.s;if(m===0){if(busy)return;n=nw=sum=0;hist=[];draw()}else if(m===1)one();else many(m)});
  ctl.querySelector('[data-r="v"]').oninput=e=>{if(busy)return;v=+e.target.value;n=nw=sum=0;hist=[];draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([()=>clk('[data-s="0"]'),()=>clk('[data-s="1"]'),()=>clk('[data-s="10"]'),()=>clk('[data-s="100"]'),()=>clk('[data-s="1000"]')],2400,done);})}

/* ---------- WS 3.2 Galtonbrett ---------- */
function galton(fig,ctl){let n=6,p=0.5,cnt=[],N=0,balls=[],last=null,curve=false,raf=0,queue=0,qT=0;
  fig.innerHTML='<canvas width="1280" height="680" style="width:100%;height:auto;display:block" role="img" aria-label="Galtonbrett"></canvas>';
  const cv=fig.querySelector('canvas'),c=cv.getContext('2d');c.scale(2,2);
  const reset=()=>{cnt=new Array(n+1).fill(0);N=0;balls=[];last=null;queue=0};
  const geo=()=>{const dx=Math.min(44,560/(n+1)),y0=30,yB=192,dy=(yB-18-y0)/n;return {dx,y0,yB,dy,cx:320}};
  const node=(G,path,s)=>{if(s<0)return [G.cx,G.y0-G.dy*0.9];let k=0;for(let i=0;i<s;i++)k+=path[i];return [G.cx+(k-s/2)*G.dx,s<n?G.y0+s*G.dy-7:G.yB-4]};
  const font=(sz,w)=>(w||'')+' '+sz+'px "B612 Mono",monospace';
  const draw=()=>{const G=geo();c.clearRect(0,0,640,340);
    const P=[];for(let k=0;k<=n;k++)P.push(bpmf(n,p,k));const pm=Math.max(...P),mx=Math.max(...cnt,1);
    const H=118,yb=318,scale=N?Math.max(mx,N*pm)*1.08:pm*1.08,val=k=>N?cnt[k]:0;
    /* Nägel */
    c.fillStyle=TX3;for(let r=0;r<n;r++)for(let j=0;j<=r;j++){c.beginPath();c.arc(G.cx+(j-r/2)*G.dx,G.y0+r*G.dy,3.2,0,7);c.fill()}
    /* letzter Weg */
    if(last){c.strokeStyle='rgba(232,121,249,.75)';c.lineWidth=2;c.beginPath();for(let s=-1;s<=n;s++){const q=node(G,last,s);s<0?c.moveTo(q[0],q[1]):c.lineTo(q[0],q[1])}c.stroke()}
    /* Fächer */
    c.strokeStyle=LN;c.lineWidth=1;for(let k=0;k<=n+1;k++){const x=G.cx+(k-0.5-n/2)*G.dx;c.beginPath();c.moveTo(x,G.yB-6);c.lineTo(x,yb);c.stroke()}
    c.strokeStyle=TX3;c.beginPath();c.moveTo(G.cx-(n/2+0.7)*G.dx,yb);c.lineTo(G.cx+(n/2+0.7)*G.dx,yb);c.stroke();
    for(let k=0;k<=n;k++){const x=G.cx+(k-n/2)*G.dx,w=G.dx*0.74;
      if(N){const h=H*val(k)/scale;c.fillStyle='rgba(92,225,230,.55)';c.fillRect(x-w/2,yb-h,w,h)}
      const he=H*(N?N*P[k]:P[k])/scale;c.strokeStyle=AM;c.lineWidth=2.4;c.beginPath();c.moveTo(x-w/2,yb-he);c.lineTo(x+w/2,yb-he);c.stroke();
      c.fillStyle=TX3;c.font=font(n>9?9:11);c.textAlign='center';c.fillText(String(k),x,yb+14)}
    if(curve&&n*p*(1-p)>0){const mu=n*p,sd=Math.sqrt(n*p*(1-p));c.strokeStyle=MA;c.lineWidth=2.2;c.beginPath();for(let i=0;i<=160;i++){const k=-0.5+(n+1)*i/160,y=yb-H*(N||1)*npdf(k,mu,sd)/scale,x=G.cx+(k-n/2)*G.dx;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
    /* Kugeln */
    c.fillStyle=AM;balls.forEach(b=>{const s=Math.floor(b.t),f=b.t-s,a=node(G,b.path,s-1),z=node(G,b.path,Math.min(n,s));const x=a[0]+(z[0]-a[0])*f,y=a[1]+(z[1]-a[1])*f-(s<n?9*Math.sin(Math.PI*f):0);c.beginPath();c.arc(x,y,5,0,7);c.fill()});
    c.fillStyle=TX;c.font=font(11);c.textAlign='left';c.fillText('Fach = Anzahl der Rechtsschritte',18,22);c.textAlign='right';c.fillStyle=AM;c.fillText('Strich: erwartete Anzahl',622,22);
    if(curve){c.fillStyle=MA;c.fillText('Glockenkurve mit μ = n·p, σ',622,38)}
    const mean=N?cnt.reduce((s,v,k)=>s+v*k,0)/N:0;
    ctl.querySelector('.ro').innerHTML='<span>'+N+' Kugeln</span><span style="color:'+CY+'">Mittelwert '+(N?nf(mean,2):'–')+'</span><span style="color:'+AM+'">E(X) = n · p = '+nf(n*p,2)+'</span><span>σ = '+nf(Math.sqrt(n*p*(1-p)),2)+'</span>';
    ctl.querySelector('[data-v="n"]').textContent=n;ctl.querySelector('[data-v="p"]').textContent=nf(p,2);GKUTIL.st(fig,{n,p,N,curve})};
  const mk=()=>{const path=[];for(let i=0;i<n;i++)path.push(Math.random()<p?1:0);return path};
  const land=b=>{const k=b.path.reduce((s,v)=>s+v,0);cnt[k]++;N++;last=b.path};
  const tick=ts=>{const dt=Math.min(60,ts-(tick.t||ts));tick.t=ts;
    if(queue>0&&ts-qT>70){balls.push({path:mk(),t:0});queue--;qT=ts}
    balls.forEach(b=>{b.t+=dt/110});const done=balls.filter(b=>b.t>=n+1);done.forEach(land);balls=balls.filter(b=>b.t<n+1);
    draw();if(balls.length||queue>0)raf=requestAnimationFrame(tick);else{raf=0;tick.t=0}};
  const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  const drop=m=>{if(RM){for(let i=0;i<m;i++)land({path:mk()});draw();return}queue+=m;go()};
  ctl.innerHTML='<div class="ctl"><button class="btn pri" type="button" data-g="1">1 Kugel</button><button class="btn sec" type="button" data-g="50">50 Kugeln</button><button class="btn sec" type="button" data-g="500">500 sofort</button><button class="btn sec" type="button" data-g="0">Leeren</button>'+'</div><div class="ctl">'+slider('Reihen n','n',3,12,1,6,200)+slider('Wahrscheinlichkeit für rechts p','p',0.1,0.9,0.05,0.5,240)+'</div><div class="ro"></div>';
  ctl.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const m=+b.dataset.g;if(m===0){cancelAnimationFrame(raf);raf=0;reset();draw()}else if(m===500){for(let i=0;i<500;i++)land({path:mk()});draw()}else drop(m)});
  ctl.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{curve=b.dataset.c==='1';press(ctl,'data-c',b);draw()});
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{cancelAnimationFrame(raf);raf=0;if(r.dataset.r==='n')n=+r.value;else p=+r.value;reset();draw()});
  reset();draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([()=>clk('[data-g="0"]'),()=>clk('[data-g="50"]'),()=>{},()=>clk('[data-g="500"]'),()=>clk('[data-c="1"]')],2600,done);})}

/* ---------- WS 3.3 Binomialverteilung im Kontext ---------- */
const SIT={ueber:{n:200,p:0.92,a:191,b:200,lab:'Überbuchung',q:'Mehr als 190 der 200 Fluggäste erscheinen.'},
  qual:{n:50,p:0.04,a:4,b:50,lab:'Qualitätskontrolle',q:'In der Stichprobe von 50 Stück sind mehr als 3 fehlerhaft.'},
  raten:{n:20,p:0.25,a:10,b:20,lab:'Geraten',q:'Wer 20 Fragen nur rät, hat mindestens 10 richtig.'},
  frei:{n:30,p:0.5,a:12,b:18,lab:'eigene Werte',q:''}};
function binom(fig,ctl){let K='ueber',n=200,p=0.92,a=191,b=200;
  const win=()=>{const mu=n*p,sd=Math.sqrt(n*p*(1-p));let lo=Math.max(0,Math.floor(mu-4.2*sd-1)),hi=Math.min(n,Math.ceil(mu+4.2*sd+1));while(hi-lo<12&&(lo>0||hi<n)){if(lo>0)lo--;if(hi<n)hi++}return [lo,hi]};
  let W=win(),P=null;
  const ggb=()=>{const N=n,pp=String(Number(p.toFixed(2)));if(a===b)return 'Binomial('+N+', '+pp+', '+a+', false)';if(a<=0)return 'Binomial('+N+', '+pp+', '+b+', true)';if(b>=n)return '1 − Binomial('+N+', '+pp+', '+(a-1)+', true)';return 'Binomial('+N+', '+pp+', '+b+', true) − Binomial('+N+', '+pp+', '+(a-1)+', true)'};
  const draw=()=>{W=win();const [lo,hi]=W,mu=n*p,sd=Math.sqrt(n*p*(1-p));let pm=0;for(let k=lo;k<=hi;k++)pm=Math.max(pm,bpmf(n,p,k));
    P=panel({x0:lo-0.7,x1:hi+0.7,y0:0,y1:pm*1.16,X:52,Y:20,W:568,H:256});
    let s='<svg viewBox="0 0 640 320" role="img" aria-label="Binomialverteilung mit n = '+n+' und p = '+nf(p,2)+', markiert von '+a+' bis '+b+'">';
    const stp=[0.002,0.005,0.01,0.02,0.025,0.05,0.1,0.2,0.25].find(v=>pm/v<=5)||0.5,gy=[];for(let y=stp;y<=pm*1.1;y+=stp)gy.push(y);gy.forEach(y=>{s+='<line x1="52" y1="'+P.sy(y).toFixed(1)+'" x2="620" y2="'+P.sy(y).toFixed(1)+'" stroke="'+GRID+'"/>'+T(46,P.sy(y)+4,nf(y,stp<0.01?3:stp===0.025?3:2),{a:'end',c:TX3,s:10})});
    s+='<rect x="'+P.sx(Math.max(lo-0.7,mu-sd)).toFixed(1)+'" y="20" width="'+(P.sx(Math.min(hi+0.7,mu+sd))-P.sx(Math.max(lo-0.7,mu-sd))).toFixed(1)+'" height="256" fill="rgba(91,211,138,.07)"/>';
    const bw=Math.max(1.5,(P.sx(1)-P.sx(0))*0.78),st=Math.ceil((hi-lo+1)/22);
    for(let k=lo;k<=hi;k++){const v=bpmf(n,p,k),on=k>=a&&k<=b;s+='<rect x="'+(P.sx(k)-bw/2).toFixed(1)+'" y="'+P.sy(v).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+(P.sy(0)-P.sy(v)).toFixed(1)+'" fill="'+(on?AM:'rgba(92,225,230,.45)')+'"'+(on?'':' ')+'/>';if((k-lo)%st===0)s+=T(P.sx(k),292,k,{a:'middle',c:TX3,s:10})}
    s+='<line x1="52" y1="276" x2="620" y2="276" stroke="'+TX3+'"/><line x1="'+P.sx(mu).toFixed(1)+'" y1="20" x2="'+P.sx(mu).toFixed(1)+'" y2="276" stroke="'+MA+'" stroke-dasharray="5 4"/>'+T(P.sx(mu)+5,34,'μ = '+nf(mu,2),{c:MA,s:12});
    s+=T(P.sx(Math.min(hi+0.7,mu+sd))-4,52,'μ ± σ',{a:'end',c:MA,s:11});
    [a,b].forEach((x,i)=>{if(x>=lo&&x<=hi)s+='<path d="M'+(P.sx(x)+(i?bw/2:-bw/2)).toFixed(1)+' 276 v14" stroke="'+AM+'" stroke-width="2.4"/>'});
    fig.innerHTML=s+T(620,312,'k = Anzahl der Treffer',{a:'end',c:TX3,s:11})+'</svg>';GKUTIL.st(fig,{K,n,p,a,b});
    let pr=0;for(let k=Math.max(0,a);k<=Math.min(n,b);k++)pr+=bpmf(n,p,k);
    ctl.querySelector('[data-np]').style.display=K==='frei'?'':'none';const S=SIT[K],def=K!=='frei'&&S.n===n&&Math.abs(S.p-p)<1e-9&&S.a===a&&S.b===b;
    ctl.querySelector('.ro').innerHTML=(def&&S.q?'<span style="color:'+INK+'">'+S.q+'</span>':'')+(K!=='frei'?'<span>n = '+n+', p = '+nf(p,2)+'</span>':'')+'<span style="color:'+AM+'">P('+a+' ≤ X ≤ '+b+') ≈ '+nf(pr,4)+' = '+pc(pr,2)+'</span><span style="color:'+MA+'">E(X) = '+nf(mu,2)+', σ ≈ '+nf(sd,2)+'</span><span>GeoGebra: '+ggb()+'</span>';
    ['n','p','a','b'].forEach(k=>{const r=ctl.querySelector('[data-r="'+k+'"]');if(k==='a'||k==='b')r.max=n;r.value={n,p,a,b}[k];ctl.querySelector('[data-v="'+k+'"]').textContent=k==='p'?nf(p,2):{n,a,b}[k]})};
  const fix=()=>{a=Math.max(0,Math.min(n,a));b=Math.max(0,Math.min(n,b));if(a>b){const t=a;a=b;b=t}};
  ctl.innerHTML='<div class="ctl">'+seg(Object.keys(SIT).map(k=>[k,SIT[k].lab]),K,'data-k')+'</div><div class="ctl" data-np>'+slider('n','n',1,200,1,n,150)+slider('p','p',0.01,0.99,0.01,p,150)+'</div><div class="ctl">'+slider('von a','a',0,n,1,a,150)+slider('bis b','b',0,n,1,b,150)+'</div><div class="ro"></div><p class="b6" style="font-size:12px;color:var(--tx3);margin:6px 0 0">Grenzen auch direkt in der Grafik ziehen.</p>';
  ctl.querySelectorAll('[data-k]').forEach(z=>z.onclick=()=>{K=z.dataset.k;const S=SIT[K];n=S.n;p=S.p;a=S.a;b=S.b;press(ctl,'data-k',z);draw()});
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const k=r.dataset.r,v=+r.value;if(k==='n'){n=v;fix()}else if(k==='p')p=v;else if(k==='a'){a=v;if(a>b)b=a}else{b=v;if(b<a)a=b}draw()});
  dragBounds(fig,x=>Math.round(P.ix(x)),()=>[a,b],(i,v)=>{v=Math.max(0,Math.min(n,v));if(i===0)a=Math.min(v,b);else b=Math.max(v,a);draw()});
  draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const bs=[...ctl.querySelectorAll('[data-k]')];steps([...bs.map(b=>()=>b.click()),()=>bs[0].click()],2600,done);})}

/* ---------- WS 3.4 Glockenkurve ---------- */
function glocke(fig,ctl){let mu=503,sg=4,a=497,b=500,mode='le',P=null;
  const X0=470,X1=536;
  const draw=()=>{P=panel({x0:X0,x1:X1,y0:0,y1:0.215,X:50,Y:16,W:570,H:258});const f=x=>npdf(x,mu,sg),ref=x=>npdf(x,503,4);
    let s='<svg viewBox="0 0 640 320" role="img" aria-label="Normalverteilung mit μ = '+mu+' und σ = '+nf(sg,1)+'">';
    for(let x=475;x<=535;x+=5)s+='<line x1="'+P.sx(x)+'" y1="16" x2="'+P.sx(x)+'" y2="274" stroke="'+GRID+'"/>'+T(P.sx(x),290,x,{a:'middle',c:TX3,s:10});
    [0.05,0.1,0.15,0.2].forEach(y=>{s+='<line x1="50" y1="'+P.sy(y)+'" x2="620" y2="'+P.sy(y)+'" stroke="'+GRID+'"/>'+T(44,P.sy(y)+4,nf(y,2),{a:'end',c:TX3,s:10})});
    const lo=mode==='le'?X0:a,hi=mode==='ge'?X1:b;
    s+='<path d="'+P.area(f,Math.max(X0,lo),Math.min(X1,hi))+'" fill="rgba(255,181,71,.38)"/>';
    if(mu!==503||sg!==4)s+='<path d="'+P.path(ref,X0,X1)+'" fill="none" stroke="'+TX3+'" stroke-width="1.4" stroke-dasharray="4 5"/>';
    s+='<path d="'+P.path(f,X0,X1,260)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><line x1="50" y1="274" x2="620" y2="274" stroke="'+TX3+'"/>';
    s+='<line x1="'+P.sx(mu)+'" y1="'+P.sy(f(mu))+'" x2="'+P.sx(mu)+'" y2="274" stroke="'+MA+'" stroke-dasharray="5 4"/>'+T(P.sx(mu),P.sy(f(mu))-8,'μ',{a:'middle',c:MA,s:13,w:700});
    [mu-sg,mu+sg].forEach(x=>{if(x>X0&&x<X1)s+='<circle cx="'+P.sx(x).toFixed(1)+'" cy="'+P.sy(f(x)).toFixed(1)+'" r="6" fill="'+MA+'"/>'});
    const yw=P.sy(f(mu+sg))+14;if(mu+sg<X1)s+='<path d="M'+P.sx(mu)+' '+yw+' H'+P.sx(mu+sg)+'" stroke="'+MA+'" stroke-width="2"/>'+T((P.sx(mu)+P.sx(mu+sg))/2,yw+16,'σ',{a:'middle',c:MA,s:13,w:700});
    [lo,hi].forEach(x=>{if(x>X0&&x<X1)s+='<line x1="'+P.sx(x)+'" y1="40" x2="'+P.sx(x)+'" y2="274" stroke="'+AM+'" stroke-width="2"/>'});
    if(mode!=='ge'&&b>X0&&b<X1)s+=T(P.sx(b)+4,52,'b',{c:AM,w:700});if(mode!=='le'&&a>X0&&a<X1)s+=T(P.sx(a)-4,52,'a',{a:'end',c:AM,w:700});
    s+=T(620,312,'Füllmenge in ml',{a:'end',c:TX3,s:11});fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{mu,sg,a,b,mode});
    const pr=Math.max(0,(mode==='ge'?1:ncdf(b,mu,sg))-(mode==='le'?0:ncdf(a,mu,sg))),lab=mode==='le'?'P(X ≤ '+b+')':mode==='ge'?'P(X ≥ '+a+')':'P('+a+' ≤ X ≤ '+b+')';
    ctl.querySelector('.ro').innerHTML='<span style="color:'+AM+'">'+lab+' ≈ '+pc(pr,2)+'</span><span style="color:'+MA+'">Wendestellen '+nf(mu-sg,1)+' und '+nf(mu+sg,1)+'</span><span>Gipfelhöhe f(μ) ≈ '+nf(f(mu),3)+', keine Wahrscheinlichkeit</span>';
    ctl.querySelector('[data-v="mu"]').textContent=mu+' ml';ctl.querySelector('[data-v="sg"]').textContent=nf(sg,1)+' ml';ctl.querySelector('[data-v="a"]').textContent=a;ctl.querySelector('[data-v="b"]').textContent=b;
    [['a','le'],['b','ge']].forEach(z=>{const l=ctl.querySelector('[data-r="'+z[0]+'"]').closest('label');l.style.setProperty('display',mode===z[1]?'none':'','important')});
    ctl.querySelector('[data-r="a"]').value=a;ctl.querySelector('[data-r="b"]').value=b};
  ctl.innerHTML='<div class="ctl">'+seg([['le','höchstens b'],['ab','zwischen a und b'],['ge','mindestens a']],mode,'data-m')+'</div><div class="ctl">'+slider('μ','mu',485,521,1,mu,150)+slider('σ','sg',2,10,0.5,sg,150)+'</div><div class="ctl">'+slider('a','a',X0,X1,1,a,150)+slider('b','b',X0,X1,1,b,150)+'</div><div class="ro"></div><p class="b6" style="font-size:12px;color:var(--tx3);margin:6px 0 0">Gestrichelt: Ausgangslage μ = 503 ml, σ = 4 ml. Grenzen auch direkt in der Grafik ziehen.</p>';
  ctl.querySelectorAll('[data-m]').forEach(z=>z.onclick=()=>{mode=z.dataset.m;press(ctl,'data-m',z);draw()});
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const k=r.dataset.r,v=+r.value;if(k==='mu')mu=v;else if(k==='sg')sg=v;else if(k==='a'){a=v;if(mode==='ab'&&a>b)b=a}else{b=v;if(mode==='ab'&&b<a)a=b}draw()});
  dragBounds(fig,x=>Math.round(P.ix(x)),()=>mode==='le'?[b]:mode==='ge'?[a]:[a,b],(i,v)=>{v=Math.max(X0,Math.min(X1,v));if(mode==='le')b=v;else if(mode==='ge')a=v;else if(i===0)a=Math.min(v,b);else b=Math.max(v,a);draw()});
  draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);clk('[data-m="le"]');sweep('[data-r="sg"]',4,9,1500,0.5,()=>sweep('[data-r="sg"]',9,4,1200,0.5,()=>sweep('[data-r="mu"]',503,510,1200,1,()=>sweep('[data-r="mu"]',510,503,1000,1,()=>steps([()=>clk('[data-m="ab"]'),()=>clk('[data-m="ge"]'),()=>clk('[data-m="le"]')],1800,done)))));})}

/* ---------- WS 3.5 Intervalle und Quantile ---------- */
const CTX={f:{mu:503,s:4,u:'ml',lab:'Füllmenge'},k:{mu:178,s:7,u:'cm',lab:'Körpergröße'}};
function intervall(fig,ctl){let C='f',mode='sym',k=2,g=95,q=90;
  const draw=()=>{const {mu,s,u}=CTX[C],X0=mu-4*s,X1=mu+4*s,P=panel({x0:X0,x1:X1,y0:0,y1:0.45/s,X:40,Y:30,W:580,H:240}),f=x=>npdf(x,mu,s);
    let lo,hi,lab,gg,parts=[];
    if(mode==='sig'){lo=mu-k*s;hi=mu+k*s;const pr=ncdf(hi,mu,s)-ncdf(lo,mu,s);lab='μ ± '+k+'σ: ['+nf(lo,1)+'; '+nf(hi,1)+'] '+u+', darin ≈ '+pc(pr,1);gg='Normal('+mu+', '+s+', '+nf(hi,1).replace(',','.')+') − Normal('+mu+', '+s+', '+nf(lo,1).replace(',','.')+')'}
    else if(mode==='sym'){const c=s*invPhi((1+g/100)/2);lo=mu-c;hi=mu+c;lab='Prognoseintervall '+g+' %: ['+nf(lo,2)+'; '+nf(hi,2)+'] '+u;gg='InversNormal('+mu+', '+s+', '+String(((1+g/100)/2).toFixed(3)).replace(/0+$/,'')+') ≈ '+nf(hi,2)}
    else{lo=X0;hi=mu+s*invPhi(q/100);lab=q+' % liegen unter x = '+nf(hi,2)+' '+u;gg='InversNormal('+mu+', '+s+', '+String(q/100)+') ≈ '+nf(hi,2)}
    let S='<svg viewBox="0 0 640 320" role="img" aria-label="Normalverteilung, markierter Bereich '+nf(lo,1)+' bis '+nf(hi,1)+'">';
    for(let i=-4;i<=4;i++){const x=mu+i*s;S+='<line x1="'+P.sx(x)+'" y1="30" x2="'+P.sx(x)+'" y2="270" stroke="'+GRID+'"/>'+T(P.sx(x),286,nf(x,0),{a:'middle',c:TX3,s:10})+(i?T(P.sx(x),302,(i>0?'+':'−')+Math.abs(i)+'σ',{a:'middle',c:TX3,s:10}):T(P.sx(x),302,'μ',{a:'middle',c:MA,s:11,w:700}))}
    if(mode!=='qu'){S+='<path d="'+P.area(f,X0,lo)+'" fill="rgba(255,122,89,.32)"/><path d="'+P.area(f,hi,X1)+'" fill="rgba(255,122,89,.32)"/>'}
    S+='<path d="'+P.area(f,Math.max(X0,lo),Math.min(X1,hi))+'" fill="rgba(255,181,71,.38)"/><path d="'+P.path(f,X0,X1,240)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><line x1="40" y1="270" x2="620" y2="270" stroke="'+TX3+'"/>';
    [lo,hi].forEach(x=>{if(x>X0+1e-9&&x<X1)S+='<line x1="'+P.sx(x).toFixed(1)+'" y1="44" x2="'+P.sx(x).toFixed(1)+'" y2="270" stroke="'+AM+'" stroke-width="2"/>'});
    const mid=mode==='qu'?(ncdf(hi,mu,s)):(ncdf(hi,mu,s)-ncdf(lo,mu,s));
    S+=T(P.sx(mode==='qu'?Math.max(X0+s,hi-1.3*s):mu),P.sy(f(mu))+48,pc(mid,mode==='sig'?1:0),{a:'middle',c:INK,s:15,w:700});
    if(mode!=='qu'){const t=(1-mid)/2;S+=T(P.sx(mu-3.3*s),246,pc(t,mode==='sig'?2:1),{a:'middle',c:CO,s:12,w:700})+T(P.sx(mu+3.3*s),246,pc(t,mode==='sig'?2:1),{a:'middle',c:CO,s:12,w:700})}
    else S+=T(P.sx(hi)+6,58,'x = '+nf(hi,2),{c:AM,s:12,w:700})+T(P.sx(Math.min(X1-0.6*s,hi+1.6*s)),246,pc(1-q/100,0),{a:'middle',c:TX3,s:12});
    fig.innerHTML=S+T(620,20,CTX[C].lab+' in '+u+', μ = '+mu+', σ = '+s,{a:'end',c:TX3,s:11})+'</svg>';GKUTIL.st(fig,{C,mode,k,g,q});
    ctl.querySelector('.ro').innerHTML='<span style="color:'+AM+'">'+lab+'</span><span>GeoGebra: '+gg+'</span>'+(mode==='sym'?'<span style="color:'+CO+'">je Rand '+nf((100-g)/2,1)+' %</span>':'');
    ctl.querySelector('[data-v="g"]').textContent=g+' %';ctl.querySelector('[data-v="q"]').textContent=q+' %';
    ['sig','sym','qu'].forEach(m=>{ctl.querySelector('[data-row="'+m+'"]').style.display=mode===m?'':'none'})};
  ctl.innerHTML='<div class="ctl">'+seg([['sig','σ-Regeln'],['sym','symmetrisch'],['qu','Quantil']],mode,'data-m')+seg([['f','Füllmenge'],['k','Körpergröße']],C,'data-c')+'</div><div class="ctl" data-row="sig">'+seg([['1','μ ± σ'],['2','μ ± 2σ'],['3','μ ± 3σ']],k,'data-k')+'</div><div class="ctl" data-row="sym">'+slider('Wahrscheinlichkeit γ','g',50,99,1,g,280)+'</div><div class="ctl" data-row="qu">'+slider('Anteil q','q',1,99,1,q,280)+'</div><div class="ro"></div>';
  ctl.querySelectorAll('[data-m]').forEach(z=>z.onclick=()=>{mode=z.dataset.m;press(ctl,'data-m',z);draw()});
  ctl.querySelectorAll('[data-c]').forEach(z=>z.onclick=()=>{C=z.dataset.c;press(ctl,'data-c',z);draw()});
  ctl.querySelectorAll('[data-k]').forEach(z=>z.onclick=()=>{k=+z.dataset.k;press(ctl,'data-k',z);draw()});
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{if(r.dataset.r==='g')g=+r.value;else q=+r.value;draw()});
  draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([()=>clk('[data-m="sig"]'),()=>clk('[data-k="1"]'),()=>clk('[data-k="2"]'),()=>clk('[data-k="3"]'),()=>{clk('[data-m="sym"]');sweep('[data-r="g"]',50,99,2200,1,()=>{})},()=>{},()=>clk('[data-m="qu"]')],1800,done);})}

/* ---------- Vorbewertung ---------- */
const rub={bed:{min:8,need:3,crit:[
 {t:'feste Anzahl: 20 Fragen',any:[/(20|zwanzig)\s*(fragen|versuche|mal)/i,/feste?n?\s*anzahl/i,/n\s*=\s*20/i]},
 {t:'zwei Ausgänge: richtig oder falsch',any:[/richtig.{0,20}(oder|bzw|und).{0,20}falsch/i,/falsch.{0,20}(oder|bzw|und).{0,20}richtig/i,/zwei\s*(mögliche\s*)?(ausgänge|ergebnisse|möglichkeiten|ausgang)/i]},
 {t:'gleiche Wahrscheinlichkeit 0,25 bei jeder Frage',all:[/0[,.]25|1\s*\/\s*4|25\s*%|viertel/i],any:[/gleich|jede|immer|konstant|allen|ändert sich nicht/i]},
 {t:'unabhängig voneinander',any:[/unabhängig|nicht\s*beeinfluss/i]}],
 flags:[{re:/ohne\s*zurücklegen/i,msg:'Hier wird nichts gezogen. Entscheidend ist, dass jede Frage unabhängig mit 0,25 richtig geraten wird.'},{re:/normalverteil/i,msg:'Gefragt ist die Binomialverteilung, nicht die Normalverteilung.'}]}};
/* ---------- Aufträge ---------- */
const AUF={
 rad:[
  {q:'Drehen Sie **1000-mal**. Wo pendelt sich der Durchschnitt ein?',ok:s=>s.n>=1000,yes:'Fast genau bei E(X). Der Erwartungswert ist der Durchschnitt auf lange Sicht, kein Ergebnis einer einzelnen Drehung.'},
  {q:'Machen Sie das Spiel **ungünstig**: Im Schnitt sollen Sie Geld verlieren.',ok:s=>s.E<-1e-9,no:s=>s.E>1e-9?'Jetzt gewinnen Sie im Schnitt. Das graue Feld muss mehr kosten.':'',yes:'Ab −6 € ist E(X) negativ: (5 − 6) : 6 ≈ −0,17 € pro Drehung.'},
  {q:'Jetzt wieder **fair**: Bei welchem Wert ist E(X) = 0?',ok:s=>Math.abs(s.E)<1e-9,tip:'Die fünf weißen Felder bringen zusammen 5 €. Das graue Feld muss das ausgleichen.',yes:'Bei −5 €: 5/6 · 1 + 1/6 · (−5) = 0. Mit derselben Gleichung findet man in Sept. 2026, Aufgabe 23 den Einsatz.'}],
 galton:[
  {q:'Lassen Sie **500 Kugeln** auf einmal fallen. Welches Fach wird am vollsten?',ok:s=>s.N>=500,yes:'Das Fach in der Nähe von n · p. Dorthin führen die meisten Wege.'},
  {q:'Schieben Sie p so, dass **wenige Treffer** am häufigsten sind.',ok:s=>s.p<=0.3+1e-9,no:s=>s.p>=0.7-1e-9?'Jetzt liegt der Gipfel rechts, bei vielen Treffern.':'',yes:'Mit kleinem p wandert der Gipfel nach links zu n · p. Es bleibt ein einziger Gipfel.'},
  {q:'Stellen Sie **n = 10 und p = 0,3** ein. Bei welchem Fach liegt der Erwartungswert?',ok:s=>s.n===10&&Math.abs(s.p-0.3)<1e-9,tip:'Reihen n auf 10, Wahrscheinlichkeit p auf 0,30.',yes:'E(X) = 10 · 0,3 = 3. Das ist eine Anzahl. Als Wahrscheinlichkeit wäre 3 unmöglich.'}],
 binom:[
  {q:'Wählen Sie „Geraten“ und markieren Sie: Jemand hat **mehr als 5** Fragen richtig.',ok:s=>s.n===20&&Math.abs(s.p-0.25)<1e-9&&s.a===6&&s.b===20,no:s=>s.n===20&&s.a===5&&s.b===20?'Fast. „Mehr als 5“ beginnt bei 6, die 5 gehört nicht dazu.':'',tip:'Nach „Geraten“ die linke Grenze auf 6 ziehen, die rechte bleibt bei 20.',yes:'P(X ≥ 6) ≈ 38,3 %. In GeoGebra: 1 − Binomial(20, 0.25, 5, true).'},
  {q:'Jetzt das Gegenteil: **höchstens 5** richtig.',ok:s=>s.n===20&&Math.abs(s.p-0.25)<1e-9&&s.a===0&&s.b===5,no:s=>s.a===0&&s.b===4?'„Höchstens 5“ schließt die 5 ein.':s.a===0&&s.b===6?'Die 6 ist schon zu viel.':'',yes:'P(X ≤ 5) ≈ 61,7 %. Zusammen mit „mehr als 5“ ergibt das 100 %: Die beiden sind Gegenereignisse.'},
  {q:'Wählen Sie „Qualitätskontrolle“ und markieren Sie **genau 2** fehlerhafte Stück.',ok:s=>s.n===50&&Math.abs(s.p-0.04)<1e-9&&s.a===2&&s.b===2,tip:'Beide Grenzen auf 2 ziehen.',yes:'Ein einzelner Balken heißt immer „genau“: P(X = 2) ≈ 27,6 %.'}],
 glocke:[
  {q:'Machen Sie σ **doppelt so groß**. Was passiert mit dem Gipfel?',ok:s=>s.sg===8,yes:'Die Glocke wird breiter und niedriger, die Fläche bleibt 1. Die Wendestellen rücken auf μ ± 8.'},
  {q:'Zurück auf σ = 4. Schieben Sie die Glocke so, dass **genau die Hälfte** der Flaschen höchstens 500 ml enthält.',ok:s=>s.sg===4&&s.mu===500&&s.mode==='le'&&s.b===500,no:s=>s.sg!==4?'Zuerst σ wieder auf 4 stellen.':(s.mode!=='le'||s.b!==500)?'Stellen Sie „höchstens b“ mit b = 500 ein.':'',tip:'Die Hälfte liegt links von μ. Also muss μ genau bei 500 liegen.',yes:'Bei μ = 500 ist P(X ≤ 500) = 50 %. μ verschiebt die Glocke, ihre Form bleibt.'},
  {q:'Wählen Sie „zwischen a und b“ und machen Sie **a = b**. Wie wahrscheinlich ist dieser eine Wert?',ok:s=>s.mode==='ab'&&s.a===s.b,yes:'Null. Ein einzelner Wert hat keine Fläche. Darum ist auch die Gipfelhöhe f(μ) keine Wahrscheinlichkeit.'},
  {q:'Stellen Sie „**mindestens 505 ml**“ ein.',ok:s=>s.mode==='ge'&&s.a===505,no:s=>s.mode==='le'&&s.b===505?'Das ist „höchstens 505“, die Fläche links.':'',yes:'„Mindestens“ ist die Fläche rechts, also 1 minus die Fläche links.'}],
 intervall:[
  {q:'Wie viel Prozent liegen im Bereich **μ ± 2σ**? Lassen Sie es sich zeigen.',ok:s=>s.mode==='sig'&&s.k===2,yes:'Etwa 95 %. Genau so eine σ-Regel kam schon im Jänner 2022, Aufgabe 24.'},
  {q:'Symmetrisch: Stellen Sie das Intervall ein, in dem **90 %** der Flaschen liegen.',ok:s=>s.mode==='sym'&&s.C==='f'&&s.g===90,tip:'„symmetrisch“ wählen, dann γ auf 90 %.',yes:'Links und rechts bleiben je 5 % draußen. Deshalb steht in GeoGebra 0,95 und nicht 0,9.'},
  {q:'Wechseln Sie zur Körpergröße: Unter welcher Größe liegen **90 %** der Personen?',ok:s=>s.mode==='qu'&&s.C==='k'&&s.q===90,tip:'„Quantil“ und „Körpergröße“ wählen, Anteil q = 90 %.',yes:'Bei etwa 186,97 cm. InversNormal liefert eine Grenze, keine Wahrscheinlichkeit.'}]
};
window.GKW=window.GKW||{};GKW.ws3={rad,galton,binom,glocke,intervall,rub,chk:{},auf:AUF};
})();
