/* Kern: aus der bisherigen Lernseite übernommen (Mathe-Satz, Termprüfer, Bausteine). */
(function(){
const KEY='maturatrainer.v1';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}};
let data=load();data.gk=data.gk||{};
const $=id=>document.getElementById(id);
const fmt=(v,d)=>{const r=d==null?v:Math.round(v*10**d)/10**d;return String(r).replace('-','−').replace('.',',')};
/* Mathe: $…$ mit KaTeX, sonst lesbarer Ersatz */
function teile(s){const r=[];let d=0,a=0;for(let i=0;i<s.length;i++){const c=s[i];if(c==='{')d++;else if(c==='}')d--;else if(c==='\\'){const m=s.slice(i).match(/^\\(left|right|begin|end|qquad|quad)(?![a-zA-Z])/);if(m){if(m[1]==='left'||m[1]==='begin')d++;else if(m[1]==='right'||m[1]==='end')d--;else if(d===0){r.push(s.slice(a,i));i+=m[0].length-1;a=i+1;continue}}i+=m?m[0].length-1:1}}r.push(s.slice(a));return r.map(t=>t.trim()).filter(Boolean)}
function tex(s,disp){s=String(s).replace(/\|(\\,)?-/g,(m,z)=>'|'+(z||'')+'{-}');if(disp){const P=teile(String(s));if(P.length>1)return '<span class="tks">'+P.map(p=>'<span>'+tex(p,true)+'</span>').join('')+'</span>'}if(window.katex){try{return katex.renderToString(s,{throwOnError:false,displayMode:!!disp})}catch(e){}}
  return '<span class="b6">'+s.replace(/\\[dt]?frac\{([^}]*)\}\{([^}]*)\}/g,'($1)/($2)').replace(/\\lim\\limits_\{([^}]*)\}|\\lim_\{([^}]*)\}/g,'lim[$1$2] ').replace(/\\to/g,'→').replace(/\\cdot/g,'·').replace(/\\,|\\;|\\!/g,' ').replace(/\\%/g,'%').replace(/\{,\}/g,',').replace(/\\[a-z]+/g,'').replace(/[{}]/g,'')+'</span>'}
