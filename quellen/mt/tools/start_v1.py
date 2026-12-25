#!/usr/bin/env python3
"""Startseite von Version 2: die Startseite von Version 1 (site/index.html) mit kleinen Korrekturen.
Vorgabe vom 19.12.2026: Diese Startseite war gut, besonders die „Abflüge“. Nur leicht überarbeiten, nicht neu bauen."""
import re

FONTS = """@font-face{font-family:'Space Grotesk';src:url(vendor/fonts/space-grotesk-latin-wght-normal.woff2) format('woff2');font-weight:300 700;font-display:swap}
@font-face{font-family:'Inter';src:url(vendor/fonts/inter-latin-wght-normal.woff2) format('woff2');font-weight:100 900;font-display:swap}
@font-face{font-family:'B612 Mono';src:url(vendor/fonts/b612-mono-latin-400-normal.woff2) format('woff2');font-weight:400;font-display:swap}
@font-face{font-family:'B612 Mono';src:url(vendor/fonts/b612-mono-latin-700-normal.woff2) format('woff2');font-weight:700;font-display:swap}
"""
TILES = """<section class="tiles" id="bereiche">
<a class="tile" href="grundkompetenzen.html"><h3>Lernen</h3><p>Jede Grundkompetenz kurz erklärt: eine Abbildung zum Ausprobieren, die typischen Fallen und eine echte Matura-Aufgabe.</p><span class="meta">17 Gebiete, 72 Stationen</span></a>
<a class="tile" href="probematura.html#ueben"><h3>Üben</h3><p>Nach Grundkompetenz, als Mischung wie in der Matura oder dort, wo zuletzt Fehler passiert sind.</p><span class="meta">Aufgaben aus echten Maturaterminen</span></a>
<a class="tile" href="probematura.html"><h3>Probematura</h3><p>Echte Termine seit 2021, im Modus „Ernstfall“ mit Uhr oder „Mit Hilfe“ und Lösungswegen.</p><span class="meta" id="pmMeta"></span></a>
<a class="tile" href="allgemeines.html"><h3>Prüfungstipps</h3><p>Ablauf und Punkte, Antwortformate, falsch angekreuzt, Rechenweg, was „im Kontext“ heißt.</p><span class="meta" id="briefMeta"></span></a>
</section>"""

