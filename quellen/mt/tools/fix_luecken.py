#!/usr/bin/env python3
"""Dünne Stationen ausarbeiten und fehlende Matura-Aufgaben ergänzen (21.12.2026)."""
import sys
sys.path.insert(0, '/home/claude/mt/tools')
import gkedit

def st(G, gk):
    s = [x for x in G['stations'] if x['gk'] == gk]; assert len(s) == 1, gk; return s[0]

def ausbau(s, widget=None, merke=None, falle=None, vorne=(), hinten=()):
    B = s['blocks']
    if merke: assert not any(b['t'] == 'merke' for b in B), ('Merke schon da', s['gk'])
    if widget: assert not any(b.get('id') == widget['id'] for b in B), ('Abbildung schon da', s['gk'])
    W = [b for b in B if b['t'] == 'widget']; R = [b for b in B if b['t'] not in ('widget', 'check')]; C = [b for b in B if b['t'] == 'check']
    for c in list(vorne) + list(hinten): assert not any(x.get('src') == c['src'] and x['q'] == c['q'] for x in C), ('Aufgabe schon da', s['gk'])
    s['blocks'] = ([dict({'t': 'widget'}, **widget)] if widget else []) + W + ([dict({'t': 'merke'}, **merke)] if merke else []) + R + \
                  ([dict({'t': 'falle'}, **falle)] if falle else []) + [dict({'t': 'check'}, **c) for c in vorne] + C + [dict({'t': 'check'}, **c) for c in hinten]

def W(i, ctx, cap, pcap): return {'id': i, 'ctx': ctx, 'fig': i, 'anim': i, 'caption': cap, 'pcap': pcap}
def M(title, rows, foot=None):
    d = {'title': title, 'rows': rows}
    if foot: d['foot'] = foot
    return d
def F(title, p): return {'title': title, 'p': [p]}
def K(src, q, a, link=None, fields=None):
    d = {'src': src}
    if link: d['link'] = 'probematura.html#' + link
    d['q'] = q
    if fields: d['fields'] = fields
    d['a'] = a
    return d
STIL = 'im Stil der SRP'

