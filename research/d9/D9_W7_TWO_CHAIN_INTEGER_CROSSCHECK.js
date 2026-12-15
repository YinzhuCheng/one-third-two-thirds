// Independent width-seven D9 verification. Run with Node.js: node verify.js
// This implements the finite integer kernel, not the proof of the thirteen-point reduction.
// State (l,r,m): number of labels read from each side chain and mask of seven middle labels.
"use strict";
const types=[], cuts=[], profile=[];
for(let l=0;l<=3;l++) for(let r=0;r+l<=3;r++) types.push([l,r]);
for(let i=0;i<=3;i++) for(let j=i;j<=3;j++) for(let k=j;k<=3;k++) cuts.push([i,j,k]);
const labels=Array.from({length:128},(_,m)=>Array.from({length:7},(_,i)=>i).filter(i=>(m>>i)&1));
const single=Uint8Array.from({length:128},(_,m)=> m===0?0:31-Math.clz32(m));
const f=new Float64Array(2048), b=new Float64Array(2048), d=new Float64Array(49), p=new Float64Array(896);
let cases=0, numberOfProfiles=0, sumN=0, sumH=0, bestN=1, bestH=-1, witness;
function audit(h) {
  const ready=[0,0,0,0], need=[0,0,0,0];
  for(let i=0;i<7;i++) {
    const [ell,r]=profile[i];
    for(let l=3-ell;l<=3;l++) ready[l]|=1<<i;
    if(r<3) need[r]|=1<<i;
  }
  f.fill(0); b.fill(0); d.fill(0); f[0]=1; b[2047]=1;
  for(let l=0;l<4;l++) for(let r=0;r<4;r++) {
    const base=512*l+128*r, allowR=r<3&&l>=h[r];
    for(let m=0;m<128;m++) {
      const j=base+m, w=f[j];
      if(!w) continue;
      if(l<3) f[j+512]+=w;
      if(allowR&&(m&need[r])===need[r]) f[j+128]+=w;
      for(let t=ready[l]&~m;t;t&=t-1) f[j|(t&-t)]+=w;
    }
  }
  for(let l=3;l>=0;l--) for(let r=3;r>=0;r--) {
    const base=512*l+128*r, allowR=r<3&&l>=h[r];
    for(let m=127;m>=0;m--) {
      const j=base+m;
      if(!f[j]||j===2047) continue;
      let z=(l<3?b[j+512]:0)+(allowR&&(m&need[r])===need[r]?b[j+128]:0);
      const unused=127^m;
      for(let t=ready[l]&unused;t;t&=t-1) {
        const bit=t&-t,i=single[bit],v=b[j|bit],w=v*f[j];
        z+=v;
        for(const k of labels[unused^bit]) { d[i*7+k]+=w; d[k*7+i]-=w; }
      }
      b[j]=z;
    }
  }
  const n=f[2047];
  if(n!==b[0]||!n) throw Error("inconsistent extension count");
  let H=0;
  for(let m=1;m<128;m++) for(const i of labels[m]) {
    const j=m^(1<<i);
    if(!j) { p[m*7+i]=0; continue; }
    let v=-Infinity;
    for(const k of labels[j]) v=Math.max(v,p[j*7+k]+d[k*7+i]);
    p[m*7+i]=v;
    if(m===127) H=Math.max(H,v);
  }
  if(5*H>=7*n) throw Error("failed inequality: "+JSON.stringify([profile,h,n,H]));
  cases++; sumN+=n; sumH+=H;
  if(H*bestN>bestH*n) {
    bestH=H; bestN=n; witness={h:h.slice(),profile:profile.map(x=>x.slice())};
  }
}
function visit(lo) {
  if(profile.length===7) {
    numberOfProfiles++;
    for(const h of cuts) if(profile.every(([l,r])=>r===3||h[r]>=3-l)) audit(h);
    return;
  }
  for(let i=lo;i<types.length;i++) { profile.push(types[i]); visit(i); profile.pop(); }
}
// All operations above use exactly represented integers. N is at most 13!/(3!)^2,
// H is at most 6N, and the products used to compare ratios are below 2^53.
visit(0);
if(numberOfProfiles!==11440||cases!==33701||sumN!==6350413347||sumH!==4582208458||
   bestH!==335460||bestN!==240520) throw Error("failed exact checksum");
console.log({numberOfProfiles,cases,sumN,sumH,bestH,bestN,witness});
