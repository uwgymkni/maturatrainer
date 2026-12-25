/* FA 1 · interaktive Abbildungen (Glascockpit-Stil). Farbregel: Cyan = Graph, Amber = Fokus, Rest neutral. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',GRID='#16223A',AX='#3A4866',CO='#FF8A7A',GN='#7BE0A4';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
const nf=(v,d)=>fmt(Math.round(v*Math.pow(10,d==null?2:d))/Math.pow(10,d==null?2:d)),ns=(v,d)=>(v<0?'−'+nf(-v,d):String(nf(v,d)));
function axes(sx,sy,x0,x1,y0,y1,lab){let s='';for(let x=Math.ceil(x0);x<=x1;x++)s+='<line x1="'+sx(x)+'" y1="'+sy(y0)+'" x2="'+sx(x)+'" y2="'+sy(y1)+'" stroke="'+(x?GRID:AX)+'" stroke-width="'+(x?1:1.6)+'"/>'+(x&&lab?T(sx(x),sy(0)+15,ns(x,0),{a:'middle',c:TX3,s:10}):'');
  for(let y=Math.ceil(y0);y<=y1;y++)s+='<line x1="'+sx(x0)+'" y1="'+sy(y)+'" x2="'+sx(x1)+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'" stroke-width="'+(y?1:1.6)+'"/>';return s}
const pth=(f,a,b,sx,sy,n)=>{let d='';for(let i=0;i<=(n||200);i++){const x=a+(b-a)*i/(n||200);d+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(f(x)).toFixed(1)}return d};
function drag(fig,mv){fig.style.userSelect='none';fig.onpointerdown=e=>{const h=e.target.closest&&e.target.closest('[data-h]');if(!h)return;e.preventDefault();const name=h.dataset.h;
  const m=ev=>{const sv=fig.querySelector('svg'),pt=sv.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(sv.getScreenCTM().inverse());mv(name,p.x,p.y)};
  const up=()=>{window.removeEventListener('pointermove',m);window.removeEventListener('pointerup',up)};window.addEventListener('pointermove',m);window.addEventListener('pointerup',up)}}

/* ---------------------------------------------------------------- Senkrechte-Linie-Test */
function eindeutig(fig,ctl){let g='f',xv=1;const X0=-4,X1=4,Y0=-3,Y1=3,l=24,t=12,U=48,sx=x=>l+(x-X0)*U,sy=y=>t+(Y1-y)*U;
  const G={f:['Graph einer Polynomfunktion',[x=>0.08*x*x*x-0.6*x]],k:['Kreis',[x=>Math.sqrt(Math.max(0,4-x*x)),x=>-Math.sqrt(Math.max(0,4-x*x))],2],s:['liegende Parabel',[x=>Math.sqrt(Math.max(0,x+3)),x=>-Math.sqrt(Math.max(0,x+3))],null]};
  const draw=()=>{const [nm,fs,r]=G[g];let s='<svg viewBox="0 0 434 312" role="img" aria-label="'+nm+' und senkrechte Linie">'+axes(sx,sy,X0,X1,Y0,Y1,true);
    if(g==='k')s+='<circle cx="'+sx(0)+'" cy="'+sy(0)+'" r="'+2*U+'" fill="none" stroke="'+CY+'" stroke-width="2.8"/>';
    else if(g==='s')fs.forEach(f=>s+='<path d="'+pth(f,-3,4,sx,sy)+'" fill="none" stroke="'+CY+'" stroke-width="2.8"/>');
    else s+='<path d="'+pth(fs[0],X0,X1,sx,sy)+'" fill="none" stroke="'+CY+'" stroke-width="2.8"/>';
    let hits=[];if(g==='f')hits=[fs[0](xv)];else if(g==='k'){if(Math.abs(xv)<2)hits=[fs[0](xv),fs[1](xv)];else if(Math.abs(xv)===2)hits=[0]}else{if(xv>-3)hits=[fs[0](xv),fs[1](xv)];else if(xv===-3)hits=[0]}
    s+='<line x1="'+sx(xv)+'" y1="'+sy(Y1)+'" x2="'+sx(xv)+'" y2="'+sy(Y0)+'" stroke="'+AM+'" stroke-width="2.4"/><rect data-h="v" x="'+(sx(xv)-14)+'" y="'+sy(Y1)+'" width="28" height="'+(Y1-Y0)*U+'" fill="transparent" style="cursor:ew-resize;touch-action:none"/>';
    hits.forEach(y=>s+='<circle cx="'+sx(xv)+'" cy="'+sy(y)+'" r="6.5" fill="'+(hits.length>1?CO:AM)+'"/>');fig.innerHTML=s+'</svg>';
    ctl.querySelector('.bhelp').innerHTML='x = '+ns(xv,1)+': '+(hits.length===0?'kein Wert.':hits.length===1?'genau ein Wert.':'<b>zwei Werte</b> ('+hits.map(y=>ns(y,2)).join(' und ')+'). Daher ist das keine Funktion x ↦ y.')+(g==='f'?' Bei einem Funktionsgraphen ist das für jedes x so.':'');GKUTIL.st(fig,{g,xv,hits:hits.length})};
  drag(fig,(n,x)=>{xv=Math.max(X0,Math.min(X1,Math.round(((x-l)/U+X0)*4)/4));draw()});
  ctl.innerHTML='<div class="ctl">'+seg(Object.entries(G).map(([k,v])=>[k,v[0]]),g,'data-g')+'</div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{g=b.dataset.g;press(ctl,'data-g',b);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const gs=[...ctl.querySelectorAll('[data-g]')];let i=0;const go=()=>{if(i>=gs.length){gs[0].click();xv=1;draw();done();return}gs[i++].click();Q.tween(1800,k=>{xv=Math.round((X0+0.2+(X1-X0-0.4)*k)*4)/4;draw()},()=>Q.wait(300,go))};go();})}

/* ---------------------------------------------------------------- Eigenschaften am Graphen */
function eigensch(fig,ctl){let e='frei',tv=6;const w=Math.PI/11,f=t=>1-6*Math.cos(w*(t-4)),f1=t=>6*w*Math.sin(w*(t-4)),l=46,r=606,t0=18,b=286,Y0=-6,Y1=8,sx=x=>l+x/24*(r-l),sy=y=>b-(y-Y0)/(Y1-Y0)*(b-t0);
  const z1=4+Math.acos(1/6)/w,z2=30-z1+0,E={frei:'Graph',mono:'Monotonie',ext:'Extremstellen',wend:'Wendestellen',null:'Nullstellen'},uhr=t=>{const h=Math.floor(t+1e-6),m=Math.round((t-h)*60/15)*15;return (m===60?h+1:h)+':'+String(m===60?0:m).padStart(2,'0')};
  const draw=()=>{let s='<svg viewBox="0 0 640 330" role="img" aria-label="Temperatur an einem Wintertag">',help='';
    for(let x=0;x<=24;x+=3)s+='<line x1="'+sx(x)+'" y1="'+t0+'" x2="'+sx(x)+'" y2="'+b+'" stroke="'+(x?GRID:AX)+'" stroke-width="'+(x?1:1.6)+'"/>'+T(sx(x),b+20,x,{a:'middle',c:TX3,s:13});
    for(let y=Y0;y<=Y1;y+=2)s+='<line x1="'+l+'" y1="'+sy(y)+'" x2="'+r+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'" stroke-width="'+(y?1:1.6)+'"/>'+T(l-8,sy(y)+5,ns(y,0),{a:'end',c:TX3,s:13});
    s+=T(l+8,t0+4,'T in °C',{c:TX3,s:13,f:'Inter'})+T(r,b+38,'t in Stunden',{a:'end',c:TX3,s:13,f:'Inter'});
    if(e==='mono'){[[0,4,0],[4,15,1],[15,24,0]].forEach(z=>s+='<path d="'+pth(f,z[0],z[1],sx,sy,80)+'" fill="none" stroke="'+(z[2]?CY:AM)+'" stroke-width="4.5"/>');s+=T(sx(9.2)-14,sy(f(9.2))-10,'steigt',{a:'end',c:CY,s:15,w:700,f:'Inter'})+T(sx(20.2)+14,sy(f(20.2))-10,'fällt',{c:AM,s:15,w:700,f:'Inter'});
      help='Von 4 bis 15 Uhr streng monoton steigend, davor und danach streng monoton fallend.'}
    else s+='<path d="'+pth(f,0,24,sx,sy)+'" fill="none" stroke="'+CY+'" stroke-width="3.2"/>';
    const mk=(t,n,dy,a)=>s+='<circle cx="'+sx(t)+'" cy="'+sy(f(t))+'" r="7" fill="'+AM+'"/>'+T(sx(t)+(a==='start'?12:a==='end'?-12:0),sy(f(t))+dy,n,{a:a||'middle',c:AM,s:14,w:700,f:'Inter'});
    if(e==='ext'){mk(4,'Tiefpunkt (4 | −5)',24);mk(15,'Hochpunkt (15 | 7)',-13);help='Um 15 Uhr wechselt der Graph von steigend zu fallend: am wärmsten. Um 4 Uhr ist es am kältesten.'}
    if(e==='wend'){[9.5,20.5].forEach(t=>{const k=f1(t);s+='<line x1="'+sx(t-2.4)+'" y1="'+sy(f(t)-2.4*k)+'" x2="'+sx(t+2.4)+'" y2="'+sy(f(t)+2.4*k)+'" stroke="'+NE+'" stroke-width="2" stroke-dasharray="6 5"/>'});mk(9.5,'steigt am stärksten',5,'end');mk(20.5,'fällt am stärksten',5,'end');help='An den Wendestellen wechselt die Krümmung. Dort ist die Steigung am größten oder am kleinsten.'}
    if(e==='null'){mk(z1,'0 °C um '+uhr(z1),24,'start');mk(z2,'0 °C um '+uhr(z2),24,'end');help='Nullstellen sind die Schnittpunkte mit der waagrechten Achse: Hier hat es genau 0 °C.'}
    if(e==='frei'){const k=f1(tv);s+='<line x1="'+sx(tv)+'" y1="'+sy(f(tv))+'" x2="'+sx(tv)+'" y2="'+b+'" stroke="'+AM+'" stroke-dasharray="4 5"/><line x1="'+sx(Math.max(0,tv-1.7))+'" y1="'+sy(f(tv)-Math.min(1.7,tv)*k)+'" x2="'+sx(Math.min(24,tv+1.7))+'" y2="'+sy(f(tv)+Math.min(1.7,24-tv)*k)+'" stroke="'+AM+'" stroke-width="2.6"/><circle data-h="p" cx="'+sx(tv)+'" cy="'+sy(f(tv))+'" r="20" fill="'+AM+'" fill-opacity=".16" style="cursor:grab;touch-action:none"/><circle cx="'+sx(tv)+'" cy="'+sy(f(tv))+'" r="8" fill="'+AM+'" pointer-events="none"/>';
      help='Um '+uhr(tv)+' Uhr hat es '+ns(f(tv),1)+' °C. Die Temperatur '+(Math.abs(k)<.12?'ändert sich gerade nicht.':(k>0?'steigt':'fällt')+' gerade um '+nf(Math.abs(k),1)+' °C pro Stunde.')}
    fig.innerHTML=s+'</svg>';ctl.querySelector('.bhelp').innerHTML=help;const rg=ctl.querySelector('label');if(rg)rg.style.display=e==='frei'?'':'none';GKUTIL.st(fig,{e,t:tv})};
  const set=v=>{tv=Math.max(0,Math.min(24,Math.round(v*4)/4));const i=ctl.querySelector('[data-t]');if(i)i.value=tv;draw()};
  drag(fig,(n,x)=>set((x-l)/(r-l)*24));
  ctl.innerHTML='<div class="ctl">'+seg(Object.entries(E),e,'data-e')+'</div><div class="ctl"><label class="b6" style="display:inline-flex;gap:8px;align-items:center">Uhrzeit <input type="range" min="0" max="24" step="0.25" value="6" data-t></label></div><div class="bhelp on"></div>';
  ctl.querySelector('[data-t]').oninput=ev=>set(+ev.target.value);
  const wahl=k=>{e=k;press(ctl,'data-e',ctl.querySelector('[data-e="'+k+'"]'));draw()};ctl.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>wahl(b.dataset.e));draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{wahl('frei');Q.tween(4200,k=>set(24*k),()=>{const L=['mono','ext','wend','null','frei'];let i=0;const nx=()=>{if(i>=L.length){done();return}wahl(L[i++]);Q.wait(1700,nx)};nx()})})}

