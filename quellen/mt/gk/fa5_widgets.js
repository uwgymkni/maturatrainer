/* FA 5 · interaktive Abbildungen (Glascockpit-Stil). Schreibweise f(x) = c · a^x. Farbregel: Cyan = Graph, Amber = Fokus, Rest neutral. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',GRID='#16223A',AX='#3A4866';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const nf=(v,d)=>fmt(Math.round(v*Math.pow(10,d==null?3:d))/Math.pow(10,d==null?3:d)),nt=(v,d)=>String(nf(v,d)).replace(',','{,}'),ns=(v,d)=>(v<0?'−'+nf(-v,d):String(nf(v,d)));
const rng=(lab,k,min,max,st,val,w,f)=>'<label class="b6" style="display:inline-flex;gap:8px;align-items:center;margin-right:14px">'+lab+' = <input type="range" min="'+min+'" max="'+max+'" step="'+st+'" value="'+val+'" data-r="'+k+'" style="width:'+(w||150)+'px"> <span data-rv="'+k+'" style="min-width:44px">'+(f?f(val):ns(val))+'</span></label>';
function grid(o){const {x0,x1,y0,y1,l,t,U}=o,V=o.V||U,sx=x=>l+(x-x0)*U,sy=y=>t+(y1-y)*V;let s='';
  for(let x=x0;x<=x1;x++)s+='<line x1="'+sx(x)+'" y1="'+sy(y0)+'" x2="'+sx(x)+'" y2="'+sy(y1)+'" stroke="'+(x===0?AX:GRID)+'" stroke-width="'+(x===0?1.6:1)+'"/>';
  for(let y=y0;y<=y1;y++)s+='<line x1="'+sx(x0)+'" y1="'+sy(y)+'" x2="'+sx(x1)+'" y2="'+sy(y)+'" stroke="'+(y===0?AX:GRID)+'" stroke-width="'+(y===0?1.6:1)+'"/>';
  for(let x=x0;x<=x1;x++)if(x&&x%o.lab===0)s+=T(sx(x),sy(0)+15,ns(x),{a:'middle',c:TX3,s:10});
  for(let y=y0;y<=y1;y++)if(y&&y%(o.laby||o.lab)===0)s+=T(sx(0)-6,sy(y)+4,ns(y*(o.ys||1)),{a:'end',c:TX3,s:10});
  const clip='<clipPath id="'+o.id+'"><rect x="'+sx(x0)+'" y="'+sy(y1)+'" width="'+(x1-x0)*U+'" height="'+(y1-y0)*V+'"/></clipPath>';
  const path=(f,c,w,d)=>{let p='';for(let i=0;i<=240;i++){const x=x0+(x1-x0)*i/240,y=f(x);if(!isFinite(y))continue;p+=(p?'L':'M')+sx(x).toFixed(1)+' '+sy(Math.max(y0-50,Math.min(y1+50,y))).toFixed(1)}return '<path clip-path="url(#'+o.id+')" d="'+p+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'};
  return {s:'<defs>'+clip+'</defs>'+s,sx,sy,path}}
const row=(xs,vals,hl)=>'<table class="b6" style="border-collapse:collapse;margin-top:10px;font-size:15px"><tr><td style="padding:3px 10px;color:var(--tx3)">x</td>'+xs.map(x=>'<td style="padding:3px 5px;border-left:1px solid var(--line)">'+x+'</td>').join('')+'</tr><tr><td style="padding:3px 10px;color:var(--tx3)">f(x)</td>'+vals.map(v=>'<td style="padding:3px 5px;border-left:1px solid var(--line);color:#FFE2B3">'+nf(v,2)+'</td>').join('')+'</tr>'+(hl?'<tr><td></td>'+vals.map((v,i)=>'<td style="padding:0 0 0 4px;color:var(--tx3);font-size:12px;text-align:left">'+(i<vals.length-1?'↘ '+hl:'')+'</td>').join('')+'</tr>':'')+'</table>';

const axf=(l,r,t,b,X0,X1,dx,Y0,Y1,dy,lx,ly)=>{const sx=x=>l+(x-X0)*(r-l)/(X1-X0),sy=y=>b-(y-Y0)*(b-t)/(Y1-Y0);let s='';
  for(let x=X0;x<=X1+1e-9;x+=dx)s+='<line x1="'+sx(x)+'" y1="'+t+'" x2="'+sx(x)+'" y2="'+b+'" stroke="'+(Math.abs(x)<1e-9?AX:GRID)+'" stroke-width="'+(Math.abs(x)<1e-9?1.6:1)+'"/>'+T(sx(x),b+20,ns(x),{a:'middle',c:TX3,s:13});
  for(let y=Y0;y<=Y1+1e-9;y+=dy)s+='<line x1="'+l+'" y1="'+sy(y)+'" x2="'+r+'" y2="'+sy(y)+'" stroke="'+(Math.abs(y)<1e-9?AX:GRID)+'" stroke-width="'+(Math.abs(y)<1e-9?1.6:1)+'"/>'+T(l-8,sy(y)+5,ns(y),{a:'end',c:TX3,s:13});
  return {s:s+T(r,b+36,lx,{a:'end',c:TX3,s:13,f:'Inter'})+T(l+8,t+4,ly,{c:TX3,s:13,f:'Inter'}),sx,sy}};
/* ---------------------------------------------------------------- Prozent und Faktor */
function prozent(fig,ctl){let p=50;const o={x0:0,x1:6,y0:0,y1:12,l:36,t:12,U:58,V:22,lab:1,laby:2,ys:50,id:'pzc'};
  const draw=()=>{const a=1+p/100,g=grid(o),f=x=>100*Math.pow(a,x)/50;let s='<svg viewBox="0 0 400 300" role="img" aria-label="Exponentielle Entwicklung bei '+p+' Prozent pro Schritt">'+g.s+g.path(f,CY,2.8);
    for(let x=0;x<=6;x++){const y=f(x);if(y<=o.y1)s+='<circle cx="'+g.sx(x)+'" cy="'+g.sy(y)+'" r="4.5" fill="'+(x?NE:AM)+'"/>'}
    fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex((p>=0?'+':'-')+nt(Math.abs(p))+'\\,\\%\\ \\Rightarrow\\ a=1'+(p>=0?'+':'-')+'\\tfrac{'+nt(Math.abs(p))+'}{100}='+nt(a)+'\\qquad f(x)=100\\cdot '+nt(a)+'^{\\,x}',true)+row([0,1,2,3,4],[0,1,2,3,4].map(x=>100*Math.pow(a,x)),'· '+nf(a));
    ctl.querySelector('.bhelp').innerHTML=a>1?'Wachstum: Jeder Wert ist das '+nf(a)+'-Fache des vorigen. Die Beträge werden immer größer.':a<1?'Abnahme: Jeder Wert ist das '+nf(a)+'-Fache des vorigen. Der Graph nähert sich der x-Achse, erreicht sie aber nie.':'Faktor 1: Der Wert bleibt gleich.';GKUTIL.st(fig,{p})};
  ctl.innerHTML='<div class="ctl">'+rng('p (in %)','p',-80,100,5,p,200)+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelector('[data-r]').oninput=e=>{p=+e.target.value;ctl.querySelector('[data-rv]').textContent=ns(p);draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-r="p"]',20,100,1500,5,()=>sweep('[data-r="p"]',100,-80,2600,5,()=>sweep('[data-r="p"]',-80,20,1400,5,done)));})}

/* ---------------------------------------------------------------- Wirkung von c und a */
function expo(fig,ctl){let c=2,a=1.5;const o={x0:-4,x1:5,y0:0,y1:10,l:22,t:12,U:42,V:28,lab:1,laby:2,id:'exc'};
  const draw=()=>{const g=grid(o),lam=Math.log(a);let s='<svg viewBox="0 0 422 312" role="img" aria-label="Graph von c mal a hoch x">'+g.s+g.path(x=>2*Math.pow(1.5,x),'#3A4866',1.6,'6 6')+g.path(x=>c*Math.pow(a,x),CY,3);
    s+='<circle cx="'+g.sx(0)+'" cy="'+g.sy(c)+'" r="6" fill="'+AM+'"/>'+T(g.sx(0)+10,g.sy(c)+18,'c = '+ns(c,1),{c:AM,s:12,w:700});
    if(c*a<=o.y1&&c<=o.y1)s+='<path d="M'+g.sx(0)+' '+g.sy(c)+' L'+g.sx(1)+' '+g.sy(c)+' L'+g.sx(1)+' '+g.sy(c*a)+'" fill="none" stroke="'+AM+'" stroke-width="2" stroke-dasharray="4 4"/>'+T(g.sx(1)+6,(g.sy(c)+g.sy(c*a))/2+4,'· '+nf(a,2),{c:AM,s:12,w:700});
    fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex('f(x)='+nt(c,1)+'\\cdot '+nt(a,2)+'^{\\,x}='+nt(c,1)+'\\cdot e^{'+nt(lam,3)+'x}\\qquad \\lambda=\\ln '+nt(a,2)+'\\approx '+nt(lam,3),true);
    ctl.querySelector('.bhelp').innerHTML=(a>1?'a > 1, λ > 0: Wachstum.':a<1?'0 < a < 1, λ < 0: Abnahme.':'a = 1, λ = 0: konstant.')+' c = '+ns(c,1)+' ist der Wert bei x = 0. Die blasse Kurve ist 2 · 1,5<sup>x</sup> zum Vergleich.';GKUTIL.st(fig,{c,a})};
  ctl.innerHTML='<div class="ctl">'+rng('c','c',0.5,6,0.5,c)+rng('a','a',0.3,2.5,0.05,a,180,v=>nf(v,2))+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const v=+r.value;if(r.dataset.r==='c')c=v;else a=v;ctl.querySelector('[data-rv="'+r.dataset.r+'"]').textContent=r.dataset.r==='a'?nf(v,2):ns(v,1);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-r="a"]',1.2,2.5,1400,0.05,()=>sweep('[data-r="a"]',2.5,0.3,2600,0.05,()=>sweep('[data-r="c"]',1,5,1200,0.5,()=>{sweep('[data-r="c"]',5,1,800,0.5,()=>{});sweep('[data-r="a"]',0.3,1.2,800,0.05,done)})));})}

/* ---------------------------------------------------------------- Linear gegen exponentiell */
function vergleich(fig,ctl){let n=1;const N=8,L=i=>100+20*i,E=i=>100*Math.pow(1.2,i);
  const draw=()=>{const W=640,H=270,b=240,top=44,max=E(N),bw=26,sy=v=>b-(b-top)*v/max;let s='<svg viewBox="0 0 640 270" role="img" aria-label="Linear und exponentiell im Vergleich">';
    [['plus 20 € pro Monat',L,40,NE],['mal 1,2 pro Monat',E,340,CY]].forEach(([lab,f,x0,c])=>{s+=T(x0,18,lab,{c:c,s:17,f:'Inter',w:700});
      for(let i=0;i<=N;i++){const v=f(i),x=x0+i*31,on=i<=n;s+='<rect x="'+x+'" y="'+sy(v)+'" width="'+bw+'" height="'+(b-sy(v))+'" rx="3" fill="'+(i===n?AM:on?c:'#1C2840')+'" opacity="'+(on?1:.5)+'"/>';if(i===n)s+=T(x+bw/2,sy(v)-7,nf(v,1),{a:'middle',c:AM,s:16,w:700});s+=T(x+bw/2,b+20,i,{a:'middle',c:TX3,s:14})}});
    s+='<line x1="30" y1="'+b+'" x2="620" y2="'+b+'" stroke="'+AX+'"/>';fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex('\\text{linear: }100+20\\cdot '+n+'='+nt(L(n),1)+'\\qquad\\text{exponentiell: }100\\cdot 1{,}2^{'+n+'}='+nt(E(n),1),true);
    ctl.querySelector('.bhelp').innerHTML='Links kommen jeden Monat 20 € dazu. Rechts wird mit 1,2 multipliziert, das bringt im Monat '+n+' '+nf(E(n)-E(n-1),1)+' € dazu.'+(n>=5?' Der Zuwachs wächst selbst mit.':'');GKUTIL.st(fig,{n})};
  ctl.innerHTML='<div class="ctl"><button type="button" class="btn sec" data-b>Monat zurück</button><button type="button" class="btn sec" data-n>Nächster Monat</button></div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelector('[data-n]').onclick=()=>{n=n>=N?1:n+1;draw()};ctl.querySelector('[data-b]').onclick=()=>{n=Math.max(1,n-1);draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([1,2,3,4,5,6].map(()=>()=>clk('[data-n]')),1500,done);})}

/* ---------------------------------------------------------------- Halbwertszeit */
function hwz(fig,ctl){let a=0.8;const o={x0:0,x1:14,y0:0,y1:10,l:30,t:12,U:28,V:26,lab:2,laby:2,ys:10,id:'hwc'};
  const draw=()=>{const g=grid(o),T2=Math.log(0.5)/Math.log(a),f=x=>10*Math.pow(a,x);let s='<svg viewBox="0 0 476 300" role="img" aria-label="Abnahme mit Halbwertszeit">'+g.s+g.path(f,CY,3);
    for(let n=1;n<=4;n++){const x=n*T2;if(x>o.x1)break;const y=10*Math.pow(.5,n);s+='<line x1="'+g.sx(x)+'" y1="'+g.sy(0)+'" x2="'+g.sx(x)+'" y2="'+g.sy(y)+'" stroke="'+AM+'" stroke-dasharray="4 4"/><line x1="'+g.sx(0)+'" y1="'+g.sy(y)+'" x2="'+g.sx(x)+'" y2="'+g.sy(y)+'" stroke="'+AM+'" stroke-dasharray="2 5" opacity=".6"/><circle cx="'+g.sx(x)+'" cy="'+g.sy(y)+'" r="5" fill="'+AM+'"/>'+T(g.sx(x)+6,g.sy(y)-8,nf(100*Math.pow(.5,n),2)+' %',{c:AM,s:11,w:700})+T(g.sx(x),g.sy(0)+28,n===1?'T':n+'T',{a:'middle',c:AM,s:11,w:700})}
    s+=T(g.sx(14)+8,g.sy(0)+4,'t in h',{c:TX3,s:11})+T(g.sx(0)+8,g.sy(10)+12,'Menge in %',{c:TX3,s:11});fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex('a^{T}=0{,}5\\ \\Rightarrow\\ T=\\frac{\\ln 0{,}5}{\\ln '+nt(a,2)+'}\\approx '+nt(T2,2)+'\\ \\text{h}',true);
    ctl.querySelector('.bhelp').innerHTML='Pro Stunde '+nf((1-a)*100,0)+' % weniger. Nach jeweils '+nf(T2,2)+' h halbiert sich die Menge, egal ob man bei 100 % oder bei 50 % zu zählen beginnt.';GKUTIL.st(fig,{a,T:Math.log(0.5)/Math.log(a)})};
  ctl.innerHTML='<div class="ctl">'+rng('a','a',0.5,0.95,0.01,a,200,v=>nf(v,2))+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelector('[data-r]').oninput=e=>{a=+e.target.value;ctl.querySelector('[data-rv]').textContent=nf(a,2);draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-r="a"]',0.95,0.5,3000,0.01,()=>sweep('[data-r="a"]',0.5,0.8,1400,0.01,done));})}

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

const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
/* ---------------------------------------------------------------- Zwei Werte: Faktor und Startwert finden (FA 5.2) */
function faktor(fig,ctl){const F=[{n:'Video',x:[2,4],y:[90,810],a:3,c:10,a0:2,A:[1.5,4,.5],Y:900,u:'Aufrufe',t:'Tag'},{n:'Medikament',x:[1,3],y:[80,20],a:.5,c:160,a0:.8,A:[.1,.9,.1],Y:180,u:'mg',t:'Stunde'}];let c=0,a=2,bk=false;
  const draw=()=>{const f=F[c],hit=Math.abs(a-f.a)<1e-9;if(!hit)bk=false;const l=54,r=606,t=26,b=264,w=64,X=i=>l+22+i*106,sy=v=>b-v/f.Y*(b-t),val=i=>f.y[0]*Math.pow(a,i-f.x[0]);
    let s='<svg viewBox="0 0 640 312" role="img" aria-label="Säulen mit Faktor '+nf(a,2)+'"><line x1="'+l+'" y1="'+b+'" x2="'+r+'" y2="'+b+'" stroke="'+AX+'" stroke-width="1.6"/>'+T(l,t-8,f.u,{c:TX3,s:14,f:'Inter'});
    for(let i=0;i<=4;i++){const kn=f.x.includes(i),ki=f.x.indexOf(i),v=val(i),show=i>=f.x[0]||bk,h=Math.min(v,f.Y*1.02);s+=T(X(i)+w/2,b+22,f.t+' '+i,{a:'middle',c:kn?NE:TX3,s:14,f:'Inter',w:kn?700:500});
      if(kn)s+='<rect x="'+X(i)+'" y="'+sy(f.y[ki])+'" width="'+w+'" height="'+(b-sy(f.y[ki]))+'" rx="4" fill="'+CY+'" opacity=".85"/>'+T(X(i)+w/2,sy(f.y[ki])-8,f.y[ki],{a:'middle',c:CY,s:16,w:700});
      if(show&&!(i===f.x[0])&&!(kn&&hit)){s+='<rect x="'+(X(i)+(kn?8:0))+'" y="'+sy(h)+'" width="'+(kn?w-16:w)+'" height="'+(b-sy(h))+'" rx="4" fill="rgba(255,181,71,.18)" stroke="'+AM+'" stroke-width="2" stroke-dasharray="5 4"/>'+(kn?'':T(X(i)+w/2,sy(h)-8,nf(v,1),{a:'middle',c:AM,s:16,w:700}))}
      else if(!show)s+=T(X(i)+w/2,b-14,'?',{a:'middle',c:TX3,s:20,w:700});
      if(i>0&&(i>f.x[0]||bk))s+=T(X(i)-21,b-6,'· '+nf(a,2),{a:'middle',c:NE,s:12})}
    fig.innerHTML=s+'</svg>';const v2=val(f.x[1]);
    ctl.querySelector('.ex').innerHTML=hit?tex('a^2=\\frac{'+f.y[1]+'}{'+f.y[0]+'}='+nt(f.y[1]/f.y[0])+'\\ \\Rightarrow\\ a='+nt(f.a))+(bk?'<br>'+tex('c=\\frac{'+f.y[0]+'}{'+nt(f.a)+(f.x[0]>1?'^{'+f.x[0]+'}':'')+'}='+f.c):''):tex(f.y[0]+'\\cdot '+nt(a,2)+'^2='+nt(v2,1));
    ctl.querySelector('.bhelp').innerHTML=!hit?'Mit a = '+nf(a,2)+' kommt man auf '+nf(v2,1)+' statt auf '+f.y[1]+'.':bk?'Startwert '+f.c+': f(x) = '+f.c+' · '+nf(f.a,2)+'<sup>x</sup>.':'Beide Werte passen. Gehen Sie jetzt zurück bis 0.';
    const B=ctl.querySelector('[data-bk]');B.disabled=!hit;B.setAttribute('aria-pressed',bk);const R=ctl.querySelector('[data-a]');R.min=f.A[0];R.max=f.A[1];R.step=f.A[2];R.value=a;ctl.querySelector('[data-av]').textContent=nf(a,2);GKUTIL.st(fig,{c,a,hit,bk})};
  ctl.innerHTML='<div class="ctl">'+seg(F.map((f,i)=>[i,f.n]),0,'data-c')+'</div><div class="ctl"><label class="b6" style="display:inline-flex;gap:8px;align-items:center">a = <input type="range" data-a> <span data-av></span></label></div><div class="ctl"><button type="button" class="btn sec" data-bk>zurück bis 0</button></div><div class="ex"></div><div class="bhelp on"></div>';
  const cw=i=>{c=i;a=F[i].a0;bk=false;press(ctl,'data-c',ctl.querySelector('[data-c="'+i+'"]'));draw()};
  ctl.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>cw(+b.dataset.c));ctl.querySelector('[data-a]').oninput=e=>{a=Math.round(+e.target.value*100)/100;draw()};ctl.querySelector('[data-bk]').onclick=()=>{bk=!bk;draw()};draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{cw(0);const L=[()=>{a=1.5;draw()},()=>{a=2.5;draw()},()=>{a=3;draw()},()=>{bk=true;draw()}];let i=0;const nx=()=>{if(i>=L.length){Q.wait(1400,()=>{cw(0);done()});return}L[i++]();Q.wait(1500,nx)};nx()})}

const AUF={
 faktor:[
  {q:'Stellen Sie $a$ so ein, dass auch **Tag 4** passt.',ok:s=>s.c===0&&s.hit,tip:'Zwei Tage, also zweimal mal $a$: $a^2=9$.',yes:'$a^2=\\frac{810}{90}=9$, also $a=3$. Zwei Schritte heißt Wurzel, nicht die Hälfte.'},
  {q:'Tippen Sie auf „zurück bis 0“.',ok:s=>s.c===0&&s.bk,yes:'Zwei Tage zurück heißt zweimal durch 3: $\\frac{90}{9}=10$. Das ist der Startwert $c$.'},
  {q:'Fall **Medikament**: Treffen Sie beide Werte.',ok:s=>s.c===1&&s.hit,tip:'In 2 Stunden bleibt ein Viertel: $a^2=\\frac{1}{4}$.',yes:'$a=0{,}5$: Pro Stunde bleibt die Hälfte.'}],
 modell:[
  {q:'Prüfen Sie die **Bakterien** mit den Quotienten. Welches Modell passt?',ok:s=>s.ds===1&&s.v==='exp',yes:'Exponentiell: Pro Stunde mal 1,2.'},
  {q:'Jetzt der **Wassertank**. Passt auch hier ein exponentielles Modell?',ok:s=>s.ds===0&&s.v==='lin',tip:'Schalten Sie auf Differenzen.',yes:'Nein, linear: Pro Stunde 15 L weniger. Die Quotienten ändern sich.'},
  {q:'Und der **Tee**?',ok:s=>s.ds===2&&s.v==='kein',tip:'Prüfen Sie beides: Differenzen und Quotienten.',yes:'Weder noch. Exponentiell nimmt hier nur der Abstand zur Raumtemperatur ab.'}],
 prozent:[
  {q:'Stellen Sie **plus 25 %** pro Schritt ein. Welcher Faktor gehört dazu?',ok:s=>s.p===25,yes:'Plus 25 % ist mal 1,25. Jeder Wert ist das 1,25-Fache des vorigen.'},
  {q:'Jetzt **minus 20 %** pro Schritt.',ok:s=>s.p===-20,no:s=>s.p===20?'Das ist eine Zunahme. Bei einer Abnahme ist p negativ.':'',yes:'Minus 20 % ist mal 0,8: Von jedem Wert bleiben 80 %.'},
  {q:'Bei welchem Prozentsatz **verdoppelt** sich der Wert bei jedem Schritt?',ok:s=>s.p===100,tip:'Verdoppeln heißt mal 2. Wie viel Prozent kommen dazu?',yes:'Plus 100 % ist mal 2.'}],
 expo:[
  {q:'Machen Sie aus dem Wachstum eine **Abnahme**.',ok:s=>s.a<1-1e-9,yes:'Abnahme bei $0<a<1$. Dann ist auch $\\lambda=\\ln a$ negativ.'},
  {q:'Stellen Sie **c = 4** ein. Wo sieht man $c$ im Graphen?',ok:s=>s.c===4,yes:'$c$ ist der Wert bei $x=0$: Dort schneidet der Graph die $y$-Achse.'},
  {q:'Bei welchem $a$ bleibt der Wert **immer gleich**?',ok:s=>Math.abs(s.a-1)<0.001,tip:'Mal welche Zahl ändert nichts?',yes:'$a=1$: mal 1 pro Schritt, $\\lambda=\\ln 1=0$. Der Graph ist waagrecht.'}],
 vergleich:[
  {q:'Gehen Sie weiter, bis die **rechte Säule höher** ist als die linke.',ok:s=>s.n>=2,yes:'Ab Monat 2 liegt „mal 1,2“ vorn, und der Vorsprung wächst mit jedem Monat.'},
  {q:'In welchem Monat bringt „mal 1,2“ zum ersten Mal **mehr als 40 €** dazu?',ok:s=>s.n===5,no:s=>s.n>5?'Schon darüber hinaus. Gehen Sie zurück.':'',tip:'Der Zuwachs des Monats steht unter der Rechnung.',yes:'Im Monat 5 kommen gut 41 € dazu, doppelt so viel wie links. Der Zuwachs wächst selbst mit.'}],
 hwz:[
  {q:'Stellen Sie **a = 0,5** ein. Wie lang ist die Halbwertszeit?',ok:s=>Math.abs(s.a-0.5)<0.001,yes:'Mal 0,5 pro Stunde: Nach genau 1 h ist nur noch die Hälfte da.'},
  {q:'Mit welchem Faktor dauert eine Halbierung **genau 2 Stunden**?',ok:s=>Math.abs(s.T-2)<0.06,tip:'Zwei Stunden lang mal $a$ muss 0,5 ergeben: $a\\cdot a=0{,}5$.',yes:'$a\\approx 0{,}71$, denn $0{,}71^2\\approx 0{,}5$.'},
  {q:'Stellen Sie **a = 0,9** ein. Wird die Halbwertszeit länger oder kürzer?',ok:s=>Math.abs(s.a-0.9)<0.001,yes:'Länger, rund 6,6 h. Je näher $a$ bei 1 liegt, desto langsamer die Abnahme.'}]};
GKW.fa5={prozent,faktor,expo,vergleich,hwz,modell:(f,c,G)=>modell(f,c,G,{ds:1,ov:'q'}),chk:{},auf:AUF};
})();
