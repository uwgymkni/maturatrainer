/* FA 2 · interaktive Abbildungen (Glascockpit-Stil). Farbregel: Cyan = Graph, Amber = k, d oder das, worauf man schaut, Rest neutral. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',GRID='#16223A',AX='#3A4866';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
const nf=v=>fmt(Math.round(v*1000)/1000),nt=v=>String(nf(v)).replace(',','{,}'),ns=v=>(v<0?'−'+nf(-v):String(nf(v)));
const lin=(k,d,v)=>(k===0?'':(k===1?'':k===-1?'-':nt(k)+'\\cdot ')+(v||'x'))+(d===0?(k===0?'0':''):(d>0&&k!==0?'+':'')+nt(d));
const rng=(lab,k,min,max,st,val,w)=>'<label class="b6" style="display:inline-flex;gap:8px;align-items:center;margin-right:14px">'+lab+' = <input type="range" min="'+min+'" max="'+max+'" step="'+st+'" value="'+val+'" data-r="'+k+'" style="width:'+(w||150)+'px"> <span data-rv="'+k+'" style="min-width:40px">'+ns(val)+'</span></label>';
function grid(o){const {x0,x1,y0,y1,l,t,U}=o,V=o.V||U,sx=x=>l+(x-x0)*U,sy=y=>t+(y1-y)*V;let s='';
  for(let x=x0;x<=x1;x++)s+='<line x1="'+sx(x)+'" y1="'+sy(y0)+'" x2="'+sx(x)+'" y2="'+sy(y1)+'" stroke="'+(x===0?AX:GRID)+'" stroke-width="'+(x===0?1.6:1)+'"/>';
  for(let y=y0;y<=y1;y++)s+='<line x1="'+sx(x0)+'" y1="'+sy(y)+'" x2="'+sx(x1)+'" y2="'+sy(y)+'" stroke="'+(y===0?AX:GRID)+'" stroke-width="'+(y===0?1.6:1)+'"/>';
  for(let x=x0;x<=x1;x++)if(x&&x%o.lab===0)s+=T(sx(x),sy(0)+15,ns(x*(o.xs||1)),{a:'middle',c:TX3,s:10});
  for(let y=y0;y<=y1;y++)if(y&&y%o.lab===0)s+=T(sx(0)-6,sy(y)+4,ns(y*(o.ys||1)),{a:'end',c:TX3,s:10});
  const clip='<clipPath id="'+o.id+'"><rect x="'+sx(x0)+'" y="'+sy(y1)+'" width="'+(x1-x0)*U+'" height="'+(y1-y0)*V+'"/></clipPath>';
  const path=(f,c,w,d,a,b)=>{let p='';a=a==null?x0:a;b=b==null?x1:b;for(let i=0;i<=240;i++){const x=a+(b-a)*i/240,y=f(x);if(!isFinite(y))continue;p+=(p?'L':'M')+sx(x).toFixed(1)+' '+sy(Math.max(y0-50,Math.min(y1+50,y))).toFixed(1)}return '<path clip-path="url(#'+o.id+')" d="'+p+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'};
  return {s:'<defs>'+clip+'</defs>'+s,sx,sy,path,ix:p=>x0+(p-l)/U,iy:p=>y1-(p-t)/V}}
const hd=(name,x,y,c)=>'<circle data-h="'+name+'" cx="'+x+'" cy="'+y+'" r="13" fill="'+c+'" fill-opacity=".18" stroke="'+c+'" stroke-width="2" style="cursor:grab;touch-action:none"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="'+c+'" pointer-events="none"/>';
function drag(fig,mv){fig.style.userSelect='none';fig.style.webkitUserSelect='none';fig.onpointerdown=e=>{const h=e.target.closest&&e.target.closest('[data-h]');if(!h)return;e.preventDefault();const name=h.dataset.h;
  const m=ev=>{const sv=fig.querySelector('svg'),pt=sv.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(sv.getScreenCTM().inverse());mv(name,p.x,p.y)};
  const up=()=>{window.removeEventListener('pointermove',m);window.removeEventListener('pointerup',up)};window.addEventListener('pointermove',m);window.addEventListener('pointerup',up)}}
const tbl=(xs,f)=>'<table class="b6" style="border-collapse:collapse;margin-top:10px;font-size:15px"><tr><td style="padding:3px 10px;color:var(--tx3)">x</td>'+xs.map(x=>'<td style="padding:3px 12px;border-left:1px solid var(--line)">'+ns(x)+'</td>').join('')+'</tr><tr><td style="padding:3px 10px;color:var(--tx3)">f(x)</td>'+xs.map(x=>'<td style="padding:3px 12px;border-left:1px solid var(--line);color:#FFE2B3">'+ns(f(x))+'</td>').join('')+'</tr></table>';

const axf=(l,r,t,b,X0,X1,dx,Y0,Y1,dy,lx,ly)=>{const sx=x=>l+(x-X0)*(r-l)/(X1-X0),sy=y=>b-(y-Y0)*(b-t)/(Y1-Y0);let s='';
  for(let x=X0;x<=X1+1e-9;x+=dx)s+='<line x1="'+sx(x)+'" y1="'+t+'" x2="'+sx(x)+'" y2="'+b+'" stroke="'+(Math.abs(x)<1e-9?AX:GRID)+'" stroke-width="'+(Math.abs(x)<1e-9?1.6:1)+'"/>'+T(sx(x),b+20,ns(x),{a:'middle',c:TX3,s:13});
  for(let y=Y0;y<=Y1+1e-9;y+=dy)s+='<line x1="'+l+'" y1="'+sy(y)+'" x2="'+r+'" y2="'+sy(y)+'" stroke="'+(Math.abs(y)<1e-9?AX:GRID)+'" stroke-width="'+(Math.abs(y)<1e-9?1.6:1)+'"/>'+T(l-8,sy(y)+5,ns(y),{a:'end',c:TX3,s:13});
  return {s:s+T(r,b+36,lx,{a:'end',c:TX3,s:13,f:'Inter'})+T(l+8,t+4,ly,{c:TX3,s:13,f:'Inter'}),sx,sy}};
/* ---------------------------------------------------------------- Zwei Punkte, Steigungsdreieck */
function darst(fig,ctl){let A=[1,3],B=[4,1.5];const o={x0:-2,x1:8,y0:-2,y1:6,l:22,t:12,U:40,lab:1,id:'dsc'};
  const draw=()=>{const g=grid(o),k=(B[1]-A[1])/(B[0]-A[0]),d=A[1]-k*A[0],f=x=>k*x+d;let s='<svg viewBox="0 0 446 348" role="img" aria-label="Gerade durch zwei Punkte mit Steigungsdreieck">'+g.s+g.path(f,CY,2.8);
    const [L,R]=A[0]<B[0]?[A,B]:[B,A];s+='<path d="M'+g.sx(L[0])+' '+g.sy(L[1])+' L'+g.sx(R[0])+' '+g.sy(L[1])+' L'+g.sx(R[0])+' '+g.sy(R[1])+'" fill="rgba(255,181,71,.10)" stroke="'+AM+'" stroke-width="2" stroke-dasharray="5 4"/>';
    s+=T((g.sx(L[0])+g.sx(R[0]))/2,g.sy(L[1])+(R[1]>=L[1]?18:-8),'Δx = '+ns(R[0]-L[0]),{a:'middle',c:AM,s:12,w:700})+T(g.sx(R[0])+8,(g.sy(L[1])+g.sy(R[1]))/2+4,'Δy = '+ns(R[1]-L[1]),{c:AM,s:12,w:700});
    if(d>=o.y0&&d<=o.y1)s+='<circle cx="'+g.sx(0)+'" cy="'+g.sy(d)+'" r="6" fill="none" stroke="'+AM+'" stroke-width="2.6"/>'+T(g.sx(0)-10,g.sy(d)-8,'d = '+ns(d),{a:'end',c:AM,s:12,w:700});
    s+=hd('A',g.sx(A[0]),g.sy(A[1]),NE)+hd('B',g.sx(B[0]),g.sy(B[1]),NE);fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex('k=\\frac{'+nt(B[1])+(A[1]<0?'+'+nt(-A[1]):'-'+nt(A[1]))+'}{'+nt(B[0])+(A[0]<0?'+'+nt(-A[0]):'-'+nt(A[0]))+'}='+nt(k)+'\\qquad f(x)='+lin(k,d),true)+tbl([0,1,2,3,4],f);
    ctl.querySelector('.bhelp').innerHTML='Pro Schritt nach rechts '+(k>0?'steigt':k<0?'fällt':'ändert sich')+' f um '+ns(Math.abs(k))+'. In der Tabelle sieht man das als immer gleiche Differenz.';GKUTIL.st(fig,{k,d})};
  drag(fig,(n,x,y)=>{const g=grid(o),p=[Math.max(o.x0,Math.min(o.x1,Math.round(g.ix(x)*2)/2)),Math.max(o.y0,Math.min(o.y1,Math.round(g.iy(y)*2)/2))],P=n==='A'?A:B,Q=n==='A'?B:A;if(p[0]===Q[0])return;if(p[0]!==P[0]||p[1]!==P[1]){P[0]=p[0];P[1]=p[1];draw()}});
  ctl.innerHTML='<div class="ex" style="font-size:18px"></div><div class="bhelp on"></div>';draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const path=[[4,1.5],[6,4],[2,5],[5,0],[4,1.5]];let j=0;const go=()=>{if(j>=path.length-1){done();return}const P0=path[j],P1=path[j+1];Q.tween(1100,k=>{B=[Math.round((P0[0]+(P1[0]-P0[0])*k)*2)/2,Math.round((P0[1]+(P1[1]-P0[1])*k)*2)/2];if(B[0]===A[0])B[0]+=0.5;draw()},()=>{j++;go()})};go();})}