/* ---------------------------------------------------------------- Formel: Welche Größe läuft? (FA 1.2) */
function formtyp(fig,ctl){const HI='#FFB547',P=Math.PI;
  const F=[{n:'Kegel',f:v=>'V=\\tfrac{1}{3}\\cdot '+(v==='r'?H('r^2'):'r^2')+'\\cdot\\pi\\cdot '+(v==='h'?H('h'):'h'),y:'V in cm³',
     v:{h:['h','Höhe h',12,x=>P*9*x/3,340,'linear, sogar direkt proportional','$h$ ist ein Faktor. Doppeltes $h$, doppeltes $V$.',2,'r = 3 cm fest'],r:['r','Radius r',6,x=>P*x*x*9/3,340,'quadratisch','$r$ steht im Quadrat. Doppeltes $r$, viermal so großes $V$.',2,'h = 9 cm fest']}},
    {n:'Fahrzeit',f:v=>'t=\\frac{'+(v==='s'?H('s'):'s')+'}{'+(v==='v'?H('v'):'v')+'}',y:'t in h',
     v:{s:['s','Strecke s',200,x=>x/50,4.4,'linear, sogar direkt proportional','$s$ steht im Zähler. Doppelte Strecke, doppelte Zeit.',2,'v = 50 km/h fest'],v:['v','Geschwindigkeit v',120,x=>120/x,8,'indirekt proportional','$v$ steht im Nenner. Doppelt so schnell, halbe Zeit.',2,'s = 120 km fest']}},
    {n:'Kapital',f:v=>'K='+(v==='K0'?H('K_0'):'K_0')+'\\cdot 1{,}1^{'+(v==='n'?H('n'):'n')+'}',y:'K in €',
     v:{K0:['K0','Startkapital K₀',1000,x=>x*Math.pow(1.1,5),1700,'linear, sogar direkt proportional','$K_0$ ist ein Faktor. Doppelter Anfang, doppeltes Ende.',2,'n = 5 Jahre fest'],n:['n','Jahre n',20,x=>200*Math.pow(1.1,x),1400,'exponentiell','$n$ steht in der Hochzahl. Jedes Jahr wird mit 1,1 multipliziert.',0,'K₀ = 200 € fest']}}];
  function H(s){return '\\textcolor{'+HI+'}{\\mathbf{'+s+'}}'}
  let k=2,v='K0',q=.4;
  const draw=()=>{const G=F[k],V=G.v[v],X=V[2],g=V[3],Y=V[4],l=64,r=606,t0=22,b=270,sx=x=>l+x/X*(r-l),sy=y=>b-y/Y*(b-t0);let s='<svg viewBox="0 0 640 318" role="img" aria-label="'+G.n+' als Funktion von '+V[1]+'"><defs><clipPath id="ftc"><rect x="'+l+'" y="'+t0+'" width="'+(r-l)+'" height="'+(b-t0)+'"/></clipPath></defs>';
    for(let i=0;i<=4;i++)s+='<line x1="'+sx(X*i/4)+'" y1="'+t0+'" x2="'+sx(X*i/4)+'" y2="'+b+'" stroke="'+(i?GRID:AX)+'"/>'+T(sx(X*i/4),b+20,nf(X*i/4,1),{a:'middle',c:TX3,s:13})+'<line x1="'+l+'" y1="'+(b-(b-t0)*i/4)+'" x2="'+r+'" y2="'+(b-(b-t0)*i/4)+'" stroke="'+(i?GRID:AX)+'"/>';
    s+=T(l+8,t0+4,G.y,{c:TX3,s:14,f:'Inter'})+T(r,b+42,V[1],{a:'end',c:AM,s:15,w:700,f:'Inter'})+T(r,t0+4,V[8],{a:'end',c:TX3,s:14,f:'Inter'});
    s+='<path clip-path="url(#ftc)" d="'+pth(x=>Math.min(Y*3,g(x)),v==='v'?X*.03:0,X,sx,sy)+'" fill="none" stroke="'+CY+'" stroke-width="3.2"/>';
    const x1=X*q*(V[7]?.5+.0:1),x2=V[7]?2*x1:x1+1,pt=(x,c)=>'<line x1="'+sx(x)+'" y1="'+b+'" x2="'+sx(x)+'" y2="'+sy(g(x))+'" stroke="'+c+'" stroke-width="2"/><line x1="'+l+'" y1="'+sy(g(x))+'" x2="'+sx(x)+'" y2="'+sy(g(x))+'" stroke="'+c+'" stroke-dasharray="4 5"/><circle cx="'+sx(x)+'" cy="'+sy(g(x))+'" r="7" fill="'+c+'"/>'+T(l-8,sy(g(x))+5,nf(g(x),g(x)<20?1:0),{a:'end',c:c,s:14,w:700});
    if(x2<=X*1.001)s+=pt(x1,NE)+pt(x2,AM);
    fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex(G.f(v));
    ctl.querySelector('[data-vv]').innerHTML=Object.entries(G.v).map(([a,z])=>'<button type="button" class="btn sec" data-v="'+a+'" aria-pressed="'+(a===v)+'">'+z[1]+'</button>').join('');
    ctl.querySelectorAll('[data-v]').forEach(z=>z.onclick=()=>{v=z.dataset.v;draw()});
    ctl.querySelector('.bhelp').innerHTML='<b>'+V[5]+'</b><br>'+GKUTIL.md(V[6]);GKUTIL.st(fig,{k,v})};
  ctl.innerHTML='<div class="ctl">'+seg(F.map((z,i)=>[i,z.n]),k,'data-k')+'</div><div class="ex" style="font-size:24px!important"></div><div class="ctl"><span class="b6" style="color:var(--tx3);font-size:15px">Es läuft:</span><span data-vv style="display:flex;gap:8px;flex-wrap:wrap"></span></div><div class="bhelp on"></div>';
  const kw=i=>{k=i;v=Object.keys(F[i].v)[0];press(ctl,'data-k',ctl.querySelector('[data-k="'+i+'"]'));draw()};
  ctl.querySelectorAll('[data-k]').forEach(z=>z.onclick=()=>kw(+z.dataset.k));draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{const L=[[0,'h'],[0,'r'],[1,'s'],[1,'v'],[2,'n'],[2,'K0']];let i=0;const nx=()=>{if(i>=L.length){done();return}kw(L[i][0]);v=L[i][1];draw();i++;Q.wait(1900,nx)};nx()})}

