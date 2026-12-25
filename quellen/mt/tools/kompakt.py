"""Station kompakt: erster Text-Block wird (gekürzt) zum Kontext der ersten Abbildung, Merke wandert hinter die erste Abbildung.
Aufruf: python3 kompakt.py <gruppe> 'gk=Sätze' ...  (Sätze: wie viele Sätze des Textes als Kontext bleiben, 0 = Text entfernen)"""
import sys,re,pprint,importlib.util
g=sys.argv[1];N={a.split('=')[0]:int(a.split('=')[1]) for a in sys.argv[2:]}
p='/home/claude/mt/gk/%s_content.py'%g;src=open(p).read()
spec=importlib.util.spec_from_file_location('c',p);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
G=m.GROUP;changed=[]
def sents(t,n):
    parts=re.split(r'(?<=[.?!])\s+(?=[A-ZÄÖÜ$„])',t);return ' '.join(parts[:n])
for st in G['stations']:
    bl=st['blocks'];wi=next((i for i,b in enumerate(bl) if b['t']=='widget' and not b.get('heft')),None)
    if wi is None: continue
    ti=next((i for i,b in enumerate(bl[:wi]) if b['t']=='text' and not b.get('heft') and not b.get('web')),None)
    n=N.get(st['gk'],2)
    if ti is not None:
        txt=' '.join(bl[ti]['p'])
        if n>0 and not bl[wi].get('ctx'): bl[wi]['ctx']=sents(txt,n)
        del bl[ti];wi-=1
    mi=next((i for i,b in enumerate(bl[:wi]) if b['t']=='merke'),None)
    if mi is not None:
        mk=bl.pop(mi);wi-=1;bl.insert(wi+1,mk)
    changed.append(st['gk'])
# Datei neu schreiben: GROUP-Literal ersetzen, Kopfkommentar und weitere Variablen behalten
a=src.index('GROUP = {');depth=0;i=src.index('{',a)
for j in range(i,len(src)):
    c=src[j]
    if c=='{':depth+=1
    elif c=='}':
        depth-=1
        if depth==0:end=j+1;break
new=src[:a]+'GROUP = '+pprint.pformat(G,width=160,sort_dicts=False)+src[end:]
open(p,'w').write(new);print(g,changed)
