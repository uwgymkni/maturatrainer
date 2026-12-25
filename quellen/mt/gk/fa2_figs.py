# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft FA 2 (TikZ, Tinte, Blau für den Graphen, Bernstein für k und d)."""
from heftlib import num

def _grid(x0, x1, y0, y1, lab=1, xl='x', yl='y', ys=1):
    s = [r'\draw[black!12] (%d,%d) grid (%d,%d);' % (x0, y0, x1, y1)]
    s.append(r'\draw[black!55,->] (%d,0) -- (%.1f,0) node[right,font=\scriptsize] {$%s$};' % (x0, x1 + .3, xl))
    s.append(r'\draw[black!55,->] (0,%d) -- (0,%.1f) node[above,font=\scriptsize] {$%s$};' % (y0, y1 + .3, yl))
    for x in range(x0, x1 + 1):
        if x and x % lab == 0: s.append(r'\node[below,font=\tiny,black!60] at (%d,0) {%d};' % (x, x))
    for y in range(y0, y1 + 1):
        if y and y % lab == 0: s.append(r'\node[left,font=\tiny,black!60] at (0,%d) {%d};' % (y, y * ys))
    return s

def fig_darst(k=3):
    s = [r'\begin{tikzpicture}[x=0.6cm,y=0.6cm,font=\small]'] + _grid(-1, 7, -1, 5)
    s.append(r'\begin{scope}\clip (-1,-1) rectangle (7,5); \draw[acc,thick] (-1,4) -- (7,0);\end{scope}')
    if k >= 1: s.append(r'\draw[amb,dashed,thick] (1,3) -- (4,3) node[midway,above,font=\scriptsize] {$\Delta x=3$};')
    if k >= 2: s.append(r'\draw[amb,dashed,thick] (4,3) -- (4,1.5) node[midway,right,font=\scriptsize] {$\Delta y=-1{,}5$};')
    if k >= 3: s.append(r'\draw[amb,thick] (0,3.5) circle (4pt) node[left=3pt,font=\scriptsize] {$d=3{,}5$};')
    s.append(r'\fill (1,3) circle (2.2pt); \fill (4,1.5) circle (2.2pt);')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_kd(k=3):
    s = [r'\begin{tikzpicture}[x=0.5cm,y=0.25cm,font=\small]'] + _grid(0, 10, 0, 12, lab=2, xl='s', yl='P', ys=2)
    s.append(r'\draw[acc,thick] (0,1.75) -- (10,%g);' % ((3.5 + 18) / 2))
    if k >= 1: s.append(r'\fill[amb] (0,1.75) circle (3pt) node[right=3pt,font=\scriptsize] {$d=3{,}5$};')
    if k >= 2: s.append(r'\draw[amb,thick] (4,%g) -- (5,%g) -- (5,%g) node[right,font=\scriptsize] {$k=1{,}8$};' % ((3.5 + 7.2) / 2, (3.5 + 7.2) / 2, (3.5 + 9) / 2))
    if k >= 3: s.append(r'\draw[black!45,dashed] (0,2.75) -- (10,%g) node[right,font=\scriptsize] {$k=2{,}2,\ d=5{,}5$};' % ((5.5 + 22) / 2))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_schritt(k=4):
    f = lambda x: 0.5 * x + 1
    s = [r'\begin{tikzpicture}[x=0.8cm,y=0.7cm,font=\small]'] + _grid(0, 8, 0, 5, lab=1)
    s.append(r'\draw[acc,thick] (0,1) -- (8,5);')
    for i in range(k):
        x = 2 + i
        s.append(r'\draw[amb,thick] (%d,%g) -- (%d,%g) -- (%d,%g);' % (x, f(x), x + 1, f(x), x + 1, f(x + 1)))
    s.append(r'\fill (2,2) circle (2.4pt);')
    if k >= 4: s.append(r'\fill[amb] (6,4) circle (2.6pt);')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_prop(k=2):
    s = [r'\begin{tikzpicture}[x=0.6cm,y=0.4cm,font=\small]'] + _grid(0, 8, 0, 9)
    s.append(r'\begin{scope}\clip (0,0) rectangle (8,9);')
    s.append(r'\draw[acc,thick] (0,0) -- (6,9) node[pos=.85,left,font=\scriptsize] {$f(x)=1{,}5x$};')
    if k >= 1: s.append(r'\draw[black!70,thick,domain=0.67:8,samples=60] plot (\x,{6/\x}); \node[font=\scriptsize] at (6.3,1.6) {$g(x)=\frac{6}{x}$};')
    s.append(r'\end{scope}')
    if k >= 2:
        s.append(r'\draw[amb,dashed] (2,0) -- (2,3) (4,0) -- (4,6); \fill[amb] (2,3) circle (2.4pt) (4,6) circle (2.4pt);')
        s.append(r'\fill[black!70] (2,3) circle (1.6pt) (4,1.5) circle (2.4pt);')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

from modell_fig import fig_modell
F = {'modell': fig_modell, 'darst': fig_darst, 'kd': fig_kd, 'schritt': fig_schritt, 'prop': fig_prop}
N = {'modell': 3, 'darst': 3, 'kd': 3, 'schritt': 4, 'prop': 2}

def FIG(fid, C):
    return F[fid]()

def ANIM(fid, C):
    f, n = F[fid], N[fid]
    return [f(k) for k in range(0, n + 1)] + [f(n)] * 2, 1

def EXTRA(fid, C):
    return ''
