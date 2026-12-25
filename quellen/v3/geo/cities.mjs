import fs from 'fs';import {createRequire} from 'module';const r=createRequire('/home/claude/v3/geo/atc/package/');
let c;try{c=r('./index.js')}catch(e){console.log('need',e.message.split('\n')[0]);process.exit(1)}
const o=c.map(x=>({n:x.name,p:x.population,x:x.loc.coordinates[0],y:x.loc.coordinates[1],c:x.country})).filter(x=>x.x>8.5&&x.x<18.3&&x.y>45.5&&x.y<49.7);
fs.writeFileSync('cities.json',JSON.stringify(o));console.log(o.length,o.filter(x=>x.c==='AT').length)
