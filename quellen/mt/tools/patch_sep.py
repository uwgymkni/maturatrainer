d='/home/claude/mt/term/'
s=open(d+'s1.js').read()
i=s.index(" widget(el,a,ch,lock){a.v=a.v||[];const box=(i,w,lab,st)=>'<input class=\"inp\" data-i=\"'+i+'\" aria-label=\"'+lab+'\" style=\"width:'+w+'px;height:30px;min-height:0;padding:0 4px;text-align:center;'+(st||'')+'\"'+(i<2?' inputmode=\"decimal\"':'')")
j=s.index(" hints:['Aus der Änderungsrate bekommt man die Änderung durch Integrieren.']",i)
new=r""" type:'input',fields:[IN('<span class="b6">h =</span>','',320,'Ausdruck für h',{text:1,ph:'Integral: ∫ antippen, Grenzen in die Klammer'})],preview:v=>v[0]?'<span class="lb">Vorschau</span>h = '+PK.pretty(v[0]):'',
 grade:a=>{const s=String((a.v||[])[0]||'');if(!s.trim())return no('Noch nichts eingetragen.');const W=[{w:'0.3+0.01*@'},{w:'2+sin(@/3)'}],want=W.map(F=>PK.fx('∫(10;20) w(t) dt',F)),got=W.map(F=>PK.fx(s,F));
   if(/w\s*'|w′/.test(PK.norm(s)))return no('w ist bereits die Änderungsrate der Höhe. Integriert wird w selbst.');if(got.every(isNaN))return no('Den Ausdruck kann ich nicht lesen. Ein Integral schreiben Sie zum Beispiel als ∫(10;20) w(t) dt.');
   if(got.every((g,k)=>Math.abs(g-want[k])<1e-6))return ok('Richtig: h = ∫ von 10 bis 20 w(t) dt.');if(got.every((g,k)=>Math.abs(g+want[k])<1e-6))return no('Grenzen vertauscht: Unten steht der Anfang des Intervalls.');
   if(got.every((g,k)=>Math.abs(g-(PK.fx('w(20)-w(10)',W[k])))<1e-9))return no('w(20) – w(10) ist die Änderung der Wachstumsgeschwindigkeit, nicht der Höhe.');return no('Noch nicht.')},
"""
s=s[:i]+new+s[j:]
open(d+'s1.js','w').write(s)

s=open(d+'s2.js').read()
# 27a1
old="{id:'27a1',label:'a1',type:'self',"
assert old in s
s=s.replace(old,"{id:'27a1',label:'a1',type:'input',fields:[IN('<span class=\"b6\">A =</span>','',320,'Formel für A',{text:1,ph:'Formel mit r, Integral mit ∫'})],preview:v=>v[0]?'<span class=\"lb\">Vorschau</span>A = '+PK.pretty(v[0]):'',\n grade:a=>{const s=String((a.v||[])[0]||'');if(!s.trim())return no('Noch keine Formel eingetragen.');if(!/r/.test(s.replace(/[A-Za-z]{2,}/g,'')))return no('Gefragt ist eine Formel mit r. Eine Zahl allein reicht nicht.');const R=[{r:'-0.25*(@-3)^2+4.25'},{r:'0.1*@^2-0.3*@+2'}],want=R.map(F=>PK.fx('36-∫(0;6) r(x) dx',F)),got=R.map(F=>PK.fx(s,F));\n   if(got.every(isNaN))return no('Die Formel kann ich nicht lesen. Ein Integral schreiben Sie zum Beispiel als ∫(0;6) r(x) dx.');if(got.every((g,k)=>Math.abs(g-want[k])<1e-6))return ok('Richtig.');\n   if(got.every((g,k)=>Math.abs(g-(36-want[k]))<1e-6))return no('Das ist die weiße Fläche unter r. Grau ist der Rest des Quadrats.');if(got.every((g,k)=>Math.abs(g-(6-want[k]))<1e-6||Math.abs(g-(want[k]-30))<1e-6))return no('Das Quadrat hat 6 · 6 = 36 dm², nicht 6.');return no('Noch nicht.')},")
old='<p style="opacity:.75;font-size:14px">Formeln bewerten Sie selbst: Lösung ansehen und vergleichen.</p>'
assert old in s
s=s.replace(old,'')
# 27a2
i=s.index("{id:'27a2',label:'a2',type:'input',");j=s.index(" hints:['Weiß hat 36 – 15 = 21 dm².'",i)
seg=s[i:j]
q0=seg.index(" q:");q1=seg.index(" fields:[")
q=seg[q0:q1].replace('<p style="opacity:.75;font-size:14px">Zum Zeigen reichen hier die beiden Wahrscheinlichkeiten. Tragen Sie sie ein.</p>','')
new="{id:'27a2',label:'a2',type:'open',rows:3,sym:true,ph:'Rechnung und Vergleich, z. B. P(E₁) = …',\n"+q+r""" rub:{min:1,need:2,crit:[{t:'P(E₁) = (21/36)² ≈ 0,34 berechnet',any:[/0[.,]34/,/441\s*\/\s*1296/,/49\s*\/\s*144/,/\(\s*21\s*\/\s*36\s*\)\s*(\^\s*2|²)/,/\(\s*7\s*\/\s*12\s*\)\s*(\^\s*2|²)/,/\(\s*1\s*-\s*15\s*\/\s*36\s*\)\s*(\^\s*2|²)/,/34[.,]\d*\s*%/]},{t:'P(E₂) = 15/36 ≈ 0,417 berechnet',any:[/0[.,]41[67]?/,/(^|[^\d(])15\s*\/\s*36(?!\s*\)\s*(\^|²))/,/(^|[^\d])5\s*\/\s*12/,/41[.,]\d*\s*%/]},{t:'Die beiden Werte verglichen',opt:true,any:[/<|>|kleiner|größer|geringer|weniger|höher/i]}],flags:[{re:/\(\s*15\s*\/\s*36\s*\)\s*(\^\s*2|²)|0[.,]17/,msg:'(15/36)² wäre zweimal grau. E₁ heißt zweimal weiß.'},{re:/0[.,]58|21\s*\/\s*36(?!\s*\))/,msg:'21/36 allein ist ein Wurf weiß. E₁ verlangt zweimal weiß.'}]},
"""
s=s[:i]+new+s[j:]
open(d+'s2.js','w').write(s)
print('ok')
