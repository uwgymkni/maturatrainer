# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft AN 1 (TikZ, zurückhaltende Farben: Schwarz, Grau, eine Akzentfarbe)."""
from heftlib import num, de, esc

def fig_bars(endv=12.5, show=True):
    A = 10; E = endv; H = 5.0; MAX = 20; sy = lambda v: H * v / MAX
    s = [r'\begin{tikzpicture}[font=\small]']
    for v in range(0, 21, 5):
        s.append(r'\draw[black!12] (0,%.3f) -- (8.6,%.3f); \node[left,text=black!60,font=\footnotesize] at (0,%.3f) {%d};' % (sy(v), sy(v), sy(v), v))
    s.append(r'\node[above,text=black!60,font=\footnotesize] at (0,%.3f) {€};' % sy(20.6))
    s.append(r'\fill[black!35] (1.6,0) rectangle (3.4,%.3f); \node[above] at (2.5,%.3f) {10 €};' % (sy(A), sy(A)))
    s.append(r'\fill[acc!80] (5.0,0) rectangle (6.8,%.3f); \node[above] at (5.9,%.3f) {%s €};' % (sy(E), sy(E), de(E, 2)))
    s.append(r'\node[below,font=\footnotesize] at (2.5,0) {2020}; \node[below,font=\footnotesize] at (5.9,0) {2026}; \draw (0,0) -- (8.6,0);')
    if show and E > A + 0.01:
        for k in range(1, 4): s.append(r'\draw[white,line width=.7pt] (1.6,%.3f) -- (3.4,%.3f);' % (sy(A * k / 4), sy(A * k / 4)))
        s.append(r'\draw[black!50,dashed] (3.4,%.3f) -- (7.3,%.3f);' % (sy(A), sy(A)))
        s.append(r'\draw[thick] (7.1,%.3f) -- (7.3,%.3f) -- (7.3,%.3f) -- (7.1,%.3f);' % (sy(A), sy(A), sy(E), sy(E)))
        s.append(r'\node[right,align=left,font=\footnotesize] at (7.35,%.3f) {$+2{,}50$ €\\$=25\,\%%$ von 10 €};' % ((sy(A) + sy(E)) / 2))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

S = lambda t: 0.4 * t * t + 2 * t
def fig_secant(hs=(4, 2, 1), tang=True, h_now=None, w=10.0, ht=5.2):
    X = lambda t: w * t / 8.5; Y = lambda v: ht * v / 46
    s = [r'\begin{tikzpicture}[font=\small]']
    for t in range(1, 9): s.append(r'\draw[black!10] (%.3f,0) -- (%.3f,%.3f); \node[below,font=\footnotesize] at (%.3f,0) {%d};' % (X(t), X(t), ht, X(t), t))
    for v in (10, 20, 30, 40): s.append(r'\draw[black!10] (0,%.3f) -- (%.3f,%.3f); \node[left,font=\footnotesize] at (0,%.3f) {%d};' % (Y(v), w, Y(v), Y(v), v))
    s.append(r'\draw[->] (0,0) -- (%.3f,0) node[above left,font=\footnotesize] {$t$ in s}; \draw[->] (0,0) -- (0,%.3f) node[below right,font=\footnotesize] {$s(t)$ in m};' % (w + .2, ht + .2))
    s.append(r'\begin{scope}\clip (0,0) rectangle (%.3f,%.3f);' % (w, ht))
    s.append(r'\draw[acc,line width=1.4pt] ' + ' -- '.join('(%.3f,%.3f)' % (X(8.4 * k / 80), Y(S(8.4 * k / 80))) for k in range(81)) + ';')
    t0 = 4
    for i, h in enumerate([h_now] if h_now is not None else list(hs)):
        m = (S(t0 + h) - S(t0)) / h; gr = 55 if (h_now is not None or i == 0) else (40 if i == 1 else 28)
        s.append(r'\draw[black!%d,thick,dashed] (%.3f,%.3f) -- (%.3f,%.3f); \fill[black!%d] (%.3f,%.3f) circle (2pt);' % (gr, X(.5), Y(S(t0) + m * (.5 - t0)), X(8.4), Y(S(t0) + m * (8.4 - t0)), gr, X(t0 + h), Y(S(t0 + h))))
    if tang:
        m = 0.8 * t0 + 2
        s.append(r'\draw[black,thick] (%.3f,%.3f) -- (%.3f,%.3f);' % (X(1), Y(S(t0) + m * (1 - t0)), X(7.8), Y(S(t0) + m * (7.8 - t0))))
    s.append(r'\end{scope}\fill[white] (%.3f,%.3f) circle (2.6pt); \draw[thick] (%.3f,%.3f) circle (2.6pt);' % (X(t0), Y(S(t0)), X(t0), Y(S(t0))))
    if h_now is not None:
        m = (S(t0 + h_now) - S(t0)) / h_now
        lab = ("$s'(4)=5{,}2$ m/s" if tang else r'mittlere Rate $%s$ m/s' % num(m, 3))
        s.append(r'\node[anchor=south east,fill=white,draw=black!20,inner sep=4pt,align=left,font=\footnotesize] at (%.3f,0.8) {$h=%s$\\ %s};' % (w - .2, num(h_now, 3 if h_now < 0.1 else 2), lab))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def quad(S0):
    m = (S0['fb'] - S0['fa']) / (S0['b'] - S0['a']); p = (S0['d'] - m) / (2 * S0['tz'] - S0['a'] - S0['b']); q = S0['d'] - 2 * p * S0['tz']; r = S0['fa'] - p * S0['a'] ** 2 - q * S0['a']
    return (lambda t: p * t * t + q * t + r), (lambda t: 2 * p * t + q)

