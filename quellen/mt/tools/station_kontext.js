
/* 5 Operatoren und Kontext */
const OPS=[
 {k:'ber',n:'Berechnen, ermitteln',will:'Ein Ergebnis, das aus einer Rechnung entsteht. Der Rechenweg ist empfohlen, die richtige Zahl allein bringt aber schon den Punkt.',nicht:'Nur der Ansatz ohne Ergebnis, oder mehrere Ergebnisse zur Auswahl.',bsp:'25a2 (Sept. 2026): d = 41,0 mm'},
 {k:'ang',n:'Angeben',will:'Das Ergebnis hinschreiben. Weder Rechnung noch Begründung sind verlangt.',nicht:'Ein Ergebnis, das nicht klar erkennbar ist, etwa zwischen durchgestrichenen Versuchen.',bsp:'Aufgabe 4 (Sept. 2026): b₂ = 8'},
 {k:'auf',n:'Aufstellen',will:'Eine Formel, einen Term oder eine Gleichung mit den Bezeichnungen der Angabe. Steht „mithilfe von r“, muss r vorkommen.',nicht:'Eine ausgerechnete Zahl statt der Formel, z. B. A = 15 statt A = 36 – ∫₀⁶ r(x) dx.',bsp:'27a1 (Sept. 2026): A = 36 – ∫₀⁶ r(x) dx'},
 {k:'beg',n:'Begründen, zeigen',will:'Ein mathematisches Argument, das die Aussage erzwingt. Beim Zeigen beide Seiten ausrechnen und vergleichen.',nicht:'Die Behauptung mit anderen Worten wiederholen: „Lisa hat recht, weil die Fixkosten egal sind.“',bsp:'27a2 (Sept. 2026): 0,340 &lt; 0,417'},
 {k:'deu',n:'Interpretieren, deuten',will:'Die Zahl in die Sprache der Situation übersetzen: Größe, wann, welche Art von Änderung, wie viel, Richtung. Siehe Satzbaukasten unten.',nicht:'Mathematische Wörter ohne Bezug: „Die Steigung bei 3 ist –2.“',bsp:'„Um 14 Uhr nimmt die Wassertemperatur momentan um 1,5 °C pro Stunde ab.“'},
 {k:'ank',n:'Ankreuzen, ergänzen, zuordnen',will:'Geschlossene Formate. Die Regeln dazu stehen in Station 2 und 3.',nicht:'Mehr Kreuze als verlangt. Dann gibt es keinen Punkt.',bsp:'[2 aus 5], Lückentext, Zuordnung'}];
let opSel='deu';
function renderOps(){$('opTabs').innerHTML=OPS.map(o=>'<button role="tab" aria-selected="'+(o.k===opSel)+'" data-o="'+o.k+'">'+o.n+'</button>').join('');const o=OPS.find(x=>x.k===opSel);
  $('opPanel').innerHTML='<div class="box"><div class="b6" style="color:var(--green);font-size:13px">Das wird verlangt</div><p style="margin:8px 0 0">'+o.will+'</p></div><div class="box"><div class="b6" style="color:var(--coral);font-size:13px">Das reicht nicht</div><p style="margin:8px 0 0">'+o.nicht+'</p></div><div class="box" style="grid-column:1/-1"><div class="b6" style="color:var(--cyan);font-size:13px">Beispiel</div><p style="margin:8px 0 0">'+o.bsp+'</p></div>';
  document.querySelectorAll('#opTabs button').forEach(b=>b.onclick=()=>{opSel=b.dataset.o;renderOps()})}
renderOps();

