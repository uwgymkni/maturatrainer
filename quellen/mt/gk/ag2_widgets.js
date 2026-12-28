/* AG 2 · interaktive Abbildungen (Glascockpit-Stil). Farbregel: Cyan = Hauptgraph, Amber = Lösung oder Fokus, Rest neutral. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',GRID='#16223A',AX='#3A4866',CO='#FF8A7A',GN='#7BE0A4';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
const nf=v=>fmt(Math.round(v*1000)/1000);const nt=v=>String(nf(v)).replace(',','{,}');const ns=v=>(v<0?'−'+nf(-v):String(nf(v)));
const rng=(lab,k,min,max,st,val,w)=>'<label class="b6" style="display:inline-flex;gap:8px;align-items:center;margin-right:14px">'+lab+' = <input type="range" min="'+min+'" max="'+max+'" step="'+st+'" value="'+val+'" data-r="'+k+'" style="width:'+(w||150)+'px"> <span data-rv="'+k+'" style="min-width:34px">'+ns(val)+'</span></label>';
function grid(o){const {x0,x1,y0,y1,l,t,U}=o,V=o.V||U,sx=x=>l+(x-x0)*U,sy=y=>t+(y1-y)*V;let s='';
  for(let x=x0;x<=x1;x++)s+='<line x1="'+sx(x)+'" y1="'+sy(y0)+'" x2="'+sx(x)+'" y2="'+sy(y1)+'" stroke="'+(x===0?AX:GRID)+'" stroke-width="'+(x===0?1.6:1)+'"/>';
  for(let y=y0;y<=y1;y++)s+='<line x1="'+sx(x0)+'" y1="'+sy(y)+'" x2="'+sx(x1)+'" y2="'+sy(y)+'" stroke="'+(y===0?AX:GRID)+'" stroke-width="'+(y===0?1.6:1)+'"/>';
  for(let x=x0;x<=x1;x++)if(x&&x%o.lab===0)s+=T(sx(x),sy(0)+15,ns(x),{a:'middle',c:TX3,s:10});
  for(let y=y0;y<=y1;y++)if(y&&y%o.lab===0)s+=T(sx(0)-6,sy(y)+4,ns(y),{a:'end',c:TX3,s:10});
  const clip='<clipPath id="'+o.id+'"><rect x="'+sx(x0)+'" y="'+sy(y1)+'" width="'+(x1-x0)*U+'" height="'+(y1-y0)*V+'"/></clipPath>';
  const path=(f,c,w,d)=>{let p='';for(let i=0;i<=240;i++){const x=x0+(x1-x0)*i/240,y=f(x);if(!isFinite(y))continue;p+=(p?'L':'M')+sx(x).toFixed(1)+' '+sy(Math.max(y0-50,Math.min(y1+50,y))).toFixed(1)}return '<path clip-path="url(#'+o.id+')" d="'+p+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'};
  return {s:'<defs>'+clip+'</defs>'+s,sx,sy,path}}

/* ---------------------------------------------------------------- Prozentkette */
function formel(fig,ctl){let ch=[0.7,1.2];const ST=[['−30 %',0.7],['+20 %',1.2],['−10 %',0.9],['+5 %',1.05],['−50 %',0.5]];
  const draw=()=>{const n=ch.length,W=640,gap=n?Math.min(150,(W-120)/n):0,x0=n?(W-gap*n)/2:W/2,Y=96;let v=100,s='<svg viewBox="0 0 640 180" role="img" aria-label="Kette von Prozentänderungen">';
    const node=(x,val,lab,c)=>'<circle cx="'+x+'" cy="'+Y+'" r="32" fill="'+(c===AM?'rgba(255,181,71,.16)':'rgba(92,225,230,.08)')+'" stroke="'+c+'" stroke-width="2"/>'+T(x,Y+6,nf(val),{a:'middle',c:c===AM?'#FFE2B3':NE,s:17,w:700})+T(x,Y+56,lab,{a:'middle',c:c,s:17,f:'Inter',w:700});
    s+=node(x0,v,'N',CY);ch.forEach((f,i)=>{const xa=x0+gap*i+32,xb=x0+gap*(i+1)-32;s+='<line x1="'+xa+'" y1="'+Y+'" x2="'+(xb-8)+'" y2="'+Y+'" stroke="'+NE+'" stroke-width="2"/><polygon points="'+xb+','+Y+' '+(xb-10)+','+(Y-5)+' '+(xb-10)+','+(Y+5)+'" fill="'+NE+'"/>'+T((xa+xb)/2,Y-14,'· '+nf(f),{a:'middle',c:NE,s:16});
      v*=f;s+=node(x0+gap*(i+1),v,i===n-1?'P':'',i===n-1?AM:'#3A4866')});
    s+=T(320,26,'Probe mit N = 100',{a:'middle',c:TX3,s:12,f:'Inter'});fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{ch:ch.slice()});
    const F=ch.reduce((a,b)=>a*b,1),add=ch.reduce((a,f)=>a+(f-1)*100,0);
    ctl.querySelector('.ex').innerHTML=n?tex('P=N'+ch.map(f=>'\\cdot '+nt(f)).join('')+'='+nt(F)+'\\cdot N\\qquad N=\\frac{P}{'+nt(F)+'}',true):tex('P=N',true);
    ctl.querySelector('.bhelp').innerHTML=n<2?'Jede Änderung ist ein Faktor. Fügen Sie eine zweite hinzu.':'Gesamtfaktor '+nf(F)+', also '+(F>=1?'plus ':'minus ')+nf(Math.abs(F-1)*100)+' %. Wer die Prozente addiert, bekommt '+(add>=0?'plus ':'minus ')+nf(Math.abs(add))+' %'+(Math.abs(add-(F-1)*100)>1e-9?', und das ist falsch.':'. Hier stimmt das zufällig.')};
  ctl.innerHTML='<div class="ctl">'+ST.map(s=>'<button type="button" class="btn sec" data-f="'+s[1]+'">'+s[0]+'</button>').join('')+'<button type="button" class="btn sec" data-u>Rückgängig</button></div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{if(ch.length<5){ch.push(+b.dataset.f);draw()}});ctl.querySelector('[data-u]').onclick=()=>{ch.pop();draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const fs=[...ctl.querySelectorAll('[data-f]')];steps([...fs.slice(0,3).map(b=>()=>b.click()),()=>clk('[data-u]'),()=>clk('[data-u]'),()=>clk('[data-u]')],1600,done);})}

