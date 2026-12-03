# V368: terminal lower fork versus an arbitrary-position unique upper fork

A is a true maximum four-antichain of a degree-at-most-nine poset. The true exterior L has exactly one incomparable pair, at its terminal ordinal level. The true exterior U also has exactly one incomparable pair, at any ordinal position. Then the original poset has a balanced pair. The order-dual statement holds.

To see the complete range, let s be the number of actual upper singleton labels before the genuine upper fork. For s≥6, any mark not below one upper sibling misses that upper sibling, all six actual upper predecessors, and its three fellow marks, at least ten incomparable neighbors. Both genuine siblings are therefore above all marks and hence all lower labels. Equality of their original strict lower and upper sets makes them real twins. For s≤5, use exact global ordinal prefix/suffix trimming and fully comparable end padding to leave at most seven labels per side; the actual s is unchanged and both compared fork labels are retained. If a forced whole fork layer is trimmed for a complementary branch, the constant multiplicity is two and existing one-side results apply. No claim is made about a nonterminal lower fork or two or more pairs on a side.

For s=0,1,2,3 the verified finite results are V359/V364, neither case table is treated as a paper proof. For s=4, two independent true ideal replays verify 973,568 normalized blocks (867,988 marked, 102,794 mark×radius, 2,784 cross, 2 real-fork fallback, no missed region). The fixed upper fork rescues all remaining 2,786 blocks, while the fixed lower fork misses 214. This does not hold for s=3; fixed-side rescue is not monotone in s. Same ideal cardinalities but different memberships can alter the actual fork probabilities, as witnessed by the attached true exact controls.

For s=5 there is a direct paper proof. Every mark is below at least one of the two now-terminal upper siblings (after deleting the forced genuine suffix). A mark exclusive to one sibling must be above all retained lower labels and below no other upper. Repeated exclusive marks, or absent exclusive marks, produce actual twins. If exclusives are split with at most one on each side, the upper fork predecessors differ by at most one exclusive mark per side; at most one extra real slot preserves a balanced pair. In the only conceivable harder shape one sibling would also miss a real terminal lower point w. But w would then be incomparable to its actual lower mate, three common marks, five true upper predecessors, and the earlier opening upper sibling, ten true neighbors with no padding. Thus this exception is impossible at degree at most nine. The original-count compensation for a weaker abstract contract is kept in the supporting paper, not needed for D9. A computational cross-check for s=5 may also be kept as diagnostic rather than bearing the theorem.

**This is a mixed paper/finite theorem**, not a pure proof for all terminal-lower shapes, not all width four, and not all D9. No source ledger counts changed.


# Width four, Δ≤9, both genuine side forks: position (0,4)

Exact finite proof, independently replayed. Sole normalized lower L1<L2<L3<L4<L5<{L6,L7}, upper U1<U2<U3<U4<{U5,U6}<U7. True side masks [0,1,3,7,15,31,31] and [0,1,3,7,15,15,63]. Original fork pairs L6/L7 and U5/U6; actual radius-two labels L6,L7 and U1,U2. All four upper prefix points physically precede the fork; none is an upper-end padding label. Both true upper cross ideals C5,C6 separately contain C4 and their own mark floors, without nesting; C7 contains their union. Trimming only globally forced components and padding only globally comparable extremes preserves each true comparison and forces any selected balanced endpoints to be genuine original labels. No previous position rerun.

35,023 guarded profiles / 973,568 physical blocks; 867,988 have A pair; another 102,794 mark × boundary; 2,784 further genuine cross. Two true cross failures are rescued by both actual forks; zero augmented failures. Fork masks [neither, lower only, upper only, both] on 2,784 cross rescues are [0,0,214,2570], and on the two cross failures both. Thus fixed upper fork is again sufficient for this one 2,786-case residue, fixed lower fails 214. Shift is not monotone: previous (0,3) had genuine failures of either fixed side.

