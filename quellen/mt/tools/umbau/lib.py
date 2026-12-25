import sys
sys.path.insert(0,'/home/claude/mt/tools')
import gkedit
def W(g):
    return open('/home/claude/mt/gk/%s_widgets.js'%g).read()
class Js:
    def __init__(s,g): s.p='/home/claude/mt/gk/%s_widgets.js'%g; s.s=open(s.p).read()
    def one(s,a,b,n=1):
        c=s.s.count(a); assert c==n,(a[:90],c); s.s=s.s.replace(a,b)
    def save(s): open(s.p,'w').write(s.s)
class Co:
    def __init__(s,g): s.g=g; s.G=gkedit.load(g)
    def st(s,gk): return next(x for x in s.G['stations'] if x['gk']==gk)
    def b(s,gk,t,n=0): return [x for x in s.st(gk)['blocks'] if x['t']==t][n]
    def w(s,gk,i): return next(x for x in s.st(gk)['blocks'] if x['t']=='widget' and x['id']==i)
    def chk(s,gk,n,**k):
        b=s.b(gk,'check',n)
        for a,v in k.items():
            if v is None: b.pop(a,None)
            else: b[a]=v
        return b
    def ins(s,gk,i,b): s.st(gk)['blocks'].insert(i,b)
    def save(s): gkedit.save(s.g,s.G)
def rep(o,a,b,cnt=None):
    """Text in allen Zeichenketten eines Objekts ersetzen"""
    n=[0]
    def f(x):
        if isinstance(x,str):
            c=x.count(a); n[0]+=c; return x.replace(a,b)
        if isinstance(x,list): return [f(y) for y in x]
        if isinstance(x,dict): return {k:f(v) for k,v in x.items()}
        if isinstance(x,tuple): return tuple(f(y) for y in x)
        return x
    r=f(o); assert n[0]>0 and (cnt is None or n[0]==cnt),(a,n[0]); return r
