# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft AG 4 (TikZ)."""
import math

def fig_dreieck(k=3):
    s = [r'\begin{tikzpicture}[font=\small,scale=1]',
         r'\draw[black!50] (4.6,0) -- ++(-0.3,0) -- ++(0,0.3) -- ++(0.3,0);',
         r'\draw[black!60] (0.9,0) arc (0:33.7:0.9); \node at (1.25,0.28) {$\alpha$};']
    s.append(r'\draw[%s,line width=1.3pt] (0,0) -- (4.6,0) node[midway,below] {Ankathete};' % ('acc' if k >= 2 else 'black'))
    s.append(r'\draw[%s,line width=1.3pt] (4.6,0) -- (4.6,3.07) node[midway,right] {Gegenkathete};' % ('amb' if k >= 1 else 'black'))
    s.append(r'\draw[%s,line width=1.3pt] (0,0) -- (4.6,3.07) node[midway,above left] {Hypotenuse};' % ('black!70' if k >= 3 else 'black'))
    s.append(r'\node[below left] at (0,0) {$A$}; \node[below right] at (4.6,0) {$C$}; \node[above right] at (4.6,3.07) {$B$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_kreis(k=3):
    a = 50; P = (math.cos(math.radians(a)), math.sin(math.radians(a))); Q = (-P[0], P[1])
    s = [r'\begin{tikzpicture}[font=\small,scale=2.1]', r'\draw[black!55,->] (-1.25,0) -- (1.3,0) node[right] {$x$}; \draw[black!55,->] (0,-1.2) -- (0,1.3) node[above] {$y$};',
         r'\draw[black!40] (0,0) circle (1); \node[below right,font=\scriptsize] at (1,0) {1};']
    s.append(r'\draw[black] (0,0) -- (%.3f,%.3f); \fill (%.3f,%.3f) circle (0.9pt) node[above right] {$50^\circ$};' % (P + P))
    s.append(r'\draw[black!60] (0.22,0) arc (0:50:0.22);')
    if k >= 1: s.append(r'\draw[amb,line width=1.3pt] (%.3f,0) -- (%.3f,%.3f) node[midway,right,font=\scriptsize] {$\sin$};' % (P[0], P[0], P[1]))
    if k >= 2: s.append(r'\draw[acc,line width=1.3pt] (0,0) -- (%.3f,0) node[midway,below,font=\scriptsize] {$\cos$};' % P[0])
    if k >= 3:
        s.append(r'\draw[amb,dashed] (%.3f,%.3f) -- (%.3f,%.3f); \draw[black!60] (0,0) -- (%.3f,%.3f); \fill[amb] (%.3f,%.3f) circle (0.9pt) node[above left] {$130^\circ$};' % (P + Q + Q + Q))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

F = {'dreieck': fig_dreieck, 'kreis': fig_kreis}
N = {'dreieck': 3, 'kreis': 3}

def FIG(fid, C):
    return F[fid]()

def ANIM(fid, C):
    f, n = F[fid], N[fid]
    return [f(k) for k in range(0, n + 1)] + [f(n)] * 2, 1

def EXTRA(fid, C):
    return ''
