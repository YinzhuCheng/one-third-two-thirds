# V358: width-five bottom-pair reduction by true lower support

The true lower side is defined relative to a fixed maximum five-antichain A; “empty” means an actual empty marked lower support. The upper side U may have arbitrary true order and size throughout.

1. Three genuine lower points x||y<z, **no singleton support**: all possible numbers of empty marks are now covered. Zero through two were signed in V357. With three empties, keep the literal outside word and use two equal-weight backward comparisons on two roots and a fixed marked point. An exact binomial coefficient bound has minimum at least 2 in every weak-order type (score 3H−2N). With four empties, after excluding actual near twins, three short marks have the same cutoff and the possible fourth receives at least 2/5 of its true conditional mass in their common interval. The sum of two fixed backwards probabilities is at least 7/10. Five empties are impossible because z is genuinely below a mark.
2. **Exactly one singleton support and no empty supports**, with all other actual lower labels above both roots and all other marks awaiting both roots: no chain assumption on the common lower remainder. The two root-first words have the same original mass M each. Remaining words have mass T and put the singleton B before y. Grouping the literal outside word, the at most five available actual upper points give T≤3M. Choose the pair only after summing true masses: either y<x in [1/3,1/2] or B<y in (1/3,3/5]. The single mark consumes enough incomparable-degree budget to imply at most six actual lower points.

These are distinct scopes and not a proof of every width-five D9 parent. They do not change any Fathi or native-source counts.


# L3 true bottom fork, width five D9, no singleton and exactly three empty supports

**Author paper proof via bounded symbolic types, no old cutoff replay.** Let A be the specified five-antichain, with original lower side exactly x||y<z. Three A-marks a,b,c have empty true down-set; the two other A-marks have lower support {x,y} or {x,y,z}. No structural assumption on original U. Claim: a genuine balanced pair exists.

Assume no balance; true incomparable majority is transitive, since a directed triple would have more than two expected forward comparisons despite pointwise at most two. Each empty mark's true omission set in U has size at most two (4 other marks + all 3 lower elements already incomparable). If two omission sets intersect or both have size ≤1, their exclusive omissions are at most one on each side and common actual D is empty: true near-twin lemma gives balance. Otherwise omission sets are pairwise disjoint and at most one has size ≤1, so ≥4 real U; each U has at least two of a,b,c as actual predecessors.

Delete only x,y,a,b,c and fix the actual order of the residual (z, two nonempty marks, all U). These five deleted labels are original minima and mutually incomparable. Count genuine words in the gaps, each held label of cutoff d allowed in the first d gaps, before its first real successor. The first ordinary label z/nonempty mark follows both roots. If k≥5 U labels precede the first ordinary one, they are all incomparable to both nonempty marks. At k≥6 impossible by each mark's degree; at k=5 both must have full lower support {x,y,z} and exactly the same five missing U by degree, i.e. true twins. Hence both root cutoffs ≤5. Let p,q,r be the positions (one-indexed) of the first three actual U labels. Since there are just three ordinary labels, r≤6. All three empty marks close by r; at least two close exactly at p; every U omitted by one is actually above the other two. If first residual is U then at least two empties close at deadline1, and if it is ordinary then both roots close at 1. No comparison of ordinary orders is inferred beyond true constraints.

Use fixed global weighted bank on the three labels x,y,a, relabel roots once to make x before y in hypothetical majority. For relative true majority x<y<a, x<a<y, a<x<y take two backward probes on the two adjacent edges in that relative order, each weight1. Let N be original group mass, H sum of both backward hit counts. The joint symbolic lower bound below gives 3H−2N>0 in every original group. Thus also in the full original measure (sum counts, never average already-normalized values), incompatible with two strict backward probabilities below 1/3.

## Binomial bound (one table of coefficient extrema, not deadline replay)

Group held label deadlines by their distinct values; normalize ranks as 0..h and gap-region lengths as 1,1+u1,...,1+uh with u_i≥0 (integer). Allowed ranks: (U-first) at most one of a,b,c positive; (ordinary-first) x,y rank0 and at least two empties at the same positive minimum rank. At most h=3. Sum u_i≤M where M=5−h, or stronger M=4−h if a root uses last rank. Over these weak-order types the lower bounds on 3H−2N, columns h=0,1,2,3 and rows xya,xay,axy, are respectively (120,18,4,128), (120,72,42,180), (120,72,2,2).

