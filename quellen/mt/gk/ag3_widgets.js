/* AG 3 · interaktive Abbildungen (Glascockpit-Stil). Farbregel: Cyan = Hauptvektor, Amber = Ergebnis oder das, worauf man schaut, Rest neutral. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',GRID='#16223A',AX='#3A4866',BG='#0A1120';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+(o&&o.st?' style="'+o.st+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
const nf=v=>fmt(Math.round(v*1000)/1000);
const tv=v=>'\\begin{pmatrix}'+v.map(c=>String(nf(c)).replace(',','{,}')).join('\\\\')+'\\end{pmatrix}';
const FADE='<style>.gkf{opacity:0;animation:gkf .45s ease forwards}@keyframes gkf{to{opacity:1}}@media (prefers-reduced-motion:reduce){.gkf{animation:none;opacity:1}}</style>';
const fd=d=>' class="gkf" style="animation-delay:'+d+'s"';

/* Koordinatengitter */
function grid(o){const {x0,x1,y0,y1,l,t,U}=o,sx=x=>l+(x-x0)*U,sy=y=>t+(y1-y)*U;let s='';
  for(let x=x0;x<=x1;x++)s+='<line x1="'+sx(x)+'" y1="'+sy(y0)+'" x2="'+sx(x)+'" y2="'+sy(y1)+'" stroke="'+(x===0&&!o.noax?AX:GRID)+'" stroke-width="'+(x===0&&!o.noax?1.6:1)+'"/>';
  for(let y=y0;y<=y1;y++)s+='<line x1="'+sx(x0)+'" y1="'+sy(y)+'" x2="'+sx(x1)+'" y2="'+sy(y)+'" stroke="'+(y===0&&!o.noax?AX:GRID)+'" stroke-width="'+(y===0&&!o.noax?1.6:1)+'"/>';
  if(!o.noax){for(let x=x0;x<=x1;x++)if(x&&x%o.lab===0)s+=T(sx(x),sy(0)+15,x<0?'−'+(-x):x,{a:'middle',c:TX3,s:10});
    for(let y=y0;y<=y1;y++)if(y&&y%o.lab===0)s+=T(sx(0)-6,sy(y)+4,y<0?'−'+(-y):y,{a:'end',c:TX3,s:10});}
  return {s,sx,sy,ix:p=>x0+(p-l)/U,iy:p=>y1-(p-t)/U}}
function arw(x1,y1,x2,y2,c,w,o){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<2)return '';const h=Math.min(13,L*.45),ux=dx/L,uy=dy/L,bx=x2-ux*h,by=y2-uy*h;
  return '<g'+((o&&o.cls)||'')+'><line x1="'+x1+'" y1="'+y1+'" x2="'+bx+'" y2="'+by+'" stroke="'+c+'" stroke-width="'+w+'"'+(o&&o.d?' stroke-dasharray="'+o.d+'"':'')+' stroke-linecap="round"/><polygon points="'+x2+','+y2+' '+(bx-uy*h*.45)+','+(by+ux*h*.45)+' '+(bx+uy*h*.45)+','+(by-ux*h*.45)+'" fill="'+c+'"/></g>'}
const VL=(x,y,ch,c)=>T(x,y,ch,{c:c,s:16,f:'Inter',w:700,st:'font-style:italic'})+'<path d="M'+(x-1)+' '+(y-15)+' h10 m-3 -3 l3 3 l-3 3" fill="none" stroke="'+c+'" stroke-width="1.4"/>';
const hd=(name,x,y,c)=>'<circle data-h="'+name+'" cx="'+x+'" cy="'+y+'" r="13" fill="'+c+'" fill-opacity=".18" stroke="'+c+'" stroke-width="2" style="cursor:grab;touch-action:none"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="'+c+'" pointer-events="none"/>';
/* Ziehen: immer das aktuelle svg verwenden, weil draw() neu rendert */
function drag(fig,mv){fig.style.userSelect='none';fig.style.webkitUserSelect='none';fig.onpointerdown=e=>{const h=e.target.closest&&e.target.closest('[data-h]');if(!h)return;e.preventDefault();const name=h.dataset.h;
  const m=ev=>{const sv=fig.querySelector('svg'),pt=sv.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(sv.getScreenCTM().inverse());mv(name,p.x,p.y)};
  const up=()=>{window.removeEventListener('pointermove',m);window.removeEventListener('pointerup',up)};window.addEventListener('pointermove',m);window.addEventListener('pointerup',up)}}

