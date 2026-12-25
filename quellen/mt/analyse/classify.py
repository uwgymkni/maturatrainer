import json,re
it=json.load(open('items.json'))
def kw(t,b,words): 
    s=(t+' '+b).lower(); return any(w in s for w in words)
def cls(o):
    if o['gk']: 
        g=o['gk'][0].replace(' ','')
        return g[:2]+' '+g[2], g[:2]+' '+g[2:], 'KH'
    n=o['nr'];t=o['title'];b=o['body'][:400];tl=t.lower()
    if n<=6:
        if kw(tl,'',['zahl','term','definitionsmenge','mengen']): g='AG 1'
        elif kw(tl,'',['vektor','gerade','normal','punkt','quader','spiegeln','parameterdarstellung','drehzylinder','position','wegbeschreibung','schiff','rechteckseite','raum']): g='AG 3'
        elif kw(tl,'',['dreieck','sin','cos','winkel','einheitskreis','rampe','sendemast','segelboot','gang','hochstein','treppe','intervalle','viereck','bewegung eines objekts']): g='AG 4'
        else: g='AG 2'
    elif n<=12:
        if kw(tl,'',['sinus','perioden','winkelfunktion','töne','windrad','sinuswert']) or ('sin(' in b and n==12): g='FA 6'
        elif kw(tl,'',['exponential','halbwert','verdoppel','zins','bakteri','zerfall','medikament','grippe','brutpaar','aufrufe','sauerstoff','gamma','wirkstoff','kapital','bevölkerungszahl','funktionsterm','wachstum']): g='FA 5'
        elif kw(tl,'',['indirekt','potenz','ungerade']): g='FA 3'
        elif kw(tl,'',['polynom','quadratisch','nullstellen','kosten','gewinn','erlös','orangensaft','argument','extremstellen']): g='FA 4'
        elif kw(tl,'',['linear','direkte','kerze','brücke','rennrad','erdgas','umfang','swimmingpool','abfüllmaschine','proportional']): g='FA 2'
        else: g='FA 1'
    elif n<=18:
        if kw(tl,'',['integral','fläche','zufluss','zurückgelegter weg','wasserzufluss','pilzsporen','grenzkosten','baumwachstum','beschleunigungsphase','summenregel','befüllen','benzinverbrauch','gartenteich']) and not (n<=14 and 'zurückgelegter weg' in tl): g='AN 4'
        elif kw(tl,'',['regeln','differenzieren','ableitungsregeln','erste ableitung','sinusfunktion','ableitungsfunktionen']) : g='AN 2'
        elif kw(tl,'',['änderung','differenzenquotient','differenzen-','mittlere','tangentensteigung','sekante','bitcoin','kontostand','diät','baby','abkühlung','population','co2','staffel','radfahren','temperaturverlauf','wassertemperatur','luftdruck','preisunterschied','radfahrer','differenzengleichung','karpfen','bevölkerungsentwicklung','treibstoff','zurückgelegter weg','autofahrt','wassertank','fallschirm','radfahrerin']): g='AN 1'
        else: g='AN 3'
    else:
        if kw(tl,'',['korkender','konfidenz']): g='WS 4'
        elif kw(tl,'',['binomial','qualität','versuchsreihe','therapie','medikament','elektrobau','computerspiel','experiment','farbfehl','rauch','kurzsicht','approximation','brettspiel']): g='WS 3'
        elif kw(tl,'',['zufallsvariable','erwartungswert','wahrscheinlichkeitsverteilung','glücksrad','glücksspiel','gewinnspiel','elfmeter','spielwürfel']) and not (o['term']=='2023-09' and n==21): g='WS 3'
        elif kw(tl,'',['median','mittel','kennzahl','diagramm','boxplot','datenliste','gehälter','statistik','stängel','gehalt','einkommen','vermögen','geburten','sudoku','alarme','datenliste','körpergröße','wahl','geschwindigkeitskontrolle','schularbeit','tageshöchst','pizza','gartenprodukte','produktbeurteilung','studium','aufnahmetest','fußball','monatsgehälter','kursbesuche','geschwister','mailadressen','durchschnitt','vergleich zweier','arithmetisches','vogelzählung','vorzeichen']): g='WS 1'
        else: g='WS 2'
    return g,g,'OM'
rows=[]
for o in it:
    if o['nr']>24: continue
    g,full,src=cls(o); o['grp']=g; o['src']=src; o['code']=full
    rows.append(o)
json.dump(rows,open('t1.json','w'),ensure_ascii=False)
for o in rows: print(o['term'],o['nr'],o['grp'],o['src'],o['title'][:40])
