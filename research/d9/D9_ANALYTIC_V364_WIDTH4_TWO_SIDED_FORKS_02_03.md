# V364: two-sided genuine width-four forks, positions (0,2) and (0,3)

Finite exact proof, not pure paper. A is an actual maximum four-antichain, maximum incomparable degree at most nine. The true lower side is an ordinal chain followed by its unique incomparable pair. The true upper side is exactly one incomparable pair in an ordinal side-chain, preceded by two (0,2) or three (0,3) true singleton labels, and followed by an arbitrary true upper chain. Duality applies. This extends the structurally normalized coverage of V359 without revising any earlier scope.

As in V359, only globally forced initial lower/terminal upper labels are removed or comparable padded. In both new positions the true upper fork is outside the first-two upper boundary, so it must be scored at its own actual labelled transition. Its siblings inherit all original upper predecessor ideals independently, and the next actual upper inherits both; no bogus nesting assumption between the actual siblings. The integer upper bound 4·18!/(7!)²<2³¹ remains valid. Real marked probes, the real radius and real forks are distinguished.

| Position | Normalized blocks | Marked pair | Mark × radius | Cross | True-fork fallback |
|---|---:|---:|---:|---:|---:|
| Head shift 2 | 920,553 | 779,345 | 139,395 | 1,809 | 4 |
| Head shift 3 | 1,003,481 | 886,667 | 114,098 | 2,710 | 6 |

In shift 2 the fixed genuine upper fork solves all 1,813 after the first two stages. Cross misses four, and the fixed lower fork misses 236. In shift 3 either actual fork suffices when selected for its block, but a fixed upper fork misses 138 and a fixed lower fork misses 146. The six cross failures are all rescued by both forks. This establishes a genuine diagnostic boundary to the fixed-upper simplification, not a counterexample to one-third/two-thirds and not a theorem for further shifts. All scopes are normalized blocks, not Fathi source rows or arbitrary distinct posets.


# Width four, Δ≤9, both sides genuinely forked: position (0,2) only

Exact finite proof, independently replayed. Genuine normalized L1<L2<L3<L4<L5<{L6,L7}, and U1<U2<{U3,U4}<U5<U6<U7. The actual lower and upper predecessor masks are [0,1,3,7,15,31,31] and [0,1,3,3,15,31,63]. The upper singleton pair U1,U2 are both genuinely retained original points because all upper padding, if any, is at the global top after the preserved fork. The actual fork pairs are L6/L7 and U3/U4. Radius two uses L6,L7 and only U1,U2: the upper fork has two actual predecessors U1,U2 and cannot occur in the first two upper positions. True interval cross does not presuppose any lower or upper artificial sorting.

In the physical C map, upper fork rows C3,C4 both contain C2 and their respective forced marked predecessors, but they need not be comparable as ideals. C5 includes their union, subsequent maps nest along the genuine chain. Both upper sibling degrees, distinct from upper boundary, and all lower degrees are checked exactly. C3 and C4 can differ substantially, including a full 127 vs 15 in the minimum cross-failure fixture below. True trim/pad and both actual structural guards are the earlier two-sided ones; the setting is genuinely nonempty. Only this cell was executed; no (0,0),(0,1), dual or other relative positions.

39 single marked profile types; 39,009 guarded multisets / 920,553 physically admissible blocks. 779,345 mark balances; 139,395 further mark × boundary; 1,809 further true cross; four actual cross failures all have both genuine fork pairs balanced. Zero augmented failures. In the 1,809 cross rescues, [neither, lower only, upper only, both]=[0,0,236,1573]. Thus the fixed upper comparison U3/U4 suffices for all 1,813 residual cases in this cell, including cases where cross alone fails. The fixed lower fails 236. No blanket theorem for other cells or artificial side chains is claimed.

