# V359: two-sided genuine width-four forks, positions (0,0) and (0,1)

**Finite exact, not pure paper.** A is a genuine maximum four-antichain, maximum incomparable degree at most 9. Each actual exterior side has precisely one incomparable pair within an otherwise ordinal chain-and-fork side. The true lower fork is terminal. On the actual upper side the fork is initial (0,0) or follows exactly one actual singleton (0,1). Order duality is allowed. This does not cover other offsets or other side shapes.

The structural trimming keeps the last seven actual L labels and the first seven actual U labels where necessary. An L point with at least seven weak successors within L must be below every actual mark: a mark not above it would be incomparable to all seven and to three other marks. The stripped lower points also precede every kept lower point here because they lie strictly before the terminal fork. The dual argument strips only forced true final U labels beyond either selected fork. Comparable prefix/suffix padding makes seven labels per side without affecting counts, keeps every candidate comparison on real retained labels, and cannot serve as the original singleton in (0,1). Every marked or exterior association is a genuine ideal/filter condition. In particular the actual two upper siblings can have crossing lower ideals; later upper labels inherit their union, not a fictitious nesting.

| Position | Normalized blocks | A pair | Mark × true radius | Cross | Both-fork fallback |
|---|---:|---:|---:|---:|---:|
| (0,0) | 672,770 | 605,022 | 51,864 | 15,701 | 183 |
| (0,1) | 742,584 | 609,885 | 131,963 | 736 | 0 |

In (0,0), 183 blocks require retaining a genuine fork fallback when the cross probes fail; on 160 other blocks both actual fork pairs fail but a cross probe succeeds. In (0,1), the same final residue of 736 can all use the upper real fork instead of cross, while the lower real fork misses six. This is a diagnostic about the candidate set and structure, not counterexamples to one-third/two-thirds. Counts are normalized blocks, not distinct arbitrary posets or Fathi source-bank rows.

The fixed physical side posets have at most two orders each. A loose exact bound on all counts is 4·18!/(7!)² < 2³¹, from shuffling two fixed seven-label side words with four unrelated named marks. Thus integers in the counter arrays and final inequalities are exact at the chosen machine widths. All four owner/nonauthor replay files use real labelled ideal dynamic programs without fixing an artificial sibling order.


# Width four, Δ≤9: one true fork on each side, facing cell only

Exact finite proof, independently replayed below. This is the sole normalized (0,0) cell, with lower side L1<L2<L3<L4<L5<{L6,L7}, upper side {U1,U2}<U3<U4<U5<U6<U7, and four marked mutually incomparable original labels. The predecessor rank masks are [0,1,3,7,15,31,31] and [0,0,3,7,15,31,63], respectively. Both side forks are physically real; actual cross predecessor ideals of U1 and U2 are not forced to nest and are enumerated independently, with their union constraining U3. The two-fork shape is not covered by any earlier one-sided theorem or calculation. No other relative positions were run.

The original two-sided reduction handles true whole-component forced trim and fully comparable padding. All comparison witnesses have genuine retained original endpoints and original, unconditional extension probabilities. The exact physical width guard checks genuine two-neighbor union on **both** sides, and both lower and upper degree counts are checked, with real incomparability contributions. Marker profiles are actual pairs of lower ideals and upper filters, not ranks from chosen orders. The two original structural guards exclude only same saturated true pair and slack-one with both actual adjacent saturated profiles. For the cold replay, 41 permitted single marker mask pairs yield 48,072 guarded multisets; 672,770 physical cross-closed blocks are processed, below the protective cap of 2,000,000, so the computation ends complete.

- 605,022 balanced in A.
- 51,864 further mark × actual radius-two (L6,L7 or U1,U2).
- 15,701 further genuine boundary cross. Of these, the genuine fork masks [neither, lower only, upper only, both] count [160,1132,1132,13277].
- The remaining 183 are true cross failures; both original fork pairs balance in each one. Zero augmented failures.
- Thus the two fallback locations are genuinely different: cross alone cannot replace the fork stage, and even allowing **both** actual forks cannot replace cross (160 failures). This statement concerns the prescribed radius-two target, not the conjecture or other cells.

Smallest N among 183 cross failures is 9,720: all four cross hits 7,263, outside balance, both real fork hits 4,860. Smallest cross rescue N=9,120. For the opposite direction, a targeted early-stop search produced the explicit N=65,050 physical fixture with no marks/mark-boundary/actual-fork balance. Both true fork hits 44,624 and 20,426 are outside [N/3,2N/3], while L6/U2 and L7/U1 each hit 30,153. The other cross hits are 44,273 and 20,924. This last instance is not claimed minimal. All three native orders were verified with a separately implemented unstructured 18-label full-ideal DP; masks, physical width/degree, and all balanced original comparison hits follow in that order (indices zero-based):
```json
[{"p":[0,1,3,7,15,31,31,1,15,127,127,415,415,6655,15871,32255,65023,131071],"width":4,"maxDegree":9,"degrees":[0,1,1,1,2,5,5,9,6,9,6,5,5,2,1,1,1,0],"N":9720,"B":[[3,7,5760],[4,7,4000],[5,6,4860],[9,13,4000],[9,14,5760],[11,12,4860]],"forkHit":[4860,4860]},{"p":[0,1,3,7,15,31,31,3,15,127,127,399,399,6559,15871,32255,65535,131071],"width":4,"maxDegree":8,"degrees":[0,0,1,1,4,6,6,8,6,8,6,6,6,4,1,1,0,0],"N":9120,"B":[[3,7,6016],[4,7,3752],[4,8,5432],[5,6,4560],[5,11,5904],[5,12,5904],[6,11,5904],[6,12,5904],[9,13,3752],[9,14,6016],[10,13,5432],[11,12,4560]],"forkHit":[4560,4560]},{"p":[0,1,3,7,15,31,31,1,3,63,127,415,131,6591,14783,31167,64511,131071],"width":4,"maxDegree":9,"degrees":[0,1,3,3,3,5,9,9,9,9,9,5,9,3,3,3,1,0],"N":65050,"B":[[2,7,38146],[3,7,25737],[3,8,40034],[4,8,27526],[5,12,30153],[6,11,30153],[9,13,27526],[9,14,40034],[10,14,25737],[10,15,38146]],"forkHit":[44624,20426]}]
```
Explicit opposite-direction profile:
```json
{"t":[[1,127],[3,125],[63,96],[127,64]],"C":[31,3,63,63,63,127,127],"N":65050,"H":[44582,64160,64745,62728,64160,44582,5654,12214,65050,65050,3781,8194,48600,65050,65050,65050,12214,5654,65050,48600,8194,3781,44273,30153,30153,20924,44624,20426]}
```
Full author replay output:
```json
{"T":41,"prof":48072,"blocks":672770,"mark":605022,"radius":51864,"cross":15701,"fork":183,"unfixed":0,"complete":true,"last":{"idx":[40,40,40,40],"C":[127,127,127,127,127,127,127]},"small":{"t":[[1,127],[15,127],[127,64],[127,120]],"C":[31,31,127,127,127,127,127],"N":9720,"H":[6840,9564,9492,9492,9384,2880,1630,2560,9720,9720,1630,2560,9720,9720,9720,9720,1630,2560,9720,9720,1630,2560,7263,7263,7263,7263,4860,4860]},"smallCross":{"t":[[3,127],[15,127],[127,96],[127,120]],"C":[15,15,31,127,127,127,127],"N":9120,"H":[6112,8964,8916,8916,8852,3008,1472,2032,9120,9120,1472,2032,9120,9120,9120,9120,1472,2032,9120,9120,1472,2032,5904,5904,5904,5904,4560,4560]},"firstUnfixed":null,"forkMasksCross":[160,1132,1132,13277],"forkMasksNoCross":[0,0,0,183]}
```

