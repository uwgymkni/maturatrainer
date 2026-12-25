# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft FA 1 (TikZ)."""
import math

def fig_eindeutig(k=2):
    s = [r'\begin{tikzpicture}[font=\small,x=0.5cm,y=0.5cm]']
    for i, ox in enumerate((0, 10)):
        s.append(r'\begin{scope}[shift={(%d,0)}]\draw[black!12] (-4,-3) grid (4,3); \draw[black!55] (-4,0) -- (4,0) (0,-3) -- (0,3);' % ox)
        if i == 0: s.append(r'\draw[acc,thick,domain=-4:4,samples=60] plot (\x,{0.15*\x*\x*\x-0.8*\x});')
        else: s.append(r'\draw[acc,thick] (0,0) circle (2);')
        if k >= 1 + i:
            s.append(r'\draw[amb,thick] (1,-3) -- (1,3);')
            if i == 0: s.append(r'\fill[amb] (1,-0.65) circle (3pt);')
            else: s.append(r'\fill[warn] (1,1.732) circle (3pt) (1,-1.732) circle (3pt);')
        s.append(r'\end{scope}')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_eigensch(k=3):
    w = math.pi / 11
    f = lambda t: 1 - 6 * math.cos(w * (t - 4))
    s = [r'\begin{tikzpicture}[font=\small,x=0.36cm,y=0.3cm]', r'\draw[black!12,xstep=3,ystep=2] (0,-6) grid (24,8); \draw[black!55,->] (0,0) -- (25,0) node[right,font=\scriptsize] {$t$ in h}; \draw[black!55,->] (0,-6) -- (0,8.8) node[above,font=\scriptsize] {$T(t)$ in °C};']
    s += [r'\node[below,font=\tiny,fill=white,inner sep=1pt,yshift=-2pt] at (%d,0) {%d};' % (t, t) for t in (6, 12, 18, 24)]
    s += [r'\node[left,font=\tiny] at (0,%d) {$%d$};' % (y, y) for y in (-4, 0, 4, 8)]
    s.append(r'\draw[acc,thick] ' + ' -- '.join('(%.2f,%.3f)' % (t / 5, f(t / 5)) for t in range(0, 121)) + ';')
    if k >= 1: s.append(r'\fill[amb] (15,7) circle (3pt) node[above,font=\scriptsize] {Hochpunkt $(15\,|\,7)$}; \fill[amb] (4,-5) circle (3pt) node[below,font=\scriptsize] {Tiefpunkt $(4\,|\,{-5})$};')
    if k >= 2: s.append(r'\fill[black!70] (9.5,1) circle (3pt) node[right,font=\scriptsize,xshift=2pt] {W} (20.5,1) circle (3pt) node[right,font=\scriptsize,xshift=2pt] {W};')
    if k >= 3:
        z = 4 + math.acos(1 / 6) / w
        s.append(r'\draw[acc,fill=white,thick] (%.3f,0) circle (2.6pt) (%.3f,0) circle (2.6pt);' % (z, 30 - z))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_schnitt(k=2):
    s = [r'\begin{tikzpicture}[font=\small,x=0.014cm,y=0.1cm]', r'\draw[black!12,xstep=100,ystep=10] (0,0) grid (500,50);',
         r'\draw[black!55,->] (0,0) -- (520,0) node[right] {$t$}; \draw[black!55,->] (0,0) -- (0,53);']
    for x in range(100, 501, 100): s.append(r'\node[below,font=\tiny] at (%d,0) {%d};' % (x, x))
    for y in range(10, 51, 10): s.append(r'\node[left,font=\tiny] at (0,%d) {%d};' % (y, y))
    s.append(r'\draw[acc,thick] (0,10) -- (500,35) node[right] {A}; \draw[black!70,thick] (0,0) -- (500,45) node[right] {B};')
    if k >= 2: s.append(r'\fill[amb] (250,22.5) circle (3pt) node[above left] {$(250\,|\,22{,}5)$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_tabgraph(k=2):
    D = [(0, 20), (1, 35), (2, 55), (3, 80), (4, 110)]
    s = [r'\begin{tikzpicture}[font=\small,x=1cm,y=0.03cm]', r'\draw[black!12,ystep=10] (0,0) grid (4.5,120);',
         r'\draw[black!55] (0,0) -- (4.6,0) node[right,font=\scriptsize] {Woche}; \draw[black!55] (0,0) -- (0,125) node[above,font=\scriptsize] {cm};']
    for x in range(5): s.append(r'\node[below,font=\scriptsize] at (%d,0) {%d};' % (x, x))
    for y in range(20, 121, 20): s.append(r'\node[left,font=\scriptsize] at (0,%d) {%d};' % (y, y))
    if k >= 2: s.append(r'\draw[acc,thick] ' + ' -- '.join('(%d,%d)' % d for d in D) + ';')
    if k >= 1: s.append(' '.join(r'\fill[amb] (%d,%d) circle (2.6pt);' % d for d in D))
    s.append(r'\node[anchor=west,font=\small] at (5.4,60) {\begin{tabular}{cc}\toprule Woche & Höhe in cm\\\midrule ' + r'\\'.join('%d & %d' % d for d in D) + r'\\\bottomrule\end{tabular}};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_ablesen(k=2):
    f = lambda t: 12 + 8 * math.sin(math.pi * (t - 9) / 12)
    s = [r'\begin{tikzpicture}[font=\small,x=0.42cm,y=0.18cm]', r'\draw[black!12,xstep=3,ystep=4] (0,0) grid (24,24);',
         r'\draw[black!55] (0,0) -- (24.6,0) node[right,font=\scriptsize] {$t$ in h}; \draw[black!55] (0,0) -- (0,25.5) node[above,font=\scriptsize] {$T$ in °C};']
    for x in range(0, 25, 3): s.append(r'\node[below,font=\scriptsize] at (%d,0) {%d};' % (x, x))
    for y in range(4, 25, 4): s.append(r'\node[left,font=\scriptsize] at (0,%d) {%d};' % (y, y))
    s.append(r'\draw[acc,thick] ' + ' -- '.join('(%.2f,%.3f)' % (t / 4, f(t / 4)) for t in range(97)) + ';')
    if k >= 1: s.append(r'\draw[amb,dashed,thick] (12,0) -- (12,%.3f) -- (0,%.3f); \fill[amb] (12,%.3f) circle (2.6pt) node[above left,font=\scriptsize] {$T(12)\approx 17{,}7$};' % (f(12), f(12), f(12)))
    if k >= 2: s.append(r'\draw[amb,dashed,thick] (0,16) -- (24,16); \fill[amb] (11,16) circle (2.6pt) (19,16) circle (2.6pt); \draw[amb,densely dotted] (11,16) -- (11,0) node[below=7pt,font=\scriptsize] {$\approx 11$} (19,16) -- (19,0) node[below=7pt,font=\scriptsize] {$\approx 19$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_modell(k=2):
    s = [r'\begin{tikzpicture}[font=\small,x=0.3cm,y=0.04cm]']
    if k >= 1: s.append(r'\fill[warn!8] (25,-30) rectangle (35,80);')
    s.append(r'\draw[black!12,xstep=5,ystep=10] (0,-30) grid (35,80); \draw[black!55] (0,0) -- (35.8,0) node[right,font=\scriptsize] {$t$ in Tagen}; \draw[black!55] (0,-30) -- (0,83) node[above,font=\scriptsize] {$M$ in mg};')
    for x in range(5, 36, 5): s.append(r'\node[below,font=\scriptsize] at (%d,0) {%d};' % (x, x))
    for y in range(-20, 81, 20): s.append(r'\node[left,font=\scriptsize] at (0,%d) {%d};' % (y, y))
    s.append(r'\draw[acc,very thick] (0,75) -- (25,0);')
    if k >= 1: s.append(r'\draw[warn,thick,dashed] (25,0) -- (35,-30); \node[warn,font=\scriptsize,align=center,fill=warn!8,inner sep=1pt] at (30,62) {Modell\\gilt nicht};')
    if k >= 2: s.append(r'\fill[warn] (30,-15) circle (2.6pt) node[left,font=\scriptsize] {$M(30)=-15$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_mehrvar(k=2):
    cyl = lambda cx, r, h, st: r'\draw[%s] (%.2f,%.2f) -- (%.2f,0) arc[start angle=180,end angle=360,x radius=%.2f,y radius=%.2f] -- (%.2f,%.2f); \draw[%s] (%.2f,%.2f) ellipse[x radius=%.2f,y radius=%.2f];' % (st, cx - r, h, cx - r, r, .28 * r, cx + r, h, st, cx, h, r, .28 * r)
    s = [r'\begin{tikzpicture}[font=\small]', cyl(0, .5, 1.2, 'black!60,thick'), r'\node[below=6pt] at (0,-.2) {vorher: $V$};']
    if k >= 1: s.append(cyl(4, 1.0, .6, 'acc,thick') + r'\node[below=6pt] at (4,-.3) {Radius $\cdot 2$, Höhe $\cdot\frac{1}{2}$};')
    if k >= 2: s.append(r'\node[amb!80!black,font=\bfseries] at (4,1.35) {$V\cdot 2^2\cdot\frac{1}{2}=2\,V$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

F = {'eindeutig': fig_eindeutig, 'eigensch': fig_eigensch, 'schnitt': fig_schnitt, 'tabgraph': fig_tabgraph, 'ablesen': fig_ablesen, 'modell': fig_modell, 'mehrvar': fig_mehrvar}
N = {'eindeutig': 2, 'eigensch': 3, 'schnitt': 2, 'tabgraph': 2, 'ablesen': 2, 'modell': 2, 'mehrvar': 2}

def FIG(fid, C):
    return F[fid]()

def ANIM(fid, C):
    f, n = F[fid], N[fid]
    return [f(k) for k in range(0, n + 1)] + [f(n)] * 2, 1

def EXTRA(fid, C):
    return ''
