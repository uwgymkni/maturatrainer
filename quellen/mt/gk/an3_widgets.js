/* AN 3 · interaktive Abbildungen (Glascockpit-Stil), NEW-Konzept */
(function(){
const {tex,md,fmt,ev}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',GR='#5BD38A',CO='#FF7A59',MA='#C9D2E0',TX='#AEB9CC',TX3='#8A97AD',LN='#2A3650',INK='#E6ECF5',GRID='#111A2B';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const svgPt=(svg,e)=>{const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;return [(e.clientX-r.left)/r.width*vb.width,(e.clientY-r.top)/r.height*vb.height]};
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const nf=(v,d)=>fmt(Number(v.toFixed(d==null?2:d))).replace(/^-/,'−');
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Panel: Koordinatensystem in einem Rechteck des SVG */
function panel(o){const {x0,x1,y0,y1,X,Y,W,H}=o,sx=x=>X+(x-x0)/(x1-x0)*W,sy=y=>Y+H-(y-y0)/(y1-y0)*H;
  const axes=(xs,ys,lab)=>{let s='';xs.forEach(x=>{s+='<line x1="'+sx(x)+'" y1="'+Y+'" x2="'+sx(x)+'" y2="'+(Y+H)+'" stroke="'+GRID+'"/>'});ys.forEach(y=>{s+='<line x1="'+X+'" y1="'+sy(y)+'" x2="'+(X+W)+'" y2="'+sy(y)+'" stroke="'+GRID+'"/>'});
    const ax=Math.min(Y+H,Math.max(Y,sy(0)));s+='<line x1="'+X+'" y1="'+ax+'" x2="'+(X+W)+'" y2="'+ax+'" stroke="'+TX3+'"/>';if(x0<=0&&x1>=0)s+='<line x1="'+sx(0)+'" y1="'+Y+'" x2="'+sx(0)+'" y2="'+(Y+H)+'" stroke="'+TX3+'"/>';
    xs.forEach(x=>{s+=T(sx(x),ax+14,nf(x,1).replace(',0',''),{a:'middle',c:TX3,s:10})});if(lab)s+=T(X+6,Y+14,lab,{c:TX,s:13,w:700});return s};
  const path=(f,a,b,n)=>{n=n||200;let d='',pen=false;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(!isFinite(y)||y<y0-0.5*(y1-y0)||y>y1+0.5*(y1-y0)){pen=false;continue}d+=(pen?'L':'M')+sx(x).toFixed(1)+' '+sy(y).toFixed(1);pen=true}return d};
  return {sx,sy,axes,path,ix:px=>x0+(px-X)/W*(x1-x0),clip:id=>'<clipPath id="'+id+'"><rect x="'+X+'" y="'+Y+'" width="'+W+'" height="'+H+'"/></clipPath>'}}

const CUB={f:x=>0.25*x**3-1.5*x*x+2*x+1,d:x=>0.75*x*x-3*x+2,dd:x=>1.5*x-3,ddd:()=>1.5,a:-0.3,b:4.6,E:[2-2/Math.sqrt(3),2+2/Math.sqrt(3)],W:[2],yf:[-1,3.5],yd:[-1.6,5],ydd:[-3.8,4]};
const SIN={f:Math.sin,d:Math.cos,dd:x=>-Math.sin(x),a:-0.2,b:6.6,E:[Math.PI/2,1.5*Math.PI],W:[Math.PI,2*Math.PI],yf:[-1.5,1.5],yd:[-1.5,1.5],ydd:[-1.5,1.5]};

/* ---------- AN 3.1 Steigungsmesser ---------- */
function trace(fig,ctl){let F=CUB,x=0.2,an=0,pts=[];const top=()=>panel({x0:F.a,x1:F.b,y0:F.yf[0],y1:F.yf[1],X:46,Y:12,W:580,H:150}),bot=()=>panel({x0:F.a,x1:F.b,y0:F.yd[0],y1:F.yd[1],X:46,Y:184,W:580,H:126});
  const draw=()=>{const A=top(),B=bot(),y=F.f(x),m=F.d(x);let s='<svg viewBox="0 0 640 320" role="img" aria-label="Graph von f mit Tangente und Graph der Ableitungsfunktion"><defs>'+A.clip('trA')+B.clip('trB')+'</defs>';
    s+=A.axes(F===CUB?[0,1,2,3,4]:[1,2,3,4,5,6],[],'f')+B.axes(F===CUB?[0,1,2,3,4]:[1,2,3,4,5,6],[],'f′');
    s+='<g clip-path="url(#trA)"><path d="'+A.path(F.f,F.a,F.b)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><line x1="'+A.sx(x-0.9)+'" y1="'+A.sy(y-0.9*m)+'" x2="'+A.sx(x+0.9)+'" y2="'+A.sy(y+0.9*m)+'" stroke="'+AM+'" stroke-width="2.6"/></g>';
    s+='<g clip-path="url(#trB)"><path d="'+B.path(F.d,F.a,F.b)+'" fill="none" stroke="'+AM+'" stroke-width="1.4" stroke-dasharray="3 5" opacity=".45"/>';
    if(pts.length>1)s+='<path d="M'+pts.map(p=>B.sx(p[0]).toFixed(1)+' '+B.sy(p[1]).toFixed(1)).join(' L')+'" fill="none" stroke="'+AM+'" stroke-width="3"/>';s+='</g>';
    s+='<line x1="'+A.sx(x)+'" y1="'+A.sy(y)+'" x2="'+B.sx(x)+'" y2="'+B.sy(m)+'" stroke="'+MA+'" stroke-width="1.2" stroke-dasharray="4 4"/>';
    s+='<circle cx="'+A.sx(x)+'" cy="'+A.sy(y)+'" r="8" fill="#fff" stroke="'+CY+'" stroke-width="3" style="cursor:grab"/><circle cx="'+B.sx(x)+'" cy="'+B.sy(m)+'" r="6" fill="'+AM+'"/>';
    GKUTIL.bild(fig,s+'</svg>');GKUTIL.st(fig,{x,m:F.d(x),sin:F===SIN,lo:pts.length?pts[0][0]:x,hi:pts.length?pts[pts.length-1][0]:x,a:F.a,b:F.b});ctl.querySelector('.ro').innerHTML='<span>x = '+nf(x)+'</span><span style="color:'+AM+'">Tangentensteigung '+nf(m)+'</span><span style="color:'+AM+'">Punkt von f′: ('+nf(x)+' | '+nf(m)+')</span>'+(Math.abs(m)<0.08?'<span style="color:'+MA+'">waagrecht: Nullstelle von f′</span>':'');
    const svg=fig.querySelector('svg');svg.style.touchAction='pan-y';svg.onpointerdown=e0=>{cancelAnimationFrame(an);svg.setPointerCapture(e0.pointerId);const mv=e=>{const [px]=svgPt(svg,e);x=Math.max(F.a,Math.min(F.b,A.ix(px)));add();draw()};mv(e0);svg.onpointermove=mv;svg.onpointerup=()=>{svg.onpointermove=null}}};
  const add=()=>{pts.push([x,F.d(x)]);pts.sort((p,q)=>p[0]-q[0])};
  ctl.innerHTML='<div class="ctl">'+seg([['c','f(x) = ¼x³ − 1,5x² + 2x + 1'],['s','f(x) = sin(x)']],'c','data-f')+'<button class="btn pri" type="button" data-go>Abfahren</button></div><div class="ro"></div>';
  ctl.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{F=b.dataset.f==='s'?SIN:CUB;ctl.querySelectorAll('[data-f]').forEach(z=>z.setAttribute('aria-pressed',z===b));pts=[];x=F.a+0.3;draw()});
  ctl.querySelector('[data-go]').onclick=()=>{cancelAnimationFrame(an);pts=[];const st=performance.now();const step=ts=>{const k=RM?1:Math.min(1,(ts-st)/4200);x=F.a+(F.b-F.a)*k;if(RM){pts=[];for(let i=0;i<=120;i++){const z=F.a+(F.b-F.a)*i/120;pts.push([z,F.d(z)])}}else add();draw();if(k<1)an=requestAnimationFrame(step)};an=requestAnimationFrame(step)};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);done()},{btn:'[data-go]'})}