Minimum cross failure N=55,190, true cross [18,246,37,954,16,230,37,224] outside and true fork hits [29,318,27,595]. Minimum cross rescue N=9,812. A first targeted control (not claimed minimal) has N=78,569, lower hit 53,910 exceeds 2N/3, upper 36,256 balances, cross L7/U2 hits 38,438. Generic 18-label all-ideal independent-style calculation verified true masks and complete pair list, below in that order with zero-based labels:
```json
[{"p":[0,1,3,7,15,31,31,1,3,63,127,135,2447,6623,14847,31743,31743,131071],"width":4,"maxDegree":9,"degrees":[0,1,2,3,4,6,6,9,9,8,9,7,5,3,2,2,2,0],"N":55190,"B":[[2,7,32920],[3,7,20960],[3,8,35310],[4,8,24710],[4,11,35280],[5,6,29318],[9,13,28270],[10,14,27542],[15,16,27595]],"forkHit":[29318,27595]},{"p":[0,1,3,7,15,31,31,3,15,127,127,399,2447,6591,15871,32255,32255,131071],"width":4,"maxDegree":9,"degrees":[0,0,1,1,4,5,6,8,6,9,6,5,5,3,1,2,2,0],"N":9812,"B":[[3,7,6516],[4,7,4140],[4,8,5980],[5,6,5156],[5,11,5592],[6,11,5412],[9,13,3752],[9,14,5672],[10,13,6272],[15,16,4906]],"forkHit":[5156,4906]},{"p":[0,1,3,7,15,31,31,1,3,63,127,135,2439,6591,14783,31679,31231,131071],"width":4,"maxDegree":9,"degrees":[0,1,2,4,4,5,9,9,9,9,9,7,6,3,3,3,3,0],"N":78569,"B":[[2,7,45691],[3,7,27955],[3,8,47913],[4,8,32510],[4,11,46864],[6,12,38438],[9,13,35524],[10,14,31871],[15,16,36256]],"forkHit":[53910,36256]}]
```
Targeted profile:
```json
{"t":[[1,127],[3,126],[63,80],[127,64]],"C":[7,7,63,63,63,127,127],"N":78569,"H":[56562,77631,78263,75095,77253,56028,5628,15801,78569,78569,3805,10862,58013,78569,78569,52882,5682,2200,78569,78569,17930,8204,24542,54122,16917,38438,53910,36256]}
```

## Same-rank physical cross ideals are not interchangeable