/* ---------------------------------------------------------------- Listen im Kontext (Bäckerei) */
function tupel(fig,ctl){const M=[120,45,30],D=[95,60,25],P=[0.5,1.2,1.5],NAM=['Semmel','Kipferl','Brezel'];let ex='MD';
  const EX={MD:['M + D'],MmD:['M − D'],kP:['1,1 · P'],MP:['M · P'],MDP:['(M + D) · P']};
  const Y=[92,136,180];
  const col=(x,v,lab,c,d)=>{let s='<g'+(d!=null?fd(d):'')+'><path d="M'+(x-34)+' 66 q-10 70 0 140 M'+(x+34)+' 66 q10 70 0 140" fill="none" stroke="'+c+'" stroke-width="1.8"/>'+T(x,52,lab,{a:'middle',c:c,s:18,w:700,f:'Inter'});
    v.forEach((z,i)=>s+=T(x,Y[i]+6,nf(z),{a:'middle',c:c===AM?'#FFE2B3':NE,s:18}));return s+'</g>'};
  const sym=(x,t)=>T(x,142,t,{a:'middle',c:TX3,s:22,f:'Inter'});
  const draw=()=>{let s='<svg viewBox="0 0 640 250" role="img" aria-label="Rechnung '+EX[ex][0]+'">'+FADE;NAM.forEach((n,i)=>s+=T(10,Y[i]+6,n,{c:TX3,s:15,f:'Inter'}));
    let help='';
    if(ex==='MD'||ex==='MmD'){const sg=ex==='MD'?1:-1,R=M.map((m,i)=>m+sg*D[i]);s+=col(170,M,'M',CY)+sym(240,sg>0?'+':'−')+col(310,D,'D',NE)+sym(380,'=');
      R.forEach((r,i)=>s+='<g'+fd(.3+i*.5)+'>'+T(460,Y[i]+6,nf(r),{a:'middle',c:'#FFE2B3',s:18})+T(528,Y[i]+6,nf(M[i])+(sg>0?' + ':' − ')+nf(D[i]),{c:TX3,s:11})+'</g>');
      s+='<path'+fd(1.8)+' d="M426 66 q-10 70 0 140 M494 66 q10 70 0 140" fill="none" stroke="'+AM+'" stroke-width="1.8"/>';
      help=sg>0?'Ergebnis ist wieder eine Liste: verkaufte Stück je Sorte an beiden Tagen zusammen.':'Ergebnis ist eine Liste: um wie viele Stück je Sorte am Montag mehr verkauft wurde als am Dienstag. Negativ heißt: am Dienstag mehr (Kipferl).'}
    else if(ex==='kP'){const R=P.map(p=>p*1.1);s+=sym(230,'1,1 ·')+col(310,P,'P',CY)+sym(380,'=');
      R.forEach((r,i)=>s+='<g'+fd(.3+i*.5)+'>'+T(460,Y[i]+6,nf(r),{a:'middle',c:'#FFE2B3',s:18})+T(528,Y[i]+6,'1,1 · '+nf(P[i]),{c:TX3,s:11})+'</g>');
      s+='<path'+fd(1.8)+' d="M426 66 q-10 70 0 140 M494 66 q10 70 0 140" fill="none" stroke="'+AM+'" stroke-width="1.8"/>';
      help='Jede Komponente mal 1,1: die Preise nach einer Erhöhung um 10 %. Ergebnis ist wieder eine Liste von Preisen.'}
    else{const A=ex==='MP'?M:M.map((m,i)=>m+D[i]),lab=ex==='MP'?'M':'M + D';let sum=0;s+=col(150,A,lab,ex==='MP'?CY:NE)+sym(215,'·')+col(280,P,'P',ex==='MP'?NE:CY);
      A.forEach((a,i)=>{const pr=a*P[i];sum+=pr;s+='<g'+fd(.3+i*.55)+'>'+T(345,Y[i]+6,nf(a)+' · '+nf(P[i])+' =',{c:TX3,s:16})+T(590,Y[i]+6,nf(pr),{a:'end',c:NE,s:18})+'</g>'});
      s+='<g'+fd(2)+'><line x1="490" y1="198" x2="596" y2="198" stroke="'+AM+'" stroke-width="1.5"/>'+T(590,230,nf(sum)+' €',{a:'end',c:AM,s:22,w:700})+T(345,230,'Summe',{c:TX3,s:16,f:'Inter'})+'</g>';
      help=ex==='MP'?'Stück mal Preis, dann alles addiert. Das Ergebnis ist <b>eine Zahl</b>: der Umsatz am Montag in Euro.':'Erst die Stück beider Tage addieren, dann mal Preis und aufsummieren: der Umsatz beider Tage in Euro. Gleich viel wie M · P + D · P.'}
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{ex});ctl.querySelector('.bhelp').innerHTML=help};
  ctl.innerHTML='<div class="ctl">'+seg(Object.entries(EX).map(([k,v])=>[k,v[0]]),ex,'data-ex')+'</div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{ex=b.dataset.ex;press(ctl,'data-ex',b);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps(Object.keys(EX).map(x=>()=>clk('[data-ex="'+x+'"]')),2600,()=>{clk('[data-ex="'+Object.keys(EX)[0]+'"]');done()});})}