/* ---------- AN 3.1 F + C ---------- */
function plusc(fig,ctl){let C=0,x0=1.5;const Fb=x=>x**3/3-x,f=x=>x*x-1,P=panel({x0:-2.6,x1:2.6,y0:-3.5,y1:4,X:46,Y:14,W:580,H:280});
  const draw=()=>{let s='<svg viewBox="0 0 640 320" role="img" aria-label="Stammfunktionen F plus C mit parallelen Tangenten"><defs>'+P.clip('pcC')+'</defs>'+P.axes([-2,-1,1,2],[-3,-2,-1,1,2,3]);
    s+='<g clip-path="url(#pcC)">';[-2,-1,1,2].forEach(c=>{s+='<path d="'+P.path(x=>Fb(x)+c,-2.6,2.6)+'" fill="none" stroke="'+TX3+'" stroke-width="1.4" opacity=".55"/>'});
    const m=f(x0),tl=c=>{const y=Fb(x0)+c;return '<line x1="'+P.sx(x0-0.7)+'" y1="'+P.sy(y-0.7*m)+'" x2="'+P.sx(x0+0.7)+'" y2="'+P.sy(y+0.7*m)+'" stroke="'+AM+'" stroke-width="2"/>'};
    [-2,-1,1,2].forEach(c=>{s+=tl(c)});s+='<path d="'+P.path(x=>Fb(x)+C,-2.6,2.6)+'" fill="none" stroke="'+CY+'" stroke-width="3.4"/>'+tl(C).replace('stroke-width="2"','stroke-width="3"')+'<circle cx="'+P.sx(x0)+'" cy="'+P.sy(Fb(x0)+C)+'" r="6" fill="'+AM+'"/></g>';
    s+='<rect x="352" y="20" width="260" height="46" rx="8" fill="#05080F" opacity=".85"/>';s+=T(600,36,'F(x) = x³/3 − x '+(C<0?'− '+nf(-C,1):'+ '+nf(C,1)),{a:'end',c:CY,w:700})+T(600,56,'f(x) = F′(x) = x² − 1',{a:'end',c:TX});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{C,x0});ctl.querySelector('.ro').innerHTML='<span style="color:'+CY+'">C = '+nf(C,1)+'</span><span style="color:'+AM+'">alle Tangenten bei x = '+nf(x0,1)+': Steigung '+nf(m,2)+'</span><span>F(0) = '+nf(C,1)+'</span>'};
  ctl.innerHTML='<div class="ctl"><label style="flex:1 1 220px"><span class="b6" style="font-size:12px;color:var(--tx3)">Konstante C</span><input type="range" min="-2" max="2" step="0.1" value="0" data-r="c" aria-label="Konstante C"></label><label style="flex:1 1 220px"><span class="b6" style="font-size:12px;color:var(--tx3)">Stelle der Tangenten</span><input type="range" min="-2" max="2" step="0.1" value="1.5" data-r="x" aria-label="Stelle"></label></div><div class="ro"></div>';
  ctl.querySelectorAll('input').forEach(r=>r.oninput=()=>{if(r.dataset.r==='c')C=+r.value;else x0=+r.value;draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-r="c"]',0,2,1200,0.1,()=>sweep('[data-r="c"]',2,-2,2000,0.1,()=>sweep('[data-r="c"]',-2,0,1200,0.1,done)));})}
/* ---------- AN 3.2 NEW über drei Ebenen ---------- */
function newW(fig,ctl){let names=['f','f′','f″'],sel=null,an=0,k=1,seen=new Set();const F=CUB,Xs=[F.E[0],F.W[0],F.E[1]],
  rows=[{f:F.f,y:F.yf,Y:10},{f:F.d,y:F.yd,Y:112},{f:F.dd,y:F.ydd,Y:214}];
  /* Eigenschaft je Ebene an den drei Stellen */
  const tag=[['E','W','E'],['N','E','N'],['','N','']],col={N:CY,E:AM,W:MA};
  const draw=()=>{let s='<svg viewBox="0 0 640 320" role="img" aria-label="Ein Graph und seine zwei Ableitungen untereinander">';const Ps=rows.map(r=>panel({x0:F.a,x1:F.b,y0:r.y[0],y1:r.y[1],X:70,Y:r.Y,W:556,H:94}));
    s+='<defs>'+Ps.map((P,i)=>P.clip('nw'+i)).join('')+'</defs>';
    Ps.forEach((P,i)=>{s+=P.axes([0,1,2,3,4],[])+T(20,rows[i].Y+52,names[i],{c:INK,s:18,w:700})+'<g clip-path="url(#nw'+i+')"><path d="'+P.path(rows[i].f,F.a,F.b)+'" fill="none" stroke="'+CY+'" stroke-width="2.6"/></g>'});
    Xs.forEach((x,j)=>{const on=sel===null||sel===j;s+='<line x1="'+Ps[0].sx(x)+'" y1="8" x2="'+Ps[0].sx(x)+'" y2="312" stroke="'+(on?TX:LN)+'" stroke-dasharray="4 4"/>';
      Ps.forEach((P,i)=>{const t=tag[i][j];if(!t)return;const y=rows[i].f(x),c=sel===j?AM:INK,a=on?Math.min(1,Math.max(0,k*3-i)):0.25;s+='<g opacity="'+a+'"><circle cx="'+P.sx(x)+'" cy="'+P.sy(y)+'" r="7" fill="'+c+'"/>'+(seen.has(j)?T(P.sx(x)+10,P.sy(y)-8,t,{c,s:15,w:700}):'')+'</g>'})});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{sel,n:names[0]});const nm={E:'Extremstelle',W:'Wendestelle',N:'Nullstelle'};
    ctl.querySelector('.ro').innerHTML=sel===null?'<span>Tippen Sie auf eine senkrechte Linie.</span>':'<span>x ≈ '+nf(Xs[sel])+'</span>'+tag.map((r,i)=>r[sel]?'<span style="color:'+col[r[sel]]+'">'+names[i]+': '+nm[r[sel]]+'</span>':'').join('');
    const svg=fig.querySelector('svg');svg.style.cursor='pointer';svg.onclick=e=>{const [px]=svgPt(svg,e);let b=null,bd=30;Xs.forEach((x,j)=>{const d=Math.abs(Ps[0].sx(x)-px);if(d<bd){bd=d;b=j}});sel=b;if(b!==null)seen.add(b);play()}};
  const play=()=>{cancelAnimationFrame(an);k=0;const st=performance.now();const step=ts=>{k=RM?1:Math.min(1,(ts-st)/1200);draw();if(k<1)an=requestAnimationFrame(step)};an=requestAnimationFrame(step)};
  ctl.innerHTML='<div class="ctl">'+seg([['d','f, f′, f″'],['s','F, f, f′']],'d','data-n')+'<button class="btn pri" type="button" data-go>Kette abspielen</button></div><div class="ro"></div>';
  ctl.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{names=b.dataset.n==='s'?['F','f','f′']:['f','f′','f″'];ctl.querySelectorAll('[data-n]').forEach(z=>z.setAttribute('aria-pressed',z===b));sel=null;seen.clear();draw()});
  ctl.querySelector('[data-go]').onclick=()=>{let j=0;sel=0;seen.add(0);play();const nx=()=>{j++;if(j<3){sel=j;seen.add(j);play();setTimeout(nx,1500)}else{setTimeout(()=>{sel=null;draw()},1500)}};setTimeout(nx,1500)};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);done()},{btn:'[data-go]'})}
