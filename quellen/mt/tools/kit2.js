/* --- Freie Eingabe: Symbolleiste, Formeln mit Integralen, Gleichungen, Vorbewertung --- */
const SYMS=['∫','²','³','√','π','·','′','≈','<','>','≤','≥'];
function symBar(root){const bar=document.createElement('div');bar.className='symbar';bar.setAttribute('aria-label','Sonderzeichen einfügen');
  bar.innerHTML=SYMS.map(c=>'<button type="button" data-s="'+c+'">'+c+'</button>').join('');let last=null;
  root.addEventListener('focusin',e=>{if(e.target.matches('input,textarea'))last=e.target});
  bar.addEventListener('pointerdown',e=>e.preventDefault());
  bar.querySelectorAll('button').forEach(b=>b.onclick=()=>{const f=last||root.querySelector('input:not([type=range]),textarea');if(!f||f.disabled)return;const s=b.dataset.s,ins=s==='∫'?'∫(;) dx':s==='√'?'√()':s;
    const p=f.selectionStart==null?f.value.length:f.selectionStart,q=f.selectionEnd==null?p:f.selectionEnd;f.value=f.value.slice(0,p)+ins+f.value.slice(q);const c=s==='∫'?p+2:s==='√'?p+2:p+ins.length;f.focus();try{f.setSelectionRange(c,c)}catch(e){}f.dispatchEvent(new Event('input',{bubbles:true}))});
  return bar}
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',SUB='₀₁₂₃₄₅₆₇₈₉';
function norm(s){return String(s||'').replace(/[−–]/g,'-').replace(/[·×]/g,'*').replace(/[′´`’]/g,"'").replace(/√\s*\(/g,'sqrt(')}
/* Funktionsaufrufe f(…) durch Vorlagen ersetzen, @ steht für das Argument */
function inl(s,fns){let k=0,ch=true;while(ch&&k++<20){ch=false;for(const n of Object.keys(fns)){const re=new RegExp('(^|[^a-zA-Z])'+n.replace("'","\\'")+'\\s*\\(([^()]*)\\)');const m=s.match(re);if(m){s=s.slice(0,m.index+m[1].length)+'('+fns[n].replace(/@/g,'('+m[2]+')')+')'+s.slice(m.index+m[0].length);ch=true}}}return s}
function simpson(f,a,b){const n=200,h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3}
/* Wertet einen Term mit Integralen aus. fns: {r:'-0.25*(@-3)^2+4.25'} */
function fx(str,fns,vars,V){let s=norm(str).trim().replace(/^[A-Za-z]\s*=(?!=)/,'');fns=fns||{};vars=vars||[];V=V||{};
  const num=t=>{const g=expr(String(t).replace(/,/g,'.'),vars);return g?g(V):NaN};
  // GeoGebra: Integral(f, a, b)
  s=s.replace(/Integral\s*\(\s*([^,]+?)\s*,\s*([^,]+?)\s*,\s*([^)]+?)\s*\)/gi,(m,f,a,b)=>{const v=/\bt\b/.test(f)&&!/\bx\b/.test(f)?'t':'x';let g=f;if(fns[g.trim()])g=g.trim()+'('+v+')';const fe=expr(inl(g,fns).replace(/,/g,'.'),[v].concat(vars));if(!fe)return 'NaN';return '('+simpson(x=>fe(Object.assign({},V,{[v]:x})),num(a),num(b))+')'});
  let guard=0;while(s.indexOf('∫')>=0&&guard++<6){const i=s.indexOf('∫');let j=i+1,lo=null,hi=null;const sk=()=>{while(s[j]===' ')j++};sk();
    const grab=()=>{sk();if(s[j]==='{'){const k=s.indexOf('}',j);const t=s.slice(j+1,k);j=k+1;return t}const m=s.slice(j).match(/^-?[\d.,]+|^[a-z]/i);if(!m)return null;j+=m[0].length;return m[0]};
    if(SUB.includes(s[j])||SUP.includes(s[j])){let a='',b='';while(SUB.includes(s[j]))a+=SUB.indexOf(s[j++]);while(SUP.includes(s[j]))b+=SUP.indexOf(s[j++]);lo=a;hi=b}
    else if(s[j]==='_'){j++;lo=grab();sk();if(s[j]==='^'){j++;hi=grab()}}
    else if(s[j]==='('||s[j]==='['){const cl=s[j]==='('?')':']',k=s.indexOf(cl,j),inner=s.slice(j+1,k).split(/[;|]/);if(inner.length===2){lo=inner[0];hi=inner[1];j=k+1}}
    else if(/^von\s/i.test(s.slice(j))){const m=s.slice(j).match(/^von\s+(-?[\d.,]+)\s+bis\s+(-?[\d.,]+)/i);if(m){lo=m[1];hi=m[2];j+=m[0].length}}
    else{const m=s.slice(j).match(/^(-?[\d.,]+)\s*\^\s*(-?[\d.,]+)/);if(m){lo=m[1];hi=m[2];j+=m[0].length}}
    if(lo==null||hi==null)return NaN;
    const rest=s.slice(j),m=rest.match(/^(.*?)\s*d\s*([a-z])(?![a-z(])/);if(!m)return NaN;let g=m[1].trim(),v=m[2];if(fns[g])g=g+'('+v+')';
    const fe=expr(inl(g,fns).replace(/,/g,'.'),[v].concat(vars));if(!fe)return NaN;const val=simpson(x=>fe(Object.assign({},V,{[v]:x})),num(lo),num(hi));
    s=s.slice(0,i)+'('+val+')'+s.slice(j+m[0].length)}
  const f=expr(inl(s,fns).replace(/,/g,'.'),vars);return f?f(V):NaN}
/* Lineare Gleichung in den Unbekannten us → normierter Koeffizientenvektor oder null */
function linEq(str,fns,us){let s=norm(str).replace(/^\s*(I{1,3}|[1-3])\s*[:.)]\s*/,'');s=inl(s,fns);const parts=s.split('=');if(parts.length!==2)return null;
  const f=expr((parts[0]+'-('+parts[1]+')').replace(/,/g,'.'),us);if(!f)return null;const at=v=>{const o={};us.forEach((u,i)=>o[u]=v[i]);return f(o)};
  const z=us.map(()=>0),k0=at(z),c=us.map((u,i)=>{const e=z.slice();e[i]=1;return at(e)-k0}),test=us.map((u,i)=>i+2),pred=k0+c.reduce((a,ci,i)=>a+ci*test[i],0);
  if(!isFinite(k0)||Math.abs(at(test)-pred)>1e-6*(1+Math.abs(pred)))return null;const v=c.concat([k0]),m=Math.max(...v.map(Math.abs));return m<1e-12?null:v.map(x=>x/m)}
function sameEq(v,w){if(!v||!w)return false;const m=Math.max(...w.map(Math.abs)),ww=w.map(x=>x/m);return [1,-1].some(sg=>v.every((x,i)=>Math.abs(x-sg*ww[i])<1e-6))}
/* Vorbewertung offener Antworten: sucht Kernaussagen und typische Fehler */
function vorb(rub,text){const t=norm(text).replace(/\s+/g,' ').trim(),words=t?t.split(' ').length:0;
  const hit=c=>(c.all||[]).every(r=>r.test(t))&&(!c.any||c.any.some(r=>r.test(t)));
  const crit=rub.crit.map(c=>({c,ok:hit(c)})),flags=(rub.flags||[]).filter(f=>f.re.test(t)),need=rub.need==null?1:rub.need,n=crit.filter(x=>x.ok).length;
  let pts=0,verdict,cls;if(!t){verdict='Noch nichts geschrieben.';cls='no'}
  else if(words<(rub.min||3)){verdict='Voraussichtlich 0 P.: Für eine Begründung ist das zu kurz.';cls='no'}
  else if(flags.some(f=>f.fatal)){verdict='Voraussichtlich 0 P.';cls='no'}
  else if(n>=need){pts=1;verdict=flags.length?'Voraussichtlich 1 P., aber eine Aussage sollten Sie prüfen.':'Voraussichtlich 1 P.';cls=flags.length?'half':'ok'}
  else if(n>0){verdict='Unsicher: Ein Teil ist da, es fehlt noch etwas.';cls='half'}else{verdict='Voraussichtlich 0 P.: Keine der erwarteten Aussagen gefunden.';cls='no'}
  return {pts,verdict,cls,crit,flags,n,need}}
function vorbHTML(r,rub){return '<div class="vorb"><div class="vh">Vorbewertung</div><div class="vv '+r.cls+'">'+r.verdict+'</div><ul>'+r.crit.map(x=>'<li class="'+(x.ok?'y':'')+'"><span>'+(x.ok?'✓':'·')+'</span>'+x.c.t+'</li>').join('')+r.flags.map(f=>'<li class="w"><span>!</span>'+f.msg+'</li>').join('')+'</ul><div class="vn">'+(rub.need>1?'Nötig: alle '+rub.need+' Punkte der Liste. ':'Eine der Aussagen reicht. ')+'Die Vorbewertung sucht nach Kernaussagen und kann sich irren. Vergleichen Sie mit der Lösung und bestätigen Sie die Punkte selbst.</div></div>'}
