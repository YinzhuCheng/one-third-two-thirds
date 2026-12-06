# W629: Two-head comparison by symmetric loss

This corollary simplifies the two-head portion of [W626](D9_THREE_DIRECT_NONMODULE_JOINT_RANK_BUDGET_W626.md). It uses the original stable rotation and whole-poset hypotheses of [W625](D9_THREE_DIRECT_NONMODULE_EXCLUSIVE_LEAST_RANK_WINDOW_W625.md). It does not add original D9 certificate rows.

## Statement

Let incomparable roots `u,v` have equal strict downsets and nested strict upsets (U(v)=C), (U(u)=C\mathbin{\dot\cup} S). Suppose (S) has a true least (e), has at most seven points, and (S\setminus\{e\}) has exactly two minima (x,y). If each head has actual (S)-rank at most five in every rotation target, there is a balanced pair among `u,v`, (v,e), (v,x), (v,y), and (x,y). In particular, two genuinely distinct successors for each head suffice. A head of rank at most three handles the case by W625 without needing a cap on the other head.

## Proof

Write (p=\Pr(v<u)). If (p\ge1/6), either the root or least-anchor pair works by W625. Otherwise each head comparison (h_i=\Pr(v<i)) for (i\in\{x,y\}) has lower bound (3/(|S|+2)\ge1/3). We need only the case where both (h_i>2/3).

Fix a head (i), let (f_i) be the uniform fraction of rotation targets in which (i) comes first among the two heads, and denote by (z_i) the probability of the same orientation in the original full law. These are different measures. The root rotation preserves the relative order throughout (S). In an (i)-first target its rank is exactly two; there are at most three inverse words with (v<i). In each other target there are at most (R_i+1) such words, where (R_i) is its true rank cap. Hence
$
h_i\le (R_i+1)p-(R_i-2)pf_i.
$
Counting the two genuine orientation families in the original law also gives
$
h_i\le 1-z_i+3pf_i.
$
Multiply the first inequality by three and the second by (R_i-2); the target fractions cancel:
$
 (R_i+1)h_i\le3(R_i+1)p+(R_i-2)(1-z_i).
$
For (3\le R_i\le5), (h_i>2/3) and (p<1/6) imply (z_i<2/3). The other head's bound gives (1-z_i<2/3), and the original fixed pair (x,y) balances. If an actual rank cap is at most two the same conclusion was already covered by W625. There is no selection depending on the exterior or the individual target.

More generally, (p\le(R_i+4)/(9(R_i+1))) suffices for the same strict upper bound on (z_i) when the head comparison fails. At (|S|=7), if neither head has cap at most three and one can have cap six, its unique strict (S)-successor and the three strict successors of the other head partition the four nonhead points above (e). This gives caps (6,4), hence the argument covers (p\le10/63). It does not resolve this shape when (10/63<p<1/6).

## Independent control

Original labels are (a,b,u,v,w,e,x,y,r,s,z,t,T). The complete table of true transitive predecessor masks is (0,0,1,1,1,5,55,37,119,375,165,1189,4095). True S={e,x,y,r,s,z,t}; S after e has chains x<r<s and y<z<t. b and w genuinely test x but not y. Both heads have cap R=7−2=5, independently attained. This small recurrence enumerates only this named physical fixture.

```javascript
const D=[0,0,1,1,1,5,55,37,119,375,165,1189,4095];
const S=new Set([5,6,7,8,9,10,11]), targets=new Map();
const total=Array(6).fill(0);
const legal=w=>D.every((p,i)=>D.every((_,j)=>
  !(p>>j&1)||w.indexOf(j)<w.indexOf(i)));
function walk(mask,w) {
  if(w.length<D.length) {
    for(let i=0;i<D.length;i++) if(!(mask>>i&1)&&(mask&D[i])===D[i])
      walk(mask|1<<i,[...w,i]);
    return;
  }
  const p=x=>w.indexOf(x);
  const hits=[1,+(p(3)<p(2)),+(p(3)<p(5)),+(p(3)<p(6)),+(p(3)<p(7)),+(p(7)<p(6))];
  hits.forEach((v,i)=>total[i]+=v);
  const target=w.slice();
  let k=-1; // original target, as distinct from width-zero inverse
  if(p(2)<p(3)){
    const mid=w.map((x,i)=>[x,i]).filter(([x,i])=>i<p(3)&&S.has(x));
    const pos=[p(2),...mid.map(x=>x[1]),p(3)],newLabels=[3,2,...mid.map(x=>x[0])];
    k=mid.length;
    pos.forEach((j,i)=>target[j]=newLabels[i]);
  }
  if(!legal(target)||target.indexOf(3)>=target.indexOf(2)||
      +(target.indexOf(7)<target.indexOf(6))!==hits[5]) throw Error("bad rotation");
  const key=target.join(",");
  if(!targets.has(key))targets.set(key,new Map());
  const row=targets.get(key);
  if(row.has(k))throw Error("duplicate inverse");
  row.set(k,hits);
}
walk(0,[]);
const depth={}, result=[0,0,0], maxRank=[0,0];
let qNumerator=0;
for(const [key,row] of targets){
  const w=key.split(",").map(Number),s=w.filter(x=>S.has(x));
  const r=[s.indexOf(6)+1,s.indexOf(7)+1],d=Math.max(...row.keys());
  depth[d]=(depth[d]||0)+1;
  if(!row.has(-1)||row.size!==d+2)throw Error("missing inverse width");
  for(let k=0;k<=d;k++)if(!row.has(k))throw Error("non-initial width set");
  qNumerator+=w.indexOf(7)<w.indexOf(6);
  for(let j=0;j<2;j++){
    maxRank[j]=Math.max(maxRank[j],r[j]);
    const n=[...row.values()].reduce((a,b)=>a+b[3+j],0);
    if(n!==1+Math.min(d+1,r[j]))throw Error("rank law");
    result[j]+=n;
  }
  result[2]+=[...row.values()].reduce((a,b)=>a+b[5],0);
}
const degree=D.map((p,i)=>D.filter((q,j)=>i!==j&&!(p>>j&1)&&!(q>>i&1)).length);
console.log({total, targets:targets.size, qNumerator, depth, maxRank, result, degree});
```

Exact output totals [4842,657,1314,2658,2196,3222], 657 targets, q numerator417; depth bins 1:90,2:66,3:39,4:15,7:447; maximum ranks [5,5], original reassembled counts [2658,2196,3222]. The original probability z=3222/4842 differs from q=417/657. In the hypothetical simultaneous upper failures, we use q only to bound the loss mass: z<1/3+3pq<2/3 and 1−z<1/3+3p(1−q)<2/3 once 1/3<q<2/3.

The fixture has maximum incomparability degree ten and is a scope/rotation control, not an added D9 reference.