/* ---------------------------------------------------------------- Wirkung von k und d (Taxi) */
function kd(fig,ctl){let k=1.8,d=3.5;const K0=1.8,D0=3.5,o={x0:0,x1:10,y0:-2,y1:12,l:30,t:12,U:38,V:22,lab:2,ys:2,id:'kdc'};
  const draw=()=>{const g=grid(o);let s='<svg viewBox="0 0 430 350" role="img" aria-label="Preis eines Taxis in Abhängigkeit von der Strecke">'+g.s;
    s+=g.path(x=>(D0+K0*x)/2,'#3A4866',2,'6 6')+g.path(x=>(d+k*x)/2,CY,3);
    s+='<circle cx="'+g.sx(0)+'" cy="'+g.sy(d/2)+'" r="6" fill="'+AM+'"/>';const x1=4,y1=(d+k*x1)/2,y2=(d+k*(x1+1))/2;
    s+='<path d="M'+g.sx(x1)+' '+g.sy(y1)+' L'+g.sx(x1+1)+' '+g.sy(y1)+' L'+g.sx(x1+1)+' '+g.sy(y2)+'" fill="none" stroke="'+AM+'" stroke-width="2.4"/>'+T(g.sx(x1+1)+8,(g.sy(y1)+g.sy(y2))/2+4,ns(k)+' €',{c:AM,s:12,w:700})+T(g.sx(x1+.5),g.sy(y1)+(k>=0?16:-6),'1 km',{a:'middle',c:AM,s:11});
    s+=T(g.sx(10),g.sy(0)-8,'s in km',{a:'end',c:TX3,s:11})+T(g.sx(0)+8,g.sy(12)+12,'P in €',{c:TX3,s:11});fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex('P(s)='+lin(k,d,'s'),true);
    ctl.querySelector('.bhelp').innerHTML='<b>d = '+ns(d)+'</b>: '+(d>0?'Grundgebühr von '+ns(d)+' €, die man schon für 0 km zahlt.':d===0?'keine Grundgebühr, der Preis ist direkt proportional zur Strecke.':'ein negativer Startwert ergibt hier keinen Sinn.')+'<br><b>k = '+ns(k)+'</b>: '+(k>0?'Pro gefahrenem Kilometer kommen '+ns(k)+' € dazu.':k===0?'Der Preis hängt nicht von der Strecke ab.':'Der Preis würde pro Kilometer sinken. Für ein Taxi unrealistisch.');GKUTIL.st(fig,{k,d})};
  ctl.innerHTML='<div class="ctl">'+rng('k','k',-1,3,0.1,k)+rng('d','d',0,8,0.5,d)+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const v=+r.value;if(r.dataset.r==='k')k=v;else d=v;ctl.querySelector('[data-rv="'+r.dataset.r+'"]').textContent=ns(v);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-r="k"]',0.5,3,1400,0.1,()=>sweep('[data-r="k"]',3,-1,1800,0.1,()=>sweep('[data-r="d"]',2,8,1400,0.5,()=>{sweep('[data-r="d"]',8,2,900,0.5,()=>{});sweep('[data-r="k"]',-1,0.5,900,0.1,done)})));})}