# ------------------------------------------------------------------ FA 1
def fa1(G):
    ausbau(st(G, 'FA 1.2'),
        merke=M('Wo steht die Variable?', [
            ['als Faktor', 'y=c\\cdot x', 'linear, direkt proportional. Beispiel: $V=\\frac{1}{3}r^2\\pi\\cdot h$ als Funktion von $h$', ''],
            ['mit fester Hochzahl', 'y=c\\cdot x^z', 'Potenzfunktion. Beispiel: $A=\\pi\\cdot r^2$ als Funktion von $r$', ''],
            ['im Nenner', 'y=\\frac{c}{x}', 'indirekt proportional. Beispiel: Dauer $D=\\frac{V}{v}$ bei fester Menge $V$', ''],
            ['in der Hochzahl', 'y=c\\cdot a^x', 'exponentiell. Beispiel: $K=K_0\\cdot 1{,}02^n$ als Funktion von $n$', '']],
            'Alle anderen Größen gelten dabei als fest. Dieselbe Formel kann je nach gewählter Variable einen anderen Typ ergeben.'),
        falle=F('Die Formel sieht quadratisch aus', 'In $V=\\frac{1}{3}r^2\\pi h$ steht ein Quadrat. Als Funktion von $h$ ist $V$ trotzdem linear, denn $r$ ist dann fest. Es zählt nur, wo die gewählte Variable steht.'),
        hinten=[K(STIL, 'Für den Bremsweg gilt näherungsweise $s=\\frac{v^2}{2\\cdot a}$ mit der Geschwindigkeit $v$ und der Bremsverzögerung $a$. Welcher Funktionstyp ist $a\\mapsto s(a)$ bei festem $v$?',
                  'Indirekt proportional: $a$ steht im Nenner, $s=\\frac{v^2}{2}\\cdot\\frac{1}{a}$. Doppelte Bremsverzögerung, halber Bremsweg.')])
    ausbau(st(G, 'FA 1.3'),
        widget=W('tabgraph', 'Eine Sonnenblume wird jede Woche gemessen. Aus der Tabelle wird ein Graph.',
                 'Tippen Sie die Zeilen der Tabelle an, verbinden Sie die Punkte und ändern Sie die Einteilung der Achse.',
                 'Höhe einer Sonnenblume in cm. Verbunden wird, weil die Pflanze auch zwischen den Messungen wächst.'),
        merke=M('Zwischen Tabelle und Graph wechseln', [
            ['Tabelle → Graph', '', 'Jede Zeile ist ein Punkt $(x\\,|\\,y)$. Achsen beschriften, Einheiten dazuschreiben, die Einteilung so wählen, dass alle Werte Platz haben.', ''],
            ['verbinden?', '', 'Nur wenn die Größe auch zwischen den Messungen Werte hat (Höhe, Temperatur). Anzahlen bleiben einzelne Punkte.', ''],
            ['Graph → Tabelle', '', 'Von $x$ senkrecht zum Graphen, dann waagrecht zur $y$-Achse. Vorher die Einteilung der Achse lesen.', '']]),
        hinten=[K(STIL, 'Ein Graph geht durch $(0\\,|\\,4)$, $(2\\,|\\,8)$ und $(4\\,|\\,16)$. Auf der $y$-Achse entspricht ein Kästchen 2 Einheiten. Wie viele Kästchen hoch liegt der Punkt bei $x=4$?',
                  '$16:2=8$ Kästchen.', fields=[['\\text{Kästchen}', 8]])])
    ausbau(st(G, 'FA 1.4'),
        widget=W('ablesen', 'Die Temperatur an einem Sommertag, $t$ in Stunden ab Mitternacht.',
                 'Wählen Sie, ob ein Funktionswert oder ein Argument gesucht ist, und verschieben Sie die Linie.',
                 'Funktionswert ablesen: $T(12)\\approx 17{,}7$. Argument suchen: $T(t)=16$ bei $t\\approx 11$ und $t\\approx 19$.'),
        merke=M('Wert oder Argument?', [
            ['Funktionswert', 'f(a)=\\,?', 'Das Argument ist gegeben. Von $x=a$ senkrecht zum Graphen, dann ablesen. Es gibt genau einen Wert.', ''],
            ['Argument', 'f(x)=w\\ \\Rightarrow\\ x=\\,?', 'Der Wert ist gegeben. Von $y=w$ waagrecht zum Graphen. Es kann keine, eine oder mehrere Lösungen geben.', ''],
            ['deuten', 'T(3)=18', '„Drei Stunden nach Beginn hat es 18 °C.“ Mit Einheiten und ohne Fachwörter.', '']]),
        falle=F('Nur eine Lösung genannt', 'Bei „Wann hat es 16 °C?“ trifft die waagrechte Linie den Graphen oft zweimal. Wer nur den ersten Schnittpunkt nennt, verliert den Punkt.'))
    ausbau(st(G, 'FA 1.5'), vorne=[K('SRP 03.05.2022, Aufgabe 7', 'Ordnen Sie den vier Eigenschaften einer Funktion $f$ die passende Aussage zu: $f(x)=f(-x)$ für alle $x$; $f(x+m)=f(x)$ für ein $m>0$ und alle $x$; aus $x_1<x_2$ folgt $f(x_1)>f(x_2)$; $f(x)\\neq 0$ für alle $x$.',
        '$f(x)=f(-x)$: symmetrisch zur senkrechten Achse. $f(x+m)=f(x)$: periodisch. Größeres $x$, kleinerer Wert: streng monoton fallend. $f(x)\\neq 0$: kein Schnittpunkt mit der $x$-Achse.', link='2022-05-lern-7')])
    ausbau(st(G, 'FA 1.6'),
        merke=M('Schnittpunkte bestimmen', [
            ['zwei Graphen', 'f(x)=g(x)', 'Gleichsetzen und nach $x$ lösen. Die $y$-Koordinate durch Einsetzen in $f$ oder $g$.', ''],
            ['mit der $x$-Achse', 'f(x)=0', 'Nullstellen', ''],
            ['mit der $y$-Achse', 'f(0)', 'im Kontext oft Anfangswert oder Grundgebühr', ''],
            ['Technologie', '\\text{Schneide}(f,\\,g)', 'GeoGebra liefert den Schnittpunkt direkt.', ''],
            ['im Kontext', '', 'Links und rechts vom Schnittpunkt ist jeweils ein anderes Angebot günstiger, im Schnittpunkt kosten beide gleich viel.', '']]),
        falle=F('Nur die x-Koordinate', 'Gefragt ist oft der Schnittpunkt, also beide Koordinaten. $t=250$ allein ist erst die halbe Antwort, dazu gehört der Wert $22{,}50$ €.'))
    ausbau(st(G, 'FA 1.7'),
        widget=W('modell', 'Ein Pflaster enthält 75 mg Wirkstoff und gibt pro Tag 3 mg ab.',
                 'Verschieben Sie $t$. Ab 25 Tagen liefert das Modell Werte, die es in Wirklichkeit nicht gibt.',
                 'Modell $M(t)=75-3t$. Es gilt nur für $0\\le t\\le 25$, danach wäre die Menge negativ.'),
        merke=M('Funktionen als Modelle', [
            ['Modell', '', 'Eine Funktion beschreibt einen Zusammenhang aus der Wirklichkeit vereinfacht.', ''],
            ['Gültigkeitsbereich', '0\\le t\\le 25', 'Das Modell gilt nur, solange die Werte Sinn ergeben: keine negativen Mengen, keine Zeit vor dem Start.', ''],
            ['Parameter deuten', 'M(t)=75-3\\cdot t', '75 mg zu Beginn, pro Tag 3 mg weniger', ''],
            ['Kosten und Erlös', 'G(x)=E(x)-K(x)', '$K(0)$ sind die Fixkosten. Gewinn gibt es, wo der Erlös über den Kosten liegt.', '']]),
        falle=F('Das Modell rechnet einfach weiter', 'Für $t=30$ liefert $M(t)=75-3t$ den Wert $-15$. Eine negative Menge gibt es nicht. Nach 25 Tagen ist das Pflaster leer, dort gilt das Modell nicht mehr.'),
        hinten=[K('SRP 18.09.2024, Aufgabe 7', 'Die Graphen der Kostenfunktion $K$ und der Erlösfunktion $E$ sind gegeben (Abbildung in der Probematura). Lesen Sie ab, ab welcher Menge $x_1$ Gewinn erzielt wird und bei welcher Menge $x_2$ der Gewinn am größten ist.',
                  '$x_1\\approx 100$, $x_2\\approx 250$. Gewinn gibt es, solange $E$ über $K$ liegt. Der Gewinn ist der senkrechte Abstand der Graphen, am größten dort, wo beide gleich steil verlaufen.', link='2024-09-lern-7')])
    ausbau(st(G, 'FA 1.8'),
        widget=W('mehrvar', 'Ein Zylinder hat das Volumen $V=\\pi\\cdot r^2\\cdot h$. Was passiert, wenn man Radius und Höhe ändert?',
                 'Wählen Sie die Faktoren für Radius und Höhe. Rechts steht, wie sich das Volumen ändert.',
                 'Doppelter Radius und halbe Höhe: Das Volumen verdoppelt sich, weil der Radius im Quadrat steht.'),
        merke=M('Formeln mit mehreren Größen', [
            ['eine Größe ändern', '', 'Alle anderen Größen festhalten. Dann ist die Formel eine Funktion einer Variablen.', ''],
            ['Faktor und Hochzahl', 'r\\to 2r\\ \\Rightarrow\\ V\\to 2^2\\cdot V=4V', 'Der Faktor bekommt die Hochzahl der Größe: $2^2=4$, $3^2=9$.', ''],
            ['mehrere zugleich', 'r\\to 2r,\\ h\\to\\tfrac{h}{2}\\ \\Rightarrow\\ V\\to 2V', 'Die Faktoren werden multipliziert: $4\\cdot\\frac{1}{2}=2$.', ''],
            ['im Nenner', 'D=\\frac{V}{v}', 'doppeltes $v$, halbe Dauer', '']]),
        falle=F('Faktor ohne Hochzahl', 'Verdreifacht man $r$ in $V=\\pi r^2 h$, wird $V$ nicht verdreifacht. $r$ steht im Quadrat, also wird $V$ mit $3^2=9$ multipliziert.'),
        vorne=[K('SRP 10.01.2025, Aufgabe 7 (Ausschnitt)', 'Für die Leistung einer Windkraftanlage gilt $P=\\frac{\\varrho}{2}\\cdot r^2\\cdot\\pi\\cdot v^3$. Um welchen Faktor ändert sich $P$, wenn die Windgeschwindigkeit von 6 m/s auf 18 m/s steigt und alles andere gleich bleibt?',
                 '$v$ wird verdreifacht und steht in der dritten Potenz: $3^3=27$.', link='2025-01-lern-7', fields=[['\\text{Faktor}', 27]])])
    ausbau(st(G, 'FA 1.9'),
        merke=M('Funktionstypen im Überblick', [
            ['linear', 'f(x)=k\\cdot x+d', 'pro Schritt gleich viel dazu: $f(x+1)=f(x)+k$', ''],
            ['exponentiell', 'f(x)=c\\cdot a^x', 'pro Schritt mal denselben Faktor: $f(x+1)=f(x)\\cdot a$', ''],
            ['Potenz', 'f(x)=a\\cdot x^z+b', 'gerade Hochzahl: symmetrisch zur $y$-Achse', ''],
            ['indirekt proportional', 'f(x)=\\frac{a}{x}', 'die Achsen sind Asymptoten', ''],
            ['Polynom', 'f(x)=a_n x^n+\\ldots+a_0', 'höchstens $n$ Nullstellen und höchstens $n-1$ Extremstellen', ''],
            ['Sinus', 'f(x)=a\\cdot\\sin(b\\cdot x)', 'periodisch mit $p=\\frac{2\\pi}{b}$', '']]),
        falle=F('Wachstum ist nicht gleich Wachstum', 'Linear und exponentiell steigen beide. Linear kommt pro Schritt derselbe Betrag dazu, exponentiell wird mit demselben Faktor multipliziert. Auf lange Sicht überholt jede Exponentialfunktion mit $a>1$ jede lineare Funktion.'),
        hinten=[K('SRP 10.01.2025, Aufgabe 8', 'Für $a>1$ und alle $x,h\\in\\mathbb{R}$: Welche Gleichung gilt jeweils für $f(x)=x+a$, $f(x)=a^x$, $f(x)=a\\cdot x$ und $f(x)=a$? Zur Auswahl stehen $f(x+h)=f(x)$, $f(x+h)=f(x)+h$, $f(x+h)=f(x)\\cdot h$, $f(x+h)=f(x)+a$, $f(x+h)=f(x)+a\\cdot h$ und $f(x+h)=f(x)\\cdot a^h$.',
                  '$x+a$: $f(x+h)=f(x)+h$. $a^x$: $f(x+h)=f(x)\\cdot a^h$. $a\\cdot x$: $f(x+h)=f(x)+a\\cdot h$. Die Konstante $a$: $f(x+h)=f(x)$.', link='2025-01-lern-8')])

