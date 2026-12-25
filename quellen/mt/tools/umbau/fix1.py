from lib import *
c=Co('an1')
c.chk('AN 1.3',0,q='$A(t)$ ist die Menge eines Wirkstoffs im Blut in Milligramm, $t$ die Zeit in Stunden nach der Einnahme. Interpretieren Sie $A^\\prime(5)=-8$ im gegebenen Kontext.',a='Fünf Stunden nach der Einnahme nimmt die Wirkstoffmenge im Blut momentan um 8 mg pro Stunde ab.')
c.save()
j=Js('an1')
i=j.s.index("{t:'Größe genannt: das Wasservolumen in der Badewanne'");k=j.s.index("{t:'Richtung in Worten: nimmt ab'",i)
j.s=j.s[:i]+"""{t:'Größe genannt: die Wirkstoffmenge im Blut',any:[/wirkstoff|menge|medikament|gehalt/i]},
 {t:'Zeitpunkt genannt: fünf Stunden nach der Einnahme',any:[/(5|fünf)\\s*(h\\b|std|stunden)/i,/t\\s*=\\s*5/i,/zeitpunkt\\s*(t\\s*=\\s*)?5/i]},
 {t:'Rate mit Einheit: 8 mg pro Stunde',any:[/8\\s*(mg|milligramm)\\s*(pro|je|\\/|in der|jede)\\s*(h\\b|std|stunde)/i]},
 """+j.s[k:]
j.save()
# Regler in den neuen Abbildungen wie überall: Name, Regler, Wert in einer Zeile
for g in ('ag1','fa1','fa2','fa3','fa4','fa5'):
    j=Js(g);j.s=j.s.replace('<label class="b6">','<label class="b6" style="display:inline-flex;gap:8px;align-items:center">');j.save()
j=Js('ag4')
j.one("+T(A[0]+r+10,A[1]-12,'α = '+nf(al/R,1)+'°',{c:NE,s:14,w:700});","+(al/R<17?T(A[0]+8,A[1]+24,'α = '+nf(al/R,1)+'°',{c:NE,s:14,w:700}):T(A[0]+r+10,A[1]-12,'α = '+nf(al/R,1)+'°',{c:NE,s:14,w:700}));")
j.one("let b=[500,205],ask='G';","let b=[470,205],ask='G';");j.one("Math.max(160,Math.min(520,x))","Math.max(160,Math.min(470,x))")
j.one("path=[[500,205],[300,60],[520,200],[230,150],[500,205]]","path=[[470,205],[300,60],[460,200],[230,150],[470,205]]")
j.save()
j=Js('fa1')
j.one("viewBox=\"0 0 640 306\" role=\"img\" aria-label=\"'+G.n+' als Funktion von '","viewBox=\"0 0 640 318\" role=\"img\" aria-label=\"'+G.n+' als Funktion von '")
j.one("+T(r,b+36,V[1],{a:'end',c:AM,s:15,w:700,f:'Inter'})","+T(r,b+42,V[1],{a:'end',c:AM,s:15,w:700,f:'Inter'})")
j.one('<svg viewBox="0 0 640 318" role="img" aria-label="Temperatur an einem Wintertag">','<svg viewBox="0 0 640 330" role="img" aria-label="Temperatur an einem Wintertag">')
j.one("T(r,b+34,'t in Stunden'","T(r,b+38,'t in Stunden'")
j.save()
j=Js('fa4');j.one(">höchst.</td>",">max.</td>");j.one("-6,10,2,'x','f(x)')","-6,10,2,'','f(x)')");j.save()
j=Js('fa5');n=j.s.count('padding:3px 12px;border-left');j.s=j.s.replace('padding:3px 12px;border-left','padding:3px 7px;border-left');j.save();print('Tabelle',n)