Minimum N among four actual cross failures is 30,270, with all cross hits 10,048 or 20,696 (both outside), true fork hits 15,135 and 10,304. Minimum N among cross rescues is 13,248. A separately targeted first explicit lower-fork failure (not claimed minimal) has N=103,677, lower 70,102 (beyond upper balance endpoint 69,118), upper 58,389 and two genuine cross hits L6<U2=61,216 and L7<U2=43,922. Generic 18-label full-ideal DP verified actual width/degree, native masks and all balanced counts (zero-based; minimum cross failure, minimum cross rescue, targeted lower-fork failure):
```json
[{"p":[0,1,3,7,15,31,31,1,3,127,127,135,2439,7679,6543,32255,65023,131071],"width":4,"maxDegree":9,"degrees":[0,1,2,4,5,6,6,9,9,9,6,7,6,2,6,1,1,0],"N":30270,"B":[[2,7,17964],[3,7,11340],[3,8,18966],[4,8,13320],[4,11,18890],[5,6,15135],[9,13,15244],[9,14,11956],[13,14,10304]],"forkHit":[15135,10304]},{"p":[0,1,3,7,15,31,31,7,31,63,127,415,2463,6559,6559,31135,64511,131071],"width":4,"maxDegree":9,"degrees":[0,0,0,1,1,8,9,7,5,9,9,4,4,5,5,4,1,0],"N":13248,"B":[[4,7,8040],[5,6,8112],[5,11,7908],[6,11,6188],[6,12,8232],[9,13,6778],[9,14,6778],[10,15,7840],[13,14,6624]],"forkHit":[8112,6624]},{"p":[0,1,3,7,15,31,31,1,3,63,127,135,2439,6535,6591,31167,64511,131071],"width":4,"maxDegree":9,"degrees":[0,1,2,5,5,6,9,9,9,9,9,7,6,7,4,3,1,0],"N":103677,"B":[[2,7,58695],[3,8,59997],[4,8,38794],[4,11,56359],[5,12,61216],[6,12,43922],[9,13,45416],[9,14,49783],[10,15,57778],[13,14,58389]],"forkHit":[70102,58389]}]
```
Targeted lower-fork-failure profile:
```json
{"t":[[1,127],[3,126],[63,96],[127,64]],"C":[7,7,7,63,63,127,127],"N":103677,"H":[74732,102723,103353,100137,102277,71371,6166,17512,103677,103677,4225,12191,77693,103677,103677,70077,5792,2342,103677,103677,18320,8786,27278,61216,19039,43922,70102,58389]}
```
Exact full replay:
```json
{"T":39,"prof":39009,"blocks":920553,"mark":779345,"radius":139395,"cross":1809,"fork":4,"unfixed":0,"complete":true,"last":{"idx":[38,38,38,38],"C":[127,127,127,127,127,127,127]},"small":{"t":[[1,127],[3,126],[127,64],[127,116]],"C":[7,7,127,15,127,127,127],"N":30270,"H":[21760,30056,29930,29394,28806,7622,2430,6543,30270,30270,2430,6543,30270,30270,30270,20332,1454,2448,30270,30270,5050,9124,10048,20696,10048,20696,15135,10304]},"smallCross":{"t":[[7,127],[31,127],[63,96],[127,64]],"C":[31,31,31,31,31,127,127],"N":13248,"H":[9228,12740,13064,12528,12996,8928,2916,4400,13248,13248,2152,3220,10272,13248,13248,13248,2128,960,13248,13248,3696,1960,7908,9968,6188,8232,8112,6624]},"firstUnfixed":null,"forkMasksCross":[0,0,236,1573],"forkMasksNoCross":[0,0,0,4]}
```
Standalone Node.js:
```js
function facingShiftTwo(cap=2000000) {
 const n=7,m=4,B=128,W=16,full=15, pop=new Uint8Array(128),bit=new Uint8Array(128);
 for(let i=0;i<7;i++)bit[1<<i]=i; for(let i=1;i<128;i++)pop[i]=pop[i>>1]+(i&1);
 const pL=[0,1,3,7,15,31,31],pU=[0,1,3,3,15,31,63];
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
    for(let h=0;h<uc.length;h+=2)if((req[uc[h]]&s)===req[uc[h]]){let next=k+uc[h+1];g[next]+=v;const u=uc[h],q=v*f[next];if(u===3&&(U[j]&4))acc[27]+=q;if(u>1)continue;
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
  if(t.filter(([x])=>x&96).length<2||t.filter(([x,y])=>y&12).length<2)return;
  if(idx.some((a,i)=>i&&a===idx[i-1]&&pop[T[a][0]]+pop[T[a][1]]===8))return;
  if(t.some(([x,y])=>pop[x]+pop[y]===9&&t.some(([v,z])=>z===y&&pop[v]===pop[x]-1&&!(v&~x))&&t.some(([v,z])=>v===x&&pop[z]===pop[y]-1&&!(z&~y))))return;
  prof++; const req=pU.map((_,u)=>t.reduce((a,[x,y],i)=>a|((y>>u&1)?1<<i:0),0));
  const floor=pU.map((_,u)=>t.reduce((a,[x,y])=>a|((y>>u&1)?x:0),0));
  const needL=pL.map((_,l)=>Math.max(0,(l>=5?1:0)+2-t.filter(([x])=>x>>l&1).length));
  const needU=pU.map((_,u)=>Math.max(0,((u===2||u===3)?1:0)+2-pop[req[u]]));
  const AV=L.flatMap(i=>U.map(j=>t.reduce((a,[x,y],h)=>a|((!(x&~i)&&!(y&j))?1<<h:0),0)));
  const C=[],have=new Int8Array(7);
  function rec(i,prev){
   if(halt)return;
   if(i===7){for(let j=0;j<7;j++)if(have[j]<needL[j])return;
    blocks++;last={idx,C:[...C]};block(t,C,req,AV);if(blocks>=cap){halt=true;complete=false;}return;
   }
   const k=floor[i]|prev;for(const c of L){if((k&~c)||pop[c]<needU[i])continue;
    C.push(c);for(let b=c;b;b&=b-1)have[bit[b&-b]]++;
    rec(i+1,i===2?C[1]:i===3?(C[2]|c):c);
    for(let b=c;b;b&=b-1)have[bit[b&-b]]--;C.pop();if(halt)break;
   }
  }rec(0,0);
 }
 for(let i=0;i<T.length&&!halt;i++)for(let j=i;j<T.length&&!halt;j++)for(let k=j;k<T.length&&!halt;k++)for(let l=k;l<T.length&&!halt;l++)execute([T[i],T[j],T[k],T[l]],[i,j,k,l]);
 return {T:T.length,prof,blocks,mark,radius,cross,fork,unfixed,complete,last,small,smallCross,firstUnfixed,forkMasksCross,forkMasksNoCross};
}
console.log(JSON.stringify(facingShiftTwo(2000000)));
```


