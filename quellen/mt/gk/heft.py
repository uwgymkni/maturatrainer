# -*- coding: utf-8 -*-
"""Lernheft im Stil eines Universitätsskripts aus <gruppe>_content.py und <gruppe>_figs.py.
Aufruf: python3 heft.py an1  → tex/heft-an1/heft-an1.pdf und tex/heft-an1-animiert/heft-an1-animiert.pdf"""
import sys, os, re, subprocess, importlib.util, shutil
sys.path.insert(0, '/home/claude/mt/gk')
from heftlib import esc, md, num
BASE = 'https://uwgymkni.github.io/maturatrainer/grundkompetenzen.html'

def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m

PRE = r'''\documentclass[a4paper,11pt,headings=standardclasses,numbers=noenddot]{scrartcl}
\usepackage[left=24mm,textwidth=128mm,marginparsep=7mm,marginparwidth=38mm,top=26mm,bottom=28mm,headsep=9mm]{geometry}
\usepackage{amsmath,amsthm}
\usepackage{fontspec}
\setmainfont{Latin Modern Roman}
\setsansfont{Latin Modern Sans}
\usepackage{unicode-math}
\usepackage{newunicodechar}\newunicodechar{σ}{\ensuremath{\sigma}}\newunicodechar{μ}{\ensuremath{\mu}}\newunicodechar{≠}{\ensuremath{\neq}}\newunicodechar{↔}{\ensuremath{\leftrightarrow}}
\setmathfont{latinmodern-math.otf}
\usepackage[provide=*,ngerman]{babel}
\usepackage{xcolor}
\definecolor{acc}{HTML}{1E4A7A}\definecolor{warn}{HTML}{8E2B23}\definecolor{amb}{HTML}{B8690A}\definecolor{night}{HTML}{0C1220}\definecolor{cy}{HTML}{5CE1E6}\definecolor{am}{HTML}{E08A12}\definecolor{dim}{HTML}{8A97AD}
\newfontfamily\omtitle[Path=/home/claude/mt/fonts/,UprightFont=space-grotesk-latin-500-normal.ttf,BoldFont=space-grotesk-latin-700-normal.ttf]{SpaceGrotesk}
\newfontfamily\ommono[Path=/home/claude/mt/fonts/,UprightFont=b612-mono-latin-400-normal.ttf,BoldFont=b612-mono-latin-700-normal.ttf]{B612Mono}
\newfontfamily\omserif[Path=/home/claude/mt/fonts/,UprightFont=source-serif-4-latin-400-normal.ttf,ItalicFont=source-serif-4-latin-400-italic.ttf]{SourceSerif}
\usepackage{tikz}\usetikzlibrary{calc}
\usepackage[most]{tcolorbox}
\usepackage{tabularx,booktabs,array,enumitem,caption,qrcode,needspace,marginnote}
\newcolumntype{L}{>{\raggedright\arraybackslash\hspace{0pt}}X}\newcolumntype{P}[1]{>{\raggedright\arraybackslash\hspace{0pt}}p{#1}}\newcolumntype{C}[1]{>{\centering\arraybackslash}p{#1}}
\usepackage{microtype}
%(anim)s
\usepackage[hidelinks]{hyperref}
\captionsetup{font=small,labelfont=bf,labelsep=period}
\numberwithin{figure}{section}
\setlength{\parindent}{0pt}\setlength{\parskip}{5pt plus 2pt}
\linespread{1.06}
\setkomafont{section}{\Large\sffamily\bfseries\color{acc}}
\setkomafont{subsection}{\large\sffamily\bfseries}
\setkomafont{descriptionlabel}{\bfseries}
\RedeclareSectionCommand[beforeskip=-4ex plus -1ex,afterskip=1.6ex]{section}
\usepackage[headsepline=.4pt]{scrlayer-scrpage}
\clearpairofpagestyles\automark[section]{section}
\ihead{\small\sffamily %(code)s · %(title)s}\ohead{\small\sffamily\rightmark}\cfoot{\small\pagemark}
\renewcommand{\sectionmark}[1]{\markright{\thesection\enskip #1}}
\setkomafont{pageheadfoot}{\normalfont\color{black!70}}
% Umgebungen: wenige Formen. Definition/Satz mit Linie links, Zusammenfassung grau hinterlegt, alles andere ohne Rahmen.
\newtheoremstyle{skript}{8pt}{8pt}{}{}{\bfseries}{.}{.5em}{\thmname{#1}\thmnumber{ #2}\thmnote{ (#3)}}
\newtheoremstyle{skriptbsp}{8pt}{8pt}{}{}{\bfseries\color{acc}}{.}{.5em}{\thmname{#1}\thmnumber{ #2}\thmnote{ (#3)}}
\newtheoremstyle{skriptwarn}{8pt}{8pt}{}{}{\bfseries\color{warn}}{.}{.5em}{\thmname{#1}\thmnumber{ #2}\thmnote{ (#3)}}
\theoremstyle{skript}
\newtheorem{nr}{Nr}[section]
\newtheorem{defn}[nr]{Definition}\newtheorem{satz}[nr]{Merke}\newtheorem{auf}[nr]{Aufgabe}
\theoremstyle{skriptbsp}\newtheorem{bsp}[nr]{Beispiel}\newtheorem{weg}[nr]{Durchgerechnet}
\theoremstyle{skriptwarn}\newtheorem{bem}[nr]{Achtung}\theoremstyle{skript}
\newcommand{\idee}[1]{\par\smallskip\noindent\colorbox{amb!12}{\parbox{\dimexpr\linewidth-2\fboxsep}{\textbf{\color{amb!85!black}Idee.} #1}}\par\smallskip}
\tcolorboxenvironment{defn}{blanker,colback=acc!4,borderline west={1.6pt}{0pt}{acc},left=4mm,right=2mm,top=1mm,bottom=1mm,before skip=8pt,after skip=8pt}
\tcolorboxenvironment{satz}{blanker,colback=amb!6,borderline west={1.6pt}{0pt}{amb},left=4mm,right=2mm,top=1mm,bottom=1mm,before skip=8pt,after skip=8pt}
\newtcolorbox{kurz}{colback=amb!7,colframe=amb!7,arc=0mm,boxsep=2mm,left=2mm,right=2mm,title={Das Wichtigste in Kürze},fonttitle=\sffamily\bfseries,coltitle=amb!80!black,colbacktitle=amb!7,attach title to upper={\par\smallskip},before skip=12pt,after skip=10pt}
\newcommand{\gkrand}[2]{\marginnote{\raggedright\footnotesize\sffamily\textbf{\color{acc}#1}\par\smallskip\rmfamily\itshape\color{black!70}#2}}
\newcommand{\warnrand}{\marginnote{\sffamily\bfseries\color{warn}\Large !}}
\newcommand{\linien}[1]{\par\smallskip\foreach \n in {1,...,#1}{\vspace{6.5mm}\noindent\textcolor{black!25}{\rule{\linewidth}{.4pt}}\par}}
\setlist{itemsep=2pt,topsep=4pt}
\begin{document}
'''

