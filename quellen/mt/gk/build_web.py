import json, importlib.util, sys
slug = sys.argv[1] if len(sys.argv) > 1 else 'an1'
spec = importlib.util.spec_from_file_location('c', '/home/claude/mt/gk/%s_content.py' % slug); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
ABB = json.load(open('/home/claude/mt/gk/abb.json'))
def bild(k): t, n = k.split(':'); return ABB[t][int(n)]
for st in m.GROUP['stations']:
    for b in st['blocks']:
        if b.get('abb'): b['svg'] = bild(b['abb'])
        if b.get('zu'): b['zu']['z'] = [[bild(z[0][5:]) if z[0].startswith('@abb:') else z[0], z[1]] for z in b['zu']['z']]
w = open('/home/claude/mt/gk/%s_widgets.js' % slug).read()
for k in ('SITU', 'DATA'):
    if hasattr(m, k): w = w.replace('__%s__' % k, json.dumps(getattr(m, k), ensure_ascii=False))
out = ('/* Maturatrainer · Grundkompetenzen %s %s. Inhalt aus %s_content.py (eine Quelle für Modul und Lernheft). */\n' % (m.GROUP['code'], m.GROUP['title'], slug) +
       'window.GKDATA=window.GKDATA||{};GKDATA.%s=' % slug + json.dumps(m.GROUP, ensure_ascii=False) + ';\n' + w)
open('/home/claude/mt/site/gk-%s.js' % slug, 'w').write(out); print(slug, len(out))
