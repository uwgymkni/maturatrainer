# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft AN 3 (TikZ, Schwarz, Grau, eine Akzentfarbe)."""
import math
from heftlib import num, de, esc

f = lambda x: 0.25 * x ** 3 - 1.5 * x * x + 2 * x + 1
d = lambda x: 0.75 * x * x - 3 * x + 2
dd = lambda x: 1.5 * x - 3
E1, E2, W1 = 2 - 2 / math.sqrt(3), 2 + 2 / math.sqrt(3), 2.0
A, B = -0.3, 4.6

def curve(g, a, b, X, Y, n=120):
    return ' -- '.join('(%.3f,%.3f)' % (X(a + (b - a) * k / n), Y(g(a + (b - a) * k / n))) for k in range(n + 1))

def frame(y0, ht, ya, yb, w, xs, lab):
    """Achsen eines Teilbilds, Rückgabe: Liste, X, Y"""
    X = lambda x: w * (x - A) / (B - A); Y = lambda y: y0 + ht * (y - ya) / (yb - ya)
    s = []
    for x in xs: s.append(r'\draw[black!10] (%.3f,%.3f) -- (%.3f,%.3f);' % (X(x), y0, X(x), y0 + ht))
    s.append(r'\draw[black!70] (0,%.3f) -- (%.3f,%.3f); \draw[black!70] (%.3f,%.3f) -- (%.3f,%.3f);' % (Y(0), w, Y(0), X(0), y0, X(0), y0 + ht))
    for x in xs:
        if x: s.append(r'\node[below,font=\scriptsize] at (%.3f,%.3f) {$%d$};' % (X(x), Y(0), x))
    s.append(r'\node[anchor=west,font=\small] at (%.3f,%.3f) {%s};' % (w + .1, Y(0) + .35, lab))
    return s, X, Y

