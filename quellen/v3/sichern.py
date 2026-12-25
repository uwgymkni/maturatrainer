#!/usr/bin/env python3
"""Quelldateien des Maturatrainers ins Repository legen (Ordner quellen/).
Aufruf: python3 sichern.py /pfad/zum/repository
Nicht dabei, weil anderswo vorhanden oder nur Zwischenstand: die amtlichen PDFs (liegen unter pdf/), KaTeX und Schriften (vendor/),
gebaute Lernhefte (heft-*.pdf), Geodaten (Natural Earth, GeoNames), node_modules, frühere Entwürfe."""
import shutil,pathlib,sys
Q=pathlib.Path(sys.argv[1])/'quellen';M=pathlib.Path('/home/claude/mt');V=pathlib.Path('/home/claude/v3')
if Q.exists():shutil.rmtree(Q)
def kopie(src,dst,skip_dirs=(),skip_ext=()):
    for p in sorted(src.rglob('*')):
        rel=p.relative_to(src)
        if p.is_dir() or any(x in skip_dirs for x in rel.parts) or p.suffix.lower() in skip_ext or p.name.endswith('.synctex.gz'):continue
        d=dst/rel;d.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,d)
for o in ('gk','tools','v2','v4','term'):kopie(M/o,Q/'mt'/o,('__pycache__',),('.pdf','.aux','.log','.out','.toc'))
kopie(M/'analyse',Q/'mt'/'analyse',('txt','bak','__pycache__'))
kopie(M/'site',Q/'mt'/'site',('pdf','vendor'),('.pdf',))
kopie(V/'src',Q/'v3'/'src')
for f in ('b.sh','build.py','umbau.py','mk_lern.py','sheet.py','sichern.py','package.json'):shutil.copy2(V/f,Q/'v3'/f)
for o,pat in (('t','*.py'),('geo','*.py'),('geo','*.mjs'),('symbol','*.svg')):
    (Q/'v3'/o).mkdir(exist_ok=True)
    for p in (V/o).glob(pat):shutil.copy2(p,Q/'v3'/o/p.name)
# Kommentare ohne Namen
for f,a,b in ((Q/'mt/tools/start_v1.py','Wolfgang am 19.12.2026:','Vorgabe vom 19.12.2026:'),(Q/'mt/gk/fa1_content.py','(Wolfgangs Konvention)','(Konvention im Unterricht)')):
    s=f.read_text(encoding='utf-8');assert a in s,f;f.write_text(s.replace(a,b),encoding='utf-8')
(Q/'README.md').write_text('''# Quelldateien des Maturatrainers

Aus diesen Dateien entsteht die Seite im Hauptordner. Wer nur etwas am Text einer Station ändern will, braucht `mt/gk/`.

## Was wo liegt

| Ordner | Inhalt |
|---|---|
| `mt/gk/` | Stationen: je Gebiet `xx_content.py` (Texte, Aufgaben), `xx_figs.py` (Abbildungen), `xx_widgets.js` (zum Ausprobieren). `build_web.py` macht daraus `gk-xx.js`. `tex/` und `heft.py` sind die Lernhefte (LaTeX). `haeufig.json`: wie oft jede Grundkompetenz seit 2021 kam. |
| `mt/site/` | Probematura und Prüfungstipps: `probematura.html`, je Termin `pm-JJJJ-MM.js`, `allgemeines.html`, `brille.js`. Diese Dateien werden direkt bearbeitet. |
| `mt/term/` | Hilfen in Stufen für „Üben“ je Termin, `build_uebhilfe.py` baut `uebhilfe.js`. |
| `mt/v2/`, `mt/v4/` | Gemeinsamer Code der Lernseite: Fortschritt und Wiederholung (`v2.js`), Stationen (`lern.js`), Aufgabenprüfung (`aufgabe.js`), Rückmeldetexte (`texte.js`). |
| `mt/tools/` | Bau (`alles.sh`, `build_v2.py`, `build_v4.py`) und Prüfungen (`tests/`). |
| `mt/analyse/` | Auswertung der 17 Termine: `t1.json`, `t2.json`. |
| `v3/` | Version 3: Startseite mit Karte, Stationen als Seiten, Simulator, helle Ansicht. `src/` sind die Quellen, `t/` die Prüfungen, `geo/` die Skripte für die Karte, `symbol/` das Symbol für den Home-Bildschirm. |

## Bauen

1. `sh mt/tools/alles.sh` baut `mt/site4/` (Stand von Version 2).
2. `sh v3/b.sh` baut daraus `v3/site6/`. Das ist der Inhalt des Hauptordners.

Die Skripte erwarten die Ordner unter `/home/claude/mt` und `/home/claude/v3`. Auf einem anderen Rechner die Pfade am Anfang der Skripte anpassen oder die Ordner dorthin verknüpfen.

Gebraucht werden Python 3, Node mit `esbuild` und `three` (siehe `v3/package.json`), für die Prüfungen Playwright, für die Lernhefte LaTeX.

## Was fehlt

- Die amtlichen Angaben und Lösungen liegen im Hauptordner unter `pdf/`.
- KaTeX und die Schriften liegen unter `vendor/`.
- Die Karte braucht Daten von Natural Earth und GeoNames. Das Ergebnis (`v3/boden.jpg`, `v3/hoehe.png`, `v3/lichter.js`) liegt im Hauptordner, neu erzeugt werden muss es nur bei einer anderen Karte.
''',encoding='utf-8')
n=sum(1 for p in Q.rglob('*') if p.is_file());print('quellen:',n,'Dateien, %.1f MB'%(sum(p.stat().st_size for p in Q.rglob('*') if p.is_file())/1e6))
