#!/usr/bin/env python3
"""Version 3 als Vorschau (v5): site4/ -> site5/. Nur der Lernteil (Start, Gebiete, Stationen), ein neuer ruhiger Aufbau in drei Vorlagen.
Die Abbildungen lesen ihre Farben aus window.GKPAL, damit jede Vorlage ihre eigene Palette setzen kann."""
import re, shutil, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
SRC, V4, V5, OUT = R / 'site4', R / 'v4', R / 'v5', R / 'site5'
FONTS = pathlib.Path('/tmp/fonts5')
if OUT.exists():
    shutil.rmtree(OUT)
(OUT / 'vendor' / 'fonts').mkdir(parents=True)
shutil.copytree(SRC / 'vendor' / 'katex', OUT / 'vendor' / 'katex')
for f in ['gk-index.js', 'v2.js', 'core.js']:
    shutil.copy(SRC / f, OUT / f)
for pkg, name in [('fontsource-variable-inter-*', 'inter-latin-wght-normal'), ('fontsource-variable-google-sans-*', 'google-sans-latin-wght-normal')]:
    d = sorted(p for p in FONTS.glob(pkg) if p.is_dir())[-1]
    shutil.copy(d / 'package' / 'files' / (name + '.woff2'), OUT / 'vendor' / 'fonts' / (name + '.woff2'))

# Abbildungen: Farbkonstanten aus der Palette der Vorlage
n = 0
for f in sorted(SRC.glob('gk-??[0-9].js')):
    s = f.read_text(encoding='utf-8')
    m = re.search(r"const CY='#5CE1E6'((?:,[A-Z0-9]+='#[0-9A-Fa-f]{6}')*);", s)
    assert m, f.name
    pairs = re.findall(r"([A-Z0-9]+)='(#[0-9A-Fa-f]{6})'", m.group(0))
    s = s.replace(m.group(0), 'const _P=window.GKPAL||{},' + ','.join("%s=_P.%s||'%s'" % (k, k, v) for k, v in pairs) + ';')
    (OUT / f.name).write_text(s, encoding='utf-8'); n += 1
assert n == 17, n

# App: Leitfragen und Behauptungen aus v4 übernehmen, Anordnung der Bühne ebenso
src = (V4 / 'lern.js').read_text(encoding='utf-8')
lq = src[src.index('const LQ={'):src.index('const HL=')]
cl = src[src.index('const CLAIMS={'):src.index('const LBL=')]
ft = src[src.index('/* Probiert beide Anordnungen'):src.index('/* ---------- Auftrag auf der Bühne')]
assert 'innerHeight-56-70-62' in ft
ft = ft.replace('innerHeight-56-70-62', 'innerHeight-TB-AB')
app = (V5 / 'app.tpl.js').read_text(encoding='utf-8').replace('{{LQ}}', lq.rstrip()).replace('{{CLAIMS}}', cl.rstrip()).replace('{{FIT}}', ft.rstrip())
assert '{{' not in app
(OUT / 'app.js').write_text(app, encoding='utf-8')
for f in ['base.css', 'looks.js']:
    shutil.copy(V5 / f, OUT / f)
tpl = (V5 / 'page.html').read_text(encoding='utf-8')
for name, page, desc in [('index.html', 'start', 'Startseite mit allen 17 Gebieten in vier Spalten.'),
                         ('grundkompetenzen.html', 'lernen', 'Erklärmodule zu allen 17 Gebieten, pro Bildschirm eine Abbildung mit Auftrag.')]:
    (OUT / name).write_text(tpl.replace('{{page}}', page).replace('{{desc}}', desc), encoding='utf-8')
files = [p for p in OUT.rglob('*') if p.is_file()]
print('site5: %d Dateien, %.1f MB' % (len(files), sum(p.stat().st_size for p in files) / 1e6))
