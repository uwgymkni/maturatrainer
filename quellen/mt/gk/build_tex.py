# -*- coding: utf-8 -*-
"""Setzt das Lernheft AN 1 aus an1_content.py: normale Fassung und Fassung mit Animationen (animate + QR)."""
import re, math, importlib.util, subprocess, sys, os
spec = importlib.util.spec_from_file_location('c', '/home/claude/mt/gk/an1_content.py'); C = importlib.util.module_from_spec(spec); spec.loader.exec_module(C)
G, SITU = C.GROUP, C.SITU
BASE = 'https://uwgymkni.github.io/maturatrainer/grundkompetenzen.html'
OUT = '/home/claude/mt/gk/tex'
os.makedirs(OUT, exist_ok=True)

def esc(t):
    return t.replace('\\', r'\textbackslash{}').replace('&', r'\&').replace('%', r'\%').replace('#', r'\#').replace('_', r'\_')
def md(s):
    parts = re.split(r'(\$[^$]+\$)', s)
    out = []
    for p in parts:
        if p.startswith('$') and len(p) > 1: out.append(p)
        else:
            p = esc(p); p = re.sub(r'\*\*([^*]+)\*\*', r'\\textbf{\1}', p); out.append(p)
    return ''.join(out)
def num(v, d=2):
    s = ('%.' + str(d) + 'f') % v
    s = s.rstrip('0').rstrip('.') if '.' in s else s
    return s.replace('.', '{,}')
def de(v, d=2): return num(v, d).replace('{,}', ',')

