# Verfeinert die Koordinaten (Gauss-Newton): jede Fläche exakt regulär, Kantenlänge 1
import json,math,numpy as np,sys
base='pkg/package/data/'
out={}
for fam,fn in (('platonisch','platonic.json'),('archimedisch','archimedean.json'),('johnson','johnson.json')):
    d=json.load(open(base+fn)); items=list(d.values()) if isinstance(d,dict) else d
    res=[]
    for s in items:
        V=np.array(s['vertex'],float); F=s['face']
        L=np.mean([np.linalg.norm(V[f[i]]-V[f[i-1]]) for f in F for i in range(len(f))]); V/=L; V-=V.mean(0)
        pairs={}
        for f in F:
            n=len(f)
            for i in range(n):
                for j in range(i+1,n):
                    k=j-i; pairs[tuple(sorted((f[i],f[j])))]=math.sin(math.pi*k/n)/math.sin(math.pi/n)
        I=np.array([p[0] for p in pairs]);J=np.array([p[1] for p in pairs]);T=np.array(list(pairs.values()))
        for it in range(60):
            D=V[I]-V[J]; l=np.linalg.norm(D,axis=1); r=l-T
            if np.abs(r).max()<1e-13: break
            A=np.zeros((len(r),V.size)); u=D/l[:,None]; rows=np.arange(len(r))
            for c in range(3): A[rows,I*3+c]=u[:,c]; A[rows,J*3+c]=-u[:,c]
            dx=np.linalg.lstsq(A,-r,rcond=1e-10)[0]; V=V+dx.reshape(-1,3)
        err=np.abs(np.linalg.norm(V[I]-V[J],axis=1)-T).max()
        res.append({'n':s['name'],'v':[[float(f'{x:.14g}') for x in p] for p in V],'f':F,'err':float(err)})
    out[fam]=res
    print(fam,len(res),max(r['err'] for r in res))
json.dump(out,open('src/data.json','w'),separators=(',',':'),ensure_ascii=False)
for f in out: print([r['n'] for r in out[f]][:40])