/* ---------- AN 3.3 Vorzeichen von f′ und f″ ---------- */
const VZ={c:{f:x=>x**3-6*x*x+9*x,d:x=>3*x*x-12*x+9,dd:x=>6*x-12,a:-0.4,b:4.4,y:[-2,6],lab:'x³ − 6x² + 9x'},
          s:{f:x=>x**4/4-x**3,d:x=>x**3-3*x*x,dd:x=>3*x*x-6*x,a:-1.2,b:3.6,y:[-7.5,2.5],lab:'¼x⁴ − x³'}};
function vz(fig,ctl){let K='c',x=0.5;const draw=()=>{const F=VZ[K],P=panel({x0:F.a,x1:F.b,y0:F.y[0],y1:F.y[1],X:60,Y:12,W:440,H:216});
    let s='<svg viewBox="0 0 640 320" role="img" aria-label="Graph mit Vorzeichenleisten für f strich und f zwei Strich"><defs>'+P.clip('vzc')+'</defs>'+P.axes(K==='c'?[0,1,2,3,4]:[-1,0,1,2,3],[])+'<g clip-path="url(#vzc)"><path d="'+P.path(F.f,F.a,F.b)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';
    const y=F.f(x),m=F.d(x);s+='<line x1="'+P.sx(x-0.6)+'" y1="'+P.sy(y-0.6*m)+'" x2="'+P.sx(x+0.6)+'" y2="'+P.sy(y+0.6*m)+'" stroke="'+GR+'" stroke-width="2.4"/></g><circle cx="'+P.sx(x)+'" cy="'+P.sy(y)+'" r="8" fill="#fff" stroke="'+CY+'" stroke-width="3"/>';
    const bar=(g,Y,lab)=>{let t=T(54,Y+13,lab,{a:'end',c:TX,s:13,w:700});const n=110;for(let i=0;i<n;i++){const xa=F.a+(F.b-F.a)*i/n,xb=F.a+(F.b-F.a)*(i+1)/n,v=g((xa+xb)/2);t+='<rect x="'+P.sx(xa)+'" y="'+Y+'" width="'+(P.sx(xb)-P.sx(xa)+0.6)+'" height="18" fill="'+(Math.abs(v)<1e-9?TX3:v>0?GR:CO)+'" opacity=".75"/>'}return t};
    s+=bar(F.d,244,'f′')+bar(F.dd,272,'f″')+'<line x1="'+P.sx(x)+'" y1="12" x2="'+P.sx(x)+'" y2="294" stroke="'+INK+'" stroke-width="1.4"/>'+T(P.sx(F.b)+6,257,'+ grün',{c:GR,s:11})+T(P.sx(F.b)+6,285,'− rot',{c:CO,s:11});
    const d=F.d(x),dd=F.dd(x),mono=Math.abs(d)<0.06?'waagrechte Tangente':d>0?'f steigt':'f fällt',kr=Math.abs(dd)<0.06?'Krümmung kippt hier':dd>0?'linksgekrümmt':'rechtsgekrümmt';
    s+=T(520,40,'x = '+nf(x),{c:INK,s:14})+T(520,70,'f′(x) = '+nf(d),{c:d>=0?GR:CO})+T(520,92,mono,{c:TX,s:12})+T(520,124,'f″(x) = '+nf(dd),{c:dd>=0?GR:CO})+T(520,146,kr,{c:TX,s:12});
    if(K==='s'&&Math.abs(x)<0.08)s+=T(520,180,'Sattelpunkt:',{c:MA,w:700})+T(520,198,'f′ = 0, aber',{c:MA,s:12})+T(520,214,'kein Vorzeichen-',{c:MA,s:12})+T(520,230,'wechsel',{c:MA,s:12});
    GKUTIL.bild(fig,s+'</svg>');GKUTIL.st(fig,{K,x,d:VZ[K].d(x),dd:VZ[K].dd(x)});const svg=fig.querySelector('svg');svg.style.touchAction='pan-y';svg.onpointerdown=e0=>{svg.setPointerCapture(e0.pointerId);const mv=e=>{const [px]=svgPt(svg,e);x=Math.round(Math.max(F.a,Math.min(F.b,P.ix(px)))*20)/20;draw()};mv(e0);svg.onpointermove=mv;svg.onpointerup=()=>{svg.onpointermove=null}}};
  ctl.innerHTML='<div class="ctl">'+seg([['c','f(x) = x³ − 6x² + 9x'],['s','f(x) = ¼x⁴ − x³ (Sattelpunkt)']],'c','data-k')+'</div><div class="ro"><span>Ziehen Sie im Bild die Stelle x.</span></div>';
  ctl.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{K=b.dataset.k;x=K==='s'?-0.6:0.5;ctl.querySelectorAll('[data-k]').forEach(z=>z.setAttribute('aria-pressed',z===b));draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const F0=VZ[K];Q.tween(4500,k=>{x=F0.a+0.02+(F0.b-F0.a-0.04)*k;draw()},()=>{x=0.5;draw();done()});})}