def fig_wanne(SITU, tz=None, w=10.0, ht=4.8):
    fV, dV = quad(SITU[0]); X = lambda t: w * t / 8.4; Y = lambda v: ht * (v - 60) / 140
    s = [r'\begin{tikzpicture}[font=\small]']
    for t in range(1, 9): s.append(r'\draw[black!10] (%.3f,0) -- (%.3f,%.3f); \node[below,font=\footnotesize] at (%.3f,0) {%d};' % (X(t), X(t), ht, X(t), t))
    for v in (80, 120, 160, 200): s.append(r'\draw[black!10] (0,%.3f) -- (%.3f,%.3f); \node[left,font=\footnotesize] at (0,%.3f) {%d};' % (Y(v), w, Y(v), Y(v), v))
    s.append(r'\draw[->] (0,0) -- (%.3f,0) node[above left,font=\footnotesize] {$t$ in min}; \draw[->] (0,0) -- (0,%.3f) node[below right,font=\footnotesize] {$V(t)$ in L};' % (w + .2, ht + .2))
    s.append(r'\begin{scope}\clip (0,0) rectangle (%.3f,%.3f);' % (w, ht))
    s.append(r'\draw[acc,line width=1.4pt] ' + ' -- '.join('(%.3f,%.3f)' % (X(8 * k / 80), Y(fV(8 * k / 80))) for k in range(81)) + ';')
    if tz is None:
        a, b = 2, 6; m = (fV(b) - fV(a)) / (b - a)
        s.append(r'\draw[black!55,thick,dashed] (%.3f,%.3f) -- (%.3f,%.3f); \fill[black!55] (%.3f,%.3f) circle (2pt) (%.3f,%.3f) circle (2pt);' % (X(.5), Y(fV(a) + m * (.5 - a)), X(7.5), Y(fV(a) + m * (7.5 - a)), X(a), Y(fV(a)), X(b), Y(fV(b))))
    t = 3 if tz is None else tz; m = dV(t)
    s.append(r'\draw[black,thick] (%.3f,%.3f) -- (%.3f,%.3f);' % (X(t - 1.6), Y(fV(t) - 1.6 * m), X(t + 1.6), Y(fV(t) + 1.6 * m)))
    s.append(r'\end{scope}\fill[white] (%.3f,%.3f) circle (2.6pt); \draw[thick] (%.3f,%.3f) circle (2.6pt);' % (X(t), Y(fV(t)), X(t), Y(fV(t))))
    if tz is None:
        s.append(r'\node[anchor=west,font=\footnotesize,align=left] at (%.3f,%.3f) {gestrichelt: mittlere Rate in $[2;6]$, $-12$ L/min\\durchgezogen: momentane Rate bei $t=3$, $-15$ L/min};' % (X(3.2), Y(178)))
    else:
        s.append(r"\node[anchor=north east,fill=white,draw=black!20,inner sep=4pt,align=left,font=\footnotesize] at (%.3f,%.3f) {$t=%s$ min\\$V'(%s)=%s$ L/min};" % (w - .2, ht - .1, num(t, 1), num(t, 1), num(m, 1)))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def saetze(S0):
    D = S0['fb'] - S0['fa']; verb = 'nehmen' if S0['pl'] else 'nimmt'; ri = lambda v: 'zu' if v >= 0 else 'ab'
    rel = D / S0['fa']; mr = D / (S0['b'] - S0['a'])
    return [
     ('absolut', r'%s(%d)-%s(%d)=%s' % (S0['f'], S0['b'], S0['f'], S0['a'], num(D)), '%s %s %s um %s %s %s.' % (S0['zr'], verb, S0['gr'], de(abs(D)), S0['ge'], ri(D))),
     ('relativ', r'\frac{%s(%d)-%s(%d)}{%s(%d)}\approx %s\,\%%' % (S0['f'], S0['b'], S0['f'], S0['a'], S0['f'], S0['a'], num(rel * 100, 1)), '%s %s %s um rund %s %% %s.' % (S0['zr'], verb, S0['gr'], de(abs(rel * 100), 1), ri(D))),
     ('mittlere Rate', r'\frac{%s(%d)-%s(%d)}{%d-%d}=%s' % (S0['f'], S0['b'], S0['f'], S0['a'], S0['b'], S0['a'], num(mr)), '%s %s %s durchschnittlich um %s %s %s %s.' % (S0['zr'], verb, S0['gr'], de(abs(mr)), S0['ge'], S0['pro'], ri(mr))),
     ('momentane Rate', r"%s'(%d)=%s" % (S0['f'], S0['tz'], num(S0['d'])), '%s %s %s momentan um %s %s %s %s.' % (S0['zp'], verb, S0['gr'], de(abs(S0['d'])), S0['ge'], S0['pro'], ri(S0['d']))),
    ]