/* ---------------------------------------------------------------- Lösungsfälle a·x = b */
function linfall(fig,ctl){let a=1.5,b=3;const o={x0:-6,x1:6,y0:-5,y1:5,l:20,t:12,U:30,lab:2,id:'lfc'};
  const draw=()=>{const g=grid(o);let s='<svg viewBox="0 0 400 324" role="img" aria-label="Gerade y = a x und waagrechte Gerade y = b">'+g.s,txt,help;
    const same=a===0&&b===0;s+=g.path(()=>b,same?AM:NE,same?5:2)+g.path(x=>a*x,CY,2.6,same?'8 7':'');
    if(a!==0){const x=b/a;if(x>=o.x0&&x<=o.x1)s+='<line x1="'+g.sx(x)+'" y1="'+g.sy(b)+'" x2="'+g.sx(x)+'" y2="'+g.sy(0)+'" stroke="'+AM+'" stroke-dasharray="4 4"/><circle cx="'+g.sx(x)+'" cy="'+g.sy(b)+'" r="6" fill="'+AM+'"/><circle cx="'+g.sx(x)+'" cy="'+g.sy(0)+'" r="4" fill="'+AM+'"/>';
      txt=nt(a)+'\\cdot x='+nt(b)+'\\ \\Rightarrow\\ x=\\frac{'+nt(b)+'}{'+nt(a)+'}='+nt(x);help='Genau eine Lösung: '+(x>=0?'nach ':'vor ')+nf(Math.abs(x))+' Wochen. Die Geraden schneiden sich einmal.'}
    else if(b!==0){txt='0\\cdot x='+nt(b)+'\\ \\Rightarrow\\ 0='+nt(b)+'\\ \\text{(falsch)}';help='a = 0: Das Konto ändert sich nie, '+ns(b)+' € werden also nie erreicht. Parallele Geraden, keine Lösung.'}
    else{txt='0\\cdot x=0\\ \\Rightarrow\\ 0=0\\ \\text{(wahr)}';help='a = 0 und b = 0: Das Konto bleibt gleich, und genau das ist gefragt. Es stimmt immer: Jede Zahl ist eine Lösung.'}
    s+=T(392,22,'y = a · x',{a:'end',c:CY,s:12})+T(392,40,'y = b',{a:'end',c:NE,s:12});fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{a,b});ctl.querySelector('.ex').innerHTML=tex(txt,true);ctl.querySelector('.bhelp').innerHTML=help};
  ctl.innerHTML='<div class="ctl">'+rng('a','a',-2,2,0.5,a)+rng('b','b',-4,4,1,b)+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const v=+r.value;if(r.dataset.r==='a')a=v;else b=v;ctl.querySelector('[data-rv="'+r.dataset.r+'"]').textContent=ns(v);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-r="a"]',1.5,0,1600,0.5,()=>sweep('[data-r="b"]',3,0,1400,1,()=>Q.wait(1200,()=>sweep('[data-r="b"]',0,3,900,1,()=>sweep('[data-r="a"]',0,1.5,900,0.5,done)))));})}