---

# Independent PASS: true width4 two-sided forks, position (0,2) only
Reviewed d9-w325-width-four-two-sided-two-shift-true-forks.md. True L1<…<L5<{L6,L7}; U1<U2<{U3,U4}<U5<…<U7. Actual upper U1,U2 are real before the true fork: pruning/padding only at globally forced top cannot insert or remove these true initiating singleton layers. Lower boundary L6,L7, upper boundary precisely U1,U2. Each upper fork endpoint has two strict true U predecessors, so cannot be among first two upper ranks; fork U3/U4 must instead be counted as separate actual comparator. Necessary width union guards are lower bit96 (true L6/L7), upper bit12 (true U3/U4), not upper boundary bits. If fewer than two marks see a true fork in union, the two siblings and at least three original mark nonneighbors form forbidden 5-antichain. Degrees of true upper fork endpoints have +1 internal incomparability, unlike U1/U2. Actual near-twin exclusions and membership/degree checks unchanged.

Each C_U3,C_U4 inherits C_U2 and the corresponding marked predecessor floors independently. U5 must contain both; true transitively closed chains subsequently inherit required ideals. Independent recurrence uses union of cross lower ideals over all actual within-U predecessors, not a hypothetical order of upper siblings, and tracks their original fork-hit transition even when outside boundary. State lists 0,1,3,7,15,31,63,95,127,0,1,3,7,11,15,31,63,127; one fixed actual profile enumerated by labeled (within-side) ideal/subset transitions, no resampling.

Independent T39, 39009/920553: 779345 marks, 139395 further mark×boundary, 1809 further cross, four further original forks. Cross-rescued fork masks [0,0,236,1573], cross failures [0,0,0,4] and zero augmented failures. Hence fixed genuine upper fork suffices in all 1813 actual priority-residual cells; lower fails 236. Cross alone cannot replace upper (four failures). Reconstructed and independently checked all four not merely minimum in full real 18-label DP: every one width4 Δ9 and all four candidate cross comparisons outside the interval, both real fork comparisons inside:
```json
[{"p":[0,1,3,7,15,31,31,1,3,127,127,135,2439,7679,6535,32255,65023,131071],"N":30380,"D":[15190,10304],"X":[10048,20696,10048,20696],"wd":4,"delta":9},{"p":[0,1,3,7,15,31,31,1,3,127,127,135,2439,7679,6543,32255,65023,131071],"N":30270,"D":[15135,10304],"X":[10048,20696,10048,20696],"wd":4,"delta":9},{"p":[0,1,3,7,15,31,31,1,3,127,127,135,2439,6535,7679,32255,65023,131071],"N":30380,"D":[15190,20076],"X":[10048,20696,10048,20696],"wd":4,"delta":9},{"p":[0,1,3,7,15,31,31,1,3,127,127,135,2439,6543,7679,32255,65023,131071],"N":30270,"D":[15135,19966],"X":[10048,20696,10048,20696],"wd":4,"delta":9}]
```
Independent complete coordinates for the author's least cross failure N30270, least cross rescue N13248, and standalone lower-fork failure N103677:
```json
[{"p":[0,1,3,7,15,31,31,1,3,127,127,135,2439,7679,6543,32255,65023,131071],"N":30270,"X":[10048,20696,10048,20696],"D":[15135,10304],"wd":4,"delta":9,"B":[[2,7,17964],[3,7,11340],[3,8,18966],[4,8,13320],[4,11,18890],[5,6,15135],[9,13,15244],[9,14,11956],[13,14,10304]]},{"p":[0,1,3,7,15,31,31,7,31,63,127,415,2463,6559,6559,31135,64511,131071],"N":13248,"X":[7908,9968,6188,8232],"D":[8112,6624],"wd":4,"delta":9,"B":[[4,7,8040],[5,6,8112],[5,11,7908],[6,11,6188],[6,12,8232],[9,13,6778],[9,14,6778],[10,15,7840],[13,14,6624]]},{"p":[0,1,3,7,15,31,31,1,3,63,127,135,2439,6535,6591,31167,64511,131071],"N":103677,"X":[27278,61216,19039,43922],"D":[70102,58389],"wd":4,"delta":9,"B":[[2,7,58695],[3,8,59997],[4,8,38794],[4,11,56359],[5,12,61216],[6,12,43922],[9,13,45416],[9,14,49783],[10,15,57778],[13,14,58389]]}]
```
This only signs the normalized (0,2) cell; no (0,0)/(0,1), other positions, dual, or completed full two-sided fork theorem.