/* ---------------------------------------------------------------- Typ-Detektiv: Tabellen testen (FA 1.9) */
function detektiv(fig,ctl){const X=[1,2,3,4],F=[['A',[5,8,11,14],'lin',x=>3*x+2],['B',[3,6,12,24],'exp',x=>1.5*Math.pow(2,x)],['C',[12,6,4,3],'ind',x=>12/x],['D',[2.5,5,7.5,10],'dir',x=>2.5*x],['E',[2,8,18,32],'quad',x=>2*x*x]];
  const TY={lin:'linear',dir:'direkt proportional',ind:'indirekt proportional',quad:'quadratisch',exp:'exponentiell'},TE={d:['Differenzen','−'],q:['Quotienten',':'],yx:['y : x','y : x'],xy:['x · y','x · y'],yx2:['y : x²','y : x²']},ZE={lin:'d',exp:'q',ind:'xy',dir:'yx',quad:'yx2'};
  let k=0,te='',gu='';
  const draw=()=>{const [n,Y,ty,g]=F[k],l=20,cw=88,ok=gu===ty;let s='<svg viewBox="0 0 640 282" role="img" aria-label="Fall '+n+': Wertetabelle und Punkte">';
    s+=T(l,62,'x',{c:TX3,s:18,w:700})+T(l,128,'y',{c:TX3,s:18,w:700});
    X.forEach((x,i)=>{const cx=l+66+i*cw;s+='<rect x="'+(cx-34)+'" y="34" width="68" height="44" rx="8" fill="rgba(255,255,255,.05)"/><rect x="'+(cx-34)+'" y="100" width="68" height="44" rx="8" fill="rgba(92,225,230,.12)"/>'+T(cx,62,x,{a:'middle',c:NE,s:18})+T(cx,129,nf(Y[i]),{a:'middle',c:NE,s:19,w:700})});
    let R=[];if(te==='d'||te==='q'){R=[0,1,2].map(i=>te==='d'?Y[i+1]-Y[i]:Y[i+1]/Y[i])}else if(te)R=X.map((x,i)=>te==='yx'?Y[i]/x:te==='xy'?Y[i]*x:Y[i]/x/x);
    const same=R.length&&R.every(r=>Math.abs(r-R[0])<1e-9),co=same?GN:CO;
    R.forEach((r,i)=>{const cx=R.length===3?l+66+(i+.5)*cw:l+66+i*cw;if(R.length===3)s+='<path d="M'+(cx-40)+' 148 q40 26 80 0" fill="none" stroke="'+co+'" stroke-width="2"/>';s+=T(cx,R.length===3?192:178,nf(r),{a:'middle',c:co,s:18,w:700})});
    if(R.length)s+=T(l+66+1.5*cw,228,same?'überall gleich':'nicht überall gleich',{a:'middle',c:co,s:16,w:700,f:'Inter'});else s+=T(l+66+1.5*cw,190,'Wählen Sie einen Test.',{a:'middle',c:TX3,s:16,f:'Inter'});
    const gx=408,gw=212,gy=30,gh=214,ym=Math.max(...Y)*1.15,sx=x=>gx+x/4.4*gw,sy=y=>gy+gh-y/ym*gh;s+='<line x1="'+gx+'" y1="'+(gy+gh)+'" x2="'+(gx+gw)+'" y2="'+(gy+gh)+'" stroke="'+AX+'" stroke-width="1.6"/><line x1="'+gx+'" y1="'+gy+'" x2="'+gx+'" y2="'+(gy+gh)+'" stroke="'+AX+'" stroke-width="1.6"/>';
    X.forEach((x,i)=>s+=T(sx(x),gy+gh+20,x,{a:'middle',c:TX3,s:13}));
    if(ok){let a=ty==='ind'?.9:0;s+='<path d="'+pth(g,a,4.3,sx,sy,120)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>'}
    X.forEach((x,i)=>s+='<circle cx="'+sx(x)+'" cy="'+sy(Y[i])+'" r="6" fill="'+(ok?CY:NE)+'"/>');
    fig.innerHTML=s+'</svg>';
    ctl.querySelectorAll('[data-g]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.g===gu)});ctl.querySelectorAll('[data-te]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.te===te));
    ctl.querySelector('.bhelp').innerHTML=!gu?'Welcher Test liefert überall dasselbe?':ok?{lin:'Pro Schritt kommt immer 3 dazu: f(x) = 3x + 2. Direkt proportional ist es nicht, denn y : x ist nicht gleich.',exp:'Pro Schritt mal 2: f(x) = 1,5 · 2ˣ.',ind:'x · y ist immer 12: f(x) = 12 : x.',dir:'y : x ist immer 2,5: f(x) = 2,5 · x. Auch die Differenzen sind gleich, der Graph geht durch den Ursprung.',quad:'y : x² ist immer 2: f(x) = 2x².'}[ty]:'Das passt noch nicht. Prüfen Sie einen anderen Test.';
    GKUTIL.st(fig,{k,te,gu,ok})};
  ctl.innerHTML='<div class="ctl">'+seg(F.map((z,i)=>[i,'Fall '+z[0]]),0,'data-k')+'</div><div class="ctl"><span class="b6" style="color:var(--tx3);font-size:15px;width:44px">Test</span>'+Object.entries(TE).map(([a,z])=>'<button type="button" class="btn sec" data-te="'+a+'">'+z[0]+'</button>').join('')+'</div><div class="ctl"><span class="b6" style="color:var(--tx3);font-size:15px;width:44px">Typ</span>'+Object.entries(TY).map(([a,z])=>'<button type="button" class="btn sec" data-g="'+a+'">'+z+'</button>').join('')+'</div><div class="bhelp on"></div>';
  const kw=i=>{k=i;te='';gu='';press(ctl,'data-k',ctl.querySelector('[data-k="'+i+'"]'));draw()};
  ctl.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>kw(+b.dataset.k));ctl.querySelectorAll('[data-te]').forEach(b=>b.onclick=()=>{te=b.dataset.te;draw()});ctl.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{gu=b.dataset.g;draw()});draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{let i=0;const L=['d','q','yx'];kw(0);const nx=()=>{if(i>=L.length){te='d';gu='lin';draw();Q.wait(2200,()=>{kw(0);done()});return}te=L[i++];draw();Q.wait(1500,nx)};Q.wait(700,nx)})}