/* ---------------------------------------------------------------- Quadratische Gleichung */
function quadrat(fig,ctl){let p=2,q=-3;const o={x0:-7,x1:7,y0:-7,y1:9,l:20,t:12,U:26,V:18,lab:2,id:'qdc'};
  const draw=()=>{const g=grid(o),D=p*p/4-q;let s='<svg viewBox="0 0 404 316" role="img" aria-label="Seil als Parabel y = x² + p x + q über dem Wasser">'+g.s+'<rect x="'+g.sx(o.x0)+'" y="'+g.sy(0)+'" width="'+(g.sx(o.x1)-g.sx(o.x0))+'" height="'+(g.sy(o.y0)-g.sy(0))+'" fill="#2F6FB5" opacity=".28"/>'+T(g.sx(o.x1)-6,g.sy(o.y0)-8,'Wasser',{a:'end',c:'#8FB8E8',s:12,f:'Inter'})+g.path(x=>x*x+p*x+q,CY,2.8);let txt,help;
    const tx='x^2'+(p?(p>0?'+':'-')+(Math.abs(p)===1?'':Math.abs(p))+'x':'')+(q?(q>0?'+':'-')+Math.abs(q):'')+'=0';
    if(D>1e-9){const r=Math.sqrt(D),x1=-p/2-r,x2=-p/2+r;[x1,x2].forEach(x=>{if(x>=o.x0&&x<=o.x1)s+='<circle cx="'+g.sx(x)+'" cy="'+g.sy(0)+'" r="6" fill="'+AM+'"/>'});
      txt=tx+'\\quad\\left(\\tfrac{p}{2}\\right)^2-q='+nt(D)+'>0\\quad x_{1,2}='+nt(-p/2)+'\\pm\\sqrt{'+nt(D)+'}';help='Positiv unter der Wurzel: zwei Lösungen, '+nf(x1)+' und '+nf(x2)+'. Die Parabel schneidet die x-Achse zweimal.'}
    else if(Math.abs(D)<=1e-9){s+='<circle cx="'+g.sx(-p/2)+'" cy="'+g.sy(0)+'" r="7" fill="'+AM+'"/>';txt=tx+'\\quad\\left(\\tfrac{p}{2}\\right)^2-q=0\\quad x='+nt(-p/2);help='Null unter der Wurzel: genau eine Lösung. Der Scheitel liegt auf der x-Achse.'}
    else{txt=tx+'\\quad\\left(\\tfrac{p}{2}\\right)^2-q='+nt(D)+'<0';help='Negativ unter der Wurzel: keine reelle Lösung. Die Parabel liegt ganz über der x-Achse.';s+='<circle cx="'+g.sx(-p/2)+'" cy="'+g.sy(-D)+'" r="5" fill="none" stroke="'+AM+'" stroke-width="2"/>'}
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{p,q,D});ctl.querySelector('.ex').innerHTML=tex(txt,true);ctl.querySelector('.bhelp').innerHTML=help};
  ctl.innerHTML='<div class="ctl">'+rng('p','p',-6,6,1,p)+rng('q','q',-6,9,1,q)+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const v=+r.value;if(r.dataset.r==='p')p=v;else q=v;ctl.querySelector('[data-rv="'+r.dataset.r+'"]').textContent=ns(v);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-r="q"]',-3,9,3200,1,()=>Q.wait(600,()=>sweep('[data-r="q"]',9,-3,1600,1,done)));})}