/* ---------- Checks ---------- */
function renn(str){if(!String(str||'').trim())return [0,'Noch keine Gleichung eingetragen.'];const f=ev(str,['t']);if(!f)return [0,'Den Term kann ich nicht lesen. Hoch schreiben Sie mit ^, zum Beispiel 4t^2 − 9.'];
  const v=[0,1,2].map(t=>f({t}));if(v.some(isNaN))return [0,'Den Term kann ich nicht lesen.'];
  if(Math.abs(v[0])<1e-9&&Math.abs(v[1]-36)<1e-9&&Math.abs(v[2]-78)<1e-9)return [1,'Richtig: s(t) = t³ + 35t.'];if(Math.abs(v[1]-1)<1e-9&&Math.abs(v[2]-8)<1e-9)return [0,'Die Anfangsgeschwindigkeit 35 m/s fehlt: Sie ist die Konstante bei v(t).'];
  if(Math.abs(v[0]-35)<1e-9&&Math.abs(v[1]-38)<1e-9)return [0,'Das ist v(t). Für den Weg noch einmal integrieren.'];return [0,'Noch nicht. Zweimal integrieren: a → v → s, jeweils mit Bedingung.']}
window.GKW=window.GKW||{};const AUF={
 trace:[
  {q:'Ziehen Sie den Punkt an eine Stelle, an der die Tangente **waagrecht** ist.',ok:s=>!s.sin&&Math.abs(s.m)<0.08,yes:'Dort hat f′ eine Nullstelle und f eine Extremstelle.'},
  {q:'Wo **fällt** f am steilsten? Ziehen Sie den Punkt dorthin.',ok:s=>!s.sin&&Math.abs(s.x-2)<0.12,tip:'Schauen Sie unten: Wo hat f′ seinen tiefsten Punkt?',yes:'Bei $x=2$: Tiefpunkt von f′, Wendestelle von f.'},
  {q:'Fahren Sie den **ganzen** Graphen ab, bis f′ fertig gezeichnet ist.',ok:s=>s.hi-s.lo>0.9*(s.b-s.a),tip:'Ziehen Sie den Punkt von ganz links nach ganz rechts.',yes:'Jede Tangentensteigung ist ein Punkt von f′.'}],
 plusc:[
  {q:'Verschieben Sie F so, dass $F(0)=1$ gilt.',ok:s=>Math.abs(s.C-1)<1e-9,yes:'$C=1$. Eine Bedingung legt die Konstante fest.'},
  {q:'Stellen Sie die Tangenten an eine Stelle, an der **alle waagrecht** sind.',ok:s=>Math.abs(Math.abs(s.x0)-1)<1e-9,tip:'Waagrecht heißt $f(x)=x^2-1=0$.',yes:'Bei $x=\\pm1$. Das gilt für jedes C, weil alle F dieselbe Ableitung haben.'}],
 new:[
  {q:'Tippen Sie die Stelle an, an der **f eine Wendestelle** hat.',ok:s=>s.n==='f'&&s.sel===1,no:s=>s.n==='f'&&(s.sel===0||s.sel===2)?'Dort hat f eine Extremstelle.':'',yes:'Wendestelle von f, Extremstelle von f′, Nullstelle von f″.'},
  {q:'Schalten Sie auf „F, f, f′“ und tippen Sie eine Stelle an, an der **f eine Nullstelle** hat.',ok:s=>s.n==='F'&&(s.sel===0||s.sel===2),no:s=>s.n==='f'?'Zuerst oben „F, f, f′“ wählen.':'',yes:'Nullstelle von f heißt Extremstelle von F.'}],
 vz:[
  {q:'Ziehen Sie $x$ in einen Bereich, in dem f **fällt** und **rechtsgekrümmt** ist.',ok:s=>s.K==='c'&&s.d<-0.05&&s.dd<-0.05,tip:'Beide Leisten müssen dort rot sein.',yes:'f′ und f″ negativ: fallend und rechtsgekrümmt.'},
  {q:'Wählen Sie den Graphen mit Sattelpunkt und finden Sie die Stelle mit $f\'=0$ **ohne Vorzeichenwechsel**.',ok:s=>s.K==='s'&&Math.abs(s.x)<0.08,no:s=>s.K==='s'&&Math.abs(s.x-3)<0.08?'Bei $x=3$ wechselt f′ das Vorzeichen: Das ist ein Tiefpunkt.':'',yes:'Bei $x=0$: waagrechte Tangente, aber f fällt davor und danach.'}]
};
GKW.an3={trace,plusc,new:newW,vz,rub:{},auf:AUF,chk:{renn}};
})();
