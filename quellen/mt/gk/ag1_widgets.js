/* AG 1 · interaktive Abbildungen (Glascockpit-Stil). Farbregel: Cyan = Mengen bzw. erlaubter Bereich, Amber = gerade gewählt. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',AX='#3A4866',CO='#FF8A7A',GN='#7BE0A4';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
const nf=(v,d)=>fmt(Math.round(v*Math.pow(10,d==null?3:d))/Math.pow(10,d==null?3:d)),ns=v=>(v<0?'−'+nf(-v):String(nf(v)));

/* ---------------------------------------------------------------- Zahlenmengen */
function mengen(fig,ctl){const S=['ℕ','ℤ','ℚ','ℝ','ℂ'],R=[210,310,410,510,628];
  const Z=[['20/5','\\dfrac{20}{5}',0,'20 : 5 = 4, eine natürliche Zahl.'],['0','0',0,'In Österreich zählt 0 zu ℕ.'],['−√169','-\\sqrt{169}',1,'√169 = 13, also −13: ganz, aber nicht natürlich.'],['1,4̄','1{,}\\overline{4}',2,'Periodisch, also ein Bruch: 1,4̄ = 13/9. Rational, aber nicht ganz.'],
    ['√1,44','\\sqrt{1{,}44}',2,'√1,44 = 1,2 = 6/5: rational.'],['−0,75','-0{,}75',2,'Endliche Dezimalzahl, −3/4: rational.'],['√7','\\sqrt{7}',3,'7 ist keine Quadratzahl, √7 ist unendlich und nicht periodisch: irrational.'],['π/4','\\dfrac{\\pi}{4}',3,'π ist irrational, ein Viertel davon auch.'],['2i','2\\cdot i',4,'i² = −1 gibt es in ℝ nicht. 2i ist komplex, nicht reell.']];
  let placed=[Z[1],Z[5]],cur=null;
  const draw=()=>{let s='<svg viewBox="0 0 640 300" role="img" aria-label="Zahlenmengen ineinander">';
    for(let k=4;k>=0;k--){const q=4-k,x=12+q*10,y=12+q*34,on=cur&&cur[2]===k;s+='<rect x="'+x+'" y="'+y+'" width="'+(R[k]-x)+'" height="'+(288-y-q*6)+'" rx="16" fill="rgba(92,225,230,'+(0.03+0.02*(4-k))+')" stroke="'+(on?AM:CY)+'" stroke-width="'+(on?2.6:1.4)+'"/>'+T(x+12,y+22,S[k],{c:on?AM:CY,s:18,f:'Inter',w:700})}
    const cnt=[0,0,0,0,0];placed.forEach(z=>{const k=z[2],i=cnt[k]++,x0=k?R[k-1]+12:70,y=12+(4-k)*34+(k?40:46)+i*30;const on=cur&&cur[0]===z[0];
      s+='<rect x="'+(x0-6)+'" y="'+(y-18)+'" width="'+Math.max(56,z[0].length*11+12)+'" height="26" rx="8" fill="'+(on?'rgba(255,181,71,.22)':'rgba(201,210,224,.08)')+'" stroke="'+(on?AM:'#3A4866')+'"/>'+T(x0,y,z[0],{c:on?'#FFE2B3':NE,s:15,w:700})});
    fig.innerHTML=s+'</svg>';ctl.querySelector('.bhelp').innerHTML=cur?'<b>'+cur[0]+'</b> liegt in '+S[cur[2]]+(cur[2]?' und nicht in '+S[cur[2]-1]:'')+'. '+cur[3]:'Tippen Sie eine Zahl an.';GKUTIL.st(fig,{placed:placed.map(z=>Z.indexOf(z)),all:placed.length===Z.length})};
  ctl.innerHTML='<div class="ctl gross">'+Z.map((z,i)=>'<button type="button" class="btn sec" data-z="'+i+'"'+(placed.includes(z)?' aria-pressed="true"':'')+'>'+tex(z[1])+'</button>').join('')+'</div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{cur=Z[+b.dataset.z];if(!placed.includes(cur))placed.push(cur);b.setAttribute('aria-pressed','true');draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const zs=[...ctl.querySelectorAll('[data-z]')];steps(zs.map(b=>()=>b.click()),1500,done);})}

/* ---------------------------------------------------------------- Definitionsmenge auf der Zahlengeraden */
function defm(fig,ctl){const TM=[
  ['\\sqrt{x}-1',x=>x>=0?null:'x < 0: Wurzel aus einer negativen Zahl',[[0,1,'c']],'x\\geq 0',x=>Math.sqrt(x)-1],
  ['\\sqrt{x-1}',x=>x>=1?null:'x − 1 < 0: Wurzel aus einer negativen Zahl',[[1,1,'c']],'x\\geq 1',x=>Math.sqrt(x-1)],
  ['\\frac{x}{x-1}',x=>x!==1?null:'Nenner x − 1 = 0',[[-9,1,'n'],[1,9,'n']],'x\\neq 1',x=>x/(x-1)],
  ['\\frac{x}{-x-1}',x=>x!==-1?null:'Nenner −x − 1 = 0',[[-9,-1,'n'],[-1,9,'n']],'x\\neq -1',x=>x/(-x-1)],
  ['\\frac{1}{\\sqrt{x+2}}',x=>x>-2?null:(x===-2?'Nenner √0 = 0':'x + 2 < 0: Wurzel aus einer negativen Zahl'),[[-2,1,'o']],'x>-2',x=>1/Math.sqrt(x+2)]];let k=0,tx=2;
  const draw=()=>{const t=TM[k],X0=-5,X1=5,l=30,r=610,sx=x=>l+(x-X0)*(r-l)/(X1-X0),Y=80;let s='<svg viewBox="0 0 640 150" role="img" aria-label="Definitionsmenge auf der Zahlengeraden">';
    t[2].forEach(([a,b,typ])=>{const xa=a<X0?l-8:sx(a),xb=b===1&&typ!=='n'?r+8:b>X1?r+8:sx(b);s+='<line x1="'+xa+'" y1="'+Y+'" x2="'+xb+'" y2="'+Y+'" stroke="'+CY+'" stroke-width="8" stroke-linecap="round" opacity=".85"/>'});
    s+='<line x1="'+(l-14)+'" y1="'+Y+'" x2="'+(r+14)+'" y2="'+Y+'" stroke="'+NE+'" stroke-width="1.6"/>';for(let x=X0;x<=X1;x++)s+='<line x1="'+sx(x)+'" y1="'+(Y-6)+'" x2="'+sx(x)+'" y2="'+(Y+6)+'" stroke="'+NE+'"/>'+T(sx(x),Y+30,ns(x),{a:'middle',c:TX3,s:15});
    t[2].forEach(([a,b,typ])=>{if(typ==='c')s+='<circle cx="'+sx(a)+'" cy="'+Y+'" r="8" fill="'+CY+'"/>';if(typ==='o')s+='<circle cx="'+sx(a)+'" cy="'+Y+'" r="8" fill="#0A1120" stroke="'+CY+'" stroke-width="3"/>';if(typ==='n'&&b<=X1)s+='<circle cx="'+sx(b)+'" cy="'+Y+'" r="8" fill="#0A1120" stroke="'+CY+'" stroke-width="3"/>'});
    const bad=t[1](tx);s+='<line x1="'+sx(tx)+'" y1="'+(Y-36)+'" x2="'+sx(tx)+'" y2="'+(Y-12)+'" stroke="'+AM+'" stroke-width="2.4"/><circle cx="'+sx(tx)+'" cy="'+(Y-40)+'" r="5" fill="'+AM+'"/>'+T(sx(tx),Y-52,'x = '+ns(tx)+(bad?'  ✗':'  ✓'),{a:'middle',c:bad?CO:GN,s:17,w:700});
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex(t[0]+'\\qquad D=\\{x\\in\\mathbb{R}\\mid '+t[3]+'\\}',true);
    ctl.querySelector('.bhelp').innerHTML=bad?'x = '+ns(tx)+' ist nicht erlaubt: '+bad+'.':'x = '+ns(tx)+' ist erlaubt, der Term hat den Wert '+ns(t[4](tx))+'.';GKUTIL.st(fig,{k,tx})};
  ctl.innerHTML='<div class="ctl">'+seg(TM.map((t,i)=>[i,tex(t[0])]),k,'data-t')+'</div><div class="ctl"><label class="b6" style="display:inline-flex;gap:8px;align-items:center">Testzahl x = <input type="range" min="-5" max="5" step="0.5" value="2" data-x style="width:200px"> <span data-xv>2</span></label></div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{k=+b.dataset.t;press(ctl,'data-t',b);draw()});
  ctl.querySelector('[data-x]').oninput=e=>{tx=+e.target.value;ctl.querySelector('[data-xv]').textContent=ns(tx);draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const ts=[...ctl.querySelectorAll('[data-t]')];steps(ts.map(b=>()=>{b.click();sweep('[data-x]',-5,5,1800,0.5,()=>{})}),2300,()=>{ts[0].click();inp('[data-x]',2);done()});})}