/* ---------------------------------------------------------------- Lineare Ungleichung */
function ungl(fig,ctl){const U=[
  {n:'2x − 3 < 5',f:x=>2*x-3<5,st:[['2x-3<5',''],['2x<8','+3'],['x<4',':2']],b:4,up:false,strict:true},
  {n:'−3x + 4 ≤ 10',f:x=>-3*x+4<=10,st:[['-3x+4\\le 10',''],['-3x\\le 6','-4'],['x\\ge -2',':(-3)\\ \\text{dreht das Zeichen}']],b:-2,up:true,strict:false},
  {n:'5 − x ≥ 2x − 4',f:x=>5-x>=2*x-4,st:[['5-x\\ge 2x-4',''],['9\\ge 3x','+x+4'],['3\\ge x',':3'],['x\\le 3','\\text{von rechts gelesen}']],b:3,up:false,strict:false}];let k=1,step=0,tx=0;
  const draw=()=>{const u=U[k],X0=-6,X1=6,l=30,r=610,sx=x=>l+(x-X0)*(r-l)/(X1-X0),Y=70,done=step>=u.st.length-1;let s='<svg viewBox="0 0 640 140" role="img" aria-label="Zahlengerade mit Lösungsmenge">';
    if(done){const xe=u.up?r:l;s+='<line x1="'+sx(u.b)+'" y1="'+Y+'" x2="'+xe+'" y2="'+Y+'" stroke="'+AM+'" stroke-width="8" stroke-linecap="round" opacity=".85"/>'}
    s+='<line x1="'+(l-10)+'" y1="'+Y+'" x2="'+(r+10)+'" y2="'+Y+'" stroke="'+NE+'" stroke-width="1.6"/>';for(let x=X0;x<=X1;x++)s+='<line x1="'+sx(x)+'" y1="'+(Y-6)+'" x2="'+sx(x)+'" y2="'+(Y+6)+'" stroke="'+NE+'"/>'+T(sx(x),Y+28,ns(x),{a:'middle',c:TX3,s:15});
    if(done)s+='<circle cx="'+sx(u.b)+'" cy="'+Y+'" r="8" fill="'+(u.strict?'#0A1120':AM)+'" stroke="'+AM+'" stroke-width="3"/>';
    const ok=u.f(tx);s+='<line x1="'+sx(tx)+'" y1="'+(Y-34)+'" x2="'+sx(tx)+'" y2="'+(Y-10)+'" stroke="'+CY+'" stroke-width="2.4"/><circle cx="'+sx(tx)+'" cy="'+(Y-38)+'" r="5" fill="'+CY+'"/>'+T(sx(tx),Y-50,'x = '+ns(tx)+(ok?'  ✓':'  ✗'),{a:'middle',c:ok?GN:CO,s:17,w:700});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{k,step,tx,done});
    ctl.querySelector('.ex').innerHTML=u.st.slice(0,step+1).map((z,i)=>'<div style="display:flex;gap:18px;align-items:baseline;'+(i===step?'':'opacity:.55')+'">'+tex(z[0])+(z[1]?'<span style="color:var(--tx3);font-size:15px">'+tex('\\left|\\ '+z[1]+'\\right.')+'</span>':'')+'</div>').join('');
    ctl.querySelector('[data-n]').textContent=done?'Von vorn':'Nächster Schritt';
    ctl.querySelector('.bhelp').innerHTML='Testzahl '+ns(tx)+' in die ursprüngliche Ungleichung eingesetzt: '+(ok?'erfüllt.':'nicht erfüllt.')+(done?(ok?' Sie liegt im markierten Bereich.':' Sie liegt außerhalb des markierten Bereichs.'):'')};
  ctl.innerHTML='<div class="ctl">'+seg(U.map((u,i)=>[i,u.n]),k,'data-u')+'</div><div class="ctl"><button type="button" class="btn sec" data-n>Nächster Schritt</button>'+rng('Testzahl x','t',-6,6,0.5,0,180)+'</div><div class="ex" style="margin-top:10px;font-size:18px;display:grid;gap:6px;justify-items:center;justify-content:center"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{k=+b.dataset.u;step=0;press(ctl,'data-u',b);draw()});
  ctl.querySelector('[data-n]').onclick=()=>{step=step>=U[k].st.length-1?0:step+1;draw()};
  ctl.querySelector('[data-r="t"]').oninput=e=>{tx=+e.target.value;ctl.querySelector('[data-rv="t"]').textContent=ns(tx);draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([()=>clk('[data-n]'),()=>clk('[data-n]'),()=>clk('[data-n]'),()=>clk('[data-n]'),()=>sweep('[data-r="t"]',-6,6,2400,0.5,()=>{})],1800,()=>Q.wait(2400,done));})}