Standalone Node.js. Counters are exact signed Int32 (all unconstrained counts bounded by 4·18!/(7!7!) = 1,008,184,320), moments/threshold arithmetic in exactly represented JS Number. State uses the product of true lower ideal, true upper ideal and mark subset; no separate side sorting.
```js
function facing(cap=2000000) {
 const n=7,m=4,B=128,W=16,full=15, pop=new Uint8Array(128),bit=new Uint8Array(128);
 for(let i=0;i<7;i++)bit[1<<i]=i; for(let i=1;i<128;i++)pop[i]=pop[i>>1]+(i&1);
 const pL=[0,1,3,7,15,31,31],pU=[0,0,3,7,15,31,63];
 const rU=pU.map((_,j)=>pU.reduce((s,v,i)=>s|((v>>j&1)?1<<i:0),0));
 const L=[],U=[],Y=[],IX=new Int8Array(128).fill(-1),JX=new Int8Array(128).fill(-1);
 for(let i=0;i<128;i++){if(!pL.some((p,k)=>(i>>k&1)&&(p&~i))){IX[i]=L.length;L.push(i);}if(!pU.some((p,k)=>(i>>k&1)&&(p&~i))){JX[i]=U.length;U.push(i);}if(!rU.some((p,k)=>(i>>k&1)&&(p&~i)))Y.push(i);}
 const NQ=L.length*U.length*16,ND=NQ-1,f=new Int32Array(NQ),g=new Int32Array(NQ);
 const goL=L.map((v,i)=>pL.flatMap((r,j)=>!(v>>j&1)&&!(r&~v)?[j,(IX[v|1<<j]-i)*U.length*16]:[]));
 const goU=U.map((v,i)=>pU.flatMap((r,j)=>!(v>>j&1)&&!(r&~v)?[j,(JX[v|1<<j]-i)*16]:[]));
 const acc=new Float64Array(28);
 const T=[];for(const x of L)for(const y of Y)if(pop[x]+pop[y]>=8)T.push([x,y]);
 let prof=0,blocks=0,mark=0,radius=0,cross=0,fork=0,unfixed=0,halt=false,complete=true,small=null,smallCross=null,firstUnfixed=null,last=null;
 const forkMasksCross=[0,0,0,0],forkMasksNoCross=[0,0,0,0]; const mh=(i,j)=>i*(7-i)/2+j-i-1;
 function block(t,C,req,AV){
  const fit=U.flatMap((_,j)=>L.map((a)=>goU[j].filter((x,k)=>{if(k%2===0)return !(C[x]&~a);return !(C[goU[j][k-1]]&~a);})));
  for(let i=8;i>=0;i--)for(let j=8;j>=0;j--){
   const z=(i*9+j)*16,lc=goL[i],uc=fit[j*9+i],a=AV[i*9+j];
   for(let s=15;s>=0;s--){const k=z+s;if(k===ND){f[k]=1;continue;}let v=0;for(let h=1;h<lc.length;h+=2)v+=f[k+lc[h]];
    for(let h=0;h<uc.length;h+=2)if((req[uc[h]]&s)===req[uc[h]])v+=f[k+uc[h+1]];
    for(let b=a&~s;b;b&=b-1)v+=f[k+(b&-b)];f[k]=v;
   }
  }
  g.fill(0);g[0]=1;acc.fill(0);
  for(let i=0;i<9;i++)for(let j=0;j<9;j++){
   const z=(i*9+j)*16,lc=goL[i],uc=fit[j*9+i],a=AV[i*9+j];
   for(let s=0;s<16;s++){const k=z+s,v=g[k];if(!v)continue;
    for(let h=0;h<lc.length;h+=2){let next=k+lc[h+1];g[next]+=v;if(lc[h]===6&&(L[i]&32))acc[26]+=v*f[next];}
    for(let h=0;h<uc.length;h+=2)if((req[uc[h]]&s)===req[uc[h]]){let next=k+uc[h+1];g[next]+=v;const u=uc[h];if(u>1)continue;const q=v*f[next];
     if(u===1&&(U[j]&1))acc[27]+=q;
     for(let b=s;b;b&=b-1)acc[14+4*u+bit[b&-b]]+=q;
     if(L[i]&32)acc[22+u]+=q;if(L[i]&64)acc[24+u]+=q;
    }
    for(let b=a&~s;b;b&=b-1){const b0=b&-b,k1=k+b0,h=bit[b0],q=v*f[k1];g[k1]+=v;
     for(let y=s;y;y&=y-1){let x=bit[y&-y];if(x<h)acc[mh(x,h)]+=q;}
     if(L[i]&32)acc[6+h]+=q;if(L[i]&64)acc[10+h]+=q;
    }
   }
  }
  if(f[0]!==g[ND]||!f[0])throw Error('count mismatch');
  const N=f[0],bal=h=>N<=3*h&&3*h<=2*N;
  if(acc.subarray(0,6).some(bal)){mark++;return;}
  if(acc.subarray(6,22).some(bal)){radius++;return;}
  let fm=(bal(acc[26])?1:0)|(bal(acc[27])?2:0);
  if(acc.subarray(22,26).some(bal)){cross++;forkMasksCross[fm]++;if(!smallCross||N<smallCross.N)smallCross={t,C:[...C],N,H:[...acc]}; return;}
  forkMasksNoCross[fm]++;const row={t,C:[...C],N,H:[...acc]};if(!small||N<small.N)small=row;
  if(fm)fork++;else{unfixed++;if(!firstUnfixed){firstUnfixed=row;text({firstUnfixed});}halt=true;complete=false;}
 }
 function execute(t,idx){
  if(t.reduce((a,[x])=>a|x,0)!==127||t.reduce((a,[x,y])=>a|y,0)!==127)return;
  if(t.filter(([x])=>x&96).length<2||t.filter(([x,y])=>y&3).length<2)return;
  if(idx.some((a,i)=>i&&a===idx[i-1]&&pop[T[a][0]]+pop[T[a][1]]===8))return;
  if(t.some(([x,y])=>pop[x]+pop[y]===9&&t.some(([v,z])=>z===y&&pop[v]===pop[x]-1&&!(v&~x))&&t.some(([v,z])=>v===x&&pop[z]===pop[y]-1&&!(z&~y))))return;
  prof++; const req=pU.map((_,u)=>t.reduce((a,[x,y],i)=>a|((y>>u&1)?1<<i:0),0));
  const floor=pU.map((_,u)=>t.reduce((a,[x,y])=>a|((y>>u&1)?x:0),0));
  const needL=pL.map((_,l)=>Math.max(0,(l>=5?1:0)+2-t.filter(([x])=>x>>l&1).length));
  const needU=pU.map((_,u)=>Math.max(0,(u<2?1:0)+2-pop[req[u]]));
  const AV=L.flatMap(i=>U.map(j=>t.reduce((a,[x,y],h)=>a|((!(x&~i)&&!(y&j))?1<<h:0),0)));
  const C=[],have=new Int8Array(7);
  function rec(i,prev){
   if(halt)return;
   if(i===7){for(let j=0;j<7;j++)if(have[j]<needL[j])return;
    blocks++;last={idx,C:[...C]};block(t,C,req,AV);if(blocks>=cap){halt=true;complete=false;}return;
   }
   const k=floor[i]|prev;for(const c of L){if((k&~c)||pop[c]<needU[i])continue;
    C.push(c);for(let b=c;b;b&=b-1)have[bit[b&-b]]++;
    rec(i+1,i===0?0:i===1?(C[0]|c):c);
    for(let b=c;b;b&=b-1)have[bit[b&-b]]--;C.pop();if(halt)break;
   }
  }rec(0,0);
 }
 for(let i=0;i<T.length&&!halt;i++)for(let j=i;j<T.length&&!halt;j++)for(let k=j;k<T.length&&!halt;k++)for(let l=k;l<T.length&&!halt;l++)execute([T[i],T[j],T[k],T[l]],[i,j,k,l]);
 return {T:T.length,prof,blocks,mark,radius,cross,fork,unfixed,complete,last,small,smallCross,firstUnfixed,forkMasksCross,forkMasksNoCross};
}
console.log(JSON.stringify(facing(2000000)));
```