/* ---------------------------------------------------------------- Schnittpunkt zweier Tarife */
function schnitt(fig,ctl){let g0=10;const X1=500,Y1=50,l=40,t=12,W=380,H=260,sx=x=>l+x/X1*W,sy=y=>t+(Y1-y)/Y1*H;
  const draw=()=>{const ts=g0/0.04,ys=0.09*ts;let s='<svg viewBox="0 0 440 300" role="img" aria-label="Zwei Tarife und ihr Schnittpunkt">';
    for(let x=0;x<=X1;x+=100)s+='<line x1="'+sx(x)+'" y1="'+sy(0)+'" x2="'+sx(x)+'" y2="'+sy(Y1)+'" stroke="'+(x?GRID:AX)+'"/>'+T(sx(x),sy(0)+16,x,{a:'middle',c:TX3,s:11});
    for(let y=0;y<=Y1;y+=10)s+='<line x1="'+sx(0)+'" y1="'+sy(y)+'" x2="'+sx(X1)+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'"/>'+T(sx(0)-6,sy(y)+4,y,{a:'end',c:TX3,s:11});
    s+='<line x1="'+sx(0)+'" y1="'+sy(g0)+'" x2="'+sx(X1)+'" y2="'+sy(g0+0.05*X1)+'" stroke="'+CY+'" stroke-width="2.8"/><line x1="'+sx(0)+'" y1="'+sy(0)+'" x2="'+sx(X1)+'" y2="'+sy(0.09*X1)+'" stroke="'+NE+'" stroke-width="2.4"/>';
    s+=T(sx(X1)-4,sy(g0+0.05*X1)+18,'A',{a:'end',c:CY,s:14,f:'Inter',w:700})+T(sx(X1)-4,sy(45)-8,'B',{a:'end',c:NE,s:14,f:'Inter',w:700});
    if(ts<=X1)s+='<line x1="'+sx(ts)+'" y1="'+sy(ys)+'" x2="'+sx(ts)+'" y2="'+sy(0)+'" stroke="'+AM+'" stroke-dasharray="4 4"/><circle cx="'+sx(ts)+'" cy="'+sy(ys)+'" r="7" fill="'+AM+'"/>'+T(sx(ts)-10,sy(ys)-12,'('+nf(ts,0)+' | '+nf(ys,2)+')',{a:'end',c:AM,s:12,w:700});
    s+=T(sx(X1),sy(0)-8,'t in min',{a:'end',c:TX3,s:11});fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex(nf(g0,1).replace(',','{,}')+'+0{,}05t=0{,}09t\\ \\Rightarrow\\ t='+nf(ts,0),true);
    ctl.querySelector('.bhelp').innerHTML='Bis '+nf(ts,0)+' Minuten ist B günstiger, danach A. Im Schnittpunkt kosten beide '+nf(ys,2)+' €.';GKUTIL.st(fig,{g0})};
  ctl.innerHTML='<div class="ctl"><label class="b6" style="display:inline-flex;gap:8px;align-items:center">Grundgebühr A = <input type="range" min="2" max="18" step="1" value="10" data-g style="width:180px"> <span data-gv>10</span> €</label></div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelector('[data-g]').oninput=e=>{g0=+e.target.value;ctl.querySelector('[data-gv]').textContent=g0;draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-g]',10,2,1400,1,()=>sweep('[data-g]',2,18,2400,1,()=>sweep('[data-g]',18,10,1000,1,done)));})}