Derivation/recipe: take each of the 5! literal held permutations; cut at any of its four internal boundaries, so each successive block occupies a distinct gap; assign blocks weakly increasingly to regions, not beyond that block’s minimum rank. For m blocks in region i multiply by binom(1+u_i,m), with u0=0. Multiply the permutation coefficient by (3 times its number of two specified backward hits minus 2). Expand binom(1+u,m)=binom(u,m)+binom(u,m−1). Let F0 be the constant and A_j the minimum of 0 and all coefficients of total degree j. By Vandermonde the lower bound is F0 + Σ A_j binom(M,j). The only weak-rank exception to this bound's positivity, in xya row, is rank (x,y,a,b,c)=(0,1,2,0,0). Its polynomial is 102−12u−24v−6binom(u,2)−12uv, u+v≤3. Since 6binom(u,2)+12uv≤33u−9u²≤12u+12 (integer bound from max 49/4), the debt ≤84, leaving ≥18. Coefficients of good types need no evaluation at specific real cutoff vectors. The table can be regenerated solely by literal block partitions below, here recorded to allow a different independent derivation. No claim for e=4 or any singleton.

```js
const E=[[0,1],[0,2],[1,2]],refs=["012","021","201"],weights=[[1,0,1],[0,1,1],[1,1,0]];
const perm=s=>s.length?s.flatMap(i=>perm(s.filter(j=>j!==i)).map(p=>[i,...p])):[[]];const P=perm([0,1,2,3,4]);
const V=P.map(p=>refs.map((r,j)=>E.reduce((s,[a,b],k)=>s+weights[j][k]*(3*((p.indexOf(a)<p.indexOf(b))!==(r.indexOf(a)<r.indexOf(b)))-1),0)));
const bin=(n,k)=>{if(k>n||k<0)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n+1-i)/i;return z;};
function form(rank,L){let out=refs.map(()=>new Map());
for(let j=0;j<P.length;j++){const p=P[j],v=V[j];for(let m=0;m<16;m++){let b=[],e=5;for(let i=0;i<5;i++){e=Math.min(e,rank[p[i]]);if(i===4||(m>>i&1)){b.push(e);e=5;}}
function place(i,last,occ){if(i===b.length){function pol(k,ix,w){if(k===L.length){for(let f=0;f<refs.length;f++)out[f].set(ix,(out[f].get(ix)||0)+v[f]*w);return}let [d,t]=L[k];let z=occ[k]||0;if(t<0){let q=bin(d,z);if(q)pol(k+1,ix,w*q);return}for(let h=0;h<=z;h++){let a=bin(d,z-h);if(a)pol(k+1,ix+h*10**t,w*a);}}pol(0,0,1);return}
for(let k=last;k<=b[i];k++){occ[k]=(occ[k]||0)+1;place(i+1,k,occ);occ[k]--;}}place(0,0,[]);
}}
return out.map(f=>[...f].filter(([k,w])=>w).sort((x,y)=>x[0]-y[0]));}

const K=[]; for(let h=0;h<=3;h++){let U=[];for(let x=0;x<=h;x++)for(let y=0;y<=h;y++)for(let a=0;a<=h;a++)for(let b=0;b<=h;b++)for(let c=0;c<=h;c++){
let r=[x,y,a,b,c];if(new Set(r).size!==h+1)continue;
if([a,b,c].filter(i=>i!==0).length<=1 || (x===0&&y===0&&Math.min(a,b,c)>0&&[a,b,c].filter(i=>i!==Math.min(a,b,c)).length<=1))U.push(r);
}let L=[[1,-1],...Array.from({length:h},(_,i)=>[1,i])];for(let r of U){K.push([h,r,form(r,L)]);}}

for(let z=0;z<3;z++)for(let h=0;h<=3;h++){
 let lo=Infinity;
 for(let [_,r,F] of K.filter(v=>v[0]===h)){
  let M=(Math.max(...r.slice(0,2))===h?4:5)-h;
  let m=F[z].find(([j,c])=>!j)?.[1]??0, A=[0,0,0,0,0,0];
  for(let [j,c] of F[z])if(j){
   let t=[...String(j)].reduce((s,x)=>s+Number(x),0);
   A[t]=Math.min(c,A[t]);
  }
  let L=m+A.reduce((s,c,i)=>s+c*bin(M,i),0);
  if(z===0&&r.join('')==='01200')L=18;
  if(L<=0)throw Error('sign');
  lo=Math.min(lo,L);
 }
 text([z,h,lo]);
}
```


