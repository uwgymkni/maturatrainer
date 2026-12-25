#!/usr/bin/env python3
"""Lücken aus der Lernweg-Prüfung vom 21.12.2026 schließen: fehlende Herleitungen und Merke-Blöcke."""
import sys
sys.path.insert(0, '/home/claude/mt/tools')
import gkedit

def st(G, gk):
    s = [x for x in G['stations'] if x['gk'] == gk]
    assert len(s) == 1, gk
    return s[0]

def merke_of(s, title_start=None):
    m = [b for b in s['blocks'] if b.get('t') == 'merke' and not b.get('heft') and (title_start is None or b.get('title', '').startswith(title_start))]
    assert len(m) == 1, (s['gk'], title_start, len(m))
    return m[0]

def insert_merke(s, block, after_widget=None):
    assert not any(b.get('t') == 'merke' and b.get('title') == block['title'] for b in s['blocks']), ('schon da', s['gk'])
    block = dict({'t': 'merke'}, **block)
    if after_widget:
        i = [k for k, b in enumerate(s['blocks']) if b.get('t') == 'widget' and b.get('id') == after_widget]
        assert len(i) == 1, (s['gk'], after_widget)
        s['blocks'].insert(i[0] + 1, block)
    else:
        i = next((k for k, b in enumerate(s['blocks']) if b.get('t') not in ('text', 'widget')), len(s['blocks']))
        s['blocks'].insert(i, block)

def row_index(m, name):
    i = [k for k, r in enumerate(m['rows']) if r[0] == name]
    assert len(i) == 1, (m['title'], name)
    return i[0]

edits = {}

# ---------- AN 1.2: zweite Schreibweise des Differenzialquotienten und der Übergang
def an1(G):
    m = merke_of(st(G, 'AN 1.2'), 'Zwei Änderungsraten')
    if not any(r[0] == 'mit $x\\to x_0$' for r in m['rows']):
        m['rows'].append(['mit $x\\to x_0$', "f'(x_0)=\\lim\\limits_{x\\to x_0}\\dfrac{f(x)-f(x_0)}{x-x_0}",
                          'dieselbe Grenze, anders geschrieben: Setzt man $x=x_0+h$, ist der Nenner $x-x_0=h$, und $x\\to x_0$ heißt $h\\to 0$', 'beide Schreibweisen kommen in der Matura vor'])
edits['an1'] = an1

# ---------- AN 3.1: Stammfunktion finden, bevor die Kontrollaufgabe sie verlangt
def an3(G):
    m = merke_of(st(G, 'AN 3.1'), 'Ableitungsfunktion und Stammfunktion')
    if not any(r[0] == 'Stammfunktion finden' for r in m['rows']):
        i = row_index(m, 'alle Stammfunktionen')
        m['rows'].insert(i + 1, ['Stammfunktion finden', 'x^n\\ \\longrightarrow\\ \\frac{x^{n+1}}{n+1}',
                                 'Hochzahl plus 1, dann durch die neue Hochzahl teilen. Faktoren bleiben stehen, Summen gliedweise. Probe: Ableiten muss wieder $f$ geben.', 'mehr dazu in AN 4.2'])
edits['an3'] = an3

# ---------- WS 2.3: der senkrechte Strich in P(B | A)
def ws2(G):
    m = merke_of(st(G, 'WS 2.3'), 'Regeln')
    i = row_index(m, 'Multiplikationsregel')
    m['rows'][i][2] = 'entlang eines Pfads. $P(B\\mid A)$ steht auf dem zweiten Ast: die Wahrscheinlichkeit für $B$, wenn $A$ schon eingetreten ist'
    s = st(G, 'WS 2.4')
    insert_merke(s, {'title': 'Binomialkoeffizient', 'rows': [
        ['Bedeutung', '\\binom{n}{k}', 'Anzahl der Möglichkeiten, $k$ von $n$ Plätzen auszuwählen, wenn die Reihenfolge egal ist', 'gelesen: $n$ über $k$'],
        ['Beispiel', '\\binom{5}{2}=10', '5 Würfe, genau 2 Treffer: Die Treffer können auf 10 verschiedene Arten verteilt sein.', ''],
        ['Symmetrie', '\\binom{n}{k}=\\binom{n}{n-k}', '$k$ auswählen ist dasselbe wie $n-k$ weglassen', ''],
        ['Technologie', '', 'GeoGebra: `BinomialKoeffizient(n, k)` oder `nCr(n, k)`', '']],
        'foot': 'In der Binomialverteilung (WS 3.2) zählt $\\binom{n}{k}$ die Pfade mit genau $k$ Treffern.'}, after_widget='binko')