---

# Independent PASS: width4 genuine two-sided facing forks (0,0) only
Reviewed d9-w325-width-four-two-sided-facing-true-forks.md. Both actual lower fork siblings have no successor in L, both actual upper fork siblings have no predecessor in U; previous lower singleton has two and next upper singleton similarly, so true radius-two sets exactly {L6,L7}, {U1,U2}. Threshold on ≥7 weak same-side successors/predecessors strips only globally forced comparable prefix/suffix chains in this facing geometry; preserving both true pairs, pad only fully comparable global ends to L7,U7. All balanced pairs measured are retained endpoints. Stronger width checks are not required for sound forward coverage: the two marked-neighbor-union guards are necessary. If ≤1 mark neighbors both lower siblings in union, at least three other marks incomparable to both would form a five-antichain; dual for upper. Actual L/U association unions demanded by maximality. Marker degree uses |L below|+|U above|≥8, and the lower/upper degree tests each count 11 plus actual within-side fork degree, minus two actual comparability incidences across the other sides. The existing marked exact-profile and same-neighbor slack-one near-twin exclusions are applied to actual masks without a hypothetical renaming.

Cross lower predecessors of U1 and U2 each independently any legal lower ideal containing its actual marker-floor union; they need not nest. For EVERY upper node u, require the union of chosen lower ideals of every true upper predecessor in addition to that node's marked floor. Thus U3 forces both siblings' lower relations exactly by union inclusion, and every subsequent actual U follows its own predecessor closure. Since U cannot be below L by genuine A-side typing, these mask choices include every legal cross relation and produce transitive blocks; no lost swapped-half relation. Two ideal coordinates range over 0,1,3,7,15,31,63,95,127, 0,1,2,3,7,15,31,63,127. Exact integer replay keeps real marked subsets and never fixes an artificial order of either sibling pair.