/* ---------------------------------------------------------------- gemeinsame Bausteine für die neuen Abbildungen (21.12.) */
const RNG=(k,lab,min,max,st,val,w,u)=>'<label class="b6" style="display:inline-flex;gap:8px;align-items:center;margin-right:14px">'+lab+' = <input type="range" min="'+min+'" max="'+max+'" step="'+st+'" value="'+val+'" data-r="'+k+'" style="width:'+(w||170)+'px"> <span data-rv="'+k+'">'+ns(val)+'</span>'+(u||'')+'</label>';
const DEMO=(fig,ctl,acts,ms)=>GKUTIL.play(fig,ctl,(Q,done)=>{let i=0;const nx=()=>{if(i>=acts.length){done();return}acts[i++]();Q.wait(ms||1300,nx)};nx()});
const SET=(ctl,q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}},CLK=(ctl,q)=>{const e=ctl.querySelector(q);if(e)e.click()};

/* ---------------------------------------------------------------- FA 1.3 Tabelle und Graph */
function tabgraph(fig,ctl){const D=[[0,20],[1,35],[2,55],[3,80],[4,110]];let on=new Set(),verb=false,sc=10;
  const l=46,t=16,W=300,H=240,sx=x=>l+x/4.5*W,sy=y=>t+H-y/(12*sc)*H;
  const draw=()=>{let s='<svg viewBox="0 0 560 300" role="img" aria-label="Tabelle und Graph: Höhe einer Sonnenblume">';
    for(let k=0;k<=12;k++){const y=k*sc;s+='<line x1="'+sx(0)+'" y1="'+sy(y)+'" x2="'+sx(4.5)+'" y2="'+sy(y)+'" stroke="'+(k?GRID:AX)+'"/>'+(k%2===0?T(sx(0)-6,sy(y)+4,y,{a:'end',c:TX3,s:10}):'')}
    for(let x=0;x<=4;x++)s+='<line x1="'+sx(x)+'" y1="'+sy(0)+'" x2="'+sx(x)+'" y2="'+sy(12*sc)+'" stroke="'+(x?GRID:AX)+'"/>'+T(sx(x),sy(0)+16,x,{a:'middle',c:TX3,s:11});
    s+=T(sx(4.5),sy(0)+32,'Woche',{a:'end',c:TX3,s:11})+T(sx(0)+6,t+12,'cm',{c:TX3,s:11});
    const P=D.filter((d,i)=>on.has(i));
    if(verb&&P.length>1)s+='<path d="M'+P.map(d=>sx(d[0])+' '+sy(d[1])).join(' L')+'" fill="none" stroke="'+CY+'" stroke-width="2.6"/>';
    P.forEach(d=>s+='<circle cx="'+sx(d[0])+'" cy="'+sy(d[1])+'" r="6" fill="'+AM+'"/>');
    const tx=396,ty=34;s+=T(tx,ty,'Woche',{c:TX3,s:12})+T(tx+80,ty,'Höhe',{c:TX3,s:12});
    D.forEach((d,i)=>{const y=ty+32+i*36;s+='<rect data-row="'+i+'" x="'+(tx-12)+'" y="'+(y-23)+'" width="156" height="32" rx="6" fill="'+(on.has(i)?'rgba(255,181,71,.16)':'rgba(255,255,255,.03)')+'" stroke="'+(on.has(i)?AM:GRID)+'" style="cursor:pointer"/>'+T(tx+12,y,d[0],{c:NE,s:14})+T(tx+80,y,d[1]+' cm',{c:NE,s:14})});
    s+=T(tx+66,ty+32+5*36-8,'Zeile antippen',{a:'middle',c:TX3,s:11});
    fig.innerHTML=s+'</svg>';
    fig.querySelectorAll('[data-row]').forEach(r=>{r.onclick=()=>{const i=+r.dataset.row;if(on.has(i))on.delete(i);else on.add(i);draw()}});
    ctl.querySelector('[data-v]').setAttribute('aria-pressed',verb);
    ctl.querySelector('.bhelp').innerHTML=(on.size<5?'Jede Zeile der Tabelle ist ein Punkt (Woche | Höhe). Tippen Sie die Zeilen an.':'Alle fünf Punkte sind eingetragen.')+' Ein Kästchen nach oben bedeutet '+sc+' cm, der Punkt bei Woche 4 liegt also '+nf(110/sc,1)+' Kästchen hoch.'+(verb?' Verbunden, weil die Pflanze auch zwischen den Messungen wächst.':'');
    GKUTIL.st(fig,{n:on.size,verb,sc})};
  ctl.innerHTML='<div class="ctl">'+seg([['10','1 Kästchen = 10 cm'],['20','1 Kästchen = 20 cm']],sc,'data-sc')+'</div><div class="ctl"><div class="seg"><button type="button" data-v aria-pressed="false">Punkte verbinden</button></div></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-sc]').forEach(bt=>bt.onclick=()=>{sc=+bt.dataset.sc;press(ctl,'data-sc',bt);draw()});
  ctl.querySelector('[data-v]').onclick=()=>{verb=!verb;draw()};draw();
  DEMO(fig,ctl,[...D.map((d,i)=>()=>{on.add(i);draw()}),()=>{verb=true;draw()},()=>CLK(ctl,'[data-sc="20"]'),()=>CLK(ctl,'[data-sc="10"]')],900)}