At shift four, any mark touching neither upper sibling has |Y|≤1, forcing |X|=7 and |Y|=1. Any mark touching exactly one has |Y|=2, forcing |X|≥6: such a mark really requires at least one lower sibling. But these ranks cannot identify which sibling or which opening. Two explicitly physical objects with the same full marker mask profiles and all seven identical cross cardinalities are given below. Their C map differs only at U6: C6=95 (contains L7 but not L6) versus C6=63 (contains L6 but not L7), both rank six, while C5=63 in both. True degree nine and width four in both. Their original U5/U6 counts are 66,444/156,246 versus 67,258/161,972, hence their exact moments differ. These examples are outside the guarded residue (the marked near-twin guard already solves them) and are only an obstruction to replacing original ideals by their cardinalities in the exact underlying counting theory. In the two original fibres, the shared physical roof may agree but the true lower-sibling last prerequisite can move, changing both the opening and the global frequency of that exterior order.
```json
[{"t":[[1,127],[63,80],[127,64],[127,64]],"C":[1,3,7,15,63,95,127],"p":{"p":[0,1,3,7,15,31,31,1,63,127,127,129,2179,6279,14479,31167,30943,131071],"width":4,"maxDegree":9,"degrees":[0,2,3,4,5,7,8,9,9,9,9,9,8,7,6,4,5,0],"N":156246,"B":[[1,7,100304],[2,7,58890],[3,11,80046],[4,12,95342],[5,6,91116],[5,12,55346],[5,13,96472],[6,13,85822],[8,14,77604],[9,10,78123],[9,16,100680],[10,16,100680],[15,16,66444]],"forkHit":[91116,66444]}},{"t":[[1,127],[63,80],[127,64],[127,64]],"C":[1,3,7,15,63,63,127],"p":{"p":[0,1,3,7,15,31,31,1,63,127,127,129,2179,6279,14479,31167,30911,131071],"width":4,"maxDegree":9,"degrees":[0,2,3,4,5,6,9,9,9,9,9,9,8,7,6,4,5,0],"N":161972,"B":[[1,7,103660],[2,7,60580],[3,11,82184],[4,12,97680],[5,6,99326],[5,12,56676],[5,13,99502],[6,13,85162],[8,14,79604],[9,10,80986],[9,16,100680],[10,16,100680],[15,16,67258]],"forkHit":[99326,67258]}}]
```
Full replay:
```json
{"T":37,"prof":35023,"blocks":973568,"mark":867988,"radius":102794,"cross":2784,"fork":2,"unfixed":0,"complete":true,"last":{"idx":[36,36,36,36],"C":[127,127,127,127,127,127,127]},"small":{"t":[[1,127],[3,126],[63,112],[127,64]],"C":[7,15,95,127,127,127,127],"N":55190,"H":[39680,54380,54902,52244,53958,38646,4390,11866,55190,55190,3630,10408,47264,55190,55190,37000,4802,2058,55190,55190,14810,7622,18246,37954,16230,37224,29318,27595]},"smallCross":{"t":[[3,127],[15,127],[127,64],[127,120]],"C":[15,15,63,127,127,127,127],"N":9812,"H":[6554,9656,9584,9608,9512,2836,1670,2310,9812,9812,1630,2250,9812,9812,9812,9812,912,1392,9812,9812,2032,3232,5592,8000,5412,7680,5156,4906]},"firstUnfixed":null,"forkMasksCross":[0,0,214,2570],"forkMasksNoCross":[0,0,0,2]}
```
Standalone Node.js:
```js
function facingShiftFour(cap=2000000) {
 const n=7,m=4,B=128,W=16,full=15, pop=new Uint8Array(128),bit=new Uint8Array(128);
 for(let i=0;i<7;i++)bit[1<<i]=i; for(let i=1;i<128;i++)pop[i]=pop[i>>1]+(i&1);
 const pL=[0,1,3,7,15,31,31],pU=[0,1,3,7,15,15,63];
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
    for(let h=0;h<uc.length;h+=2)if((req[uc[h]]&s)===req[uc[h]]){let next=k+uc[h+1];g[next]+=v;const u=uc[h],q=v*f[next];if(u===5&&(U[j]&16))acc[27]+=q;if(u>1)continue;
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
  if(t.filter(([x])=>x&96).length<2||t.filter(([x,y])=>y&48).length<2)return;
  if(idx.some((a,i)=>i&&a===idx[i-1]&&pop[T[a][0]]+pop[T[a][1]]===8))return;
  if(t.some(([x,y])=>pop[x]+pop[y]===9&&t.some(([v,z])=>z===y&&pop[v]===pop[x]-1&&!(v&~x))&&t.some(([v,z])=>v===x&&pop[z]===pop[y]-1&&!(z&~y))))return;
  prof++; const req=pU.map((_,u)=>t.reduce((a,[x,y],i)=>a|((y>>u&1)?1<<i:0),0));
  const floor=pU.map((_,u)=>t.reduce((a,[x,y])=>a|((y>>u&1)?x:0),0));
  const needL=pL.map((_,l)=>Math.max(0,(l>=5?1:0)+2-t.filter(([x])=>x>>l&1).length));
  const needU=pU.map((_,u)=>Math.max(0,((u===4||u===5)?1:0)+2-pop[req[u]]));
  const AV=L.flatMap(i=>U.map(j=>t.reduce((a,[x,y],h)=>a|((!(x&~i)&&!(y&j))?1<<h:0),0)));
  const C=[],have=new Int8Array(7);
  function rec(i,prev){
   if(halt)return;
   if(i===7){for(let j=0;j<7;j++)if(have[j]<needL[j])return;
    blocks++;last={idx,C:[...C]};block(t,C,req,AV);if(blocks>=cap){halt=true;complete=false;}return;
   }
   const k=floor[i]|prev;for(const c of L){if((k&~c)||pop[c]<needU[i])continue;
    C.push(c);for(let b=c;b;b&=b-1)have[bit[b&-b]]++;
    rec(i+1,i===4?C[3]:i===5?(C[4]|c):c);
    for(let b=c;b;b&=b-1)have[bit[b&-b]]--;C.pop();if(halt)break;
   }
  }rec(0,0);
 }
 for(let i=0;i<T.length&&!halt;i++)for(let j=i;j<T.length&&!halt;j++)for(let k=j;k<T.length&&!halt;k++)for(let l=k;l<T.length&&!halt;l++)execute([T[i],T[j],T[k],T[l]],[i,j,k,l]);
 return {T:T.length,prof,blocks,mark,radius,cross,fork,unfixed,complete,last,small,smallCross,firstUnfixed,forkMasksCross,forkMasksNoCross};
}
console.log(JSON.stringify(facingShiftFour(2000000)));
```


---