Independent T41, 48072 guarded profiles, 672770 blocks: 605022 mark + 51864 mark×radius + 15701 cross +183 fork. Cross-rescued masks [160,1132,1132,13277] and true cross failures [0,0,0,183], no augmented failures. In 160 cross rescues both actual fork comparisons fail; at 183 true cross failures both actual fork comparisons pass. Thus these two fallbacks do not substitute for each other after the two preceding stages. Explicit independent full 18-label original DP checks in order least cross failure, least cross rescue, and the separate fork-failure example (latter not claimed minimum):
```json
[{"p":[0,1,3,7,15,31,31,1,15,127,127,415,415,6655,15871,32255,65023,131071],"N":9720,"wd":4,"delta":9,"X":[7263,7263,7263,7263],"D":[4860,4860],"B":[[3,7,5760],[4,7,4000],[5,6,4860],[9,13,4000],[9,14,5760],[11,12,4860]]},{"p":[0,1,3,7,15,31,31,3,15,127,127,399,399,6559,15871,32255,65535,131071],"N":9120,"wd":4,"delta":8,"X":[5904,5904,5904,5904],"D":[4560,4560],"B":[[3,7,6016],[4,7,3752],[4,8,5432],[5,6,4560],[5,11,5904],[5,12,5904],[6,11,5904],[6,12,5904],[9,13,3752],[9,14,6016],[10,13,5432],[11,12,4560]]},{"p":[0,1,3,7,15,31,31,1,3,63,127,415,131,6591,14783,31167,64511,131071],"N":65050,"wd":4,"delta":9,"X":[44273,30153,30153,20924],"D":[44624,20426],"B":[[2,7,38146],[3,7,25737],[3,8,40034],[4,8,27526],[5,12,30153],[6,11,30153],[9,13,27526],[9,14,40034],[10,14,25737],[10,15,38146]]}]
```
Other positions, opposing sides with more than one defect, and whole width4 not independently claimed.

Independent executable replay:
```js
const p=[0,1,3,7,15,31,31],q=[0,0,3,7,15,31,63],bits=Array.from({length:128},(_,i)=>i.toString(2).replaceAll("0","").length);
const id=(p)=>Array.from({length:128},(_,i)=>i).filter(i=>p.every((x,j)=>!(i>>j&1)||!(x&~i)));
const L=id(p),U=id(q),filters=U.map(i=>127^i).sort((a,b)=>a-b),B=U.length*16,K=L.length*B;
const tl=L.map((x,i)=>p.flatMap((a,j)=>!(x>>j&1)&&!(a&~x)?[[j,(L.indexOf(x|1<<j)-i)*B]]:[]));
const tu=U.map((x,i)=>q.flatMap((a,j)=>!(x>>j&1)&&!(a&~x)?[[j,(U.indexOf(x|1<<j)-i)*16]]:[]));
const T=L.flatMap(i=>filters.filter(j=>bits[i]+bits[j]>=8).map(j=>[i,j])),F=new Int32Array(K),G=new Int32Array(K);
let prof=0,Nb=0,Mark=0,Radius=0,Cross=0,FC=[0,0,0,0],FN=[0,0,0,0],Min=[null,null];const C=[];
function block(t,req,av){
 Nb++;const ugo=U.map((u,j)=>L.map(l=>tu[j].filter(([v])=>!(C[v]&~l))));
 F[K-1]=1;G.fill(0);G[0]=1;
 for(let l=L.length-1;l>=0;l--)for(let u=U.length-1;u>=0;u--){let b=l*B+16*u;
 for(let a=15;a>=0;a--){let s=b+a;if(s===K-1)continue;
 let h=0;for(let k=av[l][u]&~a;k;k&=k-1)h+=F[s+(k&-k)];
 for(let [,d] of tl[l])h+=F[s+d];for(let [j,d] of ugo[u][l])if(!(req[j]&~a))h+=F[s+d];F[s]=h;}}
 const A=new Int32Array(16),R=new Int32Array(16),X=[0,0,0,0],D=[0,0];
 for(let l=0;l<L.length;l++)for(let u=0;u<U.length;u++){let b=l*B+16*u;
 for(let a=0;a<16;a++){let s=b+a,g=G[s];if(!g)continue;
 for(let k=av[l][u]&~a;k;k&=k-1){let k0=k&-k,i=31-Math.clz32(k0),n=s+k0;G[n]+=g;let w=g*F[n];for(let z=a&(k0-1);z;z&=z-1)A[(31-Math.clz32(z&-z))*4+i]+=w;if(L[l]&32)R[i]+=w;if(L[l]&64)R[i+4]+=w;}
 for(let [j,d] of tl[l]){G[s+d]+=g;if(j===6&&(L[l]&32))D[0]+=g*F[s+d];}
 for(let [j,d] of ugo[u][l])if(!(req[j]&~a)){G[s+d]+=g;if(j<2){let w=g*F[s+d];for(let z=a;z;z&=z-1)R[8+4*j+(31-Math.clz32(z&-z))]+=w;if(L[l]&32)X[j]+=w;if(L[l]&64)X[j+2]+=w;if(j===1&&(U[u]&1))D[1]+=w;}}
 }}
 let N=G[K-1];if(!N||N!==F[0])throw Error("total");let ok=h=>N<=3*h&&3*h<=2*N;
 if(A.some(ok)){Mark++;return}if(R.some(ok)){Radius++;return}
 let k=X.some(ok)?1:0,d=(ok(D[0])?1:0)|(ok(D[1])?2:0);
 if(k){Cross++;FC[d]++}else FN[d]++;
 if(!Min[k]||N<Min[k].N)Min[k]={N,t,C:[...C],X,D};
}
function process(t,idx){if(t.reduce((a,[l])=>a|l,0)!==127||t.reduce((a,[,u])=>a|u,0)!==127)return;
 if(t.filter(([l])=>l&96).length<2||t.filter(([,u])=>u&3).length<2)return;
 if(idx.some((a,i)=>i&&a===idx[i-1]&&bits[T[a][0]]+bits[T[a][1]]===8))return;
 if(t.some(([l,u])=>bits[l]+bits[u]===9&&t.some(([x,y])=>y===u&&bits[x]===bits[l]-1&&!(x&~l))&&t.some(([x,y])=>x===l&&bits[y]===bits[u]-1&&!(y&~u))))return;
 prof++;let req=q.map((_,j)=>t.reduce((r,[l,u],i)=>r|((u>>j&1)<<i),0));
 let fl=req.map(m=>t.reduce((r,[l],i)=>m>>i&1?r|l:r,0)), lm=p.map((_,i)=>t.reduce((a,[l])=>a+(l>>i&1),0));
 let av=L.map(l=>U.map(u=>t.reduce((m,[i,j],k)=>!(i&~l)&&!(j&u)?m|(1<<k):m,0)));
 function make(u){if(u===7){
 if(p.some((_,j)=>11+Number(j>=5)-lm[j]-C.filter(i=>i>>j&1).length>9))return;
 block(t,req,av);return;}
 let floor=fl[u];for(let j=0;j<u;j++)if(q[u]>>j&1)floor|=C[j];
 for(let l of L)if(!(floor&~l)&&11+Number(u<2)-bits[req[u]]-bits[l]<=9){C[u]=l;make(u+1);}
 }
 make(0);
}
for(let a=0;a<T.length;a++)for(let b=a;b<T.length;b++)for(let c=b;c<T.length;c++)for(let d=c;d<T.length;d++){let I=[a,b,c,d];process(I.map(i=>T[i]),I);}
console.log(JSON.stringify({L,U,T:T.length,prof,Nb,Mark,Radius,Cross,FC,FN,Min}));
```


