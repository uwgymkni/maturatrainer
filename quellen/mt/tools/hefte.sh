#!/bin/sh
# alle 17 Lernhefte setzen (je zweimal: zum Drucken, mit Animationen)
cd /home/claude/mt/gk && printf '%s\n' ag1 ag2 ag3 ag4 fa1 fa2 fa3 fa4 fa5 fa6 an1 an2 an3 an4 ws1 ws2 ws3 | xargs -P 2 -I{} python3 heft.py {}
echo fertig