def block(b, sec, F, anim, sid, C, SOL):
    t = b['t']
    if b.get('web'): return ''
    if t == 'text': return '\n\n'.join(md(p) for p in b['p'])
    if t == 'merke':
        env = b.get('env', 'defn')
        rows = '\n'.join(r'\textbf{%s}\quad %s%s' % (md(r[0]), md(r[2]), (r'\hfill{\small\color{black!65}' + md(r[3]) + '}') if r[3] else '') + ((r'\nopagebreak\[%s\]' % r[1]) if r[1] else r'\par\smallskip') for r in b['rows'])
        return (r'\begin{%s}[%s]\hfill\par\nopagebreak' % (env, md(b['title'])) + '\n' + rows + ('\n\n' + md(b['foot']) if b.get('foot') else '') + '\n' + r'\end{%s}' % env)
    if t == 'falle': return r'\begin{bem}[%s]\warnrand ' % md(b['title']) + '\n\n'.join(md(p) for p in b['p']) + r'\end{bem}'
    if t == 'kontext':
        return (r'\begin{bsp}[Deutung im Kontext]' + '\n' + r'\emph{Im Kontext:} „' + md(b['good']) + '“\\par' + '\n' + r'\emph{Zu wenig:} „' + md(b['bad']) + '“ ' + md(b['why']) + r'\end{bsp}')
    if t == 'widget':
        fid = b['fig']
        if anim:
            frames, fps = F.ANIM(fid, C)
            body = (r'\begin{center}\begin{animateinline}[controls={play,step,stop},loop,poster=last,buttonsize=1em]{%d}' % fps + '\n' + '\n\\newframe\n'.join(frames) + '\n' + r'\end{animateinline}\end{center}' +
                    r'\marginnote{\centering\qrcode[height=2.2cm]{%s\#%s-%s}\par\smallskip\footnotesize\sffamily interaktiv im Trainer}' % (BASE, C.GROUP['slug'], sid))
        else:
            body = r'\begin{center}' + F.FIG(fid, C) + r'\end{center}'
        # Druckfassung: Sätze weglassen, die sich an die bewegliche Abbildung richten
        zeile = ' '.join(x for x in re.split(r'(?<=[.?!])\s+(?=[A-ZÄÖÜ$])', b.get('ctx') or '') if not re.search(r'\b(Ziehen|Schieben|Wählen|Verändern|Markieren|Probieren|Stellen|Tippen) Sie|können Sie ziehen', x))
        ctx = (r'\noindent\emph{' + md(zeile) + r'}\par' + '\n') if zeile else ''
        return ctx + r'\begin{figure}[h!]' + body + r'\caption{' + md(b['pcap']) + r'}\end{figure}' + '\n' + F.EXTRA(fid, C)
    if t == 'weg':
        steps = '\n'.join(r'\item %s%s' % (md(x[0]), (r'\hfill{\small\color{black!60}' + md(x[1]) + '}') if len(x) > 1 and x[1] else '') for x in b['steps'])
        return (r'\begin{weg}[%s]' % md(b['title']) + '\n' + md(b['q']) + r'\idee{%s}' % md(b['idee']) +
                r'\begin{enumerate}[label=\arabic*.,leftmargin=1.6em,itemsep=4pt]' + steps + r'\end{enumerate}' +
                r'\textbf{Ergebnis.} ' + md(b['erg']) + r'\end{weg}')
    if t == 'zuord':
        return None  # wird in den Aufgaben gesetzt
    if t == 'check':
        return None
    return ''

