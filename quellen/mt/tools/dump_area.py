#!/usr/bin/env python3
"""Kompakter Lesetext eines Gebiets: Stationen, Blöcke, Hilfetexte der Abbildungen. Für die Prüfung des Lernwegs."""
import importlib.util, re, sys, json
def load(g):
    spec = importlib.util.spec_from_file_location(g + '_c', f'gk/{g}_content.py'); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    return [v for v in vars(m).values() if isinstance(v, dict) and 'stations' in v][0]
def strip(t): return re.sub(r'\s+', ' ', str(t)).strip()
def helps(js, wid):
    # Hilfetexte und Aufträge einer Abbildung grob herausziehen
    i = js.find('function ' + wid + '(')
    if i < 0: i = js.find(wid + '=function')
    if i < 0: i = js.find(wid + '(fig')
    out = []
    if i >= 0:
        j = js.find('\nfunction ', i + 10); seg = js[i:j if j > 0 else i + 12000]
        for x in re.findall(r"'((?:[^'\\]|\\.){30,})'", seg):
            t = re.sub(r'<[^>]+>', '', x)
            if re.search(r'=>|;\s*\w|\bconst\b|\{|\}|\.join|\bfunction\b|svg|stroke|font-size', x): continue
            if len(re.findall(r'[A-Za-zÄÖÜäöüß]{4,}', t)) < 5: continue
            out.append(strip(t))
        out = out[:16]
    k = re.search(r'\n\s*' + wid + r':\[(.*?)\]\s*,?\s*\n\s*[a-z0-9]+:\[|\n\s*' + wid + r':\[(.*?)\]\s*\n?\s*\}', js, re.S)
    if k:
        out += ['AUFTRAG: ' + strip(q) for q in re.findall(r"q:'((?:[^'\\]|\\.)*)'", k.group(0))]
    return out
g = sys.argv[1]; G = load(g); js = open(f'gk/{g}_widgets.js', encoding='utf-8').read()
print('#', G['code'], G['title'], '|', strip(G.get('motto', '')), '\nINTRO:', strip(G.get('intro', ''))[:500])
for s in G['stations']:
    print('\n==', s['gk'], s['title'], '| ZIEL:', strip(s.get('ziel', '')))
    for b in s['blocks']:
        t = b.get('t'); h = ' (nur Heft)' if b.get('heft') else ''
        if t == 'widget':
            print('  [Abb ' + b['id'] + h + '] ctx:', strip(b.get('ctx', '')), '| cap:', strip(b.get('caption', ''))[:220])
            for x in helps(js, b['id']): print('       ·', x[:330])
        elif t == 'merke':
            print('  [Merke' + h + ']', strip(b.get('title', '')))
            for r in b['rows']: print('       -', ' | '.join(strip(x) for x in r if x)[:300])
            if b.get('foot'): print('       foot:', strip(b['foot'])[:250])
        elif t == 'falle': print('  [Falle' + h + ']', strip(b.get('title', '')), '::', strip(' '.join(b['p']))[:260])
        elif t == 'weg': print('  [Weg' + h + ']', strip(b.get('q', ''))[:200], '| Schritte:', len(b.get('steps', [])))
        elif t == 'check': print('  [Check' + h + ']', strip(b.get('q', b.get('qq', '')))[:240])
        elif t == 'kontext': print('  [Kontext' + h + ']', strip(b.get('good', ''))[:150])
        elif t == 'zuord': print('  [Zuord' + h + ']', strip(json.dumps(b, ensure_ascii=False))[:200])
        else: print('  [' + str(t) + h + ']', strip(json.dumps({k: v for k, v in b.items() if k != 't'}, ensure_ascii=False))[:300])
    if s.get('kurz'): print('  KURZ:', ' / '.join(strip(k) for k in s['kurz'])[:400])
