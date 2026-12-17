#!/usr/bin/env node
// B.6 t=3,m=4, seven-label cone: generate and verify. Node >=18, no npm.
// node cone25.cjs [path/to/certs.jsonl.txt] [--line=579] [--band=1] [--trace] [--quadratic]
// --trace prints a preorder tree per root (1..6 split, . leaf). No pruning by samples.
// Source: sheilman77/one_third_two_thirds @ 9ee56af758bdc2bdad18d5cf91be7c474fbde1c9
// files/minima/certs.jsonl.txt (Git blob below). No author code is executed.
// All Number scores and counts are checked safe integers. Rational comparisons use BigInt.
'use strict';
const {createHash}=require('node:crypto'), fs=require('node:fs');
const hash=(x,alg='sha256')=>createHash(alg).update(x).digest('hex');
function check(ok,msg='check failed'){if(!ok)throw Error(msg)}
function safe(x){if(!Number.isSafeInteger(x))throw Error('inexact integer');return x}
const args=process.argv.slice(2), trace=args.includes('--trace');
const quad=args.includes('--quadratic');
const file=args.find(s=>!s.startsWith('--'));
function opt(key){const s=args.find(t=>t.startsWith('--'+key+'='));return s?Number(s.split('=')[1]):0}
const line=opt('line'), band=opt('band');
check(args.every(a=>a===file||a==='--trace'||a==='--quadratic'||/^--(line|band)=[1-9]\d*$/.test(a)));
const rows=[];
for(const [n,d,e] of [[473,3,7],[506,5,7],[537,7,3],[556,7,5],[575,7,7]])
  [1,2,3,5,7].forEach((s,i)=>rows.push([n+i,3,4,[0,0,1,0,d,e,s]]));