/* ---------------------------------------------------------------- Pfeil zwischen zwei Punkten */
function pfeil(fig,ctl){let A=[1,1],B=[5,4],rev=false;const o={x0:-1,x1:10,y0:-1,y1:7,l:24,t:16,U:40,lab:1};
  const draw=()=>{const g=grid(o),{sx,sy}=g;let s='<svg viewBox="0 0 496 360" role="img" aria-label="Vektor von A nach B">'+g.s;
    const dx=B[0]-A[0],dy=B[1]-A[1];
    if(dx)s+=arw(sx(A[0]),sy(A[1]),sx(B[0]),sy(A[1]),AM,2,{d:'5 5'})+T((sx(A[0])+sx(B[0]))/2,sy(A[1])+(dy>=0?20:-10),(dx>0?'+':'−')+Math.abs(dx),{a:'middle',c:AM,s:13,w:700});
    if(dy)s+=arw(sx(B[0]),sy(A[1]),sx(B[0]),sy(B[1]),AM,2,{d:'5 5'})+T(sx(B[0])+(dx>=0?10:-10),(sy(A[1])+sy(B[1]))/2+4,(dy>0?'+':'−')+Math.abs(dy),{a:dx>=0?'start':'end',c:AM,s:13,w:700});
    s+=rev?arw(sx(B[0]),sy(B[1]),sx(A[0]),sy(A[1]),CY,3.2):arw(sx(A[0]),sy(A[1]),sx(B[0]),sy(B[1]),CY,3.2);
    s+=hd('A',sx(A[0]),sy(A[1]),NE)+T(sx(A[0])-14,sy(A[1])+20,'A',{a:'end',c:NE,s:15,f:'Inter',w:700})+hd('B',sx(B[0]),sy(B[1]),NE)+T(sx(B[0])+14,sy(B[1])-12,'B',{c:NE,s:15,f:'Inter',w:700});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{A:A.slice(),B:B.slice(),rev});
    const [P,Q,n]=rev?[B,A,'BA']:[A,B,'AB'];const mn=(u,v)=>u+'-'+(v<0?'('+v+')':v);ctl.querySelector('.ex').innerHTML=tex('\\overrightarrow{'+n+'}='+(rev?'A-B':'B-A')+'=\\begin{pmatrix}'+mn(Q[0],P[0])+'\\\\'+mn(Q[1],P[1])+'\\end{pmatrix}='+tv([Q[0]-P[0],Q[1]-P[1]]),true);
    ctl.querySelector('.bhelp').innerHTML=rev?'Der Gegenvektor: gleich lang, entgegengesetzte Richtung. Alle Vorzeichen drehen sich um.':'Spitze minus Schaft. Die gestrichelten Pfeile sind die Komponenten: so weit nach rechts, so weit nach oben.'};
  drag(fig,(n,x,y)=>{const g=grid(o),p=[Math.max(o.x0,Math.min(o.x1,Math.round(g.ix(x)))),Math.max(o.y0,Math.min(o.y1,Math.round(g.iy(y))))],Pn=n==='A'?A:B,Ot=n==='A'?B:A;
    if((p[0]!==Pn[0]||p[1]!==Pn[1])&&!(p[0]===Ot[0]&&p[1]===Ot[1])){Pn[0]=p[0];Pn[1]=p[1];draw()}});
  ctl.innerHTML='<div class="ctl"><button type="button" class="btn sec" data-rev aria-pressed="false">Gegenvektor</button></div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelector('[data-rev]').onclick=e=>{rev=!rev;e.currentTarget.setAttribute('aria-pressed',rev);draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const path=[[5,4],[8,1],[8,5],[2,6],[5,4]];let j=0;const go=()=>{if(j>=path.length-1){clk('[data-rev]');Q.wait(2000,()=>{clk('[data-rev]');done()});return}const P0=path[j],P1=path[j+1];Q.tween(1000,k=>{const nb=[Math.round(P0[0]+(P1[0]-P0[0])*k),Math.round(P0[1]+(P1[1]-P0[1])*k)];if(nb[0]!==B[0]||nb[1]!==B[1]){B[0]=nb[0];B[1]=nb[1];draw()}},()=>{j++;go()})};go();})}
