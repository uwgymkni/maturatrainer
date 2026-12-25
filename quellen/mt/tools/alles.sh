#!/bin/sh
# alles neu bauen: Texte, 17 Gebiete, Teil 2, Version 2
cd /home/claude/mt && python3 tools/mk_texte.py || exit 1
for f in v4/texte.js v4/lern.js v4/aufgabe.js v4/extras.js v2/v2.js; do node --check $f || exit 1; done
for g in ag1 ag2 ag3 ag4 fa1 fa2 fa3 fa4 fa5 fa6 an1 an2 an3 an4 ws1 ws2 ws3 t2; do node --check gk/${g}_widgets.js && python3 gk/build_web.py $g >/dev/null || { echo FEHLER $g; exit 1; }; done
python3 tools/build_v2.py >/dev/null && cd tools && python3 build_v4.py