---

# L3 true bottom fork, no singleton and four empty supports: one-short-fibre argument

Paper proof, no table. Original L is x||y<z, A has four actual empty downsets a,b,c,d and one nonempty O. Necessarily D(O)={x,y,z}, since z is genuinely in L so must precede at least one A. All empty marks omit at most two original U each (four other marks and all three lower elements consume seven incomparable slots). If two omission sets intersect or both have size ≤1, common original empty D and each exclusive upper neighbour ≤1 is the true near-twin balance criterion. Otherwise omissions are pairwise disjoint and at most one size ≤1; in particular minimum six genuinely distinct omissions, and every U has at least three of the four empties as actual predecessors.

Delete only x,y and the four empties, freeze the genuine exterior order (z,O,all U); these six held labels are genuine minimal and mutually incomparable, with first-successor deadlines. First U at position p makes at least three empties short, each cutoff exactly p; if there is a fourth late e, it closes by the third U at position r, since it omits at most two actual U. Thus r−p≤4: two further U and at most two actual ordinary labels. Short and long labels here are names only within a frozen exterior, never names of fixed probes.

**Fibre mass of early e.** Remove e temporarily, fix one genuine extension of the remaining labels and exterior; reinsert e with exact slot multiplicity. There are at least four slots in the first p exterior gaps: the standard one per gap, plus a distinct native slot for each of three short marks, so at least p+3≥4. There are at most (r−p)+2≤6 slots afterwards but before the true cutoff of e: one standard slot per eligible later exterior gap, and only the two original roots can add slots in those gaps. Therefore in the whole conditioning class e is early with probability at least 4/10 by summing actual slot counts. Conditioned on being early, the four empties have identical allowable gaps and no mutual comparisons, and their literal permutation action is an original-weight bijection. On late e, e follows every short. All pairs among shorts have probability exactly 1/2 independently of whether e is early or late, by the same original swap. If all four empties have cutoff p, they are outright exchangeable in this class.

**Fixed original bank.** Under no balanced pair, take three fixed empty labels arranged a<b<c in their original majority order. This order exists: a directed triangle would have more than two expected forward hits though each extension can hit at most two. Using coefficients 1,1, take backwards b<a plus c<b. In any genuine exterior class, if none of the three is late, each hit is 1/2. If their middle b is the one late, then on the late part the two probes add to one, and on the early part their expected sum is one. If an endpoint is late, the short-short edge gives 1/2 and the other backward edge at least (4/10)/2=1/5. Thus the weighted mean of the two backwards hits is at least 7/10>2/3 in every original class. Multiply by actual class masses and sum, contradicting the strict backwards majority failure on both fixed probes in the true original poset. No census, no reordering within genuine exterior orders, no movement of fixed probe labels, no U-chain hypothesis.

There cannot be five empty supports because z is truly in L. This proof covers exactly e=4; e=3 still uses its separate proof (the crude slot stock is only 3 when three empties are held, and late-slot bound can be 7).

---

# Width-five original bottom pair with exactly one marked singleton: uniform M/T proof

Author consolidation, no table. Let original finite P have maximum incomparable degree ≤9 and a chosen actual maximum five-antichain A. Its true lower side consists of incomparable bottom roots x,y together with an arbitrary finite remainder in the common strict upper set of x,y. In particular the remainder may be a chain of any length. Neither an empty-support marked point nor a second marked singleton is allowed. Precisely one marked B has actual lower ideal {x}, and every other marked point actually awaits both roots. U is the full original upper side of arbitrary size and order. The proof shows an original balanced pair among (x,y) and (B,y). The lower side hypothesis can dispense with the chain after the roots, but not with the common-root requirement for its other actual elements.