def fa2(G):
    ausbau(st(G, 'FA 2.1'), hinten=[K('SRP 03.05.2023, Aufgabe 8', 'Eine Kerze ist zu Beginn 10 cm lang, nach 120 min Brenndauer noch 4 cm. Die lineare Funktion $L$ beschreibt die Länge in Abhängigkeit von der Brenndauer $t$ ($t$ in min, $L(t)$ in cm). Stellen Sie eine Funktionsgleichung von $L$ auf.',
        'Die Kerze verliert 6 cm in 120 min, also 0,05 cm pro Minute: $L(t)=10-0{,}05\\cdot t$.', link='2023-05-lern-8')])
    ausbau(st(G, 'FA 2.5'), hinten=[K(STIL, 'Ein Tank wird gefüllt. Nach 2 min sind 70 L drin, nach 5 min 145 L, nach 8 min 220 L. Kann der Füllvorgang durch eine lineare Funktion beschrieben werden? Begründen Sie.',
        'Ja. In je 3 Minuten kommen 75 L dazu, also 25 L pro Minute. Gleich viel pro Zeiteinheit heißt linear: $V(t)=20+25\\cdot t$.')])

def fa3(G):
    ausbau(st(G, 'FA 3.1'), hinten=[K(STIL, 'Der Graph von $f(x)=a\\cdot x^z$ mit $a>0$ liegt nur im I. und III. Quadranten und nähert sich beiden Achsen. Welche Hochzahlen $z$ kommen in Frage?',
        'Negative ungerade Hochzahlen, etwa $z=-1$ oder $z=-3$. Negativ: Die Achsen sind Asymptoten. Ungerade: ein Ast im I., einer im III. Quadranten.')])
    ausbau(st(G, 'FA 3.3'),
        widget=W('potab', 'Dieselbe Potenzfunktion, jetzt mit Blick auf $a$ und $b$.',
                 'Verändern Sie $a$ und $b$. Die gestrichelte Linie ist die waagrechte Asymptote $y=b$.',
                 '$\\frac{1}{x^2}$, gestreckt zu $\\frac{2}{x^2}$ und um 1 nach unten verschoben: Asymptote $y=-1$.'),
        merke=M('Wirkung von $a$ und $b$', [
            ['$a>1$', '', 'streckt in $y$-Richtung, der Graph wird steiler', ''],
            ['$0<a<1$', '', 'staucht in $y$-Richtung, der Graph wird flacher', ''],
            ['$a<0$', '', 'spiegelt an der $x$-Achse', ''],
            ['$b$', 'f(x)=a\\cdot x^z+b', 'verschiebt um $b$ nach oben oder unten. Bei negativer Hochzahl ist $y=b$ die waagrechte Asymptote.', '']]),
        hinten=[K('SRP 19.09.2023, Aufgabe 9', 'Gegeben ist $f(x)=a\\cdot x^2+b$ mit $a,b\\in\\mathbb{R}\\setminus\\{0\\}$. Geben Sie eine Bedingung für $a$ und $b$ an, damit $f$ zwei reelle Nullstellen hat.',
                  '$a\\cdot b<0$, also verschiedene Vorzeichen: $x^2=-\\frac{b}{a}$ hat zwei Lösungen, wenn $-\\frac{b}{a}>0$. Bildlich: Eine nach oben offene Parabel muss unterhalb der $x$-Achse beginnen.', link='2023-09-lern-9')])
    ausbau(st(G, 'FA 3.4'),
        widget=W('hyperbel', 'Für $f(x)=\\frac{a}{x}$ ist das Rechteck unter dem Punkt immer gleich groß.',
                 'Ziehen Sie den Punkt am Graphen entlang. Das Rechteck zeigt das Produkt $x\\cdot f(x)$.',
                 'Drei Rechtecke unter $f(x)=\\frac{12}{x}$, alle mit der Fläche 12.'),
        merke=M('Indirekte Proportionalität', [
            ['Gleichung', 'f(x)=\\frac{a}{x}=a\\cdot x^{-1}', 'Potenzfunktion mit Hochzahl $-1$', ''],
            ['Produkt fest', 'x\\cdot f(x)=a', 'Das ist der Test: Bleibt das Produkt gleich, ist es indirekt proportional.', ''],
            ['doppelt, halb', 'f(2x)=\\tfrac{1}{2}\\cdot f(x)', 'doppeltes Argument, halber Wert; dreifaches Argument, ein Drittel', ''],
            ['typisch', 'D(v)=\\frac{2\\,000}{v}', 'Dauer bei fester Menge, Anteil pro Person, Seite bei festem Flächeninhalt', '']]))