# Independent PASS: true width4 two-sided (0,4), with separate rank obstruction
Only d9-w325-width-four-two-sided-four-shift-true-forks.md. True lower terminal siblings L6,L7; actual upper U1<U2<U3<U4<{U5,U6}<U7. Those four upper prefix labels are genuinely retained, never pads (global upper padding only beyond true upper fork). Actual radius remains L6,L7 and U1,U2, while fork pair scored separately at transition U6 after U5. Actual marked-neighbor union guards bit96 lower, bit48 upper, using true siblings and not radius. Each U5,U6 lower ideal independently contains C4 and its own marked floor; U7 inherits union of both real predecessor ideals. No sibling nesting assumed. Actual degree +1 for each of U5/U6 only and exact upper/lower/marked incidences, real membership and marked exclusions retained. Independent state lists 0,1,3,7,15,31,63,95,127,0,1,3,7,15,31,47,63,127 and all actual mark-subsets; no artificial fixed order or aggregate by rank.

Independent T37, 35023/973568: 867988 mark + 102794 mark×radius + 2784 cross +2 real forks, zero augmented failure. Fork masks cross [0,0,214,2570], actual cross failures [0,0,0,2]. Fixed true upper fork handles all 2786 priority residuals, fixed lower fails 214. Exact two real cross failures [{"N":55190,"t":[[1,127],[3,126],[63,112],[127,64]],"C":[7,15,95,127,127,127,127],"X":[18246,37954,16230,37224],"D":[29318,27595]},{"N":55190,"t":[[1,127],[3,126],[95,112],[127,64]],"C":[7,15,63,127,127,127,127],"X":[16230,37224,18246,37954],"D":[25872,27595]}]; they are true lower sibling swaps of one physical width4 Δ9 N55190 model, captured independently by original unrestricted 18-label DP. This statement concerns only (0,4), not other shifts, no unconditional fixed-fork generalization.

Independent physical full-coordinate figures, in order: min cross failure, min cross rescue, spotlight fixed lower failure; last two are original same-rank controls:
```json
[{"p":[0,1,3,7,15,31,31,1,3,63,127,135,2447,6623,14847,31743,31743,131071],"N":55190,"X":[18246,37954,16230,37224],"D":[29318,27595],"wd":4,"delta":9,"B":[[2,7,32920],[3,7,20960],[3,8,35310],[4,8,24710],[4,11,35280],[5,6,29318],[9,13,28270],[10,14,27542],[15,16,27595]]},{"p":[0,1,3,7,15,31,31,3,15,127,127,399,2447,6591,15871,32255,32255,131071],"N":9812,"X":[5592,8000,5412,7680],"D":[5156,4906],"wd":4,"delta":9,"B":[[3,7,6516],[4,7,4140],[4,8,5980],[5,6,5156],[5,11,5592],[6,11,5412],[9,13,3752],[9,14,5672],[10,13,6272],[15,16,4906]]},{"p":[0,1,3,7,15,31,31,1,3,63,127,135,2439,6591,14783,31679,31231,131071],"N":78569,"X":[24542,54122,16917,38438],"D":[53910,36256],"wd":4,"delta":9,"B":[[2,7,45691],[3,7,27955],[3,8,47913],[4,8,32510],[4,11,46864],[6,12,38438],[9,13,35524],[10,14,31871],[15,16,36256]]},{"p":[0,1,3,7,15,31,31,1,63,127,127,129,2179,6279,14479,31167,30943,131071],"N":156246,"X":[22982,55346,18892,47128],"D":[91116,66444],"wd":4,"delta":9,"B":[[1,7,100304],[2,7,58890],[3,11,80046],[4,12,95342],[5,6,91116],[5,12,55346],[5,13,96472],[6,13,85822],[8,14,77604],[9,10,78123],[9,16,100680],[10,16,100680],[15,16,66444]]},{"p":[0,1,3,7,15,31,31,1,63,127,127,129,2179,6279,14479,31167,30911,131071],"N":161972,"X":[23412,56676,18820,46876],"D":[99326,67258],"wd":4,"delta":9,"B":[[1,7,103660],[2,7,60580],[3,11,82184],[4,12,97680],[5,6,99326],[5,12,56676],[5,13,99502],[6,13,85162],[8,14,79604],[9,10,80986],[9,16,100680],[10,16,100680],[15,16,67258]]}]
```
Rank obstruction: shift-four actual marker whose Y misses both upper siblings can only see eventual U7, so degree forces |Y|=1, |X|=7; a marker with exactly one sibling has |Y|=2, hence |X|≥6 (at least one true lower sibling). Such rank facts cannot replace labeled ideals. In last two physical width4 Δ9 controls the whole marker mask vector is fixed, all corresponding cross ideal cardinalities equal, and only C6 changes from literal 95 to63, both rank six. Original upper fork fraction 66444/156246 changes to 67258/161972; independent true labelled DP confirmed. This is a real obstruction to rank-only exact underlying counts, NOT to this finite residual certificate: their duplicated [127,64] markers are actual A twins already excluded by the same saturated-profile guard. No claim about a rank-only sign method beyond these data and no other cell audited.