function md(t){return String(t).split(/(\$[^$]+\$)/).map(p=>p[0]==='$'&&p.length>1?tex(p.slice(1,-1)):p.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code class="ggb">$1</code>')).join('')}
/* Terme der Lernenden lesen: Komma, Malpunkt, Hochzahlen, Wurzel, π, ℯ, sin, cos; Rückgabe f(V) oder null */
function ev(str,vars){let s=String(str||'').trim().replace(/^[A-Za-z][′'´]*\s*(\(\s*[a-z0-9]+\s*\))?\s*=(?!=)/,'').replace(/[−–]/g,'-').replace(/[·×]/g,'*').replace(/:/g,'/').replace(/,/g,'.').replace(/²/g,'^2').replace(/³/g,'^3').replace(/⁴/g,'^4').replace(/π/g,'pi').replace(/ℯ/g,'e').replace(/√\s*\(/g,'sqrt(').replace(/√\s*([a-z0-9.]+)/gi,'sqrt($1)').replace(/\s/g,'').toLowerCase();
  const FN={sin:'Math.sin',cos:'Math.cos',tan:'Math.tan',sqrt:'Math.sqrt',exp:'Math.exp',ln:'Math.log',pi:'Math.PI'};if(!vars.includes('e'))FN.e='Math.E';
  s=s.replace(/[a-z]+/g,w=>FN[w]||vars.includes(w)?w:(w.split('').every(c=>vars.includes(c)||(c==='e'&&!vars.includes('e')))?w.split('').join('*'):w));
  const toks=s.match(/[a-z]+|\d+(?:\.\d+)?|\.\d+|[()+\-*/^]/g);if(!toks||toks.join('')!==s)return null;let out=[],prev=null;
  const isVal=x=>x&&(/^[\d.]/.test(x)||x.startsWith('V.')||x==='Math.PI'||x==='Math.E'||x===')'),isStart=x=>/^[\d.]/.test(x)||x.startsWith('V.')||x.startsWith('Math.')||x==='(';
  for(const t of toks){let c;if(/^[a-z]+$/.test(t)){if(FN[t])c=FN[t];else if(vars.includes(t))c='V.'+t;else return null}else if(t==='-'&&(prev===null||prev==='('||['+','-','*','/','**','(-1)*'].includes(prev)))c=prev==='**'?'-':'(-1)*';else c=t==='^'?'**':t;if(isVal(prev)&&isStart(c))out.push('*');out.push(c);prev=c}
  try{const f=new Function('V','return ('+out.join('')+');');return V=>{try{const r=f(V);return typeof r==='number'&&isFinite(r)?r:NaN}catch(e){return NaN}}}catch(e){return null}}
/* Abspielen: Knopf in die Steuerleiste, einmal automatisch beim ersten Sichtbarwerden. run(done) spielt die Demo ab. */
const RMQ=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function play(fig,ctl,run,opt){opt=opt||{};if(opt.btn){const eb=ctl.querySelector(opt.btn);if(eb&&false&&!RMQ&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();setTimeout(()=>eb.click(),350)}},{threshold:.6});io.observe(fig)}return}let c=ctl.querySelector('.ctl');if(!c){c=document.createElement('div');c.className='ctl';ctl.prepend(c)}
  const b=document.createElement('button');b.type='button';b.className='lnk demo';b.textContent=opt.label||'Vorführen';let busy=false,timers=[];
  const api={wait:(ms,f)=>{const t=setTimeout(f,RMQ?0:ms);timers.push(t)},tween:(ms,f,end)=>{if(RMQ){f(1);end&&end();return}let st=null;const g=t=>{if(!st)st=t;const k=Math.min(1,(t-st)/ms);f(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2);if(k<1)requestAnimationFrame(g);else end&&end()};requestAnimationFrame(g)}};
  const go=()=>{if(busy)return;busy=true;b.disabled=true;fig.__demo=true;timers.forEach(clearTimeout);timers=[];run(api,()=>{busy=false;b.disabled=false;fig.__demo=false})};b.onclick=go;c.appendChild(b);
  if(false&&!RMQ&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();setTimeout(go,350)}},{threshold:.6});io.observe(fig)}
  return api}

/* Aufträge: kleine Mitmach-Aufgaben direkt an der Abbildung. Widgets melden ihren Zustand mit GKUTIL.st(fig, zustand). */
function st(fig,s){fig.__s=s;if(fig.__au&&!fig.__demo)fig.__au.chk()}
function auf(fig,list,key){data.au=data.au||{};const box=document.createElement('div');box.className='auf';box.setAttribute('aria-live','polite');fig.before(box);
  let i=Math.min(data.au[key]||0,list.length),solved=false;
  const dots=()=>'<div class="dots">'+list.map((_,k)=>'<i class="'+(k<i||(k===i&&solved)?'on':'')+'"></i>').join('')+'</div>';
  const render=msg=>{if(i>=list.length){fig.__auDone=true;fig.dispatchEvent(new CustomEvent('aufdone',{bubbles:true}));box.className='auf ok';box.innerHTML='<span class="an">✓ geschafft</span><div class="aq">Alle '+list.length+' Aufträge gelöst. Probieren Sie ruhig weiter.'+dots()+'</div><button type="button" class="btn sec sm" data-r>Nochmal</button>';box.querySelector('[data-r]').onclick=()=>{i=0;solved=false;fig.__auDone=false;data.au[key]=0;save(data);render()};return}
    const a=list[i];box.className='auf'+(solved?' ok pop':'');
    box.innerHTML='<span class="an">'+(solved?'✓ ':'')+'Auftrag '+(i+1)+'/'+list.length+'</span><div class="aq">'+md(a.q)+(msg?'<div class="ah">'+md(msg)+'</div>':'')+dots()+'</div>'+(solved?'<button type="button" class="btn pri sm" data-n>'+(i+1<list.length?'Weiter':'Fertig')+'</button>':(a.tip?'<button type="button" class="btn sec sm" data-t>Tipp</button>':''));
    const bn=box.querySelector('[data-n]');if(bn)bn.onclick=()=>{i++;solved=false;data.au[key]=i;save(data);render();if(fig.__s)fig.__au.chk()};
    const bt=box.querySelector('[data-t]');if(bt)bt.onclick=()=>render(a.tip)};
  fig.__au={chk(){if(solved||i>=list.length)return;const s=fig.__s,a=list[i];if(!s)return;let ok=false;try{ok=a.ok(s)}catch(e){}
    if(ok){solved=true;render(a.yes||'Genau.')}else if(a.no){let m='';try{m=a.no(s)||''}catch(e){}const cur=box.querySelector('.ah');if((cur?cur.innerHTML:'')!==(m?md(m):''))render(m)}}};
  fig.addEventListener('pointerdown',()=>fig.classList.add('touched'));fig.addEventListener('keydown',()=>fig.classList.add('touched'));
  render()}