Actual side typing: every U has a genuine marked predecessor; it cannot precede a marked or a true lower point. B is incomparable with every other ordinary L/A point, where ordinary excludes x,y,B. For the other A points this is antichainhood. If b is another lower point, b<B would contradict the exact support D(B)={x}; B<b would compare B to a marked successor of b, and if that successor were B it would make a cycle. Also B is incomparable with y. Every ordinary label waits for x,y; every true U waits for B or for one of the ordinary marks, possibly both. Thus actual minimum labels are x,y. The only possible prefixes before both roots have occurred are xy, yx, and xB with y still absent. In the first two cases, deleting the first two labels gives exactly the same original residual-extension count M in each. Let T count the last class; it is exactly B<y. There are 2M+T total true extensions, and y<x counts M.

For original raw groups take b to be the first actual ordinary label after deleting x,y, and R to be the entire remaining literal relative word after deleting also B and b. Fix a genuine group. There can be no actual predecessor of b in R: any such predecessor would have to be ordinary, since U cannot precede b in the poset, contrary to b being first ordinary. Its admissible gaps before first ordinary in R form an initial run j=0,…,s, clipped by its first actual successor. These are valid choices once the roots are done. In the M class, prepend B after xy and then place b in each of these s+1 distinct gaps of R. These are legal since B needs only x and moving B early cannot violate any successor relation. Also prepend b,B, then all of R, giving one distinct legal extension because no surviving predecessor of b exists and B||b. Thus the raw common count M_group≥s+2. These donors do not rely on B preceding all U in P.

In the T class, the original prefix is x,B, and y appears before b. With b in original allowed gap j among the preceding actual U, at most j+1 placements put y after B and before b (including the same gap in order y,b). Any true successor of y can only reduce this. Hence T_group≤Σ_{j=0}^s(j+1)=(s+1)(s+2)/2. For each of the first s true U in R, its occurrence before b in the last valid gap certifies incomparability with b; no U can precede b in the poset. If b is marked, four marked peers already cost four degree, so s≤5. If b is lower, choose any genuine marked successor a of b. A true U incomparable with b is also incomparable with a: above a would force it above b, below a is impossible by side typing. Therefore the same degree rule at a gives s≤5; no assumption about which ordinary mark follows b or how many lower labels exist. In particular T_group≤3M_group on one true fixed (b,R) group, preserving exact raw counts and without normalizing by group size. This argument also covers a group in which T is absent. The ordinary marked labels ensure b always exists.

Summing gives T≤3M. If T≤M, then Pr(y<x)=M/(2M+T) is in [1/3,1/2]. Otherwise Pr(B<y)=T/(2M+T) is in (1/3,3/5]. The alternative pair is selected only after global summation, not independently per R. No restriction on U, no finite proof table, and no edits elsewhere. In the stated D9 setting the real singleton already forces |L|≤6 (it misses |L|−1 lower labels plus four marked peers), so the higher advertised chain lengths are vacuous rather than additional nonempty cohorts. The compared statements do not cover any second singleton or an empty support. This is the common mechanism behind the already scoped L4/L5/L6 pieces and also includes the short |L|=2/3 geometry whenever the stated actual support pattern holds.


---

# Independent paper audit: width five, one singleton, arbitrary true lower remainder and U

**PASS** for `d9-width5-true-bottom-pair-one-singleton-arbitrary-lower-upper.md`. Only one actual marked singleton B with support {x}, no empty support, all other A and L labels above both true lower roots x,y, and genuine unrestricted U. Width five and maximum incomparable degree nine. No multiple-singleton, other-root, or 3+1 review. No finite proof table.

## Correct original branch law

