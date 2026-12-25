from lib import *
c=Co('an1')
w=c.w('AN 1.2','secant');w['ctx']='Eine Skifahrerin ist beim Start der Messung schon mit 2 m/s unterwegs und wird schneller. $s(t)=0{,}4\\,t^2+2\\,t$ ist ihr Weg in Metern nach $t$ Sekunden. Wie schnell ist sie genau nach 4 Sekunden?'
w['caption']='Machen Sie $h$ kleiner und beobachten Sie die Sekante.'
z=c.b('AN 1.2','zuord');z['heft']=True
w=c.w('AN 1.3','translate');w['ctx']='Eine Zahl ist noch keine Antwort. Wählen Sie eine Situation und ein Änderungsmaß und sehen Sie, welcher Satz daraus wird.';w['caption']='Tippen Sie auf die unterstrichenen Teile des Satzes.'
c.save()
j=Js('an1')
j.one("""<div class="ctl bst"><span class="bl">Bausteine</span><div class="seg">'+[['zeit','Zeit'],['gr','Größe'],['art','Art'],['wert','Wert'],['ri','Richtung']].map(q=>'<button type="button" aria-pressed="false" data-k-b="'+q[0]+'">'+q[1]+'</button>').join('')+'</div><button type="button" class="btn sec nx" data-nx="1">Nächster Baustein</button></div>""","")
j.one("  ctl.querySelector('[data-nx]').onclick=()=>{const i=KEYS.indexOf(FOC);focus(KEYS[(i+1)%KEYS.length],true)};\n","")
j.one("'<span data-k=\"'+k+'\"'+(FOC===k?' class=\"on\"':'')+'>'+t+'</span>'","'<span role=\"button\" tabindex=\"0\" data-k=\"'+k+'\"'+(FOC===k?' class=\"on\"':'')+'>'+t+'</span>'")
j.one("'Tippen Sie auf einen Baustein, um ihn im Satz zu sehen.'","'Tippen Sie auf einen unterstrichenen Teil: Wozu braucht ihn der Satz?'")
j.one("{q:'Wie schnell ist der Körper **genau bei $t=6$**? Stellen Sie es ein.'","{q:'Wie schnell ist die Skifahrerin **genau bei $t=6$**? Stellen Sie es ein.'")
j.save()
c=Co('an2')
a='In 15 Maturaterminen seit 2021 kam AN 2 sechsmal vor';assert a in c.G['intro'];c.G['intro']=c.G['intro'].replace(a,'In 17 Maturaterminen seit 2021 kam AN 2 siebenmal vor')
c.w('AN 2.1','werkstatt')['ctx']='Drei Funktionen, vier Regeln. Überlegen Sie bei jedem Schritt zuerst selbst, welche Regel an der Reihe ist.'
c.w('AN 2.1','stauch')['ctx']='$\\sin(k\\cdot x)$ ist derselbe Graph, nur waagrecht zusammengeschoben oder auseinandergezogen.'
c.w('AN 2.1','zahlen')['ctx']='So fragt die Matura gern: ohne Funktionsterm, nur mit einzelnen Werten der Ableitungen.'
c.save()
c=Co('an3')
c.w('AN 3.1','trace')['ctx']='Eine Radtour: Oben ist das Höhenprofil $f$, unten wird an jeder Stelle die Steigung eingetragen.'
c.w('AN 3.1','plusc')['ctx']='Zwei Wanderinnen gehen dieselbe Strecke, starten aber auf verschiedener Seehöhe.'
c.b('AN 3.3','kontext')['heft']=True
m=c.b('AN 3.3','merke');m['rows']=[r for r in m['rows'] if r[0]!='Tangente']
c.save()
c=Co('an4')
c.w('AN 4.3','pendel')['ctx']='Ein Konto mit Ein- und Auszahlungen: Über der Achse kommt Geld dazu, darunter fließt es ab.'
c.w('AN 4.3','teich')['ctx']='Zu Beginn sind 200 L im Teich. Die Zuflussrate $r$ wird kleiner und irgendwann negativ.'
c.w('AN 4.3','teich')['caption']='Oben die Zuflussrate, unten die Wassermenge. Ziehen Sie die Zeit.'
k=c.b('AN 4.3','kontext');k.update(good='In den ersten 5 Sekunden legt das Auto insgesamt 60 Meter zurück.',bad='Die Fläche unter der Kurve ist 60.',why='$\\int_0^5 v(t)\\,\\mathrm{d}t=60$: Im Kontext nennt man die Größe (Weg), den Zeitraum und die Einheit, hier Meter und nicht Meter pro Sekunde.')
c.save()
