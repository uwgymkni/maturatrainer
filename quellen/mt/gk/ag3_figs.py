# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft AG 3 (TikZ, Tinte, Blau für das Gegebene, Bernstein für das Ergebnis)."""
from heftlib import num

def _grid(x0, x1, y0, y1, ax=True, lab=1):
    s = [r'\draw[black!12] (%d,%d) grid (%d,%d);' % (x0, y0, x1, y1)]
    if ax:
        s.append(r'\draw[black!55,->] (%d,0) -- (%.1f,0) node[right,font=\scriptsize] {$x$};' % (x0, x1 + .3))
        s.append(r'\draw[black!55,->] (0,%d) -- (0,%.1f) node[above,font=\scriptsize] {$y$};' % (y0, y1 + .3))
        for x in range(x0, x1 + 1):
            if x and x % lab == 0: s.append(r'\node[below,font=\tiny,black!60] at (%d,0) {%d};' % (x, x))
        for y in range(y0, y1 + 1):
            if y and y % lab == 0: s.append(r'\node[left,font=\tiny,black!60] at (0,%d) {%d};' % (y, y))
    return s

def fig_tupel(k=3):
    M, P = [120, 45, 30], [0.5, 1.2, 1.5]; N = ['Semmel', 'Kipferl', 'Brezel']
    s = [r'\begin{tikzpicture}[font=\small]']
    s.append(r'\node at (0,0) {$M\cdot P=\begin{pmatrix}120\\45\\30\end{pmatrix}\cdot\begin{pmatrix}0{,}5\\1{,}2\\1{,}5\end{pmatrix}$};')
    tot = 0
    for i in range(3):
        pr = M[i] * P[i]
        if i < k:
            tot += pr
            s.append(r'\node[anchor=west] at (2.6,%.2f) {%s: $%d\cdot %s=%s$};' % (0.6 - i * .6, N[i], M[i], num(P[i]), num(pr)))
    if k >= 3:
        s.append(r'\draw[amb] (2.6,-1.25) -- (7,-1.25); \node[anchor=west,text=amb] at (2.6,-1.6) {\textbf{Umsatz: %s Euro}};' % num(tot))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_pfeil(k=3):
    s = [r'\begin{tikzpicture}[x=0.6cm,y=0.6cm,font=\small]'] + _grid(-1, 7, -1, 5)
    if k >= 1: s.append(r'\draw[amb,dashed,->,thick] (1,1) -- (5,1) node[midway,below] {$+4$};')
    if k >= 2: s.append(r'\draw[amb,dashed,->,thick] (5,1) -- (5,4) node[midway,right] {$+3$};')
    if k >= 3: s.append(r'\draw[acc,->,line width=1.4pt] (1,1) -- (5,4);')
    s.append(r'\fill (1,1) circle (2.2pt) node[below left] {$A$}; \fill (5,4) circle (2.2pt) node[above] {$B$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_rechnen(k=3):
    s = [r'\begin{tikzpicture}[x=0.6cm,y=0.6cm,font=\small]'] + _grid(-1, 6, -1, 5)
    if k >= 1: s.append(r'\draw[acc,->,line width=1.3pt] (0,0) -- (3,1) node[midway,below right] {$\vec a$};')
    if k >= 2: s.append(r'\draw[black!70,->,line width=1.1pt] (3,1) -- (4,3) node[midway,right] {$\vec b$};')
    if k >= 3: s.append(r'\draw[amb,->,line width=1.5pt] (0,0) -- (4,3) node[midway,above left] {$\vec a+\vec b$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_gerade(k=4):
    s = [r'\begin{tikzpicture}[x=0.5cm,y=0.5cm,font=\small]'] + _grid(-3, 8, -2, 5, lab=2)
    s.append(r'\clip (-3,-2) rectangle (8,5); \draw[black!60,thick] (-5,-2) -- (9,5);')
    for t in range(-1, 3):
        if t + 1 <= k:
            x, y = 1 + 2 * t, 1 + t
            s.append(r'\fill[%s] (%d,%d) circle (2.4pt) node[below right,font=\scriptsize] {$t=%d$};' % ('amb' if t == k - 2 else 'black', x, y, t))
    s.append(r'\draw[acc,->,line width=1.4pt] (1,1) -- (3,2) node[midway,above left] {$\vec g$}; \node[above left] at (1,1) {$P$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_normal(k=3):
    s = [r'\begin{tikzpicture}[x=0.6cm,y=0.6cm,font=\small]'] + _grid(-2, 5, -1, 5)
    s.append(r'\begin{scope}\clip (-2,-1) rectangle (5,5);')
    if k >= 3: s.append(r'\draw[black!70,thick] (-1,6) -- (3.5,-3) node[pos=.12,left] {$2x+y=4$};')
    s.append(r'\end{scope}')
    s.append(r'\draw[acc,->,line width=1.4pt] (1,2) -- (3,3) node[right] {$\vec n=(2\,|\,1)$};')
    if k >= 2:
        s.append(r'\draw[amb,->,line width=1.4pt] (1,2) -- (0,4) node[left] {$(-1\,|\,2)$};')
        s.append(r'\draw[black!60] (1.3578,2.1789) -- (1.1789,2.5367) -- (0.8211,2.3578);')
    s.append(r'\fill (1,2) circle (2.2pt) node[below] {$P$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

F = {'tupel': fig_tupel, 'pfeil': fig_pfeil, 'rechnen': fig_rechnen, 'gerade': fig_gerade, 'normal': fig_normal}
N = {'tupel': 3, 'pfeil': 3, 'rechnen': 3, 'gerade': 4, 'normal': 3}

def FIG(fid, C):
    return F[fid]()

def ANIM(fid, C):
    f, n = F[fid], N[fid]
    return [f(k) for k in range(0, n + 1)] + [f(n)] * 2, 1

def EXTRA(fid, C):
    return ''