/* ---------------------------------------------------------------- Treppe f(x+1) = f(x) + k */
function schritt(fig,ctl){let h=4,k=0.5;const d=4,x0v=2;
  const draw=()=>{const g=axf(52,606,18,270,0,10,1,0,9,1,'Zeit in h','Wasserstand in dm'),f=x=>k*x+d;let s='<svg viewBox="0 0 640 312" role="img" aria-label="Wasserstand steigt oder fällt Stunde für Stunde"><path d="M'+g.sx(0)+' '+g.sy(0)+' L'+g.sx(0)+' '+g.sy(f(0))+' L'+g.sx(10)+' '+g.sy(f(10))+' L'+g.sx(10)+' '+g.sy(0)+'Z" fill="#2F6FB5" opacity=".2"/>'+g.s+'<line x1="'+g.sx(0)+'" y1="'+g.sy(f(0))+'" x2="'+g.sx(10)+'" y2="'+g.sy(f(10))+'" stroke="'+CY+'" stroke-width="3"/>';
    for(let i=0;i<h;i++){const xa=x0v+i;s+='<path d="M'+g.sx(xa)+' '+g.sy(f(xa))+' L'+g.sx(xa+1)+' '+g.sy(f(xa))+' L'+g.sx(xa+1)+' '+g.sy(f(xa+1))+'" fill="none" stroke="'+AM+'" stroke-width="2.4"/>'+(k&&h<=5?T(g.sx(xa+1)+6,(g.sy(f(xa))+g.sy(f(xa+1)))/2+5,(k>0?'+':'')+ns(k),{c:AM,s:13,w:700}):'')}
    s+='<circle cx="'+g.sx(x0v)+'" cy="'+g.sy(f(x0v))+'" r="6" fill="'+NE+'"/>'+T(g.sx(x0v),g.sy(f(x0v))-14,ns(f(x0v))+' dm',{a:'middle',c:NE,s:14,w:700})+'<circle cx="'+g.sx(x0v+h)+'" cy="'+g.sy(f(x0v+h))+'" r="6" fill="'+AM+'"/>'+T(g.sx(x0v+h),g.sy(f(x0v+h))-14,ns(f(x0v+h))+' dm',{a:x0v+h>9?'end':'middle',c:AM,s:14,w:700});
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex('f('+(x0v+h)+')-f(2)='+h+'\\cdot k='+nt(h*k),true);
    ctl.querySelector('.bhelp').innerHTML=(h===1?'Eine Stunde bringt':h+' Stunden, jede bringt')+' k = '+ns(k)+' dm. Zusammen '+h+' · ('+ns(k)+') = '+ns(h*k)+' dm. Wo man zu zählen beginnt, ist egal.';GKUTIL.st(fig,{h,k})};
  ctl.innerHTML='<div class="ctl">'+rng('Stunden h','h',1,8,1,h)+rng('k','k',-0.5,0.5,0.25,k)+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const v=+r.value;if(r.dataset.r==='h')h=v;else k=v;ctl.querySelector('[data-rv="'+r.dataset.r+'"]').textContent=ns(v);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-r="h"]',1,8,2600,1,()=>sweep('[data-r="k"]',0.5,-0.5,1400,0.25,()=>{sweep('[data-r="k"]',-0.5,0.5,800,0.25,()=>{});sweep('[data-r="h"]',8,4,800,1,done)}));})}