def fa4(G):
    ausbau(st(G, 'FA 4.1'), hinten=[K(STIL, 'Eine Polynomfunktion vom Grad 3 hat vor $x^3$ einen positiven Koeffizienten. Wohin zeigen die Enden ihres Graphen?',
        'Links nach unten, rechts nach oben: Für $x\\to-\\infty$ geht $f(x)\\to-\\infty$, für $x\\to\\infty$ geht $f(x)\\to\\infty$.')])
    ausbau(st(G, 'FA 4.2'), hinten=[K(STIL, 'Von einer quadratischen Funktion $f$ ist bekannt: $f(0)=5$, $f(2)=1$, $f(4)=5$. An welcher Stelle hat $f$ ihren Tiefpunkt?',
        'Wegen $f(0)=f(4)$ liegt der Scheitel bei Grad 2 genau in der Mitte: $x=2$.', fields=[['x', 2]])])

def fa5(G):
    ausbau(st(G, 'FA 5.4'), hinten=[K('SRP 21.05.2021, Aufgabe 11', 'Drei Zerfallsprozesse $N_1$, $N_2$, $N_3$ sind als Graphen gegeben (Abbildung in der Probematura). Ordnen Sie die Halbwertszeiten $\\tau_1$, $\\tau_2$, $\\tau_3$ der Größe nach.',
        '$\\tau_3<\\tau_1<\\tau_2$. $N_3$ halbiert sich am schnellsten, $N_2$ am langsamsten. Wie hoch eine Kurve beginnt, spielt keine Rolle.', link='2021-05-lern-11')])
    ausbau(st(G, 'FA 5.6'), hinten=[K('SRP 18.09.2024, Aufgabe 11', 'Die Intensität von Gammastrahlung hinter Bleiplatten beträgt bei 2 cm Dicke 38,94 %, bei 5 cm 9,46 % und bei 7 cm 3,69 %. Julian behauptet, die Intensität nehme mit der Plattendicke annähernd exponentiell ab. Weisen Sie rechnerisch nach, dass die Behauptung richtig ist.',
        'Pro cm wird von 2 bis 5 cm mit $\\sqrt[3]{9{,}46:38{,}94}\\approx 0{,}624$ multipliziert, von 5 bis 7 cm mit $\\sqrt{3{,}69:9{,}46}\\approx 0{,}625$. Der Faktor ist praktisch gleich, also annähernd exponentiell.', link='2024-09-lern-11')])