Independent executable exact replay:
```js
const p=[0,1,3,7,15,31,31],q=[0,1,3,7,15,15,63],bits=Array.from({length:128},(_,i)=>i.toString(2).replaceAll("0","").length);
const id=(p)=>Array.from({length:128},(_,i)=>i).filter(i=>p.every((x,j)=>!(i>>j&1)||!(x&~i)));
const L=id(p),U=id(q),filters=U.map(i=>127^i).sort((a,b)=>a-b),B=U.length*16,K=L.length*B;
const tl=L.map((x,i)=>p.flatMap((a,j)=>!(x>>j&1)&&!(a&~x)?[[j,(L.indexOf(x|1<<j)-i)*B]]:[]));
const tu=U.map((x,i)=>q.flatMap((a,j)=>!(x>>j&1)&&!(a&~x)?[[j,(U.indexOf(x|1<<j)-i)*16]]:[]));
const T=L.flatMap(i=>filters.filter(j=>bits[i]+bits[j]>=8).map(j=>[i,j])),F=new Int32Array(K),G=new Int32Array(K);
let prof=0,Nb=0,Mark=0,Radius=0,Cross=0,FC=[0,0,0,0],FN=[0,0,0,0],Min=[null,null],badCross=[];const C=[];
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
 for(let [j,d] of ugo[u][l])if(!(req[j]&~a)){G[s+d]+=g;if(j===5&&(U[u]&16))D[1]+=g*F[s+d];if(j<2){let w=g*F[s+d];for(let z=a;z;z&=z-1)R[8+4*j+(31-Math.clz32(z&-z))]+=w;if(L[l]&32)X[j]+=w;if(L[l]&64)X[j+2]+=w;}}
 }}
 let N=G[K-1];if(!N||N!==F[0])throw Error("total");let ok=h=>N<=3*h&&3*h<=2*N;
 if(A.some(ok)){Mark++;return}if(R.some(ok)){Radius++;return}
 let k=X.some(ok)?1:0,d=(ok(D[0])?1:0)|(ok(D[1])?2:0);
 if(k){Cross++;FC[d]++}else {FN[d]++;badCross.push({N,t,C:[...C],X,D});}
 if(!Min[k]||N<Min[k].N)Min[k]={N,t,C:[...C],X,D};
}
function process(t,idx){if(t.reduce((a,[l])=>a|l,0)!==127||t.reduce((a,[,u])=>a|u,0)!==127)return;
 if(t.filter(([l])=>l&96).length<2||t.filter(([,u])=>u&48).length<2)return;
 if(idx.some((a,i)=>i&&a===idx[i-1]&&bits[T[a][0]]+bits[T[a][1]]===8))return;
 if(t.some(([l,u])=>bits[l]+bits[u]===9&&t.some(([x,y])=>y===u&&bits[x]===bits[l]-1&&!(x&~l))&&t.some(([x,y])=>x===l&&bits[y]===bits[u]-1&&!(y&~u))))return;
 prof++;let req=q.map((_,j)=>t.reduce((r,[l,u],i)=>r|((u>>j&1)<<i),0));
 let fl=req.map(m=>t.reduce((r,[l],i)=>m>>i&1?r|l:r,0)), lm=p.map((_,i)=>t.reduce((a,[l])=>a+(l>>i&1),0));
 let av=L.map(l=>U.map(u=>t.reduce((m,[i,j],k)=>!(i&~l)&&!(j&u)?m|(1<<k):m,0)));
 function make(u){if(u===7){
 if(p.some((_,j)=>11+Number(j>=5)-lm[j]-C.filter(i=>i>>j&1).length>9))return;
 block(t,req,av);return;}
 let floor=fl[u];for(let j=0;j<u;j++)if(q[u]>>j&1)floor|=C[j];
 for(let l of L)if(!(floor&~l)&&11+Number(u===4||u===5)-bits[req[u]]-bits[l]<=9){C[u]=l;make(u+1);}
 }
 make(0);
}
for(let a=0;a<T.length;a++)for(let b=a;b<T.length;b++)for(let c=b;c<T.length;c++)for(let d=c;d<T.length;d++){let I=[a,b,c,d];process(I.map(i=>T[i]),I);}
console.log(JSON.stringify({L,U,T:T.length,prof,Nb,Mark,Radius,Cross,FC,FN,Min,badCross}));
``` 


