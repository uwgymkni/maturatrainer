# -*- coding: utf-8 -*-
import re
def esc(t):
    return t.replace('\\', r'\textbackslash{}').replace('&', r'\&').replace('%', r'\%').replace('#', r'\#').replace('_', r'\_')
def md(s):
    out = []
    for p in re.split(r'(\$[^$]+\$)', s):
        if p.startswith('$') and len(p) > 1: out.append(p)
        else:
            q = re.sub(r'`([^`]+)`', lambda m: '\x00' + m.group(1) + '\x01', p)
            q = re.sub(r'\*\*([^*]+)\*\*', r'\\textbf{\1}', esc(q))
            q = re.sub('\x00([^\x01]*)\x01', lambda m: r'\texttt{\small ' + m.group(1).replace('{', r'\{').replace('}', r'\}').replace('^', r'\textasciicircum{}') + '}', q)
            # Zahl und Einheit nicht trennen: 15 000 €, 20 %, 25 Personen bleiben sonst am Zeilenende hängen
            q = re.sub(r'(?<=\d) (?=\d{3}(?!\d))', r'\\,', q); q = re.sub(r'(?<=\d) (?=€|\\%|°|(?:cm|m|km|kg|g|mg|l|L|h|s|min|hl|ml|dm|kWh|Cent)\b)', '~', q)
            out.append(q)
    return ''.join(out)
def num(v, d=2):
    s = ('%.' + str(d) + 'f') % v
    if '.' in s: s = s.rstrip('0').rstrip('.')
    return s.replace('.', '{,}').replace('-', '-')
def de(v, d=2):
    s = num(v, d).replace('{,}', ',')
    if d == 2 and ',' in s and len(s.split(',')[1]) == 1: s += '0'
    return s
