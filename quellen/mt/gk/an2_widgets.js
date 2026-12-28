/* AN 2 · interaktive Abbildungen (Glascockpit-Stil) */
(function(){
const {tex,md,fmt,ev}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',GR='#5BD38A',CO='#FF7A59',MA='#C9D2E0',TX='#AEB9CC',TX3='#8A97AD',LN='#2A3650',INK='#E6ECF5',GRID='#111A2B';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const svgPt=(svg,e)=>{const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;return [(e.clientX-r.left)/r.width*vb.width,(e.clientY-r.top)/r.height*vb.height]};
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const nf=(v,d)=>fmt(Number(v.toFixed(d==null?2:d))).replace(/^-/,'−');
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function plot(o){const {x0,x1,y0,y1}=o,L=o.l||50,R=o.r||20,Tp=o.t||18,B=o.b||30,W=o.W||640,H=o.H||320,sx=x=>L+(x-x0)/(x1-x0)*(W-L-R),sy=y=>H-B-(y-y0)/(y1-y0)*(H-Tp-B);
  const grid=(xs,ys)=>{let s='';xs.forEach(x=>{s+='<line x1="'+sx(x)+'" y1="'+Tp+'" x2="'+sx(x)+'" y2="'+(H-B)+'" stroke="'+GRID+'"/>'+T(sx(x),Math.min(H-B,Math.max(Tp,sy(0)))+16,nf(x,1).replace(',0',''),{a:'middle',c:TX3,s:11})});
    ys.forEach(y=>{s+='<line x1="'+L+'" y1="'+sy(y)+'" x2="'+(W-R)+'" y2="'+sy(y)+'" stroke="'+GRID+'"/>'+T(Math.max(L,Math.min(W-R,sx(0)))-6,sy(y)+4,nf(y,1).replace(',0',''),{a:'end',c:TX3,s:11})});
    const ax=Math.min(H-B,Math.max(Tp,sy(0))),ay=Math.max(L,Math.min(W-R,sx(0)));return s+'<line x1="'+L+'" y1="'+ax+'" x2="'+(W-R)+'" y2="'+ax+'" stroke="'+TX+'"/><line x1="'+ay+'" y1="'+(H-B)+'" x2="'+ay+'" y2="'+Tp+'" stroke="'+TX+'"/>'};
  const path=(f,a,b,n)=>{n=n||200;let d='',pen=false;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(!isFinite(y)||y<y0-(y1-y0)||y>y1+(y1-y0)){pen=false;continue}d+=(pen?'L':'M')+sx(x).toFixed(1)+' '+sy(y).toFixed(1);pen=true}return d};
  return {sx,sy,grid,path,L,R,Tp,B,W,H,ix:px=>x0+(px-L)/(W-L-R)*(x1-x0)}}

/* ---------- Schritt für Schritt ableiten ---------- */
const H=x=>'\\textcolor{#FFB547}{'+x+'}';
const WS={
 poly:{lab:'Polynom',auf:"f(x)=5x^4-3x+8",st:[
  ['Summenregel',"f'(x)="+H("(5x^4)'")+"-"+H("(3x)'")+"+"+H("(8)'"),'Eine Summe wird Glied für Glied abgeleitet.'],
  ['Faktorregel',"f'(x)="+H("5")+"\\cdot(x^4)'-"+H("3")+"\\cdot(x)'+(8)'",'Ein konstanter Faktor bleibt beim Ableiten einfach stehen.'],
  ['Potenzregel',"f'(x)=5\\cdot "+H("4x^3")+"-3\\cdot "+H("1")+"+(8)'",'Hochzahl nach vorne, Hochzahl minus 1. Aus x wird 1.'],
  ['Konstante',"f'(x)=20x^3-3+"+H("0"),'Eine Konstante schiebt den Graphen nur nach oben. An der Steigung ändert sie nichts.'],
  ['Ergebnis',"f'(x)=20x^3-3",'Probe mit GeoGebra: `Ableitung(5x^4-3x+8)`']]},
 sin:{lab:'Sinus mit k',auf:"f(x)=2\\cdot\\sin(3x)",st:[
  ['Faktorregel',"f'(x)="+H("2")+"\\cdot[\\sin(3x)]'",'Der Faktor 2 bleibt stehen.'],
  ['Formelheft',"f'(x)=2\\cdot "+H("\\cos")+"(3x)\\cdot\\ldots",'Sinus abgeleitet ergibt Cosinus. Das Argument 3x bleibt, wie es ist.'],
  ['innerer Faktor',"f'(x)=2\\cdot\\cos(3x)\\cdot "+H("3"),'Im Argument steht 3 · x. Der Graph ist dreimal so stark gestaucht, also überall dreimal so steil.'],
  ['Ergebnis',"f'(x)=6\\cdot\\cos(3x)",'Wer den Faktor 3 vergisst, hat 2 · cos(3x). Das ist der häufigste Fehler.']]},
 exp:{lab:'e-Funktion',auf:"f(x)=4\\cdot e^{-0{,}5x}+x^2",st:[
  ['Summenregel',"f'(x)="+H("(4\\cdot e^{-0{,}5x})'")+"+"+H("(x^2)'"),'Zwei Summanden, also zwei Ableitungen.'],
  ['Faktorregel',"f'(x)="+H("4")+"\\cdot(e^{-0{,}5x})'+(x^2)'",'Der Faktor 4 bleibt stehen.'],
  ['innerer Faktor',"f'(x)=4\\cdot e^{-0{,}5x}\\cdot "+H("(-0{,}5)")+"+(x^2)'",'Die e-Funktion bleibt beim Ableiten gleich. Im Exponenten steht −0,5 · x, also kommt −0,5 als Faktor dazu.'],
  ['Potenzregel',"f'(x)=4\\cdot e^{-0{,}5x}\\cdot(-0{,}5)+"+H("2x"),'Hochzahl 2 nach vorne, Hochzahl minus 1.'],
  ['Ergebnis',"f'(x)=-2\\cdot e^{-0{,}5x}+2x",'Die Ableitung ist negativ, solange der erste Summand überwiegt: Der Graph fällt dort.']]},
 werte:{lab:'Nur Werte gegeben',auf:"h(x)=f(x)+2\\cdot g(x),\\quad f'(2)=3,\\quad g'(2)=-2",st:[
  ['Summenregel',"h'(x)="+H("f'(x)")+"+"+H("(2\\cdot g(x))'"),'Auch ohne Funktionsterme gilt: Summen werden einzeln abgeleitet.'],
  ['Faktorregel',"h'(x)=f'(x)+"+H("2")+"\\cdot g'(x)",'Der Faktor 2 bleibt stehen.'],
  ['Stelle einsetzen',"h'("+H("2")+")=f'("+H("2")+")+2\\cdot g'("+H("2")+")",'Die Regel gilt für jedes x, also auch für x = 2.'],
  ['Werte einsetzen',"h'(2)="+H("3")+"+2\\cdot("+H("-2")+")",'Mehr ist nicht bekannt, und mehr braucht man nicht.'],
  ['Ergebnis',"h'(2)=-1",'So gefragt im Jänner 2025, Aufgabe 15.']]}};
function werkstatt(fig,ctl){let K='poly',n=0;
  const draw=()=>{const W=WS[K],st=W.st;let s='<div style="padding:18px 20px;min-height:300px;display:flex;flex-direction:column;gap:10px"><div class="b6" style="font-size:12px;color:var(--tx3)">Ableiten Sie</div><div style="font-size:21px;color:#E6ECF5">'+tex(W.auf)+'</div>';
    st.forEach((x,i)=>{if(i>=n)return;const cur=i===n-1;s+='<div style="display:grid;grid-template-columns:140px 1fr;gap:6px 14px;align-items:baseline;padding:10px 0;border-top:1px solid #1A2336;opacity:'+(cur?1:0.45)+'"><span class="b6" style="font-size:12px;color:'+(cur?AM:TX3)+'">'+(i+1)+'. '+x[0]+'</span><span style="font-size:19px;color:#E6ECF5">'+tex(x[1])+'</span>'+(cur?'<span></span><span style="font-size:15px;color:#AEB9CC">'+md(x[2])+'</span>':'')+'</div>'});
    if(n===0)s+='<div style="color:#8A97AD;font-size:15px;margin-top:8px">Erst selbst überlegen: Welche Regel kommt zuerst? Dann Schritt für Schritt aufdecken.</div>';
    fig.innerHTML=s+'</div>';
    const nb=ctl.querySelector('[data-w="next"]');nb.textContent=n===0?'Ersten Schritt zeigen':n<st.length?'Nächster Schritt':'Fertig';nb.disabled=n>=st.length;ctl.querySelector('[data-w="back"]').disabled=n===0;GKUTIL.st(fig,{K,n,done:n>=WS[K].st.length})};
  ctl.innerHTML='<div class="ctl">'+seg(Object.keys(WS).map(k=>[k,WS[k].lab]),K,'data-k')+'</div><div class="ctl"><button class="btn pri" type="button" data-w="next">Ersten Schritt zeigen</button><button class="btn sec" type="button" data-w="back">Zurück</button><button class="btn sec" type="button" data-w="all">Alle Schritte</button></div>';
  ctl.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{K=b.dataset.k;n=0;ctl.querySelectorAll('[data-k]').forEach(z=>z.setAttribute('aria-pressed',z===b));draw()});
  ctl.querySelector('[data-w="next"]').onclick=()=>{n=Math.min(WS[K].st.length,n+1);draw()};
  ctl.querySelector('[data-w="back"]').onclick=()=>{n=Math.max(0,n-1);draw()};
  ctl.querySelector('[data-w="all"]').onclick=()=>{n=WS[K].st.length;draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([()=>clk('[data-w="next"]'),()=>clk('[data-w="next"]'),()=>clk('[data-w="next"]'),()=>clk('[data-w="next"]'),()=>clk('[data-w="next"]')],1600,done);})}