A real upper label always has a marked predecessor, and cannot be **poset-below** a mark or a lower-side point. (It can of course occur earlier when incomparable in an extension.) B is incomparable with every other ordinary L/A vertex b: antichainhood if marked; if lower then b<B contradicts exact D(B)={x}, while B<b would compare B to a true marked successor of b. Both x,y are actual minima. Every ordinary waits both roots, and any U occurring before y must wait for B because no other mark could have appeared before y. Therefore every original extension starts with xy, yx, or xB with y still absent, and these branches are disjoint. Prefix xy and yx share exactly the same complete residual labelled words, so each has the same actual count M. Exceptional T equals the actual B<y event. Exactly M words have y<x. There is at least one original extension after xy, so M>0; all pair probabilities use denominator 2M+T.

## Actual fixed groups and symmetric thresholds

Take b=first true ordinary (ordinary excludes x,y,B) and R the full remaining labelled word after deleting x,y,B,b. In any nonempty actual group, b has no true surviving predecessor: if such exists it must be ordinary, contradicting its position. Thus its actual admissible positions in the leading U stretch of R form the initial j=0..s run through its first true successor or first other ordinary, whichever is earlier. In an M branch with both roots supplied, put B first and b in each of the s+1 true slots. Additionally b then B then R is legal, since B needs only x, B||b and b has no surviving predecessor. These are s+2 distinct specific **original** extensions of that same group, not normalized weights. Both M root orders give the same counts. In the T branch the actual x,B prefix is forced before y; y must precede b. With b at slot j among R's leading U, there are at most j+1 true positions for y after xB and before b, including same-gap y,b; y's actual successors can only cut this down. Remaining orders are fixed, so T_group≤(s+1)(s+2)/2. Every group containing a T word has genuine M completions by the construction, even if initially identified on that T word; groups with no T cost nothing.

In the latest admissible b slot each of the first s true U is before b in a real extension but cannot be poset-below b; if b were below it then that slot would be illegal. Thus each is a genuine incomparable hole. When b is marked, together with its four marked peers this gives s≤5. When b is lower, choose a true marked successor a (exists by L typing). Every one of the same U is incomparable with a as well: it cannot be below a, and a<U would force b<U. Its four marked peers again give s≤5, independently of any internal lower or upper comparabilities. Hence T_group≤3M_group; all groups keep their real raw integer multiplicities and sum without redraw.

If T≤M then M/(2M+T) lies in [1/3,1/2], so x/y balances (at equality T=M, exactly 1/3 in this direction). Otherwise T/(2M+T) is >1/3 and ≤3/5 because T≤3M, so true B||y balances. The choice of witness is only after summing over actual groups. Relation-free boundary T=0 poses no issue (even though original x,B,y is feasible here). The true singleton also already enforces |L|≤6 by |L|−1 actual lower holes and four marked peers; “arbitrary lower” means arbitrary common-root remainder geometry, not a claim of realizable longer lower regions under these degree conditions.

## Exact physical original controls for endpoints and non-chain geometry

Constructed actual masks `[0,0,3,3,1,15,15,15,15,17,529,1553,3601,7697]`, with x=0,y=1,b=z=2,w=3,B=4. z||w are two true common-root successors, so lower remainder is not a chain. Genuine width5 Δ9, degrees (1,7,7,7,7,9,9,9,9,7,7,7,7,7). Fix actual R=(9,10,11,12,13,3,5,6,7,8), selecting z as first ordinary. Direct whole-word recursion within that true group gives both M copies 7 (slot counts 2,1,1,1,1,1) and T=21 (slot counts 1,2,3,4,5,6). This attains s=5, the literal triangular bound and local T/M=3; no reweighting. Whole actual parent counts M44352 each and T38016, so the witness is nevertheless determined by the aggregate, not this group.

A second actual control `[0,0,3,3,1,11,15,15,15,17,571,529,3643,7739]` has both a non-chain true lower remainder and genuine non-chain U (U10||U11), width5 Δ9. In real R=(9,11,3,5,10,12,13,6,7,8), choosing b=z gives s=2 and original counts 4,4,6 in actual xy,yx,xB. Confirms the proof is not using a fixed artificial order on either side. These are two physical spot checks, not a model scan.


---

# Independent structural and coefficient checks for three or four empty supports