def fig_trace(xs_t=(0.4, E1, 2.0), upto=None, w=9.6):
    s = [r'\begin{tikzpicture}[font=\small]']
    p1, X, Y1 = frame(2.6, 2.4, -0.6, 3.2, w, range(0, 5), '$f$')
    p2, _, Y2 = frame(0, 2.2, -1.4, 4.4, w, range(0, 5), "$f'$")
    s += p1 + p2
    s.append(r'\begin{scope}\clip (0,2.6) rectangle (%.3f,5.0);' % w)
    s.append(r'\draw[acc,line width=1.3pt] ' + curve(f, A, B, X, Y1) + ';')
    for x in xs_t:
        m = d(x); s.append(r'\draw[black,thick] (%.3f,%.3f) -- (%.3f,%.3f);' % (X(x - .8), Y1(f(x) - .8 * m), X(x + .8), Y1(f(x) + .8 * m)))
    s.append(r'\end{scope}\begin{scope}\clip (0,0) rectangle (%.3f,2.2);' % w)
    b = B if upto is None else upto
    if b > A + 0.02: s.append(r'\draw[black,line width=1.1pt] ' + curve(d, A, b, X, Y2) + ';')
    s.append(r'\end{scope}')
    for x in xs_t:
        s.append(r'\draw[black!45,dashed] (%.3f,%.3f) -- (%.3f,%.3f); \fill[white] (%.3f,%.3f) circle (2.3pt); \draw (%.3f,%.3f) circle (2.3pt); \fill (%.3f,%.3f) circle (1.8pt);' % (X(x), Y1(f(x)), X(x), Y2(d(x)), X(x), Y1(f(x)), X(x), Y1(f(x)), X(x), Y2(d(x))))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_plusc(Cs=(-2, -1, 0, 1, 2), act=0, x0=1.5, w=9.0, ht=5.2):
    Fb = lambda x: x ** 3 / 3 - x; m = x0 * x0 - 1
    xa, xb, ya, yb = -2.6, 2.6, -3.5, 4
    X = lambda x: w * (x - xa) / (xb - xa); Y = lambda y: ht * (y - ya) / (yb - ya)
    s = [r'\begin{tikzpicture}[font=\small]']
    for x in (-2, -1, 1, 2): s.append(r'\draw[black!10] (%.3f,0) -- (%.3f,%.3f); \node[below,font=\scriptsize] at (%.3f,%.3f) {$%d$};' % (X(x), X(x), ht, X(x), Y(0), x))
    s.append(r'\draw[->] (0,%.3f) -- (%.3f,%.3f) node[above left,font=\footnotesize] {$x$}; \draw[->] (%.3f,0) -- (%.3f,%.3f);' % (Y(0), w + .2, Y(0), X(0), X(0), ht + .2))
    s.append(r'\begin{scope}\clip (0,0) rectangle (%.3f,%.3f);' % (w, ht))
    for c in Cs:
        hl = abs(c - act) < 1e-9
        s.append(r'\draw[%s] %s;' % ('acc,line width=1.4pt' if hl else 'black!35', curve(lambda x: Fb(x) + c, xa, xb, X, Y)))
        y = Fb(x0) + c
        s.append(r'\draw[black,%s] (%.3f,%.3f) -- (%.3f,%.3f);' % ('thick' if hl else 'thin', X(x0 - .7), Y(y - .7 * m), X(x0 + .7), Y(y + .7 * m)))
    s.append(r'\end{scope}')
    s.append(r'\node[anchor=north west,fill=white,draw=black!20,inner sep=4pt,align=left,font=\footnotesize] at (0.1,%.3f) {$F(x)=\frac{1}{3}x^3-x+C$\\{\color{acc}hervorgehoben: $C=%s$}\\Tangenten bei $x=%s$: Steigung $%s$};' % (ht - .05, num(act, 1), num(x0, 1), num(m, 2)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_new(names=('f', "f'", "f''"), show=3, w=9.6):
    s = [r'\begin{tikzpicture}[font=\small]']
    layers = [(f, -0.6, 3.2), (d, -1.4, 4.4), (dd, -3.6, 4.0)]
    tags = [('E', 'W', 'E'), ('N', 'E', 'N'), ('', 'N', '')]
    xs = (E1, W1, E2); Ys = []
    for i, (g, ya, yb) in enumerate(layers):
        y0 = (2 - i) * 2.25
        p, X, Y = frame(y0, 1.9, ya, yb, w, range(0, 5), '$%s$' % names[i]); s += p; Ys.append(Y)
        s.append(r'\begin{scope}\clip (0,%.3f) rectangle (%.3f,%.3f);' % (y0, w, y0 + 1.9))
        s.append(r'\draw[%s] %s;' % ('acc,line width=1.3pt' if i == 0 else 'black,line width=1.1pt', curve(g, A, B, X, Y)))
        s.append(r'\end{scope}')
    for j, x in enumerate(xs):
        s.append(r'\draw[black!40,dashed] (%.3f,-.1) -- (%.3f,6.45);' % (X(x), X(x)))
        for i, (g, ya, yb) in enumerate(layers):
            t = tags[i][j]
            if t and i < show:
                s.append(r'\fill (%.3f,%.3f) circle (2pt); \node[above right,font=\footnotesize\bfseries,fill=white,inner sep=1pt] at (%.3f,%.3f) {%s};' % (X(x), Ys[i](g(x)), X(x), Ys[i](g(x)), t))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

vf = lambda x: x ** 3 - 6 * x * x + 9 * x; vd = lambda x: 3 * x * x - 12 * x + 9; vdd = lambda x: 6 * x - 12
def fig_vz(xm=None, w=9.6, ht=4.0):
    xa, xb, ya, yb = -0.4, 4.4, -2, 6
    X = lambda x: w * (x - xa) / (xb - xa); Y = lambda y: 1.6 + ht * (y - ya) / (yb - ya)
    s = [r'\begin{tikzpicture}[font=\small]']
    for x in range(0, 5): s.append(r'\draw[black!10] (%.3f,1.6) -- (%.3f,%.3f); \node[below,font=\scriptsize] at (%.3f,%.3f) {$%d$};' % (X(x), X(x), 1.6 + ht, X(x), Y(0), x))
    s.append(r'\draw[->] (0,%.3f) -- (%.3f,%.3f) node[above left,font=\footnotesize] {$x$}; \draw[->] (%.3f,1.6) -- (%.3f,%.3f);' % (Y(0), w + .2, Y(0), X(0), X(0), 1.6 + ht + .2))
    s.append(r'\begin{scope}\clip (0,1.6) rectangle (%.3f,%.3f);' % (w, 1.6 + ht))
    s.append(r'\draw[acc,line width=1.4pt] ' + curve(vf, xa, xb, X, Y) + ';')
    if xm is not None:
        m = vd(xm); s.append(r'\draw[black,thick] (%.3f,%.3f) -- (%.3f,%.3f);' % (X(xm - .6), Y(vf(xm) - .6 * m), X(xm + .6), Y(vf(xm) + .6 * m)))
    s.append(r'\end{scope}')
    for (x, lab) in ((1, 'H'), (2, 'W'), (3, 'T')): s.append(r'\fill (%.3f,%.3f) circle (2pt) node[above,font=\footnotesize] {%s};' % (X(x), Y(vf(x)), lab))
    # Vorzeichenleisten
    for row, (g, lab, zs) in enumerate(((vd, "$f'$", (1, 3)), (vdd, "$f''$", (2,)))):
        y = 0.85 - row * 0.75
        s.append(r'\node[left] at (0,%.3f) {%s};' % (y + .2, lab))
        cuts = [xa] + list(zs) + [xb]
        for a, b in zip(cuts, cuts[1:]):
            v = g((a + b) / 2)
            s.append(r'\fill[%s] (%.3f,%.3f) rectangle (%.3f,%.3f); \node[font=\footnotesize] at (%.3f,%.3f) {$%s$};' % ('acc!25' if v > 0 else 'black!12', X(a), y, X(b), y + .4, (X(a) + X(b)) / 2, y + .2, '+' if v > 0 else '-'))
        for z in zs: s.append(r'\node[font=\footnotesize] at (%.3f,%.3f) {$0$};' % (X(z), y + .2))
    for x in (1, 2, 3): s.append(r'\draw[black!40,dashed] (%.3f,0.1) -- (%.3f,%.3f);' % (X(x), X(x), Y(vf(x))))
    if xm is not None: s.append(r'\draw[black,thick] (%.3f,0.05) -- (%.3f,%.3f);' % (X(xm), X(xm), 1.6 + ht))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def FIG(fid, C):
    if fid == 'trace': return fig_trace()
    if fid == 'plusc': return fig_plusc()
    if fid == 'new': return fig_new()
    if fid == 'vz': return fig_vz()

def ANIM(fid, C):
    if fid == 'trace':
        fr = []
        for k in range(31):
            x = A + 0.02 + (B - A - 0.04) * k / 30
            fr.append(fig_trace(xs_t=(x,), upto=x))
        return fr + [fig_trace()] * 4, 6
    if fid == 'plusc':
        return [fig_plusc(act=round(-2 + 4 * k / 20, 2), Cs=(-2, -1, 1, 2, round(-2 + 4 * k / 20, 2))) for k in range(21)] + [fig_plusc()] * 4, 6
    if fid == 'new':
        return [fig_new(show=1)] * 5 + [fig_new(show=2)] * 5 + [fig_new(show=3)] * 5 + [fig_new(names=('F', 'f', "f'"), show=3)] * 6 + [fig_new()] * 3, 3
    return [fig_vz(xm=-0.3 + 4.6 * k / 30) for k in range(31)] + [fig_vz()] * 4, 6

def EXTRA(fid, C):
    if fid != 'vz': return ''
    return (r'\begin{bsp}[Mit Vorzeichen begründen]' + '\n' + r"$f(x)=x^3-6x^2+9x$, $f'(x)=3(x-1)(x-3)$, $f''(x)=6x-12$." + '\n\n' +
            r'\begin{tabularx}{\linewidth}{@{}lL@{}}\toprule Stelle & Begründung\\\midrule' + '\n' +
            r"$x=1$ & $f'(1)=0$, $f'$ wechselt von $+$ nach $-$: Maximumstelle, Hochpunkt $H=(1\,|\,4)$\\[3pt]" + '\n' +
            r"$x=2$ & $f''(2)=0$, $f''$ wechselt von $-$ nach $+$: Wendestelle, $W=(2\,|\,2)$\\[3pt]" + '\n' +
            r"$x=3$ & $f'(3)=0$, $f'$ wechselt von $-$ nach $+$: Minimumstelle, Tiefpunkt $T=(3\,|\,0)$\\" + '\n' +
            r'\bottomrule\end{tabularx}' + '\n' + r'\end{bsp}')