def _paar(r):
    # Text-Zeilen als Fließtext, sonst lässt sich die Lösungszeile nicht umbrechen
    m = re.fullmatch(r'\\text\{(.*)\}', r[0].strip())
    return (md(m.group(1)) + r' $\to$ ' if m else r'$%s\to$ ' % r[0].replace(r'\dfrac', r'\tfrac')) + r[1]

def bild(ref, breite):
    """Abbildung einer SRP-Aufgabe (gk/abb.json, SVG) als PDF einbinden."""
    import json
    k, i = ref.rsplit(':', 1); d = '/home/claude/mt/gk/tex/abb'; os.makedirs(d, exist_ok=True); f = '%s/%s-%s' % (d, k, i)
    svg = json.load(open('/home/claude/mt/gk/abb.json'))[k][int(i)]
    if 'xmlns=' not in svg: svg = svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ', 1)
    open(f + '.svg', 'w').write(svg); subprocess.run(['rsvg-convert', '-f', 'pdf', '-o', f + '.pdf', f + '.svg'], check=True)
    return r'\includegraphics[width=%s]{%s.pdf}' % (breite, f)

def luecke(o):
    """Antwort eines Lückentexts: Unicode-Formeln wie s″(t₁) oder (−∞; −2) als LaTeX-Mathematik"""
    if re.search('[′″‴∞₁]', o): return '$' + o.replace('‴', "'''").replace('″', "''").replace('′', "'").replace('₁', '_1').replace('−', '-').replace('∞', r'\infty ') + '$'
    return md(re.sub('τ([₁₂₃])', lambda m: r'$\tau_%d$' % ('₁₂₃'.index(m.group(1)) + 1), o))