/* ---------- Gestaucht heißt steiler ---------- */
function stauch(fig,ctl){let k=2;const P=plot({x0:-0.6,x1:6.6,y0:-1.6,y1:1.8,l:40,r:16,t:16,b:28});
  const draw=()=>{const kk=nf(k,1).replace(',0','');let s='<svg viewBox="0 0 640 320" role="img" aria-label="Sinus von x und Sinus von '+kk+' x mit Tangenten im Ursprung">'+P.grid([1,2,3,4,5,6],[-1,1]);
    s+='<path d="'+P.path(Math.sin,-0.5,6.5)+'" fill="none" stroke="'+TX3+'" stroke-width="2" stroke-dasharray="6 4"/>';
    if(k!==1)s+='<path d="'+P.path(z=>Math.sin(k*z),-0.5,6.5,400)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';
    const tl=(m,c,w)=>{const dx=Math.min(0.9,1.35/Math.abs(m));return '<line x1="'+P.sx(-dx)+'" y1="'+P.sy(-dx*m)+'" x2="'+P.sx(dx)+'" y2="'+P.sy(dx*m)+'" stroke="'+c+'" stroke-width="'+w+'"/>'};
    s+=tl(1,TX,2)+(k!==1?tl(k,AM,3):'')+'<circle cx="'+P.sx(0)+'" cy="'+P.sy(0)+'" r="6" fill="'+AM+'"/>';
    s+=T(610,40,'sin(x)',{c:TX3,a:'end'})+(k!==1?T(610,60,'sin('+kk+'x)',{c:CY,a:'end',w:700}):'');
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ro').innerHTML='<span style="color:'+TX+'">sin(x): Steigung im Ursprung 1</span><span style="color:'+AM+'">sin('+kk+'x): Steigung im Ursprung '+kk+'</span>';GKUTIL.st(fig,{k})};
  ctl.innerHTML='<div class="ctl">'+seg([[0.5,'k = 0,5'],[1,'k = 1'],[2,'k = 2'],[3,'k = 3']],k,'data-k')+'</div><div class="ro"></div>';
  ctl.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{k=+b.dataset.k;ctl.querySelectorAll('[data-k]').forEach(z=>z.setAttribute('aria-pressed',z===b));draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps(['0.5','1','2','3','2'].map(k=>()=>clk('[data-k="'+k+'"]')),1600,done);})}

