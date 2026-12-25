from lib import *
c=Co('ag3')
c.w('AG 3.2','pfeil')['ctx']='Eine Drohne fliegt geradlinig von $A$ nach $B$. Der Funkspruch mit dem Kurs soll so kurz wie möglich sein.'
c.chk('AG 3.1',0,q='Am Mittwoch wurden $W=(80\\,|\\,60\\,|\\,40)$ Stück verkauft, die Preise sind $P=(0{,}5\\,|\\,1{,}2\\,|\\,1{,}5)$ in Euro. Berechnen Sie $W\\cdot P$ und geben Sie an, was die Zahl bedeutet.',fields=[['W\\cdot P',172,0.01]],
  a='$80\\cdot 0{,}5+60\\cdot 1{,}2+40\\cdot 1{,}5=40+72+60=172$. Der Umsatz am Mittwoch beträgt 172 €.')
c.save()
j=Js('ag3')
j.one("NAM=['Semmel','Kipferl','Brezel'];let ex='MP';","NAM=['Semmel','Kipferl','Brezel'];let ex='MD';")
import re
j.s,n=re.subn(r"g⃗","'+tex('\\\\\\\\vec g')+'",j.s);print('Vektorpfeile',n)
j.one("Negatives t: man geht gegen die Richtung von","Negatives t: Man geht gegen die Richtung von")
j.save()
c=Co('ag4')
c.w('AG 4.1','dreieck')['ctx']='Die Rampe geht von $A$ hinauf zum Eingang $B$. Eine Rampe für den Rollstuhl soll höchstens 6 % Steigung haben: auf 100 cm waagrecht höchstens 6 cm hinauf.'
c.save()
j=Js('ag4')
j.one("function dreieck(fig,ctl){let b=[470,90],ask='G';","function dreieck(fig,ctl){let b=[500,205],ask='G';")
j.one("Math.max(40,Math.min(240,y))","Math.max(40,Math.min(264,y))")
j.one("path=[[470,90],[300,60],[520,200],[230,150],[470,90]]","path=[[500,205],[300,60],[520,200],[230,150],[500,205]]")
j.one("+'. Probe mit den Zahlen im Bild: '+F[1]+'.';","+'. Probe mit den Zahlen im Bild: '+F[1]+'.<br>Steigung: tan α = '+nf(Math.tan(al)*100,1)+' %'+(Math.tan(al)<=.0605?'. Als Rollstuhlrampe geeignet.':', für eine Rollstuhlrampe zu steil.');")
j.one("function kreis(fig,ctl){let a=73,pt='sin';","function kreis(fig,ctl){let a=50,pt='sin';")
j.one(" dreieck:[\n"," dreieck:[\n  {q:'Machen Sie aus dem Dreieck eine erlaubte Rampe: höchstens 6 % Steigung.',ok:s=>Math.abs(Math.tan(s.al*Math.PI/180)-0.06)<=0.011,no:s=>Math.tan(s.al*Math.PI/180)<0.049?'Das ist noch flacher als nötig. Etwas steiler geht.':'',tip:'6 % Steigung heißt $\\\\tan\\\\alpha=0{,}06$. Ziehen Sie $B$ weit nach unten.',yes:'$\\\\tan\\\\alpha=0{,}06$ gehört zu rund 3,4°. So flach muss eine Rollstuhlrampe sein.'},\n")
j.save()
t=open('/home/claude/mt/tools/mk_texte.py').read()
a="'ag4:dreieck':{2:["
assert t.count(a)==1
t=t.replace(a,"'ag4:dreieck':{0:['Höchstens **6 % Steigung**: Welcher Winkel ist das ungefähr?',['3,4°','6°','60°'],0,'Ziehen Sie $B$ nach unten, bis die Steigung 6 % beträgt.'],\n 3:[")
t=t.replace("'ag4:dreieck':{0:'Die Hypotenuse liegt","'ag4:dreieck':{1:'Die Hypotenuse liegt")
t=t.replace("'ag1:defm':{0:['Darf man","'ag1:gleich':{0:['Sind $(x+3)^2$ und $x^2+9$ äquivalent?',['Ja','Nein'],1,'Prüfen Sie das erste Paar mit einer anderen Zahl als 0.'],\n 1:['Sind $2(x-1)+3$ und $2x+1$ äquivalent?',['Ja','Nein'],0,'Wählen Sie das zweite Paar und testen Sie ein paar Zahlen.']},\n'ag1:defm':{0:['Darf man")
t=t.replace("""i=s.index("const CLAIMS={")""","""i=s.index("const CLAIMS={")""")
t=t.replace("""t=len(re.findall(r",true\\]",cl))""","""one("['Minus 25 % und danach plus 20 % ergibt insgesamt minus 5 %.',false]","['Minus 30 % und danach plus 20 % ergibt insgesamt minus 10 %.',false]")
t=len(re.findall(r",true\\]",cl))""")
open('/home/claude/mt/tools/mk_texte.py','w').write(t)