def frage(b):
    """Aufgabentext samt Abbildung, Antworten zum Ankreuzen, Zuordnung oder Lücken."""
    q = md(b['q'])
    if b.get('abb'): q += r'\par\smallskip{\centering ' + bild(b['abb'], r'0.86\linewidth') + r'\par}'
    if b.get('mc'):
        n = len(b['mc']['r'])
        return q + r'\par\smallskip\emph{%s}' % ('Eine Antwort ist richtig.' if n == 1 else '%d Antworten sind richtig.' % n) + r'\begin{itemize}[label={\setlength{\fboxsep}{0pt}\fbox{\rule{0pt}{.7em}\hspace{.7em}}},leftmargin=1.8em]' + ''.join(r'\item ' + md(o) for o in b['mc']['o']) + r'\end{itemize}'
    if b.get('zu'):
        kast = r'\fbox{\rule{0pt}{1.1em}\hspace{1.1em}}'
        O = r'{\small\begin{tabularx}{\linewidth}{@{}lL@{}}' + ''.join(r'\textbf{%s} & %s\\[2pt]' % ('ABCDEFGH'[i], md(o)) for i, o in enumerate(b['zu']['o'])) + r'\end{tabularx}}'
        if b['zu']['z'][0][0].startswith('@abb:'):
            Z = ''.join(r'\begin{minipage}{0.48\linewidth}\centering ' + bild(z[0][5:], r'0.94\linewidth') + r'\par %d: %s\end{minipage}%s' % (i + 1, kast, r'\par\medskip ' if i % 2 else r'\hfill ') for i, z in enumerate(b['zu']['z']))
        else: Z = r'\begin{tabular}{@{}lc@{}}' + ''.join(r'%s & %s\\[7pt]' % (md(z[0]), kast) for z in b['zu']['z']) + r'\end{tabular}\par'
        return q + r'\par\smallskip ' + Z + r'\smallskip ' + O
    if b.get('lu'):
        return q + r'\par\smallskip ' + ''.join(md(x.replace('&lt;', '$<$')) if isinstance(x, str) else r'[\,%s\,]' % r'\,/\,'.join(luecke(o) for o in x[0]) for x in b['lu']) + r'\par\smallskip{\small\emph{Streichen Sie das Falsche weg.}}'
    return q + r'\linien{%d}' % (3 if b.get('kind') == 'open' else 2)

def aufgaben(s, SOL):
    out = []
    items = []
    for b in s['blocks']:
        if b['t'] == 'zuord':
            left = '\n'.join(r'$\displaystyle %s$ & \fbox{\rule{0pt}{1.1em}\hspace{1.1em}}\\[7pt]' % r[0] for r in b['rows'])
            right = '\n'.join(r'%s & %s\\[2pt]' % (o[0], md(o[1])) for o in b['opts'])
            wide = max(len(r[0]) for r in b['rows']) > 22
            head = md(b['title']) + ' ' + md(b['intro']) + ' ' + md(b.get('auftrag', 'Ordnen Sie jedem Ausdruck die passende Bedeutung aus A bis F zu.')) + '\\par\\smallskip' + '\n'
            if wide:
                q = (head + r'\begin{tabular}{@{}lc@{}}' + left + r'\end{tabular}\par\smallskip' +
                     r'{\small\begin{tabularx}{\linewidth}{@{}lL@{}}' + right + r'\end{tabularx}}')
            else:
                q = (head + r'\begin{minipage}[t]{0.36\linewidth}\vspace{0pt}\begin{tabular}{@{}lc@{}}' + left + r'\end{tabular}\end{minipage}\hfill' +
                     r'\begin{minipage}[t]{0.6\linewidth}\vspace{0pt}\small\begin{tabularx}{\linewidth}{@{}lL@{}}' + right + r'\end{tabularx}\end{minipage}')
            items.append(('', q, ', '.join(_paar(r) for r in b['rows'])))
    for a in s.get('aufgaben', []):
        items.append(('', md(a['q']) + r'\linien{2}', md(a['a'])))
    for b in s['blocks']:
        if b['t'] == 'check':
            items.append((('Matura · ' if re.match(r'(nach )?SRP ', b['src']) else '') + esc(b['src']), frage(b), md(b['a'])))
    if not items: return ''
    out.append(r'\Needspace{14\baselineskip}\subsection*{Aufgaben}')
    for src, q, a in items:
        out.append(r'\Needspace{12\baselineskip}\begin{auf}' + ('[%s]' % src if src else '') + r'\label{auf:%d}' % (len(SOL) + 1) + '\n' + q + r'\end{auf}')
        SOL.append((s['gk'], a))
    return '\n'.join(out)