Independent executable exact replay:
```js
const p=[0,1,3,7,15,31,31],q=[0,1,3,3,15,31,63],bits=Array.from({length:128},(_,i)=>i.toString(2).replaceAll("0","").length);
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
 for(let [j,d] of ugo[u][l])if(!(req[j]&~a)){G[s+d]+=g;if(j===3&&(U[u]&4))D[1]+=g*F[s+d];if(j<2){let w=g*F[s+d];for(let z=a;z;z&=z-1)R[8+4*j+(31-Math.clz32(z&-z))]+=w;if(L[l]&32)X[j]+=w;if(L[l]&64)X[j+2]+=w;}}
 }}
 let N=G[K-1];if(!N||N!==F[0])throw Error("total");let ok=h=>N<=3*h&&3*h<=2*N;
 if(A.some(ok)){Mark++;return}if(R.some(ok)){Radius++;return}
 let k=X.some(ok)?1:0,d=(ok(D[0])?1:0)|(ok(D[1])?2:0);
 if(k){Cross++;FC[d]++}else {FN[d]++;badCross.push({N,t,C:[...C],X,D});}
 if(!Min[k]||N<Min[k].N)Min[k]={N,t,C:[...C],X,D};
}
function process(t,idx){if(t.reduce((a,[l])=>a|l,0)!==127||t.reduce((a,[,u])=>a|u,0)!==127)return;
 if(t.filter(([l])=>l&96).length<2||t.filter(([,u])=>u&12).length<2)return;
 if(idx.some((a,i)=>i&&a===idx[i-1]&&bits[T[a][0]]+bits[T[a][1]]===8))return;
 if(t.some(([l,u])=>bits[l]+bits[u]===9&&t.some(([x,y])=>y===u&&bits[x]===bits[l]-1&&!(x&~l))&&t.some(([x,y])=>x===l&&bits[y]===bits[u]-1&&!(y&~u))))return;
 prof++;let req=q.map((_,j)=>t.reduce((r,[l,u],i)=>r|((u>>j&1)<<i),0));
 let fl=req.map(m=>t.reduce((r,[l],i)=>m>>i&1?r|l:r,0)), lm=p.map((_,i)=>t.reduce((a,[l])=>a+(l>>i&1),0));
 let av=L.map(l=>U.map(u=>t.reduce((m,[i,j],k)=>!(i&~l)&&!(j&u)?m|(1<<k):m,0)));
 function make(u){if(u===7){
 if(p.some((_,j)=>11+Number(j>=5)-lm[j]-C.filter(i=>i>>j&1).length>9))return;
 block(t,req,av);return;}
 let floor=fl[u];for(let j=0;j<u;j++)if(q[u]>>j&1)floor|=C[j];
 for(let l of L)if(!(floor&~l)&&11+Number(u===2||u===3)-bits[req[u]]-bits[l]<=9){C[u]=l;make(u+1);}
 }
 make(0);
}
for(let a=0;a<T.length;a++)for(let b=a;b<T.length;b++)for(let c=b;c<T.length;c++)for(let d=c;d<T.length;d++){let I=[a,b,c,d];process(I.map(i=>T[i]),I);}
console.log(JSON.stringify({L,U,T:T.length,prof,Nb,Mark,Radius,Cross,FC,FN,Min,badCross}));
```


---

# Width four, Δ≤9, both genuine side forks: position (0,3)

