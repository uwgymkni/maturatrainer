# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft FA 5 (TikZ). Schreibweise f(x) = c · a^x."""
import math
from heftlib import num

def _grid(x0, x1, y0, y1, lab=1, xl='x', yl='y', ys=1, laby=None):
    laby = laby or lab
    s = [r'\draw[black!12] (%d,%d) grid (%d,%d);' % (x0, y0, x1, y1)]
    s.append(r'\draw[black!55,->] (%d,0) -- (%.1f,0) node[right,font=\scriptsize] {$%s$};' % (x0, x1 + .3, xl))
    s.append(r'\draw[black!55,->] (0,%d) -- (0,%.1f) node[above,font=\scriptsize] {%s};' % (y0, y1 + .3, yl))
    for x in range(x0, x1 + 1):
        if x and x % lab == 0: s.append(r'\node[below,font=\tiny,black!60] at (%d,0) {%d};' % (x, x))
    for y in range(y0, y1 + 1):
        if y and y % laby == 0: s.append(r'\node[left,font=\tiny,black!60] at (0,%d) {%d};' % (y, y * ys))
    return s

def fig_prozent(k=2):
    s = [r'\begin{tikzpicture}[x=0.9cm,y=0.22cm,font=\small]'] + _grid(0, 5, 0, 16, lab=1, yl='$f(x)$', ys=50, laby=4)
    s.append(r'\begin{scope}\clip (0,0) rectangle (5,16);')
    if k >= 1: s.append(r'\draw[acc,thick,domain=0:5,samples=50] plot (\x,{2*1.5^\x}) node[pos=.9,left] {$\cdot 1{,}5$};')
    if k >= 2: s.append(r'\draw[amb,thick,domain=0:5,samples=50] plot (\x,{2*0.5^\x});')
    s.append(r'\end{scope}')
    if k >= 2: s.append(r'\node[amb,font=\scriptsize] at (3.5,1.6) {$\cdot 0{,}5$};')
    s.append(r'\fill (0,2) circle (2.2pt) node[left=6pt,font=\scriptsize] {100};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_expo(k=2):
    s = [r'\begin{tikzpicture}[x=0.6cm,y=0.4cm,font=\small]'] + _grid(-4, 5, 0, 10, lab=1, laby=2, yl='$f(x)$')
    s.append(r'\begin{scope}\clip (-4,0) rectangle (5,10);')
    if k >= 1: s.append(r'\draw[acc,thick,domain=-4:5,samples=60] plot (\x,{2*1.5^\x}) node[pos=.85,left] {$2\cdot 1{,}5^x$};')
    if k >= 2: s.append(r'\draw[amb,thick,domain=-4:5,samples=60] plot (\x,{2*0.6^\x}); \node[amb,font=\scriptsize] at (-3,8.5) {$2\cdot 0{,}6^x$};')
    s.append(r'\end{scope}\fill (0,2) circle (2.2pt) node[below right,font=\scriptsize] {$c=2$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_vergleich(k=8):
    s = [r'\begin{tikzpicture}[font=\scriptsize,x=0.38cm,y=0.009cm]']
    for i in range(k + 1):
        L, E = 100 + 20 * i, 100 * 1.2 ** i
        s.append(r'\fill[black!45] (%g,0) rectangle +(0.8,%g); \fill[acc] (%g,0) rectangle +(0.8,%g);' % (i, L, i + 12, E))
        s.append(r'\node[below] at (%g,0) {%d}; \node[below] at (%g,0) {%d};' % (i + .4, i, i + 12.4, i))
    s.append(r'\node[anchor=west,font=\small] at (0,520) {plus 20 pro Schritt}; \node[anchor=west,font=\small,text=acc] at (12,520) {mal 1,2 pro Schritt};')
    if k >= 8: s.append(r'\node[above] at (8.4,260) {260}; \node[above,text=acc] at (20.4,430) {430};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_hwz(k=3):
    a = 0.8; T = math.log(0.5) / math.log(a)
    s = [r'\begin{tikzpicture}[x=0.42cm,y=0.3cm,font=\small]'] + _grid(0, 14, 0, 10, lab=2, laby=2, xl='t', yl='\\%', ys=10)
    s.append(r'\draw[acc,thick,domain=0:14,samples=60] plot (\x,{10*0.8^\x});')
    for n in range(1, k + 1):
        x, y = n * T, 10 * 0.5 ** n
        s.append(r'\draw[amb,dashed] (%.3f,0) -- (%.3f,%.3f) -- (0,%.3f); \fill[amb] (%.3f,%.3f) circle (2.4pt) node[above right,font=\scriptsize] {%s\,\%%};' % (x, x, y, y, x, y, num(100 * 0.5 ** n)))
        s.append(r'\node[below=7pt,font=\scriptsize,text=amb] at (%.3f,0) {$%dT$};' % (x, n))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

from modell_fig import fig_modell
F = {'modell': fig_modell, 'prozent': fig_prozent, 'expo': fig_expo, 'vergleich': fig_vergleich, 'hwz': fig_hwz}
N = {'modell': 3, 'prozent': 2, 'expo': 2, 'vergleich': 8, 'hwz': 3}

def FIG(fid, C):
    return F[fid]()

def ANIM(fid, C):
    f, n = F[fid], N[fid]
    return [f(k) for k in range(0, n + 1)] + [f(n)] * 2, (2 if n > 4 else 1)

def EXTRA(fid, C):
    return ''