edits['ws2'] = ws2

# ---------- AG 2: Merke für 2.1, 2.4 (mit Begründung), 2.5 (mit Lösungsweg)
def ag2(G):
    insert_merke(st(G, 'AG 2.1'), {'title': 'Prozent als Faktor', 'rows': [
        ['plus $p$ %', '\\cdot\\left(1+\\tfrac{p}{100}\\right)', 'plus 20 % ist mal 1,2', ''],
        ['minus $p$ %', '\\cdot\\left(1-\\tfrac{p}{100}\\right)', 'minus 25 % ist mal 0,75', ''],
        ['hintereinander', '0{,}75\\cdot 1{,}2=0{,}9', 'Faktoren werden multipliziert: insgesamt minus 10 %, nicht minus 5 %', ''],
        ['zurückrechnen', 'P=0{,}9\\cdot N\\ \\Rightarrow\\ N=\\frac{P}{0{,}9}', 'Aus „mal“ wird „durch“.', '']],
        'foot': 'Probe mit einer einfachen Zahl wie $N=100$: Kommt das Erwartete heraus, stimmt die Formel.'}, after_widget='formel')
    insert_merke(st(G, 'AG 2.4'), {'title': 'Lineare Ungleichungen lösen', 'rows': [
        ['wie bei Gleichungen', 'x+3<5\\ \\Rightarrow\\ x<2', 'Auf beiden Seiten dasselbe addieren oder abziehen, mit einer positiven Zahl multiplizieren oder dividieren.', ''],
        ['Zeichen dreht sich', '-3x\\le 6\\ \\Rightarrow\\ x\\ge -2', 'beim Multiplizieren oder Dividieren mit einer negativen Zahl', ''],
        ['warum?', '2<3,\\ \\text{aber}\\ -2>-3', 'Mal $(-1)$ spiegelt die Zahlengerade an 0. Was rechts lag, liegt jetzt links, die Reihenfolge kehrt sich um.', ''],
        ['Lösungsmenge', 'x\\ge -2\\ \\Leftrightarrow\\ L=[-2;\\,\\infty)', 'eckige Klammer: Die Grenze gehört dazu ($\\le$, $\\ge$). Runde Klammer: Sie gehört nicht dazu ($<$, $>$).', '']],
        'foot': 'Probe mit einer Zahl aus der Lösungsmenge, etwa $x=0$: $-3\\cdot 0\\le 6$ stimmt.'}, after_widget='ungl')
    insert_merke(st(G, 'AG 2.5'), {'title': 'Zwei Gleichungen, zwei Variablen', 'rows': [
        ['Lösung', '', 'ein Zahlenpaar $(x\\,|\\,y)$, das beide Gleichungen erfüllt, im Bild der Schnittpunkt der Geraden', ''],
        ['genau eine', '', 'Die Geraden schneiden sich. Die linken Seiten sind keine Vielfachen voneinander.', ''],
        ['keine', '', 'Die Geraden sind parallel: linke Seiten Vielfache, die rechten Seiten passen nicht dazu.', ''],
        ['unendlich viele', '', 'Die Geraden fallen zusammen: Eine Gleichung ist ein Vielfaches der anderen, rechte Seite inklusive.', ''],
        ['lösen', '', 'Eine Gleichung nach einer Variablen umformen und in die andere einsetzen. Mit Technologie: `Löse({I, II}, {x, y})`', '']]},
        after_widget='lgs')