/* ---------------------------------------------------------------- FA 1.4 Werte ablesen */
function ablesen(fig,ctl){let m='x',tv=6,w=10;const f=t=>12+8*Math.sin(Math.PI*(t-9)/12);
  const l=42,t0=14,W=470,H=250,sx=x=>l+x/24*W,sy=y=>t0+H-y/24*H;
  const sols=v=>{const r=[];for(let i=0;i<=2400;i++){const a=i/100,fa=f(a)-v;if(Math.abs(fa)<1e-9){r.push(a);continue}if(i<2400){const b=(i+1)/100,fb=f(b)-v;if(fa*fb<0)r.push(a+(b-a)*fa/(fa-fb))}}return r.filter((x,i)=>i===0||x-r[i-1]>0.05)};
  const draw=()=>{let s='<svg viewBox="0 0 530 300" role="img" aria-label="Temperatur im Lauf eines Tages">';
    for(let x=0;x<=24;x+=3)s+='<line x1="'+sx(x)+'" y1="'+sy(0)+'" x2="'+sx(x)+'" y2="'+sy(24)+'" stroke="'+(x?GRID:AX)+'"/>'+T(sx(x),sy(0)+16,x,{a:'middle',c:TX3,s:11});
    for(let y=0;y<=24;y+=4)s+='<line x1="'+sx(0)+'" y1="'+sy(y)+'" x2="'+sx(24)+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'"/>'+T(sx(0)-6,sy(y)+4,y,{a:'end',c:TX3,s:11});
    s+=T(sx(24),sy(0)+32,'t in h',{a:'end',c:TX3,s:11})+T(sx(0)+6,t0+10,'T in °C',{c:TX3,s:11});
    s+='<path d="'+pth(f,0,24,sx,sy,240)+'" fill="none" stroke="'+CY+'" stroke-width="2.8"/>';
    let help='',n=0;
    if(m==='x'){const v=f(tv);s+='<path d="M'+sx(tv)+' '+sy(0)+' V'+sy(v)+' H'+sx(0)+'" fill="none" stroke="'+AM+'" stroke-width="2" stroke-dasharray="5 4"/><circle cx="'+sx(tv)+'" cy="'+sy(v)+'" r="6.5" fill="'+AM+'"/>'+T(sx(tv)+10,sy(v)-10,'T('+tv+') ≈ '+nf(v,1),{c:AM,s:13,w:700});
      help='Gegeben ist das Argument t = '+tv+'. Gesucht ist der Funktionswert: T('+tv+') ≈ '+nf(v,1)+'. Im Kontext: Um '+tv+' Uhr hat es etwa '+nf(v,1)+' °C.'}
    else{const L=sols(w);n=L.length;s+='<line x1="'+sx(0)+'" y1="'+sy(w)+'" x2="'+sx(24)+'" y2="'+sy(w)+'" stroke="'+AM+'" stroke-width="2" stroke-dasharray="5 4"/>';
      L.forEach(x=>s+='<line x1="'+sx(x)+'" y1="'+sy(w)+'" x2="'+sx(x)+'" y2="'+sy(0)+'" stroke="'+AM+'" stroke-dasharray="3 4"/><circle cx="'+sx(x)+'" cy="'+sy(w)+'" r="6.5" fill="'+AM+'"/>'+T(sx(x),sy(0)-6,'≈ '+nf(x,1),{a:'middle',c:AM,s:12,w:700}));
      help='Gegeben ist der Funktionswert '+w+' °C. Gesucht sind die Argumente. '+(n===0?'Die Linie trifft den Graphen nicht: '+w+' °C werden an diesem Tag nie erreicht.':n===1?'Genau ein Zeitpunkt: um etwa '+nf(L[0],1)+' Uhr.':'Es gibt '+n+' Zeitpunkte: um etwa '+L.map(x=>nf(x,1)).join(' und ')+' Uhr.')}
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex(m==='x'?'T('+tv+')=\\,?':'T(t)='+w+'\\ \\Rightarrow\\ t=\\,?',true);ctl.querySelector('.bhelp').innerHTML=help;
    ctl.querySelector('.rx').style.display=m==='x'?'flex':'none';ctl.querySelector('.ry').style.display=m==='y'?'flex':'none';GKUTIL.st(fig,{m,t:tv,w,n})};
  ctl.innerHTML='<div class="ctl">'+seg([['x','Funktionswert ablesen'],['y','Argument suchen']],m,'data-m')+'</div><div class="ctl rx">'+RNG('t','t',0,24,1,tv,200,' h')+'</div><div class="ctl ry">'+RNG('w','Temperatur',0,24,1,w,200,' °C')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-m]').forEach(bt=>bt.onclick=()=>{m=bt.dataset.m;press(ctl,'data-m',bt);draw()});
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const v=+r.value;if(r.dataset.r==='t')tv=v;else w=v;ctl.querySelector('[data-rv="'+r.dataset.r+'"]').textContent=ns(v);draw()});draw();
  DEMO(fig,ctl,[()=>SET(ctl,'[data-r="t"]',6),()=>SET(ctl,'[data-r="t"]',15),()=>CLK(ctl,'[data-m="y"]'),()=>SET(ctl,'[data-r="w"]',10),()=>SET(ctl,'[data-r="w"]',20),()=>SET(ctl,'[data-r="w"]',22),()=>{SET(ctl,'[data-r="w"]',16);CLK(ctl,'[data-m="x"]')}],1300)}

/* ---------------------------------------------------------------- FA 1.7 Modell mit Gültigkeitsbereich */
function modell(fig,ctl){let tv=10;const M=t=>75-3*t;const l=48,t0=14,W=440,H=250,X1=35,Y0=-30,Y1=80,sx=x=>l+x/X1*W,sy=y=>t0+(Y1-y)/(Y1-Y0)*H;
  const draw=()=>{let s='<svg viewBox="0 0 520 300" role="img" aria-label="Wirkstoff im Pflaster: Modell und Gültigkeitsbereich">';
    s+='<rect x="'+sx(25)+'" y="'+sy(Y1)+'" width="'+(sx(X1)-sx(25))+'" height="'+(sy(Y0)-sy(Y1))+'" fill="rgba(255,138,122,.08)"/>'+T((sx(25)+sx(X1))/2,sy(Y1)+18,'Modell gilt nicht',{a:'middle',c:CO,s:12,w:700});
    for(let x=0;x<=X1;x+=5)s+='<line x1="'+sx(x)+'" y1="'+sy(Y0)+'" x2="'+sx(x)+'" y2="'+sy(Y1)+'" stroke="'+(x?GRID:AX)+'"/>'+T(sx(x),sy(0)+16,x,{a:'middle',c:TX3,s:11});
    for(let y=Y0;y<=Y1;y+=10)s+='<line x1="'+sx(0)+'" y1="'+sy(y)+'" x2="'+sx(X1)+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'"/>'+T(sx(0)-6,sy(y)+4,ns(y,0),{a:'end',c:TX3,s:11});
    s+=T(sx(X1),sy(0)+32,'t in Tagen',{a:'end',c:TX3,s:11})+T(sx(0)+6,t0+10,'M in mg',{c:TX3,s:11});
    s+='<line x1="'+sx(0)+'" y1="'+sy(75)+'" x2="'+sx(25)+'" y2="'+sy(0)+'" stroke="'+CY+'" stroke-width="3"/><line x1="'+sx(25)+'" y1="'+sy(0)+'" x2="'+sx(X1)+'" y2="'+sy(M(X1))+'" stroke="'+CO+'" stroke-width="2.4" stroke-dasharray="6 5"/>';
    const v=M(tv),bad=tv>25,c=bad?CO:AM;s+='<circle cx="'+sx(tv)+'" cy="'+sy(v)+'" r="7" fill="'+c+'"/>'+T(sx(tv)+(tv>28?-12:12),sy(v)-12,'M('+tv+') = '+ns(v,0)+' mg',{a:tv>28?'end':'start',c,s:13,w:700});
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex('M(t)=75-3\\cdot t\\qquad 0\\le t\\le 25',true);
    ctl.querySelector('.bhelp').innerHTML=bad?'Das Modell liefert '+ns(v,0)+' mg. Eine negative Menge gibt es nicht: Nach 25 Tagen ist das Pflaster leer, das Modell gilt nur für 0 ≤ t ≤ 25.':tv===25?'Nach 25 Tagen ist das Pflaster leer. Hier endet der Gültigkeitsbereich.':'Nach '+tv+' Tagen sind laut Modell noch '+v+' mg im Pflaster. 75 ist die Anfangsmenge, −3 die Abgabe pro Tag.';GKUTIL.st(fig,{t:tv})};
  ctl.innerHTML='<div class="ctl">'+RNG('t','t',0,35,1,tv,220,' Tage')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelector('[data-r]').oninput=e=>{tv=+e.target.value;ctl.querySelector('[data-rv]').textContent=tv;draw()};draw();
  DEMO(fig,ctl,[()=>SET(ctl,'[data-r]',0),()=>SET(ctl,'[data-r]',12),()=>SET(ctl,'[data-r]',25),()=>SET(ctl,'[data-r]',32),()=>SET(ctl,'[data-r]',10)],1300)}