def FIG(fid, C):
    if fid == 'bars': return fig_bars()
    if fid == 'secant':
        tab = (r'\begin{tabular}{@{}r@{\quad}l@{}}\toprule $h$ & $\frac{s(4+h)-s(4)}{h}$\\\midrule ' + ' '.join(r'$%s$ & $%s$ \\' % (num(h, 2), num(0.4 * (8 + h) + 2, 3)) for h in (4, 2, 1, 0.5, 0.1, 0.01)) +
               r'\midrule $h\to 0$ & $5{,}2$\\\bottomrule\end{tabular}')
        return r'\begin{minipage}[c]{0.66\linewidth}' + fig_secant(w=7.6, ht=4.6) + r'\end{minipage}\hfill\begin{minipage}[c]{0.32\linewidth}\footnotesize ' + tab + r'\end{minipage}'
    if fid == 'tacho': return fig_wanne(C.SITU)

def ANIM(fid, C):
    fr = []
    if fid == 'bars':
        fr = [fig_bars(10 + 2.5 * k / 9, show=False) for k in range(10)] + [fig_bars(12.5)] * 6
    elif fid == 'secant':
        fr = [fig_secant(tang=(k == 25), h_now=4 * (0.0025 ** (k / 25))) for k in range(26)] + [fig_secant(tang=True, h_now=0.01)] * 4
    else:
        fr = [fig_wanne(C.SITU, tz=0.6 + 6.8 * k / 24) for k in range(25)] + [fig_wanne(C.SITU, tz=7.4 - 4.4 * k / 9) for k in range(10)] + [fig_wanne(C.SITU, tz=3)] * 4
    return fr, 6

def EXTRA(fid, C):
    """Zusätzlicher Druckteil nach einer Abbildung"""
    if fid != 'tacho': return ''
    rows = saetze(C.SITU[0])
    return (r'\begin{bsp}[Vier Änderungsmaße, vier Sätze]' + '\n' + r"$V(t)$ ist das Wasservolumen in einer Badewanne in Litern, $t$ die Zeit in Minuten; $V(2)=140$, $V(6)=92$, $V'(3)=-15$." + '\n\n' +
            r'\begin{tabularx}{\linewidth}{@{}P{2.3cm}C{3.6cm}L@{}}\toprule Maß & Rechnung & Antwortsatz\\\midrule' + '\n' +
            '\n'.join(r'%s & $\displaystyle %s$ & %s\\[5pt]' % (r[0], r[1], esc(r[2])) for r in rows) + r'\bottomrule\end{tabularx}' + '\n' + r'\end{bsp}')
