/* Maturatrainer · Erklärungen mit animierter Abbildung zu den Normalverteilungsaufgaben (OpenMath). */
(function(){
const B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const g=(m,s)=>x=>Math.exp(-0.5*Math.pow((x-m)/s,2))/(s*Math.sqrt(2*Math.PI));
const FB='rgba(31,79,191,.28)',FH='rgba(180,83,42,.45)';
const bell=(m,s,x0,x1,xt,lab)=>h=>B(h,{W:320,H:200,x0,x1,y0:0,y1:g(m,s)(m)*1.18,label:lab||'Glockenkurve',init:V=>{V.axes(xt,[],'x','');V.path(g(m,s),x0,x1,{an:''})}});
const E={
N1:{viz:h=>B(h,{W:320,H:200,x0:0,x1:13,y0:0,y1:0.45,label:'f₁ und f₂',init:V=>V.axes([2,4,6,8,10,12],[],'x','')}),steps:[
 {t:'Gipfel suchen',m:'μ<sub>1</sub> = 4 &lt; μ<sub>2</sub> = 7',x:'Der Erwartungswert liegt unter dem Gipfel.',a:V=>{V.path(g(4,1),0,13,{c:PEN});V.path(g(7,1.6),0,13,{c:PEN});V.line(4,0,4,0.4,{c:HI});V.line(7,0,7,0.25,{c:HI})}},
 {t:'Breite vergleichen',m:'σ<sub>1</sub> &lt; σ<sub>2</sub>',x:'f<sub>2</sub> ist breiter und deshalb niedriger.',a:V=>{V.line(3,g(4,1)(3),5,g(4,1)(5),{c:HI,w:3});V.line(5.4,g(7,1.6)(5.4),8.6,g(7,1.6)(8.6),{c:HI,w:3})}}]},
N2:{viz:bell(500,5,482,518,[490,500,510],'Füllmenge'),steps:[
 {t:'Fläche heißt Wahrscheinlichkeit',m:'Fläche von 495 bis 510',a:V=>V.area(g(500,5),495,510,{fill:FB})},
 {t:'Ausdruck',m:'P(495 ≤ X ≤ 510)',x:'f(510) und f(495) sind nur Höhen.',a:V=>{V.line(510,0,510,g(500,5)(510),{c:HI,w:2.5});V.line(495,0,495,g(500,5)(495),{c:HI,w:2.5})}}]},
N3:{viz:bell(0,1,-3.5,3.5,[-2,-1,1,2],'Standardnormalverteilung'),steps:[
 {t:'Gesamtfläche',m:'= 1',a:V=>V.area(g(0,1),-3.5,3.5,{fill:FB})},
 {t:'Wendestellen',m:'μ ± σ',x:'Dort wechselt die Krümmung.',a:V=>{V.pt(-1,g(0,1)(-1),{c:HI});V.pt(1,g(0,1)(1),{c:HI})}}]},
N4:{viz:bell(40,0.5,38,42,[39,39.5,40,40.5,41,41.5],'Schraubenlänge'),steps:[
 {t:'Grenze',m:'40,5 = μ + σ',a:V=>V.line(40.5,0,40.5,g(40,0.5)(40.5),{c:HI,w:2.5})},
 {t:'„mindestens“',m:'alles rechts davon',x:'Rund 16 %.',a:V=>V.area(g(40,0.5),40.5,42,{fill:FB})}]},
N5:{viz:bell(180,12,138,222,[156,168,180,192,204],'Apfelmasse'),steps:[
 {t:'σ-Regel',m:'95 % in μ ± 2σ'},
 {t:'Grenzen',m:'180 ± 24 = [156; 204]',a:V=>V.area(g(180,12),156,204,{fill:FB})}]},
N6:{viz:bell(24,3,14,34,[18,21,24,27,30],'Fahrzeit'),steps:[
 {t:'Fläche rechts von 28',m:'P(X &gt; 28) = 1 – P(X ≤ 28)',a:V=>V.area(g(24,3),28,34,{fill:FH})},
 {t:'Technologie',m:'1 – Normal(24, 3, 28) ≈ 0,091'}]},
N7:{viz:bell(15000,1200,11000,19000,[12000,15000,18000],'Lebensdauer'),steps:[
 {t:'5 % links',m:'P(X ≤ t) = 0,05',a:V=>V.area(g(15000,1200),11000,13026,{fill:FH})},
 {t:'Quantil',m:'InversNormal(15000, 1200, 0.05) ≈ 13 026',a:V=>V.line(13026,0,13026,g(15000,1200)(13026),{c:HI,w:2.5})}]},
N8:{viz:bell(1000,4.87,984,1016,[990,1000,1010],'Füllmenge'),steps:[
 {t:'Bedingung',m:'P(X &lt; 990) = 0,02',a:V=>V.area(g(1000,4.87),984,990,{fill:FH})},
 {t:'σ lösen',m:'Löse(Normal(1000, s, 990) = 0.02, s) ⇒ σ ≈ 4,87'}]},
N9:{viz:bell(50,10,15,85,[30,40,50,60,70],'X ~ N(50; 10)'),steps:[
 {t:'μ ± σ',m:'P(40 ≤ X ≤ 60) ≈ 0,68',a:V=>V.area(g(50,10),40,60,{fill:FB})},
 {t:'über μ + 2σ',m:'P(X ≥ 70) ≈ 0,023',a:V=>V.area(g(50,10),70,85,{fill:FH})}]},
N10:{viz:bell(178,7,155,201,[164,171,178,185,192],'Körpergröße'),steps:[
 {t:'Fläche links von 187',m:'P(X ≤ 187) ≈ 0,9',a:V=>V.area(g(178,7),155,187,{fill:FB})},
 {t:'Deutung',m:'90 % sind höchstens 187 cm groß',x:'187 cm ist das 90-%-Quantil.'}]},
N11:{viz:bell(250,4,237,263,[242,246,250,254,258],'Kaffeepackungen'),steps:[
 {t:'Ränder',m:'je 5 % links und rechts',a:V=>{V.area(g(250,4),237,243.42,{fill:FH});V.area(g(250,4),256.58,263,{fill:FH})}},
 {t:'Quantile',m:'[243,42; 256,58]',a:V=>V.area(g(250,4),243.42,256.58,{fill:FB})}]},
N12:{viz:bell(213.96,6,195,233,[200,210,220,230],'Füllmenge Becher'),steps:[
 {t:'Bedingung',m:'P(X &lt; 200) = 0,01',a:V=>V.area(g(213.96,6),195,200,{fill:FH})},
 {t:'μ lösen',m:'200 = μ – 2,326 · 6 ⇒ μ ≈ 213,96',a:V=>V.line(213.96,0,213.96,g(213.96,6)(213.96),{c:PEN,w:2.5})}]}
};
const TD=window.TERMDATA&&window.TERMDATA['nv-2027'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
