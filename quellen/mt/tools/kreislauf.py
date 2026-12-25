#!/usr/bin/env python3
"""Lernkreislauf in „Üben“ und „Probematura“ (Patch für probematura.html):
Aufgaben zu einer Station (#ueben-an3-3, #ueben-t2), Wiederholen nach 2, 7 und 21 Tagen (MT2.rep in v2/v2.js),
Ergebnisse der Probematura zählen mit, Auswertung nach Gebiet und Grundkompetenz mit Vorschlag."""

CSS = """<style>.nx3{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin:12px 0 4px}.nx3>div{display:flex;flex-direction:column;gap:6px;padding:16px 18px;border-radius:14px;border:1px solid var(--line2);background:rgba(255,255,255,.03)}.nx3 b{font-size:18px;line-height:1.25}.nx3 p{margin:0;font-size:15px;color:var(--tx2);flex:1}.nx3 .bt{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.arb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:18px 0 6px}.arb span{display:block;font-size:15px;color:var(--tx2);margin-bottom:6px}.arb b{color:var(--tx);white-space:nowrap}.arb i{display:block;height:8px;border-radius:4px;background:rgba(201,210,224,.14);overflow:hidden}.arb i::after{content:'';display:block;height:100%;width:var(--w);background:var(--green)}@media (max-width:640px){.arb{grid-template-columns:repeat(2,minmax(0,1fr))}}.result td .gkc{margin-left:8px;font-size:12px}</style>
"""

