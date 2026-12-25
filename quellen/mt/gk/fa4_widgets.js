/* FA 4 · interaktive Abbildungen (Glascockpit-Stil). Farbregel: Cyan = Graph, Amber = Fokus (Enden, Lösungen, Extremstellen), Rest neutral. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',GRID='#16223A',AX='#3A4866';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
const nf=(v,d)=>fmt(Math.round(v*Math.pow(10,d==null?2:d))/Math.pow(10,d==null?2:d)),nt=(v,d)=>String(nf(v,d)).replace(',','{,}'),ns=(v,d)=>(v<0?'−'+nf(-v,d):String(nf(v,d)));
/* Polynome als Koeffizientenlisten [a0,a1,...] */
const mul=(p,q)=>{const r=Array(p.length+q.length-1).fill(0);p.forEach((a,i)=>q.forEach((b,j)=>r[i+j]+=a*b));return r};
const fromRoots=rs=>rs.reduce((p,r)=>mul(p,[-r,1]),[1]);
const der=p=>p.slice(1).map((a,i)=>a*(i+1));
const ev=(p,x)=>p.reduceRight((s,a)=>s*x+a,0);
const roots=(p,a,b)=>{const r=[],N=1400;let px=a,pv=ev(p,a);for(let i=1;i<=N;i++){const x=a+(b-a)*i/N,v=ev(p,x);if(pv===0)r.push(px);else if(pv*v<0){let lo=px,hi=x;for(let k=0;k<50;k++){const m=(lo+hi)/2;if(ev(p,lo)*ev(p,m)<=0)hi=m;else lo=m}r.push((lo+hi)/2)}px=x;pv=v}return r};
const axf=(l,r,t,b,X0,X1,dx,Y0,Y1,dy,lx,ly)=>{const sx=x=>l+(x-X0)*(r-l)/(X1-X0),sy=y=>b-(y-Y0)*(b-t)/(Y1-Y0);let s='';
  for(let x=X0;x<=X1+1e-9;x+=dx)s+='<line x1="'+sx(x)+'" y1="'+t+'" x2="'+sx(x)+'" y2="'+b+'" stroke="'+(Math.abs(x)<1e-9?AX:GRID)+'" stroke-width="'+(Math.abs(x)<1e-9?1.6:1)+'"/>'+T(sx(x),b+20,ns(x),{a:'middle',c:TX3,s:13});
  for(let y=Y0;y<=Y1+1e-9;y+=dy)s+='<line x1="'+l+'" y1="'+sy(y)+'" x2="'+r+'" y2="'+sy(y)+'" stroke="'+(Math.abs(y)<1e-9?AX:GRID)+'" stroke-width="'+(Math.abs(y)<1e-9?1.6:1)+'"/>'+T(l-8,sy(y)+5,ns(y),{a:'end',c:TX3,s:13});
  return {s:s+T(r,b+36,lx,{a:'end',c:TX3,s:13,f:'Inter'})+T(l+8,t+4,ly,{c:TX3,s:13,f:'Inter'}),sx,sy}};
function panel(p,X0,X1,y0,h,W,l,col,lab,marks,mx){let ys=[];for(let i=0;i<=200;i++)ys.push(ev(p,X0+(X1-X0)*i/200));let tf=v=>v;if(mx){const m0=Math.max(...ys.filter((v,i)=>Math.abs(X0+(X1-X0)*i/200)<=mx).map(Math.abs))||1,sc=0.12*m0;tf=v=>Math.asinh(v/sc);ys=ys.map(tf)}const M=Math.max(...ys.map(Math.abs))||1,sx=x=>l+(x-X0)*(W-l-10)/(X1-X0),sy=v=>y0+h/2-v/M*h*0.46;
  let s='<line x1="'+l+'" y1="'+sy(0)+'" x2="'+(W-10)+'" y2="'+sy(0)+'" stroke="'+AX+'" stroke-width="1.4"/>'+T(l-8,sy(0)+4,lab,{a:'end',c:col,s:14,f:'Inter',w:700});
  let d='';ys.forEach((v,i)=>d+=(i?'L':'M')+sx(X0+(X1-X0)*i/200).toFixed(1)+' '+sy(Math.max(-1.08*M,Math.min(1.08*M,v))).toFixed(1));s+='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="2.6"/>';
  (marks||[]).forEach(m=>s+='<circle cx="'+sx(m[0])+'" cy="'+sy(tf(ev(p,m[0])))+'" r="5.5" fill="'+m[1]+'"/>');return {s,sx,sy:v=>sy(tf(v))}}