edits['ag2'] = ag2

# ---------- AG 3: Vektor zwischen zwei Punkten, parallel und Länge
def ag3(G):
    insert_merke(st(G, 'AG 3.2'), {'title': 'Vektor zwischen zwei Punkten', 'rows': [
        ['von $A$ nach $B$', '\\overrightarrow{AB}=B-A', 'Spitze minus Schaft: so weit nach rechts, so weit nach oben', ''],
        ['Gegenvektor', '\\overrightarrow{BA}=-\\overrightarrow{AB}', 'gleich lang, entgegengesetzte Richtung, alle Vorzeichen umgedreht', ''],
        ['Punkt plus Vektor', 'Q=P+\\vec v', 'Wer bei $P$ startet und $\\vec v$ geht, landet bei $Q$.', '']]}, after_widget='pfeil')
    m = merke_of(st(G, 'AG 3.3'), 'Rechenregeln')
    if not any(r[0] == 'parallel' for r in m['rows']):
        m['rows'].insert(row_index(m, 'Vielfaches') + 1, ['parallel', '\\vec b=k\\cdot\\vec a', 'derselbe Faktor $k$ für alle Komponenten', ''])
    m['rows'][row_index(m, 'Skalarprodukt')][2] = 'positiv: spitzer Winkel, 0: rechter Winkel (normal), negativ: stumpfer'
    m['rows'][row_index(m, 'Länge')][2] = 'Pythagoras: Die Komponenten sind die Katheten, der Pfeil ist die Hypotenuse. Im Raum kommt $a_3^2$ dazu.'
edits['ag3'] = ag3

# ---------- AG 4.1: zuerst die Definitionen, dann die umgeformten Formeln
def ag4(G):
    m = merke_of(st(G, 'AG 4.1'), 'Welche Funktion?')
    if not any(r[0] == 'Sinus' for r in m['rows']):
        m['rows'][:0] = [['Sinus', '\\sin\\alpha=\\frac{G}{H}', 'Gegenkathete durch Hypotenuse', ''],
                         ['Cosinus', '\\cos\\alpha=\\frac{A}{H}', 'Ankathete durch Hypotenuse', ''],
                         ['Tangens', '\\tan\\alpha=\\frac{G}{A}', 'Gegenkathete durch Ankathete', '']]
        m['title'] = 'Seitenverhältnisse im rechtwinkeligen Dreieck'
        m['foot'] = 'Ein Seitenverhältnis hängt nur vom Winkel ab, nicht von der Größe des Dreiecks. Darum genügen ein Winkel und eine Seite, um die anderen Seiten zu berechnen.'
edits['ag4'] = ag4

# ---------- AG 1.1: die Zahlenmengen selbst
def ag1(G):
    insert_merke(st(G, 'AG 1.1'), {'title': 'Zahlenmengen', 'rows': [
        ['natürliche Zahlen', '\\mathbb{N}=\\{0;\\,1;\\,2;\\,3;\\,\\ldots\\}', '', ''],
        ['ganze Zahlen', '\\mathbb{Z}=\\{\\ldots;\\,-2;\\,-1;\\,0;\\,1;\\,2;\\,\\ldots\\}', '', ''],
        ['rationale Zahlen', '\\mathbb{Q}', 'als Bruch $\\frac{p}{q}$ schreibbar: endliche oder periodische Dezimalzahlen', ''],
        ['reelle Zahlen', '\\mathbb{R}', 'dazu die irrationalen: unendlich viele Nachkommastellen ohne Periode, etwa $\\sqrt{7}$ oder $\\pi$', ''],
        ['komplexe Zahlen', '\\mathbb{C}', 'dazu Zahlen mit $i$, wobei $i^2=-1$', '']],
        'foot': '$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}$: Jede Zahl liegt auch in allen größeren Mengen. Gefragt ist meist die kleinste.'}, after_widget='mengen')
