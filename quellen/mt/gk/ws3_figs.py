# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft WS 3 (TikZ, wenige Farben)."""
import math, random
from heftlib import num

def bpmf(n, p, k): return math.comb(n, k) * p ** k * (1 - p) ** (n - k)
def Phi(z): return 0.5 * (1 + math.erf(z / math.sqrt(2)))
def npdf(x, mu, s): return math.exp(-((x - mu) / s) ** 2 / 2) / (s * math.sqrt(2 * math.pi))
def invPhi(q):
    lo, hi = -9.0, 9.0
    for _ in range(80):
        m = (lo + hi) / 2
        if Phi(m) < q: lo = m
        else: hi = m
    return (lo + hi) / 2
def curve(g, a, b, X, Y, n=120):
    return ' -- '.join('(%.3f,%.3f)' % (X(a + (b - a) * k / n), Y(g(a + (b - a) * k / n))) for k in range(n + 1))
def pc(v, d=1): return num(100 * v, d) + r'\,\%'

# ------------------------------------------------------------- Glücksrad
RND = random.Random(11); SPINS = [1 if RND.random() < 5 / 6 else -5 for _ in range(600)]
def fig_rad(N=600):
    s = [r'\begin{tikzpicture}[font=\small]']
    cx, cy, R = 1.7, 2.2, 1.45
    for i in range(6):
        a0, a1 = 90 - i * 60, 90 - (i + 1) * 60
        col = 'black!30' if i == 5 else 'acc!8'
        s.append(r'\fill[%s] (%.2f,%.2f) -- ++(%d:%.2f) arc[start angle=%d,end angle=%d,radius=%.2f] -- cycle; \draw[black!45] (%.2f,%.2f) -- ++(%d:%.2f);' % (col, cx, cy, a0, R, a0, a1, R, cx, cy, a0, R))
        am = (a0 + a1) / 2
        s.append(r'\node[font=\footnotesize\bfseries] at ($(%.2f,%.2f)+(%d:%.2f)$) {%s};' % (cx, cy, am, R * 0.62, r'$-5$\,€' if i == 5 else r'$+1$\,€'))
    s.append(r'\draw[black!60,line width=.8pt] (%.2f,%.2f) circle (%.2f); \fill[amb] (%.2f,%.2f) -- (%.2f,%.2f) -- (%.2f,%.2f) -- cycle;' % (cx, cy, R, cx - .15, cy + R + .28, cx + .15, cy + R + .28, cx, cy + R - .05))
    # Verlauf des Durchschnitts
    X0, W, Hh = 4.0, 6.2, 4.0
    X = lambda n: X0 + W * n / 600; Y = lambda y: 0.2 + Hh * (y + 5.2) / 6.6
    for y in (-5, -4, -3, -2, -1, 0, 1):
        s.append(r'\draw[black!10] (%.3f,%.3f) -- (%.3f,%.3f); \node[left,font=\scriptsize] at (%.3f,%.3f) {$%s$};' % (X0, Y(y), X0 + W, Y(y), X0, Y(y), num(y)))
    for n in (100, 200, 300, 400, 500, 600):
        s.append(r'\node[below,font=\scriptsize] at (%.3f,%.3f) {$%d$};' % (X(n), Y(-5.2), n))
    s.append(r'\draw[->] (%.3f,%.3f) -- (%.3f,%.3f) node[right,font=\footnotesize] {$n$}; \draw[->] (%.3f,%.3f) -- (%.3f,%.3f) node[right,font=\footnotesize] {Durchschnitt in €};' % (X0, Y(-5.2), X0 + W + .2, Y(-5.2), X0, Y(-5.2), X0, Y(1.4) + .15))
    s.append(r'\draw[acc,dashed,thick] (%.3f,%.3f) -- (%.3f,%.3f) node[above left,font=\footnotesize] {$E(X)=0$};' % (X0, Y(0), X0 + W, Y(0)))
    tot = 0; pts = []
    for i in range(N):
        tot += SPINS[i]
        if i < 40 or i % 4 == 0 or i == N - 1: pts.append('(%.3f,%.3f)' % (X(i + 1), Y(tot / (i + 1))))
    if len(pts) > 1: s.append(r'\draw[amb!90!black,line width=1pt] ' + ' -- '.join(pts) + ';')
    s.append(r'\node[anchor=north east,fill=white,draw=black!20,inner sep=3pt,font=\footnotesize] at (%.3f,%.3f) {$n=%d$: Durchschnitt $%s$\,€};' % (X0 + W, Y(-3.6), N, num(tot / N, 3)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

# ------------------------------------------------------------- Galtonbrett
GR = random.Random(5); GBALLS = [[1 if GR.random() < 0.5 else 0 for _ in range(6)] for _ in range(300)]
def fig_galton(N=0, path=(1, 0, 1, 0, 0, 0)):
    n, dx, dy, y0 = 6, 0.95, 0.52, 6.2
    cx = 4.8
    s = [r'\begin{tikzpicture}[font=\small]']
    for r in range(n):
        for j in range(r + 1): s.append(r'\fill[black!55] (%.3f,%.3f) circle (1.6pt);' % (cx + (j - r / 2) * dx, y0 - r * dy))
    def node(pth, k):
        if k < 0: return (cx, y0 + .45)
        c = sum(pth[:k]); return (cx + (c - k / 2) * dx, (y0 - k * dy + .12) if k < n else 2.75)
    if N: path = GBALLS[N - 1]
    s.append(r'\draw[magenta!70!violet,line width=1.2pt] ' + ' -- '.join('(%.3f,%.3f)' % node(path, k) for k in range(-1, n + 1)) + ';')
    s.append(r'\fill[amb] (%.3f,%.3f) circle (3pt);' % node(path, n))
    yb, H = 0.0, 2.5
    P = [bpmf(n, 0.5, k) for k in range(n + 1)]
    cnt = [0] * (n + 1)
    for b in GBALLS[:N]: cnt[sum(b)] += 1
    sc = max(max(cnt), N * max(P)) * 1.08 if N else max(P) * 1.08
    for k in range(n + 2): s.append(r'\draw[black!30] (%.3f,%.3f) -- (%.3f,%.3f);' % (cx + (k - .5 - n / 2) * dx, yb, cx + (k - .5 - n / 2) * dx, 2.8))
    s.append(r'\draw (%.3f,0) -- (%.3f,0);' % (cx - (n / 2 + .6) * dx, cx + (n / 2 + .6) * dx))
    for k in range(n + 1):
        x = cx + (k - n / 2) * dx; w = dx * .36
        if N: s.append(r'\fill[acc!45] (%.3f,0) rectangle (%.3f,%.3f);' % (x - w, x + w, H * cnt[k] / sc))
        he = H * (N * P[k] if N else P[k]) / sc
        if N: s.append(r'\draw[amb!90!black,line width=1.4pt] (%.3f,%.3f) -- (%.3f,%.3f);' % (x - w, he, x + w, he))
        else: s.append(r'\fill[acc!35] (%.3f,0) rectangle (%.3f,%.3f); \node[above,font=\scriptsize] at (%.3f,%.3f) {$%s$};' % (x - w, x + w, he, x, he, num(P[k], 3)))
        s.append(r'\node[below,font=\scriptsize] at (%.3f,0) {$%d$};' % (x, k))
    s.append(r'\node[anchor=west,font=\footnotesize,align=left] at (%.3f,%.3f) {%s};' % (cx + (n / 2 + .9) * dx, 1.3, (r'%d Kugeln\\Balken: Anzahl\\Strich: erwartet' % N) if N else r'Fach $k$ =\\Anzahl der\\Rechtsschritte'))
    if not N: s.append(r'\node[anchor=west,font=\footnotesize,align=left,text=magenta!70!violet] at (%.3f,%.3f) {ein Weg mit\\zwei Rechtsschritten\\von $\binom{6}{2}=15$};' % (cx + (n / 2 + .9) * dx, 4.6))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

# ------------------------------------------------------------- Binomialverteilung im Kontext
def fig_binom(a=191, n=200, p=0.92, lo=168, hi=200, w=10.4, ht=4.2):
    mu, sd = n * p, math.sqrt(n * p * (1 - p))
    pm = max(bpmf(n, p, k) for k in range(lo, hi + 1))
    X = lambda k: w * (k - lo + .8) / (hi - lo + 1.6); Y = lambda y: ht * y / (pm * 1.15)
    s = [r'\begin{tikzpicture}[font=\small]']
    s.append(r'\fill[acc!7] (%.3f,0) rectangle (%.3f,%.3f); \node[font=\scriptsize,text=acc] at (%.3f,%.3f) {$\mu\pm\sigma$};' % (X(mu - sd), X(mu + sd), ht, (X(mu - sd) + X(mu + sd)) / 2, ht - .2))
    for y in (0.02, 0.04, 0.06):
        if y < pm * 1.15: s.append(r'\draw[black!10] (0,%.3f) -- (%.3f,%.3f); \node[left,font=\scriptsize] at (0,%.3f) {$%s$};' % (Y(y), w, Y(y), Y(y), num(y, 2)))
    bw = (X(1) - X(0)) * .38; P = 0
    for k in range(lo, hi + 1):
        v = bpmf(n, p, k); on = k >= a
        if on: P += v
        s.append(r'\fill[%s] (%.3f,0) rectangle (%.3f,%.3f);' % ('amb' if on else 'acc!40', X(k) - bw, X(k) + bw, Y(v)))
        if k % 4 == 0: s.append(r'\node[below,font=\scriptsize] at (%.3f,0) {$%d$};' % (X(k), k))
    s.append(r'\draw (0,0) -- (%.3f,0); \draw[acc,dashed] (%.3f,0) -- (%.3f,%.3f);' % (w, X(mu), X(mu), ht))
    s.append(r'\node[anchor=north west,fill=white,draw=black!20,inner sep=4pt,align=left,font=\footnotesize] at (%.3f,%.3f) {$n=200,\ p=0{,}92$\\$\mu=184,\ \sigma\approx 3{,}84$\\{\color{amb!85!black}$P(X\ge %d)\approx %s$}};' % (X(lo), ht - .05, a, pc(P, 1)))
    s.append(r'\node[below=12pt,font=\footnotesize] at (%.3f,0) {Anzahl der Erscheinenden};' % (w / 2))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

# ------------------------------------------------------------- Glockenkurve
def fig_glocke(sg=4.0, mu=503.0, b=500.0, w=10.0, ht=4.0):
    X0, X1 = 474, 532
    X = lambda x: w * (x - X0) / (X1 - X0); Y = lambda y: ht * y / 0.21
    f = lambda x: npdf(x, mu, sg); ref = lambda x: npdf(x, 503, 4)
    s = [r'\begin{tikzpicture}[font=\small]']
    for x in range(475, 533, 5): s.append(r'\draw[black!10] (%.3f,0) -- (%.3f,%.3f); \node[below,font=\scriptsize] at (%.3f,0) {$%d$};' % (X(x), X(x), ht, X(x), x))
    s.append(r'\fill[amb!45] (%.3f,0) -- %s -- (%.3f,0) -- cycle;' % (X(X0), curve(f, X0, b, X, Y, 80), X(b)))
    if abs(sg - 4) > 1e-9: s.append(r'\draw[black!40,dashed] ' + curve(ref, X0, X1, X, Y, 120) + ';')
    s.append(r'\draw[acc,line width=1.3pt] ' + curve(f, X0, X1, X, Y, 160) + ';')
    s.append(r'\draw (0,0) -- (%.3f,0); \draw[amb!85!black,thick] (%.3f,0) -- (%.3f,%.3f) node[above,font=\footnotesize] {$500$};' % (w, X(b), X(b), ht * .82))
    for x in (mu - sg, mu + sg):
        if X0 < x < X1: s.append(r'\fill[magenta!70!violet] (%.3f,%.3f) circle (2.2pt);' % (X(x), Y(f(x))))
    yy = Y(f(mu + sg)) - .3
    s.append(r'\draw[magenta!70!violet,thick,|-|] (%.3f,%.3f) -- node[below,font=\footnotesize] {$\sigma$} (%.3f,%.3f);' % (X(mu), yy, X(mu + sg), yy))
    s.append(r'\draw[black!50,dashed] (%.3f,0) -- (%.3f,%.3f) node[above,font=\footnotesize] {$\mu$};' % (X(mu), X(mu), Y(f(mu))))
    P = Phi((b - mu) / sg)
    s.append(r'\node[anchor=north east,fill=white,draw=black!20,inner sep=4pt,align=left,font=\footnotesize] at (%.3f,%.3f) {$\mu=%s$, $\sigma=%s$\\{\color{amb!85!black}$P(X<500)\approx %s$}\\Wendestellen bei $\mu\pm\sigma$};' % (w, ht, num(mu, 0), num(sg, 1), pc(P, 1)))
    s.append(r'\node[below=12pt,font=\footnotesize] at (%.3f,0) {Füllmenge in ml};' % (w / 2))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

# ------------------------------------------------------------- symmetrisches Intervall
def fig_intervall(g=0.95, mu=503.0, sg=4.0, w=10.0, ht=4.0):
    X0, X1 = mu - 4 * sg, mu + 4 * sg
    X = lambda x: w * (x - X0) / (X1 - X0); Y = lambda y: ht * y / (0.44 / sg)
    f = lambda x: npdf(x, mu, sg); c = sg * invPhi((1 + g) / 2); lo, hi = mu - c, mu + c
    s = [r'\begin{tikzpicture}[font=\small]']
    for i in range(-4, 5):
        x = mu + i * sg; s.append(r'\draw[black!10] (%.3f,0) -- (%.3f,%.3f); \node[below,font=\scriptsize] at (%.3f,0) {$%s$};' % (X(x), X(x), ht, X(x), num(x, 0)))
    s.append(r'\fill[warn!25] (%.3f,0) -- %s -- (%.3f,0) -- cycle;' % (X(X0), curve(f, X0, lo, X, Y, 60), X(lo)))
    s.append(r'\fill[warn!25] (%.3f,0) -- %s -- (%.3f,0) -- cycle;' % (X(hi), curve(f, hi, X1, X, Y, 60), X(X1)))
    s.append(r'\fill[amb!45] (%.3f,0) -- %s -- (%.3f,0) -- cycle;' % (X(lo), curve(f, lo, hi, X, Y, 100), X(hi)))
    s.append(r'\draw[acc,line width=1.3pt] ' + curve(f, X0, X1, X, Y, 160) + r'; \draw (0,0) -- (%.3f,0);' % w)
    for x, nm in ((lo, r'\mu-c'), (hi, r'\mu+c')):
        s.append(r'\draw[amb!85!black,thick] (%.3f,0) -- (%.3f,%.3f) node[above,font=\footnotesize] {$%s=%s$};' % (X(x), X(x), ht * .88, nm, num(x, 2)))
    s.append(r'\node[font=\footnotesize\bfseries] at (%.3f,%.3f) {$%s$};' % (X(mu), Y(f(mu)) * .45, pc(g, 0)))
    t = pc((1 - g) / 2, 1)
    s.append(r'\node[font=\footnotesize,text=warn] at (%.3f,%.3f) {$%s$}; \node[font=\footnotesize,text=warn] at (%.3f,%.3f) {$%s$};' % (X(mu - 3.2 * sg), .55, t, X(mu + 3.2 * sg), .55, t))
    s.append(r'\node[below=12pt,font=\footnotesize] at (%.3f,0) {Füllmenge in ml, $\mu=503$, $\sigma=4$};' % (w / 2))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def FIG(fid, C):
    return {'rad': fig_rad, 'galton': fig_galton, 'binom': fig_binom, 'glocke': fig_glocke, 'intervall': fig_intervall}[fid]()

def ANIM(fid, C):
    if fid == 'rad': return [fig_rad(n) for n in (2, 4, 8, 12, 20, 30, 45, 60, 90, 120, 160, 220, 300, 400, 500, 600)] + [fig_rad()] * 4, 3
    if fid == 'galton': return [fig_galton(n) for n in (1, 2, 3, 4, 6, 8, 11, 15, 20, 28, 38, 50, 70, 95, 130, 170, 220, 300)] + [fig_galton(300)] * 4, 3
    if fid == 'binom': return [fig_binom(a) for a in range(180, 197)] + [fig_binom()] * 4, 3
    if fid == 'glocke':
        sgs = [4 - 2 * k / 8 for k in range(9)] + [2 + 6 * k / 14 for k in range(1, 15)] + [8 - 4 * k / 8 for k in range(1, 9)]
        return [fig_glocke(x) for x in sgs] + [fig_glocke()] * 4, 6
    return [fig_intervall(g / 100) for g in range(50, 100, 2)] + [fig_intervall(.99)] + [fig_intervall()] * 4, 5

def EXTRA(fid, C):
    return ''