window.GKUTIL={tex,md,fmt,$,ev,play,st,auf};
/* Vorbewertung offener Antworten (gleiche Logik wie in der Probematura) */
function vorb(rub,text){const t=String(text||'').replace(/[−–]/g,'-').replace(/\s+/g,' ').trim(),words=t?t.split(' ').length:0,hit=c=>(c.all||[]).every(r=>r.test(t))&&(!c.any||c.any.some(r=>r.test(t)));
  const crit=rub.crit.map(c=>({c,ok:hit(c)})),flags=(rub.flags||[]).filter(f=>f.re.test(t)),n=crit.filter(x=>x.ok&&!x.c.opt).length;let v,cls;
  if(!t){v='Noch nichts geschrieben.';cls='no'}else if(words<(rub.min||3)){v='Voraussichtlich 0 P.: zu kurz.';cls='no'}else if(flags.some(f=>f.fatal)){v='Voraussichtlich 0 P.';cls='no'}
  else if(n>=rub.need){v=flags.length?'Voraussichtlich 1 P., eine Formulierung sollten Sie prüfen.':'Voraussichtlich 1 P.';cls=flags.length?'half':'ok'}else if(n>0){v='Unsicher: '+n+' von '+rub.need+' Zutaten gefunden.';cls='half'}else{v='Voraussichtlich 0 P.';cls='no'}
  return '<div class="vorb"><div class="vv '+cls+'">Vorbewertung: '+v+'</div><ul>'+crit.map(x=>'<li class="'+(x.ok?'y':'')+'"><span>'+(x.ok?'✓':'·')+'</span>'+x.c.t+(x.c.opt?' <i>(Ergänzung)</i>':'')+'</li>').join('')+flags.map(f=>'<li class="w"><span>!</span>'+f.msg+'</li>').join('')+'</ul><div class="vn">Die Vorbewertung sucht nach den Zutaten des Satzes und kann sich irren. Vergleichen Sie mit der Musterlösung.</div></div>'}

