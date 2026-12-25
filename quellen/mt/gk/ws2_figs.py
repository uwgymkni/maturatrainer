# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft WS 2 (TikZ, wenige Farben)."""
import math, random
from heftlib import num

def fig_grundraum(k=36):
    s = [r'\begin{tikzpicture}[font=\scriptsize,x=0.62cm,y=0.5cm]']
    cnt = 0
    for a in range(1, 7):
        s.append(r'\node at (%d,0.2) {%d}; \node at (-0.3,%d) {%d};' % (a, a, -a, a))
        for b in range(1, 7):
            idx = (a - 1) * 6 + b
            on = a + b == 7 and idx <= k
            if on: cnt += 1
            s.append(r'\draw[%s] (%.2f,%.2f) rectangle (%.2f,%.2f); \node%s at (%d,%d) {%d|%d};' % ('amb,fill=amb!25,line width=.9pt' if on else 'black!25', b - .45, -a - .42, b + .45, -a + .42, '[text=black!45]' if not on else '', b, -a, a, b))
    s.append(r'\node[anchor=west,font=\small] at (7,-2.5) {Augensumme 7};\node[anchor=west,font=\small] at (7,-3.5) {$P=\frac{6}{36}=\frac{1}{6}$};')
    s.append(r'\node[font=\scriptsize] at (3.5,0.9) {2.\ Würfel}; \node[font=\scriptsize,rotate=90] at (-1,-3.5) {1.\ Würfel};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

RND = random.Random(7); SEQ = [1 if RND.random() < 0.62 else 0 for _ in range(1000)]
def fig_haeufig(N=1000):
    W, H = 10.0, 3.6
    X = lambda k: W * math.log(k + 1) / math.log(1001); Y = lambda v: H * v
    s = [r'\begin{tikzpicture}[font=\small]']
    for v in (0, .25, .5, .75, 1):
        s.append(r'\draw[black!10] (0,%.2f) -- (%.2f,%.2f); \node[left,font=\scriptsize] at (0,%.2f) {%s};' % (Y(v), W, Y(v), Y(v), num(v, 2)))
    for k in (1, 10, 100, 1000):
        s.append(r'\node[below,font=\scriptsize] at (%.2f,0) {%d};' % (X(k), k))
    s.append(r'\draw[->] (0,0) -- (%.2f,0) node[right,font=\scriptsize] {$n$};' % (W + .2))
    c = 0; pts = []
    for i in range(N):
        c += SEQ[i]
        if i < 60 or i % 8 == 0 or i == N - 1: pts.append('(%.3f,%.3f)' % (X(i + 1), Y(c / (i + 1))))
    if len(pts) > 1: s.append(r'\draw[acc,line width=.9pt] ' + ' -- '.join(pts) + ';')
    s.append(r'\node[anchor=north east,fill=white,draw=black!20,inner sep=3pt,font=\footnotesize] at (%.2f,%.2f) {$n=%d$: $h=%s$};' % (W, Y(.32), N, num(c / N, 3)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_baum(step=4):
    s = [r'\begin{tikzpicture}[font=\small,x=1.6cm,y=0.9cm]', r'\fill (0,0) circle (2pt);']
    nodes = {'r': (2, 1.5, '4/6'), 'b': (2, -1.5, '2/6')}
    leaves = {'rr': (4, 2.3, '3/5'), 'rb': (4, 0.8, '2/5'), 'br': (4, -0.8, '4/5'), 'bb': (4, -2.3, '1/5')}
    hl = {'rr', 'bb'}
    for a, (x, y, t) in nodes.items():
        hi = step >= 1
        s.append(r'\draw[%s] (0,0) -- (%d,%.1f) node[midway,%s,font=\scriptsize] {$%s$};' % ('amb,line width=1.2pt' if hi else 'black!60', x, y, 'above' if y > 0 else 'below', t.replace('/', '}{').join(['\\frac{', '}'])))
        s.append(r'\fill[%s] (%d,%.1f) circle (4pt);' % ('red!65' if a == 'r' else 'blue!55', x, y))
    for ab, (x, y, t) in leaves.items():
        a = ab[0]; hi = ab in hl and step >= 2
        s.append(r'\draw[%s] (%d,%.1f) -- (%d,%.1f) node[midway,above,font=\scriptsize] {$%s$};' % ('amb,line width=1.2pt' if hi else 'black!45', nodes[a][0], nodes[a][1], x, y, t.replace('/', '}{').join(['\\frac{', '}'])))
        s.append(r'\fill[%s] (%d,%.1f) circle (3.5pt); \node[right] at (%.1f,%.1f) {%s};' % ('red!65' if ab[1] == 'r' else 'blue!55', x, y, x + .1, y, ab.upper()))
    if step >= 3:
        s.append(r'\node[anchor=west] at (4.7,0) {$\frac{4}{6}\cdot\frac{3}{5}+\frac{2}{6}\cdot\frac{1}{5}=\frac{7}{15}$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

COMBS = [(i, j) for i in range(5) for j in range(i + 1, 5)]
def fig_binko(m=10):
    s = [r'\begin{tikzpicture}[font=\scriptsize,x=0.42cm,y=0.42cm]']
    for r, (i, j) in enumerate(COMBS[:m]):
        col, row = r % 2, r // 2
        for p in range(5):
            on = p in (i, j)
            s.append(r'\draw[%s] (%.1f,%.1f) rectangle +(0.85,0.85);' % ('amb,fill=amb!30' if on else 'acc!60,fill=acc!6', col * 7 + p, -row * 1.3))
    s.append(r'\node[anchor=west,font=\small] at (15,-2.5) {$\binom{5}{2}=%d$};' % 10)
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def FIG(fid, C):
    return {'grundraum': fig_grundraum, 'haeufig': fig_haeufig, 'baum': fig_baum, 'binko': fig_binko}[fid]()

def ANIM(fid, C):
    if fid == 'grundraum': return [fig_grundraum(k) for k in range(0, 37, 3)] + [fig_grundraum()] * 3, 3
    if fid == 'haeufig': return [fig_haeufig(n) for n in (2, 4, 8, 15, 25, 40, 60, 100, 150, 250, 400, 600, 800, 1000)] + [fig_haeufig()] * 3, 3
    if fid == 'baum': return [fig_baum(k) for k in (0, 1, 2, 3)] + [fig_baum()] * 2, 1
    return [fig_binko(m) for m in range(1, 11)] + [fig_binko()] * 3, 2

def EXTRA(fid, C):
    return ''