def fa6(G):
    ausbau(st(G, 'FA 6.1'), hinten=[K(STIL, 'Der Graph von $f(x)=a\\cdot\\sin(b\\cdot x)$ hat den größten Wert 3 und die erste positive Nullstelle bei $x=\\frac{\\pi}{2}$. Geben Sie $a$ und $b$ an.',
        'Höchster Wert: $a=3$. Die erste positive Nullstelle liegt bei einer halben Periode: $\\frac{p}{2}=\\frac{\\pi}{2}$, also $p=\\pi$ und $b=\\frac{2\\pi}{\\pi}=2$.', fields=[['a', 3], ['b', 2]])])
    ausbau(st(G, 'FA 6.2'),
        widget=W('viertel', '$f(x)=a\\cdot\\sin(b\\cdot x)$: Die markierten Punkte liegen bei Vierteln der Periode.',
                 'Verändern Sie $a$ und $b$. Die Werte bei den Vierteln der Periode bleiben $a$, 0, $-a$, 0.',
                 '$2\\sin(x)$ mit den Werten bei einem Viertel, der Hälfte, drei Vierteln und einer ganzen Periode.'),
        merke=M('Werte ohne $b$ berechnen', [
            ['der Trick', 'b\\cdot p=2\\pi', 'Für $x=\\frac{3p}{4}$ ist $b\\cdot x=\\frac{3}{4}\\cdot 2\\pi=\\frac{3\\pi}{2}$. Dazu muss man $b$ nicht kennen.', ''],
            ['Viertelwerte', 'a,\\ 0,\\ -a,\\ 0', 'bei $\\frac{p}{4}$, $\\frac{p}{2}$, $\\frac{3p}{4}$ und $p$', ''],
            ['Taschenrechner', '', 'im Bogenmaß (RAD) rechnen', ''],
            ['im Kontext', '', '$a$ ist die größte Auslenkung, $p$ die Dauer einer Schwingung', '']],
            'gilt für $f(x)=a\\cdot\\sin(b\\cdot x)$ mit $a>0$ und $b>0$'),
        falle=F('Taschenrechner im Gradmodus', '$\\sin(\\pi)$ ergibt im Gradmodus etwa $0{,}055$ statt 0. Bei Sinusfunktionen ist $x$ im Bogenmaß. Stellen Sie den Rechner auf RAD.'))
    ausbau(st(G, 'FA 6.3'),
        widget=W('sinvgl', 'Zwei Sinusfunktionen: $f(x)=a\\cdot\\sin(b\\cdot x)$ und fest $g(x)=2\\cdot\\sin(x)$.',
                 'Verändern Sie $a$ und $b$ und vergleichen Sie mit $g$. Darunter steht, welche Parameter größer sind.',
                 '$g(x)=2\\sin(x)$ gestrichelt, $f(x)=3\\sin(2x)$: höher und schneller, also $a>c$ und $b>d$.'),
        merke=M('Zwei Sinusgraphen vergleichen', [
            ['Höhe', '', 'Wer höher ausschlägt, hat das größere $a$.', ''],
            ['Nullstellen', '', 'Mehr Nullstellen auf derselben Strecke bedeuten ein größeres $b$. Gleiche Nullstellen bedeuten gleiches $b$.', ''],
            ['Periode', 'p=\\frac{2\\pi}{b}', 'größeres $b$, kürzere Periode', ''],
            ['getrennt', '', '$a$ ändert die Nullstellen nicht, $b$ ändert die Höhe nicht.', '']]),
        vorne=[K('SRP 08.05.2025, Aufgabe 12', 'Vier Graphenpaare von $f(x)=a\\cdot\\sin(b\\cdot x)$ und $g(x)=c\\cdot\\sin(d\\cdot x)$ sind gegeben (Abbildung in der Probematura). Ordnen Sie jedem Paar die passenden Bedingungen für $a$, $c$ und $b$, $d$ zu.',
                 'Die Höhe zeigt, wer das größere $a$ bzw. $c$ hat. Mehr Nullstellen im gleichen Bereich bedeuten den größeren Faktor vor $x$. Gleiche Nullstellen heißen $b=d$.', link='2025-05-lern-12')])
    ausbau(st(G, 'FA 6.4'),
        widget=W('riesenrad', 'Ein Riesenrad dreht sich gleichmäßig. $f(t)$ ist die Höhe der Gondel über der Nabe in Metern, $t$ in Minuten.',
                 'Verschieben Sie die Zeit und wählen Sie die Dauer einer Umdrehung. Die hohlen Punkte zeigen dieselbe Höhe eine Periode früher oder später.',
                 'Nach 3 min ist die Gondel ganz oben, nach 15 min wieder: Die Periode ist 12 min.'),
        merke=M('Periodizität', [
            ['Definition', 'f(x+p)=f(x)', 'Nach der Periode $p$ wiederholen sich alle Werte, für jedes $x$.', ''],
            ['Sinus', 'p=\\frac{2\\pi}{b}\\quad\\Leftrightarrow\\quad b=\\frac{2\\pi}{p}', 'Periode gegeben, $b$ gesucht: $2\\pi$ durch die Periode', ''],
            ['im Kontext', '', 'Dauer einer Umdrehung, eines Tages, einer Schwingung. Danach ist alles wie vorher.', '']]),
        falle=F('Gleiche Höhe ist noch keine Periode', 'Auf dem Weg nach oben und auf dem Weg nach unten kommt die Gondel durch dieselbe Höhe. Eine Periode ist erst vorbei, wenn Höhe und Richtung wieder gleich sind.'),
        hinten=[K('SRP 19.09.2023, Aufgabe 12', 'Die Funktion $f(x)=\\sin\\left(\\frac{\\pi}{c}\\cdot x\\right)$ mit $c>0$ hat die Periodenlänge $\\frac{3}{2}$. Ermitteln Sie $c$.',
                  'Mit $b=\\frac{\\pi}{c}$ ist die Periode $\\frac{2\\pi}{b}=2c$. Aus $2c=\\frac{3}{2}$ folgt $c=\\frac{3}{4}$.', link='2023-09-lern-12', fields=[['c', 0.75]])])
    ausbau(st(G, 'FA 6.5'),
        widget=W('versch', 'Der Sinus wird nach links verschoben, bis er auf dem Cosinus liegt.',
                 'Verschieben Sie den Sinus. Gestrichelt ist der Cosinus.',
                 'Um $\\frac{\\pi}{2}$ nach links verschoben liegt der Sinus genau auf dem Cosinus.'),
        merke=M('Cosinus und Sinus', [
            ['Verschiebung', '\\cos(x)=\\sin\\left(x+\\tfrac{\\pi}{2}\\right)', 'Der Cosinus ist der Sinus, um $\\frac{\\pi}{2}$ nach links verschoben.', ''],
            ['Startwert', '\\cos(0)=1,\\quad\\sin(0)=0', 'Der Cosinus beginnt im Maximum, der Sinus bei null.', ''],
            ['Richtung', 'f(x+c)', 'Plus in der Klammer verschiebt nach links, minus nach rechts.', ''],
            ['halbe Periode', '\\sin(x+\\pi)=-\\sin(x)', 'um $\\pi$ verschoben: an der $x$-Achse gespiegelt', '']]),
        hinten=[K(STIL, 'Für welches $c$ mit $0\\le c<2\\pi$ gilt $\\sin(x+c)=\\cos(x)$ für alle $x$? Geben Sie $c$ auf zwei Dezimalstellen an.',
                  '$c=\\frac{\\pi}{2}\\approx 1{,}57$: Der Sinus muss um $\\frac{\\pi}{2}$ nach links. Probe: $\\sin\\left(0+\\frac{\\pi}{2}\\right)=1=\\cos(0)$.', fields=[['c', 1.5708, 0.006]])])