const digest=a=>hash(a.map(x=>JSON.stringify(x)+'\n').join(''));
check(digest(rows)==='fa03ba928c67776d80b77e0842a134e6a13513e751fc5e4d78276ef659cecf99');
console.log('25 keys, SHA256 of compact [line,t,m,D] + LF:',digest(rows));
check(!line||rows.some(x=>x[0]===line));check(band<=5);
if(file){
  const data=fs.readFileSync(file);
  check(hash(Buffer.concat([Buffer.from('blob '+data.length+'\0'),data]),'sha1')===
    '5bfa5b7fcad59cbd295950f3f9a9942fad8c81ae','wrong git blob');
  const raw=data.toString('utf8').trimEnd().split('\n');check(raw.length===831);
  const full=rows.map(([n])=>[n,...JSON.parse(raw[n-1])]);
  check(digest(full.map(x=>x.slice(0,4)))===digest(rows));
  check(digest(full)==='f379506a542784e4f3cbbeeb6dafcb67d4392837523f83baae51f5f4664beb36');
  console.log('25 original lines including weights, SHA256:',digest(full));
}
// P=(rank 4..7, inversions 21,32,43,54,65,76, adjacency 65, positive f5-f6, C).
const prices=[
  [60,0,213,1000,3737,12014,43503,29572,16044,17970,1350,675,52423],
  [77,0,208,1000,0,8750,38909,26068,13276,16861,4980,830,46865],
  [130,0,151,1000,0,6192,26728,18879,5070,16665,26736,2228,40433],
  [9,0,30,100,0,785,2710,2218,1378,1673,3136,98,4479],
  [39,183,135,100,0,1523,4971,4007,2313,1168,11225,0,8530]
];
const cuts=[1,2,3,4,8]; // last right endpoint is infinity
// p/B at a shared endpoint goes to the left. Select ONCE for the whole mixture.
// u,v are exact common-denominator numerators of p and B.
function select(u,v){
  check(u>=v&&v>0n);
  for(let j=1;j<5;j++)if(u<=BigInt(cuts[j])*v)return j-1;
  return 4;
}
for(let k=0;k<5;k++){
  const P=prices[k], L=cuts[k], U=cuts[k+1], b=P[10], g=P[11];
  check(P.every(x=>Number.isSafeInteger(x)&&x>=0));
  check(U?b===L*U*g:g===0);
  check(select(BigInt(2*L+1),2n)===k);
  if(U)check(select(BigInt(U),1n)===k);
  // If BG<=p^2 then G+LU B <= (L+U)p, or B<=p/8. Units: 1/8000000.
  let cost=0n;
  for(let i=0;i<4;i++)cost+=BigInt(P[i])*BigInt((i+4)*8000000+14344080);
  let price8=8*P.slice(4,10).reduce((s,x)=>s+x,0)+(U?8*(L+U)*g:b);
  cost+=333334n*BigInt(price8);
  const gap=8000000n*BigInt(P[12])-cost;check(gap>0n,'cap');
  console.log('band',k+1,'exact margin',String(gap)+'/8000000');
}
// Direct, independent absolute-rank word count for short calibration chains.
function words(D,E){
  const f=Array(7).fill(0), totals=Array(13).fill(0);
  function visit(I,t,r){
    if(I===127){ // The residual exterior chain has one order.
      const x=f.slice(3);
      for(let j=0;j<6;j++)x.push(+(f[j+1]<f[j]));
      x.push(+(f[4]===f[5]+1),Math.max(0,f[4]-f[5]),-1);
      for(let j=0;j<13;j++)totals[j]=safe(totals[j]+x[j]);
      return;
    }
    for(let j=0;j<7;j++)if(!(I>>j&1)&&!(D[j]&~I)){
      f[j]=r;visit(I|1<<j,t,r+1);
    }
    if(t<E.length&&!(E[t]&~I))visit(I,t+1,r+1);
  }
  visit(0,0,1);return totals;
}
const pop=x=>x.toString(2).split('1').length-1;
const unit=j=>1<<(3*j), exponent=(u,j)=>(u>>(3*j))&7;
const keys=Array.from({length:64},()=>[]);
function basis(j,u,left,used){
  if(j===6){
    for(let m=0;m<64;m++)if(!(used&~m))keys[m].push(u);
    return;
  }
  for(let r=0;r<=left;r++)basis(j+1,u+r*unit(j),left-r,r?used|1<<j:used);
}
basis(0,0,7,0);
for(const a of keys)a.sort((x,y)=>x-y);
check(keys[63].length===1716);
// All orders of first release. Bit j represents real label j+1.
function head(D,P){
  const ideals=[], moves=[], weight=[], adj=[], next=[];
  for(let I=0;I<128;I++){
    if(D.some((d,j)=>(I>>j&1)&&(d&~I)))continue;
    ideals.push(I);moves[I]=[];next[I]=[];
    const gap=(I&48)===32?P[11]:0;
    weight[I]=gap;
    for(let j=0;j<7;j++)if(!(I>>j&1)){
      const alpha=j<3?0:P[j-3];weight[I]+=alpha;
      if(D[j]&~I)continue;
      const dst=I|1<<j;
      next[I].push(dst);
      moves[I].push([dst,alpha*(pop(I)+1)+((I>>(j+1)&1)?P[4+j]:0)+gap]);
    }
    adj[I]=!(I&48)&&!((D[4]|D[5])&~I);
  }
  // v[0..127] counts, v[128..255] scores. Closure after one exterior.
  // For a difference, subtract identity only after ALL possible core releases.
  // Missing S never contributes later because later supports contain S.
  function act(v,S,diff,out){
    out.fill(0);
    for(const I of ideals)if(!(S&~I)){
      const n=v[I], s=v[128+I];
      out[I]=safe(out[I]+n);
      out[128+I]=safe(safe(out[128+I]+s)+(S?safe(n*weight[I]):0));
      const N=out[I], H=out[128+I];
      if(N||H){
        for(const [J,c] of moves[I]){
          out[J]=safe(out[J]+N);
          out[128+J]=safe(safe(out[128+J]+H)+safe(N*c));
        }
        // Additional score-only edge marks an uninterrupted adjacent 65.
        if(adj[I])out[128+(I|48)]=safe(out[128+(I|48)]+safe(N*P[10]));
      }
      if(diff){out[I]=safe(N-n);out[128+I]=safe(H-s)}
    }
    return out;
  }
  const vec=()=>new Float64Array(256),seed=vec();seed[0]=1;seed[128]=-P[12];
  const R=act(seed,0,false,vec());
  const score=E=>E.reduce((v,S)=>act(v,S,false,vec()),R)[255];
  return {R,score,act,next,vec};
}
const old=[81,0,188,1000,144,9416,40475,27260,13699,18118,7160,895,48889];
for(const [n,,,D] of rows){
  const E=n===579?[7,7,15,31,63,63,63,63]:[1,3,7,15,31,63];
  const v=words(D,E);
  for(const P of [...prices,old]){
    const s=P.reduce((a,b,i)=>safe(a+safe(b*v[i])),0);
    check(s===head(D,P).score(E),'absolute-rank check');
    if(n===579&&P===old)check(s===-56049);
  }
  if(n===579)console.log('L579 direct totals',v.join(','));
}

