# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft AN 4 (TikZ, wenige Farben)."""
from heftlib import num, de, esc

def simpson(f, a, b, n=200):
    if abs(b - a) < 1e-12: return 0.0
    h = (b - a) / n; s = f(a) + f(b)
    for i in range(1, n): s += (4 if i % 2 else 2) * f(a + i * h)
    return s * h / 3

def curve(g, a, b, X, Y, n=120):
    return ' -- '.join('(%.3f,%.3f)' % (X(a + (b - a) * k / n), Y(g(a + (b - a) * k / n))) for k in range(n + 1))

def axes(X, Y, w, y0, y1, xs, ys, xl='$x$', yl=''):
    s = []
    for x in xs: s.append(r'\draw[black!10] (%.3f,%.3f) -- (%.3f,%.3f); \node[below,font=\scriptsize] at (%.3f,%.3f) {$%s$};' % (X(x), Y(y0), X(x), Y(y1), X(x), Y(0), num(x)))
    for y in ys: s.append(r'\draw[black!10] (0,%.3f) -- (%.3f,%.3f); \node[left,font=\scriptsize] at (%.3f,%.3f) {$%s$};' % (Y(y), w, Y(y), X(0), Y(y), num(y)))
    s.append(r'\draw[->] (0,%.3f) -- (%.3f,%.3f) node[above left,font=\footnotesize] {%s}; \draw[->] (%.3f,%.3f) -- (%.3f,%.3f) node[below right,font=\footnotesize] {%s};' % (Y(0), w + .2, Y(0), xl, X(0), Y(y0), X(0), Y(y1) + .2, yl))
    return s

