import re,glob,json,os
TERMS={'KL21_PT1':'2021-05','KL21_PT2':'2021-09','KL21_PT3':'2022-01','KL22_PT1':'2022-05','KL22_PT2':'2022-09','KL22_PT3':'2023-01','KL23_PT1':'2023-05','KL23_PT2':'2023-09','KL23_PT3':'2024-01','KL24_PT1':'2024-05','KL24_PT2':'2024-09','KL24_PT3':'2025-01','KL25_PT1':'2025-05','KL25_PT2':'2025-09','KL25_PT3':'2026-01','KL26_PT1':'2026-05','KL26_PT2':'2026-09'}
out=[]
for f in sorted(glob.glob('txt/KL2*_LO.txt')):
    k=os.path.basename(f)[:8]; term=TERMS.get(k)
    if not term: continue
    s=open(f).read()
    s=s.replace('\x07','');s=re.sub(r'\n[^\n]*/ AHS / Mathematik[^\n]*\n','\n',s)
    parts=re.split(r'\n\s*Aufgabe (\d+)( \(Teil 2[^)]*\))?\s*\n',s)
    for i in range(1,len(parts),3):
        nr=int(parts[i]); body=parts[i+2]
        lines=[l.strip() for l in body.split('\n') if l.strip()]
        title=lines[0] if lines else ''
        gk=re.findall(r'Grundkompetenz:\s*([A-Z]{2} ?\d\.\d)',body)
        pts=re.findall(r'(?:Ein|Ein halber) Punkt für ([^.]*)',body)
        out.append(dict(term=term,nr=nr,title=title,gk=gk,pts=[re.sub(r'\s+',' ',p) for p in pts],body=re.sub(r'[ \t]+',' ',body.strip())[:(1500 if nr<25 else 8000)]))
json.dump(out,open('items.json','w'),ensure_ascii=False,indent=0)
from collections import Counter
c=Counter(o['term'] for o in out); print(c)