def ag1(G):
    ausbau(st(G, 'AG 1.1'), hinten=[K('SRP 11.05.2026, Aufgabe 1', 'Ordnen Sie den Zahlen $\\sqrt{1{,}44}$, $\\pi\\cdot\\sqrt{1{,}44}$, $-\\sqrt{1{,}44}$ und $\\frac{1}{\\sqrt{1{,}44}}$ jeweils die passende Eigenschaft zu: irrational; positiv und rational mit endlicher Dezimaldarstellung; negativ und rational mit endlicher Dezimaldarstellung; positiv und rational ohne endliche Dezimaldarstellung.',
        '$\\sqrt{1{,}44}=1{,}2$: positiv, endliche Dezimaldarstellung. $\\pi\\cdot 1{,}2$ ist irrational. $-1{,}2$ ist negativ mit endlicher Dezimaldarstellung. $1:1{,}2=0{,}8\\overline{3}$ ist periodisch, also ohne endliche Dezimaldarstellung.', link='2026-05-lern-1')])

def ws2(G):
    ausbau(st(G, 'WS 2.1'), hinten=[K('SRP 10.01.2024, Aufgabe 21', 'Eine Münze wird dreimal geworfen ($K$ Kopf, $Z$ Zahl), ein Ausgang ist etwa $ZKK$. $E$ ist das Ereignis „der 2. Wurf ergibt $Z$“. Geben Sie $E$ als Teilmenge des Grundraums an.',
        '$E=\\{KZK,\\ KZZ,\\ ZZK,\\ ZZZ\\}$. Der Grundraum hat 8 Ausgänge, bei $E$ ist der mittlere Buchstabe $Z$.', link='2024-01-lern-21')])

for g, fn in (('fa1', fa1), ('fa2', fa2), ('fa3', fa3), ('fa4', fa4), ('fa5', fa5), ('fa6', fa6), ('ag1', ag1), ('ws2', ws2)):
    G = gkedit.load(g); fn(G); gkedit.save(g, G); print(g, 'ok')