Exact finite proof, independently replayed. Sole normalized L1<L2<L3<L4<L5<{L6,L7} and U1<U2<U3<{U4,U5}<U6<U7. True side masks [0,1,3,7,15,31,31] and [0,1,3,7,7,31,63]. True actual lower/upper forks L6/L7 and U4/U5; actual radius-two boundaries L6,L7 and U1,U2. The upper prefix before the retained fork consists of true original labels: any padding is after the fork and all those labels. The two actual C4,C5 ideals both contain C3 and their respective forced mark floors, not each other; C6 contains their union. True component trimming plus fully comparable padding leaves genuine retained comparison probabilities unchanged, and no padded point can be balanced. Neither (0,2) nor any other cell was replayed.

37,394 guarded profiles / 1,003,481 physical blocks: 886,667 have a marked balance, 114,098 more mark × boundary, 2,710 true boundary cross, and six actual cross failures rescued by both actual forks. No augmented failure. Cross-residue fork masks [neither, lower only, upper only, both] = [0,138,146,2426], and on the six actual cross failures all are both. Therefore allowing the two genuine forks is a complete fallback for all 2,716 priority residues in this cell, but the fixed upper fallback already fails 138 and the fixed lower fails 146. This is not an extrapolation from (0,1)/(0,2), whose upper-only result genuinely does not persist.

The minimum actual cross-failure N=40,534: cross hits [13,472,29,224,12,857,27,394] outside; original fork hits [21,947,16,902] both balance. Minimum cross rescue N=8,832. In a separately targeted explicit upper-fork failure (not claimed minimal), N=86,776; lower fork hits exactly half, 43,388, but upper fork hits 26,180 below N/3; cross L6/U2 and L7/U2 both hit 33,612. True C4,C5 in this fixture are 127 and 3. A generic full-ideal 18-label DP verified the native masks and all original balanced comparisons below (zero-based; minimum cross failure, minimum cross rescue, targeted control):
```json
[{"p":[0,1,3,7,15,31,31,1,3,127,127,135,2447,6591,15871,14847,65023,131071],"width":4,"maxDegree":9,"degrees":[0,1,2,3,4,5,6,9,9,9,7,7,5,3,2,3,1,0],"N":40534,"B":[[2,7,24185],[3,7,15405],[3,8,25941],[4,8,18160],[4,11,25920],[5,6,21947],[9,14,26000],[9,15,23876],[10,13,20344],[14,15,16902]],"forkHit":[21947,16902]},{"p":[0,1,3,7,15,31,31,3,15,127,127,399,2463,6559,15871,15871,65535,131071],"width":4,"maxDegree":8,"degrees":[0,0,1,1,3,6,6,8,6,8,6,5,4,4,2,2,0,0],"N":8832,"B":[[3,7,5872],[4,7,3752],[4,8,5432],[5,6,4416],[5,11,4880],[6,11,4880],[9,13,3704],[10,13,5352],[14,15,4416]],"forkHit":[4416,4416]},{"p":[0,1,3,7,15,31,31,1,31,127,127,129,2177,6273,15871,14467,65023,131071],"width":4,"maxDegree":9,"degrees":[0,4,5,5,5,7,7,9,9,9,7,9,9,9,2,9,1,0],"N":86776,"B":[[1,7,56232],[2,7,34872],[3,11,48216],[4,11,33656],[5,6,43388],[5,12,33612],[5,13,57412],[6,12,33612],[6,13,57412],[8,13,43080],[9,14,54320],[9,15,39820],[10,15,56980]],"forkHit":[43388,26180]}]
```
Targeted nonminimal obstruction profile:
```json
{"t":[[1,127],[31,104],[127,64],[127,104]],"C":[1,1,1,127,3,127,127],"N":86776,"H":[84760,86528,86444,70480,62366,27160,3406,58309,86776,86776,3406,58309,86776,86776,86776,8904,1668,2300,86776,22592,6196,8860,14284,33612,14284,33612,43388,26180]}
```

## Exact invariant of the upper shift, not a claimed sign argument

With s genuine normalized singleton predecessors before the upper fork, a marker below neither sibling has at most 5−s upper successors, hence at least s+3 lower ancestors by |X|+|Y|≥8. A marker below exactly one has precisely 6−s upper successors (that sibling and every post-fork point), hence at least s+2 lower ancestors. If it is below both but none of the s prefix points, its upper filter has size 7−s. For facing terminal L fork, a lower ideal of size at least 6 contains a true L sibling, and size 7 contains both. In particular at s=3 a mark unattached to either upper sibling already contains a true lower sibling. This is a geometric opening restriction; it does not give a monotone balance of the upper fork as shift grows.

