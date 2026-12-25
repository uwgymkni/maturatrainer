import json,re
from collections import Counter
R=json.load(open('t2.json'))
def grp(r):
    s=r['sol']+' '+r['pt']; t=[]
    if '∫' in s or re.search(r'Flächeninhalt|Arbeit',r['pt']): t.append('AN 4 Integral')
    if re.search(r'″|‫\(״|Wendestelle|am stärksten|am größten war',s): t.append('AN 3 Extrem-/Wendestellen')
    elif re.search(r'′',s): t.append('AN 1–3 Ableitung')
    if re.search(r'mittlere Änderungsrate|Differenzenquotient|relative Änderung|Abweichung|Prozentsatz|%',s): t.append('AN 1 / % Änderung')
    if re.search(r'ℯ|\bln\b|Halbwertszeit|Verdopp|\d,\d+\s?t\b|· ?\d,\d+ ?t|∙ ?\d,\d+ ?t',s): t.append('FA 5 Exponential')
    if re.search(r'sin\(|cos\(|tan\(|arctan|arcsin|arccos',s):
        t.append('FA 6 Sinusfunktion' if re.search(r'sin\([^)]*t',s) else 'AG 4 Trigonometrie')
    if re.search(r'Binomial|\bn = \d+\b.*\bp = ',s) or re.search(r'\(\s*\d+\s*\)\s*[·∙]\s*0,\d',s): t.append('WS 3 Binomial')
    elif re.search(r'E\(X\)|σ',s): t.append('WS 3 Erwartungswert/σ')
    elif re.search(r'P\(|Wahrscheinlichkeit',s): t.append('WS 2 Wahrscheinlichkeit')
    if re.search(r'Median|Quartil|Boxplot|Histogramm|arithmetische Mittel|Spannweite',s): t.append('WS 1 Statistik')
    if re.search(r'\bI:|\bII:|Gleichungssystem',s): t.append('AG 2 Gleichungssystem')
    if re.search(r'Vektor|Parameterdarstellung|\bX = ',s): t.append('AG 3 Vektoren')
    if not t: t.append('sonstiges')
    return t
for r in R: r['grp']=grp(r)
json.dump(R,open('t2.json','w'),ensure_ascii=False)
c=Counter(g for r in R for g in r['grp'])
for k,v in c.most_common(): print(f'{v:4d} {k}')
print([ (r['term'],r['nr'],r['lab'],r['pt'][12:60],r['sol'][:80]) for r in R if r['grp']==['sonstiges']][:40])