---

# Width four, Δ≤9, both sides truly forked: position (0,1) only

Exact finite proof, independently replayed below. Sole normalized L1<L2<L3<L4<L5<{L6,L7} and U1<{U2,U3}<U4<U5<U6<U7, with four marked incomparable labels. Original side masks [0,1,3,7,15,31,31] and [0,1,1,7,15,31,63]. The W325 true two-sided trim/pad lemma preserves all original comparison probabilities, including both incomparable sibling orders. In the retained case bottom padding lies before the lower fork and top padding after the upper fork, so U1 is a true original intervening singleton, not a pad. True lower radius two [L6,L7], true upper radius two [U1,U2,U3] because either sibling can be second in an upper-side extension. True original defect pairs L6/L7 and U2/U3.

Exact physical width and degree safeguards must count the actual siblings rather than two artificial chains: upper rows C2, C3 separately contain C1 and their own forced marked floor, but no nesting between C2 and C3; C4 contains their union. Both upper siblings need one extra comparable opposite/mark neighbor relative to U1. There is no presupposed upper-twin or balanced first-upper event. Same actual saturated and one-slack corner guards as before. Nonempty guarded domain; no other cell or dual was rerun.

40 single mark types, 39,313 guarded multisets / 742,584 physical blocks: 609,885 A pair; 131,963 additional mark × radius-two; final 736 all via true boundary cross. No failures even without using either defect. Those 736 true fork masks [neither, lower only, upper only, both] count [0,0,6,730]. Thus **fixed upper** fork is an alternative to cross after the first two stages in this particular cell, but fixed lower fails 6. This differs from the prior facing cell and is not a claim about all other cells.