# ------------------------------------------------------------------ Abbildungen (TikZ)
def fig_bars(endv=12.5, show=True, mode='abs'):
    A = 10; E = endv; H = 5.2; MAX = 20; sy = lambda v: H * v / MAX
    s = [r'\begin{tikzpicture}[x=1cm,y=1cm,font=\small]']
    for v in range(0, 21, 5):
        s.append(r'\draw[ink!12] (0,%.3f) -- (9.2,%.3f); \node[left,text=ink!60,font=\footnotesize\mono] at (0,%.3f) {%d};' % (sy(v), sy(v), sy(v), v))
    s.append(r'\node[above left,text=ink!60,font=\footnotesize\mono] at (0,%.3f) {€};' % sy(20))
    s.append(r'\fill[ink!55,rounded corners=2pt] (1.6,0) rectangle (3.4,%.3f); \node[above,font=\gro] at (2.5,%.3f) {10 €};' % (sy(A), sy(A)))
    s.append(r'\fill[teal,rounded corners=2pt] (5.0,0) rectangle (6.8,%.3f); \node[above,font=\gro] at (5.9,%.3f) {%s €};' % (sy(E), sy(E), de(E).replace(',5', ',50')))
    s.append(r'\node[below,font=\footnotesize] at (2.5,0) {2020 · Anfang}; \node[below,font=\footnotesize] at (5.9,0) {2026 · Ende};')
    s.append(r'\draw[ink] (0,0) -- (9.2,0);')
    if show and E > A + 0.01:
        s.append(r'\draw[ink!50,dashed] (3.4,%.3f) -- (7.4,%.3f);' % (sy(A), sy(A)))
        s.append(r'\draw[green,very thick] (7.2,%.3f) -- (7.4,%.3f) -- (7.4,%.3f) -- (7.2,%.3f);' % (sy(A), sy(A), sy(E), sy(E)))
        s.append(r'\node[right,text=green,font=\gro] at (7.45,%.3f) {+%s €};' % ((sy(A) + sy(E)) / 2 + .18, de(E - A).replace(',5', ',50')))
        s.append(r'\node[right,text=green,font=\footnotesize] at (7.45,%.3f) {= %s\,\%% von 10 €};' % ((sy(A) + sy(E)) / 2 - .22, de((E - A) / A * 100, 1)))
        for k in range(1, 4):
            s.append(r'\draw[white,line width=.8pt] (1.6,%.3f) -- (3.4,%.3f);' % (sy(A * k / 4), sy(A * k / 4)))
        s.append(r'\draw[white,line width=.8pt] (5.0,%.3f) -- (6.8,%.3f);' % (sy(A), sy(A)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

S = lambda t: 0.4 * t * t + 2 * t
def fig_secant(hs=(4, 2, 1), tang=True, h_now=None, w=11.5, ht=5.6):
    X = lambda t: w * t / 8.5; Y = lambda v: ht * v / 46
    s = [r'\begin{tikzpicture}[font=\small]', r'\clip (-0.9,-0.6) rectangle (%.2f,%.2f);' % (w + .3, ht + .5)]
    for t in range(1, 9): s.append(r'\draw[ink!10] (%.3f,0) -- (%.3f,%.3f); \node[below,font=\footnotesize\mono,text=ink!60] at (%.3f,0) {%d};' % (X(t), X(t), ht, X(t), t))
    for v in (10, 20, 30, 40): s.append(r'\draw[ink!10] (0,%.3f) -- (%.3f,%.3f); \node[left,font=\footnotesize\mono,text=ink!60] at (0,%.3f) {%d};' % (Y(v), w, Y(v), Y(v), v))
    s.append(r'\draw[ink] (0,0) -- (%.3f,0) node[above left,font=\footnotesize] {$t$ in s}; \draw[ink] (0,0) -- (0,%.3f) node[below right,font=\footnotesize] {$s(t)$ in m};' % (w, ht))
    pts = ' -- '.join('(%.3f,%.3f)' % (X(8.4 * k / 80), Y(S(8.4 * k / 80))) for k in range(81))
    s.append(r'\begin{scope}\clip (0,0) rectangle (%.3f,%.3f);' % (w, ht))
    s.append(r'\draw[teal,line width=1.6pt] ' + pts + ';')
    t0 = 4
    lst = list(hs) if h_now is None else [h_now]
    for i, h in enumerate(lst):
        m = (S(t0 + h) - S(t0)) / h; a, b = 0.5, 8.4
        op = 1 if (h_now is not None or i == 0) else (0.55 if i == 1 else 0.35)
        s.append(r'\draw[amber,line width=1.1pt,opacity=%.2f] (%.3f,%.3f) -- (%.3f,%.3f);' % (op, X(a), Y(S(t0) + m * (a - t0)), X(b), Y(S(t0) + m * (b - t0))))
        s.append(r'\fill[amber,opacity=%.2f] (%.3f,%.3f) circle (2.2pt);' % (op, X(t0 + h), Y(S(t0 + h))))
    if tang:
        m = 0.8 * t0 + 2
        s.append(r'\draw[green,line width=1.4pt] (%.3f,%.3f) -- (%.3f,%.3f);' % (X(1), Y(S(t0) + m * (1 - t0)), X(7.8), Y(S(t0) + m * (7.8 - t0))))
    s.append(r'\end{scope}')
    s.append(r'\fill[white] (%.3f,%.3f) circle (3pt); \draw[teal,line width=1.2pt] (%.3f,%.3f) circle (3pt);' % (X(t0), Y(S(t0)), X(t0), Y(S(t0))))
    if h_now is not None:
        m = (S(t0 + h_now) - S(t0)) / h_now
        lab = ("$s'(4)=5{,}2$ m/s" if tang else r'mittlere Rate $=%s$ m/s' % num(m, 3))
        s.append(r'\node[anchor=south east,fill=paper,draw=ink!20,rounded corners=3pt,inner sep=5pt,align=left,font=\small] at (%.3f,0.35) {$h=%s$\\ \textcolor{%s}{%s}};' % (w - .2, num(h_now, 3 if h_now < 0.1 else 2), 'green' if tang else 'amber', lab))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

W0 = SITU[0]
def quad(S0):
    m = (S0['fb'] - S0['fa']) / (S0['b'] - S0['a']); p = (S0['d'] - m) / (2 * S0['tz'] - S0['a'] - S0['b']); q = S0['d'] - 2 * p * S0['tz']; r = S0['fa'] - p * S0['a'] ** 2 - q * S0['a']
    return (lambda t: p * t * t + q * t + r), (lambda t: 2 * p * t + q)
fV, dV = quad(W0)
def fig_wanne(tz=None, show_sec=True, w=11.5, ht=5.2):
    X = lambda t: w * t / 8.4; Y = lambda v: ht * (v - 60) / 140
    s = [r'\begin{tikzpicture}[font=\small]']
    for t in range(1, 9): s.append(r'\draw[ink!10] (%.3f,0) -- (%.3f,%.3f); \node[below,font=\footnotesize\mono,text=ink!60] at (%.3f,0) {%d};' % (X(t), X(t), ht, X(t), t))
    for v in (80, 120, 160, 200): s.append(r'\draw[ink!10] (0,%.3f) -- (%.3f,%.3f); \node[left,font=\footnotesize\mono,text=ink!60] at (0,%.3f) {%d};' % (Y(v), w, Y(v), Y(v), v))
    s.append(r'\draw[ink] (0,0) -- (%.3f,0) node[above left,font=\footnotesize] {$t$ in min}; \draw[ink] (0,0) -- (0,%.3f) node[below right,font=\footnotesize] {$V(t)$ in L};' % (w, ht))
    pts = ' -- '.join('(%.3f,%.3f)' % (X(8 * k / 80), Y(fV(8 * k / 80))) for k in range(81))
    s.append(r'\begin{scope}\clip (0,0) rectangle (%.3f,%.3f);' % (w, ht))
    s.append(r'\draw[amber,line width=1.6pt] ' + pts + ';')
    if show_sec:
        a, b = 2, 6; m = (fV(b) - fV(a)) / (b - a)
        s.append(r'\draw[magenta,line width=1.1pt,dashed] (%.3f,%.3f) -- (%.3f,%.3f);' % (X(0.5), Y(fV(a) + m * (0.5 - a)), X(7.5), Y(fV(a) + m * (7.5 - a))))
        s.append(r'\fill[magenta] (%.3f,%.3f) circle (2.2pt) (%.3f,%.3f) circle (2.2pt);' % (X(a), Y(fV(a)), X(b), Y(fV(b))))
    t = 3 if tz is None else tz; m = dV(t)
    s.append(r'\draw[green,line width=1.4pt] (%.3f,%.3f) -- (%.3f,%.3f);' % (X(t - 1.6), Y(fV(t) - 1.6 * m), X(t + 1.6), Y(fV(t) + 1.6 * m)))
    s.append(r'\end{scope}\fill[white] (%.3f,%.3f) circle (3pt); \draw[green,line width=1.2pt] (%.3f,%.3f) circle (3pt);' % (X(t), Y(fV(t)), X(t), Y(fV(t))))
    if tz is None:
        s.append(r'\node[anchor=west,text=magenta,font=\footnotesize] at (%.3f,%.3f) {mittlere Rate in $[2;6]$: $-12$ L/min};' % (X(4.3), Y(150)))
        s.append(r'\node[anchor=west,text=green!70!black,font=\footnotesize] at (%.3f,%.3f) {momentane Rate bei $t=3$: $-15$ L/min};' % (X(4.3), Y(170)))
    else:
        s.append(r"\node[anchor=north west,fill=paper,draw=ink!20,rounded corners=3pt,inner sep=5pt,align=left,font=\small] at (%.3f,%.3f) {$t=%s$ min\\ \textcolor{green!70!black}{$V'(%s)=%s$ L/min}\\ \footnotesize momentan um %s L pro Minute %s};" % (X(4.2), ht - .1, num(t, 1), num(t, 1), num(m, 1), de(abs(m), 1), 'ab' if m < 0 else 'zu'))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

ROUTE = [(52,372),(96,344),(136,312),(118,268),(158,236),(206,256),(254,272),(298,246),(306,198),(270,164),(300,128),(346,142),(388,170),(428,150),(440,110),(404,84),(440,64)]
def route_tikz(cur, scale=0.012, dark=True):
    s = [r'\begin{tikzpicture}[x=%.4fcm,y=-%.4fcm]' % (scale, scale)]
    pts = ROUTE + [(488, 92)]
    for i in range(len(pts) - 1):
        col = 'white!45!navy' if i < cur else ('magenta' if i == cur else 'white!60!navy')
        st = 'dashed' if i < cur else ''
        s.append(r'\draw[%s,line width=%s,%s] (%d,%d) -- (%d,%d);' % (col, '1.6pt' if i == cur else '.7pt', st, *pts[i], *pts[i + 1]))
    for i, (x, y) in enumerate(ROUTE):
        s.append(r'\fill[%s] (%d,%d) circle (%s);' % ('amber' if i == cur else ('cyanp' if i < cur else 'white!70!navy'), x, y, '5pt' if i == cur else '2.2pt'))
    s.append(r'\draw[cyanp,line width=1pt] (488,92) circle (5pt); \node[text=cyanp,font=\mono\footnotesize] at (488,118) {SRP};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

# ------------------------------------------------------------------ Sätze für die Badewanne (wie im Übersetzer)
def saetze(S0):
    f, df = quad(S0); D = S0['fb'] - S0['fa']; verb = 'nehmen' if S0['pl'] else 'nimmt'
    def ri(v): return 'zu' if v >= 0 else 'ab'
    rows = []
    rows.append(('absolute Änderung', r'%s(%d)-%s(%d)=%s' % (S0['f'], S0['b'], S0['f'], S0['a'], num(D)), '%s %s %s um %s %s %s.' % (S0['zr'], verb, S0['gr'], de(abs(D)), S0['ge'], ri(D))))
    rel = D / S0['fa']
    rows.append(('relative Änderung', r'\frac{%s(%d)-%s(%d)}{%s(%d)}\approx %s\,\%%' % (S0['f'], S0['b'], S0['f'], S0['a'], S0['f'], S0['a'], num(rel * 100, 1)), '%s %s %s um rund %s %% %s.' % (S0['zr'], verb, S0['gr'], de(abs(rel * 100), 1), ri(D))))
    mr = D / (S0['b'] - S0['a'])
    rows.append(('mittlere Änderungsrate', r'\frac{%s(%d)-%s(%d)}{%d-%d}=%s' % (S0['f'], S0['b'], S0['f'], S0['a'], S0['b'], S0['a'], num(mr)), '%s %s %s durchschnittlich um %s %s %s %s.' % (S0['zr'], verb, S0['gr'], de(abs(mr)), S0['ge'], S0['pro'], ri(mr))))
    rows.append(('momentane Änderungsrate', r"%s'(%d)=%s" % (S0['f'], S0['tz'], num(S0['d'])), '%s %s %s momentan um %s %s %s %s.' % (S0['zp'], verb, S0['gr'], de(abs(S0['d'])), S0['ge'], S0['pro'], ri(S0['d']))))
    return rows

# ------------------------------------------------------------------ Bausteine
def anim_block(kind, anchor):
    """animateinline mit Bildfolge; poster=last zeigt ohne JavaScript das Endbild"""
    fr = []
    if kind == 'bars':
        for k in range(10): fr.append(fig_bars(10 + 2.5 * k / 9, show=False))
        for k in range(6): fr.append(fig_bars(12.5, show=True))
        fps = 6
    elif kind == 'secant':
        for k in range(26):
            h = 4 * (0.0025 ** (k / 25)); fr.append(fig_secant(tang=(k == 25), h_now=h))
        for k in range(4): fr.append(fig_secant(tang=True, h_now=0.01))
        fps = 6
    else:
        for k in range(25):
            t = 0.6 + 6.8 * k / 24; fr.append(fig_wanne(tz=t, show_sec=False))
        for k in range(10):
            t = 7.4 - 4.4 * k / 9; fr.append(fig_wanne(tz=t, show_sec=False))
        for k in range(4): fr.append(fig_wanne(tz=3, show_sec=False))
        fps = 6
    body = '\n\\newframe\n'.join(fr)
    url = BASE + '#an1-' + anchor
    return (r'\begin{center}\begin{minipage}[c]{0.76\linewidth}\centering' + '\n' +
            r'\begin{animateinline}[controls={play,step,stop},loop,poster=last,buttonsize=1.1em,buttonfg=0.12 0.16 0.27]{%d}' % fps + '\n' + body + '\n' + r'\end{animateinline}' + '\n' +
            r'\end{minipage}\hfill\begin{minipage}[c]{0.2\linewidth}\centering\qrcode[height=2.1cm]{%s}\\[3pt]{\footnotesize\raggedright Zum Ausprobieren im Trainer\par}\end{minipage}\end{center}' % url)

def merke(b):
    rows = []
    for r in b['rows']:
        q = md(r[2]) + ((r' \newline{\color{ink!60}\footnotesize ' + md(r[3]) + '}') if r[3] else '')
        rows.append(r'\textbf{%s} & $\displaystyle %s$ & %s \\[4pt]' % (r[0], r[1], q))
    return (r'\begin{merke}{' + md(b['title']) + '}' + '\n' + r'\begin{tabularx}{\linewidth}{@{}P{3.3cm}C{5.4cm}L@{}}' + '\n' + '\n'.join(rows) + r'\end{tabularx}' +
            ('\n\n' + md(b['foot']) if b.get('foot') else '') + '\n' + r'\end{merke}')

SOL = []
def block(b, st, anim, sid):
    t = b['t']
    if t == 'text': return '\n\n'.join(md(p) for p in b['p'])
    if t == 'merke': return merke(b)
    if t == 'falle': return r'\begin{falle}{' + md(b['title']) + '}' + '\n\n'.join(md(p) for p in b['p']) + r'\end{falle}'
    if t == 'kontext':
        return (r'\begin{kontextbox}' + '\n' + r'\textbf{\textcolor{green!60!black}{Im Kontext:}} „' + md(b['good']) + '“\\par\\smallskip' + '\n' +
                r'\textbf{\textcolor{magenta}{Zu wenig:}} „' + md(b['bad']) + '“\\quad {\\color{ink!70}' + md(b['why']) + '}' + '\n' + r'\end{kontextbox}')
    if t == 'widget':
        fid = b['fig']
        if anim: f = anim_block(fid, sid)
        else:
            f = r'\begin{center}' + {'bars': fig_bars(), 'secant': fig_secant(), 'tacho': fig_wanne()}[fid] + r'\end{center}'
            if fid == 'secant':
                f = (r'\begin{center}\begin{minipage}[c]{0.66\linewidth}' + fig_secant(w=10.2, ht=5.4) + r'\end{minipage}\hfill\begin{minipage}[c]{0.3\linewidth}\small' +
                     r'\begin{tabular}{@{}r@{\quad}l@{}}\toprule $h$ & Differenzenquotient\\\midrule ' + ' '.join(r'$%s$ & $%s$ \\' % (num(h, 2), num(0.4 * (8 + h) + 2, 3)) for h in (4, 2, 1, 0.5, 0.1, 0.01)) +
                     r'\midrule $h\to 0$ & \textcolor{green!60!black}{$5{,}2$}\\\bottomrule\end{tabular}\end{minipage}\end{center}')
        out = f + '\n' + r'\captionof*{figure}{' + md(b['pcap']) + '}'
        if fid == 'tacho':
            rows = saetze(SITU[0])
            out += ('\n' + r'\subsection*{Vier Maße, vier Sätze: die Badewanne}' + '\n' + r"{\small $V(t)$ ist das Wasservolumen in Litern, $t$ die Zeit in Minuten. $V(2)=140$, $V(6)=92$, $V'(3)=-15$.}\par\medskip" + '\n' +
                    r'\begin{tabularx}{\linewidth}{@{}P{3.1cm}C{4.6cm}L@{}}\toprule \textbf{Maß} & \textbf{Rechnung} & \textbf{Antwortsatz}\\\midrule' + '\n' +
                    '\n'.join(r'%s & $\displaystyle %s$ & %s\\[6pt]' % (r[0], r[1], esc(r[2])) for r in rows) + r'\bottomrule\end{tabularx}')
        return out
    if t == 'zuord':
        SOL.append((st['gk'] + ' · ' + b['title'], ', '.join(r'$%s \to$ %s' % (r[0].replace(r'\dfrac', r'\tfrac'), r[1]) for r in b['rows'])))
        left = '\n'.join(r'$\displaystyle %s$ & \fbox{\rule{0pt}{1.2em}\hspace{1.2em}}\\[8pt]' % r[0] for r in b['rows'])
        right = '\n'.join(r'\textbf{%s} & %s\\[3pt]' % (o[0], md(o[1])) for o in b['opts'])
        return (r'\begin{checkbox}{Zuordnung}\textbf{' + md(b['title']) + '} ' + md(b['intro']) + r'\par\smallskip' + '\n' +
                r'\begin{minipage}[t]{0.36\linewidth}\vspace{0pt}\begin{tabular}{@{}lc@{}}' + left + r'\end{tabular}\end{minipage}\hfill' +
                r'\begin{minipage}[t]{0.6\linewidth}\vspace{0pt}\small\begin{tabularx}{\linewidth}{@{}lX@{}}' + right + r'\end{tabularx}\end{minipage}\par\smallskip' + '\n' +
                r'{\footnotesize\color{ink!60}Lösung auf Seite~\pageref{loesungen}}\end{checkbox}')
    if t == 'check':
        SOL.append((st['gk'] + ' · Matura-Check', md(b['a'])))
        lines = r'\par\medskip\answerlines{%d}' % (3 if b.get('kind') == 'open' else 2)
        return (r'\begin{checkbox}{Matura-Check · ' + esc(b['src']) + '}' + md(b['q']) + lines + '\n' + r'{\footnotesize\color{ink!60}Lösung auf Seite~\pageref{loesungen}}' + r'\end{checkbox}')
    return ''

def build(anim):
    SOL.clear()
    body = []
    # Titelseite
    body.append(r'''\thispagestyle{empty}
\begin{tikzpicture}[remember picture,overlay]
\fill[navy] (current page.north west) rectangle ([yshift=-12.2cm]current page.north east);
\node[anchor=north west,text=cyanp,font=\mono\small] at ([xshift=2.2cm,yshift=-2.1cm]current page.north west) {MATURATRAINER MATHEMATIK · LERNHEFT};
\node[anchor=north west,text=amber,font=\gro\fontsize{64}{64}\selectfont] at ([xshift=2.1cm,yshift=-3.1cm]current page.north west) {%s};
\node[anchor=north west,text=white,font=\gro\fontsize{34}{38}\selectfont] at ([xshift=2.2cm,yshift=-5.7cm]current page.north west) {%s};
\node[anchor=north west,text=white!75!navy,font=\itshape\large,text width=9cm] at ([xshift=2.2cm,yshift=-7.3cm]current page.north west) {%s};
\node[anchor=north east] at ([xshift=-1.6cm,yshift=-3.4cm]current page.north east) {%s};
\node[anchor=north east,text=white!70!navy,font=\mono\footnotesize] at ([xshift=-2.0cm,yshift=-9.4cm]current page.north east) {Station %d von 17%s};
\end{tikzpicture}
\vspace*{10.6cm}
''' % (G['code'], G['title'], md(G['motto']), route_tikz(G['route'] - 1), G['route'], ' · mit Animationen' if anim else ''))
    body.append(md(G['intro']) + r'\par\medskip')
    body.append(r'\begin{tcolorbox}[colback=paper,colframe=paper,arc=2mm,boxsep=2mm,fontupper=\small]{\gro Die drei Grundkompetenzen}\par\smallskip' + '\n' +
                '\n'.join(r'\noindent\gkchip{%s}\enspace %s\par\smallskip' % (s['gk'], md(s['katalog'])) for s in G['stations']) +
                r'\par{\footnotesize\color{ink!60}Wortlaut des Grundkompetenzkatalogs für die SRP in Mathematik (AHS), Stand November 2024.}\end{tcolorbox}')
    body.append(r'\begin{tcolorbox}[colback=white,colframe=ink!15,arc=2mm,boxsep=2mm]{\gro So arbeiten Sie mit diesem Heft}\par\smallskip\small ' +
                ('Jede Animation läuft in Adobe Acrobat Reader am Computer, in Foxit, Okular, PDF-XChange und im PDF-Betrachter von Firefox (Knöpfe unter dem Bild). Am iPad und in der Apple-Vorschau sehen Sie das Endbild, der QR-Code daneben öffnet dieselbe Stelle interaktiv im Trainer. ' if anim else
                 'Dieses Heft enthält alles, was die Matura zu diesem Thema verlangt, zum Lesen und Ausdrucken. ') +
                r'Jede Station beginnt mit dem Ziel. Merkkästen enthalten das Wichtigste, rote Kästen die typischen Fallen. Am Ende jeder Station steht ein Matura-Check, die Lösungen stehen hinten. Ganz am Schluss: der Spickzettel.\end{tcolorbox}')
    body.append(r'\newpage')
    for i, s in enumerate(G['stations']):
        sid = str(i + 1)
        if i: body.append(r'\Needspace{18\baselineskip}\vspace{18pt}')
        body.append(r'\stationhead{%s}{%s}{%s}' % (s['gk'], s['title'], md(s['katalog'])))
        body.append(r'\begin{ziel}' + md(s['ziel']) + r'\end{ziel}')
        for b in s['blocks']: body.append(block(b, s, anim, sid))
    # Spickzettel
    body.append(r'\newpage\stationhead{%s}{Spickzettel}{Alles Wichtige auf einer Seite}' % G['code'])
    body.append(r'\begin{tabularx}{\linewidth}{@{}P{3.6cm}C{3.4cm}P{3.6cm}L@{}}\toprule \textbf{Maß} & \textbf{Formel} & \textbf{Frage} & \textbf{Einheit}\\\midrule' + '\n' +
                '\n'.join(r'%s & $\displaystyle %s$ & %s & %s\\[9pt]' % (r[0], r[1], r[2], esc(r[3])) for r in G['spick']) + r'\bottomrule\end{tabularx}')
    st3 = [b for b in G['stations'][2]['blocks'] if b['t'] == 'merke'][0]
    body.append(r'\subsection*{Satzmuster für „im Kontext“}' + '\n' + r'\begin{itemize}[leftmargin=1.2em,itemsep=3pt]' + '\n' + '\n'.join(r'\item \textbf{%s} $%s$: %s' % (r[0], r[1].replace(r'\dfrac', r'\tfrac'), md(r[2])) for r in st3['rows']) + r'\end{itemize}')
    body.append(r'\begin{kontextbox}Fünf Zutaten eines Antwortsatzes: die \textbf{Größe} beim Namen, \textbf{wann} oder wo, die \textbf{Art} der Änderung (insgesamt, durchschnittlich, momentan), der \textbf{Wert mit Einheit} und die \textbf{Richtung} in Worten.\end{kontextbox}')
    body.append(r'\vfill\begin{center}\itshape\color{ink!70} Ceterum censeo: Ohne Einheit keine Deutung.\end{center}')
    # Lösungen
    body.append(r'\newpage\stationhead{%s}{Lösungen}{}\label{loesungen}' % G['code'])
    body.append('\n'.join(r'\textbf{%s}\par %s\par\medskip' % (a, b) for a, b in SOL))
    return PRE % {'anim': r'\usepackage{animate}' if anim else ''} + '\n'.join(body) + '\n' + r'\end{document}'

PRE = r'''\documentclass[a4paper,11pt]{scrartcl}
\usepackage[top=24mm,bottom=24mm,left=22mm,right=22mm,headsep=9mm,footskip=12mm]{geometry}
\usepackage{amsmath}
\usepackage{fontspec}
\setmainfont{source-serif-4-latin-400-normal.ttf}[Path=/home/claude/mt/fonts/,BoldFont=source-serif-4-latin-700-normal.ttf,ItalicFont=source-serif-4-latin-400-italic.ttf,BoldItalicFont=source-serif-4-latin-700-italic.ttf]
\newfontfamily\gro{space-grotesk-latin-700-normal.ttf}[Path=/home/claude/mt/fonts/]
\newfontfamily\mono{b612-mono-latin-400-normal.ttf}[Path=/home/claude/mt/fonts/,BoldFont=b612-mono-latin-700-normal.ttf]
\usepackage{unicode-math}
\setmathfont{latinmodern-math.otf}
\setmathfont{source-serif-4-latin-400-normal.ttf}[Path=/home/claude/mt/fonts/,range=up/{num}]
\setmathfont{source-serif-4-latin-400-italic.ttf}[Path=/home/claude/mt/fonts/,range=it/{latin,Latin}]
\setmathfont{latinmodern-math.otf}[range={"2212,"2192,"221A}]
\usepackage[provide=*,ngerman]{babel}
\usepackage[dvipsnames]{xcolor}
\definecolor{ink}{HTML}{1F2A44}\definecolor{navy}{HTML}{0C1322}\definecolor{teal}{HTML}{1E8C93}\definecolor{cyanp}{HTML}{5CE1E6}
\definecolor{amber}{HTML}{D98A12}\definecolor{coral}{HTML}{C8482B}\definecolor{magenta}{HTML}{9B36B0}\definecolor{green}{HTML}{2E9A5B}\definecolor{paper}{HTML}{F6F4EE}
\color{ink}
\usepackage{tikz}
\usepackage[most]{tcolorbox}
\usepackage{tabularx,booktabs,array,enumitem,caption,qrcode,needspace}
\newcolumntype{L}{>{\raggedright\arraybackslash}X}\newcolumntype{P}[1]{>{\raggedright\arraybackslash}p{#1}}\newcolumntype{C}[1]{>{\centering\arraybackslash}p{#1}}
\usepackage{microtype}
%(anim)s
\captionsetup{font={small,color=ink},labelformat=empty}
\DeclareCaptionFont{inkc}{\color{ink!75}}\captionsetup{font={small,inkc}}
\usepackage[hidelinks]{hyperref}
\setlength{\parindent}{0pt}\setlength{\parskip}{6pt plus 2pt}
\linespread{1.08}
\usepackage[headsepline=.4pt]{scrlayer-scrpage}
\clearpairofpagestyles
\ihead{\mono\footnotesize\color{ink!60} Maturatrainer · Lernheft AN 1 Änderungsmaße}
\ohead{\mono\footnotesize\color{ink!60} SRP Mathematik AHS}
\cfoot{\mono\footnotesize\color{ink!60}\pagemark}
\setkomafont{pageheadfoot}{\normalfont}
\newcommand{\gkchip}[1]{\tikz[baseline=(c.base)]\node[draw=teal,text=teal,rounded corners=2pt,inner sep=2.5pt,font=\mono\bfseries\footnotesize](c){#1};}
\newcommand{\stationhead}[3]{\gkchip{#1}\par\vspace{2pt}{\gro\fontsize{26}{30}\selectfont #2\par}\ifx&#3&\else\vspace{4pt}{\small\itshape\color{ink!60}„#3“\par}\fi\vspace{8pt}}
\newtcolorbox{ziel}{enhanced,colback=green!5,colframe=green!5,arc=2mm,left=19mm,boxsep=1.5mm,overlay={\node[anchor=north west,text=green!70!black,font=\mono\footnotesize] at ([xshift=4mm,yshift=-3.2mm]frame.north west) {ZIEL};}}
\newtcolorbox{merke}[1]{enhanced,colback=teal!5,colframe=teal!60,boxrule=.6pt,arc=2.5mm,boxsep=2mm,fonttitle=\gro,coltitle=ink,colbacktitle=teal!14,title={#1},before skip=10pt,after skip=10pt}
\newtcolorbox{falle}[1]{enhanced,colback=coral!5,colframe=coral!5,borderline west={2.5pt}{0pt}{coral},arc=1.5mm,boxsep=1.5mm,fonttitle=\bfseries,coltitle=coral,title={Falle: #1},attach title to upper={\par},before skip=8pt,after skip=8pt}
\newtcolorbox{kontextbox}{enhanced,colback=magenta!4,colframe=magenta!35,boxrule=.5pt,arc=2mm,boxsep=1.5mm,before skip=8pt,after skip=8pt}
\newtcolorbox{checkbox}[1]{enhanced,colback=white,colframe=amber,boxrule=.8pt,arc=2.5mm,boxsep=2mm,before skip=10pt,after skip=10pt,overlay={\node[anchor=west,fill=white,inner xsep=4pt,text=amber!80!black,font=\mono\footnotesize] at ([xshift=4mm]frame.north west) {#1};},top=4mm}
\newcommand{\answerlines}[1]{\foreach \n in {1,...,#1}{\par\vspace{7mm}\noindent\textcolor{ink!25}{\rule{\linewidth}{.4pt}}}\par\smallskip}
\begin{document}
'''

if __name__ == '__main__':
    for anim in (False, True):
        name = 'heft-an1' + ('-animiert' if anim else '')
        d = os.path.join(OUT, name); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, name + '.tex'), 'w').write(build(anim))
        print('written', name)