An exact common-roof mechanism for any such upper siblings, conditioned on the true extension E after deleting both (not re-uniformizing): let openings be r_x≤r_y and common last permissible gap h; write a=r_y−r_x and l=h−r_y+1 for the number of genuinely shared slots, on a feasible fibre. Then hits in directions x<y and y<x are respectively binom(l+1,2)+a·l and binom(l+1,2), since same-slot orders are counted distinctly and only x can occupy an early-only slot. Thus the pointwise sufficient condition 2a≤l+1 would imply original global balance, but no uniform such inequality is shown; the actual upper-bias example above precludes it on this full residue class. Preserve real E weights and allow opposing early siblings to cancel rather than separately reweighting.

Exact author replay:
```json
{"T":38,"prof":37394,"blocks":1003481,"mark":886667,"radius":114098,"cross":2710,"fork":6,"unfixed":0,"complete":true,"last":{"idx":[37,37,37,37],"C":[127,127,127,127,127,127,127]},"small":{"t":[[1,127],[3,126],[127,64],[127,104]],"C":[7,15,63,127,127,127,127],"N":40534,"H":[29142,40284,40194,39490,39070,13000,3130,8701,40534,40534,3025,8326,40534,40534,40534,27174,1738,2448,40534,40534,6214,9124,13472,29224,12857,27394,21947,16902]},"smallCross":{"t":[[3,127],[15,127],[127,96],[127,120]],"C":[15,31,31,127,127,127,127],"N":8832,"H":[5896,8676,8628,8628,8564,2928,1472,2032,8832,8832,1472,2032,8832,8832,8832,8832,912,1232,8832,8832,2032,2832,4880,6928,4880,6928,4416,4416]},"firstUnfixed":null,"forkMasksCross":[0,138,146,2426],"forkMasksNoCross":[0,0,0,6]}
```
Standalone Node.js:
```js
function facingShiftThree(cap=2000000) {
 const n=7,m=4,B=128,W=16,full=15, pop=new Uint8Array(128),bit=new Uint8Array(128);
 for(let i=0;i<7;i++)bit[1<<i]=i; for(let i=1;i<128;i++)pop[i]=pop[i>>1]+(i&1);
 const pL=[0,1,3,7,15,31,31],pU=[0,1,3,7,7,31,63];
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
    for(let h=0;h<uc.length;h+=2)if((req[uc[h]]&s)===req[uc[h]]){let next=k+uc[h+1];g[next]+=v;const u=uc[h],q=v*f[next];if(u===4&&(U[j]&8))acc[27]+=q;if(u>1)continue;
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
  if(t.filter(([x])=>x&96).length<2||t.filter(([x,y])=>y&24).length<2)return;
  if(idx.some((a,i)=>i&&a===idx[i-1]&&pop[T[a][0]]+pop[T[a][1]]===8))return;
  if(t.some(([x,y])=>pop[x]+pop[y]===9&&t.some(([v,z])=>z===y&&pop[v]===pop[x]-1&&!(v&~x))&&t.some(([v,z])=>v===x&&pop[z]===pop[y]-1&&!(z&~y))))return;
  prof++; const req=pU.map((_,u)=>t.reduce((a,[x,y],i)=>a|((y>>u&1)?1<<i:0),0));
  const floor=pU.map((_,u)=>t.reduce((a,[x,y])=>a|((y>>u&1)?x:0),0));
  const needL=pL.map((_,l)=>Math.max(0,(l>=5?1:0)+2-t.filter(([x])=>x>>l&1).length));
  const needU=pU.map((_,u)=>Math.max(0,((u===3||u===4)?1:0)+2-pop[req[u]]));
  const AV=L.flatMap(i=>U.map(j=>t.reduce((a,[x,y],h)=>a|((!(x&~i)&&!(y&j))?1<<h:0),0)));
  const C=[],have=new Int8Array(7);
  function rec(i,prev){
   if(halt)return;
   if(i===7){for(let j=0;j<7;j++)if(have[j]<needL[j])return;
    blocks++;last={idx,C:[...C]};block(t,C,req,AV);if(blocks>=cap){halt=true;complete=false;}return;
   }
   const k=floor[i]|prev;for(const c of L){if((k&~c)||pop[c]<needU[i])continue;
    C.push(c);for(let b=c;b;b&=b-1)have[bit[b&-b]]++;
    rec(i+1,i===3?C[2]:i===4?(C[3]|c):c);
    for(let b=c;b;b&=b-1)have[bit[b&-b]]--;C.pop();if(halt)break;
   }
  }rec(0,0);
 }
 for(let i=0;i<T.length&&!halt;i++)for(let j=i;j<T.length&&!halt;j++)for(let k=j;k<T.length&&!halt;k++)for(let l=k;l<T.length&&!halt;l++)execute([T[i],T[j],T[k],T[l]],[i,j,k,l]);
 return {T:T.length,prof,blocks,mark,radius,cross,fork,unfixed,complete,last,small,smallCross,firstUnfixed,forkMasksCross,forkMasksNoCross};
}
console.log(JSON.stringify(facingShiftThree(2000000)));
```


