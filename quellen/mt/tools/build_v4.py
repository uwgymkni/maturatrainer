#!/usr/bin/env python3
"""Version 2 im Flug-Design (v4): site2/ -> site4/. Start- und Lernseite kommen neu aus v4/,
alle anderen Seiten (Üben, Probematura, Prüfungstipps) bleiben und bekommen dieselbe Schrift."""
import re, shutil, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
SRC, V4, OUT = R / 'site2', R / 'v4', R / 'site4'
FONTS = pathlib.Path('/tmp/fonts')
if OUT.exists():
    shutil.rmtree(OUT)
shutil.copytree(SRC, OUT, ignore=shutil.ignore_patterns('v2-lernen.css', 'b612*', 'arimo*', 'atkinson*', 'playwrite*'))

# Schriften der Klassenmodule
for pkg, names in {'fontsource-variable-schibsted-grotesk-*': ['schibsted-grotesk-latin-wght-normal', 'schibsted-grotesk-latin-wght-italic'],
                   'fontsource-variable-source-serif-4-*': ['source-serif-4-latin-wght-normal', 'source-serif-4-latin-wght-italic']}.items():
    d = sorted(p for p in FONTS.glob(pkg) if p.is_dir())[-1]
    for n in names:
        shutil.copy(d / 'package' / 'files' / (n + '.woff2'), OUT / 'vendor' / 'fonts' / (n + '.woff2'))

# Kern: Mathe-Satz, Bausteine und Prüfer aus der bisherigen Lernseite
h = (SRC / 'grundkompetenzen.html').read_text(encoding='utf-8')
s = h[h.rfind('<script>') + 8:h.rfind('</script>')]
a, b, c, d = s.index('const fmt='), s.index('function route('), s.index('function block('), s.rindex('route();')
util, blocks = s[a:b], s[c:d]
assert util.count('opt.auto&&') == 2
util = util.replace('opt.auto&&', 'false&&')
x = "b.className='btn sec';b.textContent=opt.label||'Vorführen'"
assert x in util
util = util.replace(x, "b.className='lnk demo';b.textContent=opt.label||'Vorführen'")
# Formeln mit \\quad in Teile zerlegen, damit sie in schmalen Spalten umbrechen statt abgeschnitten zu werden
x = "function tex(s,disp){"
assert util.count(x) == 1
util = util.replace(x, "function teile(s){const r=[];let d=0,a=0;for(let i=0;i<s.length;i++){const c=s[i];if(c==='{')d++;else if(c==='}')d--;else if(c==='\\\\'){const m=s.slice(i).match(/^\\\\(left|right|begin|end|qquad|quad)(?![a-zA-Z])/);if(m){if(m[1]==='left'||m[1]==='begin')d++;else if(m[1]==='right'||m[1]==='end')d--;else if(d===0){r.push(s.slice(a,i));i+=m[0].length-1;a=i+1;continue}}i+=m?m[0].length-1:1}}r.push(s.slice(a));return r.map(t=>t.trim()).filter(Boolean)}\n"
    + x + "if(disp){const P=teile(String(s));if(P.length>1)return '<span class=\"tks\">'+P.map(p=>'<span>'+tex(p,true)+'</span>').join('')+'</span>'}")
(OUT / 'core.js').write_text("/* Kern: aus der bisherigen Lernseite übernommen (Mathe-Satz, Termprüfer, Bausteine). */\n(function(){\n"
    "const KEY='maturatrainer.v1';\nconst load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};\n"
    "const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}};\nlet data=load();data.gk=data.gk||{};\nconst $=id=>document.getElementById(id);\n"
    + util + blocks + "\nwindow.CORE={tex,md,ev,fmt,data,save,block,wegInit,zuordInit,checkInit,vorb};\n})();\n", encoding='utf-8')

# neue Start- und Lernseite
for f in ['lern.css', 'lern.js', 'texte.js', 'aufgabe.js', 'extras.js']:
    shutil.copy(V4 / f, OUT / f)
tpl = (V4 / 'page.html').read_text(encoding='utf-8')
for name, page, desc in [('grundkompetenzen.html', 'lernen', 'Erklärmodule zu allen 17 Gebieten, jede Station als Szene mit großer Abbildung, Auftrag, Merkstoff, Denkfalle und Matura-Aufgabe.')]:
    (OUT / name).write_text(tpl.replace('{{page}}', page).replace('{{desc}}', desc), encoding='utf-8')