/* ---------- Regeln mit Funktionswerten ---------- */
const ZK={sum:['f(x)+g(x)',"h'(x)=f'(x)+g'(x)",(a,b)=>[ "h'(2)="+a+"+"+P(b), a+b],'Summenregel'],
 fak:['3\\cdot f(x)',"h'(x)=3\\cdot f'(x)",(a,b)=>["h'(2)=3\\cdot "+P(a),3*a],'Faktorregel'],
 dif:['f(x)-2\\cdot g(x)',"h'(x)=f'(x)-2\\cdot g'(x)",(a,b)=>["h'(2)="+a+"-2\\cdot "+P(b),a-2*b],'Summen- und Faktorregel'],
 kon:['f(x)+5',"h'(x)=f'(x)",(a,b)=>["h'(2)="+a,a],'Konstante fällt weg'],
 inn:['f(2x)',"h'(x)=2\\cdot f'(2x)",(a,b)=>["h'(1)=2\\cdot f'(2)=2\\cdot "+P(a),2*a],'innerer Faktor, Stelle 1']};
function P(v){return v<0?'('+v+')':String(v)}
function zahlen(fig,ctl){let K='dif',a=3,b=-2;
  const draw=()=>{const Z=ZK[K],r=Z[2](a,b),at=K==='inn'?'1':'2';
    const L=(lab,x,c)=>'<div style="display:grid;grid-template-columns:150px 1fr;gap:12px;align-items:baseline;padding:9px 0;border-top:1px solid #1A2336"><span class="b6" style="font-size:12px;color:'+(c||TX3)+'">'+lab+'</span><span style="font-size:20px;color:#E6ECF5">'+tex(x)+'</span></div>';
    fig.innerHTML='<div style="padding:18px 20px;min-height:280px"><div class="b6" style="font-size:12px;color:var(--tx3)">Gegeben</div><div style="font-size:20px;color:#E6ECF5;margin:6px 0 12px">'+tex("f'(2)="+a+",\\quad g'(2)="+b)+'</div>'+L('Funktion',"h(x)="+Z[0])+L(Z[3],Z[1],AM)+L('einsetzen',r[0])+L('Ergebnis',"h'("+at+")="+r[1],GR)+'</div>';
    ctl.querySelector('[data-v="a"]').textContent=a;ctl.querySelector('[data-v="b"]').textContent=b;GKUTIL.st(fig,{K,a,b})};
  ctl.innerHTML='<div class="ctl">'+seg(Object.keys(ZK).map(k=>[k,tex('h(x)='+ZK[k][0])]),K,'data-k')+'</div><div class="ctl"><label style="flex:1 1 200px"><span class="b6" style="font-size:12px;color:var(--tx3)">f′(2) = <b data-v="a"></b></span><input type="range" min="-4" max="4" step="1" value="3" data-r="a" aria-label="f Strich von 2"></label><label style="flex:1 1 200px"><span class="b6" style="font-size:12px;color:var(--tx3)">g′(2) = <b data-v="b"></b></span><input type="range" min="-4" max="4" step="1" value="-2" data-r="b" aria-label="g Strich von 2"></label></div>';
  ctl.querySelectorAll('[data-k]').forEach(z=>z.onclick=()=>{K=z.dataset.k;ctl.querySelectorAll('[data-k]').forEach(y=>y.setAttribute('aria-pressed',y===z));draw()});
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{if(r.dataset.r==='a')a=+r.value;else b=+r.value;draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const ks=[...ctl.querySelectorAll('[data-k]')];steps([...ks.map(b=>()=>{b.click();sweep('[data-r="a"]',-2,4,1300,1,()=>{})}),()=>{ks[0].click();inp('[data-r="a"]',3)}],1900,done);})}

