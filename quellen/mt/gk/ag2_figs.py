# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft AG 2 (TikZ, Tinte, Blau für das Gegebene, Bernstein für die Lösung)."""
import math
from heftlib import num

def _grid(x0, x1, y0, y1, lab=2, sy=1):
    s = [r'\draw[black!12] (%d,%d) grid (%d,%d);' % (x0, y0, x1, y1)]
    s.append(r'\draw[black!55,->] (%d,0) -- (%.1f,0) node[right,font=\scriptsize] {$x$};' % (x0, x1 + .3))
    s.append(r'\draw[black!55,->] (0,%d) -- (0,%.1f) node[above,font=\scriptsize] {$y$};' % (y0, y1 + .3))
    for x in range(x0, x1 + 1):
        if x and x % lab == 0: s.append(r'\node[below,font=\tiny,black!60] at (%d,0) {%d};' % (x, x))
    for y in range(y0, y1 + 1):
        if y and y % lab == 0: s.append(r'\node[left,font=\tiny,black!60] at (0,%d) {%d};' % (y, y * sy))
    return s

def fig_formel(k=2):
    F = [0.7, 1.2]; v = 100
    s = [r'\begin{tikzpicture}[font=\small,x=2.4cm]', r'\node[circle,draw=acc,thick,minimum size=11mm] (n0) at (0,0) {100}; \node[below,text=acc] at (n0.south) {$N$};']
    for i in range(min(k, 2)):
        v *= F[i]
        last = i == 1
        s.append(r'\node[circle,draw=%s,thick,minimum size=11mm] (n%d) at (%d,0) {%s};' % ('amb' if last else 'black!50', i + 1, i + 1, num(v)))
        s.append(r'\draw[->,thick,black!70] (n%d) -- (n%d) node[midway,above] {$\cdot %s$};' % (i, i + 1, num(F[i])))
        if last: s.append(r'\node[below,text=amb] at (n2.south) {$P$};')
    if k >= 3: s.append(r'\node[anchor=west] at (2.4,0) {$P=0{,}84\cdot N,\quad N=\dfrac{P}{0{,}84}$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_linfall(k=3):
    cases = [(1.5, 3, 'eine Lösung'), (0, 3, 'keine Lösung'), (0, 0, 'unendlich viele')]
    s = [r'\begin{tikzpicture}[x=0.28cm,y=0.28cm,font=\scriptsize]']
    for i, (a, b, t) in enumerate(cases[:max(k, 1)]):
        ox = i * 15
        s.append(r'\begin{scope}[shift={(%d,0)}]' % ox)
        s.append(r'\draw[black!12] (-6,-5) grid (6,5); \draw[black!55] (-6,0) -- (6,0); \draw[black!55] (0,-5) -- (0,5);')
        if a == 0 and b == 0:
            s.append(r'\draw[amb,line width=2.2pt] (-6,0) -- (6,0); \draw[acc,dashed,thick] (-6,0) -- (6,0);')
        else:
            s.append(r'\draw[black!70,thick] (-6,%g) -- (6,%g);' % (b, b))
            x1, x2 = (-6, 6) if a == 0 else (max(-6, -5 / a), min(6, 5 / a))
            s.append(r'\draw[acc,thick] (%g,%g) -- (%g,%g);' % (x1, a * x1, x2, a * x2))
            if a: s.append(r'\fill[amb] (%g,%g) circle (5pt);' % (b / a, b))
        s.append(r'\node[below,font=\small] at (0,-5.3) {%s};' % t)
        s.append(r'\end{scope}')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_quadrat(k=3):
    s = [r'\begin{tikzpicture}[x=0.45cm,y=0.22cm,font=\scriptsize]'] + _grid(-6, 4, -5, 10, lab=2)
    s.append(r'\clip (-6,-5) rectangle (4,10);')
    for i, q in enumerate([-3, 1, 3][:max(k, 1)]):
        col = ['acc', 'amb', 'black!60'][i]
        s.append(r'\draw[%s,thick,domain=-6:4,samples=60] plot (\x,{\x*\x+2*\x+%d});' % (col, q))
        s.append(r'\node[%s,anchor=west] at (1.4,%g) {$q=%d$};' % (col, 1.4 ** 2 + 2 * 1.4 + q + .3, q))
    if k >= 1: s.append(r'\fill[acc] (-3,0) circle (3pt); \fill[acc] (1,0) circle (3pt);')
    if k >= 2: s.append(r'\fill[amb] (-1,0) circle (3pt);')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_ungl(k=3):
    s = [r'\begin{tikzpicture}[x=0.8cm,font=\small]']
    if k >= 3: s.append(r'\draw[amb,line width=4pt,opacity=.8] (-2,0) -- (6,0);')
    s.append(r'\draw[->] (-6.3,0) -- (6.3,0) node[right] {$x$};')
    for x in range(-6, 7): s.append(r'\draw (%d,-.1) -- (%d,.1) node[below=3mm,font=\scriptsize] {%d};' % (x, x, x))
    if k >= 3: s.append(r'\filldraw[amb,draw=amb,line width=1.2pt] (-2,0) circle (3.5pt);')
    lines = [r'-3x+4\le 10', r'-3x\le 6\quad\mid -4', r'x\ge -2\quad\mid :(-3),\ \text{Zeichen dreht sich}']
    for i, l in enumerate(lines[:k]):
        s.append(r'\node[anchor=west] at (-6,%.2f) {$%s$};' % (1.9 - i * .6, l))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_lgs(k=3):
    s = [r'\begin{tikzpicture}[x=0.42cm,y=0.3cm,font=\scriptsize]'] + _grid(-6, 6, -6, 8, lab=2)
    s.append(r'\begin{scope}\clip (-6,-6) rectangle (6,8);')
    if k >= 1: s.append(r'\draw[acc,thick] (-6,%g) -- (6,%g) node[pos=.24,above,sloped] {I: $2x+6y=12$};' % ((12 + 12) / 6, (12 - 12) / 6))
    if k >= 2: s.append(r'\draw[black!70,thick] (%g,-6) -- (%g,8) node[pos=.85,left] {II: $5x-3y=3$};' % ((3 - 18) / 5, (3 + 24) / 5))
    s.append(r'\end{scope}')
    if k >= 3:
        x = y = 1.5
        s.append(r'\fill[amb] (%g,%g) circle (4pt) node[right,xshift=2pt] {$(%s\,|\,%s)$};' % (x, y, num(x), num(y)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

F = {'formel': fig_formel, 'linfall': fig_linfall, 'quadrat': fig_quadrat, 'ungl': fig_ungl, 'lgs': fig_lgs}
N = {'formel': 3, 'linfall': 3, 'quadrat': 3, 'ungl': 3, 'lgs': 3}

def FIG(fid, C):
    return F[fid]()

def ANIM(fid, C):
    f, n = F[fid], N[fid]
    return [f(k) for k in range(0, n + 1)] + [f(n)] * 2, 1

def EXTRA(fid, C):
    return ''
