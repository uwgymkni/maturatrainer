#!/usr/bin/env python3
"""Aufträge für die 23 Abbildungen ohne Auftrag (21.12.2026): Zustand melden (GKUTIL.st) und AUF ergänzen."""
import re, pathlib
G = pathlib.Path('/home/claude/mt/gk')

def draw_end(src, start):
    """Index der schließenden Klammer von const draw=()=>{ ... } ab start; Strings werden übersprungen."""
    i = src.index('const draw=()=>{', start) + len('const draw=()=>{')
    depth, q = 1, None
    while i < len(src):
        c = src[i]
        if q:
            if c == '\\': i += 2; continue
            if c == q: q = None
        elif c in '\'"`': q = c
        elif c == '{': depth += 1
        elif c == '}':
            depth -= 1
            if depth == 0: return i
        i += 1
    raise ValueError('kein Ende')

STATE = {
 'fa5': {'prozent': '{p}', 'expo': '{c,a}', 'vergleich': '{n}', 'hwz': '{a,T:Math.log(0.5)/Math.log(a)}'},
 'fa2': {'darst': '{k,d}', 'kd': '{k,d}', 'schritt': '{h,k}', 'prop': '{mode,x}'},
 'fa4': {'grad': '{n,sg,f:fz}', 'argument': '{w,m:w>-19/6+1e-9?2:Math.abs(w+19/6)<1e-9?1:0}', 'neu': '{n}'},
 'ag4': {'dreieck': '{ask,al:al*180/Math.PI}', 'kreis': '{a,pt}'},
 'ag1': {'mengen': '{placed:placed.map(z=>Z.indexOf(z)),all:placed.length===Z.length}', 'defm': '{k,tx}'},
 'fa1': {'eindeutig': '{g,xv,hits:hits.length}', 'eigensch': '{e}', 'schnitt': '{g0}'},
 'fa3': {'potenz': '{z,a,b}'},
 'fa6': {'sinus': '{a,b,m}'},
 'an2': {'werkstatt': '{K,n,done:n>=WS[K].st.length}', 'stauch': '{k}', 'zahlen': '{K,a,b}'},
}
EXTRA = {
 'fa4': [("function grad(fig,ctl){let n=3,sg=1,seed=3;", "function grad(fig,ctl){let n=3,sg=1,seed=3,fz=0;"),
         ("ctl.querySelector('[data-f]').onclick=()=>{make();draw()}", "ctl.querySelector('[data-f]').onclick=()=>{fz++;make();draw()}"),
         # genau ein Argumentwert war mit Schritten von 0,5 nicht erreichbar: nahe am Scheitel einrasten
         ("ctl.querySelector('[data-w]').oninput=e=>{w=+e.target.value;", "ctl.querySelector('[data-w]').oninput=e=>{w=+e.target.value;if(Math.abs(w+19/6)<0.26)w=-19/6;")],
}
AUF = {
'fa5': r"""const AUF={
 prozent:[
  {q:'Stellen Sie **plus 25 %** pro Schritt ein. Welcher Faktor gehört dazu?',ok:s=>s.p===25,yes:'Plus 25 % ist mal 1,25. Jeder Wert ist das 1,25-Fache des vorigen.'},
  {q:'Jetzt **minus 20 %** pro Schritt.',ok:s=>s.p===-20,no:s=>s.p===20?'Das ist eine Zunahme. Bei einer Abnahme ist p negativ.':'',yes:'Minus 20 % ist mal 0,8: Von jedem Wert bleiben 80 %.'},
  {q:'Bei welchem Prozentsatz **verdoppelt** sich der Wert bei jedem Schritt?',ok:s=>s.p===100,tip:'Verdoppeln heißt mal 2. Wie viel Prozent kommen dazu?',yes:'Plus 100 % ist mal 2.'}],
 expo:[
  {q:'Machen Sie aus dem Wachstum eine **Abnahme**.',ok:s=>s.a<1-1e-9,yes:'Abnahme bei $0<a<1$. Dann ist auch $\\lambda=\\ln a$ negativ.'},
  {q:'Stellen Sie **c = 4** ein. Wo sieht man $c$ im Graphen?',ok:s=>s.c===4,yes:'$c$ ist der Wert bei $x=0$: Dort schneidet der Graph die $y$-Achse.'},
  {q:'Bei welchem $a$ bleibt der Wert **immer gleich**?',ok:s=>Math.abs(s.a-1)<0.001,tip:'Mal welche Zahl ändert nichts?',yes:'$a=1$: mal 1 pro Schritt, $\\lambda=\\ln 1=0$. Der Graph ist waagrecht.'}],
 vergleich:[
  {q:'Gehen Sie weiter, bis die **rechte Säule höher** ist als die linke.',ok:s=>s.n>=2,yes:'Ab Schritt 2 liegt „mal 1,2“ vorn, und der Vorsprung wächst mit jedem Schritt.'},
  {q:'In welchem Schritt bringt „mal 1,2“ zum ersten Mal **mehr als 40** dazu?',ok:s=>s.n===5,no:s=>s.n>5?'Schon darüber hinaus. Gehen Sie zurück.':'',tip:'Der Zuwachs des aktuellen Schritts steht unter der Abbildung.',yes:'Im Schritt 5 kommen gut 41 dazu, doppelt so viel wie links. Der Zuwachs wächst selbst mit.'}],
 hwz:[
  {q:'Stellen Sie **a = 0,5** ein. Wie lang ist die Halbwertszeit?',ok:s=>Math.abs(s.a-0.5)<0.001,yes:'Mal 0,5 pro Stunde: Nach genau 1 h ist nur noch die Hälfte da.'},
  {q:'Mit welchem Faktor dauert eine Halbierung **genau 2 Stunden**?',ok:s=>Math.abs(s.T-2)<0.06,tip:'Zwei Stunden lang mal $a$ muss 0,5 ergeben: $a\\cdot a=0{,}5$.',yes:'$a\\approx 0{,}71$, denn $0{,}71^2\\approx 0{,}5$.'},
  {q:'Stellen Sie **a = 0,9** ein. Wird die Halbwertszeit länger oder kürzer?',ok:s=>Math.abs(s.a-0.9)<0.001,yes:'Länger, rund 6,6 h. Je näher $a$ bei 1 liegt, desto langsamer die Abnahme.'}]};
""",
'fa2': r"""const AUF={
 darst:[
  {q:'Ziehen Sie die Punkte so, dass die Gerade **waagrecht** liegt. Welchen Wert hat $k$?',ok:s=>s.k===0,yes:'Gleiche Höhe, also $k=0$: Pro Schritt kommt nichts dazu.'},
  {q:'Jetzt soll die Gerade **durch den Ursprung** gehen.',ok:s=>Math.abs(s.d)<1e-9,tip:'Durch den Ursprung heißt: $d=0$.',yes:'$d=0$: Die Gleichung lautet $f(x)=k\\cdot x$.'},
  {q:'Stellen Sie eine Gerade mit **k = 2** ein.',ok:s=>Math.abs(s.k-2)<1e-9,tip:'Einen Schritt nach rechts, zwei nach oben.',yes:'Pro Schritt nach rechts geht es 2 nach oben.'}],
 kd:[
  {q:'Die Grundgebühr steigt auf **5 €**. Stellen Sie das ein.',ok:s=>s.d===5,yes:'$d$ verschiebt die Gerade nach oben, die Steigung bleibt gleich.'},
  {q:'Jetzt kostet jeder Kilometer **2,50 €**.',ok:s=>Math.abs(s.k-2.5)<0.001,yes:'$k=2{,}5$: pro Kilometer 2,50 € mehr. Die Gerade wird steiler.'},
  {q:'Welche Einstellung passt zu einem Taxi **ohne Grundgebühr**?',ok:s=>s.d===0,yes:'$d=0$: Die Gerade geht durch den Ursprung, der Preis ist direkt proportional zur Strecke.'}],
 schritt:[
  {q:'Stellen Sie **h = 6** ein. Um wie viel steigt der Wert?',ok:s=>s.h===6,yes:'6 Schritte, jeder bringt $k=0{,}5$: zusammen $6\\cdot 0{,}5=3$.'},
  {q:'Bei welchem $k$ bringt jeder Schritt **nichts** dazu?',ok:s=>s.k===0,yes:'$k=0$: Die Treppe ist flach, die Gerade waagrecht.'},
  {q:'Jetzt soll es bei jedem Schritt um **0,5 hinuntergehen**.',ok:s=>s.k===-0.5,yes:'$k=-0{,}5$: $h$ Schritte bringen $h\\cdot(-0{,}5)$.'}],
 prop:[
  {q:'Direkt proportional: Verdoppeln Sie $x$ von 1 auf **2**. Was macht $f(x)$?',ok:s=>s.mode==='dir'&&s.x===2,yes:'Von 1,5 auf 3: doppeltes $x$, doppelter Wert.'},
  {q:'Wechseln Sie zu **indirekt** und stellen Sie **x = 4** ein.',ok:s=>s.mode==='ind'&&s.x===4,yes:'$g(4)=1{,}5$ ist ein Viertel von $g(1)=6$: viermal so viel $x$, ein Viertel des Werts.'}]};
""",
'fa4': r"""const AUF={
 grad:[
  {q:'Stellen Sie einen Grad ein, bei dem **beide Enden nach oben** zeigen.',ok:s=>s.n%2===0&&s.sg===1,yes:'Gerader Grad, positives Vorzeichen: beide Enden oben.'},
  {q:'Jetzt soll der Graph **von links oben nach rechts unten** verlaufen.',ok:s=>s.n%2===1&&s.sg===-1,yes:'Ungerader Grad mit negativem Vorzeichen vor der höchsten Potenz.'},
  {q:'Wählen Sie **Grad 4** und tippen Sie ein paarmal auf „andere Form“. Wie viele Bögen gibt es höchstens?',ok:s=>s.n===4&&s.f>=2,yes:'Höchstens 3 Bögen, also $n-1$ Extremstellen. Manche Formen haben nur einen.'}],
 argument:[
  {q:'Stellen Sie $w$ so ein, dass es **keinen** Argumentwert gibt.',ok:s=>s.m===0,yes:'Unter dem Scheitel gibt es kein $x$ mit diesem Funktionswert.'},
  {q:'Jetzt soll es **genau einen** Argumentwert geben.',ok:s=>s.m===1,tip:'Die Linie muss den Scheitel gerade berühren.',yes:'Nur der Scheitel bei $x=2{,}5$ hat diesen Wert.'},
  {q:'Stellen Sie **w = 5** ein und lesen Sie beide Argumentwerte ab.',ok:s=>s.w===5,yes:'Beide liegen gleich weit links und rechts vom Scheitel bei 2,5.'}],
 neu:[
  {q:'Wählen Sie **Grad 5**. Wie viele Extremstellen sind höchstens möglich?',ok:s=>s.n===5,yes:'Höchstens 4: f′ hat Grad 4, also höchstens 4 Nullstellen.'},
  {q:'Bei welchem Grad hat $f$ **sicher eine Wendestelle**? Wählen Sie einen.',ok:s=>s.n===3||s.n===5,no:s=>s.n===2?'Bei Grad 2 ist f″ eine Konstante, es gibt keine Wendestelle.':s.n===4?'Bei Grad 4 hat f″ Grad 2 und muss keine Nullstelle haben.':'',yes:'Ungerader Grad ab 3: f″ hat ungeraden Grad und damit sicher eine Nullstelle.'}]};
""",
'ag4': r"""const AUF={
 dreieck:[
  {q:'Gesucht ist die **Hypotenuse**. Wählen Sie das passende Feld.',ok:s=>s.ask==='H',yes:'Für die Hypotenuse braucht man Sinus oder Cosinus, der Tangens kommt ohne sie aus.'},
  {q:'Ziehen Sie $B$ so, dass der Winkel $\\alpha$ **etwa 45°** beträgt.',ok:s=>Math.abs(s.al-45)<1.5,tip:'Bei 45° sind Gegenkathete und Ankathete gleich lang.',yes:'Bei 45° ist $\\tan\\alpha=1$: Beide Katheten sind gleich lang.'},
  {q:'Machen Sie den Winkel **kleiner als 20°**. Was passiert mit $\\sin\\alpha$?',ok:s=>s.al<20,yes:'Flacher Winkel, kurze Gegenkathete: $\\sin\\alpha$ wird klein.'}],
 kreis:[
  {q:'Ziehen Sie den Punkt auf **30°**. Welcher zweite Winkel hat denselben Sinus?',ok:s=>Math.abs(s.a-30)<=1&&s.pt==='sin',yes:'$180^\\circ-30^\\circ=150^\\circ$: gleiche Höhe, an der $y$-Achse gespiegelt.'},
  {q:'Jetzt „gleicher Cosinus“ bei **60°**.',ok:s=>Math.abs(s.a-60)<=1&&s.pt==='cos',yes:'$360^\\circ-60^\\circ=300^\\circ$: an der $x$-Achse gespiegelt.'},
  {q:'Stellen Sie einen Winkel ein, bei dem der **Sinus negativ** ist.',ok:s=>s.a>180&&s.a<360,yes:'Unterhalb der $x$-Achse, im III. und IV. Quadranten, ist der Sinus negativ.'}]};
""",
'ag1': r"""const AUF={
 mengen:[
  {q:'Tippen Sie $-\\sqrt{169}$ an. In welche Menge wandert die Zahl?',ok:s=>s.placed.includes(3),yes:'Nach $\\mathbb{Z}$: $\\sqrt{169}=13$, also $-13$. Ganz, aber nicht natürlich.'},
  {q:'Welche Zahl liegt als einzige **nicht** in $\\mathbb{R}$? Tippen Sie sie an.',ok:s=>s.placed.includes(9),tip:'Gesucht ist eine Zahl mit $i$.',yes:'$2i$: Wegen $i^2=-1$ ist sie nicht reell, sondern komplex.'},
  {q:'Ordnen Sie **alle** Zahlen ein.',ok:s=>s.all,yes:'Fertig. Vor dem Einordnen immer zuerst vereinfachen.'}],
 defm:[
  {q:'Wählen Sie $\\sqrt{x-1}$ und testen Sie **x = 0**. Was passiert?',ok:s=>s.k===1&&s.tx===0,yes:'Unter der Wurzel stünde $-1$. Erlaubt ist erst $x\\geq 1$.'},
  {q:'Bei $\\frac{x}{x-1}$: Welche Testzahl ist **verboten**? Stellen Sie sie ein.',ok:s=>s.k===2&&s.tx===1,yes:'Bei $x=1$ wird der Nenner 0.'},
  {q:'Bei $\\frac{1}{\\sqrt{x+2}}$: Ist **x = −2** erlaubt? Testen Sie.',ok:s=>s.k===4&&s.tx===-2,yes:'Nein: Unter der Wurzel steht 0, und durch $\\sqrt{0}=0$ darf man nicht dividieren.'}]};
""",
'fa1': r"""const AUF={
 eindeutig:[
  {q:'Wählen Sie den **Kreis** und ziehen Sie die senkrechte Linie, bis sie ihn **zweimal** trifft.',ok:s=>s.g==='k'&&s.hits===2,yes:'Zu diesem $x$ gehören zwei Werte. Der Kreis ist keine Funktion $x\\mapsto y$.'},
  {q:'Bei welchem Graphen trifft **jede** senkrechte Linie genau einmal? Wählen Sie ihn.',ok:s=>s.g==='f',yes:'Beim Graphen der Polynomfunktion: Zu jedem $x$ gibt es genau einen Wert.'}],
 eigensch:[
  {q:'Wo hat der Graph einen **Hochpunkt**? Lassen Sie es sich zeigen.',ok:s=>s.e==='ext',yes:'Dort wechselt der Graph von steigend zu fallend. In der Nähe ist kein Wert größer.'},
  {q:'Wann **sinkt** die Temperatur **am schnellsten**? Wählen Sie die passende Eigenschaft.',ok:s=>s.e==='wend',no:s=>s.e==='ext'?'Der Hochpunkt ist die höchste Stelle, nicht die mit dem stärksten Gefälle.':'',yes:'Im Wendepunkt: Dort ist die Steigung am kleinsten, die Temperatur fällt am schnellsten.'}],
 schnitt:[
  {q:'Bei welcher Grundgebühr von Tarif A liegt der Schnittpunkt bei **300 Minuten**?',ok:s=>s.g0===12,tip:'Im Schnittpunkt gilt $g+0{,}05\\cdot 300=0{,}09\\cdot 300$.',yes:'$12+0{,}05\\cdot 300=27=0{,}09\\cdot 300$. Ab 300 Minuten ist A günstiger.'},
  {q:'A wird **billiger**: Stellen Sie **6 €** ein. Wohin wandert der Schnittpunkt?',ok:s=>s.g0===6,yes:'Nach links, auf 150 Minuten: A lohnt sich schon früher.'}]};
""",
'fa3': r"""const AUF={
 potenz:[
  {q:'Welche Hochzahl ergibt einen Graphen **von links unten nach rechts oben**? Wählen Sie sie.',ok:s=>s.z==='3',yes:'Ungerade positive Hochzahl: $x^3$ geht von links unten nach rechts oben.'},
  {q:'Wählen Sie $x^{-1}$ und verschieben Sie den Graphen **um 1 nach oben**. Wo liegt jetzt die waagrechte Asymptote?',ok:s=>s.z==='-1'&&s.b===1,yes:'Bei $y=1$: Für große $|x|$ nähert sich der Graph dem Wert $b$.'},
  {q:'Spiegeln Sie $x^2$ an der $x$-Achse.',ok:s=>s.z==='2'&&s.a<0,yes:'Ein negatives $a$ spiegelt an der $x$-Achse: Beide Äste zeigen nach unten.'}]};
""",
'fa6': r"""const AUF={
 sinus:[
  {q:'Stellen Sie die **Periodenlänge 4π** ein.',ok:s=>s.m==='ab'&&s.b===0.5,tip:'$p=\\frac{2\\pi}{b}$. Welches $b$ ergibt $4\\pi$?',yes:'$b=0{,}5$: $\\frac{2\\pi}{0{,}5}=4\\pi$. Kleines $b$, lange Periode.'},
  {q:'Machen Sie den **größten Ausschlag 3**.',ok:s=>s.m==='ab'&&s.a===3,yes:'Die Amplitude ist $a=3$: Der Graph schwingt zwischen $-3$ und 3.'},
  {q:'Wechseln Sie zu „Cosinus“. Um wie viel ist er verschoben?',ok:s=>s.m==='cos',yes:'Um $\\frac{\\pi}{2}$ nach links: $\\cos(x)=\\sin\\left(x+\\frac{\\pi}{2}\\right)$.'}]};
""",
'an2': r"""const AUF={
 werkstatt:[
  {q:'Überlegen Sie zuerst, welche Regel beim **Polynom** als erste dran ist. Decken Sie dann alle Schritte auf.',ok:s=>s.K==='poly'&&s.done,yes:'Summenregel zuerst, dann Faktor-, Potenz- und Konstantenregel.'},
  {q:'Jetzt **Sinus mit k**: bis zum Ergebnis aufdecken.',ok:s=>s.K==='sin'&&s.done,yes:'Der innere Faktor 3 kommt dazu: $f^\\prime(x)=2\\cdot 3\\cdot\\cos(3x)=6\\cos(3x)$.'}],
 stauch:[
  {q:'Wählen Sie **k = 3**. Wie steil ist $\\sin(3x)$ im Ursprung?',ok:s=>s.k===3,yes:'Dreimal so steil wie $\\sin(x)$, also Steigung 3. Daher $[\\sin(3x)]^\\prime=3\\cos(3x)$.'},
  {q:'Und bei **k = 0,5**?',ok:s=>s.k===0.5,yes:'Doppelt so breit, halb so steil: Steigung 0,5.'}],
 zahlen:[
  {q:'Wählen Sie $h(x)=3\\cdot f(x)$ und stellen Sie $f^\\prime(2)=-2$ ein. Was ist $h^\\prime(2)$?',ok:s=>s.K==='fak'&&s.a===-2,yes:'$h^\\prime(2)=3\\cdot(-2)=-6$: Der Faktor bleibt stehen.'},
  {q:'Bei $h(x)=f(2x)$: An welcher Stelle wird $h^\\prime$ berechnet? Wählen Sie diese Funktion.',ok:s=>s.K==='inn',yes:'An der Stelle 1: $h^\\prime(1)=2\\cdot f^\\prime(2)$. Nur so passt das gegebene $f^\\prime(2)$.'}]};
""",
}
for g, ws in STATE.items():
    p = G / f'{g}_widgets.js'; src = p.read_text(encoding='utf-8')
    for a, b in EXTRA.get(g, []):
        assert src.count(a) == 1, (g, a[:60], src.count(a)); src = src.replace(a, b)
    for w, stx in ws.items():
        i = src.index('function ' + w + '(fig,ctl)')
        e = draw_end(src, i)
        nxt = src.find('\nfunction ', i + 10)
        assert nxt < 0 or e < nxt, (g, w, 'draw-Ende hinter der Funktion')
        assert 'GKUTIL.st(fig,' not in src[i:e], (g, w, 'schon da')
        src = src[:e] + ';GKUTIL.st(fig,' + stx + ')' + src[e:]
    exp = re.search(r'GKW\.' + g + r'=\{(.*)\};', src)
    assert exp, g
    assert 'auf:' not in exp.group(1)
    src = src.replace(exp.group(0), AUF[g] + 'GKW.' + g + '={' + exp.group(1) + ',auf:AUF};')
    p.write_text(src, encoding='utf-8'); print('ok', g, len(ws))
