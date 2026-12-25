import json,re
from collections import Counter,defaultdict
it=json.load(open('items.json'))
def op(p):
    p=p.lower()
    if re.search(r'ankreuzen|zuordnung|satzteil|markieren des richtigen|ankreuzen',p): return 'geschlossen (ankreuzen, Lückentext)'
    if re.search(r'interpret|beschreib|deut',p): return 'im Kontext deuten/beschreiben'
    if re.search(r'begründ|zeigen|nachweis|argument|widerleg',p): return 'begründen/zeigen'
    if re.search(r'aufstellen|erstellen des gleich|vervollständigen der formel|angeben der formel|angeben des richtigen terms|angeben der richtigen formel',p): return 'Formel/Funktion/Gleichung aufstellen'
    if re.search(r'einzeichn|skizzier|eintragen|kennzeichn|markier|vervollständig|erstellen|ergänzen|zeichnen',p): return 'zeichnen/eintragen'
    return 'berechnen/ermitteln'
def topics(s):
    t=[]
    if '∫' in s: t.append('Integral')
    if '″' in s or "''" in s or '‫(״' in s: t.append('2. Ableitung')
    elif '′' in s: t.append('Ableitung')
    if re.search(r'ℯ|\bln\b|ln\(',s): t.append('e/ln')
    if re.search(r'sin|cos|tan|arctan',s): t.append('Trigonometrie')
    if re.search(r'Binomial|\(\s*n\s*\)|\bn = \d+.*p = 0',s): t.append('Binomial')
    if re.search(r'P\(|Wahrscheinlichkeit',s): t.append('Wahrscheinlichkeit')
    if re.search(r'Median|Quartil|Boxplot|arithmetische|Mittel',s): t.append('Statistik')
    if re.search(r'I:|II:|Gleichungssystem',s): t.append('Gleichungssystem')
    if re.search(r'%|Prozent',s): t.append('Prozent')
    return t
rows=[]
for o in it:
    if o['nr']<25: continue
    b=o['body']
    # Bewertungssaetze je Teilaufgabe
    for m in re.finditer(r'\n\s*([a-d][1-4])\)\s*(?:E\s?in(?: halber)?) Punkt für ([^\n]*(?:\n(?!\s*[a-d][1-4]\))[^\n]*){0,2})',b):
        lab=m.group(1); pt=re.sub(r'\s+',' ',m.group(2)).split('.')[0]
        # Loesungstext dieser Teilaufgabe: erstes Vorkommen "lab)" bis naechstes Label
        sm=re.search(r'\n\s*'+lab+r'\)(.*?)(?=\n\s*[a-d][1-4]\)|\Z)',b,re.S)
        sol=sm.group(1) if sm else ''
        rows.append(dict(term=o['term'],nr=o['nr'],title=o['title'],lab=lab,pt=pt,op=op(pt),top=topics(sol+' '+pt),sol=re.sub(r'\s+',' ',sol)[:300]))
# dedupe
seen=set();R=[]
for r in rows:
    k=(r['term'],r['nr'],r['lab'])
    if k in seen: continue
    seen.add(k);R.append(r)
json.dump(R,open('t2.json','w'),ensure_ascii=False)
print(len(R),'Teilaufgaben in',len(set((r['term'],r['nr']) for r in R)),'Aufgaben')
c=Counter(r['op'] for r in R)
for k,v in c.most_common(): print(f'{v:4d} {100*v/len(R):5.1f}%  {k}')
tc=Counter(t for r in R for t in r['top']); print(tc.most_common())