/* ---------- Checks ---------- */
function d1(str){const f=ev(str,['x']);if(!String(str||'').trim())return [0,'Noch kein Term eingetragen.'];if(!f)return [0,'Den Term kann ich nicht lesen. Hoch schreiben Sie mit ^, zum Beispiel 5x^4 − 7/x.'];
  const xs=[0.5,1,2,-1.5],want=x=>6*x*x+4/(x*x),got=xs.map(x=>f({x}));if(got.some(isNaN))return [0,'Den Term kann ich nicht lesen.'];
  if(xs.every((x,i)=>Math.abs(got[i]-want(x))<1e-6))return [1,'Richtig: f′(x) = 6x² + 4/x².'];
  if(xs.every((x,i)=>Math.abs(got[i]-(6*x*x-4/(x*x)))<1e-6))return [0,'Fast: Bei −4 · x⁻¹ kommt die Hochzahl −1 nach vorne. Minus mal minus ergibt plus.'];
  if(xs.every((x,i)=>Math.abs(got[i]-(6*x*x+4/(x*x)+5))<1e-6))return [0,'Die Konstante 5 fällt beim Ableiten weg.'];
  if(xs.every((x,i)=>Math.abs(got[i]-(6*x*x))<1e-6))return [0,'Der Bruch fehlt. Schreiben Sie 4/x als 4 · x⁻¹ und leiten Sie ihn ab.'];return [0,'Noch nicht. Schreiben Sie zuerst f(x) = 2x³ − 4x⁻¹ + 5.']}
