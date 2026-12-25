const G=require('./src/geo.js'),D=require('./src/data.json'),F=G.families(D);
let bad=0,n=0;
function chk(s){n++;s=G.finalize(s);let E=0,planar=0,conv=0;
 s.f.forEach((f,i)=>{E+=f.length;for(const k of f)planar=Math.max(planar,Math.abs(G.V3.dot(s.P[i].n,s.v[k])-s.P[i].d));});
 if(s.v.length<700)for(const p of s.P)for(const v of s.v)conv=Math.max(conv,G.V3.dot(p.n,v)-p.d);
 const eu=s.v.length-E/2+s.f.length;
 if(eu!==2||planar>1e-9||conv>1e-9||s.nb.some(a=>a.some(x=>x===undefined))||s.P.some(p=>p.d<=0)){bad++;console.log('FEHLER',s.name,eu,planar,conv)}return s}
for(const k of['platonisch','archimedisch','catalanisch','johnson','prisma','antiprisma'])for(let i=0;i<F[k].count;i++)chk(F[k].make(i));
console.log(n,'Körper geprüft, Fehler:',bad);
for(const[m,k]of[[1,0],[1,1],[2,0],[2,1],[3,1],[5,5],[7,0],[12,3],[22,0],[13,13],[18,6]]){const T=G.Tnum(m,k);
 for(const fam of['goldberg','geodaetisch']){if(T>F[fam].mn)continue;const t=Date.now();const s=chk(F[fam].make(m,k));
  const exp=fam==='goldberg'?10*T+2:20*T;const deg={};s.f.forEach(f=>deg[f.length]=(deg[f.length]||0)+1);
  console.log(fam,m,k,s.f.length,exp===s.f.length?'ok':'FALSCH '+exp,JSON.stringify(deg),Date.now()-t+'ms')}}
console.log('Fehler gesamt',bad);
