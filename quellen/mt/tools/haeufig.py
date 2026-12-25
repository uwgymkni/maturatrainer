#!/usr/bin/env python3
"""Zählt aus den Aufgabendaten (JSON aus tools/tests/dump.py), wie oft jede Grundkompetenz in Teil 1 kam (n, 17 Termine)
und wie viele Aufgaben „Üben“ dazu hat (p: Teil 1, q: Teil 2). Ergebnis: gk/haeufig.json. Nur nach neuen Terminen nötig."""
import json, re, sys
d = json.load(open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/items.json')); R = {}
key = lambda g: ' '.join(re.match(r'([A-Z]{2}) (\d\.\d)', g).groups()) if re.match(r'[A-Z]{2} \d\.\d', g) else None
seen = set()
raus = {(i['term'], i['nr']) for i in d if i['entf']}
for i in d:
    k = key(i['gk'])
    if not k: continue
    r = R.setdefault(k, {'n': 0, 'p': 0, 'q': 0}); t = (i['term'], i['nr'], k)
    if t in seen: continue
    seen.add(t)
    if i['teil'] == 1 and i['term'] != 'nv-2027': r['n'] += 1
    if (i['term'], i['nr']) not in raus: r['p' if i['teil'] == 1 else 'q'] += 1
json.dump(dict(sorted(R.items())), open('/home/claude/mt/gk/haeufig.json', 'w'))
print(len(R), 'Kompetenzen, Teil 1:', sum(r['n'] for r in R.values()), 'Pool', sum(r['p'] for r in R.values()))