function d2(str){const f=ev(str,['x']);if(!String(str||'').trim())return [0,'Noch kein Term eingetragen.'];if(!f)return [0,'Den Term kann ich nicht lesen. Hoch schreiben Sie mit ^, zum Beispiel 5x^4 − 7x.'];
  const xs=[0.5,1,2,-1.5],T2=g=>xs.every(x=>Math.abs(f({x})-g(x))<1e-6);if(xs.some(x=>isNaN(f({x}))))return [0,'Den Term kann ich nicht lesen.'];
  if(T2(x=>2*x**3-6*x+2))return [1,'Richtig: f′(x) = 2x³ − 6x + 2.'];
  if(T2(x=>2*x**3-6*x+2-7))return [0,'Die Konstante −7 fällt beim Ableiten weg.'];
  if(T2(x=>4*x**3-6*x+2))return [0,'Der Faktor 0,5 bleibt stehen: 0,5 · 4x³ = 2x³.'];
  if(T2(x=>2*x**3-6*x))return [0,'Aus 2x wird 2, nicht 0.'];return [0,'Noch nicht. Glied für Glied: Faktor bleibt, Hochzahl nach vorne, Konstante fällt weg.']}
window.GKW=window.GKW||{};const AUF={
 werkstatt:[
  {q:'Überlegen Sie zuerst, welche Regel beim **Polynom** als erste dran ist. Decken Sie dann alle Schritte auf.',ok:s=>s.K==='poly'&&s.done,yes:'Summenregel zuerst, dann Faktor-, Potenz- und Konstantenregel.'},
  {q:'Jetzt **Sinus mit k**: bis zum Ergebnis aufdecken.',ok:s=>s.K==='sin'&&s.done,yes:'Der innere Faktor 3 kommt dazu: $f^\\prime(x)=2\\cdot 3\\cdot\\cos(3x)=6\\cos(3x)$.'}],
 stauch:[
  {q:'Wählen Sie **k = 3**. Wie steil ist $\\sin(3x)$ im Ursprung?',ok:s=>s.k===3,yes:'Dreimal so steil wie $\\sin(x)$, also Steigung 3. Daher $[\\sin(3x)]^\\prime=3\\cos(3x)$.'},
  {q:'Und bei **k = 0,5**?',ok:s=>s.k===0.5,yes:'Doppelt so breit, halb so steil: Steigung 0,5.'}],
 zahlen:[
  {q:'Wählen Sie $h(x)=3\\cdot f(x)$ und stellen Sie $f^\\prime(2)=-2$ ein. Was ist $h^\\prime(2)$?',ok:s=>s.K==='fak'&&s.a===-2,yes:'$h^\\prime(2)=3\\cdot(-2)=-6$: Der Faktor bleibt stehen.'},
  {q:'Bei $h(x)=f(2x)$: An welcher Stelle wird $h^\\prime$ berechnet? Wählen Sie diese Funktion.',ok:s=>s.K==='inn',yes:'An der Stelle 1: $h^\\prime(1)=2\\cdot f^\\prime(2)$. Nur so passt das gegebene $f^\\prime(2)$.'}]};
GKW.an2={werkstatt,stauch,zahlen,rub:{},chk:{d1,d2},auf:AUF};
})();
