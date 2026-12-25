p='/home/claude/mt/site/probematura.html';s=open(p).read()
kit=open('/home/claude/mt/tools/kit.html').read()
assert '<script src="pm-2026-05.js"></script>' in s
s=s.replace('<script src="pm-2026-05.js"></script>',kit,1)
old="const T=window.TERM;\nconst ALLITEMS=T?T.tasks.flatMap(t=>t.items.map(it=>Object.assign(it,{task:t}))):[];"
assert old in s
s=s.replace(old,"""const AVAIL=['2026-09','2026-05'];
let T=null,ALLITEMS=[];
function useTerm(id){T=window.TERMDATA[id];ALLITEMS=T.tasks.flatMap(t=>t.items.map(it=>Object.assign(it,{task:t})))}
function loadTerm(id,cb){if(window.TERMDATA[id]){cb();return}
  app.innerHTML='<p class="lead" style="padding:56px 0">Termin wird geladen …</p>';
  const sc=document.createElement('script');sc.src='pm-'+id+'.js';sc.onload=()=>{if(window.TERMDATA[id])cb();else fail()};sc.onerror=fail;document.head.appendChild(sc);
  function fail(){app.innerHTML='<p class="lead" style="padding:56px 0">Die Datei pm-'+id+'.js wurde nicht gefunden. Sie muss im selben Ordner liegen wie diese Seite.</p><a class="btn sec" href="#">Zur Terminliste</a>'}}""",1)
old="if(m&&T&&m[1]===T.id)renderExam(m[2],m[3]?+m[3]:null);else renderList()}"
assert old in s
s=s.replace(old,"if(m&&AVAIL.includes(m[1])){const h0=location.hash;loadTerm(m[1],()=>{if(location.hash!==h0)return;useTerm(m[1]);renderExam(m[2],m[3]?+m[3]:null)})}else renderList()}",1)
old="const av=T&&t[0]===T.id,r=data.pm[t[0]]"
assert old in s
s=s.replace(old,"const av=AVAIL.includes(t[0]),r=data.pm[t[0]]",1)
open(p,'w').write(s)
print('patched')