function block(b,id){const w=(h)=>'<div id="b-'+id+'">'+h+'</div>';
  if(b.heft)return '';
  if(b.t==='text')return w(b.p.map(p=>'<p>'+md(p)+'</p>').join(''));
  if(b.t==='merke')return w('<div class="merke"><div class="t">'+md(b.title)+'</div>'+b.rows.map(r=>'<div class="mrow"><span class="nm">'+md(r[0])+'</span><span class="fm">'+tex(r[1])+'</span><span class="qq"><span class="q">'+md(r[2])+'</span>'+(r[3]?'<span class="u">'+md(r[3])+'</span>':'')+'</span></div>').join('')+(b.foot?'<div class="foot">'+md(b.foot)+'</div>':'')+'</div>');
  if(b.t==='widget')return w((b.ctx?'<p class="wctx">'+md(b.ctx)+'</p>':'')+'<div class="fig"></div><div class="ctlw"></div><p class="cap">'+md(b.caption)+'</p>');
  if(b.t==='falle')return w('<div class="falle"><div class="t">Falle: '+md(b.title)+'</div>'+b.p.map(p=>'<p>'+md(p)+'</p>').join('')+'</div>');
  if(b.t==='kontext')return w('<div class="kontext"><div class="g"><div class="l">Im Kontext</div>„'+md(b.good)+'“</div><div class="b"><div class="l">Zu wenig</div>„'+md(b.bad)+'“</div><div class="why">'+md(b.why)+'</div></div>');
  if(b.t==='weg')return w('<div class="weg"><div class="t">Vorgerechnet: '+md(b.title)+'</div><p class="q">'+md(b.q)+'</p><p class="hint">Erst selbst überlegen, dann Schritt für Schritt aufdecken.</p><div class="idee" hidden><span class="l">Idee</span><span>'+md(b.idee)+'</span></div><ol class="steps">'+b.steps.map(x=>'<li hidden><span class="s">'+md(x[0])+'</span>'+(x[1]?'<span class="why">'+md(x[1])+'</span>':'')+'</li>').join('')+'</ol><div class="erg" hidden><span class="l">Ergebnis</span><span>'+md(b.erg)+'</span></div><div class="ctl"><button class="btn pri" data-w="next">Idee zeigen</button><button class="btn sec" data-w="all">Alles zeigen</button></div></div>');
  if(b.t==='zuord')return w('<div class="paper"><div class="src"><span>Zuordnung</span></div><div style="font-weight:600;margin:6px 0">'+md(b.title)+'</div><div>'+md(b.intro)+'</div>'+(b.rows.length===4&&b.opts.length===6?'<div class="fmth"><b>Hinweis zum Format:</b> „4 zu 6“ gibt es bei Ihrer Matura nicht mehr. Dort ordnen Sie zwei Aussagen aus vier Möglichkeiten zu (2 zu 4).</div>':'')+'<div class="zu"><div>'+b.rows.map((r,i)=>'<div class="zurow"><span style="flex:1">'+(/^\\text\{[^{}]*\}$/.test(r[0])?r[0].slice(6,-1).replace(/\\%/g,'%'):tex(r[0]))+'</span><select data-i="'+i+'" aria-label="Zuordnung '+(i+1)+'"><option value="">–</option>'+b.opts.map(o=>'<option>'+o[0]+'</option>').join('')+'</select></div>').join('')+'</div><div>'+b.opts.map(o=>'<div class="zurow"><b style="width:18px">'+o[0]+'</b><span>'+md(o[1])+'</span></div>').join('')+'</div></div><div class="ctl"><button class="btn pri" data-a="chk">Prüfen</button><button class="btn sec" data-a="sol" style="color:var(--ink);border-color:rgba(31,42,68,.3)">Lösung</button></div><div class="fb"></div></div>');
  if(b.t==='check')return w('<div class="paper"><div class="src"><span>'+(/^(nach )?SRP /.test(b.src)?'Matura-Aufgabe: ':'Aufgabe ')+b.src+'</span>'+(b.link?'<a href="'+b.link+'">In der Probematura öffnen</a>':'')+'</div><p style="margin:10px 0 0">'+md(b.q)+'</p>'+(b.kind==='open'?'<textarea class="inp" placeholder="Ihr Antwortsatz …" style="margin-top:12px"></textarea>':b.kind==='term'?'<div class="ctl"><input class="inp" style="width:min(100%,360px)" placeholder="Term" aria-label="Term"></div>':(b.fields?'<div class="ctl">'+b.fields.map((f,i)=>'<label class="b6" style="display:inline-flex;align-items:center;gap:8px">'+tex(f[0])+' = <input class="inp" data-i="'+i+'" inputmode="decimal"></label>').join('')+'</div>':''))+'<div class="ctl">'+(b.kind==='open'||b.kind==='term'||b.fields?'<button class="btn pri" data-a="chk">'+(b.kind==='open'?'Vorbewerten':'Prüfen')+'</button>':'')+'<button class="btn sec" data-a="sol" style="color:var(--ink);border-color:rgba(31,42,68,.3)">Lösung</button></div><div class="fb"></div></div>');
  return ''}