/* ---------------------------------------------------------------- Direkt und indirekt proportional */
function prop(fig,ctl){let x=1,mode='dir';const o={x0:0,x1:8,y0:0,y1:9,l:24,t:12,U:44,V:30,lab:1,id:'prc'};
  const F={dir:[x=>1.5*x,'f(x)=1{,}5\\cdot x','direkt'],ind:[x=>6/x,'g(x)=\\frac{6}{x}','indirekt']};
  const draw=()=>{const g=grid(o),f=F[mode][0];let s='<svg viewBox="0 0 400 300" role="img" aria-label="Proportionalität">'+g.s;
    s+=g.path(F.dir[0],mode==='dir'?CY:'#3A4866',mode==='dir'?2.8:1.6)+g.path(F.ind[0],mode==='ind'?CY:'#3A4866',mode==='ind'?2.8:1.6,'',0.6,8);
    [x,2*x].forEach((v,i)=>{if(v<=o.x1){const y=f(v);s+='<line x1="'+g.sx(v)+'" y1="'+g.sy(0)+'" x2="'+g.sx(v)+'" y2="'+g.sy(Math.min(y,o.y1))+'" stroke="'+(i?AM:NE)+'" stroke-width="2" stroke-dasharray="4 4"/><circle cx="'+g.sx(v)+'" cy="'+g.sy(Math.min(y,o.y1))+'" r="6" fill="'+(i?AM:NE)+'"/>'+T(g.sx(v)+9,g.sy(Math.min(y,o.y1))-8,ns(y),{c:i?AM:NE,s:13,w:700})}});
    fig.innerHTML=s+'</svg>';const y1=f(x),y2=f(2*x);
    ctl.querySelector('.ex').innerHTML=tex(F[mode][1]+'\\qquad x='+nt(x)+'\\mapsto '+nt(y1)+',\\quad 2x='+nt(2*x)+'\\mapsto '+nt(y2),true);
    ctl.querySelector('.bhelp').innerHTML=mode==='dir'?'Doppeltes x, doppelter Wert ('+ns(y1)+' → '+ns(y2)+'). Der Quotient f(x) : x ist immer 1,5.':'Doppeltes x, halber Wert ('+ns(y1)+' → '+ns(y2)+'). Das Produkt x · g(x) ist immer 6.';GKUTIL.st(fig,{mode,x})};
  ctl.innerHTML='<div class="ctl">'+seg([['dir','direkt proportional'],['ind','indirekt proportional']],mode,'data-m')+'</div><div class="ctl">'+rng('x','x',0.5,4,0.5,x)+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;press(ctl,'data-m',b);draw()});
  ctl.querySelector('[data-r]').oninput=e=>{x=+e.target.value;ctl.querySelector('[data-rv="x"]').textContent=ns(x);draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);clk('[data-m="dir"]');sweep('[data-r="x"]',0.5,4,1800,0.5,()=>{clk('[data-m="ind"]');sweep('[data-r="x"]',0.5,4,1800,0.5,()=>{clk('[data-m="dir"]');inp('[data-r="x"]',1);done()})});})}