---

# Paper proof for physical width four, Δ≤9, normalized two-sided (0,5)

Scope: true normalized lower chain prefix L1<…<L5 followed by one terminal fork {L6,L7}; true upper chain prefix U1<…<U5 followed by another terminal fork {U6,U7}. Four markers A form a genuine maximum antichain and every actual side label touches a mark on its proper side. The original two-sided constant-multiplicity trim/pad preserves balances, replacing a lost fork by the previously scoped one-side result. Every patched witness below uses original retained points. The upper fork here consists of two full-poset maximal vertices. No computation used in this proof. Paper proof, independently audited.

Each mark a has actual lower ideal X and actual upper successor filter Y. Degree bound gives |X|+|Y|≥8; since |X|≤7, every Y nonempty. Because both upper incomparable vertices are terminal, every such Y contains at least one of them. If Y contains exactly one upper sibling, it is precisely that singleton, and X is all of L. Call that mark exclusive to that upper sibling. Two exclusive marks on the same side would be genuine original twins (identical complete strict downsets and upsets), giving an A balanced pair directly. Therefore it is enough to assume at most one exclusive on each side. Call the other A marks common.

- If there is no exclusive mark, both upper siblings are above all four marks and, by lower coverage, all L; same U prefix and nothing above, hence exact true twins.
- If there is one exclusive on each side, both upper siblings are above all L thanks to their respective full-L exclusive mark. Their predecessor sets consist of the same complete L, same U prefix, same common marks, and their own lone exclusive mark. Remove both upper siblings and use each actual extension E of the remainder. If both siblings can use a shared gap, it is necessarily the terminal gap because the union of their predecessor sets is the entire remainder. One earlier sibling can have at most one extra admissible gap (after all of its own predecessors and just before the other exclusive); hence for each E its two counts are (1,1), (2,1), or (1,2). All are balanced fibrewise.
- Suppose there is exactly one exclusive mark a. Call its upper sibling x and the other y. Since a is above all L, D(x) is everything outside {x,y}: all L, five U prefixes, and all four marks. Let R=D(y): all five U prefixes and the three common marks, together with their real lower predecessors and any other true lower points below y. A true lower fork of two points can have at most two mutually incomparable markers relative to it, or their union with the fork would create width five. Thus at least two distinct marks touch at least one of the real lower siblings, one of which is a; a second is a common mark. Therefore D(y) contains at least one lower terminal sibling, plus its entire L1…L5 predecessor chain, and possibly the other terminal sibling. At most one actual lower label w is missing from D(y); if missing it is precisely the other terminal sibling, and w<a. If none missing, D(x) is D(y)+{a}; its true fibre earliest-gap surplus after deleting x,y is again at most one. It remains only the hard D(x)=R∪{w,a}, D(y)=R, w<a.

Hard pooling: fix an actual linear extension r of induced R; do **not** refresh weights by treating r uniformly as a new poset. Enumerate all true insertions of w,a into r subject to actual order, giving genuine E of the remainder after removing x,y. As x is above the entire E it can only use the terminal gap. The number k of allowable early-only gaps of y is the number of w,a occurring after the last point of r, so k=0,1,2. Exact two counts are N(x<y)=1 and N(y<x)=1+k (the common terminal gap has each order once). The integer margin toward x<y≥1/3 is 3−(2+k)=1−k. There is one k=2 (negative) true E, namely r·w·a. There exists a k=0 (positive) E with the *same true r*: insert w,a consecutively immediately after the last lower label in r. That last lower label is the other terminal sibling t, since all other retained low labels are below t. It truly precedes a common marker in R: the second marker used by the width argument touches a lower sibling, and cannot touch w since it lies below y, so it must touch t. Thus the chosen slot lies strictly before the end of r. This move respects all actual predecessors: w needs only L1…L5, and a needs all of L. In this hard case w has no actual successor within R since R is the strict ideal D(y) and does not contain w. The exclusive a can have no successor within R either, since its actual upper filter is the singleton {x}. Therefore both inserted moves are legal. The remaining E have margin nonnegative or there is only the single negative and at least a single positive. Summing inside each fixed real r yields the claimed weak lower endpoint. The reverse endpoint holds since every E has N(y<x)≥N(x<y), so p(x<y)≤1/2. Summing over original r, not reweighted, proves actual top fork balance.

