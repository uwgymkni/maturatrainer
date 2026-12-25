import json,re
from collections import Counter
it=json.load(open('items.json'))
T=[o for o in it if o['nr']>=25]
pat={
 'Ableitung / Extrem- & Wendestellen (AN 1–3)':r'′|″|‫\(״|Extremstelle|Wendestelle|Hochpunkt|Tiefpunkt|momentane Änderungsrate|Steigung der Tangente|Maximum|am größten',
 'Integral (AN 4)':r'∫',
 'Mittlere/relative Änderung, Prozent (AN 1)':r'mittlere Änderungsrate|Differenzenquotient|relative Änderung|Prozentsatz|um rund \d+ ?%',
 'Exponentialfunktion (FA 5)':r'ℯ|\bln\b|Halbwertszeit|Verdopplungszeit|Wachstumsfaktor|\d,\d+ ?t\b|\d,\d+ ?\n? ?t\n',
 'Lineare Funktion (FA 2)':r'k ∙ [txv] \+ d|lineare Funktion|\bk = .*d = ',
 'Polynom/quadratisch (FA 3/4)':r'[a-z]\(?[xt]\)? ?=.*[xt] ?[23]\b|quadratische Funktion|Polynomfunktion|[xt]2 \+|[xt]3 ',
 'Sinusfunktion (FA 6)':r'sin\(\s*[a-zπ0-9 ,∙·]*[t]\b|Periode',
 'Trigonometrie im Dreieck (AG 4)':r'tan\(|cos\(|arctan|arcsin|arccos|Winkel',
 'Vektoren/Geraden (AG 3)':r'Vektor|Parameterdarstellung|Richtungsvektor',
 'Gleichungssystem (AG 2)':r'\bI:|\bII:|Gleichungssystem',
 'Wahrscheinlichkeit (WS 2)':r'P\(|Wahrscheinlichkeit',
 'Binomialverteilung (WS 3)':r'[Bb]inomial|\(\s*\d+\s*\)\s*\n?\s*\d?\s*[·∙]\s*0,\d|n = \d+ und p',
 'Erwartungswert/σ (WS 3)':r'E\(X|σ',
 'Statistik (WS 1)':r'Median|Quartil|Boxplot|Histogramm|arithmetisch|Spannweite|Standardabweichung der',
}
res=[];C=Counter()
for o in T:
    s=o['body']; tags=[k for k,p in pat.items() if re.search(p,s)]
    res.append((o['term'],o['nr'],o['title'],tags)); C.update(tags)
for k,v in C.most_common(): print(f'{v:3d} von 60  {k}')
json.dump(res,open('t2tasks.json','w'),ensure_ascii=False)
for r in res: print(r[0][2:],r[1],r[2][:24],'|','; '.join(t.split(' (')[0] for t in r[3]))
