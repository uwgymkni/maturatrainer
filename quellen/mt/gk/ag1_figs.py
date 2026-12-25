# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft AG 1 (TikZ)."""

def fig_mengen(k=5):
    S = [r'\mathbb{N}', r'\mathbb{Z}', r'\mathbb{Q}', r'\mathbb{R}', r'\mathbb{C}']
    R = [3.2, 4.8, 6.4, 8.0, 9.6]
    Z = [[r'$\frac{20}{5}$', '$0$'], [r'$-\sqrt{169}$'], [r'$1{,}\overline{4}$', r'$-0{,}75$'], [r'$\sqrt{7}$', r'$\frac{\pi}{4}$'], [r'$2i$']]
    s = [r'\begin{tikzpicture}[font=\small]']
    for j in range(4, -1, -1):
        x, y = j * 0.15, -j * 0.45
        s.append(r'\draw[acc,rounded corners=6pt,fill=acc!%d] (%.2f,%.2f) rectangle (%.2f,%.2f); \node[anchor=north west,text=acc] at (%.2f,%.2f) {$%s$};' % (3 + 2 * (4 - j), x, y, R[j], -4.3 + j * 0.1, x + .05, y - .05, S[j]))
    for j in range(min(k, 5)):
        x0 = 0.9 if j == 0 else R[j - 1] + 0.25
        for i, z in enumerate(Z[j]):
            s.append(r'\node[anchor=west] at (%.2f,%.2f) {%s};' % (x0, -j * 0.45 - 0.9 - i * 0.6, z))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_defm(k=4):
    rows = [(r'\sqrt{x}-1', 'c', 0), (r'\sqrt{x-1}', 'c', 1), (r'\frac{x}{x-1}', 'n', 1), (r'\frac{x}{-x-1}', 'n', -1)]
    s = [r'\begin{tikzpicture}[font=\small,x=0.6cm]']
    for i, (t, typ, a) in enumerate(rows[:max(k, 1)]):
        y = -i * 0.9
        s.append(r'\node[anchor=east] at (-5.6,%.2f) {$%s$};' % (y, t))
        if typ == 'c':
            s.append(r'\draw[acc,line width=3pt] (%d,%.2f) -- (5,%.2f); \fill[acc] (%d,%.2f) circle (3pt);' % (a, y, y, a, y))
        else:
            s.append(r'\draw[acc,line width=3pt] (-5,%.2f) -- (5,%.2f); \filldraw[fill=white,draw=acc,thick] (%d,%.2f) circle (3pt);' % (y, y, a, y))
        s.append(r'\draw[black!60] (-5.2,%.2f) -- (5.2,%.2f);' % (y, y))
    for x in range(-5, 6): s.append(r'\node[font=\scriptsize] at (%d,%.2f) {%d};' % (x, -len(rows[:max(k, 1)]) * 0.9 + .3, x))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

F = {'mengen': fig_mengen, 'defm': fig_defm}
N = {'mengen': 5, 'defm': 4}

def FIG(fid, C):
    return F[fid]()

def ANIM(fid, C):
    f, n = F[fid], N[fid]
    return [f(k) for k in range(1, n + 1)] + [f(n)] * 2, 1

def EXTRA(fid, C):
    return ''