/* ---------------------------------------------------------------- Typische Verläufe */
function grad(fig,ctl){let n=3,sg=1,seed=3,fz=0;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};let rs=[];
  const make=()=>{rs=[];let left=n;while(left>0){if(left>=2&&rnd()<0.3){rs.push(null);left-=2}else{rs.push(-2.4+4.8*rnd());left--}}};
  const poly=()=>rs.reduce((p,r)=>r===null?mul(p,[1.2,0,1]):mul(p,[-r,1]),[sg]);
  const draw=()=>{const p=poly(),W=600,H=300;const P=panel(p,-3.2,3.2,10,H-20,W,30,CY,'',null,2.6);let s='<svg viewBox="0 0 600 300" role="img" aria-label="Polynomfunktion vom Grad '+n+'">'+P.s;
    const zs=roots(p,-3.2,3.2);zs.forEach(z=>s+='<circle cx="'+P.sx(z)+'" cy="'+P.sy(0)+'" r="4.5" fill="'+NE+'"/>');
    const endL=ev(p,-3.2),endR=ev(p,3.2),arr=(x,up)=>{const y=up?34:H-34;return '<path d="M'+x+' '+(up?y+26:y-26)+' L'+x+' '+y+'" stroke="'+AM+'" stroke-width="3"/><polygon points="'+x+','+(up?y-6:y+6)+' '+(x-7)+','+(up?y+6:y-6)+' '+(x+7)+','+(up?y+6:y-6)+'" fill="'+AM+'"/>'};
    s+=arr(48,endL>0)+arr(W-28,endR>0);fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex('f(x)='+(sg<0?'-':'')+'x^{'+n+'}+\\ldots',true);
    ctl.querySelector('.bhelp').innerHTML='Grad '+n+' ist '+(n%2?'ungerade':'gerade')+': '+(n%2?'die Enden zeigen in verschiedene Richtungen':'beide Enden zeigen in dieselbe Richtung')+'. Vorzeichen '+(sg>0?'positiv':'negativ')+', also rechts '+(sg>0?'hinauf':'hinunter')+'. Dieses Beispiel hat '+zs.length+' Nullstelle'+(zs.length===1?'':'n')+' (höchstens '+n+' möglich).';GKUTIL.st(fig,{n,sg,f:fz})};
  ctl.innerHTML='<div class="ctl">'+seg([1,2,3,4,5].map(k=>[k,'Grad '+k]),n,'data-n')+seg([[1,'+'],[-1,'−']],sg,'data-s')+'<button type="button" class="btn sec" data-f>andere Form</button></div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{n=+b.dataset.n;press(ctl,'data-n',b);make();draw()});
  ctl.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sg=+b.dataset.s;press(ctl,'data-s',b);draw()});
  ctl.querySelector('[data-f]').onclick=()=>{fz++;make();draw()};make();draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const ns=[1,2,3,4,5];steps([...ns.map(n=>()=>clk('[data-n="'+n+'"]')),()=>clk('[data-s="-1"]'),()=>clk('[data-f]'),()=>clk('[data-s="1"]'),()=>clk('[data-n="3"]')],1500,done);})}

