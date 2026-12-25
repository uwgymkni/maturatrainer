# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft FA 4 (TikZ)."""

def _poly(rs, x):
    v = 1.0
    for r in rs: v *= (x - r)
    return v

def _plot(rs, x0, x1, scale, col='acc', n=80):
    pts = []
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        pts.append('(%.3f,%.3f)' % (x, max(-2.2, min(2.2, _poly(rs, x) * scale))))
    return r'\draw[%s,thick] ' % col + ' -- '.join(pts) + ';'

def fig_grad(k=4):
    ex = [(2, [-1.2, 1.2], .8), (3, [-1.5, 0, 1.4], .5), (4, [-1.6, -.6, .7, 1.6], .45), (5, [-1.8, -1, 0, 1, 1.8], .25)]
    s = [r'\begin{tikzpicture}[font=\small,x=0.55cm,y=0.55cm]']
    for i, (n, rs, sc) in enumerate(ex[:max(k, 1)]):
        ox = i * 6
        s.append(r'\begin{scope}[shift={(%d,0)}]\draw[black!40] (-2.4,0) -- (2.4,0); \clip (-2.4,-2.3) rectangle (2.4,2.3);' % ox)
        s.append(_plot(rs, -2.3, 2.3, sc))
        s.append(r'\end{scope}\node[font=\scriptsize] at (%d,-2.8) {Grad %d (%s)};' % (ox, n, 'gerade' if n % 2 == 0 else 'ungerade'))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_argument(k=2):
    f = lambda x: 0.5 * x * x - 3 * x + 2
    s = [r'\begin{tikzpicture}[x=0.6cm,y=0.3cm,font=\small]', r'\draw[black!12] (-2,-4) grid (7,9);',
         r'\draw[black!55,->] (-2,0) -- (7.3,0) node[right,font=\scriptsize] {$x$}; \draw[black!55,->] (0,-4) -- (0,9.3);']
    s.append(r'\begin{scope}\clip (-2,-4) rectangle (7,9);\draw[acc,thick] ' + ' -- '.join('(%.2f,%.3f)' % (x / 20, f(x / 20)) for x in range(-40, 141)) + r';\end{scope}')
    if k >= 1: s.append(r'\draw[black!70,thick] (-2,2) -- (7,2) node[pos=.56,above,font=\scriptsize,fill=white,inner sep=1.5pt,yshift=1pt] {$y=2$};')
    if k >= 2: s.append(r'\fill[amb] (0,2) circle (3pt) (6,2) circle (3pt); \draw[amb,dashed] (3,-4) -- (3,9) (6,2) -- (6,0); \node[amb,below,font=\scriptsize] at (6,0) {6};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def _d(p):
    return [a * (i + 1) for i, a in enumerate(p[1:])]

def _ev(p, x):
    r = 0
    for a in reversed(p): r = r * x + a
    return r

def fig_new(k=3):
    rs = [-2.6, -1, 0.8, 2.4]
    p = [1]
    for r in rs:
        q = [0] * (len(p) + 1)
        for i, a in enumerate(p):
            q[i] -= r * a; q[i + 1] += a
        p = q
    ps = [p, _d(p), _d(_d(p))]; labs = ['f', "f'", "f''"]; cols = ['acc', 'amb', 'black!70']
    s = [r'\begin{tikzpicture}[font=\small,x=1.3cm,y=1cm]']
    for j in range(min(k, 3)):
        q = ps[j]; M = max(abs(_ev(q, -3.2 + 6.4 * i / 100)) for i in range(101)); oy = -j * 2.1
        s.append(r'\draw[black!40] (-3.2,%.2f) -- (3.2,%.2f); \node[left] at (-3.2,%.2f) {$%s$};' % (oy, oy, oy, labs[j]))
        s.append(r'\draw[%s,thick] ' % cols[j] + ' -- '.join('(%.3f,%.3f)' % (-3.2 + 6.4 * i / 100, oy + 0.85 * _ev(q, -3.2 + 6.4 * i / 100) / M) for i in range(101)) + ';')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

F = {'grad': fig_grad, 'argument': fig_argument, 'new': fig_new}
N = {'grad': 4, 'argument': 2, 'new': 3}

def FIG(fid, C):
    return F[fid]()

def ANIM(fid, C):
    f, n = F[fid], N[fid]
    return [f(k) for k in range(1, n + 1)] + [f(n)] * 2, 1

def EXTRA(fid, C):
    return ''