// Exponents occupy 3 bits per axis. All accessed entries are safe integers.
// At fixed S a nonzero difference step increases the ideal strictly, except for a
// score-only mark with no further marks possible. S1 nonempty => total degree <=7.
// Optional exact projection: in the final axis z, at most one label is missing.
// Hence u_6<=2 and its quadratic coefficient is nonnegative (checked below).
// After every split on an earlier axis recompute minima from the ORIGINAL
// coefficients translated there. Never translate a vector of minima.
const strips=keys.map(ks=>ks.filter(u=>u<unit(5)).map(u=>{
  let d=0;for(let i=0;i<5;i++)d+=exponent(u,i);
  return [u,d<=6?u+unit(5):-1,d<=5?u+2*unit(5):-1];
}));
function lower(C,u,v,w){
  const c=C[u], b=v<0?0:C[v], a=w<0?0:C[w];
  check(a>=0,'negative curvature');
  if(b>=0)return c;
  check(a>0,'unbounded descent');
  const t=(BigInt(a)-1n-BigInt(b))/BigInt(a);
  const value=BigInt(c)+BigInt(b)*t+BigInt(a)*t*(t-1n)/2n;
  return safe(Number(value));
}
const polys=Array.from({length:7},()=>new Float64Array(1<<18));
function shift(C,m,j){
  // Increasing order: source coefficient is still unmodified.
  for(const u of keys[m])if(exponent(u,j))C[u-unit(j)]=safe(C[u-unit(j)]+C[u]);
}
function verify(n,D,k){
  const {R,act,next,vec}=head(D,prices[k]);
  const work=Array.from({length:8},vec), S=[], C=polys[6];
  let roots=0,splits=0,leaves=0,depth=0,hi=0,slots=0,tree='';
  function prove(A,m,base,d){
    check(d<=120,'depth bound');
    if(A[0]<=0)throw Error(JSON.stringify({n,k,S,base,constant:A[0]}));
    const bad=[0,0,0,0,0,0];
    if(quad){
      for(const [u,v,w] of strips[m]){
        const c=lower(A,u,v,w);hi=Math.max(hi,Math.abs(c));
        if(u===0)check(c>0,'strip constant');
        if(c<0)for(let j=0;j<5;j++)bad[j]=safe(bad[j]+safe(-c*exponent(u,j)));
      }
    }else for(const u of keys[m]){
      const c=A[u];hi=Math.max(hi,Math.abs(c));
      if(c<0)for(let j=0;j<6;j++)bad[j]=safe(bad[j]+safe(-c*exponent(u,j)));
    }
    let j=-1,top=0n,den=1n;
    for(let i=0;i<6;i++)if(bad[i]){
      const a=BigInt(bad[i]), b=BigInt(1+base[i])**4n;
      if(a*den>top*b){j=i;top=a;den=b} // exact ratio, first on ties
    }
    if(j<0){
      leaves++;depth=Math.max(depth,d);slots+=quad?strips[m].length:keys[m].length;
      if(trace)tree+='.';
      return;
    }
    check(m>>j&1);splits++;if(trace)tree+=String(j+1);
    const mm=m^(1<<j), B=polys[pop(mm)];
    for(const u of keys[mm])B[u]=A[u];
    prove(B,mm,base,d+1); // fix current value
    shift(A,m,j);base[j]++;
    prove(A,m,base,d+1); // unrestricted positive remainder
    base[j]--;
  }
  function build(v,start,d,u){
    C[u]=v[255];
    if(d<7)for(let j=start;j<6;j++)
      build(act(v,S[j],true,work[d+1]),j,d+1,u+unit(j));
  }
  function walk(I){
    if(I!==127){
      for(const J of next[I]){S.push(J);walk(J);S.pop()}
      return;
    }
    roots++;build(R,0,0,0);
    const base=[0,0,0,0,0,0];
    for(let j=0;j<6;j++)if(S[j]-(S[j-1]||0)>S[j+1]-S[j]){
      base[j]=1;shift(C,63,j);
    }
    if(quad)for(const u of keys[63])if(exponent(u,5)>2)check(C[u]===0,'tail degree');
    tree='';prove(C,63,base,0);
    if(trace)console.log('TREE',n,k+1,S.join(','),tree);
  }
  walk(0);check(roots===R[127]&&roots+splits===leaves);
  return {roots,splits,leaves,depth,hi,slots};
}
const totals=prices.map(()=>({roots:0,splits:0,leaves:0,depth:0,hi:0,slots:0}));
const expected=[[504140,52,95678800595],[352700,48,55746556376],
  [582218,53,40824059795],[97069,30,412017520],[19575,12,60976688]];
for(const [n,,,D] of rows)if(!line||line===n){
  for(let k=0;k<5;k++)if(!band||band===k+1){
    const r=verify(n,D,k),a=totals[k];
    for(const key of Object.keys(a))a[key]=['depth','hi'].includes(key)?
      Math.max(a[key],r[key]):safe(a[key]+r[key]);
    console.log(n,D.join(','),k+1,JSON.stringify(r));
  }
}
for(let k=0;k<5;k++)if(!band||band===k+1){
  const a=totals[k];
  if(!quad&&!line)check(a.roots===4606&&[a.leaves,a.depth,a.hi].join()===expected[k].join(),'aggregate');
  console.log('BAND',k+1,JSON.stringify(a));
}
const total=totals.reduce((s,r)=>s+r.leaves,0);
if(!quad&&!line&&!band)check(total===1555702);
console.log(quad?'QUADRATIC':'ORIGINAL',line||band?'PARTIAL PASS':'FULL PASS','leaves',total);
