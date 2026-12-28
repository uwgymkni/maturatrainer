# Quelldateien des Maturatrainers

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

## Seit 28.12.2026

- `probematura.html` wird nur noch im Hauptordner gepflegt. Die Fassung unter `mt/site/` ist älter und dient nur dem Bau von Version 2.
- Beispiele in Eingabefeldern (`ph:`) nennen nie die Lösung und nie die Hälfte davon: fremde Zahlen oder „mit a und b“. Rückmeldungen („Noch nicht. …“) nennen den Denkfehler, nicht das Ergebnis.
- `extras.js` vergrößert Diagramme, bis ihre Schrift 12 px erreicht, ohne dass Beschriftungen aufeinander liegen. Neue Zeichnungen brauchen dafür nur ein `viewBox`. Mit der Klasse `nogross` bleibt eine Zeichnung, wie sie ist.
- „Stand sichern“ benutzt `/lern.js` aus dem Repo `uwgymkni.github.io`. Alte Codes (`MT0.`, `MT1.`) werden dort weiter gelesen.