/* ---------------------------------------------------------------- Rechnen mit Vektoren */
function rechnen(fig,ctl){let a=[3,1],b=[1,2],op='sum',k=2;const o={x0:-5,x1:7,y0:-4,y1:6,l:22,t:14,U:30,lab:2};
  const OPS={sum:'a + b',diff:'a − b',mult:'k · a',dot:'a · b'};
  const draw=()=>{const g=grid(o),{sx,sy}=g,O=[sx(0),sy(0)],P=v=>[sx(v[0]),sy(v[1])];let s='<svg viewBox="0 0 420 330" role="img" aria-label="Vektoren a und b, Rechnung '+OPS[op]+'">'+g.s;let eq='',help='';
    const L=(v,c,w,oo)=>arw(O[0],O[1],P(v)[0],P(v)[1],c,w,oo);
    if(op==='sum'||op==='diff'){const bb=op==='sum'?b:[-b[0],-b[1]],r=[a[0]+bb[0],a[1]+bb[1]];
      s+=L(b,NE,1.6,{d:'4 5'})+L(a,CY,3)+arw(P(a)[0],P(a)[1],P(r)[0],P(r)[1],NE,2.4)+L(r,AM,3.2,{cls:fd(.2)});
      s+=VL(P(b)[0]+12,P(b)[1]-10,'b',NE)+T((P(a)[0]+P(r)[0])/2+8,(P(a)[1]+P(r)[1])/2-4,op==='sum'?'b':'−b',{c:NE,s:14,f:'Inter',w:700});
      eq=tv(a)+(op==='sum'?'+':'-')+tv(b)+'='+tv(r);help=op==='sum'?'Pfeil b an die Spitze von a hängen. Der Pfeil vom Start zum Ende ist a + b.':'a − b ist a + (−b): den umgedrehten Pfeil b an a hängen.'}
    else if(op==='mult'){const r=[k*a[0],k*a[1]];s+=L(b,NE,1.2,{d:'2 6'})+L(r,AM,5,{cls:fd(.1)})+L(a,CY,2.6);eq=String(nf(k)).replace(',','{,}')+'\\cdot'+tv(a)+'='+tv(r);
      help=k<0?'Negatives k: Der Pfeil zeigt in die Gegenrichtung.':k===0?'0 · a ist der Nullvektor.':'k · a ist parallel zu a und |k|-mal so lang.'}
    else{const d=a[0]*b[0]+a[1]*b[1],aa=Math.atan2(a[1],a[0]),ab=Math.atan2(b[1],b[0]);s+=L(a,CY,3)+L(b,NE,2.6)+VL(P(b)[0]+12,P(b)[1]-10,'b',NE);
      if(d===0){const ua=[a[0]/Math.hypot(...a),a[1]/Math.hypot(...a)],ub=[b[0]/Math.hypot(...b),b[1]/Math.hypot(...b)],r=16;s+='<path d="M'+(O[0]+ua[0]*r)+' '+(O[1]-ua[1]*r)+' L'+(O[0]+(ua[0]+ub[0])*r)+' '+(O[1]-(ua[1]+ub[1])*r)+' L'+(O[0]+ub[0]*r)+' '+(O[1]-ub[1]*r)+'" fill="none" stroke="'+AM+'" stroke-width="2.4"/>'}
      else{let d1=aa,d2=ab,df=d2-d1;while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;const r=34,e=d1+df;s+='<path d="M'+(O[0]+r*Math.cos(d1))+' '+(O[1]-r*Math.sin(d1))+' A'+r+' '+r+' 0 0 '+(df>0?0:1)+' '+(O[0]+r*Math.cos(e))+' '+(O[1]-r*Math.sin(e))+'" fill="none" stroke="'+AM+'" stroke-width="2.4"/>'}
      eq=tv(a)+'\\cdot'+tv(b)+'='+a[0]+'\\cdot '+(b[0]<0?'('+b[0]+')':b[0])+'+'+a[1]+'\\cdot '+(b[1]<0?'('+b[1]+')':b[1])+'='+d;
      help=d>0?'Positiv: Der Winkel zwischen a und b ist spitz.':d<0?'Negativ: Der Winkel ist stumpf.':'Null: a und b stehen normal aufeinander.';s+=T(398,40,d===0?'normal':d>0?'spitz':'stumpf',{a:'end',c:AM,s:17,w:700})}
    s+=VL(P(a)[0]+14,P(a)[1]+22,'a',CY);
    s+=hd('a',P(a)[0],P(a)[1],CY);if(op!=='mult')s+=hd('b',P(b)[0],P(b)[1],NE);
    s+=T(398,290,'|a| = '+nf(Math.hypot(...a)),{a:'end',c:TX3,s:12})+(op!=='mult'?T(398,308,'|b| = '+nf(Math.hypot(...b)),{a:'end',c:TX3,s:12}):'');
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{a:a.slice(),b:b.slice(),op,k});ctl.querySelector('.ex').innerHTML=tex(eq.replace(/-(\d)/g,'-$1'),true);ctl.querySelector('.bhelp').innerHTML=help;ctl.querySelector('.kw').style.display=op==='mult'?'inline-flex':'none'};
  drag(fig,(n,x,y)=>{const g=grid(o),p=[Math.max(o.x0,Math.min(o.x1,Math.round(g.ix(x)))),Math.max(o.y0,Math.min(o.y1,Math.round(g.iy(y))))];if(!p[0]&&!p[1])return;const v=n==='a'?a:b;if(p[0]!==v[0]||p[1]!==v[1]){v[0]=p[0];v[1]=p[1];draw()}});
  ctl.innerHTML='<div class="ctl">'+seg(Object.entries(OPS),op,'data-op')+'<label class="kw b6" style="display:none;gap:8px;align-items:center">k = <input type="range" min="-2" max="3" step="0.5" value="2" data-k style="width:150px"> <span data-kv>2</span></label></div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-op]').forEach(bt=>bt.onclick=()=>{op=bt.dataset.op;press(ctl,'data-op',bt);draw()});
  ctl.querySelector('[data-k]').oninput=e=>{k=+e.target.value;ctl.querySelector('[data-kv]').textContent=nf(k);draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const bs=[[1,2],[2,1],[2,-1],[0,2],[-2,1],[-2,-1],[1,2]];steps([()=>clk('[data-op="sum"]'),()=>clk('[data-op="diff"]'),()=>{clk('[data-op="mult"]');sweep('[data-k]',-2,3,2200,0.5,()=>{})},()=>{},()=>clk('[data-op="dot"]'),...bs.map(v=>()=>{b[0]=v[0];b[1]=v[1];draw()}),()=>{inp('[data-k]',2);clk('[data-op="sum"]')}],1400,done);})}
