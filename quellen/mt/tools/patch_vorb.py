p='/home/claude/mt/site/probematura.html';s=open(p).read()
old="const crit=rub.crit.map(c=>({c,ok:hit(c)})),flags=(rub.flags||[]).filter(f=>f.re.test(t)),need=rub.need==null?1:rub.need,n=crit.filter(x=>x.ok).length;"
assert old in s
s=s.replace(old,"const crit=rub.crit.map(c=>({c,ok:hit(c)})),flags=(rub.flags||[]).filter(f=>f.re.test(t)),need=rub.need==null?1:rub.need,n=crit.filter(x=>x.ok&&!x.c.opt).length;")
old="'<li class=\"'+(x.ok?'y':'')+'\"><span>'+(x.ok?'✓':'·')+'</span>'+x.c.t+'</li>'"
assert old in s
s=s.replace(old,"'<li class=\"'+(x.ok?'y':'')+'\"><span>'+(x.ok?'✓':'·')+'</span>'+x.c.t+(x.c.opt?' <i>(Ergänzung)</i>':'')+'</li>'")
old="(rub.need>1?'Nötig: alle '+rub.need+' Punkte der Liste. ':'Eine der Aussagen reicht. ')"
assert old in s
s=s.replace(old,"(rub.need>1?'Nötig sind '+rub.need+' Aussagen der Liste. ':'Eine der Aussagen reicht. ')")
# pretty printer
old="return {cv,ok,no,half,inr,IN,ARW,svgPt,dragOn,ggbView,typeIn,casStep,handStep,HANDBTNS,CASBTN,binom,symBar,fx,linEq,sameEq,vorb,vorbHTML,norm};"
assert old in s
pre=r"""function pretty(x){let s=String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  s=s.replace(/Integral\s*\(\s*([^,]+?)\s*,\s*([^,]+?)\s*,\s*([^)]+?)\s*\)/gi,'∫<sub>$2</sub><sup>$3</sup> $1 dx');
  s=s.replace(/∫\s*\(\s*([^;()]+?)\s*;\s*([^;()]+?)\s*\)/g,'∫<sub>$1</sub><sup>$2</sup>').replace(/∫\s*\[\s*([^;\]]+?)\s*;\s*([^\]]+?)\s*\]/g,'∫<sub>$1</sub><sup>$2</sup>');
  s=s.replace(/∫\s*_\s*\{?([^}\^\s]+?)\}?\s*\^\s*\{?([^}\s]+?)\}?(?=\s|\(|[a-z])/g,'∫<sub>$1</sub><sup>$2</sup>').replace(/∫\s*von\s+(\S+)\s+bis\s+(\S+)/gi,'∫<sub>$1</sub><sup>$2</sup>');
  s=s.replace(/\^\s*\(([^()]+)\)/g,'<sup>$1</sup>').replace(/\^\s*(-?[\w.,]+)/g,'<sup>$1</sup>').replace(/\*/g,' · ');return '<span class="b6" style="font-size:17px">'+s+'</span>'}
"""
s=s.replace(old,pre+old.replace("norm};","norm,pretty};"))
open(p,'w').write(s);print('ok')