const SB=[
 {n:'Momentan',task:'Die Funktion T beschreibt die Wassertemperatur eines Sees in °C, t ist die Zeit in Stunden ab Mitternacht.<div class="ast">Interpretieren Sie T′(14) = –1,5 im gegebenen Kontext.</div>',
  slots:[['Wann',[['Um 14 Uhr',1,'Die Ableitung gehört zu einem Zeitpunkt.'],['In den ersten 14 Stunden',0,'Ein Zeitraum passt zu einem Differenzenquotienten oder Integral, nicht zu T′(14).'],['Bei 14 °C',0,'14 ist die Zeit, nicht die Temperatur.']]],
   ['Was',[['nimmt die Wassertemperatur',1,'Die Größe ist beim Namen genannt.'],['ist die Steigung von T',0,'Mathematisch richtig, aber nicht im Kontext.'],['beträgt die Wassertemperatur',0,'Das wäre T(14), der Wert selbst, nicht seine Änderung.']]],
   ['Wie',[['momentan um 1,5 °C pro Stunde ab.',1,'Art, Wert, Einheit mit „pro“ und Richtung.'],['um 1,5 °C ab.',0,'Ohne „pro Stunde“ klingt es nach einer Gesamtänderung.'],['auf –1,5 °C.',0,'Die Ableitung ist kein Temperaturwert.']]]]},
 {n:'Durchschnittlich',task:'N(t) gibt die Anzahl der Personen in einem Freibad an, t ist die Zeit in Stunden ab Mitternacht.<div class="ast">Interpretieren Sie '+'<span class="frac"><span>N(10) – N(4)</span><span>6</span></span> = 150 im gegebenen Kontext.</div>',
  slots:[['Wann',[['Zwischen 4 Uhr und 10 Uhr',1,'Der Differenzenquotient gehört zu einem Zeitraum.'],['Um 10 Uhr',0,'Ein Zeitpunkt passt zur Ableitung.'],['In 6 Stunden',0,'Welche 6 Stunden? Der Zeitraum muss klar sein.']]],
   ['Was',[['nimmt die Anzahl der Personen im Bad',1,'Die Größe ist beim Namen genannt.'],['ist die mittlere Steigung von N',0,'Richtig, aber nicht im Kontext.'],['kommen',0,'N zählt, wie viele gerade da sind. Wer kommt und wer geht, weiß man nicht.']]],
   ['Wie',[['durchschnittlich um 150 Personen pro Stunde zu.',1,'Art, Wert, Einheit mit „pro“ und Richtung.'],['um 150 Personen zu.',0,'Insgesamt waren es 6 · 150 = 900 Personen mehr.'],['momentan um 150 Personen pro Stunde zu.',0,'Momentan wäre die Ableitung.']]]]},
 {n:'Insgesamt',task:'v(t) ist die Geschwindigkeit eines Autos in m/s, t die Zeit in Sekunden.<div class="ast">Interpretieren Sie ∫<sub>0</sub><sup>5</sup> v(t) dt = 40 im gegebenen Kontext.</div>',
  slots:[['Wann',[['In den ersten 5 Sekunden',1,'Das Integral läuft über einen Zeitraum.'],['Nach 5 Sekunden',0,'Klingt nach einem Zeitpunkt.'],['In 40 Sekunden',0,'40 ist das Ergebnis, nicht die Zeit.']]],
   ['Was',[['legt das Auto',1,'Integral der Geschwindigkeit ist der Weg.'],['ist die Fläche unter v',0,'Richtig, aber nicht im Kontext.'],['beschleunigt das Auto',0,'Beschleunigung wäre v′.']]],
   ['Wie',[['insgesamt 40 m zurück.',1,'Gesamtänderung in der Einheit der Größe, ohne „pro“.'],['40 m/s zurück.',0,'m/s ist eine Geschwindigkeit, kein Weg.'],['durchschnittlich 40 m pro Sekunde zurück.',0,'Durchschnittlich wären 40 : 5 = 8 m/s.']]]]}];
let sbSel=0,sbPick=[null,null,null];
function renderSB(){$('sbTabs').innerHTML=SB.map((e,i)=>'<button role="tab" aria-selected="'+(i===sbSel)+'" data-i="'+i+'">'+e.n+'</button>').join('');const e=SB[sbSel];$('sbTask').innerHTML=e.task;
  $('sbSlots').innerHTML=e.slots.map((sl,k)=>'<div><div class="b6" style="color:var(--tx3);font-size:13px;margin-bottom:6px">'+sl[0]+'</div>'+sl[1].map((o,j)=>'<button class="btn sec" data-k="'+k+'" data-j="'+j+'" aria-pressed="'+(sbPick[k]===j)+'" style="width:100%;justify-content:flex-start;min-height:44px;margin-bottom:6px;font-size:15px;text-align:left;'+(sbPick[k]===j?'border-color:var(--amber);background:var(--panel2)':'')+'">'+o[0]+'</button>').join('')+'</div>').join('');
  const out=$('sbOut');if(sbPick.some(x=>x==null)){out.style.display='none'}else{const ch=sbPick.map((j,k)=>e.slots[k][1][j]),good=ch.every(c=>c[1]);out.style.display='block';out.className='verdict '+(good?'v2':'v0');
    out.innerHTML='<div style="font-size:17px;margin-bottom:8px">„'+ch.map(c=>c[0]).join(' ')+'“</div>'+ch.map(c=>'<div>'+(c[1]?'✓ ':'✗ ')+c[2]+'</div>').join('')}
  document.querySelectorAll('#sbTabs button').forEach(b=>b.onclick=()=>{sbSel=+b.dataset.i;sbPick=[null,null,null];renderSB()});
  document.querySelectorAll('#sbSlots button').forEach(b=>b.onclick=()=>{sbPick[+b.dataset.k]=+b.dataset.j;renderSB()})}
