#!/usr/bin/env python3
"""Merke-Blöcke für die drei Stationen ohne Merke und ohne Abbildung (FA 2.5, FA 4.2, FA 5.6), 21.12.2026."""
import sys
sys.path.insert(0, '/home/claude/mt/tools')
import gkedit
M = {
 ('fa2', 'FA 2.5'): {'title': 'Passt ein lineares Modell?', 'rows': [
    ['Test', '', 'Gleiche Schritte in $x$ bringen gleiche Änderungen in $y$. Dann ist der Zusammenhang linear.', ''],
    ['ungleiche Schritte', '\\frac{y_2-y_1}{x_2-x_1}', 'Die Änderung pro Einheit ausrechnen. Ist sie überall gleich, passt ein lineares Modell.', ''],
    ['im Text', '', '„pro Stunde 25 L mehr“, „jeden Monat 2 € dazu“: linear. „pro Jahr 5 % mehr“: nicht linear.', '']]},
 ('fa4', 'FA 4.2'): {'title': 'Werte von Polynomfunktionen', 'rows': [
    ['Funktionswert', 'f(2)', 'Den $x$-Wert in die Gleichung einsetzen oder am Graphen ablesen.', ''],
    ['Argument', 'f(x)=w', 'Mit Technologie lösen, etwa $\\text{Löse}(f(x)=w)$. Es kann mehrere Lösungen geben.', ''],
    ['Symmetrie', 'f(x_1)=f(x_2)', 'Nur bei Grad 2 liegt der Scheitel genau in der Mitte zwischen $x_1$ und $x_2$.', '']]},
 ('fa5', 'FA 5.6'): {'title': 'Passt ein exponentielles Modell?', 'rows': [
    ['Test', '\\frac{f(x+1)}{f(x)}=a', 'Gleiche Schritte in $x$ bringen denselben Faktor. Dann ist der Zusammenhang exponentiell.', ''],
    ['ungleiche Schritte', '\\sqrt[h]{\\tfrac{f(x+h)}{f(x)}}', 'Auf einen Schritt umrechnen, dann die Faktoren vergleichen.', ''],
    ['im Text', '', '„jedes Jahr 5 % des aktuellen Werts“: exponentiell. „jedes Jahr 5 % des Anfangswerts“: linear.', '']]},
}
for (g, gk), m in M.items():
    G = gkedit.load(g); s = [x for x in G['stations'] if x['gk'] == gk][0]
    assert not any(b['t'] == 'merke' for b in s['blocks']), gk
    i = next(k for k, b in enumerate(s['blocks']) if b['t'] not in ('text', 'widget'))
    s['blocks'].insert(i, dict({'t': 'merke'}, **m)); gkedit.save(g, G); print(gk, 'ok')