/* ---------------------------------------------------------------- Argumentwerte einer quadratischen Funktion */
function argument(fig,ctl){let w=2;const f=x=>.5*x*x-3*x+2,X0=-2,X1=7,Y0=-4,Y1=9,l=30,t=12,U=46,V=22,sx=x=>l+(x-X0)*U,sy=y=>t+(Y1-y)*V;
  const draw=()=>{let s='<svg viewBox="0 0 460 312" role="img" aria-label="Parabel und waagrechte Gerade">';
    for(let x=X0;x<=X1;x++)s+='<line x1="'+sx(x)+'" y1="'+sy(Y0)+'" x2="'+sx(x)+'" y2="'+sy(Y1)+'" stroke="'+(x?GRID:AX)+'" stroke-width="'+(x?1:1.6)+'"/>'+(x?T(sx(x),sy(0)+15,ns(x,0),{a:'middle',c:TX3,s:10}):'');
    for(let y=Y0;y<=Y1;y++)s+='<line x1="'+sx(X0)+'" y1="'+sy(y)+'" x2="'+sx(X1)+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'" stroke-width="'+(y?1:1.6)+'"/>'+(y&&y%2===0?T(sx(0)-6,sy(y)+4,ns(y,0),{a:'end',c:TX3,s:10}):'');
    let d='';for(let i=0;i<=200;i++){const x=X0+(X1-X0)*i/200;d+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(Math.min(Y1+2,f(x))).toFixed(1)}
    s+='<clipPath id="agc"><rect x="'+sx(X0)+'" y="'+sy(Y1)+'" width="'+(X1-X0)*U+'" height="'+(Y1-Y0)*V+'"/></clipPath><path clip-path="url(#agc)" d="'+d+'" fill="none" stroke="'+CY+'" stroke-width="2.8"/>';
    s+='<line x1="'+sx(X0)+'" y1="'+sy(w)+'" x2="'+sx(X1)+'" y2="'+sy(w)+'" stroke="'+NE+'" stroke-width="2"/>'+T(sx(X1)-4,sy(w)-6,'y = '+ns(w,1),{a:'end',c:NE,s:12});
    s+='<line x1="'+sx(3)+'" y1="'+sy(Y0)+'" x2="'+sx(3)+'" y2="'+sy(Y1)+'" stroke="'+TX3+'" stroke-dasharray="3 6"/>';
    const D=9-2*(2-w);let txt,help;
    if(D>1e-9){const x1=3-Math.sqrt(D),x2=3+Math.sqrt(D);[x1,x2].forEach(x=>s+='<line x1="'+sx(x)+'" y1="'+sy(w)+'" x2="'+sx(x)+'" y2="'+sy(0)+'" stroke="'+AM+'" stroke-dasharray="4 4"/><circle cx="'+sx(x)+'" cy="'+sy(w)+'" r="6" fill="'+AM+'"/>'+T(sx(x),sy(0)+(w>=0?30:-22),ns(x),{a:'middle',c:AM,s:12,w:700}));
      txt='f(x)='+nt(w,1)+'\\ \\Rightarrow\\ x_1='+nt(x1)+',\\ x_2='+nt(x2);help='Zwei Argumentwerte. Ihr Mittelwert ist immer 3, die Lage des Scheitels: ('+ns(x1)+' + '+ns(x2)+') : 2 = 3.'}
    else if(D>-1e-9){s+='<circle cx="'+sx(3)+'" cy="'+sy(w)+'" r="7" fill="'+AM+'"/>';txt='f(x)='+nt(w,1)+'\\ \\Rightarrow\\ x=3';help='Genau ein Argumentwert: Die Linie berührt den Scheitel.'}
    else{txt='f(x)='+nt(w,1)+'\\ \\text{hat keine Lösung}';help='Die Linie liegt unter dem Scheitel. Kein x hat diesen Funktionswert.'}
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex(txt,true);ctl.querySelector('.bhelp').innerHTML=help;GKUTIL.st(fig,{w,m:w>-2.5+1e-9?2:Math.abs(w+2.5)<1e-9?1:0})};
  ctl.innerHTML='<div class="ctl"><label class="b6" style="display:inline-flex;gap:8px;align-items:center">w = <input type="range" min="-4" max="5" step="0.5" value="2" data-w style="width:200px"> <span data-wv>2</span></label></div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelector('[data-w]').oninput=e=>{w=+e.target.value;ctl.querySelector('[data-wv]').textContent=ns(w,1);draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-w]',-4,5,3600,0.5,()=>sweep('[data-w]',5,2,1200,0.5,done));})}