/* ---------------------------------------------------------------- Sind zwei Terme äquivalent? */
function gleich(fig,ctl){const P=[
  ['(x+3)^2','x^2+9',x=>(x+3)*(x+3),x=>x*x+9,-4,24],['2(x-1)+3','2x+1',x=>2*(x-1)+3,x=>2*x+1,-10,12],['\\sqrt{x^2}','x',x=>Math.abs(x),x=>x,-6,6],['\\frac{x^2-4}{x-2}','x+2',x=>x===2?NaN:(x*x-4)/(x-2),x=>x+2,-5,9]];
  let k=0,tx=0;const seen={};
  const draw=()=>{const p=P[k],X0=-5,X1=5,l=46,r=600,t=16,b=262,sx=x=>l+(x-X0)*(r-l)/(X1-X0),sy=y=>b-(y-p[4])*(b-t)/(p[5]-p[4]);let s='<svg viewBox="0 0 640 292" role="img" aria-label="Graphen der beiden Terme"><defs><clipPath id="glc"><rect x="'+l+'" y="'+t+'" width="'+(r-l)+'" height="'+(b-t)+'"/></clipPath></defs>';
    for(let x=X0;x<=X1;x++)s+='<line x1="'+sx(x)+'" y1="'+t+'" x2="'+sx(x)+'" y2="'+b+'" stroke="'+(x===0?'#3A4866':'#16223A')+'"/>'+T(sx(x),b+20,ns(x),{a:'middle',c:TX3,s:14});
    s+='<line x1="'+l+'" y1="'+sy(0)+'" x2="'+r+'" y2="'+sy(0)+'" stroke="#3A4866" stroke-width="1.4"/>';
    const g=(f,c,w,d)=>{let q='';for(let i=0;i<=200;i++){const x=X0+(X1-X0)*i/200+1e-7,y=f(x);q+=(q?'L':'M')+sx(x).toFixed(1)+' '+sy(y).toFixed(1)}return '<path clip-path="url(#glc)" d="'+q+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'};
    s+=g(p[2],CY,5)+g(p[3],NE,2.4,'9 7');const a=p[2](tx),c=p[3](tx),eq=Math.abs(a-c)<1e-9;
    s+='<line x1="'+sx(tx)+'" y1="'+t+'" x2="'+sx(tx)+'" y2="'+b+'" stroke="'+AM+'" stroke-width="1.6" stroke-dasharray="4 5"/>';[[a,CY],[c,NE]].forEach(z=>{if(!isNaN(z[0])&&z[0]<=p[5]&&z[0]>=p[4])s+='<circle cx="'+sx(tx)+'" cy="'+sy(z[0])+'" r="6" fill="'+(eq?GN:z[1])+'"/>'});
    if(k===3)s+='<circle cx="'+sx(2)+'" cy="'+sy(4)+'" r="6" fill="#0A1120" stroke="'+CY+'" stroke-width="2.6"/>';
    fig.innerHTML=s+'</svg>';if(!eq)seen[k]=1;
    ctl.querySelector('.ex').innerHTML='<div class="vglz"><span>'+tex(p[0])+' '+tex('='+(isNaN(a)?'\\text{nicht definiert}':String(ns(a)).replace('−','-').replace(',','{,}')))+'</span><span>'+tex(p[1])+' '+tex('='+String(ns(c)).replace('−','-').replace(',','{,}'))+'</span></div>';
    ctl.querySelector('.bhelp').innerHTML=(isNaN(a)?'Bei x = 2 ist der linke Term nicht definiert, der Nenner wird 0. Für alle anderen Zahlen sind die Werte gleich.':eq?'Bei x = '+ns(tx)+' sind beide Werte gleich. Das allein beweist noch nichts.':'Bei x = '+ns(tx)+' sind die Werte verschieden. Damit ist bewiesen: nicht äquivalent.')+(k===1?' Hier liegen die Graphen ganz übereinander: '+'2(x − 1) + 3 = 2x + 1.':'');GKUTIL.st(fig,{k,tx,eq,a,c})};
  ctl.innerHTML='<div class="ctl">'+seg(P.map((p,i)=>[i,tex(p[0])]),k,'data-t')+'</div><div class="ctl"><label class="b6" style="display:inline-flex;gap:8px;align-items:center">x = <input type="range" min="-5" max="5" step="1" value="0" data-x style="width:200px"> <span data-xv>0</span></label></div><div class="ex"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{k=+b.dataset.t;press(ctl,'data-t',b);draw()});
  ctl.querySelector('[data-x]').oninput=e=>{tx=+e.target.value;ctl.querySelector('[data-xv]').textContent=ns(tx);draw()};draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{const e=ctl.querySelector('[data-x]');Q.tween(3200,q=>{e.value=Math.round(-5+10*q);e.dispatchEvent(new Event('input'))},done)})}

