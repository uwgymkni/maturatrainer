#!/usr/bin/env python3
"""Version 3: site4/ (Version 2) kopieren, neue Seiten und Bausteine darüberlegen -> site6/"""
import shutil,pathlib,re
V=pathlib.Path('/home/claude/v3');SRC=pathlib.Path('/home/claude/mt/site4');OUT=V/'site6'
if OUT.exists():shutil.rmtree(OUT)
shutil.copytree(SRC,OUT)
for f in ['space-grotesk-latin-wght-normal','inter-latin-wght-normal','b612-mono-latin-400-normal','b612-mono-latin-700-normal','source-serif-4-latin-wght-italic','source-serif-4-latin-wght-normal']:
    p=OUT/'vendor/fonts'/(f+'.woff2')
    if p.exists():p.unlink()
for w in ('400','700'):shutil.copy(V/f'node_modules/@fontsource/b612/files/b612-latin-{w}-normal.woff2',OUT/'vendor/fonts')
(OUT/'v3').mkdir()
for f in ['geo/boden.jpg','geo/hoehe.png','geo/lichter.js','out/karte.js','geo/ersatz.jpg']:
    if (V/f).exists():shutil.copy(V/f,OUT/'v3')
for f in ['v3.js','v3.css','index.html','simulator.html','simulator.js','lern3.js','lern3.css','v3pm.css','extras.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','impressum.html','lizenzen.txt']:
    if (V/'src'/f).exists():shutil.copy(V/'src'/f,OUT)
import importlib.util
u=V/'umbau.py'
if u.exists():
    s=importlib.util.spec_from_file_location('umbau',u);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);m.build(OUT)
# Gemeinsame Leiste aller Klassen (liegt im Repository uwgymkni.github.io)
Z='<script src="/portal.js" defer></script>\n'
for p in OUT.glob('*.html'):
    t=p.read_text(encoding='utf8')
    if '/portal.js' not in t:i=t.rindex('</body>');p.write_text(t[:i]+Z+t[i:],encoding='utf8')
F=[p for p in OUT.rglob('*') if p.is_file()];print('site6',len(F),'Dateien',round(sum(p.stat().st_size for p in F)/1e6,1),'MB')