/* ---------------------------------------------------------------- Gleichungssystem mit Parametern */
function lgs(fig,ctl){let a=2,c=3;const o={x0:-6,x1:6,y0:-6,y1:8,l:20,t:12,U:28,V:20,lab:2,id:'lgc'};
  const draw=()=>{const g=grid(o),det=-3*a-30;let s='<svg viewBox="0 0 380 312" role="img" aria-label="Zwei Geraden des Gleichungssystems">'+g.s,txt,help;
    const same=det===0&&c===-6;s+=g.path(x=>(5*x-c)/3,same?AM:NE,same?5:2.2)+g.path(x=>(12-a*x)/6,CY,2.6,same?'8 7':'');
    if(det!==0){const x=(12*-3-6*c)/det,y=(a*c-5*12)/det;if(x>=o.x0&&x<=o.x1&&y>=o.y0&&y<=o.y1)s+='<circle cx="'+g.sx(x)+'" cy="'+g.sy(y)+'" r="6" fill="'+AM+'"/>';
      txt='\\text{eine Lösung: }(x\\,|\\,y)=('+nt(x)+'\\,|\\,'+nt(y)+')';help='Die Geraden schneiden sich. Das System hat genau eine Lösung.'}
    else if(!same){txt='\\text{II}\\cdot(-2):\\ -10x+6y='+nt(-2*c)+'\\neq 12';help='Für a = −10 sind die Geraden parallel. Die rechten Seiten passen nicht zusammen: keine Lösung.'}
    else{txt='\\text{II}\\cdot(-2):\\ -10x+6y=12\\ =\\ \\text{I}';help='a = −10 und c = −6: Gleichung II mal −2 ergibt genau Gleichung I. Beide Geraden fallen zusammen, unendlich viele Lösungen.'}
    s+=T(372,22,'I: a·x + 6y = 12',{a:'end',c:CY,s:11})+T(372,38,'II: 5x − 3y = c',{a:'end',c:NE,s:11});fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{a,c});ctl.querySelector('.ex').innerHTML=tex(txt,true);ctl.querySelector('.bhelp').innerHTML=help};
  ctl.innerHTML='<div class="ctl">'+rng('a','a',-20,10,1,a,180)+rng('c','c',-10,10,1,c,160)+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const v=+r.value;if(r.dataset.r==='a')a=v;else c=v;ctl.querySelector('[data-rv="'+r.dataset.r+'"]').textContent=ns(v);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);sweep('[data-r="a"]',2,-8,2600,1,()=>Q.wait(500,()=>sweep('[data-r="c"]',3,-4,1600,1,()=>Q.wait(500,()=>{sweep('[data-r="a"]',-8,2,1400,1,()=>{});sweep('[data-r="c"]',-4,3,1400,1,done)}))));})}

/* ---------------------------------------------------------------- Term-Check Küchenaktion */
function kueche(str){const raw=String(str||'');if(!raw.trim())return [0,'Noch keine Formel eingetragen.'];const f=GKUTIL.ev(raw,['p']);if(!f)return [0,'Die Formel kann ich nicht lesen. Verwenden Sie P. Nenner gehören in Klammern.'];const t=f({p:9});
  if(Math.abs(t-10)<1e-6)return [1,'Richtig: N = P / 0,9.'];if(Math.abs(t-8.1)<1e-6)return [0,'Das ist der Weg von N zu P. Gesucht ist der Rückweg: durch 0,75 und durch 1,2.'];
  if(Math.abs(t-9/0.95)<1e-6)return [0,'Prozente darf man nicht addieren: 0,75 · 1,2 = 0,9.'];if(Math.abs(t-9*1.25/1.2)<1e-6||Math.abs(t-9*1.25*0.8)<1e-6)return [0,'Minus 25 % macht man nicht mit plus 25 % rückgängig. Dividieren Sie durch 0,75.'];return [0,'Noch nicht. Testen Sie: N = 100 € ergibt welches P?']}

