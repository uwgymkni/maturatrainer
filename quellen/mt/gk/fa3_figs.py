# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft FA 3 (TikZ)."""
def fig_potenz(k=5):
    ex = [(r'x^2', r'\x*\x', -2, 2), (r'x^3', r'\x*\x*\x', -1.6, 1.6), (r'x^{-1}', r'1/\x', None, None), (r'x^{-2}', r'1/(\x*\x)', None, None), (r'\sqrt{x}', r'sqrt(\x)', 0, 2.5)]
    s = [r'\begin{tikzpicture}[font=\small,x=0.42cm,y=0.42cm]']
    for i, (lab, fx, a, b) in enumerate(ex[:max(k, 1)]):
        ox = i * 6.4
        s.append(r'\begin{scope}[shift={(%.1f,0)}]\draw[black!40] (-2.8,0) -- (2.8,0) (0,-2.8) -- (0,2.8); \clip (-2.8,-2.8) rectangle (2.8,2.8);' % ox)
        if a is None:
            s.append(r'\draw[acc,thick,domain=0.2:2.8,samples=50] plot (\x,{%s}); \draw[acc,thick,domain=-2.8:-0.2,samples=50] plot (\x,{%s});' % (fx, fx))
        else:
            s.append(r'\draw[acc,thick,domain=%g:%g,samples=60] plot (\x,{%s});' % (a, b, fx))
        s.append(r'\end{scope}\node at (%.1f,-3.4) {$%s$};' % (ox, lab))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_potab(k=2):
    s = [r'\begin{tikzpicture}[font=\small,x=0.75cm,y=0.75cm]', r'\draw[black!12] (-4,-2) grid (4,4); \draw[black!55] (-4,0) -- (4,0) node[right] {$x$} (0,-2) -- (0,4);']
    for x in (-3, -2, -1, 1, 2, 3): s.append(r'\node[below,font=\scriptsize] at (%d,0) {%d};' % (x, x))
    for y in (-1, 1, 2, 3): s.append(r'\node[left,font=\scriptsize] at (0,%d) {%d};' % (y, y))
    s.append(r'\begin{scope}\clip (-4,-2) rectangle (4,4);')
    pl = lambda f, st: r'\draw[%s,domain=0.3:4,samples=60] plot (\x,{%s}); \draw[%s,domain=-4:-0.3,samples=60] plot (\x,{%s});' % (st, f, st, f)
    s.append(pl(r'1/(\x*\x)', 'black!45,dashed'))
    if k >= 1: s.append(pl(r'2/(\x*\x)', 'black!70' if k >= 2 else 'acc,thick'))
    if k >= 2: s.append(r'\draw[amb,thick,dashed] (-4,-1) -- (4,-1);' + pl(r'2/(\x*\x)-1', 'acc,thick'))
    s.append(r'\end{scope}')
    lab = [r'$\frac{1}{x^2}$ gestrichelt', r'$\frac{2}{x^2}$', r'$\frac{2}{x^2}-1$, Asymptote $y=-1$']
    s.append(r'\node[right,font=\scriptsize,align=left] at (4.3,2.5) {%s};' % r'\\'.join(lab[:k + 1]))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_hyperbel(k=3):
    s = [r'\begin{tikzpicture}[font=\small,x=0.7cm,y=0.22cm]', r'\draw[black!12,xstep=1,ystep=2] (0,0) grid (8,14);',
         r'\draw[black!55] (0,0) -- (8.4,0) node[right] {$x$} (0,0) -- (0,14.6) node[above] {$f(x)$};']
    for x in range(1, 9): s.append(r'\node[below,font=\scriptsize] at (%d,0) {%d};' % (x, x))
    for y in range(2, 15, 4): s.append(r'\node[left,font=\scriptsize] at (0,%d) {%d};' % (y, y))
    for i, (x, op) in enumerate(((2, 22), (4, 14), (6, 8))):
        if k >= i + 1: s.append(r'\fill[amb!%d] (0,0) rectangle (%d,%.3f); \draw[amb] (0,0) rectangle (%d,%.3f); \node[font=\scriptsize,right,fill=white,inner sep=1pt] at (%.1f,%.3f) {$%d\cdot %d=12$};' % (op, x, 12 / x, x, 12 / x, x + .15, 12 / x + .4, x, 12 // x))
    s.append(r'\draw[acc,thick,domain=0.86:8,samples=80] plot (\x,{12/\x}); \node[right,font=\scriptsize] at (1.15,12.4) {$f(x)=\frac{12}{x}$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

F = {'potenz': fig_potenz, 'potab': fig_potab, 'hyperbel': fig_hyperbel}
N = {'potab': 2, 'hyperbel': 3}
def FIG(fid, C): return F[fid]()
def ANIM(fid, C):
    if fid in N: return [F[fid](k) for k in range(N[fid] + 1)] + [F[fid]()] * 2, 1
    return [fig_potenz(k) for k in range(1, 6)] + [fig_potenz()] * 2, 1
def EXTRA(fid, C): return ''