window.GKW=window.GKW||{};const AUF={
 gleich:[
  {q:'Prüfen Sie $(x+3)^2$ und $x^2+9$ mit einer anderen Zahl als 0.',ok:s=>s.k===0&&!s.eq,yes:'Schon eine Zahl mit verschiedenen Werten genügt: Die Terme sind nicht äquivalent. Es fehlt der gemischte Teil, $(x+3)^2=x^2+6x+9$.'},
  {q:'Prüfen Sie $2(x-1)+3$ und $2x+1$ mit mindestens einer Zahl.',ok:s=>s.k===1&&s.tx!==0,yes:'$2(x-1)+3=2x-2+3=2x+1$. Umgeformt, also für jede Zahl gleich.'},
  {q:'Suchen Sie eine Zahl, bei der $\\sqrt{x^2}$ **nicht** $x$ ist.',ok:s=>s.k===2&&!s.eq,tip:'Was wird aus dem Vorzeichen, wenn man quadriert?',yes:'Jede negative Zahl: $\\sqrt{(-3)^2}=\\sqrt{9}=3$. Die Wurzel ist nie negativ, richtig wäre $\\sqrt{x^2}=|x|$.'}],
 mengen:[
  {q:'Tippen Sie $-\\sqrt{169}$ an. In welche Menge wandert die Zahl?',ok:s=>s.placed.includes(2),yes:'Nach $\\mathbb{Z}$: $\\sqrt{169}=13$, also $-13$. Ganz, aber nicht natürlich.'},
  {q:'Welche Zahl liegt als einzige **nicht** in $\\mathbb{R}$? Tippen Sie sie an.',ok:s=>s.placed.includes(8),tip:'Gesucht ist eine Zahl mit $i$.',yes:'$2i$: Wegen $i^2=-1$ ist sie nicht reell, sondern komplex.'},
  {q:'Ordnen Sie **alle** Zahlen ein.',ok:s=>s.all,yes:'Fertig. Vor dem Einordnen immer zuerst vereinfachen.'}],
 defm:[
  {q:'Wählen Sie $\\sqrt{x-1}$ und testen Sie **x = 0**. Was passiert?',ok:s=>s.k===1&&s.tx===0,yes:'Unter der Wurzel stünde $-1$. Erlaubt ist erst $x\\geq 1$.'},
  {q:'Bei $\\frac{x}{x-1}$: Welche Testzahl ist **verboten**? Stellen Sie sie ein.',ok:s=>s.k===2&&s.tx===1,yes:'Bei $x=1$ wird der Nenner 0.'},
  {q:'Bei $\\frac{1}{\\sqrt{x+2}}$: Ist **x = −2** erlaubt? Testen Sie.',ok:s=>s.k===4&&s.tx===-2,yes:'Nein: Unter der Wurzel steht 0, und durch $\\sqrt{0}=0$ darf man nicht dividieren.'}]};
GKW.ag1={mengen,defm,gleich,chk:{},auf:AUF};
})();
