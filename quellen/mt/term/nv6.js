/* Maturatrainer · Erklärungen zu den Normalverteilungsaufgaben N13–N30 (OpenMath). */
(function(){
const B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A';
const g=(m,s)=>x=>Math.exp(-0.5*Math.pow((x-m)/s,2))/(s*Math.sqrt(2*Math.PI));
const FB='rgba(31,79,191,.28)',FH='rgba(180,83,42,.45)';
const bell=(m,s,x0,x1,xt,lab,y1)=>h=>B(h,{W:320,H:200,x0,x1,y0:0,y1:y1||g(m,s)(m)*1.18,label:lab||'Glockenkurve',init:V=>{V.axes(xt,[],'x','');V.path(g(m,s),x0,x1,{an:''})}});
const E={
N13:{viz:h=>B(h,{W:320,H:200,x0:-6,x1:6,y0:0,y1:0.45,label:'σ wird größer',init:V=>{V.axes([-4,-2,2,4],[],'x','');V.path(g(0,1),-6,6,{an:''})}}),steps:[
 {t:'σ vergrößern',m:'breiter',a:V=>V.path(g(0,2),-6,6,{c:PEN})},{t:'Fläche bleibt 1',m:'breiter ⇒ niedriger, Gipfel bleibt bei μ',a:V=>V.line(0,0,0,0.4,{c:HI})}]},
N14:{viz:bell(12,3,2,22,[6,9,12,15,18],'Wartezeit'),steps:[
 {t:'Gipfel bei μ',m:'μ = 12',a:V=>V.line(12,0,12,g(12,3)(12),{c:PEN})},{t:'Wendestellen',m:'μ ± σ = 9 und 15',a:V=>{V.pt(9,g(12,3)(9),{c:HI});V.pt(15,g(12,3)(15),{c:HI,lab:'15'})}}]},
N15:{viz:bell(8,1.5,2,14,[4,6,8,10,12],'Parameter ablesen'),steps:[
 {t:'μ unter dem Gipfel',m:'μ = 8',a:V=>V.line(8,0,8,g(8,1.5)(8),{c:PEN})},{t:'σ bis zur Wendestelle',m:'9,5 – 8 = 1,5',a:V=>{V.pt(9.5,g(8,1.5)(9.5),{c:HI});V.line(8,g(8,1.5)(9.5),9.5,g(8,1.5)(9.5),{c:HI,w:3})}}]},
N16:{viz:bell(50,2,43,57,[46,48,50,52,54],'μ = 50, σ = 2'),steps:[
 {t:'Gipfel',m:'bei 50',a:V=>V.line(50,0,50,g(50,2)(50),{c:PEN})},{t:'Wendestellen',m:'48 und 52',a:V=>{V.pt(48,g(50,2)(48),{c:HI});V.pt(52,g(50,2)(52),{c:HI})}}]},
N17:{viz:bell(0,1,-3.5,3.5,[-1,1],'Symmetrie'),steps:[
 {t:'Spiegelbild',m:'P(X ≤ μ – a) = P(X ≥ μ + a)',a:V=>{V.area(g(0,1),-3.5,-1,{fill:FB});V.area(g(0,1),1,3.5,{fill:FB})}},{t:'Hälfte',m:'P(X ≤ μ) = 0,5',a:V=>V.area(g(0,1),-3.5,0,{fill:FH})}]},
N18:{viz:bell(600,40,480,720,[520,560,600,640,680],'Akkulaufzeit'),steps:[
 {t:'560 = μ – σ',m:'in μ ± σ: 68 %',a:V=>V.area(g(600,40),560,640,{fill:FB})},{t:'links davon',m:'(100 % – 68 %) : 2 = 16 %',a:V=>V.area(g(600,40),480,560,{fill:FH})}]},
N19:{viz:bell(50,2,43,57,[46,48,50,52,54],'Körperlänge'),steps:[
 {t:'Fläche bis 52',m:'≈ 0,841',a:V=>V.area(g(50,2),43,52,{fill:FB})},{t:'minus Fläche bis 47',m:'0,841 – 0,067 ≈ 0,775',a:V=>V.area(g(50,2),43,47,{fill:FH})}]},
N20:{viz:bell(4.2,0.8,1.8,6.6,[2.6,3.4,4.2,5,5.8],'Paketmasse'),steps:[
 {t:'Zuschlag ab 5,5 kg',m:'Fläche rechts von 5,5',a:V=>V.area(g(4.2,0.8),5.5,6.6,{fill:FH})},{t:'Ergebnis',m:'1 – 0,948 ≈ 0,052'}]},
N21:{viz:bell(4.6,0.3,3.7,5.5,[4,4.3,4.6,4.9,5.2],'Sprungweite'),steps:[
 {t:'90 % rechts',m:'also 10 % links von d',a:V=>V.area(g(4.6,0.3),3.7,4.216,{fill:FH})},{t:'Quantil',m:'d = InversNormal(4.6, 0.3, 0.1) ≈ 4,22',a:V=>V.line(4.216,0,4.216,g(4.6,0.3)(4.216),{c:PEN,w:2.5})}]},
N22:{viz:bell(20,0.1,19.65,20.35,[19.8,20,20.2],'Bolzen'),steps:[
 {t:'95 % in μ ± 2σ',m:'2σ = 0,2',a:V=>V.area(g(20,0.1),19.8,20.2,{fill:FB})},{t:'σ',m:'σ ≈ 0,1 (genauer 0,2 : 1,96 ≈ 0,102)'}]},
N23:{viz:bell(30,6,12,48,[18,24,30,36,42],'Lieferzeit'),steps:[
 {t:'Fläche rechts von 40',m:'P(X &gt; 40) ≈ 0,048',a:V=>V.area(g(30,6),40,48,{fill:FH})},{t:'Deutung',m:'rund 4,8 % der Lieferungen dauern länger als 40 min'}]},
N24:{viz:bell(1,0.012,0.96,1.04,[0.98,1,1.02],'Füllmenge'),steps:[
 {t:'höchstens 0,98',m:'Fläche links: P(X ≤ 0,98)',a:V=>V.area(g(1,0.012),0.96,0.98,{fill:FB})},{t:'mehr als 1,02',m:'Fläche rechts: 1 – P(X ≤ 1,02)',a:V=>V.area(g(1,0.012),1.02,1.04,{fill:FH})}]},
N25:{viz:h=>B(h,{W:320,H:200,x0:15,x1:105,y0:0,y1:0.046,label:'Klasse A und B',init:V=>{V.axes([30,50,60,70,90],[],'x','');V.path(g(60,10),15,105,{an:''})}}),steps:[
 {t:'Klasse B breiter',m:'σ = 15 statt 10',a:V=>V.path(g(60,15),15,105,{c:PEN})},{t:'Rand dicker, Mitte dünner',m:'über 80: B größer; 50 bis 70: B kleiner',a:V=>V.area(g(60,15),80,105,{fill:FH})}]},
N26:{viz:bell(18,2.5,10,26,[13,15.5,18,20.5,23],'Temperatur'),steps:[
 {t:'68 % in μ ± σ',m:'18 ± 2,5',a:V=>V.area(g(18,2.5),15.5,20.5,{fill:FB})},{t:'Grenzen',m:'15,5 °C und 20,5 °C'}]},
N27:{viz:bell(100,15,50,150,[70,85,100,115,130],'Testergebnis'),steps:[
 {t:'80 % in der Mitte',m:'je 10 % außen',a:V=>{V.area(g(100,15),50,80.78,{fill:FH});V.area(g(100,15),119.22,150,{fill:FH})}},{t:'Quantile',m:'[80,78; 119,22]',a:V=>V.area(g(100,15),80.78,119.22,{fill:FB})}]},
N28:{viz:bell(0,1,-3.5,3.5,[-1,1],'Dichte'),steps:[
 {t:'Gipfel',m:'f(μ) ist der größte Funktionswert',a:V=>V.pt(0,g(0,1)(0),{c:HI,lab:'f(μ)'})},{t:'Höhe, keine Wahrscheinlichkeit',m:'P(X = μ) = 0'}]},
N29:{viz:bell(250,6,232,268,[238,244,250,256,262],'Füllmenge'),steps:[
 {t:'Hälfte links von μ',m:'μ = 250',a:V=>V.area(g(250,6),232,250,{fill:FB})},{t:'84 % links von μ + σ',m:'256 = μ + σ ⇒ σ ≈ 6',a:V=>V.area(g(250,6),250,256,{fill:FH})}]},
N30:{viz:bell(10,2,3,17,[4,7,10,13,16],'Randflächen'),steps:[
 {t:'Gleich weit von μ',m:'7 und 13 je 3 entfernt',a:V=>{V.area(g(10,2),3,7,{fill:FB});V.area(g(10,2),13,17,{fill:FB})}},{t:'Symmetrie',m:'P(X ≤ 7) = P(X ≥ 13) ≈ 0,067'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['nv-2027'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