const AUF={
 formel:[
  {q:'Hängen Sie **−50 %** an.',ok:s=>s.ch.length===3&&s.ch[0]===0.7&&s.ch[1]===1.2&&s.ch[2]===0.5,yes:'0,7 · 1,2 · 0,5 = 0,42, also minus 58 %. Prozente werden als Faktoren multipliziert, nicht addiert.'},
  {q:'Bauen Sie die Kette **zweimal −30 %**.',ok:s=>s.ch.length===2&&s.ch[0]===0.7&&s.ch[1]===0.7,tip:'Mit „Rückgängig“ zuerst alles entfernen.',yes:'0,7 · 0,7 = 0,49: minus 51 %. Die zweiten 30 % gehen vom schon kleineren Preis weg.'},
  {q:'Jetzt **zuerst +20 %, dann −30 %**.',ok:s=>s.ch.length===2&&s.ch[0]===1.2&&s.ch[1]===0.7,yes:'Wieder 84. Beim Multiplizieren ist die Reihenfolge egal.'}],
 linfall:[
  {q:'Stellen Sie a so ein, dass die Gleichung **keine Lösung** hat.',ok:s=>s.a===0&&s.b!==0,yes:'a = 0: Links steht 0, rechts nicht. Die beiden Geraden sind parallel.'},
  {q:'Jetzt **unendlich viele Lösungen**.',ok:s=>s.a===0&&s.b===0,no:s=>s.a!==0?'Dafür muss a wieder 0 sein.':'',yes:'0 · x = 0 stimmt für jedes x. Beide Geraden sind die x-Achse.'},
  {q:'Machen Sie die Lösung **x = −2**.',ok:s=>s.a!==0&&Math.abs(s.b/s.a+2)<1e-9,tip:'x = b : a. Probieren Sie a = 1.',yes:'x = b : a = −2. Jede Kombination mit b = −2 · a passt.'}],
 quadrat:[
  {q:'Schieben Sie q so, dass es **genau eine** Lösung gibt.',ok:s=>Math.abs(s.D)<1e-9,yes:'(p/2)² − q = 0: Der Scheitel liegt genau auf der x-Achse.'},
  {q:'Und jetzt **keine reelle Lösung**.',ok:s=>s.D<-1e-9,yes:'Unter der Wurzel steht etwas Negatives. Die Parabel liegt ganz über der x-Achse.'},
  {q:'Stellen Sie **p = 6** ein und suchen Sie das q für genau eine Lösung.',ok:s=>s.p===6&&s.q===9,tip:'q = (p/2)².',yes:'q = (6/2)² = 9. Dann steht x² + 6x + 9 = (x + 3)² da.'}],
 ungl:[
  {q:'Gehen Sie bei **−3x + 4 ≤ 10** alle Schritte durch. Was passiert beim Teilen durch −3?',ok:s=>s.k===1&&s.done,yes:'Das Zeichen dreht sich: aus ≤ wird ≥, also x ≥ −2.'},
  {q:'Suchen Sie mit der Testzahl die **kleinste** Zahl, die noch passt.',ok:s=>s.k===1&&s.tx===-2,no:s=>s.k===1&&s.tx<-2?'Diese Zahl erfüllt die Ungleichung nicht. Gehen Sie nach rechts.':'',yes:'x = −2 ist gerade noch dabei, weil ≤ die Gleichheit erlaubt. Darum ist der Punkt ausgefüllt.'},
  {q:'Wählen Sie **2x − 3 < 5** und ziehen Sie die Testzahl auf 4. Gehört 4 dazu?',ok:s=>s.k===0&&s.tx===4,yes:'Nein: 2 · 4 − 3 = 5, und 5 < 5 ist falsch. Bei „<“ ist der Rand offen.'}],
 lgs:[
  {q:'Machen Sie die beiden Geraden **parallel**.',ok:s=>s.a===-10,tip:'Die linken Seiten müssen Vielfache sein. Womit muss man −3y multiplizieren, damit 6y herauskommt?',yes:'Bei a = −10 sind die linken Seiten Vielfache voneinander. Ob es keine oder unendlich viele Lösungen gibt, entscheidet c.'},
  {q:'Jetzt sollen die Geraden **zusammenfallen**: unendlich viele Lösungen.',ok:s=>s.a===-10&&s.c===-6,no:s=>s.a===-10?'Noch parallel und getrennt. Auch die rechte Seite muss mit demselben Faktor passen.':'',yes:'Mit c = −6 ergibt II · (−2) genau I. So ein System kam im Jänner 2026, Aufgabe 3.'}]
};
window.GKW=window.GKW||{};GKW.ag2={formel,linfall,quadrat,ungl,lgs,chk:{kueche},auf:AUF};
})();
