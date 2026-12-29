/* Aufgaben in den Stationen: Zahlenfelder, Term, Antwortsatz, Ankreuzen (mc), Zuordnen (zu), Lückentext (lu).
   Antworten bleiben gespeichert (data.ca). Ein ernsthafter Versuch genügt, damit die Station zählt.
   Falsch oder nur mit Lösung geschafft: Die Aufgabe kommt in „Üben“ nach 2, 7 und 21 Tagen wieder (echte SRP-Aufgabe: data.ue.res, eigene Aufgabe: data.wv; Leiter: MT2.rep). */
(function(){
const C=window.CORE,{tex,md}=C,data=C.data,save=()=>C.save(data);
data.ca=data.ca||{};data.wv=data.wv||{};
const FB=key=>(((window.TXT||{}).FB||{})[key])||{};
/* Etikett: „Matura-Aufgabe“ nur bei Wortlaut und Format des Originals (b.voll). Gekürzte oder umgebaute Fassungen heißen „Nach SRP …“. */
const isSrp=b=>/^(nach )?SRP /.test(b.src);
function num(t){t=String(t==null?'':t).replace(/[€°%\s]|cm|kg/g,'').replace(/−|–/g,'-');t=t.replace(/^[a-z]\w?=/i,'').replace(/^(-?[\d.,/]+)[a-zäöü][a-zäöü\/]*[²³]?$/i,'$1');if(/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)&&t.length>4)t=t.replace(/\./g,'');t=t.replace(/,/g,'.');
  if(/^-?[\d.]+\/-?[\d.]+$/.test(t)){const p=t.split('/');return parseFloat(p[0])/parseFloat(p[1])}return /^-?(\d+\.?\d*|\.\d+)$/.test(t)?parseFloat(t):NaN}
function val(t,want){let x=num(t);const p=String(t).trim().match(/^-?\d+\.\d{3}$/);if(p&&Math.abs(+p[0]-want)<Math.abs(x-want))x=+p[0];return /%\s*$/.test(String(t).trim())&&Math.abs(want)<1.5?x/100:x}
/* Was ist an der Zahl falsch? Zuerst die eigenen Hinweise der Aufgabe, dann die üblichen Verwechslungen. */
function why(x,f,i,b,own){const w=f[1],tol=f[2]||1e-6;if(isNaN(x))return 'Bitte eine Zahl eintragen.';
  const h=(own||[]).filter(y=>y[0]===i&&Math.abs(y[1]-x)<=Math.max(1e-6,Math.abs(y[1])*.006)).sort((p,q)=>Math.abs(p[1]-x)-Math.abs(q[1]-x))[0];if(h)return h[2];
  if(b.fields.some((g,j)=>j!==i&&g[1]!==w&&Math.abs(g[1]-x)<=(g[2]||1e-6)))return 'Dieser Wert gehört in ein anderes Feld.';
  if(w&&Math.abs(x+w)<=Math.max(tol,Math.abs(w)*.002))return 'Der Betrag stimmt, das Vorzeichen nicht.';
  if(w&&(Math.abs(x*100-w)<=Math.abs(w)*.006||Math.abs(x/100-w)<=Math.abs(w)*.006))return 'Um den Faktor 100 daneben: Prozent und Dezimalzahl verwechselt?';
  if(w&&(Math.abs(x*10-w)<=Math.abs(w)*.004||Math.abs(x/10-w)<=Math.abs(w)*.004))return 'Um den Faktor 10 daneben. Prüfen Sie das Komma.';
  if(w&&x&&Math.abs(x*w-1)<=.004&&Math.abs(w)!==1)return 'Das ist der Kehrwert: Zähler und Nenner sind vertauscht.';
  if(w&&Math.abs(x-w)<=Math.abs(w)*.012)return 'Knapp daneben. Rechnen Sie mit mehr Stellen und runden Sie erst am Schluss.';
  if(w&&(Math.abs(x-2*w)<=Math.abs(w)*.004||Math.abs(2*x-w)<=Math.abs(w)*.004))return 'Um den Faktor 2 daneben.';
  const nah=(p,q)=>Math.abs(p-q)<=Math.max(1e-9,Math.abs(q)*.004);
  if(w>0&&w<1&&nah(x,1-w)&&!nah(w,.5))return 'Das ist der Rest auf 1, also die Gegenwahrscheinlichkeit. Ist das Gegenteil gefragt?';
  if(Math.abs(w)<3&&w%1&&(nah(x,w-1)||nah(x,w+1)))return 'Genau 1 daneben. Änderungsfaktor und relative Änderung unterscheiden sich um 1.';
  if(w>0&&w!==1&&nah(x,w*w))return 'Zum Schluss fehlt noch die Wurzel.';
  if(w>0&&x>0&&w!==1&&nah(x*x,w))return 'Eine Wurzel zu viel, oder ein Quadrat ist vergessen.';
  if(w&&(Math.abs(x)>20*Math.abs(w)||Math.abs(w)>20*Math.abs(x)))return 'Überschlagen Sie: Kann das Ergebnis so '+(Math.abs(x)>Math.abs(w)?'groß':'klein')+' sein?';
  return x>w?'Zu groß.':'Zu klein.'}
const sel=(i,o,lab)=>'<select data-i="'+i+'" aria-label="'+lab+'"><option value="">bitte wählen</option>'+o.map((x,k)=>'<option value="'+k+'">'+x+'</option>').join('')+'</select>';
function html(b,id){const multi=b.mc&&b.mc.r.length>1;
  return '<div class="paper" id="b-'+id+'"><div class="src"><span>'+(b.voll?'Matura-Aufgabe: '+b.src:isSrp(b)?'Nach '+b.src.replace(/^nach /,''):'Aufgabe '+b.src)+'</span>'+(b.link?'<a href="'+b.link+'">'+(b.voll?'In der Probematura öffnen':'Original in der Probematura')+'</a>':'')+'</div><p class="qq">'+md(b.q)+'</p>'+(b.svg?'<div class="abb">'+b.svg+'</div>':'')+
    (b.kind==='open'?'<textarea class="inp" placeholder="Ihr Antwortsatz …" aria-label="Antwortsatz"></textarea>':
     b.kind==='term'?'<div class="ctl"><input class="inp wide" placeholder="Term" aria-label="Term" autocapitalize="off" autocomplete="off" spellcheck="false"></div>':
     b.mc?'<p class="mch">'+(multi?b.mc.r.length+' Antworten sind richtig.':'Eine Antwort ist richtig.')+'</p><div class="mc" role="group">'+b.mc.o.map((o,i)=>'<button type="button" data-o="'+i+'" aria-pressed="false"><i></i><span>'+md(o)+'</span></button>').join('')+'</div>':
     b.zu?(b.zu.z.length===4&&b.zu.o.length===6?'<div class="fmth"><b>Hinweis zum Format:</b> „4 zu 6“ gibt es bei Ihrer Matura nicht mehr. Dort ordnen Sie zwei Aussagen aus vier Möglichkeiten zu (2 zu 4). Hier steht noch das Format des Originals.</div>':'')+'<div class="zul">'+b.zu.o.map((o,i)=>'<div><b>'+'ABCDEFGH'[i]+'</b><span>'+md(o)+'</span></div>').join('')+'</div><div class="zuz">'+b.zu.z.map((z,i)=>'<label><span>'+md(z[0])+'</span>'+sel(i,b.zu.o.map((_,k)=>'ABCDEFGH'[k]),'Zuordnung '+(i+1))+'</label>').join('')+'</div>':
     b.lu?'<p class="lu">'+b.lu.map((x,i)=>typeof x==='string'?md(x):sel(i,x[0],'Lücke')).join('')+'</p>':
     '<div class="ctl fd">'+b.fields.map((f,i)=>'<label>'+tex(f[0])+' = <input class="inp" data-i="'+i+'" inputmode="text" autocomplete="off"></label>').join('')+'</div>')+
    '<div class="ctl"><button type="button" class="btn pri" data-a="chk">'+(b.kind==='open'?'Vorbewerten':'Prüfen')+'</button><button type="button" class="btn sec" data-a="sol">Lösung</button></div><div class="fb" aria-live="polite"></div><div class="lsg" hidden></div></div>'}
function init(b,el,W,o){const fb=el.querySelector('.fb'),ls=el.querySelector('.lsg'),key=o.key,own=FB(key),q=s=>[...el.querySelectorAll(s)];let R=data.ca[key]=data.ca[key]||{},n=0;
  const read=()=>b.kind==='open'?el.querySelector('textarea').value:b.kind==='term'?el.querySelector('input').value:b.mc?q('.mc [aria-pressed="true"]').map(x=>+x.dataset.o):b.zu||b.lu?q('select').map(s=>s.value):q('input').map(i=>i.value);
  const write=v=>{if(v==null)return;if(b.kind==='open')el.querySelector('textarea').value=v;else if(b.kind==='term')el.querySelector('input').value=v;else if(b.mc)q('.mc button').forEach(x=>x.setAttribute('aria-pressed',v.includes(+x.dataset.o)));else q(b.zu||b.lu?'select':'input').forEach((x,i)=>{x.value=v[i]||''})};
  /* Bewertung: {s: Anteil 0 bis 1, ernst: ernsthafter Versuch?, h: Rückmeldung} */
  const rate=()=>{const v=read();
    if(b.kind==='open'){const h=C.vorb(W.rub[b.rub],v),c=(h.match(/class="vv (\w+)/)||[])[1];return {s:c==='ok'?1:c==='half'?.5:0,ernst:v.trim().split(/\s+/).length>=4,h}}
    if(b.kind==='term'){const r=W.chk[b.chk](v);return {s:r[0]?1:0,ernst:v.replace(/\s/g,'').length>=2,h:r[1]}}
    if(b.mc){const r=b.mc.r,ok=v.length===r.length&&r.every(x=>v.includes(x)),bad=v.filter(x=>!r.includes(x));
      return {s:ok?1:0,ernst:v.length>0,h:!v.length?'Bitte zuerst etwas ankreuzen.':ok?'Richtig.':v.length<r.length&&!bad.length?'Das stimmt, es fehlt aber noch eine Antwort.':(bad.map(x=>(own.mc||{})[x]).filter(Boolean)[0])||(r.length>1&&bad.length<v.length?'Eine Antwort stimmt, eine nicht.':'Noch nicht. Prüfen Sie Ihre Wahl an einem Zahlenbeispiel oder am Graphen und schließen Sie dann aus, was nicht passt.')}}
    if(b.zu||b.lu){const want=b.zu?b.zu.z.map(z=>z[1]):b.lu.filter(x=>typeof x!=='string').map(x=>x[1]),okk=want.map((w,i)=>v[i]!==''&&+v[i]===w),k=okk.filter(Boolean).length;q('select').forEach((s,i)=>{s.classList.toggle('ok',okk[i]);s.classList.toggle('no',v[i]!==''&&!okk[i])});
      return {s:k===want.length?1:0,ernst:v.every(x=>x!==''),h:k===want.length?'Richtig.':v.some(x=>x==='')?'Bitte überall etwas auswählen.':k+' von '+want.length+' richtig. Rot markiert ist, was noch nicht passt.'}}
    const okk=b.fields.map((f,i)=>Math.abs(val(v[i],f[1])-f[1])<=(f[2]||1e-6)),all=okk.every(Boolean);q('input').forEach((s,i)=>{s.classList.toggle('ok',okk[i]);s.classList.toggle('no',v[i].trim()!==''&&!okk[i])});
    return {s:all?1:0,ernst:v.every(x=>!isNaN(num(x))),h:all?'Richtig.':b.fields.map((f,i)=>okk[i]?'':(b.fields.length>1?tex(f[0])+': ':'')+why(val(v[i],f[1]),f,i,b,own.fb)).filter(Boolean).join('<br>')}};
  const ueKey=()=>{const m=String(b.link||'').match(/#(\d{4}-\d{2})-lern-(\d+)/);if(!m)return null;if(+m[2]<=24)return m[1]+':A'+m[2];const t=b.src.match(/Aufgabe (\d+)\s*([a-d]\d?)/);return t?m[1]+':'+t[1]+t[2]:null};
  const merk=(p)=>{const k=ueKey(),U=data.ue=data.ue||{};U.res=U.res||{};const gut=p>=1&&!R.l;if(k)U.res[k]=Object.assign({p,t:Date.now(),h:R.l?3:0},MT2.rep.weiter(U.res[k],gut));
    else{const w=MT2.rep.weiter(data.wv[key],gut);if(w.d)data.wv[key]=Object.assign({t:Date.now(),h:o.hash,n:o.name},w);else delete data.wv[key]}};
  const show=(r,fresh)=>{const ok=r.s>=1;fb.className='fb '+(ok?'ok':r.s>0?'half':'no');
    let h=b.kind==='open'?r.h:(ok?'<span class="fm">✓</span> ':'')+md(r.h);
    if(!ok&&r.ernst&&own.tip&&b.kind!=='open')h+='<p class="ft"><b>Tipp:</b> '+md(own.tip)+'</p>';
    if(fresh&&r.ernst)h+='<p class="fn">'+(ok&&!R.l?'':ok?'Sie haben die Lösung vorher gesehen. Die Aufgabe kommt deshalb in zwei Tagen in „Üben“ noch einmal.':'Versuchen Sie es noch einmal oder sehen Sie die Lösung an. Die Aufgabe kommt in „Üben“ wieder.')+'</p>';
    else if(fresh&&!r.ernst)h+='<p class="fn">Das zählt noch nicht als Versuch. '+(b.kind==='open'?'Schreiben Sie wenigstens einen kurzen Satz.':b.kind==='term'?'Tragen Sie einen Term ein.':'Füllen Sie alles aus, auch wenn Sie unsicher sind.')+'</p>';
    if(fresh&&ok&&b.kind!=='open'){ls.hidden=false;ls.innerHTML='<div class="ans"><b>So geht es:</b> '+md(b.a)+'</div>'}
    fb.innerHTML=h};
  write(R.v);if(R.s!=null)show(rate(),false);
  el.addEventListener('input',()=>{R.v=read();save()});el.addEventListener('change',()=>{R.v=read();save()});
  if(b.mc)el.querySelector('.mc').onclick=e=>{const t=e.target.closest('[data-o]');if(!t)return;const on=t.getAttribute('aria-pressed')==='true';if(b.mc.r.length===1)q('.mc button').forEach(x=>x.setAttribute('aria-pressed','false'));t.setAttribute('aria-pressed',b.mc.r.length===1?'true':String(!on));R.v=read();save();fb.innerHTML='';fb.className='fb'};
  el.querySelector('[data-a="chk"]').onclick=()=>{const r=rate();R.v=read();if(r.ernst){R.s=r.s;R.t=Date.now();merk(r.s)}save();show(r,true);if(r.ernst)o.onTry(r.s)};
  el.querySelector('[data-a="sol"]').onclick=()=>{if(R.s==null||R.s<1)R.l=1;save();ls.hidden=false;ls.innerHTML='<div class="ans">'+md(b.a)+'</div>'+(R.s==null?'<p class="fn">Für die Station zählt erst ein eigener Versuch.</p>':'')};
  if(b.kind==='term'||b.fields)q('input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter')el.querySelector('[data-a="chk"]').click()}))}
window.AUFG={html,init,versucht:key=>!!(data.ca[key]&&data.ca[key].s!=null)};
})();