/* ---------------------------------------------------------------- Term-Check Mai 2025 A8 */
function mai8(str){const raw=String(str||'');if(!raw.trim())return [0,'Noch kein Term eingetragen.'];const f=GKUTIL.ev(raw,['x']);if(!f)return [0,'Den Term kann ich nicht lesen. So geht es zum Beispiel: 5x + 9'];
  const v=[f({x:0}),f({x:1}),f({x:-4})];if(Math.abs(v[0]+12)<1e-9&&Math.abs(v[1]+15)<1e-9)return [1,'Richtig: f(x) = −3x − 12.'];
  if(Math.abs(v[1]-v[0]+6)<1e-9)return [0,'Die Steigung −6 gilt für zwei Schritte. Pro Schritt ist k = −3.'];if(Math.abs(v[1]-v[0]+3)<1e-9)return [0,'k = −3 stimmt. Prüfen Sie d mit f(−4) = 0.'];return [0,'Noch nicht. k ist die Änderung pro Schritt: −6 auf zwei Schritte.']}

window.GKW=window.GKW||{};/* ---------------------------------------------------------------- Modelltest: gleiche Differenzen oder gleiche Quotienten? (FA 2.5 und FA 5.6) */
function modell(fig,ctl,G,I){I=I||{};let ds=I.ds||0,ov=I.ov||'d',v='';
  const sg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
  const pr=(attr,cur)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',String(z.getAttribute(attr))===String(cur)));
  const fm=(x,d)=>{const r=Math.round(x*Math.pow(10,d))/Math.pow(10,d);return (r<0?'−':'')+fmt(Math.abs(r))};
  const D=[{n:'Wassertank',e:'Liter',t:'h',st:1,y:[120,105,90,75,60],ok:'lin',why:'Jede Stunde fließen genau 15 L ab. Gleiche Differenzen: linear.'},
           {n:'Bakterien',e:'Tausend',t:'h',st:1,y:[200,240,288,345.6,414.72],ok:'exp',why:'Jede Stunde wird mit 1,2 multipliziert. Gleiche Quotienten: exponentiell. Die Differenzen wachsen.'},
           {n:'Tee',e:'°C',t:'min',st:5,y:[90,70,56,46,39],ok:'kein',why:'Die Differenzen werden kleiner, die Quotienten größer. Weder linear noch exponentiell. (Exponentiell nimmt hier der Abstand zur Raumtemperatur ab.)'}];
  const VB={lin:'linear',exp:'exponentiell',kein:'weder noch'};
  const draw=()=>{const d=D[ds],Y=d.y,mx=Math.max(...Y)*1.12,X0=360,X1=616,YT=36,YB=262,px=i=>X0+i*(X1-X0)/4,py=y=>YB-y/mx*(YB-YT),good=v===d.ok;
    let s='<svg viewBox="0 0 640 300" role="img" aria-label="Messreihe mit Differenzen oder Quotienten prüfen">';
    s+=T(40,34,'t in '+d.t,{c:TX3,s:12})+T(150,34,d.e,{c:TX3,s:12})+'<line x1="30" y1="44" x2="300" y2="44" stroke="'+AX+'"/>';
    Y.forEach((y,i)=>{const yy=74+i*46;s+=T(56,yy,i*d.st,{a:'middle',c:TX,s:15})+T(170,yy,fm(y,1),{a:'end',c:CY,s:15,w:700});
      if(i<4){const z=ov==='d'?fm(Y[i+1]-y,1):'· '+fm(Y[i+1]/y,2),ym=yy+23;s+='<path d="M184 '+(yy-5)+'q14 0 14 14v18q0 14-14 14" fill="none" stroke="'+AM+'" stroke-width="1.6"/>'+T(206,ym+5,(ov==='d'&&Y[i+1]-y>0?'+':'')+z,{c:AM,s:14,w:700})}});
    s+='<line x1="'+X0+'" y1="'+YB+'" x2="'+X1+'" y2="'+YB+'" stroke="'+AX+'" stroke-width="1.6"/><line x1="'+X0+'" y1="'+YT+'" x2="'+X0+'" y2="'+YB+'" stroke="'+AX+'" stroke-width="1.6"/>';
    if(good){let p='';for(let j=0;j<=80;j++){const x=j/20,y=d.ok==='lin'?Y[0]+(Y[1]-Y[0])*x:Y[0]*Math.pow(Y[1]/Y[0],x);p+=(j?'L':'M')+(X0+x*(X1-X0)/4).toFixed(1)+' '+py(y).toFixed(1)}if(d.ok!=='kein')s+='<path d="'+p+'" fill="none" stroke="'+AM+'" stroke-width="2.4" stroke-dasharray="6 4"/>'}
    Y.forEach((y,i)=>s+='<circle cx="'+px(i)+'" cy="'+py(y).toFixed(1)+'" r="6" fill="'+CY+'"/>'+T(px(i),YB+18,i*d.st,{a:'middle',c:TX3,s:11}));
    s+=T(X0+8,YT+4,d.n,{c:TX3,s:12});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{ds,ov,v});
    ctl.querySelector('.bhelp').innerHTML=!v?'Gleiche Differenzen heißt linear, gleiche Quotienten heißt exponentiell. Schalten Sie um und entscheiden Sie.':good?'<b>Richtig.</b> '+d.why:'<b>Noch nicht.</b> „'+VB[v]+'“ passt nicht. Schauen Sie '+(ov==='d'?'auch auf die Quotienten':'auch auf die Differenzen')+'.'};
  ctl.innerHTML='<div class="ctl">'+sg([[0,'Tank'],[1,'Bakterien'],[2,'Tee']],ds,'data-ds')+'</div><div class="ctl">'+sg([['d','Differenzen'],['q','Quotienten']],ov,'data-ov')+'</div><div class="ctl"><span class="b6" style="display:block;width:100%;margin-bottom:6px">Welches Modell passt?</span>'+sg([['lin','linear'],['exp','exponentiell'],['kein','weder noch']],'','data-vd')+'</div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-ds]').forEach(b=>b.onclick=()=>{ds=+b.dataset.ds;v='';pr('data-ds',ds);pr('data-vd','');draw()});
  ctl.querySelectorAll('[data-ov]').forEach(b=>b.onclick=()=>{ov=b.dataset.ov;pr('data-ov',ov);draw()});
  ctl.querySelectorAll('[data-vd]').forEach(b=>b.onclick=()=>{v=b.dataset.vd;pr('data-vd',v);draw()});draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const st=(a,ms,end)=>{let i=0;const nx=()=>{if(i>=a.length){end();return}clk(a[i++]);Q.wait(ms,nx)};nx()};
    st(['[data-ds="0"]','[data-ov="d"]','[data-vd="lin"]','[data-ds="1"]','[data-ov="q"]','[data-vd="exp"]','[data-ds="2"]','[data-ov="d"]','[data-ov="q"]','[data-vd="kein"]'],1300,done)})}