edits['ag1'] = ag1

# ---------- FA 1: Definition der Funktion und die Eigenschaften am Graphen
def fa1(G):
    insert_merke(st(G, 'FA 1.1'), {'title': 'Funktion', 'rows': [
        ['Definition', '', 'Eine Funktion ordnet jedem Argument $x$ aus der Definitionsmenge genau einen Funktionswert $f(x)$ zu.', ''],
        ['am Graphen', '', 'Jede senkrechte Gerade trifft den Graphen höchstens einmal.', ''],
        ['umgekehrt', '', 'Ist der Graph streng monoton, ist auch $x$ eine Funktion von $y$.', '']]}, after_widget='eindeutig')
    insert_merke(st(G, 'FA 1.5'), {'title': 'Eigenschaften am Graphen', 'rows': [
        ['streng monoton steigend', 'x_1<x_2\\ \\Rightarrow\\ f(x_1)<f(x_2)', 'größeres Argument, größerer Wert; fallend umgekehrt', ''],
        ['lokales Maximum', '', 'Hier wechselt der Graph von steigend zu fallend. In der Nähe ist kein Wert größer.', ''],
        ['Wendestelle', '', 'Hier wechselt die Krümmung. Die Steigung ist dort am größten oder am kleinsten.', ''],
        ['Nullstelle', 'f(x)=0', 'Der Graph schneidet oder berührt die $x$-Achse.', ''],
        ['Asymptote', '', 'eine Gerade, der sich der Graph immer weiter nähert', '']]}, after_widget='eigensch')
edits['fa1'] = fa1

# ---------- FA 3: Formen nach der Hochzahl und die Bedingung f(2x)
def fa3(G):
    insert_merke(st(G, 'FA 3.1'), {'title': 'Potenzfunktionen $f(x)=a\\cdot x^z+b$', 'rows': [
        ['Hochzahl positiv, gerade', 'x^2,\\ x^4', 'beide Äste oben (bei $a>0$), symmetrisch zur $y$-Achse', ''],
        ['Hochzahl positiv, ungerade', 'x^3,\\ x^5', 'von links unten nach rechts oben (bei $a>0$)', ''],
        ['Hochzahl negativ', 'x^{-1}=\\frac{1}{x},\\quad x^{-2}=\\frac{1}{x^2}', 'bei $x=0$ nicht definiert, die Achsen sind Asymptoten', ''],
        ['Wurzel', 'x^{\\frac{1}{2}}=\\sqrt{x}', 'nur für $x\\ge 0$, steigt immer langsamer', ''],
        ['$a$ und $b$', '', '$a$ streckt in $y$-Richtung, ein negatives $a$ spiegelt an der $x$-Achse. $b$ verschiebt nach oben oder unten.', '']]}, after_widget='potenz')
    insert_merke(st(G, 'FA 3.2'), {'title': 'Parameter aus Bedingungen', 'rows': [
        ['an der Stelle 1', 'f(1)=a\\cdot 1^z+b=a+b', '$1^z=1$ für jede Hochzahl', ''],
        ['doppeltes Argument', 'f(2x)=a\\cdot(2x)^z=2^z\\cdot a\\cdot x^z=2^z\\cdot f(x)', 'bei $b=0$. Der Faktor verrät die Hochzahl: $\\frac{1}{4}=2^{-2}$, also $z=-2$.', '']]})
edits['fa3'] = fa3

# ---------- FA 4.4: warum höchstens n−1 Extremstellen
def fa4(G):
    m = merke_of(st(G, 'FA 4.4'), 'Anzahl der Stellen')
    m['foot'] = ("Warum? Eine Polynomfunktion vom Grad $n$ hat höchstens $n$ Nullstellen. Die Ableitung $f'$ hat den Grad $n-1$, und jede Extremstelle von $f$ ist eine Nullstelle von $f'$. "
                 "Ebenso ist jede Wendestelle eine Nullstelle von $f''$ (Grad $n-2$). Das ist NEW aus AN 3.2.")