Smallest extension count among cross rescues N=24,332. A direct targeted first-control scan (not a minimum claim) finds N=89,980 with lower fork hit 60,132, above 2N/3; upper fork hit 44,990, exactly half; true cross L7<U2 and L7<U3 both 46,768. Generic unstructured 18-label order-ideal DP verifies both physical masks, maximum degree, original width and full list of balanced comparisons (zero-based; minimum cross then control):
```json
[{"p":[0,1,3,7,15,31,31,3,15,63,127,415,2463,2463,14751,31167,64511,131071],"width":4,"maxDegree":9,"degrees":[0,0,1,1,2,7,9,8,6,9,9,4,5,5,4,3,1,0],"N":24332,"B":[[3,7,16128],[4,7,10476],[4,8,15580],[5,6,15124],[5,11,12680],[6,11,9652],[6,12,15776],[6,13,15776],[9,14,14116],[10,14,9376],[10,15,14168],[12,13,12166]],"forkHit":[15124,12166]},{"p":[0,1,3,7,15,31,31,1,3,63,127,135,2439,2439,14783,31679,64511,131071],"width":4,"maxDegree":9,"degrees":[0,1,2,5,5,6,9,9,9,8,9,7,7,7,3,2,1,0],"N":89980,"B":[[2,7,50666],[3,8,51348],[4,8,32892],[4,11,47718],[6,12,46768],[6,13,46768],[10,14,33096],[10,15,53168],[12,13,44990]],"forkHit":[60132,44990]}]
```
Detailed lower-fork-failure profile:
```json
{"t":[[1,127],[3,126],[63,112],[127,64]],"C":[7,7,7,63,63,127,127],"N":89980,"H":[64868,89026,89692,86440,88748,68874,5340,14904,89980,89980,3630,10408,62920,89980,89980,60888,5792,2058,89980,89980,27352,12365,89980,89980,27352,12365,23116,61502,61502,16230,46768,46768,60132,44990]}
```
Complete exact replay:
```json
{"T":40,"prof":39313,"blocks":742584,"mark":609885,"radius":131963,"cross":736,"fork":0,"unfixed":0,"complete":true,"last":{"idx":[39,39,39,39],"C":[127,127,127,127,127,127,127]},"small":null,"smallCross":{"t":[[3,127],[15,127],[63,96],[127,64]],"C":[31,31,31,31,63,127,127],"N":24332,"H":[16268,23718,24114,23506,24046,16472,3658,5142,24332,24332,2662,3718,18764,24332,24332,24332,3100,1340,24332,24332,7800,4358,24332,24332,7800,4358,12680,19052,19052,9652,15776,15776,15124,12166]},"firstUnfixed":null,"forkMasksCross":[0,0,6,730],"forkMasksNoCross":[0,0,0,0]}
```
Standalone original-count Node.js:
```js
function facingShiftOne(cap=2000000) {
 const n=7,m=4,B=128,W=16,full=15, pop=new Uint8Array(128),bit=new Uint8Array(128);
 for(let i=0;i<7;i++)bit[1<<i]=i; for(let i=1;i<128;i++)pop[i]=pop[i>>1]+(i&1);
 const pL=[0,1,3,7,15,31,31],pU=[0,1,1,7,15,31,63];
 const rU=pU.map((_,j)=>pU.reduce((s,v,i)=>s|((v>>j&1)?1<<i:0),0));
 const L=[],U=[],Y=[],IX=new Int8Array(128).fill(-1),JX=new Int8Array(128).fill(-1);
 for(let i=0;i<128;i++){if(!pL.some((p,k)=>(i>>k&1)&&(p&~i))){IX[i]=L.length;L.push(i);}if(!pU.some((p,k)=>(i>>k&1)&&(p&~i))){JX[i]=U.length;U.push(i);}if(!rU.some((p,k)=>(i>>k&1)&&(p&~i)))Y.push(i);}
 const NQ=L.length*U.length*16,ND=NQ-1,f=new Int32Array(NQ),g=new Int32Array(NQ);
 const goL=L.map((v,i)=>pL.flatMap((r,j)=>!(v>>j&1)&&!(r&~v)?[j,(IX[v|1<<j]-i)*U.length*16]:[]));
 const goU=U.map((v,i)=>pU.flatMap((r,j)=>!(v>>j&1)&&!(r&~v)?[j,(JX[v|1<<j]-i)*16]:[]));
 const acc=new Float64Array(34);
 const T=[];for(const x of L)for(const y of Y)if(pop[x]+pop[y]>=8)T.push([x,y]);
 let prof=0,blocks=0,mark=0,radius=0,cross=0,fork=0,unfixed=0,halt=false,complete=true,small=null,smallCross=null,firstUnfixed=null,last=null;
 const forkMasksCross=[0,0,0,0],forkMasksNoCross=[0,0,0,0]; const mh=(i,j)=>i*(7-i)/2+j-i-1;
 function block(t,C,req,AV){
  const fit=U.flatMap((_,j)=>L.map((a)=>goU[j].filter((x,k)=>{if(k%2===0)return !(C[x]&~a);return !(C[goU[j][k-1]]&~a);})));
  for(let i=8;i>=0;i--)for(let j=8;j>=0;j--){
   const z=(i*9+j)*16,lc=goL[i],uc=fit[j*9+i],a=AV[i*9+j];
   for(let s=15;s>=0;s--){const k=z+s;if(k===ND){f[k]=1;continue;}let v=0;for(let h=1;h<lc.length;h+=2)v+=f[k+lc[h]];
    for(let h=0;h<uc.length;h+=2)if((req[uc[h]]&s)===req[uc[h]])v+=f[k+uc[h+1]];
    for(let b=a&~s;b;b&=b-1)v+=f[k+(b&-b)];f[k]=v;
   }
  }
  g.fill(0);g[0]=1;acc.fill(0);
  for(let i=0;i<9;i++)for(let j=0;j<9;j++){
   const z=(i*9+j)*16,lc=goL[i],uc=fit[j*9+i],a=AV[i*9+j];
   for(let s=0;s<16;s++){const k=z+s,v=g[k];if(!v)continue;
    for(let h=0;h<lc.length;h+=2){let next=k+lc[h+1];g[next]+=v;if(lc[h]===6&&(L[i]&32))acc[32]+=v*f[next];}
    for(let h=0;h<uc.length;h+=2)if((req[uc[h]]&s)===req[uc[h]]){let next=k+uc[h+1];g[next]+=v;const u=uc[h];if(u>2)continue;const q=v*f[next];
     if(u===2&&(U[j]&2))acc[33]+=q;
     for(let b=s;b;b&=b-1)acc[14+4*u+bit[b&-b]]+=q;
     if(L[i]&32)acc[26+u]+=q;if(L[i]&64)acc[29+u]+=q;
    }
    for(let b=a&~s;b;b&=b-1){const b0=b&-b,k1=k+b0,h=bit[b0],q=v*f[k1];g[k1]+=v;
     for(let y=s;y;y&=y-1){let x=bit[y&-y];if(x<h)acc[mh(x,h)]+=q;}
     if(L[i]&32)acc[6+h]+=q;if(L[i]&64)acc[10+h]+=q;
    }
   }
  }
  if(f[0]!==g[ND]||!f[0])throw Error('count mismatch');
  const N=f[0],bal=h=>N<=3*h&&3*h<=2*N;
  if(acc.subarray(0,6).some(bal)){mark++;return;}
  if(acc.subarray(6,26).some(bal)){radius++;return;}
  let fm=(bal(acc[32])?1:0)|(bal(acc[33])?2:0);
  if(acc.subarray(26,32).some(bal)){cross++;forkMasksCross[fm]++;if(!smallCross||N<smallCross.N)smallCross={t,C:[...C],N,H:[...acc]}; return;}
  forkMasksNoCross[fm]++;const row={t,C:[...C],N,H:[...acc]};if(!small||N<small.N)small=row;
  if(fm)fork++;else{unfixed++;if(!firstUnfixed){firstUnfixed=row;text({firstUnfixed});}halt=true;complete=false;}
 }
 function execute(t,idx){
  if(t.reduce((a,[x])=>a|x,0)!==127||t.reduce((a,[x,y])=>a|y,0)!==127)return;
  if(t.filter(([x])=>x&96).length<2||t.filter(([x,y])=>y&6).length<2)return;
  if(idx.some((a,i)=>i&&a===idx[i-1]&&pop[T[a][0]]+pop[T[a][1]]===8))return;
  if(t.some(([x,y])=>pop[x]+pop[y]===9&&t.some(([v,z])=>z===y&&pop[v]===pop[x]-1&&!(v&~x))&&t.some(([v,z])=>v===x&&pop[z]===pop[y]-1&&!(z&~y))))return;
  prof++; const req=pU.map((_,u)=>t.reduce((a,[x,y],i)=>a|((y>>u&1)?1<<i:0),0));
  const floor=pU.map((_,u)=>t.reduce((a,[x,y])=>a|((y>>u&1)?x:0),0));
  const needL=pL.map((_,l)=>Math.max(0,(l>=5?1:0)+2-t.filter(([x])=>x>>l&1).length));
  const needU=pU.map((_,u)=>Math.max(0,((u===1||u===2)?1:0)+2-pop[req[u]]));
  const AV=L.flatMap(i=>U.map(j=>t.reduce((a,[x,y],h)=>a|((!(x&~i)&&!(y&j))?1<<h:0),0)));
  const C=[],have=new Int8Array(7);
  function rec(i,prev){
   if(halt)return;
   if(i===7){for(let j=0;j<7;j++)if(have[j]<needL[j])return;
    blocks++;last={idx,C:[...C]};block(t,C,req,AV);if(blocks>=cap){halt=true;complete=false;}return;
   }
   const k=floor[i]|prev;for(const c of L){if((k&~c)||pop[c]<needU[i])continue;
    C.push(c);for(let b=c;b;b&=b-1)have[bit[b&-b]]++;
    rec(i+1,i===1?C[0]:i===2?(C[1]|c):c);
    for(let b=c;b;b&=b-1)have[bit[b&-b]]--;C.pop();if(halt)break;
   }
  }rec(0,0);
 }
 for(let i=0;i<T.length&&!halt;i++)for(let j=i;j<T.length&&!halt;j++)for(let k=j;k<T.length&&!halt;k++)for(let l=k;l<T.length&&!halt;l++)execute([T[i],T[j],T[k],T[l]],[i,j,k,l]);
 return {T:T.length,prof,blocks,mark,radius,cross,fork,unfixed,complete,last,small,smallCross,firstUnfixed,forkMasksCross,forkMasksNoCross};
}
console.log(JSON.stringify(facingShiftOne(2000000)));
```