/* ---------------------------------------------------------------- NEW: f, f′, f″ */
function neu(fig,ctl){let n=4;const R={2:[-2,2],3:[-2.5,0,2],4:[-2.6,-1,0.8,2.4],5:[-2.8,-1.6,0,1.4,2.6]};
  const draw=()=>{const p=fromRoots(R[n]),p1=der(p),p2=der(p1),X0=-3.2,X1=3.2,W=600,ex=roots(p1,X0,X1),we=roots(p2,X0,X1);
    let s='<svg viewBox="0 0 600 420" role="img" aria-label="Funktion vom Grad '+n+' mit erster und zweiter Ableitung">';
    const A=panel(p,X0,X1,6,150,W,40,CY,'f',ex.map(x=>[x,AM]).concat(we.map(x=>[x,NE]))),B=panel(p1,X0,X1,166,120,W,40,AM,'f′',ex.map(x=>[x,AM])),C=panel(p2,X0,X1,292,120,W,40,NE,'f″',we.map(x=>[x,NE]));
    ex.forEach(x=>s+='<line x1="'+A.sx(x)+'" y1="'+A.sy(ev(p,x))+'" x2="'+A.sx(x)+'" y2="'+B.sy(0)+'" stroke="'+AM+'" stroke-dasharray="4 4" opacity=".7"/>');
    we.forEach(x=>s+='<line x1="'+A.sx(x)+'" y1="'+A.sy(ev(p,x))+'" x2="'+A.sx(x)+'" y2="'+C.sy(0)+'" stroke="'+NE+'" stroke-dasharray="2 5" opacity=".6"/>');
    s+=A.s+B.s+C.s;fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML='<table class="b6" style="border-collapse:collapse;font-size:15px"><tr><td style="padding:3px 12px"></td><td style="padding:3px 8px;color:var(--tx3)">hier</td><td style="padding:3px 8px;color:var(--tx3)">max.</td><td style="padding:3px 8px;color:var(--tx3)">mind.</td></tr>'+
      [['Nullstellen',R[n].length,n,n%2?1:0],['Extremstellen',ex.length,n-1,n%2?0:1],['Wendestellen',we.length,n-2,n%2&&n>=3?1:0]].map(r=>'<tr><td style="padding:3px 8px 3px 0">'+r[0]+'</td>'+r.slice(1).map(v=>'<td style="padding:3px 8px;text-align:center;border-left:1px solid var(--line)">'+v+'</td>').join('')+'</tr>').join('')+'</table>';
    ctl.querySelector('.bhelp').innerHTML='NEW: f′ hat Grad '+(n-1)+', also höchstens '+(n-1)+' Nullstellen. Das sind die Extremstellen von f (amber). f″ hat Grad '+(n-2)+', ihre Nullstellen sind die Wendestellen (hell).';GKUTIL.st(fig,{n})};
  ctl.innerHTML='<div class="ctl">'+seg([2,3,4,5].map(k=>[k,'Grad '+k]),n,'data-n')+'</div><div class="ex" style="margin-top:10px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{n=+b.dataset.n;press(ctl,'data-n',b);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([2,3,4,5,3].map(n=>()=>clk('[data-n="'+n+'"]')),1800,done);})}

/* ---------------------------------------------------------------- Gleiche Werte: Wo liegt der Tiefpunkt? (FA 4.2) */
function gradtab(fig,ctl){let g=2,m=1,q=0;
  const draw=()=>{const p=(5-m)/4,Q=g===3?q:0,f=x=>5+x*(x-4)*(p+Q*(x-2)),A=axf(52,606,18,238,-1,5,1,-6,10,2,'','f(x)'),{sx,sy}=A;let xm=0,ym=1e9;for(let i=1;i<400;i++){const x=i/100,y=f(x);if(y<ym){ym=y;xm=x}}
    let s='<svg viewBox="0 0 640 336" role="img" aria-label="Graph und Wertetabelle"><defs><clipPath id="gtc"><rect x="52" y="18" width="554" height="220"/></clipPath></defs>'+A.s,d='';for(let i=0;i<=240;i++){const x=-1+6*i/240;d+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(Math.max(-30,Math.min(40,f(x)))).toFixed(1)}
    s+='<path clip-path="url(#gtc)" d="'+d+'" fill="none" stroke="'+CY+'" stroke-width="3"/><line x1="'+sx(0)+'" y1="'+sy(5)+'" x2="'+sx(4)+'" y2="'+sy(5)+'" stroke="'+NE+'" stroke-dasharray="4 5"/>';
    [0,4].forEach(x=>s+='<circle cx="'+sx(x)+'" cy="'+sy(5)+'" r="7" fill="'+NE+'"/>');s+='<line x1="'+sx(xm)+'" y1="'+sy(ym)+'" x2="'+sx(xm)+'" y2="238" stroke="'+AM+'" stroke-dasharray="4 5"/><circle cx="'+sx(xm)+'" cy="'+sy(ym)+'" r="8" fill="'+AM+'"/>'+T(sx(xm)+12,sy(ym)+20,'tiefster Punkt bei '+nf(xm,1),{c:AM,s:14,w:700});
    s+='<rect x="52" y="272" width="554" height="60" rx="10" fill="rgba(255,255,255,.04)"/>'+T(64,296,'x',{c:TX3,s:15})+T(64,322,'f(x)',{c:TX3,s:15});for(let x=0;x<=4;x++){const y=f(x);s+=T(160+x*98,296,x,{a:'middle',c:NE,s:15})+T(160+x*98,322,ns(y,2),{a:'middle',c:y<0?'#FF8A7A':NE,s:16,w:700})}
    fig.innerHTML=s+'</svg>';let nz=0;for(let i=0;i<400;i++)if(f(i/100)*f((i+1)/100)<0)nz++;
    ctl.querySelector('.bhelp').innerHTML=g===2?'Grad 2: Gleiche Werte bei 0 und 4, also liegt der Scheitel genau in der Mitte bei 2.'+(nz===2?' Das Vorzeichen wechselt zweimal: zwei Nullstellen.':''):'Grad 3: Die Werte bei 0 und 4 sind gleich, der tiefste Punkt dazwischen liegt bei '+nf(xm,2)+'. Die Symmetrie gilt hier nicht.';
    ctl.querySelector('[data-w3]').style.display=g===3?'':'none';GKUTIL.st(fig,{g,m,q:Q,xm,nz})};
  ctl.innerHTML='<div class="ctl">'+seg([[2,'Grad 2'],[3,'Grad 3']],2,'data-g')+'</div><div class="ctl"><label class="b6" style="display:inline-flex;gap:8px;align-items:center">f(2) = <input type="range" min="-4" max="4" step="1" value="1" data-m> <span data-mv>1</span></label></div><div class="ctl" data-w3><label class="b6" style="display:inline-flex;gap:8px;align-items:center">Form <input type="range" min="-1" max="1" step="0.25" value="0" data-q> <span></span></label></div><div class="bhelp on"></div>';
  const G=v=>{g=v;if(v===3&&!q){q=.5;ctl.querySelector('[data-q]').value=.5}press(ctl,'data-g',ctl.querySelector('[data-g="'+v+'"]'));draw()},M=v=>{m=v;ctl.querySelector('[data-m]').value=v;ctl.querySelector('[data-mv]').textContent=ns(v);draw()},Qq=v=>{q=v;ctl.querySelector('[data-q]').value=v;draw()};
  ctl.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>G(+b.dataset.g));ctl.querySelector('[data-m]').oninput=e=>M(+e.target.value);ctl.querySelector('[data-q]').oninput=e=>Qq(+e.target.value);draw();
  GKUTIL.play(fig,ctl,(U,done)=>{G(2);U.tween(2600,k=>M(Math.round(4-8*k)),()=>{M(1);U.wait(700,()=>{G(3);U.tween(2600,k=>Qq(Math.round((-1+2*k)*4)/4),()=>U.wait(900,()=>{Qq(0);G(2);q=0;done()}))})})})}