/* ---------------------------------------------------------------- Zwei Werte: k und d finden (FA 2.2) */
function zweip(fig,ctl){const F=[{n:'Radverleih',P:[2,11],Q:[5,20],X:7,Y:30,dy:5,lx:'Stunden',ly:'Preis in €',k:3,d:5,k0:1,ks:[-1,6],kt:'€ pro Stunde',dt:'Grundgebühr'},{n:'Tank',P:[1,44],Q:[4,20],X:7,Y:60,dy:10,lx:'Stunden',ly:'Inhalt in L',k:-8,d:52,k0:-2,ks:[-12,4],kt:'L pro Stunde',dt:'Inhalt am Anfang'}];
  let c=0,k=F[0].k0,bk=false;
  const draw=()=>{const f=F[c],P=f.P,Q=f.Q,g=axf(54,606,18,270,0,f.X,1,0,f.Y,f.dy,f.lx,f.ly),y=x=>P[1]+k*(x-P[0]),hit=Math.abs(k-f.k)<1e-9,{sx,sy}=g;if(!hit)bk=false;
    let s='<svg viewBox="0 0 640 312" role="img" aria-label="Gerade durch zwei bekannte Werte"><defs><clipPath id="zpc"><rect x="54" y="18" width="552" height="252"/></clipPath></defs>'+g.s+'<line clip-path="url(#zpc)" x1="'+sx(0)+'" y1="'+sy(y(0))+'" x2="'+sx(f.X)+'" y2="'+sy(y(f.X))+'" stroke="'+(hit?CY:NE)+'" stroke-width="'+(hit?3.4:2.4)+'"/>';
    if(hit){s+='<path d="M'+sx(P[0])+' '+sy(P[1])+' L'+sx(Q[0])+' '+sy(P[1])+' L'+sx(Q[0])+' '+sy(Q[1])+'" fill="none" stroke="'+AM+'" stroke-width="2.6"/>'+T((sx(P[0])+sx(Q[0]))/2,sy(P[1])+(k>0?20:-10),'+'+(Q[0]-P[0]),{a:'middle',c:AM,s:15,w:700})+T(sx(Q[0])+10,(sy(P[1])+sy(Q[1]))/2+5,(k>0?'+':'−')+Math.abs(Q[1]-P[1]),{c:AM,s:15,w:700})}
    if(bk){let q='M'+sx(P[0])+' '+sy(P[1]);for(let x=P[0];x>0;x--)q+=' L'+sx(x-1)+' '+sy(y(x))+' L'+sx(x-1)+' '+sy(y(x-1));s+='<path d="'+q+'" fill="none" stroke="'+AM+'" stroke-width="2" stroke-dasharray="5 4"/><circle cx="'+sx(0)+'" cy="'+sy(f.d)+'" r="8" fill="'+AM+'"/>'+T(sx(0)+14,sy(f.d)+(k>0?22:-12),'d = '+f.d,{c:AM,s:16,w:700})}
    [P,Q].forEach((p,i)=>s+='<circle cx="'+sx(p[0])+'" cy="'+sy(p[1])+'" r="8" fill="'+(i&&!hit?'#0A1120':CY)+'" stroke="'+CY+'" stroke-width="3"/>'+T(sx(p[0])+(k>0||c===0?-12:12),sy(p[1])-12,'('+p[0]+' | '+p[1]+')',{a:c===0?'end':'start',c:NE,s:14,w:700}));
    fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=hit?tex('k=\\frac{'+Q[1]+'-'+P[1]+'}{'+Q[0]+'-'+P[0]+'}=\\frac{'+(Q[1]-P[1])+'}{'+(Q[0]-P[0])+'}='+f.k)+(bk?'<br>'+tex('d='+P[1]+'-'+P[0]+'\\cdot '+(f.k<0?'('+f.k+')':f.k)+'='+f.d):''):tex('k='+nt(k));
    ctl.querySelector('.bhelp').innerHTML=!hit?'Mit k = '+ns(k)+' ist man nach '+Q[0]+' Stunden bei '+ns(y(Q[0]))+' statt bei '+Q[1]+'.':bk?f.dt+': '+f.d+(c?' L':' €')+'. Die Gleichung lautet f(x) = '+ns(f.k)+' · x + '+f.d+'.':'Beide Werte passen: '+ns(f.k)+' '+f.kt+'. Gehen Sie jetzt zurück bis 0.';
    const b=ctl.querySelector('[data-bk]');b.disabled=!hit;b.setAttribute('aria-pressed',bk);const r=ctl.querySelector('[data-r]');r.min=f.ks[0];r.max=f.ks[1];r.value=k;ctl.querySelector('[data-rv]').textContent=ns(k);GKUTIL.st(fig,{c,k,hit,bk})};
  ctl.innerHTML='<div class="ctl">'+seg(F.map((f,i)=>[i,f.n]),0,'data-c')+'</div><div class="ctl">'+rng('k','k',-1,6,0.5,k)+'</div><div class="ctl"><button type="button" class="btn sec" data-bk>zurück bis 0</button></div><div class="ex"></div><div class="bhelp on"></div>';
  const cw=i=>{c=i;k=F[i].k0;bk=false;press(ctl,'data-c',ctl.querySelector('[data-c="'+i+'"]'));draw()};
  ctl.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>cw(+b.dataset.c));ctl.querySelector('[data-r]').oninput=e=>{k=+e.target.value;draw()};ctl.querySelector('[data-bk]').onclick=()=>{bk=!bk;draw()};draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{cw(0);Q.tween(2400,q=>{k=Math.round((-1+4*q)*2)/2;draw()},()=>Q.wait(1400,()=>{bk=true;draw();Q.wait(2200,()=>{cw(0);done()})}))})}

