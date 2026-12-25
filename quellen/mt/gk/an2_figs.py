# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft AN 2 (TikZ, Schwarz, Grau, eine Akzentfarbe)."""
import math
from heftlib import num, de, esc

def curve(f, a, b, X, Y, n=120, ylo=-1e9, yhi=1e9):
    pts, out = [], []
    for k in range(n + 1):
        x = a + (b - a) * k / n; y = f(x)
        if ylo <= y <= yhi: pts.append('(%.3f,%.3f)' % (X(x), Y(y)))
        elif pts: out.append(' -- '.join(pts)); pts = []
    if pts: out.append(' -- '.join(pts))
    return out

def fig_potenz(x0=1.0, w=9.6, ht=5.4):
    xa, xb, ya, yb = -2.2, 2.2, -3, 9
    X = lambda x: w * (x - xa) / (xb - xa); Y = lambda y: ht * (y - ya) / (yb - ya)
    s = [r'\begin{tikzpicture}[font=\small]']
    for x in (-2, -1, 1, 2): s.append(r'\draw[black!10] (%.3f,0) -- (%.3f,%.3f); \node[below,font=\footnotesize] at (%.3f,%.3f) {$%d$};' % (X(x), X(x), ht, X(x), Y(0), x))
    for y in (-2, 2, 4, 6, 8): s.append(r'\draw[black!10] (0,%.3f) -- (%.3f,%.3f); \node[left,font=\footnotesize] at (%.3f,%.3f) {$%d$};' % (Y(y), w, Y(y), X(0), Y(y), y))
    s.append(r'\draw[->] (0,%.3f) -- (%.3f,%.3f) node[above left,font=\footnotesize] {$x$}; \draw[->] (%.3f,0) -- (%.3f,%.3f) node[below right,font=\footnotesize] {$y$};' % (Y(0), w + .2, Y(0), X(0), X(0), ht + .2))
    s.append(r'\begin{scope}\clip (0,0) rectangle (%.3f,%.3f);' % (w, ht))
    for seg in curve(lambda x: 3 * x * x, xa, xb, X, Y): s.append(r'\draw[black!55,thick,dashed] ' + seg + ';')
    for seg in curve(lambda x: x ** 3, xa, xb, X, Y): s.append(r'\draw[acc,line width=1.4pt] ' + seg + ';')
    m = 3 * x0 * x0; y0 = x0 ** 3
    s.append(r'\draw[black,thick] (%.3f,%.3f) -- (%.3f,%.3f);' % (X(x0 - 1.3), Y(y0 - 1.3 * m), X(x0 + 1.3), Y(y0 + 1.3 * m)))
    s.append(r'\draw[black!60] (%.3f,%.3f) -- (%.3f,%.3f) -- (%.3f,%.3f);' % (X(x0), Y(y0), X(x0 + 1), Y(y0), X(x0 + 1), Y(y0 + m)))
    s.append(r'\fill[black!60] (%.3f,%.3f) circle (2pt);' % (X(x0), Y(m)))
    s.append(r'\end{scope}\fill[white] (%.3f,%.3f) circle (2.6pt); \draw[thick] (%.3f,%.3f) circle (2.6pt);' % (X(x0), Y(y0), X(x0), Y(y0)))
    s.append(r'\node[anchor=south east,fill=white,draw=black!20,inner sep=4pt,align=left,font=\footnotesize] at (%.3f,0.12) {{\color{acc}$f(x)=x^3$}\\gestrichelt: $f\'(x)=3x^2$\\$x=%s$: Steigung $%s$};' % (w - .1, num(x0, 2), num(m, 2)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_stauch(k=2.0, u=0.25, w=10.0, ht=4.0):
    xa, xb, ya, yb = -0.2, 6.6, -1.5, 1.6
    X = lambda x: w * (x - xa) / (xb - xa); Y = lambda y: ht * (y - ya) / (yb - ya)
    s = [r'\begin{tikzpicture}[font=\small]']
    for x in range(1, 7): s.append(r'\draw[black!10] (%.3f,0) -- (%.3f,%.3f); \node[below,font=\footnotesize] at (%.3f,%.3f) {$%d$};' % (X(x), X(x), ht, X(x), Y(0), x))
    for y in (-1, 1): s.append(r'\draw[black!10] (0,%.3f) -- (%.3f,%.3f); \node[left,font=\footnotesize] at (%.3f,%.3f) {$%d$};' % (Y(y), w, Y(y), X(0), Y(y), y))
    s.append(r'\draw[->] (0,%.3f) -- (%.3f,%.3f) node[above left,font=\footnotesize] {$x$}; \draw[->] (%.3f,0) -- (%.3f,%.3f);' % (Y(0), w + .2, Y(0), X(0), X(0), ht + .2))
    s.append(r'\begin{scope}\clip (0,0) rectangle (%.3f,%.3f);' % (w, ht))
    for seg in curve(math.sin, 0, 6.5, X, Y): s.append(r'\draw[black!50,thick,dashed] ' + seg + ';')
    for seg in curve(lambda x: math.sin(k * x), 0, 6.5, X, Y, n=300): s.append(r'\draw[acc,line width=1.4pt] ' + seg + ';')
    x1 = u * 2 * math.pi; x2 = x1 / k
    for (x, y, m, c) in ((x1, math.sin(x1), math.cos(x1), 'black!60'), (x2, math.sin(k * x2), k * math.cos(k * x2), 'black')):
        s.append(r'\draw[%s,thick] (%.3f,%.3f) -- (%.3f,%.3f); \fill[%s] (%.3f,%.3f) circle (2pt);' % (c, X(x - .5), Y(y - .5 * m), X(x + .5), Y(y + .5 * m), c, X(x), Y(y)))
    s.append(r'\end{scope}')
    s.append(r'\node[anchor=north east,fill=white,draw=black!20,inner sep=4pt,align=left,font=\footnotesize] at (%.3f,%.3f) {gestrichelt: $\sin(x)$\\{\color{acc}$\sin(%sx)$}\\im Ursprung Steigung $%s$};' % (w - .1, ht - .05, num(k, 1).replace('{,}0', ''), num(k, 1).replace('{,}0', '')))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def FIG(fid, C):
    if fid == 'potenz': return fig_potenz()
    if fid == 'stauch': return fig_stauch(u=0)

def ANIM(fid, C):
    if fid == 'potenz':
        return [fig_potenz(x0=-1.5 + 2.9 * k / 29) for k in range(30)] + [fig_potenz(1.0)] * 4, 6
    return [fig_stauch(k=1 + 2 * k / 20, u=0) for k in range(21)] + [fig_stauch(k=2, u=0)] * 4, 6

def EXTRA(fid, C):
    return ''
