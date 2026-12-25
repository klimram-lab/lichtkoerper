// ═══ HALL: Feedback-Delay-Netzwerk (8 Leitungen, Householder-Matrix, Höhendämpfung)
class FDN extends AudioWorkletProcessor{
 static get parameterDescriptors(){return[{name:'mfp',defaultValue:6,minValue:1,maxValue:40},{name:'rt',defaultValue:2,minValue:.1,maxValue:20}]}
 constructor(){super();this.N=8;this.size=1<<16;this.buf=Array.from({length:8},()=>new Float32Array(this.size));this.w=0;
  this.lp=new Float32Array(8);this.len=new Float32Array(8);this.f=[.71,.83,.97,1.13,1.29,1.47,1.67,1.91];
  this.ap=[142,379,587,773].map(n=>({b:new Float32Array(n),i:0}))}
 process(inp,out,par){const I=inp[0],L=out[0][0],R=out[0][1]||out[0][0],mfp=par.mfp[0],rt=par.rt[0],m=this.size-1;
  const base=mfp/343*sampleRate,target=this.f.map(f=>Math.min(this.size-4,base*f)),g=new Float32Array(8),y=new Float32Array(8);
  for(let k=0;k<8;k++){if(!this.len[k])this.len[k]=target[k];g[k]=Math.pow(10,-3*target[k]/(rt*sampleRate))}
  const damp=Math.min(.75,.25+mfp*.015);
  for(let n=0;n<L.length;n++){let x=I&&I.length?(I[0][n]+(I[1]||I[0])[n])*.5:0;
   // Diffusion vor dem Netzwerk
   x*=Math.max(.5,Math.min(1,Math.sqrt(1-g[3]*g[3])*1.5)); // lange Nachhallzeit: weniger Eingang
   for(const a of this.ap){const d=a.b[a.i],v=x+d*.6;a.b[a.i]=v;a.i=(a.i+1)%a.b.length;x=d-v*.6}
   let s=0;for(let k=0;k<8;k++){this.len[k]+=(target[k]-this.len[k])*.00008;
    const r=this.w-this.len[k],i=Math.floor(r),fr=r-i,a=this.buf[k][i&m],b=this.buf[k][(i+1)&m];
    this.lp[k]+=(a+(b-a)*fr-this.lp[k])*(1-damp);y[k]=this.lp[k]*g[k];s+=y[k]}
   s*=2/8;for(let k=0;k<8;k++)this.buf[k][this.w&m]=y[k]-s+x*.5;this.w++;
   L[n]=Math.tanh((y[0]-y[2]+y[4]-y[6])*.5);R[n]=Math.tanh((y[1]-y[3]+y[5]-y[7])*.5)}
  return true}}
registerProcessor('fdn',FDN);