window.GKW=window.GKW||{};const AUF={
 gradtab:[
  {q:'Grad 2: Schieben Sie $f(2)$ ganz nach unten und wieder hinauf. Wandert die Stelle des Tiefpunkts?',ok:s=>s.g===2&&s.m<=-2,yes:'Sie bleibt bei 2. Bei Grad 2 ist die Parabel symmetrisch, und 2 liegt genau zwischen 0 und 4.'},
  {q:'Wechseln Sie zu **Grad 3** und schieben Sie den tiefsten Punkt **rechts von 2,4**.',ok:s=>s.g===3&&s.xm>2.4,tip:'Mit dem Regler „Form“.',yes:'Dieselben Werte bei 0 und 4, trotzdem liegt der tiefste Punkt nicht in der Mitte. Die Symmetrie gilt nur bei Grad 2.'},
  {q:'Zurück zu **Grad 2**: Stellen Sie $f(2)$ so ein, dass es zwischen 0 und 4 **zwei Nullstellen** gibt.',ok:s=>s.g===2&&s.nz===2,tip:'In der Tabelle muss ein negativer Wert stehen.',yes:'Plus, minus, plus: Zwischen zwei Werten mit verschiedenem Vorzeichen liegt eine Nullstelle.'}],
 grad:[
  {q:'Stellen Sie einen Grad ein, bei dem **beide Enden nach oben** zeigen.',ok:s=>s.n%2===0&&s.sg===1,yes:'Gerader Grad, positives Vorzeichen: beide Enden oben.'},
  {q:'Jetzt soll der Graph **von links oben nach rechts unten** verlaufen.',ok:s=>s.n%2===1&&s.sg===-1,yes:'Ungerader Grad mit negativem Vorzeichen vor der höchsten Potenz.'},
  {q:'Wählen Sie **Grad 4** und tippen Sie ein paarmal auf „andere Form“. Wie viele Bögen gibt es höchstens?',ok:s=>s.n===4&&s.f>=2,yes:'Höchstens 3 Bögen, also $n-1$ Extremstellen. Manche Formen haben nur einen.'}],
 argument:[
  {q:'Stellen Sie $w$ so ein, dass es **keinen** Argumentwert gibt.',ok:s=>s.m===0,yes:'Unter dem Scheitel gibt es kein $x$ mit diesem Funktionswert.'},
  {q:'Jetzt soll es **genau einen** Argumentwert geben.',ok:s=>s.m===1,tip:'Die Linie muss den Scheitel gerade berühren.',yes:'Nur der Scheitel bei $x=3$ hat diesen Wert.'},
  {q:'Stellen Sie **w = 5** ein und lesen Sie beide Argumentwerte ab.',ok:s=>s.w===5,yes:'Beide liegen gleich weit links und rechts vom Scheitel bei 3.'}],
 new:[
  {q:'Wählen Sie **Grad 2**. Wie viele Wendestellen hat die Funktion?',ok:s=>s.n===2,yes:'Keine: Bei Grad 2 ist f″ eine Konstante und hat keine Nullstelle.'},
  {q:'Bei welchem Grad hat $f$ **sicher eine Wendestelle**? Wählen Sie einen.',ok:s=>s.n===3||s.n===5,no:s=>s.n===2?'Bei Grad 2 ist f″ eine Konstante, es gibt keine Wendestelle.':s.n===4?'Bei Grad 4 hat f″ Grad 2 und muss keine Nullstelle haben.':'',yes:'Ungerader Grad ab 3: f″ hat ungeraden Grad und damit sicher eine Nullstelle.'}]};
GKW.fa4={grad,gradtab,argument,new:neu,chk:{},auf:AUF};
})();
