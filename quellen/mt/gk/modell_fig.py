# -*- coding: utf-8 -*-
"""Gemeinsame Lernheft-Abbildung für FA 2.5 und FA 5.6: drei Messreihen mit Differenzen und Quotienten."""
D = [('Wassertank (L)', [120, 105, 90, 75, 60], 'linear'),
     ('Bakterien (Tsd.)', [200, 240, 288, 345.6, 414.72], 'exponentiell'),
     ('Tee (°C)', [90, 70, 56, 46, 39], 'weder noch')]

def _n(x, d):
    r = round(x, d)
    s = ('%.' + str(d) + 'f') % abs(r)
    s = s.rstrip('0').rstrip('.') if '.' in s else s
    return ('-' if r < 0 else '') + s.replace('.', '{,}')

def fig_modell(k=3, first='d'):
    s = [r'\begin{tikzpicture}[font=\small,x=1cm,y=1cm]']
    for j, (name, y, verdict) in enumerate(D):
        x0 = j * 4.4
        s.append(r'\node[font=\scriptsize\bfseries,anchor=west] at (%.2f,0.55) {%s};' % (x0, name))
        for i, v in enumerate(y):
            s.append(r'\node[acc!80!black,anchor=east] at (%.2f,%.2f) {$%s$};' % (x0 + 1.0, -i * 0.55, _n(v, 1)))
        if j < k:
            for i in range(4):
                dv, qv = y[i + 1] - y[i], y[i + 1] / y[i]
                yy = -i * 0.55 - 0.275
                s.append(r'\node[amb!80!black,font=\scriptsize,anchor=west] at (%.2f,%.2f) {$%s%s$};' % (x0 + 1.15, yy, '+' if dv > 0 else '', _n(dv, 1)))
                s.append(r'\node[black!60,font=\scriptsize,anchor=west] at (%.2f,%.2f) {$\cdot %s$};' % (x0 + 2.7, yy, _n(qv, 2)))
            s.append(r'\node[font=\scriptsize,anchor=west] at (%.2f,-2.75) {$\Rightarrow$ %s};' % (x0, verdict))
    s.append(r'\node[amb!80!black,font=\scriptsize,anchor=west] at (1.0,1.05) {Differenzen};')
    s.append(r'\node[black!60,font=\scriptsize,anchor=west] at (2.7,1.05) {Quotienten};')
    s.append(r'\end{tikzpicture}')
    return '\n'.join(s)