/* ---------------------------------------------------------------- Gerade mit Parameter */
function gerade(fig,ctl){let t=1,h='keine';const Pp=[1,1],gv=[2,1],o={x0:-4,x1:9,y0:-3,y1:6,l:22,t:14,U:34,lab:2};
  const H={keine:['nur g'],schneid:['schneidend',[7,-1],[-1,2]],par:['parallel',[0,3],[4,2]],ident:['identisch',[5,3],[-2,-1]]};
  const draw=()=>{const g=grid(o),{sx,sy}=g,X=[Pp[0]+t*gv[0],Pp[1]+t*gv[1]];let s='<svg viewBox="0 0 500 336" role="img" aria-label="Gerade g, Punkt für t = '+nf(t)+'">'+g.s;
    const line=(Q,v,c,w,d)=>{const a=-30,b=30;return '<line x1="'+sx(Q[0]+a*v[0])+'" y1="'+sy(Q[1]+a*v[1])+'" x2="'+sx(Q[0]+b*v[0])+'" y2="'+sy(Q[1]+b*v[1])+'" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'};
    s+='<defs><clipPath id="gcl"><rect x="'+sx(o.x0)+'" y="'+sy(o.y1)+'" width="'+(o.x1-o.x0)*o.U+'" height="'+(o.y1-o.y0)*o.U+'"/></clipPath></defs><g clip-path="url(#gcl)">'+line(Pp,gv,NE,1.8);
    let help='';
    if(h!=='keine'){const [,Q,v]=H[h];s+=line(Q,v,h==='ident'?AM:'#7F8CA6',h==='ident'?3:2,h==='ident'?'9 7':'');s+='</g>';s+='<circle cx="'+sx(Q[0])+'" cy="'+sy(Q[1])+'" r="5" fill="'+TX3+'"/>'+T(sx(Q[0])+8,sy(Q[1])-8,'Q',{c:TX3,s:13,f:'Inter',w:700})+arw(sx(Q[0]),sy(Q[1]),sx(Q[0]+v[0]),sy(Q[1]+v[1]),'#7F8CA6',2.2);
      if(h==='schneid')s+='<circle cx="'+sx(5)+'" cy="'+sy(3)+'" r="8" fill="none" stroke="'+AM+'" stroke-width="2.6"/>'+T(sx(5)+12,sy(3)+18,'S = (5 | 3)',{c:AM,s:12,w:700})}else s+='</g>';
    for(let k=-1;k<=3;k++){const Z=[Pp[0]+k*gv[0],Pp[1]+k*gv[1]];if(Z[0]>o.x1)continue;s+='<circle cx="'+sx(Z[0])+'" cy="'+sy(Z[1])+'" r="3" fill="'+NE+'"/>'+T(sx(Z[0])+2,sy(Z[1])+17,'t='+k,{c:TX3,s:10})}
    s+=arw(sx(Pp[0]),sy(Pp[1]),sx(Pp[0]+gv[0]),sy(Pp[1]+gv[1]),CY,3.2)+T(sx(Pp[0])-8,sy(Pp[1])-8,'P',{a:'end',c:NE,s:14,f:'Inter',w:700})+VL(sx(Pp[0]+gv[0]/2)-6,sy(Pp[1]+gv[1]/2)-12,'g',CY);
    s+='<circle cx="'+sx(X[0])+'" cy="'+sy(X[1])+'" r="7" fill="'+AM+'"/>'+T(sx(X[0])+10,sy(X[1])-10,'X',{c:AM,s:14,f:'Inter',w:700});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{t,h});
    let eq='X='+tv(Pp)+'+'+String(nf(t)).replace(',','{,}')+'\\cdot'+tv(gv)+'='+tv(X);
    if(h==='keine')help=t===0?'t = 0: man steht im Startpunkt P.':t<0?'Negatives t: Man geht gegen die Richtung von '+tex('\\vec g')+' zurück.':'t gibt an, wie oft man '+tex('\\vec g')+' geht. Bei t = '+nf(t)+' landet man bei X.';
    if(h==='schneid')help='Richtungen (2 | 1) und (−1 | 2) sind keine Vielfachen. Gleichsetzen: 1 + 2t = 7 − s und 1 + t = −1 + 2s ergibt t = 2, s = 2. Schnittpunkt S = (5 | 3).';
    if(h==='par')help='(4 | 2) = 2 · (2 | 1): Richtungen parallel. Liegt Q = (0 | 3) auf g? 0 = 1 + 2t gibt t = −0,5, dann wäre y = 0,5 und nicht 3. Also parallel, nicht identisch.';
    if(h==='ident')help='(−2 | −1) = −1 · (2 | 1): Richtungen parallel. Q = (5 | 3) = P + 2 · '+tex('\\vec g')+' liegt auf g. Also identisch, obwohl der Startpunkt ein anderer ist.';
    ctl.querySelector('.ex').innerHTML=tex(eq,true);ctl.querySelector('.bhelp').innerHTML=help};
  ctl.innerHTML='<div class="ctl"><label class="b6" style="display:inline-flex;gap:8px;align-items:center">t = <input type="range" min="-2" max="3" step="0.25" value="1" data-t style="width:180px"> <span data-tv>1</span></label></div><div class="ctl">'+seg(Object.entries(H).map(([k,v])=>[k,v[0]]),h,'data-h2')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelector('[data-t]').oninput=e=>{t=+e.target.value;ctl.querySelector('[data-tv]').textContent=nf(t);draw()};
  ctl.querySelectorAll('[data-h2]').forEach(b=>b.onclick=()=>{h=b.dataset.h2;press(ctl,'data-h2',b);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-t]',-2,3,3200,0.25,()=>Q.wait(600,()=>sweep('[data-t]',3,1,1200,0.25,done)));})}
/* ---------------------------------------------------------------- Normalvektor und Gerade */
function normal(fig,ctl){let n=[2,1];const Pp=[1,2],o={x0:-3,x1:7,y0:-2,y1:6,l:22,t:14,U:36,lab:2};
  const draw=()=>{const g=grid(o),{sx,sy}=g,r=[-n[1],n[0]],c=n[0]*Pp[0]+n[1]*Pp[1];let s='<svg viewBox="0 0 410 316" role="img" aria-label="Gerade durch P mit Normalvektor n">'+g.s;
    s+='<defs><clipPath id="ncl"><rect x="'+sx(o.x0)+'" y="'+sy(o.y1)+'" width="'+(o.x1-o.x0)*o.U+'" height="'+(o.y1-o.y0)*o.U+'"/></clipPath></defs>';
    s+='<line clip-path="url(#ncl)" x1="'+sx(Pp[0]-30*r[0])+'" y1="'+sy(Pp[1]-30*r[1])+'" x2="'+sx(Pp[0]+30*r[0])+'" y2="'+sy(Pp[1]+30*r[1])+'" stroke="'+NE+'" stroke-width="2"/>';
    const un=[n[0]/Math.hypot(...n),n[1]/Math.hypot(...n)],ur=[r[0]/Math.hypot(...r),r[1]/Math.hypot(...r)],q=.42;
    s+='<path d="M'+sx(Pp[0]+un[0]*q)+' '+sy(Pp[1]+un[1]*q)+' L'+sx(Pp[0]+(un[0]+ur[0])*q)+' '+sy(Pp[1]+(un[1]+ur[1])*q)+' L'+sx(Pp[0]+ur[0]*q)+' '+sy(Pp[1]+ur[1]*q)+'" fill="none" stroke="'+TX3+'" stroke-width="1.6"/>';
    s+=arw(sx(Pp[0]),sy(Pp[1]),sx(Pp[0]+r[0]),sy(Pp[1]+r[1]),AM,2.8)+T(sx(Pp[0]+r[0])+(r[0]>=0?8:-8),sy(Pp[1]+r[1])-8,'('+(r[0]<0?'−'+(-r[0]):r[0])+' | '+(r[1]<0?'−'+(-r[1]):r[1])+')',{a:r[0]>=0?'start':'end',c:AM,s:12,w:700});
    s+=arw(sx(Pp[0]),sy(Pp[1]),sx(Pp[0]+n[0]),sy(Pp[1]+n[1]),CY,3.2)+VL(sx(Pp[0]+n[0])+16,sy(Pp[1]+n[1])+22,'n',CY);
    s+='<circle cx="'+sx(Pp[0])+'" cy="'+sy(Pp[1])+'" r="5" fill="'+NE+'"/>'+T(sx(Pp[0])-10,sy(Pp[1])+18,'P',{a:'end',c:NE,s:14,f:'Inter',w:700})+hd('n',sx(Pp[0]+n[0]),sy(Pp[1]+n[1]),CY);
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{n:n.slice()});
    const tm=(a,v,first)=>a===0?'':(a<0?'-':first?'':'+')+(Math.abs(a)===1?'':Math.abs(a))+v;
    ctl.querySelector('.ex').innerHTML=tex('\\vec n='+tv(n)+'\\quad\\Rightarrow\\quad '+(tm(n[0],'x',true)+tm(n[1],'y',!n[0])).replace(/^\+/,'')+'='+n[0]+'\\cdot'+Pp[0]+'+'+(n[1]<0?'('+n[1]+')':n[1])+'\\cdot'+Pp[1]+'='+c,true);
    ctl.querySelector('.bhelp').innerHTML=('Kippen: ('+n[0]+' | '+n[1]+') wird zu ('+r[0]+' | '+r[1]+'), Komponenten getauscht, ein Vorzeichen geändert. Probe: '+n[0]+' · ('+r[0]+') + '+n[1]+' · ('+r[1]+') = 0. Das ist der Richtungsvektor der Geraden.').replace(/-/g,'−')};
  drag(fig,(nm,x,y)=>{const g=grid(o),p=[Math.round(g.ix(x))-Pp[0],Math.round(g.iy(y))-Pp[1]];if(!p[0]&&!p[1])return;p[0]=Math.max(-4,Math.min(5,p[0]));p[1]=Math.max(-4,Math.min(4,p[1]));if(p[0]!==n[0]||p[1]!==n[1]){n=p;draw()}});
  ctl.innerHTML='<div class="ex" style="margin-top:4px;font-size:18px"></div><div class="bhelp on"></div>';draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([[1,2],[0,2],[-1,2],[-2,1],[1,-2],[2,1]].map(v=>()=>{n=v.slice();draw()}),1100,done);})}