/* ---------------------------------------------------------------- Term-Check Kerze (FA 2.1) */
function kerze(str){const f=GKUTIL.ev(str,['t','x']);if(!String(str||'').trim())return [0,'Noch keine Gleichung eingetragen.'];if(!f)return [0,'Den Term kann ich nicht lesen. So geht es zum Beispiel: 7t + 30'];
  const v=t=>f({t,x:t}),same=g=>[0,30,120].every(t=>Math.abs(v(t)-g(t))<1e-6);if(same(t=>10-.05*t))return [1,'Richtig: 10 cm am Anfang, pro Minute 0,05 cm weniger.'];
  if(same(t=>10+.05*t))return [0,'Dann würde die Kerze länger. Sie wird kürzer, also ist die Steigung negativ.'];if(same(t=>10-6*t))return [0,'6 cm ist der Verlust in 120 Minuten. Gesucht ist der Verlust pro Minute.'];if(same(t=>10-20*t))return [0,'120 : 6 = 20 sind Minuten pro Zentimeter. Gesucht sind Zentimeter pro Minute: 6 : 120.'];if(Math.abs(v(0)-10)<1e-9)return [0,'Der Anfangswert stimmt. Wie viele Zentimeter verschwinden pro Minute?'];return [0,'Noch nicht. Probe: L(0) muss 10 sein und L(120) muss 4 sein.']}

