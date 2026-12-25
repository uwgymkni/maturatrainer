"""Erzeugt site/uebhilfe.js aus den gk-*.js-Dateien (Kurzfassung und typischer Fehler je Station)."""
import json,glob,re,os
SITE=os.path.join(os.path.dirname(__file__),'..','site')
H={'groups':{},'st':{}}
for f in sorted(glob.glob(os.path.join(SITE,'gk-*.js'))):
    s=open(f).read();m=re.search(r'GKDATA\.(\w+)=',s);o,_=json.JSONDecoder().raw_decode(s[m.end():])
    H['groups'][o['slug']]={'c':o['code'],'t':o['title'],'m':o.get('motto','')}
    for st in o['stations']:
        fal=[b for b in st['blocks'] if b['t']=='falle']
        e={'g':o['slug'],'id':st['id'],'t':st['title'],'k':st.get('kurz',[])}
        if fal:e['f']=[fal[0]['title'],' '.join(fal[0]['p'])]
        H['st'][st['gk']]=e
# AN 1.4 hat keine eigene Station im Erklärmodul
H['st'].setdefault('AN 1.4',{'g':'an1','id':'an1','t':'Differenzengleichungen','k':[
 'Eine Differenzengleichung sagt, wie man vom Wert $x_n$ zum nächsten Wert $x_{n+1}$ kommt: neuer Wert = alter Wert + Änderung in einem Schritt.',
 'Wachstum um $p\\,\\%$ des Bestands: $x_{n+1}=x_n\\cdot(1+p)$. Annäherung an eine Grenze $G$ um $p\\,\\%$ des Abstands: $x_{n+1}=x_n+p\\cdot(G-x_n)$.',
 'Werte Schritt für Schritt ausrechnen: $x_0$ einsetzen, $x_1$ notieren, dann mit $x_1$ weiterrechnen.'],
 'f':['Mit dem falschen Wert weiterrechnen','Die Änderung hängt immer vom zuletzt berechneten Wert ab. Wer in jedem Schritt wieder $x_0$ einsetzt, rechnet linear statt mit der Differenzengleichung.']})
js="/* Maturatrainer · Hilfe-Karten für das Üben: Kurzfassung und typischer Fehler je Grundkompetenz. Erzeugt mit build_uebhilfe.py aus gk-*.js. */\nwindow.UEHILFE="+json.dumps(H,ensure_ascii=False,separators=(',',':'))+";\n"
open(os.path.join(SITE,'uebhilfe.js'),'w').write(js);print(len(js),len(H['st']))