The true upper typing means no U can precede a mark in the poset. Under the no-balance guard the omitted sets of the empty marks are disjoint, each of size at most two, with at most one of size below two (otherwise common lower sets and at most one exclusive successor on each side give the near-twin criterion). The actual held roots and empty marks are mutually incomparable minima: any empty mark below a root would be below the real marked successor of z.

For e=3, all U before the first ordinary label are incomparable to both nonempty marks. Five such U force both nonempty marks to have full true lower support and identical exact five-element upper omissions; six are impossible. Thus both root deadlines are at most five in the residue. At least two empties close at the first actual U; every empty closes by the third actual U, at position at most six. The weak-rank super-domain in the author proof follows. The separate replay enumerates literal contiguous label regions rather than cuts at every word separator; the grouped count is C(l+u,l) for l named letters at 1+u identical legal real gaps, expanded by Vandermonde. It reproduces all 12 bounds and exactly one exceptional polynomial. In that polynomial 6*C(u,2)+12uv ≤ 33u−9u² ≤ 12u+12 for u∈{0,1,2,3}, so negative debt ≤24(u+v)+12≤84 against 102. The fixed probe labels never change with the outside word.

For e=4 and a late e, delete only e after fixing the actual labelled exterior. In each resulting original word, the p early gaps offer p standard slots plus one extra slot for each of the three distinct short labels. At most r−p+2≤6 slots can follow those: at most four ordinary exterior gaps, plus at most two held roots within those gaps. Both counts are for the same literal word and are restored with actual multiplicities. Conditioning on early e equalizes all four deadlines and all true short/early swaps; on late e the other three still exchange by their actual labels. A fixed minority probe involving late e has expected hit at least (2/5)/2=1/5, and its companion probe not involving e gives 1/2. If e is the middle fixed label, the two probes instead sum to one in expectation both early and late. All these comparisons are among globally fixed marked labels. No finite cutoff census is needed for the e=4 inequality.


## Independent symbolic check

```python
from collections import defaultdict
from itertools import combinations_with_replacement, permutations, product
from math import comb

# Geometry: a literal assignment of named held labels to successive regions.
# Within a region with l labels and 1+u real gaps, the count is C(l+u,l).
# Nondecreasing region indices enumerate regions exactly once for each held order.
p=list(permutations(range(5)))
banks=[[(1,0),(2,1)],[(2,0),(1,2)],[(0,2),(1,0)]]
v=[[3*sum(w.index(i)<w.index(j) for i,j in b)-2 for b in banks] for w in p]
get=lambda n,k: comb(n,k) if 0<=k<=n else 0
for h in range(4):
    G=list(combinations_with_replacement(range(h+1),5))
    result=[float('inf')]*3
    anomalies=[]
    for caps in product(range(h+1),repeat=5):
        x,y,*E=caps
        if len(set(caps))!=h+1: continue
        if (sum(e>0 for e in E)>1 and
            not(x==y==0 and min(E)>0 and E.count(min(E))>=2)):continue
        M=(4 if max(x,y)==h else 5)-h
        coeff=defaultdict(lambda:[0,0,0])
        for w,ps in zip(p,v):
            for q in G:
                if not all(u<=caps[i] for u,i in zip(q,w)): continue
                L=[q.count(j) for j in range(1,h+1)]
                for e in product(*(range(l+1) for l in L)):
                    n=1
                    for l,j in zip(L,e): n*=get(l,l-j)
                    for k in range(3): coeff[e][k]+=n*ps[k]
        for k in range(3):
            A=[0]*6
            for e,val in coeff.items():
                if any(e): A[sum(e)]=min(A[sum(e)],val[k])
            f=coeff[(0,)*h][k]+sum(a*get(M,j) for j,a in enumerate(A))
            if f<=0:
                anomalies.append((caps,k)); assert caps==(0,1,2,0,0) and k==0
                assert {e:n[k] for e,n in coeff.items() if n[k]}=={(0,0):102,(1,0):-12,(0,1):-24,(2,0):-6,(1,1):-12}
                f=18
            result[k]=min(result[k],f)
    print(h,result,anomalies)
```
