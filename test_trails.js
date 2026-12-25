const fs=require('fs'),G=require('./src/geo.js');global.V3=G.V3;
const DATA=JSON.parse(fs.readFileSync('src/data.json'));const F=G.families(DATA);
let bad=0,n=0;
for(const k in F){const f=F[k];const list=f.mn?[f.make(1,0),f.make(2,1),f.make(4,4)]:[...Array(f.count).keys()].map(i=>f.make(i));
 for(const raw of list){const s=G.finalize(raw);for(const rule of[1,2,3])for(const reach of[.25,1,5]){n++;
  const t=G.trails(s,rule,reach);let E=0;s.f.forEach(x=>E+=x.length);E/=2;
  if(t.passes.size!==E)bad++;
  for(const w of t.list){if(!Number.isInteger(w.n)||w.n<1)bad++;
   w.steps.forEach(([a,b],i)=>{if(b!==w.steps[(i+1)%w.steps.length][0])bad++})}}}}
console.log('Prüfungen',n,'Fehler',bad);
const oct=G.finalize(F.platonisch.make(2)),ico=G.finalize(F.platonisch.make(4));
for(const[nm,s]of[['Körper 3',oct],['Körper 5',ico]])for(const r of[1,2,3]){const t=G.trails(s,r,1);console.log(nm,s.name,'Regel',r,'Wege',t.list.length,'Längen',[...new Set(t.list.map(w=>w.steps.length))].join(','))}
