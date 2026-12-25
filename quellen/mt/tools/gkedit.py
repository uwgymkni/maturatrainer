"""Hilfen zum Ändern von <gruppe>_content.py: laden, ändern, mit pprint zurückschreiben (Kopf und weitere Variablen bleiben)."""
import pprint,importlib.util
def load(g):
    p='/home/claude/mt/gk/%s_content.py'%g;spec=importlib.util.spec_from_file_location('c'+g,p);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m.GROUP
def save(g,G):
    p='/home/claude/mt/gk/%s_content.py'%g;src=open(p).read();a=src.index('GROUP = {');depth=0;i=src.index('{',a)
    for j in range(i,len(src)):
        c=src[j]
        if c=='{':depth+=1
        elif c=='}':
            depth-=1
            if depth==0:end=j+1;break
    open(p,'w').write(src[:a]+'GROUP = '+pprint.pformat(G,width=160,sort_dicts=False)+src[end:])
def ziel(g,d):
    G=load(g)
    for st in G['stations']:
        if st['gk'] in d: st['ziel']=d[st['gk']]
    save(g,G)