function wegInit(el){const items=[el.querySelector('.idee'),...el.querySelectorAll('.steps li'),el.querySelector('.erg')],nx=el.querySelector('[data-w="next"]'),al=el.querySelector('[data-w="all"]');let k=0;
  const lab=()=>{nx.disabled=k>=items.length;nx.textContent=k>=items.length?'Fertig':k===0?'Idee zeigen':k===items.length-1?'Ergebnis zeigen':'Nächster Schritt';const h=el.querySelector('.hint');if(h)h.hidden=k>0};
  nx.onclick=()=>{if(k<items.length){items[k].hidden=false;items[k].classList.add('in');k++;lab()}};al.onclick=()=>{items.forEach(x=>x.hidden=false);k=items.length;lab()};lab()}
function zuordInit(b,el){const fb=el.querySelector('.fb');el.querySelector('[data-a="chk"]').onclick=()=>{const v=[...el.querySelectorAll('select')].map(s=>s.value),n=v.filter((x,i)=>x===b.rows[i][1]).length;fb.className='fb '+(n===4?'ok':n>=2?'half':'no');fb.textContent=n+' von 4 richtig'+(n===4?'.':'. Einen Punkt gäbe es erst für alle vier.')};
  el.querySelector('[data-a="sol"]').onclick=()=>{fb.className='fb';fb.innerHTML='<div class="ans">'+b.rows.map(r=>tex(r[0])+' → '+r[1]).join(' &nbsp; · &nbsp; ')+'</div>'}}
function checkInit(b,el,W){const fb=el.querySelector('.fb'),c=el.querySelector('[data-a="chk"]');
  if(c)c.onclick=()=>{if(b.kind==='open'){fb.className='fb';fb.innerHTML=vorb(W.rub[b.rub],el.querySelector('textarea').value);return}
    if(b.kind==='term'){const r=W.chk[b.chk](el.querySelector('input').value);fb.className='fb '+(r[0]?'ok':'no');fb.textContent=(r[0]?'✓ ':'✗ ')+r[1];return}
    const pv=(t,want)=>{t=String(t).replace(/\s/g,'').replace(/−|–/g,'-').replace(/,/g,'.');let pc=/%$/.test(t);t=t.replace(/%$/,'');let x=/^-?[\d.]+\/-?[\d.]+$/.test(t)?parseFloat(t.split('/')[0])/parseFloat(t.split('/')[1]):parseFloat(t);if(pc&&Math.abs(want)<1.5)x/=100;return x};const v=[...el.querySelectorAll('input')].map((i,k)=>pv(i.value,b.fields[k][1])),okk=b.fields.map((f,i)=>Math.abs(v[i]-f[1])<=(f[2]||1e-6));fb.className='fb '+(okk.every(Boolean)?'ok':'no');fb.textContent=okk.every(Boolean)?'Richtig.':okk.some(Boolean)?'Ein Wert stimmt.':'Noch nicht.'};
  el.querySelector('[data-a="sol"]').onclick=()=>{fb.className='fb';fb.innerHTML=(fb.innerHTML.indexOf('vorb')>=0?fb.innerHTML:'')+'<div class="ans">'+md(b.a)+'</div>'}}

window.CORE={tex,md,ev,fmt,data,save,block,wegInit,zuordInit,checkInit,vorb};
})();