---

# Independent PASS: actual width4 two-sided forks, position (0,3)
Only d9-w325-width-four-two-sided-three-shift-true-forks.md. L1<…<L5<{L6,L7} and U1<U2<U3<{U4,U5}<U6<U7. Genuine U1,U2,U3 remain real before the upper fork; global comparable padding occurs above it. Actual radius is {L6,L7}×{U1,U2} (not U3, not either upper sibling). Width-neighbor constraints use actual fork pair bit96 lower, bit24 upper (not upper radius bits): with ≤1 mark seen by a fork pair, both siblings plus 3 unseen marks form a five-antichain. True within-side incomparability degree +1 assigned to each U4/U5. Each true C4,C5 independently inherits actual C3 and its own marked floor; C6 inherits both, with neither hidden nesting requirement between sibling ideals nor omission of an admissible cross relation. Independent transition count uses ideals 0,1,3,7,15,31,63,95,127,0,1,3,7,15,23,31,63,127 and actual marked subset; original upper fork scored at its own transition even outside the radius, and no side tie broken externally.

Independent T38, 37394/1003481: 886667 mark, 114098 additional mark×radius, 2710 true cross, six further real fork, no remaining failure. Fork masks cross [0,138,146,2426], no cross [0,0,0,6]. The two original fork comparisons jointly suffice on all 2716 priority residuals, but fixed upper misses 138 and fixed lower misses 146; cross alone misses six. This rejects transferring the upper-only rescue from neighboring cells. Reconstructed full 18-label geometry of all six: all genuine width4 Δ9, four N40534 and two N42994. Original counts collected canonically in this replay:
```json
[{"N":40534,"t":[[1,127],[3,126],[127,64],[127,104]],"C":[7,15,63,127,127,127,127],"X":[13472,29224,12857,27394],"D":[21947,16902],"p":[0,1,3,7,15,31,31,1,3,127,127,135,2447,6591,15871,14847,65023,131071],"wd":4,"delta":9},{"N":40534,"t":[[1,127],[3,126],[127,64],[127,104]],"C":[7,15,95,127,127,127,127],"X":[12857,27394,13472,29224],"D":[18587,16902],"p":[0,1,3,7,15,31,31,1,3,127,127,135,2447,6623,15871,14847,65023,131071],"wd":4,"delta":9},{"N":42994,"t":[[1,127],[3,126],[127,64],[127,104]],"C":[7,31,31,127,127,127,127],"X":[13472,29224,13472,29224],"D":[21497,17590],"p":[0,1,3,7,15,31,31,1,3,127,127,135,2463,6559,15871,14847,65023,131071],"wd":4,"delta":9},{"N":40534,"t":[[1,127],[3,126],[127,64],[127,112]],"C":[7,15,63,127,127,127,127],"X":[13472,29224,12857,27394],"D":[21947,23632],"p":[0,1,3,7,15,31,31,1,3,127,127,135,2447,6591,14847,15871,65023,131071],"wd":4,"delta":9},{"N":40534,"t":[[1,127],[3,126],[127,64],[127,112]],"C":[7,15,95,127,127,127,127],"X":[12857,27394,13472,29224],"D":[18587,23632],"p":[0,1,3,7,15,31,31,1,3,127,127,135,2447,6623,14847,15871,65023,131071],"wd":4,"delta":9},{"N":42994,"t":[[1,127],[3,126],[127,64],[127,112]],"C":[7,31,31,127,127,127,127],"X":[13472,29224,13472,29224],"D":[21497,25404],"p":[0,1,3,7,15,31,31,1,3,127,127,135,2463,6559,14847,15871,65023,131071],"wd":4,"delta":9}]
```
Separate unrestricted full order-ideal DP double-checked least cross failure N40534, least cross rescue N8832 and targeted true upper-fork failure N86776, including all native pair coordinates:
```json
[{"p":[0,1,3,7,15,31,31,1,3,127,127,135,2447,6591,15871,14847,65023,131071],"N":40534,"X":[13472,29224,12857,27394],"D":[21947,16902],"wd":4,"delta":9,"B":[[2,7,24185],[3,7,15405],[3,8,25941],[4,8,18160],[4,11,25920],[5,6,21947],[9,14,26000],[9,15,23876],[10,13,20344],[14,15,16902]]},{"p":[0,1,3,7,15,31,31,3,15,127,127,399,2463,6559,15871,15871,65535,131071],"N":8832,"X":[4880,6928,4880,6928],"D":[4416,4416],"wd":4,"delta":8,"B":[[3,7,5872],[4,7,3752],[4,8,5432],[5,6,4416],[5,11,4880],[6,11,4880],[9,13,3704],[10,13,5352],[14,15,4416]]},{"p":[0,1,3,7,15,31,31,1,31,127,127,129,2177,6273,15871,14467,65023,131071],"N":86776,"X":[14284,33612,14284,33612],"D":[43388,26180],"wd":4,"delta":9,"B":[[1,7,56232],[2,7,34872],[3,11,48216],[4,11,33656],[5,6,43388],[5,12,33612],[5,13,57412],[6,12,33612],[6,13,57412],[8,13,43080],[9,14,54320],[9,15,39820],[10,15,56980]]}]
```
The paper shift observation is consistent with true filters: at s3, a label missing both upper siblings can see at most two post-fork upper labels, so marker degree forces a lower ideal of size≥6, including a lower sibling. For actual upper siblings common last slot h follows from their identical actual strict successor sets, distinct real openings r_x≤r_y may differ. Their raw imbalance a·l with a=r_y−r_x and l=h−r_y+1 versus common rank count binom(l+1,2) each gives 2a≤l+1 as a **sufficient per-fibre** bound only, demonstrably not uniform. Preserve actual original weights on overlaps. No other position, dual or entire two-sided fork theorem claimed.