/* ---------------------------------------------------------------- FA 1.8 Mehrere Veränderliche */
function mehrvar(fig,ctl){let r=1,h=1;const R=[[0.5,'½'],[1,'1'],[2,'2'],[3,'3']],HH=[[0.25,'¼'],[0.5,'½'],[1,'1'],[2,'2'],[3,'3']],TF={0.25:'\\tfrac{1}{4}',0.5:'\\tfrac{1}{2}'},tf=v=>TF[v]||String(v);
  const cyl=(cx,base,rr,hh,c,op)=>{const ry=rr*0.28;return '<path d="M'+(cx-rr)+' '+(base-hh)+' V'+base+' A'+rr+' '+ry+' 0 0 0 '+(cx+rr)+' '+base+' V'+(base-hh)+'" fill="'+op+'" stroke="'+c+'" stroke-width="2"/><ellipse cx="'+cx+'" cy="'+(base-hh)+'" rx="'+rr+'" ry="'+ry+'" fill="'+op+'" stroke="'+c+'" stroke-width="2"/>'};
  const draw=()=>{const f=r*r*h;let s='<svg viewBox="0 0 560 320" role="img" aria-label="Zylinder vorher und nachher">';
    s+=cyl(110,285,36,64,NE,'rgba(201,210,224,.06)')+T(110,312,'vorher',{a:'middle',c:TX3,s:12})+T(110,285-64-36*0.28-14,'V',{a:'middle',c:NE,s:16,w:700});
    s+=cyl(385,285,36*r,64*h,CY,'rgba(92,225,230,.10)')+T(385,312,'nachher',{a:'middle',c:TX3,s:12});
    s+=T(385,Math.max(30,285-64*h-36*r*0.28-14),'V · '+nf(f,2),{a:'middle',c:f===1?GN:AM,s:18,w:700});
    fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex('V_{\\text{neu}}=\\pi\\cdot('+(r===1?'':tf(r)+'\\,')+'r)^2\\cdot('+(h===1?'':tf(h)+'\\,')+'h)='+(f===1?'V':tf(f)+'\\cdot V'),true);
    ctl.querySelector('.bhelp').innerHTML='Faktor beim Radius: '+nf(r)+', im Quadrat '+nf(r*r)+'. Faktor bei der Höhe: '+nf(h)+'. Zusammen: '+nf(r*r)+' · '+nf(h)+' = '+nf(f)+'.'+(f===1?' Das Volumen bleibt gleich.':'');
    GKUTIL.st(fig,{r,h,f})};
  ctl.innerHTML='<div class="ctl"><span class="b6" style="margin-right:8px">Radius ·</span>'+seg(R,r,'data-rf')+'</div><div class="ctl"><span class="b6" style="margin-right:8px">Höhe ·</span>'+seg(HH,h,'data-hf')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-rf]').forEach(bt=>bt.onclick=()=>{r=+bt.dataset.rf;press(ctl,'data-rf',bt);draw()});
  ctl.querySelectorAll('[data-hf]').forEach(bt=>bt.onclick=()=>{h=+bt.dataset.hf;press(ctl,'data-hf',bt);draw()});draw();
  DEMO(fig,ctl,[()=>CLK(ctl,'[data-rf="2"]'),()=>CLK(ctl,'[data-rf="3"]'),()=>{CLK(ctl,'[data-rf="2"]');CLK(ctl,'[data-hf="0.5"]')},()=>CLK(ctl,'[data-hf="0.25"]'),()=>{CLK(ctl,'[data-rf="1"]');CLK(ctl,'[data-hf="1"]')}],1500)}

