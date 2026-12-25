import re
def one(s,a,b,n=1):
    assert s.count(a)==n,(a[:80],s.count(a));return s.replace(a,b)
def build(OUT):
    # Lernseite
    p=OUT/'grundkompetenzen.html';h=p.read_text(encoding='utf-8')
    h=one(h,'<link rel="stylesheet" href="lern.css">','<link rel="stylesheet" href="lern.css">\n<link rel="stylesheet" href="v3.css">\n<link rel="stylesheet" href="lern3.css">')
    h=one(h,'<script src="core.js">','<script src="v3.js"></script>\n<script src="core.js">');h=one(h,'<script src="lern.js">','<script src="lern3.js">');h=one(h,'Version 2:','Version 3:')
    p.write_text(h,encoding='utf-8');(OUT/'lern.js').unlink()
    # alte Schriftregeln, die auf entfernte Dateien zeigen
    c=(OUT/'lern.css').read_text(encoding='utf-8');c=re.sub(r"@font-face\{[^}]*\}\n?",'',c);(OUT/'lern.css').write_text(c,encoding='utf-8')
    c=(OUT/'core.js').read_text(encoding='utf-8');a="function tex(s,disp){";assert c.count(a)==1
    c=c.replace(a,a+"s=String(s).replace(/\\|(\\\\,)?-/g,(m,z)=>'|'+(z||'')+'{-}');");(OUT/'core.js').write_text(c,encoding='utf-8')
    # Üben, Probematura, Prüfungstipps: gleiche Kopfzeile, Schrift und Farben
    for f,akt in (('probematura.html','pm'),('allgemeines.html','tipps')):
        p=OUT/f;h=p.read_text(encoding='utf-8')
        a=h.index('<header class="top">');b=h.index('</header>',a)+9
        for s in ('<script src="gk-index.js"></script>','<script src="v2.js"></script>'):h=h.replace(s,'')
        a=h.index('<header class="top">');b=h.index('</header>',a)+9
        h=h[:a]+'<div id="k3"></div><script src="gk-index.js"></script><script src="v2.js"></script><script src="v3.js"></script><script>document.getElementById("k3").outerHTML=V3.kopf("'+akt+'")</script>'+h[b:]
        h=h.replace("B612 Mono","Schibsted Grotesk").replace("'B612'","'Schibsted Grotesk'").replace('B612,','Schibsted Grotesk,')
        i=h.rindex('</head>');h=h[:i]+'<link rel="stylesheet" href="v3.css">\n<link rel="stylesheet" href="v3pm.css">\n'+h[i:]
        p.write_text(h,encoding='utf-8')
    p=OUT/'v2.css';c=p.read_text(encoding='utf-8');c=re.sub(r"@font-face\{[^}]*\}\n?",'',c).replace("'B612 Mono'","'Schibsted Grotesk'").replace("'B612'","'Schibsted Grotesk'");p.write_text(c,encoding='utf-8')
    for p in [OUT/'uebhilfe.js',OUT/'brille.js',*OUT.glob('pm-*.js')]:
        if p.exists():
            c=p.read_text(encoding='utf-8');p.write_text(c.replace("B612 Mono","Schibsted Grotesk").replace("B612","Schibsted Grotesk"),encoding='utf-8')
    for p in OUT.glob('gk-*.js'):
        c=p.read_text(encoding='utf-8')
        if 'B612' in c:p.write_text(c.replace("B612 Mono","Schibsted Grotesk").replace("B612","Schibsted Grotesk"),encoding='utf-8')
    # Hinweise, die noch den alten Aufbau beschreiben
    W=[('die Rechnung wählen Sie unten.','die Rechnung wählen Sie über die Knöpfe.'),('Zuerst unten die Rechnung','Zuerst die Rechnung'),('Zuerst oben „F','Zuerst „F'),('Tippen Sie unten den Ausdruck an','Tippen Sie den Ausdruck an'),('Tippen Sie ihn unten an.','Tippen Sie ihn an.'),('wählen Sie oben, welche','wählen Sie, welche'),('Schalten Sie oben um:','Schalten Sie um:')]
    n=0
    for p in [OUT/'texte.js',*OUT.glob('gk-*.js')]:
        c=p.read_text(encoding='utf-8')
        for a,b in W:n+=c.count(a);c=c.replace(a,b)
        p.write_text(c,encoding='utf-8')
    assert n>=7,n
    for p in OUT.glob('heft-*-animiert.pdf'):p.unlink()
    for p in ('uebhilfe.js','probematura.html'):
        assert '-animiert' not in (OUT/p).read_text(encoding='utf-8')
    h=(OUT/'probematura.html').read_text(encoding='utf-8');(OUT/'probematura.html').write_text(h.replace('"B612",sans-serif','var(--b)'),encoding='utf-8')
    # Helle Ansicht: vor dem ersten Bild setzen, sonst blitzt die Seite dunkel auf. Orange als Variable, damit es hell nicht braun wird.
    # Symbol und Angaben für den Home-Bildschirm (als App dort löscht Safari den Stand nicht nach einer Woche). Die Farbe der Statusleiste folgt der Ansicht.
    KOPF='<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-180.png">\n<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">\n<meta name="theme-color" content="#050912">\n<meta name="apple-mobile-web-app-title" content="Maturatrainer">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n'+"<script>(function(r){try{if(sessionStorage.getItem('mt.beamer')==='1')r.add('beamer');if((sessionStorage.getItem('mt.hell')||localStorage.getItem('mt.hell'))==='1')r.add('hell')}catch(e){}if(r.contains('hell'))document.querySelector('meta[name=theme-color]').content='#F2F6FF'})(document.documentElement.classList)</script>\n"
    for p in OUT.glob('*.html'):
        h=p.read_text(encoding='utf-8');p.write_text(one(h,'<title>',KOPF+'<title>') if h.count('<title>')==1 else (_ for _ in ()).throw(AssertionError(p)),encoding='utf-8')
    p=OUT/'lern.css';c=p.read_text(encoding='utf-8');p.write_text(one(c,'html.beamer{background:#070B14;filter:invert(1) hue-rotate(180deg)}\n',''),encoding='utf-8')
    for p in [*OUT.glob('gk-*.js'),*OUT.glob('pm-*.js'),OUT/'index.html',OUT/'allgemeines.html',OUT/'probematura.html',OUT/'simulator.html',OUT/'v3.js']:
        c=p.read_text(encoding='utf-8');c=c.replace('textcolor{#FFB547}','textcolor{#ffb547}').replace('/#FFB547/g','/var\\(--am\\)/g')
        c=re.sub(r"(?<=['\":])#FFB547",'var(--am)',c)
        if p.name=='gk-ws3.js':c=one(c,"const cv=fig.querySelector('canvas'),c=cv.getContext('2d')","const AM='#FFB547',cv=fig.querySelector('canvas'),c=cv.getContext('2d')")
        p.write_text(c,encoding='utf-8')
    p=OUT/'simulator.js';c=p.read_text(encoding='utf-8');p.write_text(re.sub(r'(stroke|fill)="#FFB547"',r'\1="var(--am)"',c),encoding='utf-8')
    for f in ('lern.css','probematura.html','allgemeines.html'):
        p=OUT/f;c=p.read_text(encoding='utf-8');p.write_text(re.sub(r'(?<![-\w])color:var\(--amber\)','color:var(--amt)',c),encoding='utf-8')
    # Altes Format „4 zu 6": immer vermerken (Vorgabe). In der Probematura steht der Hinweis schon.
    F46='<div class="fmth"><b>Hinweis zum Format:</b> „4 zu 6“ gibt es bei Ihrer Matura nicht mehr. Dort ordnen Sie zwei Aussagen aus vier Möglichkeiten zu (2 zu 4).'
    p=OUT/'core.js';c=p.read_text(encoding='utf-8');p.write_text(one(c,"<div>'+md(b.intro)+'</div><div class=\"zu\">","<div>'+md(b.intro)+'</div>'+(b.rows.length===4&&b.opts.length===6?'"+F46+"</div>':'')+'<div class=\"zu\">"),encoding='utf-8')
    p=OUT/'aufgabe.js';c=p.read_text(encoding='utf-8');p.write_text(one(c,"b.zu?'<div class=\"zul\">'","b.zu?(b.zu.z.length===4&&b.zu.o.length===6?'"+F46+(" Hier steht noch das Format des Originals.</div>':'')+'<div class=\"zul\">'")),encoding='utf-8')