/* ---------------------------------------------------------------- Aufträge */
const eqv=(u,v)=>u[0]===v[0]&&u[1]===v[1];
const AUF={
 tupel:[
  {q:'Welcher Ausdruck gibt den **Umsatz am Montag in Euro**? Tippen Sie ihn unten an.',ok:s=>s.ex==='MP',no:s=>s.ex==='MDP'?'Das ist der Umsatz beider Tage.':s.ex==='MD'||s.ex==='MmD'?'Das Ergebnis ist eine Liste von Stückzahlen, kein Betrag in Euro.':s.ex==='kP'?'Das sind Preise, kein Umsatz.':'',yes:'Genau: Stück mal Preis, dann alles addiert. Heraus kommt **eine Zahl**.'},
  {q:'Welcher Ausdruck zeigt die **Preise nach einer Erhöhung um 10 %**?',ok:s=>s.ex==='kP',no:s=>s.ex==='MP'||s.ex==='MDP'?'Das ist ein Umsatz, also eine einzige Zahl.':s.ex==='MD'||s.ex==='MmD'?'Das sind Stückzahlen.':'',yes:'Richtig: Jede Komponente mal 1,1. Heraus kommt wieder eine Liste von Preisen.'},
  {q:'Bei welchem Ausdruck steht im Ergebnis eine **negative Zahl**? Was bedeutet sie?',ok:s=>s.ex==='MmD',yes:'M − D: Bei den Kipferln steht −15. Am Dienstag wurden 15 Kipferl **mehr** verkauft als am Montag.',tip:'Ein Minus entsteht nur bei einer Differenz.'}],
 pfeil:[
  {q:'Ziehen Sie $B$ so, dass $\\overrightarrow{AB}=(4\\,|\\,-2)$ wird.',ok:s=>!s.rev&&s.B[0]-s.A[0]===4&&s.B[1]-s.A[1]===-2,no:s=>!s.rev&&s.B[0]-s.A[0]===-4&&s.B[1]-s.A[1]===2?'Das ist $(-4\\,|\\,2)$, also der Pfeil von $B$ nach $A$. Spitze minus Schaft.':'',tip:'4 Kästchen nach rechts, 2 nach unten, von $A$ aus gezählt.',yes:'Genau: 4 nach rechts, 2 nach unten.'},
  {q:'Jetzt soll $\\overrightarrow{AB}=(-3\\,|\\,3)$ sein. Ziehen Sie $A$ und $B$, wie Sie wollen.',ok:s=>!s.rev&&s.B[0]-s.A[0]===-3&&s.B[1]-s.A[1]===3,tip:'Von $A$ nach $B$ soll es 3 nach links und 3 nach oben gehen. $A$ liegt also rechts unterhalb von $B$.',yes:'Richtig. Wo der Pfeil liegt, ist egal, nur Länge und Richtung zählen.'},
  {q:'Tippen Sie „Gegenvektor“. Wie ändern sich die Komponenten?',ok:s=>s.rev,yes:'Alle Vorzeichen drehen sich um: $\\overrightarrow{BA}=A-B=-\\overrightarrow{AB}$.'}],
 rechnen:[
  {q:'Wählen Sie $\\vec a+\\vec b$ und ziehen Sie $\\vec b$ so, dass $\\vec a+\\vec b=(5\\,|\\,5)$ herauskommt.',ok:s=>s.op==='sum'&&s.a[0]+s.b[0]===5&&s.a[1]+s.b[1]===5,no:s=>s.op!=='sum'?'Zuerst unten die Rechnung $a+b$ wählen.':'',tip:'$\\vec a=(3\\,|\\,1)$, also braucht $\\vec b$ noch 2 nach rechts und 4 nach oben.',yes:'Genau: Pfeile aneinanderhängen, das Ende ist $(5\\,|\\,5)$.'},
  {q:'Wählen Sie $\\vec a\\cdot\\vec b$ und stellen Sie die beiden Pfeile **normal** zueinander.',ok:s=>s.op==='dot'&&s.a[0]*s.b[0]+s.a[1]*s.b[1]===0,no:s=>s.op!=='dot'?'Zuerst unten die Rechnung $a\\cdot b$ wählen.':'',tip:'Kippen: Zu $(a_1\\,|\\,a_2)$ ist $(-a_2\\,|\\,a_1)$ normal.',yes:'Skalarprodukt 0 heißt rechter Winkel.'},
  {q:'Wählen Sie $k\\cdot\\vec a$. Bei welchem $k$ zeigt der Pfeil in die **Gegenrichtung** und ist **doppelt so lang**?',ok:s=>s.op==='mult'&&s.k===-2,no:s=>s.op==='mult'&&s.k===2?'Doppelt so lang stimmt, aber die Richtung ist noch dieselbe.':'',yes:'$k=-2$: Das Minus dreht um, die 2 verdoppelt.'}],
 gerade:[
  {q:'Schieben Sie $t$ so, dass $X=(-1\\,|\\,0)$ wird.',ok:s=>s.t===-1,no:s=>s.t===1?'Bei $t=1$ geht man einmal $\\vec g$ nach vorne. Gesucht ist ein Schritt zurück.':'',yes:'$t=-1$: einmal gegen die Richtung von $\\vec g$.'},
  {q:'Bei welchem $t$ liegt $X$ bei $(6\\,|\\,3{,}5)$?',ok:s=>s.t===2.5,tip:'Von $P=(1\\,|\\,1)$ bis $x=6$ sind es 5. Pro Schritt geht es 2 nach rechts.',yes:'$t=2{,}5$: zweieinhalb Mal $\\vec g$.'},
  {q:'Eine der Geraden $h$ ist **identisch** mit $g$, obwohl sie woanders startet. Tippen Sie sie an.',ok:s=>s.h==='ident',no:s=>s.h==='par'?'Gleiche Richtung, aber $Q$ liegt nicht auf $g$: nur parallel.':s.h==='schneid'?'Die Richtungen sind keine Vielfachen, die Geraden schneiden sich.':'',yes:'Richtungen parallel und $Q$ liegt auf $g$: identisch.'}],
 normal:[
  {q:'Ziehen Sie $\\vec n$ so, dass die Gerade $3x+y=5$ entsteht.',ok:s=>s.n[0]*1===3*s.n[1]&&s.n[1]!==0&&s.n[0]*1+s.n[1]*2===5*s.n[1],tip:'In $ax+by=c$ steht der Normalvektor vorne: $(3\\,|\\,1)$.',yes:'Der Normalvektor steht in der Gleichung vor $x$ und $y$.'},
  {q:'Machen Sie die Gerade **waagrecht**.',ok:s=>s.n[0]===0,tip:'Eine waagrechte Gerade braucht einen Normalvektor, der senkrecht nach oben oder unten zeigt.',yes:'$\\vec n=(0\\,|\\,n_2)$: In der Gleichung bleibt nur $y$ übrig.'},
  {q:'Stellen Sie $\\vec n$ so ein, dass die Gerade die Richtung $(2\\,|\\,3)$ hat.',ok:s=>2*s.n[0]+3*s.n[1]===0,tip:'Kippen Sie $(2\\,|\\,3)$: Komponenten tauschen, ein Vorzeichen ändern.',yes:'Zum Beispiel $(3\\,|\\,-2)$: Skalarprodukt mit $(2\\,|\\,3)$ ist 0.'}]
};
window.GKW=window.GKW||{};GKW.ag3={tupel,pfeil,rechnen,gerade,normal,chk:{},auf:AUF};
})();
