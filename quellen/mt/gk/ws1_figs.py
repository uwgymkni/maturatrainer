# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft WS 1 (TikZ, wenige Farben: Schwarz, acc für Daten, amb für den Fokus)."""
from heftlib import num

BOX = [121, 123, 124, 124, 125, 125, 127, 127, 128, 128, 128, 130, 131, 131, 132, 132, 134, 137, 139, 144]

def fig_boxplot(hl=None):
    X = lambda v: (v - 116) / (148 - 116) * 10.0
    s = [r'\begin{tikzpicture}[font=\small]']
    for v in range(116, 149, 2):
        s.append(r'\draw[black!50] (%.3f,0) -- (%.3f,%s);' % (X(v), X(v), '-0.12' if v % 4 == 0 else '-0.07'))
        if v % 4 == 0: s.append(r'\node[below,font=\scriptsize] at (%.3f,-0.12) {%d};' % (X(v), v))
    s.append(r'\draw[black!60] (0,0) -- (10,0) node[right,font=\scriptsize] {cm};')
    y = 1.1; h = 0.45
    col = lambda k: 'amb,line width=1.6pt' if hl == k else 'acc,line width=.9pt'
    s.append(r'\draw[%s,fill=%s] (%.3f,%.2f) rectangle (%.3f,%.2f);' % (col('box'), 'amb!18' if hl == 'box' else 'acc!8', X(125), y - h, X(132), y + h))
    s.append(r'\draw[%s] (%.3f,%.2f) -- (%.3f,%.2f); \draw[%s] (%.3f,%.2f) -- (%.3f,%.2f);' % (col('rng'), X(121), y, X(125), y, col('rng'), X(132), y, X(144), y))
    for k, v, hh in (('min', 121, .25), ('q1', 125, h), ('med', 128, h), ('q3', 132, h), ('max', 144, .25)):
        s.append(r'\draw[%s] (%.3f,%.2f) -- (%.3f,%.2f);' % (col(k), X(v), y - hh, X(v), y + hh))
    lab = {'min': (121, r'$\min=121$'), 'q1': (125, r'$q_1=125$'), 'med': (128, r'$\tilde{x}=128$'), 'q3': (132, r'$q_3=132$'), 'max': (144, r'$\max=144$')}
    if hl is None:
        for k, (v, t) in lab.items(): s.append(r'\node[%s,font=\scriptsize] at (%.3f,%.2f) {%s};' % ('below' if k == 'med' else 'above', X(v), (y - h) if k == 'med' else y + h + (.02 if k not in ('min', 'max') else -.18), t))
    elif hl in lab:
        v, t = lab[hl]; s.append(r'\node[above,font=\scriptsize,text=amb!80!black] at (%.3f,%.2f) {%s};' % (X(v), y + h, t))
    elif hl == 'box':
        s.append(r'\node[above,font=\scriptsize,text=amb!80!black] at (%.3f,%.2f) {mittlere Hälfte};' % (X(128.5), y + h))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_achse(b=0.0):
    D = [('2023', 1020), ('2024', 1060), ('2025', 1110)]; top = 1150
    Y = lambda v: (v - b) / (top - b) * 3.2
    s = [r'\begin{tikzpicture}[font=\small]']
    step = 200 if b < 500 else 25
    v = int(-(-b // step) * step)
    while v <= top:
        s.append(r'\draw[black!12] (0,%.3f) -- (6.4,%.3f); \node[left,font=\scriptsize] at (0,%.3f) {%s};' % (Y(v), Y(v), Y(v), num(v, 0)))
        v += step
    for i, (t, w) in enumerate(D):
        x = 1.2 + i * 2
        s.append(r'\fill[acc!55] (%.2f,0) rectangle (%.2f,%.3f); \node[below,font=\scriptsize] at (%.2f,0) {%s};' % (x - .45, x + .45, Y(w), x, t))
    s.append(r'\draw[black!60] (0,0) -- (6.4,0); \draw[black!60] (0,0) -- (0,3.35);')
    if b > 0: s.append(r'\draw[amb,line width=1pt] (-.12,.05) -- (.12,.15) (-.12,.15) -- (.12,.25);')
    r = Y(1110) / Y(1020)
    s.append(r'\draw[amb,line width=1pt] (5.85,0) -- (5.85,%.3f) node[midway,right,font=\scriptsize,text=amb!80!black] {$%s\times$};' % (Y(1110), num(r, 1)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_kennzahlen(last=16):
    V = [2, 4, 5, 5, 7, 8, 9, 11, 12, last]
    X = lambda v: v * 0.25
    mean = sum(V) / len(V); md = (V[4] + V[5]) / 2
    s = [r'\begin{tikzpicture}[font=\small]']
    for v in range(0, 41):
        s.append(r'\draw[black!50] (%.2f,0) -- (%.2f,%s);' % (X(v), X(v), '-0.12' if v % 5 == 0 else '-0.06'))
        if v % 5 == 0: s.append(r'\node[below,font=\scriptsize] at (%.2f,-0.12) {%d};' % (X(v), v))
    s.append(r'\draw[black!60] (0,0) -- (10,0);')
    cnt = {}
    for v in V:
        cnt[v] = cnt.get(v, 0) + 1
        s.append(r'\fill[acc] (%.2f,%.2f) circle (0.1);' % (X(v), 0.18 + (cnt[v] - 1) * 0.24))
    s.append(r'\draw[amb,line width=1.2pt] (%.3f,0) -- (%.3f,1.35) node[above right,font=\scriptsize,text=amb!80!black] {$\bar{x}=%s$};' % (X(mean), X(mean), num(mean, 1)))
    s.append(r'\draw[black!70,dashed] (%.3f,0) -- (%.3f,0.95) node[above left,font=\scriptsize] {$\tilde{x}=%s$};' % (X(md), X(md), num(md, 1)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_gewogen(n1=18, n2=12, m=0.0):
    m1, m2 = 32, 27
    g = (n1 * m1 + n2 * m2) / (n1 + n2)
    N = n1 + n2
    Y = lambda v: 0.5 + (v - 20) * 0.25 if v >= 20 else v * 0.5 / 20
    w = (10 - 0.3) / N
    bw = w * 0.74
    s = [r'\begin{tikzpicture}[font=\small]']
    for v in (0, 20, 25, 30, 35):
        s.append(r'\draw[black!%d] (0,%.3f) -- (10,%.3f); \node[left,font=\scriptsize] at (0,%.3f) {%d};' % (60 if v == 0 else 12, Y(v), Y(v), Y(v), v))
    for i in range(N):
        gr = i < n1
        v0 = m1 if gr else m2
        h = v0 + (g - v0) * m
        x = i * w + (0 if gr else 0.3) + (w - bw) / 2
        lo = min(h, g)
        s.append(r'\fill[%s] (%.3f,0) rectangle (%.3f,%.3f);' % ('acc!80' if gr else 'acc!35', x, x + bw, Y(lo)))
        if h > g + 1e-6:
            s.append(r'\fill[amb] (%.3f,%.3f) rectangle (%.3f,%.3f);' % (x, Y(g), x + bw, Y(h)))
        if h < g - 1e-6:
            s.append(r'\draw[amb,dashed,fill=amb!10] (%.3f,%.3f) rectangle (%.3f,%.3f);' % (x, Y(h), x + bw, Y(g)))
    s.append(r'\fill[white] (-.25,.3) rectangle (10,.4); \draw[black!60] (-.25,.27) -- (-.1,.37) (-.25,.37) -- (-.1,.47);')
    s.append(r'\draw[black!45,dashed] (0,%.3f) -- (10.2,%.3f) node[right,font=\scriptsize,yshift=-5pt] {29,5 (falsch)};' % (Y(29.5), Y(29.5)))
    s.append(r'\draw[amb,line width=1.2pt] (0,%.3f) -- (10.2,%.3f) node[right,font=\scriptsize,text=amb!80!black,yshift=5pt] {$\bar{x}=%s$};' % (Y(g), Y(g), num(g, 2)))
    s.append(r'\node[below right,font=\scriptsize] at (0,0) {%d Schülerinnen, Mittel 32};' % n1)
    s.append(r'\node[below left,font=\scriptsize] at (10,0) {%d Schüler, Mittel 27};' % n2)
    if m < .5:
        s.append(r'\node[above right,font=\scriptsize,text=amb!80!black] at (0,%.3f) {$%d\cdot %s=%s$ Punkte zu viel};' % (Y(35), n1, num(m1 - g, 2), num(n1 * (m1 - g), 1)))
        s.append(r'\node[above left,font=\scriptsize,text=amb!80!black] at (10,%.3f) {$%d\cdot %s=%s$ Punkte fehlen};' % (Y(35), n2, num(g - m2, 2), num(n2 * (g - m2), 1)))
    else:
        s.append(r'\node[above,font=\scriptsize,text=amb!80!black] at (5,%.3f) {Gerecht verteilt: jede Person %s Punkte};' % (Y(35), num(g, 2)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

HD = [14, 14, 15, 15, 15, 17, 21, 21, 21, 21, 21, 22, 22, 27, 27, 31, 31, 31, 32, 39]
HK = [(10, 20), (20, 25), (25, 40)]

def fig_histo(mode='flaeche', hl=None):
    cnt = [sum(1 for v in HD if a <= v < b) for a, b in HK]
    hs = [n if mode == 'hoehe' else n / (b - a) for n, (a, b) in zip(cnt, HK)]
    ymax = 8 if mode == 'hoehe' else 1.6
    X = lambda v: (v - 10) / 30 * 10.0
    Y = lambda v: v / ymax * 4.0
    s = [r'\begin{tikzpicture}[font=\small]']
    step = 2 if mode == 'hoehe' else 0.4
    k = 0
    while k * step <= ymax + 1e-9:
        y = k * step
        s.append(r'\draw[black!12] (0,%.3f) -- (10,%.3f); \node[left,font=\scriptsize] at (0,%.3f) {%s};' % (Y(y), Y(y), Y(y), num(y, 1)))
        k += 1
    for i, ((a, b), h) in enumerate(zip(HK, hs)):
        st = 'amb,line width=1.4pt,fill=amb!18' if hl == i else 'acc,line width=.9pt,fill=acc!10'
        s.append(r'\draw[%s] (%.3f,0) rectangle (%.3f,%.3f);' % (st, X(a), X(b), Y(h)))
        s.append(r'\node[font=\scriptsize] at (%.3f,%.3f) {%s};' % ((X(a) + X(b)) / 2, Y(h) / 2, ('%d' % cnt[i]) if mode == 'flaeche' else ''))
    for v in (10, 15, 20, 25, 30, 35, 40):
        s.append(r'\draw[black!60] (%.3f,0) -- (%.3f,-.1) node[below,font=\scriptsize] {%d};' % (X(v), X(v), v))
    s.append(r'\draw[black!60] (0,0) -- (10.2,0);')
    s.append(r'\node[right,font=\scriptsize] at (0,%.2f) {%s};' % (Y(ymax) + .35, 'Lieferzeit von 20 Pizzas in min. Höhe = Anzahl (bei ungleichen Breiten falsch)' if mode == 'hoehe' else 'Lieferzeit von 20 Pizzas in min. Zahl im Rechteck = Fläche = Anzahl'))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

BB = [12, 14, 15, 15, 20, 22, 25, 27, 27, 31, 40]

def fig_boxbau(st=5):
    X = lambda v: (v - 10) / 32 * 10.0
    s = [r'\begin{tikzpicture}[font=\small]']
    for v in range(10, 43, 2):
        s.append(r'\draw[black!50] (%.3f,0) -- (%.3f,%s);' % (X(v), X(v), '-0.12' if v % 4 == 0 else '-0.07'))
        if v % 4 == 0: s.append(r'\node[below,font=\scriptsize] at (%.3f,-0.12) {%d};' % (X(v), v))
    s.append(r'\draw[black!60] (0,0) -- (10,0);')
    hot = {1: (0, 10), 2: (5,), 3: (2, 3), 4: (7, 8)}.get(st, ())
    c = {}
    for i, v in enumerate(BB):
        c[v] = c.get(v, 0) + 1
        y = .35 + (c[v] - 1) * .32
        s.append(r'\draw[%s] (%.3f,%.3f) circle (.11);' % ('amb,fill=amb' if i in hot else 'black!55', X(v), y))
    y = 2.0
    col = lambda k: 'amb,line width=1.5pt' if st == k else 'acc,line width=.9pt'
    if st >= 1: s.append(r'\draw[%s] (%.3f,%.2f) -- (%.3f,%.2f); \draw[%s] (%.3f,%.2f) -- (%.3f,%.2f);' % (col(1), X(12), y - .2, X(12), y + .2, col(1), X(40), y - .2, X(40), y + .2))
    if st >= 2: s.append(r'\draw[%s] (%.3f,%.2f) -- (%.3f,%.2f);' % (col(2), X(22), y - .4, X(22), y + .4))
    if st >= 3: s.append(r'\draw[%s] (%.3f,%.2f) -- (%.3f,%.2f);' % (col(3), X(15), y - .4, X(15), y + .4))
    if st >= 4: s.append(r'\draw[%s] (%.3f,%.2f) -- (%.3f,%.2f);' % (col(4), X(27), y - .4, X(27), y + .4))
    if st >= 5:
        s.append(r'\draw[acc,line width=.9pt,fill=acc!8] (%.3f,%.2f) rectangle (%.3f,%.2f); \draw[acc,line width=.9pt] (%.3f,%.2f) -- (%.3f,%.2f) (%.3f,%.2f) -- (%.3f,%.2f) (%.3f,%.2f) -- (%.3f,%.2f);' % (X(15), y - .4, X(27), y + .4, X(12), y, X(15), y, X(27), y, X(40), y, X(22), y - .4, X(22), y + .4))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

SA = [7, 8, 9, 10, 10, 11, 12, 13]

def fig_streuung(k=2.0):
    X = lambda v: v / 20 * 10.0
    B = [10 + (v - 10) * k for v in SA]
    sd = lambda a: (sum((v - 10) ** 2 for v in a) / len(a)) ** .5
    s = [r'\begin{tikzpicture}[font=\small]']
    for v in range(0, 21, 2):
        s.append(r'\draw[black!60] (%.3f,0) -- (%.3f,-.1) node[below,font=\scriptsize] {%d};' % (X(v), X(v), v))
    s.append(r'\draw[black!60] (0,0) -- (10,0); \draw[black!40,dashed] (5,0) -- (5,3.1) node[above,font=\scriptsize] {Mittel 10 min};')
    for a, y, lab, st in ((SA, 2.2, 'Haltestelle A', 'acc'), (B, 0.9, 'Haltestelle B', 'amb')):
        s.append(r'\node[right,font=\scriptsize] at (0,%.2f) {%s: $s=%s$};' % (y + .45, lab, num(sd(a), 2)))
        for i, v in enumerate(a):
            yy = y + (.12 if i % 2 else -.12)
            s.append(r'\draw[%s!60] (5,%.2f) -- (%.3f,%.2f); \draw[%s] (%.3f,%.2f) circle (.1);' % (st, yy, X(v), yy, st, X(v), yy))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

UR = [128, 144, 124, 131, 121, 127, 132, 125, 139, 128, 123, 134, 125, 130, 127, 132, 124, 137, 131, 128]

def fig_urliste(st=5):
    """st: 0 Urliste, 1 geordnet, 2 Median, 3 q1, 4 q3, 5 Minimum und Maximum."""
    w = 0.6; o = sorted(UR); s = [r'\begin{tikzpicture}[font=\scriptsize]']
    hot = {2: (9, 10), 3: (4, 5), 4: (14, 15), 5: (0, 19)}.get(st, ())
    for y, vals, lab, show in ((2.3, UR, 'Urliste (ungeordnet)', True), (0.9, o, 'geordnete Liste', st >= 1)):
        if not show: continue
        s.append(r'\node[above right,font=\footnotesize] at (0,%.2f) {%s};' % (y + .25, lab))
        for i, v in enumerate(vals):
            f = 'amb!25' if y < 2 and i in hot else 'white'
            s.append(r'\draw[black!45,fill=%s] (%.2f,%.2f) rectangle (%.2f,%.2f); \node at (%.2f,%.2f) {%d};' % (f, i * w, y - .25, (i + 1) * w, y + .25, (i + .5) * w, y, v))
    marks = [(2, 10, r'$\tilde{x}=128$'), (3, 5, r'$q_1=125$'), (4, 15, r'$q_3=132$')]
    for k, pos, t in marks:
        if st >= k:
            c = 'amb' if st == k else 'acc'
            s.append(r'\draw[%s,line width=1.3pt] (%.2f,.5) -- (%.2f,1.3); \node[below,text=%s] at (%.2f,.5) {%s};' % (c, pos * w, pos * w, c, pos * w, t))
    if st >= 5:
        s.append(r'\node[below,text=amb!80!black] at (%.2f,.62) {$\min=121$}; \node[below,text=amb!80!black] at (%.2f,.62) {$\max=144$};' % (.5 * w, 19.5 * w))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def FIG(fid, C):
    if fid == 'achse': return r'\resizebox{\linewidth}{!}{' + fig_achse(0) + r'\hspace{1.2cm}' + fig_achse(1000) + '}'
    return {'urliste': fig_urliste, 'boxplot': fig_boxplot, 'achse': fig_achse, 'kennzahlen': fig_kennzahlen, 'gewogen': fig_gewogen, 'histo': fig_histo, 'boxbau': fig_boxbau, 'streuung': fig_streuung}[fid]()

def ANIM(fid, C):
    if fid == 'urliste': return [fig_urliste(k) for k in range(6) for _ in range(2)] + [fig_urliste(5)] * 2, 1
    if fid == 'boxplot': return [fig_boxplot(k) for k in (None, 'min', 'q1', 'med', 'q3', 'max', 'box', 'rng')] + [fig_boxplot()], 1
    if fid == 'achse': return [fig_achse(1000 * k / 12) for k in range(13)] + [fig_achse(1000)] * 4 + [fig_achse(1000 * (12 - k) / 12) for k in range(13)], 6
    if fid == 'kennzahlen': return [fig_kennzahlen(v) for v in range(16, 41, 2)] + [fig_kennzahlen(40)] * 3 + [fig_kennzahlen(v) for v in range(40, 15, -4)], 5
    if fid == 'histo': return [fig_histo('hoehe')] * 3 + [fig_histo('hoehe', i) for i in range(3)] + [fig_histo('flaeche')] * 3 + [fig_histo('flaeche', i) for i in range(3)], 2
    if fid == 'boxbau': return [fig_boxbau(k) for k in range(6) for _ in range(2)] + [fig_boxbau(5)] * 2, 2
    if fid == 'streuung': return [fig_streuung(k / 4) for k in range(4, 11)] + [fig_streuung(k / 4) for k in range(10, -1, -1)] + [fig_streuung(k / 4) for k in range(0, 5)], 5
    return [fig_gewogen()] * 4 + [fig_gewogen(18, 12, k / 10) for k in range(11)] + [fig_gewogen(18, 12, 1)] * 4 + [fig_gewogen(18, 12, k / 10) for k in range(10, -1, -1)], 5

def EXTRA(fid, C):
    return ''