Consequently the normalized class always has an original balanced pair: an actual marked twin if an exclusive repeats, otherwise the actual upper fork. The proof does not address other lower placements; the last-L/t-before-common-mark argument uses the terminal genuine lower fork contract. It proves a whole actual P sign at (0,5), not the stronger false-looking claim that every fixed E alone balances. No claims about all width four.

## Sharper original-degree shortcut

The hard w case above is impossible in the Δ≤9 physical domain, so the same-cell paper proof can stop before the insertion argument. If D(y) omits a genuine terminal L sibling w, the other L sibling is truly incomparable with w. All three common markers lie below y, so none lies above w; w cannot lie above any marker by exterior decomposition. Thus these three common marks are truly incomparable with w. None of U1…U5 can be above w (each is below y, contrary to w∉D(y)), and y itself is not above w. None can be below w by the original two-side decomposition. This gives 1+3+6=10 true distinct incomparable labels, contradiction. Consequently in the one-exclusive case C(y)=L, both true upper siblings have common downstairs set except the single special a, and the real first/later-gap count differs by at most one slot. This is the shortest scoped analytic proof. The hard pooling argument from the original draft is independently valid for the explicit wider contract given there, but is redundant for Δ9. All impossibility counts refer to actual normalized physical vertices, including possible pads, which cannot be incomparable and hence could not occur among the ten.


---

# Independent paper PASS: original physical two-sided width4 (0,5), entire scoped cell
Reviewed d9-w325-width-four-two-sided-five-shift-paper.md. This is the actual side geometry normalized L1<…<L5<{L6,L7} and U1<…<U5<{U6,U7}, not chosen artificially sorted upper/lower words. Terminal upper pair truly maximal in the retained poset. Fully comparable extremes have unique original placements in this geometry (constant factors also harmless), so exact marker twin or true upper fork balance transfers to actual original labels. Normalization preserves the five actual U prefix labels and both actual forks: earlier L forcing ≥7 weak successors trims only original initial singleton prefix; every U point genuinely after the terminal-pair layer in the original has ≥7 weak U predecessors, so is forced globally after A/L and full retained U; upper pair itself has six only. Global extrema padding, if needed, does not manufacture an actual witness or move the fork. No other shift or arbitrary comparable model reviewed.

Exact global classification by original projected Y. Degree forces |X|+|Y|≥8 with |X|≤7; hence Y nonempty and sees at least one actual terminal upper sibling. An exclusive mark sees exactly its one sibling, no prefix or other upper (otherwise would reach both), so its lower ideal is all 7 actual normalized L. Two exclusive marks with same chosen upper have identical full down/up sets in this actual poset and their true swap certifies marked pair. With no exclusive, both terminal uppers have identical downsets by coverage of L through marks, and empty upsets; true fork becomes twin. With one exclusive on each side, their upper endpoints both have full L, common U-prefix and common marks; only their respective single exclusive predecessor differs. In a genuine residual word the union of all predecessors is entire remainder, so the shared gap is terminal and earlier endpoint can gain at most one extra true slot (at most one unsatisfied letter for it not in its own downset). Thus true directional counts (1,1),(2,1),(1,2) balance fibrewise. For one exclusive a, late endpoint x has all R plus a and possibly one extra actual lower w not in early peer y's downset. Width4 forces at least two distinct original marks touching union of lower siblings, since at least three unseen marks together with lower incomparable siblings would be a true width-five antichain. Thus apart from a there is a common actual mark that touches a true lower sibling. Consequently y misses at most the other original sibling w, not any lower-prefix point. Without missing w the extra only a is again fibrewise harmless.