window.GKW=window.GKW||{};const AUF={
 tabgraph:[
  {q:'Tragen Sie **alle fünf Messwerte** in den Graphen ein.',ok:s=>s.n===5,tip:'Tippen Sie jede Zeile der Tabelle an.',yes:'Jede Zeile ist ein Punkt: $(0\\,|\\,20)$, $(1\\,|\\,35)$ bis $(4\\,|\\,110)$.'},
  {q:'Die Pflanze wächst auch zwischen den Messungen. **Verbinden** Sie die Punkte.',ok:s=>s.verb&&s.n>=2,yes:'Die Höhe hat zu jedem Zeitpunkt einen Wert, deshalb darf man verbinden. Bei Anzahlen würde man es nicht tun.'},
  {q:'Stellen Sie **1 Kästchen = 20 cm** ein. Wie viele Kästchen hoch liegt jetzt der Punkt bei Woche 4?',ok:s=>s.sc===20,yes:'$110:20=5{,}5$ Kästchen. Derselbe Wert, andere Einteilung: Lesen Sie immer zuerst die Achse.'}],
 ablesen:[
  {q:'Wie warm ist es **um 12 Uhr**? Lesen Sie $T(12)$ ab.',ok:s=>s.m==='x'&&s.t===12,yes:'$T(12)\\approx 17{,}7$: Um 12 Uhr hat es etwa 17,7 °C.'},
  {q:'**Wann** hat es **16 °C**? Suchen Sie das Argument.',ok:s=>s.m==='y'&&s.w===16,tip:'Wechseln Sie zu „Argument suchen“.',yes:'Zweimal: um etwa 11 Uhr und um 19 Uhr. Eine Frage nach dem Argument kann mehrere Antworten haben.'},
  {q:'Finden Sie eine Temperatur, die an diesem Tag **genau einmal** erreicht wird.',ok:s=>s.m==='y'&&s.n===1,tip:'Denken Sie an die höchste Temperatur des Tages.',yes:'Die waagrechte Linie berührt den Graphen nur an einer Stelle: beim Höchstwert 20 °C um 15 Uhr oder beim Tiefstwert 4 °C um 3 Uhr.'}],
 modell:[
  {q:'Wie viel Wirkstoff ist **nach 12 Tagen** noch im Pflaster?',ok:s=>s.t===12,yes:'$M(12)=75-36=39$ mg.'},
  {q:'Ziehen Sie auf **30 Tage**. Was liefert das Modell, und was bedeutet das?',ok:s=>s.t===30,yes:'$M(30)=-15$ mg. Eine negative Menge gibt es nicht: Das Modell gilt hier nicht mehr.'},
  {q:'Wo **endet** der Gültigkeitsbereich?',ok:s=>s.t===25,tip:'Ab wann wäre die Menge negativ?',yes:'Bei $t=25$: $75-3\\cdot 25=0$. Das Modell gilt für $0\\le t\\le 25$.'}],
 mehrvar:[
  {q:'**Verdreifachen** Sie den Radius. Um welchen Faktor ändert sich $V$?',ok:s=>s.r===3&&s.h===1,yes:'Faktor $3^2=9$: Der Radius steht im Quadrat.'},
  {q:'Jetzt **doppelter Radius, halbe Höhe**.',ok:s=>s.r===2&&s.h===0.5,yes:'$2^2\\cdot\\frac{1}{2}=2$: Das Volumen verdoppelt sich.'},
  {q:'Verdoppeln Sie den Radius und wählen Sie die Höhe so, dass $V$ **gleich bleibt**.',ok:s=>s.r===2&&s.f===1,yes:'Die Höhe muss auf ein Viertel: $2^2\\cdot\\frac{1}{4}=1$.'}],
 eindeutig:[
  {q:'Wählen Sie den **Kreis** und ziehen Sie die senkrechte Linie, bis sie ihn **zweimal** trifft.',ok:s=>s.g==='k'&&s.hits===2,yes:'Zu diesem $x$ gehören zwei Werte. Der Kreis ist keine Funktion $x\\mapsto y$.'},
  {q:'Bei welchem Graphen trifft **jede** senkrechte Linie genau einmal? Wählen Sie ihn.',ok:s=>s.g==='f',yes:'Beim Graphen der Polynomfunktion: Zu jedem $x$ gibt es genau einen Wert.'}],
 eigensch:[
  {q:'Ziehen Sie den Punkt dorthin, wo es **am wärmsten** ist.',ok:s=>s.e==='frei'&&Math.abs(s.t-15)<=0.5,tip:'Dort wechselt der Graph von steigend zu fallend.',yes:'Um 15 Uhr mit 7 °C: ein lokales Maximum. Die Tangente liegt dort waagrecht.'},
  {q:'Wann **steigt** die Temperatur **am schnellsten**?',ok:s=>s.e==='frei'&&Math.abs(s.t-9.5)<=0.75,no:s=>Math.abs(s.t-15)<=1?'Hier ist es am wärmsten, aber die Temperatur steigt gerade nicht mehr.':'',tip:'Unter der Abbildung steht, um wie viel Grad pro Stunde es gerade wärmer wird.',yes:'Gegen 9:30 Uhr, etwa 1,7 °C pro Stunde. Das ist eine Wendestelle: Die Steigung ist am größten.'},
  {q:'Wann fällt die Temperatur unter **0 °C**?',ok:s=>s.e==='frei'&&Math.abs(s.t-21.1)<=0.4,no:s=>Math.abs(s.t-8.9)<=0.4?'Hier steigt sie über 0 °C. Gesucht ist die andere Nullstelle.':'',tip:'Gesucht ist eine Nullstelle in einem Bereich, in dem der Graph fällt.',yes:'Gegen 21 Uhr: Nullstelle, und der Graph fällt.'},
  {q:'Wählen Sie „Monotonie“.',ok:s=>s.e==='mono',yes:'Von 15 bis 24 Uhr: Zu jedem späteren Zeitpunkt gehört dort eine kleinere Temperatur.'}],
 formtyp:[
  {q:'Wählen Sie den **Kegel** und lassen Sie die **Höhe h** laufen.',ok:s=>s.k===0&&s.v==='h',yes:'Linear. Das Quadrat gehört zu $r$, und $r$ ist hier fest.'},
  {q:'Lassen Sie jetzt beim Kegel den **Radius r** laufen.',ok:s=>s.k===0&&s.v==='r',yes:'Viermal so groß: $r$ steht im Quadrat, $2^2=4$.'},
  {q:'Suchen Sie eine Größe, bei der **doppelt so viel** den Wert **halbiert**.',ok:s=>s.k===1&&s.v==='v',tip:'Die Größe muss im Nenner stehen.',yes:'Die Geschwindigkeit bei der Fahrzeit: indirekt proportional.'},
  {q:'Suchen Sie eine Größe, die **exponentielles** Wachstum ergibt.',ok:s=>s.k===2&&s.v==='n',tip:'Wo steht die Variable in der Hochzahl?',yes:'Die Jahre $n$: Pro Jahr wird mit 1,1 multipliziert.'}],
 detektiv:[{q:'**Fall A**: Testen Sie die Tabelle und wählen Sie den Typ.',ok:s=>s.k===0&&s.ok,no:s=>s.k===0&&s.gu&&!s.ok?s.gu==='dir'?'Dann müsste y : x überall gleich sein.':'Welcher Test liefert überall dasselbe?':'',tip:'Ziehen Sie benachbarte $y$-Werte voneinander ab.',yes:'Gleiche Differenzen: linear.'},
  {q:'**Fall B**: Testen Sie die Tabelle und wählen Sie den Typ.',ok:s=>s.k===1&&s.ok,no:s=>s.k===1&&s.gu&&!s.ok?s.gu==='lin'?'Die Differenzen sind 3, 6, 12, also nicht gleich.':'Welcher Test liefert überall dasselbe?':'',tip:'Dividieren Sie benachbarte $y$-Werte.',yes:'Gleiche Quotienten: exponentiell.'},
  {q:'**Fall C**: Testen Sie die Tabelle und wählen Sie den Typ.',ok:s=>s.k===2&&s.ok,no:s=>s.k===2&&s.gu&&!s.ok?'Die Werte fallen. Welcher Test liefert überall dasselbe?':'',tip:'Doppeltes $x$, halber Wert: Was ergibt $x\\cdot y$?',yes:'Das Produkt $x\\cdot y$ bleibt gleich: indirekt proportional.'},
  {q:'**Fall D**: Testen Sie die Tabelle und wählen Sie den Typ.',ok:s=>s.k===3&&s.ok,no:s=>s.k===3&&s.gu&&!s.ok?s.gu==='lin'?'Linear stimmt auch, es geht aber genauer: Prüfen Sie y : x.':'Welcher Test liefert überall dasselbe?':'',tip:'Dividieren Sie jeden $y$-Wert durch sein $x$.',yes:'$y:x$ bleibt gleich: direkt proportional. Das ist linear mit $d=0$.'},
  {q:'**Fall E**: Testen Sie die Tabelle und wählen Sie den Typ.',ok:s=>s.k===4&&s.ok,no:s=>s.k===4&&s.gu&&!s.ok?s.gu==='exp'?'Die Quotienten sind 4, 2,25 und 1,78, also nicht gleich.':'Welcher Test liefert überall dasselbe?':'',tip:'Doppeltes $x$, vierfacher Wert.',yes:'$y:x^2$ bleibt gleich: quadratisch.'}],
 schnitt:[
  {q:'Bei welcher Grundgebühr von Tarif A liegt der Schnittpunkt bei **300 Minuten**?',ok:s=>s.g0===12,tip:'Im Schnittpunkt gilt $g+0{,}05\\cdot 300=0{,}09\\cdot 300$.',yes:'$12+0{,}05\\cdot 300=27=0{,}09\\cdot 300$. Ab 300 Minuten ist A günstiger.'},
  {q:'A wird **billiger**: Stellen Sie **6 €** ein. Wohin wandert der Schnittpunkt?',ok:s=>s.g0===6,yes:'Nach links, auf 150 Minuten: A lohnt sich schon früher.'}]};
GKW.fa1={eindeutig,formtyp,detektiv,eigensch,schnitt,tabgraph,ablesen,modell,mehrvar,chk:{},auf:AUF};
})();