const AUF={
 zweip:[
  {q:'Drehen Sie die Gerade, bis sie durch **beide Punkte** geht.',ok:s=>s.c===0&&s.hit,tip:'3 Stunden mehr kosten 9 € mehr.',yes:'$k=\\frac{9}{3}=3$: Jede Stunde kostet 3 €. Die Grundgebühr fällt beim Unterschied heraus.'},
  {q:'Tippen Sie auf „zurück bis 0“.',ok:s=>s.c===0&&s.bk,yes:'2 Stunden zurück, jede 3 € weniger: $11-2\\cdot 3=5$. Das ist $d$.'},
  {q:'Fall **Tank**: Treffen Sie beide Werte.',ok:s=>s.c===1&&s.hit,tip:'In 3 Stunden sind 24 L abgeflossen.',yes:'$k=\\frac{20-44}{3}=-8$: Pro Stunde fließen 8 L ab. Das Minus gehört dazu.'}],
 modell:[
  {q:'Prüfen Sie den **Wassertank** mit den Differenzen. Welches Modell passt?',ok:s=>s.ds===0&&s.v==='lin',yes:'Linear: Jede Stunde fließen 15 L ab.'},
  {q:'Jetzt die **Bakterien**. Passt auch hier ein lineares Modell?',ok:s=>s.ds===1&&s.v==='exp',tip:'Schalten Sie auf Quotienten.',yes:'Nein, exponentiell: Pro Stunde mal 1,2. Die Differenzen werden immer größer.'},
  {q:'Und der **Tee**?',ok:s=>s.ds===2&&s.v==='kein',tip:'Prüfen Sie beides: Differenzen und Quotienten.',yes:'Weder noch: Weder die Differenzen noch die Quotienten sind gleich.'}],
 darst:[
  {q:'Ziehen Sie die Punkte so, dass die Gerade **waagrecht** liegt. Welchen Wert hat $k$?',ok:s=>s.k===0,yes:'Gleiche Höhe, also $k=0$: Pro Schritt kommt nichts dazu.'},
  {q:'Jetzt soll die Gerade **durch den Ursprung** gehen.',ok:s=>Math.abs(s.d)<1e-9,tip:'Durch den Ursprung heißt: $d=0$.',yes:'$d=0$: Die Gleichung lautet $f(x)=k\\cdot x$.'},
  {q:'Stellen Sie eine Gerade mit **k = 2** ein.',ok:s=>Math.abs(s.k-2)<1e-9,tip:'Einen Schritt nach rechts, zwei nach oben.',yes:'Pro Schritt nach rechts geht es 2 nach oben.'}],
 kd:[
  {q:'Die Grundgebühr steigt auf **5 €**. Stellen Sie das ein.',ok:s=>s.d===5,yes:'$d$ verschiebt die Gerade nach oben, die Steigung bleibt gleich.'},
  {q:'Jetzt kostet jeder Kilometer **2,50 €**.',ok:s=>Math.abs(s.k-2.5)<0.001,yes:'$k=2{,}5$: pro Kilometer 2,50 € mehr. Die Gerade wird steiler.'},
  {q:'Welche Einstellung passt zu einem Taxi **ohne Grundgebühr**?',ok:s=>s.d===0,yes:'$d=0$: Die Gerade geht durch den Ursprung, der Preis ist direkt proportional zur Strecke.'}],
 schritt:[
  {q:'Stellen Sie **h = 6** ein. Um wie viel steigt der Wert?',ok:s=>s.h===6,yes:'6 Stunden, jede bringt $k=0{,}5$ dm: zusammen $6\\cdot 0{,}5=3$ dm.'},
  {q:'Bei welchem $k$ ändert sich der Wasserstand **nicht**?',ok:s=>s.k===0,yes:'$k=0$: Die Treppe ist flach, die Gerade waagrecht.'},
  {q:'Jetzt soll der Stand jede Stunde um **0,5 dm sinken**.',ok:s=>s.k===-0.5,yes:'$k=-0{,}5$: $h$ Schritte bringen $h\\cdot(-0{,}5)$.'}],
 prop:[
  {q:'Direkt proportional: Verdoppeln Sie $x$ von 1 auf **2**. Was macht $f(x)$?',ok:s=>s.mode==='dir'&&s.x===2,yes:'Von 1,5 auf 3: doppeltes $x$, doppelter Wert.'},
  {q:'Wechseln Sie zu **indirekt** und stellen Sie **x = 4** ein.',ok:s=>s.mode==='ind'&&s.x===4,yes:'$g(4)=1{,}5$ ist ein Viertel von $g(1)=6$: viermal so viel $x$, ein Viertel des Werts.'}]};
GKW.fa2={darst,zweip,kd,schritt,prop,modell:(f,c,G)=>modell(f,c,G,{ds:0,ov:'d'}),chk:{mai8,kerze},auf:AUF};
})();