---

# Independent PASS: actual width4 two-sided one-shift forks (0,1)
Only d9-w325-width-four-two-sided-one-shift-true-forks.md. True lower L1<…<L5<{L6,L7} and true upper U1<{U2,U3}<U4<…<U7. Actual upper U1 is original: removing forced global upper tail never removes a genuine middle-facing U1, and all upper padding is beyond the fork. Each sibling U2/U3 has exactly one true upper predecessor, so true radius-tests inspect U1,U2,U3, not one artificially sorted sibling. Lower radius remains L6,L7. Actual fork pairs L6/L7 and U2/U3, no boundary ghost targets. Exact adjacency union guards use lower bit96 and upper bit6; union ≤1 would form a 5-antichain with both actual siblings and at least three original marks. This is a necessary width restriction; no omission from true width4 branch. Marker degree and cross budgets count the actual fork degree of each U2/U3, one larger than the U1 base. Other physical and actual near-twin guards as in two-side predecessor treatment.

Upper U2 and U3 each separately inherit the lower ideal for true predecessor U1 and their own marked predecessor floors. U4 inherits their union; no nesting demanded between their actual lower ideals, nor a false sequential gate between siblings. Used union over all true upper predecessor labels in each recursive step; inverse transitivity through a marker uses exactly its lower ideal. Original actual cross plus within-side and marked incidence relations thereby retain both legal sibling directions. Real unsigned count via lower/upper actual ideals 0,1,3,7,15,31,63,95,127,0,1,3,5,7,15,31,63,127 and original marked subset. This has no relation to branch 00's shape count.

Independent T40, 39313/742584: 609885 marks, 131963 further mark×radius, 736 actual cross, zero fallback failures before adding forks. Fork masks in those 736 [0,0,6,730], and true cross failure masks [0,0,0,0]. Thus upper fork can substitute for cross on the scoped priority residue, lower fork cannot (6 failures). Independently full 18-label reconstructed all six, not only the author spotlight: all width4 Δ9; min N among these six is87340 and original lower-hit count58240 or29100. Literal full masks/counts:
```json
[{"p":[0,1,3,7,15,31,31,1,3,63,127,135,2439,2439,14783,31679,64511,131071],"N":89980,"D":[60132,44990],"wd":4,"delta":9},{"p":[0,1,3,7,15,31,31,1,3,63,127,135,2439,2447,14783,31679,64511,131071],"N":87340,"D":[58240,44572],"wd":4,"delta":9},{"p":[0,1,3,7,15,31,31,1,3,63,127,135,2447,2439,14783,31679,64511,131071],"N":87340,"D":[58240,42768],"wd":4,"delta":9},{"p":[0,1,3,7,15,31,31,1,3,95,127,135,2439,2439,14815,31711,64511,131071],"N":89980,"D":[29848,44990],"wd":4,"delta":9},{"p":[0,1,3,7,15,31,31,1,3,95,127,135,2439,2447,14815,31711,64511,131071],"N":87340,"D":[29100,44572],"wd":4,"delta":9},{"p":[0,1,3,7,15,31,31,1,3,95,127,135,2447,2439,14815,31711,64511,131071],"N":87340,"D":[29100,42768],"wd":4,"delta":9}]
```
Author's minimum cross rescue N24332 and spotlight N89980 counters also independently checked all original coordinates:
```json
[{"p":[0,1,3,7,15,31,31,3,15,63,127,415,2463,2463,14751,31167,64511,131071],"N":24332,"X":[12680,19052,19052,9652,15776,15776],"D":[15124,12166],"wd":4,"delta":9,"B":[[3,7,16128],[4,7,10476],[4,8,15580],[5,6,15124],[5,11,12680],[6,11,9652],[6,12,15776],[6,13,15776],[9,14,14116],[10,14,9376],[10,15,14168],[12,13,12166]]},{"p":[0,1,3,7,15,31,31,1,3,63,127,135,2439,2439,14783,31679,64511,131071],"N":89980,"X":[23116,61502,61502,16230,46768,46768],"D":[60132,44990],"wd":4,"delta":9,"B":[[2,7,50666],[3,8,51348],[4,8,32892],[4,11,47718],[6,12,46768],[6,13,46768],[10,14,33096],[10,15,53168],[12,13,44990]]}]
```
No (0,0), dual, or other position rerun.

