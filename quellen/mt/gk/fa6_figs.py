# -*- coding: utf-8 -*-
"""Abbildungen für das Lernheft FA 6 (TikZ)."""
import math
def fig_sinus(k=2):
    s = [r'\begin{tikzpicture}[font=\small,x=1.3cm,y=0.7cm]', r'\draw[black!12] (0,-2.3) grid[xstep=0.785398,ystep=1] (6.3,2.3);',
         r'\draw[black!55,->] (-0.2,0) -- (6.6,0) node[right] {$x$}; \draw[black!55,->] (0,-2.4) -- (0,2.6);']
    for x, lb in ((1.5708, r'\frac{\pi}{2}'), (3.1416, r'\pi'), (4.7124, r'\frac{3\pi}{2}'), (6.2832, r'2\pi')): s.append(r'\node[below,font=\scriptsize] at (%.4f,0) {$%s$};' % (x, lb))
    for y in (-2, -1, 1, 2): s.append(r'\node[left,font=\scriptsize] at (0,%d) {%d};' % (y, y))
    s.append(r'\draw[black!45,dashed,domain=0:6.2832,samples=120] plot (\x,{sin(\x r)}) node[right,font=\scriptsize] {$\sin x$};')
    if k >= 1: s.append(r'\draw[acc,thick,domain=0:6.2832,samples=160] plot (\x,{2*sin(2*\x r)}) node[above right,font=\scriptsize] {$2\sin(2x)$};')
    if k >= 2: s.append(r'\draw[amb,thick] (0,-2.15) -- (0,-2.3) -- (3.1416,-2.3) -- (3.1416,-2.15); \node[amb,below,font=\scriptsize] at (1.5708,-2.3) {Periode $\pi$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def _achsen(s, yl=2):
    s.append(r'\draw[black!12] (0,-%g) grid[xstep=0.785398,ystep=1] (6.3,%g);' % (yl + .3, yl + .3))
    s.append(r'\draw[black!55,->] (-0.2,0) -- (6.6,0) node[right] {$x$}; \draw[black!55,->] (0,-%g) -- (0,%g);' % (yl + .4, yl + .6))
    for x, lb in ((1.5708, r'\frac{\pi}{2}'), (3.1416, r'\pi'), (4.7124, r'\frac{3\pi}{2}'), (6.2832, r'2\pi')): s.append(r'\node[below,font=\scriptsize] at (%.4f,0) {$%s$};' % (x, lb))
    for y in range(-yl, yl + 1):
        if y: s.append(r'\node[left,font=\scriptsize] at (0,%d) {%d};' % (y, y))

def fig_viertel(k=4):
    s = [r'\begin{tikzpicture}[font=\small,x=1.3cm,y=0.7cm]']; _achsen(s)
    s.append(r'\draw[acc,thick,domain=0:6.2832,samples=160] plot (\x,{2*sin(\x r)}) node[above right,font=\scriptsize] {$2\sin(x)$};')
    for i, (x, v, lb) in enumerate(((1.5708, 2, r'\frac{p}{4}:\ 2'), (3.1416, 0, r'\frac{p}{2}:\ 0'), (4.7124, -2, r'\frac{3p}{4}:\ -2'), (6.2832, 0, r'p:\ 0'))):
        if k >= i + 1: s.append(r'\fill[amb] (%.4f,%d) circle (2.6pt) node[%s,font=\scriptsize,text=amb!80!black] {$%s$};' % (x, v, 'below' if v < 0 else 'above', lb))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_sinvgl(k=1):
    s = [r'\begin{tikzpicture}[font=\small,x=1.3cm,y=0.55cm]']; _achsen(s, 3)
    s.append(r'\draw[black!60,dashed,thick,domain=0:6.2832,samples=120] plot (\x,{2*sin(\x r)}) node[right,font=\scriptsize] {$g$};')
    if k >= 1: s.append(r'\draw[acc,thick,domain=0:6.2832,samples=200] plot (\x,{3*sin(2*\x r)}) node[above right,font=\scriptsize] {$f$};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_versch(k=2):
    s = [r'\begin{tikzpicture}[font=\small,x=1.3cm,y=0.7cm]']; _achsen(s, 1)
    s.append(r'\draw[black!60,dashed,thick,domain=0:6.2832,samples=120] plot (\x,{cos(\x r)}) node[right,font=\scriptsize] {$\cos x$};')
    c = [0, 0.785398, 1.5708][k]; lab = ['\\sin(x)', '\\sin(x+\\frac{\\pi}{4})', '\\sin(x+\\frac{\\pi}{2})'][k]
    s.append(r'\draw[acc,thick,domain=0:6.2832,samples=160] plot (\x,{sin((\x+%.5f) r)}); \node[acc,font=\scriptsize,above] at (4.2,1.1) {$%s$};' % (c, lab))
    if 0 < k: s.append(r'\draw[amb,thick,->] (1.5708,1.25) -- (%.4f,1.25);' % (1.5708 - c))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_riesenrad(k=2):
    s = [r'\begin{tikzpicture}[font=\small]', r'\draw[black!60,thick] (0,0) circle (1.5); \foreach \a in {0,45,...,315} \draw[black!30] (0,0) -- (\a:1.5);',
         r'\draw[black!50,thick] (0,0) -- (-.6,-2) (0,0) -- (.6,-2); \fill[amb] (90:1.5) +(-.15,-.1) rectangle +(.15,.12);',
         r'\begin{scope}[shift={(2.6,0)},x=0.17cm,y=0.15cm]', r'\draw[black!12,xstep=3,ystep=5] (0,-10) grid (30,10); \draw[black!55] (0,0) -- (31,0) node[right,font=\scriptsize] {$t$ in min} (0,-10) -- (0,11);']
    for x in range(6, 31, 6): s.append(r'\node[below,font=\scriptsize] at (%d,0) {%d};' % (x, x))
    for y in (-10, 10): s.append(r'\node[left,font=\scriptsize] at (0,%d) {%d};' % (y, y))
    s.append(r'\draw[acc,thick] ' + ' -- '.join('(%.2f,%.3f)' % (t / 4, 10 * math.sin(2 * math.pi * t / 48)) for t in range(121)) + ';')
    if k >= 1: s.append(r'\fill[amb] (3,10) circle (2.6pt) node[above,font=\scriptsize] {3};')
    if k >= 2: s.append(r'\draw[amb,thick] (15,10) circle (2.6pt) node[above,font=\scriptsize] {15}; \draw[amb,thick] (3,-11.5) -- (3,-12.3) -- (15,-12.3) -- (15,-11.5); \node[amb!80!black,below,font=\scriptsize] at (9,-12.3) {$T=12$ min};')
    s.append(r'\end{scope}\draw[amb,densely dotted] (0,1.5) -- (3.1,1.5);')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

def fig_tangente(k=16):
    xk = k * math.pi / 8
    s = [r'\begin{tikzpicture}[font=\small,x=1.3cm,y=1.1cm]']; _achsen(s, 1)
    s.append(r'\draw[black!60,thick,domain=0:6.2832,samples=120] plot (\x,{sin(\x r)}) node[right,font=\scriptsize] {$\sin x$};')
    if xk > 0:
        s.append(r'\draw[acc,line width=1.3pt,domain=0:%.4f,samples=100] plot (\x,{cos(\x r)});' % xk)
    if k >= 16:
        s.append(r'\node[acc,font=\scriptsize,right] at (6.2832,1) {$\cos x$};')
    y, m = math.sin(xk), math.cos(xk)
    d = 0.55 / math.sqrt(1 + (m * 1.1 / 1.3) ** 2)
    s.append(r'\draw[black!40,dashed] (%.4f,%.4f) -- (%.4f,%.4f);' % (xk, y, xk, m))
    s.append(r'\draw[amb,line width=1.3pt] (%.4f,%.4f) -- (%.4f,%.4f);' % (xk - d, y - d * m, xk + d, y + d * m))
    s.append(r'\fill[amb] (%.4f,%.4f) circle (2.4pt); \fill[acc] (%.4f,%.4f) circle (2.4pt);' % (xk, y, xk, m))
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)

F = {'sinus': fig_sinus, 'tangente': fig_tangente, 'viertel': fig_viertel, 'sinvgl': fig_sinvgl, 'versch': fig_versch, 'riesenrad': fig_riesenrad}
N = {'tangente': 16, 'sinus': 2, 'viertel': 4, 'sinvgl': 1, 'versch': 2, 'riesenrad': 2}
def FIG(fid, C): return F[fid]()
def ANIM(fid, C): return [F[fid](k) for k in range(N[fid] + 1)] + [F[fid]()] * 2, (4 if fid == 'tangente' else 1)
def EXTRA(fid, C): return ''
