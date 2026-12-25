from lib import *
c=Co('fa1')
c.w('FA 1.1','eindeutig')['ctx']='Zu jedem Zeitpunkt gehört genau eine Temperatur. Prüfen Sie mit der senkrechten Linie, ob auch hier zu jedem $x$ genau ein $y$ gehört.'
c.chk('FA 1.1',0,q='Ein Ball wird senkrecht nach oben geworfen und fällt wieder zurück. Ergänzen Sie den Text.',lu=['Die Höhe ist ',[['eine','keine'],0],' Funktion der Zeit, denn zu jedem Zeitpunkt gehört ',[['genau eine Höhe','mehr als eine Höhe'],0],'. Die Zeit ist ',[['eine','keine'],1],' Funktion der Höhe, denn die meisten Höhen werden ',[['genau einmal','zweimal','nie'],1],' erreicht.'])
c.ins('FA 1.2',0,{'t':'widget','id':'formtyp','web':True,'fig':'formtyp','anim':'formtyp','pcap':'','ctx':'In einer Formel stehen mehrere Größen. Eine davon läuft, alle anderen bleiben fest. Welche läuft, entscheidet über den Funktionstyp.',
  'caption':'Wählen Sie eine Formel und die Größe, die laufen soll.'})
c.chk('FA 1.2',0,q='Für den Bremsweg gilt näherungsweise $s=\\frac{v^2}{2\\cdot a}$ mit der Geschwindigkeit $v$ und der Bremsverzögerung $a$. Welcher Zusammenhang besteht zwischen $a$ und $s$, wenn $v$ fest ist?',
  mc={'o':['linear, aber nicht direkt proportional','quadratisch','direkt proportional','indirekt proportional','exponentiell'],'r':[3]})
w=c.w('FA 1.5','eigensch');w['ctx']='Die Temperatur an einem Wintertag, $t$ in Stunden ab Mitternacht, $T(t)$ in °C.';w['caption']='Ziehen Sie den Punkt über den Graphen. Die Reiter blenden einzelne Eigenschaften ein.'
c.chk('FA 1.5',0,q='Ordnen Sie jeder Eigenschaft der Funktion $f$ die passende Aussage zu.',zu={'z':[['$f(x)=f(-x)$ für alle $x$',2],['$f(x+m)=f(x)$ für ein $m>0$ und alle $x$',0],['aus $x_1<x_2$ folgt $f(x_1)>f(x_2)$',4],['$f(x)\\neq 0$ für alle $x$',1]],
  'o':['$f$ ist periodisch.','Der Graph schneidet die $x$-Achse nicht.','Der Graph ist symmetrisch zur senkrechten Achse.','$f$ ist streng monoton steigend.','$f$ ist streng monoton fallend.','Der Graph geht durch den Ursprung.']})
c.w('FA 1.6','schnitt')['ctx']='Handytarif A: Grundgebühr plus 0,05 € pro Minute. Tarif B: keine Grundgebühr, dafür 0,09 € pro Minute.'
c.chk('FA 1.6',0,q='Tarif A kostet 12 € plus 0,04 € pro Minute, Tarif B 0,10 € pro Minute. Ab wie vielen Minuten ist A günstiger?',fields=[['t',200]],a='$12+0{,}04t=0{,}1t$, $0{,}06t=12$, $t=200$. Ab 200 Minuten ist A günstiger (genau bei 200 kosten beide 20 €).')
c.chk('FA 1.7',0,abb='2024-09-lern-7:0',q='Die Abbildung zeigt die Kostenfunktion $K$ und die Erlösfunktion $E$ für ein Produkt. Ab $x_1$ Mengeneinheiten gibt es erstmals Gewinn, bei $x_2$ ist der Gewinn am größten. Lesen Sie beide Werte ab.',fields=[['x_1',100,10.01],['x_2',250,25.01]])
c.chk('FA 1.8',1,q='Für das Volumen eines Zylinders gilt $V=\\pi\\cdot r^2\\cdot h$. Der Radius wird halbiert, die Höhe verdreifacht. Um welchen Faktor ändert sich $V$?',fields=[['\\text{Faktor}',0.75,0.001]],a='$\\left(\\frac{1}{2}\\right)^2\\cdot 3=\\frac{3}{4}$. Das Volumen sinkt auf 75 %.')
c.ins('FA 1.9',0,{'t':'widget','id':'detektiv','web':True,'fig':'detektiv','anim':'detektiv','pcap':'','ctx':'Fünf Tabellen, fünf Funktionstypen. Testen Sie die Werte: Was bleibt gleich?',
  'caption':'Wählen Sie einen Test. Ist das Ergebnis überall gleich, ist der Typ überführt.'})
c.chk('FA 1.9',0,q='Gegeben sind $a>1$ und $x,h\\in\\mathbb{R}$. Ordnen Sie jeder Funktion die Gleichung zu, die für alle $x$ und $h$ gilt.',zu={'z':[['$f(x)=x+a$',1],['$f(x)=a^x$',5],['$f(x)=a\\cdot x$',4],['$f(x)=a$',0]],
  'o':['$f(x+h)=f(x)$','$f(x+h)=f(x)+h$','$f(x+h)=f(x)\\cdot h$','$f(x+h)=f(x)+a$','$f(x+h)=f(x)+a\\cdot h$','$f(x+h)=f(x)\\cdot a^h$']})