Hard D(x)=R∪{w,a}, D(y)=R, w<a. Fix each true labelled r∈LE(R) once; all extensions E after deleting just x,y correspond to their own restriction r and legally inserted w,a with their real order. Since x is above every retained letter its X-gap is terminal. The early-only gap surplus for y exactly equals k=# of w,a after the last actual r letter, including if they occupy consecutive gaps. True directional counts X-before-Y=1, Y-before-X=1+k, including both true orders of terminal tie; signed deficiency 3H_x−N=1−k. Sole negative E is r·w·a (k2), valid because w has no R-successor (R=D(y) ideal not containing w) and a has no R-successor (actual sole strict upper successor x). Let t be other true lower sibling, and last lower label retained in r since all common lower prefix labels precede it. Width4's second touching marker is common and cannot touch missing w (would imply w<y), hence gives t<common mark IN R. The slot immediately after the actual t in r therefore precedes the final common point and is after every retained lower point. Insert w then a there in their legal true order; w has exactly the actual earlier lower prefix as predecessors among retained labels (side typing bars marks/U below w); a needs every actual lower point, now present, and neither w nor a has an R successor. This gives a distinct k0 positive E (+1). Different r never collide since delete w,a to recover actual r, and k1 zero, any other k0 spare. No per-r uniformization: sum raw signed counts of all genuine x,y placements and all actual E at each r; reverse inequality pointwise since 1+k≥1. Thus true top fork probability in [1/3,1/2] in hard case even though negative E by itself is not balanced. Entire scoped actual P balances through marked twins or top fork, conditional 'no repeated exclusive' only chooses the latter proof and never omits parents. No finite-domain scan or other positions claimed.

Stronger addendum, verified after q10’s observation: the hard missing-w case cannot occur in actual Δ≤9. w is a genuinely retained lower fork sibling, incomparable to its true mate t. It cannot lie below any of the three genuine common A labels (each below early y) or any of the five actual upper prefix points (also all below y), because any such relation would force w<y, contrary to the hard case. Reverse directions from A/U below w are barred by original L/U side typing. Adding y itself gives 1+3+5+1=10 genuine distinct incomparable labels, contradiction. No padding counted: these five prefixes are before the actual upper fork and all upper pads are after both actual siblings. Therefore this cell under Δ≤9 closes by real marker/upper twins or genuine upper near-twins (predecessor difference at most one exclusive mark per direction and common empty upper down-limits), with explicit at-most-one-extra-gap verification already above. The hard compensation remains a mathematically valid auxiliary proof on its stated combinatorial contract, not a realized physical Δ9 branch.

---

# Scoped interface: terminal true lower fork versus one true upper fork

Fix actual width 4 and Δ≤9, a genuine marked maximum antichain A, and the real lower/upper exterior split. In this interface L ends with its sole genuinely incomparable sibling pair, and U has exactly one genuinely incomparable sibling pair at arbitrary depth. Distinct incomparability components form true ordinal levels; inside a pair neither orientation is added.

If the actual U fork has at least six actual common upper-side predecessors (the singleton prefix before its level), both siblings are already true original twins. Indeed, if a mark a is not below a sibling u, it cannot be below any of those six prefix points (each precedes u); nor can an upper exterior point be below a. Thus a is incomparable with these six true prefix points and u, as well as its three other marks: true incomparable degree at least ten. Applying this separately to both u gives both siblings above all A. Every L is below at least one genuine mark, so every L precedes both. Their original strict predecessor sets are exactly L, A and their common genuine U prefix, and their strict successor sets are the common U suffix; hence they are true twins already, with exactly half comparison probability. This argument uses actual original labels and needs no normalization or computer validation.

Otherwise use constant-multiplicity global-extreme trims: delete true full lower first component only when it is followed by at least six genuine L labels (then its every label precedes every mark by the same real degree argument), and order-dually trim U from the top. Deleted whole forced sibling level has exactly two internal orders, contributing constant factor 2. If a fork disappears, refer only to the appropriate previously scoped true chain/one-fork results. If both survive, pad each side to seven with fully comparable global fixed extremes. The terminal L fork stays terminal. On U, the pre-fork genuine prefix stays unchanged because U trim/pad is at the far top, so s=0,1,2,3,4,5 gives the six normalized cells. Each selected balanced pair is genuine retained original labels (pads are fully comparable), and all original probabilities of retained pairs are exactly unchanged.

For s=0..5 the existing author exact counts of guarded physical blocks are respectively 672,770; 742,584; 920,553; 1,003,481; 973,568; 672,915. Original geometry, cross frequencies, actual signs and precise independent status belong to separate per-cell notes. Cells (0,0) through (0,4) have independent exact replays; (0,5) has an independently audited paper proof. Its count is supplementary. The (0,5) paper argument uses only original degree and true local predecessor sets, independently of exact enumeration. This interface neither uses nor purports to imply another lower fork position, the general width-four case, or full analytic D9.
