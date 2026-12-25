#!/usr/bin/env python3
"""25.12.2026: Sechs Kernstationen bekommen eine echte Aufgabe im geschlossenen Format der Matura (2 aus 5, Lückentext).
Die Texte stehen so auch in der Probematura (site/pm-JJJJ-MM.js). 'voll': Wortlaut und Format des Originals.
Die Aufgaben werden hinten angehängt, damit gespeicherte Ergebnisse (GK:n) ihre Nummer behalten. Mehrfach ausführbar."""
import sys
sys.path.insert(0, '/home/claude/mt/tools')
import gkedit

NEU = {
 ('ag1', 'AG 1.1'): {
  't': 'check', 'src': 'SRP 08.05.2025, Aufgabe 1', 'link': 'probematura.html#2025-05-lern-1', 'voll': True,
  'q': r'Für die von null verschiedenen ganzen Zahlen $a$ und $b$ gilt: $a=-4\cdot b$. Kreuzen Sie die beiden Terme an, die in jedem Fall eine natürliche Zahl ergeben.',
  'mc': {'o': [r'$a-b$', r'$-\dfrac{a}{b}$', r'$a+b$', r'$(-a-b)^2$', r'$a\cdot b$'], 'r': [1, 3]},
  'a': r'$-\frac{a}{b}=\frac{4b}{b}=4$ und $(-a-b)^2=(3b)^2=9b^2$ sind immer natürliche Zahlen. $a-b=-5b$, $a+b=-3b$ und $a\cdot b=-4b^2$ sind für $b=1$ negativ.'},
 ('ws1', 'WS 1.3'): {
  't': 'check', 'src': 'SRP 18.09.2024, Aufgabe 20', 'link': 'probematura.html#2024-09-lern-20', 'voll': True,
  'q': r'Die Datenliste $x_1, x_2, \dots, x_{10}$ besteht aus 10 verschiedenen Zahlen und ist aufsteigend geordnet. Kreuzen Sie die beiden zutreffenden Aussagen an.',
  'mc': {'o': [r'Die Zahl $x_7$ ist das 3. Quartil $q_3$ der Datenliste.',
               r'Die Zahl $x_3$ ist das 1. Quartil $q_1$ der Datenliste.',
               r'Die Summe der Zahlen $x_1, \dots, x_{10}$ ist 10-mal so groß wie das arithmetische Mittel der Datenliste.',
               r'Das arithmetische Mittel der Datenliste ist in jedem Fall kleiner als $x_9$.',
               r'Die Zahl $x_5$ ist der Median der Datenliste.'], 'r': [1, 2]},
  'a': r'Untere Hälfte $x_1$ bis $x_5$, ihr mittlerer Wert ist $x_3$: Das ist $q_1$. Obere Hälfte $x_6$ bis $x_{10}$, also $q_3=x_8$ und nicht $x_7$. Der Median ist $\frac{x_5+x_6}{2}$. Ist $x_{10}$ sehr groß, liegt das Mittel über $x_9$. Summe $=10\cdot$ Mittel gilt immer.'},
 ('ag4', 'AG 4.1'): {
  't': 'check', 'src': 'SRP 21.05.2021, Aufgabe 6', 'link': 'probematura.html#2021-05-lern-6', 'voll': True,
  'q': r'Eine Rampe mit einer (schrägen) Länge von $d$ Metern überwindet einen Höhenunterschied von $h$ Metern ($d>0$, $h>0$). Der Steigungswinkel der Rampe wird mit $\alpha$ bezeichnet. Kreuzen Sie die beiden Gleichungen an, die den gegebenen Sachverhalt richtig beschreiben.',
  'mc': {'o': [r'$d=\dfrac{h}{\sin(\alpha)}$', r'$d=h\cdot\cos(\alpha)$', r'$d=\dfrac{h}{\cos(90^\circ-\alpha)}$', r'$d=h\cdot\sin(90^\circ-\alpha)$', r'$d=h\cdot\tan(\alpha)$'], 'r': [0, 2]},
  'a': r'$d$ ist die Hypotenuse, $h$ liegt $\alpha$ gegenüber: $\sin(\alpha)=\frac{h}{d}$, also $d=\frac{h}{\sin(\alpha)}$. Weil $\cos(90^\circ-\alpha)=\sin(\alpha)$ gilt, ist die dritte Gleichung dieselbe.'},
 ('ag3', 'AG 3.4'): {
  't': 'check', 'src': 'SRP 10.01.2025, Aufgabe 5', 'link': 'probematura.html#2025-01-lern-5',
  'q': r'Gegeben sind die Geraden $g\colon X=(2\,|\,5\,|\,1)+t\cdot(6\,|\,0\,|\,-4)$ mit $t\in\mathbb{R}$ und $h\colon X=B+u\cdot\vec h$ mit $u\in\mathbb{R}$. Ergänzen Sie den Satz so, dass eine richtige Aussage entsteht.',
  'lu': ['Für ', [['B = (8 | 6 | −3)', 'B = (3 | 0 | −2)', 'B = (−10 | 5 | 9)'], 2], ' und den Richtungsvektor ',
         [['(−9 | 0 | 6)', '(3 | 1 | −2)', '(4 | 0 | 6)'], 0], ' sind $g$ und $h$ ident.'],
  'a': r'$B$ muss auf $g$ liegen: Mit $t=-2$ ist $(2\,|\,5\,|\,1)-2\cdot(6\,|\,0\,|\,-4)=(-10\,|\,5\,|\,9)$. Die anderen Punkte haben nicht $y=5$. $(-9\,|\,0\,|\,6)=-1{,}5\cdot(6\,|\,0\,|\,-4)$ ist parallel zu $g$, die anderen Vektoren sind keine Vielfachen.'},
 ('an2', 'AN 2.1'): {
  't': 'check', 'src': 'SRP 11.01.2023, Aufgabe 15', 'link': 'probematura.html#2023-01-lern-15', 'voll': True,
  'q': r'Gegeben sind die zwei differenzierbaren Funktionen $g\colon\mathbb{R}\to\mathbb{R}$ und $h\colon\mathbb{R}\to\mathbb{R}$ sowie $k\in\mathbb{R}$. Kreuzen Sie die beiden Aussagen an, die auf jeden Fall zutreffen.',
  'mc': {'o': [r"Für $f(x)=g(x)-h(x)$ gilt: $f'(x)=g'(x)-h'(x)$",
               r"Für $f(x)=h(k\cdot x)$ gilt: $f'(x)=h'(k\cdot x)$",
               r"Für $f(x)=k\cdot g(x)$ gilt: $f'(x)=k\cdot g'(x)$",
               r"Für $f(x)=g(x)+k$ gilt: $f'(x)=g'(x)+k\cdot x$",
               r"Für $f(x)=g(x)+h(x)$ gilt: $f'(x)=g'(x)\cdot h'(x)$"], 'r': [0, 2]},
  'a': r"Differenzregel und Faktorregel stimmen. Bei $h(k\cdot x)$ fehlt die innere Ableitung: richtig ist $f'(x)=k\cdot h'(k\cdot x)$. Die Konstante $k$ als Summand fällt beim Ableiten weg. Die Ableitung einer Summe ist die Summe der Ableitungen, nicht ihr Produkt."},
 ('fa5', 'FA 5.5'): {
  't': 'check', 'src': 'SRP 03.05.2022, Aufgabe 11', 'link': 'probematura.html#2022-05-lern-11', 'voll': True,
  'q': r'Die Halbwertszeit einer bestimmten radioaktiven Substanz beträgt $T$ Jahre. Die nach $t$ Jahren vorhandene Menge der radioaktiven Substanz wird mit $m(t)$ bezeichnet. Es gilt: $m(0)>0$. Kreuzen Sie die beiden zutreffenden Gleichungen an.',
  'mc': {'o': [r'$m(T)=\dfrac{1}{2}\cdot m(0)$', r'$m(2\cdot T)=0$', r'$m(3\cdot T)=\dfrac{7}{8}\cdot m(0)$', r'$m(4\cdot T)=\dfrac{1}{4}\cdot m(T)$', r'$m(5\cdot T)=\dfrac{1}{2}\cdot m(4\cdot T)$'], 'r': [0, 4]},
  'a': r'Jede Halbwertszeit halbiert die Menge, auch die von $4T$ bis $5T$. Nach $2T$ ist ein Viertel übrig, nicht 0. Nach $3T$ ist ein Achtel übrig, nicht sieben Achtel. Von $T$ bis $4T$ sind es drei Halbierungen: ein Achtel von $m(T)$.'},
}

for (g, gk), b in NEU.items():
    G = gkedit.load(g)
    st = [s for s in G['stations'] if s['gk'] == gk][0]
    alt = [i for i, x in enumerate(st['blocks']) if x.get('t') == 'check' and x.get('src') == b['src']]
    if alt:
        st['blocks'][alt[0]] = b
    else:
        st['blocks'].append(b)
    gkedit.save(g, G)
    print(gk, 'Aufgaben:', [x['src'] for x in st['blocks'] if x['t'] == 'check'])