def build(s):
    def one(a, b):
        nonlocal s
        assert s.count(a) == 1, (a[:70], s.count(a))
        s = s.replace(a, b)
    # Schriften liegen bei, nichts kommt von fremden Servern
    s, n = re.subn(r'<link rel="preconnect"[^>]*>\n<link rel="preconnect"[^>]*>\n<link href="https://fonts\.googleapis\.com[^>]*>\n', '', s)
    assert n == 1
    one('<style>\n:root{', '<style>\n' + FONTS + ':root{')
    # vier Kacheln in einer Reihe, auf schmäleren Schirmen zwei mal zwei statt drei und eine
    one('.tiles{margin-top:64px;display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}',
        '.tiles{margin-top:64px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}\n@media (max-width:1100px){.tiles{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media (max-width:560px){.tiles{grid-template-columns:1fr}}')
    one('Eine Routenkarte zeigt den Lernstand über 17 Stationen der Grundkompetenzen', 'Eine Routenkarte zeigt den Lernstand über 17 Gebiete der Grundkompetenzen')
    # Navigation wie auf den anderen Seiten von Version 2
    one('<a href="allgemeines.html">Allgemeines</a><a href="grundkompetenzen.html">Grundkompetenzen</a><a href="probematura.html#ueben">Üben</a><a href="probematura.html">Probematura</a>',
        '<a href="grundkompetenzen.html">Lernen</a><a href="probematura.html#ueben">Üben</a><a href="probematura.html">Probematura</a><a href="allgemeines.html">Prüfungstipps</a>')
    # „Station“ heißt inzwischen eine der 72 Grundkompetenzen, die 17 Gruppen heißen Gebiete
    one('<p>17 Stationen bis zum Prüfungsflug. Die Karte zeigt, wo Sie stehen und wohin es als Nächstes geht.</p>', '<p>17 Gebiete, 72 Stationen bis zur Matura. Die Route beginnt mit dem, was am öftesten kommt.</p>')
    one('aria-label="Routenkarte mit 17 Stationen bis zur Matura"', 'aria-label="Routenkarte mit 17 Gebieten bis zur Matura"')
    s, n = re.subn(r'<section class="tiles" id="bereiche">.*?</section>', lambda m: TILES, s, count=1, flags=re.S)
    assert n == 1
    # Route in der Reihenfolge der Häufigkeit (MT2.ORDER), dieselbe Empfehlung wie auf allen anderen Seiten
    s, n = re.subn(r"const POS=\{[^\n]*\};\n", "const WEG=[[52,372],[96,344],[136,312],[118,268],[158,236],[206,256],[254,272],[298,246],[306,198],[270,164],[300,128],[346,142],[388,170],[428,150],[440,110],[404,84],[440,64]],ORD=MT2.ORDER.map(g=>g.code);GROUPS.sort((a,b)=>ORD.indexOf(a.code)-ORD.indexOf(b.code));const POS={};ORD.forEach((c,i)=>POS[c]=WEG[i]);\n", s)
    assert n == 1
    one("const LBL={'AN 3':[0,24,'middle'],'AN 4':[0,26,'middle'],'WS 1':[12,14,'start'],'WS 2':[-12,-6,'end'],'WS 3':[0,-12,'middle']};",
        "const LBN=[[0,27,'middle'],[12,14,'start'],0,[-12,4,'end'],0,0,[0,22,'middle'],0,0,[-12,4,'end'],0,0,[0,24,'middle'],[0,26,'middle'],[12,14,'start'],[-12,-6,'end'],[-12,-6,'end']],LBL={};ORD.forEach((c,i)=>{if(LBN[i])LBL[c]=LBN[i]});\n"
        "const ACOL={AG:'#8FB0FF',FA:'#C3A6FF',AN:'#FF9BB3',WS:'#6FE0C2'};\n"
        "const FREQ={'AG 1':'1,0','AG 2':'1,6','AG 3':'2,3','AG 4':'1,1','FA 1':'0,9','FA 2':'1,2','FA 3':'0,8','FA 4':'1,1','FA 5':'1,4','FA 6':'0,6','AN 1':'2,1','AN 2':'0,4','AN 3':'2,1','AN 4':'1,5','WS 1':'2,3','WS 2':'1,7','WS 3':'1,9'};")
    s, n = re.subn(r"  \[\['AG',40,300\][^\n]*\n", "", s)
    assert n == 1
    one("AG1 – SRP</text>", "'+ORD[0].replace(' ','')+' – SRP</text>")
    one("flown=i<cur,act=i===cur", "flown=i<groups.length&&groups[i].done>=groups[i].tot,act=i===cur")
    one("fill=\"'+(isCur?'#FFB547':'#AEB9CC')+'\" font-family=\"B612 Mono\" font-size=\"10\"", "fill=\"'+(isCur?'#FFB547':ACOL[g.area])+'\" font-family=\"B612 Mono\" font-size=\"11.5\"")
    # Nächste Station: überall dieselbe (MT2.next)
    one("const total=groups.reduce((s,g)=>s+g.done,0);let cur=groups.findIndex(g=>g.done<g.tot);if(cur<0)cur=groups.length;", "const total=groups.reduce((s,g)=>s+g.done,0),mn=MT2.next(data);let cur=mn?groups.findIndex(g=>g.code===mn.g.code):-1;if(cur<0)cur=groups.length;")
    one("const bn=briefN(),lp=last();", "const bn=briefN(),lp=last(),nx=mn?{href:'grundkompetenzen.html#'+MT2.slug(mn.g.code)+'-'+mn.n,gk:mn.g===MT2.T2?'Teil 2':mn.s.gk,t:mn.s.t}:null;")
    s, n = re.subn(r"document\.getElementById\('heroBtns'\)\.innerHTML=[^\n]*\n", lambda m: "document.getElementById('heroBtns').innerHTML=nx?'<a class=\"btn pri\" href=\"'+nx.href+'\">'+(total>0||(data.v2||{}).last?'Weiterfliegen':'Losfliegen')+': '+nx.gk+'</a><a class=\"btn sec\" href=\"probematura.html\">Probematura wählen</a>':'<a class=\"btn pri\" href=\"probematura.html\">Probematura wählen</a><a class=\"btn sec\" href=\"allgemeines.html\">Prüfungstipps</a>';\n", s)
    assert n == 1
    # kein Beispielstand auf der öffentlichen Seite
    one("let demo=false;try{demo=sessionStorage.getItem('mt.demo')==='1'}catch(e){}", "const demo=false;")
    one('<button type="button" id="demoBtn"></button>', '')
    s, n = re.subn(r"const demoBtn=document\.getElementById\('demoBtn'\);[^\n]*\ndemoBtn\.onclick=[^\n]*\n", "", s)
    assert n == 1
    one("setDemo();render(true);", "render(true);")
    one('>Lernflug starten</a>', '>Mit Hilfe starten</a>')
    one('>Ernstfall, 270 min</a>', '>Ernstfall, 270 min</a>')
    one('Grundkompetenzen abgehakt</span>', 'Stationen geschafft</span>')
    one("' abgehakt\">'", "' geschafft\">'")
    one("<span style=\"flex:1 1 180px;font-size:15px;font-weight:500\">'+sg.name+'</span>",
        "<span style=\"flex:1 1 180px;font-size:15px;font-weight:500;line-height:1.3\">'+sg.name+'<span style=\"display:block;font-size:13px;font-weight:400;color:var(--tx3)\">rund '+FREQ[sg.code]+' Aufgaben pro Matura</span></span>")
    one("document.getElementById('roNext').textContent=cur<groups.length?groups[cur].code:'Matura';", "document.getElementById('roNext').textContent=nx?nx.gk:'Matura';")
    one("document.getElementById('roNextSub').textContent=cur<groups.length?groups[cur].name:'Alle Stationen erledigt';", "document.getElementById('roNextSub').textContent=nx?nx.t:'Alle Stationen erledigt';")
    one("bn+' von '+BRIEF.length+' Stationen abgehakt'", "bn+' von '+BRIEF.length+' Abschnitten gelesen'")
    one("AVAIL.length+' von 17 Terminen eingebaut'", "'Alle '+AVAIL.length+' Termine seit Mai 2021'")
    one("<script>\n{\nconst KEY='maturatrainer.v1';", "<script src=\"gk-index.js\"></script>\n<script src=\"v2.js\"></script>\n<script>\n{\nconst KEY='maturatrainer.v1';")
    return s

if __name__ == '__main__':
    import pathlib, sys
    R = pathlib.Path(__file__).resolve().parent.parent
    print(len(build((R / 'site' / 'index.html').read_text(encoding='utf-8'))))
