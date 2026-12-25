p='/home/claude/mt/site/probematura.html';s=open(p).read()
kit2=open('/home/claude/mt/tools/kit2.js').read()
old="return {cv,ok,no,half,inr,IN,ARW,svgPt,dragOn,ggbView,typeIn,casStep,handStep,HANDBTNS,CASBTN,binom};"
assert old in s
s=s.replace(old,"const expr=OM.expr;\n"+kit2+"\nreturn {cv,ok,no,half,inr,IN,ARW,svgPt,dragOn,ggbView,typeIn,casStep,handStep,HANDBTNS,CASBTN,binom,symBar,fx,linEq,sameEq,vorb,vorbHTML,norm};")
# grade: open
old="  if(it.type==='self'){return a.self==null?[0,'Selbst bewerten: Lösung ansehen und vergleichen.',true]:[a.self,'Selbst bewertet: '+fmt(a.self)+' P.']}"
assert old in s
s=s.replace(old,old+"\n  if(it.type==='open'){if(a.self!=null)return [a.self,'Selbst bewertet: '+fmt(a.self)+' P.'];const v=PK.vorb(it.rub,a.text);return [v.pts,v.verdict,true,v]}")
# widget: open + symbol bar for text inputs
old="  else if(it.type==='self'){el.innerHTML='<textarea class=\"inp\" aria-label=\"Antwort\"'+(lock?' disabled':'')+' placeholder=\"Antwort hier notieren …\"></textarea>';const ta=el.querySelector('textarea');ta.value=a.text||'';ta.oninput=()=>{a.text=ta.value;ch()}}"
assert old in s
s=s.replace(old,old+"\n  else if(it.type==='open'){el.innerHTML='<textarea class=\"inp\" aria-label=\"Antwort\"'+(lock?' disabled':'')+' placeholder=\"'+(it.ph||'Antwort hier schreiben …')+'\" autocapitalize=\"sentences\" spellcheck=\"true\"'+(it.rows?' style=\"min-height:'+it.rows*28+'px\"':'')+'></textarea>';const ta=el.querySelector('textarea');ta.value=a.text||'';ta.oninput=()=>{a.text=ta.value;ch()};if(!lock&&it.sym)el.appendChild(PK.symBar(el))}")
old="a.v=a.v||[];el.querySelectorAll('input').forEach(inp=>{inp.value=a.v[+inp.dataset.i]||'';inp.oninput=()=>{a.v[+inp.dataset.i]=inp.value;ch()}})}"
assert old in s
s=s.replace(old,"a.v=a.v||[];el.querySelectorAll('input').forEach(inp=>{inp.value=a.v[+inp.dataset.i]||'';inp.oninput=()=>{a.v[+inp.dataset.i]=inp.value;ch()}});if(!lock&&it.fields.some(f=>f.text))el.appendChild(PK.symBar(el));if(it.preview){const pv=document.createElement('div');pv.className='pv';el.appendChild(pv);const up=()=>{pv.innerHTML=it.preview(a.v||[])};el.addEventListener('input',up);up()}}")
# showFb for open
old="function showFb(it,A){const g=grade(it,A[it.id]),el=$('fb_'+it.id);"
assert old in s
s=s.replace(old,"function showFb(it,A){if(it.type==='open'){const a=A[it.id]||{},el=$('fb_'+it.id),v=PK.vorb(it.rub,a.text);el.className='fb';el.innerHTML=PK.vorbHTML(v,it.rub)+(a.self!=null?'<div class=\"vv ok\" style=\"margin-top:8px\">Selbst bestätigt: '+fmt(a.self)+' P.</div>':'');if(a.self==null)toggleSol(it,A,true);return}\n  const g=grade(it,A[it.id]),el=$('fb_'+it.id);")
# toggleSol self buttons for open
old="(it.type==='self'?'<div style=\"margin-top:14px;color:var(--tx)\">Wie viele Punkte hätten Sie bekommen?</div>"
assert old in s
s=s.replace(old,"((it.type==='self'||it.type==='open')?'<div style=\"margin-top:14px;color:var(--tx)\">Wie viele Punkte hätten Sie bekommen?</div>")
# renderResult
old="  const selfItems=ALLITEMS.filter(it=>it.type==='self');"
assert old in s
s=s.replace(old,"  const selfItems=ALLITEMS.filter(it=>(it.type==='self'||it.type==='open')&&(A[it.id]||{}).self==null),prov=selfItems.filter(it=>it.type==='open');")
old="(selfItems.length?'<div class=\"key\">Offene Begründungen bewerten Sie selbst mit dem Lösungsschlüssel: '+selfItems.map(it=>'<div style=\"margin-top:10px\"><b>'+it.label+'</b>: Lösung in der Aufgabe aufklappen, dann bewerten<div class=\"selfb\""
assert old in s
s=s.replace(old,"(selfItems.length?'<div class=\"key\">'+(prov.length?'Die Punktzahl enthält '+prov.length+' vorläufig bewertete Antwort'+(prov.length>1?'en':'')+'. ':'')+'Offene Antworten bestätigen Sie selbst mit dem Lösungsschlüssel: '+selfItems.map(it=>'<div style=\"margin-top:10px\"><b>'+it.task.nr+' '+(it.label||'')+'</b>: '+(it.type==='open'?'Vorbewertung '+fmt(grade(it,A[it.id])[0])+' P., ':'')+'Lösung in der Aufgabe aufklappen, dann bewerten<div class=\"selfb\"")
# kontext button in tools
old="+(it.walk?'<button class=\"btn sec sm\" data-a=\"walk\">Lösungsweg</button>':'');"
assert old in s
s=s.replace(old,"+(it.walk?'<button class=\"btn sec sm\" data-a=\"walk\">Lösungsweg</button>':'')+(it.kontext?'<button class=\"btn sec sm\" data-a=\"ktx\">Was heißt „im Kontext“?</button>':'');")
old="      const wb=tl.querySelector('[data-a=\"walk\"]');if(wb)wb.onclick=()=>toggleWalk(it);"
assert old in s
s=s.replace(old,old+"\n      const kb=tl.querySelector('[data-a=\"ktx\"]');if(kb)kb.onclick=()=>{const h=$('hint_'+it.id);h.innerHTML=h.dataset.k?'':'<div class=\"ktx\"><div class=\"kh\">Im Kontext heißt hier</div>'+it.kontext+'</div>';h.dataset.k=h.dataset.k?'':'1'};")
# CSS
i=s.index('.nav28{')
css=""".symbar{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.symbar button{min-width:42px;min-height:40px;border-radius:8px;border:1.5px solid rgba(31,42,68,.35);background:#fff;color:var(--ink);font:17px 'B612 Mono',monospace;cursor:pointer}
.pv{margin-top:10px;font-size:16px;color:var(--ink);min-height:24px}.pv .lb{font:12px 'B612 Mono',monospace;color:#5C6478;margin-right:8px}
.vorb{margin-top:6px;border:1.5px solid rgba(31,42,68,.18);border-radius:12px;padding:12px 16px;background:#fff;color:var(--ink);font-weight:400}
.vorb .vh{font:12px 'B612 Mono',monospace;color:#5C6478}.vorb .vv{font-weight:600;margin:4px 0 6px}.vv.ok{color:#0E7A43}.vv.half{color:#9A5B00}.vv.no{color:#B4321B}
.vorb ul{list-style:none;margin:0;padding:0}.vorb li{display:flex;gap:10px;padding:4px 0;color:#5C6478}.vorb li span{flex:0 0 16px;font-weight:700}.vorb li.y{color:var(--ink)}.vorb li.y span{color:#0E7A43}.vorb li.w{color:#9A5B00}
.vorb .vn{font-size:13px;color:#5C6478;margin-top:8px}
.ktx{margin:0 32px 20px;padding:16px 20px;border-radius:14px;background:#12101F;border:1px solid #3B2D63;color:#E6ECF5;font-size:15px}.ktx .kh{font:12px 'B612 Mono',monospace;color:var(--magenta);margin-bottom:6px}
"""
s=s[:i]+css+s[i:]
open(p,'w').write(s)
print('ok')