Independent executable replay:
```js
const p=[0,1,3,7,15,31,31],q=[0,1,3,7,7,31,63],bits=Array.from({length:128},(_,i)=>i.toString(2).replaceAll("0","").length);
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
 for(let [j,d] of ugo[u][l])if(!(req[j]&~a)){G[s+d]+=g;if(j===4&&(U[u]&8))D[1]+=g*F[s+d];if(j<2){let w=g*F[s+d];for(let z=a;z;z&=z-1)R[8+4*j+(31-Math.clz32(z&-z))]+=w;if(L[l]&32)X[j]+=w;if(L[l]&64)X[j+2]+=w;}}
 }}
 let N=G[K-1];if(!N||N!==F[0])throw Error("total");let ok=h=>N<=3*h&&3*h<=2*N;
 if(A.some(ok)){Mark++;return}if(R.some(ok)){Radius++;return}
 let k=X.some(ok)?1:0,d=(ok(D[0])?1:0)|(ok(D[1])?2:0);
 if(k){Cross++;FC[d]++}else {FN[d]++;badCross.push({N,t,C:[...C],X,D});}
 if(!Min[k]||N<Min[k].N)Min[k]={N,t,C:[...C],X,D};
}
function process(t,idx){if(t.reduce((a,[l])=>a|l,0)!==127||t.reduce((a,[,u])=>a|u,0)!==127)return;
 if(t.filter(([l])=>l&96).length<2||t.filter(([,u])=>u&24).length<2)return;
 if(idx.some((a,i)=>i&&a===idx[i-1]&&bits[T[a][0]]+bits[T[a][1]]===8))return;
 if(t.some(([l,u])=>bits[l]+bits[u]===9&&t.some(([x,y])=>y===u&&bits[x]===bits[l]-1&&!(x&~l))&&t.some(([x,y])=>x===l&&bits[y]===bits[u]-1&&!(y&~u))))return;
 prof++;let req=q.map((_,j)=>t.reduce((r,[l,u],i)=>r|((u>>j&1)<<i),0));
 let fl=req.map(m=>t.reduce((r,[l],i)=>m>>i&1?r|l:r,0)), lm=p.map((_,i)=>t.reduce((a,[l])=>a+(l>>i&1),0));
 let av=L.map(l=>U.map(u=>t.reduce((m,[i,j],k)=>!(i&~l)&&!(j&u)?m|(1<<k):m,0)));
 function make(u){if(u===7){
 if(p.some((_,j)=>11+Number(j>=5)-lm[j]-C.filter(i=>i>>j&1).length>9))return;
 block(t,req,av);return;}
 let floor=fl[u];for(let j=0;j<u;j++)if(q[u]>>j&1)floor|=C[j];
 for(let l of L)if(!(floor&~l)&&11+Number(u===3||u===4)-bits[req[u]]-bits[l]<=9){C[u]=l;make(u+1);}
 }
 make(0);
}
for(let a=0;a<T.length;a++)for(let b=a;b<T.length;b++)for(let c=b;c<T.length;c++)for(let d=c;d<T.length;d++){let I=[a,b,c,d];process(I.map(i=>T[i]),I);}
console.log(JSON.stringify({L,U,T:T.length,prof,Nb,Mark,Radius,Cross,FC,FN,Min,badCross}));
```