renderSB();

/* Vorbewertung (gleiche Logik wie in der Probematura) */
const KX={min:6,need:4,crit:[
 {t:'Größe genannt: die Kosten',any:[/kosten/i]},
 {t:'Stelle genannt: bei 100 Stück',any:[/100\s*(stück|st\.|produkt|einheit|teil)/i,/hundert/i,/100\.?\s*(stück|produkt)/i]},
 {t:'Änderung pro weiterem Stück',any:[/pro (stück|einheit|weiter|zusätzlich)/i,/je (stück|weiter|zusätzlich)/i,/(weiteres|zusätzliches|nächstes|101\.?) (stück|produkt)/i,/€\s*\/\s*stück/i]},
 {t:'Wert mit Einheit: um 2,5 €',any:[/2[,.]5\s*(€|euro)/i,/2[,.]50\s*(€|euro)/i]},
 {t:'„momentan“ oder „ungefähr“ (Ableitung ist eine Näherung)',opt:true,any:[/momentan|ungefähr|etwa|näherungsweise|rund|ca\./i]}],
 flags:[{re:/kosten\w*\s+(betragen|sind|liegen bei)\s+2[,.]5/i,msg:'„Die Kosten betragen 2,5 €“ wäre K(100) = 2,5. K′ ist eine Änderungsrate.',fatal:true},{re:/steigung|ableitung/i,msg:'Fachwörter wie Steigung oder Ableitung gehören nicht in den Antwortsatz.'}]};
function vorb(rub,text){const t=String(text||'').replace(/\s+/g,' ').trim(),words=t?t.split(' ').length:0,hit=c=>(c.all||[]).every(r=>r.test(t))&&(!c.any||c.any.some(r=>r.test(t)));
  const crit=rub.crit.map(c=>({c,ok:hit(c)})),flags=rub.flags.filter(f=>f.re.test(t)),n=crit.filter(x=>x.ok&&!x.c.opt).length;let v,cls;
  if(!t){v='Noch nichts geschrieben.';cls='v0'}else if(words<rub.min){v='Voraussichtlich 0 P.: zu kurz für eine Deutung.';cls='v0'}else if(flags.some(f=>f.fatal)){v='Voraussichtlich 0 P.';cls='v0'}else if(n>=rub.need){v=flags.length?'Voraussichtlich 1 P., eine Formulierung sollten Sie prüfen.':'Voraussichtlich 1 P.';cls=flags.length?'v1':'v2'}else if(n>0){v='Unsicher: '+n+' von '+rub.need+' Zutaten gefunden.';cls='v1'}else{v='Voraussichtlich 0 P.';cls='v0'}
  return '<div class="verdict '+cls+'" style="color:inherit"><b>Vorbewertung: '+v+'</b>'+crit.map(x=>'<div>'+(x.ok?'✓ ':'· ')+x.c.t+(x.c.opt?' (Ergänzung)':'')+'</div>').join('')+flags.map(f=>'<div>! '+f.msg+'</div>').join('')+'</div>'}
$('kxCheck').onclick=()=>{$('kxOut').innerHTML=vorb(KX,$('kxText').value)};
$('kxSol').onclick=()=>{$('kxOut').innerHTML='<div class="verdict v2">Bei einer Produktion von 100 Stück steigen die Kosten pro zusätzlichem Stück momentan um 2,5 €. Anders gesagt: Das 101. Stück kostet ungefähr 2,5 € zusätzlich.</div>'};
