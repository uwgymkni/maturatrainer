import json,re
from collections import Counter,defaultdict
r=json.load(open('t1.json'))
OV={('2021-05',5):'AG 3',('2021-09',20):'WS 1',('2021-09',22):'WS 2',('2022-09',23):'WS 2',('2023-05',20):'WS 3',('2023-09',23):'WS 3',
    ('2026-01',22):'WS 2',('2025-09',22):'WS 2',('2026-05',22):'WS 2',('2026-01',21):'WS 2',('2025-01',7):'FA 3',('2021-09',7):'FA 2',
    ('2026-01',7):'FA 2',('2026-01',10):'FA 3',('2023-09',8):'FA 2',('2025-05',9):'FA 3',('2024-05',10):'FA 2',('2022-01',8):'FA 2',('2022-01',9):'FA 3',('2022-01',13):'AN 1',('2022-01',19):'WS 1',('2022-01',20):'WS 1',('2023-01',22):'WS 2'}
for o in r:
    if (o['term'],o['nr']) in OV: o['grp']=OV[(o['term'],o['nr'])]
json.dump(r,open('t1.json','w'),ensure_ascii=False)
def fmt(o):
    p=' '.join(o['pts']).lower()
    if 'zuordnung' in p: return 'Zuordnung'
    if 'satzteil' in p: return 'Lückentext'
    if 'ankreuzen' in p: return 'Multiple Choice'
    if re.search(r'interpret|beschreib|begründ|nachweis|deut',p): return 'offen: deuten/begründen'
    if re.search(r'einzeichn|skizzier|kennzeichn|markier|vervollständigen des graph|eintragen|ergänzen der richtigen|erstellen des säulen|erstellen des box|zeichnen|einzeichnen',p): return 'offen: zeichnen/markieren'
    if re.search(r'aufstellen|angeben des richtigen terms|angeben der richtigen formel|erstellen des gleich',p): return 'offen: Formel/Term aufstellen'
    return 'offen: Zahl/Wert angeben oder berechnen'
for o in r: o['fmt']=fmt(o)
json.dump(r,open('t1.json','w'),ensure_ascii=False)
c=Counter(o['fmt'] for o in r)
print('FORMATE Teil 1 (360 Items, 15 Termine)')
for k,v in c.most_common(): print(f'{v:4d} {100*v/len(r):5.1f}%  {k}')
print()
G=Counter(o['grp'] for o in r)
names={'AG 1':'Grundbegriffe der Algebra','AG 2':'(Un-)Gleichungen, Gleichungssysteme','AG 3':'Vektoren','AG 4':'Trigonometrie','FA 1':'Funktionsbegriff, Darstellungen','FA 2':'Lineare Funktion','FA 3':'Potenzfunktion','FA 4':'Polynomfunktion','FA 5':'Exponentialfunktion','FA 6':'Sinusfunktion','AN 1':'Änderungsmaße','AN 2':'Regeln für das Differenzieren','AN 3':'Ableitungs- und Stammfunktion','AN 4':'Summation und Integral','WS 1':'Beschreibende Statistik','WS 2':'Wahrscheinlichkeitsrechnung','WS 3':'Wahrscheinlichkeitsverteilungen','WS 4':'Schließende Statistik (alt)'}
print('GRUPPEN Teil 1: Items gesamt / pro Termin / in wie vielen der 15 Termine')
per=defaultdict(set)
for o in r: per[o['grp']].add(o['term'])
for g in sorted(G): print(f"{g} {names[g]:38s} {G[g]:3d}  {G[g]/17:4.1f}  {len(per[g]):2d}/17")
print()
# offizielle Feincodes
F=Counter(o['code'] for o in r if o['src']=='KH')
print('Offene Formate mit GK im Korrekturheft:',sum(F.values())); print(sorted(F.items()))
print()
for g in sorted(G):
    f=Counter(o['fmt'] for o in r if o['grp']==g); print(g, dict(f))