edits['fa4'] = fa4

# ---------- FA 5: Logarithmus-Schritt sichtbar machen
def fa5(G):
    m = merke_of(st(G, 'FA 5.2'), 'Aus zwei Werten')
    m['rows'][row_index(m, 'Faktor')][2] = '$n$ Schritte auseinander: $\\frac{f(x+n)}{f(x)}=a^n$, also die $n$-te Wurzel'
    m['rows'][row_index(m, 'Zeitpunkt')][2] = 'aus $c\\cdot a^x=w$: durch $c$ teilen, dann logarithmieren: $x\\cdot\\ln a=\\ln\\frac{w}{c}$. Mit Technologie: `Löse(c*a^x=w)`'
    m['rows'][row_index(m, 'Zeitpunkt')][3] = ''
    m = merke_of(st(G, 'FA 5.5'), 'Formeln')
    m['rows'][row_index(m, 'Halbwertszeit')][2] = 'aus $a^{T}=\\frac{1}{2}$ durch Logarithmieren, für $0<a<1$'
    m['rows'][row_index(m, 'Verdoppelungszeit')][2] = 'aus $a^{T}=2$, für $a>1$'
edits['fa5'] = fa5

# ---------- FA 6: Bogenmaß, Amplitude, Periodenlänge, Ableitungen
def fa6(G):
    insert_merke(st(G, 'FA 6.1'), {'title': 'Sinusfunktion $f(x)=a\\cdot\\sin(b\\cdot x)$', 'rows': [
        ['Bogenmaß', '360^\\circ=2\\pi,\\quad 180^\\circ=\\pi,\\quad 90^\\circ=\\tfrac{\\pi}{2}', 'Der Winkel wird als Länge des Bogens am Einheitskreis gemessen. Ein ganzer Umlauf ist $2\\pi$ lang.', ''],
        ['Amplitude $a$', '-a\\le f(x)\\le a', 'größter Ausschlag nach oben und nach unten', ''],
        ['Periodenlänge', 'p=\\frac{2\\pi}{b}', '$\\sin$ wiederholt sich nach $2\\pi$. Bei $\\sin(b\\cdot x)$ ist das erreicht, wenn $b\\cdot x=2\\pi$, also bei $x=\\frac{2\\pi}{b}$.', ''],
        ['Viertel der Periode', 'f\\!\\left(\\tfrac{p}{4}\\right)=a,\\quad f\\!\\left(\\tfrac{p}{2}\\right)=0,\\quad f\\!\\left(\\tfrac{3p}{4}\\right)=-a', 'bei $a>0$ und $b>0$', '']],
        'foot': 'Taschenrechner und GeoGebra im Bogenmaß rechnen lassen.'}, after_widget='sinus')
    insert_merke(st(G, 'FA 6.6'), {'title': 'Ableitungen', 'rows': [
        ['Sinus', "(\\sin x)'=\\cos x", 'Wo $\\sin$ am steilsten steigt ($x=0$), ist $\\cos$ am größten.', ''],
        ['Cosinus', "(\\cos x)'=-\\sin x", '', ''],
        ['mit Faktoren', "\\big(a\\cdot\\sin(b\\cdot x)\\big)'=a\\cdot b\\cdot\\cos(b\\cdot x)", '$a$ bleibt stehen, $b$ kommt als innerer Faktor dazu (AN 2).', '']]})
edits['fa6'] = fa6

# ---------- WS 1.3: Varianz
def ws1(G):
    m = merke_of(st(G, 'WS 1.3'), 'Kennzahlen einer Liste')
    if not any(r[0] == 'Varianz' for r in m['rows']):
        m['rows'].append(['Varianz', 's^2', 'Quadrat der Standardabweichung, mittlere quadratische Abweichung vom Mittel', ''])
edits['ws1'] = ws1

for g, f in edits.items():
    G = gkedit.load(g); f(G); gkedit.save(g, G); print('ok', g)