def build(slug, anim):
    C = load('c_' + slug, '/home/claude/mt/gk/%s_content.py' % slug); F = load('f_' + slug, '/home/claude/mt/gk/%s_figs.py' % slug)
    G = C.GROUP; SOL = []
    b = [PRE.replace('%(anim)s', r'\usepackage{animate}' if anim else '').replace('%(code)s', G['code']).replace('%(title)s', G['title'])]
    # Titelseite: farbig wie im Trainer
    R = G['route']
    pts = [(0.0, 0.0), (0.9, 0.55), (1.7, 0.9), (2.1, 1.7), (2.9, 2.1), (3.9, 1.75), (4.8, 1.55), (5.5, 2.05), (5.75, 2.9), (5.35, 3.55),
           (6.0, 3.95), (6.95, 3.4), (7.85, 3.8), (8.5, 4.35), (8.35, 5.0), (7.55, 5.45), (8.6, 5.9)]
    route = []
    for k in range(16):
        (x1, y1), (x2, y2) = pts[k], pts[k + 1]
        if k + 2 <= R: route.append(r'\draw[cy,dashed,line width=1pt] (%.2f,%.2f) -- (%.2f,%.2f);' % (x1, y1, x2, y2))
        elif k + 1 == R: route.append(r'\draw[magenta!70!violet,line width=2.4pt] (%.2f,%.2f) -- (%.2f,%.2f);' % (x1, y1, x2, y2))
        else: route.append(r'\draw[dim!70,line width=1pt] (%.2f,%.2f) -- (%.2f,%.2f);' % (x1, y1, x2, y2))
    for k, (x, y) in enumerate(pts, 1):
        if k == R: route.append(r'\fill[am] (%.2f,%.2f) circle (7pt);' % (x, y))
        elif k == 17: route.append(r'\draw[cy,line width=1.2pt] (%.2f,%.2f) circle (6pt); \node[cy,font=\ommono\large,anchor=south west] at (%.2f,%.2f) {SRP};' % (x, y, x + 0.3, y + 0.1))
        else: route.append(r'\fill[%s] (%.2f,%.2f) circle (3.2pt);' % ('cy' if k < R else 'dim!80', x, y))
    b.append(r"""\begin{titlepage}\thispagestyle{empty}
\begin{tikzpicture}[remember picture,overlay]
\fill[night] (current page.south west) rectangle (current page.north east);
\begin{scope}[shift={($(current page.north west)+(10.2,-24.2)$)}]
%s
\end{scope}
\node[anchor=north west,text=cy,font=\ommono\Large] at ($(current page.north west)+(2.4,-4.2)$) {MATURATRAINER MATHEMATIK \ \textperiodcentered\ \ LERNHEFT};
\node[anchor=north west,text=am,font=\omtitle\bfseries\fontsize{110}{110}\selectfont] at ($(current page.north west)+(2.2,-5.2)$) {%s};
\node[anchor=north west,text=white,font=\omtitle\bfseries\fontsize{38}{44}\selectfont,text width=16.5cm,align=left] (T) at ($(current page.north west)+(2.4,-10.6)$) {\hyphenpenalty=10000\exhyphenpenalty=10000 %s};
\node[anchor=north west,text=white!80,font=\omserif\itshape\fontsize{18}{24}\selectfont,text width=13cm,align=left] at ($(T.south west)+(0,-0.5)$) {%s};
\node[anchor=south west,text=white!75,font=\ommono\large] at ($(current page.south west)+(2.4,3.2)$) {Station %d von 17 \ \textperiodcentered\ \ %s};
\node[anchor=south west,text=dim,font=\ommono\small] at ($(current page.south west)+(2.4,2.3)$) {OpenMath \textperiodcentered\ Dezember 2026};
\end{tikzpicture}
\end{titlepage}
""" % ('\n'.join(route), G['code'], G.get('titletex', ' '.join(r'\mbox{%s}' % w for w in G['title'].split())), md(G.get('motto', '')), R, 'mit Animationen' if anim else 'zum Lesen und Drucken'))
    # Vorwort und Inhalt
    b.append(r'\section*{Worum es geht}' + md(G['intro']) + '\n\n' + r'\emph{Laut Grundkompetenzkatalog:} ' + md(G['katalog']) + '\n\n' +
             r'\begin{tabularx}{\linewidth}{@{}lL@{}}' + '\n'.join(r'\textbf{\color{acc}%s} & %s\\[3pt]' % (s['gk'], md(s['katalog'])) for s in G['stations']) + r'\end{tabularx}')
    b.append(r'\subsection*{Aufbau des Hefts}Jeder Abschnitt gehört zu einer Grundkompetenz, die am Rand steht. Er beginnt mit dem Ziel, erklärt den Stoff mit Definitionen und Beispielen und markiert typische Fehler mit einem Rufzeichen am Rand. Am Ende stehen das Wichtigste in Kürze und Aufgaben, die Lösungen folgen hinten im Heft.' +
             (r' Die Animationen laufen in Adobe Acrobat Reader am Computer, in Foxit, Okular, PDF-XChange und im PDF-Betrachter von Firefox. Am iPad zeigen sie das Endbild; der QR-Code am Rand führt zur selben Stelle im Trainer.' if anim else ''))
    b.append(r'\renewcommand{\contentsname}{Inhalt}\setcounter{tocdepth}{1}\tableofcontents\clearpage')
    for i, s in enumerate(G['stations']):
        sid = str(i + 1)
        b.append(r'\section{%s}' % s['title'])
        b.append(r'\emph{Ziel:}\gkrand{%s}{%s} ' % (s['gk'], md(s['katalog'])) + md(s['ziel']) + '\n')
        for bl in s['blocks']:
            r = block(bl, s, F, anim, sid, C, SOL)
            if r: b.append(r)
        if s.get('kurz'): b.append(r'\begin{kurz}\begin{itemize}[leftmargin=1.2em]' + '\n'.join(r'\item ' + md(k) for k in s['kurz']) + r'\end{itemize}\end{kurz}')
        b.append(aufgaben(s, SOL))
        if i < len(G['stations']) - 1: b.append(r'\Needspace{22\baselineskip}\bigskip')
    # Zusammenfassung
    b.append(r'\clearpage\section{Zusammenfassung}\gkrand{%s}{alle Grundkompetenzen dieses Hefts}' % G['code'])
    hd = G.get('spickkopf', ['Maß', 'Formel', 'Frage', 'Einheit'])
    b.append(r'\begin{tabularx}{\linewidth}{@{}' + G.get('spickcols', r'P{3.3cm}C{3.4cm}P{3.2cm}L') + r'@{}}\toprule \textbf{%s} & \textbf{%s} & \textbf{%s} & \textbf{%s}\\\midrule' % tuple(hd) + '\n' +
             '\n'.join(r'%s & $\displaystyle %s$ & %s & %s\\[8pt]' % (md(r[0]), r[1], md(r[2]), md(r[3])) for r in G['spick']) + r'\bottomrule\end{tabularx}')
    for s in G['stations']:
        if s.get('kurz'): b.append(r'\paragraph{%s %s}' % (s['gk'], s['title']) + ' ' + ' '.join(md(k) for k in s['kurz']))
    # Lösungen
    b.append(r'\clearpage\section*{Lösungen der Aufgaben}\addcontentsline{toc}{section}{Lösungen der Aufgaben}\markright{Lösungen}')
    cur = None
    for k, (gk, a) in enumerate(SOL, 1):
        b.append(r'\textbf{Aufgabe \ref{auf:%d}}\quad %s\par\smallskip' % (k, a))
    b.append(r'\end{document}')
    return '\n'.join(b)

def compile(slug):
    for anim in (False, True):
        name = 'heft-%s%s' % (slug, '-animiert' if anim else '')
        d = '/home/claude/mt/gk/tex/' + name; os.makedirs(d, exist_ok=True)
        open(d + '/' + name + '.tex', 'w').write(build(slug, anim))
        for _ in range(2):
            subprocess.run(['xelatex', '-interaction=nonstopmode', name + '.tex'], cwd=d, stdout=subprocess.DEVNULL, timeout=900)
        log = open(d + '/' + name + '.log', errors='ignore').read()
        errs = [l for l in log.split('\n') if l.startswith('!')]
        pages = [l for l in log.split('\n') if 'Output written' in l]
        print(name, 'Fehler:', len(errs), errs[:3], pages)
        if os.path.exists(d + '/' + name + '.pdf'): shutil.copy(d + '/' + name + '.pdf', '/home/claude/mt/site/' + name + '.pdf')

if __name__ == '__main__':
    compile(sys.argv[1])
