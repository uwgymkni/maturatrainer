#!/usr/bin/env python3
"""Designentwürfe (v3): baut site3/ mit zwei eigenständigen Oberflächen (a = Angabe, b = Farbfelder)
für die Gebiete WS 1 und AG 3. Quellen: v3/ (Ablauf und Stile), site2/ (Inhalte, Abbildungen, KaTeX)."""
import re, shutil, pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent
SRC, V3, OUT = R / 'site2', R / 'v3', R / 'site3'
FONTS = pathlib.Path('/tmp/fonts')
READY = ['ws1', 'ag3']

if OUT.exists():
    shutil.rmtree(OUT)
(OUT / 'vendor' / 'fonts').mkdir(parents=True)
shutil.copytree(SRC / 'vendor' / 'katex', OUT / 'vendor' / 'katex')

# ---------- Schriften
want = {
    'fontsource-arimo-5.3.1': ['arimo-latin-400-normal', 'arimo-latin-700-normal', 'arimo-latin-400-italic'],
    'fontsource-playwrite-at-5.3.1': ['playwrite-at-latin-400-normal'],
    'fontsource-variable-figtree-5.3.1': ['figtree-latin-wght-normal', 'figtree-latin-wght-italic'],
    'fontsource-variable-bricolage-grotesque-5.3.2': ['bricolage-grotesque-latin-opsz-normal'],
}
for pkg, names in want.items():
    for n in names:
        shutil.copy(FONTS / pkg / 'package' / 'files' / (n + '.woff2'), OUT / 'vendor' / 'fonts' / (n + '.woff2'))

# ---------- Kern: Mathe-Satz, Bausteine und Prüfer aus der Lernseite von Version 2
h = (SRC / 'grundkompetenzen.html').read_text(encoding='utf-8')
s = h[h.rfind('<script>') + 8:h.rfind('</script>')]
a, b, c, d = s.index('const fmt='), s.index('function route('), s.index('function block('), s.rindex('route();')
util, blocks = s[a:b], s[c:d]
n_auto = util.count('opt.auto&&')
assert n_auto == 2, n_auto
util = util.replace('opt.auto&&', 'false&&')           # nichts spielt von selbst ab
assert "b.className='btn sec';b.textContent=opt.label||'Vorführen'" in util
util = util.replace("b.className='btn sec';b.textContent=opt.label||'Vorführen'", "b.className='lnk demo';b.textContent=opt.label||'Vorführen'")
core = ("/* Kern der Designentwürfe: aus der Lernseite von Version 2 übernommen (Mathe-Satz, Termprüfer, Bausteine). */\n(function(){\n"
        "const KEY='maturatrainer.v1';\nconst load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};\n"
        "const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}};\nlet data=load();data.gk=data.gk||{};\nconst $=id=>document.getElementById(id);\n"
        + util + blocks + "\nwindow.CORE={tex,md,ev,fmt,data,save,block,wegInit,zuordInit,checkInit,vorb};\n})();\n")
(OUT / 'core.js').write_text(core, encoding='utf-8')
shutil.copy(R / 'v2' / 'v2.js', OUT / 'mt2.js')
shutil.copy(SRC / 'gk-index.js', OUT / 'gk-index.js')

# ---------- Abbildungen umfärben: Daten neutral, Blickpunkt in der Akzentfarbe des Entwurfs
AREA_B = {'ws': ('#0B7F70', '79,211,181'), 'ag': ('#1F54D9', '122,168,255'), 'fa': ('#6B2FD6', '184,146,255'), 'an': ('#C2500A', '255,165,82')}
def theme(des, slug):
    if des == 'a':
        acc, tint, al = '#1A3FD6', '255,228,0', (.5, .44, .4, .52)
        m = {'#5CE1E6': '#111111', '#AEB9CC': '#1F1F1F', '#8A97AD': '#636363', '#C9D2E0': '#3F3F3F', '#7F8CA6': '#8A8A8A',
             '#111A2B': '#D5DBE6', '#16223A': '#D5DBE6', '#3A4866': '#4A4A4A', '#0A1120': '#FFFFFF', '#FF7A59': '#C4161C'}
        font, dat = 'Arimo', '0,0,0'
    else:
        acc, tint = AREA_B[slug[:2]]
        al = (.42, .36, .32, .46)
        m = {'#5CE1E6': '#221F2E', '#AEB9CC': '#2B2838', '#8A97AD': '#67637A', '#C9D2E0': '#4A465C', '#7F8CA6': '#9692A8',
             '#111A2B': '#E4E2EC', '#16223A': '#E4E2EC', '#3A4866': '#6E6A82', '#0A1120': '#FFFFFF', '#FF7A59': '#D92D20'}
        font, dat = 'Figtree', '34,31,46'
    m.update({'#FFB547': acc, '#FFE2B3': acc})
    m.update({'rgba(255,181,71,.18)': f'rgba({tint},{al[0]})', 'rgba(255,181,71,.14)': f'rgba({tint},{al[1]})',
              'rgba(255,181,71,.12)': f'rgba({tint},{al[2]})', 'rgba(255,181,71,.2)': f'rgba({tint},{al[3]})',
              'rgba(92,225,230,.08)': f'rgba({dat},.05)', 'rgba(92,225,230,.1)': f'rgba({dat},.06)', 'rgba(92,225,230,.2)': f'rgba({dat},.12)',
              'rgba(201,210,224,.08)': f'rgba({dat},.04)'})
    return m, font

COL = re.compile(r'#[0-9A-Fa-f]{6}\b|rgba\([0-9., ]+\)')
for slug in READY:
    src = (SRC / f'gk-{slug}.js').read_text(encoding='utf-8')
    for des in 'ab':
        m, font = theme(des, slug)
        miss = sorted(set(x for x in COL.findall(src) if x not in m))
        assert not miss, (slug, des, miss)
        out = COL.sub(lambda x: m[x.group(0)], src)
        out = out.replace("'B612 Mono'", f"'{font}'").replace("'Inter'", f"'{font}'").replace("'B612'", f"'{font}'")
        assert 'B612' not in out and 'Inter' not in re.sub(r'Interpret\w*|Interval\w*|Interesse\w*|Internet\w*|Intern\w*', '', out), (slug, des)
        (OUT / f'gk-{slug}.{des}.js').write_text(out, encoding='utf-8')

# ---------- Seiten
for f in ['app.js', 'base.css', 'a.css', 'b.css', 'index.html']:
    shutil.copy(V3 / f, OUT / f)
for f in (V3 / 'img').glob('*') if (V3 / 'img').exists() else []:
    (OUT / 'img').mkdir(exist_ok=True)
    shutil.copy(f, OUT / 'img' / f.name)
NAMES = {'a': 'Entwurf A „Angabe“', 'b': 'Entwurf B „Farbfelder“'}
tpl = (V3 / 'page.html').read_text(encoding='utf-8')
for des in 'ab':
    (OUT / f'{des}.html').write_text(tpl.replace('{{des}}', des).replace('{{name}}', NAMES[des]), encoding='utf-8')
n = sum(1 for _ in OUT.rglob('*') if _.is_file())
kb = sum(_.stat().st_size for _ in OUT.rglob('*') if _.is_file()) / 1024
print(f'site3: {n} Dateien, {kb:.0f} KB')