# Startseite: die von Version 1 mit kleinen Korrekturen (tools/start_v1.py), samt ihren Schriften
import start_v1
(OUT / 'index.html').write_text(start_v1.build((R / 'site' / 'index.html').read_text(encoding='utf-8')), encoding='utf-8')
for f in ['space-grotesk-latin-wght-normal.woff2', 'inter-latin-wght-normal.woff2', 'b612-mono-latin-400-normal.woff2', 'b612-mono-latin-700-normal.woff2']:
    shutil.copy(R / 'fonts' / 'web' / f, OUT / 'vendor' / 'fonts' / f)

# übrige Seiten: gleiche Schrift (Familienname bleibt, Datei wechselt)
css = (OUT / 'v2.css').read_text(encoding='utf-8')
css, n = re.subn(r"@font-face\{font-family:'B612[^}]*\}\n?", '', css)
assert n == 5, n
face = lambda fam, it: ("@font-face{font-family:'%s';src:url(vendor/fonts/schibsted-grotesk-latin-wght-%s.woff2) format('woff2');font-weight:400 900;font-style:%s;font-display:swap;unicode-range:U+0000-02FF,U+0370-FFFF}\n"
                        % (fam, 'italic' if it else 'normal', 'italic' if it else 'normal'))
css = css.replace(":root{--f:", face('B612', 0) + face('B612', 1) + face('B612 Mono', 0) + ":root{--f:", 1)
(OUT / 'v2.css').write_text(css, encoding='utf-8')
def one(s, a, b, n=1):
    assert s.count(a) == n, (a[:80], s.count(a))
    return s.replace(a, b)
BM = ".bm{margin-left:auto;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid var(--line2,#2A3650);background:none;color:var(--tx2);font:500 15px B612,sans-serif;cursor:pointer}.bm[aria-pressed=true]{border-color:var(--amber);color:var(--tx)}html.beamer{background:#070B14;filter:invert(1) hue-rotate(180deg)}html.beamer #app{zoom:1.15}"
p = OUT / 'probematura.html'; h = p.read_text(encoding='utf-8')
h = one(h, "</head>", "<style>" + BM + ".nav28 button{height:46px;min-width:46px;font-size:15px}.nav28 .nb{gap:5px}.nav28{gap:10px 24px}</style>\n</head>")
h = one(h, "</body>", "<script src=\"extras.js\"></script>\n</body>")
h = one(h, "function route(){clearInterval(timerInt);UE.on=false;const h=location.hash.slice(1);", "function route(){clearInterval(timerInt);UE.on=false;const h=location.hash.slice(1);document.querySelectorAll('nav.main a').forEach(a=>{const u=/^ueben/.test(h);if((u&&/#ueben$/.test(a.getAttribute('href')))||(!u&&/probematura\\.html$/.test(a.getAttribute('href'))))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});")
# Empfehlung: zuerst Gebiete, die schon gelernt oder geübt wurden; ohne Lernstand das häufigste Gebiet (wie auf der Startseite)
h = one(h, "+'. Früher üben geht auch'", "+' Früher üben geht auch.'")
h = one(h, "const rec=G.slice().sort((a,b)=>b.pr-a.pr)[0],", "const gl=x=>Object.keys(data.gk||{}).some(k=>data.gk[k]&&k.toLowerCase().replace(' ','').indexOf(x.g+'.')===0),cand=G.filter(x=>x.s.n||gl(x)),rec=(cand.length?cand.sort((a,b)=>b.pr-a.pr):G)[0],")
import kreislauf
h = kreislauf.build(h)
p.write_text(h, encoding='utf-8')
p = OUT / 'allgemeines.html'; h = p.read_text(encoding='utf-8')
p.write_text(one(one(h, "</head>", "<style>" + BM + "</style>\n</head>"), "</body>", "<script src=\"extras.js\"></script>\n</body>"), encoding='utf-8')
for f in ['probematura.html', 'allgemeines.html']:
    assert '<a href="grundkompetenzen.html">Lernen</a>' in (OUT / f).read_text(encoding='utf-8'), f
files = [p for p in OUT.rglob('*') if p.is_file()]
print(f'site4: {len(files)} Dateien, {sum(p.stat().st_size for p in files)/1e6:.1f} MB')