def build(h):
    def one(a, b, n=1):
        nonlocal h
        assert h.count(a) == n, (a[:90], h.count(a))
        h = h.replace(a, b)
    one("</head>", CSS + "</head>")
    one("const {fmt,X,RM}=OM;", "const {fmt,X,RM}=OM,MR=MT2.rep;")
    i = h.rindex("<script>\n", 0, h.index("const {fmt,X,RM}=OM,MR=MT2.rep;"))
    h = h[:i] + '<script src="gk-index.js"></script>\n<script src="v2.js"></script>\n' + h[i:]
    # Wiederholen: fällig nach der Leiter 2, 7, 21 Tage
    i = h.index("const UEDUE=2*864e5"); j = h.index("\n", i)
    h = h[:i] + ("/* Wann ist eine Aufgabe zum Wiederholen dran? 0: gar nicht */\n"
        "const ueDue=t=>Math.min(...t.items.map(id=>{const x=MR.an(ueRes(t.term,id));return x?x.d:Infinity}));") + h[j:]
    i = h.index("  const weak=P.filter("); j = h.index("\n", i)
    h = h[:i] + ("  const now=Date.now(),weak=P.filter(t=>ueDue(t)<Infinity).sort((a,b)=>ueDue(a)-ueDue(b)),due=weak.filter(t=>ueDue(t)<=now),later=weak.filter(t=>ueDue(t)>now),nextDue=later.length?ueDue(later[0]):0;\n"
        "  const wv=Object.keys(data.wv||{}).map(k=>Object.assign({k},data.wv[k],MR.an(data.wv[k]))).sort((a,b)=>a.d-b.d);\n"
        "  Object.keys(data.gk||{}).forEach(k=>{if(data.gk[k]&&(MT2.find(k)||{}).p)MR.start(data,k)});\n"
        "  /* geschaffte Stationen, die nach 7 oder 21 Tagen eine neue Aufgabe bekommen */\n"
        "  const auf=MR.faellig(data).gz,neu=k=>uePick(P,x=>x===k,1).find(t=>t.teil===1),dran=due.length+auf.length;") + h[j:]
    one("'<button class=\"ue-tile\" data-ue=\"weak\"'+(weak.length?'':' disabled')+'>", "'<button class=\"ue-tile\" data-ue=\"weak\"'+(weak.length||auf.length?'':' disabled')+'>")
    i = h.index("'+(due.length?due.length+(due.length===1?' Aufgabe fällig'"); j = h.index("</span></button>'+", i)
    h = h[:i] + ("'+(dran?dran+(dran===1?' Aufgabe fällig':' Aufgaben fällig'):weak.length?weak.length+' vorgemerkt':'Noch keine')+'</span><span class=\"ue-p\">'+(dran?[due.length?due.length+(due.length===1?' Fehler':' Fehler'):'',auf.length?auf.length+(auf.length===1?' geschaffte Station':' geschaffte Stationen')+' auffrischen':''].filter(Boolean).join(', ')+(later.length?'. '+later.length+(later.length===1?' weitere kommt':' weitere kommen')+' später':''):"
        "weak.length?'Wieder fällig ab '+new Date(nextDue).toLocaleDateString('de-AT',{day:'numeric',month:'numeric'})+' Früher üben geht auch.':'Falsches kommt nach 2, 7 und 21 Tagen wieder, auch aus der Probematura')+'") + h[j:]
    one("  h+='<div class=\"ue-t2t\"><span class=\"ue-t2l\">Teil 2 nach Thema</span>'",
        "  if(wv.length)h+='<div class=\"ue-t2t\"><span class=\"ue-t2l\">Aus den Stationen offen</span>'+wv.slice(0,12).map(x=>'<a class=\"btn sec sm\" href=\"grundkompetenzen.html#'+x.h+'\">'+x.n+(x.d>now?' <span class=\"ue-t2n\">ab '+new Date(x.d).toLocaleDateString('de-AT',{day:'numeric',month:'numeric'})+'</span>':'')+'</a>').join('')+'</div>';\n"
        "  h+='<div class=\"ue-t2t\"><span class=\"ue-t2l\">Teil 2 nach Thema</span>'")
    one("ueStart((due.length?due:later.sort((a,b)=>ueWeakT(a)-ueWeakT(b))).slice(0,10),'Wiederholen');",
        "{const L=due.slice(0,10);auf.forEach(g=>{if(L.length<10){const t=neu(g);if(t&&!L.includes(t))L.push(t)}});ueStart(L.length?L:later.slice(0,10),'Wiederholen')}")
    # Fünf Aufgaben zu einer Station: zuerst dieselbe Kompetenz, dann das Gebiet, Ungelöstes zuerst
    one("function renderUeben(){", """function ueStation(s){const P=uePool();history.replaceState(null,'','#ueben');
  if(s==='t2'){ueStart([shuffle(P.filter(t=>t.teil===2&&t.term!=='nv-2027'))[0]],'Teil 2');return}
  const x=MT2.all().find(y=>y.s+'-'+y.i===s);if(!x){renderUeben();return}
  const alt=t=>t.items.some(id=>ueRes(t.term,id)),nimm=f=>shuffle(P.filter(t=>t.teil===1&&f(t))).sort((a,b)=>alt(a)-alt(b)),A=nimm(t=>t.ks.includes(x.gk)).slice(0,5);
  ueStart(A.concat(nimm(t=>t.gs.includes(x.s)&&!A.includes(t)).slice(0,5-A.length)),x.gk+' '+x.t)}
function renderUeben(){""")
    one("if(h==='ueben'||h==='ueben-run'){loadAll(()=>h==='ueben'?renderUeben():renderUeRun());return}",
        "if(/^ueben/.test(h)){const st=(h.match(/^ueben-(t2|[a-z]{2}\\d-\\d+)$/)||[])[1];loadAll(()=>st?ueStation(st):h==='ueben-run'?renderUeRun():renderUeben());return}")
    one("<a class=\"btn sec\" href=\"#ueben\">Zur Übersicht</a><button class=\"btn pri\" id=\"again\">Gleiche Aufgaben nochmal</button></div>'",
        "<a class=\"btn sec\" href=\"#ueben\">Zur Übersicht</a><button class=\"btn sec\" id=\"again\">Gleiche Aufgaben nochmal</button>'+(nx?'<a class=\"btn pri\" href=\"grundkompetenzen.html#'+nx.s.s+'-'+nx.n+'\">Weiter lernen: '+nx.s.t+'</a>':'')+'</div>'")
    one("const okN=n-half-bad,", "const nx=MT2.next(data),okN=n-half-bad,")
    # Wer eine Aufgabe noch einmal bekommt, soll nicht die alte Antwort sehen
    one("UE.hs={};save(data);location.hash='ueben-run'}", "ueLeer(U.sess.list);UE.hs={};save(data);location.hash='ueben-run'}\nfunction ueLeer(L){const A=ueData().ans;L.forEach(([t,nr])=>{const k=window.TERMDATA[t]&&window.TERMDATA[t].tasks.find(x=>x.nr===nr);if(k&&A[t])k.items.forEach(i=>delete A[t][i.id])})}")
    one("$('again').onclick=()=>{S.i=0;UE.hs={};", "$('again').onclick=()=>{S.i=0;ueLeer(S.list);UE.hs={};")
    # Ergebnisse festhalten: beim Üben, bei „Mit Hilfe“ (Prüfen) und beim Abgeben des Ernstfalls
    i = h.index("function ueRec(it,pts){"); j = h.index("\n", i)
    h = h[:i] + """let REC=true;
function merke(term,id,gk,p,h){const U=ueData(),k=term+':'+id,gut=p>=1&&h<3;U.res[k]=Object.assign({p,t:Date.now(),h},MR.weiter(U.res[k],gut));MR.zug(data,gkKey(gk),gut);save(data)}
function ueRec(it,pts,A){if(!REC||!ueAnswered(A[it.id]))return;const tk=T.tasks.find(t=>t.items.includes(it)),offen=k=>!!($(k+it.id)||{}).innerHTML;
  if(UE.on)merke(UE.term,it.id,it.gk,pts,tk?ueLevel(it,tk):0);else merke(it.srcTerm||T.id,it.srcId||it.id,it.gk,pts,it.type!=='self'&&(offen('sol_')||offen('walk_'))?3:0)}
/* Nach dem Abgeben: Beantwortetes zählt, leere Teil-1-Aufgaben zählen als falsch, wenn wenigstens die Hälfte von Teil 1 bearbeitet ist */
function festhalten(A){const L=ALLITEMS.filter(it=>!it.entf),an=it=>ueAnswered(A[it.id]),halb=L.filter(it=>it.task.teil===1&&an(it)).length>=12;
  L.forEach(it=>{const leer=!an(it);if(leer&&(it.task.teil===2||!halb))return;const g=leer?[0]:grade(it,A[it.id]);if(it.type==='self'&&(A[it.id]||{}).self==null&&!leer)return;merke(it.srcTerm||T.id,it.srcId||it.id,it.gk,g[0],0)})}""" + h[j:]
    one("ueRec(it,a.self!=null?a.self:v.pts);", "ueRec(it,a.self!=null?a.self:v.pts,A);")
    one("ueRec(it,g[0]);", "ueRec(it,g[0],A);")
    one("if(lock)showFb(it,A);", "if(lock){REC=false;showFb(it,A);REC=true}")
    one("rec.points=total(A).tot;save(data);clearInterval(timerInt);route();", "rec.points=total(A).tot;festhalten(A);save(data);clearInterval(timerInt);route();")
    # Auswertung
    one("function renderResult(A,rec){", """/* Wo gingen die meisten Punkte verloren? Verlorene Punkte mal Häufigkeit in der Matura. */
const quelle=nr=>T.id==='mix'?data.mix.list[nr-1]:[T.id,nr];
function vorschlag(A){const V={};ALLITEMS.forEach(it=>{const k=gkKey(it.gk),x=MT2.find(k);if(!x||it.entf)return;const w=1-grade(it,A[it.id])[0];if(w>0&&(it.task.teil===1||ueAnswered(A[it.id]))){V[k]=V[k]||{x,w:0,l:[]};V[k].w+=w;V[k].l.push(it.task.nr+(it.task.teil===2&&it.label?' '+it.label:''))}});
  return Object.values(V).sort((a,b)=>b.w*(4+b.x.n)-a.w*(4+a.x.n)).slice(0,3)}
function renderResult(A,rec){""")
    one("  '<table><tbody>'+T.tasks.map(t=>{", """  (()=>{const N={AG:'Algebra, Geometrie',FA:'Funktionen',AN:'Analysis',WS:'Wahrscheinlichkeit'},B={};T.tasks.filter(t=>t.teil===1).forEach(t=>{const a=gkKey(t.items[0].gk).slice(0,2);if(N[a]){B[a]=B[a]||[0,0];B[a][0]+=taskPts(t,A);B[a][1]+=taskMax(t)}});const V=vorschlag(A),F=T.tasks.filter(t=>t.items.some(it=>grade(it,A[it.id])[0]<1&&(t.teil===1||ueAnswered(A[it.id]))));
    return '<div class="arb">'+Object.keys(N).filter(a=>B[a]).map(a=>'<div><span>'+N[a]+' <b>'+fmt(B[a][0])+' von '+B[a][1]+'</b></span><i style="--w:'+Math.round(100*B[a][0]/B[a][1])+'%"></i></div>').join('')+'</div>'+
      (V.length?'<h3 style="margin:22px 0 0;font-size:22px">Das bringt jetzt am meisten</h3><p style="color:var(--tx2);font-size:15px;margin:4px 0 0">Verlorene Punkte, gewichtet nach der Häufigkeit in der Matura.</p><div class="nx3">'+V.map(v=>'<div><b>'+v.x.t+'</b><p>'+v.x.gk+', '+(v.l.length>1?'Aufgaben ':'Aufgabe ')+v.l.join(', ')+(v.x.n?'. Kam '+v.x.n+'-mal in 17 Terminen.':'.')+'</p><div class="bt"><a class="btn pri sm" href="grundkompetenzen.html#'+v.x.s+'-'+v.x.i+'">Zur Station</a>'+(v.x.p?'<a class="btn sec sm" href="#ueben-'+v.x.s+'-'+v.x.i+'">5 Aufgaben üben</a>':'')+'</div></div>').join('')+'</div>':'')+
      (F.length?'<div style="margin:12px 0 20px"><button class="btn sec" id="fehlerUeben">Fehler jetzt üben ('+Math.min(12,F.length)+(F.length>12?' von '+F.length:'')+')</button> <span style="color:var(--tx3);font-size:14px">Sonst kommen sie in zwei Tagen in „Üben“ wieder.</span></div>':'')})()+
  '<table><tbody>'+T.tasks.map(t=>{""")
    one("(Best-of, fällt weg)</span>':'')+'</td><td", "(Best-of, fällt weg)</span>':'')+(t.teil===1&&t.items[0].gk?' <span class=\"gkc\">'+gkChip(t.items[0].gk)+'</span>':'')+'</td><td")
    one("  $('resultBox').querySelectorAll('.selfb').forEach(g=>", "  const fu=$('fehlerUeben');if(fu)fu.onclick=()=>ueStart(T.tasks.filter(t=>t.items.some(it=>grade(it,A[it.id])[0]<1&&(t.teil===1||ueAnswered(A[it.id])))).slice(0,12).map(t=>{const q=quelle(t.nr);return {term:q[0],nr:q[1]}}),'Fehler aus der Probematura');\n  $('resultBox').querySelectorAll('.selfb').forEach(g=>")
    return h
