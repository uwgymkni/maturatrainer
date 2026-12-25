from lib import *
import re
c=Co('ws1')
c.w('WS 1.3','kennzahlen')['ctx']='Zehn Jugendliche, zehn Schulwege in Minuten. Jeden Punkt können Sie ziehen.'
c.w('WS 1.3','kennzahlen')['caption']='Ziehen Sie die Punkte und wählen Sie oben, welche Kennzahl Sie sehen wollen.'
w=c.b('WS 1.3','weg');w.update(q='Die geordnete Liste 4, 7, a, 12, 12, 16, 18, b hat die Spannweite 20 und das arithmetische Mittel 13. Ermitteln Sie a und b.',
  steps=[['Spannweite: $b-4=20$, also $b=24$',''],['Mittel 13: Summe $=8\\cdot 13=104$','8 Werte'],['$4+7+12+12+16+18+24=93$, also $a=104-93=11$',''],['Probe: $7\\le 11\\le 12$','Liste bleibt geordnet']],erg='$a=11$ und $b=24$.')
c.save()
j=Js('ws1')
t=j.s;i=t.index("+'<br><br>'+(hm==='in'?'<b>Mit Median:</b>");k=t.index(";h.classList.add('on')};",i)
j.s=t[:i]+"""+(has2(15)&&has2(27)?'<br>'+(hm==='in'?'<b>Mit Median:</b> Er zählt zu beiden Hälften, jede hat 6 Werte. q₁ liegt zwischen dem 3. und dem 4. Wert.':'<b>Ohne Median:</b> Er wird weggelassen, jede Hälfte hat 5 Werte. q₁ ist der 3. Wert. So rechnet auch GeoGebra.')+' Beide Arten stimmen und ergeben hier dasselbe.':'')"""+t[k:]
j.one("const h=ctl.querySelector('.bhelp');h.innerHTML='<span class=\"b6\">geordnet: '","const has2=v=>sel.some(i=>BB[i]===v),h=ctl.querySelector('.bhelp');h.innerHTML='<span class=\"b6\">geordnet: '")
j.one("s+='<line x1=\"'+sx(0)+'\" y1=\"190\" x2=\"'+sx(30)+'\" y2=\"190\" stroke=\"'+TX3+'\"/>';\n    if(foc==='mit')","s+='<line x1=\"'+sx(0)+'\" y1=\"190\" x2=\"'+sx(30)+'\" y2=\"190\" stroke=\"'+TX3+'\"/>'+T(sx(30),240,'Schulweg in Minuten',{a:'end',c:TX3,s:12});\n    if(foc==='mit')")
j.save()
c=Co('ws2')
c.w('WS 2.2','haeufig')['ctx']='Ein Reißnagel landet auf dem Rücken oder auf der Seite. Anders als beim Würfel kennt niemand die Wahrscheinlichkeit.'
c.w('WS 2.2','haeufig')['caption']='Werfen Sie den Reißnagel und beobachten Sie die Kurve.'
c.chk('WS 2.1',0,src='SRP 10.01.2024, Aufgabe 21 (zum Ankreuzen)',q='Eine Münze wird dreimal geworfen ($K$ Kopf, $Z$ Zahl), ein Ausgang ist etwa $ZKK$. $E$ ist das Ereignis „der 2. Wurf ergibt $Z$“. Welche Menge ist $E$?',
  mc={'o':['$\\{KZK\\}$','$\\{KZK,\\ KZZ,\\ ZZK,\\ ZZZ\\}$','$\\{KZK,\\ KZZ,\\ ZZK\\}$','$\\{ZKK,\\ ZKZ,\\ ZZK,\\ ZZZ\\}$','$\\{KKZ,\\ KZZ,\\ ZKZ,\\ ZZZ\\}$'],'r':[1]})
c.save()
c=Co('ws3')
c.w('WS 3.3','binom')['ctx']='Immer dieselbe Lage: eine feste Anzahl gleicher Versuche, jeder gelingt oder nicht. Markieren Sie die Anzahlen, nach denen gefragt ist.'
c.w('WS 3.4','glocke')['ctx']='Eine Abfüllanlage füllt Flaschen mit rund 500 ml. Die Füllmenge schwankt von Flasche zu Flasche ein wenig.'
c.chk('WS 3.4',0,q='Die Körpergröße in einer Gruppe ist normalverteilt mit $\\mu=180$ cm. 15,9 % der Personen sind höchstens 173 cm groß. Wie viel Prozent sind zwischen 173 cm und 187 cm groß?',fields=[['P \\text{ in } \\%',68.2,0.16]],
  a='173 und 187 liegen gleich weit von $\\mu=180$ entfernt. Wegen der Symmetrie sind auch 15,9 % mindestens 187 cm groß. Dazwischen liegen $100-2\\cdot 15{,}9=68{,}2$ Prozent.')
c.chk('WS 3.5',0,q='Die Körpergröße ist normalverteilt mit $\\mu=166$ cm und $\\sigma=6$ cm. Ermitteln Sie die Größe, unter der 80 % der Personen liegen.',fields=[['x_{0{,}8}',171.05,0.06]],a='`InversNormal(166, 6, 0.8)` $\\approx 171{,}05$ cm. 80 % der Personen sind kleiner als rund 171 cm.')
c.save()
j=Js('ws3')
# Glücksrad: nur Rad und Kurve, vier Knöpfe
i=j.s.index("    const fr=[n?nw/n:0,n?(n-nw)/n:0]");k=j.s.index("    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{v,n,E:E()});",i);j.s=j.s[:i]+j.s[k:]
j.one("X:330,Y:30,W:286,H:170}","X:330,Y:34,W:286,H:244}");j.one("T(616,216,'n = '+n,","T(616,300,'n = '+n,")
j.one('<button class="btn sec" type="button" data-s="10">10-mal</button>','')
# Binomial: n und p nur bei eigenen Werten
j.one("K,'data-k')+'</div><div class=\"ctl\">'+slider('n','n',1,200,1,n,150)","K,'data-k')+'</div><div class=\"ctl\" data-np>'+slider('n','n',1,200,1,n,150)")
j.one("const S=SIT[K],def=","ctl.querySelector('[data-np]').style.display=K==='frei'?'':'none';const S=SIT[K],def=")
j.one("(def?'<span style=\"color:'+INK+'\">'+S.q+'</span>':'')+","(def&&S.q?'<span style=\"color:'+INK+'\">'+S.q+'</span>':'')+(K!=='frei'?'<span>n = '+n+', p = '+nf(p,2)+'</span>':'')+")
# Glocke: nur die Grenze zeigen, die gebraucht wird
j.one("ctl.querySelector('[data-r=\"a\"]').disabled=mode==='le';ctl.querySelector('[data-r=\"b\"]').disabled=mode==='ge';","[['a','le'],['b','ge']].forEach(z=>{const l=ctl.querySelector('[data-r=\"'+z[0]+'\"]').closest('label');l.style.setProperty('display',mode===z[1]?'none':'','important')});")
j.s=re.sub(r"(yes:')Etwa 95 %\. Genau so eine",r"\1Etwa 95 %. Genau so eine",j.s)
j.save()