Independent executable block recurrence:
```js
const p=[0,1,3,7,15,31,31],q=[0,1,1,7,15,31,63],bits=Array.from({length:128},(_,i)=>i.toString(2).replaceAll("0","").length);
const id=(p)=>Array.from({length:128},(_,i)=>i).filter(i=>p.every((x,j)=>!(i>>j&1)||!(x&~i)));
const L=id(p),U=id(q),filters=U.map(i=>127^i).sort((a,b)=>a-b),B=U.length*16,K=L.length*B;
const tl=L.map((x,i)=>p.flatMap((a,j)=>!(x>>j&1)&&!(a&~x)?[[j,(L.indexOf(x|1<<j)-i)*B]]:[]));
const tu=U.map((x,i)=>q.flatMap((a,j)=>!(x>>j&1)&&!(a&~x)?[[j,(U.indexOf(x|1<<j)-i)*16]]:[]));
const T=L.flatMap(i=>filters.filter(j=>bits[i]+bits[j]>=8).map(j=>[i,j])),F=new Int32Array(K),G=new Int32Array(K);
let prof=0,Nb=0,Mark=0,Radius=0,Cross=0,FC=[0,0,0,0],FN=[0,0,0,0],Min=[null,null],badLower=[];const C=[];
function block(t,req,av){
 Nb++;const ugo=U.map((u,j)=>L.map(l=>tu[j].filter(([v])=>!(C[v]&~l))));
 F[K-1]=1;G.fill(0);G[0]=1;
 for(let l=L.length-1;l>=0;l--)for(let u=U.length-1;u>=0;u--){let b=l*B+16*u;
 for(let a=15;a>=0;a--){let s=b+a;if(s===K-1)continue;
 let h=0;for(let k=av[l][u]&~a;k;k&=k-1)h+=F[s+(k&-k)];
 for(let [,d] of tl[l])h+=F[s+d];for(let [j,d] of ugo[u][l])if(!(req[j]&~a))h+=F[s+d];F[s]=h;}}
 const A=new Int32Array(16),R=new Int32Array(20),X=[0,0,0,0,0,0],D=[0,0];
 for(let l=0;l<L.length;l++)for(let u=0;u<U.length;u++){let b=l*B+16*u;
 for(let a=0;a<16;a++){let s=b+a,g=G[s];if(!g)continue;
 for(let k=av[l][u]&~a;k;k&=k-1){let k0=k&-k,i=31-Math.clz32(k0),n=s+k0;G[n]+=g;let w=g*F[n];for(let z=a&(k0-1);z;z&=z-1)A[(31-Math.clz32(z&-z))*4+i]+=w;if(L[l]&32)R[i]+=w;if(L[l]&64)R[i+4]+=w;}
 for(let [j,d] of tl[l]){G[s+d]+=g;if(j===6&&(L[l]&32))D[0]+=g*F[s+d];}
 for(let [j,d] of ugo[u][l])if(!(req[j]&~a)){G[s+d]+=g;if(j<3){let w=g*F[s+d];for(let z=a;z;z&=z-1)R[8+4*j+(31-Math.clz32(z&-z))]+=w;if(L[l]&32)X[j]+=w;if(L[l]&64)X[j+3]+=w;if(j===2&&(U[u]&2))D[1]+=w;}}
 }}
 let N=G[K-1];if(!N||N!==F[0])throw Error("total");let ok=h=>N<=3*h&&3*h<=2*N;
 if(A.some(ok)){Mark++;return}if(R.some(ok)){Radius++;return}
 let k=X.some(ok)?1:0,d=(ok(D[0])?1:0)|(ok(D[1])?2:0);
 if(k){Cross++;FC[d]++;if(d===2)badLower.push({N,t,C:[...C],X,D});}else FN[d]++;
 if(!Min[k]||N<Min[k].N)Min[k]={N,t,C:[...C],X,D};
}
function process(t,idx){if(t.reduce((a,[l])=>a|l,0)!==127||t.reduce((a,[,u])=>a|u,0)!==127)return;
 if(t.filter(([l])=>l&96).length<2||t.filter(([,u])=>u&6).length<2)return;
 if(idx.some((a,i)=>i&&a===idx[i-1]&&bits[T[a][0]]+bits[T[a][1]]===8))return;
 if(t.some(([l,u])=>bits[l]+bits[u]===9&&t.some(([x,y])=>y===u&&bits[x]===bits[l]-1&&!(x&~l))&&t.some(([x,y])=>x===l&&bits[y]===bits[u]-1&&!(y&~u))))return;
 prof++;let req=q.map((_,j)=>t.reduce((r,[l,u],i)=>r|((u>>j&1)<<i),0));
 let fl=req.map(m=>t.reduce((r,[l],i)=>m>>i&1?r|l:r,0)), lm=p.map((_,i)=>t.reduce((a,[l])=>a+(l>>i&1),0));
 let av=L.map(l=>U.map(u=>t.reduce((m,[i,j],k)=>!(i&~l)&&!(j&u)?m|(1<<k):m,0)));
 function make(u){if(u===7){
 if(p.some((_,j)=>11+Number(j>=5)-lm[j]-C.filter(i=>i>>j&1).length>9))return;
 block(t,req,av);return;}
 let floor=fl[u];for(let j=0;j<u;j++)if(q[u]>>j&1)floor|=C[j];
 for(let l of L)if(!(floor&~l)&&11+Number(u===1||u===2)-bits[req[u]]-bits[l]<=9){C[u]=l;make(u+1);}
 }
 make(0);
}
for(let a=0;a<T.length;a++)for(let b=a;b<T.length;b++)for(let c=b;c<T.length;c++)for(let d=c;d<T.length;d++){let I=[a,b,c,d];process(I.map(i=>T[i]),I);}
console.log(JSON.stringify({L,U,T:T.length,prof,Nb,Mark,Radius,Cross,FC,FN,Min,badLower}));
```