fs = lambda x: 0.3 * x * x + 0.5
def fig_streifen(n=5, w=9.6, ht=4.8):
    X = lambda x: w * (x + 0.2) / 5.6; Y = lambda y: ht * y / 8.5
    s = [r'\begin{tikzpicture}[font=\small]'] + axes(X, Y, w, 0, 8.5, [1, 2, 3, 4, 5], [2, 4, 6, 8])
    dx = 5 / n; U = O = 0
    for i in range(n):
        lo, hi = fs(i * dx), fs((i + 1) * dx); U += lo * dx; O += hi * dx
        s.append(r'\fill[amb!18] (%.3f,0) rectangle (%.3f,%.3f); \draw[amb!80,line width=.3pt] (%.3f,0) rectangle (%.3f,%.3f);' % (X(i * dx), X((i + 1) * dx), Y(hi), X(i * dx), X((i + 1) * dx), Y(hi)))
        s.append(r'\fill[acc!35] (%.3f,0) rectangle (%.3f,%.3f); \draw[acc,line width=.3pt] (%.3f,0) rectangle (%.3f,%.3f);' % (X(i * dx), X((i + 1) * dx), Y(lo), X(i * dx), X((i + 1) * dx), Y(lo)))
    s.append(r'\draw[black,line width=1.3pt] ' + curve(fs, 0, 5.1, X, Y) + ';')
    s.append(r'\node[anchor=north west,fill=white,draw=black!20,inner sep=4pt,align=left,font=\footnotesize] at (%.3f,%.3f) {$n=%d$\\{\color{acc}Untersumme $%s$}\\{\color{amb!85!black}Obersumme $%s$}\\Integral $%s$};' % (X(0.1), ht - .05, n, num(U, 3), num(O, 3), num(simpson(fs, 0, 5), 3)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

ff = lambda x: 0.3 * x * x - 1.2 * x + 2
FF = lambda x: 0.1 * x ** 3 - 0.6 * x * x + 2 * x
def fig_flaeche(a=1.0, b=4.0, w=9.6):
    X = lambda x: w * (x + 0.2) / 5.6
    Y1 = lambda y: 3.6 + 2.2 * y / 4.2; Y2 = lambda y: 2.8 * y / 8.2
    s = [r'\begin{tikzpicture}[font=\small]']
    for x in (1, 2, 3, 4, 5):
        s.append(r'\draw[black!10] (%.3f,%.3f) -- (%.3f,%.3f); \draw[black!10] (%.3f,0) -- (%.3f,%.3f);' % (X(x), Y1(0), X(x), Y1(4.2), X(x), X(x), Y2(8.2)))
        s.append(r'\node[below,font=\scriptsize] at (%.3f,%.3f) {$%d$}; \node[below,font=\scriptsize] at (%.3f,0) {$%d$};' % (X(x), Y1(0), x, X(x), x))
    s.append(r'\draw[->] (0,%.3f) -- (%.3f,%.3f) node[above left,font=\footnotesize] {$x$}; \draw[->] (%.3f,%.3f) -- (%.3f,%.3f) node[below right,font=\footnotesize] {$f$};' % (Y1(0), w + .2, Y1(0), X(0), Y1(0), X(0), Y1(4.3)))
    s.append(r'\draw[->] (0,0) -- (%.3f,0) node[above left,font=\footnotesize] {$x$}; \draw[->] (%.3f,0) -- (%.3f,%.3f) node[below right,font=\footnotesize] {$F$};' % (w + .2, X(0), X(0), Y2(8.3)))
    s.append(r'\fill[acc!25] (%.3f,%.3f) -- %s -- (%.3f,%.3f) -- cycle;' % (X(a), Y1(0), curve(ff, a, b, X, Y1, 60), X(b), Y1(0)))
    s.append(r'\draw[acc,line width=1.3pt] ' + curve(ff, 0, 5, X, Y1) + ';')
    s.append(r'\draw[amb,line width=1.3pt] ' + curve(FF, 0, 5, X, Y2) + ';')
    for x, l in ((a, 'a'), (b, 'b')):
        s.append(r'\draw[black!45,dashed] (%.3f,%.3f) -- (%.3f,%.3f); \fill (%.3f,%.3f) circle (2pt); \node[below,font=\footnotesize] at (%.3f,%.3f) {$%s$};' % (X(x), Y1(0), X(x), Y2(FF(x)), X(x), Y2(FF(x)), X(x), Y1(0) - .28, l))
    xr = X(b) + .35
    s.append(r'\draw[black!45,dashed] (%.3f,%.3f) -- (%.3f,%.3f); \draw[thick] (%.3f,%.3f) -- (%.3f,%.3f) -- (%.3f,%.3f) -- (%.3f,%.3f);' % (X(a), Y2(FF(a)), xr, Y2(FF(a)), xr - .12, Y2(FF(a)), xr, Y2(FF(a)), xr, Y2(FF(b)), xr - .12, Y2(FF(b))))
    s.append(r'\node[right,font=\footnotesize,align=left] at (%.3f,%.3f) {$F(b)-F(a)=%s$\\$=$ Fläche oben};' % (xr, (Y2(FF(a)) + Y2(FF(b))) / 2, num(FF(b) - FF(a), 3)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

fp = lambda x: 0.12 * x * (x - 2) * (x - 5) * (x - 7)
def fig_pendel(b=7.0, w=9.6, ht=4.6):
    X = lambda x: w * (x + 0.3) / 8.1; Y = lambda y: ht * (y + 4.2) / 11
    s = [r'\begin{tikzpicture}[font=\small]'] + axes(X, Y, w, -4.2, 6.8, [1, 2, 3, 4, 5, 6, 7], [-4, -2, 2, 4, 6])
    for (u, v, c) in ((0, 2, 'black!25'), (2, 5, 'acc!30'), (5, 7, 'black!25')):
        hi = min(v, b)
        if hi > u: s.append(r'\fill[%s] (%.3f,%.3f) -- %s -- (%.3f,%.3f) -- cycle;' % (c, X(u), Y(0), curve(fp, u, hi, X, Y, 50), X(hi), Y(0)))
    if b > 7: s.append(r'\fill[acc!30] (%.3f,%.3f) -- %s -- (%.3f,%.3f) -- cycle;' % (X(7), Y(0), curve(fp, 7, b, X, Y, 20), X(b), Y(0)))
    s.append(r'\draw[black,line width=1.3pt] ' + curve(fp, 0, 7.6, X, Y) + ';')
    s.append(r'\draw[amb!85!black,thick] (%.3f,%.3f) -- (%.3f,%.3f) node[above,font=\footnotesize] {$b$};' % (X(b), Y(-4.2), X(b), Y(6.8)))
    I = simpson(fp, 0, b, 400); A = simpson(lambda x: abs(fp(x)), 0, b, 400)
    s.append(r'\node[anchor=north west,fill=white,draw=black!20,inner sep=4pt,align=left,font=\footnotesize] at (%.3f,%.3f) {hell: zählt positiv\\grau: zählt negativ\\Integral $%s$\\Flächeninhalt $%s$};' % (X(0.1), ht - .05, num(I, 2), num(A, 2)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

rt = lambda x: 50 - 10 * x; Wt = lambda x: 200 + 50 * x - 5 * x * x
def fig_teich(t=8.0, w=9.6):
    X = lambda x: w * (x + 0.2) / 8.6
    Y1 = lambda y: 3.6 + 2.2 * (y + 35) / 95; Y2 = lambda y: 2.8 * (y - 150) / 190
    s = [r'\begin{tikzpicture}[font=\small]']
    for x in range(1, 9):
        s.append(r'\draw[black!10] (%.3f,3.6) -- (%.3f,5.8); \draw[black!10] (%.3f,0) -- (%.3f,2.8);' % (X(x), X(x), X(x), X(x)))
        s.append(r'\node[below,font=\scriptsize] at (%.3f,%.3f) {$%d$}; \node[below,font=\scriptsize] at (%.3f,0) {$%d$};' % (X(x), Y1(0), x, X(x), x))
    for y in (-25, 25, 50): s.append(r'\node[left,font=\scriptsize] at (%.3f,%.3f) {$%d$};' % (X(0), Y1(y), y))
    for y in (200, 250, 300): s.append(r'\node[left,font=\scriptsize] at (%.3f,%.3f) {$%d$}; \draw[black!10] (0,%.3f) -- (%.3f,%.3f);' % (X(0), Y2(y), y, Y2(y), w, Y2(y)))
    s.append(r'\draw[->] (0,%.3f) -- (%.3f,%.3f) node[above left,font=\footnotesize] {$t$ in min}; \draw[->] (%.3f,3.6) -- (%.3f,5.9) node[below right,font=\footnotesize] {$r(t)$ in L/min};' % (Y1(0), w + .2, Y1(0), X(0), X(0)))
    s.append(r'\draw[->] (0,0) -- (%.3f,0) node[above left,font=\footnotesize] {$t$ in min}; \draw[->] (%.3f,0) -- (%.3f,2.9) node[below right,font=\footnotesize] {$W(t)$ in L};' % (w + .2, X(0), X(0)))
    if t > 0:
        u = min(t, 5); s.append(r'\fill[acc!25] (%.3f,%.3f) -- %s -- (%.3f,%.3f) -- cycle;' % (X(0), Y1(0), curve(rt, 0, u, X, Y1, 20), X(u), Y1(0)))
    if t > 5: s.append(r'\fill[black!20] (%.3f,%.3f) -- %s -- (%.3f,%.3f) -- cycle;' % (X(5), Y1(0), curve(rt, 5, t, X, Y1, 20), X(t), Y1(0)))
    s.append(r'\draw[acc,line width=1.3pt] ' + curve(rt, 0, 8, X, Y1) + ';')
    s.append(r'\draw[amb!50,dashed] ' + curve(Wt, 0, 8, X, Y2) + ';')
    if t > 0.01: s.append(r'\draw[amb,line width=1.4pt] ' + curve(Wt, 0, t, X, Y2, 60) + r'; \fill[amb] (%.3f,%.3f) circle (2.4pt);' % (X(t), Y2(Wt(t))))
    s.append(r'\draw[black!40,dashed] (%.3f,0) -- (%.3f,5.8);' % (X(t), X(t)))
    s.append(r'\node[anchor=north east,fill=white,draw=black!20,inner sep=4pt,align=left,font=\footnotesize] at (%.3f,2.75) {$t=%s$: $\int_0^{t} r=%s$ L\\$W(t)=200+%s=%s$ L};' % (w, num(t, 1), num(Wt(t) - 200, 1), num(Wt(t) - 200, 1), num(Wt(t), 1)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def FIG(fid, C):
    return {'streifen': fig_streifen, 'flaeche': fig_flaeche, 'pendel': fig_pendel, 'teich': fig_teich}[fid]()

def ANIM(fid, C):
    if fid == 'streifen': return [fig_streifen(n) for n in (1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 22, 26, 30, 35, 40)] + [fig_streifen(5)] * 4, 3
    if fid == 'flaeche': return [fig_flaeche(1.0, 1.15 + 3.85 * k / 20) for k in range(21)] + [fig_flaeche()] * 4, 6
    if fid == 'pendel': return [fig_pendel(0.2 + 7.3 * k / 30) for k in range(31)] + [fig_pendel()] * 4, 6
    return [fig_teich(0.1 + 7.9 * k / 30) for k in range(31)] + [fig_teich()] * 4, 6

def EXTRA(fid, C):
    return ''