c.save()
j=Js('fa1')
j.one("[x=>0.15*x*x*x-0.8*x]","[x=>0.08*x*x*x-0.6*x]")
i=j.s.index("function eigensch(fig,ctl){");k=j.s.index("\n/* ---",i)
j.s=j.s[:i]+r'''function eigensch(fig,ctl){let e='frei',tv=6;const w=Math.PI/11,f=t=>1-6*Math.cos(w*(t-4)),f1=t=>6*w*Math.sin(w*(t-4)),l=46,r=606,t0=18,b=286,Y0=-6,Y1=8,sx=x=>l+x/24*(r-l),sy=y=>b-(y-Y0)/(Y1-Y0)*(b-t0);
  const z1=4+Math.acos(1/6)/w,z2=30-z1+0,E={frei:'Graph',mono:'Monotonie',ext:'Extremstellen',wend:'Wendestellen',null:'Nullstellen'},uhr=t=>{const h=Math.floor(t+1e-6),m=Math.round((t-h)*60/15)*15;return (m===60?h+1:h)+':'+String(m===60?0:m).padStart(2,'0')};
  const draw=()=>{let s='<svg viewBox="0 0 640 318" role="img" aria-label="Temperatur an einem Wintertag">',help='';
    for(let x=0;x<=24;x+=3)s+='<line x1="'+sx(x)+'" y1="'+t0+'" x2="'+sx(x)+'" y2="'+b+'" stroke="'+(x?GRID:AX)+'" stroke-width="'+(x?1:1.6)+'"/>'+T(sx(x),b+20,x,{a:'middle',c:TX3,s:13});
    for(let y=Y0;y<=Y1;y+=2)s+='<line x1="'+l+'" y1="'+sy(y)+'" x2="'+r+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'" stroke-width="'+(y?1:1.6)+'"/>'+T(l-8,sy(y)+5,ns(y,0),{a:'end',c:TX3,s:13});
    s+=T(l+8,t0+4,'T in °C',{c:TX3,s:13,f:'Inter'})+T(r,b+34,'t in Stunden',{a:'end',c:TX3,s:13,f:'Inter'});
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
  ctl.innerHTML='<div class="ctl">'+seg(Object.entries(E),e,'data-e')+'</div><div class="ctl"><label class="b6">Uhrzeit <input type="range" min="0" max="24" step="0.25" value="6" data-t></label></div><div class="bhelp on"></div>';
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
  const draw=()=>{const G=F[k],V=G.v[v],X=V[2],g=V[3],Y=V[4],l=64,r=606,t0=22,b=270,sx=x=>l+x/X*(r-l),sy=y=>b-y/Y*(b-t0);let s='<svg viewBox="0 0 640 306" role="img" aria-label="'+G.n+' als Funktion von '+V[1]+'"><defs><clipPath id="ftc"><rect x="'+l+'" y="'+t0+'" width="'+(r-l)+'" height="'+(b-t0)+'"/></clipPath></defs>';
    for(let i=0;i<=4;i++)s+='<line x1="'+sx(X*i/4)+'" y1="'+t0+'" x2="'+sx(X*i/4)+'" y2="'+b+'" stroke="'+(i?GRID:AX)+'"/>'+T(sx(X*i/4),b+20,nf(X*i/4,1),{a:'middle',c:TX3,s:13})+'<line x1="'+l+'" y1="'+(b-(b-t0)*i/4)+'" x2="'+r+'" y2="'+(b-(b-t0)*i/4)+'" stroke="'+(i?GRID:AX)+'"/>';
    s+=T(l+8,t0+4,G.y,{c:TX3,s:14,f:'Inter'})+T(r,b+36,V[1],{a:'end',c:AM,s:15,w:700,f:'Inter'})+T(r,t0+4,V[8],{a:'end',c:TX3,s:14,f:'Inter'});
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
'''+j.s[k:]
i=j.s.index(" eigensch:[");k=j.s.index(" schnitt:[")
j.s=j.s[:i]+r""" eigensch:[
  {q:'Ziehen Sie den Punkt dorthin, wo es **am wärmsten** ist.',ok:s=>s.e==='frei'&&Math.abs(s.t-15)<=0.5,tip:'Dort wechselt der Graph von steigend zu fallend.',yes:'Um 15 Uhr mit 7 °C: ein lokales Maximum. Die Tangente liegt dort waagrecht.'},
  {q:'Wann **steigt** die Temperatur **am schnellsten**?',ok:s=>s.e==='frei'&&Math.abs(s.t-9.5)<=0.75,no:s=>Math.abs(s.t-15)<=1?'Hier ist es am wärmsten, aber die Temperatur steigt gerade nicht mehr.':'',tip:'Unter der Abbildung steht, um wie viel Grad pro Stunde es gerade wärmer wird.',yes:'Gegen 9:30 Uhr, etwa 1,7 °C pro Stunde. Das ist eine Wendestelle: Die Steigung ist am größten.'},
  {q:'Wann fällt die Temperatur unter **0 °C**?',ok:s=>s.e==='frei'&&Math.abs(s.t-21.1)<=0.4,no:s=>Math.abs(s.t-8.9)<=0.4?'Hier steigt sie über 0 °C. Gesucht ist die andere Nullstelle.':'',tip:'Gesucht ist eine Nullstelle in einem Bereich, in dem der Graph fällt.',yes:'Gegen 21 Uhr: Nullstelle, und der Graph fällt.'},
  {q:'Wählen Sie „Monotonie“.',ok:s=>s.e==='mono',yes:'Von 15 bis 24 Uhr: Zu jedem späteren Zeitpunkt gehört dort eine kleinere Temperatur.'}],
 formtyp:[
  {q:'Wählen Sie den **Kegel** und lassen Sie die **Höhe h** laufen.',ok:s=>s.k===0&&s.v==='h',yes:'Linear. Das Quadrat gehört zu $r$, und $r$ ist hier fest.'},
  {q:'Lassen Sie jetzt beim Kegel den **Radius r** laufen.',ok:s=>s.k===0&&s.v==='r',yes:'Viermal so groß: $r$ steht im Quadrat, $2^2=4$.'},
  {q:'Suchen Sie eine Größe, bei der **doppelt so viel** den Wert **halbiert**.',ok:s=>s.k===1&&s.v==='v',tip:'Die Größe muss im Nenner stehen.',yes:'Die Geschwindigkeit bei der Fahrzeit: indirekt proportional.'},
  {q:'Suchen Sie eine Größe, die **exponentielles** Wachstum ergibt.',ok:s=>s.k===2&&s.v==='n',tip:'Wo steht die Variable in der Hochzahl?',yes:'Die Jahre $n$: Pro Jahr wird mit 1,1 multipliziert.'}],
 detektiv:["""+',\n  '.join("{q:'**Fall %s**: Testen Sie die Tabelle und wählen Sie den Typ.',ok:s=>s.k===%d&&s.ok,no:s=>s.k===%d&&s.gu&&!s.ok?%s:'',tip:'%s',yes:'%s'}"%x for x in [
   ('A',0,0,"s.gu==='dir'?'Dann müsste y : x überall gleich sein.':'Welcher Test liefert überall dasselbe?'",'Ziehen Sie benachbarte $y$-Werte voneinander ab.','Gleiche Differenzen: linear.'),
   ('B',1,1,"s.gu==='lin'?'Die Differenzen sind 3, 6, 12, also nicht gleich.':'Welcher Test liefert überall dasselbe?'",'Dividieren Sie benachbarte $y$-Werte.','Gleiche Quotienten: exponentiell.'),
   ('C',2,2,"'Die Werte fallen. Welcher Test liefert überall dasselbe?'",'Doppeltes $x$, halber Wert: Was ergibt $x\\\\cdot y$?','Das Produkt $x\\\\cdot y$ bleibt gleich: indirekt proportional.'),
   ('D',3,3,"s.gu==='lin'?'Linear stimmt auch, es geht aber genauer: Prüfen Sie y : x.':'Welcher Test liefert überall dasselbe?'",'Dividieren Sie jeden $y$-Wert durch sein $x$.','$y:x$ bleibt gleich: direkt proportional. Das ist linear mit $d=0$.'),
   ('E',4,4,"s.gu==='exp'?'Die Quotienten sind 4, 2,25 und 1,78, also nicht gleich.':'Welcher Test liefert überall dasselbe?'",'Doppeltes $x$, vierfacher Wert.','$y:x^2$ bleibt gleich: quadratisch.')])+"""],
"""+j.s[k:]
j.one("GKW.fa1={eindeutig,eigensch,","GKW.fa1={eindeutig,formtyp,detektiv,eigensch,")
j.save()
t=open('/home/claude/mt/tools/mk_texte.py').read()
a="'fa1:tabgraph':{2:['110 cm"
assert t.count(a)==1
t=t.replace(a,"'fa1:eigensch':{3:['In welchem Zeitraum **fällt** die Temperatur durchgehend?',['von 0 bis 9 Uhr','von 4 bis 15 Uhr','von 15 bis 24 Uhr'],2,'Wählen Sie „Monotonie“ und sehen Sie nach.']},\n'fa1:formtyp':{0:['$V=\\\\frac{1}{3}r^2\\\\pi h$: Welcher Funktionstyp ist $V$, wenn nur **h** läuft?',['linear','quadratisch','exponentiell'],0,'Wählen Sie den **Kegel** und lassen Sie die **Höhe h** laufen.'],\n 1:['Und wenn der **Radius** doppelt so groß wird: Was macht das Volumen?',['Es wird doppelt so groß','Es wird viermal so groß','Es wird achtmal so groß'],1,'Lassen Sie beim Kegel den **Radius r** laufen und vergleichen Sie die beiden Punkte.']},\n"+a)
open('/home/claude/mt/tools/mk_texte.py','w').write(t)
